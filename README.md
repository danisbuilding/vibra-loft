# Vibra Loft

Single-page site for Vibra Loft, a furnished private 1-bedroom apartment in San Pedro de los Pinos.

Plain static HTML, CSS and JS with no build step. `index.html` is the entry point.

```
index.html
assets/style.css
assets/site.js
assets/img/       hero-*.jpg (16:9), room-01…12.jpg (carousel), og.jpg (link preview)
```

## Hosting

Any static host works. With Cloudflare Pages: connect this repo, leave the build command empty and set the output directory to `/`. Then add the custom domain under the project's **Custom domains** tab.

## Editing

- Prices, stay details and copy are in `index.html`.
- To swap a photo, replace the file in `assets/img/` and keep the same name.
- The WhatsApp link is `https://wa.me/13363405102`.
