# Purchasing Power Parity (PPP) App Pricing Calculator
Multiply the US subscription price by the adjusted purchasing power ratio and local exchange rate. The arbitrage floor sets a minimum share of the US price. Deduct included tax before commission to compare proceeds.

## Sample inputs
US price ($)

~~~
9.99
~~~

PPP adjustment (%)

~~~
65
~~~

Minimum share of US price (%)

~~~
35
~~~

Store fee (%)

~~~
15
~~~

## Results
42 markets · 0 at the floor · PriceParity snapshot, 1 Dec 2026.

| Market | Currency | Price | Tax | Local net | USD gross | Rule |
| --- | --- | --- | --- | --- | --- | --- |
| United States | USD | 9.99 | 0% | 8.49 | 9.99 | PPP |
| United Kingdom | GBP | 7.48 | 20% | 5.3 | 9.47 | PPP |
| Canada | CAD | 13.06 | 0% | 11.1 | 9.53 | PPP |
| Australia | AUD | 14 | 10% | 10.82 | 9.21 | PPP |
| Germany | EUR | 8.89 | 19% | 6.35 | 9.66 | PPP |
| France | EUR | 8.77 | 20% | 6.21 | 9.53 | PPP |
| Japan | JPY | 1187 | 10% | 917.23 | 7.91 | PPP |
| South Korea | KRW | 11277 | 10% | 8714.05 | 8.17 | PPP |
| Switzerland | CHF | 9.82 | 8.1% | 7.72 | 11.16 | PPP |
| Norway | NOK | 114.9 | 25% | 78.13 | 10.64 | PPP |
| Sweden | SEK | 103.53 | 25% | 70.4 | 9.86 | PPP |
| Netherlands | EUR | 8.89 | 21% | 6.25 | 9.66 | PPP |
| Ireland | EUR | 9.07 | 23% | 6.27 | 9.86 | PPP |
| Singapore | SGD | 12.08 | 9% | 9.42 | 9.01 | PPP |
| United Arab Emirates | AED | 30.73 | 5% | 24.88 | 8.37 | PPP |
| Saudi Arabia | SAR | 28.21 | 15% | 20.85 | 7.52 | PPP |
| Italy | EUR | 8.47 | 22% | 5.9 | 9.21 | PPP |
| Spain | EUR | 8.12 | 21% | 5.7 | 8.83 | PPP |
| New Zealand | NZD | 14.98 | 15% | 11.07 | 9.08 | PPP |
| Denmark | DKK | 71.17 | 25% | 48.4 | 10.31 | PPP |
| Brazil | BRL | 34.66 | 0% | 29.46 | 6.42 | PPP |
| Mexico | MXN | 124.75 | 16% | 91.41 | 6.74 | PPP |
| Poland | PLN | 28.27 | 23% | 19.54 | 7.07 | PPP |
| Turkey | TRY | 234.12 | 20% | 165.84 | 5.44 | PPP |
| Czechia | CZK | 170.03 | 21% | 119.44 | 7.39 | PPP |
| Chile | CLP | 6715 | 19% | 4796.43 | 7.07 | PPP |
| Colombia | COP | 25594.38 | 19% | 18281.7 | 6.09 | PPP |
| Malaysia | MYR | 28.56 | 8% | 22.48 | 6.42 | PPP |
| Thailand | THB | 224.65 | 7% | 178.46 | 6.42 | PPP |
| South Africa | ZAR | 112.03 | 15% | 82.8 | 6.22 | PPP |
| Romania | RON | 31.02 | 19% | 22.16 | 6.74 | PPP |
| Hungary | HUF | 2543 | 27% | 1702.01 | 6.87 | PPP |
| Israel | ILS | 32.16 | 18% | 23.17 | 8.69 | PPP |
| Taiwan | TWD | 226.17 | 5% | 183.09 | 7.07 | PPP |
| Hong Kong | HKD | 67.79 | 0% | 57.62 | 8.69 | PPP |
| Portugal | EUR | 7.52 | 23% | 5.2 | 8.17 | PPP |
| India | INR | 430.07 | 18% | 309.8 | 5.12 | PPP |
| Indonesia | IDR | 87113 | 11% | 66708.15 | 5.44 | PPP |
| Philippines | PHP | 317.74 | 12% | 241.14 | 5.57 | PPP |
| Vietnam | VND | 132867 | 10% | 102669.95 | 5.31 | PPP |
| Egypt | EGP | 241.33 | 14% | 179.94 | 4.93 | PPP |
| Nigeria | NGN | 7672.32 | 7.5% | 6066.49 | 4.8 | PPP |

## Key Facts

| Item | Details |
| --- | --- |
| Input | PriceParity reference data from 1 December 2026. FX, PPP and VAT/GST assumptions are illustrative. A zero tax input can mean no modeled tax. |
| Calculation | Ratio = max(floor, 1 + adjustment × (PPP index − 1)). The calculator rounds to a local price that respects the floor. |
| Processing | Runs in this tab. Inputs stay on your device unless you share the output. |

## Prompts for PPP pricing in 42 countries

### Calculate net contribution

For [plans], remove included tax from gross price and apply [commission assumption] to the remaining amount. Show first payment, refund adjustment and renewal proceeds by cohort in one currency. Explain where actual settlement records override estimates. Divide by eligible installs and subtract acquisition cost per install. List unobserved costs separately and flag possible double counting of fees or refunded transactions.

### Find break-even conversion

Compare [current offer] with [candidate offer]. Hold eligible traffic constant. Calculate the minimum whole number of payers the new offer needs to match first-cycle proceeds. Translate that into trial conversion at the observed trial-start rate. Repeat for lower trial volume and higher refunds. Show formulas and identify which assumption creates the largest change in the decision.

### Test a regional price

Use [regional price table] and [storefront cohort] to propose a test for one market. Record the base currency, FX date, purchasing power adjustment, gross local price, floor and net proceeds. Check available store tiers and possible cross-market price gaps. Explain which value needs local validation. Keep a control group and specify when a discount should be withdrawn.

 [Subscription paywall pricing playbook ↗](https://beyibo.com/prompts/subscription-paywall-pricing-prompts/)

## Frequently asked questions
How do I model full purchasing power parity?
Set adjustment to 100%. At 0% the model simply converts the US price. Changing the floor affects the deepest discounts.

Can I publish the local prices as shown?
Check actual store tiers, local tax treatment and exchange rates first. The estimate does not predict how many people will subscribe.

[Open Purchasing Power Parity (PPP) App Pricing Calculator](https://beyibo.com/tools/app-ppp-pricing-calculator/)
