/**
 * Idiomas del sitio: inglés por defecto (en la raíz) y español bajo /es/,
 * igual que la landing de FX Planner.
 */
export const LOCALES = ['en', 'es'] as const
export type Locale = (typeof LOCALES)[number]

/** Ruta sin barra final (salvo la raíz y /es/). */
export const normalize = (path: string) => {
  const clean = path.replace(/\/index\.html$/, '').replace(/\/+$/, '')
  if (clean === '') return '/'
  if (clean === '/es') return '/es/'
  return clean
}

export const localeFromPath = (path: string): Locale => (/^\/es(\/|$)/.test(path) ? 'es' : 'en')

/** Cada página en los dos idiomas. Lo usan el selector, el hreflang y la redirección. */
export const ROUTES: { en: string; es: string }[] = [{ en: '/', es: '/es/' }]

/** La misma página en cada idioma, o null si no tiene pareja. */
export const alternatesOf = (path: string) =>
  ROUTES.find((route) => route.en === normalize(path) || route.es === normalize(path)) ?? null

/** Textos comunes del sitio (cabecera, pie, layout). */
export const UI = {
  en: {
    title: 'FX Lab — Open tools for building with agents',
    description:
      'FX Lab is a suite of open tools for building software with AI agents: FX Planner, FX Code, FX Cut and FX Stack. Each one works on its own; together they are a suite.',
    home: 'FX Lab, home',
    nav: [
      { href: '/#products', label: 'Products' },
      { href: '/#plan', label: 'Plan' },
    ],
    mainNav: 'Main',
    footerNav: 'Footer',
    github: 'FX Lab on GitHub',
    cta: 'PRODUCTS →',
    footerFig: 'FX Lab · Suite plan · Sheet 1 of 1',
    language: 'Language',
    themeTo: { light: 'Switch to light theme', dark: 'Switch to dark theme' },
  },
  es: {
    title: 'FX Lab — Herramientas abiertas para construir con agentes',
    description:
      'FX Lab es una suite de herramientas abiertas para construir software con agentes de IA: FX Planner, FX Code, FX Cut y FX Stack. Cada una sirve por su cuenta; juntas forman una suite.',
    home: 'FX Lab, inicio',
    nav: [
      { href: '/es/#productos', label: 'Productos' },
      { href: '/es/#plan', label: 'Plan' },
    ],
    mainNav: 'Principal',
    footerNav: 'Pie de página',
    github: 'FX Lab en GitHub',
    cta: 'PRODUCTOS →',
    footerFig: 'FX Lab · Plano de la suite · Hoja 1 de 1',
    language: 'Idioma',
    themeTo: { light: 'Cambiar a tema claro', dark: 'Cambiar a tema oscuro' },
  },
} satisfies Record<Locale, unknown>
