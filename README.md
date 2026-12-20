# Learning App

A React + Vite project skeleton (plain JSX, no TypeScript). Everything is wired
up and building — the features are yours to write.

## Running it

```bash
npm install      # already done once
npm run dev      # http://localhost:3000
npm run build    # production bundle into dist/
npm run preview  # serve the built bundle
npm run lint     # oxlint
```

Before the first `npm run dev`, make sure `.env` exists:

```bash
cp .env.example .env
```

## Folder map

```
.
├── index.html            # the single HTML page; Vite injects the bundle here
├── vite.config.js        # dev server port, the `@` -> src alias
├── jsconfig.json         # tells the editor what `@/...` means (autocomplete)
├── .env                  # your real values — gitignored
├── .env.example          # template, committed, no secrets
├── public/               # files copied as-is, referenced by absolute path (/favicon.svg)
└── src/
    ├── main.jsx          # entry point: mounts <App /> into #root
    ├── App.jsx           # providers + router only
    │
    ├── assets/           # images/fonts imported by JS (hashed at build time)
    ├── components/
    │   ├── ui/           # dumb, reusable, app-agnostic: Button, Input, Modal
    │   └── layout/       # the page shell: Layout, Header, Footer
    ├── pages/            # one folder per route; each has its own index.js
    │   ├── Home/
    │   ├── Todos/        # ← your playground
    │   │   └── components/   # pieces used only by this page live here
    │   └── NotFound/
    ├── routes/           # URL -> page mapping, all in one place
    ├── config/           # env.js: reads import.meta.env once, validates it
    ├── constants/        # route paths, storage keys — no magic strings
    ├── context/          # React Context: Context / Provider / hook
    ├── hooks/            # reusable custom hooks
    ├── services/         # network layer: apiClient + one file per resource
    ├── lib/              # wrappers around third-party libraries
    ├── utils/            # pure helper functions (no React)
    └── styles/           # variables.css (tokens) + global.css
```

### The rules behind that layout

- **Components never call `fetch`.** They call something in `services/`.
- **Pages don't know their own URL.** `routes/AppRoutes.jsx` decides that.
- **No magic strings.** Route paths and storage keys live in `constants/`.
- **`import.meta.env` is read in exactly one file** — `config/env.js`.
- **Shared vs. local components:** used by 2+ pages → `src/components/`,
  used by one page → that page's own `components/` folder.
- **Every folder has an `index.js`** so imports read
  `import { Button } from '@/components/ui'` instead of a deep file path.

### The `@` alias

`@` points at `src/`, so imports don't turn into `../../../`:

```js
import { Button } from '@/components/ui'
import { useLocalStorage } from '@/hooks'
import { env } from '@/config'
```

## Environment variables

Vite only exposes variables prefixed with `VITE_` to the browser. Anything you
put in a `VITE_` variable **ships to the client** — never a secret.

| File               | When it loads                    |
| ------------------ | -------------------------------- |
| `.env`             | always                           |
| `.env.development` | `npm run dev`                    |
| `.env.production`  | `npm run build`                  |
| `.env.example`     | never — it's the committed template |

Read them through `env` from `@/config`, not directly.

## What to build next

The Todos page is deliberately empty. Suggested path:

1. `useLocalStorage(STORAGE_KEYS.TODOS, [])` for state
2. A form that adds a todo
3. `TodoList` + `TodoItem` in `src/pages/Todos/components/`
4. Toggle done, delete, filter (all / active / done)
5. Swap localStorage for `todosService` once you have a backend
# learning
# learning
