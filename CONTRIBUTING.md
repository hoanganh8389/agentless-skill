# Contributing

The best contribution is a real case where an agent did too much or too little.

1. Open an issue with the request, what the agent did, and what would have been enough. Remove names, keys and customer data.
2. Or send a pull request with one shorter or clearer rule, plus a case in `evals/cases.json` that it fixes.

Please keep in mind:

- `SKILL.md` stays under 100 lines. If you add a line, look for one to remove.
- No runtime, server, database, package or second benchmark runner.
- No savings figures without a published run.
- The route must stay neutral: no product is the default answer.
- Update `README.md` and `README.vi.md` together.

Check before you push (Node 22 or newer, nothing to install):

```bash
node evals/check.mjs
```

By contributing you agree that your work is released under the MIT License.
