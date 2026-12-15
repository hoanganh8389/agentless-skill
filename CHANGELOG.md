# Changelog

## Unreleased

## 0.1.1 (2026-12-15)

- `references/knowledge.md`: how to read business rules written as Silk Threads at the level and token budget needed (`silk.mjs project`, or the published `agent/silks` endpoint), and what to do with open decisions, conflicts and a budget that is too small. `SKILL.md` is unchanged. <!-- [2026-12-15 03:44 PM Johnny Chu - Chu Hoàng Anh] MAT-14 ON-06 -->

## 0.1.0 (2026-12-13)

- First release without the experimental label. The instructions in `SKILL.md` are the same as in experimental.3. <!-- [2026-12-13 01:32 AM Johnny Chu - Chu Hoàng Anh] V010 -->
- The evaluation page lists what is still open: Codex, Cursor, Gemini CLI, five non-technical people, an accounting need and the SilkBench comparison. None of these has been run.
- `CITATION.cff` added.
- Fifth trial recorded: other skills open AgentLess only when the route is unclear (4 of 4); library search works through a project's own rules, not through AgentLess. <!-- [2026-12-13 12:32 AM Johnny Chu - Chu Hoàng Anh] LIB-LOOKUP -->
- `references/knowledge.md`: use the project's own search command first, retry with a shorter word, check for deprecation. `SKILL.md` is unchanged.
- Integration guide: who does what, and the current state of Bizcity Open Library.
- Guide and recording sheet for a trial with five non-technical people (Vietnamese), pass rule fixed in advance. No session has been run. <!-- [2026-12-12 11:59 PM Johnny Chu - Chu Hoàng Anh] USER-TRIAL -->
- Fourth trial recorded: salon bookings and a shared customer book, 4 of 4 with the skill, 0 of 4 without. The skill is unchanged.

## 0.1.0-experimental.3 (2026-12-12)

- New rule in section 2: for a common business need, tell the user about one existing app before writing code, and name only apps that exist.
- Third trial recorded: the shop case now passes 4 of 4, and the skill stayed closed in 4 of 4 small tasks.

## 0.1.0-experimental.2 (2026-12-12)

- The skill's description now names build requests and quick requests that touch money, personal data or public access, so agents open it when it matters. The instructions are unchanged.
- Second trial recorded: 12 runs on three build requests. Known gap: the agent still does not put forward an existing business app.
- First trial recorded: eight runs on four simple cases, no difference seen, skill never opened. The skill itself is unchanged.
- The repository is checked by the opensilk-growth audit.

## 0.1.0-experimental.1 (2026-12-12)

- First public release: the `agentless` skill, two reference files, an integration guide, an evaluation plan and 16 cases.
- Checked: skill format, links, and that the cases are complete. Not yet run: any agent session or benchmark.
