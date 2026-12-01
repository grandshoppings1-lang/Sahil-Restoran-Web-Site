// xezer-sahili-restorani/js/app.js
// Simplified interactive controller: AZ/EN/RU switch, live Baku open status, menu tabs, and direct WhatsApp booking.

(function () {
  const DATA = window.XEZER_DATA;
  if (!DATA) return;

  const state = {
    lang: localStorage.getItem("xezer_lang") || "az",
    category: "all"
  };

  const els = {
    header: document.getElementById("siteHeader"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileNavPanel: document.getElementById("mobileNavPanel"),
    langBtns: document.querySelectorAll(".lang-btn"),
    statusDot: document.getElementById("statusDot"),
    statusText: document.getElementById("statusText"),
    hoursText: document.getElementById("hoursText"),
    locationHoursText: document.getElementById("locationHoursText"),
    categoryTabs: document.getElementById("categoryTabs"),
    menuGrid: document.getElementById("menuGrid"),
    spacesGrid: document.getElementById("spacesGrid"),
    resForm: document.getElementById("reserveForm"),
    resName: document.getElementById("resName"),
    resDate: document.getElementById("resDate"),
    resTime: document.getElementById("resTime"),
    resGuests: document.getElementById("resGuests"),
    resZone: document.getElementById("resZone"),
    resNotes: document.getElementById("resNotes"),
    reserveConfirmation: document.getElementById("reserveConfirmation"),
    reserveSummaryBox: document.getElementById("reserveSummaryBox"),
    confirmWaLink: document.getElementById("confirmWaLink")
  };

  function t(key) {
    return (DATA.i18n[state.lang] && DATA.i18n[state.lang][key]) || DATA.i18n.az[key] || key;
  }

  function buildWhatsAppUrl(messageText) {
    const msg = encodeURIComponent(messageText || t("waGreeting"));
    return `https://wa.me/${DATA.config.whatsappNumber}?text=${msg}`;
  }

  function bindConfigLinks() {
    document.querySelectorAll("[data-config-href]").forEach((node) => {
      const key = node.getAttribute("data-config-href");
      if (DATA.config[key]) node.setAttribute("href", DATA.config[key]);
    });
    document.querySelectorAll("[data-config-text]").forEach((node) => {
      const key = node.getAttribute("data-config-text");
      if (DATA.config[key]) node.textContent = DATA.config[key];
    });
    document.querySelectorAll("[data-wa-direct]").forEach((node) => {
      node.setAttribute("href", buildWhatsAppUrl(t("waGreeting")));
    });
  }

  function updateBakuLiveStatus() {
    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Baku",
        hour: "numeric",
        hour12: false
      }).formatToParts(new Date());
      const hour = Number(parts.find((p) => p.type === "hour").value);
      const isOpen = hour >= DATA.config.openingHour && hour < DATA.config.closingHour;
      els.statusDot.classList.toggle("closed", !isOpen);
      els.statusText.textContent = isOpen ? t("openNow") : t("closedNow");
    } catch (_err) {
      els.statusText.textContent = t("openNow");
    }
    const hoursStr = DATA.config.hoursLabel[state.lang] || DATA.config.hoursLabel.az;
    if (els.hoursText) els.hoursText.textContent = hoursStr;
    if (els.locationHoursText) els.locationHoursText.textContent = hoursStr;
  }

  function populateZones() {
    const prev = els.resZone.value;
    els.resZone.innerHTML = DATA.spaces
      .map((sp) => `<option value="${sp.id}">${sp.name[state.lang]}</option>`)
      .join("");
    if (prev && DATA.spaces.some((s) => s.id === prev)) {
      els.resZone.value = prev;
    }
  }

  function renderCategories() {
    els.categoryTabs.innerHTML = DATA.categories
      .map(
        (cat) => `
        <button type="button" class="cat-btn ${state.category === cat.id ? "active" : ""}" data-cat="${cat.id}">
          ${cat[state.lang]}
        </button>`
      )
      .join("");
  }

  function renderMenu() {
    const filtered = DATA.menu.filter(
      (item) => state.category === "all" || item.category === state.category
    );

    els.menuGrid.innerHTML = filtered
      .map((item) => {
        const badgeHtml = item.badge
          ? `<span class="dish-badge">${item.badge[state.lang] || item.badge.az}</span>`
          : "";
        return `
        <article class="dish-card">
          <div class="dish-media">
            <img src="${item.image}" alt="${item.name[state.lang]}" loading="lazy" />
            ${badgeHtml}
          </div>
          <div class="dish-body">
            <div class="dish-head">
              <h3 class="dish-title">${item.name[state.lang]}</h3>
              <span class="dish-price">${item.price.toFixed(2).replace(".00", "")} ₼</span>
            </div>
            <p class="dish-desc">${item.desc[state.lang]}</p>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderSpaces() {
    els.spacesGrid.innerHTML = DATA.spaces
      .map((sp) => {
        const waZoneMsg = `${t("waReserveIntro")}\n• ${t("labelZone")}: ${sp.name[state.lang]}`;
        return `
        <article class="space-card">
          <div class="space-img">
            <img src="${sp.image}" alt="${sp.name[state.lang]}" loading="lazy" />
            <span class="space-cap">${sp.capacity[state.lang]}</span>
          </div>
          <div class="space-body">
            <h3>${sp.name[state.lang]}</h3>
            <p>${sp.desc[state.lang]}</p>
            <a href="${buildWhatsAppUrl(waZoneMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
              ${t("selectSpaceBtn")}
            </a>
          </div>
        </article>`;
      })
      .join("");
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.setAttribute("placeholder", t(node.getAttribute("data-i18n-placeholder")));
    });
    els.langBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    bindConfigLinks();
    populateZones();
    updateBakuLiveStatus();
    renderCategories();
    renderMenu();
    renderSpaces();
  }

  function initDates() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const todayIso = `${yyyy}-${mm}-${dd}`;
    els.resDate.min = todayIso;
    els.resDate.value = todayIso;
  }

  window.addEventListener("scroll", () => {
    els.header.classList.toggle("scrolled", window.scrollY > 36);
  });

  els.mobileMenuBtn.addEventListener("click", () => {
    els.mobileNavPanel.classList.toggle("open");
  });

  els.mobileNavPanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => els.mobileNavPanel.classList.remove("open"));
  });

  els.langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem("xezer_lang", state.lang);
      applyTranslations();
    });
  });

  els.categoryTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.category = btn.dataset.cat;
    renderCategories();
    renderMenu();
  });

  els.resForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const zoneObj = DATA.spaces.find((s) => s.id === els.resZone.value);
    const zoneName = zoneObj ? zoneObj.name[state.lang] : els.resZone.value;

    const lines = [
      t("waReserveIntro"),
      `• ${t("labelName")}: ${els.resName.value.trim()}`,
      `• ${t("labelDate")}: ${els.resDate.value} | ${els.resTime.value}`,
      `• ${t("labelGuests")}: ${els.resGuests.value}`,
      `• ${t("labelZone")}: ${zoneName}`
    ];
    if (els.resNotes.value.trim()) {
      lines.push(`• ${t("labelNotes")}: ${els.resNotes.value.trim()}`);
    }

    const msg = lines.join("\n");
    const waUrl = buildWhatsAppUrl(msg);

    els.reserveSummaryBox.textContent = msg;
    els.confirmWaLink.setAttribute("href", waUrl);
    els.reserveConfirmation.hidden = false;

    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  initDates();
  applyTranslations();
  setInterval(updateBakuLiveStatus, 60000);
})();
