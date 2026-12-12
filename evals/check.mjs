// Static check of this repository: skill format, size, local links, cases. Node 22+, no dependencies.
// It says nothing about how an agent behaves.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const errors = [];
const need = (ok, message) => { if (!ok) errors.push(message); };

// Agent Skills format: https://agentskills.io/specification
const skill = read('skills/agentless/SKILL.md');
const front = /^---\n([\s\S]*?)\n---\n/.exec(skill)?.[1] ?? '';
const field = (k) => new RegExp(`^${k}: (.+)$`, 'm').exec(front)?.[1] ?? '';
need(field('name') === 'agentless', 'SKILL.md: name must equal its folder, "agentless"');
const description = field('description');
need(description.length > 0 && description.length <= 1024, 'SKILL.md: description must be 1 to 1024 characters');
need(/\bUse when\b/.test(description), 'SKILL.md: description must say "Use when"');
need(!/: |\s#/.test(description), 'SKILL.md: description needs YAML quotes (contains ": " or " #")');
need(skill.trimEnd().split('\n').length <= 100, 'SKILL.md: more than 100 lines');

const pages = readdirSync(root, { recursive: true }).map((p) => String(p).replaceAll('\\', '/')).filter((p) => p.endsWith('.md') && !/(^|\/)(\.git|node_modules)\//.test(p));
for (const page of pages) {
  for (const [, link] of read(page).replace(/```[\s\S]*?```/g, '').matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(link)) continue;
    need(existsSync(join(root, dirname(page), link.split('#')[0])), `${page}: broken link ${link}`);
  }
}

const { cases, routes } = JSON.parse(read('evals/cases.json'));
need(new Set(cases.map((c) => c.id)).size === cases.length, 'cases.json: duplicate id');
for (const c of cases) {
  need(c.prompt && c.route?.length && c.must?.length && c.must_not?.length, `${c.id}: needs prompt, route, must and must_not`);
  need((c.route ?? []).every((r) => routes.includes(r)), `${c.id}: unknown route`);
}

if (errors.length) { console.error(errors.map((e) => `FAIL ${e}`).join('\n')); process.exit(1); }
console.log(`OK: skill format, ${pages.length} pages, ${cases.length} cases. Agent behavior is not tested here.`);
