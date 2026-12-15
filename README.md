# Trailhead

Trailhead is a small discussion forum for an interview code-review exercise. The post detail page includes an image post, voting, a comment composer with nested replies, a mock ad, and related discussions. Desktop layouts use a side rail, and narrow layouts place those sections beneath the discussion.

## Run locally

Use Node.js 22.12 or later with npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). Votes and new comments live in the page's session and reset on reload. The page uses local fixtures and assets.

Run `npm run check` for TypeScript checking or `npm run build` for a production build.

## Run the tests

After `npm ci`, install Playwright's Chromium browser once for the installed Playwright version, then run the full suite:

```sh
npm run test:install
npm test
```

`npm run test:unit` runs the component tests in `tests/components`. `npm run test:e2e` runs the browser tests in `tests/e2e` and starts its own local server.

## Source map

| File | Responsibility |
| --- | --- |
| `src/App.tsx` | Page layout, voting, and comment submission |
| `src/CommentTree.tsx` | Nested comment rendering and reply actions |
| `src/data.ts` | Post, comment, and related-post fixtures |
| `src/styles.css` | Shared page styles and responsive layouts |

The ferry image was generated for this exercise. Post, account, sponsor, and related discussion content are sample data.
