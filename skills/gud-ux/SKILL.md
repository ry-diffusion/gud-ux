---
name: gud-ux
description: Review, audit, design or build interfaces so that people reach the right outcome, including when things are slow, broken, interrupted or used by someone the team did not picture. Use for any UX or usability work on a site, app, dashboard, internal tool or AI feature - "is this easy to use?", "users get lost", "review my checkout", "audit this site", "why do people drop off", "write this error message", "is this a dark pattern?" - and before building or changing forms, navigation, tables, flows, onboarding, empty/loading/error states, consent, cancellation or chat/agent screens, even if nobody says "UX". Também em português - "avalia a UX", "revisa essa tela", "o usuário se perde", "melhora esse formulário", "essa tela está confusa". For purely visual styling, use a visual design skill.
license: MIT
metadata:
  version: "1.0.0"
---

# gud-ux

An interface works when the person gets the **right outcome** and **knows it**. A finished flow is not proof: people who end up with the wrong plan, a silently failed save or a double charge often leave happy and never complain. Look for those first, because nobody else will report them.

## 1. Set the frame

Settle four facts before judging anything. Take them from the request, the code or the product; ask only if a wrong guess would change the answer, otherwise state the assumption in one line.

- **Who and what for:** the main task, in the person's words.
- **Visitor or operator:** this flips several rules (section 5). A visitor comes rarely and can leave. An operator uses it all day and cannot.
- **Stakes:** what a mistake costs, and whether it can be undone.
- **Conditions:** device, connection, language, who else touches the same data.

Then pick the mode:

| Mode | When | Do |
|---|---|---|
| **Answer** | One question, one control, one line of copy | Give the decision and the reason. No audit. |
| **Review** | A screen, flow, screenshot, diff or description | Sections 2 to 6 |
| **Audit** | A live product or many screens | `references/live-audit.md`, then sections 2 to 6 |
| **Build** | You are writing or changing the UI | Section 7 |

## 2. Get the strongest evidence you can

Running product > screenshot > code > description. Use the strongest one available, and say which it was, because each hides something: code does not show hierarchy or real contrast, a screenshot does not show errors, focus or timing, a description shows only what its author noticed. Name what you could not check. Never score or praise something you did not see.

When you have code, read the handlers and not only the markup. The worst problems are usually in what happens after the click.

## 3. Walk the task four times

One pass per question. A single general pass finds the visible problems and stops there.

1. **Clear?** Do the main task as a distracted stranger. At each step: what is this, what can I do, what happens if I do it, did it work? Mark each hesitation.
2. **Breaks?** Do it again while things go wrong: slow, failed, empty, too much data, clicked twice, Back, refresh, expired session, someone else changed it. Read `references/states.md`: this is what reviews miss most.
3. **Shuts anyone out?** Keyboard only, 200% zoom, screen reader, one thumb, no hover, no color, another language or document format.
4. **Honest?** Would people leave with a false belief about what happened, what they will pay or how to get out? Is saying no as easy as saying yes? Do this pass even when nobody asked.

## 4. Rank by harm

| Severity | Meaning |
|---|---|
| **Critical** | The task cannot be done; or money, data or a message is lost, wrong or sent **without the person knowing**; or people are misled into a cost; or a whole group cannot do the main task |
| **Serious** | Many fail, give up or get a wrong result they can still notice; or a frequent task costs far more than it should |
| **Moderate** | Slower or confusing, but it ends right |
| **Minor** | Polish |

Order inside a level by how many people meet it x how often x what it costs. Of two similar problems, the unnoticed one ranks higher. If counts exist, show the sum. If they do not, say the order is a judgment.

**Score only when asked.** Ten gates: purpose, main action, orientation, feedback, error messages, recovery, access, small screen and input, states, honesty. A gate gets 1, or 0.5 if its worst open problem is Moderate, or 0 if Serious or Critical. Drop gates that do not apply and rescale to 10. Any Critical caps the score at 4; a blocked main task caps it at 2. If a gate could not be checked, say so and give the score as provisional.

## 5. When good rules collide

Most bad UX advice is a good rule in the wrong place. These are the defaults; the frame from section 1 can override them, and then say why.

| Question | Decision |
|---|---|
| Undo or confirm? | Undo when the system can really reverse it (hold a send for a few seconds). Confirm when it cannot, naming the object and the consequence ("Delete 214 tickets? This can't be undone."). Never confirm routine actions: people stop reading. |
| Add a warning? | Rarely the fix: people learn to skip them. Remove the cause, or, when the risk is real and detected, stop the action and leave a way through. |
| Validate when? | When the person leaves a field they have filled, and again on submit. Never while typing. Clear the error as soon as it is fixed. |
| Error summary? | Always beside the field. Add a summary with links when the form is taller than the screen. Move focus to the summary, or to the first error. |
| Space or density? | Visitors: space, one main action. Operators: density, visible controls, shortcuts, several actions per screen. Do not prescribe whitespace for a work table. |
| Hide or show? | Hide by rarity, never by risk or cost. Hidden things need a visible, named way in. |
| Cut the words? | Cut all but price, terms, consequences, and what is not included. |
| Placeholder text? | Never the label, and never the only place a format is given. |
| Date input? | Known date (birth): typed fields. Near date (booking): calendar. Typing always works. |
| Few options? | About five or fewer: show them all. Many: text field with suggestions. A plain select is the last choice. |
| Required fields? | Mark the rarer group, in words, and say so at the top. |
| Disabled button? | Keep submit enabled and explain what is missing. Disable only while sending. If something must stay disabled, say why beside it. |
| Target size? | 24x24 CSS px is the WCAG 2.2 AA floor (with exceptions). Aim for 44 to 48 on touch. |
| Less on mobile? | Same capability, different order. |
| Which login field was wrong? | One message for both, plus an easy reset. Being specific helps people but reveals which accounts exist: a product decision, so present it as one. |
| They said no? | Keep the no. Offer again only when something relevant changed. |

## 6. Write it up

- **Every finding:** where it is, what the person experiences, how bad, the exact fix. Drop findings with no place on the actual screen.
- **Seen or inferred:** report behavior as fact only if you observed it. "The older reply can overwrite the newer one" is in the code. "Users will abandon" is a guess, so say what would settle it.
- **Write the fix, not advice about the fix.** If the fix is copy, give the final string in the interface's language. If it is a rule, state the rule. Never invent a price, deadline, policy or reply time: word the line so it is true without it and list who must confirm.
- **Check what the fix moves.** Look at the screens, emails and help pages before and after it, and at its own loading and error states.
- **Lead with the worst problem.** Group by cause, so one broken component on 30 screens is one finding. Prefer the smallest fix that ends the harm over a redesign. If people are being harmed now, say what to switch off today and what happens to those already affected.
- Answer in the user's language and respect their length limit; when space is short, cut Minor findings first. Say what you did not check. Skip heuristic names unless asked for them.
- For tickets, acceptance criteria or a client report, use `references/report.md`.

## 7. Build mode

1. Look for the existing component, token and wording first, and use them.
2. Before the markup, list the states this screen can be in (`references/states.md`) and decide what each one says and offers.
3. On the web, start from native controls: they bring keyboard, focus, autofill and announcements for free. `references/platform.md` maps each decision to the current how-to guide.
4. Write the real copy, errors and empty states included. Placeholder copy ships.
5. Then run the four passes of section 3 on what you built, in the running app if you can: keyboard only, 320 px wide, slow network, a failed request, a double click. Fix what fails and run that pass again. Report which passes you ran.

## Reference map

Read what the request needs, and no more. For a Review, `states.md` plus the rows that match the screen.

| File | Read it for |
|---|---|
| `references/principles.md` | Confusing screens, hierarchy, copy, navigation, home pages, search |
| `references/states.md` | Anything that loads, saves, sends, expires or is shared; permissions, performance, emails and notifications |
| `references/forms.md` | Forms, signup, login, checkout, filters, uploads |
| `references/accessibility.md` | Any form or custom component; WCAG 2.2 AA questions |
| `references/platform.md` | Writing web UI code: dialogs, validation, autofill, menus, tables, performance |
| `references/trust.md` | Price, trial, consent, cancellation, urgency, default choices |
| `references/operator-tools.md` | Dashboards, CRMs, admin panels, tables, boards |
| `references/ai.md` | Chat, copilot, generated content, agents |
| `references/locale.md` | More than one country or language, right-to-left, Brazil |
| `references/live-audit.md` | Walking a running product, large sites, what is safe to click |
| `references/evidence.md` | Usability tests, metrics, launch decisions, claims to avoid |
| `references/cases.md` | What happened at real companies (Nubank, Monzo, GOV.UK, Citibank...), to argue for a fix or learn from a similar product |
| `references/report.md` | Work orders for a team, reports for a client |
| `scripts/scan.js` | Paste into the page (console or browser tool): returns the machine-checkable problems |
