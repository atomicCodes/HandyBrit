import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { GALLERY_ENTRIES } from "@/lib/gallery";
import { galleryMetadata, IN_SERVICE_AREA } from "@/lib/seo";

export const metadata: Metadata = galleryMetadata;

export default function GalleryPage() {
  return (
    <>
      <Header />

      <main className="gallery-page">
        <section className="gallery-hero">
          <div className="container">
            <hr className="rule-thick" aria-hidden="true" />
            <p className="eyebrow">Our work</p>
            <h1 className="gallery-title">Gallery</h1>
            <div className="brand-banner" aria-hidden="true">
              <hr />
              <p>Jobs &amp; reviews</p>
              <hr />
            </div>
            <p className="gallery-lead">
              Completed handyman projects and customer reviews {IN_SERVICE_AREA}.
              New photos and quotes are added as work is
              completed.
            </p>
          </div>
        </section>

        <section className="section-panel gallery-work" id="work">
          <div className="container">
            <header className="section-header">
              <p className="eyebrow">Projects</p>
            </header>

            <ul className="gallery-grid">
              {GALLERY_ENTRIES.map((item) => (
                <li className="gallery-card" key={item.id}>
                  <figure className="gallery-card-media">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={800}
                      height={600}
                      sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                    />
                    {item.caption && (
                      <figcaption className="gallery-card-caption">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                  <blockquote className="gallery-card-quote">
                    <p>&ldquo;{item.quote}&rdquo;</p>
                    <footer>
                      — {item.author}
                      {item.detail ? `, ${item.detail}` : ""}
                    </footer>
                  </blockquote>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="gallery-cta">
          <div className="container gallery-cta-inner">
            <h2>Like what you see?</h2>
            <p>Send a job request — photos of the space help us quote faster.</p>
            <Link className="btn btn-primary" href="/#request">
              Request a visit
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter topHref="/gallery#top" />
    </>
  );
}
