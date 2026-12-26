# States, timing and interruption

Mockups show one state: loaded, correct, a tidy amount of data. People live in the others. For each screen or component, go down the list and answer three things: **what does the person see, what can they do, and what happened to their data?** An unanswered cell is a finding.

## The state list

| State | What it needs |
|---|---|
| First use, nothing yet | What will be here and the action that creates the first one |
| No match for the filter or search | Say which filter, offer to clear it. Never the same box as "nothing yet" |
| Loading | Keeps the layout still. Keeps old data visible while refreshing |
| Partly loaded, partly failed | Show what arrived, mark what did not, retry only that |
| One, many, far too many | Plural, order, total count, paging |
| Very long or missing content | Long names, no photo, zero, negative |
| Failed, can retry | What failed, that the input is safe, a retry |
| Failed, cannot retry | What to do instead, and who can help |
| Offline or very slow | What still works, what is queued, when it was last updated |
| No permission | Who can give it. Not a dead grey button |
| Session expired | Sign in again **without losing the work**, then return to the same place |
| Changed by someone else | Who, what, and a choice. Never a silent overwrite |
| Already done | Paying, voting or accepting twice is recognized, not repeated |
| Done | What happened, a reference number, what comes next and when |

## Traps you can read in the code

| In the code | What the person suffers | Fix |
|---|---|---|
| A request per keystroke, none cancelled | A slow old reply replaces the right one: they see or submit wrong data | Cancel the previous request or ignore replies that are not the latest; debounce |
| Screen updated before the server answers, no failure path | They believe it was saved | On failure, revert, say so, offer retry |
| Empty `catch`, `console.log`, unchecked `response.ok` | Nothing happens, so they click again | Visible message beside the action, input kept |
| Submit not locked, no idempotency key | Double order, double charge | Lock while sending **and** make the server ignore repeats: locking alone does not cover retry or refresh |
| Lookup fills read-only fields (postcode, tax ID) | Lookup fails or lacks the address and there is no way forward | Always allow typing by hand |
| Form reset after an error | They retype everything, or leave | Keep every value; card security codes are the exception |
| Timed redraw of a list | Loses focus, scroll, selection, half-typed text | Update only what changed, pause during interaction, or show "3 new" and wait for the click |
| Save sends the whole record | Erases a colleague's edit | Send only changed fields, check a version, show the conflict |
| 401 sends to login | The draft is gone | Keep the draft, sign in over the page, return |
| Error only in a toast that fades | Missed by slow readers, zoom users and screen readers | Keep errors on the page, next to their cause |
| Loop over a bulk action | Half done, nobody knows which half | Report "212 done, 2 failed" with the two listed |
| Code, QR, cart or offer that expires | Dead end at the worst moment | Real countdown, one-step renewal, a late payment handled and explained |
| Countdown that restarts on reload | A lie | Use the real deadline, or remove it (`trust.md`) |

## Interruption

Assume the phone rings halfway. Try refresh, Back, closing the tab, two tabs, a deep link to step 3, and continuing on another device.

- Save long input as it is typed, and say it was saved.
- Put filters, tab and page in the URL, so Back, refresh and sharing work.
- If the person leaves to pay, verify or approve somewhere else, coming back must show the current truth, and so must never coming back (send the result by email or message).
- Warn before discarding work only when there is work to lose.

## Waiting

| Wait | Response |
|---|---|
| Up to ~0.1 s | Feels instant. Still show the pressed state |
| Up to ~1 s | Noticed. Mark the control as busy |
| Over ~1 s | Skeleton or progress in the place where the result will appear |
| Over ~10 s | Real progress, a way to cancel, freedom to leave and be told when it ends |

Web targets, for real users at the 75th percentile: LCP up to 2.5 s, INP up to 200 ms, CLS up to 0.1. For daily tools, measure the action repeated 200 times a day before the page load.

## Permissions

Ask for notifications, location, camera or contacts when the person starts the thing that needs it, and say what they get. Asking on page load earns a refusal that the browser remembers. The feature must have a path after "no", including how to turn it on later.

## Outside the screen

The flow includes the email, SMS, push message, receipt, invoice, help page and support script.

- Same names and same numbers as the screen.
- True at the moment it **arrives**, not when it was written.
- The link opens the exact item, even through a login.
- Whatever the person will need later (receipt, reference, how to cancel) exists somewhere that outlives the tab.

## Viewing conditions

Dark mode, forced or high contrast colors, enlarged system text, reduced motion, sunlight, and a screen other people can see. Mask sensitive data by default on shared or public screens, with a way to reveal it.
