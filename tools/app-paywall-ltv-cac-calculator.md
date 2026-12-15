# Subscription App Paywall Trial-to-Paid & LTV/CAC Calculator
Multiply install-to-trial by trial-to-paid to get the payer rate. Divide CPI by that rate for payer CAC. Net monthly receipts divided by monthly churn give expected payer LTV under constant retention.

## Sample inputs
Cost per install ($)

~~~
2
~~~

Install to trial (%)

~~~
25
~~~

Trial to paid (%)

~~~
40
~~~

Monthly price before fee ($)

~~~
10
~~~

Store fee (%)

~~~
15
~~~

Refunds (%)

~~~
5
~~~

Monthly retention (%)

~~~
80
~~~

Tap to install (%)

~~~
40
~~~

## Results
Break-even install cost $4.04 · $8.08 net per paid month.

| Install to paid | Payer CAC | Net payer LTV | LTV/CAC | Payback cycles | Max CPI | Max CPT |
| --- | --- | --- | --- | --- | --- | --- |
| 10% | $20.00 | $40.38 | 2.02 | 4 | $4.04 | $1.62 |

## Key Facts

| Item | Details |
| --- | --- |
| Input | Use a tax-exclusive monthly price and retention below 100%. Refunds and fees reduce every expected charge. |
| Calculation | Max CPI equals LTV times payer rate. Max cost per tap equals max CPI times tap conversion. Payback uses cumulative expected receipts including the first charge. |
| Processing | Runs in this tab. Inputs stay on your device unless you share the output. |

## Prompts for Paywall LTV & CAC

### Reconstruct the funnel

Use [cohort export] to rebuild the path from eligible install to paywall view, trial, payment and first renewal. State the denominator beside every percentage. Separate direct purchases from trial conversions. Flag any cohort too young for its trial or refund window to close. Reconcile event counts with distinct subscribers and explain discrepancies before combining records across platforms or billing periods.

### Calculate net contribution

For [plans], remove included tax from gross price and apply [commission assumption] to the remaining amount. Show first payment, refund adjustment and renewal proceeds by cohort in one currency. Explain where actual settlement records override estimates. Divide by eligible installs and subtract acquisition cost per install. List unobserved costs separately and flag possible double counting of fees or refunded transactions.

### Set renewal guardrails

Read [experiment results] by platform and plan. Compare cumulative proceeds per eligible install at equal cohort ages. Separate observed renewals from projected lifetime value. Identify cancellation, refund or customer support changes that would block expansion. Write a decision memo with an explicit uncertainty range, the next renewal date to inspect and one condition that would reverse the proposed rollout.

 [Subscription paywall pricing playbook ↗](https://beyibo.com/prompts/subscription-paywall-pricing-prompts/)

## Frequently asked questions
Why can payback be missing?
If no installs pay, CAC is undefined. Positive acquisition cost at or above the lifetime ceiling may never be recovered.

Can I use this for annual plans?
Use a separate annual cohort model. Each cycle here represents one paid month, excluding the trial wait and payment delays.

[Open Subscription App Paywall Trial-to-Paid & LTV/CAC Calculator](https://beyibo.com/tools/app-paywall-ltv-cac-calculator/)
