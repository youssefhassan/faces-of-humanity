import type { Metadata } from "next";
import { RecognitionTest } from "@/components/RecognitionTest";
import { SiteHeader } from "@/components/SiteHeader";
import { editUrl } from "@/lib/chapters";
import { getFaces } from "@/lib/faces";

export const metadata: Metadata = { title: "The retest | Faces of Humanity" };

export default function RetestPage() {
  return (
    <>
      <SiteHeader editHref={editUrl("retest")} />
      <RecognitionTest faces={getFaces()} mode="retest" />
    </>
  );
}
