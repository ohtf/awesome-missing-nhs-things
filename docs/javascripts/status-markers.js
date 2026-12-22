// SPDX-FileCopyrightText: 2026 Marcus Baw and contributors
// SPDX-License-Identifier: CC-BY-SA-4.0
//
// Status markers and entries. In the Markdown a marker is plain inline code
// (`missing`, `restricted` and so on), and an entry is a list item that starts
// with one, followed by a name and a colon. GitHub shows both as-is. On the
// site this script:
//
//   - styles every inline status marker as a pill, with its meaning as a
//     tooltip;
//   - gives each top-level entry an anchor made from its name, and makes the
//     name bold and a link to the entry, so a single entry can be shared;
//   - adds a line under the page title counting the entries by status, with
//     a link to what the markers mean.
//
// The anchors exist only once this script has run, so the build can't check
// links to them: they are for sharing, and Markdown links between pages point
// at the page instead.

(function () {
  const STATUSES = ["missing", "restricted", "partial", "building", "solved"];
  const MEANINGS = {
    missing: "Nothing usable exists.",
    restricted: "It exists, but a licence, paywall, registration requirement or closed platform stops it being freely reused.",
    partial: "An open or national service covers part of the need.",
    building: "An open project is working on it.",
    solved: "It now exists openly.",
  };

  function slugify(name) {
    return name
      .normalize("NFKD")
      .replace(/[^\x00-\x7f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function pill(status, label) {
    const code = document.createElement("code");
    code.className = "amnt-status amnt-status--" + status;
    code.title = MEANINGS[status];
    code.textContent = label;
    return code;
  }

  function styleMarkers(article) {
    article.querySelectorAll(":not(pre) > code:not(.amnt-status)").forEach((code) => {
      const status = code.textContent.trim();
      if (!Object.hasOwn(MEANINGS, status)) return;
      code.classList.add("amnt-status", "amnt-status--" + status);
      code.title = MEANINGS[status];
    });
  }

  // The nodes before the first colon in the entry's first line, or null.
  function nameNodes(code) {
    const nodes = [];
    for (let node = code.nextSibling; node; node = node.nextSibling) {
      if (node.nodeType === Node.TEXT_NODE) {
        const colon = node.textContent.indexOf(":");
        if (colon !== -1) {
          node.splitText(colon);
          nodes.push(node);
          return nodes;
        }
      } else if (node.nodeType !== Node.ELEMENT_NODE || !/^(A|EM|STRONG|CODE|ABBR)$/.test(node.tagName)) {
        return null;
      }
      nodes.push(node);
    }
    return null;
  }

  function nameEntry(li, code, usedIds) {
    const nodes = nameNodes(code);
    if (!nodes) return;
    const name = nodes.map((node) => node.textContent).join("").trim();
    const id = slugify(name);
    if (!name || name.length > 120 || !id || usedIds.has(id)) return;
    usedIds.add(id);
    li.id = id;

    // The name links to its own entry, unless it already contains a link.
    const hasLink = nodes.some((node) => node.nodeName === "A");
    const label = document.createElement(hasLink ? "strong" : "a");
    label.className = "amnt-entry-name";
    if (!hasLink) {
      label.href = "#" + id;
      label.title = "Link to this entry";
    }
    code.after(" ", label);
    nodes[0].textContent = nodes[0].textContent.replace(/^\s+/, "");
    nodes.forEach((node) => label.append(node));
  }

  function markEntries(article) {
    const counts = Object.fromEntries(STATUSES.map((status) => [status, 0]));
    const usedIds = new Set(Array.from(article.querySelectorAll("[id]"), (element) => element.id));
    let total = 0;
    article.querySelectorAll(":scope > ul > li").forEach((li) => {
      const first = li.firstElementChild?.tagName === "P" ? li.firstElementChild : li;
      const code = first.firstChild;
      if (!code || code.nodeName !== "CODE" || !code.classList.contains("amnt-status")) return;
      li.parentElement.classList.add("amnt-entries");
      counts[code.textContent.trim()] += 1;
      total += 1;
      nameEntry(li, code, usedIds);
    });
    article.querySelectorAll("li > code.amnt-status:first-child, li > p:first-child > code.amnt-status:first-child").forEach((code) => {
      code.closest("ul").classList.add("amnt-entries");
    });
    return { counts, total };
  }

  function addSummary(article, { counts, total }) {
    const title = article.querySelector(":scope > h1");
    if (!title || total === 0) return;
    const summary = document.createElement("p");
    summary.className = "amnt-summary";
    summary.append(total + (total === 1 ? " entry: " : " entries: "));
    STATUSES.filter((status) => counts[status]).forEach((status) => {
      summary.append(pill(status, counts[status] + " " + status), " ");
    });
    const legend = document.createElement("a");
    const root = typeof __md_scope !== "undefined" ? __md_scope : new URL("/", location);
    legend.href = new URL("#status-markers", root).href;
    legend.textContent = "What the markers mean";
    summary.append(legend);
    title.after(summary);
  }

  function enhance() {
    const article = document.querySelector("article.md-typeset");
    if (!article || article.dataset.amntMarked) return;
    article.dataset.amntMarked = "true";
    styleMarkers(article);
    addSummary(article, markEntries(article));
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && target.matches(".amnt-entries > li")) target.scrollIntoView();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(enhance);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", enhance);
  } else {
    enhance();
  }
})();
