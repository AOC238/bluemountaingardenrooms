# Blue Mountain Garden Rooms

The website, garden room designer and modular home designer. Plain web files, so there is nothing to build.

| Where | What it is |
| --- | --- |
| `index.html`, `img/` | The main website |
| `designer/` | The garden room designer, at `/designer/` |
| `homes/` | The modular home designer, at `/homes/`. It uses the finishes and furniture in `designer/` |
| `video/garden-room-walkthrough.mp4` | The build walkthrough (1 min 40 s), shown under "From first call to finished room" |

## See it on your own computer

The designer needs a web server, so opening the files by double-clicking won't work. In this folder, run:

    python3 -m http.server 8000

Then open http://localhost:8000

## Things to fill in

- **Sales film:** put the file in `video/`, then set `FILM` near the end of `index.html`, for example `const FILM='video/sales-film.mp4';`. Until then the film button says the film is nearly ready.
- **Quote requests:** `LEADS` in `index.html`, `designer/app.js` and `homes/app.js` is the address that receives requests and emails them to Blue Mountain. While it is empty, customers email, copy or ring in their request. Never put passwords or secret keys in these files, because anyone can read them.
- **Old pages:** the privacy policy and tiny homes links go to the current bluemountaingardenrooms.ie. Move those pages across before this site replaces it.
