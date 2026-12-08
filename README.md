# M. Burak Kizil — Academic Website

Minimal static academic homepage (HTML / CSS / JS, zero build step) published via **GitHub Pages** at `https://mbkizil.github.io`.

## Updating Content

Edit **[`data/content.js`](data/content.js)** to update your bio, links, news items, or publications.

### Updating Paper Figures or Video Teasers

Drop a web-optimized image (`.webp`, `.png`, `.jpg`) or short video (`.mp4`, `.webm`) into `assets/media/` and update the `media` field on the corresponding publication in `data/content.js`:

```js
media: {
  type: "video", // or "image"
  src: "assets/media/auteur.mp4",
  poster: "assets/media/auteur-teaser.webp"
}
```

## Deploy

Remote repository: `https://github.com/mbkizil/mbkizil.github.io.git`

Every push to `main` automatically updates `https://mbkizil.github.io`.
