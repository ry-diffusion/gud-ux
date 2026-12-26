# Forms and inputs

## Before the layout: does each question deserve to exist?

What is the answer used for, by whom, and what breaks without it? Can it be derived (address from postcode, card brand from the number), asked later, or made optional? Deleting a field beats restyling it. A required field the person cannot answer yet produces invented data, which is worse than a gap.

## Fields

- A visible `<label>` tied to the field, above it. Hint text between label and field, linked with `aria-describedby`.
- A placeholder is an optional extra example, never the label or the only place a format appears.
- Accept what people type or paste (spaces, dots, dashes, upper case, country code) and normalize in code. A `maxlength` that counts punctuation silently cuts a pasted number.
- `autocomplete`, `inputmode` and `type` set for each field. Never `type="number"` for card, document, phone or postcode: use `type="text" inputmode="numeric"`, and only if letters are impossible.
- Inputs at 16 px or more: iOS Safari zooms the page when a smaller one gets focus.
- Never block paste. It breaks password managers and fails WCAG 3.3.8 when no other easy way exists.
- `required` does nothing on a `readonly` field. Do not rely on it for looked-up values.
- Dependent fields filled by a lookup stay editable (`states.md`).

| Question | Control |
|---|---|
| One of about five or fewer | Radio buttons, all visible |
| One of many | Text field with forgiving suggestions |
| Several | Checkboxes |
| On or off, applied at once | Switch |
| On or off, applied on save | Checkbox |
| Birth date | Typed day, month, year |
| Booking date | Calendar, plus typing |
| Quantity | Number with plus and minus, typing allowed |

## Errors

1. Beside the field, in text, saying what is wrong with **this** entry and how to fix it. Not only color.
2. `aria-invalid` on the field and the message linked with `aria-describedby`, both only while the error exists. Style with `:user-invalid`, not `:invalid`.
3. On a failed submit, move focus to the summary (long form) or the first error (short form).
4. Keep every value. Never reset the form.
5. Separate "your data has a problem" from "our system has a problem". Telling someone their data is invalid during an outage sends them hunting for a mistake that does not exist.
6. If the result is unknown (timeout after paying), say that: how to check, and that they should not pay again yet.

Test your rules against real entries: long names, apostrophes, a pasted formatted number, a plus sign in the email, a document with letters.

## Buttons

- One main button, named for what it does **to the person**: "Start 7 free days" and "Pay R$ 1,198.80" are not both "Continue".
- No Reset or Clear button beside submit.
- Lock while sending, show progress, and have the server ignore repeats.
- In long forms, one topic per page, with Back, saved answers and a review before the commitment. Use a step count only when the number is real.

## Flows

- **Signup:** ask for the minimum, let people see value first, one password field with "show". State the password rules before the first try.
- **Login:** paste and password managers work, reset is easy to find, and the person returns to where they were going.
- **Checkout:** guest option; the full total (shipping, taxes, extras, renewal) before any payment data; the chosen plan and its price beside the pay button, updated as choices change; payment method chosen by the person and not discovered after a failure.
- **After submit:** a page of its own, with what happened, the reference, what comes next and when, what will be charged and how to cancel. Also sent somewhere durable. Back must not submit again.
- **Filters:** applied filters visible and removable one by one, result count, kept after opening an item and coming back.
- **Upload:** a real file input inside any drop area; formats and size limit stated first; progress, cancel, retry; one bad file does not discard the good ones.
