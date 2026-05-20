/**
 * Portfolio — Main JavaScript
 * Minimal vanilla JS: mobile nav, form validation, animations.
 */

/* =========================================================
   Mobile Navigation Toggle
   ========================================================= */
(function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    // Update icon: show X when open, hamburger when closed
    toggle.querySelector(".icon-menu").hidden = isOpen;
    toggle.querySelector(".icon-close").hidden = !isOpen;
  });

  // Close nav when a link is clicked (single-page navigation)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector(".icon-menu").hidden = false;
      toggle.querySelector(".icon-close").hidden = true;
    });
  });

  // Close nav when clicking outside
  document.addEventListener("click", (e) => {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector(".icon-menu").hidden = false;
      toggle.querySelector(".icon-close").hidden = true;
    }
  });
})();

/* =========================================================
   Contact Form Validation
   ========================================================= */
(function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const statusEl = document.getElementById("form-status");

  /**
   * Validate a single field and toggle its error message.
   * @param {HTMLInputElement|HTMLTextAreaElement} field
   * @returns {boolean}
   */
  function validateField(field) {
    const errorEl = document.getElementById(field.id + "-error");
    let message = "";

    if (field.validity.valueMissing) {
      message = "This field is required.";
    } else if (field.validity.typeMismatch && field.type === "email") {
      message = "Please enter a valid email address.";
    } else if (field.validity.tooShort) {
      message = `Minimum ${field.minLength} characters required.`;
    }

    if (message) {
      field.setAttribute("aria-invalid", "true");
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add("visible");
      }
      return false;
    }

    field.setAttribute("aria-invalid", "false");
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.remove("visible");
    }
    return true;
  }

  // Live validation on blur
  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fields = form.querySelectorAll("input[required], textarea[required]");
    let isValid = true;

    fields.forEach((field) => {
      if (!validateField(field)) isValid = false;
    });

    if (!isValid) {
      // Move focus to the first invalid field for accessibility
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Simulate form submission (no real backend for static site)
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";

      if (statusEl) {
        statusEl.className = "form-status success";
        statusEl.textContent =
          "Message sent! I'll get back to you within 24 hours.";
        statusEl.setAttribute("role", "status");
        statusEl.setAttribute("aria-live", "polite");
        statusEl.focus();
      }
    }, 1000);
  });
})();

/* =========================================================
   Scroll-triggered Animations (IntersectionObserver)
   ========================================================= */
(function initScrollAnimations() {
  // Only run if the browser supports IntersectionObserver
  if (!("IntersectionObserver" in window)) return;

  const animatables = document.querySelectorAll(
    ".project-card, .stat-card, .timeline-item, .contact-item"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  animatables.forEach((el) => observer.observe(el));
})();
