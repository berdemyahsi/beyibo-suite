# Apple Ads Max CPT Bid & Break-Even CPA Calculator
Break-even max CPT equals net payer value times the install-to-paid rate times installs per tap. A $40 payer value, 10% paid rate and 40% tap conversion support $1.60 per tap before a safety margin.

## Sample inputs
Net lifetime value per payer ($)

~~~
40
~~~

Install to paid (%)

~~~
10
~~~

Safety margin (%)

~~~
20
~~~

CSV · Keyword, Taps, Installs, Spend

~~~
Keyword,Taps,Installs,Spend
habit tracker,100,40,120
daily reminder,50,10,55
focus journal,20,0,12
~~~

## Results
Break-even CPA per install $4.00 · $40.00 per payer. Review zero bids before making changes.

| Keyword | Avg CPT | Install CPA | 60% cap | Target CPT | Max CPT |
| --- | --- | --- | --- | --- | --- |
| habit tracker | $1.20 | $3.00 | 0.96 | 1.28 | 1.6 |
| daily reminder | $1.10 | $5.50 | 0.48 | 0.64 | 0.8 |
| focus journal | $0.60 | N/A | 0 | 0 | 0 |

## Key Facts

| Item | Details |
| --- | --- |
| Input | Use one currency and a mature tap-through cohort. Enter dollars for value and spend. |
| Calculation | The ladder compares 60% of break-even, your chosen margin and the full ceiling. Bids round down to cents. |
| Processing | Runs in this tab. Inputs stay on your device unless you share the output. |

## Prompts for Max CPT bid ladder

### Reconcile the report

Audit [keyword CSV] for [market] during [dates]. Compare summed taps, installs and spend with [campaign totals]. Identify repeated rows by campaign, ad group, keyword and match type. Separate view-through installs, rows with an unknown currency and incomplete dates. Return a reconciliation table with counts before and after exclusions. If totals differ, identify the smallest group responsible and stop before prescribing a bid.

### Set a ceiling

Use [mature cohort] to estimate net value per install for each market. Show payer count, install count, net proceeds per payer and refund treatment. For each keyword with [minimum taps], multiply its tap-to-install rate by that value and apply [margin percent]. Show every intermediate quantity. Round the final ceiling down to cents. Label keywords below the evidence threshold as waiting for data.

### Draft the change sheet

Prepare a proposed change sheet from [approved candidates]. Include campaign ID, ad group ID, keyword ID, previous max CPT, proposed max CPT, reason and rollback value. Enforce [maximum step percent] in either direction. Exclude brand terms, missing IDs and zero bids. List any conflicts between the step limit and the economic ceiling. Specify a review date and one paid outcome to monitor.

 [Apple Ads keyword audit playbook ↗](https://beyibo.com/prompts/apple-ads-keyword-audit-prompts/)

## Frequently asked questions
Why is a bid missing?
A row without taps has no measured conversion rate. A zero-install row gives a zero observed ceiling. Check reporting lag before acting.

Can I upload this CSV directly?
The download is a bulk bid worksheet. Join it to the original campaign and keyword IDs, review the target column and map it to the import template.

[Open Apple Ads Max CPT Bid & Break-Even CPA Calculator](https://beyibo.com/tools/apple-ads-cpt-bid-calculator/)
