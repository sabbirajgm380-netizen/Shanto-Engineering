# Database Structure

Tables for the content catalog. Field details: `FIELD-GUIDE.md`.

## movies
`id, slug (unique), title, original_title, overview, release_date,
year, runtime_minutes, country, rating_score, rating_votes,
poster_url, backdrop_url, quality, age_rating, created_at, updated_at`

## series
`id, slug (unique), title, original_title, overview, first_air_date,
last_air_date, year, status, episode_runtime_minutes, country,
rating_score, rating_votes, poster_url, backdrop_url, quality,
age_rating, created_at, updated_at`

## seasons
`id, series_id (FK), season_number, title, poster_url`
Unique: `(series_id, season_number)`

## episodes
`id, series_id (FK), season_number, episode_number, title, overview,
air_date, runtime_minutes, still_url, rating_score, rating_votes`
Unique: `(series_id, season_number, episode_number)`

## genres / title_genres
`genres: id, name (unique)`
`title_genres: title_type (movie|series), title_id, genre_id`

## people / cast
`people: id, name, profile_url`
`cast: title_type, title_id, person_id, character, sort_order`

## catalog_sections / section_items
`catalog_sections: id, title, layout (hero|row|grid), priority`
`section_items: section_id (FK), title_type, title_id, sort_order`

## Rules
- Slugs never change after publishing.
- Delete is soft: add `deleted_at`, keep the row.
- Index: `slug`, `year`, `rating_score`, genre joins, section order.
