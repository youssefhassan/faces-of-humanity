import Link from "next/link";
import { neighbours } from "@/lib/chapters";

export function ChapterNav({ slug }: { slug: string }) {
  const { prev, next } = neighbours(slug);
  return (
    <nav className="chapter-nav" aria-label="Previous and next chapter">
      {prev ? (
        <Link href={`/book/${prev.slug}`}>
          <span className="label">Previous · {prev.number}</span>
          <span className="title">{prev.title}</span>
        </Link>
      ) : (
        <Link href="/">
          <span className="label">Back to</span>
          <span className="title">Contents</span>
        </Link>
      )}
      {next ? (
        <Link href={`/book/${next.slug}`} className="next">
          <span className="label">Next · {next.number}</span>
          <span className="title">{next.title}</span>
        </Link>
      ) : (
        <Link href="/book/test" className="next">
          <span className="label">Then</span>
          <span className="title">Take the test again</span>
        </Link>
      )}
    </nav>
  );
}
