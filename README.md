# Spec-driven Product Listing Page

Mock e-commerce Product Listing Page built from the agreed spec in [`docs/specs/plp/2026-12-22-1732/spec.md`](docs/specs/plp/2026-12-22-1732/spec.md).

The page shows a responsive product grid, a category filter, infinite scrolling, and a configuration-driven promotional banner.

## Spec-driven development

This project followed spec-driven development. The requirements were written and agreed first, then implementation followed that spec instead of starting from code.

The spec is the source of truth for what the page must do. Work moved through human-testable milestones: mock grid, live products, category filter, infinite scrolling, then the rich insert. Each milestone was checked against the spec before the next one started. Decisions made along the way are recorded in [`docs/specs/plp/2026-12-22-1732/`](docs/specs/plp/2026-12-22-1732/).

## How to run

Requirements:

- Node.js 20 or later
- npm

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other useful commands:

```bash
npm run build
npm start
npm run lint
```

`npm start` serves the production build from `npm run build`.

## AI tools used

This project was built with [Cursor](https://cursor.com), following the spec-driven workflow above.

## Limitations

This project is a mock product listing page, so some parts are not complete. This is normal for the current scope.

You can see the products, filter by category, and scroll to load more. But there is no real shopping cart. The Add to Cart button is only visible, it does not save anything. Also there is no checkout, no search, and no product detail page.

The products come from the Fake Store API. If the API is down or slow, the page cannot show the products. The API returns all products in one time, so the page gets the full list first and then shows 8 products each time you scroll. This is ok for a small list, but it is not good for a big catalog.

The product list is cached only in the browser memory. If you refresh the page, the cache is gone and the page asks the API again. The cache is also not saved on the server, so the first load always needs the network. There is no long cache time configured, so the data can become old very fast, or the page can fetch again when you come back to the tab. Product images can be cached by the browser, but the product data itself is not kept after refresh. Depending the traffic and how often does the product changes we can define a caching strategy.

If you refresh the page, the selected category is lost, and also how many products you already loaded. When you change the category, the page does not go back to the top.

The promotional banner is only one type, and it appears only one time in the grid. This can be extended to support multiple components.

There are no unit tests or automated tests in this project for now.

Usability and accessibility was not tested. This can also be done.
