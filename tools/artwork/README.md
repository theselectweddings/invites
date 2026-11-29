# Taking elements from a couple's printed invite / save-the-date

Used for Mehak & Ayush (2026-11). Render the PDF at 300 dpi (`pdftoppm -r 300 -png invite.pdf /tmp/x/b`),
then cut each element to a transparent PNG/WebP:

- `cut_elements.py`: `cut(page, box, mode, name, ...)`; box = fractions of the page. Modes:
  `sat` (colourful art on pale paper), `satnoblue` (skip blue pottery behind), `bright` (art on a dark card), `gold` (line art).
  Options: `nohue=((h0,h1),)` drop a hue band (e.g. gold frame lines), `open_k=15` remove thin lines, `fill=False` no hole filling.
- `cut_side_plants.py`: tree/leaves (moving part) and the dome in front (still part) for `art.sides`.
- `remove_card_text.py`: inpaints the printed text out of a card (rectangles per page).

Always look at every cut on a dark and an ivory background before using it. Paths inside are examples; edit them per wedding.
