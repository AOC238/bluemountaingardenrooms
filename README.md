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

- **Sales film:** put the file in `video/`, then name it at the top of `film.js`, for example `const SALES_FILM='video/sales-film.mp4';`. It then plays in the front-page film slot and on the thank-you screen after every quote request, on the website and both designers. Until then the thank-you screens show the walkthrough.
- **Quote requests:** these are emailed to Blue Mountain by a Google Apps Script in its own Gmail account. `LEADS` in `index.html`, `designer/app.js` and `homes/app.js` is that script's address. If the script can't be reached, customers are offered email, copy or ring instead. Never put passwords or secret keys in these files, because anyone can read them.
- **Old pages:** the privacy policy and tiny homes links go to the current bluemountaingardenrooms.ie. Move those pages across before this site replaces it.
- **Shared links:** the small pages in `designer/s/` and `homes/s/` give WhatsApp a picture for each kind of design, then open the designer. When the site moves to its own domain, replace `https://aoc238.github.io/bluemountaingardenrooms/` in every HTML file with the new address, or those pictures stop showing.
