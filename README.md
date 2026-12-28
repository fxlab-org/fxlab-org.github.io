# FX Lab

Landing de la suite FX Lab, publicada en https://fxlab-org.github.io.

FX Lab hace herramientas abiertas para construir software con agentes de IA. Cada una sirve por su cuenta y juntas forman una suite:

| Producto | Qué hace | Estado |
| --- | --- | --- |
| [FX Planner](https://fxplanner.dev) | Planificador tipo Linear para proyectos con agentes | Disponible |
| FX Code | Orquestador de agentes de terminal (Claude Code, Codex, OpenCode) | Experimento |
| FX Cut | Editor de video | En desarrollo |
| [FX Stack](https://github.com/fxlab-org/fx-stack) | Skills open source para agentes | Disponible |

## Desarrollo

```sh
npm install
npm run dev      # http://localhost:4322
npm run build    # genera dist/
```

Sitio estático con [Astro](https://astro.build), sin backend ni login. Inglés en la raíz y español bajo `/es/`. Los estilos y componentes (cabecera, selector de idioma y de tema) vienen de la landing de FX Planner.

- Textos: `src/components/Home.astro` (página) y `src/i18n/index.ts` (cabecera y pie), en los dos idiomas.
- Enlaces de los productos: `src/data/site.ts`. Cuando un producto tenga algo público, poner su URL ahí.

## Publicación

Cada push a `main` construye el sitio y lo publica en GitHub Pages con `.github/workflows/deploy.yml` (Settings → Pages → Source: GitHub Actions). Para un dominio propio, añadir `public/CNAME` y cambiar `site` en `astro.config.mjs`.
