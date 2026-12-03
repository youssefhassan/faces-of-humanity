import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { Training } from "@/components/Training";
import { editUrl } from "@/lib/chapters";
import { getFaces } from "@/lib/faces";

export const metadata: Metadata = { title: "The training | Faces of Humanity" };

export default function TrainingPage() {
  return (
    <>
      <SiteHeader editHref={editUrl("training")} />
      <Training faces={getFaces()} />
    </>
  );
}
