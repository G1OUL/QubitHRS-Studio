(() => {
  const tools = document.getElementById("studio-technology");
  if (tools) {
    const items = window.PORTFOLIO_DATA.technologies;
    const play = document.getElementById("tech-play");
    const view = document.getElementById("tech-view");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const dark = new Set(["apple", "nextjs", "github", "vercel", "aws"]);
    let paused = reduced.matches;

    // Place each logo once. Opposite rotations keep each link upright.
    let start = 0;
    for (const end of [5, 14, items.length]) {
      const ring = document.createElement("div");
      ring.className = "tech-ring";
      const group = items.slice(start, end);
      group.forEach((item, i) => {
        const angle = (i * 2 * Math.PI) / group.length;
        const link = document.createElement("a");
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.style.left = 50 + 50 * Math.sin(angle) + "%";
        link.style.top = 50 - 50 * Math.cos(angle) + "%";
        const name = item.id === "aws" ? "AWS" : item.name;
        link.innerHTML =
          '<span class="tech-mark" aria-hidden="true">' +
          item.icon +
          '</span><span class="tech-name">' +
          name +
          "</span>";
        if (dark.has(item.id)) link.className = "tech-dark";
        ring.append(link);
      });
      tools.append(ring);
      start = end;
    }
    function update() {
      const orbit = tools.classList.contains("tech-orbit");
      tools.classList.toggle("tech-paused", paused);
      play.hidden = !orbit;
      play.textContent = paused ? "Play rotation" : "Pause rotation";
      view.textContent = orbit ? "Show list" : "Show circles";
    }
    view.addEventListener("click", () => {
      tools.classList.toggle("tech-orbit");
      update();
    });
    play.addEventListener("click", () => {
      paused = !paused;
      update();
    });
    reduced.addEventListener("change", () => {
      paused = reduced.matches;
      update();
    });
    new IntersectionObserver(([entry]) => {
      tools.classList.toggle("tech-offscreen", !entry.isIntersecting);
    }).observe(tools);
    update();
  }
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
