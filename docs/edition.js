(() => {
  const all = (selector) => [...document.querySelectorAll(selector)];
  const one = (selector) => document.querySelector(selector);
  const polish = document.documentElement.lang === "pl";
  const switches = all("[data-language]");
  const pairs = switches.map((link) => new URL(link.href));

  function pointToTranslation(id) {
    switches.forEach((link, i) => {
      pairs[i].hash = id;
      link.href = pairs[i].href;
    });
  }
  switches.forEach((link) =>
    link.addEventListener("click", () => {
      try {
        localStorage.setItem("ms:lang", link.dataset.language);
      } catch {}
    }),
  );
  pointToTranslation(location.hash);
  window.addEventListener("hashchange", () =>
    pointToTranslation(location.hash),
  );

  const menus = all(".fold");
  document.addEventListener("click", (event) => {
    menus.forEach((panel) => {
      if (
        panel.open &&
        (!panel.contains(event.target) || event.target.closest("a"))
      )
        panel.open = false;
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    menus.forEach((panel) => {
      if (panel.open) {
        panel.open = false;
        panel.querySelector("summary").focus();
      }
    });
  });

  // Keyboard and pointer navigation for the four records in the example.
  const track = one(".event-track");
  const tabs = all(".event-track a");
  const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1)));
  function select(index, focus) {
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(index === i));
      tab.tabIndex = index === i ? 0 : -1;
      panels[i].hidden = index !== i;
    });
    if (focus) tabs[index].focus({ preventScroll: true });
  }
  if (track) {
    track.setAttribute("role", "tablist");
    tabs.forEach((tab, i) => {
      const panel = panels[i];
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.tabIndex = 0;
      tab.addEventListener("click", (event) => {
        event.preventDefault();
        select(i, true);
      });
      tab.addEventListener("keydown", (event) => {
        const target = {
          ArrowRight: (i + 1) % tabs.length,
          ArrowLeft: (i + tabs.length - 1) % tabs.length,
          Home: 0,
          End: tabs.length - 1,
          " ": i,
        }[event.key];
        if (target === undefined) return;
        event.preventDefault();
        select(target, true);
      });
    });
    const target = tabs.findIndex((tab) => tab.hash === location.hash);
    select(target === -1 ? tabs.length - 1 : target, false);
  }
  const progress = one(".reading-progress");
  const mast = one(".mast");
  const article = one("main>article");
  const mobileBar = one(".mobile-guide");
  const toc = all(".guide nav a, .mobile-guide .fold a");
  const sections = all(
    article
      ? ".lede,.essay h2,.experiment,.review details,#contact"
      : "main [id]",
  );
  const experiment = one(".experiment");
  function openLinkedTest() {
    if (!/^#T(0[1-9]|10)$/.test(location.hash)) return;
    const test = document.getElementById(location.hash.slice(1));
    if (test?.matches(".review details")) test.open = true;
  }
  openLinkedTest();
  window.addEventListener("hashchange", openLinkedTest);
  let current = null;
  let waiting = false;
  function refresh() {
    waiting = false;
    const top = mast.offsetHeight + (mobileBar?.offsetHeight || 0) + 52;
    const visible = sections.filter(
      (item) => item.getBoundingClientRect().top <= top,
    );
    let id = visible.at(-1)?.id || "";
    // Keep an active experiment in view across languages, even when
    // a mobile browser moves the viewport to focus a sticky link.
    if (
      id === "limit" &&
      experiment &&
      experiment.getBoundingClientRect().top < innerHeight * 0.39
    )
      id = "timeline";
    if (one("#contact").getBoundingClientRect().top < innerHeight * 0.67)
      id = "contact";
    if (progress) {
      const end =
        article.getBoundingClientRect().bottom + scrollY - innerHeight;
      progress.style.transform =
        "scaleX(" + Math.min(1, scrollY / Math.max(1, end)) + ")";
    }
    if (id === current) return;
    const active = /^T\d+$/.test(id)
      ? "tests"
      : id === "timeline"
        ? "limit"
        : id;
    toc.forEach((a) => {
      if (a.hash === "#" + active) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
    current = id;
    pointToTranslation(id);
  }
  function queueRefresh() {
    if (!waiting) {
      waiting = true;
      requestAnimationFrame(refresh);
    }
  }
  window.addEventListener("scroll", queueRefresh, { passive: true });
  window.addEventListener("resize", queueRefresh);
  window.addEventListener("pageshow", queueRefresh);
  document.fonts.ready.then(queueRefresh);
  document.addEventListener("toggle", queueRefresh, true);
  refresh();

  // A shared test result includes only the time limit. There is no server state.
  const slider = one("#deadline");
  if (!slider) return;
  const seconds = Number(new URL(location.href).searchParams.get("limit"));
  if (
    Number.isInteger(seconds) &&
    seconds >= Number(slider.min) &&
    seconds <= Number(slider.max)
  ) {
    slider.value = String(seconds);
    slider.dispatchEvent(new Event("input"));
  }
  function keepLimit() {
    pairs.forEach((url) => {
      if (slider.value !== slider.defaultValue)
        url.searchParams.set("limit", slider.value);
      else url.searchParams.delete("limit");
    });
    pointToTranslation(current);
  }
  slider.addEventListener("input", keepLimit);
  keepLimit();
  all(".copy").forEach((button) => {
    if (!navigator.clipboard?.writeText) return;
    button.hidden = false;
    const label = button.querySelector("span");
    const text = label.textContent;
    let revert;
    button.addEventListener("click", async () => {
      const url = new URL(one("link[rel=canonical]").href);
      url.hash = button.closest(".experiment") ? "timeline" : current;
      if (url.hash === "#timeline" || url.hash === "#limit")
        url.searchParams.set("limit", slider.value);
      try {
        await navigator.clipboard.writeText(url.href);
        label.textContent = button.dataset.done;
        clearTimeout(revert);
        revert = setTimeout(() => {
          label.textContent = text;
        }, 2400);
      } catch {
        window.prompt(polish ? "Skopiuj odnośnik" : "Copy this link", url.href);
      }
    });
  });
})();
