"use client";
import { useState, useEffect } from "react";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        className="hamburger"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-nav"
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        id="mobile-nav"
        className={`mobile-nav-overlay${open ? " open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <button
          className="mobile-nav-close"
          onClick={close}
          aria-label="Close navigation menu"
        >
          ✕
        </button>
        <a href="#hero"         onClick={close}>Home</a>
        <a href="#courses"      onClick={close}>Courses</a>
        <a href="#about"        onClick={close}>About</a>
        <a href="#testimonials" onClick={close}>Reviews</a>
        <a href="#faq"          onClick={close}>FAQ</a>
        <a href="#contact"      onClick={close}>Contact</a>
      </nav>
    </>
  );
}
