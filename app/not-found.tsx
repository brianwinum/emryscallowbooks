import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Seal } from "@/components/Marks";
import { notFound as nf } from "@/content/pages";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="band band-a nf" aria-labelledby="nf-h">
          <div className="container">
            <Seal size={120} />
            <p className="eyebrow">{nf.eyebrow}</p>
            <h1 id="nf-h" className="h1">
              {nf.headline}
            </h1>
            <p className="italic-line">{nf.line}</p>
            <div className="nf-ctas">
              <Link className="btn btn-primary" href="/">
                {nf.homeLink}
              </Link>
              <Link className="btn btn-ghost" href="/books/">
                {nf.booksLink}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
