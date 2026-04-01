(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "mel_theme",
    blueprint: "mel_blueprint",
    engineer: "mel_engineer"
  };

  const root = document.documentElement;
  const body = document.body;

  const themeToggle = document.getElementById("themeToggle");
  const themeGlyph = document.getElementById("themeGlyph");
  const blueprintToggle = document.getElementById("blueprintToggle");
  const engineerToggle = document.getElementById("engineerToggle");
  const brandToggle = document.getElementById("brandToggle");
  const rotatingText = document.getElementById("rotatingText");
  const toast = document.getElementById("toast");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const safeGet = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const safeSet = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      return;
    }
  };

  let toastTimer = null;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  };

  const updateThemeUI = (theme) => {
    if (!themeToggle) return;
    const isDark = theme === "dark";
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    themeToggle.setAttribute("title", isDark ? "Light mode" : "Dark mode");
    if (themeGlyph) {
      themeGlyph.textContent = isDark ? "D" : "L";
    }
  };

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    safeSet(STORAGE_KEYS.theme, theme);
    updateThemeUI(theme);
  };

  const applyBlueprint = (enabled) => {
    root.setAttribute("data-blueprint", String(enabled));
    safeSet(STORAGE_KEYS.blueprint, String(enabled));
    if (blueprintToggle) blueprintToggle.setAttribute("aria-pressed", String(enabled));
  };

  const applyEngineer = (enabled) => {
    body.setAttribute("data-engineer", String(enabled));
    safeSet(STORAGE_KEYS.engineer, String(enabled));
    if (engineerToggle) engineerToggle.setAttribute("aria-pressed", String(enabled));
  };

  const storedTheme = safeGet(STORAGE_KEYS.theme);
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  applyTheme(storedTheme || (prefersLight ? "light" : "dark"));

  applyBlueprint(safeGet(STORAGE_KEYS.blueprint) === "true");
  applyEngineer(safeGet(STORAGE_KEYS.engineer) === "true");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  if (blueprintToggle) {
    blueprintToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-blueprint") !== "true";
      applyBlueprint(next);
      showToast(next ? "Blueprint mode enabled." : "Blueprint mode disabled.");
    });
  }

  if (engineerToggle) {
    engineerToggle.addEventListener("click", () => {
      const next = body.getAttribute("data-engineer") !== "true";
      applyEngineer(next);
      showToast(next ? "Engineer mode enabled." : "Engineer mode disabled.");
    });
  }

  if (brandToggle) {
    let clickCount = 0;
    let clickTimer = null;

    brandToggle.addEventListener("click", (event) => {
      event.preventDefault();
      clickCount += 1;
      window.clearTimeout(clickTimer);

      if (clickCount >= 3) {
        clickCount = 0;
        const next = root.getAttribute("data-blueprint") !== "true";
        applyBlueprint(next);
        showToast(next ? "Blueprint mode enabled." : "Blueprint mode disabled.");
        return;
      }

      clickTimer = window.setTimeout(() => {
        clickCount = 0;
        const hero = document.getElementById("hero");
        if (!hero) return;
        const top = hero.getBoundingClientRect().top + window.scrollY - 86;
        window.scrollTo({ top, behavior: "smooth" });
      }, 220);
    });
  }

  const isTypingTarget = (target) => {
    if (!(target instanceof HTMLElement)) return false;
    return (
      target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.tagName === "SELECT" ||
      target.isContentEditable
    );
  };

  window.addEventListener("keydown", (event) => {
    if (isTypingTarget(event.target)) return;
    const key = event.key.toLowerCase();

    if (key === "b") {
      const next = root.getAttribute("data-blueprint") !== "true";
      applyBlueprint(next);
      showToast(next ? "Blueprint mode enabled." : "Blueprint mode disabled.");
    }

    if (key === "e") {
      const next = body.getAttribute("data-engineer") !== "true";
      applyEngineer(next);
      showToast(next ? "Engineer mode enabled." : "Engineer mode disabled.");
    }
  });

  const rotatorLines = [
    "Solving practical problems.",
    "Building skills.",
    "Learning fast.",
    "Technical mindset. Calm execution."
  ];

  if (rotatingText && rotatorLines.length > 1 && !prefersReducedMotion) {
    let index = 0;
    window.setInterval(() => {
      rotatingText.classList.add("swapping");
      window.setTimeout(() => {
        index = (index + 1) % rotatorLines.length;
        rotatingText.textContent = rotatorLines[index];
        rotatingText.classList.remove("swapping");
      }, 180);
    }, 3200);
  }

  document.querySelectorAll("a[href^='#']:not([href='#'])").forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      if (anchor.id === "brandToggle") return;
      const targetId = anchor.getAttribute("href");
      if (!targetId) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      const offset = 92;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Replace this placeholder with your real contact detail.");
    });
  });

  document.querySelectorAll("[data-download-placeholder]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Add your CV PDF file or URL to enable downloading.");
    });
  });

  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => link.getAttribute("href"))
    .filter((href) => Boolean(href && href.startsWith("#")))
    .map((href) => document.querySelector(href))
    .filter((section) => section instanceof HTMLElement);

  const setActiveLink = (activeId) => {
    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      const isActive = targetId === activeId;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateActiveNav = () => {
    if (!sections.length) return;
    const marker = window.scrollY + window.innerHeight * 0.35;
    let activeId = sections[0].id;

    sections.forEach((section) => {
      if (marker >= section.offsetTop - 120) {
        activeId = section.id;
      }
    });

    setActiveLink(activeId);
  };

  const timeline = document.getElementById("timeline");
  const updateTimelineProgress = () => {
    if (!timeline) return;
    const rect = timeline.getBoundingClientRect();
    const viewportHeight = window.innerHeight || 1;
    const total = rect.height + viewportHeight * 0.28;
    const progress = (viewportHeight * 0.82 - rect.top) / total;
    const clamped = Math.max(0, Math.min(1, progress));
    timeline.style.setProperty("--timeline-progress", clamped.toFixed(3));
  };

  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  revealElements.forEach((element, index) => {
    element.style.setProperty("--stagger", `${(index % 6) * 60}ms`);
  });

  if (prefersReducedMotion) {
    revealElements.forEach((element) => element.classList.add("in-view"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const bars = Array.from(document.querySelectorAll(".bar-fill"));
  let barsAnimated = false;

  const animateValue = (element, target) => {
    if (!element) return;
    if (prefersReducedMotion) {
      element.textContent = `${target}%`;
      return;
    }
    const duration = 760;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      element.textContent = `${Math.round(target * progress)}%`;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  const animateBars = () => {
    if (barsAnimated) return;
    barsAnimated = true;

    bars.forEach((bar, index) => {
      const level = Number(bar.dataset.level || 0);
      const value = bar.closest(".skill-bar")?.querySelector(".bar-value");
      window.setTimeout(() => {
        bar.style.width = `${level}%`;
        animateValue(value, level);
      }, index * 90);
    });
  };

  const skillsSection = document.getElementById("skills");
  if (skillsSection) {
    if (prefersReducedMotion) {
      animateBars();
    } else {
      const skillsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateBars();
              skillsObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 }
      );
      skillsObserver.observe(skillsSection);
    }
  }

  const yearNow = document.getElementById("yearNow");
  if (yearNow) {
    yearNow.textContent = String(new Date().getFullYear());
  }

  let ticking = false;
  const onScrollOrResize = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateActiveNav();
      updateTimelineProgress();
      ticking = false;
    });
  };

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize);

  updateActiveNav();
  updateTimelineProgress();
})();
