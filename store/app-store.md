# App Store listing

One app record covers iPhone, iPad and Mac. In App Store Connect, create a new app with platforms iOS and macOS, bundle ID `io.github.stephenhazra.mizpah`, and SKU `mizpah`.

## App information

**Name** (30 max)

Mizpah Ad Blocker

**Subtitle** (30 max)

Block ads, trackers & pop-ups

**Primary category:** Utilities

**Secondary category:** Productivity

**Content rights:** Yes, the app contains third-party content and I have the rights to use it: filter rules converted from EasyList and EasyPrivacy (GPLv3 or CC BY-SA 3.0) and Fanboy's Annoyance List (CC BY 3.0), credited in THIRD_PARTY_NOTICES.md.

**Age rating:** answer "None" or "No" to every question. The result is 4+.

## Pricing and availability

**Price:** Free

**Availability:** All countries and regions

## Version 1.2.0

**Promotional text** (170 max)

Ads, trackers, pop-ups, cookie banners and the sites you choose, blocked in Safari. Built on EasyList with daily filter updates. No data collected.

**Description** (4000 max)

Mizpah (Hebrew for "watchtower") blocks unwanted web content in Safari: ads, trackers, pop-ups and cookie banners, using the same filter lists trusted by the major ad blockers, plus any site you decide to block.

WHAT IT BLOCKS
• Ads: banner, video, sticky and native ads
• Trackers: analytics, tracking pixels and fingerprinting scripts
• Pop-ups: pop-up and pop-under ad tabs, closed the moment they open
• Annoyances: cookie banners, newsletter pop-ups and social widgets
• Sites you choose: whole sites or single sections, such as YouTube Shorts, replaced by a calm block page. Optionally block YouTube videos outside the Music category

HOW IT WORKS
• Built on Safari's native content blocking, so pages load faster
• Over 110,000 network rules from EasyList, EasyPrivacy and Fanboy's Annoyance list
• Filter lists update automatically every day
• Element hiding removes leftover ad boxes

YOU STAY IN CONTROL
• Turn blocking off for any site in one tap
• Hide anything on a page with the element picker
• Block every pop-up on a site with strict pop-up mode
• Add your own filters in Adblock Plus or uBlock Origin syntax
• Turn each filter list and feature on or off, or pause everything at once
• Add your own message to the block page, with an optional Bible verse (bundled, never downloaded)

PRIVATE BY DESIGN
Mizpah collects no data. No accounts, no analytics, no tracking. Everything runs on your device.

TURN IT ON
iPhone and iPad: Settings › Apps › Safari › Extensions › Mizpah Ad Blocker. Turn on Allow Extension and set All Websites to Allow.
Mac: Safari › Settings › Extensions. Tick Mizpah Ad Blocker, then set Other Websites to Allow.

**Keywords** (100 max, comma-separated)

adblock,ad blocker,content blocker,privacy,tracker,popup,cookie,block ads,site blocker,block sites

**Support URL:** https://stephenhazra.github.io/mizpah/support.html

**Marketing URL:** https://stephenhazra.github.io/mizpah/

**Privacy policy URL:** https://stephenhazra.github.io/mizpah/privacy-policy.html

**Copyright:** 2026 Stephen Hazra

**What's New** (1.2.0)

Block any site, or just part of one such as YouTube Shorts, with a calm block page. Turn each feature on or off on its own. Optional Bible verses on the block page, bundled with the app.

## App Privacy

Choose **Data Not Collected**. Mizpah collects no data, and nothing is sent anywhere except plain downloads of the public filter lists. Settings, blocked sites, sites learned from closed pop-ups and blocked counts are stored only on the device. The block page and its verses are bundled.

## App Review information

**Sign-in required:** No

**Notes for the reviewer**

Demo video recorded on a physical iPhone, showing Safari before and after Mizpah, the permission steps and every feature: VIDEO_LINK

Support: https://stephenhazra.github.io/mizpah/support.html (contact email stephenhazra@gmail.com).

Mizpah is a Safari Web Extension. The app itself only explains how to turn the extension on.

To test on iPhone or iPad: open Settings › Apps › Safari › Extensions › Mizpah Ad Blocker, turn on Allow Extension and set All Websites to Allow. Then open any ad-supported site in Safari, for example https://www.forbes.com. Open the page menu in the address bar and choose Mizpah Ad Blocker to see the controls.

To test on Mac: open Mizpah and click Open Safari Settings…, or open Safari › Settings › Extensions yourself. Tick Mizpah Ad Blocker, click Edit Websites and set Other Websites to Allow. The Mac app's window is built from native controls and shows these steps at launch; the empty window reported for 1.0.0 came from a web view and is fixed. Then visit an ad-supported site and click the Mizpah button in the toolbar.

To test the site blocker: open Mizpah's settings (Mac: Safari › Settings › Extensions › Mizpah Ad Blocker › Settings; iPhone and iPad: Mizpah's controls › Settings), type example.com under Site blocker and tap Block. Opening https://example.com in Safari now shows Mizpah's block page. "Block YouTube Shorts" does the same for youtube.com/shorts.

The extension downloads public filter lists from easylist.to and secure.fanboy.co.nz once a day. These are data files, not code. The block page and its Bible verses are bundled; nothing else is downloaded. The source code is at https://github.com/stephenhazra/mizpah.

## Screenshots

Upload from `store/apple/`:

To regenerate them, run `tools/mac-window.sh` to capture the Mac app's window from the archived app (it needs Screen Recording permission), then `node tools/apple-assets.mjs`.

| Device slot | Files |
| --- | --- |
| iPhone with Dynamic Island (medium display) | iphone-1.jpg, iphone-2.png, iphone-3.png |
| iPad 13" display | ipad-1.jpg, ipad-2.png, ipad-3.png |
| Mac | mac-1.png, mac-2.png, mac-3.png |

## Build and upload

1. Accept any pending agreements at https://developer.apple.com/account and in App Store Connect under Business.
2. Run `tools/safari.sh` to regenerate the Xcode project with the App Store settings.
3. Put your Apple team ID in `platforms/team.local` (gitignored) or set `APPLE_TEAM_ID`, then run `tools/apple-archive.sh`. It archives both apps into `dist/apple` without writing the team ID into the project.
4. Open each archive in Xcode's Organizer (Window › Organizer) and click Distribute App › App Store Connect.
5. Record the demo video from `store/demo-video-script.md`, host it, and replace `VIDEO_LINK` in the reviewer notes.
6. In App Store Connect, attach both builds to the new version, add the screenshots, and submit for review.

For later versions, raise `version` in `manifest.json` and set a higher build number, for example `BUILD_NUMBER=2 tools/safari.sh`.
