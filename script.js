const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");
const navLinks = document.querySelectorAll(".nav-links a, .nav-right a");
const revealItems = document.querySelectorAll(".reveal");
const heroForm = document.querySelector(".hero-form");
const formStatus = document.querySelector(".form-status");
const floatingAssets = document.querySelector(".floating-assets");
const floatingLeverage = document.querySelector(".floating-leverage");
const propDealsStage = document.querySelector("[data-prop-deals-stage]");
const propDealPrev = document.querySelector('[data-prop-deal-slot="prev"]');
const propDealActive = document.querySelector('[data-prop-deal-slot="active"]');
const propDealNext = document.querySelector('[data-prop-deal-slot="next"]');
const propDealButtons = document.querySelectorAll("[data-prop-deals-dir]");
const macroTabs = document.querySelectorAll("[data-macro-tab]");
const macroPanels = document.querySelectorAll("[data-macro-panel]");

if (menuToggle && navPanel) {
  const toggleMenu = (shouldOpen) => {
    const isOpen = typeof shouldOpen === "boolean" ? shouldOpen : !navPanel.classList.contains("is-open");
    navPanel.classList.toggle("is-open", isOpen);
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  };

  menuToggle.addEventListener("click", () => toggleMenu());

  navLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false));
  });

  document.addEventListener("click", (event) => {
    if (!navPanel.contains(event.target) && !menuToggle.contains(event.target)) {
      toggleMenu(false);
    }
  });
}

if (revealItems.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
    revealObserver.observe(item);
  });
}

if (heroForm && formStatus) {
  heroForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailInput = heroForm.querySelector('input[type="email"]');

    if (!emailInput || !emailInput.value.trim()) {
      formStatus.textContent = "Please enter your email to continue.";
      return;
    }

    formStatus.textContent = "Thanks. Your request has been captured for premium trading insights.";
    heroForm.reset();
  });
}

if (
  typeof window.gsap !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  if (floatingAssets) {
    window.gsap.to(floatingAssets, {
      y: 16,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }

  if (floatingLeverage) {
    window.gsap.to(floatingLeverage, {
      y: -14,
      duration: 2.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 0.2,
    });
  }
}

if (propDealsStage && propDealPrev && propDealActive && propDealNext) {
  const propDeals = [
    {
      firm: "Take Profit Trader",
      badge: "TP",
      badgeClass: "mini-profit",
      offer: "40% Off",
      description: "All accounts and no activation fee.",
      code: "PW",
    },
    {
      firm: "Lucid Trading",
      badge: "L",
      badgeClass: "mini-lucid",
      offer: "40% Off",
      description: "Big savings inside: 40% Off of all Lucid accounts.",
      code: "PW",
    },
    {
      firm: "FundedNext Futures",
      badge: "FN",
      badgeClass: "logo-fundednext",
      offer: "40% Off",
      description: "40% off for 100K legacy and rapid accounts.",
      code: "PW",
    },
    {
      firm: "Apex Trader Funding",
      badge: "A",
      badgeClass: "mini-apex",
      offer: "90% Off",
      description: "Deep discount on evaluation access for active futures traders.",
      code: "PW",
    },
    {
      firm: "Tradeify",
      badge: "T",
      badgeClass: "mini-tradeify",
      offer: "40% Off",
      description: "Active challenge discount for traders focused on futures execution.",
      code: "PW",
    },
  ];

  let activeIndex = 1;
  let propDealsTimer;

  const mutedTemplate = (deal) => `
    <div class="prop-deal-brand">
      <span class="prop-table-logo ${deal.badgeClass}">${deal.badge}</span>
      <strong>${deal.firm}</strong>
    </div>
    <div class="prop-deal-offer">${deal.offer}</div>
    <p>${deal.description}</p>
    <span class="prop-deal-code">Copy Code: ${deal.code}</span>
    <a href="prop-firm.html" target="_blank" rel="noopener">Get Deal</a>
  `;

  const featuredTemplate = (deal) => `
    <div class="prop-deal-spark" aria-hidden="true">&#10022;</div>
    <div class="prop-deal-feature-grid">
      <div class="prop-deal-feature-brand">
        <span class="prop-table-logo ${deal.badgeClass}">${deal.badge}</span>
        <strong>${deal.firm}</strong>
        <div class="prop-table-rating">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
      </div>
      <div class="prop-deal-feature-copy">
        <h3>${deal.offer}</h3>
        <p>${deal.description}</p>
        <span class="prop-deal-code">Copy Code: ${deal.code}</span>
        <a href="prop-firm.html" target="_blank" rel="noopener">Get Deal</a>
      </div>
    </div>
  `;

  const renderPropDeals = () => {
    const prevIndex = (activeIndex - 1 + propDeals.length) % propDeals.length;
    const nextIndex = (activeIndex + 1) % propDeals.length;

    propDealPrev.innerHTML = mutedTemplate(propDeals[prevIndex]);
    propDealActive.innerHTML = featuredTemplate(propDeals[activeIndex]);
    propDealNext.innerHTML = mutedTemplate(propDeals[nextIndex]);
  };

  const stepPropDeals = (direction = 1) => {
    if (typeof window.gsap !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const cards = [propDealPrev, propDealActive, propDealNext];

      window.gsap.to(cards, {
        opacity: 0,
        y: 10,
        scale: 0.992,
        duration: 0.22,
        ease: "power2.inOut",
        stagger: 0.04,
        onComplete: () => {
          activeIndex = (activeIndex + direction + propDeals.length) % propDeals.length;
          renderPropDeals();

          window.gsap.fromTo(
            cards,
            { opacity: 0, y: -10, scale: 0.992 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.46,
              ease: "power3.out",
              stagger: 0.05,
            }
          );
        },
      });
      return;
    }

    propDealsStage.classList.add("is-animating");
    window.setTimeout(() => {
      activeIndex = (activeIndex + direction + propDeals.length) % propDeals.length;
      renderPropDeals();
      propDealsStage.classList.remove("is-animating");
    }, 220);
  };

  const startPropDealsAuto = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    propDealsTimer = window.setInterval(() => {
      stepPropDeals(1);
    }, 4600);
  };

  const resetPropDealsAuto = () => {
    if (propDealsTimer) {
      window.clearInterval(propDealsTimer);
    }
    startPropDealsAuto();
  };

  propDealButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.getAttribute("data-prop-deals-dir") === "prev" ? -1 : 1;
      stepPropDeals(direction);
      resetPropDealsAuto();
    });
  });

  renderPropDeals();
  startPropDealsAuto();
}

if (macroTabs.length > 0 && macroPanels.length > 0) {
  const setMacroPanel = (panelId) => {
    macroTabs.forEach((tab) => {
      const isActive = tab.getAttribute("data-macro-tab") === panelId;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    macroPanels.forEach((panel) => {
      const isActive = panel.getAttribute("data-macro-panel") === panelId;
      panel.classList.toggle("is-active", isActive);

      if (isActive) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "");
      }
    });
  };

  macroTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setMacroPanel(tab.getAttribute("data-macro-tab"));
    });
  });
}
