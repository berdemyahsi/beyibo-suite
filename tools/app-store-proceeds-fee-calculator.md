# App Store & Google Play Small Business Net Proceeds & VAT Calculator
Divide a tax-inclusive price by one plus the VAT or GST rate, then apply the 15% or 30% commission to the tax-exclusive amount. At 12 including 20% tax you keep 8.50 or 7.00.

## Sample inputs
Storefront

~~~
GB
~~~

Tax-inclusive local price

~~~
12
~~~

VAT or GST override (%)

~~~
Market default
~~~

## Results
GBP · 20% tax included · 1.5 more per sale at 15%.

| Commission | Gross | Tax | Excl. tax | Fee | Net proceeds |
| --- | --- | --- | --- | --- | --- |
| 15% | 12 | 2 | 10 | 1.5 | 8.5 |
| 30% | 12 | 2 | 10 | 3 | 7 |

## Key Facts

| Item | Details |
| --- | --- |
| Input | PriceParity assumptions dated 1 December 2026. Leave the override empty for the market default or enter a verified rate, including zero. |
| Calculation | All amounts use the selected local currency. Compare modeled proceeds before refunds, withholding, payout FX and other adjustments. |
| Processing | Runs in this tab. Inputs stay on your device unless you share the output. |

## Prompts for 15% vs 30% store fees

### Calculate net contribution

For [plans], remove included tax from gross price and apply [commission assumption] to the remaining amount. Show first payment, refund adjustment and renewal proceeds by cohort in one currency. Explain where actual settlement records override estimates. Divide by eligible installs and subtract acquisition cost per install. List unobserved costs separately and flag possible double counting of fees or refunded transactions.

### Find break-even conversion

Compare [current offer] with [candidate offer]. Hold eligible traffic constant. Calculate the minimum whole number of payers the new offer needs to match first-cycle proceeds. Translate that into trial conversion at the observed trial-start rate. Repeat for lower trial volume and higher refunds. Show formulas and identify which assumption creates the largest change in the decision.

### Set renewal guardrails

Read [experiment results] by platform and plan. Compare cumulative proceeds per eligible install at equal cohort ages. Separate observed renewals from projected lifetime value. Identify cancellation, refund or customer support changes that would block expansion. Write a decision memo with an explicit uncertainty range, the next renewal date to inspect and one condition that would reverse the proposed rollout.

 [Subscription paywall pricing playbook ↗](https://beyibo.com/prompts/subscription-paywall-pricing-prompts/)

## Frequently asked questions
Does this determine small business eligibility?
No. Both fees are scenarios. Confirm the actual agreement and rate for each platform and plan.

What if tax is added at checkout?
Enter the amount before tax and override tax to zero to isolate commission. Use settlement reports to check actual deductions.

[Open App Store & Google Play Small Business Net Proceeds & VAT Calculator](https://beyibo.com/tools/app-store-proceeds-fee-calculator/)
