// Tutorial videos: Back / Pause / Next buttons and a chip per step under each video.
// The steps come from <video>.json beside the video: [{ t: seconds, label, say }].
(function () {
  function setUp(video) {
    if (video.dataset.ready) return;
    video.dataset.ready = "1";
    const bar = document.createElement("div");
    bar.className = "tutorial-bar";
    bar.innerHTML =
      '<button type="button" data-do="back" aria-label="Previous step">⏮ Back</button>' +
      '<button type="button" data-do="play" aria-label="Pause">⏸ Pause</button>' +
      '<button type="button" data-do="next" aria-label="Next step">Next ⏭</button>' +
      '<button type="button" data-do="again" aria-label="Start over">↺ Start over</button>' +
      '<div class="tutorial-steps" role="group" aria-label="Steps"></div>';
    video.after(bar);
    const chips = bar.querySelector(".tutorial-steps");
    const play = bar.querySelector('[data-do="play"]');
    let steps = [];

    const now = () => {
      let i = 0;
      steps.forEach((s, k) => { if (video.currentTime + 0.05 >= s.t) i = k; });
      return i;
    };
    const go = (i) => {
      if (!steps.length) return;
      video.currentTime = steps[(i + steps.length) % steps.length].t;
      video.play().catch(() => {});
    };
    const paint = () => {
      const i = now();
      [...chips.children].forEach((c, k) => {
        c.classList.toggle("on", k === i);
        c.setAttribute("aria-current", k === i ? "step" : "false");
      });
      play.textContent = video.paused ? "▶ Play" : "⏸ Pause";
      play.setAttribute("aria-label", video.paused ? "Play" : "Pause");
    };

    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.step) return go(+b.dataset.step);
      const i = now();
      if (b.dataset.do === "play") { video.paused ? video.play().catch(() => {}) : video.pause(); }
      if (b.dataset.do === "next") go(i + 1);
      if (b.dataset.do === "back") go(steps.length && video.currentTime - steps[i].t > 1.5 ? i : i - 1);
      if (b.dataset.do === "again") go(0);
    });
    ["timeupdate", "play", "pause", "seeked"].forEach((ev) => video.addEventListener(ev, paint));

    fetch((video.getAttribute("src") || "").replace(/\.mp4$/, ".json"))
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => {
        steps = list;
        chips.innerHTML = "";
        list.forEach((s, k) => {
          const c = document.createElement("button");
          c.type = "button";
          c.dataset.step = k;
          c.textContent = s.label;
          c.title = s.say;
          chips.append(c);
        });
        paint();
      })
      .catch(() => {});
    paint();
  }

  function all() { document.querySelectorAll("video.tutorial").forEach(setUp); }
  window.kovaTutorials = all;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", all);
  else all();
})();
