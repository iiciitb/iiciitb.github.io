/* Homepage-only interaction for the expandable "What IIC Does" panels. */
(() => {
  "use strict";

  const panelHost = document.getElementById("what-panels");
  if (!panelHost) return;

  const panels = Array.from(panelHost.querySelectorAll(".what-panel"));
  if (!panels.length) return;

  function activate(selected) {
    panels.forEach(panel => {
      const active = panel === selected;
      panel.classList.toggle("is-active", active);
      panel.setAttribute("aria-expanded", String(active));
    });
  }

  panels.forEach(panel => {
    panel.addEventListener("mouseenter", () => {
      if (window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)").matches) {
        activate(panel);
      }
    });

    panel.addEventListener("focusin", () => activate(panel));

    panel.addEventListener("click", event => {
      if (event.target.closest("a")) return;
      activate(panel);
    });

    panel.addEventListener("keydown", event => {
      if (event.target !== panel) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate(panel);
      }
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        const next = panels[(panels.indexOf(panel) + 1) % panels.length];
        next.focus();
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        const previous = panels[(panels.indexOf(panel) - 1 + panels.length) % panels.length];
        previous.focus();
      }
    });
  });

  activate(panels[0]);
})();
