(() => {
  const root = document.documentElement;
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const caseCards = document.querySelectorAll("#casesGrid .case-card");
  const copyEmailBtn = document.getElementById("copyEmailBtn");

  // Ensure light mode only
  root.removeAttribute("data-theme");
  localStorage.removeItem("portfolio-theme");

  // Mobile menu
  menuToggle?.addEventListener("click", () => {
    const isHidden = mobileNav.hasAttribute("hidden");
    if (isHidden) {
      mobileNav.removeAttribute("hidden");
      menuToggle.setAttribute("aria-expanded", "true");
    } else {
      mobileNav.setAttribute("hidden", "");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.setAttribute("hidden", "");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Case filters
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      caseCards.forEach((card) => {
        const tags = (card.dataset.tags || "").split(" ");
        if (filter === "all" || tags.includes(filter)) {
          card.removeAttribute("hidden");
        } else {
          card.setAttribute("hidden", "");
        }
      });
    });
  });

  // Copy email
  copyEmailBtn?.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copiado!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copiar";
      }, 2000);
    } catch {
      copyEmailBtn.textContent = email;
    }
  });

  // Lightbox for case screenshots
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.setAttribute("hidden", "");
    if (lightboxImg) lightboxImg.src = "";
  };

  document.querySelectorAll(".case-shot").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.dataset.lightboxSrc;
      const caption = btn.dataset.lightboxCaption || "";
      if (!lightbox || !lightboxImg || !src) return;
      lightboxImg.src = src;
      lightboxImg.alt = caption;
      if (lightboxCaption) lightboxCaption.textContent = caption;
      lightbox.removeAttribute("hidden");
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Smooth scroll to top for sticky-header compatibility
  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
})();
