# Evaluation plan

**Status: nothing has been run. Every impact figure for AgentLess is UNKNOWN.**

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
