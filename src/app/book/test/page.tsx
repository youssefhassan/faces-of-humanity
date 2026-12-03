import type { Metadata } from "next";
import { RecognitionTest } from "@/components/RecognitionTest";
import { SiteHeader } from "@/components/SiteHeader";
import { editUrl } from "@/lib/chapters";
import { getFaces } from "@/lib/faces";

export const metadata: Metadata = { title: "The test | Faces of Humanity" };

export default function TestPage() {
  return (
    <>
      <SiteHeader editHref={editUrl("test")} />
      <RecognitionTest faces={getFaces()} />
    </>
  );
}
