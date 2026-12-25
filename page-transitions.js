(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const native = typeof CSSViewTransitionRule !== "undefined" && "onpagereveal" in window;
  const root = document.documentElement;
  let navigating = false;
  const restore = () => { navigating = false; root.classList.remove("page-leaving","page-entering"); };
  window.addEventListener("pageshow", event => { if (event.persisted) restore(); });
  if (native || reduced.matches) return;
  root.classList.add("page-entering");
  window.addEventListener("load", () => setTimeout(() => root.classList.remove("page-entering"), 300), {once:true});
  document.addEventListener("click", event => {
    const link = event.target.closest?.("a[href]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute("download") || reduced.matches) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || !url.pathname.endsWith(".html")) return;
    event.preventDefault(); if (navigating) return;
    navigating = true; root.classList.remove("page-entering"); root.classList.add("page-leaving");
    setTimeout(() => { location.href = url.href; }, 180);
  });
})();
