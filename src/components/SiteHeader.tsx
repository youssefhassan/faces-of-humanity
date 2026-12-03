import Link from "next/link";
import { GITHUB_URL } from "@/lib/chapters";
import { Logo } from "./Logo";

export function SiteHeader({ editHref }: { editHref?: string }) {
  return (
    <header className="site-header">
      <Link href="/" className="wordmark" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Logo />
        Faces of Humanity
      </Link>
      <nav className="site-nav" aria-label="Site">
        <Link href="/#contents">Contents</Link>
        <Link href="/book/about">What this is not</Link>
        <a className="pill" href={editHref ?? GITHUB_URL}>
          {editHref ? "Suggest an edit" : "View source"}
        </a>
      </nav>
    </header>
  );
}
