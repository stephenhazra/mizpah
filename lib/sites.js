import { isSiteHost, normalizeHost, hostCandidates } from "./host.js";

export const BLOCK_PAGE = "blocked/blocked.html";
export const SHORTS_ENTRY = "youtube.com/shorts";
export const MAX_ENTRY_LENGTH = 512;
const PATH = /^(\/[^\s?#*^|\\]*)?$/;
const FRAME_TYPES = ["main_frame", "sub_frame"];

const splitEntry = (entry) => {
  const slash = entry.indexOf("/");
  return slash === -1 ? [entry, ""] : [entry.slice(0, slash), entry.slice(slash)];
};

export function isBlockEntry(value) {
  if (!value || typeof value !== "object" || typeof value.d !== "string" || typeof value.on !== "boolean") return false;
  if (value.d.length > MAX_ENTRY_LENGTH || value.d !== value.d.toLowerCase()) return false;
  const [host, path] = splitEntry(value.d);
  return isSiteHost(host) && host === normalizeHost(host) && !host.includes(":") && PATH.test(path) && !path.endsWith("/");
}

export function normalizeBlockEntry(input) {
  let value = String(input || "").trim();
  if (!value) return "";
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) value = `http://${value}`;
  let url;
  try {
    url = new URL(value);
  } catch {
    return "";
  }
  if (!/^https?:$/.test(url.protocol)) return "";
  const host = normalizeHost(url.hostname);
  const path = url.pathname.replace(/\/+$/, "").toLowerCase();
  const entry = host + path;
  return isBlockEntry({ d: entry, on: true }) ? entry : "";
}

export function blockEntryMatches(entry, hostname, pathname = "/") {
  const [host, path] = splitEntry(entry);
  if (!hostCandidates(hostname).includes(host)) return false;
  if (!path) return true;
  const p = pathname.toLowerCase();
  return p.startsWith(path) && !/^[\w.%-]/.test(p.slice(path.length));
}

export function findBlock(url, entries) {
  let u;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(u.protocol)) return null;
  return entries.find((e) => blockEntryMatches(e.d, u.hostname, u.pathname)) || null;
}

export const activeBlocks = (settings) => (settings.enabled && settings.siteBlocker ? settings.blockedSites.filter((e) => e.on) : []);

export const blockHosts = (entries) => [...new Set(entries.map((e) => splitEntry(e.d)[0]))].sort();

export function blockCondition(entry) {
  const [host, path] = splitEntry(entry);
  return path ? { urlFilter: `||${host}${path}^`, resourceTypes: FRAME_TYPES } : { requestDomains: [host], resourceTypes: FRAME_TYPES };
}

export const blockPagePath = (site, reason) => {
  const params = new URLSearchParams({ site });
  if (reason) params.set("reason", reason);
  return `${BLOCK_PAGE}?${params}`;
};

export const blockRules = (entries, start, priority) =>
  entries.map((e, i) => ({
    id: start + i,
    priority,
    action: { type: "redirect", redirect: { extensionPath: `/${blockPagePath(e.d)}` } },
    condition: blockCondition(e.d)
  }));

export const isYouTubeHost = (hostname) => hostCandidates(hostname).includes("youtube.com");

export const shortsBlocked = (entries) => entries.some((e) => e.d === SHORTS_ENTRY);
