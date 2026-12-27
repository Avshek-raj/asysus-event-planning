# Wedding & Event Planning Website (Next.js + Sanity)

Mobile-first site for a Kathmandu wedding and event planning agency, with an embedded admin at `/studio`.
Runs on free tiers: Vercel (hosting) + Sanity (content). The site shows sample content until you add your own.

## Folder structure

```
app/
  layout.tsx, globals.css
  page.tsx                    Home
  services/page.tsx           Services & Packages
  work/page.tsx               Our Work (filterable gallery)
  work/[slug]/page.tsx        Event detail + lightbox
  about/page.tsx              About
  contact/page.tsx            Contact + consultation form
  studio/[[...tool]]/page.tsx Embedded Sanity Studio
components/                   Navbar, Footer, WhatsAppFloat, Media, EventCard, GalleryGrid, Lightbox, WorkExplorer, ContactForm, ChromeGate
lib/                          types, utils, fallback (sample data), data (fetchers), photos
sanity/
  env.ts, structure.ts
  lib/                        client.ts, image.ts, queries.ts
  schemaTypes/                eventDiary.ts, siteSettings.ts, index.ts
sanity.config.ts, sanity.cli.ts
.env.example
```

## 1. Run locally

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
```

With no Sanity project ID set, the site runs on built-in sample content.

## 2. Connect a new Sanity project

1. Sign in at https://www.sanity.io/manage and click **Create new project** (free plan). Dataset name: `production`.
2. Copy the **Project ID** into `.env.local` as `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. In the project's **API → CORS origins** add `http://localhost:3000` and tick **Allow credentials**. Add your Vercel URL later too.
4. Restart `npm run dev`, open http://localhost:3000/studio and sign in.
5. Open **Agency Info, Packages & Testimonials**, fill it in, and click **Publish**. Use your WhatsApp number as digits only, e.g. `97798XXXXXXXX`.
6. Open **Planned Events & Portfolio**, click **+**, add a title, click **Generate** next to the web address, upload a cover photo, drag many photos into the gallery, and **Publish**.

Changes appear on the website within about a minute.

### Changing photos

- **Website Images** holds the company logo (with optional light version and browser tab icon) and one upload box per page photo: the homepage opening photos (add more for a slideshow), the About page photo and each Services lookbook card.
- **Planned Events & Portfolio** holds each event's own cover photo and gallery.
- Galleries have an **Upload photos** button that takes many files at once.
- Clicking a Services lookbook card shows its “more photos”, plus event photos with the matching **Photo type** (for Wedding Functions: every photo from events in the Wedding category).
- A photo spot with nothing uploaded is hidden. Only the homepage opening photo has a stand-in: the first homepage event's photo.

## 3. Consultation form (free)

Pick one and put it in `.env.local`:

- **Web3Forms**: get an access key at https://web3forms.com, set `NEXT_PUBLIC_WEB3FORMS_KEY`.
- **Formspree**: create a form at https://formspree.io, set `NEXT_PUBLIC_FORMSPREE_ENDPOINT`.

If neither is set, the form opens WhatsApp with the inquiry pre-filled.

## 4. Deploy to Vercel (free)

1. Push this folder to a GitHub repository.
2. At https://vercel.com/new import the repository (Framework: Next.js).
3. Under **Environment Variables** add every value from `.env.example` (set `NEXT_PUBLIC_SITE_URL` to your live domain).
4. Click **Deploy**.
5. Add the live URL to Sanity **API → CORS origins** (with **Allow credentials**), otherwise `/studio` will not load on the live site.
6. The owner then manages everything at `https://your-domain/studio`.

## 5. Deploy to GitHub Pages (free alternative)

`.github/workflows/deploy-pages.yml` builds a static copy of the site and publishes it on every push to `main`.

1. In the repository open **Settings → Pages** and set **Source** to **GitHub Actions** (not "Deploy from a branch", which shows this README instead of the site).
2. In **Settings → Secrets and variables → Actions → Variables** (repository secrets, or the `github-pages` environment, also work) add the values you use from `.env.example`, at least `NEXT_PUBLIC_SANITY_PROJECT_ID`. Without it the site shows the sample content. `NEXT_PUBLIC_SITE_URL` is set automatically.
3. Open **Actions → Deploy to GitHub Pages → Run workflow**, or push to `main`.
4. For `/studio`, add `https://<username>.github.io` to Sanity **API → CORS origins** (with **Allow credentials**).

Pages are static, so changes published in Sanity appear after the next build. The workflow rebuilds every hour, and you can run it by hand for an instant update. GitHub pauses hourly runs after 60 days without repository activity; re-enable them from the **Actions** tab.

## Notes for the owner

- Each gallery photo has an optional **Photo type** (Mandap, Stage, Entrance, Haldi & Mehendi, Corporate). It powers the filters on Our Work. Photos without a type use the event's category.
- Tick **Show on Homepage** to feature an event. The homepage shows featured events first, then the newest.
- The About page text and the wedding function descriptions live in `app/about/page.tsx` and `app/services/page.tsx`.

## Animations

Built with `motion` (the current Framer Motion package). Everything lives in `components/motion/`:

- `Reveal`: fade-up on scroll. `StaggerItem`: cards and photos appear one by one as they scroll into view (`useTurn` hands out the turns).
- `PhotoZoom`: a photo settles from a close-up as its item appears. `Parallax`: a photo drifts inside its frame while scrolling.
- `components/HeroCarousel`: the homepage opening slideshow.
- `PageTransition` (used by `app/template.tsx`): soft fade and slide between pages.
- `Hero` (`HeroItem`): the homepage opening sequence.
- `ButtonLink`, `HoverZoom`: button press feedback and gentle photo zoom.
- `MotionProvider`: turns animations down automatically for visitors who enable "reduce motion".

Only `transform` and `opacity` are animated. The `/studio` admin is never wrapped or animated.
