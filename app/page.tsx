import Link from "next/link";
import { Header } from "@/components/Header";
import { RequestForm } from "@/components/RequestForm";
import {
  OWNER_EMAIL,
  OWNER_PHONE,
  OWNER_PHONE_HREF,
  SERVICES,
} from "@/lib/site";

export default function HomePage() {
  const year = new Date().getFullYear();

  return (
    <>
      <Header />

      <main>
        <section className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow">Trusted local handyman</p>
              <h1>
                Quality repairs &amp;
                <br />
                <span className="hero-accent">home improvements</span>
              </h1>
              <p className="hero-lead">
                From quick fixes to full room refreshes — Handy Brit delivers
                dependable workmanship with clear pricing and friendly service.
              </p>
              <div className="hero-actions">
                <Link className="btn btn-primary" href="/#request">
                  Request a visit
                </Link>
                <Link className="btn btn-ghost" href="/#services">
                  View services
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
            <div className="hero-card" aria-hidden="true">
              <div className="hero-card-inner">
                <p className="hero-card-label">Popular this month</p>
                <ul>
                  <li>Furniture assembly</li>
                  <li>Picture hanging &amp; shelving</li>
                  <li>Bathroom sealant &amp; grout</li>
                  <li>Door adjustments</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="services" id="services">
          <div className="container">
            <header className="section-header">
              <p className="eyebrow">What we do</p>
              <h2>Services built around your home</h2>
              <p>
                Tell us what you need — we&apos;ll confirm scope and price before
                any work begins.
              </p>
            </header>
            <div className="services-grid">
              {SERVICES.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-icon" aria-hidden="true">
                    {service.icon}
                  </div>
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
              </p>
              <ul className="check-list">
                <li>Free estimates on most jobs</li>
                <li>Fixed quotes where possible</li>
                <li>Flexible evenings &amp; weekends</li>
                <li>Local, owner-operated business</li>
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
                one working day. Include photos if you can; it helps us quote
                accurately.
              </p>
              <div className="contact-details">
                <p>
                  <strong>Prefer to call?</strong>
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

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-brand">
            <span className="logo-mark" aria-hidden="true">
              HB
            </span>
            Handy Brit &copy; {year}
          </p>
          <p className="footer-tagline">
            Professional handyman services across the UK.
          </p>
          <Link className="footer-top" href="/#top">
            Back to top
          </Link>
        </div>
      </footer>
    </>
  );
}
