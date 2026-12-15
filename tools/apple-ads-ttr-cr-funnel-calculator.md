# Apple Ads TTR, CR, CPA & ROAS Funnel Calculator
Tap-through rate is taps divided by impressions. Conversion rate is installs divided by taps. Divide spend by installs or payers for CPA, and net revenue by spend for ROAS.

## Sample inputs
Impressions

~~~
10000
~~~

Taps

~~~
500
~~~

Installs

~~~
200
~~~

Payers

~~~
20
~~~

Spend ($)

~~~
500
~~~

Net revenue per payer ($)

~~~
40
~~~

## Results
TTR 5% · Install to paid 10% · Average CPT $1.00

| Scenario | CR | Installs | Payers | Install CPA | Payer CPA | ROAS |
| --- | --- | --- | --- | --- | --- | --- |
| CR -20% | 32% | 160 | 16 | $3.13 | $31.25 | 128% |
| Observed | 40% | 200 | 20 | $2.50 | $25.00 | 160% |
| CR +20% | 48% | 240 | 24 | $2.08 | $20.83 | 192% |

## Key Facts

| Item | Details |
| --- | --- |
| Input | Use impressions, taps, tap-through installs and first-time payers from one aligned window. Enter revenue in the same currency as spend. |
| Calculation | Sensitivity changes CR by 20% relative, capped at 100%, while holding taps, spend and the observed payer rate fixed. Projected counts can be fractional. |
| Processing | Runs in this tab. Inputs stay on your device unless you share the output. |

## Prompts for TTR, CR & ROAS funnel

### Reconcile the report

Audit [keyword CSV] for [market] during [dates]. Compare summed taps, installs and spend with [campaign totals]. Identify repeated rows by campaign, ad group, keyword and match type. Separate view-through installs, rows with an unknown currency and incomplete dates. Return a reconciliation table with counts before and after exclusions. If totals differ, identify the smallest group responsible and stop before prescribing a bid.

### Separate intent

Classify [keyword rows] using [brand list], [competitor list] and [core product tasks]. Preserve the original search string, locale and match type. Show ambiguous terms separately with two possible interpretations. Compare cost per paid customer within each intent group. Find terms whose apparent efficiency depends on one conversion and explain what you would need to see before increasing their bids.

### Review spend without payers

Find rows with spend and no paid conversions in [report]. Check whether each install had time to finish [trial length] plus [reporting delay]. Split still-open trials from mature zero-payer rows. For mature rows show cost, taps, installs, historical trial starts and possible tracking gaps. Rank the next checks by spend at risk and explain which finding would reverse each recommendation.

 [Apple Ads keyword audit playbook ↗](https://beyibo.com/prompts/apple-ads-keyword-audit-prompts/)

## Frequently asked questions
Why does my CPA differ from my dashboard?
Check whether the dashboard counts downloads, redownloads, trials or paid users. Compare like attribution windows.

What does 100% ROAS mean here?
The entered net revenue equals media spend. Any omitted operating costs still need to be covered.

[Open Apple Ads TTR, CR, CPA & ROAS Funnel Calculator](https://beyibo.com/tools/apple-ads-ttr-cr-funnel-calculator/)
