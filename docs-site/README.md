# DbManagement docs site

The public documentation for DbManagement, built with Docusaurus (the same way as the LoginLink docs).

```bash
npm install
npm start      # local preview
npm run build  # static site in ./build
```

It is a standalone project: not part of the library or its solution. The published address is set in `docusaurus.config.js` (`url` and `baseUrl`); it assumes GitHub Pages at `websvcin.github.io/dbmanagement/`. Change those two values if you publish elsewhere.

Pages are written to match the product. The product also ships the same material at `/dbmanagement/docs`, which needs no internet.
