# DigitalSoft — Landing Page

Landing page corporativa de **DigitalSoft**, empresa de desarrollo web, software a medida y consultoría tecnológica con base en Panamá. Construida con React + Vite + Tailwind CSS v4.

---

## Índice

1. [Vista general](#vista-general)
2. [Stack tecnológico](#stack-tecnológico)
3. [Paleta de colores](#paleta-de-colores)
4. [Estructura del proyecto](#estructura-del-proyecto)
5. [Requisitos previos](#requisitos-previos)
6. [Instalación y desarrollo](#instalación-y-desarrollo)
7. [Scripts disponibles](#scripts-disponibles)
8. [Secciones y componentes](#secciones-y-componentes)
9. [Configuración de EmailJS](#configuración-de-emailjs)
10. [Personalización de contenido](#personalización-de-contenido)
11. [Deploy](#deploy)
12. [Notas de rendimiento](#notas-de-rendimiento)

---

## Vista general

El landing está diseñado con un esquema visual alternado de secciones oscuras (`#0A2540`) y claras (`#F2F4F7`), usando gradientes azul→púrpura (`#2F80ED → #6C5CE7`) como acento de marca. Incluye animaciones CSS, contadores animados, partículas de código flotantes y un marquee infinito de tecnologías.

**Secciones incluidas:**

| # | Sección       | Descripción                                          |
|---|---------------|------------------------------------------------------|
| 1 | Hero          | Pantalla completa con headline, CTAs y stats animadas |
| 2 | Tech Ticker   | Marquee scrolling con 24 tecnologías                 |
| 3 | Servicios     | 6 tarjetas de servicios                              |
| 4 | Nosotros      | Propuesta de valor + 4 stats                         |
| 5 | Equipo        | Samuel Vásquez (CEO) + 5 agentes de IA               |
| 6 | Portafolio    | 6 proyectos con tags de tecnología                   |
| 7 | CTA Banner    | Sección de conversión con efecto glassmorphism       |
| 8 | Contacto      | Formulario funcional con EmailJS                     |
| 9 | Footer        | Links, redes sociales, info de contacto              |

---

## Stack tecnológico

| Tecnología              | Versión   | Uso                                       |
|-------------------------|-----------|-------------------------------------------|
| React                   | ^18.3.1   | Framework UI                              |
| Vite                    | ^5.4.8    | Bundler y dev server                      |
| Tailwind CSS            | ^4.2.2    | Utilidades CSS                            |
| @tailwindcss/vite       | ^4.2.2    | Plugin de Tailwind para Vite              |
| @vitejs/plugin-react    | ^4.3.1    | Soporte JSX y Fast Refresh                |
| lucide-react            | ^0.446.0  | Librería de íconos SVG                    |
| @emailjs/browser        | ^4.4.1    | Envío de emails desde el frontend         |

---

## Paleta de colores

```css
:root {
  --primary:    #0A2540;  /* Azul marino oscuro — fondos dark, navbar */
  --secondary:  #2F80ED;  /* Azul eléctrico — CTAs, links, íconos     */
  --accent:     #6C5CE7;  /* Púrpura — gradientes, badges de IA       */
  --text:       #1C1C1E;  /* Texto principal en secciones claras       */
  --background: #F2F4F7;  /* Fondo claro — secciones light             */
  --white:      #FFFFFF;  /* Tarjetas y superficies claras             */
}
```

**Gradiente de marca:**
```css
background: linear-gradient(135deg, #2F80ED 0%, #6C5CE7 100%);
```

**Uso por sección:**

| Sección      | Fondo      | Texto         |
|--------------|------------|---------------|
| Navbar       | `#0A2540`  | blanco        |
| Hero         | `#0A2540`  | blanco        |
| Tech Ticker  | `#071e35`  | blanco/opaco  |
| Servicios    | `#F2F4F7`  | `#0A2540`     |
| Nosotros     | `#0A2540`  | blanco        |
| Equipo       | `#F2F4F7`  | `#0A2540`     |
| Portafolio   | `#0A2540`  | blanco        |
| CTA Banner   | `#0A2540`  | blanco        |
| Contacto     | `#F2F4F7`  | `#0A2540`     |
| Footer       | `#071e35`  | blanco/opaco  |

---

## Estructura del proyecto

```
digitalsoft-landing/
│
├── public/
│   └── icon.svg                    # Favicon — hexágono con red neuronal
│
├── src/
│   ├── main.jsx                    # Entrada de React + StrictMode
│   ├── App.jsx                     # Composición de secciones + scroll reveal
│   ├── index.css                   # Variables CSS, animaciones globales
│   │
│   └── components/
│       ├── Logo.jsx                # SVG de la marca (hexágono neural)
│       ├── Navbar.jsx              # Barra de navegación fija
│       ├── Hero.jsx                # Sección hero + contadores + partículas
│       ├── TechTicker.jsx          # Marquee de tecnologías
│       ├── Services.jsx            # Grilla de 6 servicios
│       ├── About.jsx               # Propuesta de valor + stats
│       ├── Team.jsx                # Equipo humano + agentes IA
│       ├── Portfolio.jsx           # Grilla de proyectos
│       ├── CtaBanner.jsx           # Banner de conversión
│       ├── Contact.jsx             # Formulario + EmailJS
│       └── Footer.jsx              # Footer corporativo
│
├── index.html                      # HTML root + meta + fuentes Google
├── vite.config.js                  # Config Vite + plugin React + Tailwind
├── package.json                    # Dependencias del proyecto
└── README.md                       # Esta documentación
```

---

## Requisitos previos

- **Node.js** v18 o superior
- **npm** v9 o superior (o `pnpm` / `yarn`)

Verificar versiones instaladas:
```bash
node --version
npm --version
```

---

## Instalación y desarrollo

```bash
# 1. Clonar o descargar el proyecto
cd digitalsoft-landing

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

El servidor levanta en `http://localhost:5173` con Hot Module Replacement (HMR) activo.

---

## Scripts disponibles

| Comando           | Descripción                                              |
|-------------------|----------------------------------------------------------|
| `npm run dev`     | Inicia servidor de desarrollo con HMR en puerto 5173     |
| `npm run build`   | Genera build de producción en la carpeta `dist/`         |
| `npm run preview` | Sirve el build de producción localmente para revisión    |

---

## Secciones y componentes

### `Logo.jsx`
Logo SVG inline de DigitalSoft. Renderiza un hexágono con gradiente `#2F80ED → #6C5CE7` y 7 nodos de red neuronal interconectados. Acepta prop `size` (número, default `36`).

```jsx
import Logo from './components/Logo'
<Logo size={40} />
```

### `Navbar.jsx`
Barra fija con `position: fixed`. Al hacer scroll > 20px, aplica fondo `#0A2540/92` con `backdrop-filter: blur`. Incluye menú hamburguesa para mobile (< 768px). Los links navegan por `id` de sección con smooth scroll definido en CSS.

### `Hero.jsx`
Sección full-screen (`min-h-screen`) con:
- **Dot grid**: `radial-gradient` con dots `rgba(47,128,237,0.3)` cada 32px
- **Glow blobs**: 3 elementos circulares con `filter: blur(110px)`
- **Partículas de código**: 8 elementos CSS con animación `float-up` (definida en `index.css`)
- **CountUp**: Componente interno que usa `IntersectionObserver` + `requestAnimationFrame` para animar números al entrar en viewport con easing cúbico

### `TechTicker.jsx`
Dos filas de tecnologías scrolling infinito. Cada fila tiene 3 copias del array para el loop seamless. Usa animaciones CSS `marquee-fwd` y `marquee-rev` definidas en `index.css`. La máscara de bordes usa `maskImage` con gradiente transparente.

**Row 1** (izquierda): React, TypeScript, Next.js, Node.js, Python, PostgreSQL, MongoDB, Docker, AWS, Flutter, Vue.js, Tailwind

**Row 2** (derecha): GraphQL, Redis, Kubernetes, Firebase, Laravel, FastAPI, Spring Boot, MySQL, React Native, Figma, GitHub Actions, Supabase

### `Services.jsx`
Grilla 3×2 de tarjetas blancas sobre fondo `#F2F4F7`. Hover con `box-shadow` y `border` azul usando event handlers inline (compatible con Tailwind v4).

**Servicios:**
1. Desarrollo Web — `#2F80ED`
2. Software a Medida — `#6C5CE7`
3. Apps Móviles — `#2F80ED`
4. Bases de Datos — `#6C5CE7`
5. Consultoría IT — `#2F80ED`
6. Ciberseguridad — `#6C5CE7`

### `About.jsx`
Layout 2 columnas en desktop. Izquierda: texto + checklist. Derecha: 4 stat cards + tarjeta accent. Fondo oscuro `#0A2540`.

### `Team.jsx`
6 tarjetas sobre fondo `#F2F4F7`:

| Nombre           | Tipo    | Ícono          |
|------------------|---------|----------------|
| Samuel Vásquez   | Humano  | Silueta (CSS)  |
| ARIA             | AI Agent| BrainCircuit   |
| NEXUS            | AI Agent| Cpu            |
| LYRA             | AI Agent| Sparkles       |
| TITAN            | AI Agent| ShieldCheck    |
| SAGE             | AI Agent| BarChart3      |

Los agentes IA tienen badge azul `AI Agent`. Samuel tiene badge verde `Founder`.

### `Portfolio.jsx`
6 proyectos en grilla 3×2 sobre fondo `#0A2540`. Cada tarjeta tiene una barra de color accent en el top (cada proyecto con su color diferenciador).

### `CtaBanner.jsx`
Tarjeta `rounded-3xl` con fondo gradiente oscuro, grid background, glow blobs y trust badges. Botones: "Iniciar proyecto" y "Ver portafolio".

### `Contact.jsx`
Formulario con EmailJS. Layout 5 columnas: 2 para info de contacto + 3 para el formulario. Campos: nombre, email, asunto, selector de servicio, mensaje. Estados: `null | 'sending' | 'success' | 'error'`.

### `Footer.jsx`
3 columnas: Brand (logo + descripción + redes) · Navegación · Contacto. Barra inferior con año dinámico via `new Date().getFullYear()`.

---

## Configuración de EmailJS

El formulario de contacto usa [EmailJS](https://emailjs.com) para enviar emails directamente desde el frontend sin backend.

### Pasos:

**1. Crear cuenta en emailjs.com**

**2. Configurar un servicio de email**
- Ve a `Email Services` → `Add New Service`
- Conecta tu Gmail, Outlook, o cualquier proveedor SMTP
- Copia el **Service ID** (ej: `service_abc123`)

**3. Crear una plantilla**
- Ve a `Email Templates` → `Create New Template`
- Usa estas variables en el cuerpo de la plantilla:
  ```
  De: {{from_name}} <{{from_email}}>
  Asunto: {{subject}}
  Servicio: {{service}}
  Mensaje: {{message}}
  ```
- Copia el **Template ID** (ej: `template_xyz789`)

**4. Obtener tu Public Key**
- Ve a `Account` → `General`
- Copia la **Public Key** (ej: `abcXYZ123...`)

**5. Actualizar `Contact.jsx`**

Abre `src/components/Contact.jsx` y reemplazá las constantes al inicio del archivo:

```js
const EMAILJS_SERVICE_ID  = 'service_abc123'    // ← tu Service ID
const EMAILJS_TEMPLATE_ID = 'template_xyz789'   // ← tu Template ID
const EMAILJS_PUBLIC_KEY  = 'abcXYZ123...'      // ← tu Public Key
```

> **Nota de seguridad:** La Public Key de EmailJS está diseñada para ser pública. No expone credenciales sensibles.

---

## Personalización de contenido

### Cambiar datos de contacto

Editar `src/components/Contact.jsx` y `src/components/Footer.jsx`:
```js
// Contact.jsx — array contactInfo
{ icon: Mail,   label: 'Email',     value: 'tu-email@gmail.com' },
{ icon: Phone,  label: 'Teléfono',  value: '+507 0000-0000'     },
{ icon: MapPin, label: 'Ubicación', value: 'Tu Ciudad, País'    },
```

### Cambiar servicios

Editar el array `services` en `src/components/Services.jsx`.

### Cambiar proyectos del portafolio

Editar el array `projects` en `src/components/Portfolio.jsx`.

### Cambiar el equipo

Editar el array `members` en `src/components/Team.jsx`.

### Cambiar estadísticas del Hero

Editar el array de stats en `src/components/Hero.jsx`:
```jsx
{ target: 50, suffix: '+', label: 'Clientes' },
```

### Actualizar el logo

El logo es un SVG inline en `src/components/Logo.jsx`. Para cambiar el gradiente, edita los `stopColor` en el `<linearGradient>`.

El favicon es `public/icon.svg` — reemplázalo con tu propio archivo SVG.

### Cambiar la paleta de colores

Todos los colores son inline styles que referencian los valores de la paleta. Para un cambio global, buscar y reemplazar:
- `#0A2540` → tu color primario
- `#2F80ED` → tu color secundario
- `#6C5CE7` → tu color acento
- `#F2F4F7` → tu color de fondo
- `#1C1C1E` → tu color de texto

---

## Deploy

### Vercel (recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy desde la raíz del proyecto
vercel

# Para producción
vercel --prod
```

O conectar el repositorio directamente en [vercel.com](https://vercel.com) → `New Project` → importar repo → Vercel detecta Vite automáticamente.

### Netlify

```bash
# Build
npm run build

# Subir la carpeta dist/ en netlify.com
# O usar Netlify CLI:
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

**Configuración importante para Netlify:** crear archivo `public/_redirects`:
```
/*  /index.html  200
```

### GitHub Pages

```bash
# Instalar gh-pages
npm install --save-dev gh-pages

# Agregar a package.json:
# "homepage": "https://usuario.github.io/repo",
# "scripts": { "deploy": "gh-pages -d dist" }

npm run build
npm run deploy
```

Actualizar `vite.config.js`:
```js
export default defineConfig({
  base: '/nombre-del-repo/',
  plugins: [react(), tailwindcss()],
})
```

---

## Notas de rendimiento

- **Fuente Inter**: cargada via Google Fonts con `preconnect` para reducir latencia.
- **Animaciones CSS**: todas las animaciones usan `transform` y `opacity` (propiedades compositeadas por el browser, no causan reflow).
- **CountUp**: usa `requestAnimationFrame` + `IntersectionObserver` para activarse solo cuando el elemento es visible.
- **Marquee**: usa `will-change: transform` implícito por la animación CSS para activar aceleración GPU.
- **Imágenes**: el proyecto no usa imágenes de raster — solo SVGs inline y CSS, lo que elimina las peticiones HTTP de assets visuales.
- **Build size**: Vite genera un bundle optimizado con tree-shaking. El build de producción (`npm run build`) incluye minificación y code-splitting automático.

---

## Licencia

© 2025 DigitalSoft — Panamá. Todos los derechos reservados.

---

## Contacto

**DigitalSoft**
- Email: hola@digitalsoft507@gmail.com
- Teléfono: +507 6277-4449
- Ubicación: Panamá, Panamá
