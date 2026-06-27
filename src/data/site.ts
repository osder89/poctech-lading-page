import {
  AppWindow,
  ArrowUpRight,
  BadgeCheck,
  Blocks,
  BrainCircuit,
  Code2,
  DatabaseZap,
  Gauge,
  Globe2,
  LayoutDashboard,
  MessageCircle,
  MonitorSmartphone,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";

export const siteConfig = {
  name: "PocTech",
  tagline: "Software a medida",
  email: "poctech.contactos@gmail.com",
  phone: "78575353",
  whatsapp: "https://wa.me/59178575353",
};

export const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
];

export const heroMetrics = [
  { value: "30+", label: "proyectos entregados" },
  { value: "4-8 sem", label: "MVP promedio" },
  { value: "100%", label: "codigo a tu nombre" },
];

export const services = [
  {
    title: "Landing pages de alto impacto",
    description:
      "Paginas rapidas, responsive y enfocadas en convertir visitas en contactos reales.",
    icon: Globe2,
  },
  {
    title: "Webs a medida",
    description:
      "Sitios corporativos, portales y experiencias digitales con administracion simple.",
    icon: AppWindow,
  },
  {
    title: "Sistemas internos",
    description:
      "Dashboards, CRMs, paneles operativos, flujos de aprobacion y automatizaciones.",
    icon: LayoutDashboard,
  },
  {
    title: "Apps moviles",
    description:
      "Aplicaciones moviles para clientes, equipos comerciales, operaciones y servicios.",
    icon: Smartphone,
  },
  {
    title: "Integraciones y APIs",
    description:
      "Conectamos pagos, ERPs, CRMs, WhatsApp, reportes y servicios externos.",
    icon: DatabaseZap,
  },
  {
    title: "Automatizacion con IA",
    description:
      "Asistentes, clasificadores, flujos inteligentes y herramientas para reducir trabajo manual.",
    icon: BrainCircuit,
  },
];

export const processSteps = [
  {
    title: "Descubrimiento",
    description:
      "Aterrizamos objetivos, usuarios, procesos y prioridades para evitar construir de mas.",
  },
  {
    title: "Prototipo",
    description:
      "Disenamos pantallas clave, arquitectura y alcance para validar antes de programar.",
  },
  {
    title: "Desarrollo",
    description:
      "Construimos por entregas cortas, con demos frecuentes y codigo mantenible.",
  },
  {
    title: "Lanzamiento",
    description:
      "Publicamos, medimos, capacitamos y dejamos una base lista para evolucionar.",
  },
];

export const stack = [
  "Next.js",
  "React",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "Tailwind",
  "Flutter",
  "Docker",
  "AWS",
  "OpenAI",
];

export const projects = [
  {
    title: "Landing inmobiliaria",
    category: "Landing page",
    result: "+42% mas leads calificados",
    description:
      "Pagina enfocada en captacion con formulario rapido, analitica y secciones para mostrar proyectos.",
    image: "/projects/real-landing-inmobiliaria.png",
    icon: Rocket,
  },
  {
    title: "Panel operativo logistico",
    category: "Sistema a medida",
    result: "8 horas semanales ahorradas",
    description:
      "Dashboard para seguimiento de tareas, estados, responsables e indicadores de operacion.",
    image: "/projects/real-panel-logistico.png",
    icon: Workflow,
  },
  {
    title: "App comercial B2B",
    category: "App mobile",
    result: "Seguimiento en tiempo real",
    description:
      "Aplicacion para registro de visitas, pipeline comercial y sincronizacion con panel web.",
    image: "/projects/real-app-comercial.png",
    icon: MonitorSmartphone,
  },
  {
    title: "Portal de reservas",
    category: "Web app",
    result: "Agenda digital 24/7",
    description:
      "Sistema para gestionar horarios, disponibilidad, clientes y confirmaciones automaticas.",
    image: "/projects/real-portal-reservas.png",
    icon: AppWindow,
  },
  {
    title: "Automatizacion WhatsApp",
    category: "Integracion",
    result: "Respuestas en segundos",
    description:
      "Flujo conectado a formularios, CRM y mensajes para reducir atencion manual repetitiva.",
    image: "/projects/real-whatsapp-automation.png",
    icon: MessageCircle,
  },
  {
    title: "Dashboard financiero",
    category: "Business intelligence",
    result: "Reportes claros por gerencia",
    description:
      "Indicadores, filtros y reportes visuales para tomar decisiones sin hojas sueltas.",
    image: "/projects/real-dashboard-financiero.png",
    icon: LayoutDashboard,
  },
];

export const advantages = [
  { icon: Gauge, text: "Performance y SEO desde el primer sprint" },
  { icon: ShieldCheck, text: "Arquitectura preparada para crecer" },
  { icon: Blocks, text: "Componentes reutilizables y mantenibles" },
  { icon: BadgeCheck, text: "Entrega documentada y transferencia clara" },
];

export const testimonials = [
  {
    quote:
      "PocTech nos ayudo a pasar de una idea suelta a una plataforma clara, rapida y lista para operar.",
    author: "Gerente de Operaciones",
    company: "Empresa de servicios",
  },
  {
    quote:
      "La landing quedo limpia, rapida y empezo a generar contactos desde la primera semana.",
    author: "Founder",
    company: "Startup local",
  },
  {
    quote:
      "Valoramos que explican decisiones tecnicas sin complicar el negocio. Eso acelero todo.",
    author: "Direccion Comercial",
    company: "B2B regional",
  },
];

export const quickActions = [
  {
    label: "Cotizar proyecto",
    href: "#contacto",
    icon: ArrowUpRight,
  },
  {
    label: "Hablar por WhatsApp",
    href: siteConfig.whatsapp,
    icon: MessageCircle,
  },
];

export const heroCapabilities = [
  { icon: Code2, label: "Codigo limpio" },
  { icon: Sparkles, label: "UX moderna" },
  { icon: ShieldCheck, label: "Base escalable" },
];
