# Elevate

A customizable React engineering portfolio. The included student, statistics, research and project stories are fictional. Social and coding links initially open platform homepages. Replace all sample content before release.

## Local setup

Use Node 22.12+ or Node 24 and npm. From this directory run

```sh
npm install
npm run dev
```

Open the local address printed by Vite. No account or environment file is necessary. Run the following before publishing.

```sh
npm run lint
npm run build
npm run preview
```

## Source map

- src/config/portfolio.config.js holds the editable content.
- src/main.jsx controls routes, navigation, shortcuts, scrolling and preferences.
- src/pages contains the landing page and case study layout.
- src/components contains artwork, UI, project previews, contact and supporting sections.
- src/style.css holds typography, tokens, layout and reduced-motion rules.
- public contains static assets. generate.js writes route-specific metadata, sitemap, robots and the 404 document into dist after Vite builds.

See [Customization](CUSTOMIZATION.md), [Deployment](DEPLOYMENT.md), [Credits](ATTRIBUTION.md) and [license placeholder](COMMERCIAL-LICENSE.md). Ctrl+K or Cmd+K opens quick navigation. Use the footer swatches to preview accent colors.
