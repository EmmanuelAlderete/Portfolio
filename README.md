# Darío Alderete — Portfolio Infinity

Portfolio personal de grado empresarial construido con **Next.js 15**, **TypeScript** y **Motion**. Estética "Minimalismo Cinético de Alta Costura".

---

## 🚀 Stack

| Herramienta | Versión | Rol |
|---|---|---|
| Next.js | 15 | Framework (App Router, SSR) |
| React | 19 | UI |
| TypeScript | 5.6 | Type safety |
| Motion | 11 | Animaciones |
| Tailwind CSS | 4 | Utilidades CSS |
| clsx | 2 | Conditional classes |

---

## 📁 Estructura

```
src/
├── app/
│   ├── globals.css        # Tokens CSS + reset + keyframes
│   ├── layout.tsx         # Root layout (SSR metadata + OG)
│   └── page.tsx           # Home page (Server Component)
│
├── components/
│   ├── cursor/
│   │   ├── CursorLayer.tsx    # Cursor inteligente context-aware
│   │   └── Spotlight.tsx      # Radial light que sigue el mouse
│   │
│   ├── layout/
│   │   ├── RootShell.tsx      # Client shell + CursorContext
│   │   ├── Header.tsx         # Nav fija con glass scroll effect
│   │   ├── Footer.tsx         # Footer Server Component
│   │   └── Loader.tsx         # Intro loader animado
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx        # Hero con planeta + typewriter
│   │   ├── AboutSection.tsx       # Info bento grid
│   │   ├── ProjectsSection.tsx    # Bento grid con 3D tilt
│   │   ├── TechStackSection.tsx   # Grid con partículas canvas
│   │   ├── ExperienceSection.tsx  # Timeline animado
│   │   └── ContactSection.tsx     # Contacto + redes sociales
│   │
│   └── ui/
│       ├── RevealWrapper.tsx   # Scroll reveal (IntersectionObserver)
│       ├── TechPill.tsx        # Pills con accent color
│       ├── SectionLabel.tsx    # Label numerado con regla
│       └── MagneticButton.tsx  # Botón con efecto magnético + wave
│
├── data/
│   └── index.ts           # ← EDITAR AQUÍ para personalizar contenido
│
├── hooks/
│   ├── useCursor.ts           # Estado del cursor
│   ├── useScrollReveal.ts     # IntersectionObserver hook
│   ├── useTypewriter.ts       # Typewriter animado
│   └── useMagneticButton.ts   # Efecto magnético
│
├── lib/
│   └── utils.ts           # cn(), accentMap, clamp, lerp
│
└── types/
    └── index.ts           # Todas las interfaces TypeScript
```

---

## ⚡ Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Variables de entorno (opcional)
cp .env.example .env.local

# 3. Desarrollo
npm run dev

# 4. Build de producción
npm run build && npm start

# 5. Type check
npm run type-check
```

---

## ✏️ Personalización

**Todo el contenido del sitio vive en un único archivo:**

```
src/data/index.ts
```

Allí encontrás:
- `siteConfig` — nombre, email, URL, OG image, redes sociales
- `navLinks` — links de navegación
- `roles` — palabras del typewriter
- `projects` — tarjetas de proyectos con tech stack y links
- `techStack` — iconos y colores del grid de habilidades
- `experiences` — timeline de experiencia laboral

---

## 🎨 Paleta de acentos

| Key | Color | Uso |
|---|---|---|
| `em` | `#10b981` Emerald | |
| `co` | `#3b82f6` Cobalt | |
| `am` | `#f59e0b` Amber | |
| `ro` | `#f43f5e` Rose | |
| `li` | `#8b5cf6` Lilac | |

---

## 🖥️ Características de UI

- **Cursor inteligente**: cambia forma según el contexto (texto, proyecto, botón)
- **Spotlight**: luz radial que sigue el mouse
- **Grain overlay**: textura de ruido estático sobre todo el sitio
- **Planeta hero**: arco giratorio con parallax al mover el mouse
- **Bento grid 3D**: tilt perspective siguiendo el cursor por tarjeta
- **Tech particles**: burst de partículas al pasar sobre cada tecnología
- **Timeline animado**: línea que se dibuja al hacer scroll
- **Botones magnéticos**: pull effect + glossy wave en hover
- **Typewriter**: cicla entre roles con efecto de escritura/borrado
- **Scroll reveal**: fade + slide-up con stagger por sección

---

## 📦 Producción

```bash
npm run build
```

Desplegable en **Vercel** sin configuración adicional. Para otros proveedores, el output es estático compatible con cualquier hosting Node.js.

---

## 📝 Licencia

Uso personal. © 2026 Darío Alderete.
