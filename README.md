# NOVA Studio — Creative Agency Homepage

A single-page website for **NOVA Studio**, a fictional digital creative agency, built for a Next.js Developer Internship assignment.

- **Live site:** https://nova-agency-mauve.vercel.app
- **Repository:** https://github.com/Kamesh812/nova-agency

## Tech stack

| Tool | Version | Used for |
| --- | --- | --- |
| [Next.js](https://nextjs.org) (App Router) | 16.5 | Routing, Server Components, Server Actions, image and font optimisation, metadata |
| React | 19.3 | UI components |
| TypeScript | 5 (strict) | Type-safe props, data and form results |
| Tailwind CSS | 4.3 | Styling with design tokens defined in CSS (`@theme`) |
| Framer Motion | 14 | Mobile menu, scroll-reveal and contact-title animations (lazy `LazyMotion` build) |
| Lucide React | 1.87 | Icons |

No other runtime dependencies. Form validation is hand-written TypeScript.

## Getting started

Requires **Node.js 20.9+** and npm.

```bash
git clone https://github.com/Kamesh812/nova-agency.git
cd nova-agency
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (Next.js Core Web Vitals + TypeScript rules) |
| `npx tsc --noEmit` | Type-check the whole project |

### Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | In production | The live URL, e.g. `https://nova-agency-mauve.vercel.app`. Used for canonical and Open Graph URLs, `robots.txt` and `sitemap.xml`. Defaults to `http://localhost:3000`. |

## Sections

The colour rhythm alternates dark and light: dark Hero, warm cream Services (#F5F2EC), dark Work, peach About, cream-and-peach Contact, dark Footer. The coral orange accent (#F15A29) runs through every section.

1. **Navbar**: sticky; links scroll to sections; a light/dark mode toggle; full-screen mobile menu (Escape closes it, page scroll is locked while it is open).
2. **Hero**: a full-screen dark stage with the agency name, an extra-wide uppercase tagline (Archivo), two call-to-action buttons, corner labels and a slowly drifting 3D render behind the headline.
3. **Services**: a warm cream section with a two-tone heading and four rounded white/orange cards (UI/UX Design, Web Development, Branding, Digital Strategy) in an offset grid; each card shows its Lucide icon, title, a photo and a description.
4. **Portfolio** ("Work"): a near-black (#111111) section with a huge centred "NOVA DESIGN STUDIO" heading and six fictional projects as rounded square photos in a 3-column grid, each labelled `[ PROJECT NAME ]`; category, year and description slide up on hover or keyboard focus.
5. **About**: a peach (#F3C5AE) section sized to one desktop screen. On the left are a rotating studio badge, a large headline with an inline orange pill and the two studio paragraphs. On the right are the three working principles, each with a one-line summary between thin dividers. A giant condensed "NOVA" wordmark (Archivo at 62% width) fills the remaining height and sizes itself so the whole word stays visible. On phones and tablets the section stacks and grows with its content.
6. **Contact** (`#contact`): giant tumbling "CONTACT us" letters in Poppins, then a full-width peach band with the accessible form on the left and a short invitation with the studio email on the right.
7. **Footer**: a near-black (#111111) block with a large email line and a "Start a project" button, the logo and studio description, three link columns (Studio, Services, and Contact with the email and phone number), and a bottom bar with the copyright, the photo-credit note and "Back to top".

## Additional features

Beyond the four required sections (Hero, Services, Portfolio, Contact):

- **Dark mode toggle** that remembers the visitor's choice (see [Dark mode](#dark-mode)).
- **About section** and a **full footer** with links, email and phone.
- **Contact form** with browser and server validation (a Next.js Server Action), spam protection and success/error messages.
- **Animations:** hero entrance, scroll reveals, tumbling contact letters, a rotating badge and portfolio hover details, all switched off for visitors who prefer reduced motion.
- **SEO:** title, description, Open Graph and Twitter cards, a canonical URL, `robots.txt`, `sitemap.xml` and a social sharing image.
- **Performance:** Server Components by default, `next/image` for every photo, self-hosted fonts with `next/font`.
- **Accessibility:** semantic landmarks, a skip link, keyboard-friendly menu and focus styles, and labelled form fields.

## Project structure

```
app/
  layout.tsx            Fonts, SEO metadata, skip link
  page.tsx              Composes the sections in order
  globals.css           Design tokens (colours, fonts, animation) and base styles
  actions/contact.ts    Server Action for the contact form
  robots.ts, sitemap.ts Generated /robots.txt and /sitemap.xml
  icon.svg, opengraph-image.jpg   Favicon and social sharing image
components/
  layout/               Navbar (client), Footer
  sections/             Hero, HeroVisual, Services, Portfolio, About,
                        Contact, ContactTitle (client), ContactForm (client)
  ui/                   Container, ButtonLink, Logo, SectionHeading,
                        ServiceCard, ProjectCard, Reveal (client),
                        ThemeToggle (client),
                        MotionProvider (client)
lib/
  data.ts               All site content as typed arrays and objects
  validation.ts         Contact form rules shared by browser and server
  utils.ts              cn() class-name helper
  theme.ts              useIsDark() hook and setDarkMode() for the toggle
  theme-script.ts       Inline script that applies the theme before first paint
types/index.ts          Shared TypeScript types
public/images/          Optimised WebP/JPEG photos: hero, services, portfolio, about, contact, footer
```

## Key decisions

- **Server Components by default.** Only a few components run in the browser: `Navbar` (menu and scroll state), `ThemeToggle` (dark mode), `Reveal` and `ContactTitle` (animation), `ContactForm` (form state) and `MotionProvider`. Everything else is rendered to HTML on the server, which keeps the JavaScript bundle small.
- **Content separate from components.** Services, projects, principles and navigation live in `lib/data.ts`. Cards receive one typed object as a prop and only display it, so adding a project means adding data, not JSX.
- **Design tokens in one place.** Colours and fonts are declared once in `globals.css` with Tailwind v4's `@theme`, so components use `bg-cream`, `text-ink` and `bg-accent` instead of raw hex values.
- **Accessible colour choices.** White on the orange accent is only about 3:1, so buttons use charcoal on orange (about 5.3:1) on hover, and form errors use a separate red.
- **Fonts with `next/font`.** Instrument Serif (logo, mobile menu and footer email), DM Sans (body and section headings), Archivo (hero headline at 125% width, Work heading and the About wordmark at 62%) and Poppins 800 (contact title) are self-hosted at build time: no request to Google from the visitor's browser and no layout shift.
- **Images with `next/image`.** Fixed frames (16:10 in the service cards, square in the portfolio) with `object-cover`, `sizes` that match each image's real displayed width, a blur placeholder on the hero render and lazy loading below the fold. `next.config.ts` turns on AVIF (about 40% smaller than WebP for these photos), and the decorative hero render uses quality 60.
- **Lean motion.** The hero text and the hero render's scale-in and drift are pure CSS animations: they run on the compositor and need no JavaScript, so the hero is a Server Component. The remaining animations use Framer Motion's lazy build (`LazyMotion` with `domAnimation` and the small `m` component), about half the size of the full library. Everything is disabled under `prefers-reduced-motion`.
- **Always opens at the top.** A tiny inline script in `<head>` (`lib/scroll-script.ts`) turns off the browser's scroll restoration and removes a leftover `#section` from the address, so reopening or reloading the site on a phone starts at the hero instead of jumping to a section.
- **Inlined CSS.** `experimental.inlineCss` puts the small stylesheet into the HTML, so it does not block the first render with a separate request.

## Dark mode

- **Toggle:** the sun/moon button in the navbar. The site always starts in light mode; dark mode turns on only when the visitor picks it, and that choice is saved in `localStorage` for their next visit.
- **No flash of the wrong theme:** a tiny inline script in `<head>` (`lib/theme-script.ts`) adds the `dark` class to `<html>` before the page is painted.
- **How it is styled:** Tailwind's `dark:` variant is set to the `dark` class (`@custom-variant` in `globals.css`). Hero, Work and Footer are already dark and do not change. Services, About and Contact switch to deep warm tones (`dusk`, `ember`, `coal`), and the coral accent stays the same.
- **Reading the theme in React:** `useIsDark()` in `lib/theme.ts` uses `useSyncExternalStore` to watch the class on `<html>`. The server renders the light state, so there is no hydration mismatch.

## Contact form

- **Browser validation.** Name (2–80 characters), a valid email, and a message of 20–2000 characters. Errors appear after a field is left, update live after that, and focus moves to the first invalid field on submit.
- **Server validation.** The `submitContact` Server Action runs the same rules from `lib/validation.ts`, because browser checks can be bypassed.
- **Spam protection.** A hidden honeypot field that bots fill in and people never see.
- **Feedback.** A loading state while sending, and success or error messages announced to screen readers (`role="status"`).
- **No email is sent.** No email service is connected, so the success message says that nothing was delivered. To make it real, call an email API (for example [Resend](https://resend.com)) in `app/actions/contact.ts`.

## Accessibility

Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` and an `h2` for every section, a skip link, a visible focus style, `aria-expanded` on the menu button, labelled form fields with errors linked by `aria-describedby`, descriptive alt text, and reduced-motion support.

## Assumptions

- NOVA Studio and all six portfolio projects are fictional sample content.
- Contact details are set in `siteConfig` in `lib/data.ts`: the email is NovaStudio@gmail.com, and the phone number (+91 98765 43210) is a placeholder to replace before launch.
- The Moneta Finance image is a real Unsplash photo with an original Moneta app screen, designed for this project, composited onto the phone.

## Deployment (Vercel)

1. Push the project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository and keep the detected Next.js settings.
3. Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with your production URL (you can add it after the first deploy, then redeploy).
4. Deploy. Every push to `main` then redeploys automatically.

## Credits

Photography from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license):

- Hero 3D render: [ilgmyzin](https://unsplash.com/@ilgmyzin), https://unsplash.com/photos/hROoLloTfWQ (cropped square; its edges are faded into the background with a CSS radial mask)
- Earlier hero studio photo, kept in the repository but not currently shown: [Lasse Jensen](https://unsplash.com/photos/IguiNFS7Mb8)

Services (each cropped to 4:3 and colour-graded warmer; shown in a 16:10 frame inside each card):

| Service | Photographer | Source |
| --- | --- | --- |
| UI/UX Design | UX Indonesia ([@uxindo](https://unsplash.com/@uxindo)) | https://unsplash.com/photos/pqzRfBhd9r0 |
| Web Development | AltumCode ([@altumcode](https://unsplash.com/@altumcode)) | https://unsplash.com/photos/PNbDkQ2DDgM |
| Branding | Andrzej Gdula ([@andrzejgdula](https://unsplash.com/@andrzejgdula)) | https://unsplash.com/photos/-Bwt4GfHW1k |
| Digital Strategy | Walls.io ([@walls_io](https://unsplash.com/@walls_io)) | https://unsplash.com/photos/Z1Sh0Ti7bqQ |

> **Edited image:** the AltumCode photo was cropped to the laptop and retouched to remove visible brand lettering from a pouch on the desk; a phone and a stack of books were cropped out. The code on screen is unchanged from the original photo.

About, Contact and Footer:

| Section | Photographer | Source | Edits |
| --- | --- | --- | --- |
| About (not currently shown) | Vitaly Gariev ([@silverkblack](https://unsplash.com/@silverkblack)) | https://unsplash.com/photos/oiqFyLx_KDU | Cropped to 2:1 (removing a chalkboard with handwritten names), colour-graded warmer |
| Contact (not currently shown) | Kelly Sikkema ([@kellysikkema](https://unsplash.com/@kellysikkema)) | https://unsplash.com/photos/Lo6OIm82gTs | Resized to 3:2, saturation slightly reduced |
| Footer (not currently shown) | Sebastian Schuster ([@sschusterphotoart](https://unsplash.com/@sschusterphotoart)) | https://unsplash.com/photos/c6B2HEGjLHw | Cropped to a 3:1 band and recoloured from black-and-white into the brand's charcoal (#171717) and warm cream |

Portfolio:
- Aura Skincare: [Aleksandrs Karevs](https://unsplash.com/photos/V2Ks2FTkdEk)
- Forma Architects: [Ivan Rohovchenko](https://unsplash.com/photos/l2IVoh04Fco)
- Ground Coffee: [Scott Soltys-Curry](https://unsplash.com/photos/7p4SmQtWFHU)
- Moneta Finance: [David Dvořáček](https://unsplash.com/photos/19-rJG0QENU) (screen replaced with an original Moneta UI)
- Halo Audio: [Petr Macháček](https://unsplash.com/photos/btxp7v1WNCo) (cropped to the ear cup; the brand logo on the cap was retouched out and the printed model name cropped away)
- Terra Ceramics: [Bret Lama](https://unsplash.com/photos/-R49cJT8VTI) (cropped square)

Icons by [Lucide](https://lucide.dev). Fonts: Instrument Serif, DM Sans, Archivo and Poppins (Google Fonts, SIL Open Font License).
