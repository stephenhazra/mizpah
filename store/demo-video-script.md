# Demo video for App Review

App Review asked for a video, recorded on a physical iPhone, that shows the app in use, with every feature and permission request (Guideline 2.1, submission d698c2e9-a9e8-43b7-a77e-40a3c49b7412). This is the shot list. Aim for 2 to 3 minutes. No voice-over is needed.

## Before recording

1. Install version 1.2.0 on the iPhone from TestFlight. If an older Mizpah is installed, delete it first so the extension starts turned off and Safari asks for permission again.
2. Check that Settings › Apps › Safari › Extensions › Mizpah Ad Blocker shows **Allow Extension** off.
3. Turn off Settings › Apps › Safari › **Block Pop-ups** for the recording, so the video shows Mizpah closing the pop-up and not Safari. Turn it back on afterwards.
4. Turn on Do Not Disturb and close other Safari tabs, so nothing personal appears.
5. Add **Screen Recording** to Control Center (Settings › Control Center) if it isn't there.
6. Do one dry run. The sites below usually carry ads, but none of them was checked on an iPhone for this script. If one shows no ads with Mizpah off, or the pop-up test opens nothing, swap it for another.

**Ad-heavy sites to use**

- https://www.forbes.com (any article): banner, sticky and video ads
- https://www.speedtest.net: banners around the test
- https://www.dailymail.co.uk: many banners and a cookie banner
- https://weather.com: banners and a sticky footer ad

**Pop-up test page:** https://www.popuptest.com (tap one of the tests, such as "Multi-PopUp Test").

## Shots

Start the recording from Control Center, then follow this order.

| # | Time | What to show |
| --- | --- | --- |
| 1 | 0:00–0:20 | **Before.** Open Safari and load a Forbes article. Scroll slowly past the banner and sticky ads. Leave the tab open. |
| 2 | 0:20–0:35 | **The app.** Go to the Home Screen and open **Mizpah**. Pause on the onboarding screen so the steps can be read. Tap nothing. |
| 3 | 0:35–1:00 | **Turning it on (permission).** Open Settings › Apps › Safari › Extensions › **Mizpah Ad Blocker**. Turn on **Allow Extension**. Under Permissions tap **All Websites** and choose **Allow**. Pause on the result. |
| 4 | 1:00–1:20 | **After.** Return to Safari and reload the same Forbes article. Scroll the same distance to show the ads are gone. If Safari shows a banner asking whether Mizpah may access the site, tap **Always Allow**, then **Always Allow on Every Website**, and keep that in the video: it is the permission request. |
| 5 | 1:20–1:40 | **Controls and trusting a site.** Open the page menu in the address bar and tap **Mizpah Ad Blocker**. Show the blocked count if it appears. Turn on **Trust this site**, reload, and show the ads return. Open the controls again, turn **Trust this site** off and reload. |
| 6 | 1:40–1:55 | **Pop-ups.** Open popuptest.com and tap a test. Show that the pop-up tab closes straight away. Open Mizpah's controls to show "pop-ups closed", then turn on **Block all pop-ups on this site**. |
| 7 | 1:55–2:30 | **Site blocker.** In Mizpah's controls tap **Settings**. Under **Site blocker** type `example.com` and tap **Block**. Open https://example.com in a new tab and show the block page. Tap **Go back**. Open example.com again and tap **Close tab**. Return to Settings and tap **Remove** next to example.com, then open example.com to show it loads again. |
| 8 | 2:30–2:50 | **Settings page.** Scroll slowly through Settings from top to bottom: Filter lists and **Update now**, Pop-up blocking, YouTube ad removal, Site blocker options, Trusted sites, My filters, Backup, About. |

Stop the recording. Trim the start and end in Photos.

## Hosting the video

| Option | For | Against |
| --- | --- | --- |
| **Unlisted YouTube link** (recommended) | Plays in the reviewer's browser with no download. Not listed or searchable. You can delete it after approval. | Anyone who has the link can watch it. Tied to your Google account. |
| **GitHub release asset** | Stays with the project. No other account needed. | Public: anyone can see it on the repository's Releases page. The reviewer has to download the file before watching. |

If App Store Connect offers an attachment field under App Review Information, you can attach the file there as well, but still put a link in the notes: the rejection asks for a link.

## App Review notes to paste

The reviewer notes in `store/app-store.md` start with these two paragraphs. Replace `VIDEO_LINK` with the real link before pasting.

> Demo video recorded on a physical iPhone, showing Safari before and after Mizpah, the permission steps and every feature: VIDEO_LINK
>
> Support: https://stephenhazra.github.io/mizpah/support.html (contact email stephenhazra@gmail.com).
