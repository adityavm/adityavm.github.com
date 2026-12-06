// Marks unread writing with a pulsing middot. Tracks the most recent post date
// the reader has opened in localStorage (ISO dates compare lexicographically).
(() => {
  const KEY = "writing:lastSeen";
  const get = () => {
    try { return localStorage.getItem(KEY) || ""; } catch { return ""; }
  };
  const set = (v) => {
    try { localStorage.setItem(KEY, v); } catch {}
  };

  const style = document.createElement("style");
  style.textContent = `
    .unread-dot { display: inline-block; width: 5px; height: 5px; margin-left: 6px; border-radius: 50%; background: var(--accent); vertical-align: middle; animation: unread-pulse 1.6s ease-in-out infinite; }
    @keyframes unread-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
    @media (prefers-reduced-motion: reduce) { .unread-dot { animation: none; } }`;
  document.head.appendChild(style);

  const dot = () => {
    const s = document.createElement("span");
    s.className = "unread-dot";
    s.setAttribute("aria-label", "unread");
    return s;
  };
  // Append the dot glued to the last word of `el` so it never wraps alone.
  const appendGlued = (el) => {
    const glue = document.createElement("span");
    glue.style.whiteSpace = "nowrap";
    const last = el.lastChild;
    if (last && last.nodeType === Node.TEXT_NODE) {
      const m = last.textContent.match(/\S+\s*$/);
      if (m) {
        last.textContent = last.textContent.slice(0, m.index);
        glue.append(m[0].trimEnd());
      }
    } else if (last) {
      glue.append(last);
    }
    glue.append(dot());
    el.append(glue);
  };
  const seen = get();

  // Post page: record this post as seen.
  const postDate = document.body.dataset.postDate;
  if (postDate) {
    if (postDate > seen) set(postDate);
    return;
  }

  // List pages: dot next to unread titles.
  document.querySelectorAll(".posts li").forEach((li) => {
    const date = li.querySelector("time")?.getAttribute("datetime");
    const a = li.querySelector("a");
    if (date && a && date > seen) appendGlued(a);
  });

  // Homepage: dot next to the writing link if a post is newer than last seen.
  const link = document.querySelector("[data-unread-writing]");
  if (link && (link.dataset.latest || "") > seen) {
    const glue = document.createElement("span");
    glue.style.whiteSpace = "nowrap";
    link.replaceWith(glue);
    glue.append(link, dot());
  }
})();
