# Lighthouse Real Estate Solutions website

Static site built with [Astro](https://astro.build). Output is plain HTML/CSS in `dist/`.

## Run locally

```sh
npm install
npm run dev       # http://localhost:4321, live reload
npm run build     # builds to dist/
npm run preview   # serves dist/ to check the production build
```

## Editing content

- **Almost all text lives in `src/data/site.ts`**: phone, email, service area, FAQs, testimonials, about copy, etc.
- Placeholders start with `TODO`. List everything still needed: `grep -rn "TODO" src astro.config.mjs`
- Adding a FAQ / testimonial / town = add one entry to the array. Empty testimonials hide their section.
- New page: add a `.astro` file in `src/pages/` (copy `about.astro`), then add it to `nav` in `site.ts`.
- Images go in `public/images/` and are referenced as `/images/name.jpg`.

## Lead form

`src/components/LeadForm.astro` posts to [Web3Forms](https://web3forms.com), which emails each submission.
Sign up there with the inbox that should receive leads and paste the access key into `web3formsKey` in `site.ts`.
After submitting, visitors land on `/thanks`.

## Deploying (later)

Set `site` in `astro.config.mjs` to the real domain, then host `dist/` on Cloudflare Pages or Netlify
(build command `npm run build`, output `dist`) and point the domain at it.
