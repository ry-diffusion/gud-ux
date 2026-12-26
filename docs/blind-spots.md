# Blind spots of the three skills

ux-skill (commit of 13 October 2026) and ux-heuristics 1.8.0 were read in full. For modern-web-guidance, the guides that touch UX decisions were read and the rest was checked by search. "0 matches" is the result of a literal search in the files.

## ux-skill

**Strong at:** auditing live sites, forms, internal tools, AI, reports for a team.

| Where it fails | Evidence | In gud-ux |
|---|---|---|
| Underrates deception | "Blocker" means a task that cannot finish or lost data. In the test, a hidden charge of R$ 1,198.80 came 6th, below five technical failures | Misleading someone about a cost is Critical |
| Can trigger a real action | Says to submit empty forms "freely" in production. Without validation, that creates a blank lead or ticket | Only after confirming that empty is rejected |
| Script misses fixed elements | Uses `offsetParent`, which is null for `position: fixed`: fixed bars and buttons are reported as invisible | `scan.js`, corrected and tested |
| Dated accessibility | 0 matches for WCAG 2.2, obscured focus or accessible authentication | `accessibility.md`, criterion by symptom |
| No help when rules collide | No method for deciding | Section 5 of `SKILL.md` |
| Performance without numbers | Names LCP, CLS and INP but gives no thresholds | `states.md` |
| Weak claims | "Attention runs about 10 minutes"; surprise cost as "the single largest cause" of abandonment (Baymard measures high cost, not surprise at the end) | List of claims to avoid |
| Stops at every section | Requires a "continue" from the person per section | Shows the map once and keeps going |
| Localization only for Persian | 0 matches for CPF, CNPJ, Pix or LGPD | `locale.md` |

## ux-heuristics

**Strong at:** separating fact from inference, counting people, finding those who got it wrong without knowing, WCAG 2.2.

| Where it fails | Evidence | In gud-ux |
|---|---|---|
| The score misses the worst | The 10 diagnostic rows have nothing on price, cancellation, contrast or performance. Severity 4 is only "prevents task completion", although its own method says finishing is not the same as getting it right | Ten gates, including honesty, states and access |
| Does not say how to get evidence | No step uses a browser or the code | Section 2 and `live-audit.md` |
| Harms internal tools | "Dense layouts: add whitespace", "one primary CTA per page" | Visitor or operator, decided at the start |
| Does not cover AI | 0 matches | `ai.md` |
| Does not cover timing and concurrency failures | 0 matches for offline, race conditions, permissions or concurrent edits | `states.md` |
| Contradicts itself | Asks for undo over confirmation, then "require confirmation". Recommends placeholders to recall a format. Lists "Something went wrong" as a good error | One decision per question |
| Encourages insistence | "Respect 'no' and try again later" | A no stays a no |
| Color by culture with no source | Tables of meaning per country | Test with local people |

## modern-web-guidance

**Strong at:** current native code, browser support, fallbacks.

| Where it fails | Evidence | In gud-ux |
|---|---|---|
| Teaches how to build without asking whether to | Does not judge outcome or priority | Decide first, consult after |
| Cookie notice with no way to refuse | Suggests an "Accept" or "Close" button | Refusing is as visible as accepting |
| Hides fine print | Suggests putting "fine print" in a closed `<details>` | Never for price, renewal or cancellation |
| Does not handle states | 0 matches for empty states, expired sessions or optimistic updates | `states.md` |
| Designed for reading | Actions on hover, bars that hide, collapsed menus | Everything visible for people who work in it all day |

## What none of them covered

- A list of states with three questions: what the person sees, what they can do, what happened to their data.
- Traps readable in the code: an old reply that beats the new one, a screen that changes before the server answers, a redraw that steals focus.
- Checking again **after** the fix, neighboring screens included (0 matches in the first two).
- Brazil: CNPJ with letters since July 2026, Pix on the person's own phone, towns with a single postcode.

## What the real cases changed

- **Monzo:** warnings stopped 23% to 30% of risky payments; a block with a way through, 60 to 70%. It became "another warning is rarely the fix".
- **Nubank:** agents typed in the browser's address bar because the chat lagged, and never complained. It became "watch the work, do not only ask".
- **Citibank:** three approvals on the same misleading screen. It became "a confirmation shows amount and recipient".
- **Hawaii:** the same prompt for a test and a live alert, and 38 minutes to correct it. It became "prepare the correction along with the action".

Left out: cases whose original page did not open (iFood, Icons8, Gmail) and one that was promotional.
