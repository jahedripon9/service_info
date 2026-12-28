import { useEffect, useRef, useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const linkTabIndex = menuOpen ? 0 : -1;

  return (
    <header className="site-header">
      <div className="container">
        <a
          className="brand"
          href="#top"
          aria-label="মাষ্টার ফটোস্ট্যাট এন্ড কম্পিউটার — হোম"
        >
          <span className="mark" aria-hidden="true">
            মা
          </span>
          <span className="name display">
            মাষ্টার ফটোস্ট্যাট{" "}
            <span className="grad-text"> এন্ড কম্পিউটার</span>
            <small>অনলাইন সেবা কেন্দ্র · সিলেট</small>
          </span>
        </a>

        <nav className="nav" aria-label="প্রধান নেভিগেশন">
          <a href="#services">সেবা</a>
          <a href="#why">কেন আমরা</a>
          <a href="#faq">জিজ্ঞাসা</a>
          <a href="#contact">যোগাযোগ</a>
        </nav>

        <a className="btn btn-wa btn-sm header-cta" href="tel:01558745242">
          <span className="bi" aria-hidden="true">
            <svg
              className="ic"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <use href="#i-phone" />
            </svg>
          </span>
          ০১৫৫ ৮৭৪৫২৪২
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          id="navToggle"
          aria-expanded={menuOpen}
          aria-controls="mobileMenu"
          aria-label={menuOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <nav
        className={`mobile-menu${menuOpen ? " open" : ""}`}
        id="mobileMenu"
        aria-label="মোবাইল নেভিগেশন"
        aria-hidden={!menuOpen}
      >
        <a href="#services" tabIndex={linkTabIndex} onClick={closeMenu}>
          সেবা
        </a>
        <a href="#why" tabIndex={linkTabIndex} onClick={closeMenu}>
          কেন আমরা
        </a>
        <a href="#faq" tabIndex={linkTabIndex} onClick={closeMenu}>
          জিজ্ঞাসা
        </a>
        <a href="#contact" tabIndex={linkTabIndex} onClick={closeMenu}>
          যোগাযোগ
        </a>
        <a
          href="https://wa.me/8801558745242"
          target="_blank"
          rel="noopener"
          tabIndex={linkTabIndex}
          onClick={closeMenu}
        >
          WhatsApp: ০১৫৫ ৮৭৪৫২৪২
        </a>
      </nav>
    </header>
  );
}
