"use client";

import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation, whatsapp } from "@/lib/content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => Boolean(section));

    const updateActive = () => {
      const position = window.scrollY + window.innerHeight * 0.35;
      let current = "";
      for (const section of sections) {
        if (section.offsetTop <= position) current = section.id;
      }
      setActive((previous) => (previous === current ? previous : current));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const menuItems = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
    );
    const focusable = [
      ...menuItems,
      ...(toggleRef.current ? [toggleRef.current] : []),
    ];
    focusable[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#beranda" aria-label="Bali Usada, kembali ke beranda">
          <Image
            src="/images/logo.png"
            alt="Bali Usada"
            width={250}
            height={188}
            priority
            unoptimized
          />
        </a>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href.slice(1) ? "active" : undefined}
              aria-current={active === item.href.slice(1) ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="button button-gold header-cta"
          href={whatsapp("Halo Bali Usada, saya ingin mendaftar kelas meditasi.")}
          target="_blank"
          rel="noreferrer"
        >
          Daftar kelas
          <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
        </a>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <div
        ref={menuRef}
        id="mobile-navigation"
        className={`mobile-navigation${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Navigasi seluler">
          <a href="#beranda" onClick={() => setOpen(false)}>
            Beranda
          </a>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mobile-contact">
          <a href="mailto:info@baliusada.com">info@baliusada.com</a>
          <a href="tel:+62816571253">+62 81 657 1253</a>
          <a
            className="button button-gold"
            href={whatsapp("Halo Bali Usada, saya ingin mendaftar kelas meditasi.")}
            target="_blank"
            rel="noreferrer"
          >
            Daftar kelas
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
    </header>
  );
}
