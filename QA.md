# Release checks

Run npm run lint, npm run build and npm run preview. Check the root page, refresh each /projects/SLUG/ URL, and try an unknown URL. Inspect dist/sitemap.xml and check that the canonical URL in each generated HTML file matches your public domain.

## Verified locally in Chromium

- 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels — no document-level horizontal overflow. Desktop and phone hero screenshots reviewed.
- Reduced motion, all header destinations, mobile navigation, persistent theme, resume download and empty-form validation passed.
- All project categories returned the expected counts. All six detail pages rendered and accepted a preview tab change.
- Certificate preview and quick navigation opened and closed by keyboard Escape. Unknown paths showed the 404 page in Vite preview.
- A separate build with BASE_PATH=/elevate/ loaded a nested project URL and returned to Projects under a local static server.

## Before selling or publishing

Repeat checks after changing content. In particular, test long names, translated labels, light-mode contrast, keyboard navigation, touch targets, zoom and screen reader output. Verify every external link, certificate issuer, publication, phone number, email delivery and resume. Test production hosting, Safari and Firefox separately. Run Lighthouse on the deployed URL. Local browser checks do not establish WCAG conformance.

## Motion checks for 1.1

The Chromium test sampled the portrait rings, icon transforms, rotating role, project waveform and SVG path highlights at separate times. It also checked that the pause setting survived reload, the system motion preference took effect while the page was open, and the statistics ended on their configured values.

The 1.1 local mobile Lighthouse run on the Vite production preview scored 77 for performance and 100 each for accessibility, best practices and SEO. Largest contentful paint measured 2.8 seconds and total blocking time was 720 ms. These are single-run lab measurements on a shared Cloud computer. Performance remains below the 90 target.
