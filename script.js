/* ==========================================================================
   CA Inc. Services — Interactive Behavior
   ========================================================================== */

(function () {
  "use strict";

  // 1. Mobile Navigation Toggle
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (mobileMenuToggle && mobileNav) {
    mobileMenuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Digital Code Studio Tabbed Service Categories (3 tabs, 8 items each in 4+4 grid)
  const dcsTabs = document.querySelectorAll("[data-dcs-tab]");
  const dcsPanels = document.querySelectorAll("[data-dcs-panel]");

  if (dcsTabs.length && dcsPanels.length) {
    dcsTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-dcs-tab");

        dcsTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });

        dcsPanels.forEach((panel) => {
          const matches = panel.getAttribute("data-dcs-panel") === target;
          panel.hidden = !matches;
        });
      });
    });
  }

  // 3. Corporate Inquiry Modal
  const modal = document.getElementById("inquiryModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCancelBtn = document.getElementById("modalCancelBtn");
  const modalDoneBtn = document.getElementById("modalDoneBtn");
  const inquiryForm = document.getElementById("corporateInquiryForm");
  const inquiryDivision = document.getElementById("inquiryDivision");
  const inquiryName = document.getElementById("inquiryName");
  const inquirySuccess = document.getElementById("inquirySuccess");
  const inquirySuccessText = document.getElementById("inquirySuccessText");

  let lastFocusedElement = null;

  function openModal(division) {
    if (!modal) return;
    lastFocusedElement = document.activeElement;

    if (inquiryForm && inquirySuccess) {
      inquiryForm.hidden = false;
      inquirySuccess.hidden = true;
    }

    if (inquiryDivision && division) {
      const hasOption = Array.from(inquiryDivision.options).some(
        (opt) => opt.value === division
      );
      if (hasOption) {
        inquiryDivision.value = division;
      }
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    window.setTimeout(() => {
      if (inquiryName) inquiryName.focus();
    }, 60);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const division = trigger.getAttribute("data-open-modal");
      openModal(division);
    });
  });

  [modalCloseBtn, modalCancelBtn, modalDoneBtn].forEach((btn) => {
    if (btn) btn.addEventListener("click", closeModal);
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = (inquiryName && inquiryName.value.trim()) || "Client";
      const divisionVal =
        (inquiryDivision && inquiryDivision.value) || "CA Inc. Corporate";

      if (inquirySuccessText) {
        inquirySuccessText.textContent =
          "Thank you, " +
          nameVal +
          ". Your corporate inquiry for " +
          divisionVal +
          " has been recorded. Our team will respond within one business day.";
      }

      inquiryForm.reset();
      inquiryForm.hidden = true;
      if (inquirySuccess) inquirySuccess.hidden = false;
    });
  }

  // 4. Subtle Scroll Reveal
  const revealNodes = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealNodes.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    revealNodes.forEach((el) => observer.observe(el));
  } else {
    revealNodes.forEach((el) => el.classList.add("is-visible"));
  }
})();
