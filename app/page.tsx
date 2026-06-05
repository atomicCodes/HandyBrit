import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { RequestForm } from "@/components/RequestForm";
import { homeMetadata, IN_SERVICE_AREA, SERVICE_AREA } from "@/lib/seo";
import {
  OWNER_EMAIL,
  OWNER_NAME,
  OWNER_PHONE,
  OWNER_PHONE_HREF,
  OWNER_TITLE,
  SERVICES,
  TAGLINE,
} from "@/lib/site";

export const metadata: Metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <section className="hero">
          <div className="container">
            <hr className="rule-thick" aria-hidden="true" />

            <div className="hero-portrait-wrap">
              <Image
                className="hero-portrait"
                src="/Headshot.png"
                alt="Rich Holmes, handyman and owner of Handy Brit"
                width={1023}
                height={1134}
                priority
                sizes="(max-width: 640px) 78vw, 320px"
              />
            </div>

            <h1 className="brand-title">HANDY BRIT</h1>

            <div className="brand-banner" aria-label={TAGLINE}>
              <hr aria-hidden="true" />
              <p>Handyman Services</p>
              <hr aria-hidden="true" />
            </div>

            <p className="brand-owner">
              {OWNER_NAME}
              <span>{OWNER_TITLE}</span>
            </p>

            <p className="hero-lead">
              Professional handyman services {IN_SERVICE_AREA} — reliable
              repairs and home improvements with clear pricing, tidy workspaces,
              and work you can count on.
            </p>

            <div className="hero-actions">
              <Link className="btn btn-primary" href="/#request">
                Request a visit
              </Link>
              <Link className="btn btn-ghost" href="/#services">
                View services
              </Link>
              <Link className="btn btn-ghost" href="/gallery">
                See our work
              </Link>
            </div>

            <ul className="hero-stats" aria-label="Highlights">
              <li>
                <strong>Same-week</strong>
                <span>availability</span>
              </li>
              <li>
                <strong>Fully insured</strong>
                <span>peace of mind</span>
              </li>
              <li>
                <strong>No job</strong>
                <span>too small</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="section-panel services" id="services">
          <div className="container">
            <header className="section-header">
              <p className="eyebrow">What we do</p>
              <h2>Handyman services in {SERVICE_AREA}</h2>
              <p>
                Tell us what you need — we&apos;ll confirm scope and price before
                any work begins. Serving homeowners {IN_SERVICE_AREA}.
              </p>
            </header>
            <div className="services-grid">
              {SERVICES.map((service) => (
                <article className="service-card" key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="why-us" id="why-us">
          <div className="container why-grid">
            <div className="why-copy">
              <p className="eyebrow">Why Handy Brit</p>
              <h2>Straightforward service you can rely on</h2>
              <p>
                We treat your home with respect — protective sheets, tidy
                workspaces, and honest communication from quote to completion.
                Local, owner-operated by {OWNER_NAME}.
              </p>
              <ul className="check-list">
                <li>Free estimates on most jobs</li>
                <li>Fixed quotes where possible</li>
                <li>Flexible scheduling</li>
                <li>Owner-operated — {OWNER_NAME}</li>
              </ul>
            </div>
            <blockquote className="testimonial">
              <p>
                &ldquo;Brilliant work hanging our gallery wall and fixing a
                sticking door. Arrived on time, left everything spotless.&rdquo;
              </p>
              <footer>— Sarah M., homeowner</footer>
            </blockquote>
          </div>
        </section>

        <section className="request" id="request">
          <div className="container request-grid">
            <div className="request-intro">
              <p className="eyebrow">Get in touch</p>
              <h2>Send a job request</h2>
              <p>
                Fill in the form and we&apos;ll get back to you — usually within
                one working day. You can attach photos of the job to help us
                quote. Serving {SERVICE_AREA}.
              </p>
              <div className="contact-details">
                <p>
                  <strong>Phone/Message</strong>
                  <br />
                  <a href={OWNER_PHONE_HREF}>{OWNER_PHONE}</a>
                </p>
                <p>
                  <strong>Email</strong>
                  <br />
                  <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>
                </p>
              </div>
            </div>

            <RequestForm ownerEmail={OWNER_EMAIL} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
