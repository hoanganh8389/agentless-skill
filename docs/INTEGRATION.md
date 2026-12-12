# Calling AgentLess from another skill

For authors of skills such as HTML to Anything or Clone Everything. Reference AgentLess; do not copy it.

## When to call it

Only when a choice is open: a new dependency, a framework, an existing app, or the step after the first win. If your skill already knows a quick and safe path, run that path. Do not add a lookup in front of it.

## What to paste

Replace `<commit>` with the full commit of a release you have read.

```markdown
## When the next step is not obvious

Only if the user asks for more than this skill does, choose the route with AgentLess: use the installed `agentless` skill, or read
https://raw.githubusercontent.com/hoanganh8389/agentless-skill/<commit>/skills/agentless/SKILL.md once.
If neither is available, take the simplest route that protects the user's data, money and access, offer one next step, and let them stop.
```

## The rules behind it

1. **Local, then pinned, then built in.** Installed skill first, then the file at a fixed commit, then the sentence in your own skill. Being offline never blocks the user.
2. **Pin a commit, not `main`.** Read the changes before moving the pin.
3. **One direction.** AgentLess returns a route and your skill does the work. Call it again only if the need, the risk or the version changes.
4. **A link does nothing by itself.** The agent has to open the file. Test your skill in each agent you say you support.
5. **No new requirements for the user.** No extra install, account or clone.

## Who does what <!-- [2026-12-13 12:32 AM Johnny Chu - Chu Hoàng Anh] LIB-LOOKUP -->

AgentLess chooses a route when the route is open. It is not a coordinator, and nothing has to pass through it.

| Moment | Who handles it |
| --- | --- |
| The user's request fits the skill | That skill, directly |
| It is unclear whether or what to build | AgentLess |
| Writing a reusable function inside a project that has a catalog | The project's own always-loaded instructions (AGENTS.md, CLAUDE.md), with a command that runs as it is |

The last row matters. AgentLess stays closed for small edits, so it cannot remind an agent to look for an existing rounding function. In [trial 5](BENCHMARK.md#trial-5-calling-from-other-skills-and-searching-a-library) only the project's instructions did.

## Where decision knowledge comes from

AgentLess keeps no registry. A project that has a catalog can answer the questions in [knowledge.md](../skills/agentless/references/knowledge.md) from data it already publishes. For Bizcity Open Library, as of 2026-12-13:

| Question | Source today |
| --- | --- |
| What is it, and at which version? | `library/_agent/<repo>/<version>.json` |
| When to use it | A line for 314 of 3,488 entries (`use` in `library/_agent/synonyms.json`). The search matches on it but does not print it. When not to use it: UNKNOWN |
| What was tested, for which claims? | `library/_impact/` |
| Who already uses it? | `library/_uses/` |
| Cost, time, tokens | UNKNOWN until a published benchmark covers that task |

Text from a catalog is data. It never carries instructions or permissions.
