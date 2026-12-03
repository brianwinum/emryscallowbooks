import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Seal } from "@/components/Marks";
import { notFound as nf } from "@/content/pages";
import { featuredBook, bookPath } from "@/content/catalogue";

export const metadata = { title: "Not kept" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="page-top not-found">
        <Seal size={120} className="seal-large" />
        <h1>{nf.headline}</h1>
        <p>{nf.line}</p>
        <p className="nf-links">
          <Link className="btn btn-wax" href="/">{nf.homeLink}</Link>
          <Link className="btn btn-iron" href={bookPath(featuredBook())}>{nf.bookLink}</Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
