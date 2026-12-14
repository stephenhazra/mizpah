(() => {
  if (window.__mizpahSiteBlock) return;
  window.__mizpahSiteBlock = true;
  const POLL_MS = 500;
  const SHORTS_CSS = `ytd-reel-shelf-renderer,ytd-rich-shelf-renderer[is-shorts],ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
ytd-guide-entry-renderer:has(a[title="Shorts"]),ytd-guide-entry-renderer:has(a[href="/shorts/"]),ytd-mini-guide-entry-renderer:has(a[href="/shorts/"]),
ytd-video-renderer:has(a[href^="/shorts/"]),ytd-rich-item-renderer:has(a[href^="/shorts/"]),grid-shelf-view-model:has(a[href^="/shorts/"]),
yt-tab-shape[tab-title="Shorts"],ytm-reel-shelf-renderer,ytm-pivot-bar-item-renderer:has(.pivot-shorts){display:none!important}`;
  const music = new Map();
  let lastUrl = "";
  let style = null;
  let timer = 0;

  const alive = () => {
    try {
      return !!globalThis.chrome?.runtime?.id;
    } catch {
      return false;
    }
  };
  const stop = () => {
    clearInterval(timer);
    window.removeEventListener("popstate", onChange);
    document.removeEventListener("yt-navigate-finish", onChange);
  };

  function block(site, reason) {
    const params = new URLSearchParams({ site });
    if (reason) params.set("reason", reason);
    location.replace(chrome.runtime.getURL(`blocked/blocked.html?${params}`));
  }

  function setShorts(on) {
    if (on && !style) {
      style = document.createElement("style");
      style.textContent = SHORTS_CSS;
      document.documentElement.append(style);
    } else if (!on && style) {
      style.remove();
      style = null;
    }
  }

  async function isMusic(id) {
    if (!music.has(id)) {
      music.set(
        id,
        fetch(`/watch?v=${encodeURIComponent(id)}`, { credentials: "include" })
          .then((r) => r.text())
          .then((html) => {
            const category = /"category":"([^"]+)"/.exec(html)?.[1];
            return !category || category === "Music";
          })
          .catch(() => true)
      );
    }
    return music.get(id);
  }

  async function check() {
    if (!alive()) return stop();
    const url = location.href;
    let verdict;
    try {
      verdict = await chrome.runtime.sendMessage({ type: "siteCheck", url });
    } catch {
      return alive() ? undefined : stop();
    }
    if (!verdict || url !== location.href) return;
    if (verdict.block) return block(verdict.block);
    setShorts(!!verdict.shorts);
    if (!verdict.musicOnly || window !== top || location.pathname !== "/watch") return;
    const id = new URLSearchParams(location.search).get("v");
    if (id && !(await isMusic(id)) && new URLSearchParams(location.search).get("v") === id) block(location.hostname.replace(/^www\.|^m\./, ""), "Only music videos are allowed");
  }

  function onChange() {
    if (location.href === lastUrl) return;
    lastUrl = location.href;
    check();
  }

  window.addEventListener("popstate", onChange);
  document.addEventListener("yt-navigate-finish", onChange);
  timer = setInterval(onChange, POLL_MS);
  onChange();
})();
