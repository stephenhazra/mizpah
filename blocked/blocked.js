import { VERSES } from "./verses.js";
import { normalizeBlockEntry } from "../lib/sites.js";

const $ = (id) => document.getElementById(id);
const DEFAULT_MESSAGE = "You chose to block this site.";
const REASONS = { music: "Only music videos are allowed" };
const ROTATE_MS = 15000;
const params = new URLSearchParams(location.search);
const rawSite = params.get("site") || "";
const site = normalizeBlockEntry(rawSite) === rawSite ? rawSite : "";
const reason = Object.hasOwn(REASONS, params.get("reason")) ? REASONS[params.get("reason")] : "";
const framed = window !== top;

document.body.classList.toggle("framed", framed);
document.title = site ? `Blocked · ${site}` : "Site blocked";
$("site").textContent = reason ? `${site} · ${reason}` : site;
$("site").hidden = !site;

let verseIndex = Math.floor(Math.random() * VERSES.length);
let verseTimer = 0;
function showVerse() {
  verseIndex = (verseIndex + 1) % VERSES.length;
  const [ref, text] = VERSES[verseIndex];
  $("verseText").textContent = `“${text}”`;
  $("verseRef").textContent = ref;
  clearTimeout(verseTimer);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) verseTimer = setTimeout(showVerse, ROTATE_MS);
}

$("verseNext").addEventListener("click", showVerse);
$("back").addEventListener("click", async () => {
  if (history.length > 1) return history.back();
  const tab = await chrome.tabs.getCurrent();
  if (tab) chrome.tabs.remove(tab.id);
});
$("close").addEventListener("click", async () => {
  const tab = await chrome.tabs.getCurrent();
  if (tab) chrome.tabs.remove(tab.id);
  else window.close();
});
$("manage").addEventListener("click", () => chrome.runtime.openOptionsPage());

const { blockMessage, blockVerses } = await chrome.storage.local.get(["blockMessage", "blockVerses"]);
$("message").textContent = (typeof blockMessage === "string" && blockMessage.trim()) || DEFAULT_MESSAGE;
if (blockVerses === true && !framed) {
  $("verse").hidden = false;
  showVerse();
}
if (!framed && site) {
  const n = await chrome.runtime.sendMessage({ type: "blockedVisit", site }).catch(() => null);
  if (n) $("attempts").textContent = `You've tried to open this ${n} time${n === 1 ? "" : "s"}.`;
}
