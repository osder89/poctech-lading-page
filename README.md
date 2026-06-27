# PocTech Landing Page

Landing page corporativa para PocTech, una empresa enfocada en desarrollo de software a medida: landing pages, sitios web, sistemas internos, apps moviles, integraciones y automatizaciones.

El sitio esta construido con Next.js y busca presentar la marca de forma clara, moderna y orientada a conversion. Incluye secciones de servicios, proceso de trabajo, proyectos realizados, testimonios, contacto y formulario conectado a WhatsApp.

## Caracteristicas

- Hero principal con mockups visuales de productos digitales.
- Carrusel de proyectos con capturas tipo producto.
- Animaciones al hacer scroll que se repiten al volver a cada seccion.
- Formulario de contacto que abre WhatsApp con el mensaje precargado.
- Logo y favicon optimizados en varios tamanos.
- Diseno responsive para desktop y mobile.
- Navegacion por secciones con anclas internas.
- Configuracion de npm apuntando al registry oficial.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- Playwright para validacion visual
- Sharp para generacion/optimizacion de assets

## Estructura

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    landing/
      ContactForm.tsx
      HeroShowcase.tsx
      LandingPage.tsx
      ProjectsCarousel.tsx
    layout/
      Footer.tsx
      Header.tsx
    ui/
      ButtonLink.tsx
      Reveal.tsx
      SectionHeading.tsx
  data/
    site.ts
public/
  brand/
  hero/
  projects/
```

## Datos principales

La informacion editable del sitio esta centralizada en:

```text
src/data/site.ts
```

Ahi se configuran:

- Nombre de marca
- Correo
- Telefono
- Link de WhatsApp
- Navegacion
- Servicios
- Proyectos
- Testimonios
- Tecnologias

La configuracion SEO esta en:

```text
src/data/seo.ts
```

Actualmente la URL base es:

```text
https://poctech.vercel.app
```

Cuando exista un dominio propio, se puede cambiar desde `src/data/seo.ts` o configurar la variable `NEXT_PUBLIC_SITE_URL` en Vercel.

## Instalacion

El proyecto incluye `.npmrc` para usar el registry oficial de npm:

```text
registry=https://registry.npmjs.org/
```

Instalar dependencias:

```bash
npm install
```

## Ejecutar en desarrollo

Para levantar el proyecto en el puerto 4090:

```bash
npm run dev -- -p 4090
```

Luego abrir:

```text
http://127.0.0.1:4090
```

## Scripts disponibles

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Build de produccion

```bash
npm run build
npm run start
```

Si se necesita levantar produccion en un puerto especifico:

```bash
npm run start -- -p 4090
```

## Contacto

El formulario de la seccion de contacto abre WhatsApp con un mensaje armado a partir de los campos del formulario.

Contacto configurado actualmente:

- Email: poctech.contactos@gmail.com
- WhatsApp: 59178575353

## SEO

El proyecto incluye la base tecnica para indexacion:

- Metadata global para titulo, descripcion y keywords.
- Canonical hacia la URL principal.
- Open Graph y Twitter Card con imagen social.
- `robots.txt`.
- `sitemap.xml`.
- `manifest.webmanifest`.
- Schema JSON-LD para Organization, WebSite y Service.

Despues del despliegue, revisar:

```text
https://poctech.vercel.app/robots.txt
https://poctech.vercel.app/sitemap.xml
```

Luego enviar el sitemap en Google Search Console.

## Notas de mantenimiento

- Mantener imagenes publicas dentro de `public/brand`, `public/hero` y `public/projects`.
- Para cambiar datos comerciales, editar `src/data/site.ts`.
- Para cambiar estilos globales o animaciones, editar `src/app/globals.css`.
- Antes de subir cambios, correr:

```bash
npm run lint
npm run build
```
