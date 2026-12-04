# ascentleadership.co

Static site for Ascent Leadership LLC. Plain HTML, CSS and one small JavaScript file. No build step and no frameworks. Fonts are self-hosted. The only outside services are the MailerLite signup form and the Cal.com booking link.

## How edits go live
Edit a file on GitHub (pencil icon), then Commit changes to `main`. GitHub Pages rebuilds automatically. Allow a few minutes and hard refresh to see the change.

## Hosting
GitHub Pages, branch `main`, root folder. The `CNAME` file says `ascentleadership.co`. Keep Enforce HTTPS ticked in Settings > Pages.

## Pages
- `/` home (Hero, Problem, How It Works, Coaching, About, Field Notes, Contact)
- `/talk/` post-talk page (set to noindex; see below)
- `/legal/` Privacy, Disclaimer, Terms, Accessibility, Cookies, Comments (footer links go to each section)

## Field Notes signup (MailerLite)
The signup form is a MailerLite embedded form (ID `7bwbZP`, account `1951551`). It is added to `index.html` and `talk/index.html` as `<div class="ml-embedded" data-form="7bwbZP"></div>`, and the MailerLite script sits in the `<head>` of each page. Change the form's wording, fields or double opt-in settings inside MailerLite (Forms > Embedded forms > Field Notes). Changes show on the site automatically, with no edit here. New subscribers go to the "Ascent website" group.

## Still to do
1. **/talk page.** Replace the yellow placeholders (event, three ideas, sources). Then remove the `noindex` meta tag in `talk/index.html` and the `Disallow: /talk/` line in `robots.txt` if you want it findable.
2. **Fonts.** See `fonts/README.txt` for the three font files still to add.
3. **Headshot.** `images/keith-allbritten-*` is the 2023 formal headshot. Swap in the new casual one when ready.
4. **Legal page.** Have an attorney review it.

## Look
Colors and sizes are at the top of `css/styles.css` (`:root`). Photos are in `images/`, each in 800, 1200 and 2400 px widths, WebP with JPEG fallback, location data removed.

## Contact and booking
Email: info@ascentleadership.co
Booking link: https://cal.com/keith-allbritten/discovery
