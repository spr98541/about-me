# about-me

Personal portfolio and résumé site for Sripathi Raja S. A static site built with React, Vite and TypeScript.

## Update the content

All text lives in [`src/content.ts`](./src/content.ts): profile, contact details, projects, experience, skills and education. Edit it, commit and push; the site rebuilds on its own.

- **Contact links:** add entries to `contact.links`, for example `{ label: 'LinkedIn', url: 'https://…' }`.
- **Email and phone:** these are not stored in the repository. They are read at build time from two settings, and a missing one is simply not shown:
  - GitHub (preview): Settings → Secrets and variables → Actions → New repository secret, named `CONTACT_EMAIL` and `CONTACT_PHONE`.
  - Vercel (live site): Project → Settings → Environment Variables, named `VITE_CONTACT_EMAIL` and `VITE_CONTACT_PHONE`.
  - Local: create a file named `.env.local` with `VITE_CONTACT_EMAIL=…` and `VITE_CONTACT_PHONE=…` (it is ignored by git).
  - Note that the values appear on the published site for visitors; the settings only keep them out of the source code.
- **Skills:** each skill's `evidence` lists the ids of the experience statements that back it. A skill with no evidence is shown as plain text. Each group's `tone` (`blue`, `slate` or `amber`) sets its colour.
- **Status badge:** `profile.status` is the badge at the top of the page ("Open to Work"). Set it to `''` to hide it.
- **Notice period:** set `profile.noticePeriod` to, for example, `'30 Days'` and it appears with the other facts at the top and on the résumé page. Leave it as `''` to hide it.
- **Headline:** `profile.headline` is the role you want to be found for ("Senior Java Developer"). To change the browser tab title as well, edit the `<title>` in `index.html`.
- **Concurrency cards:** each entry in `practices` can take an optional `figure`, such as `'About 40% Faster'`, once you have a measured result.
- **Photo:** save a square image as `public/photo.jpg`. If the file is missing, no photo is shown.
- **Colours and fonts:** change the variables in [`src/theme.css`](./src/theme.css). The light and dark themes each have one block, and the comment at the top says what each colour is used for.

## Run it

Requires Node 20 or later.

```
npm install
npm run dev        # local preview
npm test           # unit tests
npm run build      # type-check and build into dist/
```

## Profiles

The repository holds two versions of the profile:

- `master`: the Java back-end profile ("Senior Java Developer").
- `fs-skills`: the full-stack profile ("Senior Java Full Stack Developer"), with the React work and front-end skills brought forward.

Shared fixes should be made on `master` and merged into `fs-skills`.

## Deploy

- **Vercel (live site):** import this repository at vercel.com. The defaults work: build command `npm run build`, output folder `dist`. Enable Web Analytics in the project settings for visitor statistics, and add a custom domain under Domains when you have one. Vercel gives every branch its own address, so pick the branch you want as the production branch.
- **GitHub Pages (preview):** every push to `master` or `fs-skills` is type-checked, tested and built by [the CI workflow](./.github/workflows/ci.yml), then published as a preview: `master` at `/about-me/` and `fs-skills` at `/about-me/fs/`. This needs Pages enabled once: Settings → Pages → Source → GitHub Actions.

## Pages

- `/` is the portfolio.
- `/resume.html` is a print-friendly résumé; its button opens the browser's print dialog, where visitors can save a PDF.