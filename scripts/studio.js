(() => {
  const tools = document.getElementById("studio-technology");
  if (tools)
    tools.innerHTML = window.PORTFOLIO_DATA.technologies
      .map(
        (t) =>
          `<a href="${t.url}" target="_blank" rel="noopener noreferrer">${t.icon}${t.id === "aws" ? "AWS" : t.name}</a>`,
      )
      .join("");
  const dropdown = document.querySelector(".st-dropdown");
  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) dropdown.open = false;
  });
  document.addEventListener("focusin", (e) => {
    if (!dropdown.contains(e.target)) dropdown.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dropdown.open) {
      dropdown.open = false;
      dropdown.querySelector("summary").focus();
    }
  });
  document.querySelector(".st-top").addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0 });
    document.querySelector(".st-brand").focus({ preventScroll: true });
  });
  document
    .querySelectorAll("[data-case]")
    .forEach((button) => button.addEventListener("click", () => window.openProjectModal(button.dataset.case)));
  const video = document.querySelector(".st-film video");
  if (video) {
    const toggle = document.querySelector(".st-play");
    const sync = () => {
      toggle.setAttribute("aria-label", video.paused ? "Play studio video" : "Pause studio video");
      toggle.firstElementChild.className = "st-icon i-player-" + (video.paused ? "play" : "pause");
    };
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let enabled = !reduced.matches;
    let visible = false;
    function updatePlayback() {
      if (!enabled || !visible || document.hidden) {
        video.pause();
        return;
      }
      video.play().catch((error) => {
        if (error.name !== "AbortError") sync();
      });
    }
    toggle.addEventListener("click", () => {
      enabled = video.paused;
      updatePlayback();
    });
    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);
    video.addEventListener("error", () => {
      toggle.style.display = "none";
    });
    reduced.addEventListener("change", () => {
      enabled = !reduced.matches;
      updatePlayback();
    });
    document.addEventListener("visibilitychange", updatePlayback);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    }).observe(video);
  }
})();
