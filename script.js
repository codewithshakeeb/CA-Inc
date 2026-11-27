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

  // 2. Digital Code Studio Interactive Category Tabs
  const dcsTabs = document.querySelectorAll("[data-dcs-filter]");
  const dcsGrid = document.getElementById("dcsCategoriesGrid");
  const dcsCards = document.querySelectorAll("[data-dcs-category]");

  if (dcsTabs.length && dcsGrid && dcsCards.length) {
    dcsTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.getAttribute("data-dcs-filter");

        dcsTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });

        dcsGrid.classList.toggle("is-single", filter !== "all");

        dcsCards.forEach((card) => {
          const category = card.getAttribute("data-dcs-category");
          const shouldShow = filter === "all" || category === filter;
          card.hidden = !shouldShow;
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
          " has been recorded. Our team will respond promptly.";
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
