# manish-portfolio

Personal portfolio of Manish Shekhawat, Head of Recruiting & Culture at Fireflies.ai. It covers hiring, people ops and the tools I build for my team.

**Live site: [manish-portfolio-sepia.vercel.app](https://manish-portfolio-sepia.vercel.app)**

## What's new: seamless and clutter-free

The site was redesigned to feel quiet and product-like, in the spirit of tools such as Raycast and Linear: fewer colours, fewer badges, more space.

- **Dark first, light theme too.** It follows your system setting, or you can switch with the theme button or the ⌘K menu.
- **Neutral surfaces, one warm accent.** Near-black (or near-white) surfaces with hairline borders. One orange accent, used sparingly: the status dot, links, focus rings and the site mark.
- **One spacing system.** A 1080px page width, generous section spacing and soft 12–16px corners everywhere.
- **One type system.** Inter for words, set large and calm; a mono face only for keycaps.
- **⌘K / Ctrl K command menu.** Jump to any page, section or action. Type `g` then a letter to go straight there: `g j` Journey, `g b` Built, `g a` Approach, `g p` Praise, `g s` Say hello, `g h` Home.
- **Less decoration.** No per-section colour washes, light fans, scrolling logo strip, emoji badges or glossy multicolour icons. Company logos sit in one still row.
- **One mascot: Ollie the owl, only where it helps.** On the hero, in the Ask chat and as the corner companion. More in [Mascots](#mascots) below.
- **Four product previews.** Candidate board, search-string builder, trial tracker and payroll checks. They're built in HTML with made-up data only.
- **Motion.** Every transition finishes within 200ms: content fades up once and pages fade in. All of it switches off when you turn on "reduce motion".

### Pages

| Page | What's on it |
|---|---|
| Home | Hero, a still row of company logos, three proof numbers, journey preview, built preview, an Ask chat, kind words, and a closing call to action |
| `/journey` | Company tabs with logos, a changelog by year with a year filter, off-sites, teams built from scratch, and education |
| `/built` | Filter chips, four featured tools with product previews, and everything else |
| `/approach` | Five rules I hire by, and how I work |
| `/praise` | Awards, recommendations and certifications |
| `/hello` | Email as a big copy button (press C), LinkedIn and GitHub |

`/impact` now redirects to the proof section on the home page. Earlier designs are kept on branches `archive/v1-single-page` and `archive/v2-pages`.

## Colours

All colours are tokens at the top of `src/app/globals.css`, with one set for dark mode and one for light.

| Token | Dark | Light | Used for |
|---|---|---|---|
| `--canvas` | `#0a0a0b` | `#fafafa` | Page background |
| `--surface` | `#111113` | `#ffffff` | Cards and windows |
| `--hairline` | white 7% | black 7% | Borders and dividers |
| `--muted` | `#a1a1a7` | `#5d5d66` | Secondary text (passes AA) |
| `--ember` | `#ff8a3d` | `#b9510f` | The one accent (light mode is deeper so it passes AA) |

Pages and sections still carry a `data-mood` attribute from the earlier design, but it no longer changes any colour.

## Mascots

The site has one mascot, **Ollie the owl**. It only appears where it does a job, so the pages stay calm:

| Where | What Ollie does |
|---|---|
| Home hero | Sits on top of the command window. Its eyes follow your cursor |
| Home Ask chat | Shown in the chat header. Its mood changes with each question: happy, shocked, cool, thinking, wink |
| Corner companion | Appears once the hero scrolls away. It reacts to the section in view or the page you're on, and each click gives a new reaction |

Ollie has 12 moods: happy, excited, wink, love, shocked, sleepy, thinking, proud, dizzy, curious, laughing and cool. Each changes the drawing, not an emoji badge.

All mascot motion stops when "reduce motion" is on.

**To change it:**

- **Hero mood:** `ollie.spots` in `src/content.ts`.
- **Mood for each Ask question:** `mood` on each question in `ask.threads`.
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
