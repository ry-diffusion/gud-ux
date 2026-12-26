# Tests

December 2026, with Claude Sonnet 5.6. Each run got the same request and a single skill, with no browser. The sources were tested in the versions described in [blind-spots.md](../docs/blind-spots.md). Requests, screens and answers were in Brazilian Portuguese, and the two screens in `fixtures/` stay that way because they are the exact files that were tested.

## 1. Finding defects on two screens

The screens in `fixtures/` have 25 defects each, listed in `key.json`. A grader that did not know who wrote each report did the scoring.

| | Subscription | Support panel | Total of 50 |
|---|---|---|---|
| No skill | 23 | 23 | **46** |
| gud-ux | 22 | 24 | **46** |
| ux-skill | 22 | 22 | 44 |
| ux-heuristics | 20 | 20 | 40 |

**A tie with the model using no skill.** On small screens it already finds almost everything alone. The difference was in the order: the hidden charge came 1st in all of them except ux-skill (6th).

## 2. Twelve questions where the popular advice is wrong

All four got all twelve right. This separates nothing. (Read by the author, with no blind grader.)

## 3. Building a screen

Order search and cancellation, with a simulated API in real Chrome: replies out of order, 401, 409, 500, network failure, double click, malicious text, narrow screen. All twelve screens passed the basics. Differences:

| | Session expires during cancellation: says what happened to the order | Empty search: button to get out |
|---|---|---|
| gud-ux (4 screens) | 3 (the fourth only says to check) | 4 |
| ux-heuristics (2) | 2 | 2 |
| ux-skill (2) | 1 | 1 |
| No skill (2) | 0 | 0 |
| modern-web-guidance (2) | 0 | 0 |

## How to read this

- Tiny sample: one run per case in parts 1 and 2, two to four in part 3. A gap of one or two points means nothing.
- The screens, the answer key and gud-ux have the same author. The two differences in part 3 were noticed after seeing the results, not predicted.
- Two of the four gud-ux screens predate `platform.md`. Parts 1 and 2 were not repeated after the last text changes, including the removal of Portuguese from the skill.
- Not measured: large screens, a live product, real people using the result.
