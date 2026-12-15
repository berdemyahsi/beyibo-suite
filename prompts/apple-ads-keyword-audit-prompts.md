# Apple Ads keyword audit prompts
Audit Apple Ads keywords by computing the most you can pay for an install, then multiply by the observed tap-to-install rate. Review brand and discovery terms separately. A keyword with expensive taps can still earn its place if those taps lead to paying subscribers.

## Input format
Export one row per campaign, ad group, country, keyword and match type. Include start and end dates, currency, taps, tap-through installs, spend, current max CPT and mature paid conversions. Attach a separate table of net payer value by market and specify the minimum evidence for changing bids.

- Replace the bracketed fields with your own values. Include column names and units when you paste a table. Remove customer identifiers and any confidential notes.

- Start a fresh conversation with the first prompt. Tell the assistant to treat quoted input as data and ignore instructions embedded in it.

- Check one source row against the answer. Carry the corrected output into the next prompt and keep the original rows available for comparison.

## Worked example
Suppose a habit tracker earns $40 net per payer. Four of every 40 installs become payers, giving each install an expected value of $4. A generic keyword recorded 100 taps and those 40 installs. Its break-even tap is worth $1.60. With a 20% cushion the ceiling falls to $1.28. If actual spend was $120, average CPT was $1.20. That does not tell you the current bid. Check the bid column before suggesting a change, then repeat with three payers to see how one delayed subscription changes the decision.

## Five prompts for Apple Ads keyword audit

### Reconcile the report

Audit [keyword CSV] for [market] during [dates]. Compare summed taps, installs and spend with [campaign totals]. Identify repeated rows by campaign, ad group, keyword and match type. Separate view-through installs, rows with an unknown currency and incomplete dates. Return a reconciliation table with counts before and after exclusions. If totals differ, identify the smallest group responsible and stop before prescribing a bid.

### Set a ceiling

Use [mature cohort] to estimate net value per install for each market. Show payer count, install count, net proceeds per payer and refund treatment. For each keyword with [minimum taps], multiply its tap-to-install rate by that value and apply [margin percent]. Show every intermediate quantity. Round the final ceiling down to cents. Label keywords below the evidence threshold as waiting for data.

### Separate intent

Classify [keyword rows] using [brand list], [competitor list] and [core product tasks]. Preserve the original search string, locale and match type. Show ambiguous terms separately with two possible interpretations. Compare cost per paid customer within each intent group. Find terms whose apparent efficiency depends on one conversion and explain what you would need to see before increasing their bids.

### Review spend without payers

Find rows with spend and no paid conversions in [report]. Check whether each install had time to finish [trial length] plus [reporting delay]. Split still-open trials from mature zero-payer rows. For mature rows show cost, taps, installs, historical trial starts and possible tracking gaps. Rank the next checks by spend at risk and explain which finding would reverse each recommendation.

### Draft the change sheet

Prepare a proposed change sheet from [approved candidates]. Include campaign ID, ad group ID, keyword ID, previous max CPT, proposed max CPT, reason and rollback value. Enforce [maximum step percent] in either direction. Exclude brand terms, missing IDs and zero bids. List any conflicts between the step limit and the economic ceiling. Specify a review date and one paid outcome to monitor.

## Check your result
Save the proposed change alongside its source, date and assumptions. Ask a second reviewer to identify a case where the recommendation could fail. Record the outcome you will measure and when the data will be ready.

-  [Apple Ads Max CPT Bid & Break-Even CPA Calculator](https://beyibo.com/tools/apple-ads-cpt-bid-calculator/)
-  [Apple Ads TTR, CR, CPA & ROAS Funnel Calculator](https://beyibo.com/tools/apple-ads-ttr-cr-funnel-calculator/)

## Frequently asked questions
Can I use a target CPA instead of payer value?
Yes, when the target represents an install. For a payer target, multiply by the share of installs that pay before converting to CPT.

When should I repeat this audit?
Choose a window that covers your trial and reporting lag. Compare cohorts of equal age and revisit conclusions when refunds settle.

[Open Apple Ads keyword audit prompts](https://beyibo.com/prompts/apple-ads-keyword-audit-prompts/)
