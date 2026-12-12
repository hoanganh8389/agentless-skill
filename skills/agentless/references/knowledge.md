# Looking things up

Read this only when section 3 of the skill needs more detail.

## Before you search

Write the need as an intent, not as a function name: "round money for an invoice", "let a manager approve a transfer". Leave out customer names and data.

Do not search when the project already shows a working way to do it.

## Where to look

1. The project: dependencies, lock file, existing helpers, docs.
2. Skills and tools already installed.
3. The documentation or types of the exact installed version.
4. A catalog, if the project uses one.

Read one entry at a time. Do not clone a repository or load a whole catalog to answer one question.

## What to learn about a candidate

| Question | If nobody has said |
| --- | --- |
| When should it be used, and when not? | UNKNOWN: read the source or an example |
| Which version, and is it the one installed? | Do not use it yet |
| What has been tested, and on which version? | UNKNOWN, not "safe" |
| What does it cost to set up, run and upgrade? | ESTIMATED, and say from what |
| Can the data be taken out again? | Check before storing anything |
| What is the simpler alternative? | Compare with route 1 or 2 |

A high test count or a popular repository does not answer any of these.

## Bizcity Open Library (optional)

For projects built on OpenSilk. If the project's own instructions give a search command, run that one. Otherwise, with a local copy of [bizcity-platform](https://github.com/hoanganh8389/bizcity-platform) (apps made with an OpenSilk kit have it in `.opensilk/bizcity-platform`):

```bash
node <bizcity-platform>/tools/library-agent.mjs search "<intent>" --release <installed version> --limit 3
```

Without a copy, read the static file for the installed version, `library/_agent/open-silk/<version>.json`, at a fixed commit.

- `INDEX_STALE`: the installed version is not indexed. Check the source at that tag; do not trust results from another version.
- `NOT_FOUND`: not in the index. Search once more with a shorter word ("approval", not "manager approves a transfer"). The source may still have it.
- Read the summary before using a result, and check the source for a deprecation note.
- `withheld`: the text was held back for review. Read the source.

Other ecosystems have their own indexes. Nothing in this skill needs this one.
