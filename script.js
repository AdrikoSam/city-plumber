(function () {
  // Set current year in footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Hero full-bleed background carousel
  const heroSection = document.getElementById("heroCarousel");
  const heroSlides = document.querySelectorAll(".hero-slide");
  const heroDots = document.querySelectorAll(".hero-dot");
  const heroPrev = document.getElementById("heroPrev");
  const heroNext = document.getElementById("heroNext");
  const heroLabel = document.getElementById("heroSlideLabel");

  if (heroSlides.length > 0) {
    let activeSlide = 0;
    let autoplayTimer = null;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function goToSlide(index) {
      activeSlide = (index + heroSlides.length) % heroSlides.length;

      heroSlides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === activeSlide);
      });

      heroDots.forEach((dot, i) => {
        const isCurrent = i === activeSlide;
        dot.classList.toggle("is-active", isCurrent);
        dot.setAttribute("aria-selected", String(isCurrent));
      });

      if (heroLabel) {
        const caption = heroSlides[activeSlide].getAttribute("data-caption") || "";
        heroLabel.textContent = caption;
      }
    }

    function startAutoplay() {
      if (prefersReducedMotion) return;
      stopAutoplay();
      autoplayTimer = setInterval(() => {
        goToSlide(activeSlide + 1);
      }, 2000);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    if (heroPrev) {
      heroPrev.addEventListener("click", () => {
        goToSlide(activeSlide - 1);
        startAutoplay();
      });
    }

    if (heroNext) {
      heroNext.addEventListener("click", () => {
        goToSlide(activeSlide + 1);
        startAutoplay();
      });
    }

    heroDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.getAttribute("data-slide"));
        if (!Number.isNaN(idx)) {
          goToSlide(idx);
          startAutoplay();
        }
      });
    });

    if (heroSection) {
      heroSection.addEventListener("mouseenter", stopAutoplay);
      heroSection.addEventListener("mouseleave", startAutoplay);
      heroSection.addEventListener("focusin", stopAutoplay);
      heroSection.addEventListener("focusout", startAutoplay);
    }

    goToSlide(0);
    startAutoplay();
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  // Category filter tabs for the 12 services
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      serviceCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Copy-to-clipboard with toast notification
  const toast = document.getElementById("toast");
  let toastTimeout = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  document.querySelectorAll(".copy-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const number = button.getAttribute("data-copy");
      if (!number) return;

      try {
        await navigator.clipboard.writeText(number);
        showToast("Copied " + number + " to clipboard!");
      } catch {
        // Fallback for file:// or restricted browsers
        const tempInput = document.createElement("input");
        tempInput.value = number;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast("Copied " + number + "!");
      }
    });
  });

  // Quick WhatsApp job message builder
  const whatsappForm = document.getElementById("whatsappForm");
  if (whatsappForm) {
    whatsappForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = (document.getElementById("clientName")?.value || "").trim();
      const service = document.getElementById("serviceSelect")?.value || "Plumbing Service";
      const targetLine = document.getElementById("targetLine")?.value || "256785103939";
      const area = (document.getElementById("clientArea")?.value || "").trim();
      const details = (document.getElementById("jobDetails")?.value || "").trim();

      const lines = [
        "Hello OJ The City Plumber,",
        name ? "My name is " + name + "." : null,
        "Service needed: " + service,
        area ? "Location in Kampala: " + area : null,
        details ? "Details: " + details : null
      ].filter(Boolean);

      const encodedText = encodeURIComponent(lines.join("\n"));
      const waUrl = "https://wa.me/" + targetLine + "?text=" + encodedText;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }
})();

