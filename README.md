# Blue Mountain Garden Rooms

The website, garden room designer and modular home designer. Plain web files, so there is nothing to build.

| Where | What it is |
| --- | --- |
| `index.html`, `img/` | The main website |
| `designer/` | The garden room designer, at `/designer/` |
| `homes/` | The modular home designer, at `/homes/`. It uses the finishes and furniture in `designer/` |
| `video/garden-room-walkthrough.mp4` | The build walkthrough (1 min 13 s, with a voice-over; subtitles are in the `.vtt` file beside it), shown under "From first call to finished room" |

## See it on your own computer

The designer needs a web server, so opening the files by double-clicking won't work. In this folder, run:

    python3 -m http.server 8000

Then open http://localhost:8000

## Things to fill in

- **Sales film:** put the file in `video/`, then name it at the top of `film.js`, for example `const SALES_FILM='video/sales-film.mp4';`. It then plays in the front-page film slot and on the thank-you screen after every quote request, on the website and both designers. Until then the thank-you screens show the walkthrough.
- **Quote requests:** these are emailed to Blue Mountain by a Google Apps Script in its own Gmail account. `LEADS` in `index.html`, `designer/app.js` and `homes/app.js` is that script's address. If the script can't be reached, customers are offered email, copy or ring instead. Never put passwords or secret keys in these files, because anyone can read them.
- **Old pages:** the privacy policy and tiny homes links go to the current bluemountaingardenrooms.ie. Move those pages across before this site replaces it.
- **Shared links:** the small pages in `designer/s/` and `homes/s/` give WhatsApp a picture for each kind of design, then open the designer.

## The other pages

Their words are in `_tools/pages.py`. Change them there, then run `python3 _tools/build.py` (it needs Pillow). It rebuilds those pages, the menu and footer on every page, the sitemap and the redirects. Don't edit the page folders, `site.css` or `site.js` by hand, because the next build replaces them. The quote form comes from `index.html`, so there is one copy to change.

## Moving to bluemountaingardenrooms.ie

The pages use the same addresses as the old website, and retired addresses forward to the closest new page. Until the move, every page tells Google that the real address is on bluemountaingardenrooms.ie.

1. Keep a full backup of the old website.
2. In GitHub, open Settings, then Pages, and enter `www.bluemountaingardenrooms.ie` as the custom domain. The github.io address then forwards there, so do this only when you are ready for step 3.
3. At the domain company, point `www` at `aoc238.github.io` (CNAME) and the bare domain at GitHub Pages' addresses. Leave any email (MX) records alone.
4. When GitHub offers it, tick Enforce HTTPS.
5. In `_tools/build.py`, set `ONLINE = DOMAIN` and run it, so shared pictures use the new address.
6. In Google Search Console, submit `https://www.bluemountaingardenrooms.ie/sitemap.xml` and watch for errors.
