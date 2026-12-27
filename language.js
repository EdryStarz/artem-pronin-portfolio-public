(() => {
  const root = document.documentElement;
  const button = document.querySelector(".language-switch");
  const storageKey = "artem-pronin-portfolio-language";
  const changes = [];

  for (const element of document.querySelectorAll("[data-ru-text]")) {
    // Keep the original nodes so inline formatting, icons, and handlers survive switching.
    const nodes = [...element.childNodes].filter(
      (node) => node.nodeType === Node.TEXT_NODE && node.data.trim(),
    );
    for (const [index, ru] of Object.entries(JSON.parse(element.dataset.ruText))) {
      const node = nodes[index];
      if (!node) continue;
      const en = node.data;
      changes.push((language) => { node.data = language === "ru" ? ru : en; });
    }
  }

  for (const element of document.querySelectorAll("[data-ru-attrs]")) {
    for (const [name, ru] of Object.entries(JSON.parse(element.dataset.ruAttrs))) {
      const en = element.getAttribute(name);
      changes.push((language) => element.setAttribute(name, language === "ru" ? ru : en));
    }
  }

  function apply(language) {
    root.lang = language;
    changes.forEach((change) => change(language));
    const label = language === "ru" ? "EN / RU: переключить на английский" : "EN / RU: switch to Russian";
    button.setAttribute("aria-label", label);
    button.title = label;
    document.dispatchEvent(new Event("portfolio-language-change"));
  }

  function explicitLanguage() {
    const value = new URL(location.href).searchParams.get("lang");
    return value === "ru" || value === "en" ? value : null;
  }

  let savedLanguage;
  try {
    savedLanguage = localStorage.getItem(storageKey);
  } catch {}
  apply(explicitLanguage() || (savedLanguage === "ru" ? "ru" : "en"));
  button.hidden = false;

  button.addEventListener("click", () => {
    const language = root.lang === "ru" ? "en" : "ru";
    try {
      localStorage.setItem(storageKey, language);
    } catch {}
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(history.state, "", url);
    apply(language);
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin ||
        !url.pathname.startsWith("/artem-pronin-portfolio-public/") ||
        url.pathname === location.pathname) return;
    url.searchParams.set("lang", root.lang);
    link.href = url.href;
  });

  addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    try {
      apply(explicitLanguage() || (localStorage.getItem(storageKey) === "ru" ? "ru" : "en"));
    } catch {}
  });
})();
