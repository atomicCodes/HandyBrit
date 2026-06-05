"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeNav = () => setNavOpen(false);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}`}
      id="top"
    >
      <div className="container header-inner">
        <Link className="logo" href="/#top" aria-label="Handy Brit home">
          <span className="logo-mark" aria-hidden="true">
            HB
          </span>
          <span className="logo-text">
            Handy <em>Brit</em>
          </span>
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={navOpen}
          aria-controls="site-nav"
          aria-label={navOpen ? "Close menu" : "Open menu"}
          onClick={() => setNavOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav
          className={`site-nav${navOpen ? " is-open" : ""}`}
          id="site-nav"
          aria-label="Main"
        >
          <Link href="/#services" onClick={closeNav}>
            Services
          </Link>
          <Link href="/#why-us" onClick={closeNav}>
            Why us
          </Link>
          <Link href="/#request" className="nav-cta" onClick={closeNav}>
            Get a quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
