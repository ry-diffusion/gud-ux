# Languages, countries and formats

## Everywhere

- **Names:** one "Full name" field when possible. No minimum of two words, no ban on accents, apostrophes or hyphens. Ask what to call the person if you greet them.
- **Address:** country first, then its fields. Many countries have no postcode.
- **Phone:** accept any punctuation and the country code, store as E.164.
- **Dates:** `03/04` is two different days. Write the month in letters when it matters, and format by locale. Show the time zone when people are in different ones.
- **Money and numbers:** `Intl.NumberFormat` with an explicit currency. `1.234` and `1,234` swap meanings.
- **Text grows** by a third or more in translation, and short labels grow most. No fixed widths, no text in images, no sentences built by joining pieces. Use real plural rules.
- **Search and sort** ignore accents and case: "jose" finds "José".
- **Color, icons and gestures:** published lists of "what color X means in country Y" have weak evidence. Never rely on color alone, and test with local people instead.

## Right-to-left

Set `dir="rtl"` and use logical CSS (`margin-inline-start`). Mirror layout, progress and direction arrows. Do not mirror numbers, phone numbers, code, logos, media controls or clocks. Check mixed strings (a Latin brand inside Arabic). For Persian and Arabic, search must treat letter variants (ی/ي, ک/ك) and digit sets as equal.

## Brazil

**Documents and contact**
- CPF: 11 digits. Accept with or without punctuation.
- **CNPJ has letters in new registrations since July 2026.** Still 14 characters: 12 letters or digits, then 2 check digits. After removing punctuation and converting to upper case: `^[A-Z0-9]{12}[0-9]{2}$`. Numeric-only fields, numeric keypads, integer columns and old check-digit code reject real companies.
- Ask for the document only when an invoice, contract or payment needs it, and say why.
- CEP: 8 digits, usually pasted with a hyphen. Some towns have one CEP for everything, so the lookup returns no street: street and district stay editable. Fields: number (allow "s/n", meaning no number), complement, district, city, state.
- Mobile: area code plus 9 digits. People expect WhatsApp to be told apart from calls.

**Payment**
- Pix on a phone needs the copyable code (labeled "Pix copia e cola"): nobody can scan their own screen. Show amount, recipient and real expiry, renew the code in one step, detect the payment automatically, and work for someone who left for the bank app and came back.
- Installments: number, value of each, total, and whether there is interest.
- Boleto (bank payment slip): due date, copyable line, and how long it takes to clear.
- Format: `R$ 1.234,56`, `31/12/2026`, 24-hour time.

**Copy:** plain Brazilian Portuguese, not words borrowed from English. Save is "Salvar", delete is "Excluir" (not "Deletar"), sign in is "Entrar" (not "Logar"), submit is a verb for the actual result (not "Submeter"). Address people as "você".

**Rules that shape the interface** (confirm with a lawyer before relying on them)
- LGPD (data protection law): consent for a stated purpose, as easy to withdraw as to give.
- Consumer code: seven days to withdraw from a distance purchase. The e-commerce decree (7.962/2013) lets the customer do it through the same tool used to buy.
- The Brazilian Inclusion Law (Lei Brasileira de Inclusão) requires accessible sites. ABNT NBR 17225 (2025) is the national web accessibility standard, aligned with WCAG 2.2.
