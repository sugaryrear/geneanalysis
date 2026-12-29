(() => {
  const root = document.getElementById("root");
  if (!root) return;

  const styles = document.createElement("style");
  styles.textContent = `
    .demo-data-page { max-width: 76rem; margin: 0 auto; color: hsl(var(--foreground)); }
    .demo-data-header { margin-bottom: 1.25rem; }
    .demo-data-header h1 { margin: 0; font-size: clamp(1.75rem, 4vw, 2.25rem); font-weight: 700; }
    .demo-data-header p { margin: .4rem 0 0; color: hsl(var(--muted-foreground)); }
    .demo-data-tabs { display: flex; flex-wrap: wrap; gap: .35rem; padding: .25rem; margin-bottom: 1rem; border-radius: .6rem; background: hsl(var(--muted)); }
    .demo-data-tab { border: 0; border-radius: .4rem; padding: .55rem .75rem; background: transparent; color: hsl(var(--muted-foreground)); font: inherit; font-size: .9rem; cursor: pointer; }
    .demo-data-tab[aria-selected="true"] { background: hsl(var(--background)); color: hsl(var(--foreground)); font-weight: 600; box-shadow: 0 1px 2px rgb(0 0 0 / .08); }
    .demo-data-tab:focus-visible { outline: 2px solid hsl(var(--primary)); outline-offset: 2px; }
    .demo-data-panel[hidden] { display: none !important; }
    .demo-data-card { margin: 0 0 1rem; padding: 1.1rem 1.2rem; border: 1px solid hsl(var(--border)); border-radius: .75rem; background: hsl(var(--card)); color: hsl(var(--card-foreground)); }
    .demo-data-card h2 { margin: 0 0 .7rem; font-size: 1.15rem; font-weight: 650; }
    .seg-row { display: grid; grid-template-columns: minmax(190px, 260px) 1fr; align-items: center; gap: 16px; padding: 11px 4px; border-bottom: 1px solid #e5e7eb; font-family: system-ui, -apple-system, sans-serif; }
    .seg-row:last-child { border-bottom: none; }
    .seg-row-highlight { padding-right: 8px; padding-left: 8px; border-radius: 6px; background: #e8f5f3; }
    .seg-left { display: flex; align-items: center; gap: 12px; }
    .seg-icon { display: inline-flex; width: 22px; height: 22px; flex-shrink: 0; align-items: center; justify-content: center; border-radius: 50%; font-size: 12px; font-weight: 800; }
    .seg-icon-green { background: #84cc16; color: #fff; }
    .seg-icon-teal { background: #99f6e4; color: #115e59; }
    .seg-icon-orange { background: transparent; color: #f59e0b; font-size: 18px; }
    .seg-title { color: #1f2937; font-size: 14px; font-weight: 600; line-height: 1.2; }
    .seg-subtitle { margin-top: 2px; color: #6b7280; font-size: 11.5px; }
    .seg-bar { display: flex; width: 100%; height: 9px; overflow: hidden; border-radius: 999px; background: #fbd3a6; }
    .seg-fill { display: block; height: 100%; flex-shrink: 0; }
    .seg-light-green { background: #b8e986; }
    .seg-bright-green { background: #7ed321; }
    .seg-orange { background: #fb923c; }
    .seg-peach { background: #fbd3a6; }
    @media (max-width: 640px) { .seg-row { grid-template-columns: 1fr; gap: 6px; } }
    .demo-medication-meter { width: 100%; max-width: 532px; margin: 1.25rem auto 1rem; }
    .demo-medication-meter-title { margin-bottom: .75rem; text-align: center; font-size: .875rem; font-weight: 600; }
    .demo-medication-meter-track { position: relative; height: 15px; border-radius: 9999px; background: hsl(var(--muted)); }
    .demo-medication-meter-fill { position: absolute; top: 0; bottom: 0; }
    .demo-medication-meter-tick { position: absolute; top: -7px; bottom: -7px; border-left: 1px dashed hsl(var(--foreground) / .5); }
    .demo-medication-meter-endpoint { position: absolute; top: 50%; display: flex; width: 1rem; height: 1rem; align-items: center; justify-content: center; transform: translate(-50%, -50%); border: 2px solid; border-radius: 9999px; background: hsl(var(--background)); font-size: .75rem; line-height: 1; }
    .demo-medication-meter-endpoint-low { left: 0; border-color: #fb923c; color: #fb923c; }
    .demo-medication-meter-endpoint-high { left: 100%; border-color: #84cc16; color: #65a30d; }
    .demo-medication-meter-center { position: absolute; top: 50%; left: 50%; width: 1px; height: 1.5rem; transform: translate(-50%, -50%); background: #000; }
    .demo-data-card h3 { margin: 1rem 0 .45rem; font-size: 1rem; font-weight: 600; }
    .demo-data-card p { margin: .45rem 0; line-height: 1.6; }
    .demo-data-muted { color: hsl(var(--muted-foreground)); font-size: .92rem; }
    .demo-variant-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: .75rem; margin-top: .75rem; }
    .demo-variant { min-width: 0; padding: .85rem; border: 1px solid hsl(var(--border)); border-radius: .6rem; background: hsl(var(--background)); }
    .demo-variant-head { display: flex; justify-content: space-between; gap: .6rem; align-items: baseline; flex-wrap: wrap; }
    .demo-variant-head strong { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    .demo-genotype-table { width: 100%; margin-top: .6rem; border-collapse: collapse; font-size: .86rem; }
    .demo-genotype-table th, .demo-genotype-table td { padding: .4rem .45rem; border-top: 1px solid hsl(var(--border)); text-align: left; vertical-align: top; }
    .demo-genotype-table th:first-child, .demo-genotype-table td:first-child { width: 5rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    .demo-result { margin-top: .65rem !important; padding: .55rem .65rem; border-radius: .45rem; background: hsl(var(--primary) / .08); font-weight: 600; }
    .demo-medical-note { margin: 1rem 0; padding: .85rem 1rem; border: 1px solid #f59e0b66; border-radius: .65rem; background: #f59e0b12; font-size: .9rem; line-height: 1.55; }
    .demo-terms-box { margin-top: 1rem; padding: 1rem; border: 1px solid hsl(var(--border)); border-radius: .7rem; background: hsl(var(--muted) / .35); }
    .demo-terms-box h2 { margin: 0 0 .5rem; font-size: 1.05rem; }
    .demo-simple-risk { margin: .6rem 0; padding: .7rem; border-radius: .5rem; }
    .demo-simple-risk.avoid { background: #ef444418; border: 1px solid #ef444455; }
    .demo-simple-risk.safe { background: #22c55e18; border: 1px solid #22c55e55; }
    .demo-report-meter { margin: .9rem 0; padding: 1rem; border: 1px solid hsl(var(--border)); border-radius: .7rem; background: hsl(var(--card)); }
    .demo-report-meter-head { display: flex; justify-content: space-between; gap: 1rem; margin-bottom: .65rem; font-weight: 600; }
    .demo-report-meter-head strong { color: #15803d; }
    .demo-report-meter-track { height: 1rem; overflow: hidden; border-radius: 999px; background: hsl(var(--muted)); }
    .demo-report-meter-fill { width: 15%; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #86efac, #16a34a); }
    @media (max-width: 640px) { .demo-data-tabs { max-height: 14rem; overflow: auto; } .demo-data-card { padding: .9rem; } }
  `;
  document.head.append(styles);

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const variant = (gene, rsid, rows, result, note = "") => ({ gene, rsid, rows, result, note });
  const giSections = [
    { id: "colon", label: "Colon carcinoma", heading: "Colon carcinoma (Lynch syndrome)", status: "User-supplied result: rs63750767 II; rs63751142 II; MUTYH rs34612342 TT; APC rs2229992 GT; MUTYH rs36053993 CC; APC rs1801155 TT; CHEK2 rs17879961 AA.", description: "The supplied report describes Lynch syndrome as colon carcinoma associated with pathogenic variants in MLH1, MSH2, MSH6, or PMS2. It also notes that an MSH6 variant can indicate a DNA mismatch-repair (MMR) defect.", note: "Somatic mutations occur only in tumor cells; germline variants are present throughout the body and may be reflected in inherited genetic testing. A consumer germline genotype does not establish a tumor diagnosis or identify a tumor's somatic mutation status.", variants: [
      variant("Unspecified gene", "rs63750767", [["II", "Insertion/Insertion: two copies of the insertion variant." ]], "II"),
      variant("Unspecified gene", "rs63751142", [["II", "Insertion/Insertion genotype reported." ]], "II"),
      variant("MUTYH", "rs34612342 (Y179C)", [["CC", "Common genotype; normal MUTYH function."], ["CT", "Carrier of one MUTYH mutation (usually low risk alone)."], ["TT", "Pathogenic variant; together with another MUTYH mutation can cause MUTYH-associated polyposis."]], "TT"),
      variant("APC", "rs2229992", [["GG", "High risk of familial adenomatous polyposis (as supplied)."], ["GT", "Intermediate risk of familial adenomatous polyposis (as supplied)."], ["TT", "Common genotype (as supplied)."]], "GT", "The supplied note calls this synonymous (Tyrosine) and non-pathological in clinical diagnostic databases; it says researchers may use it to assess relative APC expression."),
      variant("MUTYH", "rs36053993 (G396D)", [["CC", "Common genotype; normal MUTYH function."], ["CT", "Carrier of one MUTYH mutation (usually low risk alone)."], ["TT", "Pathogenic variant; together with another MUTYH mutation can cause MUTYH-associated polyposis."]], "CC", "The supplied interpretation says rs34612342 TT with rs36053993 CC indicates one reported MUTYH variant, not two variants required for MUTYH-associated polyposis."),
      variant("APC", "rs1801155 (I1307K)", [["AA", "Common genotype; normal risk (as supplied)."], ["AT", "Moderately increased colorectal cancer risk (~2x) (as supplied)."], ["TT", "Ashkenazi Jewish founder variant; increased risk of colorectal adenomas and cancer (as supplied)."]], "TT", "The supplied source result ended with an unfinished parenthesis; no additional result interpretation is inferred here."),
      variant("CHEK2", "rs17879961 (I157T)", [["AA", "Common genotype; normal risk (as supplied)."], ["AG", "Moderately increased risk of breast, colorectal, and prostate cancer (as supplied)."], ["GG", "Moderately increased risk of breast, colorectal, and prostate cancer (as supplied)."]], "AA"),
    ] },
    { id: "esophageal", label: "Esophageal cancer", heading: "Esophageal squamous cell carcinoma", status: "You are more protected than population average (user-supplied report summary).", description: "Esophageal cancer occurs in the esophagus and usually begins in cells lining its interior. The supplied report describes it as a major cause of cancer mortality worldwide.", variants: [
      variant("FLACC1", "rs13016963", [["GG", "Common genotype; intron variant."], ["GA", "Possible increased risk of melanoma and esophageal cancer."], ["AA", "Possible increased risk of melanoma and esophageal squamous cell carcinoma."]], "GG"),
      variant("PDE4D", "rs10052657", [["AA", "Common genotype; intron variant."], ["AC", "Possible increased risk of esophageal squamous cell carcinoma."], ["CC", "Possible increased risk of esophageal cancer (limited evidence)."]], "AC"),
      variant("STING1", "rs7447927", [["CC", "Common genotype; synonymous variant."], ["CG", "Possible effect on esophageal cancer risk."], ["GG", "Possible effect on esophageal squamous cell carcinoma risk."]], "CG"),
      variant("Intergenic (MHC region)", "rs35597309", [["GG", "Common genotype; no strong individual effect."], ["GA", "Possible increased risk of esophageal cancer and leukemia."], ["AA", "Possible increased risk of esophageal squamous cell carcinoma."]], "GG"),
      variant("HHLA1", "rs7822239", [["CC", "Common genotype; intron variant."], ["CT", "No strong established effect."], ["TT", "No strong established effect."]], "CC"),
      variant("CDKN2A / CDKN2B-AS1", "rs61271866", [["TT", "Common genotype; near CDKN2A tumor suppressor."], ["TA", "Possible increased risk of rheumatoid arthritis and cancers."], ["AA", "Possible increased risk of aerodigestive cancers."]], "TA"),
      variant("PLCE1", "rs2274223", [["AA", "Common genotype; missense variant."], ["AG", "Increased risk of gastric and esophageal cancer (as supplied)."], ["GG", "Higher risk of gastric adenocarcinoma and esophageal squamous cell carcinoma (as supplied)."]], "AA"),
      variant("ATP1B2", "rs1642764", [["TT", "Common genotype; intron variant."], ["TC", "Possible increased risk of esophageal squamous cell carcinoma."], ["CC", "Possible increased risk of esophageal cancer."]], "TC"),
      variant("RUNX1", "rs2014300", [["AA", "Common genotype; intron variant."], ["AG", "Possible increased risk of esophageal and gastric cancer."], ["GG", "Possible increased risk of esophageal squamous cell carcinoma."]], "AA"),
      variant("XBP1", "rs2239815", [["TT", "Common genotype; intron variant."], ["TC", "Possible effect on esophageal cancer risk."], ["CC", "Possible effect on esophageal squamous cell carcinoma risk."]], "TT"),
    ] },
    { id: "ibd", label: "IBD", heading: "Inflammatory Bowel Disease (IBD)", status: "You have average predisposition to develop IBD (user-supplied report summary).", description: "IBD is an umbrella term for disorders involving chronic inflammation of the digestive tract, including Crohn’s disease and ulcerative colitis.", variants: [
      variant("IRF6", "rs59043219", [["GG", "Common genotype; intron variant."], ["GA", "No strong established effect."], ["AA", "No strong established effect."]], "GG"),
      variant("Intergenic", "rs6740847", [["GG", "Common genotype; no strong established effect."], ["GA", "Possible mild effect on monocyte counts (limited evidence)."], ["AA", "Possible mild effect on monocyte counts (limited evidence)."]], "GG"),
      variant("BOK-AS1", "rs76527535", [["CC", "Common genotype; intron variant."], ["CT", "No strong established effect."], ["TT", "No strong established effect."]], "CC"),
      variant("FOXP1", "rs2593855", [["TT", "Common genotype; intron variant."], ["TC", "No strong established effect."], ["CC", "No strong established effect."]], "TC"),
      variant("IMPG2", "rs503734", [["AA", "Common genotype; intron variant."], ["AG", "No strong established effect."], ["GG", "No strong established effect."]], "AG"),
      variant("Intergenic", "rs11734570", [["GG", "Common genotype; no strong established effect."], ["GA", "No strong established effect."], ["AA", "No strong established effect."]], "GG"),
      variant("CCND3", "rs67289879", [["CC", "Common genotype; intron variant."], ["CT", "No strong established effect."], ["TT", "No strong established effect."]], "CC"),
      variant("GRID2IP", "rs11768365", [["AA", "Common genotype; intron variant."], ["AG", "No strong established effect."], ["GG", "No strong established effect."]], "AA"),
      variant("Intergenic", "rs149169037", [["GG", "Common genotype; no strong established effect."], ["GA", "No strong established effect."], ["AA", "No strong established effect."]], "GG"),
      variant("CUL1", "rs243505", [["AA", "Common genotype; intron variant."], ["AG", "No strong established effect."], ["GG", "No strong established effect."]], "AA"),
      variant("Intergenic", "rs111456533", [["GG", "Common genotype; no strong established effect."], ["GA", "No strong established effect."], ["AA", "No strong established effect."]], "GG"),
      variant("PLCG2", "rs11548656", [["AA", "Common genotype; missense variant (reported benign)."], ["AG", "Possible mild effect on HDL cholesterol and clotting risk."], ["GG", "Possible mild effect on HDL and deep vein thrombosis risk (limited evidence)."]], "AA"),
      variant("FERMT1", "rs4256018", [["TT", "Common genotype; intron variant."], ["TC", "No strong established effect."], ["CC", "No strong established effect."]], "TT"),
    ] },
    { id: "crohns", label: "Crohn’s disease", heading: "Crohn’s disease", status: "You are at the population average (user-supplied report summary).", description: "The supplied report describes Crohn’s disease as a chronic inflammatory disease that can affect the gastrointestinal tract, with intermittent symptoms. It lists high-fat diets, smoking, and non-steroidal anti-inflammatory drugs such as ibuprofen as possible risk-related factors; this content is not individualized medical advice.", variants: [
      variant("PHTF1", "rs6679677", [["CC", "Common genotype; near PHTF1."], ["CT", "Increased risk of autoimmune diseases (type 1 diabetes, rheumatoid arthritis) (as supplied)."], ["TT", "Higher risk of autoimmune diseases (as supplied)."]], "CC"),
      variant("Unspecified gene", "rs3897478", [["TT", "Common genotype; no strong established effect."], ["TC", "Possible mild effect on IBD risk."], ["CC", "Possible mild effect on IBD risk."]], "TT"),
      variant("Unspecified gene", "rs9286879", [["AA", "Common genotype; no strong established effect."], ["AG", "Increased risk of Crohn’s disease and ulcerative colitis (as supplied)."], ["GG", "Higher risk of inflammatory bowel disease (as supplied)."]], "AG"),
      variant("Unspecified gene", "rs1728918", [["AA", "Common genotype; no strong established effect."], ["AG", "Possible increased risk of Crohn’s disease."], ["GG", "Possible increased risk of IBD."]], "AG"),
      variant("Unspecified gene", "rs10865331", [["GG", "Common genotype; no strong established effect."], ["GA", "Increased risk of ankylosing spondylitis and psoriasis (as supplied)."], ["AA", "Higher risk of ankylosing spondylitis and psoriatic arthritis (as supplied)."]], "GG"),
    ] },
    { id: "gilbert", label: "Gilbert syndrome", heading: "Gilbert syndrome & hyperbilirubinemia", description: "The supplied report says UGT1A1 helps break down bilirubin in the liver and describes the G allele at rs4124874 (c.-3279T>G) as potentially decreasing UGT1A1 transcription.", variants: [variant("UGT1A1", "rs4124874", [["GG", "Higher risk of Gilbert syndrome and hyperbilirubinemia (as supplied)."], ["GT", "Somewhat intermediate risk (as supplied)."], ["TT", "Normal (as supplied)."]], "GG")] },
    { id: "oral", label: "Oral cavity cancer", heading: "Oral cavity cancer", status: "More predisposition than population average (user-supplied report summary).", variants: [
      variant("GPN1", "rs6547741", [["GG", "Common genotype; intron variant."], ["GA", "Possible mild effect on oral/pharyngeal cancer risk."], ["AA", "Possible mild effect on oral/pharyngeal cancer risk."]], "GG"),
      variant("ADH1B", "rs1229984", [["CC", "Normal / slower alcohol metabolism (as supplied)."], ["CT", "Intermediate speed of alcohol metabolism (as supplied)."], ["TT", "Faster metabolism to acetaldehyde; may feel unwell when drinking a lot; reduced risk of alcoholism (as supplied)."]], "CT"),
      variant("CLPTM1L", "rs10462706", [["CC", "Common genotype; intron variant."], ["CT", "Possible mild effect on oral/pharyngeal cancer risk."], ["TT", "Possible mild effect on oral/pharyngeal cancer risk."]], "CC"),
      variant("TNF", "rs1800628", [["GG", "Common genotype; near TNF."], ["GA", "Possible effect on inflammatory responses and disease risk."], ["AA", "Possible effect on inflammatory and autoimmune-related traits."]], "GG"),
      variant("CDKN2B-AS1", "rs8181047", [["AA", "Common genotype; intron variant."], ["AG", "Possible increased risk of glaucoma and oral cancer."], ["GG", "Possible increased risk of glaucoma and oral/pharyngeal cancer."]], "GA"),
      variant("LAMC3", "rs928674", [["AA", "Common genotype; intron variant."], ["AG", "Possible mild effect on oral/pharyngeal cancer risk."], ["GG", "Possible mild effect on oral/pharyngeal cancer risk."]], "AA"),
    ] },
    { id: "periodontitis", label: "Periodontitis", heading: "Aggressive periodontitis", status: "Predisposition higher than average (user-supplied report summary).", description: "The supplied description defines this as destruction of alveolar bone (the jaw bone around tooth roots) associated with an abnormal host inflammatory response to a dysbiotic oral microbiome. No specific variant or genotype was supplied." },
  ];

  const variantWithoutResult = (geneName, rsid, rows, note = "") => ({
    ...variant(geneName, rsid, rows, "", note),
    omitMissingResult: true,
  });
  const immuneLevelBars = [
    { title: "Acute lymphoblastic leukemia (childhood)", subtitle: "Immune", iconTone: "green", lightGreen: 29, brightGreen: 13, orange: 0, remainder: 58, highlight: true },
    { title: "Chronic lymphocytic leukemia", subtitle: "Immune", iconTone: "teal", lightGreen: 38, brightGreen: 9, orange: 0, remainder: 53 },
    { title: "Sarcoidosis", subtitle: "Immune", iconTone: "teal", lightGreen: 38, brightGreen: 9, orange: 0, remainder: 53 },
    { title: "Follicular lymphoma", subtitle: "Immune", iconTone: "teal", lightGreen: 48, brightGreen: 0, orange: 6, remainder: 46 },
    { title: "Behçet's disease", subtitle: "Immune", iconTone: "teal", lightGreen: 48, brightGreen: 0, orange: 6, remainder: 46 },
    { title: "Hodgkin's lymphoma", subtitle: "Immune", iconTone: "teal", lightGreen: 48, brightGreen: 0, orange: 10, remainder: 42 },
    { title: "Systemic lupus erythematosus", subtitle: "Immune", iconTone: "teal", lightGreen: 48, brightGreen: 0, orange: 16, remainder: 36 },
    { title: "Systemic sclerosis", subtitle: "Immune", iconTone: "orange", lightGreen: 48, brightGreen: 0, orange: 20, remainder: 32 },
    { title: "Sjogren's syndrome", subtitle: "Immune", iconTone: "orange", lightGreen: 48, brightGreen: 0, orange: 20, remainder: 32 },
  ];
  window.IMMUNE_LEVEL_BARS = immuneLevelBars;
  const immuneLevelBarsByTitle = new Map(immuneLevelBars.map((item) => [item.title, item]));
  const endocrineLevelBars = [
    { title: "Type 2 diabetes", subtitle: "Endocrine", iconTone: "green", lightGreen: 29, brightGreen: 13, orange: 0, remainder: 58 },
    { title: "Thyroid cancer", subtitle: "Endocrine", iconTone: "green", lightGreen: 33, brightGreen: 11, orange: 0, remainder: 56 },
    { title: "Graves' disease", subtitle: "Endocrine", iconTone: "teal", lightGreen: 45, brightGreen: 9, orange: 0, remainder: 46 },
    { title: "Hyperthyroidism", subtitle: "Endocrine", iconTone: "teal", lightGreen: 51, brightGreen: 7, orange: 0, remainder: 42 },
    { title: "Hypothyroidism", subtitle: "Endocrine", iconTone: "orange", lightGreen: 64, brightGreen: 0, orange: 16, remainder: 20 },
  ];
  window.ENDOCRINE_LEVEL_BARS = endocrineLevelBars;
  const endocrineLevelBarsByTitle = new Map(endocrineLevelBars.map((item) => [item.title, item]));
  const healthSystemSections = {
    "endocrine-system": [
      { heading: "Type 2 diabetes", status: "More protected than population average." },
      { heading: "Thyroid cancer", status: "More protected than population average." },
      { heading: "Graves' disease" },
      { heading: "Hyperthyroidism" },
      {
        heading: "Congenital adrenal hyperplasia (21-hydroxylase deficiency)",
        description: "21-hydroxylase deficiency is a genetic disorder that affects the adrenal glands' production of cortisol and aldosterone. Cortisol helps regulate the stress response and blood sugar; aldosterone helps retain salt and regulate blood pressure. When production is impaired, hormone precursors can be redirected into androgen production, and severe forms can cause salt-wasting crises. The non-classic form is often milder and may present in childhood, adolescence, or adulthood; it may cause acne, excess body hair, or irregular menstruation in females, and early puberty or fertility issues in males.",
        note: "Consumer DNA tests and third-party raw-data tools can miscall CYP21A2 rs12530380 because the active gene and pseudogene CYP21A1P have highly similar sequences (about 98% homology in exons). Array probes may not distinguish the loci reliably. Accurate diagnosis requires specialized clinical testing, such as Sanger sequencing of the active gene with MLPA or long-read methods that account for the pseudogene and copy-number changes.",
        variants: [
          variant("CYP21A2", "rs12530380", [
            ["TT", "Normal."],
            ["AT", "Carrier of 21-hydroxylase deficiency."],
            ["AA", "Very high chance of 21-hydroxylase deficiency (as supplied)."],
          ], "AA"),
        ],
      },
      {
        heading: "Hypothyroidism",
        status: "You have more predisposition than the population average.",
        description: "Hypothyroidism is when the thyroid gland does not make enough thyroid hormone. It is more common in women and people over 50. Possible symptoms listed in the supplied report include fatigue, sensitivity to cold, constipation, dry skin, weight gain, facial swelling, hoarseness, muscle weakness, muscle or joint pain, tenderness or stiffness, high blood cholesterol, irregular or heavier menstrual periods, thinning hair, slow heart rate, depression, poor memory, and an enlarged thyroid gland.",
        variants: [
          variant("TPO", "rs11675342", [
            ["TT", "Common genotype; intron variant in TPO."],
            ["TC", "Possible mild effect on thyroid-related traits."],
            ["CC", "Possible mild effect on thyroid-related traits."],
          ], "TC", "Associated in the supplied report with autoimmune thyroid disease and TSH variation."),
        ],
      },
    ],
    "genitourinary-system": [
      { heading: "Bladder cancer", segmentedBar: { title: "Bladder cancer", subtitle: "Excretory", iconTone: "green", lightGreen: 38, brightGreen: 20, orange: 0, remainder: 42 }, status: "Slightly more protected than the population average." },
      {
        heading: "Kidney cancer",
        segmentedBar: { title: "Kidney cancer", subtitle: "Excretory", iconTone: "green", lightGreen: 42, brightGreen: 18, orange: 0, remainder: 40 },
        status: "Slightly more protected than the population average.",
        description: "The supplied description refers to kidney cancer originating in the lining of the proximal convoluted tubule. It notes tobacco use and misuse of some pain medications, such as ibuprofen, as risk factors.",
      },
      { heading: "Chronic kidney disease", segmentedBar: { title: "Chronic kidney disease", subtitle: "Excretory", iconTone: "teal", lightGreen: 52, brightGreen: 10, orange: 0, remainder: 38 } },
      { heading: "Diabetic kidney disease", segmentedBar: { title: "Diabetic kidney disease", subtitle: "Excretory", iconTone: "teal", lightGreen: 67, brightGreen: 0, orange: 6, remainder: 27 } },
      { heading: "IgA nephropathy", segmentedBar: { title: "IgA nephropathy", subtitle: "Excretory", iconTone: "teal", lightGreen: 67, brightGreen: 0, orange: 6, remainder: 27 } },
      { heading: "Kidney stones", segmentedBar: { title: "Kidney stones", subtitle: "Excretory", iconTone: "teal", lightGreen: 67, brightGreen: 0, orange: 13, remainder: 20 } },
      {
        heading: "Wilms tumor",
        segmentedBar: { title: "Wilms tumor", subtitle: "Excretory", iconTone: "orange", lightGreen: 67, brightGreen: 0, orange: 18, remainder: 15 },
        status: "More predisposition than the population average.",
        description: "Wilms tumor (nephroblastoma) is a rare kidney cancer that primarily affects children. It most commonly affects children aged 3 to 4 years and becomes much less frequent after age 5.",
      },
      {
        heading: "Cystinuria",
        description: "Cystinuria is an autosomal recessive disorder characterized by increased urinary excretion of cystine and the dibasic amino acids ornithine, lysine, and arginine. Because cystine has low solubility, affected people can have recurrent urolithiasis.",
        variants: [
          variant("SLC3A1", "rs698761", [
            ["AA", "Higher chance of cystinuria."],
            ["AG", "Somewhat higher chance of cystinuria."],
            ["GG", "Normal."],
          ], "AA"),
          variant("SLC3A1", "rs200483989 (p.Arg270Ter / c.808C>T)", [], "C/C", "The supplied report describes C/C as the normal/reference genotype; the disease-associated allele is T."),
          variant("SLC7A9", "rs3815760", [], "C/T", "Listed as a common, non-pathogenic marker in the supplied report."),
          variant("SLC7A9", "rs1559225", [], "A/G", "Listed as a common, non-pathogenic marker in the supplied report."),
          variant("SLC7A9", "rs2287879", [], "C/T", "Listed as a common, non-pathogenic marker in the supplied report."),
          variant("SLC7A9", "rs12460876", [], "C/T", "Listed as a common, non-pathogenic marker in the supplied report."),
          variant("SLC7A9", "rs10404771", [], "G/T", "Listed as a common, non-pathogenic marker in the supplied report."),
        ],
      },
      {
        heading: "Prostate cancer",
        variants: [
          variant("BRCA2", "rs11571833 (K3326X)", [
            ["AA", "Common genotype; normal (non-truncating)."],
            ["AT", "Possible moderately increased breast and ovarian cancer risk."],
            ["TT", "Truncating variant; moderately increased breast and ovarian cancer risk, and possibly prostate cancer risk."],
          ], "AA"),
        ],
      },
    ],
    "hematologic-lymphatic-system": [
      {
        heading: "Acute lymphoblastic leukemia (childhood)",
        status: "You are slightly more protected than average.",
        description: "Acute lymphoblastic leukemia is a cancer in which a child's bone marrow produces too many immature lymphocytes. The abnormal cells do not work like normal lymphocytes; as they accumulate, they leave less room for healthy white and red blood cells and platelets, which can lead to infections, anemia, and easy bleeding.",
      },
      { heading: "Chronic lymphocytic leukemia" },
      { heading: "Sarcoidosis" },
      { heading: "Follicular lymphoma" },
      { heading: "Behçet's disease" },
      { heading: "Hodgkin's lymphoma" },
      { heading: "Systemic lupus erythematosus" },
      {
        heading: "Systemic sclerosis",
        status: "You have higher predisposition than average.",
        description: "Systemic sclerosis is a rare chronic autoimmune disease characterized by fibrosis and vascular abnormalities affecting the skin, joints, and internal organs, including the esophagus, lower gastrointestinal tract, lungs, heart, and kidneys.",
      },
      {
        heading: "Sjogren's syndrome",
        status: "You have higher predisposition than average.",
        description: "Sjögren's syndrome is an autoimmune disorder in which the immune system attacks glands such as those that produce saliva and tears, causing dry mouth and dry eyes.",
        variants: [
          variant("BLK", "rs2736345", [
            ["GG", "Common genotype; associated with increased risk of Sjögren's syndrome."],
            ["GA", "Increased risk of Sjögren's syndrome."],
            ["AA", "Higher risk of Sjögren's syndrome (BLK locus)."],
          ], "GA"),
          variant("IRF5", "rs17339836", [
            ["CC", "Common genotype; associated with increased risk of Sjögren's syndrome."],
            ["CT", "Increased risk of Sjögren's syndrome."],
            ["TT", "Higher risk of Sjögren's syndrome (IRF5 locus)."],
          ], "CT"),
          variant("IRF5", "rs3757387", [
            ["CC", "Common genotype; associated with increased risk of Sjögren's syndrome."],
            ["CT", "Increased risk of Sjögren's syndrome."],
            ["TT", "Higher risk of Sjögren's syndrome (strong IRF5 signal)."],
          ], "CC"),
          variantWithoutResult("IRF5", "rs10954213", [
            ["AA", "Common genotype; associated with increased risk of Sjögren's syndrome."],
            ["AG", "Increased risk of Sjögren's syndrome."],
            ["GG", "Higher risk of Sjögren's syndrome (strong IRF5 signal)."],
          ]),
        ],
      },
      {
        heading: "Malaria resistance",
        variants: [
          variant("DARC", "rs2814778", [
            ["TT", "Duffy positive; susceptible to malaria."],
            ["CT", "Intermediate."],
            ["CC", "Duffy negative; malaria resistance, but higher HIV risk (as supplied)."],
          ], "TT"),
        ],
      },
      {
        heading: "Von Willebrand disease",
        description: "Von Willebrand factor (VWF) is important for normal blood clotting.",
        variants: [
          variant("VWF", "rs61751310", [
            ["AA", "Normal; no risk (as supplied)."],
            ["AG", "One of two risk alleles for von Willebrand disease type 2A or 2M (as supplied)."],
            ["GG", "Associated with von Willebrand disease type 2A or 2M (as supplied)."],
          ], "AG"),
          variant("ATM", "rs1801516 (D1853N)", [
            ["AA", "Common genotype."],
            ["AG", "Weak / mixed association with breast cancer risk."],
            ["GG", "Weak / mixed association with breast cancer risk."],
          ], "GG"),
          variant("TP53", "rs1042522 (P72R)", [
            ["CC", "Common genotype (Pro72 variant)."],
            ["CG", "Mixed functional effect on p53 activity."],
            ["GG", "Arg72 variant; apoptotic activity differs slightly, while cancer-risk data are inconsistent."],
          ], "CG"),
        ],
      },
    ],
    "dermatologic-system": [
      { heading: "Rosacea", status: "More protected than the population average." },
      {
        heading: "Melanoma",
        variants: [
          variant("CDKN2A", "rs3731249 (A148T)", [
            ["CC", "Common genotype; normal risk."],
            ["CT", "Slightly increased melanoma risk."],
            ["TT", "Slightly increased melanoma risk."],
          ], "CC"),
        ],
      },
      {
        heading: "Atopic dermatitis",
        status: "You are average.",
        description: "Atopic dermatitis (eczema) is skin inflammation that can be triggered by environmental factors that are not harmful to most people.",
        variants: [
          variant("FLG", "rs61816761", [
            ["AA", "Highest risk of atopic dermatitis, allergies, and skin-barrier issues."],
            ["AG", "Intermediate risk."],
            ["GG", "Normal / lower risk."],
          ], "GG", "Barrier function / atopic dermatitis and allergies."),
          variant("IL13", "rs20541", [
            ["AA", "Higher IgE and increased risk of atopic dermatitis / asthma."],
            ["AG", "Intermediate."],
            ["GG", "Normal / lower risk."],
          ], "GG", "Th2 inflammation / atopic dermatitis and asthma."),
          variant("IL13", "rs1800925", [
            ["TT", "Increased IgE and higher risk of atopic dermatitis / asthma."],
            ["CT", "Intermediate."],
            ["CC", "Normal / lower risk."],
          ], "CC", "Th2 inflammation / atopic dermatitis and asthma."),
        ],
      },
    ],
    "musculoskeletal-system": [
      {
        heading: "Dupuytren's contracture",
        status: "Higher predisposition than average.",
        description: "Dupuytren's contracture develops over time when knots and thick cords form in tissue beneath the palm's skin, pulling one or more fingers into a bent position and limiting their ability to straighten.",
      },
      {
        heading: "Temporomandibular joint disorder",
        status: "Higher predisposition than average.",
        description: "Temporomandibular joint disorder can cause pain or reduced function in the jaw joint or the muscles used for chewing. Symptoms may include jaw or facial pain, ear-area pain, tenderness, difficulty or pain when chewing, and difficulty opening or closing the mouth.",
        variants: [
          variant("SP4", "rs73271865", [
            ["TT", "Common genotype; suggestive association with TMD risk."],
            ["TC", "Possible increased TMD risk."],
            ["CC", "Possible increased TMD risk (SP4 locus)."],
          ], "TT"),
          variant("RXP2", "rs60249166", [
            ["CC", "Common genotype; associated with TMD risk, especially in females."],
            ["CT", "Increased TMD risk."],
            ["TT", "Higher TMD risk (RXP2 locus)."],
          ], "CC"),
          variant("SGCA", "rs4794106", [
            ["TT", "Common genotype; suggestive association with TMD."],
            ["TC", "Possible increased TMD risk."],
            ["CC", "Possible increased TMD risk (SGCA locus)."],
          ], "TC"),
          variant("BAHCC1", "rs1531554", [
            ["CC", "Common genotype; associated with TMD risk, especially in females."],
            ["CT", "Increased TMD risk."],
            ["TT", "Higher TMD risk (BAHCC1 locus)."],
          ], "CT"),
          variant("DMD", "rs73460075", [
            ["GG", "Common genotype; associated with TMD risk (X chromosome)."],
            ["GA", "Increased TMD risk."],
            ["AA", "Higher TMD risk (DMD / dystrophin locus)."],
          ], "GG"),
        ],
      },
      {
        heading: "Ewing sarcoma",
        status: "You have slightly more predisposition than the population average.",
        description: "Ewing sarcoma is a cancer of bone or soft tissue usually diagnosed before age 20. The supplied description notes that about 85% of cases involve a translocation between EWSR1 and FLI1.",
        variants: [
          variant("Locus 6p25.1", "rs7744366", [
            ["GG", "Common genotype; associated with increased Ewing sarcoma risk."],
            ["GA", "Increased Ewing sarcoma risk."],
            ["AA", "Higher Ewing sarcoma risk (6p25.1 locus)."],
          ], "GG"),
          variant("Locus 8q24.23", "rs7832583", [
            ["TT", "Common genotype; associated with increased Ewing sarcoma risk."],
            ["TC", "Increased Ewing sarcoma risk."],
            ["CC", "Higher Ewing sarcoma risk (8q24.23 locus)."],
          ], "TT"),
          variant("Locus 20p11", "rs6106336", [
            ["TT", "Common genotype; associated with increased Ewing sarcoma risk."],
            ["TC", "Increased Ewing sarcoma risk."],
            ["CC", "Higher Ewing sarcoma risk (20p11 locus)."],
          ], "TT"),
          variant("Locus 20p11", "rs12106193", [
            ["GG", "Common genotype; associated with increased Ewing sarcoma risk."],
            ["GC", "Increased Ewing sarcoma risk."],
            ["CC", "Higher Ewing sarcoma risk (20p11 locus)."],
          ], "GC"),
        ],
      },
      {
        heading: "Rheumatoid arthritis",
        description: "Rheumatoid arthritis is a chronic inflammatory disorder that primarily affects joints and occurs when the immune system attacks the synovium around them.",
        variants: [
          variant("PTPN22", "rs2476601", [
            ["GG", "Common genotype; associated with increased RA risk."],
            ["GA", "Increased risk of rheumatoid arthritis."],
            ["AA", "Higher risk of rheumatoid arthritis (strong PTPN22 signal)."],
          ], "GG"),
          variant("IL6R", "rs2228145", [
            ["AA", "Common genotype; associated with RA risk."],
            ["AC", "Possible increased RA risk."],
            ["CC", "Possible increased RA risk (IL6R locus)."],
          ], "AC"),
          variant("HLA", "rs9268839", [
            ["GG", "Common genotype; associated with RA risk (HLA region)."],
            ["GA", "Increased RA risk."],
            ["AA", "Higher RA risk (HLA-DRB1 region)."],
          ], "GA"),
        ],
      },
      {
        heading: "Osteoporosis",
        status: "Your predisposition is on the average of the population.",
        description: "Osteoporosis is a condition in which bones become weak and brittle, increasing the risk of fractures.",
        variants: [
          variant("Unspecified gene", "rs2062375", [
            ["GG", "Common genotype; associated with bone mineral density variation."],
            ["GA", "Possible mild effect on bone mineral density."],
            ["AA", "Possible mild effect on bone mineral density."],
          ], "GG"),
        ],
      },
    ],
    "nervous-system": [
      {
        heading: "Increased life span",
        description: "The supplied report describes rs1042522 as a TP53 variant and FOXO3 rs2802292 as associated with exceptional human longevity and cellular stress resistance.",
        variants: [
          variant("TP53", "rs1042522", [
            ["CC", "The supplied report says this may be associated with living 3 years longer and greater chemotherapy effectiveness."],
            ["CG", "Perhaps increased lifespan."],
            ["GG", "Common variant; slightly shorter lifespan."],
          ], "CG"),
          variant("FOXO3", "rs2802292", [
            ["TT", "Normal longevity."],
            ["GT", "Somewhat better longevity."],
            ["GG", "The supplied report describes an HSF1 enhancer-binding site associated with FOXO3 expression, DNA repair, and ROS detoxification."],
          ], "GG"),
        ],
      },
      {
        heading: "Memory performance",
        description: "KIBRA (WWC1) encodes a scaffold protein expressed in the brain, including the hippocampus and cortex.",
        variants: [
          variant("KIBRA", "rs17070145", [
            ["CC", "Associated in the supplied report with lower episodic memory and earlier dementia."],
            ["CT", "Intermediate."],
            ["TT", "Associated in the supplied report with better episodic and working memory and greater hippocampal volume."],
          ], "CT"),
        ],
      },
      { heading: "Major depressive disorder", status: "More protected than average." },
      { heading: "Diabetic retinopathy", status: "More protected than average." },
      { heading: "Migraine", status: "More protected than average." },
      { heading: "Anxiety", status: "More protected than average." },
      { heading: "Narcolepsy", status: "More protected than average." },
      {
        heading: "Astigmatism",
        status: "You have average predisposition.",
        description: "Astigmatism is a common condition caused by an irregular curvature of the cornea or lens. This can prevent light from refracting properly and cause blurred or distorted vision at near and far distances.",
        genes: ["PHF19", "ANGPT1", "CALN1", "ZBTB16", "PPARGC1A", "BMPER", "KCNK3", "LINC01512", "MRPL11P2", "C9orf129", "B3GALT5", "MADD", "CASC11", "PDGFRA", "TNR", "NECAB2"],
      },
    ],
    "respiratory-system": [
      {
        heading: "Asthma",
        status: "More protected than population average.",
        description: "Asthma is a condition in which the airways can become constricted and produce extra mucus, making breathing difficult. The supplied description also mentions seasonal allergy symptoms such as watery eyes, sneezing, and a runny nose.",
      },
      {
        heading: "Idiopathic pulmonary fibrosis",
        status: "More predisposition than average.",
        description: "Idiopathic pulmonary fibrosis is a chronic disease in which lung tissue becomes scarred, progressively reducing lung function and making breathing increasingly difficult.",
        variants: [
          variant("DSP", "rs2076295", [
            ["GG", "Common genotype; associated with increased IPF risk."],
            ["GT", "Increased risk of IPF (DSP locus)."],
            ["TT", "Possible lower IPF risk compared with G-allele carriers."],
          ], "GT"),
          variant("MUC5B", "rs35705950", [
            ["TT", "Common genotype; strongly associated with increased IPF risk."],
            ["TG", "Significantly increased IPF risk (major risk allele)."],
            ["GG", "Highest risk (strongest common genetic risk factor, as supplied)."],
          ], "TG"),
        ],
      },
    ],
  };

  const medicationTabs = [
    { id: "clopidogrel", label: "Clopidogrel", status: "Clopidogrel may work better according to the supplied summary; the report also notes possible bleeding risk.", description: "CYP2C19 rs12248560 is described in the supplied report as a promoter variant associated with increased enzyme activity and a rapid/ultra-rapid metabolizer phenotype. It lists citalopram, escitalopram, sertraline, omeprazole, pantoprazole, and clopidogrel among potentially affected drugs.", variants: [variant("CYP2C19", "rs12248560", [["CC", "Slower metabolizer (as supplied)."], ["CT", "Intermediate metabolizer (as supplied)."], ["TT", "Ultra-rapid metabolizer (as supplied)."]], "Not specified in the supplied data."), variant("CYP2C19", "rs4244285", [["AA", "Poor metabolizer of clopidogrel (as supplied)."], ["AG", "Somewhat poor metabolizer (as supplied)."], ["GG", "Normal metabolizer (as supplied)."]], "GG")] },
    { id: "warfarin", label: "Warfarin", description: "VKORC1 is the direct target of warfarin. The supplied text says the T allele at rs9923231 is associated with a need for a lower dose and potential over-anticoagulation/bleeding at standard starting doses. The two listed VKORC1 variants are described as being in strong linkage disequilibrium.", variants: [variant("VKORC1", "rs9923231", [["CC", "Normal (as supplied)."], ["CT", "Somewhat reduced warfarin dose requirement (as supplied)."], ["TT", "Significantly reduced dose requirement and higher bleeding risk at standard doses (as supplied)."]], "CT"), variant("VKORC1", "rs9934438", [["AA", "Normal (as supplied)."], ["AG", "Somewhat reduced warfarin dose requirement (as supplied)."], ["GG", "Significantly reduced dose requirement and higher bleeding risk at standard doses (as supplied)."]], "AG")] },
    { id: "aspirin", label: "Aspirin", level: { title: "Gastrointestinal bleeding", color: "orange", percent: 20 }, status: "Increased chance of gastrointestinal bleeding with aspirin (user-supplied report summary).", description: "The supplied description identifies aspirin (acetylsalicylic acid) as an analgesic, antipyretic, and anti-inflammatory drug, and lists dyspepsia, peptic ulcers, stomach perforation, worsening asthma, and gastrointestinal bleeding as possible adverse effects.", variants: [variant("AGT", "rs5050", [["GG", "Common genotype; no strong effect on aspirin response."], ["GT", "Possible mild effect on aspirin-related blood pressure response."], ["TT", "Possible mild effect on aspirin-related blood pressure response."]], "GT"), variant("IL1B", "rs1143627", [["AA", "Common genotype; no strong effect on aspirin response."], ["AG", "Possible mild effect on inflammatory response to aspirin."], ["GG", "Possible mild effect on inflammatory response to aspirin."]], "AG"), variant("CYP2C9", "rs1799853", [["CC", "Normal activity (aspirin metabolism as supplied)."], ["CT", "Reduced activity; slower metabolism of some drugs."], ["TT", "Significantly reduced activity."]], "CC"), variant("CYP2C9", "rs10509681", [["TT", "Normal activity."], ["TC", "Reduced activity."], ["CC", "Significantly reduced activity."]], "TT"), variant("CYP2C9", "rs11572080", [["CC", "Normal activity."], ["CT", "Reduced activity."], ["TT", "Significantly reduced activity."]], "CC"), variant("ITGB3", "rs5918", [["CC", "Common genotype; normal platelet response."], ["CT", "Possible altered platelet response to aspirin."], ["TT", "Possible altered platelet response to aspirin."]], "CT")] },
    { id: "acetaminophen", label: "Acetaminophen", level: { title: "Liver toxicity", color: "orange", percent: 40 }, status: "Higher chance of liver toxicity with acetaminophen (user-supplied report summary).", description: "The supplied description notes that paracetamol/acetaminophen is a widely used analgesic and antipyretic and is metabolized for elimination.", variants: [variant("UGT1A", "rs10929303", [["CC", "Common genotype; normal glucuronidation."], ["CT", "Possible reduced glucuronidation (higher NAPQI production risk)."], ["TT", "Possible reduced glucuronidation (higher liver-toxicity risk at high doses)."]], "CC"), variant("UGT1A", "rs1042640", [["CC", "Common genotype; normal glucuronidation."], ["CT", "Possible reduced glucuronidation."], ["TT", "Possible reduced glucuronidation."]], "CC"), variant("UGT1A", "rs8330", [["CC", "Common genotype; normal glucuronidation."], ["CT", "Possible reduced glucuronidation."], ["TT", "Possible reduced glucuronidation."]], "CC"), variant("UGT2B15", "rs1902023", [["AA", "Common genotype; normal glucuronidation."], ["AC", "Possible altered glucuronidation."], ["CC", "Possible altered glucuronidation."]], "AC"), variant("CYP2E1", "rs2515641", [["CC", "Common genotype; normal oxidative metabolism."], ["CT", "Possible altered production of the toxic NAPQI metabolite."], ["TT", "Possible altered production of the toxic NAPQI metabolite."]], "CT")] },
    { id: "morphine", label: "Morphine", level: { title: "Toxicity", color: "orange", percent: 30 }, status: "Increased toxicity from morphine (user-supplied report summary).", description: "The supplied description characterizes morphine as an opioid analgesic used for severe acute/postoperative pain and lists possible psychological and physical adverse effects. Do not use this summary to make medication decisions.", variants: [variant("FAAH", "rs4141964", [["CC", "Common genotype; normal FAAH activity."], ["CT", "Possible altered endocannabinoid signaling; may affect pain/opioid response."], ["TT", "Possible altered endocannabinoid signaling."]], "CT"), variant("FAAH", "rs3766246", [["AA", "Common genotype; normal FAAH activity."], ["AG", "Possible altered endocannabinoid signaling."], ["GG", "Possible altered endocannabinoid signaling."]], "AG"), variant("FAAH", "rs324420", [["AA", "Common genotype; normal FAAH activity."], ["AC", "Possible altered FAAH activity; may influence pain sensitivity and opioid needs."], ["CC", "Possible altered FAAH activity."]], "AC"), variant("FAAH", "rs11576941", [["TT", "Common genotype; normal FAAH activity."], ["TG", "Possible altered endocannabinoid signaling."], ["GG", "Possible altered endocannabinoid signaling."]], "TG"), variant("FAAH", "rs2295632", [["GG", "Common genotype; normal FAAH activity."], ["GT", "Possible altered endocannabinoid signaling."], ["TT", "Possible altered endocannabinoid signaling."]], "GT"), variant("SLCO1B1", "rs12208357", [["CC", "Common genotype; normal OATP1B1 transporter activity."], ["CT", "Possible reduced transporter activity."], ["TT", "Possible reduced transporter activity."]], "CC"), variant("ABCB1", "rs1045642", [["AA", "Common genotype; normal P-glycoprotein activity."], ["AG", "Possible altered transport across the blood-brain barrier."], ["GG", "Possible altered transport; may affect morphine brain levels."]], "AA"), variant("ABCB1", "rs2032582", [["AA", "Common genotype; normal P-glycoprotein activity."], ["AG", "Possible altered drug transport."], ["GG", "Possible altered transport; may affect morphine response."]], "AA")] },
    { id: "dexamethasone", label: "Dexamethasone", level: { title: "Efficacy", color: "orange", percent: 55 }, status: "Reported efficacy is low (user-supplied summary).", description: "The supplied description calls dexamethasone a synthetic glucocorticoid with anti-inflammatory and immunosuppressant uses.", variants: [variant("KDR", "rs1870377", [["AA", "Common genotype; normal VEGFR2 activity."], ["AT", "Possible altered VEGFR2 signaling."], ["TT", "Possible altered VEGFR2 signaling."]], "AT"), variant("VEGFA", "rs833061", [["CC", "Common genotype; normal VEGFA expression."], ["CT", "Possible altered VEGFA levels."], ["TT", "Possible altered VEGFA levels."]], "CT"), variant("ABCB1", "rs2229109", [["CC", "Common genotype; normal P-glycoprotein activity."], ["CT", "Possible altered drug transport."], ["TT", "Possible altered drug transport."]], "CC")] },
    { id: "hydrocortisone", label: "Hydrocortisone", level: { title: "Efficacy", color: "orange", percent: 55 }, status: "Reported efficacy is low (user-supplied summary).", description: "The supplied description says hydrocortisone is cortisol administered as a medication and lists uses in allergic reactions, adrenal insufficiency, inflammatory conditions, and other disorders. It also lists infection risk, swelling, mood changes, osteoporosis, stomach discomfort, bruising, and fungal infections as possible side effects.", variants: [variant("Unspecified gene", "rs12402181", [["GG", "Common genotype; no strong established hydrocortisone effect."], ["GA", "No strong established hydrocortisone effect."], ["AA", "No strong established hydrocortisone effect."]], "GG"), variant("Unspecified gene", "rs4674470", [["CC", "Common genotype; no strong established hydrocortisone effect."], ["CT", "No strong established hydrocortisone effect."], ["TT", "No strong established hydrocortisone effect."]], "CT"), variant("Unspecified gene", "rs8667", [["GG", "Common genotype; no strong established hydrocortisone effect."], ["GA", "No strong established hydrocortisone effect."], ["AA", "No strong established hydrocortisone effect."]], "GG")] },
    { id: "erythromycin", label: "Erythromycin", level: { title: "Efficacy", color: "green", percent: -50 }, status: "Reported efficacy is high (user-supplied summary).", description: "The supplied content lists ABCC2 and CYP3A4 as genes, and includes SLCO1B1 rs4149056. Its accompanying note discusses reduced breakdown of some drugs and possible statin muscle side effects with macrolide interactions; that note is not a direct interpretation of erythromycin efficacy.", variants: [variant("SLCO1B1", "rs4149056", [["CC", "Very reduced breakdown of some drugs (as supplied)."], ["CT", "Reduced breakdown of some drugs; increased risk of statin muscle side effects (as supplied)."], ["TT", "Normal (as supplied)."]], "CT", "The supplied report additionally lists ABCC2 and CYP3A4 without specific variant IDs/results.")] },
    { id: "azithromycin", label: "Azithromycin", level: { title: "Efficacy", color: "orange", percent: 75 }, status: "Reported efficacy is low (user-supplied summary).", description: "The supplied note says ABCB1 rs1045642 can affect P-glycoprotein transport and advises discussing the report with a clinician. It describes possible differences in exposure to some transporter-substrate drugs; these statements are not a validated prescribing recommendation.", variants: [variant("ABCB1", "rs1045642", [["AA", "Reduced drug efflux; report notes possible higher exposure to some substrates."], ["AG", "Somewhat reduced efflux (as supplied)."], ["GG", "Normal (as supplied)."]], "AA")] },
    { id: "chlorpromazine", label: "Chlorpromazine", level: { title: "Efficacy", color: "green", percent: -60 }, status: "Reported efficacy is high (user-supplied summary).", description: "The supplied description identifies chlorpromazine as an antipsychotic used for certain psychiatric and behavioral conditions.", variants: [variant("EPM2A", "rs1415744", [["CC", "Increased response to several listed antipsychotic medicines (as supplied)."], ["CT", "Somewhat typical response (as supplied)."], ["TT", "Normal response (as supplied)."]], "CC")] },
    { id: "codeine", label: "Codeine", status: "Reported CYP2D6 phenotype: normal metabolizer.", description: "The supplied text describes codeine as a prodrug converted to morphine by CYP2D6 and notes that poor metabolizers may have reduced analgesic effect. The full DPWG recommendation text and individual variant list are not present in the available project plan context, so no additional genotype-specific conclusions are added." },
    { id: "trifluoperazine", label: "Trifluoperazine", status: "Reported adverse-response risk is high (user-supplied summary).", variants: [variant("MC4R", "rs489693", [["AA", "Significantly increased weight-gain/metabolic-side-effect risk with some second-generation antipsychotics (as supplied)."], ["AC", "Somewhat increased risk (as supplied)."], ["CC", "Normal (as supplied)."]], "CC"), variant("EPM2A", "rs1415744", [["CC", "Increased response to several listed antipsychotics (as supplied)."], ["CT", "Somewhat typical response (as supplied)."], ["TT", "Normal response (as supplied)."]], "CC")] },
    { id: "atorvastatin", label: "Atorvastatin", level: { title: "Efficacy", color: "green", percent: -80 }, status: "Reported efficacy is high (user-supplied summary).", description: "KIF6, SLCO1B1, and HMGCR were named in the supplied report. The specific rsIDs, genotypes, and interpretations were not retained in the available plan context; they are not fabricated here." },
    { id: "salbutamol", label: "Salbutamol", description: "A salbutamol explanatory paragraph was supplied, but its exact text and variant/result details were not retained in the available plan context. No genotype claims are inferred." },
    { id: "propranolol", label: "Propranolol", level: { title: "Efficacy", color: "green", percent: -8 }, description: "A propranolol description and COMT variant results were supplied, but the exact text and genotype details were not retained in the available plan context. No genotype claims are inferred." },
  ];

  function renderVariant(item) {
    const rows = item.rows?.length ? `<table class="demo-genotype-table"><thead><tr><th>Genotype</th><th>Report interpretation</th></tr></thead><tbody>${item.rows.map(([genotype, meaning]) => `<tr><td>${escapeHtml(genotype)}</td><td>${escapeHtml(meaning)}</td></tr>`).join("")}</tbody></table>` : "";
    const result = item.omitMissingResult && !item.result ? "" : `<p class="demo-result">Your result: ${escapeHtml(item.result || "Not specified in supplied report")}</p>`;
    return `<article class="demo-variant"><div class="demo-variant-head"><span><strong>${escapeHtml(item.gene)}</strong></span><strong>${escapeHtml(item.rsid)}</strong></div>${item.note ? `<p class="demo-data-muted">${escapeHtml(item.note)}</p>` : ""}${rows}${result}</article>`;
  }

  function renderMedicationMeter(level) {
    const percent = Number(level.percent);
    const boundedPercent = Math.min(100, Math.max(-100, percent));
    const isRight = boundedPercent >= 0;
    const color = level.color === "orange" ? "#f2a441" : "#8acb4d";
    const fillStyle = isRight
      ? `left:50%;width:${boundedPercent / 2}%;background-color:${color};border-radius:0 9999px 9999px 0`
      : `right:50%;width:${Math.abs(boundedPercent) / 2}%;background-color:${color};border-radius:9999px 0 0 9999px`;

    return `<div class="demo-medication-meter" role="meter" aria-label="${escapeHtml(level.title)}" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="${boundedPercent}" aria-valuetext="${boundedPercent > 0 ? "+" : ""}${boundedPercent} percent">
      <div class="demo-medication-meter-title">${escapeHtml(level.title)}</div>
      <div class="demo-medication-meter-track" aria-hidden="true">
        <span class="demo-medication-meter-tick" style="left:33.333%"></span>
        <span class="demo-medication-meter-tick" style="left:66.667%"></span>
        <span class="demo-medication-meter-fill" style="${fillStyle}"></span>
        <span class="demo-medication-meter-endpoint demo-medication-meter-endpoint-low">×</span>
        <span class="demo-medication-meter-endpoint demo-medication-meter-endpoint-high">✓</span>
        <span class="demo-medication-meter-center"></span>
      </div>
    </div>`;
  }

  function renderSegmentedLevelBarHtml(item) {
    const percentage = (value) => Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));
    const lightGreen = percentage(item.lightGreen);
    const brightGreen = percentage(item.brightGreen);
    const orange = percentage(item.orange);
    const used = lightGreen + brightGreen + orange;
    const remainder = item.remainder === undefined ? Math.max(0, 100 - used) : percentage(item.remainder);
    const iconTone = ["green", "teal", "orange"].includes(item.iconTone) ? item.iconTone : "green";
    const icon = iconTone === "orange" ? "&#9888;" : iconTone === "teal" ? "&#9679;" : "!";
    const segments = [
      ["light-green", lightGreen],
      ["bright-green", brightGreen],
      ["orange", orange],
      ["peach", remainder],
    ].filter(([, width]) => width > 0)
      .map(([className, width]) => `<span class="seg-fill seg-${className}" style="width:${width}%"></span>`)
      .join("");

    return `<div class="seg-row${item.highlight ? " seg-row-highlight" : ""}">
      <div class="seg-left">
        <span class="seg-icon seg-icon-${iconTone}" aria-hidden="true">${icon}</span>
        <div class="seg-titles">
          <div class="seg-title">${escapeHtml(item.title)}</div>
          <div class="seg-subtitle">${escapeHtml(item.subtitle || "Excretory")}</div>
        </div>
      </div>
      <div class="seg-bar" role="img" aria-label="${escapeHtml(`${item.title}: ${used}% active range`)}">${segments}</div>
    </div>`;
  }

  window.createSegmentedLevelBarHtml = renderSegmentedLevelBarHtml;

  function renderHealthSystem(systemId) {
    const sections = healthSystemSections[systemId];
    if (!sections) throw new Error(`Unknown Health system: ${systemId}`);
    return `<div class="demo-data-page" data-demo-health-system-content="${escapeHtml(systemId)}">${sections.map((section) => {
      const segmentedBar = section.segmentedBar || (systemId === "hematologic-lymphatic-system"
        ? immuneLevelBarsByTitle.get(section.heading)
        : systemId === "endocrine-system" ? endocrineLevelBarsByTitle.get(section.heading) : null);
      if (segmentedBar) {
        return `<div>${renderSegmentedLevelBarHtml(segmentedBar)}${section.status ? `<p class="demo-data-muted segmented-level-detail"><strong>${escapeHtml(section.status)}</strong></p>` : ""}${section.description ? `<p class="demo-data-muted segmented-level-detail">${escapeHtml(section.description)}</p>` : ""}${section.note ? `<p class="demo-data-muted segmented-level-detail">${escapeHtml(section.note)}</p>` : ""}${section.genes?.length ? `<p class="demo-data-muted segmented-level-detail"><strong>Genes:</strong> ${section.genes.map(escapeHtml).join(", ")}</p>` : ""}${section.variants?.length ? `<div class="demo-variant-grid">${section.variants.map(renderVariant).join("")}</div>` : ""}</div>`;
      }
      return `<section class="demo-data-card"><h2>${escapeHtml(section.heading)}</h2>${section.status ? `<p><strong>${escapeHtml(section.status)}</strong></p>` : ""}${section.description ? `<p>${escapeHtml(section.description)}</p>` : ""}${section.note ? `<p class="demo-data-muted">${escapeHtml(section.note)}</p>` : ""}${section.genes?.length ? `<p class="demo-data-muted"><strong>Genes:</strong> ${section.genes.map(escapeHtml).join(", ")}</p>` : ""}${section.variants?.length ? `<div class="demo-variant-grid">${section.variants.map(renderVariant).join("")}</div>` : ""}</section>`;
    }).join("")}</div>`;
  }

  function renderGI() {
    return `<div class="demo-data-page" data-demo-health-gi>${giSections.map((section) => `<section class="demo-data-card"><h2>${escapeHtml(section.heading)}</h2>${section.status ? `<p><strong>${escapeHtml(section.status)}</strong></p>` : ""}${section.description ? `<p>${escapeHtml(section.description)}</p>` : ""}${section.note ? `<p class="demo-data-muted"><strong>Somatic vs. germline:</strong> ${escapeHtml(section.note)}</p>` : ""}${section.variants?.length ? `<div class="demo-variant-grid">${section.variants.map(renderVariant).join("")}</div>` : ""}</section>`).join("")}</div>`;
  }

  function renderPharmacology() {
    const selected = medicationTabs[0];
    const simpleTerms = `<section class="demo-terms-box"><h2>In simple terms</h2><p><strong>Your recommendation of drugs (as supplied in this demo report):</strong></p><div class="demo-simple-risk avoid"><strong>Avoid (user-supplied label):</strong> celecoxib, ibuprofen</div><div class="demo-simple-risk safe"><strong>Listed as “safe” in the supplied report (not clinically verified):</strong><p>CYP2C9-metabolized drugs: celecoxib, flurbiprofen, ibuprofen, lornoxicam, meloxicam, piroxicam, tenoxicam (NSAIDs listed for arthritis and inflammation), azathioprine, tacrolimus; antipsychotics/antidepressants: amitriptyline, citalopram, clomipramine, doxepin, escitalopram, imipramine, sertraline, trimipramine.</p></div><p class="demo-data-muted">These conflicting/overlapping user-supplied labels are reproduced for demonstration only. Do not start, stop, avoid, or change a medication based on this display; review medicines with a licensed clinician or pharmacist.</p></section>`;
    return `<div class="demo-data-page" data-demo-pharmacology><header class="demo-data-header"><h1>Pharmacology</h1><p>Medication-related genetic markers and report summaries</p></header><aside class="demo-medical-note"><strong>Important:</strong> This is educational demo content, not a medication recommendation. Genetic results alone cannot determine a medicine’s safety, efficacy, dose, or toxicity. Confirm findings with a clinician/pharmacist before making treatment decisions.</aside><div class="demo-data-tabs" role="tablist" aria-label="Pharmacology medications" data-demo-med-tabs>${medicationTabs.map((tab, index) => `<button class="demo-data-tab" type="button" role="tab" id="demo-med-tab-${escapeHtml(tab.id)}" aria-controls="demo-med-panel-${escapeHtml(tab.id)}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}" data-demo-med-tab="${escapeHtml(tab.id)}">${escapeHtml(tab.label)}</button>`).join("")}</div>${medicationTabs.map((tab, index) => `<section class="demo-data-panel" role="tabpanel" id="demo-med-panel-${escapeHtml(tab.id)}" aria-labelledby="demo-med-tab-${escapeHtml(tab.id)}" tabindex="0" data-demo-med-panel="${escapeHtml(tab.id)}"${index ? " hidden" : ""}><article class="demo-data-card"><h2>${escapeHtml(tab.label)}</h2>${tab.level ? renderMedicationMeter(tab.level) : ""}${tab.status ? `<p><strong>${escapeHtml(tab.status)}</strong></p>` : ""}${tab.description ? `<p>${escapeHtml(tab.description)}</p>` : ""}${tab.variants?.length ? `<div class="demo-variant-grid">${tab.variants.map(renderVariant).join("")}</div>` : ""}</article>${tab.id === selected.id ? simpleTerms : ""}</section>`).join("")}</div>`;
  }

  function mountReactContent() {
    for (const host of root.querySelectorAll("[data-demo-health-gi-root]")) {
      if (host.dataset.demoMounted) continue;
      host.innerHTML = renderGI();
      host.dataset.demoMounted = "true";
    }
    for (const host of root.querySelectorAll("[data-demo-health-system-root]")) {
      if (host.dataset.demoMounted) continue;
      host.innerHTML = renderHealthSystem(host.dataset.demoHealthSystemRoot);
      host.dataset.demoMounted = "true";
    }
    for (const host of root.querySelectorAll("[data-demo-pharmacology-root]")) {
      if (host.dataset.demoMounted) continue;
      host.innerHTML = renderPharmacology();
      host.dataset.demoMounted = "true";
    }
  }

  function setCustomTab(selected, triggers, panels) {
    for (const tab of triggers) {
      const active = tab === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.setAttribute("tabindex", active ? "0" : "-1");
      tab.dataset.state = active ? "active" : "inactive";
    }
    for (const panel of panels) panel.hidden = panel.id !== selected.getAttribute("aria-controls");
  }

  root.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const medTab = target?.closest("[data-demo-med-tab]");
    if (medTab) {
      const page = medTab.closest("[data-demo-pharmacology]");
      const tabs = Array.from(page.querySelectorAll("[data-demo-med-tab]"));
      const panels = Array.from(page.querySelectorAll("[data-demo-med-panel]"));
      setCustomTab(medTab, tabs, panels);
    }
  });

  root.addEventListener("keydown", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const tab = target?.closest("[data-demo-med-tab]");
    if (tab && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      const group = tab.closest("[role='tablist']");
      const tabs = Array.from(group.querySelectorAll("[role='tab']"));
      const index = tabs.indexOf(tab);
      const next = tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      event.preventDefault();
      next.focus();
      next.click();
    }
  });

  const observer = new MutationObserver(mountReactContent);
  observer.observe(root, { childList: true, subtree: true });
  mountReactContent();
})();






