<p align="center">
  <img src="./docs/banner.svg" width="100%" alt="Maison Olfactive: tienda inmersiva de perfumes de autor" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TanStack-Start-FF4154?style=flat-square" alt="TanStack Start" />
  <img src="https://img.shields.io/badge/Tailwind-CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer-Motion-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Workers" />
</p>

# Maison Olfactive

Tienda de perfumes de diseñador contada como una experiencia: cada fragancia ocupa toda la pantalla con su botella, su color, sus notas y su historia, y el usuario pasa de una a otra con animaciones fluidas.

## Qué tiene

- 🎞️ **Narrativa de un producto a la vez**: título gigante, botella con brillo del color de la fragancia y notas olfativas.
- 🖱️ **Interacción con el cursor**: la botella sigue el movimiento con resortes de Framer Motion.
- 🧭 **Navegación entre fragancias** con transiciones de entrada y salida (`AnimatePresence`).
- 📱 **Diseño adaptable** de escritorio a móvil.
- ⚡ **Renderizado en el servidor** con TanStack Start, listo para desplegar en Cloudflare Workers.

## Estructura

```
maison-olfactive/
├─ public/              # imágenes de las botellas
├─ src/
│  ├─ routes/
│  │  ├─ __root.tsx     # documento, metadatos y fuentes
│  │  └─ index.tsx      # catálogo y experiencia de cada perfume
│  ├─ components/ui/    # componentes base (Radix + Tailwind)
│  └─ styles.css        # tema y tipografía
├─ vite.config.ts
└─ wrangler.jsonc       # despliegue en Cloudflare
```

## Cómo correrlo

```bash
git clone https://github.com/edison010/maison-olfactive.git
cd maison-olfactive
npm install        # o bun install
npm run dev
```

## Nota

Proyecto de portafolio. Las marcas y nombres de perfumes pertenecen a sus dueños y se usan solo como contenido de demostración; los precios son referenciales.

---

<sub>Quito, Ecuador · <a href="https://github.com/edison010">@edison010</a></sub>
