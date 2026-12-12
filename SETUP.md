# Benjamin Bakwenye — Portfolio

The full source of the portfolio site: the page code, styles, config, and your portrait photo.

## Run it

```bash
bun install
bun run dev
```

Then open the URL it prints (usually http://localhost:8080).

If you do not have Bun: `curl -fsSL https://bun.sh/install | bash`

## The portrait photo

`src/assets/benjamin-portrait.png` is your photo, and `src/routes/index.tsx` imports it directly:

```ts
import portrait from "@/assets/benjamin-portrait.png";
const AVATAR = portrait;
```

That works out of the box on your own machine — nothing else to set up.

### If you deploy this on Lovable instead

Lovable serves uploaded media from its own storage, so switch the import back to the pointer file:

1. Upload the photo in the Lovable editor, which creates `src/assets/benjamin-portrait.png.asset.json`.
2. Change the import to `import portrait from "@/assets/benjamin-portrait.png.asset.json";`
3. Change the constant to `const AVATAR = portrait.url;`

## Where things are

| What | File |
| --- | --- |
| The whole page — hero, About, Experience, Projects, Skills, Contact | `src/routes/index.tsx` |
| Colours, fonts, spacing tokens | `src/styles.css` |
| Page title, description, font loading | `src/routes/__root.tsx` |
| Your photo | `src/assets/benjamin-portrait.png` |

## Editing your details

All the text lives near the top of `src/routes/index.tsx` as plain arrays:

- `ROLES` — the job titles that type themselves out in the opening section
- `EXPERIENCE` — the timeline: each entry has `period`, `role`, `org`, `desc`
- `PROJECTS` — the project cards, each with `name`, `desc`, `lang`, `href`
- `SKILLS` — the skill chips
- `STEPS` — the three focus points

Add or remove entries in those arrays and the page updates; the timeline handles any number of entries.

## Other commands

```bash
bun run build     # production build
bun run test      # tests
bun run lint      # lint
```
