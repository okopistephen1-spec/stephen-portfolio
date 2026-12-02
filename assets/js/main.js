/* ==========================================================================
   Stephen — Developer Portfolio
   Vanilla JavaScript: navigation, scroll UI, reveals, clipboard.
   ========================================================================== */
(() => {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = window.matchMedia("(min-width: 961px)");

  /* ----------------------------------------------------------------------
     Current year
     ---------------------------------------------------------------------- */
  const year = new Date().getFullYear();
  $$("[data-year]").forEach((el) => {
    el.textContent = String(year);
  });

  /* ----------------------------------------------------------------------
     Profile photograph + graceful fallback
     ---------------------------------------------------------------------- */
  const portrait = $(".profile__portrait");
  const profilePhoto = $(".profile__photo");

  if (portrait && profilePhoto) {
    const showPhoto = () => portrait.classList.add("has-photo");
    const showFallback = () => {
      portrait.classList.remove("has-photo");
      profilePhoto.classList.add("is-missing");
    };

    profilePhoto.addEventListener("load", showPhoto);
    profilePhoto.addEventListener("error", showFallback);

    // A cached image can finish before these listeners are attached.
    if (profilePhoto.complete) {
      if (profilePhoto.naturalWidth > 0) {
        showPhoto();
      } else {
        showFallback();
      }
    }
  }

  /* ----------------------------------------------------------------------
     Header state + scroll progress
     ---------------------------------------------------------------------- */
  const header = $("[data-header]");
  const progress = $("[data-progress]");
  let scrollQueued = false;

  const updateScrollUI = () => {
    const y = window.scrollY || document.documentElement.scrollTop;

    if (header) {
      header.classList.toggle("is-scrolled", y > 16);
    }

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    }

    scrollQueued = false;
  };

  const queueScrollUI = () => {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  };

  window.addEventListener("scroll", queueScrollUI, { passive: true });
  window.addEventListener("resize", queueScrollUI, { passive: true });
  updateScrollUI();

  /* ----------------------------------------------------------------------
     Mobile menu
     ---------------------------------------------------------------------- */
  const menuToggle = $("[data-menu-toggle]");
  const menu = $("[data-menu]");
  const main = $("#main");
  const footer = $(".footer");
  let menuOpen = false;

  const setMenu = (open, returnFocus = true) => {
    if (!menuToggle || !menu) return;

    menuOpen = open;
    document.body.classList.toggle("menu-open", open);
    menu.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.setAttribute("aria-hidden", String(!open));

    if (open) {
      menu.removeAttribute("inert");
      if (main) main.setAttribute("inert", "");
      if (footer) footer.setAttribute("inert", "");

      // Focus the dialog itself so the first link is reached with Tab,
      // rather than painting a focus ring on it for pointer users.
      menu.focus({ preventScroll: true });
    } else {
      menu.setAttribute("inert", "");
      if (main) main.removeAttribute("inert");
      if (footer) footer.removeAttribute("inert");
      if (returnFocus) menuToggle.focus({ preventScroll: true });
    }
  };

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => setMenu(!menuOpen));

    $$("a[href^='#']", menu).forEach((link) => {
      link.addEventListener("click", () => {
        const target = document.querySelector(link.getAttribute("href"));
        setMenu(false, false);

        if (target) {
          target.setAttribute("tabindex", "-1");
          window.setTimeout(() => target.focus({ preventScroll: true }), 0);
        }
      });
    });

    // Close the menu when an external link inside it is used.
    $$("a", menu).forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (!href.startsWith("#")) {
        link.addEventListener("click", () => setMenu(false, false));
      }
    });

    // The brand sits above the overlay, so close the menu before jumping home.
    const headerBrand = $(".site-header .brand");
    if (headerBrand) {
      headerBrand.addEventListener("click", () => {
        if (menuOpen) setMenu(false, false);
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenu(false);
      }
    });

    const closeOnDesktop = (event) => {
      if (event.matches && menuOpen) setMenu(false, false);
    };

    if (typeof desktop.addEventListener === "function") {
      desktop.addEventListener("change", closeOnDesktop);
    } else if (typeof desktop.addListener === "function") {
      desktop.addListener(closeOnDesktop);
    }
  }

  /* ----------------------------------------------------------------------
     Scroll reveals
     ---------------------------------------------------------------------- */
  const revealItems = $$(".reveal");

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ----------------------------------------------------------------------
     Active section in the desktop navigation
     ---------------------------------------------------------------------- */
  const navLinks = $$(".nav__link");
  const sections = $$("main section[id]");

  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const hash = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === hash);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => spy.observe(section));
  }

  /* ----------------------------------------------------------------------
     Toast + clipboard
     ---------------------------------------------------------------------- */
  const toast = $("[data-toast]");
  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  };

  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* Fall through to the legacy method. */
    }

    try {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.top = "-9999px";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      return copied;
    } catch (error) {
      return false;
    }
  };

  $$("[data-copy-email]").forEach((button) => {
    button.addEventListener("click", async () => {
      const email = button.getAttribute("data-copy-email");
      const label = button.querySelector("span");
      const original = label ? label.textContent : "";
      const copied = await copyText(email);

      showToast(copied ? "Email copied to clipboard" : `Email: ${email}`);

      if (label && copied) {
        label.textContent = "Copied";
        window.setTimeout(() => {
          label.textContent = original;
        }, 2000);
      }
    });
  });

  /* ----------------------------------------------------------------------
     Placeholder project links
     ---------------------------------------------------------------------- */
  $$("a[data-placeholder]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Project link coming soon.");
    });
  });

  /* ----------------------------------------------------------------------
     Soft light that follows the pointer in the hero (desktop only)
     ---------------------------------------------------------------------- */
  const hero = $(".hero");
  const heroGlow = $(".hero__glow");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (hero && heroGlow && canHover && !reduceMotion.matches) {
    let glowFrame;

    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();

      window.cancelAnimationFrame(glowFrame);
      glowFrame = window.requestAnimationFrame(() => {
        hero.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        hero.style.setProperty("--my", `${event.clientY - rect.top}px`);
        heroGlow.classList.add("is-active");
      });
    });

    hero.addEventListener("pointerleave", () => {
      heroGlow.classList.remove("is-active");
    });
  }
})();
