# Reply to App Review

Paste this into the Resolution Center reply for submission 48273341-76e8-4608-acb2-3dfe0d8ea4e2 (Guideline 2.1(a), empty window on macOS), then resubmit version 1.2.0.

---

Hello,

Thank you for the report. We reproduced the empty window on macOS 27 and fixed it in version 1.2.0 (build 2612141522).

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
