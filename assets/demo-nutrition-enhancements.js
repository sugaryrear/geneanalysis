(() => {
  const root = document.getElementById("root");
  if (!root) return;

  const styles = document.createElement("style");
  styles.textContent = `
    .demo-nutrition-tabs { display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .35rem; height: auto !important; }
    .demo-nutrition-tabs [role="tab"] { width: 100%; min-width: 0; white-space: normal; }
    .demo-nutrition-card { padding: 1.15rem; border: 1px solid hsl(var(--border)); border-radius: .75rem; background: hsl(var(--card)); color: hsl(var(--card-foreground)); }
    .demo-nutrition-card h2 { margin: 0 0 .75rem; font-size: 1.15rem; font-weight: 650; }
    .demo-nutrition-simple { margin-top: .75rem; padding: 1rem; border: 1px solid hsl(var(--border)); border-radius: .65rem; background: hsl(var(--muted) / .35); }
    .demo-nutrition-simple h3 { margin: 0 0 .65rem; font-size: 1rem; font-weight: 650; }
    .demo-nutrition-simple p { margin: .5rem 0; line-height: 1.65; }
    .demo-nutrition-simple ul { margin: .4rem 0 0; padding-left: 1.35rem; }
    .demo-nutrition-simple li { margin: .45rem 0; line-height: 1.55; }
    .demo-diet-modal-backdrop { position: fixed; inset: 0; z-index: 10000; display: grid; place-items: center; padding: 1rem; background: rgb(0 0 0 / .55); }
    .demo-diet-modal { width: min(100%, 28rem); padding: 1.25rem; border: 1px solid hsl(var(--border)); border-radius: .75rem; background: hsl(var(--background)); color: hsl(var(--foreground)); box-shadow: 0 20px 25px -5px rgb(0 0 0 / .2); }
    .demo-diet-modal-header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: .75rem; }
    .demo-diet-modal-close { border: 0; border-radius: .375rem; padding: .35rem .6rem; background: transparent; color: inherit; cursor: pointer; }
    .demo-diet-modal-close:hover { background: hsl(var(--muted)); }
    @media (max-width: 767px) { .demo-nutrition-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  `;
  document.head.append(styles);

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
    const button = event.target instanceof Element ? event.target.closest("button") : null;
    if (!button?.textContent.trim().toUpperCase().includes("SEE DIET")) return;

    event.preventDefault();
    const activeDietTab = Array.from(root.querySelectorAll('[role="tab"][data-state="active"]'))
      .find((tab) => ["Fat Diet Genes", "Protein Diet Genes", "Carbohydrate Diet Genes"].includes(tab.textContent.trim()));
    const foodsByTab = {
      "Fat Diet Genes": "encourage: pumpkin seeds, macadamia nuts, olive oil",
      "Protein Diet Genes": "poultry (chicken breast/thigh, turkey), eggs, salmon, dairy",
      "Carbohydrate Diet Genes": "quinoa, brown rice, steamed asparagus, cucumbers, zucchini, carrots, broccoli, cauliflower",
    };
    openDietModal(foodsByTab[activeDietTab?.textContent.trim()] || "unsaturated");
  });
})();
