# 1-Star App Review Complaint Theme Extractor
Paste one low-star review per line to group complaints and draft a product fix brief. Each line goes to its first matching English theme. Severity equals the number of reports times the impact weight.

## Sample inputs
One low-star review per line

~~~
Paid twice and no access
Crashes when I export
Charged after cancelling my trial
Too many popups and ads
~~~

## Results
Product fix brief · Investigate billing first.

~~~
## Billing (2 reports, score 10)
> Paid twice and no access

Reconcile receipts with access and test restoration after reinstall.

## Reliability (1 reports, score 5)
> Crashes when I export

Replay the reported action after a cold launch and check saved state.

## Interruptions (1 reports, score 2)
> Too many popups and ads

Test delaying the interruption until after a completed task.
~~~

## Key Facts

| Item | Details |
| --- | --- |
| Input | Access scores 4, reliability and billing 5, performance 3, interruptions and usability 2, and other reports 1. |
| Calculation | Rules check access first, then reliability, billing, performance, interruptions and usability. Preserve line breaks only between reviews. |
| Processing | Runs in this tab. Inputs stay on your device unless you share the output. |

## Prompts for Review complaint extractor

### Build a source ledger

Read [review table] and return a ledger with one record per distinct review. Preserve the original ID, language and rating. Mark probable duplicates and edited entries with your reason. Separate reports describing a failed action from requests for a new feature and complaints about price. Keep mixed reports in both categories but count their unique IDs only once in the total.

### Extract the failed step

For each review in [ledger], identify the attempted task, last successful step, observed result and expected result. Quote a short phrase that supports each observation. Preserve the original language beside a literal translation. Mark inferred expectations clearly. If a reviewer simply says the app is broken, list the smallest follow-up question needed to identify the screen or action.

### Rank the themes

Cluster [failed steps] by user-visible symptom. For each theme show unique review IDs, severity rationale, earliest and latest dates, platform split and one representative quote. Separate confirmed loss of access from slow recovery. Flag themes that appear only on one release. Describe the sampling limits and avoid extrapolating from this low-star subset to the whole user base.

 [App review mining playbook ↗](https://beyibo.com/prompts/app-review-mining-prompts/)

## Frequently asked questions
Does severity measure actual incident frequency?
No. It ranks issues in the supplied sample. Check product events and reproduction steps before estimating customer impact.

How should I handle several problems in one review?
Separate the issues into lines and keep a source ID so you can distinguish complaint counts from distinct authors.

[Open 1-Star App Review Complaint Theme Extractor](https://beyibo.com/tools/app-review-complaint-extractor/)
