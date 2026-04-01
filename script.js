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
  const engineerToggle = document.getElementById("engineerToggle");
  const blueprintToggle = document.getElementById("blueprintToggle");
  const brandToggle = document.getElementById("brandToggle");
  const rotatingText = document.getElementById("rotatingText");
  const toast = document.getElementById("toast");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const getStorage = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const setStorage = (key, value) => {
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
    }, 2500);
  };

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    setStorage(STORAGE_KEYS.theme, theme);
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      themeToggle.setAttribute("title", theme === "dark" ? "Light mode" : "Dark mode");
    }
  };

  const applyBlueprint = (isOn) => {
    root.setAttribute("data-blueprint", String(isOn));
    setStorage(STORAGE_KEYS.blueprint, String(isOn));
    if (blueprintToggle) blueprintToggle.setAttribute("aria-pressed", String(isOn));
  };

  const applyEngineer = (isOn) => {
    body.setAttribute("data-engineer", String(isOn));
    setStorage(STORAGE_KEYS.engineer, String(isOn));
    if (engineerToggle) engineerToggle.setAttribute("aria-pressed", String(isOn));
  };

  const storedTheme = getStorage(STORAGE_KEYS.theme);
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  applyTheme(storedTheme || (prefersLight ? "light" : "dark"));

  applyBlueprint(getStorage(STORAGE_KEYS.blueprint) === "true");
  applyEngineer(getStorage(STORAGE_KEYS.engineer) === "true");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(currentTheme === "dark" ? "light" : "dark");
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
    brandToggle.addEventListener("dblclick", (event) => {
      event.preventDefault();
      const next = root.getAttribute("data-blueprint") !== "true";
      applyBlueprint(next);
      showToast(next ? "Blueprint mode enabled." : "Blueprint mode disabled.");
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
    if (event.key.toLowerCase() === "b") {
      const next = root.getAttribute("data-blueprint") !== "true";
      applyBlueprint(next);
      showToast(next ? "Blueprint mode enabled." : "Blueprint mode disabled.");
    }
    if (event.key.toLowerCase() === "e") {
      const next = body.getAttribute("data-engineer") !== "true";
      applyEngineer(next);
      showToast(next ? "Engineer mode enabled." : "Engineer mode disabled.");
    }
  });

  const rotatingLines = [
    "Solving practical problems.",
    "Building skills.",
    "Learning fast.",
    "Technical mindset. Calm execution."
  ];

  if (rotatingText && rotatingLines.length > 1 && !reduceMotion) {
    let lineIndex = 0;
    window.setInterval(() => {
      rotatingText.classList.add("swapping");
      window.setTimeout(() => {
        lineIndex = (lineIndex + 1) % rotatingLines.length;
        rotatingText.textContent = rotatingLines[lineIndex];
        rotatingText.classList.remove("swapping");
      }, 180);
    }, 3200);
  }

  document.querySelectorAll("a[href^='#']:not([href='#'])").forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      const navOffset = 90;
      const y = target.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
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

  const updateActiveNav = () => {
    if (!sections.length) return;
    const marker = window.scrollY + window.innerHeight * 0.34;
    let activeId = sections[0].id;

    sections.forEach((section) => {
      if (marker >= section.offsetTop - 120) {
        activeId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const linkId = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", linkId === activeId);
    });
  };

  const timeline = document.getElementById("timeline");
  const updateTimelineProgress = () => {
    if (!timeline) return;
    const rect = timeline.getBoundingClientRect();
    const viewportHeight = window.innerHeight || 1;
    const total = rect.height + viewportHeight * 0.28;
    const rawProgress = (viewportHeight * 0.82 - rect.top) / total;
    const clamped = Math.max(0, Math.min(1, rawProgress));
    timeline.style.setProperty("--timeline-progress", clamped.toFixed(3));
  };

  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  revealElements.forEach((element, index) => {
    element.style.setProperty("--stagger", `${(index % 5) * 60}ms`);
  });

  if (reduceMotion) {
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
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const bars = Array.from(document.querySelectorAll(".bar-fill"));
  let barsAnimated = false;

  const animateValue = (element, target) => {
    if (!element) return;
    if (reduceMotion) {
      element.textContent = `${target}%`;
      return;
    }
    const duration = 760;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.round(target * progress);
      element.textContent = `${value}%`;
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
      const row = bar.closest(".skill-bar");
      const valueElement = row?.querySelector(".bar-value");
      window.setTimeout(() => {
        bar.style.width = `${level}%`;
        animateValue(valueElement, level);
      }, index * 90);
    });
  };

  const skillsSection = document.getElementById("skills");
  if (skillsSection) {
    if (reduceMotion) {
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

  const yearElement = document.getElementById("yearNow");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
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
