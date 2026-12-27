# Milan Events

A standalone luxury Indian wedding planning website. The burgundy, champagne, and antique gold design follows the written Calderane Court brief. The site uses React, Vite, Tailwind CSS, Framer Motion, and Lucide.

## Run locally

From this folder with Node.js 22 or later:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5174. Run npm run build to create the static site in dist. Run npm run preview to review that build on port 4174.

For a separate Vercel project, import the repository and set its Root Directory to marigold-court. Use the Vite preset, npm run build, and the dist output directory. The site requires no environment variables.

Milan Events is a concept brand. The portfolio combines stock photographs with illustrative venue imagery and labels its wedding reflections as illustrative. The three Instagram, Pinterest, and enquiry destinations in the footer provide inspiration or direct visitors to the form. Before launch, add the studio’s actual contact and social details. See ASSET_CREDITS.md for the photo and film sources.

The enquiry form validates details and creates a downloadable wedding brief in the browser. It does not send or store enquiries on a server.
