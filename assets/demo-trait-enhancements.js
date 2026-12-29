(() => {
  const root = document.getElementById("root");
  if (!root) return;

  const scriptUrl = document.currentScript?.src || window.location.href;
  const assetUrl = (fileName) => new URL(fileName, scriptUrl).href;
  const illustrations = {
    "Celiac Disease": { file: "trait-celiac.png", alt: "Wheat with a warning symbol" },
    "Lactose Intolerance": { file: "trait-lactose.png", alt: "Milk bottle with a warning symbol" },
    "Insulin Release": { file: "trait-insulin-release.svg", alt: "Insulin release illustration" },
  };

  const styles = document.createElement("style");
  styles.textContent = `
    .demo-trait-illustration { display: flex; justify-content: center; padding: 1rem 0; }
    .demo-trait-illustration img { display: block; width: auto; max-width: min(100%, 9rem); height: 7rem; object-fit: contain; }
    .pa-pred-card { width: 100%; max-width: 560px; margin: 12px auto 20px; padding: 14px 18px 12px; border-radius: 12px; background: #fff; color: #1f2937; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; text-align: center; }
    .pa-top-icons { display: inline-flex; align-items: center; justify-content: center; gap: 14px; margin-bottom: 18px; }
    .pa-top-divider { width: 2px; height: 34px; border-radius: 2px; background: #1f2937; }
    .pa-bar-wrap { width: 100%; padding: 0 4px; }
    .pa-track { position: relative; width: 100%; height: 14px; border-radius: 999px; background: #f1f3f5; box-shadow: inset 0 1px 2px rgb(0 0 0 / .08); }
    .pa-dash { position: absolute; z-index: 2; top: -6px; bottom: -6px; width: 0; transform: translateX(-50%); border-left: 1.5px dashed #4b5563; }
    .pa-center-mark { position: absolute; z-index: 3; top: -10px; bottom: -10px; width: 2.5px; transform: translateX(-50%); border-radius: 2px; background: #1f2937; }
    .pa-active-fill { position: absolute; z-index: 1; top: 0; bottom: 0; background: #4be0d5; }
    .pa-ends { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; padding: 0 2px; color: #4b5563; font-size: 13.5px; }
    .pa-end-left, .pa-end-right { display: inline-flex; align-items: center; gap: 6px; }
    .pa-caption { margin: 18px 0 8px; color: #4b5563; font-size: 14px; }
    .pa-caption strong { color: #1f2937; font-weight: 700; }
    .pa-status { color: #1e293b; font-size: 20px; font-weight: 700; }
    .sp-pred-card { width: 100%; max-width: 560px; margin: 10px auto 20px; padding: 12px 16px 14px; border-radius: 12px; background: #fff; color: #2f3a40; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; text-align: center; }
    .sp-icon-wrap { display: flex; min-height: 64px; align-items: center; justify-content: center; margin-bottom: 18px; }
    .sp-icon-wrap svg { display: block; max-width: 100%; }
    .sp-bar-wrap { width: 100%; padding: 0 4px; }
    .sp-track { position: relative; width: 100%; height: 14px; border-radius: 999px; background: #f1f3f5; box-shadow: inset 0 1px 2px rgb(0 0 0 / .08); }
    .sp-dash { position: absolute; z-index: 2; top: -6px; bottom: -6px; width: 0; transform: translateX(-50%); border-left: 1.5px dashed #4b5563; }
    .sp-center-mark { position: absolute; z-index: 3; top: -10px; bottom: -10px; width: 2.5px; transform: translateX(-50%); border-radius: 2px; background: #2f3a40; }
    .sp-fill { position: absolute; z-index: 1; top: 0; bottom: 0; }
    .sp-fill-green { background: #8cd952; }
    .sp-fill-orange { background: #ff7315; }
    .sp-ends { display: flex; align-items: center; justify-content: space-between; margin-top: 9px; color: #4b5563; font-size: 13px; }
    .sp-end-left, .sp-end-right { display: inline-flex; align-items: center; gap: 6px; }
    .sp-dots-row { display: flex; align-items: center; justify-content: center; gap: 44px; margin: 8px 0 22px; }
    .sp-dot { box-sizing: border-box; width: 42px; height: 42px; border: 3.5px solid; border-radius: 50%; background: #fff; box-shadow: inset 0 2px 5px rgb(0 0 0 / .08); }
    .sp-dot-0 { border-color: #f97316; }
    .sp-dot-1 { border-color: #4be0d5; }
    .sp-dot-2 { border-color: #8cd952; }
    .sp-dot-0.is-active { background: #f97316; }
    .sp-dot-1.is-active { background: #4be0d5; }
    .sp-dot-2.is-active { background: #8cd952; }
    .sp-caption { margin: 16px 0 8px; color: #4b5563; font-size: 14px; line-height: 1.35; }
    .sp-caption strong { color: #2f3a40; font-weight: 700; }
    .sp-caption-dots strong { color: #4b5563; font-weight: 600; }
    .sp-status { color: #2f3a40; font-size: 20px; font-weight: 700; }
    .inj-pred-card { width: 100%; max-width: 560px; margin: 10px auto 20px; padding: 12px 16px 14px; border-radius: 12px; background: #fff; color: #2f3a40; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; text-align: center; }
    .inj-graphic-wrap { display: flex; min-height: 96px; align-items: center; justify-content: center; margin-bottom: 14px; }
    .inj-graphic-wrap svg { display: block; max-width: 100%; }
    .inj-bar-wrap { width: 100%; padding: 0 4px; }
    .inj-track { position: relative; width: 100%; height: 14px; border-radius: 999px; background: #f1f3f5; box-shadow: inset 0 1px 2px rgb(0 0 0 / .08); }
    .inj-dash { position: absolute; z-index: 2; top: -6px; bottom: -6px; width: 0; transform: translateX(-50%); border-left: 1.5px dashed #4b5563; }
    .inj-center-mark { position: absolute; z-index: 3; top: -10px; bottom: -10px; width: 2.5px; transform: translateX(-50%); border-radius: 2px; background: #2f3a40; }
    .inj-fill { position: absolute; z-index: 1; top: 0; bottom: 0; }
    .inj-ends { display: flex; align-items: center; justify-content: space-between; margin-top: 9px; color: #4b5563; font-size: 13px; }
    .inj-end-left, .inj-end-right { display: inline-flex; align-items: center; gap: 6px; }
    .inj-caption { margin: 14px 0 8px; color: #4b5563; font-size: 13.5px; line-height: 1.4; }
    .inj-caption strong { color: #2f3a40; font-weight: 700; }
    .inj-status { color: #2f3a40; font-size: 20px; font-weight: 700; }
    .cons-pred-card { width: 100%; max-width: 560px; margin: 10px auto 20px; padding: 12px 16px 14px; border-radius: 12px; background: #fff; color: #2f3a40; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; text-align: center; }
    .cons-graphic-wrap { display: flex; min-height: 86px; align-items: center; justify-content: center; margin-bottom: 16px; }
    .cons-graphic-wrap svg { display: block; max-width: 100%; }
    .cons-dots-row { display: flex; align-items: center; justify-content: center; margin: 8px 0 22px; }
    .cons-dots-3 { gap: 36px; }
    .cons-dots-5 { gap: 24px; }
    .cons-dot { box-sizing: border-box; flex: 0 0 auto; border: 3.5px solid; border-radius: 50%; background: #fff; box-shadow: inset 0 2px 5px rgb(0 0 0 / .1); }
    .cons-dots-3 .cons-dot { width: 44px; height: 44px; }
    .cons-dot3-0 { border-color: #f97316; }
    .cons-dot3-1 { border-color: #4be0d5; }
    .cons-dot3-2 { border-color: #8cd952; }
    .cons-dot3-0.is-active { border-color: #f97316; background: #f97316; }
    .cons-dot3-1.is-active { border-color: #4be0d5; background: #4be0d5; }
    .cons-dot3-2.is-active { border-color: #8cd952; background: #8cd952; }
    .cons-dots-5 .cons-dot { width: 40px; height: 40px; }
    .cons-dot5-0 { border-color: #65c42a; }
    .cons-dot5-1 { border-color: #bbe59c; }
    .cons-dot5-2 { border-color: #f5c63c; }
    .cons-dot5-3 { border-color: #fcd0a8; }
    .cons-dot5-4 { border-color: #f97316; }
    .cons-dot5-0.is-active { border-color: #65c42a; background: #65c42a; }
    .cons-dot5-1.is-active { border-color: #bbe59c; background: #bbe59c; }
    .cons-dot5-2.is-active { border-color: #f5c63c; background: #f5c63c; }
    .cons-dot5-3.is-active { border-color: #fcd0a8; background: #fcd0a8; }
    .cons-dot5-4.is-active { border-color: #f97316; background: #f97316; }
    .cons-bar-wrap { width: 100%; padding: 0 4px; }
    .cons-track { position: relative; width: 100%; height: 14px; border-radius: 999px; background: #f1f3f5; box-shadow: inset 0 1px 2px rgb(0 0 0 / .08); }
    .cons-dash { position: absolute; z-index: 2; top: -6px; bottom: -6px; width: 0; transform: translateX(-50%); border-left: 1.5px dashed #4b5563; }
    .cons-center-mark { position: absolute; z-index: 3; top: -10px; bottom: -10px; width: 2.5px; transform: translateX(-50%); border-radius: 2px; background: #2f3a40; }
    .cons-fill { position: absolute; z-index: 1; top: 0; bottom: 0; }
    .cons-ends { display: flex; align-items: center; justify-content: space-between; margin-top: 9px; color: #4b5563; font-size: 13px; }
    .cons-caption { margin: 14px 0 8px; color: #4b5563; font-size: 13.5px; line-height: 1.4; }
    .cons-status { color: #2f3a40; font-size: 20px; font-weight: 700; }
    .fructose-card { width: 100%; max-width: 420px; margin: 10px auto 20px; padding: 14px 16px 12px; border-radius: 12px; background: #fff; color: #2f3a40; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; text-align: center; }
    .fructose-graphic-wrap { display: flex; min-height: 118px; align-items: center; justify-content: center; margin-bottom: 12px; }
    .fructose-graphic-wrap svg { display: block; max-width: 100%; }
    .fructose-dots-row { display: flex; align-items: center; justify-content: center; gap: 38px; margin: 6px 0 22px; }
    .fructose-dot { box-sizing: border-box; width: 44px; height: 44px; border: 3.5px solid; border-radius: 50%; background: #fff; box-shadow: inset 0 2px 5px rgb(0 0 0 / .1); }
    .fructose-dot-0 { border-color: #8cd952; }
    .fructose-dot-0.is-active { border-color: #8cd952; background: #8cd952; }
    .fructose-dot-1 { border-color: #4be0d5; }
    .fructose-dot-1.is-active { border-color: #4be0d5; background: #4be0d5; }
    .fructose-dot-2 { border-color: #f97316; }
    .fructose-dot-2.is-active { border-color: #f97316; background: #f97316; }
    .fructose-caption { margin: 12px 0 8px; color: #4b5563; font-size: 13.5px; }
    .fructose-status { color: #2f3a40; font-size: 20px; font-weight: 700; }
    .demo-ayurveda-page { max-width: 960px; margin: 0 auto; padding: 28px 24px 48px; color: #111827; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
    .demo-ayurveda-header { margin-bottom: 28px; }
    .demo-ayurveda-header h1 { margin: 0 0 6px; color: #111827; font-size: 28px; font-weight: 800; letter-spacing: -.02em; }
    .demo-ayurveda-subtitle { margin: 0; color: #6b7280; font-size: 13.5px; }
    .demo-ayurveda-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; margin: 36px 0 34px; text-align: center; }
    .demo-dosha-card { display: flex; flex-direction: column; align-items: center; }
    .demo-dosha-name { margin: 0 0 10px; color: #111827; font-size: 24px; font-weight: 500; }
    .demo-dosha-icon { display: flex; align-items: center; justify-content: center; margin-bottom: 8px; }
    .demo-dosha-icon svg { display: block; max-width: 100%; }
    .demo-dosha-elements { margin-bottom: 6px; color: #374151; font-size: 14px; }
    .demo-dosha-percent { margin-bottom: 10px; color: #111827; font-size: 28px; font-weight: 500; }
    .demo-dosha-description { max-width: 250px; margin: 0; color: #374151; font-size: 13px; line-height: 1.45; }
    .demo-dosha-description strong { color: #111827; font-weight: 700; }
    .demo-ayurveda-simple { padding: 22px 24px; border: 1px solid #e5e7eb; border-radius: 12px; background: #fff; box-shadow: 0 1px 2px rgb(0 0 0 / .03); }
    .demo-ayurveda-simple h2 { margin: 0 0 10px; color: #111827; font-size: 16px; font-weight: 700; }
    .demo-ayurveda-simple p { margin: 0 0 12px; color: #374151; font-size: 13.5px; line-height: 1.55; }
    .demo-ayurveda-simple .demo-ayurveda-lead { margin-bottom: 12px; color: #111827; font-size: 14px; }
    .demo-ayurveda-simple p:last-child { margin-bottom: 0; }
    .demo-ayurveda-marker { margin-top: 10px !important; color: #6b7280 !important; font-size: 12.5px !important; }
    @media (max-width: 768px) { .demo-ayurveda-grid { grid-template-columns: 1fr; gap: 24px; } }
    .demo-sleep-page { max-width: 72rem; margin: 0 auto; color: hsl(var(--foreground)); }
    .demo-sleep-header { margin-bottom: 1.5rem; }
    .demo-sleep-header h1 { margin: 0; font-size: clamp(1.75rem, 4vw, 2.25rem); font-weight: 700; }
    .demo-sleep-header p { margin: .4rem 0 0; color: hsl(var(--muted-foreground)); }
    .demo-sleep-tabs { display: flex; flex-wrap: wrap; gap: .5rem; margin-bottom: 0; border-bottom: 1px solid hsl(var(--border)); }
    .demo-sleep-tab { border: 0; border-bottom: 2px solid transparent; padding: .7rem .85rem; background: transparent; color: hsl(var(--muted-foreground)); font: inherit; cursor: pointer; }
    .demo-sleep-tab[aria-selected="true"] { border-bottom-color: hsl(var(--primary)); color: hsl(var(--foreground)); font-weight: 600; }
    .demo-sleep-tab:focus-visible { outline: 2px solid hsl(var(--primary)); outline-offset: 2px; }
    .demo-sleep-card { margin-bottom: 1rem; border: 1px solid hsl(var(--border)); border-radius: .75rem; background: hsl(var(--card)); color: hsl(var(--card-foreground)); }
    .demo-sleep-card-body { padding: 1.25rem; }
    .demo-sleep-card h2 { margin: 0 0 .75rem; font-size: 1.1rem; font-weight: 600; }
    .demo-sleep-card p { margin: .45rem 0; line-height: 1.65; }
    .demo-sleep-note { color: hsl(var(--muted-foreground)); font-size: .9rem; }
    .demo-sleep-illustration { display: block; width: auto; max-width: min(100%, 12rem); height: 8rem; margin: 0 auto; object-fit: contain; }
    .demo-sleep-timebar-slot { padding: .5rem 1.25rem 0; }
    .timebar-root { position: relative; width: 100%; max-width: 680px; padding: 48px 0 24px; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; user-select: none; box-sizing: border-box; }
    .timebar-indicator { position: absolute; top: 0; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; pointer-events: none; z-index: 2; }
    .timebar-value { font-size: 26px; font-weight: 400; color: #2f404a; line-height: 1.15; white-space: nowrap; margin-bottom: 4px; }
    .timebar-arrow { width: 0; height: 0; border-left: 12px solid transparent; border-right: 12px solid transparent; border-top: 12px solid #2f404a; }
    .timebar-track { position: relative; height: 22px; width: 100%; border-radius: 999px; margin-top: 8px; }
    .timebar-track.is-editable { cursor: pointer; touch-action: none; }
    .timebar-track.is-editable:focus-visible { outline: 2px solid #2f404a; outline-offset: 6px; }
    .timebar-gradient { width: 100%; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #e5f8f6 0%, #4bf2df 100%); }
    .timebar-tick { position: absolute; top: -3px; bottom: -3px; width: 0; border-left: 1.5px dashed #273740; transform: translateX(-50%); pointer-events: none; }
    .timebar-labels { position: relative; height: 20px; margin-top: 6px; }
    .timebar-label { position: absolute; top: 0; font-size: 14px; font-weight: 700; color: #2f404a; line-height: 1; white-space: nowrap; }
  `;
  document.head.append(styles);

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);

  function createPhysicalActivityPredispositionHtml({ value = 65, status = "Average", leftLabel = "Moderate", rightLabel = "Active" } = {}) {
    const numericValue = Number(value);
    const clamped = Number.isFinite(numericValue) ? Math.min(100, Math.max(0, numericValue)) : 65;
    const width = Math.abs(clamped - 50);
    const fillStyle = clamped >= 50
      ? `left:50%;width:${width}%;border-radius:0 999px 999px 0`
      : `left:${clamped}%;width:${width}%;border-radius:999px 0 0 999px`;
    const couchIcon = `<svg width="44" height="32" viewBox="0 0 48 34" fill="none" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 14V9a3 3 0 0 1 3-3h26a3 3 0 0 1 3 3v5"/><path d="M6 18a3 3 0 0 1 3-3h30a3 3 0 0 1 3 3v6H6v-6Z"/><line x1="10" y1="11" x2="10" y2="15"/><line x1="38" y1="11" x2="38" y2="15"/><line x1="8" y1="24" x2="8" y2="29"/><line x1="40" y1="24" x2="40" y2="29"/></svg>`;
    const runnerIcon = `<svg width="44" height="34" viewBox="0 0 44 34" fill="none" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="25" cy="6" r="3.2"/><path d="m21 12-5 6 6 3m0-8 6 1 4-4m-10 11-4 7m4-7 6 3 2 6"/><line x1="8" y1="29" x2="34" y2="29"/></svg>`;
    const miniCouch = `<svg width="20" height="15" viewBox="0 0 48 34" fill="none" stroke="#4be0d5" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 14V9a3 3 0 0 1 3-3h26a3 3 0 0 1 3 3v5"/><path d="M6 18a3 3 0 0 1 3-3h30a3 3 0 0 1 3 3v6H6v-6Z"/><line x1="8" y1="24" x2="8" y2="29"/><line x1="40" y1="24" x2="40" y2="29"/></svg>`;
    const miniRunner = `<svg width="22" height="18" viewBox="0 0 44 34" fill="none" stroke="#4be0d5" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="25" cy="6" r="3.2"/><path d="m21 12-5 6 6 3m0-8 6 1 4-4m-10 11-4 7m4-7 6 3 2 6"/><line x1="8" y1="29" x2="34" y2="29"/></svg>`;

    return `<div class="pa-pred-card">
      <div class="pa-top-icons">${couchIcon}<span class="pa-top-divider" aria-hidden="true"></span>${runnerIcon}</div>
      <div class="pa-bar-wrap">
        <div class="pa-track" role="img" aria-label="Genetic predisposition: ${escapeHtml(status)}">
          <span class="pa-dash" style="left:25%"></span>
          <span class="pa-dash" style="left:75%"></span>
          <span class="pa-active-fill" style="${fillStyle}"></span>
          <span class="pa-center-mark" style="left:50%"></span>
        </div>
        <div class="pa-ends"><span class="pa-end-left">${miniCouch}<span>${escapeHtml(leftLabel)}</span></span><span class="pa-end-right"><span>${escapeHtml(rightLabel)}</span>${miniRunner}</span></div>
      </div>
      <p class="pa-caption">Your <strong>genetic predisposition</strong> compared to population average is</p>
      <div class="pa-status">${escapeHtml(status)}</div>
    </div>`;
  }

  window.createPhysicalActivityPredispositionHtml = createPhysicalActivityPredispositionHtml;

  const sportsIcons = {
    lungs: `<svg width="72" height="60" viewBox="0 0 80 66" fill="#2f3a40" aria-hidden="true"><rect x="37" y="4" width="6" height="20" rx="2"/><path d="M40 22C30 28 18 34 16 46c-2 10 6 16 13 12 6-4 8-14 8-24z"/><path d="M40 22c10 6 22 12 24 24 2 10-6 16-13 12-6-4-8-14-8-24z"/><path d="m24 40 10 4m-12 3 11 2m23-9-10 4m12 3-11 2" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    soccer: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="28" cy="14" r="4.5" fill="#2f3a40"/><path d="m24 21 9 4 8-5m-13 4-7 8 5 10m4-17 9 10-2 10" stroke="#2f3a40" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="34" r="8.5" fill="#2f3a40"/><path d="m48 27 3 5-3 5-4-3z" fill="#fff"/><circle cx="41" cy="38" r="1.8" fill="#fff"/><circle cx="54" cy="39" r="1.8" fill="#fff"/><circle cx="48" cy="42" r="1.8" fill="#fff"/><path d="M16 51h40" stroke="#2f3a40" stroke-width="4.5" stroke-linecap="round"/></svg>`,
    bicep: `<svg width="64" height="64" viewBox="0 0 64 64" fill="#2f3a40" aria-hidden="true"><circle cx="38" cy="16" r="6.5"/><path d="M32 24c-8 0-14 4-18 10-3 5 1 10 7 9l7-1c3 6 10 8 17 6s9-8 7-14c-3-7-11-10-20-10Z"/><path d="M19 33c2-4 7-4 9 0 1 3-3 6-7 5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    runner: `<svg width="58" height="64" viewBox="0 0 58 64" fill="none" aria-hidden="true"><circle cx="28" cy="14" r="4.5" fill="#2f3a40"/><path d="m24 21 8 3 7-5m-12 5-6 10 7 8m2-18 8 10 4 9" stroke="#2f3a40" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 50h26" stroke="#2f3a40" stroke-width="4" stroke-linecap="round"/></svg>`,
    weightlifter: `<svg width="68" height="64" viewBox="0 0 68 64" fill="none" aria-hidden="true"><circle cx="34" cy="18" r="5" fill="#2f3a40"/><path d="m24 20 10 6 10-6M34 26v12m0 0-8 14m8-14 8 14" stroke="#2f3a40" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 20h44" stroke="#2f3a40" stroke-width="3.5" stroke-linecap="round"/><rect x="9" y="12" width="5" height="16" rx="2" fill="#2f3a40"/><rect x="54" y="12" width="5" height="16" rx="2" fill="#2f3a40"/><rect x="14" y="14" width="4" height="12" rx="1.5" fill="#2f3a40"/><rect x="50" y="14" width="4" height="12" rx="1.5" fill="#2f3a40"/></svg>`,
    surfer: `<svg width="68" height="64" viewBox="0 0 68 64" fill="none" aria-hidden="true"><circle cx="35" cy="12" r="4.5" fill="#2f3a40"/><path d="m32 18-6 9 10 3 6-6m-13 3-9 9 7 9m7-15 6 10-4 8" stroke="#2f3a40" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 18c11 4 15 10 13 16-7 4-18 2-24-3z" fill="#2f3a40"/><path d="m46 23 8 6" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M12 53q6-5 12 0t12 0 12 0 10 0" stroke="#2f3a40" stroke-width="4" stroke-linecap="round"/></svg>`,
  };
  const crossCircle = `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="8.2" stroke="#f97316" stroke-width="1.8"/><path d="m7 7 6 6m0-6-6 6" stroke="#f97316" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const checkCircle = `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="8.2" stroke="#8cd952" stroke-width="1.8"/><path d="m6.5 10.2 2.5 2.6 4.8-5.2" stroke="#8cd952" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function createSportsPredispositionHtml({
    variant = "bar",
    icon = "lungs",
    direction = "right",
    value = 75,
    dotLevel = "high",
    status = "Average/Above average",
    caption,
  } = {}) {
    const iconSvg = sportsIcons[icon] || sportsIcons.lungs;
    const clamped = Number.isFinite(Number(value)) ? Math.min(100, Math.max(0, Number(value))) : 75;
    const dotIndex = ({ low: 0, medium: 1, high: 2 })[dotLevel] ?? 2;
    const captionHtml = caption === undefined
      ? `Your <strong>genetic predisposition</strong> ${variant === "dots" ? "is" : "compared to population average is"}`
      : escapeHtml(caption);
    let content;

    if (variant === "dots") {
      content = `<div class="sp-dots-row" role="img" aria-label="Genetic predisposition: ${escapeHtml(status)}">${[0, 1, 2].map((index) => `<span class="sp-dot sp-dot-${index}${index === dotIndex ? " is-active" : ""}"></span>`).join("")}</div><p class="sp-caption sp-caption-dots">${captionHtml}</p><div class="sp-status">${escapeHtml(status)}</div>`;
    } else {
      const isRight = direction !== "left";
      const fillLeft = isRight ? 50 : clamped;
      const fillWidth = Math.abs(clamped - 50);
      const fill = fillWidth > 0
        ? `<span class="sp-fill ${isRight ? "sp-fill-green" : "sp-fill-orange"}" style="left:${fillLeft}%;width:${fillWidth}%;border-radius:${isRight ? "0 999px 999px 0" : "999px 0 0 999px"}"></span>`
        : "";
      content = `<div class="sp-bar-wrap"><div class="sp-track" role="img" aria-label="${escapeHtml(status)}"><span class="sp-dash" style="left:25%"></span><span class="sp-dash" style="left:75%"></span><span class="sp-center-mark" style="left:50%"></span>${fill}</div><div class="sp-ends"><span class="sp-end-left">${crossCircle}<span>Below average</span></span><span class="sp-end-right"><span>Above average</span>${checkCircle}</span></div></div><p class="sp-caption">${captionHtml}</p><div class="sp-status">${escapeHtml(status)}</div>`;
    }

    return `<div class="sp-pred-card"><div class="sp-icon-wrap">${iconSvg}</div>${content}</div>`;
  }

  window.createSportsPredispositionHtml = createSportsPredispositionHtml;

  const sportsPredispositions = {
    "Aerobic Capacity": { variant: "bar", icon: "lungs", direction: "right", value: 75, status: "Average/Above average" },
    "Muscle Building": { variant: "dots", icon: "soccer", dotLevel: "high", status: "High" },
    "Endurance Sports": { variant: "bar", icon: "runner", direction: "right", value: 68, status: "Average/Above average" },
    Power: { variant: "bar", icon: "weightlifter", direction: "right", value: 68, status: "Average/Above average" },
    "Extreme Sports": { variant: "dots", icon: "surfer", dotLevel: "high", status: "High" },
  };

  const injuryGraphics = {
    heartRateRecovery: `<svg width="66" height="60" viewBox="0 0 66 60" aria-hidden="true"><path d="M33 54S6 37 6 19C6 9.5 13.5 4 21 4c5 0 9.5 2.8 12 6.5C35.5 6.8 40 4 45 4c7.5 0 15 5.5 15 15 0 18-27 35-27 35Z" fill="#2f3a40"/><path d="M10 27h12l4-10 6 19 5-13 4 4h15" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    heartRateIncrease: `<svg width="66" height="60" viewBox="0 0 66 60" aria-hidden="true"><path d="M33 54S6 37 6 19C6 9.5 13.5 4 21 4c5 0 9.5 2.8 12 6.5C35.5 6.8 40 4 45 4c7.5 0 15 5.5 15 15 0 18-27 35-27 35Z" fill="#2f3a40"/><path d="m16 33 11-10 8 7 11-12m-7-1h8v8" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    creatineKinase: `<svg width="150" height="96" viewBox="0 0 160 96" aria-hidden="true"><path d="M18 48c10-24 40-30 70-24 14 3 24 10 34 20v12c-10 8-22 16-38 19-28 6-56-3-66-27Z" fill="#f26b7a"/><path d="M14 48c8-16 34-20 62-16-16 8-18 24-2 32-28 4-52-2-60-16Z" fill="#e0485b" opacity=".6"/><g fill="#f89ba6" stroke="#d93b4f" stroke-width="2"><circle cx="78" cy="32" r="11"/><circle cx="98" cy="34" r="10"/><circle cx="80" cy="51" r="12"/><circle cx="101" cy="53" r="10"/><circle cx="86" cy="68" r="9"/></g><g fill="#c92a3e"><circle cx="78" cy="32" r="2.2"/><circle cx="83" cy="35" r="1.6"/><circle cx="98" cy="34" r="2.2"/><circle cx="102" cy="37" r="1.6"/><circle cx="80" cy="51" r="2.4"/><circle cx="85" cy="54" r="1.8"/><circle cx="101" cy="53" r="2.2"/><circle cx="104" cy="56" r="1.6"/><circle cx="86" cy="68" r="2"/></g><path d="m108 38 34-4v14l-34 4zm14-3 26-3v13l-26 4z" fill="#e64e61"/><path d="m126 40 7-12 5 11 11-4-8 12 5 8-12-6-7 7 4-12z" fill="#ffd166" stroke="#f59e0b" stroke-width="1.2"/><circle cx="149" cy="57" r="3" fill="#f26b7a"/><circle cx="153" cy="65" r="2.2" fill="#f89ba6"/></svg>`,
    lactateDehydrogenase: `<svg width="150" height="96" viewBox="0 0 160 96" aria-hidden="true"><path d="M12 48c23-26 53-28 68-28s45 2 68 28c-23 26-53 28-68 28S35 74 12 48Z" fill="#f78c98"/><path d="M22 48c20-17 42-19 58-19s38 2 58 19c-20 17-42 19-58 19s-38-2-58-19Z" fill="#fa9fa9"/><rect x="14" y="41" width="132" height="14" rx="7" fill="#d6455a"/><path d="M20 48h120" stroke="#fbd5d9" stroke-width="2" stroke-dasharray="5 5"/><path d="m80 37 5 7 8-1-6 6 5 7-8-3-4 6-4-6-8 3 5-7-6-6 8 1z" fill="#ffd166" stroke="#f59e0b" stroke-width="1.2"/><circle cx="26" cy="28" r="2.5" fill="#f78c98"/><circle cx="18" cy="35" r="3" fill="#f26b7a"/><circle cx="10" cy="58" r="2.6" fill="#e0485b"/></svg>`,
    muscleInflammation: `<svg width="96" height="96" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#fde2df"/><circle cx="36" cy="34" r="16" fill="#f9c0b8"/><circle cx="68" cy="36" r="15" fill="#f7a9a3"/><circle cx="32" cy="66" r="14" fill="#f7a9a3"/><circle cx="64" cy="66" r="17" fill="#f9c0b8"/><circle cx="50" cy="50" r="13" fill="#fcd5cf"/><g fill="#f0544f"><circle cx="34" cy="32" r="4.2"/><circle cx="40" cy="26" r="2.2"/><circle cx="70" cy="36" r="4"/><circle cx="64" cy="30" r="2"/><circle cx="30" cy="67" r="3.5"/><circle cx="66" cy="65" r="4.5"/><circle cx="58" cy="72" r="2.3"/><circle cx="50" cy="49" r="3.4"/><circle cx="82" cy="58" r="2.8"/></g></svg>`,
    achillesInjury: `<svg width="130" height="96" viewBox="0 0 140 100" aria-hidden="true"><path d="m46 12 14 0c2 12 4 22 14 32 14 12 30 18 48 24 6 2 6 10-2 11-24 2-48-1-66-7-8-3-10-10-10-20V24c0-6 1-10 2-12Z" fill="#f6cba4"/><circle cx="51" cy="54" r="8.5" fill="#e5252a"/><path d="m34 8 12 14-8 1 10 13-17-14 8-2zm28-4 10 14-7 1 10 13-16-14 7-2z" fill="#e5252a"/></svg>`,
  };
  const injuryPredispositions = {
    "Heart Rate Recovery": { graphic: "heartRateRecovery", direction: "left", value: 30, fillStyle: "solid", fillColor: "orange", status: "Average/Low", showEndIcons: true, leftIconColor: "#f97316", rightIconColor: "#8cd952" },
    "Heart Rate Increase": { graphic: "heartRateIncrease", direction: "right", value: 85, fillStyle: "solid", fillColor: "orange", status: "High", showEndIcons: true, leftIconColor: "#8cd952", rightIconColor: "#f97316" },
    "Creatine Kinase": { graphic: "creatineKinase", direction: "right", value: 60, fillStyle: "gradient", fillColor: "orange", status: "Average", showEndIcons: false, caption: "Your predisposition to have elevated creatine kinase associated with muscle damage compared to the population average is" },
    "Lactate Dehydrogenase": { graphic: "lactateDehydrogenase", direction: "right", value: 75, fillStyle: "gradient", fillColor: "orange", status: "Average/High", showEndIcons: false, caption: "Your predisposition to have elevated lactate dehydrogenase associated with muscle damage compared to the population average is" },
    "Muscle Inflammation": { graphic: "muscleInflammation", direction: "right", value: 90, fillStyle: "gradient", fillColor: "orange", status: "High", showEndIcons: false, caption: "Your predisposition to have elevated muscle inflammation associated with muscle damage compared to the population average is" },
    "Achilles Injury": { graphic: "achillesInjury", direction: "left", value: 28, fillStyle: "gradient", fillColor: "green", status: "Average", showEndIcons: false, caption: "Your genetic predisposition compared to population average is" },
  };

  function createInjuryPredispositionHtml({
    graphic = "heartRateRecovery",
    direction = "left",
    value = 30,
    fillStyle = "solid",
    fillColor = "orange",
    status = "Average/Low",
    caption,
    showEndIcons = true,
    leftIconColor = "#f97316",
    rightIconColor = "#8cd952",
  } = {}) {
    const graphicSvg = injuryGraphics[graphic] || injuryGraphics.heartRateRecovery;
    const numericValue = Number(value);
    const clamped = Number.isFinite(numericValue) ? Math.min(100, Math.max(0, numericValue)) : 30;
    const isRight = direction !== "left";
    const fillLeft = isRight ? 50 : clamped;
    const fillWidth = Math.abs(clamped - 50);
    const validColor = (color, fallback) => /^#[0-9a-f]{6}$/i.test(color) ? color : fallback;
    const mainColor = fillColor === "green" ? "#7ed321" : "#ff7315";
    const color = validColor(mainColor, "#ff7315");
    const softColor = fillColor === "green" ? "rgba(126, 211, 33, 0.12)" : "rgba(255, 115, 21, 0.12)";
    const gradient = isRight
      ? `linear-gradient(90deg, ${softColor} 0%, ${color} 100%)`
      : `linear-gradient(270deg, ${softColor} 0%, ${color} 100%)`;
    const fill = fillWidth > 0
      ? `<span class="inj-fill" style="left:${fillLeft}%;width:${fillWidth}%;background:${fillStyle === "gradient" ? gradient : color};border-radius:${isRight ? "0 999px 999px 0" : "999px 0 0 999px"}"></span>`
      : "";
    const safeLeftColor = validColor(leftIconColor, "#f97316");
    const safeRightColor = validColor(rightIconColor, "#8cd952");
    const cross = `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="8" stroke="${safeLeftColor}" stroke-width="1.8"/><path d="m7 7 6 6m0-6-6 6" stroke="${safeLeftColor}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
    const check = `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="8" stroke="${safeRightColor}" stroke-width="1.8"/><path d="m6.5 10.2 2.5 2.6 4.8-5.2" stroke="${safeRightColor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const captionHtml = caption === undefined
      ? `Your <strong>genetic predisposition</strong> compared to population average is`
      : escapeHtml(caption);

    return `<div class="inj-pred-card">
      <div class="inj-graphic-wrap">${graphicSvg}</div>
      <div class="inj-bar-wrap"><div class="inj-track" role="img" aria-label="${escapeHtml(status)}"><span class="inj-dash" style="left:25%"></span><span class="inj-dash" style="left:75%"></span><span class="inj-center-mark" style="left:50%"></span>${fill}</div>
        <div class="inj-ends"><span class="inj-end-left">${showEndIcons ? cross : ""}<span>Low</span></span><span class="inj-end-right"><span>High</span>${showEndIcons ? check : ""}</span></div>
      </div>
      <p class="inj-caption">${captionHtml}</p><div class="inj-status">${escapeHtml(status)}</div>
    </div>`;
  }

  window.createInjuryPredispositionHtml = createInjuryPredispositionHtml;

  const consumptionGraphics = {
    coffee: `<svg width="84" height="78" viewBox="0 0 90 84" aria-hidden="true"><path d="M33 22c-4-6 4-10 0-16m12 16c-4-7 4-11 0-18m11 18c-4-6 4-10 0-15" fill="none" stroke="#6e473b" stroke-width="3.6" stroke-linecap="round"/><path d="M20 30h48v24c0 9-8 15-18 15H38c-10 0-18-6-18-15z" fill="#5b372b"/><path d="M44 30h24v24c0 9-8 15-18 15h-6z" fill="#7a4b3a"/><path d="M68 36h7c6 0 9 4 9 9s-3 9-9 9h-7" fill="none" stroke="#5b372b" stroke-width="4.8" stroke-linejoin="round"/><path d="M16 73h58" stroke="#6e473b" stroke-width="4.2" stroke-linecap="round"/></svg>`,
    beer: `<svg width="82" height="86" viewBox="0 0 86 88" aria-hidden="true"><path d="M20 20c-2-8 6-12 12-8 3-6 12-6 15 0 6-4 14-1 13 6 6 0 8 8 2 11H22c-6-2-6-8-2-9Z" fill="#fff" stroke="#2f3a40" stroke-width="4" stroke-linejoin="round"/><rect x="20" y="28" width="42" height="46" rx="5" fill="#fff" stroke="#2f3a40" stroke-width="4.5"/><rect x="24" y="37" width="34" height="33" rx="2" fill="#f5b800"/><rect x="29" y="42" width="5" height="11" rx="2.5" fill="#fff3b0"/><rect x="35" y="49" width="4" height="8" rx="2" fill="#fff3b0"/><circle cx="49" cy="45" r="2.2" fill="#e09f00"/><circle cx="50" cy="58" r="2" fill="#e09f00"/><path d="M62 36h7c6 0 9 4 9 9s-3 9-9 9h-7" fill="none" stroke="#2f3a40" stroke-width="4.5"/><path d="M14 77h58" stroke="#2f3a40" stroke-width="4.5" stroke-linecap="round"/></svg>`,
    cigarette: `<svg width="86" height="76" viewBox="0 0 90 78" aria-hidden="true"><path d="M27 32c-5-8 3-14-1-23-2-4 0-7 2-8" fill="none" stroke="#f3d9b1" stroke-width="3.2" stroke-linecap="round"/><rect x="27" y="35" width="11" height="9" rx="1" fill="#f59e0b"/><rect x="38" y="35" width="36" height="9" rx="1.5" fill="#f3e1b8"/><path d="M74 35v9" stroke="#d1d5db" stroke-width="2"/></svg>`,
    cannabis: `<svg width="76" height="76" viewBox="0 0 80 80" aria-hidden="true"><g fill="#0f8a5f"><path d="M40 12c4 12 4 22 0 30-4-8-4-18 0-30Z"/><path d="M40 41c-10-9-20-13-30-13 6 7 14 12 22 15-8 1-14 4-18 8 10 2 19-2 26-7Zm0 0c10-9 20-13 30-13-6 7-14 12-22 15 8 1 14 4 18 8-10 2-19-2-26-7Z"/><path d="M38 38C28 28 18 20 8 18c4 8 12 15 21 19-9-1-17 0-23 4 9 4 21 3 31 0Zm4 0c10-10 20-18 30-20-4 8-12 15-21 19 9-1 17 0 23 4-9 4-21 3-31 0Z" fill="#18a36f"/><path d="M40 43v25" stroke="#18a36f" stroke-width="3.4"/></g></svg>`,
    dice: `<svg width="84" height="78" viewBox="0 0 88 82" aria-hidden="true"><rect x="32" y="10" width="42" height="42" rx="6" fill="#d97724" stroke="#9a4a10" stroke-width="2.5"/><g fill="#fff"><circle cx="42" cy="22" r="3.6"/><circle cx="53" cy="21" r="3.6"/><circle cx="64" cy="22" r="3.6"/><circle cx="43" cy="34" r="3.6"/><circle cx="54" cy="33" r="3.6"/><circle cx="64" cy="34" r="3.6"/></g><rect x="14" y="38" width="32" height="32" rx="5" fill="#e05a36" stroke="#a83216" stroke-width="2.5"/><g fill="#fff"><circle cx="22" cy="47" r="3.1"/><circle cx="38" cy="47" r="3.1"/><circle cx="30" cy="54" r="3.1"/><circle cx="22" cy="61" r="3.1"/><circle cx="38" cy="61" r="3.1"/></g></svg>`,
    lollipop: `<svg width="78" height="84" viewBox="0 0 80 88" aria-hidden="true"><rect x="37" y="48" width="6" height="34" rx="3" fill="#fde68a"/><circle cx="40" cy="32" r="25" fill="#f59e0b"/><circle cx="40" cy="32" r="20" fill="#fff"/><path d="M40 32c-8-10 6-18 14-10 6 7 2 22-10 24-12 2-22-8-18-20 4-10 20-12 26-2" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/><path d="M40 32c6-7-4-14-12-8-7 6-4 19 8 22" fill="none" stroke="#14b8a6" stroke-width="5" stroke-linecap="round"/></svg>`,
  };
  const consumptionPredispositions = {
    "Caffeine Metabolism": { variant: "dots3", graphic: "coffee", activeIndex: 2, caption: "Your genetics predispose you to have a:", status: "Fast metabolism" },
    "Alcohol Metabolism": { variant: "dots5", graphic: "beer", activeIndex: 2, caption: "Your genetics predispose you to have a:", status: "Moderate metabolism" },
    "Nicotine Consumption": { variant: "bar", graphic: "cigarette", direction: "right", value: 60, fillStyle: "solid", fillColor: "orange", caption: "Your genetic predisposition compared to population average is", status: "Medium" },
    "Marijuana Consumption": { variant: "bar", graphic: "cannabis", direction: "left", value: 33, fillStyle: "gradient", fillColor: "green", caption: "Your genetic predisposition compared to population average is", status: "Medium" },
    Gambling: { variant: "bar", graphic: "dice", direction: "right", value: 85, fillStyle: "gradient", fillColor: "orange", caption: "Your genetic predisposition compared to population average is", status: "High" },
    "Sugar Consumption": { variant: "bar", graphic: "lollipop", direction: "left", value: 33, fillStyle: "gradient", fillColor: "green", caption: "Your genetic predisposition compared to population average is", status: "Medium" },
  };

  function createConsumptionPredispositionHtml({
    variant = "dots3",
    graphic = "coffee",
    activeIndex = 2,
    direction = "right",
    value = 60,
    fillStyle = "gradient",
    fillColor = "orange",
    caption = "Your genetics predispose you to have a:",
    status = "Fast metabolism",
  } = {}) {
    const graphicSvg = consumptionGraphics[graphic] || consumptionGraphics.coffee;
    const safeStatus = escapeHtml(status);
    let indicator;
    if (variant === "dots3" || variant === "dots5") {
      const count = variant === "dots3" ? 3 : 5;
      const index = Number.isInteger(activeIndex) ? Math.min(count - 1, Math.max(0, activeIndex)) : 2;
      indicator = `<div class="cons-dots-row cons-dots-${count}" role="img" aria-label="${safeStatus}">${Array.from({ length: count }, (_, dot) => `<span class="cons-dot cons-dot${count}-${dot}${dot === index ? " is-active" : ""}"></span>`).join("")}</div>`;
    } else {
      const rawValue = Number(value);
      const clamped = Number.isFinite(rawValue) ? Math.min(100, Math.max(0, rawValue)) : 60;
      const isRight = direction !== "left";
      const fillWidth = Math.abs(clamped - 50);
      const fillLeft = isRight ? 50 : clamped;
      const solidColor = fillColor === "green" ? "#7ed321" : "#ff7315";
      const softColor = fillColor === "green" ? "rgba(126, 211, 33, 0.12)" : "rgba(255, 115, 21, 0.16)";
      const gradient = isRight
        ? `linear-gradient(90deg, ${softColor} 0%, ${solidColor} 100%)`
        : `linear-gradient(270deg, ${softColor} 0%, ${solidColor} 100%)`;
      const fill = fillWidth > 0
        ? `<span class="cons-fill" style="left:${fillLeft}%;width:${fillWidth}%;background:${fillStyle === "gradient" ? gradient : solidColor};border-radius:${isRight ? "0 999px 999px 0" : "999px 0 0 999px"}"></span>`
        : "";
      indicator = `<div class="cons-bar-wrap"><div class="cons-track" role="img" aria-label="${safeStatus}"><span class="cons-dash" style="left:25%"></span><span class="cons-dash" style="left:75%"></span><span class="cons-center-mark" style="left:50%"></span>${fill}</div><div class="cons-ends"><span>Low</span><span>High</span></div></div>`;
    }
    return `<div class="cons-pred-card"><div class="cons-graphic-wrap">${graphicSvg}</div>${indicator}<p class="cons-caption">${escapeHtml(caption)}</p><div class="cons-status">${safeStatus}</div></div>`;
  }

  window.createConsumptionPredispositionHtml = createConsumptionPredispositionHtml;

  function createFructoseIntoleranceHtml({
    activeIndex = 0,
    caption = "Your genetic predisposition is",
    status = "Low",
  } = {}) {
    const index = Number.isInteger(activeIndex) ? Math.min(2, Math.max(0, activeIndex)) : 0;
    const safeStatus = escapeHtml(status);
    const pear = `<svg width="132" height="120" viewBox="0 0 140 130" aria-hidden="true">
      <path d="M68 30 C66 20 67 14 72 10" fill="none" stroke="#cfa06b" stroke-width="7" stroke-linecap="round"/>
      <path d="M63 26 C48 20 36 26 32 38 C46 40 57 35 63 26 Z" fill="#65c42a" stroke="#2f3a40" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M70 22 C82 22 86 34 88 42 C94 58 106 68 106 88 C106 104 92 114 74 114 C56 114 44 104 44 88 C44 70 55 60 60 44 C62 34 64 22 70 22 Z" fill="#eef7e6" stroke="#2f3a40" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M62 56 C72 50 88 56 94 72 C98 86 92 102 76 104 C64 104 58 92 60 78 C61 70 58 62 62 56 Z" fill="#e3f2d6"/>
      <g transform="translate(26, 76)"><circle cx="16" cy="16" r="15" fill="#fff" stroke="#2f3a40" stroke-width="3.5"/><line x1="16" y1="8" x2="16" y2="18" stroke="#2f3a40" stroke-width="3.8" stroke-linecap="round"/><circle cx="16" cy="24" r="2.2" fill="#2f3a40"/></g>
    </svg>`;
    const dots = [0, 1, 2].map((dot) => `<span class="fructose-dot fructose-dot-${dot}${dot === index ? " is-active" : ""}"></span>`).join("");
    return `<div class="fructose-card"><div class="fructose-graphic-wrap">${pear}</div><div class="fructose-dots-row" role="img" aria-label="Fructose intolerance: ${safeStatus}">${dots}</div><p class="fructose-caption">${escapeHtml(caption)}</p><div class="fructose-status">${safeStatus}</div></div>`;
  }

  window.createFructoseIntoleranceHtml = createFructoseIntoleranceHtml;

  function updateTraitIllustration() {
    const activeTab = Array.from(root.querySelectorAll(".intolerance-tabs [role=tab], .vitamins-tabs [role=tab]"))
      .find((tab) => tab.getAttribute("data-state") === "active");
    const illustration = activeTab && illustrations[activeTab.textContent.trim()];
    const panel = root.querySelector('[role="tabpanel"][data-state="active"]');
    if (!panel) return;

    const current = panel.querySelector(".demo-trait-illustration");
    if (!illustration) {
      current?.remove();
      return;
    }

    if (current?.dataset.illustration === illustration.file) return;
    current?.remove();

    const slot = document.createElement("div");
    slot.className = "demo-trait-illustration";
    slot.dataset.illustration = illustration.file;
    const image = document.createElement("img");
    image.src = assetUrl(illustration.file);
    image.alt = illustration.alt;
    image.loading = "lazy";
    slot.append(image);

    const variantsSummary = panel.querySelector(".flex.items-center.gap-2.text-sm.text-muted-foreground.mb-4");
    if (variantsSummary) panel.insertBefore(slot, variantsSummary);
    else panel.prepend(slot);
  }

  function updateFructoseIntolerance() {
    const tabs = root.querySelector(".intolerance-tabs");
    const activeTab = tabs && Array.from(tabs.querySelectorAll('[role="tab"]'))
      .find((tab) => tab.getAttribute("data-state") === "active");
    const label = activeTab?.textContent.trim();
    if (!activeTab || !["Fructose Intolerance", "Hereditary Fructose Intolerance"].includes(label)) return;

    const panelId = activeTab.getAttribute("aria-controls");
    const panel = panelId
      ? document.getElementById(panelId)
      : tabs.parentElement?.querySelector('[role="tabpanel"][data-state="active"]');
    if (!panel || panel.querySelector(".fructose-card")) return;

    const slot = document.createElement("div");
    slot.innerHTML = createFructoseIntoleranceHtml({ activeIndex: 0, status: "Low" });
    const card = slot.firstElementChild;
    const variantsSummary = panel.querySelector(".flex.items-center.gap-2.text-sm.text-muted-foreground.mb-4");
    if (variantsSummary) panel.insertBefore(card, variantsSummary);
    else panel.prepend(card);
  }

  function updatePhysicalActivityPredisposition() {
    const tabs = root.querySelector(".sports-performance-tabs");
    const activeTab = tabs && Array.from(tabs.querySelectorAll('[role="tab"]'))
      .find((tab) => tab.getAttribute("data-state") === "active");
    const panel = root.querySelector('[role="tabpanel"][data-state="active"]');
    if (!panel) return;

    const existing = panel.querySelector(".pa-pred-card");
    if (!activeTab || activeTab.textContent.trim() !== "Physical Activity") {
      existing?.remove();
      return;
    }
    if (existing) return;

    const slot = document.createElement("div");
    slot.innerHTML = createPhysicalActivityPredispositionHtml();
    const card = slot.firstElementChild;
    const variantsSummary = panel.querySelector(".flex.items-center.gap-2.text-sm.text-muted-foreground.mb-4");
    if (variantsSummary) panel.insertBefore(card, variantsSummary);
    else panel.prepend(card);
  }

  function updateSportsPredisposition() {
    const tabs = root.querySelector(".sports-performance-tabs");
    const activeTab = tabs && Array.from(tabs.querySelectorAll('[role="tab"]'))
      .find((tab) => tab.getAttribute("data-state") === "active");
    const panel = root.querySelector('[role="tabpanel"][data-state="active"]');
    if (!panel) return;

    const existing = panel.querySelector(".sp-pred-card");
    const options = activeTab && sportsPredispositions[activeTab.textContent.trim()];
    if (!options) {
      existing?.remove();
      return;
    }
    if (existing) return;

    const slot = document.createElement("div");
    slot.innerHTML = createSportsPredispositionHtml(options);
    const card = slot.firstElementChild;
    const variantsSummary = panel.querySelector(".flex.items-center.gap-2.text-sm.text-muted-foreground.mb-4");
    if (variantsSummary) panel.insertBefore(card, variantsSummary);
    else panel.prepend(card);
  }

  function updateInjuryPredisposition() {
    const tabs = root.querySelector(".sports-performance-tabs");
    const activeTab = tabs && Array.from(tabs.querySelectorAll('[role="tab"]'))
      .find((tab) => tab.getAttribute("data-state") === "active");
    const panel = root.querySelector('[role="tabpanel"][data-state="active"]');
    if (!panel) return;

    const existing = panel.querySelector(".inj-pred-card");
    const options = activeTab && injuryPredispositions[activeTab.textContent.trim()];
    if (!options) {
      existing?.remove();
      return;
    }
    if (existing) return;

    const slot = document.createElement("div");
    slot.innerHTML = createInjuryPredispositionHtml(options);
    const card = slot.firstElementChild;
    const variantsSummary = panel.querySelector(".flex.items-center.gap-2.text-sm.text-muted-foreground.mb-4");
    if (variantsSummary) panel.insertBefore(card, variantsSummary);
    else panel.prepend(card);
  }

  function updateConsumptionPredisposition() {
    const tabs = root.querySelector(".addictions-risk-tabs");
    const activeTab = tabs && Array.from(tabs.querySelectorAll('[role="tab"]'))
      .find((tab) => tab.getAttribute("data-state") === "active");
    const panelId = activeTab && activeTab.getAttribute("aria-controls");
    const panel = panelId
      ? document.getElementById(panelId)
      : tabs?.parentElement?.querySelector('[role="tabpanel"][data-state="active"]');
    if (!panel) return;

    const existing = panel.querySelector(".cons-pred-card");
    const options = activeTab && consumptionPredispositions[activeTab.textContent.trim()];
    if (!options) {
      existing?.remove();
      return;
    }
    if (existing) return;

    const slot = document.createElement("div");
    slot.innerHTML = createConsumptionPredispositionHtml(options);
    const card = slot.firstElementChild;
    const variantsSummary = panel.querySelector(".flex.items-center.gap-2.text-sm.text-muted-foreground.mb-4");
    if (variantsSummary) panel.insertBefore(card, variantsSummary);
    else panel.prepend(card);
  }

  function renderAyurvedaPage() {
    const vataIcon = `<svg width="110" height="86" viewBox="0 0 116 92" aria-hidden="true"><circle cx="44" cy="46" r="34" fill="#a58bbd"/><g stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity=".85"><path d="M32 34c-8 4-8 14 0 18"/><path d="M26 42c-6 2-6 8 0 10"/><circle cx="34" cy="58" r="2.2" fill="#fff" stroke="none"/></g><circle cx="72" cy="46" r="34" fill="#3999e6"/><g stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M58 38h24c5 0 5-7 0-7"/><path d="M56 46h30c5 0 5 7 0 7"/><path d="M60 54h18c4 0 4 6 0 6"/></g></svg>`;
    const pittaIcon = `<svg width="110" height="86" viewBox="0 0 116 92" aria-hidden="true"><circle cx="44" cy="46" r="34" fill="#6ce0ec"/><path d="M40 28c-6 10-10 16-10 22s5 10 10 10 10-4 10-10-4-12-10-22Z" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="72" cy="46" r="34" fill="#f5cda8"/><path d="M72 26c8 10 14 18 12 27-2 7-8 10-12 10-5 0-11-4-12-11-1-6 4-11 6-16 2 6 5 2 6-10Z" fill="#ef5a29"/><path d="M72 42c4 5 6 10 4 14-1 3-3 4-4 4-3 0-5-2-5-5 0-4 3-7 5-13Z" fill="#ffc107"/></svg>`;
    const kaphaIcon = `<svg width="110" height="86" viewBox="0 0 116 92" aria-hidden="true"><circle cx="44" cy="46" r="34" fill="#6ce0ec"/><path d="M40 28c-6 10-10 16-10 22s5 10 10 10 10-4 10-10-4-12-10-22Z" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="72" cy="46" r="34" fill="#b7e06c"/><path d="M72 28c14 4 18 20 6 32-14-4-18-18-6-32Z" fill="#52b755"/><path d="m72 32 2 24m-4-14-7 3m12-2 7-2" fill="none" stroke="#d7f5b0" stroke-width="2" stroke-linecap="round"/></svg>`;
    return `<main class="demo-ayurveda-page">
      <header class="demo-ayurveda-header"><h1>Ayurveda</h1><p class="demo-ayurveda-subtitle">Traditional Indian medicine typology based on genetic variants</p></header>
      <section class="demo-ayurveda-grid" aria-label="Ayurvedic dosha typology">
        <article class="demo-dosha-card"><h2 class="demo-dosha-name">Vata</h2><div class="demo-dosha-icon">${vataIcon}</div><div class="demo-dosha-elements">Ether-Air</div><div class="demo-dosha-percent">32.7%</div><p class="demo-dosha-description">It is the combination of the element space and air. They are people who are <strong>constantly changing</strong>. They have an <strong>energetic and creative</strong> mind.</p></article>
        <article class="demo-dosha-card"><h2 class="demo-dosha-name">Pitta</h2><div class="demo-dosha-icon">${pittaIcon}</div><div class="demo-dosha-elements">Water-Fire</div><div class="demo-dosha-percent">43.3%</div><p class="demo-dosha-description">This typology is the combination of fire and water. They are characterized by being <strong>assertive people</strong> and by having <strong>great determination</strong>.</p></article>
        <article class="demo-dosha-card"><h2 class="demo-dosha-name">Kapha</h2><div class="demo-dosha-icon">${kaphaIcon}</div><div class="demo-dosha-elements">Water-Earth</div><div class="demo-dosha-percent">24%</div><p class="demo-dosha-description">This dosha is the combination of the earth and water element. It is predominant in <strong>stable</strong> and <strong>calm people</strong>.</p></article>
      </section>
      <section class="demo-ayurveda-simple"><h2>Ayurveda</h2>
        <p class="demo-ayurveda-lead"><strong>Ayurvedic typology (Vata, Pitta, Kapha) shows a genetic correlation with SNP variants and the PGM1 gene.</strong></p>
        <p><em>Ayurveda is the name given to the traditional Indian medicine. It is considered to be the oldest healing science (5000 years old). It is main goal is to balance and preserve health (both physically and mentally) through natural products and healthy lifestyles.</em></p>
        <p>This analysis is based on the study of genetic variants (SNPs) of individuals classified based on their typology. This study included those people whose typology classification was the same under senior Ayurvedic physicians and under a software developed from classical Ayurvedic literature (greater rigor) (262 men).</p>
        <p>Subsequently, a principal component analysis (PCA) was performed using these SNPs as variables to classify the individuals in their selected groups (Vata, Pitta, Kapha). These findings were then validated with 297 additional samples (study replication) observing that the PGM1 gene correlates with Pitta phenotype as described in the ancient text of Caraka Samhita, suggesting that the phenotypic classification of traditional medicine of the India has a genetic basis and that traditional Indian medicine resonates with personalized medicine.</p>
        <p class="demo-ayurveda-marker">Related gene marker: <strong>PGM1</strong> correlates with Pitta phenotype as described in the Caraka Samhita; findings validated across 297 replication samples.</p>
      </section>
    </main>`;
  }

  function mountAyurvedaPage() {
    for (const host of root.querySelectorAll("[data-demo-ayurveda-root]")) {
      if (host.dataset.demoAyurvedaMounted) continue;
      host.innerHTML = renderAyurvedaPage();
      host.dataset.demoAyurvedaMounted = "true";
    }
  }

  const observer = new MutationObserver(() => {
    updateTraitIllustration();
    mountAyurvedaPage();
  });
  observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-state"] });
  updateTraitIllustration();
  mountAyurvedaPage();
  const fructoseIntoleranceObserver = new MutationObserver(updateFructoseIntolerance);
  fructoseIntoleranceObserver.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-state"] });
  updateFructoseIntolerance();
  const sportsObserver = new MutationObserver(updatePhysicalActivityPredisposition);
  sportsObserver.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-state"] });
  updatePhysicalActivityPredisposition();
  const sportsPredispositionObserver = new MutationObserver(updateSportsPredisposition);
  sportsPredispositionObserver.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-state"] });
  updateSportsPredisposition();
  const injuryPredispositionObserver = new MutationObserver(updateInjuryPredisposition);
  injuryPredispositionObserver.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-state"] });
  updateInjuryPredisposition();
  const consumptionPredispositionObserver = new MutationObserver(updateConsumptionPredisposition);
  consumptionPredispositionObserver.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-state"] });
  updateConsumptionPredisposition();
})();
