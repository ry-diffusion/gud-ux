# From decision to native web code

The other files decide **what** should happen. This one points to **how** to do it with what the browser already gives, so that nobody rebuilds focus, validation or layering by hand. Web only: for iOS and Android, follow the platform's own guidelines.

The how-to comes from [modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) (Chrome team, Apache-2.0): about 200 guides with code, browser support and fallbacks. They change with the browsers, so read the current one instead of trusting memory:

1. Installed as a skill or in the project (`.agents/skills/modern-web-guidance/guides/`)? Read the guide file there.
2. Otherwise: `npx -y modern-web-guidance@latest retrieve "<id>"`, or `search "<2 to 5 English words>"` when no id below fits. It downloads and runs a package from npm, so follow the permission rules of the environment.
3. Neither is possible: use the notes below and say that the guide was not consulted.

## Which guide for which decision

| You decided | Guide id | Do not miss |
|---|---|---|
| Confirm before something irreversible | `dialog` | `<dialog>` with `showModal()` brings focus trap, Esc and focus return. Do not add them again. First focus on the **safe** option |
| Keep a form with unsaved changes open | `dialog` | Closing asks first, and says why it stayed open |
| Menu, dropdown | `menu`, `viewport-aware-dropdowns` | `popover`, not `<dialog>` |
| Error after leaving the field | `validate-input-after-interaction`, `required-field-feedback` | `:user-invalid` waits for the person to finish. `:invalid` accuses on load |
| Error heard as well as seen | `accessible-error-announcement` | Link the message in `aria-describedby` only while the field is invalid. A live region that merely becomes visible may not be announced: keep one in the page and change its text |
| Autofill that works | `autofill-sign-in-form`, `autofill-sign-up-form`, `autofill-address-form`, `autofill-payment-form` | Correct `autocomplete` per field |
| Code by SMS | `sms-otp-form` | One field, `one-time-code` |
| Sign in without a password | `passkeys` | Keep another way in |
| Result that must not vanish | `persistent-toast-notifications` | Prefer a message beside the action. If it is a toast, the same information also lives on the page |
| Table on a small screen, sorting | `responsive-table`, `sortable-table` | Scroll inside the table's own area, reachable by keyboard |
| Reorder | `drag-and-drop` | Buttons or a menu as well |
| Touch size, bars, notches | `form-factor-adaptation` | `scroll-padding` as tall as the fixed bar, so focus is not hidden |
| Tooltip | `interest-triggered-tooltips` | Nothing essential inside |
| Update a list without losing focus | `move-dom-element-without-losing-state` | Not in every browser: detect it |
| Find text inside collapsed content | `search-hidden-content` | |
| Slow response to a click | `identify-inp-causes`, `break-up-long-tasks` | Measure with real users first |
| Slow first view, jumping layout | `performance`, `optimize-image-priority` | Reserve the space |
| Dark theme, enlarged system text, motion | `dark-mode`, `respect-os-text-scale`, `motion` | Test with the system setting on |

## Where this skill overrides those guides

They answer "how do I build this?" and assume that building it is right. They do not cover empty results, expired sessions, failed optimistic updates, honest pricing or whether the task succeeds. In a conflict:

- **Cookie notice with only "Accept" or "Close"** (`content-first-noise-reduction`): not a choice. Refusing is as visible as accepting (`trust.md`).
- **Fine print inside a closed `<details>`** (same guide): fine for specifications. Never for price, renewal, fees or cancellation.
- **Secondary actions in popovers, actions revealed on hover, bars that hide on scroll:** good for reading. In a tool used all day, keep them visible (`operator-tools.md`).
- **Limited availability features:** the task must work without them. Never make a payment, a save or a way out depend on one.
- **Animation guides:** motion explains a change of place or state. If it explains nothing, skip it.
