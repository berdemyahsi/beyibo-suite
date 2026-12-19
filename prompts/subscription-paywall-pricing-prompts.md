# Subscription paywall pricing prompts
Evaluate a subscription price using net proceeds per eligible install. Combine trial starts, paid conversions, refunds and renewal behavior for cohorts of the same age. A higher price improves the result only when the additional proceeds outweigh lost conversions and any change in retention.

## Input format
Prepare one row per platform, country, plan, experiment arm and install week. Supply eligible installs, paywall views, trials, first payments, renewals by period, refunds, gross price, included tax, commission, spend, currency and observation date. Specify the trial duration and what counts as a paid subscriber.

- Replace the bracketed fields with your own values. Include column names and units when you paste a table. Remove customer identifiers and any confidential notes.

- Start a fresh conversation with the first prompt. Tell the assistant to treat quoted input as data and ignore instructions embedded in it.

- Check one source row against the answer. Carry the corrected output into the next prompt and keep the original rows available for comparison.

## Worked example
Suppose 1,000 eligible installs produce 250 trials and 100 payers at a $10 monthly price before commission. With a 15% fee and no refunds, first-cycle proceeds are $850, or $0.85 per install. At $12 with the same fee, 84 payers produce $856.80. The new offer narrowly clears the first-cycle comparison. One extra refund can reverse the result. Inspect renewal cohorts and acquisition cost before expanding the test. If the higher price was shown only to returning visitors, the comparison also mixes two audiences and needs a better design.

## Five prompts for Subscription paywall pricing

### Reconstruct the funnel

Use [cohort export] to rebuild the path from eligible install to paywall view, trial, payment and first renewal. State the denominator beside every percentage. Separate direct purchases from trial conversions. Flag any cohort too young for its trial or refund window to close. Reconcile event counts with distinct subscribers and explain discrepancies before combining records across platforms or billing periods.

### Calculate net contribution

For [plans], remove included tax from gross price and apply [commission assumption] to the remaining amount. Show first payment, refund adjustment and renewal proceeds by cohort in one currency. Explain where actual settlement records override estimates. Divide by eligible installs and subtract acquisition cost per install. List unobserved costs separately and flag possible double counting of fees or refunded transactions.

### Find break-even conversion

Compare [current offer] with [candidate offer]. Hold eligible traffic constant. Calculate the minimum whole number of payers the new offer needs to match first-cycle proceeds. Translate that into trial conversion at the observed trial-start rate. Repeat for lower trial volume and higher refunds. Show formulas and identify which assumption creates the largest change in the decision.

### Test a regional price

Use [regional price table] and [storefront cohort] to propose a test for one market. Record the base currency, FX date, purchasing power adjustment, gross local price, floor and net proceeds. Check available store tiers and possible cross-market price gaps. Explain which value needs local validation. Keep a control group and specify when a discount should be withdrawn.

### Set renewal guardrails

Read [experiment results] by platform and plan. Compare cumulative proceeds per eligible install at equal cohort ages. Separate observed renewals from projected lifetime value. Identify cancellation, refund or customer support changes that would block expansion. Write a decision memo with an explicit uncertainty range, the next renewal date to inspect and one condition that would reverse the proposed rollout.

## Check your result
Save the proposed change alongside its source, date and assumptions. Ask a second reviewer to identify a case where the recommendation could fail. Record the outcome you will measure and when the data will be ready.

-  [App Store Intro Offer Break-Even Calculator](https://beyibo.com/tools/app-store-intro-offer-calculator/)
-  [Purchasing Power Parity (PPP) App Pricing Calculator](https://beyibo.com/tools/app-ppp-pricing-calculator/)
-  [Subscription App Paywall Trial-to-Paid & LTV/CAC Calculator](https://beyibo.com/tools/app-paywall-ltv-cac-calculator/)
-  [App Store & Google Play Small Business Net Proceeds & VAT Calculator](https://beyibo.com/tools/app-store-proceeds-fee-calculator/)

## Frequently asked questions
Can a trial-start lift justify a price change?
Only after checking downstream payments and renewals. Trial starts can rise as paid conversion falls.

What if the plan renews annually?
Use annual renewal cohorts or disclose that renewals remain unknown. Avoid applying monthly retention assumptions to an annual contract.

[Open Subscription paywall pricing prompts](https://beyibo.com/prompts/subscription-paywall-pricing-prompts/)
