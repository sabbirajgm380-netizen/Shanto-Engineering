# Shanto Engineering

Content design and schema for movie and series catalogs.

This repository contains only the **content layer**:

- Movie, series, season and episode data schema
- Content card and catalog section schema
- Poster, backdrop and card design specification
- Field guide and fictional sample data

It contains **no streaming or download endpoints, no API keys and no
secrets**. Any app or website can read content that follows these
schemas and render it in its own design.

## Simple UI

`index.html`, `styles.css` and `app.js` are a complete simple catalog
UI: hero, trending row, movie and series grids, search, genre filter
and a detail view with episodes. Open `index.html` in a browser, or
serve the folder with any static host. Sample titles are fictional.

## Files

| File | Purpose |
| --- | --- |
| `movie.schema.json` | One movie record |
| `series.schema.json` | One series record with seasons |
| `episode.schema.json` | One episode record |
| `content-card.schema.json` | Small card model for rows and grids |
| `catalog-section.schema.json` | A titled row/grid/hero section |
| `CONTENT-DESIGN.md` | Poster, backdrop and card design rules |
| `FIELD-GUIDE.md` | What every field means |
| `sample-catalog.json` | Fictional example data |
| `index.html` / `styles.css` / `app.js` | Simple catalog UI, full code |
| `API.md` | Content API structure (metadata only) |
| `DATABASE.md` | Database table structure |

## Rules

1. Every title has a stable `id` and a URL-safe `slug`.
2. Posters are portrait 2:3. Backdrops and episode stills are 16:9.
3. Ratings use a 0-10 scale. Unknown values are `null`, never fake.
4. Quality labels (`HD`, `FHD`, `4K`) are display badges only.
5. No playback, stream or download URL belongs in this schema.

Maintained by **Shanto Engineering**.
