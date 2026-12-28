# Bunrush

An interactive burger shop demo for Lahore. Built with Next.js App Router, React, TypeScript, Tailwind CSS, customized shadcn/ui components, Radix, Framer Motion and GSAP. Product artwork, fonts and icons are bundled locally. No API keys or database are required.

## Run locally

Install Node.js 24 with npm. Open a terminal in the folder containing `package.json`.

```sh
npm ci
npm run dev
```

Open the local URL shown in your terminal (usually http://localhost:3000).

For the production version, run `npm run build` and then `npm start`. Check types separately with `npm run typecheck`.

## Deploy on Vercel

1. Push the project to your GitHub repository using the steps below.
2. In Vercel, import the GitHub repository as a new project. Choose the directory that contains both `package.json` and `vercel.json`. If the files are at the repository root, leave Root Directory at its default. If you uploaded the entire Bunrush folder, select that folder instead.
3. Use the Next.js preset. Keep Output Directory at its default. Remove any previous override such as `out` or `dist`. The included `vercel.json` specifies `npm ci` and `npm run build`. The package selects Node.js 24.x. No environment variables are needed.
4. Deploy, then test the homepage, burger animation, menu filters, bag and a page refresh on the preview URL.

See [Vercel project configuration](https://vercel.com/docs/project-configuration/vercel-json) and [supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

## Optional static hosting

Run `npm run build:static` to create a static copy in `out/`. Serve it at the domain root. Opening the HTML as a local file or deploying to a nested path will break root-relative URLs. To use `npm start` again, rerun `npm run build`.

## Push the source to your repository

If you have not cloned the target repository yet, use a separate folder.

```sh
git clone https://github.com/junaidaly131-hash/Bunrush.git
cd Bunrush
```

Copy the contents of the extracted project folder into the clone, including `.gitignore`. Keep the clone’s existing `.git` directory. Check that `package.json` is in the root of the clone. Review any files that have changed on GitHub before replacing them.

```sh
git status
git add .
git diff --cached --stat
git commit -m "Add Bunrush storefront and interactive burger story"
git push origin main
```

## Where to edit

- `app/page.tsx` wires up navigation, menu filters, bag state and the deal builder.
- `components/burger-story.tsx` runs the full-screen intro and reversible GSAP timeline. Press Play for the 12-second build, pause or scroll to take control. Each burger has separate ingredient positions and timings. Images are in `public/stack/`.
- `components/motion.ts` controls pointer tilt and the fries and cola movement. It recalculates scroll positions after menu changes.
- `components/sections.tsx` contains the Framer Motion section entrances, scroll-linked lettering, flavour suggestions, Dinner for Two picker, animated delivery scooter and FAQs. The motion settings respect reduced motion preferences.
- `app/globals.css` and `app/sections.css` contain the responsive layout and theme. Shared components are under `components/ui/`.
- `lib/menu.ts` contains prices in Pakistani rupees, delivery areas and the delivery fee. Each meal adds Rs. 350 for fries and cola. Dinner for Two adds each selected burger to the bag at its menu price.
- `components/bag.tsx` handles the drawer, quantities and sample checkout.

## Quick checks

Try switching burger recipes, reversing the scroll, filtering the menu and selecting a flavour. Pick two Crispy Chicks in Dinner for Two. An empty bag should now show two burgers at Rs. 1,580 plus one delivery fee of Rs. 120. Select an area and reload to confirm the choice persists.

## Demo scope

The selected area and bag are stored locally in the browser. Use a sample address for checkout. The address is discarded when the form closes. Checkout shows a local summary and clears the bag. No order, payment or personal details are sent to a restaurant.
