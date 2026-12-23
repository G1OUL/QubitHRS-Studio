(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const nav = document.querySelector(".st-links");
  const dropdown = nav.querySelector("details");
  dropdown.addEventListener("click", (event) => {
    if (event.target.closest("a")) dropdown.open = false;
  });
  const iconNames = ["chart-histogram", "cpu", "code", "cloud", "shield-lock"];
  dropdown.querySelectorAll("a:not(:last-child)").forEach((link, index) => {
    const icon = document.createElement("i");
    icon.className = "st-icon i-" + iconNames[index];
    icon.setAttribute("aria-hidden", "true");
    link.prepend(icon);
  });
  const items = [...nav.querySelectorAll(":scope > a, summary")];
  const current = () =>
    dropdown.open || dropdown.querySelector("[aria-current]") || location.pathname.endsWith("service-detail.html")
      ? dropdown.querySelector("summary")
      : nav.querySelector(":scope > a[aria-current]");
  function highlight(el) {
    nav.classList.toggle("marked", !!el);
    if (!el) return;
    nav.style.setProperty("--offset", el.getBoundingClientRect().left - nav.getBoundingClientRect().left + "px");
    nav.style.setProperty("--size", el.offsetWidth + "px");
  }
  const reset = () => highlight(current());
  items.forEach((el) => {
    el.addEventListener("pointerenter", () => highlight(el));
    el.addEventListener("focus", () => highlight(el));
  });
  dropdown.addEventListener("toggle", reset);
  nav.addEventListener("pointerleave", reset);
  nav.addEventListener("focusout", (e) => {
    if (!nav.contains(e.relatedTarget)) reset();
  });
  new ResizeObserver(reset).observe(nav);
  document.fonts.ready.then(reset);
  reset();

  const header = document.querySelector(".st-header");
  function progress() {
    const limit = document.documentElement.scrollHeight - innerHeight;
    header.style.setProperty("--read", Math.min(1, Math.max(0, scrollY / (limit || 1))));
  }
  addEventListener("scroll", progress, { passive: true });
  new ResizeObserver(progress).observe(document.body);
  progress();

  // A service link still opens the full page if scripts are unavailable.
  const list = document.querySelector(".service-tabs");
  if (list) {
    const tabs = [...list.children];
    const panels = [...document.querySelectorAll(".service-view")];
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", "Engineering services");
    function choose(index, focus = false) {
      tabs.forEach((tab, i) => {
        tab.setAttribute("aria-selected", String(index === i));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      const selected = tabs[index];
      if (focus) selected.focus({ preventScroll: true });
      if (list.scrollWidth > list.clientWidth)
        list.scrollTo({
          left: selected.offsetLeft + (selected.clientWidth - list.clientWidth) / 2,
          behavior: reduced.matches ? "instant" : "smooth",
        });
    }
    function route() {
      const index = tabs.findIndex((tab) => "#" + tab.id === location.hash);
      if (index !== -1) choose(index);
      else if (!list.querySelector("[aria-selected=true]") || location.hash === "#services") choose(0);
    }
    tabs.forEach((tab, i) => {
      const counter = panels[i].querySelector(".service-count");
      if (counter) {
        for (const direction of [-1, 1]) {
          const target = (i + direction + tabs.length) % tabs.length;
          const button = document.createElement("button");
          button.type = "button";
          button.dataset.step = direction;
          button.setAttribute(
            "aria-label",
            (direction < 0 ? "Previous service, " : "Next service, ") + tabs[target].textContent.trim(),
          );
          button.innerHTML = '<i class="st-icon i-arrow-right" aria-hidden="true"></i>';
          button.addEventListener("click", () => {
            tabs[target].click();
            panels[target].querySelector('[data-step="' + direction + '"]').focus({ preventScroll: true });
          });
          if (direction < 0) counter.prepend(button);
          else counter.append(button);
        }
      }
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panels[i].id);
      panels[i].setAttribute("role", "tabpanel");
      panels[i].setAttribute("aria-labelledby", tab.id);
      function activate() {
        choose(i, true);
        history.replaceState(history.state, "", "#" + tab.id);
        const box = list.getBoundingClientRect();
        const y = header.offsetHeight;
        if (Math.abs(box.top - y) > 2) {
          window.scrollBy({ top: box.top - y, behavior: reduced.matches ? "instant" : "smooth" });
        }
      }
      tab.addEventListener("click", (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        activate();
      });
      tab.addEventListener("keydown", (e) => {
        const next = {
          Home: 0,
          End: tabs.length - 1,
          ArrowLeft: (i + tabs.length - 1) % tabs.length,
          ArrowRight: (i + 1) % tabs.length,
          " ": i,
        }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        tabs[next].click();
      });
    });
    addEventListener("hashchange", route);
    route();
  }

  // Only animate visible sections and never hide content when JS is blocked.
  if (!reduced.matches && "IntersectionObserver" in window) {
    document.querySelectorAll(".st-strip a").forEach((el, i) => el.style.setProperty("--delay", i * 0.055 + "s"));
    const appear = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("arrived");
          appear.unobserve(entry.target);
        }
      },
      { threshold: 0.06 },
    );
    document
      .querySelectorAll(
        ".st-work button,.delivery li,.st-strip a,.st-invite,.st-about-photo,.st-sector,.clean-block-header",
      )
      .forEach((el) => appear.observe(el));
  }

  const scene = document.querySelector(".cinema");
  if (!scene) return;
  const film = scene.querySelector("video");
  const button = scene.querySelector(".motion-control");
  let paused = false,
    visible = false;
  function renderScene() {
    const distance = scene.getBoundingClientRect().bottom;
    header.classList.toggle("over-film", distance > header.offsetHeight);
    const amount = Math.min(1, Math.max(0, scrollY / innerHeight));
    if (!paused) scene.style.setProperty("--zoom", reduced.matches ? 0 : amount);
    scene.style.setProperty("--travel", reduced.matches ? 0 : amount);
  }
  function updateButton() {
    button.hidden = reduced.matches || !!film.error;
    button.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
    button.firstElementChild.className = "st-icon i-player-" + (paused ? "play" : "pause");
  }
  function syncFilm() {
    renderScene();
    updateButton();
    if (reduced.matches || paused || !visible || document.hidden) {
      film.pause();
      return;
    }
    film.play().catch((error) => {
      if (error.name !== "AbortError") {
        paused = true;
        updateButton();
      }
    });
  }
  button.addEventListener("click", () => {
    paused = !paused;
    syncFilm();
  });
  film.addEventListener("error", updateButton);
  reduced.addEventListener("change", syncFilm);
  document.addEventListener("visibilitychange", syncFilm);
  addEventListener("scroll", renderScene, { passive: true });
  addEventListener("resize", renderScene);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncFilm();
  }).observe(scene);
  syncFilm();
})();
