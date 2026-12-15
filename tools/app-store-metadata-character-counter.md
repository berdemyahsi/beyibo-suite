# App Store & Google Play Metadata Character Counter
Check iOS title, subtitle and keywords against 30, 30 and 100 characters. Check Android title, short description and full description against 30, 80 and 4000. Review UTF-8 bytes separately for localized text.

## Sample inputs
iOS title

~~~
Pocket Notes
~~~

iOS subtitle

~~~
Notes & Task Planner
~~~

iOS keywords

~~~
diary,notes,planner,日記
~~~

Android title

~~~
Pocket Notes
~~~

Short description

~~~
Plan your day and capture ideas
~~~

Full description

~~~
Capture a note offline. Find it by tag later.
~~~

## Results
Repeated iOS words · notes, planner

| Field | Characters | UTF-8 bytes | Limit | Left | Status |
| --- | --- | --- | --- | --- | --- |
| iOS title | 12 | 12 | 30 | 18 | Within count |
| iOS subtitle | 20 | 20 | 30 | 10 | Within count |
| iOS keywords | 22 | 26 | 100 | 78 | Within count |
| Android title | 12 | 12 | 30 | 18 | Within count |
| Short description | 31 | 31 | 80 | 49 | Within count |
| Full description | 45 | 45 | 4000 | 3955 | Within count |

## Key Facts

| Item | Details |
| --- | --- |
| Input | The counter measures Unicode code points including spaces. Emoji sequences can include multiple code points. |
| Calculation | The duplicate check groups lowercased letters and numbers across iOS fields. The iOS keywords row also warns above 100 bytes. |
| Processing | Runs in this tab. Inputs stay on your device unless you share the output. |

## Prompts for Store metadata counter

### Check demand by storefront

Review [keyword export] for [storefront and language]. Keep the measurement date, source, popularity and relevance beside every candidate. Reject unsupported feature claims and flag terms with no measurable volume. For ASO.dev treat popularity 5 as zero volume in this workflow. Return a shortlist of relevant terms with verified demand and a separate research queue. If nothing qualifies, explain the evidence gap.

### Map meaning across languages

Compare [source listing] and [local candidates]. For each phrase give a literal translation, natural equivalent, implied user task and potential ambiguity. Check whether the phrase suggests a capability outside [feature list]. Identify differences in formal address, plural forms or regional vocabulary that affect the promise. Ask a native reviewer one focused question for each unresolved distinction before writing the listing.

### Draft iOS fields

Write two iOS variants for [locale] using [verified shortlist]. Keep title and subtitle within 30 characters each. Use a comma-separated keyword field within 100 characters and flag any UTF-8 byte risk separately. Show counts and list repeated words across fields. Preserve necessary brand words and explain every retained repetition. Include a short back-translation so the product owner can check feature accuracy.

 [ASO metadata localization playbook ↗](https://beyibo.com/prompts/aso-metadata-localization-prompts/)

## Frequently asked questions
Why does the byte count differ?
UTF-8 uses more than one byte for many characters. Check final acceptance in the store editor because platforms may count differently.

Should I delete every repeated word?
Review each in context. Preserve brand names and natural copy. Replace redundant keywords only when a relevant alternative has measured demand.

[Open App Store & Google Play Metadata Character Counter](https://beyibo.com/tools/app-store-metadata-character-counter/)
