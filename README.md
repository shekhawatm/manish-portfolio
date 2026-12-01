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
- **Two mascots, one per spot.** Fred, a 3D purple character, appears in each section with a pose that fits it and an emoji badge that names his mood. Ollie the owl is the corner companion. More in [Mascots](#mascots) below.
- **Four product previews.** Candidate board, search-string builder, trial tracker and payroll checks. They're built in HTML with made-up data only.
- **Motion.** Gentle and once only: content fades up, numbers count up, and pages fade in 200ms. All of it switches off when you turn on "reduce motion".
- **Accessibility and SEO.** On the live site, Lighthouse scores 98–100 for performance and 100 for accessibility, best practices and SEO.

### Pages

| Page | What's on it |
|---|---|
| Home | Hero, three proof numbers, journey preview, built preview, an Ask chat, kind words, and a closing call to action |
| `/journey` | Company tabs, a changelog by year with a year filter, off-sites, teams built from scratch, and education |
| `/built` | Filter chips, four featured tools with product previews, and everything else |
| `/approach` | Five rules I hire by, and how I work |
| `/praise` | Awards, recommendations and certifications |
| `/hello` | Email as a big copy button (press C), LinkedIn and GitHub |

`/impact` now redirects to the proof section on the home page. Earlier designs are kept on branches `archive/v1-single-page` and `archive/v2-pages`.

## Mascots

The site has two mascots, and never more than one in the same spot, so it stays calm.

**Fred** is a 3D purple character. Each section has its own Fred pose and a small emoji badge, so his mood reads at a glance. The badge pops in, and wiggles when you hover.

| Where | Fred's pose | Badge |
|---|---|---|
| Home hero | Holding a calendar, on top of the command window | 👋 |
| Home Ask chat | Changes with each question | 👋 🤩 🛠️ 🤔 💌 |
| Home Journey | Holding a sunny checklist | 🌍 |
| Home Contact | Winking with an envelope | 💌 |
| `/journey` | Ticking off a task list | ✅ |
| `/approach` | Sitting and writing notes | 🤔 |
| `/built` | Typing on a laptop | 🛠️ |
| `/praise` | Standing proud, hands on hips | 🏆 |
| `/hello` | Smiling at a phone | 😊 |

**Ollie** the owl is the corner companion. It reacts to the section in view or the page you're on, and each click gives a new reaction. On the Built section and page, Fred takes over the corner. Every speech bubble starts with an emoji for the mood, such as 😊 😮 🤔 😴 😎.

Every Fred floats gently and lifts on hover. All mascot motion stops when "reduce motion" is on.

**To change them:**

- **Badges:** `fred.badges` in `src/content.ts`.
- **Ask poses and emojis:** `pose` and `emoji` on each question in `ask.threads`.
- **Mood emojis in the speech bubbles:** `moodEmoji`.
- **Lines and reactions:** `ollie` and `fred`.
- **Pose images:** `public/fred/`. Alt text is in `fred.poses`.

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
