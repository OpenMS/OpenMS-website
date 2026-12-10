/* Top strip (news + events): open the panel on hover with a mouse, on the
   first tap on a touch screen, or with the arrow button (keyboard).
   Markup: layouts/partials/news-banner.html. Styles: assets/css/news-banner.css. */
(function () {
  var banner = document.querySelector("[data-news-banner]");
  if (!banner) return;
  var panel = banner.querySelector("[data-news-banner-panel]");
  var toggle = banner.querySelector("[data-news-banner-toggle]");
  if (!panel || !toggle) return;

  /* ── Drop events that ended since the site was last built ── */
  (function pruneEvents() {
    var list = banner.querySelector("[data-news-banner-events]");
    if (!list) return;
    var limit = parseInt(banner.getAttribute("data-limit"), 10) || 3;
    var nowSec = Date.now() / 1000;
    var shown = 0;
    var first = null;
    Array.prototype.slice.call(list.children).forEach(function (item) {
      var end = parseFloat(item.getAttribute("data-end"));
      if (end && end < nowSec) {
        item.parentNode.removeChild(item);
        return;
      }
      item.hidden = shown >= limit;
      if (!first) first = item;
      shown += 1;
    });

    var next = banner.querySelector("[data-news-banner-next]");
    /* An event pinned in config.yaml stays in the strip until it is over */
    var pinnedEnd = next && parseFloat(next.getAttribute("data-pinned-end"));
    if (pinnedEnd && pinnedEnd >= nowSec) return;
    if (!shown) {
      var empty = banner.querySelector("[data-news-banner-events-empty]");
      if (empty) empty.hidden = false;
      if (next) {
        next.setAttribute("href", next.getAttribute("data-fallback-href"));
        next.removeAttribute("target");
        next.removeAttribute("rel");
        next.querySelector(".news-banner__text").textContent =
          next.getAttribute("data-fallback-text");
      }
      return;
    }
    if (!next) return;
    var link = first.querySelector("a");
    var date = next.querySelector(".news-banner__text-date");
    var title = next.querySelector(".news-banner__text-title");
    var firstTitle = first.querySelector(".news-banner__item-title");
    if (!link || !date || !title || !firstTitle) return;
    if (title.textContent === firstTitle.textContent) return;
    next.setAttribute("href", link.getAttribute("href"));
    ["target", "rel"].forEach(function (attr) {
      if (link.hasAttribute(attr)) next.setAttribute(attr, link.getAttribute(attr));
      else next.removeAttribute(attr);
    });
    date.textContent = first.getAttribute("data-short-date");
    date.setAttribute("datetime", first.getAttribute("data-iso-date"));
    title.textContent = firstTitle.textContent;
  })();

  /* ── Open / close ── */
  var openTimer = null;
  var closeTimer = null;
  var lastPointerType = "mouse";
  var openScrollY = 0;

  function isOpen() {
    return banner.classList.contains("is-open");
  }

  function clearTimers() {
    window.clearTimeout(openTimer);
    window.clearTimeout(closeTimer);
  }

  function open() {
    clearTimers();
    if (isOpen()) return;
    if (document.body.classList.contains("navbar-menu-open")) return;
    openScrollY = window.scrollY || 0;
    banner.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Hide news and upcoming events");
  }

  function close() {
    clearTimers();
    if (!isOpen()) return;
    banner.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Show more news and upcoming events");
  }

  banner.addEventListener(
    "pointerdown",
    function (event) {
      lastPointerType = event.pointerType || "mouse";
    },
    true
  );

  /* Mouse: open on hover. Short delays so the panel does not flash when the
     pointer only crosses the strip, and does not vanish on a small slip. */
  var dismissed = false; // closed with the arrow while the mouse is still over the strip
  function scheduleOpen(event) {
    if (event.pointerType && event.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer);
    if (isOpen() || dismissed) return;
    window.clearTimeout(openTimer);
    openTimer = window.setTimeout(open, 140);
  }
  banner.addEventListener("pointerenter", scheduleOpen);
  /* Also on move: the pointer may already rest on the strip when the page loads */
  banner.addEventListener("pointermove", scheduleOpen);
  banner.addEventListener("pointerleave", function (event) {
    if (event.pointerType && event.pointerType !== "mouse") return;
    dismissed = false;
    window.clearTimeout(openTimer);
    closeTimer = window.setTimeout(close, 260);
  });

  /* Touch: the first tap on the strip opens the panel instead of following
     the link. Once it is open, the links work as usual. */
  Array.prototype.forEach.call(
    banner.querySelectorAll(".news-banner__half"),
    function (half) {
      half.addEventListener("click", function (event) {
        if (lastPointerType === "mouse" || isOpen()) return;
        event.preventDefault();
        open();
      });
    }
  );

  toggle.addEventListener("click", function () {
    if (isOpen()) {
      dismissed = true;
      close();
    } else {
      open();
    }
  });

  document.addEventListener("click", function (event) {
    if (isOpen() && !banner.contains(event.target)) close();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || !isOpen()) return;
    var hadFocus = banner.contains(document.activeElement);
    close();
    if (hadFocus) toggle.focus();
  });

  /* Keyboard: close once focus has moved on to the rest of the page */
  banner.addEventListener("focusout", function (event) {
    if (!isOpen() || !event.relatedTarget) return;
    if (!banner.contains(event.relatedTarget)) close();
  });

  /* Touch: scrolling the page puts the panel away. With a mouse it stays
     open for as long as the pointer is on it. */
  window.addEventListener(
    "scroll",
    function () {
      if (lastPointerType === "mouse" || !isOpen()) return;
      if (Math.abs((window.scrollY || 0) - openScrollY) > 24) close();
    },
    { passive: true }
  );
})();
