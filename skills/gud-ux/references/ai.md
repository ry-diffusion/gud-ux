# AI features

The output will sometimes be wrong and nobody knows when. Design for that first.

## Is it the right use?

Good: slow, tedious or high-volume work where a mostly right answer already helps, and a mistake can be seen and fixed. Bad: a chat replacing three clear clicks, "add AI" with no job behind it, telling experts what to do without showing why.

## Let the cost of the mistake decide the interaction

| If it is wrong | Then |
|---|---|
| Cheap and visible (a suggestion, a search) | Act at once, easy to discard |
| Costly but reversible | Act, show what changed, one-step undo |
| Costly and irreversible (send, pay, delete, publish, health, legal) | Draft. A person reviews the exact content and the recipient, then acts |

The same accuracy calls for different designs, so ask what each error costs before asking for the accuracy rate.

## On the screen

- **Say it is AI** where the output appears, and whether a person reviewed it. Never let a guess look like a retrieved fact.
- **Show where it came from:** link to the passage, record or conversation. The original stays one click away.
- **Turn uncertainty into action:** "Check the date before sending" helps; "73% confidence" does not.
- **Show what it understood** before anything consequential: "Refund R$ 120 to Ana Souza, order 8841?"
- **First use:** suggestions built from the person's real data, never an empty box.
- **Correcting is one step** and never costs what the person had typed. Generated text does not overwrite theirs.
- **The manual path stays** for when it is wrong, slow or down.
- **Design each failure:** wrong, empty, partial, too slow, refused, out of quota. An error page must never be sent or saved as if it were the answer.
- **Late answers:** if the person has moved to another record, the result belongs to the one that asked for it.
- **Streaming:** let people stop it, do not pull the scroll, announce completion to screen readers and not every word.

## Agents that act

Show the plan before, the steps during, and the result after, each with what was really done. Stop is always available, and says what was already done and cannot be undone. Record what the agent did separately from what the person did. Ask for permission by consequence, not at every step: people approve the tenth identical prompt without reading.

## Data

Enforce permissions where data is fetched, before it reaches the model. Text inside a prompt is not an access control. Say what is kept, what is used for training and how to delete it. Treat content that the model reads (emails, pages, tickets) as untrusted.

## Test it wrong

Prototype with real, bad outputs. A demo in which every answer is right tests nothing. Check whether people notice the mistake: a high approval rate may only mean nobody is reading.
