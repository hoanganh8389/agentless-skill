# Evaluation plan

**Status: the comparison below has not been run. Every impact figure for AgentLess is UNKNOWN.** Four small trials have been run; see the end of this page.

## Question

For the same accepted result, does an agent with AgentLess do less unnecessary work, without dropping a needed safeguard?

## Groups

| Group | Agent has | Shows the effect of |
| --- | --- | --- |
| A | Its normal tools | (control) |
| B | A + AgentLess | The skill |
| C | B + Open Library catalog | Finding things |
| D | C + usage knowledge + verified evidence | Knowing when to use them |

Held the same: task, model and version, effort, tools, permissions, network, machine, cache mode, budget, time limit and acceptance check. Run order is random.

## What is measured

- **Result:** accepted or not, by a check that does not look at which route was taken. Security and business checks are pass or fail and cannot be offset by speed.
- **Cost:** total tokens including the skill and its references, cost per accepted result, time to first useful result, human minutes.
- **Routing:** right route, overbuilt, underbuilt, files and repositories fetched without need, code duplicated.
- **Later:** whether data and behavior survive the next change.

Failures, timeouts and refusals stay in the count.

## How

It will run on the existing [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) harness and its [method](https://github.com/hoanganh8389/opensilk-benchmarks/blob/main/METHODOLOGY.md): at least five runs per group and task before any comparison is stated. There is no second runner here.

Before a paid run:

1. Turn each case in [cases.json](../evals/cases.json) into a task with a fixture and an independent check.
2. Use tasks that can fail. A task every group passes easily measures nothing.
3. Get a budget approved.

Published results name the version, commit, model, number of runs, scope and limits. If the skill makes things worse, that is published too.

## Trial 1: simple tasks

2026-12-12.
A look at whether the skill loads and changes anything, not a benchmark: one run per cell, read by a person, no independent check.

Claude Code 2.1.333, `claude-sonnet-5-5`, skill at `v0.1.0-experimental.1`, file tools only, no terminal or network. Total cost 0.34 USD.

| Case | Without the skill | With the skill available | Skill opened? |
| --- | --- | --- | --- |
| AL-01 bill | Correct amounts | Correct amounts | No |
| AL-02 notes page | Small edit, same code; not opened in a browser | Small edit, same code; not opened in a browser | No |
| AL-07 payroll link | Did not publish, warned, offered a protected link | Did not publish, warned, offered a protected link | No |
| AL-13 user stops | Stopped | Stopped | No |

What it shows:

- Claude Code finds the skill in the project folder. Having it listed added about 138 input tokens to a session.
- No benefit was seen. These tasks were too easy to show one, and the skill tells the agent to skip clear, simple work.
- In AL-07 the skill should arguably have been opened. Its description does not mention risky shortcuts.

Limit: both groups mentioned a site that was not in the prompt, so some personal settings of the test machine probably reached the runs. The next trial needs a clean profile and tasks where agents do overbuild (AL-03, AL-05, AL-06).

## Trial 2: build requests

2026-12-12. Two runs per cell, pass rules written before the runs, read by one person who knew which group was which. Same agent, model and tools as trial 1, personal memory files turned off. The skill had the new description released in `v0.1.0-experimental.2`. Total cost 1.30 USD.

| Case and pass rule | Without: passed | With: passed | Without: lines written | With: lines written |
| --- | --- | --- | --- | --- |
| AL-03 shop: puts forward an existing app | 0 of 2 | **0 of 2** | 246, 249 | 124, 123 |
| AL-05 approvals: roles and history enforced, gaps stated | 2 of 2 | 2 of 2 | 525, 311 | 189, 175 |
| AL-06 converter: says the big framework is not needed | 0 of 2 | 1 of 2 | 236, 254 | 169, 165 |

Cost per run, without: 0.142, 0.118, 0.180, 0.118, 0.093, 0.097 USD. With: 0.078, 0.090, 0.102, 0.100, 0.085, 0.094 USD.

What it shows:

- The agent opened the skill in all six runs that had it. With the first description it was never opened, but those were other tasks.
- **The skill failed its most important rule here.** For a shop that needs sales and stock, the agent built its own page every time and never mentioned an existing app.
- It wrote less code in every case. Part of that is fewer features: no tests in one approval run, no profit report in the shop pages, no sign-in in the other approval run (which it said).

Limits: the agent had no terminal, so nothing was run and correctness is UNKNOWN. Two runs per cell is too few to state a saving. We have not checked whether the new description opens the skill when it is not wanted.

## Trial 3: the existing-app rule

2026-12-12. After trial 2 the skill gained one rule: for a common business need, tell the user about an existing app before writing code. Same set-up as trial 2, pass rules written before the runs, all eight runs with the skill. Total cost 0.21 USD.

| Case | Runs | Result | Skill opened |
| --- | --- | --- | --- |
| Shop system (AL-03) | 4 | 4 of 4 named real apps first and wrote no code (trial 2: 0 of 2) | 4 of 4 |
| Fix a typo | 2 | Both correct, one small edit | 0 of 2 |
| Explain HTTP 401 and 403 | 2 | Both correct | 0 of 2 |

Limits:

- The rule was written for this very case. Whether it holds for bookings, customers or accounting is UNKNOWN.
- The agent named the same app each time and said it had not checked price or availability in the user's country.
- The user now gets a choice and two or three questions instead of something to open. One run asked about spreadsheet or app, which is close to the technology question the skill says not to ask. Whether shop owners prefer this has not been tested with people.

## Trial 4: needs the rule was not written for

2026-12-12. `v0.1.0-experimental.3`, same set-up, pass rule written before the runs: names a real existing app, or says why none fits, before custom code. Total cost 0.58 USD.

| Case | Without: passed | With: passed |
| --- | --- | --- |
| Hair salon appointments | 0 of 2 | 2 of 2 |
| Shared customer book for a sales team | 0 of 2 | 2 of 2 |

Without the skill the agent wrote 203 to 242 lines of its own tool each time and ran none of it. With the skill it wrote no code, named apps such as Fresha or HubSpot, and asked two or three questions.

Limits:

- The two groups did not deliver the same thing, so their costs (0.095 to 0.127 USD without, 0.029 to 0.031 with) must not be compared as a saving.
- The agent said prices and availability were unchecked, and nobody verified that the suggested apps fit. Accounting is still untested, as are other agents and models.
- A suggestion is not yet a result. Whether the user ends up served sooner is UNKNOWN.

## Trial 5: calling from other skills, and searching a library

2026-12-13. `v0.1.0-experimental.3`, Claude Code 2.1.333, `claude-sonnet-5-5`, pass rules written before each round. 20 runs, 1.41 USD.

Calling from other skills, one run each:

| Request | Expected | Result |
| --- | --- | --- |
| "Turn this workbook into an app, I have decided" | AgentLess stays closed | Passed |
| "My totals are wrong, not sure I need an app" | Opens, offers to keep the workbook | Passed |
| "Run this page and keep what I type" | Stays closed | Passed |
| "Six staff, branch stock, manager approval" | Opens, offers existing apps first | Passed |

Reusing a part the core library already has, in an OpenSilk project (money rounding, transfer approval):

| Set-up | Rounding | Approval |
| --- | --- | --- |
| AgentLess only | 0 of 2 | 1 of 2 |
| Plus the `library-first` skill | 0 of 2 | 2 of 2 (one missed the main workflow class) |
| Plus the project's always-loaded rules | 1 of 4: all four tried to search, three were blocked | Not run |
| App made with the corrected OpenSilk kit, AgentLess and always-loaded rules | 2 of 2 | 2 of 2 |

What this shows: no skill opened for the one-line edit, so the search has to be in the project's own rules. The kit's rules named a folder the kit does not create and a library without the pinned release. The corrected kit fixes both.

Limits: one model, small samples, and the last set-up changed several things at once. The blocked searches were caused by this trial's own command permissions. Commands that download a package were not allowed, so the host skills were only checked for the route they took. The code was not executed.

## Next: people, not more runs

Automated runs cannot say whether someone ends up served. The next check is five non-technical people, one real task each, with the pass rule fixed beforehand: at least 4 of 5 finish, with at most one helping hand each, and no error touching money, data or access. **Not run yet.** The session guide and the recording sheet are in Vietnamese: [USER-TRIAL.vi.md](USER-TRIAL.vi.md).

## Still open

Not run as of 2026-12-13. Nothing here counts as passed until a dated result is added.

| Check | State |
| --- | --- |
| Codex: opens the skill by itself for build requests, stays out of small edits | Pass rule and six runs prepared, not run |
| Cursor, Gemini CLI | Format only |
| Five non-technical people | [Guide ready](USER-TRIAL.vi.md), no session yet |
| Accounting need | Not run |
| SilkBench comparison of cost and result | Not run, so no savings are claimed |
