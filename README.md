# Forecourt AV — marketing site

Static site for the Forecourt AV program: a turnkey offer that lets gas station and forecourt operators earn from autonomous and electric fleets using the land, car wash and overnight labor they already have.

## Files

- Forecourt AV is part of One Hundred One LLC; the team bios reference Dallas Holdings only as background.
- `index.html` — single-page site (hero, opportunity, how it works, income layers, platform, commercial model with calculator, roadmap, team, FAQ, contact)
- `css/styles.css` — styles
- `js/main.js` — mobile nav and the illustrative revenue calculator

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Notes

- "Forecourt AV" is a working name. Search `Forecourt` / `ForecourtAV` in `index.html` and `css/styles.css` to rename.
- The calculator numbers are planning illustrations only and are labelled as such on the page.
- The contact form uses a `mailto:` fallback. Swap the `action` for a form service or backend before launch.
