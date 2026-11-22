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
    if (date && a && date > seen) a.append(dot());
  });

  // Homepage: dot next to the writing link if a post is newer than last seen.
  const link = document.querySelector("[data-unread-writing]");
  if (link && (link.dataset.latest || "") > seen) link.after(dot());
})();
