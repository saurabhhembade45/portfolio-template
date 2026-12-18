# Personalize Elevate

Edit src/config/portfolio.config.js in a code editor. Keep strings quoted, separate entries with commas and save to see changes locally.

1. Set name, initials, roles, intro, bio, availability, location and education. Replace social and coding platform homepages with personal profiles. Phone is optional. Enter the international number with country code to enable WhatsApp.
2. Replace public/student.webp or set image to a square WebP file in public. Use a relative path such as images/me.webp. Replace public/resume.pdf, favicon.svg and share.jpg (1200 × 630). The compact hero places a circular portrait in the upper-right of the intro card. Use a square, chest-up photograph with some space above the hair. To restore the orbiting hero, set portraitStyle to "orbit" and image to "student-orbit.webp" or a transparent cutout of your own. The code stack in About lives in Artwork.jsx.
3. Move section keys in sections to reorder the page. Add keys to hidden, for example ['Research','Experience'], to disable sections. Keep Home first. nav uses the same keys. Update seo.url to the origin without a trailing slash or repository subpath.
4. Pick an accent key or edit colors. Browser preferences override defaults until site storage is cleared. Adjust the dark and light variables in src/style.css and check contrast in both themes.
5. Stats use [number,label,optional suffix]. Supply your own activity array of 364 integers from 0 to 4 in week order. Update profiles, papers, achievements, learning and experience using the examples. Append an optional logo path to each experience row. For certificates set image and verify to the actual asset and issuer URL. For research set doi and url to full URLs. Keep demo true until every fictional entry has been replaced.
6. Skill groups list technologies in proficiency order. Add matching SVGs to public/icons using lowercase names without spaces or periods. Extend levels to match your longest list. Set icon colors by technology name in skillColors.
7. Project rows define slug, name, category, subtitle, overview, comma-separated stack, problem, solution, three comma-separated features, challenge, outcome and future work. Use unique lowercase URL-safe slugs. Edit the mapping defaults or override a project below the array.

```js
Object.assign(projects[0], {
  github: 'https://github.com/OWNER/REPO',
  live: 'https://your-domain.example',
  images: ['search.webp','results.webp','brief.webp'],
  architecture: ['Browser','API','Search index'],
  process: 'Describe the iterations and tests you ran.',
  featured: true
})
```

Use 1.57:1 screenshots in public. Blank URLs suppress repository links and use the local preview for demos. Rebuild after editing to refresh social metadata.

## Contact

The default form opens a mailto draft. Delivery depends on the visitor sending it. For EmailJS create a service and a template with fields {{name}}, {{email}}, {{subject}} and {{message}}. Fix the destination in the dashboard and set Reply-To to {{email}}. Copy .env.example to .env.local and set VITE_SERVICE_ID, VITE_TEMPLATE_ID and VITE_PUBLIC_KEY from EmailJS. Repeat in your hosting build settings and restart or rebuild. Set contact.emailJS false to force mailto.

All VITE_ variables are public. Never enter a private API key. Restrict origins and quotas in EmailJS, monitor abuse and enable provider-side CAPTCHA with its required widget before high-volume use. The built-in honeypot alone cannot block determined spam. Test delivery with an inbox you control.

## Motion and previews

The button beside the theme switch pauses and resumes animations. The browser remembers the choice in local storage. When the device requests reduced motion, the site disables animations automatically and hides the button. A change to the device setting takes effect while the page is open.

Adjust the 4400 ms role interval and GSAP scroll reveals in src/pages/Home.jsx. The portrait tracks and lighting use src/components/Artwork.jsx and src/style.css. The project preview illustrations use src/components/Projects.jsx and src/components/previews.css. Supply real screenshots through the images list to replace them.
