# معدلي
Static Arabic grade calculators. No server, no dependencies.
- `src/data.js`: every country's rules (weights, scales, rating bands). Edit here to fix or add one.
- `src/pages.js`: page text, sources, SEO titles.
- `npm test`: calculation tests. `npm run build`: writes the live site into the main folder (served by GitHub Pages) and `preview/index.html`.
- Google Analytics: set the default of `GA_ID` in `src/build.mjs`. Only page views and the calculator's name are sent, never marks. The privacy page updates itself.
- To change the site: edit `src/`, run both commands, push, then `npm run ping` to tell Bing and others (IndexNow).

Still to verify against official text: Algerian weights, the BEM transfer formula, Amazigh weight, Jordan 2009 marks of 175 per subject.
