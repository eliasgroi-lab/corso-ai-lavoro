/* ==========================================================================
   js/export.js — Copia appunti (con fallback locale), export .txt e stampa
   ========================================================================== */

(function () {
  let toastTimer = null;

  /**
   * Mostra una notifica verde in basso a destra (feedback Kiosk).
   */
  function showToast(message) {
    const toast = document.getElementById("toast-notification");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("is-visible");

    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  /**
   * Risolve il segnaposto {{RUOLO}} in testo semplice.
   */
  function resolvePromptPlainText(rawText, roleValue) {
    const cleanRole = (roleValue || "").trim();
    const replacement = cleanRole ? cleanRole : "[RUOLO SCELTO]";
    return rawText.replace(/\{\{RUOLO\}\}/g, replacement);
  }

  /**
   * Copia testo negli appunti (compatibile con HTTPS e doppio clic locale file://).
   */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return fallbackCopy(text); }
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (err) {
      copied = false;
    }
    document.body.removeChild(textarea);
    return copied;
  }

  /**
   * Cambia temporaneamente stile e testo di un pulsante in verde (--cdmsi-success).
   */
  function flashButtonSuccess(button, successLabel, originalLabel) {
    if (!button) return;
    const defaultText = originalLabel || button.dataset.originalLabel || button.textContent;
    button.dataset.originalLabel = defaultText;

    button.classList.add("is-copied");
    button.textContent = successLabel;

    if (button._resetTimer) {
      clearTimeout(button._resetTimer);
    }
    button._resetTimer = setTimeout(function () {
      button.classList.remove("is-copied");
      button.textContent = defaultText;
    }, 2200);
  }

  /**
   * Genera e scarica l'intero kit di prompt + annunci Piano B in formato .txt.
   */
  function downloadFullKitTxt(courseData, roleValue, triggerBtn) {
    if (!courseData) return;

    const lines = [];
    const divider = "======================================================================";
    const subDivider = "----------------------------------------------------------------------";

    lines.push(courseData.meta.institution.toUpperCase());
    lines.push(courseData.meta.courseTitle);
    lines.push(divider);
    lines.push("");
    lines.push("ATTENZIONE PRIVACY:");
    lines.push(courseData.meta.privacyBanner);
    lines.push("");

    courseData.blocks.forEach(function (block) {
      lines.push(divider);
      lines.push(block.title.toUpperCase());
      lines.push("Obiettivo: " + block.objective);
      lines.push("Consiglio: " + block.tip);
      lines.push(divider);
      lines.push("");

      block.prompts.forEach(function (prompt) {
        lines.push("[" + prompt.badge.toUpperCase() + "] " + prompt.title);
        lines.push(prompt.description);
        lines.push(subDivider);
        lines.push(resolvePromptPlainText(prompt.text, roleValue));
        lines.push(subDivider);
        lines.push("");
      });
    });

    if (courseData.sampleAds && courseData.sampleAds.length > 0) {
      lines.push(divider);
      lines.push("PIANO B — ANNUNCI D'ESEMPIO (MERCATO TICINESE)");
      lines.push(divider);
      lines.push("");

      courseData.sampleAds.forEach(function (ad) {
        lines.push("### " + ad.title + " (" + ad.tag + ")");
        lines.push(ad.text);
        lines.push("");
      });
    }

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "kit-prompt-ia-cdmsi.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);

    flashButtonSuccess(triggerBtn, "Scaricato!", "Scarica kit (.txt)");
    showToast("Kit scaricato in formato .txt!");
  }

  /**
   * Avvia la stampa pulita (mostra automaticamente tutti e 4 i blocchi via @media print).
   */
  function printSheet() {
    window.print();
  }

  window.COURSE_EXPORT = {
    showToast: showToast,
    resolvePromptPlainText: resolvePromptPlainText,
    copyText: copyText,
    flashButtonSuccess: flashButtonSuccess,
    downloadFullKitTxt: downloadFullKitTxt,
    printSheet: printSheet
  };
})();