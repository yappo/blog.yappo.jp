async function showRecentPosts(list) {
  // Editor frames use the local feed supplied by Pologen, including before deployment.
  let xml = list.dataset.localFeed;
  if (xml === undefined) {
    const response = await fetch(list.dataset.recentPosts);
    if (!response.ok) return;
    xml = await response.text();
  }
  if (!xml) return;
  const feed = new DOMParser().parseFromString(xml, "application/xml");
  const rows = document.createDocumentFragment();
  const dateFormat = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tokyo", weekday: "short", day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
  const feedUrl = new URL(list.dataset.recentPosts, document.baseURI);
  const editorBase = list.dataset.editorBase ? new URL(list.dataset.editorBase) : null;
  const currentUrl = list.dataset.currentUrl ? new URL(list.dataset.currentUrl, document.baseURI).href : "";
  for (const item of feed.querySelectorAll("rss > channel > item")) {
    const title = item.querySelector("title")?.textContent;
    const href = item.querySelector("link")?.textContent?.trim();
    if (!title || !href) continue;
    let url;
    try { url = new URL(href, feedUrl); } catch { continue; }
    if (url.protocol !== "https:" && url.protocol !== "http:") continue;
    const current = url.href === currentUrl;
    const row = document.createElement("li");
    const link = document.createElement("a");
    link.href = url.href;
    link.textContent = (current && list.dataset.draftTitle) || title;
    link.className = current ? "block font-semibold text-white transition" : "block text-slate-300 hover:text-white transition";
    if (current) link.setAttribute("aria-current", "page");
    if (editorBase && url.origin === editorBase.origin && url.pathname.startsWith(editorBase.pathname)) {
      const article = decodeURIComponent(url.pathname.slice(editorBase.pathname.length).replace(/\/$/, ""));
      link.href = (list.dataset.editorOrigin || "") + "/?article=" + encodeURIComponent(article);
      link.target = "_top";
    }
    row.append(link);
    const date = new Date(item.querySelector("pubDate")?.textContent || "");
    if (Number.isFinite(date.getTime())) {
      const time = document.createElement("time");
      time.dateTime = date.toISOString();
      time.textContent = dateFormat.format(date) + " JST";
      time.className = "text-xs text-slate-500";
      row.append(time);
    }
    rows.append(row);
  }
  if (rows.childElementCount) list.replaceChildren(rows);
}

document.addEventListener("DOMContentLoaded", () => {
  const recentPosts = document.querySelector("[data-recent-posts]");
  if (recentPosts) showRecentPosts(recentPosts).catch(() => { /* Keep the article index link when the feed is unavailable. */ });

  const overlay = document.getElementById("pologen-image-overlay");
  const overlayImg = document.getElementById("pologen-image-overlay-img");
  const overlayClose = document.getElementById("pologen-image-overlay-close");

  const closeOverlay = () => {
    if (!overlay || !overlayImg) return;
    overlay.classList.add("hidden");
    overlay.classList.remove("flex");
    overlayImg.src = "";
    overlayImg.alt = "";
  };

  const openOverlay = (fullSrc, alt) => {
    if (!overlay || !overlayImg) return;
    overlayImg.src = fullSrc;
    overlayImg.alt = alt || "";
    overlay.classList.remove("hidden");
    overlay.classList.add("flex");
  };

  document.querySelectorAll(".pologen-image-thumb").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const fullSrc = el.getAttribute("data-full-src");
      const alt = el.getAttribute("data-alt") || "";
      if (!fullSrc) return;
      openOverlay(fullSrc, alt);
    });
  });

  overlay?.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeOverlay();
    }
  });

  overlayClose?.addEventListener("click", (event) => {
    event.preventDefault();
    closeOverlay();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeOverlay();
    }
  });

  // TOC interactions
  const tocLinks = Array.from(document.querySelectorAll(".pologen-toc-link"));
  const headingTargets = tocLinks
    .map((link) => {
      const id = link.getAttribute("href")?.replace("#", "");
      if (!id) return null;
      const heading = document.getElementById(id);
      return heading ? { link, heading } : null;
    })
    .filter(Boolean);

  tocLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  if ("IntersectionObserver" in window && headingTargets.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("id");
          const activeLink = tocLinks.find((l) => l.getAttribute("href") === `#${id}`);
          if (activeLink && entry.isIntersecting) {
            tocLinks.forEach((l) => l.classList.remove("text-white", "font-semibold"));
            activeLink.classList.add("text-white", "font-semibold");
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.1 }
    );
    headingTargets.forEach(({ heading }) => observer.observe(heading));
  }
});
