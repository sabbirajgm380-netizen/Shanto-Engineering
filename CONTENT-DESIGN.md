# Content Design Specification

Design rules for movie and series content. This is a specification
only - no UI code lives in this repository.

## Images

| Asset | Ratio | Minimum size | Use |
| --- | --- | --- | --- |
| Poster | 2:3 | 500 x 750 | Cards, grids, detail header |
| Backdrop | 16:9 | 1280 x 720 | Hero, detail background |
| Episode still | 16:9 | 640 x 360 | Episode rows |
| Logo (optional) | transparent PNG | 800 wide | Hero title treatment |

- Keep faces and title text away from the outer 6% of the poster.
- Never stretch an image. Crop to the ratio instead.
- Every image needs short alt text naming the title.
- Missing poster: show the title text on a plain dark tile, never a
  broken-image icon.

## Content card

A card shows, in this order:

1. Poster (2:3, rounded corners)
2. Quality badge on the poster corner (`HD`, `FHD`, `4K`) if known
3. Title, maximum 2 lines, then ellipsis
4. One meta line: year - rating - first genre
5. Series only: season/episode count, e.g. `2 Seasons`

Card widths: phone grid 3 columns, tablet 5, desktop 6-8.
Gap between cards equals 4% of card width.

## Hero section

- Backdrop 16:9 with a dark gradient from the bottom.
- Title logo or large title text, then year, rating, genres.
- Overview maximum 3 lines on phone, 4 on desktop.
- One primary action and at most one secondary action.

## Detail page content order

1. Backdrop + poster + title + meta line
2. Overview
3. Genres, language, country, runtime/status
4. Cast row (name + character)
5. Series: season selector, then episode rows
6. More like this (content cards)

## Episode row

Still image left (16:9), then `E1 - Episode title`, runtime and
air date under it, overview maximum 2 lines.

## Typography and color tokens

| Token | Value |
| --- | --- |
| Background | `#0B0B10` |
| Surface | `#16161F` |
| Text primary | `#FFFFFF` |
| Text secondary | `#B8B8C4` |
| Accent | `#E50914` |
| Rating star | `#F5C518` |
| Title size | 20-28 |
| Card title size | 13-15 |
| Meta size | 11-12 |

## States

- Loading: poster-shaped skeleton tiles, same size as real cards.
- Empty section: hide the section, never show an empty row.
- Unknown rating/year: omit from the meta line, do not print `0`.
- Long titles always truncate; layout must never shift.
