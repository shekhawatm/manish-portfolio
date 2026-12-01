# manish-portfolio

Personal portfolio of Manish Shekhawat, Head of Recruiting & Culture at Fireflies.ai. It covers hiring, people ops and the tools I build for my team.

**Live site: [manish-portfolio-sepia.vercel.app](https://manish-portfolio-sepia.vercel.app)**

## What's new: a calm, product-style redesign

The site was rebuilt to be quiet, confident and consistent, with one idea per screen.

- **Dark first, light theme too.** It follows your system setting, or you can switch with the theme button or the ⌘K menu.
- **One accent colour, violet.** It appears only on links, the main buttons, key numbers and focus rings.
- **One spacing system.** An 8px scale, a 1120px page width, and the same section rhythm on every page.
- **One type system.** Geist for words, Geist Mono for numbers, dates and keycaps.
- **⌘K / Ctrl K command menu.** Jump to any page, section or action. Type `g` then a letter to go straight there: `g j` Journey, `g b` Built, `g a` Approach, `g p` Praise, `g s` Say hello, `g h` Home.
- **A colour for every page and section.** Each subpage and each home section has its own colour, in both dark and light mode. It tints links, numbers and cards, so the site shifts colour as you move through it. More in [Colours](#colours) below.
- **One mascot: Ollie the owl, only where it helps.** On the hero, in the Ask chat and as the corner companion. More in [Mascots](#mascots) below.
- **Real company logos.** The home company wall and the Journey company tabs show each company's official logo on a white app tile. More in [Company logos](#company-logos) below.
- **Four product previews.** Candidate board, search-string builder, trial tracker and payroll checks. They're built in HTML with made-up data only.
- **Motion.** Gentle and once only: content fades up, numbers count up, and pages fade in 200ms. All of it switches off when you turn on "reduce motion".
- **Accessibility and SEO.** On the live site, Lighthouse scores 98–100 for performance and 100 for accessibility, best practices and SEO.

### Pages

| Page | What's on it |
|---|---|
| Home | Hero, a company logo wall, three proof numbers, journey preview, built preview, an Ask chat, kind words, and a closing call to action |
| `/journey` | Company tabs with logos, a changelog by year with a year filter, off-sites, teams built from scratch, and education |
| `/built` | Filter chips, four featured tools with product previews, and everything else |
| `/approach` | Five rules I hire by, and how I work |
| `/praise` | Awards, recommendations and certifications |
| `/hello` | Email as a big copy button (press C), LinkedIn and GitHub |

`/impact` now redirects to the proof section on the home page. Earlier designs are kept on branches `archive/v1-single-page` and `archive/v2-pages`.

## Colours

The violet accent is the base. On top of it, each page and each home section has its own colour, called its mood. The mood tints:

- links, key numbers and focus rings
- a soft glow that rises from the top of each home section
- cards, which are lit from the top in that colour
- the header band on each subpage, with diagonal light streaks

Dark mode uses rich tints. Light mode uses soft pastels with deeper text colours, so every colour passes AA contrast.

| Where | Mood |
|---|---|
| Home: Proof | Blue |
| Home: Journey | Teal |
| Home: Built | Green |
| Home: Ask | Violet |
| Home: Kind words | Plum |
| Home: Contact | Amber |
| `/journey` | Blue |
| `/built` | Green |
| `/approach` | Plum |
| `/praise` | Amber |
| `/hello` | Violet |

**To change it:** set `data-mood` on the section or the page's `<main>` to violet, blue, teal, green, plum or amber. The colours themselves are under "Colour moods" in `src/app/globals.css`.

## Mascots

The site has one mascot, **Ollie the owl**. It only appears where it does a job, so the pages stay calm:

| Where | What Ollie does |
|---|---|
| Home hero | Sits on top of the command window. Its eyes follow your cursor, and it shows a 😊 badge |
| Home Ask chat | Shown in the chat header. Its mood changes with each question: 😊 happy, 😮 shocked, 😎 cool, 🤔 thinking, 😉 wink |
| Corner companion | Appears once the hero scrolls away. It reacts to the section in view or the page you're on, and each click gives a new reaction. Every speech bubble starts with the emoji for its mood |

All 12 moods: 😊 happy, 🤩 excited, 😉 wink, 😍 love, 😮 shocked, 😴 sleepy, 🤔 thinking, 🥳 proud, 😵‍💫 dizzy, 🧐 curious, 😂 laughing, 😎 cool.

All mascot motion stops when "reduce motion" is on.

**To change it:**

- **Hero mood:** `ollie.spots` in `src/content.ts`.
- **Mood for each Ask question:** `mood` on each question in `ask.threads`.
- **Emoji for each mood:** `moodEmoji`.
- **Lines and click reactions:** `ollie`.
- **The drawing:** `src/components/ui/Owl.tsx`.

## Company logos

Each company is shown as an app-style tile with its official logo. If a company has no logo file, it gets a tile with its first letter instead. Nothing is made up.

| Company | Where it shows | Logo source |
|---|---|---|
| Fireflies.ai | Home wall, Journey tabs | fireflies.ai |
| Pesto Tech | Home wall, Journey tabs | pesto.tech |
| OYO | Home wall, Journey tabs | oyorooms.com |
| Amazon | Home wall | Wikimedia Commons |
| Flipkart | Home wall | flipkart.com |
| Uber | Home wall | uber.com |
| Swiggy | Home wall | Simple Icons |
| Walmart Labs | Home wall | Walmart Global Tech (tech.walmart.com) |
| Myntra | Home wall | myntra.com |
| Visa | Home wall | Simple Icons |
| EdTech (stealth), Anzy Careers, Astra HR Services | Journey tabs | Letter tile (no official logo found) |

**To add or change a logo:**

1. Put the file in `public/logos/`: a square PNG at 112×112, or an SVG.
2. Add a line to `companyLogos` in `src/content.ts`, keyed by the company name exactly as the site writes it:
   ```ts
   Target: { src: "/logos/target.svg" },
   ```
   Add `full: true` if the logo is already a full app icon, so it fills the tile edge to edge. Leave it out for a plain mark, which gets white space around it.
3. To show a new company on the home wall, add its name to `journey.companies` too.

## Change the words

Every piece of text is in **`src/content.ts`**. Open it, change a sentence and save. You never need to touch the design files.

Colours, spacing, type and motion are the tokens at the top of `src/app/globals.css`, with one set for dark mode and one for light.

## Edit safely in the browser (no install needed)

1. Open `src/content.ts` on GitHub and click the **pencil** icon.
2. Change only the words **inside the quotes**. Keep every `"`, `,`, `{`, `}`, `[` and `]` exactly where it is.
3. Click **Commit changes…**, choose **Create a new branch**, then **Propose changes**, then **Create pull request**.
4. Wait about a minute. Vercel comments on the pull request with a **Preview** link and a ✅ or ❌.
   - ✅ Open the preview, check it, then click **Merge pull request**. The live site updates in a minute or two.
   - ❌ Click **Details** next to the Vercel check to read the error. It's usually a missing quote or comma near the line you edited. Fix it on the same branch, and the check reruns.
5. Never upload `node_modules`, `.next`, `out`, `.env` files or `.privacy-terms.txt`.

## Run it on your computer

```bash
npm install      # once
npm run dev      # then open http://localhost:3000
```

## Privacy check

`npm run privacy` also runs inside `npm run build`. It fails if any file contains:

- internal links, a work email address, or token-looking strings
- pay, hiring-decision or performance-process words (the full list is in `scripts/privacy-check.mjs`), except the two approved tool descriptions
- any name or internal tool name in your private **`.privacy-terms.txt`** file

`.privacy-terms.txt` is git-ignored, so the names themselves never reach GitHub. On a new computer, copy `.privacy-terms.example.txt` to `.privacy-terms.txt` and add names, one per line.

**House rules:**
- Only aggregate numbers, each with its source.
- No names except mine.
- Product previews use made-up data only.
- No screenshots of real tools.
