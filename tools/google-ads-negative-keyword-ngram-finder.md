# Free Negative Keyword Tool & Google Ads N-Gram Waste Finder
An n-gram is a sequence of adjacent words. This finder flags phrases above your spend threshold with zero conversions across every matching row. It counts overlapping spend once in the total.

## Sample inputs
Minimum spend

~~~
15
~~~

Maximum phrase length

~~~
2
~~~

CSV · Search term, Cost, Conversions

~~~
Search term,Cost,Conversions
free journal template,22,0
free journal download,18,0
paid journal app,38,3
journal template,20,1
~~~

## Results
4 candidates · 40 spend across distinct rows. Check brand and delayed conversions first.

| Negative keyword | Match type | Spend | Rows |
| --- | --- | --- | --- |
| free | Phrase | 40 | 2 |
| free journal | Phrase | 40 | 2 |
| download | Phrase | 18 | 1 |
| journal download | Phrase | 18 | 1 |

## Key Facts

| Item | Details |
| --- | --- |
| Input | Paste one campaign and currency at a time. Use whole or fractional conversions from the same attribution window. |
| Calculation | Each phrase contributes at most once per search row. Case and punctuation are normalized. The export contains phrase negatives for review. |
| Processing | Runs in this tab. Inputs stay on your device unless you share the output. |

## Prompts for Negative keyword finder

### Validate the conversion window

Inspect [search term report] for duplicate row IDs, mixed currencies, summary rows and incomplete date ranges. Identify the conversion action used by each campaign. Compare each row date with [conversion delay] and [export date]. Separate mature zero-conversion rows from recent clicks. Show excluded cost and row counts with a reason for each exclusion. Stop if the purchase column cannot be identified.

### Build the phrase table

Tokenize [eligible queries] by locale and create one-word, two-word and three-word phrases in their original order. Count a phrase only once per row even when repeated. For each phrase sum spend, clicks, conversions and value over every matching row. Keep the contributing row IDs. Rank phrases above [minimum spend] with zero conversions and show the highest-cost original example for each.

### Protect useful traffic

Cross-check [candidate phrases] against [brand list], [product list], [converting queries] and [trial offer]. For every collision show the full query and the action that could be lost. Check singular, plural and spelling variants separately. Identify phrases that mean different things in different campaigns. Return three groups for manual review, narrower alternatives and protected terms with a reason for every choice.

 [Google Ads negative keywords playbook ↗](https://beyibo.com/prompts/google-ads-negative-keyword-prompts/)

## Frequently asked questions
Why do the rows add up to more than the total?
One query can contain several candidate phrases. The total uses distinct source rows to avoid counting the same cost twice.

Will this block a search automatically?
No. Review the downloaded list for brand terms, conversion delays and useful searches before adding campaign scope.

[Open Free Negative Keyword Tool & Google Ads N-Gram Waste Finder](https://beyibo.com/tools/google-ads-negative-keyword-ngram-finder/)
