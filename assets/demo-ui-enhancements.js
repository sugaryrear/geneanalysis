(() => {
  const root = document.getElementById("root");
  if (!root) return;

  const styles = document.createElement("style");
  styles.textContent = `
    .demo-diet-modal-backdrop { position: fixed; inset: 0; z-index: 10000; display: grid; place-items: center; padding: 1rem; background: rgb(0 0 0 / .55); }
    .demo-diet-modal { width: min(100%, 28rem); padding: 1.25rem; border: 1px solid hsl(var(--border)); border-radius: .75rem; background: hsl(var(--background)); color: hsl(var(--foreground)); box-shadow: 0 20px 25px -5px rgb(0 0 0 / .2); }
    .demo-diet-modal-header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: .75rem; }
    .demo-diet-modal-close { border: 0; border-radius: .375rem; padding: .35rem .6rem; background: transparent; color: inherit; cursor: pointer; }
    .demo-diet-modal-close:hover { background: hsl(var(--muted)); }
    .demo-eye-color-card { background: linear-gradient(135deg, #f5eee7, #e8d6c3); border-color: #c9a886; }
    .dark .demo-eye-color-card { background: linear-gradient(135deg, #3d2c20, #2c2119); border-color: #795c43; }
    .demo-eye-color-icon-wrap { padding: .5rem; border-radius: 9999px; background: rgb(139 90 43 / .1); }
    .demo-eye-color-icon { color: #8b5a2b; }
    .dark .demo-eye-color-icon { color: #d5b08a; }
    .level-meter { display: inline-flex; flex-direction: column; align-items: center; font-family: system-ui, -apple-system, sans-serif; }
    .level-track { position: relative; display: inline-flex; align-items: center; justify-content: space-between; gap: 28px; padding: 6px; background: #25434b; border-radius: 999px; box-shadow: inset 0 1px 3px rgba(0,0,0,.25); overflow: visible; }
    .level-node { position: relative; z-index: 0; width: 38px; height: 38px; flex-shrink: 0; border-radius: 50%; }
    .node-low { --level-light: #ff9b52; --level-dark: #f27422; }
    .node-mid { --level-light: #7bb8bd; --level-dark: #4f959e; }
    .node-high { --level-light: #9ec28e; --level-dark: #70995f; }
    .level-node { background: linear-gradient(135deg, var(--level-light) 50%, var(--level-dark) 50%); }
    .level-node.active { z-index: 1; box-shadow: 0 0 0 8px rgba(247,122,44,.65); }
    .level-label { margin-top: 8px; color: #20313a; font-size: 18px; font-weight: 600; letter-spacing: -.01em; text-align: center; }
    .level-meter-slot { display: flex; justify-content: center; padding: .5rem 0; overflow: visible; }
  `;
  document.head.append(styles);

  const defaultLevelLabels = ["Low levels", "Moderate levels", "High levels"];

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]);
  }

  function createLevelMeterHtml({ activeIndex = 0, labels = defaultLevelLabels } = {}) {
    const index = Number.isInteger(activeIndex) && activeIndex >= 0 && activeIndex <= 2 ? activeIndex : 0;
    const safeLabels = defaultLevelLabels.map((label, labelIndex) => {
      const customLabel = Array.isArray(labels) ? labels[labelIndex] : undefined;
      return typeof customLabel === "string" && customLabel.trim() ? customLabel.trim() : label;
    });
    const classes = ["node-low", "node-mid", "node-high"];

    return `<div class="level-meter" role="img" aria-label="Biomarker level: ${escapeHtml(safeLabels[index])}">
      <div class="level-track" aria-hidden="true">${classes.map((className, nodeIndex) =>
        `<span class="level-node ${className}${nodeIndex === index ? " active" : ""}"></span>`
      ).join("")}</div>
      <div class="level-label" aria-hidden="true">${escapeHtml(safeLabels[index])}</div>
    </div>`;
  }

  window.createLevelMeterHtml = createLevelMeterHtml;

  function updateCholesterolLevelMeter() {
    const vitaminTabs = root.querySelector(".vitamins-tabs");
    const selectedCholesterolTab = vitaminTabs && Array.from(vitaminTabs.querySelectorAll('[role="tab"]'))
      .find((tab) => tab.getAttribute("data-state") === "active" && ["HDL Cholesterol", "LDL Cholesterol"].includes(tab.textContent.trim()));
    if (!selectedCholesterolTab) return;

    const isHdl = selectedCholesterolTab.textContent.trim() === "HDL Cholesterol";
    const markerGroup = isHdl ? "hdl-cholesterol" : "ldl-cholesterol";
    const activeIndex = isHdl ? 0 : 2;

    const activePanel = root.querySelector('[role="tabpanel"][data-state="active"]');
    if (!activePanel || activePanel.querySelector(`.level-meter-slot[data-level-meter="${markerGroup}"]`)) return;

    const simpleTermsHeading = Array.from(activePanel.querySelectorAll("span"))
      .find((span) => span.textContent.trim() === "In simple terms:");
    const simpleTermsBox = simpleTermsHeading?.closest("div.mt-3.p-3");
    if (!simpleTermsBox) return;

    const slot = document.createElement("div");
    slot.className = "level-meter-slot";
    slot.dataset.levelMeter = markerGroup;
    slot.innerHTML = createLevelMeterHtml({ activeIndex });
    simpleTermsBox.parentElement.insertBefore(slot, simpleTermsBox);
  }

  function updateEyeColor() {
    for (const label of root.querySelectorAll("p")) {
      if (label.textContent.trim() !== "Eye Color") continue;
      const value = label.parentElement?.querySelector("p.text-lg");
      if (value) {
        if (value.textContent !== "Brown") value.textContent = "Brown";
        value.style.color = "#000000";
      }
      const eyeLabel = label.querySelector("p, span") || label;
      eyeLabel.style.color = "#000000";

      let card = label;
      while (card && card !== root && !card.className?.toString().includes("rounded-lg")) {
        card = card.parentElement;
      }
      if (card && card !== root) {
        card.style.background = "#8B5A2B";
        card.style.borderColor = "#5C4033";
        const icon = card.querySelector("svg");
        if (icon) {
          icon.classList.remove("text-blue-600", "dark:text-blue-400");
          icon.style.color = "#8B5A2B";
          icon.style.fill = "none";
          icon.style.stroke = "#8B5A2B";
        }
      }
    }

    const eyeColorLabels = Array.from(root.querySelectorAll("span"))
      .filter((label) => label.textContent.trim() === "Eye Color");
    const eyeSwatchColors = ["rgb(166, 124, 82)", "rgb(139, 108, 92)", "rgb(107, 78, 61)"];
    for (const label of eyeColorLabels) {
      const row = label.closest(".flex.items-center.gap-4");
      if (!row) continue;

      const icon = row.querySelector("svg");
      if (icon) {
        icon.classList.remove("text-blue-600", "dark:text-blue-400");
        icon.style.color = "#8B5A2B";
        icon.style.stroke = "#8B5A2B";
      }

      const swatches = row.querySelector(".flex.gap-1");
      if (swatches) {
        Array.from(swatches.children).forEach((swatch, index) => {
          if (eyeSwatchColors[index]) swatch.style.backgroundColor = eyeSwatchColors[index];
        });
      }
    }
  }

  function closeDietModal() {
    document.querySelector(".demo-diet-modal-backdrop")?.remove();
    document.removeEventListener("keydown", onModalKeydown);
  }

  function onModalKeydown(event) {
    if (event.key === "Escape") closeDietModal();
  }

  function openDietModal(recommendedFoods) {
    if (document.querySelector(".demo-diet-modal-backdrop")) return;
    const backdrop = document.createElement("div");
    backdrop.className = "demo-diet-modal-backdrop";
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeDietModal();
    });

    const dialog = document.createElement("section");
    dialog.className = "demo-diet-modal";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "demo-diet-modal-title");
    dialog.addEventListener("click", (event) => event.stopPropagation());

    const header = document.createElement("div");
    header.className = "demo-diet-modal-header";
    const title = document.createElement("h2");
    title.id = "demo-diet-modal-title";
    title.className = "text-lg font-semibold";
    title.textContent = "Diet recommendation";
    const close = document.createElement("button");
    close.type = "button";
    close.className = "demo-diet-modal-close";
    close.textContent = "Close";
    close.setAttribute("aria-label", "Close diet recommendation");
    close.addEventListener("click", closeDietModal);
    header.append(title, close);

    const recommendation = document.createElement("p");
    recommendation.className = "text-sm text-muted-foreground";
    if (/^\s*encourage:/i.test(recommendedFoods)) {
      recommendation.textContent = recommendedFoods;
    } else {
      const lead = document.createElement("strong");
      lead.textContent = "Recommended food: ";
      recommendation.append(lead, document.createTextNode(recommendedFoods));
    }
    dialog.append(header, recommendation);
    backdrop.append(dialog);
    document.body.append(backdrop);
    document.addEventListener("keydown", onModalKeydown);
    close.focus();
  }


  root.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button?.textContent.trim().toUpperCase().includes("SEE DIET")) {
      event.preventDefault();
      const activeDietTab = Array.from(root.querySelectorAll('[role="tab"][data-state="active"]'))
        .find((tab) => ["Fat Diet Genes", "Protein Diet Genes", "Carbohydrate Diet Genes"].includes(tab.textContent.trim()));
      const foodsByTab = {
        "Fat Diet Genes": "encourage: pumpkin seeds, macadamia nuts, olive oil",
        "Protein Diet Genes": "poultry (chicken breast/thigh, turkey), eggs, salmon, dairy",
        "Carbohydrate Diet Genes": "quinoa, brown rice, steamed asparagus, cucumbers, zucchini, carrots, broccoli, cauliflower",
      };
      openDietModal(foodsByTab[activeDietTab?.textContent.trim()] || "unsaturated");
    }
  });

  const observer = new MutationObserver(() => {
    updateEyeColor();
    updateCholesterolLevelMeter();
  });
  observer.observe(root, { childList: true, subtree: true });
  updateEyeColor();
  updateCholesterolLevelMeter();
})();
