# Dr. Sharvari's The Physio Hub

Static website for the physiotherapy clinic. The site uses plain HTML, CSS and JavaScript and can be published with GitHub Pages from the repository root.

## Publishing

1. In GitHub, open **Settings → Pages**.
2. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
3. Configure `thephysiohub.in` as the custom domain and add the GitHub Pages DNS records in GoDaddy.
4. Enable HTTPS after DNS verification completes.

Appointment requests are handled through WhatsApp click-to-chat, which opens the WhatsApp app on mobile and WhatsApp Web on desktop with a pre-filled message. The Google Apps Script web app in `apps-script/` is retained but no longer used by the site.

## Site content

- The header and footer use the clinic's supplied mark in `assets/physiohub-mark.png`; the hero layers the extracted transparent mark from the supplied artwork over its existing background.
- Browser tab and home-screen icons are generated from the hero mark into `assets/favicon.ico`, `assets/favicon-16.png`, `assets/favicon-32.png`, and `assets/apple-touch-icon.png`.
- The Movement Library features six locally stored exercise GIFs from FitLib's ExerciseGymGifsDB, with original SVG illustrations as reduced-motion fallbacks.
- The techniques and physiotherapist profile are clinic information; movement and service cards use light scroll-reveal and hover motion.
- The techniques section, physiotherapist profile, Fraunces/Manrope typography, and floating contact shortcut take visual inspiration from TheraCure's public website without copying its page content or brand assets.
- Knowledge Center cards link to the original PubMed or WHO sources; their summaries are general information, not clinical advice.
- The reviews section links to Google and displays the listing's aggregate rating. Its timed carousel highlights care principles, not patient quotations.
- Typography uses Fraunces and Manrope, inspired by the public TheraCure site; branding and clinic content remain original to The Physio Hub.
