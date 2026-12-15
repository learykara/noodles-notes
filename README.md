# noodles-notes

A simple static site for Noodle's Notes - 50 years of voyaging in Hawaii and the Pacific.

Plain HTML, CSS and JavaScript. There is nothing to install or build.

## Editing

- `public/index.html`: home page
- `public/sea-stories.html`: list of sea stories (add a story by copying an `<li>`)
- `public/styles.css`: styles (`reset.css` is a standard browser reset)
- `public/contact.js`: opens and closes the contact popup

## Running locally

```bash
npx serve public
```

## Deployment

Hosted on Vercel, which serves `public/` as is. `vercel.json` drops `.html` from URLs
and redirects the old `/static/...` links.
