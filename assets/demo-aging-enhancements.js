(() => {
  const root = document.getElementById("root");
  if (!root) return;

  const styles = document.createElement("style");
  styles.textContent = `
    .demo-aging-content { max-width: 76rem; margin: 0 auto; color: hsl(var(--foreground)); }
    .demo-aging-status { margin: 0 0 .75rem; font-size: 1rem; font-weight: 650; }
    .demo-aging-note { margin: .75rem 0; padding: .8rem 1rem; border: 1px solid hsl(var(--border)); border-radius: .65rem; background: hsl(var(--muted) / .35); font-size: .92rem; line-height: 1.6; }
    .demo-aging-section { margin: .75rem 0; }
    .demo-aging-section h2 { margin: 0 0 .55rem; font-size: 1.08rem; font-weight: 650; }
    .demo-aging-gene-grid, .demo-aging-variant-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: .75rem; }
    .demo-aging-gene, .demo-aging-variant { min-width: 0; padding: .85rem; border: 1px solid hsl(var(--border)); border-radius: .65rem; background: hsl(var(--card)); color: hsl(var(--card-foreground)); }
    .demo-aging-gene strong, .demo-aging-variant-head strong { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    .demo-aging-gene p, .demo-aging-variant p { margin: .45rem 0; line-height: 1.55; }
    .demo-aging-variant-head { display: flex; justify-content: space-between; gap: .6rem; align-items: baseline; flex-wrap: wrap; }
    .demo-aging-table { width: 100%; margin-top: .6rem; border-collapse: collapse; font-size: .88rem; }
    .demo-aging-table th, .demo-aging-table td { padding: .4rem .45rem; border-top: 1px solid hsl(var(--border)); text-align: left; vertical-align: top; }
    .demo-aging-table th:first-child, .demo-aging-table td:first-child { width: 5rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    .demo-aging-result { margin-top: .65rem !important; padding: .55rem .65rem; border-radius: .45rem; background: hsl(var(--primary) / .08); font-weight: 600; }
    .demo-aging-gene-list { display: flex; flex-wrap: wrap; gap: .4rem; }
    .demo-aging-gene-chip { padding: .25rem .5rem; border: 1px solid hsl(var(--border)); border-radius: 999px; background: hsl(var(--card)); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .82rem; }
  `;
  document.head.append(styles);

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
  const variant = (gene, rsid, rows, result, note = "") => ({ gene, rsid, rows, result, note });
  const gene = (name, description) => ({ name, description });

  const panels = {
    "hair-loss": {
      status: "You are at the population average for male androgenic alopecia.",
      note: "The supplied report estimates genetics contributes about 30% of male pattern baldness risk. It attributes most of that genetic component to maternal inheritance through the X chromosome, with the remainder influenced by both parents. These are population-level estimates, not a personal prediction.",
      variants: [
        variant("AR/EDA2R", "rs5934505", [
          ["TT", "Common genotype; associated with increased risk of male pattern baldness (strong X-linked signal)."],
          ["TC", "Increased risk of male pattern baldness."],
          ["CC", "Higher risk of male pattern baldness (major X chromosome locus)."],
        ], "T (reported as one allele)."),
      ],
    },
    "youthful-appearance": {
      status: "The supplied report estimates genetics explains about 14% of differences in appearance among people of the same age.",
      genes: [
        gene("ATG5", "Involved in assessing oxidative damage caused by free radicals."),
        gene("MC1R", "Involved in mediating skin damage induced by UV radiation."),
        gene("LOX", "Supports collagen fibril stabilization and elastin integrity."),
      ],
    },
    "biological-age": {
      status: "Biological age is related in part to telomere length and how quickly telomeres shorten; slower shortening is associated with healthier aging.",
      note: "The supplied report lists the following genes and loci. It does not provide individual genotypes or a biological-age estimate for them.",
      genes: "SCNN1D, PARP1, STN1, LINC03068, PITPNM1, ATP8B4, FBXL19, RFWD3, MPHOSPH6, GHDC, ZNF257, NPAS2, UNC80, C2orf42, SAMHD1, RTEL1, RTEL1-TNFRSF6B, ERG, GAB4, SENP7, ACTRT3, THRB, TERT, TENT2, LUCAT1, GUSBP2, POT1, SNTB1, ZNF596, RN7SL366P, C6orf118, ACAT1, NPAT, NAF1, NPY1R, ZKSCAN8P2, TOB2P1, VAMP2, TMEM107, USP7, HAPSTR1, MHENCR, STMN3, RMI1, SLC28A3, LINC01012, GPR89P, NAMPT-AS1, LARP1BP2, ARRDC2, RPS18P13, SLCO3A1, DUXAP6, CUPIN1P, DYNAPP1, CLNK, LINC02498, CLEC18C, SMG1P7".split(", "),
    },
    elasticity: {
      status: "Your genetic predisposition is average.",
      variants: [
        variant("IL6", "rs1800795", [
          ["CC", "The supplied interpretation says additional zinc may not be needed; it suggests the G allele may benefit from more zinc."],
          ["CG", "The supplied interpretation says less zinc may be needed to prevent aging and associates this genotype with more skin elasticity."],
          ["GG", "Normal."],
        ], "CG"),
      ],
    },
    "skin-hydration": {
      status: "Your genetic predisposition / variant is average.",
      note: "AQP3 is a major route for glycerol movement into outer skin layers. Glycerol acts as a natural humectant, helping retain moisture in tissue.",
      variants: [
        variant("AQP1", "rs17553719", [
          ["TT", "Normal."],
          ["CT", "Somewhat increased AQP3 expression, so more water and glycerol transport channels may be active in skin cells."],
          ["CC", "The supplied interpretation notes a higher-risk profile during systemic inflammation such as sepsis, alongside increased AQP3 expression."],
        ], "CT"),
      ],
    },
    "antioxidant-capacity": {
      status: "Reported antioxidant-capacity variants:",
      variants: [
        variant("NFE2L2", "rs6721961", [
          ["TT", "Diminished Nrf2 expression; higher oxidative stress and disease risk."],
          ["CT", "Intermediate."],
          ["CC", "Normal / better Nrf2 activity."],
        ], "TT", "Nrf2 / detoxification and oxidative stress."),
        variant("SOD2", "rs4880", [
          ["AA", "Lower SOD2 activity; higher oxidative stress and inflammation risk."],
          ["AG", "Intermediate."],
          ["GG", "Normal / higher SOD2 activity."],
        ], "AG", "Mitochondrial antioxidant / oxidative stress."),
        variant("NQO1", "rs1800566", [
          ["AA", "Lowest NQO1 activity; higher risk from toxins and oxidative stress."],
          ["AG", "Intermediate."],
          ["GG", "Normal / higher NQO1 activity."],
        ], "AG", "Detoxification enzyme."),
        variant("GPX1", "rs1050450", [
          ["AA", "Lowest GPX1 activity; higher oxidative stress risk."],
          ["AG", "Intermediate."],
          ["GG", "Normal / higher GPX1 activity."],
        ], "AG", "Glutathione peroxidase / antioxidant."),
        variant("CAT", "rs1001179", [
          ["TT", "Lower catalase activity; higher oxidative stress susceptibility."],
          ["CT", "Intermediate."],
          ["CC", "Normal / higher catalase activity."],
        ], "CC", "Catalase / hydrogen peroxide breakdown."),
      ],
    },
    sunburns: {
      status: "Your genetic predisposition compared to the population average is average.",
      note: "Melanin helps protect skin from some effects of sunlight. MC1R and TYR influence melanin production; eye color alone does not determine an individual's sunburn risk.",
      genes: [
        gene("NTM", "Listed in the supplied report; no variant or genotype details were provided."),
        gene("IRF4", "Listed in the supplied report; no variant or genotype details were provided."),
        gene("TYR", "Variation can affect the amount and type of melanin produced."),
        gene("MC1R", "Variation can affect the body's ability to produce melanin."),
      ],
    },
    "facial-pigmented-spots": {
      status: "Your genetic predisposition compared to the population average is average.",
      note: "The supplied report identifies IRF4 as a strong association for facial pigmented spots and notes its role in immune regulation and skin melanin production.",
      variants: [
        variant("IRF4", "rs12203592", [
          ["TT", "Highest risk of sunburns, skin cancer, and photoaging (as supplied)."],
          ["CT", "Intermediate risk."],
          ["CC", "Normal / lower risk."],
        ], "CC", "Skin pigmentation and UV sensitivity."),
        variant("MC1R", "rs1805007", [
          ["TT", "Highest risk of sunburns and melanoma (as supplied)."],
          ["CT", "Intermediate risk."],
          ["CC", "Normal / lower risk."],
        ], "CC", "Red hair / fair skin / UV sensitivity."),
        variant("MC1R", "rs1805008", [
          ["TT", "Highest risk of sunburns and melanoma (as supplied)."],
          ["CT", "Intermediate risk."],
          ["CC", "Normal / lower risk."],
        ], "Not shown in the supplied report.", "Red hair / fair skin / UV sensitivity."),
      ],
    },
    "eye-color": {
      status: "Eye color is influenced by multiple genes; these variants are report-provided associations, not a precise prediction.",
      variants: [
        variant("OCA2", "rs1800401", [
          ["AA", "Green, hazel, brown, or black eyes more likely."],
          ["AG", "Green, hazel, brown, or black eyes somewhat likely."],
          ["GG", "Blue / gray eyes more possible."],
        ], "GG", "A supporting gene that can fine-tune eye shade alongside major eye-color genes."),
        variant("HERC2", "rs12913832", [
          ["AA", "Blue eyes."],
          ["AG", "Tend toward brown eyes."],
          ["GG", "Brown / hazel eyes."],
        ], "AG", "A major gene affecting blue or brown eye color."),
        variant("SLC24A4", "rs12896399", [
          ["GG", "Lighter hair color and blue eyes less likely."],
          ["GT", "Intermediate likelihood of lighter hair color and blue eyes."],
          ["TT", "Lighter hair color and blue eyes more likely."],
        ], "GT", "Can contribute to shades of lighter eye color."),
        variant("OCA2", "rs1800407", [
          ["AA", "Green, hazel, or brown eyes more likely."],
          ["AG", "Green, hazel, or brown eyes somewhat likely."],
          ["GG", "Blue / gray eyes more possible."],
        ], "GG", "A blue / green eye-color contributor."),
        variant("TYR", "rs1393350", [
          ["AA", "Increased susceptibility to blue rather than green eyes."],
          ["AG", "Somewhat increased susceptibility to blue rather than green eyes."],
          ["GG", "Less susceptibility to blue rather than green eyes."],
        ], "AG", "TYR is involved in melanin production."),
        variant("TYR", "rs1042602", [
          ["AA", "Associated with absence of freckles (as supplied)."],
          ["AC", "No interpretation supplied."],
          ["CC", "No interpretation supplied."],
        ], "AC", "TYR is a rate-limiting enzyme in melanogenesis."),
      ],
    },
    hair: {
      status: "Hair color and texture are influenced by multiple genes.",
      variants: [
        variant("KITLG", "rs12821256", [
          ["CC", "Blonde hair more likely."],
          ["CT", "Blonde hair somewhat likely."],
          ["TT", "Blonde hair less likely."],
        ], "CT", "A variant associated with lighter hair color."),
        variant("MC1R", "rs1805007", [
          ["CC", "Normal."],
          ["CT", "Carrier of a red-hair variant."],
          ["TT", "Increased response to anesthetics; 13-20x higher likelihood of red hair; increased melanoma risk (as supplied)."],
        ], "CC", "One of the red-hair-associated variants."),
        variant("MC1R", "rs1805008", [
          ["CC", "Normal."],
          ["CT", "Red-hair carrier; higher melanoma risk (as supplied)."],
          ["TT", "7-10x higher likelihood of red hair; higher melanoma risk (as supplied)."],
        ], "CC", "Multiple MC1R variants together can affect red-hair likelihood."),
        variant("EDAR", "rs3827760", [
          ["AA", "Common."],
          ["AG", "Increased odds of straighter, thicker hair."],
          ["GG", "Straighter, thicker hair."],
        ], "AG"),
      ],
    },
    "skin-color": {
      status: "Reported skin-color variants:",
      variants: [
        variant("SLC45A2", "rs16891982", [
          ["CC", "Generally non-European; if European, 7x more likely to have black hair (as supplied)."],
          ["CG", "If European, 7x more likely to have black hair (as supplied)."],
          ["GG", "Generally European; light skin; possibly increased melanoma risk (as supplied)."],
        ], "GG"),
        variant("SLC24A5", "rs1426654", [
          ["AA", "Probably light-skinned (as supplied)."],
          ["AG", "Intermediate chance of being light-skinned."],
          ["GG", "Probably darker-skinned (as supplied)."],
        ], "AA"),
      ],
    },
    acne: {
      status: "You are average for acne.",
      note: "Acne occurs when hair follicles become blocked with oil and dead skin cells. It often causes comedones, blackheads, or pimples, commonly on the face, forehead, chest, upper back, and shoulders. The existing topic catalog lists the markers below, but no genotype interpretations or personal results were supplied.",
      genes: [
        gene("FLG / FLG-AS1", "rs61816761 is listed in the existing topic catalog; no genotype result was supplied."),
        gene("IL13", "rs20541 and rs1800925 are listed in the existing topic catalog; no genotype results were supplied."),
        gene("TH2LCRR", "rs1800925 is also listed in the existing topic catalog; no genotype result was supplied."),
      ],
    },
  };

  function renderVariant(item) {
    const rows = item.rows?.length
      ? `<table class="demo-aging-table"><thead><tr><th>Genotype</th><th>Interpretation as supplied</th></tr></thead><tbody>${item.rows.map(([genotype, meaning]) => `<tr><td>${escapeHtml(genotype)}</td><td>${escapeHtml(meaning)}</td></tr>`).join("")}</tbody></table>`
      : "";
    return `<article class="demo-aging-variant"><div class="demo-aging-variant-head"><strong>${escapeHtml(item.gene)}</strong><strong>${escapeHtml(item.rsid)}</strong></div>${item.note ? `<p>${escapeHtml(item.note)}</p>` : ""}${rows}<p class="demo-aging-result">Your result: ${escapeHtml(item.result || "Not supplied.")}</p></article>`;
  }

  function renderPanel(panel) {
    const genes = panel.genes?.length
      ? typeof panel.genes[0] === "string"
        ? `<section class="demo-aging-section"><h2>Genes associated with telomere biology</h2><div class="demo-aging-gene-list">${panel.genes.map((name) => `<span class="demo-aging-gene-chip">${escapeHtml(name)}</span>`).join("")}</div></section>`
        : `<section class="demo-aging-section"><h2>Genes</h2><div class="demo-aging-gene-grid">${panel.genes.map((item) => `<article class="demo-aging-gene"><strong>${escapeHtml(item.name)}</strong><p>${escapeHtml(item.description)}</p></article>`).join("")}</div></section>`
      : "";
    const variants = panel.variants?.length
      ? `<section class="demo-aging-section"><h2>Reported variants</h2><div class="demo-aging-variant-grid">${panel.variants.map(renderVariant).join("")}</div></section>`
      : "";
    return `<div class="demo-aging-content">${panel.status ? `<p class="demo-aging-status">${escapeHtml(panel.status)}</p>` : ""}${panel.note ? `<aside class="demo-aging-note">${escapeHtml(panel.note)}</aside>` : ""}${genes}${variants}</div>`;
  }

  function mountContent() {
    for (const host of root.querySelectorAll("[data-demo-aging-content]")) {
      if (host.dataset.demoMounted) continue;
      const panel = panels[host.dataset.demoAgingContent];
      if (!panel) continue;
      host.innerHTML = renderPanel(panel);
      host.dataset.demoMounted = "true";
    }
  }

  const observer = new MutationObserver(mountContent);
  observer.observe(root, { childList: true, subtree: true });
  mountContent();
})();
