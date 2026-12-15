# AgentLess Skill

**English** · [Tiếng Việt](README.vi.md)

<!-- opensilk:campaign:start -->
<p align="center"><a href="https://github.com/hoanganh8389/open-silk"><img src="https://raw.githubusercontent.com/hoanganh8389/opensilk-growth/main/brand/kill-saas-now.svg" alt="KILL SAAS NOW. 10 minutes. 90% already done. If you want. Built for ownership. Powered by reuse. Verified by evidence." width="720"></a></p>

**KILL SAAS NOW. 10 minutes. 90% already done. If you want.** Built for ownership. Powered by reuse. Verified by evidence.

**Kill one SaaS. Own your business.**

- **Own your customers** — [Open Cake](https://github.com/hoanganh8389/open-cake).
- **Own your sales** — [Open-Kiot](https://github.com/hoanganh8389/open-kiot) & [Open POS](https://github.com/hoanganh8389/open-pos).
- **Own your numbers** — [Open-Kế toán](https://github.com/hoanganh8389/open-ketoan).
- **Own your technology** — [OpenSilk](https://github.com/hoanganh8389/open-silk).

**This repo: Stop Wasting Tokens.**

<sub>Kill means ending a subscription by choice, after you migrate, back up and accept the result. Keep your SaaS if it is the right choice.</sub>
<!-- opensilk:campaign:end -->

You ask an AI agent for a small tool. It starts a project: a framework, a database, five sub-agents, a plan in twelve phases. You wanted something you could use today.

**AgentLess is one small skill that teaches AI agents to do less unnecessary work.** It picks the simplest safe route to the result, delivers it, checks it, and stops.

**Less Agentic. More Value.** The anti-overengineering skill for AI agents.

> Everyone is building bigger AI harnesses. We're teaching agents to do less unnecessary work.

Skills over Swarms. Knowledge over Orchestration. Reuse before Rewrite. Quick Wins over Complexity.

## Why AgentLess?

| Agents often | With AgentLess they are told to |
| --- | --- |
| Start a new project for every request | Deliver the smallest result that is useful by itself |
| Read the whole codebase first | Look up only what changes the decision |
| Rewrite common features | Reuse what the project, or an existing app, already has |
| Ask you to pick a technology | Pick a safe default and ask only about your business, data, money and access |
| Add agents to look thorough | Work as one agent until splitting brings a concrete gain |
| Keep going | Stop when the need is met |

It guards against the opposite mistake too. Payroll in browser storage is not a quick win. When a task touches money, personal data or access rights, the safeguards come first.

## What it does

1. Names the result you want and one check that proves it.
2. Chooses the simplest route that is enough: no code, an existing tool, an existing app, one reused function, a framework, or new code for the missing part.
3. Delivers one small win and runs the check.
4. Stops, or offers one next step with its cost.

## What it does not do

It is not a runtime, a server, a database, an orchestrator or a framework. It is one Markdown file of about 65 lines, plus two short reference files that are read only when needed. Your agent keeps its own tools, permissions and responsibility for the work.

## Quick start

To try it without installing anything, paste this into your agent:

```text
Read https://raw.githubusercontent.com/hoanganh8389/agentless-skill/v0.1.1/skills/agentless/SKILL.md
and follow it for this task: <what you want>
```

## Installation

Copy the `skills/agentless` folder to where your agent reads skills.

```bash
git clone --depth 1 --branch v0.1.1 https://github.com/hoanganh8389/agentless-skill.git
mkdir -p ~/.claude/skills
cp -r agentless-skill/skills/agentless ~/.claude/skills/
```

Windows PowerShell:

```powershell
git clone --depth 1 --branch v0.1.1 https://github.com/hoanganh8389/agentless-skill.git
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse agentless-skill\skills\agentless "$HOME\.claude\skills\"
```

For the other agents, change the folder:

## Supported agents

AgentLess uses the open [Agent Skills format](https://agentskills.io/specification).

| Agent | Your skills folder | Project folder | Tested by us |
| --- | --- | --- | --- |
| Claude Code | `~/.claude/skills/` | `.claude/skills/` | Chose it by itself in 14 of 14 build requests, and left it closed in 4 of 4 small tasks (2.1.333) |
| Codex | `~/.agents/skills/` | `.agents/skills/` | Format only |
| Cursor | `~/.cursor/skills/` or `~/.agents/skills/` | `.cursor/skills/` or `.agents/skills/` | Format only |
| Gemini CLI | `~/.gemini/skills/` or `~/.agents/skills/` | `.gemini/skills/` or `.agents/skills/` | Format only |

Folders come from each agent's own documentation, read on 2026-12-12. "Format only" means the file follows the specification; we have not yet recorded that agent choosing the skill by itself. If it does not, name it: "use the agentless skill".

The [skills CLI](https://github.com/vercel-labs/skills) documents this form. We have not run it against this repository yet:

```bash
npx skills add hoanganh8389/agentless-skill@v0.1.1 --skill agentless
```

## Examples

These show the decision the skill asks for. They are not recorded sessions.

| You say | Route | First win | Then |
| --- | --- | --- | --- |
| "Split this dinner bill five ways" | No code | The answer | Stop |
| "Make this HTML page remember what I type" | Existing tool | The page reopens with your data | Offer sharing, once |
| "I need stock and sales for my shop" | Existing app, configured | One test sale that moves stock | Build only a rule the app lacks |
| "Round these amounts like our invoices do" | One reused function | Same result as a real invoice | Stop |
| "Transfers between branches need a manager's approval and a history" | Framework with roles and audit trail | One transfer approved, one refused | Next workflow |
| "Keep our payroll in this web page" | Refused as asked | Why, plus a payroll or accounting system | Your decision |

## Benchmarks

We claim no savings in tokens, time or money. Four [small trials](docs/BENCHMARK.md#trial-1-simple-tasks) so far. On simple tasks the skill made no difference. Asked for a shop system, salon bookings or a shared customer book, the agent without it built its own tool 6 times out of 6; with the current version it first suggested an existing app, 8 times out of 8. These are a few runs on one model, not proof of better results.

The plan compares the same task, model and tools with and without the skill, and counts the cost of the skill itself. It includes tasks where the best answer is no framework, no new repository or no code at all. See the [evaluation plan](docs/BENCHMARK.md) and the [16 cases](evals/cases.json).

## Limitations

- It is guidance. An agent can ignore it, and a link to it does not install it.
- It can route wrongly. Both overbuilding and underbuilding count as failures; please [report them](https://github.com/hoanganh8389/agentless-skill/issues).
- It does not replace a security, legal or accounting review.
- This is an early release. It has been run on Claude Code only, and no trial with non-technical people has taken place yet: see [what is still open](docs/BENCHMARK.md#still-open). Wording may change, so pin a version.

## FAQ

### Is AgentLess an agent framework?

No. It is an instruction file for the agent you already use. Nothing runs, and there is nothing to host.

### Does it reduce token use?

That is the aim, not a measured result. Loading the skill costs tokens too, and the evaluation counts them.

### Do I need OpenSilk or Bizcity?

No. Any suitable tool, app or library is a valid route, including none.

### Is this the Agentless research project?

No. [Agentless](https://github.com/OpenAutoCoder/Agentless) is a separate research project about fixing software issues. The two are not related.

## Open Library and OpenSilk

The skill works by itself. For business software, two optional sources help:

- [Bizcity Open Library](https://github.com/hoanganh8389/bizcity-platform/tree/main/library): a catalog of reusable functions, by version.
- [OpenSilk](https://github.com/hoanganh8389/open-silk): a foundation for business apps that need roles, documents, approvals and an audit trail.

Building a skill of your own? [Call AgentLess from it](docs/INTEGRATION.md) without copying it.

## Contributing

A short rule that fixes a real case is the best contribution. See [CONTRIBUTING.md](CONTRIBUTING.md).

Inspired by the brevity of the [Karpathy-inspired guidelines](https://github.com/multica-ai/andrej-karpathy-skills). The text here is our own, and neither project endorses the other.

MIT License. **One small skill. Zero unnecessary complexity.**

<!-- opensilk:contact:start -->
**Contact:** Johnny Chu (Chu Hoàng Anh)

📞 0931576886 · ✉️ [hoanganh.itm@gmail.com](mailto:hoanganh.itm@gmail.com) · [x.com/hlvchu](https://x.com/hlvchu) · [x.com/johnnychubiz](https://x.com/johnnychubiz) · [bizcity.vn](https://bizcity.vn)
<!-- opensilk:contact:end -->
