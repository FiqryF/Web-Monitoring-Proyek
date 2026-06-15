document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  initLandingNav();
  initAuth();
  initSidebar();
  initSidebarViews();
  initBadges();
  initSubmissionModal();
  initReviewActions();
});

function initMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");

  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    menu.classList.toggle("open");
  });
}

function initLandingNav() {
  const landing = document.querySelector(".landing-page");
  if (!landing) return;

  const navLinks = [...document.querySelectorAll(".nav-pill")];
  const navMenu = document.querySelector(".nav-menu");
  const aboutSection = document.querySelector("#tentang");

  const setActiveNav = (hash) => {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === hash);
    });
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href");
      const target = document.querySelector(hash);

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      setActiveNav(hash);
      navMenu?.classList.remove("open");
    });
  });

  const updateActiveOnScroll = () => {
    if (window.scrollY < 80 || !aboutSection) {
      setActiveNav("#beranda");
      return;
    }

    const aboutTop = aboutSection.getBoundingClientRect().top + window.scrollY;
    const activationPoint = aboutTop - Math.min(window.innerHeight * 0.42, 360);
    setActiveNav(window.scrollY >= activationPoint ? "#tentang" : "#beranda");
  };

  updateActiveOnScroll();
  window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
}


function initAuth() {
  document.querySelector("#loginForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.href = "mahasiswa.html";
  });

  document.querySelector("#registerForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.href = "login.html";
  });

  document.querySelector(".logout-btn")?.addEventListener("click", () => {
    window.location.href = "index.html";
  });
}

function initSidebar() {
  const toggle = document.querySelector(".sidebar-toggle");
  const sidebar = document.querySelector("#sidebar");

  if (!toggle || !sidebar) return;

  toggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}

function initSidebarViews() {
  document.querySelectorAll("[data-view-target]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      const target = link.dataset.viewTarget;
      const page = link.closest(".app-page");
      if (!target || !page) return;

      page.querySelectorAll("[data-view-target]").forEach((item) => {
        item.classList.toggle("active", item === link);
      });

      page.querySelectorAll(".view-panel").forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.view === target);
      });

      page.querySelector("#sidebar")?.classList.remove("open");
    });
  });
}

function initBadges() {
  const statusClassMap = {
    Selesai: "badge-success",
    Review: "badge-warning",
    Revisi: "badge-danger",
    Belum: "badge-neutral"
  };

  document.querySelectorAll(".badge").forEach((badge) => {
    const status = badge.dataset.status || badge.textContent.trim();
    badge.classList.remove("badge-success", "badge-warning", "badge-danger", "badge-neutral");
    badge.classList.add(statusClassMap[status] || "badge-neutral");
  });
}

function initSubmissionModal() {
  const modal = document.querySelector("#submissionModal");
  if (!modal) return;

  const closeModal = () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll(".detail-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const title = document.querySelector("#modalTaskTitle");
      if (title) title.textContent = button.dataset.task || "Detail Tugas";
      modal.classList.add("show");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  document.querySelector(".modal-close")?.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.querySelector("#submissionForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    closeModal();
    alert("Submission berhasil dikirim untuk review dosen.");
  });
}

function initReviewActions() {
  document.querySelectorAll(".approve-btn, .revise-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".review-item");
      if (!item) return;

      const status = button.classList.contains("approve-btn") ? "Disetujui" : "Revisi diminta";
      let result = item.querySelector(".review-result");

      if (!result) {
        result = document.createElement("span");
        result.className = "review-result";
        item.appendChild(result);
      }

      result.textContent = status;
    });
  });
}
