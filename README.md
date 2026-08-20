# Weird Flex Quiz

*An Atlas of Trivia* — a hardcore history & geography quiz, charted in ink and parchment.

Built with [Astro](https://astro.build) and [Svelte](https://svelte.dev), the app renders four quiz categories on top of a hand-drawn map/compass theme:

| Category | Route | Prompt |
| :------- | :---- | :----- |
| Born & Died | `/quiz/people` | Guess the historical figure from two dots on the map (birthplace → place of death). |
| Capitals | `/quiz/capitals` | Guess a country's capital from its flag. |
| Former Countries | `/quiz/former-countries` | Guess the vanished nation from its flag. |
| Borders | `/quiz/borders` | Guess the country from its outline alone. |

## Getting started

```sh
npm install
npm run dev
```

The dev server runs at `localhost:4321`.

## Commands

| Command | Action |
| :------ | :----- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local dev server at `localhost:4321` |
| `npm run build` | Build the production site to `./dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run prepare-geo` | Regenerate `src/data/generated/*.json` (world/country SVG paths) from `world-atlas` TopoJSON |
| `npm run test` | Run the Vitest suite |
| `npm run astro ...` | Run Astro CLI commands (e.g. `astro add`, `astro check`) |

## Project structure

```text
/
├── public/                     static assets served as-is
├── scripts/
│   └── prepare-geo.mjs         build-time: TopoJSON -> static SVG path data
├── src/
│   ├── assets/
│   │   ├── flags/former/       flags for defunct/historical states
│   │   └── portraits/          portraits used by the Born & Died quiz
│   ├── components/
│   │   ├── quizzes/            one component per quiz category
│   │   └── ...                 shared UI (QuizEngine, ScoreBoard, WorldMapDots, ...)
│   ├── data/
│   │   ├── generated/          output of `npm run prepare-geo`, checked into git
│   │   ├── countries.json
│   │   ├── formerCountries.json
│   │   └── people.json         quiz datasets
│   ├── lib/                    scoring, answer matching, geo projection, storage, sound
│   ├── layouts/
│   └── pages/
│       ├── index.astro         category picker
│       └── quiz/                one route per category
└── package.json
```

Each quiz category is a Svelte component under `src/components/quizzes/` that adapts its dataset into the shared `QuizRound` contract (`src/lib/quiz-types.ts`) and hands rounds to the common `QuizEngine`.

Country outlines and the world backdrop map are pre-rendered at build time by `scripts/prepare-geo.mjs`, which projects `world-atlas` TopoJSON into static SVG paths using the same equirectangular projection as the runtime dot-placement math in `src/lib/geo.ts`. Run `npm run prepare-geo` again whenever that projection changes.

## Testing

Unit tests (scoring, answer matching) run with Vitest:

```sh
npm run test
```

## Learn more

- [Astro documentation](https://docs.astro.build)
- [Svelte documentation](https://svelte.dev/docs)
