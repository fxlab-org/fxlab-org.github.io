/** Datos del sitio que se comparten entre páginas. Los textos van en src/i18n y en cada página. */

export const GITHUB_URL = 'https://github.com/fxlab-org'

/** Enlaces de los productos. null = todavía no hay nada público que enlazar. */
export const LINKS = {
  planner: 'https://fxplanner.dev',
  code: null,
  cut: null,
  stack: 'https://github.com/fxlab-org/fx-stack',
} satisfies Record<string, string | null>
