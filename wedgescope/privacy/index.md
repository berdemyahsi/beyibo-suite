# WedgeScope Privacy Policy

  Effective December 11, 2026 · Applies to the WedgeScope Chrome extension (version 1.1 and later)

## Summary

  WedgeScope has no accounts, analytics, trackers or ads. Capture, scoring, angle analysis and brief writing run locally. Ads you capture, your swipe vault and your reports are stored only in your own browser. The extension sends data to one service only: Polar's license key API, and only when you activate, validate or deactivate a Pro license key.

## What WedgeScope processes

| Data | Source | Where it goes |
| --- | --- | --- |
| Public ad content you capture (advertiser name, ad text, headline, call to action, start/stop or first/last shown dates, platforms, media type, network, Ad Library or Ads Transparency Center link, media URL) | Meta Ad Library and Google Ads Transparency Center pages you open, read only when you click Capture Page or turn on Auto-Watch | Stored in chrome.storage.local on your device. Never transmitted. |
| Swipe Vault items, stars and tags | Your actions in the side panel | Stored in chrome.storage.local on your device. Never transmitted. |
| CSV, JSON and Markdown exports and briefs | Generated locally | Saved only where you choose to download or paste them. |
| License key, the seller's Polar organization ID, a random browser activation label and the activation ID | You paste the key; WedgeScope generates a non-identifying random label on activation and Polar returns the activation ID | Stored locally. Sent only to https://api.polar.sh/v1/customer-portal/license-keys/* (which receives your IP address as part of standard HTTPS requests) to activate, validate (every 3 days) or deactivate Pro. |
| Purchaser email and name, license status, benefit ID and expiry date | Returned by Polar when your key is validated | Stored locally and shown in the License drawer. Never transmitted elsewhere. |

## Ad preview images

  When the side panel or dashboard shows a captured ad, its preview image loads directly from the ad network's own image CDN, the same image the library page already displayed: Meta (fbcdn.net, fbsbx.com) or Google (tpc.googlesyndication.com, s0.2mdn.net, gstatic.com, googleusercontent.com, i.ytimg.com). These requests are sent with no referrer and carry no WedgeScope data. Images from any other host are never loaded.

## What WedgeScope does not do

- No analytics, telemetry, crash reporting, fingerprinting or advertising SDKs.

- It does not read Facebook pages outside facebook.com/ads/library or Google pages outside adstransparency.google.com. It does not read your messages, email, profile, friends, search history or login session, and it never modifies, clicks or posts anything.

- It does not load remote code. All scripts ship inside the extension package.

- It does not sell, rent or share your data, and it does not use your data for advertising, creditworthiness or any purpose unrelated to its single purpose.

## Payments

  Purchases of WedgeScope Pro · one-time and the Duo bundle are processed by Polar (polar.sh), our merchant of record. Polar handles your payment details under its own privacy policy at  [polar.sh/legal/privacy](https://polar.sh/legal/privacy) . WedgeScope never sees your card details.

## Retention and your controls

- Clear Session (Import panel) deletes the current capture.

- Vault → Clear deletes all saved ads. The trash icon deletes a single ad.

- License → Deactivate removes the key from your browser and frees the activation slot.

- Uninstalling the extension deletes all of its local data.

## Chrome Web Store Limited Use

  WedgeScope's use of information received from Chrome APIs follows the Chrome Web Store User Data Policy, including the Limited Use requirements.

## Children

  WedgeScope is a professional marketing tool. It is not directed to children under 16, and we do not knowingly collect their data.

## Changes

  If this policy changes, we will update the effective date above and describe material changes in the extension's release notes.

## Contact

  Questions or deletion requests:  [berdemyahsi@gmail.com](mailto:berdemyahsi@gmail.com)

  WedgeScope is an independent product. Not affiliated with Meta Platforms, Inc. or Google LLC. Meta, Facebook and Instagram are trademarks of Meta Platforms, Inc. Google and YouTube are trademarks of Google LLC.

[Open WedgeScope Privacy Policy](https://beyibo.com/wedgescope/privacy/)
