# ascentleadership.co

Static site for Ascent Leadership LLC. Plain HTML, CSS and one small JavaScript file. No build step, no frameworks, no outside requests (fonts are self-hosted).

## Publish on GitHub Pages
1. Create a repository and upload everything in this folder to the root (so `index.html` and `CNAME` sit at the top level).
2. Settings > Pages > Deploy from a branch > `main` / root.
3. The `CNAME` file already says `ascentleadership.co`. At your domain registrar, point the domain to GitHub Pages (four A records for the apex, plus a CNAME for `www`; GitHub lists the current addresses in its Pages docs). Then tick Enforce HTTPS.

## Pages
- `/` home (Hero, Problem, How It Works, Coaching, About, Field Notes, Contact)
- `/talk/` post-talk page (set to noindex; see below)
- `/legal/` Privacy, Disclaimer, Terms, Accessibility, Cookies, Comments (footer links go to each section)

## Fill in before going public (search for `fill-in` and `REPLACE_WITH`)
1. **Newsletter form.** In `index.html` and `talk/index.html`, change `action="REPLACE_WITH_NEWSLETTER_FORM_URL"` to your provider's form URL (and rename the fields if it needs different names). Until then, Subscribe opens an email to keith@ascentleadership.co.
2. **/talk page.** Replace the yellow bracketed placeholders (event, three ideas, sources). Then remove the `noindex` meta tag in `talk/index.html` and the `Disallow: /talk/` line in `robots.txt` if you want it findable.
3. **Legal page.** Fill in the newsletter provider name and the effective date (yellow). Have an attorney review it.
4. **Fonts.** See `fonts/README.txt` for the three font files still to add.

5. **Headshot.** `images/keith-allbritten-*` is the 2023 formal headshot. Swap in the new casual one when ready.

## Look
Colors and sizes are at the top of `css/styles.css` (`:root`). Photos are in `images/`, each in 800, 1200 and 2400 px widths, WebP with JPEG fallback, location data removed.

Booking link: https://cal.com/keith-allbritten/discovery
