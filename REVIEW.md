# Candidate brief

You are reviewing three proposed changes to Trailhead. Each pull request starts from the same `main` branch and should be evaluated independently.

1. **[Add comment thread collapsing](https://github.com/an-reddit/trailhead-review/pull/1).** Readers should be able to collapse and expand a thread at any depth.
2. **[Extract post and comment components](https://github.com/an-reddit/trailhead-review/pull/2).** The refactor should introduce reusable boundaries for author credits and individual comments while preserving the page's behavior.
3. **[Add theme foundations](https://github.com/an-reddit/trailhead-review/pull/3).** The change introduces shared color, typography, spacing, and icon tokens and adds light and dark themes.

Preview the baseline on `main` in the [live Trailhead app](https://an-reddit.github.io/trailhead-review/).

You can clone the [public repository](https://github.com/an-reddit/trailhead-review) and use any agentic harness or CLI you prefer to explore the code and prepare your review.

Use the [local setup instructions](README.md#run-locally) and explore the code around each change as you would during a normal review. Check out each pull request's branch to try its behavior. The seeded discussion includes replies several levels deep.

Run the tests from the repository root after checking out the branch you want to review.

```sh
npm ci
npm run test:install
npm test
```

The Chromium setup is needed once per Playwright version. `npm test` runs the component and browser tests.

Submit a complete review for each pull request. Leave inline comments on the specific lines you want to discuss, and write an overall assessment of whether the change meets its stated goal, fits the surrounding code, and is ready to merge. Ground your feedback in the diff and nearby code. Explain the impact of what you found, indicate which changes you would require before merging, and suggest a practical next step where appropriate. You can also call out design decisions you would keep or questions you would ask the author.

The exercise is primarily a code review. If you want to demonstrate a small fix, fork the repository, create a new branch from the relevant review branch, and open a pull request from your fork with that upstream review branch as its base. You can also use that flow to submit review notes as a Markdown file if you prefer.
