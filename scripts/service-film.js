(() => {
  const films = {
    "data-analytics": "division-05-api-integration",
    "ai-automation": "division-03-ai-automation",
    "software-web": "division-01-web-dev",
    "cloud-devops": "division-02-saas-cloud",
    "cybersecurity-defense": "division-06-cybersecurity",
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  // The detail pager replaces its markup. Release playback and listeners on removal.
  class ServiceFilm extends HTMLElement {
    connectedCallback() {
      const id = this.getAttribute("division");
      if (!Object.hasOwn(films, id)) return;
      const video = document.createElement("video");
      video.muted = video.loop = video.playsInline = true;
      video.preload = "none";
      video.poster = "assets/images/" + id + ".webp";
      video.src = "assets/videos/" + films[id] + ".mp4";
      video.setAttribute("aria-hidden", "true");
      const button = document.createElement("button");
      button.type = "button";
      const icon = document.createElement("i");
      icon.setAttribute("aria-hidden", "true");
      button.append(icon);
      this.replaceChildren(video, button);
      const events = new AbortController();
      const options = { signal: events.signal };
      let visible = false;
      let enabled = !reduced.matches;
      function sync() {
        button.setAttribute("aria-label", video.paused ? "Play service video" : "Pause service video");
        icon.className = "st-icon i-player-" + (video.paused ? "play" : "pause");
      }
      function update() {
        if (!enabled || document.hidden || !visible) video.pause();
        else video.play().catch(sync);
      }
      video.addEventListener("play", sync, options);
      video.addEventListener("pause", sync, options);
      video.addEventListener(
        "error",
        () => {
          button.hidden = true;
        },
        options,
      );
      button.addEventListener(
        "click",
        () => {
          enabled = video.paused;
          update();
        },
        options,
      );
      document.addEventListener("visibilitychange", update, options);
      reduced.addEventListener(
        "change",
        () => {
          enabled = !reduced.matches;
          update();
        },
        options,
      );
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
      });
      observer.observe(video);
      sync();
      this.dispose = () => {
        events.abort();
        observer.disconnect();
        video.pause();
        video.removeAttribute("src");
        video.load();
      };
    }
    disconnectedCallback() {
      this.dispose?.();
    }
  }
  customElements.define("service-film", ServiceFilm);
})();
