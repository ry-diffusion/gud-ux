# gud-ux

A UX skill for coding agents (Claude Code and compatible). It reviews, audits and builds interfaces with one question ahead of the others: **did the person get the right outcome, and do they know it?**

It merges three skills, settles the points where they contradict each other, and covers what none of them did. The full analysis is in [docs/blind-spots.md](docs/blind-spots.md).

| Source | What it brings |
|---|---|
| [ux-skill](https://github.com/shahab7e/ux-skill) | Audit method, forms, internal tools, AI |
| [ux-heuristics](https://github.com/wondelai/skills/tree/main/ux-heuristics) | Reasoning about harm and evidence, WCAG 2.2, conflicts between rules |
| [modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | How to build it with what the browser already offers. Consulted when needed, not copied |

## Install

```bash
npx skills add ry-diffusion/gud-ux
```

Or copy `skills/gud-ux` to `~/.claude/skills/`.

## Use

Ask normally, or call `/gud-ux`:

```text
review the checkout in src/checkout and tell me what to fix first
audit http://localhost:3000, phone and desktop
build the subscription cancellation screen
is this cookie banner deceptive?
```

## What is inside

- `SKILL.md`: the method, a severity scale, and 16 decisions for when two good rules collide.
- `references/`: 13 files, read only when the request needs them. `cases.md` holds real cases (Nubank, Monzo, GOV.UK, Citibank, Mozilla and others) with sources.
- `scripts/scan.js`: paste it into a page's console to get what a machine can measure. To test it, open `tests/scan.html`: the title should read `PASS 10`.

Answers come in the language of the person asking.

## Does it work better?

In part. The numbers and their limits are in [evals/README.md](evals/README.md).

## License

MIT. It keeps the copyright notices of ux-skill and ux-heuristics, from which it derives. modern-web-guidance is Apache-2.0 and is only referenced.
