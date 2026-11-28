# StyleNest - Online Fashion Styling Website

A beginner-friendly multi-page web technology lab project built with **HTML5**, **External CSS3 (Flexbox)**, **JavaScript (DOM Manipulation & Form Validation)**, and **Well-Formed XML**.

## Project Features
- **5 Interconnected HTML5 Semantic Pages**:
  - `index.html` — Home page with hero banner, featured collections, seasonal fashion table, styling rules list, and newsletter validation form.
  - `collections.html` — Fashion collections with interactive category filter buttons and live XML catalog parser (`DOMParser`).
  - `categories.html` — Styling categories, standard size & fabric guide table, and expandable styling tips accordion.
  - `outfits.html` — Interactive Outfit Suggestion Generator and Personal Styling Request Form with full JavaScript validation and dynamic DOM table updates.
  - `gallery.html` — Filterable fashion lookbook gallery with lightbox preview modal and Save Look wishlist counter.
- **Structured XML (`data/fashion_catalog.xml`)**: Demonstrates well-formed XML rules and dynamic loading into HTML tables.

## How to Run Locally
1. Clone or download this repository.
2. Open `index.html` in any web browser (or serve via `python -m http.server 8000` for live HTTP fetch of `data/fashion_catalog.xml`).
