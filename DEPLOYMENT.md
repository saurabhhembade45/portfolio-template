# Static deployment

Use Node 24, npm ci, npm run build and publish dist. Set site.seo.url to your HTTPS origin before building. Leave BASE_PATH unset for root hosting. Project pages are emitted as directories with their own index.html and metadata. Keep directory indexes enabled. Serve 404.html for unknown paths.

- Vercel — import the repository with the Vite preset. vercel.json enables trailing slashes. Set environment variables and deploy.
- Netlify — connect the repository. netlify.toml supplies the build and publish settings. Add any EmailJS values to the deploy environment.
- GitHub Pages — select GitHub Actions under Settings → Pages. Use the static HTML workflow, check out the repository, set up Node 24, run npm ci and BASE_PATH=/REPOSITORY/ npm run build before upload-pages-artifact. Set the artifact path to dist and use deploy-pages. Use / for an account site or a custom domain. The generated 404.html boots React Router at the requested path.

Cache fingerprinted assets under assets/ for one year with immutable. Revalidate HTML, sitemap and unversioned public files on each visit.

## Troubleshooting

- Blank page or missing fonts on a subpath — check BASE_PATH starts and ends in /, rebuild and publish only dist.
- A project fails on refresh — check the slug matches the folder and that the host serves directory indexes before any rewrite.
- Old contact behavior — set all three build variables, restart Vite and rebuild. Check origin restrictions and template field names.
- Incorrect sharing card — inspect the built HTML and replace share.jpg. Social crawlers may cache previews.
- npm errors — check node -v and use npm ci with the shipped lockfile.
