"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { business, waLink } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";

const links = [
  { href: "#packages", label: "Packages" },
  { href: "#prices", label: "Price list" },
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#book", label: "Book" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "header scrolled" : "header"}>
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <img src="/logo.png" alt="" width={48} height={48} />
          <span>
            <strong>LAKSHMI</strong>
            <small>Home Care Services</small>
          </span>
        </a>

        <nav className={open ? "nav open" : "nav"} aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a className="nav-call" href={`tel:+91${business.phone}`}>
            <Phone size={16} /> {business.phoneDisplay}
          </a>
        </nav>

        <div className="header-actions">
          <a className="btn btn-wa btn-sm hide-sm" href={waLink("Hi Lakshmi Home Care 👋 I'd like to book a service.")} target="_blank" rel="noopener">
            <WhatsAppIcon size={18} /> WhatsApp
          </a>
          <button className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
