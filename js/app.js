/* ==========================================================================
   js/app.js — Logica UI, navigazione a 4 blocchi e aggiornamento segnaposto
   ========================================================================== */

(function () {
  const data = window.COURSE_DATA;
  const exporter = window.COURSE_EXPORT;

  if (!data || !exporter) {
    console.error("Errore caricamento moduli: verificare data.js ed export.js.");
    return;
  }

  let currentStepIndex = 0;
  let currentRole = "";

  // Riferimenti DOM principali
  const elInstitution = document.getElementById("course-institution");
  const elTitle = document.getElementById("course-title");
  const elSubtitle = document.getElementById("course-subtitle");
  const elPrivacy = document.getElementById("privacy-text");

  const elRoleInput = document.getElementById("role-input");
  const elRoleClear = document.getElementById("role-clear-btn");

  const elStepNav = document.getElementById("step-nav");
  const elBlocksContainer = document.getElementById("blocks-container");
  const elBtnPrev = document.getElementById("btn-prev-step");
  const elBtnNext = document.getElementById("btn-next-step");
  const elStepCounter = document.getElementById("step-counter");

  const elSampleAdsContainer = document.getElementById("sample-ads-container");
  const elBtnDownloadTxt = document.getElementById("btn-download-txt");
  const elBtnPrint = document.getElementById("btn-print");

  /**
   * Escape HTML per rendering sicuro dentro .prompt-box.
   */
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Restituisce l'HTML del prompt con il segnaposto {{RUOLO}} evidenziato.
   */
  function formatPromptHtml(rawText, roleValue) {
    const cleanRole = (roleValue || "").trim();
    const displayRole = cleanRole ? cleanRole : "[RUOLO SCELTO]";
    const escapedText = escapeHtml(rawText);
    const highlighted = '<span class="role-highlight">' + escapeHtml(displayRole) + "</span>";
    return escapedText.replace(/\{\{RUOLO\}\}/g, highlighted);
  }

  /**
   * Inizializza header e testi statici da data.js.
   */
  function renderMeta() {
    elInstitution.textContent = data.meta.institution;
    elTitle.textContent = data.meta.courseTitle;
    elSubtitle.textContent = data.meta.subtitle;
    elPrivacy.textContent = data.meta.privacyBanner;
  }

  /**
   * Genera la barra di navigazione dei 4 blocchi.
   */
  function renderStepNav() {
    elStepNav.innerHTML = "";

    data.blocks.forEach(function (block, index) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "step-tab" + (index === currentStepIndex ? " is-active" : "");
      btn.dataset.stepIndex = String(index);
      btn.setAttribute("aria-current", index === currentStepIndex ? "step" : "false");

      btn.innerHTML =
        '<span class="step-tab-num">' + block.stepNumber + "</span>" +
        '<span class="step-tab-label">' + escapeHtml(block.shortTitle) + "</span>";

      btn.addEventListener("click", function () {
        goToStep(index, false);
      });

      elStepNav.appendChild(btn);
    });
  }

  /**
   * Genera i pannelli dei 4 blocchi e tutte le card dei prompt.
   */
  function renderBlocks() {
    elBlocksContainer.innerHTML = "";

    data.blocks.forEach(function (block, index) {
      const panel = document.createElement("section");
      panel.className = "step-panel" + (index === currentStepIndex ? " is-active" : "");
      panel.dataset.stepIndex = String(index);
      panel.setAttribute("aria-label", block.title);

      // Intestazione blocco
      const header = document.createElement("div");
      header.className = "block-header";
      header.innerHTML =
        '<h2 class="block-title">' + escapeHtml(block.title) + "</h2>" +
        '<p class="block-objective"><strong>Obiettivo:</strong> ' + escapeHtml(block.objective) + "</p>" +
        '<p class="block-tip"><strong>Consiglio d\'aula:</strong> ' + escapeHtml(block.tip) + "</p>";
      panel.appendChild(header);

      // Lista prompt del blocco
      const list = document.createElement("div");
      list.className = "prompts-list";

      block.prompts.forEach(function (prompt) {
        const card = document.createElement("article");
        let cardClass = "prompt-card";
        if (prompt.badgeType === "pro") cardClass += " card-pro";
        if (prompt.badgeType === "warning") cardClass += " card-warning";
        card.className = cardClass;

        const topRow = document.createElement("div");
        topRow.className = "prompt-card-top";

        const meta = document.createElement("div");
        meta.className = "prompt-meta";
        meta.innerHTML =
          '<span class="badge badge-' + escapeHtml(prompt.badgeType) + '">' + escapeHtml(prompt.badge) + "</span>" +
          '<h3 class="prompt-title">' + escapeHtml(prompt.title) + "</h3>" +
          '<p class="prompt-desc">' + escapeHtml(prompt.description) + "</p>";

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn btn-primary";
        copyBtn.textContent = "Copia prompt";

        copyBtn.addEventListener("click", function () {
          const textToCopy = exporter.resolvePromptPlainText(prompt.text, currentRole);
          exporter.copyText(textToCopy).then(function (ok) {
            if (ok) {
              exporter.flashButtonSuccess(copyBtn, "Copiato!", "Copia prompt");
              exporter.showToast("Prompt copiato! Incollalo nella tua chat IA.");
            } else {
              exporter.showToast("Copia non riuscita: seleziona il testo manualmente.");
            }
          });
        });

        topRow.appendChild(meta);
        topRow.appendChild(copyBtn);

        const promptBox = document.createElement("div");
        promptBox.className = "prompt-box";
        promptBox.dataset.rawPrompt = prompt.text;
        promptBox.innerHTML = formatPromptHtml(prompt.text, currentRole);

        card.appendChild(topRow);
        card.appendChild(promptBox);
        list.appendChild(card);
      });

      panel.appendChild(list);
      elBlocksContainer.appendChild(panel);
    });
  }

  /**
   * Genera le card degli annunci campione ticinesi nel cassetto Piano B.
   */
  function renderSampleAds() {
    elSampleAdsContainer.innerHTML = "";

    data.sampleAds.forEach(function (ad) {
      const card = document.createElement("article");
      card.className = "ad-card";

      const tag = document.createElement("span");
      tag.className = "ad-tag";
      tag.textContent = ad.tag;

      const title = document.createElement("h3");
      title.className = "ad-title";
      title.textContent = ad.title;

      const preview = document.createElement("pre");
      preview.className = "ad-preview";
      preview.textContent = ad.text;

      const copyAdBtn = document.createElement("button");
      copyAdBtn.type = "button";
      copyAdBtn.className = "btn btn-outline";
      copyAdBtn.textContent = "Copia annuncio";

      copyAdBtn.addEventListener("click", function () {
        exporter.copyText(ad.text).then(function (ok) {
          if (ok) {
            exporter.flashButtonSuccess(copyAdBtn, "Annuncio copiato!", "Copia annuncio");
            exporter.showToast("Annuncio copiato negli appunti!");
          } else {
            exporter.showToast("Copia non riuscita: seleziona il testo manualmente.");
          }
        });
      });

      card.appendChild(tag);
      card.appendChild(title);
      card.appendChild(preview);
      card.appendChild(copyAdBtn);
      elSampleAdsContainer.appendChild(card);
    });
  }

  /**
   * Aggiorna in diretta tutti i segnaposto {{RUOLO}} visibili nei prompt.
   */
  function refreshRolePlaceholders() {
    const boxes = elBlocksContainer.querySelectorAll(".prompt-box");
    boxes.forEach(function (box) {
      const raw = box.dataset.rawPrompt || "";
      if (raw.indexOf("{{RUOLO}}") !== -1) {
        box.innerHTML = formatPromptHtml(raw, currentRole);
      }
    });
  }

  /**
   * Cambia il blocco attivo e aggiorna pulsanti Precedente/Successivo.
   */
  function goToStep(newIndex, shouldScroll) {
    const total = data.blocks.length;
    if (newIndex < 0 || newIndex >= total) return;

    currentStepIndex = newIndex;

    const tabs = elStepNav.querySelectorAll(".step-tab");
    tabs.forEach(function (tab, idx) {
      const isActive = idx === currentStepIndex;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-current", isActive ? "step" : "false");
    });

    const panels = elBlocksContainer.querySelectorAll(".step-panel");
    panels.forEach(function (panel, idx) {
      panel.classList.toggle("is-active", idx === currentStepIndex);
    });

    elStepCounter.textContent = "Blocco " + (currentStepIndex + 1) + " di " + total;
    elBtnPrev.disabled = currentStepIndex === 0;
    elBtnNext.disabled = currentStepIndex === total - 1;

    if (shouldScroll && elStepNav) {
      elStepNav.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /**
   * Collega gli eventi globali dell'interfaccia.
   */
  function bindEvents() {
    elRoleInput.addEventListener("input", function (event) {
      currentRole = event.target.value;
      refreshRolePlaceholders();
    });

    elRoleClear.addEventListener("click", function () {
      currentRole = "";
      elRoleInput.value = "";
      refreshRolePlaceholders();
      elRoleInput.focus();
    });

    elBtnPrev.addEventListener("click", function () {
      goToStep(currentStepIndex - 1, true);
    });

    elBtnNext.addEventListener("click", function () {
      goToStep(currentStepIndex + 1, true);
    });

    elBtnDownloadTxt.addEventListener("click", function () {
      exporter.downloadFullKitTxt(data, currentRole, elBtnDownloadTxt);
    });

    elBtnPrint.addEventListener("click", function () {
      exporter.printSheet();
    });
  }

  // Avvio applicazione
  renderMeta();
  renderStepNav();
  renderBlocks();
  renderSampleAds();
  bindEvents();
  goToStep(0, false);
})();