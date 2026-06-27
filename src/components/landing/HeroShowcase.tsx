"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { heroCapabilities } from "@/data/site";

const screens = [
  {
    label: "Landing",
    title: "Campanas que convierten",
    image: "/hero/hero-landing-real.png",
  },
  {
    label: "Sistema",
    title: "Paneles para operar",
    image: "/hero/hero-system-real.png",
  },
  {
    label: "Mobile",
    title: "Apps listas para crecer",
    image: "/hero/hero-mobile-real.png",
  },
];

export function HeroShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % screens.length);
    }, 3600);

    return () => window.clearInterval(interval);
  }, []);

  const screen = screens[active];

  return (
    <div className="hero-showcase" aria-label="Vista previa de soluciones">
      <div className="browser-bar">
        <span />
        <span />
        <span />
      </div>
      <div className="showcase-real-screen">
        <Image
          key={screen.image}
          src={screen.image}
          alt={`Captura de ${screen.title}`}
          fill
          sizes="(max-width: 1024px) 92vw, 560px"
          className="object-cover animate-soft-screen"
          priority
        />
      </div>
      <div className="capability-row">
        {heroCapabilities.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="capability-pill">
              <Icon size={17} />
              {item.label}
            </div>
          );
        })}
      </div>
      <div className="showcase-dots">
        {screens.map((item, index) => (
          <button
            key={item.label}
            className={active === index ? "is-active" : ""}
            aria-label={`Ver ${item.label}`}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}
