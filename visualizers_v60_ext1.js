/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — INTERACTIVE 5-STAGE SVG VIRTUAL LABS (V6.0 EXT 1)
   5 Primary Virtual Labs (113, 215, 309, 310, 311) + 15 Variant Labs = 20 Labs (100 Stages)
   Topics:
     113: Molarity C_M, C% ↔ C_M Density Bridge, Volumetric Flask & HCl Gas Absorption
     215: Na+Al Twin-Part H₂O vs NaOH, {Na,Ba,O} e-Balance, Zn+ZnO Zincate & Ba+Al 2OH⁻
     309: Cl₂+KOH Dual Disproportionation, 2-Step Halide Δm, CaOCl₂ & Chlorine Water pH
     310: Bomb Calorimeter ΔU→ΔH, Kirchhoff ΔCp, E(N≡N) Bond Cycle & Benzene Resonance
     311: NaHCO₃ Ampholyte pH, Blood Carbonate α₁(pH), Ostwald Quadratic & CuS/FeS pH Gate
   ========================================================================== */

(function () {
  window.VIZ_REGISTRY = window.VIZ_REGISTRY || {};
  window.VARIANT_VIZ_REGISTRY = window.VARIANT_VIZ_REGISTRY || {};
  window.VIZ_STAGE_CAPTIONS_EXT = window.VIZ_STAGE_CAPTIONS_EXT || {};
  window.VARIANT_STAGE_CAPTIONS = window.VARIANT_STAGE_CAPTIONS || {};

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function resolveStageVal(cfg, st) {
    if (Array.isArray(cfg.stagePreset) && !(cfg.stagePreset[st] === undefined)) {
      return cfg.stagePreset[st];
    }
    if (st === 4) return cfg.slider.win;
    if (st === 0) return cfg.slider.init;
    return null;
  }

  function createLabShell(mountEl, sliderCfg, extraBtnsHtml) {
    mountEl.innerHTML = `
      <div class="viz-svg-wrap">
        <svg viewBox="0 0 520 276" class="viz-svg" role="img" aria-label="Mô hình thí nghiệm Hóa học ảo"></svg>
      </div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span class="ctrl-label">${sliderCfg.label}</span>
          <span class="readout-mono" data-role="slider-val" style="font-weight:800;color:var(--primary);"></span>
        </div>
        <input type="range" class="ctrl-slider" min="${sliderCfg.min}" max="${sliderCfg.max}" step="${sliderCfg.step}" value="${sliderCfg.init}" />
        ${extraBtnsHtml ? `<div class="ctrl-row" style="justify-content:flex-start;gap:6px;margin-top:2px;">${extraBtnsHtml}</div>` : ''}
        <div class="readout-box" data-role="readout"></div>
      </div>
    `;
    return {
      svg: mountEl.querySelector('svg'),
      slider: mountEl.querySelector('input.ctrl-slider'),
      valEl: mountEl.querySelector('[data-role="slider-val"]'),
      readout: mountEl.querySelector('[data-role="readout"]')
    };
  }

  function svgStageBanner(st, texts, winBadge) {
    const colors = ['#0284c7', '#0d9488', '#d97706', '#7c3aed', '#059669'];
    const col = colors[st] || '#0284c7';
    const rawMsg = texts[st] || texts[0];
    if (st === 4) {
      const winText = winBadge
        ? (!(rawMsg.length + winBadge.length > 72) ? `★ ${rawMsg} • ${winBadge}` : `★ Bước 4: ${winBadge}`)
        : `★ ${rawMsg}`;
      return `
        <g transform="translate(14, 240)">
          <rect x="0" y="0" width="492" height="25" rx="6" fill="#059669" fill-opacity="0.94" stroke="#047857" stroke-width="1.3" />
          <text x="246" y="16" text-anchor="middle" font-size="9.4" font-weight="850" fill="#ffffff">${winText}</text>
        </g>
      `;
    }
    return `
      <g transform="translate(14, 240)">
        <rect x="0" y="0" width="492" height="25" rx="6" fill="${col}" fill-opacity="0.11" stroke="${col}" stroke-width="1.2" />
        <text x="12" y="16" font-size="9.5" font-weight="750" fill="var(--fg)">${rawMsg}</text>
      </g>
    `;
  }

  function wireLabLifecycle(ui, cfg, getStage, setStage, setCurVal, render) {
    ui.slider.addEventListener('input', () => {
      setCurVal(parseFloat(ui.slider.value));
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      setStage(clamp(parseInt(st, 10) || 0, 0, 4));
      const pv = resolveStageVal(cfg, getStage());
      if (!(pv === null)) {
        setCurVal(pv);
        ui.slider.value = String(pv);
      }
      render();
    };
    render();
  }

  /* ========================================================================
     ENGINE 113: MOLARITY C_M, C% ↔ C_M DENSITY BRIDGE & VOLUMETRIC DILUTION
     ======================================================================== */
  function mount113(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'acid_bridge') {
        const cPct = curVal;
        const mSol = 1840.0;
        const mSolute = mSol * (cPct / 100);
        const cM = (10 * 1.84 * cPct) / 98.0;
        const isMatch = Math.abs(cPct - 98) < 0.2;
        ui.valEl.textContent = `C% = ${cPct.toFixed(0)}% (D = 1.84) ⇒ C_M = ${cM.toFixed(2)} M`;

        const wBar = clamp((cM / 20.0) * 226, 20, 226);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">Chuẩn 1 L = 1000 mL ⇒ m_dd = 1840.0 g</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">Công thức cầu nối: C_M = (10×D×C%) ÷ M</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Giản ước đẹp: C%(98) ÷ M(98) = 1.00!</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ C_M(H₂SO₄ đặc) = 10 × 1.84 = 18.4 M!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Chai Axit H₂SO₄ &amp; Chuẩn 1000 mL</text>

          <rect x="108" y="44" width="36" height="12" rx="3" fill="#dc2626" />
          <rect x="114" y="56" width="24" height="16" fill="#cbd5e1" stroke="#64748b" />
          <rect x="66" y="72" width="120" height="98" rx="12" fill="#fef3c7" stroke="#b45309" stroke-width="1.5" />
          <rect x="74" y="90" width="104" height="62" rx="6" fill="#ffffff" stroke="#d97706" />
          <text x="126" y="106" text-anchor="middle" font-size="9.4" font-weight="850" fill="#b91c1c">H₂SO₄ (${cPct.toFixed(0)}%)</text>
          <text x="126" y="124" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">D = 1.84 g/mL</text>
          <text x="126" y="142" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0369a1">M = 98.0 g/mol</text>
          <text x="126" y="190" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Xét chuẩn V = 1.00 L = 1000 mL</text>
          <text x="126" y="210" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Nhãn chai chuẩn phòng thí nghiệm: 98%</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Cầu Nối Khối Lượng Riêng C% ⟶ C_M</text>
          <rect x="258" y="46" width="226" height="18" rx="4" fill="#e2e8f0" />
          <rect x="258" y="46" width="${wBar.toFixed(1)}" height="18" rx="4" fill="${isMatch ? '#059669' : '#0284c7'}" />
          <text x="258" y="82" font-size="9.1" font-weight="800" fill="var(--fg)">• m_dd(1 L) = 1000 × 1.84 = 1840.0 g</text>
          <text x="258" y="100" font-size="9.1" font-weight="800" fill="#0284c7">• m(H₂SO₄) = ${mSolute.toFixed(1)} g / 1.00 L</text>
          <text x="258" y="118" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Nồng độ mol C_M = ${cM.toFixed(2)} mol/L</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử nồng độ C% = ${cPct.toFixed(0)}%:</b> Trong <code>1000 mL</code> axit (<code>1840 g</code>) có <code>${mSolute.toFixed(1)} g H₂SO₄</code> ⇒ <code>C_M = ${cM.toFixed(2)} M</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'hydrate_flask') {
        const mHyd = curVal;
        const nCu = mHyd / 250.0;
        const cM = nCu / 0.250;
        const isMatch = Math.abs(mHyd - 12.5) < 0.08;
        ui.valEl.textContent = `Cân ${mHyd.toFixed(1)} g phèn xanh ⇒ C_M = ${cM.toFixed(3)} M`;

        const fillOp = clamp(0.18 + cM * 2.4, 0.22, 0.85);
        const wBar = clamp((cM / 0.32) * 226, 16, 226);
        const xGoal = 258 + (0.20 / 0.32) * 226;
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">n(CuSO₄) cần = 0.250 × 0.200 = 0.050 mol</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">M(CuSO₄·5H₂O) = 160 + 5×18 = 250 g/mol</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#dc2626">Bẫy khan: lấy 0.050 × 160 = 8.0 g (sai!)</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ Khối lượng phèn cần = 0.05×250 = 12.5 g</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Bình Định Mức Chuẩn 250.0 mL</text>

          <rect x="116" y="46" width="20" height="58" fill="#f8fafc" stroke="#64748b" stroke-width="1.4" />
          <line x1="108" y1="78" x2="144" y2="78" stroke="#dc2626" stroke-width="1.8" />
          <text x="184" y="81" text-anchor="middle" font-size="9.0" font-weight="800" fill="#dc2626">Vạch 250 mL</text>
          <circle cx="126" cy="136" r="38" fill="#0284c7" fill-opacity="${fillOp.toFixed(2)}" stroke="#0369a1" stroke-width="1.6" />
          <text x="126" y="140" text-anchor="middle" font-size="9.2" font-weight="850" fill="#0f172a">${cM.toFixed(3)} M</text>
          <text x="126" y="192" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Cân CuSO₄·5H₂O: ${mHyd.toFixed(1)} g</text>
          <text x="126" y="212" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Đích pha chế: 250.0 mL • 0.200 M</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Bảo Toàn Mol Cu²⁺ Từ Phèn Xanh</text>
          <rect x="258" y="46" width="226" height="18" rx="4" fill="#e2e8f0" />
          <rect x="258" y="46" width="${wBar.toFixed(1)}" height="18" rx="4" fill="${isMatch ? '#059669' : '#0284c7'}" />
          <line x1="${xGoal.toFixed(1)}" y1="42" x2="${xGoal.toFixed(1)}" y2="68" stroke="#059669" stroke-width="2.0" stroke-dasharray="3,2" />
          <text x="258" y="82" font-size="9.1" font-weight="800" fill="var(--fg)">• n(phèn) = ${mHyd.toFixed(1)} ÷ 250 = ${nCu.toFixed(4)} mol</text>
          <text x="258" y="100" font-size="9.1" font-weight="800" fill="#0284c7">• Nước kết tinh đi kèm: ${(nCu * 90).toFixed(2)} g H₂O</text>
          <text x="258" y="118" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• C_M thu được = ${cM.toFixed(3)} M (Đích 0.200)</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Hòa tan ${mHyd.toFixed(1)} g CuSO₄·5H₂O (M = 250):</b> Cấp <code>${nCu.toFixed(4)} mol Cu²⁺</code> vào bình <code>250 mL</code> ⇒ <code>C_M = ${cM.toFixed(3)} M</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'naoh_alligation') {
        const v1 = Math.round(curVal);
        const v2 = 600 - v1;
        const n1 = (v1 / 1000) * 0.50;
        const n2 = (v2 / 1000) * 2.00;
        const nTot = n1 + n2;
        const cMix = nTot / 0.600;
        const isMatch = (v1 === 400);
        ui.valEl.textContent = `V₁(0.50 M) = ${v1} mL + V₂(2.00 M) = ${v2} mL ⇒ ${cMix.toFixed(2)} M`;

        const w1 = clamp((v1 / 600) * 226, 20, 206);
        const w2 = 226 - w1;
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">n(NaOH đích) = 0.600 × 1.00 = 0.600 mol</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">Chéo: V₁ ÷ V₂ = |2.0−1.0| ÷ |1.0−0.5| = 2</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Tổng 3 phần = 600 mL ⇒ 1 phần = 200 mL</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ V₁(NaOH 0.50 M) = 2 × 200 = 400 mL!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Sơ Đồ Đường Chéo Thể Tích NaOH</text>

          <line x1="78" y1="68" x2="174" y2="140" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4,2" />
          <line x1="78" y1="140" x2="174" y2="68" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4,2" />
          <rect x="24" y="52" width="68" height="28" rx="6" fill="#dbeafe" stroke="#0284c7" />
          <text x="58" y="70" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">0.50 M</text>
          <rect x="24" y="126" width="68" height="28" rx="6" fill="#fef3c7" stroke="#d97706" />
          <text x="58" y="144" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">2.00 M</text>
          <rect x="92" y="89" width="68" height="28" rx="6" fill="${isMatch ? '#dcfce7' : '#f1f5f9'}" stroke="#059669" />
          <text x="126" y="107" text-anchor="middle" font-size="9.1" font-weight="850" fill="#047857">1.00 M</text>
          <rect x="160" y="52" width="66" height="28" rx="6" fill="#f8fafc" stroke="#64748b" />
          <text x="193" y="70" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">${stage > 1 ? 'Δ = 1.00' : '|2.0−1.0|'}</text>
          <rect x="160" y="126" width="66" height="28" rx="6" fill="#f8fafc" stroke="#64748b" />
          <text x="193" y="144" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">${stage > 1 ? 'Δ = 0.50' : '|1.0−0.5|'}</text>

          <text x="126" y="186" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">V₁ = ${v1} mL • V₂ = ${v2} mL (600 mL)</text>
          <text x="126" y="208" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : '#d97706'}">C_M trộn = ${cMix.toFixed(2)} M (Đích 1.00 M)</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Cân Bằng Lượng Chất Tan NaOH</text>
          <rect x="258" y="46" width="${w1.toFixed(1)}" height="18" rx="3" fill="#0284c7" />
          <rect x="${(258 + w1).toFixed(1)}" y="46" width="${w2.toFixed(1)}" height="18" rx="3" fill="#d97706" />
          <text x="258" y="82" font-size="9.1" font-weight="800" fill="#0284c7">• n₁(0.50 M) = ${n1.toFixed(3)} mol (${v1} mL)</text>
          <text x="258" y="100" font-size="9.1" font-weight="800" fill="#d97706">• n₂(2.00 M) = ${n2.toFixed(3)} mol (${v2} mL)</text>
          <text x="258" y="118" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">• Tổng n = ${nTot.toFixed(3)} mol ⇒ ${cMix.toFixed(2)} M</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Phối trộn V₁ = ${v1} mL (0.50 M) với V₂ = ${v2} mL (2.00 M):</b> Tổng <code>n(NaOH) = ${nTot.toFixed(3)} mol</code> trong <code>600 mL</code> ⇒ <code>C_M = ${cMix.toFixed(2)} M</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        const mGas = curVal;
        const nHCl = mGas / 36.5;
        const mSol = 193.4 + mGas;
        const vSol = mSol / 1.04;
        const cM = nHCl / (vSol / 1000);
        const cTrap = nHCl / 0.1934;
        const isMatch = Math.abs(mGas - 14.6) < 0.08;
        ui.valEl.textContent = `Hấp thụ ${mGas.toFixed(2)} g HCl ⇒ V_dd = ${vSol.toFixed(1)} mL • C_M = ${cM.toFixed(2)} M`;

        const wReal = clamp((cM / 3.0) * 226, 18, 226);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">Tại 14.6 g khí: n(HCl) = 14.6÷36.5 = 0.40 mol</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">m_dd = m(HCl) + m(H₂O) = 208.0 g</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">V_dd = 208.0 ÷ 1.04 = 200.0 mL = 0.200 L</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ C_M(HCl) = 0.40 ÷ 0.200 = 2.00 M!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Phễu Ngược Hấp Thụ Khí HCl</text>

          <line x1="126" y1="44" x2="126" y2="74" stroke="#475569" stroke-width="3" />
          <polygon points="126,74 96,112 156,112" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4" />
          <rect x="58" y="96" width="136" height="74" rx="6" fill="none" stroke="#475569" stroke-width="1.6" />
          <rect x="60" y="112" width="132" height="56" rx="4" fill="#bae6fd" fill-opacity="0.65" />
          <text x="126" y="62" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0369a1">HCl(k): ${mGas.toFixed(2)} g</text>
          <text x="126" y="146" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0f172a">193.4 g H₂O • D = 1.04</text>
          <text x="126" y="190" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">m_dd = ${mSol.toFixed(2)} g ⇒ V = ${vSol.toFixed(1)} mL</text>
          <text x="126" y="210" text-anchor="middle" font-size="9.0" font-weight="750" fill="#dc2626">Tránh bẫy lấy V_dd = V_nước = 193.4 mL!</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Hiệu Chỉnh Thể Tích Qua D = 1.04 g/mL</text>
          <rect x="258" y="46" width="226" height="18" rx="4" fill="#e2e8f0" />
          <rect x="258" y="46" width="${wReal.toFixed(1)}" height="18" rx="4" fill="${isMatch ? '#059669' : '#0284c7'}" />
          <text x="258" y="82" font-size="9.1" font-weight="800" fill="var(--fg)">• n(HCl) = ${mGas.toFixed(2)} ÷ 36.5 = ${nHCl.toFixed(3)} mol</text>
          <text x="258" y="100" font-size="9.1" font-weight="800" fill="#0284c7">• C_M chuẩn (V_dd) = ${cM.toFixed(3)} M</text>
          <text x="258" y="118" font-size="9.0" font-weight="800" fill="#dc2626">• Giá trị bẫy (chia V_H₂O) = ${cTrap.toFixed(3)} M</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Hòa tan ${mGas.toFixed(2)} g khí HCl:</b> Tạo <code>${mSol.toFixed(2)} g</code> dung dịch có <code>V_dd = ${vSol.toFixed(1)} mL</code> ⇒ <code>C_M = ${cM.toFixed(3)} M</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_113_molar_dilute = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát chai axit sunfuric đặc có nhãn ghi <code>C% = 98.0%</code> và khối lượng riêng <code>D = 1.84 g/mL</code> (<code>M(H₂SO₄) = 98.0 g/mol</code>).',
    '👣 <b>Bước 1/4:</b> Chọn thể tích chuẩn <code>V = 1.00 L = 1000 mL</code> dung dịch; khối lượng dung dịch tương ứng là <code>m_dd = V × D = 1000 × 1.84 = 1840.0 g</code>.',
    '🔎 <b>Bước 2/4:</b> Thiết lập công thức cầu nối tổng quát giữa hai thang nồng độ thông qua khối lượng riêng: <code>C_M = (10 × D × C%) ÷ M</code>.',
    '⚖️ <b>Bước 3/4:</b> Thay số <code>C% = 98.0</code> và <code>M(H₂SO₄) = 98.0 g/mol</code> vào biểu thức, nhận thấy tỉ số <code>98.0 ÷ 98.0 = 1.00</code> triệt tiêu hoàn toàn.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nồng độ mol của dung dịch <code>H₂SO₄ 98%</code> đặc trong chai bằng chính xác <b>10 × 1.84 = 18.4 M</b>!'
  ];
  window.VIZ_REGISTRY.chem_113_molar_dilute = (el) => mount113(el, {
    mode: 'acid_bridge',
    stagePreset: [75, 80, 86, 92, 98],
    slider: { label: 'Kéo nồng độ phần trăm C% của H₂SO₄ (với D = 1.84 g/mL):', min: 60, max: 98, step: 1, init: 75, win: 98 },
    winBadge: 'C_M(H₂SO₄ 98%, D = 1.84) = 18.4 M',
    finalReadout: 'Áp dụng cầu nối <code>C_M = (10 × D × C%) ÷ M = (10 × 1.84 × 98.0) ÷ 98.0 = 18.4 M</code>.',
    banners: [
      'Bước 0: Kéo nồng độ C% để quan sát cầu nối sang nồng độ mol C_M trên chuẩn 1000 mL',
      'Bước 1: Xét chuẩn 1000 mL dung dịch có khối lượng m_dd = 1840.0 g',
      'Bước 2: Thiết lập hệ thức chuyển đổi C_M = (10 × D × C%) ÷ M',
      'Bước 3: Giản ước tỉ số đẹp C%(98.0) ÷ M(98.0) = 1.00',
      'Bước 4: Chốt nồng độ mol chai axit H₂SO₄ đặc = 18.4 M'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['113-2'] = {
    title: 'Cân Tinh Thể Phèn Xanh CuSO₄·5H₂O Pha Chuẩn Trong Bình Định Mức 250 mL',
    guide: 'Kéo thanh trượt khối lượng tinh thể ngậm nước <code>CuSO₄·5H₂O</code> đem cân để đạt đúng nồng độ <code>0.200 M</code> tại vạch định mức <code>250.0 mL</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Quy trình pha chế <code>250.0 mL</code> dung dịch chuẩn <code>CuSO₄ 0.200 M</code> trong bình định mức từ tinh thể phèn xanh <code>CuSO₄·5H₂O</code> và nước cất.',
      '👣 <b>Bước 1/4:</b> Đổi thể tích bình định mức <code>250.0 mL = 0.250 L</code>; lượng chất tan đồng(II) sunfat cần có là <code>n(CuSO₄) = 0.250 × 0.200 = 0.0500 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Bảo toàn nguyên tố đồng: <code>n(CuSO₄·5H₂O) = n(CuSO₄) = 0.0500 mol</code> với khối lượng mol đầy đủ <code>M = 160.0 + 5 × 18.0 = 250.0 g/mol</code>.',
      '⚠️ <b>Bước 3/4:</b> Cảnh báo bẫy kinh điển: nếu nhân nhầm với khối lượng mol muối khan <code>160.0 g/mol</code> sẽ thiếu mất phần khối lượng của <code>5</code> phân tử nước kết tinh!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng tinh thể <code>CuSO₄·5H₂O</code> cần cân chính xác bằng <b>0.0500 × 250.0 = 12.5 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['113-2'] = (el) => mount113(el, {
    mode: 'hydrate_flask',
    stagePreset: [7.5, 8.0, 10.0, 15.0, 12.5],
    slider: { label: 'Kéo khối lượng tinh thể CuSO₄·5H₂O đem cân (g):', min: 5.0, max: 20.0, step: 0.5, init: 7.5, win: 12.5 },
    winBadge: 'm(CuSO₄·5H₂O) = 12.5 g cho bình 250 mL • 0.200 M',
    finalReadout: 'Cân đúng <code>12.5 g CuSO₄·5H₂O</code> (<code>0.0500 mol</code>) hòa tan và thêm nước cất đến vạch <code>250.0 mL</code> thu được <code>CuSO₄ 0.200 M</code>.',
    banners: [
      'Bước 0: Kéo khối lượng phèn xanh CuSO₄·5H₂O để theo dõi nồng độ trong bình 250 mL',
      'Bước 1: Tính số mol chất tan cần dùng n(CuSO₄) = 0.250 × 0.200 = 0.050 mol',
      'Bước 2: Cộng đủ 5 phân tử nước kết tinh ⇒ M(CuSO₄·5H₂O) = 250.0 g/mol',
      'Bước 3: Tránh bẫy nhân M muối khan 160 g/mol gây thiếu nồng độ Cu²⁺',
      'Bước 4: Chốt khối lượng phèn xanh cần cân m = 12.5 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['113-3'] = {
    title: 'Quy Tắc Đường Chéo Thể Tích Pha Trộn Hai Dung Dịch NaOH 0.50 M Và 2.00 M',
    guide: 'Kéo thanh trượt thể tích <code>V₁</code> của dung dịch <code>NaOH 0.50 M</code> (trong tổng thể tích <code>600 mL</code>) để đưa nồng độ sau pha trộn về đúng <code>1.00 M</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Phối trộn <code>V₁ (mL)</code> dung dịch <code>NaOH 0.50 M</code> với <code>V₂ (mL)</code> dung dịch <code>NaOH 2.00 M</code> để thu được <code>600 mL</code> dung dịch <code>NaOH 1.00 M</code>.',
      '👣 <b>Bước 1/4:</b> Bảo toàn thể tích và số mol chất tan: <code>V₁ + V₂ = 600 mL</code> và tổng lượng chất tan đích bằng <code>0.600 × 1.00 = 0.600 mol NaOH</code>.',
      '🔎 <b>Bước 2/4:</b> Áp dụng sơ đồ đường chéo theo nồng độ mol: <code>V₁ ÷ V₂ = (2.00 − 1.00) ÷ (1.00 − 0.50) = 1.00 ÷ 0.50 = 2 ÷ 1</code>.',
      '⚖️ <b>Bước 3/4:</b> Chia tổng thể tích <code>600 mL</code> thành <code>2 + 1 = 3</code> phần bằng nhau, mỗi phần ứng với <code>200 mL</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thể tích dung dịch <code>NaOH 0.50 M</code> cần lấy bằng <b>V₁ = 2 × 200 = 400 mL</b> (kèm <code>V₂ = 200 mL</code> dung dịch <code>2.00 M</code>)!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['113-3'] = (el) => mount113(el, {
    mode: 'naoh_alligation',
    stagePreset: [240, 300, 340, 460, 400],
    slider: { label: 'Kéo thể tích V₁ của NaOH 0.50 M (mL, tổng V₁ + V₂ = 600 mL):', min: 100, max: 500, step: 20, init: 240, win: 400 },
    winBadge: 'V₁(NaOH 0.50 M) = 400 mL (tỉ lệ V₁ : V₂ = 2 : 1)',
    finalReadout: 'Trộn <code>400 mL NaOH 0.50 M (0.20 mol)</code> với <code>200 mL NaOH 2.00 M (0.40 mol)</code> thu được <code>600 mL NaOH 1.00 M</code>.',
    banners: [
      'Bước 0: Kéo thể tích V₁ (NaOH 0.50 M) để cân bằng nồng độ sau trộn về 1.00 M',
      'Bước 1: Bảo toàn chất tan NaOH đích = 0.600 L × 1.00 M = 0.600 mol',
      'Bước 2: Lập tỉ số đường chéo V₁ ÷ V₂ = (2.00 − 1.00) ÷ (1.00 − 0.50) = 2',
      'Bước 3: Giải hệ V₁ + V₂ = 600 mL và V₁ = 2V₂',
      'Bước 4: Chốt thể tích dung dịch NaOH 0.50 M cần dùng V₁ = 400 mL'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['113-4'] = {
    title: 'Hấp Thụ Khí HCl Qua Phễu Ngược & Hiệu Chỉnh Thể Tích Theo D = 1.04 g/mL',
    guide: 'Kéo thanh trượt khối lượng khí <code>HCl</code> hấp thụ vào <code>193.4 g</code> nước cất để kiểm chứng phép hiệu chỉnh thể tích dung dịch qua khối lượng riêng <code>D = 1.04 g/mL</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dẫn hoàn toàn <code>14.6 g</code> khí <code>HCl</code> (<code>M = 36.5 g/mol</code>) qua phễu ngược vào cốc chứa <code>193.4 g</code> nước cất, thu được dung dịch có <code>D = 1.04 g/mL</code>.',
      '👣 <b>Bước 1/4:</b> Tính số mol khí hiđro clorua đã hòa tan hoàn toàn làm chất tan: <code>n(HCl) = 14.6 ÷ 36.5 = 0.400 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Áp dụng định luật bảo toàn khối lượng cho quá trình hòa tan: <code>m_dd = m(HCl) + m(H₂O) = 14.6 + 193.4 = 208.0 g</code>.',
      '⚖️ <b>Bước 3/4:</b> Tính thể tích thực của dung dịch qua khối lượng riêng (không lấy bằng thể tích nước!): <code>V_dd = 208.0 ÷ 1.04 = 200.0 mL = 0.200 L</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nồng độ mol của dung dịch axit clohiđric thu được bằng <b>C_M = 0.400 ÷ 0.200 = 2.00 M</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['113-4'] = (el) => mount113(el, {
    mode: 'hcl_absorb',
    stagePreset: [10.95, 12.41, 16.06, 18.25, 14.60],
    slider: { label: 'Kéo khối lượng khí HCl hấp thụ vào 193.4 g nước (g):', min: 7.30, max: 21.90, step: 0.73, init: 10.95, win: 14.60 },
    winBadge: 'V_dd = 200.0 mL ⇒ C_M(HCl) = 2.00 M',
    finalReadout: 'Với <code>14.6 g HCl (0.400 mol)</code> + <code>193.4 g H₂O = 208.0 g</code> dung dịch ⇒ <code>V_dd = 208.0 ÷ 1.04 = 200.0 mL</code> ⇒ <code>C_M = 2.00 M</code>.',
    banners: [
      'Bước 0: Kéo lượng khí HCl hấp thụ để đối chiếu C_M chuẩn với giá trị bẫy V_nước',
      'Bước 1: Đổi lượng khí hấp thụ n(HCl) = 14.6 ÷ 36.5 = 0.400 mol',
      'Bước 2: Cộng khối lượng dung dịch m_dd = 14.6 + 193.4 = 208.0 g',
      'Bước 3: Hiệu chỉnh thể tích qua khối lượng riêng V_dd = 208.0 ÷ 1.04 = 200.0 mL',
      'Bước 4: Chốt nồng độ mol dung dịch axit HCl = 2.00 M'
    ]
  });

  /* ========================================================================
     ENGINE 215: AMPHOTERIC Al/Zn IN H₂O vs OH⁻ & ATOMIC {Na, Ba, O} REDUCTION
     ======================================================================== */
  function mount215(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'twin_na_al') {
        const xNa = curVal;
        const yAl = (0.35 - 0.5 * xNa) / 1.5;
        const h2P1 = 0.5 * xNa + 1.5 * Math.min(xNa, yAl);
        const alRem = Math.max(0, yAl - xNa);
        const mPart = 23.0 * xNa + 27.0 * yAl;
        const mTot = 2.0 * mPart;
        const isMatch = Math.abs(xNa - 0.10) < 0.004;
        ui.valEl.textContent = `Thử n(Na)/phần = ${xNa.toFixed(2)} mol ⇒ H₂(P1) = ${h2P1.toFixed(2)} mol`;

        const wP1 = clamp((h2P1 / 0.38) * 226, 16, 226);
        const wP2 = clamp((0.35 / 0.38) * 226, 16, 226);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">Phần 1 (Al dư): n(H₂) = 0.5x + 1.5x = 2.0x</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">2.0x = 0.20 ⇒ x = n(Na) = 0.10 mol/phần</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Phần 2: 0.05 + 1.5y = 0.35 ⇒ y = 0.20 mol Al</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ Tổng 2 phần = 2×(2.3+5.4) = 15.4 g!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Hai Phần Bằng Nhau: H₂O vs NaOH</text>

          <rect x="26" y="50" width="92" height="96" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4" />
          <text x="72" y="70" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">P1 + H₂O dư</text>
          <text x="72" y="94" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">${h2P1.toFixed(2)} mol H₂</text>
          <rect x="46" y="128" width="52" height="12" rx="4" fill="#94a3b8" />
          <text x="72" y="118" text-anchor="middle" font-size="9.0" font-weight="750" fill="#475569">Al dư: ${alRem.toFixed(2)}</text>

          <rect x="134" y="50" width="92" height="96" rx="7" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.4" />
          <text x="180" y="70" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0f766e">P2 + NaOH dư</text>
          <text x="180" y="94" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">0.35 mol H₂</text>
          <text x="180" y="118" text-anchor="middle" font-size="9.0" font-weight="750" fill="#059669">Tan hết 100%</text>

          <text x="126" y="174" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">1 phần: ${xNa.toFixed(2)} Na + ${yAl.toFixed(2)} Al = ${mPart.toFixed(2)} g</text>
          <text x="126" y="198" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">Cả 2 phần: 2 × ${mPart.toFixed(2)} = ${mTot.toFixed(2)} g</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Đối Chiếu Lượng Khí H₂ Hai Phần</text>
          <rect x="258" y="46" width="${wP1.toFixed(1)}" height="12" rx="3" fill="#0284c7" />
          <rect x="258" y="62" width="${wP2.toFixed(1)}" height="12" rx="3" fill="#0d9488" />
          <text x="258" y="90" font-size="9.0" font-weight="800" fill="#0284c7">■ H₂ Phần 1 = ${h2P1.toFixed(2)} mol (Đích đề: 0.20)</text>
          <text x="258" y="108" font-size="9.0" font-weight="800" fill="#0d9488">■ H₂ Phần 2 = 0.35 mol (ΔH₂ = ${(0.35 - h2P1).toFixed(2)} mol)</text>
          <text x="258" y="124" font-size="9.0" font-weight="800" fill="var(--fg)">• Bẫy hay quên: nhân đôi cho cả 2 phần!</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử n(Na) = ${xNa.toFixed(2)} mol/phần:</b> Phần 1 thoát <code>${h2P1.toFixed(2)} mol H₂</code>, khối lượng cả hai phần bằng <code>${mTot.toFixed(2)} g</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'atomic_na_ba_o') {
        const nH2 = curVal;
        const eDonate = 0.40;
        const eAccept = 2 * 0.10 + 2 * nH2;
        const diff = eDonate - eAccept;
        const isMatch = Math.abs(nH2 - 0.10) < 0.004;
        ui.valEl.textContent = `Thử n(H₂) = ${nH2.toFixed(2)} mol ⇒ ∑e nhận = ${eAccept.toFixed(2)} mol`;

        const wDon = 180;
        const wAcc = clamp((eAccept / 0.40) * 180, 24, 226);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">n(O) = 1.60 ÷ 16 = 0.10 mol ⇒ nhận 0.20 e⁻</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">∑e nhường = n(OH⁻) = 0.20 + 2×0.10 = 0.40</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Bảo toàn e⁻: 0.40 = 2×0.10 + 2×n(H₂)</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ 2n(H₂) = 0.20 ⇒ n(H₂) = 0.10 mol!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Quy Đổi Nguyên Tử {Na, Ba, O}</text>

          <rect x="26" y="48" width="200" height="50" rx="7" fill="#fef3c7" stroke="#d97706" />
          <text x="126" y="66" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">19.90 g = 0.20 Na + 0.10 Ba + O</text>
          <text x="126" y="85" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">m(O) = 1.60 g (0.10 mol nguyên tử O)</text>

          <text x="126" y="116" text-anchor="middle" font-size="9.2" font-weight="850" fill="#7c3aed">⬇ + H₂O dư ⟶ Y(Na⁺, Ba²⁺, OH⁻) + H₂↑</text>

          <rect x="26" y="128" width="200" height="52" rx="7" fill="${isMatch ? '#dcfce7' : '#dbeafe'}" stroke="${isMatch ? '#059669' : '#0284c7'}" />
          <text x="126" y="147" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">0.10 Ba(OH)₂ + 0.20 NaOH</text>
          <text x="126" y="166" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Tổng n(OH⁻) = 0.40 mol</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : '#dc2626'}">Độ lệch cân bằng e⁻: ${diff.toFixed(2)} mol</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Cán Cân Bảo Toàn Electron Toàn Cục</text>
          <rect x="258" y="46" width="${wDon}" height="12" rx="3" fill="#0284c7" />
          <rect x="258" y="62" width="${wAcc.toFixed(1)}" height="12" rx="3" fill="${isMatch ? '#059669' : '#d97706'}" />
          <text x="258" y="90" font-size="9.0" font-weight="800" fill="#0284c7">■ ∑e nhường (Na, Ba) = 0.40 mol e⁻</text>
          <text x="258" y="108" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : '#d97706'}">■ ∑e nhận (O + H₂) = ${eAccept.toFixed(2)} mol e⁻</text>
          <text x="258" y="124" font-size="9.0" font-weight="800" fill="var(--fg)">• Công thức vàng: n(OH⁻) = 2n(O) + 2n(H₂)</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử n(H₂) = ${nH2.toFixed(2)} mol:</b> Tổng e nhận <code>2×0.10 + 2×${nH2.toFixed(2)} = ${eAccept.toFixed(2)} mol</code> so với <code>0.40 mol e</code> nhường.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'zincate_naoh') {
        const cNaOH = curVal;
        const nNaOH = 0.200 * cNaOH;
        const nZnCap = nNaOH / 2.0;
        const pctDiss = clamp((nZnCap / 0.20) * 100, 0, 100);
        const isMatch = Math.abs(cNaOH - 2.00) < 0.03;
        ui.valEl.textContent = `C_M(NaOH) = ${cNaOH.toFixed(2)} M ⇒ n(NaOH) = ${nNaOH.toFixed(2)} mol`;

        const wBar = clamp((nNaOH / 0.52) * 226, 16, 226);
        const xGoal = 258 + (0.40 / 0.52) * 226;
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">Chỉ Zn sinh H₂ ⇒ n(Zn) = 0.10 mol (6.5 g)</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">m(ZnO) = 14.6 − 6.5 = 8.1 g ⇒ 0.10 mol ZnO</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#dc2626">Chú ý Na₂ZnO₂ có 2 Na: n(NaOH) = 2×0.20!</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ C_M(NaOH) = 0.40 ÷ 0.200 = 2.00 M!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Hòa Tan Zn + ZnO Tạo Na₂ZnO₂</text>

          <rect x="46" y="50" width="160" height="106" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5" />
          <text x="126" y="72" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0e7490">200 mL NaOH ${cNaOH.toFixed(2)} M</text>
          <text x="126" y="92" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">14.6 g (Zn + ZnO) → 0.10 mol H₂↑</text>
          <text x="126" y="114" text-anchor="middle" font-size="9.1" font-weight="850" fill="#7c3aed">Muối duy nhất: Na₂ZnO₂ (2Na:1Zn)</text>
          <text x="126" y="136" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : '#d97706'}">Hòa tan đạt: ${pctDiss.toFixed(0)}% lượng kẽm</text>

          <text x="126" y="180" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Zn + 2NaOH ⟶ Na₂ZnO₂ + H₂↑</text>
          <text x="126" y="200" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">ZnO + 2NaOH ⟶ Na₂ZnO₂ + H₂O</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Bảo Toàn Nguyên Tố Na &amp; Zn</text>
          <rect x="258" y="46" width="226" height="18" rx="4" fill="#e2e8f0" />
          <rect x="258" y="46" width="${wBar.toFixed(1)}" height="18" rx="4" fill="${isMatch ? '#059669' : '#0284c7'}" />
          <line x1="${xGoal.toFixed(1)}" y1="42" x2="${xGoal.toFixed(1)}" y2="68" stroke="#059669" stroke-width="2" stroke-dasharray="3,2" />
          <text x="258" y="84" font-size="9.1" font-weight="800" fill="var(--fg)">• n(NaOH đang cấp) = ${nNaOH.toFixed(2)} mol</text>
          <text x="258" y="102" font-size="9.1" font-weight="800" fill="#0284c7">• Khả năng tạo Na₂ZnO₂: ${nZnCap.toFixed(2)} mol</text>
          <text x="258" y="120" font-size="9.0" font-weight="800" fill="#dc2626">• Bẫy giống Al (1:1) sẽ ra nhầm 1.00 M!</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử NaOH ${cNaOH.toFixed(2)} M (200 mL):</b> Cung cấp <code>${nNaOH.toFixed(2)} mol OH⁻</code>, hòa tan tối đa <code>${nZnCap.toFixed(2)} mol</code> tổng (Zn + ZnO).`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        const nAl = curVal;
        const nBa = 0.10;
        const nOH = 2 * nBa;
        const nAlReact = Math.min(nAl, nOH);
        const nAlRem = Math.max(0, nAl - nOH);
        const nH2 = nBa + 1.5 * nAlReact;
        const isMatch = Math.abs(nAl - 0.25) < 0.004;
        ui.valEl.textContent = `0.10 mol Ba + ${nAl.toFixed(2)} mol Al ⇒ n(H₂) = ${nH2.toFixed(3)} mol`;

        const wBaH2 = (0.10 / 0.45) * 226;
        const wAlH2 = ((1.5 * nAlReact) / 0.45) * 226;
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">Ba + 2H₂O ⟶ Ba(OH)₂ + H₂ (0.10 mol H₂)</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">1 Ba sinh 2 OH⁻ ⇒ n(OH⁻) = 0.20 mol!</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Với 0.25 Al &gt; 0.20 OH⁻ ⇒ chỉ 0.20 Al tan</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ Tổng n(H₂) = 0.10 + 1.5×0.20 = 0.40 mol!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Bẫy Hệ Số 2 OH⁻ Của Hỗn Hợp Ba + Al</text>

          <rect x="28" y="48" width="196" height="46" rx="7" fill="#ede9fe" stroke="#7c3aed" />
          <text x="126" y="66" text-anchor="middle" font-size="9.1" font-weight="850" fill="#6d28d9">Nấc 1: 0.10 mol Ba + H₂O dư</text>
          <text x="126" y="84" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Sinh 0.10 mol H₂ + 0.20 mol OH⁻</text>

          <rect x="28" y="106" width="196" height="58" rx="7" fill="${isMatch ? '#dcfce7' : '#fef3c7'}" stroke="${isMatch ? '#059669' : '#d97706'}" />
          <text x="126" y="124" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">Nấc 2: Cho ${nAl.toFixed(2)} mol Al gặp 0.20 OH⁻</text>
          <text x="126" y="142" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Al tan: ${nAlReact.toFixed(2)} mol • Al dư: ${nAlRem.toFixed(2)} mol</text>
          <text x="126" y="158" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0369a1">H₂ từ Al: ${(1.5 * nAlReact).toFixed(3)} mol</text>

          <text x="126" y="192" text-anchor="middle" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Tổng H₂ thoát ra = ${nH2.toFixed(3)} mol</text>
          <text x="126" y="212" text-anchor="middle" font-size="9.0" font-weight="750" fill="#dc2626">Bẫy quên hệ số 2: tưởng chỉ 0.10 OH⁻!</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Cộng Gộp Hai Nguồn Khí Hiđro</text>
          <rect x="258" y="46" width="${wBaH2.toFixed(1)}" height="18" rx="3" fill="#7c3aed" />
          <rect x="${(258 + wBaH2).toFixed(1)}" y="46" width="${wAlH2.toFixed(1)}" height="18" rx="3" fill="#059669" />
          <text x="258" y="84" font-size="9.0" font-weight="800" fill="#7c3aed">■ H₂ do Ba khử nước = 0.100 mol</text>
          <text x="258" y="102" font-size="9.0" font-weight="800" fill="#059669">■ H₂ do Al tan trong OH⁻ = ${(1.5 * nAlReact).toFixed(3)} mol</text>
          <text x="258" y="120" font-size="9.1" font-weight="850" fill="var(--fg)">• Trần bão hòa khi Al ≥ 0.20 mol OH⁻</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Với 0.10 mol Ba và ${nAl.toFixed(2)} mol Al:</b> Lượng <code>Al</code> phản ứng là <code>${nAlReact.toFixed(2)} mol</code>, sinh tổng cộng <code>${nH2.toFixed(3)} mol H₂</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_215_amphoteric_zn_al = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chia đôi hỗn hợp đồng nhất <code>Na</code> và <code>Al</code> thành hai phần bằng nhau: Phần 1 vào nước dư sinh <code>0.20 mol H₂</code> (còn rắn dư), Phần 2 vào <code>NaOH</code> dư tan hết sinh <code>0.35 mol H₂</code>.',
    '👣 <b>Bước 1/4:</b> Ở Phần 1 có chất rắn không tan chính là <code>Al</code> dư, nên toàn bộ <code>x mol OH⁻</code> sinh ra từ <code>x mol Na</code> đã hòa tan đúng <code>x mol Al</code>, cho <code>n(H₂) = 0.5x + 1.5x = 2.0x</code>.',
    '🔎 <b>Bước 2/4:</b> Giải phương trình Phần 1: <code>2.0x = 0.20 mol</code> ⇒ số mol natri trong <b>mỗi phần</b> bằng <code>x = 0.10 mol Na</code>.',
    '⚖️ <b>Bước 3/4:</b> Ở Phần 2 (<code>NaOH</code> dư hòa tan hết <code>y mol Al</code>): <code>0.5 × 0.10 + 1.5y = 0.35</code> ⇒ <code>y = 0.20 mol Al</code> trong mỗi phần; khối lượng 1 phần là <code>0.10 × 23 + 0.20 × 27 = 7.70 g</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng khối lượng hỗn hợp ban đầu (nhân đôi cho cả hai phần!) bằng chính xác <b>2 × 7.70 = 15.4 g</b>!'
  ];
  window.VIZ_REGISTRY.chem_215_amphoteric_zn_al = (el) => mount215(el, {
    mode: 'twin_na_al',
    stagePreset: [0.07, 0.08, 0.12, 0.14, 0.10],
    slider: { label: 'Kéo thử số mol n(Na) trong mỗi phần (mol):', min: 0.04, max: 0.16, step: 0.01, init: 0.07, win: 0.10 },
    winBadge: '1 phần = 7.70 g ⇒ Tổng 2 phần = 15.4 g',
    finalReadout: 'Mỗi phần chứa <code>0.10 mol Na + 0.20 mol Al = 7.70 g</code> ⇒ cả hỗn hợp ban đầu (2 phần) nặng <code>15.4 g</code>.',
    banners: [
      'Bước 0: Kéo thử số mol Na mỗi phần để khớp đồng thời lượng H₂ ở hai cốc',
      'Bước 1: Phần 1 còn Al dư ⇒ OH⁻ hết ⇒ n(H₂, P1) = 0.5x + 1.5x = 2.0x',
      'Bước 2: Từ 2.0x = 0.20 mol suy ra x = 0.10 mol Na mỗi phần',
      'Bước 3: Phần 2 tan hết ⇒ y = 0.20 mol Al ⇒ m(1 phần) = 7.70 g',
      'Bước 4: Nhân đôi hai phần chốt tổng khối lượng hỗn hợp = 15.4 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['215-2'] = {
    title: 'Quy Đổi Nguyên Tử {Na, Ba, O} & Cán Cân Bảo Toàn Electron Hòa Tan Vào Nước',
    guide: 'Kéo thanh trượt số mol khí <code>H₂</code> thoát ra để cân bằng tổng electron nhường từ kim loại với tổng electron nhận của oxi và nước.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hòa tan <code>19.90 g</code> hỗn hợp rắn <code>{Na, Ba, Na₂O, BaO}</code> chứa <code>1.60 g</code> nguyên tố oxi vào nước dư thu được <code>0.10 mol Ba(OH)₂</code>, <code>0.20 mol NaOH</code> và khí <code>H₂</code>.',
      '👣 <b>Bước 1/4:</b> Quy đổi toàn bộ hỗn hợp đầu về ba nguyên tử độc lập <code>{Na, Ba, O}</code> với <code>n(O) = 1.60 ÷ 16.0 = 0.10 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Tổng mol electron do <code>Na</code> và <code>Ba</code> nhường đúng bằng tổng điện tích dương (cũng là tổng <code>n(OH⁻)</code>): <code>0.20 × 1 + 0.10 × 2 = 0.40 mol e⁻</code>.',
      '⚖️ <b>Bước 3/4:</b> Bảo toàn electron toàn quá trình: electron kim loại nhường được nhận bởi nguyên tử <code>O</code> (<code>2e⁻</code>) và <code>H₂O</code> sinh <code>H₂</code> (<code>2e⁻</code>) ⇒ <code>n(OH⁻) = 2n(O) + 2n(H₂)</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thay số <code>0.40 = 2 × 0.10 + 2 × n(H₂)</code> thu được số mol khí hiđro thoát ra bằng <b>0.10 mol</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['215-2'] = (el) => mount215(el, {
    mode: 'atomic_na_ba_o',
    stagePreset: [0.04, 0.06, 0.14, 0.16, 0.10],
    slider: { label: 'Kéo thử số mol khí H₂ thoát ra trên cán cân electron (mol):', min: 0.02, max: 0.18, step: 0.02, init: 0.04, win: 0.10 },
    winBadge: 'n(OH⁻) = 2n(O) + 2n(H₂) ⇒ n(H₂) = 0.10 mol',
    finalReadout: 'Từ <code>n(OH⁻) = 0.40 mol</code> và <code>n(O) = 0.10 mol</code>, bảo toàn electron cho <code>n(H₂) = (0.40 − 0.20) ÷ 2 = 0.10 mol</code>.',
    banners: [
      'Bước 0: Kéo số mol H₂ để cân bằng tổng electron nhường và electron nhận',
      'Bước 1: Quy đổi hỗn hợp về {Na, Ba, O} với n(O) = 1.60 ÷ 16 = 0.10 mol',
      'Bước 2: Tính tổng electron nhường = n(OH⁻) = 0.20 + 2×0.10 = 0.40 mol',
      'Bước 3: Áp dụng đẳng thức bảo toàn e⁻: n(OH⁻) = 2n(O) + 2n(H₂)',
      'Bước 4: Chốt lượng khí hiđro thoát ra n(H₂) = 0.10 mol'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['215-3'] = {
    title: 'Hòa Tan Hỗn Hợp Zn – ZnO Trong NaOH Tạo Muối Natri Zincat Na₂ZnO₂ (2Na : 1Zn)',
    guide: 'Kéo thanh trượt nồng độ <code>C_M(NaOH)</code> (thể tích <code>200 mL</code>) để hòa tan vừa đủ <code>14.6 g</code> hỗn hợp <code>Zn + ZnO</code> tạo muối duy nhất <code>Na₂ZnO₂</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hòa tan hoàn toàn <code>14.6 g</code> hỗn hợp bột <code>Zn</code> và <code>ZnO</code> trong <code>200 mL</code> dung dịch <code>NaOH</code> vừa đủ, thu được <code>0.10 mol H₂</code> và một muối <code>Na₂ZnO₂</code>.',
      '👣 <b>Bước 1/4:</b> Chỉ có kim loại <code>Zn</code> khử nước kiềm giải phóng khí <code>H₂</code> (<code>Zn + 2NaOH ⟶ Na₂ZnO₂ + H₂↑</code>) ⇒ <code>n(Zn) = n(H₂) = 0.10 mol</code> (<code>6.50 g</code>).',
      '🔎 <b>Bước 2/4:</b> Suy ra khối lượng oxit lưỡng tính <code>m(ZnO) = 14.6 − 6.50 = 8.10 g</code> ⇒ <code>n(ZnO) = 8.10 ÷ 81.0 = 0.10 mol</code>; tổng nguyên tố kẽm bằng <code>0.20 mol</code>.',
      '⚠️ <b>Bước 3/4:</b> Khác với <code>NaAlO₂</code> (tỉ lệ <code>1:1</code>), muối natri zincat <code>Na₂ZnO₂</code> chứa <b>2 nguyên tử Na trên 1 nguyên tử Zn</b> ⇒ <code>n(NaOH) = 2 × 0.20 = 0.40 mol</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nồng độ mol của dung dịch <code>NaOH</code> đã dùng bằng <b>C_M = 0.40 ÷ 0.200 = 2.00 M</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['215-3'] = (el) => mount215(el, {
    mode: 'zincate_naoh',
    stagePreset: [1.20, 1.00, 1.60, 2.40, 2.00],
    slider: { label: 'Kéo nồng độ C_M của 200 mL dung dịch NaOH (M):', min: 0.80, max: 2.60, step: 0.20, init: 1.20, win: 2.00 },
    winBadge: 'n(NaOH) = 2 × n(Na₂ZnO₂) = 0.40 mol ⇒ C_M = 2.00 M',
    finalReadout: 'Tổng <code>n(Zn + ZnO) = 0.20 mol</code> tạo <code>0.20 mol Na₂ZnO₂</code> cần <code>0.40 mol NaOH</code> trong <code>0.200 L</code> ⇒ <code>C_M = 2.00 M</code>.',
    banners: [
      'Bước 0: Kéo nồng độ NaOH để hòa tan vừa hết 14.6 g hỗn hợp Zn và ZnO',
      'Bước 1: Từ 0.10 mol H₂ xác định n(Zn) = 0.10 mol (6.50 g)',
      'Bước 2: Phần còn lại m(ZnO) = 8.10 g ⇒ n(ZnO) = 0.10 mol',
      'Bước 3: Bảo toàn Na trong Na₂ZnO₂ (tỉ lệ 2:1) ⇒ n(NaOH) = 0.40 mol',
      'Bước 4: Chốt nồng độ dung dịch NaOH = 2.00 M'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['215-4'] = {
    title: 'Bẫy Hệ Số Hai Nhóm OH⁻ Khi Hòa Tan Hỗn Hợp 0.10 mol Ba Và 0.25 mol Al Vào Nước',
    guide: 'Kéo thanh trượt số mol bột <code>Al</code> trộn cùng <code>0.10 mol Ba</code> trong nước dư để quan sát ngưỡng bão hòa <code>0.20 mol OH⁻</code> từ <code>Ba(OH)₂</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho hỗn hợp bột gồm <code>0.10 mol Ba</code> và <code>0.25 mol Al</code> vào lượng nước lấy dư, khuấy kỹ đến khi phản ứng ngừng hoàn toàn.',
      '👣 <b>Bước 1/4:</b> Kim loại kiềm thổ <code>Ba</code> tác dụng với nước trước: <code>Ba + 2H₂O ⟶ Ba(OH)₂ + H₂↑</code>, giải phóng <code>0.10 mol H₂</code> ở nấc thứ nhất.',
      '⚠️ <b>Bước 2/4:</b> Khác với <code>Na</code>, mỗi phân tử <code>Ba(OH)₂</code> phân li cho <b>2 ion OH⁻</b> nên dung dịch có <code>n(OH⁻) = 2 × 0.10 = 0.20 mol</code> (tránh bẫy lấy <code>0.10 mol</code>!).',
      '⚖️ <b>Bước 3/4:</b> Phản ứng hòa tan nhôm <code>Al + OH⁻ + H₂O ⟶ AlO₂⁻ + 1.5H₂↑</code> có <code>0.25 mol Al &gt; 0.20 mol OH⁻</code> nên <code>OH⁻</code> hết, chỉ <code>0.20 mol Al</code> tan sinh <code>0.30 mol H₂</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng số mol khí <code>H₂</code> thoát ra sau hai nấc phản ứng bằng <b>0.10 + 1.5 × 0.20 = 0.40 mol</b> (còn dư <code>0.05 mol Al</code>)!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['215-4'] = (el) => mount215(el, {
    mode: 'ba_al_water',
    stagePreset: [0.08, 0.12, 0.16, 0.19, 0.25],
    slider: { label: 'Kéo số mol Al cho vào cốc chứa 0.10 mol Ba trong nước dư (mol):', min: 0.05, max: 0.30, step: 0.01, init: 0.08, win: 0.25 },
    winBadge: '0.20 mol OH⁻ hòa tan 0.20 Al ⇒ ∑n(H₂) = 0.40 mol',
    finalReadout: '<code>0.10 mol Ba</code> sinh <code>0.10 mol H₂</code> và <code>0.20 mol OH⁻</code>; hòa tan <code>0.20 mol Al</code> sinh thêm <code>0.30 mol H₂</code> ⇒ tổng <code>0.40 mol H₂</code>.',
    banners: [
      'Bước 0: Kéo lượng Al thêm vào 0.10 mol Ba để tìm trần bão hòa kiềm Ba(OH)₂',
      'Bước 1: Phản ứng Ba + 2H₂O ⟶ Ba(OH)₂ + H₂↑ sinh 0.10 mol H₂ đầu tiên',
      'Bước 2: Nhân đôi hệ số nhóm hiđroxit: n(OH⁻) = 2 × 0.10 = 0.20 mol',
      'Bước 3: So sánh 0.25 mol Al với 0.20 mol OH⁻ ⇒ OH⁻ giới hạn, còn 0.05 Al dư',
      'Bước 4: Cộng gộp hai nguồn chốt tổng lượng khí H₂ = 0.40 mol'
    ]
  });

  /* ========================================================================
     ENGINE 309: HALOGEN REDOX — Cl₂/KOH DUAL, HALIDE Δm, CaOCl₂ & Cl₂ WATER
     ======================================================================== */
  function mount309(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'cl2_koh_dual') {
        const yClO3 = curVal;
        const xClO = 0.16 - yClO3;
        const eLost = xClO * 1 + yClO3 * 5;
        const eGain = 0.44;
        const isMatch = Math.abs(yClO3 - 0.07) < 0.003;
        ui.valEl.textContent = `Thử KClO₃ = ${yClO3.toFixed(2)} mol ⇒ ∑e nhường = ${eLost.toFixed(2)} mol`;

        const wGain = 186;
        const wLost = clamp((eLost / 0.44) * 186, 20, 226);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">Bảo toàn Cl: 0.44 + x + y = 2×0.30 = 0.60</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">Bảo toàn e⁻: 1·x + 5·y = n(KCl) = 0.44</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Trừ hai vế: 4y = 0.44 − 0.16 = 0.28 mol</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ n(KClO₃) = 0.07 mol (+0.09 mol KClO)!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Tự Oxi Hóa–Khử Kép Cl₂ + KOH Ấm</text>

          <rect x="28" y="48" width="196" height="44" rx="7" fill="#fef9c3" stroke="#ca8a04" />
          <text x="126" y="66" text-anchor="middle" font-size="9.1" font-weight="850" fill="#a16207">0.30 mol Cl₂ + 0.80 mol KOH (ấm)</text>
          <text x="126" y="83" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">KOH phản ứng = 0.60 mol (dư 0.20)</text>

          <rect x="28" y="104" width="196" height="66" rx="7" fill="${isMatch ? '#dcfce7' : '#dbeafe'}" stroke="${isMatch ? '#059669' : '#0284c7'}" />
          <text x="126" y="122" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">Khử Cl⁰ → Cl⁻¹: 0.44 mol KCl (0.44 e⁻)</text>
          <text x="126" y="140" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Oxi hóa 1e: KClO = ${xClO.toFixed(2)} mol</text>
          <text x="126" y="158" text-anchor="middle" font-size="9.1" font-weight="850" fill="#7c3aed">Oxi hóa 5e: KClO₃ = ${yClO3.toFixed(2)} mol</text>

          <text x="126" y="196" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : '#dc2626'}">Độ lệch electron: ${(eLost - eGain).toFixed(2)} mol e⁻</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Cân Bằng Hệ Hai Muối KClO &amp; KClO₃</text>
          <rect x="258" y="46" width="${wGain}" height="12" rx="3" fill="#0284c7" />
          <rect x="258" y="62" width="${wLost.toFixed(1)}" height="12" rx="3" fill="${isMatch ? '#059669' : '#d97706'}" />
          <text x="258" y="90" font-size="9.0" font-weight="800" fill="#0284c7">■ ∑e nhận tạo KCl = 0.44 mol e⁻</text>
          <text x="258" y="108" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : '#d97706'}">■ ∑e nhường (x + 5y) = ${eLost.toFixed(2)} mol e⁻</text>
          <text x="258" y="124" font-size="9.0" font-weight="800" fill="var(--fg)">• Tổng x + y = 0.60 − 0.44 = 0.16 mol</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử n(KClO₃) = ${yClO3.toFixed(2)} mol (KClO = ${xClO.toFixed(2)} mol):</b> Tổng e nhường <code>x + 5y = ${eLost.toFixed(2)} mol</code> so với <code>0.44 mol</code> e nhận.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'halide_delta_m') {
        const nCl0 = curVal;
        const nI0 = 0.10;
        const nBr0 = 0.30 - nCl0;
        const mCl0 = nCl0 * 58.5;
        const mInit = mCl0 + nBr0 * 103.0 + nI0 * 150.0;
        const dm2 = (nBr0 + nI0) * 44.5;
        const isMatch = Math.abs(nCl0 - 0.20) < 0.004;
        ui.valEl.textContent = `Thử n(NaCl đầu) = ${nCl0.toFixed(2)} mol ⇒ m_đầu = ${mInit.toFixed(2)} g`;

        const wCl = clamp((mCl0 / 42.0) * 226, 18, 160);
        const wRest = clamp(((mInit - mCl0) / 42.0) * 226, 18, 226 - wCl);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">Nấc 1 (+Br₂): Δm₁ = 4.70 = 47·n(NaI) ⇒ 0.10</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">Nấc 2 (+Cl₂): Δm₂ = 8.90 = 44.5·∑n(NaBr)</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#dc2626">∑NaBr = 0.20 trừ 0.10 mới sinh = 0.10 gốc!</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ m(NaCl đầu) = 0.20 × 58.5 = 11.7 g!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Thác Đẩy Halogenua Hai Nấc Δm</text>

          <rect x="26" y="48" width="200" height="38" rx="6" fill="#fef3c7" stroke="#d97706" />
          <text x="126" y="65" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b45309">Đầu: ${mInit.toFixed(2)} g (Đích đề: 37.00 g)</text>
          <text x="126" y="80" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">${nCl0.toFixed(2)} NaCl • ${nBr0.toFixed(2)} NaBr • 0.10 NaI</text>

          <rect x="26" y="98" width="200" height="38" rx="6" fill="#ffedd5" stroke="#ea580c" />
          <text x="126" y="115" text-anchor="middle" font-size="9.0" font-weight="850" fill="#c2410c">+ Br₂ dư (−4.70 g): NaI ⟶ NaBr</text>
          <text x="126" y="130" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Còn ${(mInit - 4.70).toFixed(2)} g (Đích: 32.30 g)</text>

          <rect x="26" y="148" width="200" height="38" rx="6" fill="${isMatch ? '#dcfce7' : '#dbeafe'}" stroke="${isMatch ? '#059669' : '#0284c7'}" />
          <text x="126" y="165" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">+ Cl₂ dư (−${dm2.toFixed(2)} g): NaBr ⟶ NaCl</text>
          <text x="126" y="180" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Cuối: 23.40 g NaCl (∑Na = 0.40 mol)</text>

          <text x="126" y="210" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">m(NaCl sẵn có) = ${mCl0.toFixed(2)} g</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Phân Tách Thành Phần 37.00 g Hỗn Hợp</text>
          <rect x="258" y="46" width="${wCl.toFixed(1)}" height="18" rx="3" fill="#059669" />
          <rect x="${(258 + wCl).toFixed(1)}" y="46" width="${wRest.toFixed(1)}" height="18" rx="3" fill="#d97706" />
          <text x="258" y="82" font-size="9.0" font-weight="800" fill="#059669">■ m(NaCl ban đầu) = ${mCl0.toFixed(2)} g</text>
          <text x="258" y="100" font-size="9.0" font-weight="800" fill="#d97706">■ m(NaBr + NaI) = ${(mInit - mCl0).toFixed(2)} g</text>
          <text x="258" y="118" font-size="9.0" font-weight="800" fill="var(--fg)">• Δm₂ hiện tại = ${dm2.toFixed(2)} g (Đích: 8.90 g)</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử n(NaCl đầu) = ${nCl0.toFixed(2)} mol (${mCl0.toFixed(2)} g):</b> Cho <code>m_đầu = ${mInit.toFixed(2)} g</code> và độ giảm nấc hai <code>Δm₂ = ${dm2.toFixed(2)} g</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'bleach_caocl2') {
        const pur = curVal;
        const nBleach = pur / 127.0;
        const pctAct = nBleach * 71.0;
        const pctHalfTrap = nBleach * 35.5;
        const isMatch = Math.abs(pur - 88.9) < 0.2;
        ui.valEl.textContent = `Mẫu ${pur.toFixed(1)}% CaOCl₂ ⇒ Clo hoạt động = ${pctAct.toFixed(1)}%`;

        const wAct = clamp((pctAct / 60.0) * 226, 20, 226);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">M(CaOCl₂) = 40 + 16 + 71 = 127.0 g/mol</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">CaOCl₂ + 2HCl ⟶ CaCl₂ + Cl₂↑ + H₂O</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">100 g mẫu có 88.9÷127 = 0.700 mol CaOCl₂</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ Clo hoạt động = 0.700 × 71.0 = 49.7%!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Định Lượng Clorua Vôi CaOCl₂</text>

          <rect x="30" y="50" width="192" height="50" rx="7" fill="#f1f5f9" stroke="#64748b" />
          <text x="126" y="70" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">100.0 g bột chứa ${pur.toFixed(1)}% CaOCl₂</text>
          <text x="126" y="88" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0369a1">n(CaOCl₂) = ${nBleach.toFixed(3)} mol (M = 127)</text>

          <text x="126" y="120" text-anchor="middle" font-size="9.1" font-weight="850" fill="#059669">⬇ + HCl dư (Cl⁺¹ + Cl⁻¹ ⟶ Cl₂↑)</text>

          <rect x="30" y="132" width="192" height="50" rx="7" fill="${isMatch ? '#dcfce7' : '#fef9c3'}" stroke="${isMatch ? '#059669' : '#ca8a04'}" />
          <text x="126" y="152" text-anchor="middle" font-size="9.2" font-weight="850" fill="#047857">Khí Cl₂ sinh ra: ${pctAct.toFixed(2)} g</text>
          <text x="126" y="170" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Hàm lượng clo hoạt động = ${pctAct.toFixed(1)}%</text>
          <text x="126" y="208" text-anchor="middle" font-size="9.0" font-weight="750" fill="#dc2626">Bẫy chỉ tính 1 Cl (35.5): ${pctHalfTrap.toFixed(1)}%!</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Tỉ Lệ Khối Lượng Cl₂(71) / CaOCl₂(127)</text>
          <rect x="258" y="46" width="226" height="18" rx="4" fill="#e2e8f0" />
          <rect x="258" y="46" width="${wAct.toFixed(1)}" height="18" rx="4" fill="${isMatch ? '#059669' : '#0284c7'}" />
          <text x="258" y="82" font-size="9.1" font-weight="800" fill="var(--fg)">• Lượng CaOCl₂ tinh khiết: ${pur.toFixed(1)} g</text>
          <text x="258" y="100" font-size="9.1" font-weight="800" fill="#0284c7">• Tạp chất trơ không sinh Cl₂: ${(100 - pur).toFixed(1)} g</text>
          <text x="258" y="118" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• %Clo hoạt động = ${pctAct.toFixed(2)}%</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Mẫu chứa ${pur.toFixed(1)}% CaOCl₂:</b> Giải phóng <code>${nBleach.toFixed(3)} mol Cl₂ = ${pctAct.toFixed(2)} g Cl₂</code> trên mỗi <code>100 g</code> bột tẩy.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        const cl2mM = curVal;
        const cl2M = cl2mM * 1e-3;
        const kh = 4.0e-4;
        const hConc = Math.pow(kh * cl2M, 1 / 3);
        const ph = -Math.log10(hConc);
        const phTrap = -Math.log10(Math.pow(kh * cl2M, 0.5));
        const isMatch = Math.abs(cl2mM - 2.50) < 0.03;
        ui.valEl.textContent = `[Cl₂(aq)] = ${cl2mM.toFixed(2)}×10⁻³ M ⇒ pH = ${ph.toFixed(2)}`;

        const wPh = clamp(((4.0 - ph) / 3.0) * 226, 20, 226);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">Nước clo thuần: [H⁺] = [Cl⁻] = [HClO] = x</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">K_h = x³ ÷ [Cl₂] = 4.0 × 10⁻⁴ (bậc ba!)</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">x³ = 4.0×10⁻⁴ × 2.50×10⁻³ = 1.00 × 10⁻⁶</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ [H⁺] = 1.00×10⁻² M ⇒ pH = 2.00!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Thủy Phân Dị Ly Nước Clo (25 °C)</text>

          <rect x="28" y="50" width="196" height="96" rx="8" fill="#ecfccb" stroke="#65a30d" stroke-width="1.5" />
          <text x="126" y="72" text-anchor="middle" font-size="9.0" font-weight="850" fill="#3f6212">Cl₂ + H₂O ⇌ H⁺ + Cl⁻ + HClO</text>
          <text x="126" y="92" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">[Cl₂(aq)] = ${cl2mM.toFixed(2)} × 10⁻³ M</text>
          <text x="126" y="112" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">[H⁺] = ${(hConc * 100).toFixed(3)} × 10⁻² M</text>
          <text x="126" y="132" text-anchor="middle" font-size="9.3" font-weight="850" fill="${isMatch ? '#059669' : '#b45309'}">Máy đo pH = ${ph.toFixed(2)}</text>

          <text x="126" y="176" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Hằng số K_h = 4.0 × 10⁻⁴</text>
          <text x="126" y="198" text-anchor="middle" font-size="9.0" font-weight="750" fill="#dc2626">Bẫy căn bậc hai x² cho pH = ${phTrap.toFixed(2)}!</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Luật Lũy Thừa Bậc Ba [H⁺]³ = K_h·[Cl₂]</text>
          <rect x="258" y="46" width="226" height="18" rx="4" fill="#e2e8f0" />
          <rect x="258" y="46" width="${wPh.toFixed(1)}" height="18" rx="4" fill="${isMatch ? '#059669' : '#0284c7'}" />
          <text x="258" y="82" font-size="9.0" font-weight="800" fill="var(--fg)">• Tích x³ = ${(kh * cl2M * 1e6).toFixed(2)} × 10⁻⁶ M³</text>
          <text x="258" y="100" font-size="9.0" font-weight="800" fill="#0284c7">• Căn bậc ba x = [H⁺] = ${hConc.toExponential(2)} M</text>
          <text x="258" y="118" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Giá trị pH cân bằng = ${ph.toFixed(2)}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Tại [Cl₂(aq)] = ${cl2mM.toFixed(2)}×10⁻³ M:</b> Nghiệm bậc ba <code>[H⁺] = ${hConc.toExponential(2)} M</code> cho <code>pH = ${ph.toFixed(2)}</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_309_halogen_hno3 = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Sục hết <code>0.30 mol Cl₂</code> vào dung dịch chứa <code>0.80 mol KOH</code> đun ấm thu được <code>0.44 mol KCl</code>, hai muối <code>KClO, KClO₃</code> và <code>0.20 mol KOH</code> dư.',
    '👣 <b>Bước 1/4:</b> Đặt <code>x = n(KClO)</code> và <code>y = n(KClO₃)</code>; bảo toàn nguyên tố Clo cho <code>0.44 + x + y = 2 × 0.30 = 0.60</code> ⇒ <code>x + y = 0.16 mol</code>.',
    '🔎 <b>Bước 2/4:</b> Bảo toàn electron cho phản ứng tự oxi hóa – khử kép (<code>Cl⁰ → Cl⁻¹</code> nhận <code>1e⁻</code>; tạo <code>KClO</code> nhường <code>1e⁻</code>; tạo <code>KClO₃</code> nhường <code>5e⁻</code>): <code>x + 5y = 0.44</code>.',
    '⚖️ <b>Bước 3/4:</b> Lấy phương trình bảo toàn electron trừ phương trình bảo toàn nguyên tố Clo: <code>(x + 5y) − (x + y) = 0.44 − 0.16</code> ⇒ <code>4y = 0.28 mol</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số mol muối kali clorat <code>KClO₃</code> tạo thành bằng chính xác <b>0.28 ÷ 4 = 0.07 mol</b> (đi kèm <code>0.09 mol KClO</code>)!'
  ];
  window.VIZ_REGISTRY.chem_309_halogen_hno3 = (el) => mount309(el, {
    mode: 'cl2_koh_dual',
    stagePreset: [0.03, 0.04, 0.09, 0.11, 0.07],
    slider: { label: 'Kéo thử số mol muối KClO₃ (với x + y = 0.16 mol):', min: 0.01, max: 0.13, step: 0.01, init: 0.03, win: 0.07 },
    winBadge: 'n(KClO₃) = 0.07 mol (kèm 0.09 mol KClO)',
    finalReadout: 'Hệ <code>x + y = 0.16</code> và <code>x + 5y = 0.44</code> cho nghiệm duy nhất <code>n(KClO₃) = 0.07 mol</code> và <code>n(KClO) = 0.09 mol</code>.',
    banners: [
      'Bước 0: Kéo số mol KClO₃ để cân bằng electron với 0.44 mol KCl sinh ra',
      'Bước 1: Bảo toàn nguyên tố Cl suy ra tổng n(KClO) + n(KClO₃) = 0.16 mol',
      'Bước 2: Thiết lập phương trình bảo toàn electron 1·x + 5·y = 0.44',
      'Bước 3: Khử ẩn x thu được 4y = 0.28 mol',
      'Bước 4: Chốt số mol muối kali clorat n(KClO₃) = 0.07 mol'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['309-2'] = {
    title: 'Tăng Giảm Khối Lượng Hai Nấc Đẩy Halogenua NaCl – NaBr – NaI Bằng Br₂ Và Cl₂',
    guide: 'Kéo thanh trượt số mol <code>NaCl</code> có sẵn ban đầu để khớp đồng thời khối lượng hỗn hợp đầu <code>37.00 g</code> và độ giảm khối lượng hai nấc.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xử lý <code>37.00 g</code> hỗn hợp <code>NaCl, NaBr, NaI</code> bằng <code>Br₂</code> dư thu được <code>32.30 g</code> muối khan, rồi sục tiếp <code>Cl₂</code> dư thu được <code>23.40 g</code> một muối duy nhất.',
      '👣 <b>Bước 1/4:</b> Ở nấc 1 (<code>2NaI + Br₂ ⟶ 2NaBr + I₂</code>), cứ <code>1 mol NaI</code> chuyển thành <code>NaBr</code> giảm <code>127 − 80 = 47.0 g</code> ⇒ <code>n(NaI) = (37.00 − 32.30) ÷ 47.0 = 0.10 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Ở nấc 2 (<code>2NaBr + Cl₂ ⟶ 2NaCl + Br₂</code>), mỗi mol <code>NaBr</code> giảm <code>80 − 35.5 = 44.5 g</code> ⇒ tổng <code>n(NaBr) = (32.30 − 23.40) ÷ 44.5 = 0.20 mol</code>.',
      '⚠️ <b>Bước 3/4:</b> Trừ bỏ <code>0.10 mol NaBr</code> mới sinh từ <code>NaI</code> ở nấc 1 được <code>n(NaBr gốc) = 0.10 mol</code>; hoặc bảo toàn <code>Na</code> từ <code>23.40 ÷ 58.5 = 0.40 mol NaCl</code> cuối.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Lượng <code>NaCl</code> có sẵn ban đầu là <code>0.40 − 0.10 − 0.10 = 0.20 mol</code> ⇒ khối lượng bằng <b>0.20 × 58.5 = 11.7 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['309-2'] = (el) => mount309(el, {
    mode: 'halide_delta_m',
    stagePreset: [0.12, 0.14, 0.16, 0.24, 0.20],
    slider: { label: 'Kéo thử số mol NaCl có sẵn trong hỗn hợp X ban đầu (mol):', min: 0.08, max: 0.28, step: 0.02, init: 0.12, win: 0.20 },
    winBadge: 'n(NaCl đầu) = 0.20 mol ⇒ m(NaCl) = 11.7 g',
    finalReadout: 'Hỗn hợp đầu gồm <code>0.20 mol NaCl (11.70 g)</code>, <code>0.10 mol NaBr (10.30 g)</code> và <code>0.10 mol NaI (15.00 g)</code> = <code>37.00 g</code>.',
    banners: [
      'Bước 0: Kéo thử số mol NaCl đầu để khớp 37.00 g đầu và Δm₂ = 8.90 g',
      'Bước 1: Nấc +Br₂ giảm 4.70 g ⇒ n(NaI) = 4.70 ÷ 47.0 = 0.10 mol',
      'Bước 2: Nấc +Cl₂ giảm 8.90 g ⇒ tổng n(NaBr) = 8.90 ÷ 44.5 = 0.20 mol',
      'Bước 3: Bảo toàn Na từ 23.40 g NaCl cuối (0.40 mol) ⇒ n(NaCl đầu) = 0.20 mol',
      'Bước 4: Chốt khối lượng muối ăn có sẵn m(NaCl) = 11.7 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['309-3'] = {
    title: 'Định Lượng Hàm Lượng Clo Hoạt Động Trong Bột Tẩy Clorua Vôi CaOCl₂ 88.9%',
    guide: 'Kéo thanh trượt độ tinh khiết <code>%CaOCl₂</code> của mẫu bột tẩy để xác định khối lượng khí <code>Cl₂</code> sinh ra từ <code>100 g</code> bột khi gặp <code>HCl</code> dư.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát mẫu bột tẩy clorua vôi chứa <code>88.9%</code> khối lượng muối hỗn tạp <code>CaOCl₂</code> (còn lại là tạp chất trơ không sinh <code>Cl₂</code> khi gặp <code>HCl</code>).',
      '👣 <b>Bước 1/4:</b> Tính khối lượng mol của clorua vôi <code>CaOCl₂</code>: <code>M = 40.0 + 16.0 + 2 × 35.5 = 127.0 g/mol</code> và <code>M(Cl₂) = 71.0 g/mol</code>.',
      '🔎 <b>Bước 2/4:</b> Theo phản ứng hợp nhất oxi hóa – khử <code>CaOCl₂ + 2HCl ⟶ CaCl₂ + Cl₂↑ + H₂O</code>, cứ <code>1 mol CaOCl₂</code> giải phóng trọn vẹn <code>1 mol Cl₂</code> (<code>71.0 g</code>).',
      '⚖️ <b>Bước 3/4:</b> Xét đúng <code>100.0 g</code> mẫu bột tẩy có <code>88.9 g CaOCl₂</code> nguyên chất, tương ứng số mol <code>88.9 ÷ 127.0 = 0.700 mol CaOCl₂</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng khí <code>Cl₂</code> thoát ra từ <code>100.0 g</code> mẫu bằng <code>0.700 × 71.0 = 49.7 g</code> ⇒ Hàm lượng clo hoạt động đạt <b>49.7%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['309-3'] = (el) => mount309(el, {
    mode: 'bleach_caocl2',
    stagePreset: [76.2, 80.0, 83.8, 92.7, 88.9],
    slider: { label: 'Kéo hàm lượng %CaOCl₂ nguyên chất trong mẫu bột tẩy (%):', min: 63.5, max: 95.0, step: 1.27, init: 76.2, win: 88.9 },
    winBadge: '88.9% CaOCl₂ ⇒ Clo hoạt động = 49.7%',
    finalReadout: 'Trong <code>100 g</code> mẫu có <code>88.9 ÷ 127.0 = 0.700 mol CaOCl₂</code> sinh <code>0.700 × 71.0 = 49.7 g Cl₂</code> ⇒ <code>49.7%</code> clo hoạt động.',
    banners: [
      'Bước 0: Kéo độ tinh khiết %CaOCl₂ để quan sát lượng khí Cl₂ thoát ra trên 100 g bột',
      'Bước 1: Xác định khối lượng mol M(CaOCl₂) = 127.0 g/mol và M(Cl₂) = 71.0 g/mol',
      'Bước 2: Viết phản ứng CaOCl₂ + 2HCl ⟶ CaCl₂ + Cl₂↑ + H₂O (tỉ lệ 1 : 1)',
      'Bước 3: Đổi 88.9 g CaOCl₂ sang 0.700 mol Cl₂ giải phóng',
      'Bước 4: Chốt hàm lượng clo hoạt động của mẫu = 49.7%'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['309-4'] = {
    title: 'Cân Bằng Thủy Phân Dị Ly Khí Clo Trong Nước & Luật Bậc Ba [H⁺]³ = K_h·[Cl₂]',
    guide: 'Kéo thanh trượt nồng độ cân bằng <code>[Cl₂(aq)]</code> (theo đơn vị <code>10⁻³ M</code>) để kiểm chứng sự phụ thuộc căn bậc ba của <code>[H⁺]</code> và giá trị <code>pH</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét cân bằng thủy phân <code>Cl₂(aq) + H₂O(l) ⇌ H⁺ + Cl⁻ + HClO</code> có <code>K_h = 4.0 × 10⁻⁴</code> ở <code>25 °C</code> với nồng độ cân bằng <code>[Cl₂(aq)] = 2.50 × 10⁻³ M</code>.',
      '👣 <b>Bước 1/4:</b> Trong mẫu nước clo nguyên chất (bỏ qua phân li yếu của <code>HClO</code>), ba sản phẩm sinh ra theo tỉ lệ <code>1:1:1</code> nên <code>[H⁺] = [Cl⁻] = [HClO] = x</code>.',
      '⚠️ <b>Bước 2/4:</b> Biểu thức hằng số cân bằng có tử số lũy thừa <b>bậc ba</b>: <code>K_h = ([H⁺]·[Cl⁻]·[HClO]) ÷ [Cl₂] = x³ ÷ [Cl₂]</code> (tránh bẫy viết nhầm <code>x²</code>!).',
      '⚖️ <b>Bước 3/4:</b> Thay số tính tích bậc ba: <code>x³ = K_h × [Cl₂] = (4.0 × 10⁻⁴) × (2.50 × 10⁻³) = 1.00 × 10⁻⁶ M³</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khai căn bậc ba được <code>x = [H⁺] = 1.00 × 10⁻² M</code> ⇒ Dung dịch nước clo có <b>pH = −log₁₀(10⁻²) = 2.00</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['309-4'] = (el) => mount309(el, {
    mode: 'chlorine_water_ph',
    stagePreset: [1.00, 1.50, 2.00, 4.00, 2.50],
    slider: { label: 'Kéo nồng độ phân tử [Cl₂(aq)] lúc cân bằng (×10⁻³ M):', min: 0.50, max: 5.00, step: 0.25, init: 1.00, win: 2.50 },
    winBadge: '[H⁺]³ = 1.00×10⁻⁶ ⇒ [H⁺] = 0.010 M ⇒ pH = 2.00',
    finalReadout: 'Từ <code>[H⁺]³ = 4.0×10⁻⁴ × 2.50×10⁻³ = 1.00×10⁻⁶</code> suy ra <code>[H⁺] = 1.00×10⁻² M</code> ⇒ <code>pH = 2.00</code>.',
    banners: [
      'Bước 0: Kéo nồng độ cân bằng [Cl₂(aq)] để đối chiếu pH bậc ba với bẫy bậc hai',
      'Bước 1: Đặt [H⁺] = [Cl⁻] = [HClO] = x cho mẫu nước clo nguyên chất',
      'Bước 2: Lập biểu thức hằng số cân bằng bậc ba K_h = x³ ÷ [Cl₂(aq)]',
      'Bước 3: Nhân K_h × [Cl₂] = 4.0×10⁻⁴ × 2.50×10⁻³ = 1.00×10⁻⁶',
      'Bước 4: Khai căn bậc ba chốt pH nước clo = 2.00'
    ]
  });

  /* ========================================================================
     ENGINE 310: THERMOCHEMISTRY — BOMB ΔU→ΔH, KIRCHHOFF, E(N≡N) & RESONANCE
     ======================================================================== */
  function mount310(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'bomb_benzene') {
        const dT = curVal;
        const qV = -10.90 * dT;
        const dU = qV / 0.0100;
        const dnRT = (-1.5 * 8.314 * 298.15) / 1000;
        const dH = dU + dnRT;
        const isMatch = Math.abs(dT - 3.00) < 0.03;
        ui.valEl.textContent = `ΔT = ${dT.toFixed(2)} K ⇒ ΔU = ${dU.toFixed(1)} • ΔH° = ${dH.toFixed(1)} kJ/mol`;

        const wBar = clamp((Math.abs(dH) / 3950) * 226, 24, 226);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">ΔU = −C_cal·ΔT ÷ n = −32.70 ÷ 0.01 = −3270.0</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">C₆H₆(l)+7.5O₂(k)→6CO₂(k)+3H₂O(l): Δn_k = −1.5</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Δn_k·RT = −1.5 × 8.314 × 298.15 = −3.718 kJ</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ Δ_cH°₂₉₈ = −3270.0 − 3.7 = −3273.7 kJ/mol!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Bom Nhiệt Lượng Kế Đẳng Tích (V=const)</text>

          <rect x="34" y="48" width="184" height="114" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5" />
          <rect x="64" y="66" width="124" height="80" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8" />
          <text x="126" y="86" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b91c1c">Bom thép: 0.0100 mol C₆H₆(l)</text>
          <text x="126" y="106" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">C_cal = 10.90 kJ/K • T = 298.15 K</text>
          <text x="126" y="128" text-anchor="middle" font-size="9.3" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">ΔT đo = +${dT.toFixed(2)} K</text>

          <text x="126" y="184" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">q_V = ${qV.toFixed(2)} kJ (Đích ΔT = 3.00 K)</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.0" font-weight="750" fill="#dc2626">Pha lỏng C₆H₆(l), H₂O(l) loại khỏi Δn_khí</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Chuyển Đổi ΔH° = ΔU° + Δn_khí·R·T</text>
          <rect x="258" y="46" width="226" height="18" rx="4" fill="#e2e8f0" />
          <rect x="258" y="46" width="${wBar.toFixed(1)}" height="18" rx="4" fill="${isMatch ? '#059669' : '#dc2626'}" />
          <text x="258" y="82" font-size="9.1" font-weight="800" fill="var(--fg)">• Nội năng đốt cháy ΔU° = ${dU.toFixed(1)} kJ/mol</text>
          <text x="258" y="100" font-size="9.1" font-weight="800" fill="#0284c7">• Số hạng công giãn khí = −3.72 kJ/mol</text>
          <text x="258" y="118" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Enthalpy chuẩn ΔH° = ${dH.toFixed(1)} kJ/mol</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Với độ tăng nhiệt ΔT = ${dT.toFixed(2)} K:</b> Nhiệt đẳng tích <code>ΔU° = ${dU.toFixed(1)} kJ/mol</code>, cộng <code>Δn_khí·RT = −3.72 kJ/mol</code> cho <code>ΔH° = ${dH.toFixed(1)} kJ/mol</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'kirchhoff_nh3') {
        const tempK = Math.round(curVal);
        const dCp = -41.5;
        const corrKj = (dCp * (tempK - 300)) / 1000.0;
        const dHT = -92.0 + corrKj;
        const isMatch = (tempK === 500);
        ui.valEl.textContent = `T = ${tempK} K ⇒ Δ_rH°(${tempK} K) = ${dHT.toFixed(2)} kJ/mol`;

        const px = 46 + ((tempK - 300) / 300) * 160;
        const py = 82 + ((tempK - 300) / 300) * 62;
        const wCorr = clamp((Math.abs(corrKj) / 13.0) * 226, 8, 226);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">∑Cp(sp) = 2 × 37.0 = 74.0 J/(mol·K)</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">∑Cp(đầu) = 29.1 + 3×28.8 = 115.5 J/(mol·K)</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">ΔCp = −41.5 J/(mol·K) = −0.0415 kJ/(mol·K)</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ ΔH°₅₀₀ = −92.0 + (−0.0415×200) = −100.3!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Đường Thẳng Kirchhoff N₂ + 3H₂ ⇌ 2NH₃</text>

          <line x1="46" y1="54" x2="46" y2="156" stroke="#64748b" stroke-width="1.4" />
          <line x1="46" y1="156" x2="212" y2="156" stroke="#64748b" stroke-width="1.4" />
          <line x1="46" y1="82" x2="206" y2="144" stroke="#0284c7" stroke-width="2.2" />
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5.5" fill="${isMatch ? '#059669' : '#dc2626'}" stroke="#ffffff" stroke-width="1.5" />
          <text x="128" y="68" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0369a1">300 K: −92.0 kJ/mol</text>
          <text x="126" y="176" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Tại T = ${tempK} K: ΔH° = ${dHT.toFixed(1)} kJ/mol</text>
          <text x="126" y="198" text-anchor="middle" font-size="9.0" font-weight="750" fill="#dc2626">Đổi đơn vị: ΔCp (J) ÷ 1000 ⟶ kJ!</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Số Hạng Hiệu Chỉnh Nhiệt Dung ΔCp·ΔT</text>
          <rect x="258" y="46" width="226" height="18" rx="4" fill="#e2e8f0" />
          <rect x="258" y="46" width="${wCorr.toFixed(1)}" height="18" rx="4" fill="${isMatch ? '#059669' : '#7c3aed'}" />
          <text x="258" y="82" font-size="9.1" font-weight="800" fill="var(--fg)">• Độ tăng nhiệt ΔT = ${tempK - 300} K (từ 300 K)</text>
          <text x="258" y="100" font-size="9.1" font-weight="800" fill="#7c3aed">• Lượng dịch chuyển ΔCp·ΔT = ${corrKj.toFixed(2)} kJ/mol</text>
          <text x="258" y="118" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Δ_rH°(${tempK} K) = ${dHT.toFixed(1)} kJ/mol</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Ở nhiệt độ T = ${tempK} K (ΔT = ${tempK - 300} K):</b> Tích <code>ΔCp·ΔT = ${corrKj.toFixed(2)} kJ/mol</code> đưa <code>Δ_rH°</code> về <code>${dHT.toFixed(2)} kJ/mol</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'bond_n2') {
        const eNN = Math.round(curVal);
        const eBreak = eNN + 3 * 436.0;
        const eForm = 6 * 391.0;
        const dHr = eBreak - eForm;
        const dfNH3 = dHr / 2.0;
        const isMatch = (eNN === 946);
        ui.valEl.textContent = `Thử E(N≡N) = ${eNN} kJ/mol ⇒ Δ_fH°(NH₃) = ${dfNH3.toFixed(1)} kJ/mol`;

        const wBrk = clamp((eBreak / 2500) * 226, 20, 226);
        const wFrm = clamp((eForm / 2500) * 226, 20, 226);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">Cho 2 mol NH₃: Δ_rH° = 2×(−46.0) = −92.0 kJ</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">Đứt: E(N≡N) + 3×436 = E(N≡N) + 1308 kJ</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Tạo 2 NH₃ (6 liên kết N–H): 6×391 = 2346 kJ</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ E(N≡N) = 2346 − 1308 − 92 = 946 kJ/mol!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Chu Trình Năng Lượng Liên Kết NH₃</text>

          <rect x="26" y="48" width="200" height="44" rx="7" fill="#fee2e2" stroke="#dc2626" />
          <text x="126" y="66" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b91c1c">Trạng thái nguyên tử tự do: 2N(k) + 6H(k)</text>
          <text x="126" y="83" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">∑E(đứt) = +${eBreak.toFixed(0)} kJ • ∑E(tạo) = −2346 kJ</text>

          <rect x="26" y="106" width="92" height="52" rx="7" fill="#dbeafe" stroke="#0284c7" />
          <text x="72" y="126" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">N₂ + 3H₂</text>
          <text x="72" y="146" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">N≡N: ${eNN}</text>

          <rect x="134" y="106" width="92" height="52" rx="7" fill="${isMatch ? '#dcfce7' : '#fef3c7'}" stroke="${isMatch ? '#059669' : '#d97706'}" />
          <text x="180" y="126" text-anchor="middle" font-size="9.0" font-weight="850" fill="#047857">2 NH₃(k)</text>
          <text x="180" y="146" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">6 × N–H</text>

          <text x="126" y="182" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">Δ_fH°(NH₃) tính = ${dfNH3.toFixed(1)} (Đích: −46.0)</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Quy tắc: Δ_rH° = ∑E(đứt) − ∑E(hình thành)</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Đối Chiếu Năng Lượng Đứt vs Tạo Liên Kết</text>
          <rect x="258" y="46" width="${wBrk.toFixed(1)}" height="12" rx="3" fill="#dc2626" />
          <rect x="258" y="62" width="${wFrm.toFixed(1)}" height="12" rx="3" fill="#059669" />
          <text x="258" y="90" font-size="9.0" font-weight="800" fill="#dc2626">■ ∑E(đứt) = ${eNN} + 1308 = ${eBreak.toFixed(0)} kJ</text>
          <text x="258" y="108" font-size="9.0" font-weight="800" fill="#059669">■ ∑E(hình thành 6 N–H) = 2346 kJ</text>
          <text x="258" y="124" font-size="9.0" font-weight="800" fill="var(--fg)">• Hiệu Δ_rH° = ${dHr.toFixed(0)} kJ (Đích: −92 kJ)</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử E(N≡N) = ${eNN} kJ/mol:</b> Cho <code>Δ_rH° = ${eBreak} − 2346 = ${dHr} kJ</code> ⇒ <code>Δ_fH°(NH₃) = ${dfNH3.toFixed(1)} kJ/mol</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        const eRes = Math.round(curVal);
        const dhHyp = -360.0;
        const dhPred = dhHyp + eRes;
        const isMatch = (eRes === 152);
        ui.valEl.textContent = `Thử E_cộng hưởng = ${eRes} kJ/mol ⇒ ΔH_hiđro hóa = ${dhPred.toFixed(0)} kJ/mol`;

        const yBenz = clamp(56 + (eRes / 240) * 68, 60, 128);
        const wRes = clamp((eRes / 220) * 226, 20, 226);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">1 nối đôi xiclohexen: ΔH₁ = −120.0 kJ/mol</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">Mô hình 3 nối đôi cô lập: 3×(−120) = −360 kJ</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Thực nghiệm benzen chỉ tỏa: −208.0 kJ/mol</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ Năng lượng cộng hưởng = 360 − 208 = 152!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Thang Enthalpy Cộng Hưởng Vòng Benzen</text>

          <line x1="42" y1="56" x2="210" y2="56" stroke="#dc2626" stroke-width="2.2" />
          <text x="126" y="50" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b91c1c">3 C=C cô lập + 3H₂ (−360 kJ)</text>

          <line x1="42" y1="${yBenz.toFixed(1)}" x2="210" y2="${yBenz.toFixed(1)}" stroke="${isMatch ? '#059669' : '#0284c7'}" stroke-width="2.4" />
          <text x="126" y="${(yBenz + 14).toFixed(1)}" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">C₆H₆ thơm (−${Math.abs(dhPred).toFixed(0)} kJ • Bền ${eRes})</text>

          <line x1="42" y1="164" x2="210" y2="164" stroke="#475569" stroke-width="2.2" />
          <text x="126" y="180" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">Mốc chung: Xiclohexan C₆H₁₂</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : '#d97706'}">Đích thực nghiệm C₆H₆: ΔH = −208.0 kJ/mol</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Độ Hạ Thấp Năng Lượng Nhờ Hệ π Thơm</text>
          <rect x="258" y="46" width="226" height="18" rx="4" fill="#e2e8f0" />
          <rect x="258" y="46" width="${wRes.toFixed(1)}" height="18" rx="4" fill="${isMatch ? '#059669' : '#0284c7'}" />
          <text x="258" y="82" font-size="9.1" font-weight="800" fill="var(--fg)">• Nhiệt giả định 3 C=C: −360.0 kJ/mol</text>
          <text x="258" y="100" font-size="9.1" font-weight="800" fill="#0284c7">• Mức bền hóa đang thử: ${eRes} kJ/mol</text>
          <text x="258" y="118" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• ΔH hiđro hóa ứng với thử = ${dhPred.toFixed(1)} kJ/mol</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử mức bền hóa cộng hưởng ${eRes} kJ/mol:</b> Đưa nhiệt hiđro hóa từ <code>−360.0</code> về <code>${dhPred.toFixed(1)} kJ/mol</code> (đích thực nghiệm <code>−208.0 kJ/mol</code>).`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_310_carnot_calorim = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đốt cháy hoàn toàn <code>0.0100 mol</code> benzen lỏng <code>C₆H₆(l)</code> trong bom nhiệt lượng kế đẳng tích ở <code>298.15 K</code> (<code>C_cal = 10.90 kJ/K</code>), nhiệt độ tăng <code>ΔT = 3.00 K</code>.',
    '👣 <b>Bước 1/4:</b> Tính biến thiên nội năng mol đẳng tích: <code>Δ_cU° = −(C_cal × ΔT) ÷ n = −(10.90 × 3.00) ÷ 0.0100 = −3270.0 kJ/mol</code>.',
    '⚠️ <b>Bước 2/4:</b> Xét phản ứng <code>C₆H₆(l) + 7.5O₂(k) ⟶ 6CO₂(k) + 3H₂O(l)</code>: chỉ tính các pha khí nên <code>Δn_khí = 6 − 7.5 = −1.5 mol</code> (không tính <code>H₂O(l)</code> và <code>C₆H₆(l)</code>!).',
    '⚖️ <b>Bước 3/4:</b> Tính số hạng chuyển đổi áp – tích (đổi <code>J</code> sang <code>kJ</code>): <code>Δn_khí · R · T = (−1.5 × 8.314 × 298.15) ÷ 1000 = −3.718 kJ/mol</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Enthalpy đốt cháy chuẩn của benzen lỏng bằng <b>Δ_cH°₂₉₈ = −3270.0 − 3.718 ≈ −3273.7 kJ/mol</b>!'
  ];
  window.VIZ_REGISTRY.chem_310_carnot_calorim = (el) => mount310(el, {
    mode: 'bomb_benzene',
    stagePreset: [2.40, 2.60, 2.80, 3.30, 3.00],
    slider: { label: 'Kéo độ tăng nhiệt độ ΔT của bom nhiệt lượng kế (K):', min: 2.00, max: 3.60, step: 0.10, init: 2.40, win: 3.00 },
    winBadge: 'ΔU° = −3270.0 ⇒ Δ_cH°₂₉₈ = −3273.7 kJ/mol',
    finalReadout: 'Tại <code>ΔT = 3.00 K</code>: <code>Δ_cH°₂₉₈ = −3270.0 + (−1.5 × 8.314 × 298.15 ÷ 1000) = −3273.7 kJ/mol</code>.',
    banners: [
      'Bước 0: Kéo độ tăng nhiệt ΔT của bom nhiệt lượng kế để theo dõi ΔU° và ΔH°',
      'Bước 1: Từ C_cal = 10.90 kJ/K và 0.0100 mol C₆H₆ suy ra ΔU° = −3270.0 kJ/mol',
      'Bước 2: Đếm riêng chất khí trong phản ứng cháy ⇒ Δn_khí = 6 − 7.5 = −1.5',
      'Bước 3: Đổi Δn_khí·R·T sang kJ/mol được −3.718 kJ/mol',
      'Bước 4: Cộng ΔU° + Δn_khí·RT chốt Δ_cH°₂₉₈ = −3273.7 kJ/mol'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['310-2'] = {
    title: 'Định Luật Nhiệt Hóa Học Kirchhoff Cho Phản Ứng Tổng Hợp NH₃ Từ 300 K Lên 500 K',
    guide: 'Kéo thanh trượt nhiệt độ <code>T (K)</code> dọc theo đường thẳng Kirchhoff để quan sát sự dịch chuyển enthalpy phản ứng khi <code>ΔC_p° &lt; 0</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét phản ứng <code>N₂(k) + 3H₂(k) ⇌ 2NH₃(k)</code> có <code>Δ_rH°₃₀₀ = −92.0 kJ/mol</code> và nhiệt dung mol đẳng áp <code>C_p°</code> của <code>N₂, H₂, NH₃</code>.',
      '👣 <b>Bước 1/4:</b> Tính tổng nhiệt dung sản phẩm: <code>∑ν·C_p°(sản phẩm) = 2 × 37.0 = 74.0 J/(mol·K)</code>.',
      '🔎 <b>Bước 2/4:</b> Trừ tổng nhiệt dung chất đầu: <code>ΔC_p° = 74.0 − (29.1 + 3 × 28.8) = 74.0 − 115.5 = −41.5 J/(mol·K) = −0.0415 kJ/(mol·K)</code>.',
      '⚖️ <b>Bước 3/4:</b> Tích hợp định luật Kirchhoff từ <code>300 K</code> lên <code>500 K</code> (<code>ΔT = 200 K</code>): <code>ΔC_p° × ΔT = −0.0415 × 200 = −8.30 kJ/mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Enthalpy chuẩn của phản ứng tổng hợp amoniac ở <code>500 K</code> bằng <b>−92.0 − 8.3 = −100.3 kJ/mol</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['310-2'] = (el) => mount310(el, {
    mode: 'kirchhoff_nh3',
    stagePreset: [350, 400, 450, 575, 500],
    slider: { label: 'Kéo nhiệt độ lò phản ứng tổng hợp amoniac T (K):', min: 300, max: 600, step: 25, init: 350, win: 500 },
    winBadge: 'ΔCp = −41.5 J/(mol·K) ⇒ Δ_rH°₅₀₀ = −100.3 kJ/mol',
    finalReadout: 'Áp dụng Kirchhoff: <code>Δ_rH°₅₀₀ = −92.0 + (−41.5 ÷ 1000) × (500 − 300) = −100.3 kJ/mol</code>.',
    banners: [
      'Bước 0: Kéo nhiệt độ T từ 300 K lên 600 K để theo dõi độ nghiêng enthalpy Kirchhoff',
      'Bước 1: Tính tổng nhiệt dung đẳng áp sản phẩm 2 × 37.0 = 74.0 J/(mol·K)',
      'Bước 2: Suy ra hiệu nhiệt dung ΔCp = 74.0 − 115.5 = −41.5 J/(mol·K)',
      'Bước 3: Đổi đơn vị sang kJ/(mol·K) và nhân ΔT = 200 K được −8.30 kJ/mol',
      'Bước 4: Chốt enthalpy phản ứng ở 500 K = −100.3 kJ/mol'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['310-3'] = {
    title: 'Chu Trình Năng Lượng Liên Kết Xác Định Độ Bền Liên Kết Ba E(N≡N) Trong Khí Nitơ',
    guide: 'Kéo thanh trượt giá trị thử <code>E(N≡N)</code> để khớp enthalpy tạo thành chuẩn thực nghiệm <code>Δ_fH°(NH₃, k) = −46.0 kJ/mol</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xác định năng lượng liên kết ba <code>E(N≡N)</code> từ <code>Δ_fH°(NH₃, k) = −46.0 kJ/mol</code>, <code>E(H–H) = 436.0</code> và <code>E(N–H) = 391.0 kJ/mol</code>.',
      '👣 <b>Bước 1/4:</b> Viết phản ứng cho đúng <code>1 mol N₂</code>: <code>N₂(k) + 3H₂(k) ⟶ 2NH₃(k)</code> có <code>Δ_rH° = 2 × (−46.0) = −92.0 kJ/mol</code> (nhân hệ số <code>2</code>!).',
      '🔎 <b>Bước 2/4:</b> Tổng năng lượng cần cung cấp để cắt đứt liên kết chất đầu: <code>∑E(đứt) = E(N≡N) + 3 × 436.0 = E(N≡N) + 1308.0 kJ</code>.',
      '⚖️ <b>Bước 3/4:</b> Hai phân tử <code>NH₃</code> chứa tổng cộng <code>6</code> liên kết đơn <code>N–H</code>, giải phóng <code>∑E(hình thành) = 6 × 391.0 = 2346.0 kJ</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Từ <code>−92.0 = E(N≡N) + 1308.0 − 2346.0</code> suy ra độ bền liên kết ba <b>E(N≡N) = 946 kJ/mol</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['310-3'] = (el) => mount310(el, {
    mode: 'bond_n2',
    stagePreset: [862, 890, 918, 988, 946],
    slider: { label: 'Kéo thử năng lượng liên kết ba E(N≡N) (kJ/mol):', min: 820, max: 1060, step: 14, init: 862, win: 946 },
    winBadge: 'E(N≡N) = 2346 − 1308 − 92 = 946 kJ/mol',
    finalReadout: 'Với <code>E(N≡N) = 946 kJ/mol</code>, <code>Δ_rH° = (946 + 1308) − 2346 = −92.0 kJ</code> ⇒ <code>Δ_fH°(NH₃) = −46.0 kJ/mol</code>.',
    banners: [
      'Bước 0: Kéo thử E(N≡N) để khớp enthalpy tạo thành Δ_fH°(NH₃) = −46.0 kJ/mol',
      'Bước 1: Nhân đôi cho phương trình tạo 2 mol NH₃ ⇒ Δ_rH° = −92.0 kJ',
      'Bước 2: Cộng năng lượng bẻ gãy liên kết E(N≡N) + 3×E(H–H) = E(N≡N) + 1308',
      'Bước 3: Đếm đủ 6 liên kết N–H trong 2 phân tử NH₃ ⇒ 6 × 391 = 2346 kJ',
      'Bước 4: Chốt năng lượng liên kết ba E(N≡N) = 946 kJ/mol'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['310-4'] = {
    title: 'Thang Enthalpy Hiđro Hóa & Năng Lượng Bền Hóa Cộng Hưởng Thơm Của Vòng Benzen',
    guide: 'Kéo thanh trượt năng lượng cộng hưởng thơm <code>E_res (kJ/mol)</code> để đưa bậc năng lượng của benzen khớp với nhiệt hiđro hóa thực nghiệm <code>−208.0 kJ/mol</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> So sánh nhiệt hiđro hóa xiclohexen (<code>1</code> nối đôi <code>C=C</code>, <code>ΔH₁ = −120.0 kJ/mol</code>) với nhiệt hiđro hóa hoàn toàn benzen (<code>ΔH_thực = −208.0 kJ/mol</code>) về cùng mốc <code>C₆H₁₂</code>.',
      '👣 <b>Bước 1/4:</b> Cả phản ứng hiđro hóa giả định lẫn thực nghiệm đều kết thúc tại cùng một sản phẩm duy nhất là xiclohexan <code>C₆H₁₂</code>.',
      '🔎 <b>Bước 2/4:</b> Nếu vòng 6 cạnh chứa <code>3</code> nối đôi <code>C=C</code> cô lập không liên hợp, nhiệt hiđro hóa lý thuyết phải bằng <code>3 × (−120.0) = −360.0 kJ/mol</code>.',
      '⚖️ <b>Bước 3/4:</b> Thực tế benzen chỉ tỏa ra <code>−208.0 kJ/mol</code> vì hệ <code>6</code> electron <code>π</code> giải tỏa thơm đã hạ thấp nội năng phân tử benzen ngay từ trạng thái đầu.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Độ lớn năng lượng bền hóa cộng hưởng thơm của benzen bằng <b>|−360.0 − (−208.0)| = 152 kJ/mol</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['310-4'] = (el) => mount310(el, {
    mode: 'benzene_resonance',
    stagePreset: [88, 112, 136, 184, 152],
    slider: { label: 'Kéo thử năng lượng bền hóa cộng hưởng thơm của benzen (kJ/mol):', min: 60, max: 220, step: 8, init: 88, win: 152 },
    winBadge: 'E_cộng hưởng(C₆H₆) = 360.0 − 208.0 = 152 kJ/mol',
    finalReadout: 'Benzen bền hơn mô hình 3 nối đôi cô lập một khoảng năng lượng cộng hưởng thơm <code>360.0 − 208.0 = 152.0 kJ/mol</code>.',
    banners: [
      'Bước 0: Kéo mức bền hóa cộng hưởng để khớp nhiệt hiđro hóa C₆H₆ = −208.0 kJ/mol',
      'Bước 1: Chọn xiclohexan C₆H₁₂ làm mốc năng lượng sản phẩm chung',
      'Bước 2: Nhân ba nhiệt hiđro hóa xiclohexen được mức giả định −360.0 kJ/mol',
      'Bước 3: Đối chiếu độ chênh lệch với giá trị thực nghiệm −208.0 kJ/mol',
      'Bước 4: Chốt năng lượng cộng hưởng thơm của benzen = 152 kJ/mol'
    ]
  });

  /* ========================================================================
     ENGINE 311: POLYPROTIC α(pH), NaHCO₃ AMPHOLYTE, OSTWALD & CuS/FeS GATE
     ======================================================================== */
  function mount311(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'nahco3_ampholyte') {
        const ph = curVal;
        const logAcid = 6.35 - ph;
        const logBase = ph - 10.33;
        const rAcid = Math.pow(10, logAcid);
        const rBase = Math.pow(10, logBase);
        const isMatch = Math.abs(ph - 8.34) < 0.015;
        ui.valEl.textContent = `Thử pH = ${ph.toFixed(2)} ⇒ [H₂CO₃]/[CO₃²⁻] = ${(rAcid / rBase).toExponential(2)}`;

        const wA = clamp((Math.min(rAcid, 0.25) / 0.25) * 200, 12, 220);
        const wB = clamp((Math.min(rBase, 0.25) / 0.25) * 200, 12, 220);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">PBE lưỡng tính: [H⁺]+[H₂CO₃] = [CO₃²⁻]+[OH⁻]</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">Với C = 0.10 M ≫ Ka₁ và Ka₂·C ≫ Kw:</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">[H⁺] ≈ √(Ka₁·Ka₂) ⇒ pH = ½(pKa₁ + pKa₂)</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ pH(NaHCO₃) = (6.35 + 10.33) ÷ 2 = 8.34!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Muối Lưỡng Tính NaHCO₃ 0.10 M</text>

          <line x1="34" y1="88" x2="218" y2="88" stroke="#64748b" stroke-width="2" />
          <circle cx="52" cy="88" r="5" fill="#dc2626" />
          <text x="52" y="72" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b91c1c">pKa₁=6.35</text>
          <circle cx="200" cy="88" r="5" fill="#7c3aed" />
          <text x="196" y="72" text-anchor="middle" font-size="9.0" font-weight="850" fill="#6d28d9">pKa₂=10.33</text>
          <circle cx="${(52 + ((ph - 6.35) / 3.98) * 148).toFixed(1)}" cy="88" r="6" fill="${isMatch ? '#059669' : '#0284c7'}" stroke="#ffffff" stroke-width="1.5" />

          <rect x="28" y="110" width="196" height="58" rx="7" fill="${isMatch ? '#dcfce7' : '#f8fafc'}" stroke="${isMatch ? '#059669' : '#94a3b8'}" />
          <text x="126" y="130" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">Đang thử: pH = ${ph.toFixed(2)}</text>
          <text x="126" y="150" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">2 HCO₃⁻ ⇌ H₂CO₃ + CO₃²⁻</text>

          <text x="126" y="190" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Cân bằng đối xứng khi [H₂CO₃] ≈ [CO₃²⁻]</text>
          <text x="126" y="210" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Dung dịch NaHCO₃ có môi trường kiềm yếu</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Cán Cân Hai Nhánh Cho – Nhận Proton</text>
          <rect x="258" y="46" width="${wA.toFixed(1)}" height="12" rx="3" fill="#dc2626" />
          <rect x="258" y="62" width="${wB.toFixed(1)}" height="12" rx="3" fill="#7c3aed" />
          <text x="258" y="90" font-size="9.0" font-weight="800" fill="#dc2626">■ [H₂CO₃]/[HCO₃⁻] = ${(rAcid * 100).toFixed(2)}%</text>
          <text x="258" y="108" font-size="9.0" font-weight="800" fill="#7c3aed">■ [CO₃²⁻]/[HCO₃⁻] = ${(rBase * 100).toFixed(2)}%</text>
          <text x="258" y="124" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : '#d97706'}">• Hiệu log đối xứng: ${(logAcid - logBase).toFixed(2)}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử tại pH = ${ph.toFixed(2)}:</b> Tỉ lệ <code>[H₂CO₃]/[HCO₃⁻] = ${(rAcid * 100).toFixed(2)}%</code> và <code>[CO₃²⁻]/[HCO₃⁻] = ${(rBase * 100).toFixed(2)}%</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'blood_alpha1') {
        const ph = curVal;
        const t0 = Math.pow(10, 6.35 - ph);
        const t2 = Math.pow(10, ph - 10.35);
        const denom = t0 + 1.0 + t2;
        const a1 = (1.0 / denom) * 100;
        const a0 = (t0 / denom) * 100;
        const a2 = (t2 / denom) * 100;
        const isMatch = Math.abs(ph - 7.35) < 0.03;
        ui.valEl.textContent = `pH = ${ph.toFixed(2)} ⇒ α₁(HCO₃⁻) = ${a1.toFixed(1)}%`;

        let pts0 = '';
        let pts1 = '';
        let pts2 = '';
        for (let i = 0; i < 17; i++) {
          const p = 4.5 + i * 0.45;
          const u0 = Math.pow(10, 6.35 - p);
          const u2 = Math.pow(10, p - 10.35);
          const d = u0 + 1 + u2;
          const x = 36 + ((p - 4.5) / 7.2) * 180;
          const y0 = 148 - (u0 / d) * 90;
          const y1 = 148 - (1 / d) * 90;
          const y2 = 148 - (u2 / d) * 90;
          pts0 += `${x.toFixed(1)},${y0.toFixed(1)} `;
          pts1 += `${x.toFixed(1)},${y1.toFixed(1)} `;
          pts2 += `${x.toFixed(1)},${y2.toFixed(1)} `;
        }
        const xCur = clamp(36 + ((ph - 4.5) / 7.2) * 180, 36, 216);
        const wA1 = clamp((a1 / 100) * 226, 12, 226);

        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">α₁ = 1 ÷ (10^(pKa₁−pH) + 1 + 10^(pH−pKa₂))</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">Tại pH=7.35: 10^(6.35−7.35) = 10⁻¹ = 0.100</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Số hạng bậc hai: 10^(7.35−10.35) = 0.001</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ α₁(HCO₃⁻) = 1 ÷ 1.101 = 90.8%!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Giản Đồ Phân Số α₀, α₁, α₂ Hệ Cacbonat</text>

          <line x1="36" y1="54" x2="36" y2="150" stroke="#64748b" stroke-width="1.2" />
          <line x1="36" y1="150" x2="218" y2="150" stroke="#64748b" stroke-width="1.2" />
          <polyline fill="none" stroke="#dc2626" stroke-width="1.6" points="${pts0.trim()}" />
          <polyline fill="none" stroke="#059669" stroke-width="2.2" points="${pts1.trim()}" />
          <polyline fill="none" stroke="#7c3aed" stroke-width="1.6" points="${pts2.trim()}" />
          <line x1="${xCur.toFixed(1)}" y1="54" x2="${xCur.toFixed(1)}" y2="150" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="3,2" />

          <text x="126" y="174" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">Con trỏ: pH = ${ph.toFixed(2)} (Máu chuẩn: 7.35)</text>
          <text x="126" y="196" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Đỏ: H₂CO₃ • Xanh lá: HCO₃⁻ • Tím: CO₃²⁻</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Thành Phần Hệ Đệm Cacbonat Tại pH = ${ph.toFixed(2)}</text>
          <rect x="258" y="46" width="226" height="18" rx="4" fill="#e2e8f0" />
          <rect x="258" y="46" width="${wA1.toFixed(1)}" height="18" rx="4" fill="${isMatch ? '#059669' : '#0284c7'}" />
          <text x="258" y="82" font-size="9.0" font-weight="800" fill="#dc2626">• Dạng axit α₀(H₂CO₃) = ${a0.toFixed(2)}%</text>
          <text x="258" y="100" font-size="9.1" font-weight="850" fill="#059669">• Dạng đệm α₁(HCO₃⁻) = ${a1.toFixed(2)}%</text>
          <text x="258" y="118" font-size="9.0" font-weight="800" fill="#7c3aed">• Dạng bazơ α₂(CO₃²⁻) = ${a2.toFixed(2)}%</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Ở pH = ${ph.toFixed(2)}:</b> Ba phân số nồng độ lần lượt là <code>α₀ = ${a0.toFixed(2)}%</code>, <code>α₁(HCO₃⁻) = ${a1.toFixed(2)}%</code> và <code>α₂ = ${a2.toFixed(2)}%</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'ostwald_alpha') {
        const cAcid = curVal;
        const ka = 4.00e-5;
        const disc = Math.pow(ka * ka + 4 * cAcid * ka, 0.5);
        const alphaExact = ((-ka + disc) / (2 * cAcid)) * 100;
        const alphaApprox = Math.pow(ka / cAcid, 0.5) * 100;
        const isMatch = Math.abs(cAcid - 0.0240) < 0.0005;
        ui.valEl.textContent = `C = ${cAcid.toFixed(4)} M ⇒ α_chính xác = ${alphaExact.toFixed(2)}%`;

        const wEx = clamp((alphaExact / 8.5) * 226, 16, 226);
        const wAp = clamp((alphaApprox / 8.5) * 226, 16, 226);
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">Ostwald: C·α² ÷ (1 − α) = Ka = 4.00×10⁻⁵</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">Tại C=0.0240 M: Ka÷C = 1÷600 = 1.667×10⁻³</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">PT bậc hai: α² + (1/600)α − 1/600 = 0</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ Nghiệm chính xác α = 0.0400 = 4.0%!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Định Luật Pha Loãng Ostwald HA</text>

          <rect x="28" y="50" width="196" height="96" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.5" />
          <text x="126" y="72" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">HA(aq) ⇌ H⁺(aq) + A⁻(aq)</text>
          <text x="126" y="92" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Nồng độ C = ${cAcid.toFixed(4)} M</text>
          <text x="126" y="112" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">Ka = 4.00 × 10⁻⁵ (25 °C)</text>
          <text x="126" y="132" text-anchor="middle" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">Độ điện ly α = ${alphaExact.toFixed(2)}%</text>

          <text x="126" y="176" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Pha càng loãng (C↓) ⇒ độ điện ly α tăng</text>
          <text x="126" y="198" text-anchor="middle" font-size="9.0" font-weight="750" fill="#dc2626">Bỏ qua (1 − α) dưới mẫu gây sai số dương!</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Nghiệm Bậc Hai Chính Xác vs Xấp Xỉ √(Ka/C)</text>
          <rect x="258" y="46" width="${wEx.toFixed(1)}" height="12" rx="3" fill="#059669" />
          <rect x="258" y="62" width="${wAp.toFixed(1)}" height="12" rx="3" fill="#dc2626" fill-opacity="0.75" />
          <text x="258" y="90" font-size="9.1" font-weight="850" fill="#059669">■ α chính xác (bậc hai) = ${alphaExact.toFixed(2)}%</text>
          <text x="258" y="108" font-size="9.0" font-weight="800" fill="#dc2626">■ α gần đúng √(Ka÷C) = ${alphaApprox.toFixed(2)}%</text>
          <text x="258" y="124" font-size="9.0" font-weight="800" fill="var(--fg)">• [H⁺] cân bằng = ${(cAcid * alphaExact / 100).toExponential(2)} M</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Tại nồng độ C = ${cAcid.toFixed(4)} M:</b> Nghiệm bậc hai Ostwald cho <code>α = ${alphaExact.toFixed(2)}%</code> (trong khi xấp xỉ thô cho <code>${alphaApprox.toFixed(2)}%</code>).`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        const ph = curVal;
        const logS = 2 * ph - 21;
        const logQFe = -1 + logS;
        const logCuRem = -36 - logS;
        const fePpt = logQFe > -18.0 + 1e-6;
        const isMatch = Math.abs(ph - 2.00) < 0.03;
        ui.valEl.textContent = `pH = ${ph.toFixed(2)} ⇒ log₁₀[S²⁻] = ${logS.toFixed(1)} • ${fePpt ? 'Lẫn FeS↓!' : 'Chỉ CuS↓ sạch'}`;

        const wPh = clamp(((ph - 0.5) / 3.0) * 226, 12, 226);
        const xLimit = 258 + ((2.0 - 0.5) / 3.0) * 226;
        let extra = '';
        if (stage > 0) extra += `<text x="258" y="142" font-size="9.0" font-weight="800" fill="#0d9488">[S²⁻] = Ka₁Ka₂[H₂S] ÷ [H⁺]² = 10⁻²¹ ÷ [H⁺]²</text>`;
        if (stage > 1) extra += `<text x="258" y="160" font-size="9.0" font-weight="800" fill="#0284c7">Chặn FeS: [S²⁻]_max = 10⁻¹⁸ ÷ 0.10 = 10⁻¹⁷ M</text>`;
        if (stage > 2) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">10⁻²¹ ÷ [H⁺]² = 10⁻¹⁷ ⇒ [H⁺]_min = 10⁻² M</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.2" font-weight="850" fill="#059669">★ pH_max = 2.00 ([Cu²⁺] dư = 10⁻¹⁹ M)!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Tách Chọn Lọc CuS↓ Khỏi Fe²⁺ (H₂S)</text>

          <rect x="34" y="48" width="184" height="106" rx="8" fill="${fePpt ? '#fee2e2' : '#ecfdf5'}" stroke="${fePpt ? '#dc2626' : '#059669'}" stroke-width="1.5" />
          <text x="126" y="68" text-anchor="middle" font-size="9.0" font-weight="850" fill="var(--fg)">[H₂S] = 0.10 M • Cu²⁺, Fe²⁺ 0.10 M</text>
          <text x="126" y="88" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">Đang điều chỉnh: pH = ${ph.toFixed(2)}</text>
          <text x="126" y="108" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0f172a">Đáy cốc: CuS↓ đen ([Cu²⁺] = 10^${logCuRem.toFixed(1)})</text>
          <text x="126" y="130" text-anchor="middle" font-size="9.1" font-weight="850" fill="${fePpt ? '#dc2626' : '#059669'}">${fePpt ? '⚠️ Đã lẫn kết tủa FeS↓!' : '✓ Fe²⁺ hoàn toàn ở lại dung dịch'}</text>

          <text x="126" y="178" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">K_sp(CuS) = 10⁻³⁶ • K_sp(FeS) = 10⁻¹⁸</text>
          <text x="126" y="198" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Ka₁·Ka₂(H₂S) = 1.0 × 10⁻²⁰ (ở 25 °C)</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Cửa Sổ Tích Số Ion Q(FeS) vs K_sp(FeS)</text>
          <rect x="258" y="46" width="226" height="18" rx="4" fill="#e2e8f0" />
          <rect x="258" y="46" width="${wPh.toFixed(1)}" height="18" rx="4" fill="${fePpt ? '#dc2626' : '#059669'}" />
          <line x1="${xLimit.toFixed(1)}" y1="42" x2="${xLimit.toFixed(1)}" y2="68" stroke="#7c3aed" stroke-width="2.0" stroke-dasharray="3,2" />
          <text x="258" y="82" font-size="9.0" font-weight="800" fill="var(--fg)">• Nồng độ [S²⁻] tự do = 10^(${logS.toFixed(1)}) M</text>
          <text x="258" y="100" font-size="9.0" font-weight="800" fill="${fePpt ? '#dc2626' : '#0284c7'}">• Tích ion Q(FeS) = 10^(${logQFe.toFixed(1)}) (Trần 10⁻¹⁸)</text>
          <text x="258" y="118" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Trạng thái: ${isMatch ? 'Biên pH cực đại chuẩn!' : (fePpt ? 'Vượt trần pH_max' : 'Dưới biên cực đại')}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Tại pH = ${ph.toFixed(2)}:</b> <code>[S²⁻] = 10^(${logS.toFixed(1)}) M</code> cho <code>Q(FeS) = 10^(${logQFe.toFixed(1)})</code> so với <code>K_sp(FeS) = 10⁻¹⁸</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_311_polyprotic_alpha = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét dung dịch muối hiđrocacbonat lưỡng tính <code>NaHCO₃ 0.10 M</code> ở <code>25 °C</code> biết axit cacbonic có <code>pKa₁ = 6.35</code> và <code>pKa₂ = 10.33</code>.',
    '👣 <b>Bước 1/4:</b> Ion lưỡng tính <code>HCO₃⁻</code> vừa cho proton tạo <code>CO₃²⁻</code> (<code>Ka₂</code>), vừa nhận proton tạo <code>H₂CO₃</code>; điều kiện bảo toàn proton là <code>[H⁺] + [H₂CO₃] = [CO₃²⁻] + [OH⁻]</code>.',
    '🔎 <b>Bước 2/4:</b> Với <code>C = 0.10 M ≫ Ka₁ = 10⁻⁶.³⁵</code> và <code>Ka₂·C = 10⁻¹¹.³³ ≫ Kw = 10⁻¹⁴</code>, phương trình chính xác rút gọn hoàn hảo về cân bằng tự trao đổi proton <code>[H₂CO₃] ≈ [CO₃²⁻]</code>.',
    '⚖️ <b>Bước 3/4:</b> Nhân hai hằng số phân li suy ra <code>[H⁺]² = Ka₁ × Ka₂</code> hay công thức trung bình cộng logarit: <code>pH = ½ × (pKa₁ + pKa₂)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị <code>pH</code> của dung dịch <code>NaHCO₃ 0.10 M</code> bằng chính xác <b>(6.35 + 10.33) ÷ 2 = 8.34</b>!'
  ];
  window.VIZ_REGISTRY.chem_311_polyprotic_alpha = (el) => mount311(el, {
    mode: 'nahco3_ampholyte',
    stagePreset: [7.20, 7.60, 8.90, 9.40, 8.34],
    slider: { label: 'Kéo thử pH để cân bằng đối xứng [H₂CO₃] và [CO₃²⁻]:', min: 6.50, max: 10.20, step: 0.02, init: 7.20, win: 8.34 },
    winBadge: 'pH(NaHCO₃ 0.10 M) = ½(6.35 + 10.33) = 8.34',
    finalReadout: 'Tại điểm đối xứng <code>pH = ½(pKa₁ + pKa₂) = 8.34</code>, hai nhánh <code>[H₂CO₃]</code> và <code>[CO₃²⁻]</code> cân bằng proton hoàn hảo.',
    banners: [
      'Bước 0: Kéo thử pH để quan sát cán cân hai nhánh cho và nhận proton của HCO₃⁻',
      'Bước 1: Viết phương trình điều kiện proton (PBE) cho dung dịch NaHCO₃',
      'Bước 2: Kiểm tra điều kiện C = 0.10 M ≫ Ka₁ và Ka₂·C ≫ Kw',
      'Bước 3: Rút gọn về trung điểm pH = ½ × (pKa₁ + pKa₂)',
      'Bước 4: Chốt giá trị pH dung dịch NaHCO₃ = 8.34'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['311-2'] = {
    title: 'Giản Đồ Phân Số Nồng Độ α₁(HCO₃⁻) Của Hệ Đệm Huyết Tương Máu Ở pH = 7.35',
    guide: 'Kéo thanh trượt <code>pH</code> dọc theo giản đồ phân bố đa nấc để xác định phần trăm mol dạng <code>HCO₃⁻</code> tại <code>pH = 7.35</code> của máu động mạch.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát hệ đệm cacbonat hòa tan có <code>pKa₁ = 6.35</code> và <code>pKa₂ = 10.35</code> trong môi trường huyết tương máu ở <code>pH = 7.35</code>.',
      '👣 <b>Bước 1/4:</b> Thiết lập công thức phân số nồng độ dạng trung gian <code>HCO₃⁻</code>: <code>α₁ = (Ka₁·[H⁺]) ÷ ([H⁺]² + Ka₁·[H⁺] + Ka₁·Ka₂)</code>.',
      '🔎 <b>Bước 2/4:</b> Chia cả tử và mẫu cho <code>Ka₁·[H⁺]</code> để chuyển sang dạng mũ cơ số 10 gọn nhẹ: <code>α₁ = 1 ÷ (10^(pKa₁−pH) + 1 + 10^(pH−pKa₂))</code>.',
      '⚖️ <b>Bước 3/4:</b> Thay <code>pH = 7.35</code> vào hai số hạng mẫu số: <code>10^(6.35−7.35) = 10⁻¹ = 0.100</code> và <code>10^(7.35−10.35) = 10⁻³ = 0.001</code> ⇒ mẫu số bằng <code>1.101</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phần trăm mol của ion <code>HCO₃⁻</code> trong hệ đệm huyết tương ở <code>pH = 7.35</code> bằng <b>(1 ÷ 1.101) × 100% ≈ 90.8%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['311-2'] = (el) => mount311(el, {
    mode: 'blood_alpha1',
    stagePreset: [6.35, 6.85, 8.35, 10.35, 7.35],
    slider: { label: 'Kéo pH trên giản đồ phân số nồng độ hệ cacbonat:', min: 5.35, max: 11.35, step: 0.25, init: 6.35, win: 7.35 },
    winBadge: 'Tại pH = 7.35: α₁(HCO₃⁻) = 1 ÷ 1.101 = 90.8%',
    finalReadout: 'Ở <code>pH = 7.35</code>: <code>α₁(HCO₃⁻) = 1 ÷ (0.100 + 1 + 0.001) = 90.83% ≈ 90.8%</code> (tỉ lệ vàng <code>[HCO₃⁻]/[H₂CO₃] = 10 : 1</code>).',
    banners: [
      'Bước 0: Kéo con trỏ pH trên giản đồ để quan sát ba đường cong α₀, α₁, α₂',
      'Bước 1: Lập biểu thức phân số nồng độ α₁ theo [H⁺], Ka₁ và Ka₂',
      'Bước 2: Đưa về dạng lũy thừa 10: α₁ = 1 ÷ (10^(pKa₁−pH) + 1 + 10^(pH−pKa₂))',
      'Bước 3: Thay pH = 7.35 được mẫu số 0.100 + 1 + 0.001 = 1.101',
      'Bước 4: Chốt phần trăm dạng HCO₃⁻ trong huyết tương = 90.8%'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['311-3'] = {
    title: 'Giải Chính Xác Phương Trình Bậc Hai Định Luật Pha Loãng Ostwald Cho Độ Điện Ly α',
    guide: 'Kéo thanh trượt nồng độ đầu <code>C (M)</code> của axit yếu <code>HA</code> (<code>Ka = 4.00 × 10⁻⁵</code>) để đối chiếu nghiệm bậc hai chính xác với công thức gần đúng.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét dung dịch axit yếu đơn chức <code>HA</code> nồng độ <code>C = 0.0240 M</code> có hằng số phân li axit <code>Ka = 4.00 × 10⁻⁵</code> ở <code>25 °C</code>.',
      '👣 <b>Bước 1/4:</b> Tại cân bằng <code>HA ⇌ H⁺ + A⁻</code>, gọi <code>α</code> là độ điện ly thì <code>[H⁺] = [A⁻] = C·α</code> và <code>[HA] = C·(1 − α)</code> ⇒ <code>C·α² ÷ (1 − α) = Ka</code>.',
      '⚠️ <b>Bước 2/4:</b> Nếu dùng xấp xỉ thô <code>1 − α ≈ 1</code> sẽ ra <code>√(Ka ÷ C) = √(1 ÷ 600) ≈ 4.08%</code> — bị lệch dương vì ở miền <code>α ~ 4%</code> thừa số <code>(1 − α) = 0.96</code> không thể bỏ qua!',
      '⚖️ <b>Bước 3/4:</b> Đưa về phương trình bậc hai chuẩn: <code>0.0240·α² + 4.00×10⁻⁵·α − 4.00×10⁻⁵ = 0</code> ⟺ <code>600·α² + α − 1 = 0</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải nghiệm dương duy nhất <code>α = (−1 + √2401) ÷ 1200 = 48 ÷ 1200 = 0.0400</code> ⇒ Độ điện ly chính xác bằng <b>4.0%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['311-3'] = (el) => mount311(el, {
    mode: 'ostwald_alpha',
    stagePreset: [0.0380, 0.0320, 0.0180, 0.0120, 0.0240],
    slider: { label: 'Kéo nồng độ axit yếu HA C (M, với Ka = 4.00×10⁻⁵):', min: 0.0060, max: 0.0600, step: 0.0020, init: 0.0380, win: 0.0240 },
    winBadge: '600·α² + α − 1 = 0 ⇒ α = 0.0400 = 4.0%',
    finalReadout: 'Tại <code>C = 0.0240 M</code>, phương trình Ostwald <code>600α² + α − 1 = 0</code> có nghiệm chính xác <code>α = 48 ÷ 1200 = 4.0%</code>.',
    banners: [
      'Bước 0: Kéo nồng độ C của axit HA để so sánh α bậc hai với xấp xỉ √(Ka/C)',
      'Bước 1: Thiết lập định luật pha loãng Ostwald C·α² ÷ (1 − α) = Ka',
      'Bước 2: Tính tỉ số Ka ÷ C = 4.00×10⁻⁵ ÷ 0.0240 = 1 ÷ 600',
      'Bước 3: Biến đổi thành phương trình bậc hai chuẩn 600·α² + α − 1 = 0',
      'Bước 4: Lấy Δ = 1 + 2400 = 49² chốt độ điện ly α = 4.0%'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['311-4'] = {
    title: 'Cửa Sổ pH Cực Đại Tách Chọn Lọc Hoàn Toàn CuS↓ Khỏi Ion Fe²⁺ Bằng Khí H₂S',
    guide: 'Kéo thanh trượt <code>pH</code> của dung dịch bão hòa <code>H₂S (0.10 M)</code> để tìm ranh giới lớn nhất mà <code>FeS</code> vừa chạm ngưỡng nhưng chưa kết tủa.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Sục khí <code>H₂S</code> bão hòa (<code>0.10 M</code>, <code>Ka₁·Ka₂ = 10⁻²⁰</code>) vào dung dịch chứa <code>Cu²⁺ 0.10 M</code> (<code>K_sp = 10⁻³⁶</code>) và <code>Fe²⁺ 0.10 M</code> (<code>K_sp = 10⁻¹⁸</code>).',
      '👣 <b>Bước 1/4:</b> Nhân hai nấc phân li của <code>H₂S</code>: <code>[H⁺]²·[S²⁻] ÷ [H₂S] = 1.0 × 10⁻²⁰</code> ⇒ nồng độ ion sunfua tự do được điều khiển bởi <code>[S²⁻] = 1.0 × 10⁻²¹ ÷ [H⁺]²</code>.',
      '🔎 <b>Bước 2/4:</b> Để kết tủa <code>FeS</code> chưa xuất hiện: <code>[Fe²⁺]·[S²⁻] ≤ K_sp(FeS)</code> ⇒ <code>[S²⁻]_max = 1.0 × 10⁻¹⁸ ÷ 0.10 = 1.0 × 10⁻¹⁷ M</code>.',
      '⚖️ <b>Bước 3/4:</b> Giải biên nồng độ proton tối thiểu: <code>1.0 × 10⁻²¹ ÷ [H⁺]² = 1.0 × 10⁻¹⁷</code> ⇒ <code>[H⁺]² = 1.0 × 10⁻⁴</code> ⇒ <code>[H⁺]_min = 1.0 × 10⁻² M</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị <code>pH</code> lớn nhất để tách sạch <code>CuS↓</code> (<code>[Cu²⁺]_dư = 10⁻¹⁹ M</code>) mà chưa lẫn <code>FeS</code> bằng <b>pH = 2.0</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['311-4'] = (el) => mount311(el, {
    mode: 'sulfide_cus_fes',
    stagePreset: [1.10, 1.40, 2.60, 3.00, 2.00],
    slider: { label: 'Kéo pH dung dịch sục H₂S bão hòa (0.10 M):', min: 0.50, max: 3.50, step: 0.10, init: 1.10, win: 2.00 },
    winBadge: '[S²⁻]_max = 10⁻¹⁷ M ⇒ [H⁺]_min = 0.01 M ⇒ pH_max = 2.0',
    finalReadout: 'Tại biên <code>pH = 2.00</code>, <code>[S²⁻] = 10⁻¹⁷ M</code> giữ <code>Q(FeS) = 10⁻¹⁸ = K_sp(FeS)</code> trong khi <code>Cu²⁺</code> kết tủa hoàn toàn (<code>10⁻¹⁹ M</code>).',
    banners: [
      'Bước 0: Kéo pH dung dịch H₂S bão hòa để quan sát ranh giới xuất hiện kết tủa FeS',
      'Bước 1: Biểu diễn [S²⁻] theo [H⁺]² từ tích Ka₁·Ka₂·[H₂S] = 1.0 × 10⁻²¹',
      'Bước 2: Đặt điều kiện chưa kết tủa FeS: [S²⁻] ≤ 10⁻¹⁸ ÷ 0.10 = 10⁻¹⁷ M',
      'Bước 3: Giải 10⁻²¹ ÷ [H⁺]² ≤ 10⁻¹⁷ suy ra [H⁺] ≥ 1.0 × 10⁻² M',
      'Bước 4: Chốt biên pH lớn nhất tách chọn lọc CuS khỏi Fe²⁺ = 2.0'
    ]
  });
})();
