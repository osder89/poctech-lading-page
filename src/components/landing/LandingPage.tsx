import Image from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  Mail,
  PhoneCall,
  Quote,
  Star,
} from "lucide-react";
import {
  advantages,
  heroMetrics,
  processSteps,
  quickActions,
  services,
  siteConfig,
  stack,
  testimonials,
} from "@/data/site";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/landing/ContactForm";
import { HeroShowcase } from "@/components/landing/HeroShowcase";
import { ProjectsCarousel } from "@/components/landing/ProjectsCarousel";

export function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <AdvantagesSection />
        <ProcessSection />
        <StackSection />
        <ProjectsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <Link href="#inicio" className="scroll-up" aria-label="Volver arriba">
        <ArrowUp size={20} />
      </Link>
    </>
  );
}

function HeroSection() {
  return (
    <section id="inicio" className="hero-section">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:pb-28 lg:pt-40">
        <Reveal>
          <div>
            <p className="hero-eyebrow">
              Software, landing pages y sistemas a medida
            </p>
            <h1 className="hero-heading">
              PocTech crea productos digitales que venden, ordenan y escalan.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted-text)]">
              Desarrollamos landing pages, sitios web, sistemas internos, apps moviles e integraciones para empresas que necesitan tecnologia clara y lista para operar.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="#contacto">Cotizar proyecto</ButtonLink>
              <ButtonLink href="#proyectos" variant="secondary">
                Ver enfoque
              </ButtonLink>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {heroMetrics.map((item) => (
                <div key={item.label} className="hero-metric">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <HeroShowcase />
        </Reveal>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="servicios" className="section bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Servicios"
            title="Soluciones digitales para vender mas y trabajar mejor."
            description="Elegimos la tecnologia segun el objetivo: captacion, operacion, automatizacion o crecimiento."
            centered
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 70}>
                <article className="service-card">
                  <div className="service-icon">
                    <Icon size={30} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link href="#contacto" className="card-link">
                    Solicitar propuesta
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AdvantagesSection() {
  return (
    <section className="section bg-[var(--soft)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <div className="brand-card">
            <Image src="/brand/poctech-mark-512.png" alt="Logo PocTech" width={420} height={420} className="mx-auto rounded-2xl" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <SectionHeading
            eyebrow="Por que PocTech"
            title="Creamos con criterio de producto, no solo con pantallas bonitas."
            description="Cada entrega combina estrategia, diseno, desarrollo y soporte para que el proyecto sea util despues del lanzamiento."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {advantages.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="advantage-item">
                  <Icon size={22} />
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section id="proceso" className="section bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Proceso"
            title="Un flujo simple para pasar de idea a producto lanzado."
            centered
          />
        </Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 90}>
              <article className="process-card">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StackSection() {
  return (
    <section className="stack-section">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="section-eyebrow">Stack</p>
          <h2 className="mt-3 text-3xl font-black text-white">Tecnologias modernas, mantenibles y probadas.</h2>
        </div>
        <div className="stack-marquee" aria-label="Tecnologias">
          <div className="stack-track">
            {[...stack, ...stack].map((item, index) => (
              <span key={`${item}-${index}`}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="proyectos" className="section bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Proyectos hechos"
            title="Trabajos realizados para resolver problemas reales."
            description="Una muestra de proyectos digitales que podemos adaptar a tu operacion, rubro y presupuesto."
            centered
          />
        </Reveal>
        <Reveal delay={120}>
          <ProjectsCarousel />
        </Reveal>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="section bg-[var(--soft)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Clientes"
            title="Aliados que necesitaban claridad tecnica y velocidad."
            centered
          />
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.author} delay={index * 90}>
              <article className="testimonial-card">
                <Quote size={32} />
                <div className="my-5 flex gap-1 text-[var(--brand)]">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} size={17} fill="currentColor" />
                  ))}
                </div>
                <p>{item.quote}</p>
                <div className="mt-7 border-t border-black/10 pt-5">
                  <h3>{item.author}</h3>
                  <span>{item.company}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contacto" className="section bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Contacto"
            title="Cuentanos que quieres construir."
            description="Podemos ayudarte a definir alcance, tiempos y una primera version viable para lanzar rapido."
          />
          <div className="mt-8 grid gap-4">
            <a className="contact-row" href={`mailto:${siteConfig.email}`}>
              <Mail size={20} />
              {siteConfig.email}
            </a>
            <a className="contact-row" href={`tel:${siteConfig.phone}`}>
              <PhoneCall size={20} />
              {siteConfig.phone}
            </a>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link key={action.label} href={action.href} className="quick-action">
                  <Icon size={18} />
                  {action.label}
                </Link>
              );
            })}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <ContactForm projectTypes={services.map((service) => service.title)} />
        </Reveal>
      </div>
    </section>
  );
}
