# Reports and work orders

Use this only when the result will become tickets or be read by people outside the conversation.

## One finding, one ticket

A developer who never spoke with you must be able to implement it.

```
### FORM-03 - Failed payment erases the form
Where: /checkout, step 2, payment form
Severity: Critical        Effort (estimate): S        Owner: Frontend
Evidence: seen in staging, 500 response forced | screenshot checkout-500.png

Now: any server error shows "Dados inválidos" for 2 seconds and clears every field.
Effect: the person looks for a mistake that does not exist, retypes everything, and may pay twice.
Should be: fields kept; message stays above the button until the next attempt.
Copy: "Não conseguimos concluir o pagamento. Seus dados continuam aqui. Tente de novo."
Done when:
- [ ] With a forced 500, every field keeps its value
- [ ] The message is announced by a screen reader and does not disappear by itself
- [ ] Two quick clicks create a single order
Depends on: idempotency key (API-02)
```

- IDs never change or get reused.
- "Done when" can be checked by another person. "Improve hierarchy" cannot.
- Quote a number only when it is the finding: 6 clicks instead of 2, contrast 2.3 to 1. Logs and raw dumps go in an appendix.
- A choice that belongs to the business becomes a question with options, cost and a recommendation, not a finding.
- Describe the product, never the people who made it.

## Report order

1. **Summary**, half a page, for someone who will read nothing else: state of the product, the three worst problems with their cost to people and to the business, what to do this week, the decision needed.
2. **Plan** in order of execution: stop the harm, quick fixes, structural fixes. Total effort, and what to cut if time runs out.
3. **Findings**, grouped by cause. Shared component first: one fix, many screens.
4. **Task walks:** current path and proposed path, with step counts, multiplied by frequency when it is known.
5. **Decisions and open questions**, with who answers.
6. **Coverage:** what was checked, how, and what was not.

## After the fixes

Run the pass that failed again on the changed screen **and** on its neighbors. Mark each finding as fixed, partly fixed or moved elsewhere. An audit ends when the harm is gone, not when the report is delivered.
