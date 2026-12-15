# ASO metadata localization prompts
Localize app metadata around the task people search for in each storefront. Start with verified local demand, preserve the product meaning and count every final field. Review the iOS keyword field for avoidable repetition and check Google Play descriptions for readability in context.

## Input format
Provide the current listing, target country and language, platform, product capabilities, protected brand terms, tone examples and a dated keyword export with source, popularity and relevance. Include local alternatives suggested by native speakers. Separate measured demand from terms submitted only for exploration.

- Replace the bracketed fields with your own values. Include column names and units when you paste a table. Remove customer identifiers and any confidential notes.

- Start a fresh conversation with the first prompt. Tell the assistant to treat quoted input as data and ignore instructions embedded in it.

- Check one source row against the answer. Carry the corrected output into the next prompt and keep the original rows available for comparison.

## Worked example
A fictional note app supports lists and offline drafts. Its proposed English iOS title is “Pocket Notes” and its subtitle is “Notes & Task Planner”. The keyword field repeats “notes,planner” alongside “diary”. Replacing the repeated words may create space, but “diary” still needs evidence of intent and product fit. For a Japanese listing, check how people describe taking notes without a connection. Compare the literal translation with local candidate phrases, count UTF-8 bytes separately and ask a native reviewer to explain what each version promises before selecting a draft.

## Five prompts for ASO metadata localization

### Check demand by storefront

Review [keyword export] for [storefront and language]. Keep the measurement date, source, popularity and relevance beside every candidate. Reject unsupported feature claims and flag terms with no measurable volume. For ASO.dev treat popularity 5 as zero volume in this workflow. Return a shortlist of relevant terms with verified demand and a separate research queue. If nothing qualifies, explain the evidence gap.

### Map meaning across languages

Compare [source listing] and [local candidates]. For each phrase give a literal translation, natural equivalent, implied user task and potential ambiguity. Check whether the phrase suggests a capability outside [feature list]. Identify differences in formal address, plural forms or regional vocabulary that affect the promise. Ask a native reviewer one focused question for each unresolved distinction before writing the listing.

### Draft iOS fields

Write two iOS variants for [locale] using [verified shortlist]. Keep title and subtitle within 30 characters each. Use a comma-separated keyword field within 100 characters and flag any UTF-8 byte risk separately. Show counts and list repeated words across fields. Preserve necessary brand words and explain every retained repetition. Include a short back-translation so the product owner can check feature accuracy.

### Write the Play listing

Adapt [approved concept] into a Google Play title, short description and full description for [market]. Use limits of 30, 80 and 4000 characters respectively. Lead with the main task and one concrete action a new user can take. Keep keywords natural. Remove unsupported rankings, comparisons and promotions. Return a field table, character counts and a sentence-by-sentence check against the product capabilities.

### Prepare a release check

Compare [candidate metadata] to [current listing] and [screenshots]. Point out mismatched terminology, missing accents, broken punctuation and promises that the app cannot demonstrate. Identify which fields changed and why. Specify the storefront, current baseline, traffic source and measurement window for the release. List concurrent changes that would make it hard to attribute a movement in conversion to the text alone.

## Check your result
Save the proposed change alongside its source, date and assumptions. Ask a second reviewer to identify a case where the recommendation could fail. Record the outcome you will measure and when the data will be ready.

-  [App Store & Google Play Metadata Character Counter](https://beyibo.com/tools/app-store-metadata-character-counter/)

## Frequently asked questions
Is a longer keyword list always better?
No. Use spare space only when an additional term matches the app and has credible local demand.

Why check characters and bytes?
Non-ASCII text can use several UTF-8 bytes per character. Confirm the final string in the store editor before submission, particularly for multibyte scripts.

[Open ASO metadata localization prompts](https://beyibo.com/prompts/aso-metadata-localization-prompts/)
