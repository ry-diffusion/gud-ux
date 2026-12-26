# What happened to real companies

Use these to explain why a rule exists, or to spot the same shape in the product in front of you. One company in one context is an example, not proof: never promise the same number to someone else. Each source was opened in December 2026. "Self-reported" means the company measured itself.

## Operators and high-consequence actions

**Citibank, 2020: three approvals, one misleading screen.** To keep the principal inside the bank, the operator had to fill three fields: FRONT, FUND and PRINCIPAL. Only the last was filled, and two reviewers read the screen the same wrong way. The final warning said "Account used is Wire Account and Funds will be sent out of the bank. Do you want to continue?" and did not show the amount. $894 million of principal left with $7.8 million of interest.
-> A confirmation shows amount and recipient. Reviewers looking at the same misleading screen are not independent checks.
Court opinion, SDNY, 2021 (the later ruling on who keeps the money was reversed on appeal in 2022): https://www.nysd.uscourts.gov/sites/default/files/2021-02/20cv6539%20Citibank%20Opinion.pdf

**Hawaii, 2018: a real missile alert sent during a drill.** Test and live templates sat in the same menu, with the same login and the same prompt: "Are you sure that you want to send this Alert?". The officer believed the threat was real, so the prompt could not help. The correction took 38 minutes, partly because nobody had prepared one.
-> Test and live must look different. A confirmation that does not repeat the content checks nothing. Prepare the correction before the first send.
FCC, preliminary report: https://docs.fcc.gov/public/attachments/DOC-348923A2.pdf

**Nubank, 2023: what support agents never reported.** Watching agents work for an hour a week showed what feedback did not: they typed replies in the browser's address bar because the chat field lagged, and left weights on the keyboard to hold the "next ticket" shortcut. They did not report slowness because they blamed their own wifi. The team had missed it by using fast machines and measuring only the server. When agents asked for "better organization", they expected it to be faster.
-> Workarounds are the best bug report. Test on the machine people have. Ask what a requested feature is meant to solve. Heavy users memorize positions, so moving things has a cost.
https://building.nubank.com/designing-shuffle-the-internal-tool-that-powers-nubanks-award-winning-customer-service/

## Warnings and friction

**Monzo, 2024: warnings against scams.** Three designs of warning screen stopped 25%, 30% and 23% of payments judged risky; the personalized one did no better than the generic one. People said warnings are "like terms and conditions". Blocking the payment, with a way to contact the bank, was 60 to 70% effective, and 1 in 6 people still asked to go ahead. Self-reported.
-> Another warning is rarely the answer. Interrupt less, only when the risk is real, and then stop the action while leaving a way through.
https://community.monzo.com/t/an-update-on-our-work-to-prevent-purchase-scams/166103

## Price and exit

**Airbnb, 2019 to 2025: total price.** The total with fees was standard only in some regions, and an optional switch in the US and 200 other countries. Almost 17 million guests used the switch before the total became the default everywhere in April 2025 (taxes still excluded). Self-reported.
-> If people have to switch honesty on, the default is wrong.
https://news.airbnb.com/total-price-display-is-now-standard-globally

**Amazon Prime, 2025: joining and leaving.** A $2.5 billion settlement with the US FTC over enrollment without clear consent and difficult cancellation. $1.5 billion of it goes back to customers. Amazon admitted no wrongdoing.
-> A hard exit is a financial risk as well as a bad experience.
https://www.pbs.org/newshour/economy/amazon-to-pay-2-5-billion-to-settle-ftc-allegations-it-duped-customers-into-enrolling-in-prime (Associated Press)

## Forms

**GOV.UK, 2020: `type="number"` removed.** Letters were silently discarded in Chrome, scrolling or arrow keys changed the value, and Dragon and NVDA had problems with it. Their 2017 research had not flagged major issues. They moved to `type="text" inputmode="numeric"`.
-> A clean usability test does not cover every browser and assistive technology.
https://technology.blog.gov.uk/2020/02/24/why-the-gov-uk-design-system-team-changed-the-input-type-for-numbers/

**GOV.UK, 2015: accordions out, one question per page in.** Accordion forms broke when an answer made a section grow or vanish. One question per page became the starting point, to be merged when research supports it. Removing the progress indicator from one long form "made no difference at all to the completion rates".
-> Start simple, and do not assume a progress bar helps.
https://userresearch.blog.gov.uk/2015/08/13/no-more-accordions-how-to-choose-a-form-structure/

## Finding things

**Mozilla support, 2015: the answer existed and nobody found it.** With about 400 help pages, the forum could not keep up. Direct links to the most wanted answers took new questions from about 7,000 to about 2,000 a month. Paper prototypes went through 7 versions in 2 weeks.
-> Before writing more help, make the top answers reachable. Test the idea with a cheap link before rebuilding the navigation.
https://www.nngroup.com/articles/testing-decreased-support/

**Slack, 2020: the button nobody saw.** Placed at the bottom of the sidebar, the compose button was "completely ignored" by newcomers, so it moved to the top. Collapsed sections hid features, so they began open.
-> Test with people who have never seen the product. Existing users cannot tell you this.
https://slack.com/blog/designing-the-future-of-slack-with-customers

**Etsy, 2012: infinite scroll made search worse.** In A/B tests, people clicked and favorited fewer items. The team found no technical fault and no explanation.
-> A popular pattern is still a hypothesis. Test its assumption cheaply before building all of it.
https://danwin.com/2013/01/infinite-scroll-fail-etsy/ (account of a talk by Dan McKinley, then at Etsy)

## States and speed

**Figma, 2020: closing the tab lost offline work.** Edits made while disconnected disappeared with the tab. They are now written to disk and offered back on return, on purpose in a very visible way.
-> Say what became of unsaved work, and make recovery impossible to miss.
https://www.figma.com/blog/behind-the-feature-autosave/

**GitHub Primer: no toasts.** Its design system says toasts "pose significant accessibility concerns and are not recommended for use": they vanish, sit outside the magnified area and get ignored like banners. Guidance, no test data cited.
-> Put the result next to the action, or in a banner that stays.
https://primer.style/accessibility/toasts/

**redBus and QuintoAndar: speed.** redBus cut INP by 72% and reports 7% more sales. QuintoAndar rebuilt a set of pages, cut field LCP by 26%, and reports 5% more conversion and 87% more pages per session. Neither isolates speed as the only cause.
-> Worth measuring in your product. Not a formula.
https://web.dev/case-studies/redbus-inp and https://web.dev/case-studies/quintoandar

## AI

**Air Canada, 2024: the chatbot was wrong, the company paid.** The bot said a bereavement discount could be claimed after the trip. Another page of the same site said the opposite. The tribunal rejected the argument that the bot was responsible for itself.
-> What the bot promises, the company promised. Policy answers come from the official text, with a link.
https://www.cbc.ca/lite/story/1.7116416

**Cursor, 2025: a support bot invented a policy.** People were being logged out because of a fault, on slow connections. The email bot, not identified as AI, explained it as a one-device rule that did not exist. The company apologized and began labeling AI replies.
-> Identify the AI, and give it a way to say "I don't know" and call a person.
https://www.theregister.com/2025/04/18/cursor_ai_support_bot_lies/

**Linear, 2026: principles for agents.** An agent always says it is an agent, stops when asked, shows what it is doing, and cannot be held accountable: the person who delegated is. Opinion of its CEO, no data.
https://every.to/thesis/how-to-design-for-human-agent-interaction
