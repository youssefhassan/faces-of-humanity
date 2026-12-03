"""Generate the portrait set: one front photo per person (two models, mixed), then a second photo.
Resumable: existing files are skipped. Usage: make.py [a|b|all]"""
import json, os, random, subprocess, sys, hashlib
ROOT = os.path.expanduser("~/.cache/foh-gen"); OUT = f"{ROOT}/out"; BIN = f"{ROOT}/.venv/bin"
GROUPS = {
 "east-asian": ["Japanese","Korean","northern Chinese","southern Chinese","Mongolian","Vietnamese","Thai","Filipino","Indonesian"],
 "european": ["Irish","English","German","Dutch","Swedish","Polish","Russian","Italian","Spanish","Greek"],
 "west-african": ["Nigerian","Ghanaian","Senegalese","Malian","Ivorian","Cameroonian"],
 "south-asian": ["Punjabi","North Indian","Bengali","Tamil","South Indian","Sri Lankan","Nepali","Pakistani"],
 "east-african": ["Ethiopian","Eritrean","Somali","Kenyan","Tanzanian","Sudanese","Rwandan"],
 "north-african": ["Moroccan","Algerian","Tunisian","Libyan","Egyptian","Amazigh Berber"],
 "middle-eastern": ["Lebanese","Syrian","Iranian","Turkish","Kurdish","Yemeni","Saudi","Iraqi"],
 "pacific-islander": ["Samoan","Tongan","Fijian","Maori","Native Hawaiian","Tahitian"],
 "indigenous-arctic": ["Inuit","Greenlandic Inuit","Yupik","Chukchi","Aleut","Sami"],
}
BUILD = ["thin","slim","average build","average build","stocky","heavy build"]
FACE = ["round full face","long narrow face","square face with a strong jaw","oval face","heart-shaped face with a pointed chin","wide face with prominent cheekbones","angular bony face","soft face with full cheeks"]
MARK = ["","","","a mole on one cheek","light freckles","a small scar through one eyebrow","deep-set eyes","heavy eyebrows","thin eyebrows","a slightly crooked nose","a wide mouth","one eyelid a little lower than the other","dimpled chin","prominent ears","acne scars on the cheeks","dark circles under the eyes"]
HAIR_F = ["hair tied back","shoulder-length hair","long hair worn loose","very short cropped hair","chin-length hair","hair in a single plait","hair pulled into a bun"]
HAIR_M = ["short hair","very short cropped hair","shaggy hair over the forehead","hair combed to one side","medium-length hair pushed back","shaved head"]
BEARD = ["clean shaven","clean shaven","light stubble","a short beard","a moustache","a full beard"]
PER = 26
def people():
    out = []
    for pop, subs in GROUPS.items():
        for g in ("female","male"):
            rnd = random.Random(f"{pop}-{g}-v2")
            ages = [19 + round(i * 49 / (PER - 1)) for i in range(PER)]; rnd.shuffle(ages)
            for i in range(PER):
                sub = subs[i % len(subs)]; age = ages[i]
                hair = rnd.choice(HAIR_F if g == "female" else HAIR_M)
                if "shaved" in hair: pass
                elif age >= 58: hair = "grey " + hair
                elif age >= 46 and rnd.random() < .6: hair = "greying " + hair
                if g == "male" and age >= 42 and rnd.random() < .35: hair = "balding, " + ("grey" if age >= 55 else "dark") + " hair at the sides"
                bits = [rnd.choice(BUILD), rnd.choice(FACE), hair]
                if g == "male": bits.append(rnd.choice(BEARD))
                m = rnd.choice(MARK)
                if m: bits.append(m)
                if age >= 55: bits.append("lined skin")
                desc = f"{age} year old {sub} {'woman' if g=='female' else 'man'}, " + ", ".join(bits)
                slug = sub.lower().replace(" ","-")[:10].strip("-")
                h = hashlib.sha1(f"{pop}{g}{i}v2".encode()).hexdigest()[:6]
                out.append(dict(id=f"{pop}-{g}-{slug}-{h}", population=pop, gender=g, age=age, desc=desc,
                                model="qwen" if i % 5 in (1,3) else "zimage", seed=1000+len(out), turn="left" if i % 2 else "right"))
    return out
TAIL = "Neutral expression, mouth closed, looking straight at the camera. Close head-and-shoulders framing, the head fills most of the picture, whole head and hair visible. Light heather-grey crew-neck t-shirt, plain light grey wall behind, flat natural window light. Unretouched skin with visible pores, an ordinary person, not a model, documentary ID photo."
def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    return r.returncode == 0
def main(which):
    P = people(); json.dump(P, open(f"{ROOT}/manifest.json","w"), indent=1)
    if which in ("a","all"):
        for n, p in enumerate(P):
            f = f"{OUT}/{p['id']}-a.png"
            if os.path.exists(f): continue
            prompt = f"Plain head-and-shoulders photograph of a {p['desc']}. {TAIL}"
            common = ["--width","768","--height","768","--seed",str(p["seed"]),"--output",f,"--prompt",prompt]
            cmd = ([f"{BIN}/mflux-generate-qwen-2.1","--model","mlx-community/Qwen-Image-2.1-mflux-q4","--steps","25"] if p["model"]=="qwen"
                   else [f"{BIN}/mflux-generate-z-image-turbo","--model","filipstrand/Z-Image-Turbo-mflux-4bit","--steps","9"]) + common
            print(f"a {n+1}/{len(P)} {p['id']} {'ok' if run(cmd) else 'FAILED'}", flush=True)
    if which in ("b","all"):
        for n, p in enumerate(P):
            src, f = f"{OUT}/{p['id']}-a.png", f"{OUT}/{p['id']}-b.png"
            if os.path.exists(f) or not os.path.exists(src): continue
            prompt = (f"A second photograph of exactly the same person on a different day: head turned a little, about fifteen degrees, to their {p['turn']}, "
                      "eyes still towards the camera, relaxed expression, light coming from the other side. Same light grey t-shirt and plain light grey wall, same framing. "
                      "Keep the face, age, hair, skin marks and build identical.")
            cmd = [f"{BIN}/mflux-generate-qwen-2.1-edit","--quantize","4","--image-paths",src,"--steps","25","--width","768","--height","768",
                   "--seed",str(p["seed"]),"--output",f,"--prompt",prompt]
            print(f"b {n+1}/{len(P)} {p['id']} {'ok' if run(cmd) else 'FAILED'}", flush=True)
    print("ALL DONE", flush=True)
main(sys.argv[1] if len(sys.argv) > 1 else "all")
