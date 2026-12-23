/**
 * YZ設計 / YZ-InteriorDesign — Interactive Logic
 */
(() => {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const worksGrid = document.getElementById("worksGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const contactDetails = document.getElementById("contactDetails");
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const footerYear = document.getElementById("footerYear");

  // Modal elements
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalImg = document.getElementById("modalImg");
  const modalMeta = document.getElementById("modalMeta");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalArea = document.getElementById("modalArea");
  const modalYear = document.getElementById("modalYear");
  const modalMaterials = document.getElementById("modalMaterials");
  const modalPrev = document.getElementById("modalPrev");
  const modalNext = document.getElementById("modalNext");

  let activeFilter = "all";
  let filteredProjects = [...SITE_CONFIG.projects];
  let currentModalIndex = 0;

  // Footer year
  if (footerYear && SITE_CONFIG.brand?.year) {
    footerYear.textContent = SITE_CONFIG.brand.year;
  }

  // Sticky header appearance
  const updateHeader = () => {
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Mobile drawer toggle
  const setMenuOpen = (isOpen) => {
    menuToggle.classList.toggle("is-open", isOpen);
    mobileDrawer.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = !mobileDrawer.classList.contains("is-open");
    setMenuOpen(isOpen);
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Render Portfolio Works
  const renderWorks = () => {
    filteredProjects =
      activeFilter === "all"
        ? [...SITE_CONFIG.projects]
        : SITE_CONFIG.projects.filter((p) => p.category === activeFilter);

    worksGrid.innerHTML = "";

    filteredProjects.forEach((project, idx) => {
      const card = document.createElement("article");
      card.className = "work-card reveal is-visible";
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `查看作品：${project.title}`);

      card.innerHTML = `
        <div class="work-thumb">
          <img src="${project.image}" alt="${project.title} — ${project.categoryLabel}" loading="lazy" />
          <span class="work-badge">${project.categoryLabel}</span>
        </div>
        <div class="work-info">
          <div class="work-meta-row">
            <span>${project.area}</span>
            <span>${project.year}</span>
          </div>
          <h3 class="work-title">${project.title}</h3>
          <p class="work-subtitle">${project.subtitle}</p>
          <p class="work-summary">${project.summary}</p>
          <span class="work-link">查看設計細節</span>
        </div>
      `;

      const openHandler = () => openModal(idx);
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });

      worksGrid.appendChild(card);
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      activeFilter = btn.dataset.filter;
      renderWorks();
    });
  });

  // Project Detail Modal
  const populateModal = (project) => {
    modalImg.src = project.image;
    modalImg.alt = `${project.title} 空間設計作品`;
    modalMeta.textContent = `${project.categoryLabel} · ${project.year}`;
    modalTitle.textContent = project.title;
    modalSubtitle.textContent = project.subtitle;
    modalDesc.textContent = project.description;
    modalArea.textContent = project.area;
    modalYear.textContent = project.year;
    modalMaterials.textContent = project.materials;
  };

  const openModal = (index) => {
    currentModalIndex = index;
    populateModal(filteredProjects[currentModalIndex]);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  modalPrev.addEventListener("click", () => {
    currentModalIndex =
      (currentModalIndex - 1 + filteredProjects.length) % filteredProjects.length;
    populateModal(filteredProjects[currentModalIndex]);
  });

  modalNext.addEventListener("click", () => {
    currentModalIndex = (currentModalIndex + 1) % filteredProjects.length;
    populateModal(filteredProjects[currentModalIndex]);
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") modalPrev.click();
    if (e.key === "ArrowRight") modalNext.click();
  });

  // Render Contact Details from SITE_CONFIG
  const renderContact = () => {
    const c = SITE_CONFIG.contact || {};
    const rows = [
      { label: "電子信箱", value: c.email, href: c.email ? `mailto:${c.email}` : "" },
      { label: "聯絡電話", value: c.phone, href: c.phone ? `tel:${c.phone.replace(/\s+/g, "")}` : "" },
      { label: "LINE", value: c.line, href: "" },
      { label: "Instagram", value: c.instagram, href: c.instagram },
      { label: "Facebook", value: c.facebook, href: c.facebook },
      { label: "工作室地址", value: c.address, href: "" },
      { label: "服務時間", value: c.hours, href: "" }
    ].filter((item) => item.value && item.value.trim() !== "");

    if (rows.length === 0) {
      contactDetails.innerHTML = `
        <div class="contact-placeholder">
          <strong>聯絡資訊籌備中</strong>
          <p>官方聯絡電話、Email、LINE 與社群管道將於近期補上，敬請期待。</p>
        </div>
      `;
      return;
    }

    contactDetails.innerHTML = rows
      .map(
        (row) => `
          <div class="contact-row">
            <span class="contact-row-label">${row.label}</span>
            <span class="contact-row-value">
              ${
                row.href
                  ? `<a href="${row.href}" target="_blank" rel="noopener noreferrer">${row.value}</a>`
                  : row.value
              }
            </span>
          </div>
        `
      )
      .join("");
  };

  // Contact Form Handling
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim();
    if (!name) {
      formFeedback.textContent = "請先填寫您的稱呼，方便我們為您備註。";
      return;
    }

    const email = SITE_CONFIG.contact?.email?.trim();
    if (email) {
      const spaceType = document.getElementById("spaceType").value;
      const area = document.getElementById("spaceArea").value.trim() || "未填寫";
      const contact = document.getElementById("clientContact").value.trim() || "未填寫";
      const note = document.getElementById("projectNote").value.trim() || "無補充說明";
      const subject = encodeURIComponent(`[YZ設計 預約諮詢] ${name} - ${spaceType}`);
      const body = encodeURIComponent(
        `稱呼：${name}\n空間類型：${spaceType}\n預計坪數：${area}\n聯絡方式：${contact}\n\n需求說明：\n${note}`
      );
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      formFeedback.textContent = "已為您開啟郵件草稿，感謝您的聯繫！";
    } else {
      formFeedback.textContent =
        "感謝您的填寫！網站聯絡信箱目前尚未正式開放，待品牌補上聯絡資訊後即可直接送出。";
    }
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Initialize
  renderWorks();
  renderContact();
})();
