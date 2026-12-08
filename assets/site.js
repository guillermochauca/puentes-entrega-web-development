/* Progressive enhancement: HTML starts with readable links and open panels. */
function initNavigation() {
  const menu = document.querySelector("#primary-nav");
  const button = document.querySelector("#menu-toggle");
  if (!menu || !button) return;

  const desktop = window.matchMedia("(min-width: 66em)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const icon = button.querySelector(".menu-icon");
  const label = button.querySelector(".menu-label");
  let motion = null;

  function setOpen(requested, animate = false) {
    const small = !desktop.matches;
    const open = small && requested;
    if (motion) motion.cancel();
    motion = null;
    button.hidden = !small;
    button.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Close" : "Menu";
    icon.textContent = open ? "×" : "☰";
    menu.classList.toggle("is-open", open);
    menu.inert = small && !open;
    const closing = small && !open;
    if (small && animate && !reducedMotion.matches && menu.animate) {
      menu.hidden = false;
      const frames = [
        { opacity: 0, transform: "translateY(-.4rem)" },
        { opacity: 1, transform: "translateY(0)" },
      ];
      motion = menu.animate(open ? frames : frames.reverse(), {
        duration: 150,
        easing: "ease-out",
      });
      motion.onfinish = () => {
        menu.hidden = closing;
        motion = null;
      };
    } else {
      menu.hidden = closing;
    }
  }

  button.addEventListener("click", () =>
    setOpen(button.getAttribute("aria-expanded") !== "true", true),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      button.focus();
      setOpen(false, true);
    }
  });
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a") && !desktop.matches) setOpen(false);
  });
  desktop.addEventListener("change", () => {
    const wasInMenu = menu.contains(document.activeElement);
    const wasButton = document.activeElement === button;
    setOpen(false);
    if (!desktop.matches && wasInMenu) button.focus();
    if (desktop.matches && wasButton)
      menu.querySelector("[aria-current]")?.focus();
  });
  window.addEventListener("pageshow", () => setOpen(false));
  setOpen(false);
}

function initProgramPanels() {
  const buttons = document.querySelectorAll(".panel-toggle");
  function sync(button, panel, open) {
    panel.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.querySelector(".panel-icon").textContent = open ? "−" : "+";
  }
  function followFragment() {
    for (const button of buttons) {
      if (location.hash === "#" + button.closest("article").id) {
        sync(
          button,
          document.getElementById(button.getAttribute("aria-controls")),
          true,
        );
      }
    }
  }
  for (const button of buttons) {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel) continue;
    button.addEventListener("click", () => sync(button, panel, panel.hidden));
    sync(button, panel, false);
    button.parentElement.querySelector(".panel-static").hidden = true;
    button.hidden = false;
  }
  followFragment();
  window.addEventListener("hashchange", followFragment);
}

function initDemoForm() {
  const form = document.getElementById("interest-form");
  if (!form) return;
  const status = document.getElementById("form-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    status.textContent =
      "Demo complete. The fields have been cleared. Nothing was sent or saved.";
  });
  form.addEventListener("input", () => {
    status.textContent = "";
  });
  window.addEventListener("pagehide", () => {
    form.reset();
    status.textContent = "";
  });
  for (const control of form.querySelectorAll(
    'fieldset, button[type="submit"]',
  ))
    control.disabled = false;
}

initNavigation();
initProgramPanels();
initDemoForm();
