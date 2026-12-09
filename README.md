# benvaes.be

De broncode van **benvaes.be**, mijn persoonlijke website: één plek op het web waar je leest wie ik ben, waar ik mee bezig ben en wat ik gemaakt heb.

## Over de website

benvaes.be is mijn persoonlijke visitekaartje en portfolio. De site moet:

- **Mij voorstellen**: wie ik ben, wat ik doe en waar mijn interesses liggen.
- **Mijn werk tonen** in **Projects**: projecten waaraan ik gewerkt heb, met context over wat ik gebouwd heb en hoe.
- **Een journal bijhouden** in **Journal**: korte en langere stukken over wat ik leer, maak en tegenkom.
- **Bereikbaar maken**: duidelijke links naar contact en mijn profielen elders (GitHub, LinkedIn, …).
- **Snel, toegankelijk en vindbaar zijn**: geserveerd vanaf de edge via Cloudflare Workers, met goede SEO-metadata en geoptimaliseerde afbeeldingen.

## Tech stack

| Onderdeel   | Keuze                                                                                   |
| ----------- | --------------------------------------------------------------------------------------- |
| Framework   | [Nuxt 4](https://nuxt.com) met [Vue 3](https://vuejs.org) en TypeScript                 |
| SEO         | [`@nuxtjs/seo`](https://nuxtseo.com): sitemap, robots, OG-images, schema.org, meta tags |
| Afbeeldingen| [`@nuxt/image`](https://image.nuxt.com): responsive en geoptimaliseerde afbeeldingen     |
| Fonts       | [`@nuxt/fonts`](https://fonts.nuxt.com): fonts worden lokaal gebundeld, geen externe requests |
| Content     | Twee collecties: **journal** en **projects**                                              |
| Styling     | Plain CSS / SCSS, zonder CSS-framework                                                    |
| Hosting     | [Cloudflare Workers](https://workers.cloudflare.com)                                      |
| Package manager | [pnpm](https://pnpm.io)                                                              |

## Getting started

### Vereisten

- **Node.js** 22 LTS of nieuwer (ontwikkeld met Node 24)
- **pnpm** 10 of nieuwer (ontwikkeld met pnpm 12)

### Installeren en starten

```bash
# Dependencies installeren (voert ook `nuxt prepare` uit)
pnpm install

# Development server starten
pnpm dev
```

De site draait lokaal op **<http://localhost:3000>**.

### Beschikbare scripts

| Commando        | Wat het doet                                                        |
| --------------- | ------------------------------------------------------------------- |
| `pnpm dev`      | Start de development server met hot reload                          |
| `pnpm build`    | Bouwt de app voor productie (server-rendered)                       |
| `pnpm generate` | Genereert een volledig statische versie van de site in `.output/public` |
| `pnpm preview`  | Bekijkt de productie-build lokaal                                   |

## Projectstructuur

```text
.
├── app/
│   └── app.vue          # Root-component van de applicatie
├── public/              # Statische bestanden die ongewijzigd geserveerd worden
│   ├── favicon.ico
│   └── _robots.txt      # Basis voor robots.txt (beheerd via @nuxtjs/seo)
├── nuxt.config.ts       # Nuxt-configuratie en modules
├── package.json
└── tsconfig.json
```

Naarmate de site groeit komen hier mappen bij zoals `app/pages/` (met o.a. de journal- en projects-pagina's), `app/components/` en `app/assets/` (voor de CSS/SCSS), volgens de [Nuxt-directorystructuur](https://nuxt.com/docs/guide/directory-structure).

## Project status

🚧 **In opbouw.** Het project is opgezet als Nuxt 4-starter met de SEO-, image- en font-modules; de eigenlijke pagina's en het design moeten nog gebouwd worden.

De voortgang wordt opgevolgd in de [GitHub milestones](https://github.com/benvaes15/personal-website/milestones).

## Documentation

Meer uitleg over beslissingen, design en werkwijze staat in de [wiki](https://github.com/benvaes15/personal-website/wiki).

## Licentie

De broncode van dit project is publiek zichtbaar, maar de inhoud (teksten, afbeeldingen, persoonlijke gegevens) is © Ben Vaes. Alle rechten voorbehouden.
