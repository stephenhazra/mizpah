import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { BLOCK_PAGE, SHORTS_ENTRY, isBlockEntry, normalizeBlockEntry, blockEntryMatches, findBlock, activeBlocks, blockHosts, blockCondition, blockPagePath, blockRules, isYouTubeHost, shortsBlocked } from "../lib/sites.js";

describe("normalizeBlockEntry", () => {
  const cases = [
    ["example.com", "example.com"],
    ["  HTTPS://www.Example.com/  ", "example.com"],
    ["https://www.youtube.com/Shorts/", "youtube.com/shorts"],
    ["youtube.com/shorts?x=1#y", "youtube.com/shorts"],
    ["sub.example.co.uk/a/b//", "sub.example.co.uk/a/b"],
    ["localhost", "localhost"],
    ["127.0.0.1/admin", "127.0.0.1/admin"],
    ["example.com:8080/x", "example.com/x"],
    ["", ""],
    ["   ", ""],
    ["com", ""],
    ["github.io", ""],
    ["not a host", ""],
    ["ftp://example.com", ""],
    ["javascript:alert(1)", ""],
    ["example.com/a*b", ""],
    ["[::1]", ""]
  ];
  for (const [input, out] of cases) test(JSON.stringify(input), () => assert.equal(normalizeBlockEntry(input), out));
});

describe("isBlockEntry", () => {
  test("accepts normalised entries only", () => {
    assert.equal(isBlockEntry({ d: "a.com", on: true }), true);
    assert.equal(isBlockEntry({ d: "a.com/x/y", on: false }), true);
    for (const bad of [null, "a.com", { d: "a.com" }, { d: "A.com", on: true }, { d: "a.com/", on: true }, { d: "www.a.com", on: true }, { d: "a.com/x^", on: true }, { d: "a.com/x|y", on: true }]) {
      assert.equal(isBlockEntry(bad), false, JSON.stringify(bad));
    }
  });
});

describe("blockEntryMatches", () => {
  test("host entries match the host and its subdomains", () => {
    assert.equal(blockEntryMatches("example.com", "example.com", "/"), true);
    assert.equal(blockEntryMatches("example.com", "www.example.com", "/a"), true);
    assert.equal(blockEntryMatches("example.com", "a.b.example.com", "/"), true);
    assert.equal(blockEntryMatches("example.com", "notexample.com", "/"), false);
    assert.equal(blockEntryMatches("example.com", "example.com.evil.test", "/"), false);
    assert.equal(blockEntryMatches("sub.example.com", "example.com", "/"), false);
  });
  test("path entries stop at a path boundary", () => {
    assert.equal(blockEntryMatches(SHORTS_ENTRY, "www.youtube.com", "/shorts"), true);
    assert.equal(blockEntryMatches(SHORTS_ENTRY, "m.youtube.com", "/shorts/abc"), true);
    assert.equal(blockEntryMatches(SHORTS_ENTRY, "youtube.com", "/Shorts/abc"), true);
    assert.equal(blockEntryMatches(SHORTS_ENTRY, "youtube.com", "/shortsx"), false);
    assert.equal(blockEntryMatches(SHORTS_ENTRY, "youtube.com", "/shorts-x"), false);
    assert.equal(blockEntryMatches(SHORTS_ENTRY, "youtube.com", "/watch"), false);
    assert.equal(blockEntryMatches(SHORTS_ENTRY, "youtube.com", "/"), false);
  });
});

describe("findBlock", () => {
  const entries = [{ d: "a.com", on: true }, { d: "b.com/x", on: true }];
  test("returns the first matching entry", () => {
    assert.deepEqual(findBlock("https://www.a.com/page", entries), entries[0]);
    assert.deepEqual(findBlock("http://b.com/x/y?z", entries), entries[1]);
  });
  test("ignores non-web and invalid URLs", () => {
    assert.equal(findBlock("chrome-extension://id/a.com", entries), null);
    assert.equal(findBlock("not a url", entries), null);
    assert.equal(findBlock("https://b.com/y", entries), null);
  });
});

describe("activeBlocks", () => {
  const blockedSites = [{ d: "a.com", on: true }, { d: "b.com", on: false }];
  test("keeps only enabled entries when blocking and the site blocker are on", () => {
    assert.deepEqual(activeBlocks({ enabled: true, siteBlocker: true, blockedSites }), [blockedSites[0]]);
  });
  test("the global pause and the site blocker switch both turn it off", () => {
    assert.deepEqual(activeBlocks({ enabled: false, siteBlocker: true, blockedSites }), []);
    assert.deepEqual(activeBlocks({ enabled: true, siteBlocker: false, blockedSites }), []);
  });
});

describe("rules", () => {
  test("blockHosts is unique and sorted", () => {
    assert.deepEqual(blockHosts([{ d: "b.com/x" }, { d: "a.com" }, { d: "b.com" }]), ["a.com", "b.com"]);
  });
  test("host entries use requestDomains, path entries a separator-anchored urlFilter, both for frames", () => {
    assert.deepEqual(blockCondition("a.com"), { requestDomains: ["a.com"], resourceTypes: ["main_frame", "sub_frame"] });
    assert.deepEqual(blockCondition("a.com/x"), { urlFilter: "||a.com/x^", resourceTypes: ["main_frame", "sub_frame"] });
  });
  test("block page path encodes the site and reason", () => {
    assert.equal(blockPagePath("a.com/x y"), `${BLOCK_PAGE}?site=a.com%2Fx+y`);
    assert.equal(blockPagePath("a.com", "why"), `${BLOCK_PAGE}?site=a.com&reason=why`);
  });
  test("blockRules numbers from start and redirects to the block page", () => {
    const rules = blockRules([{ d: "a.com" }, { d: "b.com/x" }], 5000, 1000);
    assert.deepEqual(rules.map((r) => [r.id, r.priority, r.action.type]), [[5000, 1000, "redirect"], [5001, 1000, "redirect"]]);
    assert.equal(rules[1].action.redirect.extensionPath, `/${BLOCK_PAGE}?site=b.com%2Fx`);
  });
});

describe("YouTube helpers", () => {
  test("isYouTubeHost", () => {
    assert.equal(isYouTubeHost("www.youtube.com"), true);
    assert.equal(isYouTubeHost("m.youtube.com"), true);
    assert.equal(isYouTubeHost("youtube.com.evil.test"), false);
  });
  test("shortsBlocked needs the exact entry", () => {
    assert.equal(shortsBlocked([{ d: SHORTS_ENTRY }]), true);
    assert.equal(shortsBlocked([{ d: "youtube.com" }]), false);
  });
});
