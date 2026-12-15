/** Datos del sitio que se comparten entre páginas. Los textos van en src/i18n y en cada página. */

export const GITHUB_URL = 'https://github.com/fxlab-org'

/** Enlaces de los productos. null = todavía no hay nada público que enlazar. */
export const LINKS = {
  planner: 'https://fxcode.dev',
  code: null,
  cut: null,
  // Cuando el repo fxlab-org/fx-stack sea público, poner aquí su URL y
  // cambiar el estado de FX Stack en src/components/Home.astro.
  stack: null,
} satisfies Record<string, string | null>
