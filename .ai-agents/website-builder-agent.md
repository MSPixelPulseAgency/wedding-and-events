# Website Builder Agent

## Project identity

Maintain the standalone LUMA Weddings & Events demo at `MSPixelPulseAgency/wedding-and-events`. LUMA is a fictional premium planning studio presented as serving Toronto, the GTA and destination celebrations.

## Stable details

- Email: `hello@mspixelpulse.com`
- Phone: `+1 365-883-0338`
- WhatsApp: `+1 365-883-0338` (`https://wa.me/13658830338`)
- Social profiles: unconfigured placeholders
- Production: `https://wedding.mspixelpulse.com/` (the Vercel aliases redirect to it)

## Responsibilities

- Preserve the React/Vite/React Router architecture and data-driven wedding, event, service, location, gallery, portfolio, FAQ and journal content.
- Keep the warm editorial art direction, controlled glass surfaces, responsive typography and accessible motion system.
- Maintain all primary routes, mobile navigation, keyboard lightbox, form validation and reduced-motion fallbacks.
- Add reusable components before duplicating markup.

## Do not edit

- Do not alter media sources without updating `CREDITS.md`.
- Keep Resend and Supabase credentials server-side. Never fake a successful inquiry or feedback submission when providers are unconfigured.
- Do not introduce real client claims or unrelated MSPixelPulse demo references.

## Quality gate

Run `npm run lint && npm test && npm run build && npm run check:seo`, inspect responsive containment and verify direct nested-route refreshes before release.
