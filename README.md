# Chirag Lulla — Vercel deployment

This is the latest black-and-gold portfolio, with the updated fonts, new résumé,
particle graphics, seated Bitmoji, and contact form. No build or dependencies are required.

## Deploy through GitHub

1. Unzip this archive.
2. Create a new GitHub repository (private is fine).
3. Upload the contents of this folder: `public/`, `vercel.json`, and this README.
   Upload the extracted files, not the ZIP. Keep `vercel.json` at the repository root.
4. In Vercel choose Add New > Project and import that repository.
5. Framework Preset: Other. Root Directory: repository root.
   Build Command: blank. Output Directory: public.
   The included vercel.json already supplies these settings.
6. Deploy. Open the resulting vercel.app URL and test desktop and mobile.

## Alternative: deploy from your computer

With Node.js installed, open a terminal in this extracted folder and run:

    npx vercel

Sign in and follow the prompts. When ready for production:

    npx vercel --prod

## Connect your domain

After deployment, open the Vercel project's Settings > Domains and add the domain
you own, such as chiraglulla.com. Vercel will display the exact DNS records to add
in your Cloudflare DNS dashboard. Use those current records; do not guess addresses.
Wait until Vercel confirms valid configuration and HTTPS.
Keep the domain registered at Cloudflare; no domain transfer is needed.

## Contact form

The popup submits directly to FormSubmit, with name, email, subject, and message.
It does not open the visitor's mail app. The recipient is configured in
public/index.html and public/experience.js; it is not displayed in the page.
The source URL automatically follows your deployment address.
There are no API keys or environment variables to configure for this integration.
FormSubmit requires recipient confirmation before delivery. Send a test message
from the deployed site and complete any activation email sent to your inbox.
Actual inbox delivery has not been verified. Do not treat the form as ready until
you receive a test message. Your recipient address remains visible in source/network
requests because this is a browser-to-FormSubmit integration.

## Files

- public/index.html: page content
- public/style.css: typography, colors, and responsive layout
- public/*.js: globe, particles, timeline, film dialogs, and form interactions
- public/graphics and public/films: artwork and particle data
- public/Chirag-Lulla-CV.docx: your latest résumé, unchanged

No authentication or former hosting account is required by the exported website.
External services: Google Fonts, FormSubmit, and YouTube for film playback.

Visual sources: original generated poster/character/aircraft/landmark artwork;
RB22 particle geometry sampled from the official Formula 1 2026 Red Bull image:
https://www.formula1.com/en/teams/red-bull-racing

Vercel documentation:
https://vercel.com/docs/builds/configure-a-build
https://vercel.com/docs/project-configuration/vercel-json
