# Accessibility

Check it on every form and custom component, asked or not. Target: WCAG 2.2 level AA. An automated checker finds only part of the problems, so "0 errors in the tool" is not a result; a completed task is.

## Five passes, cheapest first

1. **Keyboard only, whole main task.** Everything reachable, in a sensible order, focus always visible and not hidden, no traps, Esc closes, focus returns to where it was.
2. **320 px wide and 200% text.** No sideways scrolling (data tables may scroll inside their own area), nothing cut or overlapping.
3. **Checker** (axe, Lighthouse) or `scripts/scan.js`.
4. **Screen reader**, one task. Listen for controls without a name and for changes nobody announced.
5. **No color, more contrast, less motion.** Grayscale, forced colors, `prefers-reduced-motion`.

## Readable in the code

| Sign | Problem | Criterion |
|---|---|---|
| `div` or `span` with a click handler | No keyboard, no role | 2.1.1, 4.1.2 |
| `outline: none` with no replacement | Focus invisible | 2.4.7 |
| Sticky header, bar or chat bubble | Can fully cover the focused element. Reserve space with `scroll-padding` | 2.4.11 |
| Actions shown only on `:hover` | Gone for touch; `visibility: hidden` also removes them from the keyboard | 2.1.1 |
| Drag as the only way | Needs a click or menu alternative | 2.5.7, 2.1.1 |
| Small icons close together | Under 24x24 CSS px without spacing | 2.5.8 |
| `user-scalable=no`, `maximum-scale=1` | Blocks zoom | 1.4.4 |
| Status by color alone | Invisible to many | 1.4.1 |
| Light gray text, placeholder as text | Under 4.5:1 (3:1 for large text, icons, field borders) | 1.4.3, 1.4.11 |
| Results, errors or loading that appear silently | Needs a live region that already exists in the page, or a focus move | 4.1.3 |
| Field without a label, icon button without a name | Unnamed control | 1.3.1, 4.1.2 |
| Visible text missing from `aria-label` | Voice control cannot find it | 2.5.3 |
| Paste blocked, puzzle or memory test at login | Blocks password managers | 3.3.8 |
| Asking again for data already given | Extra memory and typing | 3.3.7 |
| Missing or wrong `lang` | Wrong pronunciation | 3.1.1 |
| Time limit with no warning or extension | Lost work | 2.2.1 |
| Movement over 5 s with no pause | Distracts, can block reading | 2.2.2 |
| Tooltip that closes when you reach for it | Cannot be read when zoomed | 1.4.13 |
| Help in a different place on each page | Hard to find | 3.2.6 |

Native HTML first. ARIA changes what is announced and adds no behavior: `role="button"` still needs focus, Enter and Space. Wrong ARIA is worse than none.

## Often forgotten

- **Cognitive:** plain words, one name per thing, no memory across steps, no surprise change on focus or selection, time to finish.
- **Alt text by purpose:** a search icon is "Search", a decorative image is `alt=""`, a chart needs its conclusion and its data in text, a QR code needs the same content in copyable form.
- **Headings** describe the structure in order. They are how many screen reader users move around.
- **Route changes** in single-page apps: move focus to the new heading and update the title.
- **Modals:** focus enters, stays, and returns; the page behind is inert. `<dialog>` with `showModal()` does most of this.
- **Captions and transcripts.** Nothing plays sound by itself.

Accessibility law varies by country (ADA, European Accessibility Act, Brazil in `locale.md`). Name the technical failure with certainty and leave the legal conclusion to a lawyer.
