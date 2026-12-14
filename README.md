# kimnari1.github.io

Nari Kim's academic website (research, publications, teaching, service, fellowships, CV).
Live site: https://kimnari1.github.io/

## Structure

```
index.html          page content (HTML only)
css/style.css       all styles
js/main.js          page navigation and main site logic
js/ui.js            tooltips, news list, small UI helpers
js/pdf.js           in-page PDF viewer
images/             profile, about logos, journal covers, photos, certificate and conference logos
pdf/                postprints and open-access PDFs
```

## Editing

- Text and layout: `index.html`
- Look and feel: `css/style.css`
- To add a PDF, put the file in `pdf/` and link to it as `href="pdf/FileName.pdf"`.
- Images go in the matching `images/` subfolder and are referenced as `src="images/..."`.

Site is a static page served by GitHub Pages. No build step.
