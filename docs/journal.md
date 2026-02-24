# Reboot Landing Page — Dev Journal

## 2026-02-24 — Initial Build

**What we did:**
Built the entire Reboot landing page from a detailed implementation plan. Went from an empty folder (just `keyword-research.md`) to a fully compiled, deployed-to-GitHub Next.js site in a single session.

**Tech stack:** Next.js 14 (App Router) + Tailwind CSS + Framer Motion + TypeScript

**What got built:**
- 11 sections: Navbar, Hero, Social Proof Bar, Pain Points, Features, App Preview, Pricing, Testimonials, Blog Teaser, Final CTA, Footer
- Full SEO setup — meta tags, Open Graph, Twitter cards, JSON-LD structured data targeting "fitness app" (1,900 vol), "workout planner" (2,900 vol), "beginner gym workout" (880 vol)
- Scroll-triggered animations throughout (fade-ups, stagger, floating phone mockup)
- Mobile responsive
- Reboot brand palette: warm cream, terracotta coral, sage green, charcoal

**Design direction:** Inspired by Headspace (warm, approachable) and the app's existing aesthetic. Rounded corners everywhere, generous whitespace, cheeky/no-shame copy tone.

**Colour palette:**
- Cream `#F5F0EA` (page bg)
- Terracotta `#D4845A` (primary CTA)
- Sage `#A8B5A0` (secondary accent)
- Charcoal `#1C1917` (headings)
- Warm Grey `#9B9590` (body text)

**Build stats:** 137kB first load JS, statically pre-rendered, compiles clean.

**Repo:** https://github.com/middlezdeveloper/reboot-landing (public)

**Issues hit:**
- Framer Motion `Variants` type error — `ease: "easeOut"` inferred as `string` instead of literal. Fixed with `as const`.
- Dev server defaulted to port 3001 (3000 was in use)

**Next steps:**
- Replace placeholder phone mockups with actual app screenshots
- Add real app store download links
- Set up Vercel deployment for a live preview URL
- Fill in blog post placeholder links when content is ready
- Get founder feedback on copy tone and pricing
