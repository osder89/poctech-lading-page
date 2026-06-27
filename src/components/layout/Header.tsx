"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, siteConfig } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6">
        <Link href="#inicio" className="flex items-center gap-3">
          <span className="relative grid h-12 w-12 place-items-center overflow-hidden rounded-lg">
            <Image src="/brand/poctech-mark.svg" alt="Logo PocTech" fill sizes="48px" className="object-contain" priority />
          </span>
          <span>
            <span className="block text-xl font-black text-[var(--ink)]">
              {siteConfig.name}
            </span>
            <span className="block text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-dark)]">
              {siteConfig.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a className="phone-link" href={`tel:${siteConfig.phone}`}>
            {siteConfig.phone}
          </a>
          <ButtonLink href="#contacto">Cotizar</ButtonLink>
        </div>

        <button className="icon-button mobile-menu-trigger" aria-label="Abrir menu" onClick={() => setOpen(true)}>
          <Menu size={24} />
        </button>
      </div>

      <div className={`mobile-menu ${open ? "is-open" : ""}`}>
        <div className="flex items-center justify-between border-b border-black/10 p-5">
          <strong>Menu</strong>
          <button className="icon-button" aria-label="Cerrar menu" onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
        </div>
        <nav className="grid gap-1 p-5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-3 font-bold text-[var(--ink)] hover:bg-[var(--brand-soft)]"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
