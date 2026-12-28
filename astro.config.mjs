import { defineConfig } from 'astro/config'

// Landing estática de la suite FX Lab. GitHub Pages la publica desde el
// workflow .github/workflows/deploy.yml. Con un dominio propio, cambiar `site`
// y añadir public/CNAME.
export default defineConfig({
  site: 'https://fxlab-org.github.io',
  server: { port: 4322 },
  // Igual que la landing de FX Planner: inglés en la raíz y español bajo /es/.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
})
