# Replies to App Review

Two replies, one per rejected submission. Paste each into its own Resolution Center thread, then resubmit version 1.2.0.

## Mac: submission 48273341-76e8-4608-acb2-3dfe0d8ea4e2

Guideline 2.1(a), empty window at launch on macOS.

---

Hello,

Thank you for the report. I reproduced the empty window on macOS 27 and fixed it in version 1.2.0 (build 2612141522).

**Cause.** The Mac app drew its only screen in a web view. The app is sandboxed and has no network entitlement, because the app itself never uses the network. On macOS 27 the web view's helper processes exit at launch when that entitlement is missing, so the window stayed empty. The Safari extension itself was not affected.

**Fix.** The Mac app no longer uses a web view. Its window is now built from native controls, so it does not depend on any helper process. At launch it shows:

- the app name and what it does
- whether the extension is on or off in Safari
- three steps for turning it on
- an **Open Safari Settings…** button that opens Safari's Extensions settings with Mizpah selected

If the extension state cannot be read, or Safari Settings cannot be opened, the window still shows the steps and opens Safari instead.

**How to test on Mac.**

1. Open Mizpah. The window described above appears.
2. Click **Open Safari Settings…**. Safari opens Settings › Extensions.
3. Tick **Mizpah Ad Blocker**, click **Edit Websites…** and set **Other Websites** to **Allow**.
4. Visit an ad-supported site, for example https://www.forbes.com, and click the Mizpah button in the Safari toolbar to see what was blocked.

The iPhone and iPad app is unchanged apart from the new version: it opens to the same instructions as before.

Thank you,
Stephen Hazra

## iPhone: submission d698c2e9-a9e8-43b7-a77e-40a3c49b7412

Guideline 1.5 (Support URL) and Guideline 2.1 (demo video). Replace `VIDEO_LINK` before pasting.

---

Hello,

Thank you for the review. Both points are addressed in version 1.2.0 (build 2612141522).

**Guideline 1.5, Support URL.** The Support URL is now https://stephenhazra.github.io/mizpah/support.html. The page gives a support contact email, stephenhazra@gmail.com, a link for public reports, and answers to common questions: turning the extension on for iPhone, iPad and Mac, trusting a site, reporting a broken site, using the site blocker, and what data is collected (none).

**Guideline 2.1, demo video.** A video recorded on a physical iPhone is here: VIDEO_LINK

It shows, in order:

1. An ad-supported site in Safari before Mizpah is turned on.
2. The Mizpah app and its instructions.
3. Turning the extension on in Settings › Apps › Safari › Extensions and allowing it on all websites. This is the only permission Mizpah asks for. It requests no camera, location, contacts, notifications or tracking permission.
4. The same site with ads blocked.
5. Mizpah's controls in Safari: trusting a site and turning blocking back on.
6. Pop-up blocking.
7. The site blocker added in 1.2.0: blocking a site, the block page, and unblocking it.
8. The Settings page.

The same link and the support details are in the App Review notes.

Thank you,
Stephen Hazra
