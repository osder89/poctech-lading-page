import Image from "next/image";
import Link from "next/link";
import { Mail, PhoneCall } from "lucide-react";
import { navItems, services, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1.3fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative h-12 w-12 overflow-hidden rounded-lg">
              <Image src="/brand/poctech-mark.svg" alt="Logo PocTech" fill sizes="48px" className="object-contain" />
            </span>
            <div>
              <strong className="block text-xl text-[var(--ink)]">{siteConfig.name}</strong>
              <span className="text-sm font-bold text-[var(--brand-dark)]">{siteConfig.tagline}</span>
            </div>
          </div>
          <p className="mt-5 max-w-md leading-7 text-[var(--muted-text)]">
            Creamos landing pages, sitios web, sistemas internos y apps moviles con foco en negocio, rendimiento y mantenimiento real.
          </p>
          <div className="mt-6 grid gap-3 text-sm font-semibold text-[var(--ink)]">
            <a className="footer-contact" href={`mailto:${siteConfig.email}`}>
              <Mail size={17} />
              {siteConfig.email}
            </a>
            <a className="footer-contact" href={`tel:${siteConfig.phone}`}>
              <PhoneCall size={17} />
              {siteConfig.phone}
            </a>
          </div>
        </div>

        <div>
          <h3 className="footer-title">Servicios</h3>
          <ul className="grid gap-3">
            {services.slice(0, 5).map((service) => (
              <li key={service.title}>
                <Link className="footer-link" href="#servicios">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-title">Navegacion</h3>
          <ul className="grid gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link className="footer-link" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-black/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-[var(--muted-text)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>Copyright 2026 PocTech. Todos los derechos reservados.</p>
          <Link href="#contacto" className="font-bold text-[var(--ink)]">
            Empezar proyecto
          </Link>
        </div>
      </div>
    </footer>
  );
}
