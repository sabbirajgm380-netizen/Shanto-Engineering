# Content API Structure

API contract for movie and series **content** (metadata only).
No stream, download or playback endpoint belongs here.

Base URL example: `https://api.example.com/v1`

## Endpoints

| Method | Path | Returns |
| --- | --- | --- |
| GET | `/home` | Catalog sections (`catalog-section.schema.json`) |
| GET | `/movies?page=1&genre=Drama` | Movie cards, paged |
| GET | `/movies/{slug}` | One movie (`movie.schema.json`) |
| GET | `/series?page=1&genre=Thriller` | Series cards, paged |
| GET | `/series/{slug}` | One series with seasons (`series.schema.json`) |
| GET | `/series/{slug}/seasons/{n}` | Episodes of one season |
| GET | `/search?q=monsoon` | Movie + series cards matching the query |
| GET | `/genres` | Genre list with counts |

## Response shape

```json
{
  "data": [],
  "page": 1,
  "totalPages": 5,
  "totalItems": 96
}
```

Single item: `{ "data": { } }`. Error: `{ "error": "not_found" }`
with HTTP 404. Unknown fields are `null`, never invented.

## Metadata source

Title metadata (poster, overview, rating, cast) can come from the
official TMDB API with your own free API key, stored server-side
only. Map TMDB fields onto the schemas in this repo; never expose
the key in an app or website.
