# finolacouling.com

Portfolio site for **Finola Couling** — documentary editor and TX Producer at DAZN. Credits include *Maestra*, *Deep Rising*, and *Kenny Loggins: Conviction of the Heart*.

Live at **[finolacouling.com](https://finolacouling.com)**.

## Stack

- **Next.js 16** (App Router) · **React 19** · TypeScript
- **Tailwind CSS v4** via `@tailwindcss/postcss`, alongside inline styles and CSS custom properties in `app/globals.css`
- **Framer Motion** for scroll-triggered reveals
- **next/font** — Cormorant Garamond (`--font-serif`) and DM Sans (`--font-sans`)
- Hosted on **Vercel**

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build    # production build
npm run lint     # eslint
```

## Structure

```
app/
  layout.tsx           root layout, fonts, site-wide metadata
  page.tsx             single-page composition of the section components
  globals.css          design tokens (--bg, --accent, --serif, --sans) + responsive rules
  work/[slug]/page.tsx statically generated film detail pages
components/
  Nav.tsx  Hero.tsx  LogoMarquee.tsx  About.tsx  Work.tsx  Contact.tsx
  FilmDetail.tsx       layout for an individual film page
lib/
  films.ts             the film data that drives /work/[slug]
public/
  videos/hero.mp4      hero background video (19MB)
  images/              film posters
  logos/               festival + streaming logos for the marquee (rendered white via CSS filter)
```

The homepage is one scrolling page; `app/page.tsx` just stacks the section components in order. Each section owns its own copy and styling.

### Film data

`lib/films.ts` is the single source of truth for the work section and the detail pages. Each entry carries credits, festivals, awards, a poster path, and per-film `gradient` / `accentColor` values used for theming that film's page. `generateStaticParams` builds a static page per `slug`, so adding a film is a matter of appending one object — no routing changes needed.

## Deployment

**Vercel, via CLI — there is no git integration on this project.** Pushing to GitHub does *not* deploy. To ship:

```bash
vercel --prod
```

The Vercel project is `fin-portfolio` (team `nathanjoeldev-6149s-projects`), serving both `finolacouling.com` and `www.finolacouling.com`. `.vercel/` is gitignored.

## Next steps

**Rewrite the site copy in Fin's own voice**, ahead of her next job application. The current text is placeholder-grade and reads as AI-written — generic, overreaching, and light on specifics. It needs replacing with how she actually talks about her work.

The lines to replace:

| Location | Current copy |
|---|---|
| `components/Hero.tsx:112` | "Shaping stories that demand to be felt. From the depths of the ocean to the heights of the concert stage." |
| `components/About.tsx:93-96` | "Finola Couling is a Belfast-based documentary editor and broadcast producer with a passion for telling stories that matter. Her editorial work spans human drama, music, and environmental documentary — always seeking the emotional truth beneath the surface." |
| `components/About.tsx:127` | "The edit is where a film finds its soul." |
| `components/Contact.tsx:112` | "...truly listens to a story, or simply want to connect." |
| `lib/films.ts` | `description` and `longDescription` for all three films |

Worth noting the film synopses in `lib/films.ts` are the longest prose on the site and the most obviously generated. They currently read like festival programme notes written by someone who hasn't seen the film — which, for an editor's portfolio, is the wrong impression. Fin's account of what she actually did on each edit would serve better than a plot summary.

Also open:

- The hero stats — "3+ Feature Credits", "5 Festival Circuits", "1 Jury Award" (`stats` array at the top of `components/Hero.tsx`) — should be confirmed accurate before the site goes in front of employers.
- Contact points at `finolacouling@hotmail.com` and [IMDb](https://www.imdb.com/name/nm14613127/). Check that's the address she wants on a public site.

## Notes

- This repository is **public**, and includes the 19MB hero video and all film posters.
- Commits here use a repo-local git identity (`git config --local user.email`), separate from the machine's global config.
