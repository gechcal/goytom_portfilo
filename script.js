document.addEventListener("DOMContentLoaded", () => {
  const projectsCatalog = {
    ethiocalendar: {
      title: "EthioCalendar",
      badge: "App / Web Tool",
      badgeClass: "badge-app",
      group: "Apps & Interactive Tools",
      role: "Solo Developer — UI, calendar logic, and app packaging",
      problem: "Providing an accessible Ethiopian calendar tool with clear dates and app-style usability.",
      tech: "Visual Studio Code, Web / App Packaging",
      architecture: "Client-side date conversion engine, holiday lookup table, and responsive app shell.",
      highlights: "Ethiopian calendar dates, holidays, app-style workflow, live hosted version",
      summary:
        "Ethiopian calendar application built for date browsing, holiday reference, and convenient app-style use.",
      url: "https://gechcal.github.io/Ethio_calendar/",
      repoUrl: "https://github.com/gechcal/Ethio_calendar"
    },
    calculator: {
      title: "Calculator",
      badge: "App / Web Tool",
      badgeClass: "badge-app",
      group: "Apps & Interactive Tools",
      role: "Solo Developer — Calculation engine and app interface",
      problem: "Delivering quick, accurate mathematical calculations in a clean app layout.",
      tech: "Visual Studio Code, Web / App",
      architecture: "State-driven expression evaluator with keyboard/button input handling and clear display.",
      highlights: "Responsive calculation interface, quick math operations, app-ready layout",
      summary:
        "Calculation tool designed for fast, accurate arithmetic and everyday calculations in a clean app interface.",
      url: "https://gechcal.github.io/mathcalcula/",
      repoUrl: "https://github.com/gechcal/mathcalcula"
    },
    clock: {
      title: "Digital Clock",
      badge: "App / Web Tool",
      badgeClass: "badge-app",
      group: "Apps & Interactive Tools",
      role: "Solo Developer — Real-time clock display and layout",
      problem: "Displaying live time clearly and consistently across screen sizes.",
      tech: "Visual Studio Code, Web / App",
      architecture: "Interval-synchronized clock renderer with fluid typography across desktop and mobile.",
      highlights: "Live digital time display, responsive layout, clean app presentation",
      summary:
        "Digital clock application engineered to display real-time time clearly across desktop and mobile viewports.",
      url: "https://gechcal.github.io/DigitalClock/",
      repoUrl: "https://github.com/gechcal/DigitalClock"
    },
    neonracing: {
      title: "Neon Racing Game",
      badge: "Game / App",
      badgeClass: "badge-game",
      group: "Apps & Interactive Tools",
      role: "Game & App Developer — Gameplay loop, controls, and app build",
      problem: "Creating an engaging neon-styled racing game packaged as an interactive app.",
      tech: "Visual Studio Code, Interactive Game / App",
      architecture: "Frame-based game loop, collision/lane checks, speed scaling, and high-contrast canvas UI.",
      highlights: "High-contrast neon visuals, racing gameplay loop, app build",
      summary:
        "Fast-paced neon-themed racing game and interactive app focused on responsiveness and visual clarity.",
      url: "",
      repoUrl: "https://github.com/gechcal"
    },
    marketprice: {
      title: "Local Market Price Information System",
      badge: "System & Database",
      badgeClass: "badge-sys",
      group: "Systems, Games & Market Platforms",
      role: "System & Database Developer — Application modules and relational storage",
      problem: "Organizing and tracking local market price information reliably instead of scattered notes.",
      tech: "Java NetBeans, MySQL, Oracle, Visual Studio Code",
      architecture: "Layered Java NetBeans modules connected to normalized relational tables in MySQL and Oracle.",
      highlights: "Market price tracking, structured relational tables, Java NetBeans & SQL integration",
      summary:
        "Information system built to record, organize, and query local market price data using MySQL and Oracle databases alongside Java NetBeans.",
      url: "",
      repoUrl: "https://github.com/gechcal"
    },
    ludofriends: {
      title: "LudoFriends",
      badge: "Interactive Game",
      badgeClass: "badge-game",
      group: "Systems, Games & Market Platforms",
      role: "Developer — Game rules, turn flow, and interface design",
      problem: "Structuring turn-based Ludo gameplay rules and clear player state progression.",
      tech: "Visual Studio Code, Game Logic, Database",
      architecture: "Turn-state machine, dice/token rule validation, and persistent match/player records.",
      highlights: "Turn-based board mechanics, player flow, structured game state",
      summary:
        "Ludo game project focused on turn-based gameplay rules, board state management, and player interaction.",
      url: "",
      repoUrl: "https://github.com/gechcal"
    },
    habeshamoder: {
      title: "HabeshaModer Market",
      badge: "Market Platform",
      badgeClass: "badge-market",
      group: "Systems, Games & Market Platforms",
      role: "System Designer & Developer — Catalog structure and database support",
      problem: "Supporting modern and local market workflows with organized records and database storage.",
      tech: "Visual Studio Code, MySQL / Oracle, System Design",
      architecture: "Catalog & vendor schema, search/category workflows, and relational persistence.",
      highlights: "Market workflows, product/catalog organization, database support",
      summary:
        "Market platform designed for modern and local commercial needs with organized records and database-backed structure.",
      url: "",
      repoUrl: "https://github.com/gechcal"
    }
  };

  // Typewriter role cycling
  const roles = [
    "Information Systems Student",
    "App & Web Tool Builder",
    "Java NetBeans & SQL Developer",
    "Game & Market System Creator"
  ];
  const typedRoleEl = document.getElementById("typedRole");
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = true;

  function stepTypewriter() {
    const currentRole = roles[roleIndex];
    if (deleting) {
      charIndex--;
      typedRoleEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(stepTypewriter, 260);
        return;
      }
      setTimeout(stepTypewriter, 45);
    } else {
      charIndex++;
      typedRoleEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === currentRole.length) {
        deleting = true;
        setTimeout(stepTypewriter, 1700);
        return;
      }
      setTimeout(stepTypewriter, 75);
    }
  }
  setTimeout(stepTypewriter, 1800);

  // Mobile nav toggle
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Active nav highlight + header shadow + scroll progress bar + back-to-top
  const progressBar = document.createElement("div");
  progressBar.id = "scrollProgress";
  document.body.prepend(progressBar);

  const siteHeader = document.querySelector(".site-header");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sectionEls = navAnchors
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function handleScrollEffects() {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const percent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = `${percent}%`;

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollTop > 12);
    }
    if (backToTopBtn) {
      backToTopBtn.hidden = scrollTop < 380;
    }

    const currentPos = scrollTop + 140;
    let activeId = "";
    sectionEls.forEach((sec) => {
      if (sec.offsetTop <= currentPos) {
        activeId = sec.id;
      }
    });
    navAnchors.forEach((a) => {
      const targetId = a.getAttribute("href").slice(1);
      a.classList.toggle("active", targetId === activeId);
    });
  }

  window.addEventListener("scroll", handleScrollEffects, { passive: true });
  handleScrollEffects();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Cursor spotlight (desktop)
  const spotlight = document.getElementById("cursorSpotlight");
  if (spotlight && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (e) => {
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
      spotlight.style.opacity = "1";
    }, { passive: true });
    document.addEventListener("pointerleave", () => {
      spotlight.style.opacity = "0";
    });
  }

  // Subtle 3D tilt on cards
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // Animated metric counters
  document.querySelectorAll(".metric-item strong[data-count]").forEach((el) => {
    const target = Number(el.dataset.count) || 0;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 18));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = String(target);
        clearInterval(timer);
      } else {
        el.textContent = String(current);
      }
    }, 45);
  });

  // Scroll Reveal Observer
  const revealTargets = document.querySelectorAll(
    ".section-heading, .section-heading-row, .timeline-card, .skill-card, .project-card, .resume-card, .contact-info-card, .contact-form-card"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // Animated Skill Meter Bars
  const skillMeters = document.querySelectorAll(".meter span");
  skillMeters.forEach((bar) => {
    bar.dataset.targetWidth = bar.style.width;
    bar.style.width = "0%";
  });

  const skillsSection = document.getElementById("skills");
  if (skillsSection && "IntersectionObserver" in window) {
    const skillObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            skillMeters.forEach((bar, index) => {
              setTimeout(() => {
                bar.style.width = bar.dataset.targetWidth;
              }, index * 130);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    skillObserver.observe(skillsSection);
  } else {
    skillMeters.forEach((bar) => {
      bar.style.width = bar.dataset.targetWidth;
    });
  }

  // Project filtering & search + clear button
  const filterTabs = document.querySelectorAll(".filter-tab");
  const projectCards = document.querySelectorAll(".project-card");
  const searchBox = document.getElementById("projectSearch");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const noResultsMsg = document.getElementById("noResultsMsg");
  const groupAppsTitle = document.getElementById("groupAppsTitle");
  const groupSystemsTitle = document.getElementById("groupSystemsTitle");
  let selectedFilter = "all";

  function updateProjectVisibility() {
    const query = (searchBox.value || "").trim().toLowerCase();
    if (clearSearchBtn) {
      clearSearchBtn.hidden = query.length === 0;
    }

    let visibleApps = 0;
    let visibleSystems = 0;

    projectCards.forEach((card) => {
      const category = card.dataset.category;
      const content = card.textContent.toLowerCase();
      const categoryMatch = selectedFilter === "all" || category === selectedFilter;
      const searchMatch = !query || content.includes(query);
      const show = categoryMatch && searchMatch;

      card.classList.toggle("hidden", !show);
      if (show) {
        if (category === "apps") visibleApps++;
        if (category === "systems") visibleSystems++;
      }
    });

    groupAppsTitle.classList.toggle("hidden", visibleApps === 0);
    groupSystemsTitle.classList.toggle("hidden", visibleSystems === 0);
    noResultsMsg.hidden = (visibleApps + visibleSystems) > 0;
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectedFilter = tab.dataset.filter;
      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      updateProjectVisibility();
    });
  });

  searchBox.addEventListener("input", updateProjectVisibility);

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchBox.value = "";
      updateProjectVisibility();
      searchBox.focus();
    });
  }

  // Light-first theme toggle (default: light, click: dark)
  const themeToggle = document.getElementById("themeToggle");
  const THEME_STORAGE_KEY = "goytom-portfolio-theme";

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    document.body.classList.remove("light-mode");

    if (themeToggle) {
      themeToggle.textContent = isDark ? "Light" : "Dark";
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Ignore storage restrictions
    }
  }

  let initialTheme = "light";
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") {
      initialTheme = saved;
    }
  } catch {
    initialTheme = "light";
  }
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  // Modal logic with focus trap & return focus
  const detailModal = document.getElementById("detailModal");
  const modalPanel = detailModal.querySelector(".modal-panel");
  const modalClose = document.getElementById("modalClose");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalProblem = document.getElementById("modalProblem");
  const modalRole = document.getElementById("modalRole");
  const modalGroup = document.getElementById("modalGroup");
  const modalTech = document.getElementById("modalTech");
  const modalArchitecture = document.getElementById("modalArchitecture");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalLinks = document.getElementById("modalLinks");
  let lastFocusedTrigger = null;

  function getFocusableModalElements() {
    return Array.from(
      modalPanel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
  }

  function closeModal() {
    detailModal.hidden = true;
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.openModal;
      const item = projectsCatalog[key];
      if (!item) return;

      lastFocusedTrigger = btn;
      modalBadge.className = `badge-pill ${item.badgeClass}`;
      modalBadge.textContent = item.badge;
      modalTitle.textContent = item.title;
      modalSummary.textContent = item.summary;
      modalProblem.textContent = item.problem;
      modalRole.textContent = item.role;
      modalGroup.textContent = item.group;
      modalTech.textContent = item.tech;
      modalArchitecture.textContent = item.architecture;
      modalHighlights.textContent = item.highlights;

      modalLinks.innerHTML = "";
      if (item.url) {
        const externalBtn = document.createElement("a");
        externalBtn.href = item.url;
        externalBtn.target = "_blank";
        externalBtn.rel = "noopener noreferrer";
        externalBtn.className = "btn btn-primary";
        externalBtn.textContent = "Launch Live Project ↗";
        modalLinks.appendChild(externalBtn);
      }

      if (item.repoUrl) {
        const repoBtn = document.createElement("a");
        repoBtn.href = item.repoUrl;
        repoBtn.target = "_blank";
        repoBtn.rel = "noopener noreferrer";
        repoBtn.className = "btn btn-ghost";
        repoBtn.textContent = "View Repository ↗";
        modalLinks.appendChild(repoBtn);
      }

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "btn btn-ghost";
      closeBtn.textContent = "Close";
      closeBtn.addEventListener("click", closeModal);
      modalLinks.appendChild(closeBtn);

      detailModal.hidden = false;
      modalClose.focus();
    });
  });

  modalClose.addEventListener("click", closeModal);

  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!detailModal.hidden && e.key === "Tab") {
      const focusables = getFocusableModalElements();
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
      return;
    }

    if (e.key === "Escape") {
      if (!detailModal.hidden) {
        closeModal();
      } else if (document.activeElement === searchBox && searchBox.value) {
        searchBox.value = "";
        updateProjectVisibility();
      }
    } else if (
      e.key === "/" &&
      document.activeElement !== searchBox &&
      !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
    ) {
      e.preventDefault();
      searchBox.focus();
      searchBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  // Toast, copy intro, CV text & print
  const toastBar = document.getElementById("toastBar");
  let toastTimeout = null;

  function notify(msg) {
    toastBar.textContent = msg;
    toastBar.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBar.hidden = true;
    }, 3200);
  }

  const introBioText =
    "Hi, I'm goytomwerkey — a 3rd-year Information Systems student at the University of Gondar (Tewodros Campus) building web apps, app-converted tools, games, and database-driven systems using VS Code, Java NetBeans, MySQL, and Oracle. Telegram: @gech9461 | WhatsApp: 0976941333 | Phone: 0994616055 | GitHub: https://github.com/gechcal";

  const cvSummaryText = [
    "Name: goytomwerkey",
    "Education: 3rd-Year Information Systems Student, University of Gondar (Tewodros Campus)",
    "Tools & Databases: Visual Studio Code, Java NetBeans, MySQL, Oracle",
    "Apps & Games: EthioCalendar, Calculator, Digital Clock, Neon Racing Game",
    "Systems & Market: Local Market Price Information System, LudoFriends, HabeshaModer Market",
    "Telegram: @gech9461 (https://t.me/gech9461)",
    "WhatsApp: 0976941333 (https://wa.me/251976941333)",
    "Phone: 0994616055",
    "GitHub: https://github.com/gechcal"
  ].join("\n");

  async function copyTextWithNotice(text, notice) {
    try {
      await navigator.clipboard.writeText(text);
      notify(notice);
    } catch {
      notify("Could not copy automatically in this browser.");
    }
  }

  document.getElementById("copyIntroBtn").addEventListener("click", () => {
    copyTextWithNotice(introBioText, "Developer summary & contacts copied.");
  });

  document.getElementById("copyBioFooterBtn").addEventListener("click", () => {
    copyTextWithNotice(introBioText, "Developer summary & contacts copied.");
  });

  document.getElementById("copyCvTextBtn").addEventListener("click", () => {
    copyTextWithNotice(cvSummaryText, "CV summary copied to clipboard.");
  });

  document.getElementById("printCvBtn").addEventListener("click", () => {
    window.print();
  });

  // Contact form handler (Formspree/Web3Forms endpoint ready + WhatsApp/Telegram fallback)
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const contactVal = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();
    if (!name || !contactVal || !message) return;

    const endpoint = (contactForm.dataset.formEndpoint || "").trim();
    const formatted = `From: ${name} (${contactVal})\n\n${message}`;
    const waUrl = `https://wa.me/251976941333?text=${encodeURIComponent(formatted)}`;
    const tgUrl = "https://t.me/gech9461";

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({ name, contact: contactVal, message })
        });
        if (res.ok) {
          formFeedback.innerHTML =
            "Message sent directly! You can also reach out via " +
            `<a href="${waUrl}" target="_blank" rel="noopener noreferrer">WhatsApp (0976941333) ↗</a>` +
            " or " +
            `<a href="${tgUrl}" target="_blank" rel="noopener noreferrer">Telegram (@gech9461) ↗</a>.`;
          formFeedback.hidden = false;
          notify("Message delivered successfully.");
          contactForm.reset();
          return;
        }
      } catch {
        // Fall through to clipboard + direct chat fallback
      }
    }

    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // Ignore clipboard permission restrictions
    }

    formFeedback.innerHTML =
      "Message copied to clipboard! Send directly via " +
      `<a href="${waUrl}" target="_blank" rel="noopener noreferrer">WhatsApp (0976941333) ↗</a>` +
      " or " +
      `<a href="${tgUrl}" target="_blank" rel="noopener noreferrer">Telegram (@gech9461) ↗</a>` +
      " (paste message in Telegram).";
    formFeedback.hidden = false;
    notify("Inquiry message copied. Choose WhatsApp or Telegram to send.");
  });

  contactForm.addEventListener("reset", () => {
    formFeedback.hidden = true;
    formFeedback.textContent = "";
  });
});
