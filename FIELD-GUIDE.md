# Field Guide

| Field | Meaning |
| --- | --- |
| `id` | Stable unique id, never reused |
| `slug` | URL-safe name, e.g. `the-last-lighthouse` |
| `type` | `movie` or `series` |
| `title` | Display title |
| `originalTitle` | Title in its original language, or `null` |
| `overview` | Short summary, 1-4 sentences |
| `releaseDate` / `firstAirDate` | ISO date `YYYY-MM-DD`, or `null` |
| `year` | Release year, or `null` if unknown |
| `runtimeMinutes` | Movie runtime; series uses `episodeRuntimeMinutes` |
| `genres` | List of genre names, most important first |
| `languages` | Language names available for the title |
| `country` | Country of origin, or `null` |
| `rating.score` | 0-10 score, or `null` |
| `rating.votes` | Number of votes behind the score |
| `poster` / `backdrop` / `still` | Image object: `url`, `alt`, ratio |
| `quality` | Display badge only: `SD`, `HD`, `FHD`, `4K` |
| `ageRating` | e.g. `PG-13`, `TV-MA`, or `null` |
| `cast` | People with `name`, `character`, optional photo |
| `status` | Series: `returning`, `ended` or `cancelled` |
| `seasons` | Season list, each with its episodes |
| `tags` | Free labels for search and rows, e.g. `trending` |

Unknown data is always `null` or an empty list. Never invent a
rating, year or runtime.
