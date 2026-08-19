# Digital Bank Landing Page

Solución responsive al challenge [Digital Bank Landing Page](https://www.frontendmentor.io/challenges/digital-bank-landing-page-WaUhkoDN) de Frontend Mentor.

El encargo es construir una landing lo más fiel posible al diseño, con un layout que funcione de móvil (375px) a desktop (1440px).

## El challenge

Las personas usuarias deben poder:

- Ver el layout óptimo según el tamaño de pantalla
- Ver estados hover y focus en los elementos interactivos
- Abrir y cerrar el menú de navegación en móvil

## Qué hicimos

- Header con nav de desktop, CTA y menú hamburguesa en pantallas pequeñas
- Hero apilado en móvil y en dos columnas en desktop (texto a la izquierda, fondo e imagen de mockups a la derecha)
- Features y últimos artículos como cards reutilizables
- Footer en dos grupos: marca y links a la izquierda, CTA y copyright a la derecha
- Tokens del style guide: Public Sans, cuerpo a 18px, azul / verde / cyan primarios y paleta neutra
- Estados hover en botones, nav, links del footer y títulos de artículos
- Refactor para que `App` solo componga la página: layouts para el marco, sections para el contenido y components para las piezas de UI

## Hecho con

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- Flexbox y CSS Grid con enfoque mobile-first

## Estructura del proyecto

```
src/
  layouts/       Header, footer y marco principal
  sections/      Hero, features, articles
  components/    Button, Feature, Article
  assets/        Imágenes e iconos del challenge
  App.tsx        Composición de la página
```

## Cómo empezar

```bash
npm install
npm run dev
```

Abre la URL local que imprime Vite (normalmente `http://localhost:5173`).

```bash
npm run build    # build de producción
npm run preview  # previsualizar el build
npm run lint     # ESLint
```

## Despliegue

El sitio se publica en GitHub Pages con Actions al hacer push a `main` (también se puede lanzar a mano desde la pestaña Actions).

La primera vez hay que activar Pages en el repo:

1. **Settings → Pages**
2. **Source:** GitHub Actions

La URL queda en: [https://ale96glz.github.io/digital-bank-landing-page-/](https://ale96glz.github.io/digital-bank-landing-page-/)

En CI, Vite usa `base: '/digital-bank-landing-page-/'` para que los assets carguen bien. En local el `base` sigue siendo `/`.

## Style guide

Anchos de diseño: **375px** (móvil) y **1440px** (desktop).

| Token | Valor |
| --- | --- |
| Blue 950 | `hsl(233, 26%, 24%)` |
| Green 500 | `hsl(136, 64%, 51%)` |
| Cyan 400 | `hsl(192, 69%, 51%)` |
| Gray 600 | `hsl(233, 8%, 62%)` |
| Fuente | [Public Sans](https://fonts.google.com/specimen/Public+Sans) 300 / 400 / 700 |
| Cuerpo | 18px |

El detalle completo está en [`style-guide.md`](./style-guide.md).

## Autor

Alejandro González

- Challenge: [Digital Bank Landing Page](https://www.frontendmentor.io/challenges/digital-bank-landing-page-WaUhkoDN)
