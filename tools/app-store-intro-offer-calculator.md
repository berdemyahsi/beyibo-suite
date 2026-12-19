# App Store Intro Offer Break-Even Calculator
At $2.99 for three months and $9.99 thereafter, install-to-paid conversion must rise from 10% to about 15.8% to match 12-month net proceeds at 80% monthly retention.

## Sample inputs
Full monthly price ($)

~~~
9.99
~~~

Intro monthly price ($)

~~~
2.99
~~~

Intro duration (months)

~~~
3
~~~

Baseline install to paid (%)

~~~
10
~~~

Intro install to paid (%)

~~~
15
~~~

Monthly retention (%)

~~~
80
~~~

Store fee (%)

~~~
15
~~~

## Results
Break-even: 15.8% intro conversion (net delta -$20.07 per 100 installs)

| Scenario | Paid | Payer | Per 100 | Delta |
| --- | --- | --- | --- | --- |
| Baseline | 10% | $39.54 | $395.40 | $0.00 |
| Intro (in) | 15% | $25.02 | $375.33 | -$20.07 |
| Break-even | 15.8% | $25.02 | $395.40 | $0.00 |

## Key Facts

| Item | Details |
| --- | --- |
| Input | Enter monthly prices before store fees, the offer duration, both conversion rates, monthly retention and the store fee. |
| Calculation | Each payer starts in month one. Weight each monthly payment by the probability of staying subscribed, deduct the fee and compare proceeds per 100 installs. |
| Processing | Runs in this tab. Inputs stay on your device unless you share the output. |

## Prompts for Intro offer break-even

### Reconstruct the funnel

Use [cohort export] to rebuild the path from eligible install to paywall view, trial, payment and first renewal. State the denominator beside every percentage. Separate direct purchases from trial conversions. Flag any cohort too young for its trial or refund window to close. Reconcile event counts with distinct subscribers and explain discrepancies before combining records across platforms or billing periods.

### Calculate net contribution

For [plans], remove included tax from gross price and apply [commission assumption] to the remaining amount. Show first payment, refund adjustment and renewal proceeds by cohort in one currency. Explain where actual settlement records override estimates. Divide by eligible installs and subtract acquisition cost per install. List unobserved costs separately and flag possible double counting of fees or refunded transactions.

### Find break-even conversion

Compare [current offer] with [candidate offer]. Hold eligible traffic constant. Calculate the minimum whole number of payers the new offer needs to match first-cycle proceeds. Translate that into trial conversion at the observed trial-start rate. Repeat for lower trial volume and higher refunds. Show formulas and identify which assumption creates the largest change in the decision.

 [Subscription paywall pricing playbook ↗](https://beyibo.com/prompts/subscription-paywall-pricing-prompts/)

## Frequently asked questions
What happens when the offer ends?
Remaining subscribers pay the full monthly price. Both scenarios use the same retention rate throughout the year.

Why is break-even unavailable?
If the offer earns nothing per payer, there is no conversion rate to calculate. This can happen with a free first month and zero retention.

[Open App Store Intro Offer Break-Even Calculator](https://beyibo.com/tools/app-store-intro-offer-calculator/)
