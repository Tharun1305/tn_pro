# Tharun Balaji - Portfolio

React + Vite + Tailwind CSS (v4) + Lucide icons. All content lives in `src/data.js`.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the production build
```

## Update content
- **Everything** (bio, skills, projects, education, achievements, links): edit `src/data.js`.
- **Add a GitHub profile:** set `links.github` - it then appears in the hero, contact section and footer.
- **Project links:** add `github` and/or `demo` URLs to a project; the buttons appear automatically.
- **Experience / internships:** add `{ role, org, period, points: [] }` entries to `experience`; the section and nav link appear automatically.
- **Study dates:** fill in `education.period`.
- **Photo:** replace `src/assets/portrait.jpg` (keep the filename). It appears in the hero and About section.
- **Phone number:** set `showPhone: true`.

## Replace the resume
Put the new file in `public/` and update `profile.resume` in `src/data.js` (a PDF works too, e.g. `/Tharun_Balaji_Resume.pdf`).

## Contact form
It opens the visitor's email app with the message pre-filled (no backend needed). For in-page sending, use Formspree or Netlify Forms.

## Deploy
**Vercel:** push to GitHub, import the repo at vercel.com/new. Vite is auto-detected (build `npm run build`, output `dist`).
**Netlify:** push to GitHub, "Add new site" > "Import an existing project". `netlify.toml` already sets build and publish.
Or drag the `dist` folder onto app.netlify.com/drop after `npm run build`.
