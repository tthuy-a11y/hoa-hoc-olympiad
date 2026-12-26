/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — INTERACTIVE 5-STAGE SVG VIRTUAL LABS (V6.0 EXT 2)
   5 Primary Virtual Labs (312, 409..412) + 15 Variant Virtual Labs = 20 Labs (100 Stages)
   Topics:
     312: Aromatic SE_Ar Partial Rate Factor f_p, Haloform CHI₃, Claisen–Schmidt E/Z & pKa Extraction
     409: Bragg X-Ray (200) NaCl, Sphalerite ZnS Density, Wüstite Fe₀.₉₅O & Perovskite Goldschmidt t
     410: Manganese Frost Diagram N·E°, Pourbaix E–pH Slope, Gibbs–Helmholtz ∂E°/∂T & PEMFC η_max
     411: Ca²⁺–EDTA Conditional log K', Dual-pH Mg²⁺ Assay, R–SO₃H Ion-Exchange & KCN/HCHO Masking
     412: L-Lysine pI Electrophoresis, Zerewitinoff CH₃MgI, Limonene Ozonolysis+4Ag & Baeyer–Villiger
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
    if (Array.isArray(cfg.stagePreset) && cfg.stagePreset[st] !== undefined) {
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
        ? ((rawMsg.length + winBadge.length <= 72) ? `★ ${rawMsg} • ${winBadge}` : `★ Bước 4: ${winBadge}`)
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
      if (pv !== null) {
        setCurVal(pv);
        ui.slider.value = String(pv);
      }
      render();
    };
    render();
  }

  /* ========================================================================
     ENGINE 312: SE_Ar PARTIAL RATE f_p, HALOFORM CHI₃, ALDOL E/Z & pKa EXTRACT
     ======================================================================== */
  function mount312(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'toluene_fp') {
        const kRel = curVal;
        const fo = 3 * kRel * 0.58;
        const fm = 3 * kRel * 0.04;
        const fp = 6 * kRel * 0.38;
        const isMatch = Math.abs(kRel - 25) < 0.2;
        ui.valEl.textContent = `k(toluen)/k(C₆H₆) = ${kRel.toFixed(0)} ⇒ f_p = ${fp.toFixed(1)}`;
        const wFo = clamp(fo * 1.15, 6, 92);
        const wFm = clamp(fm * 1.15, 4, 92);
        const wFp = clamp(fp * 1.15, 8, 92);
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Chuẩn hóa vị trí: 6 C–H(benzen) ÷ 1 vị trí para</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">Công thức: f_p = (6 ÷ 1) × k_tỉ_đối × (%para)</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Thay số chuẩn: f_p = 6 × 25.0 × 0.380</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ Hệ số tốc độ riêng phần vị trí para: f_p = 57!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Bản Đồ Nitro Hóa Vòng Thơm Toluen</text>
          <text x="126" y="54" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">–CH₃ (+I, siêu liên hợp)</text>
          <line x1="126" y1="60" x2="126" y2="78" stroke="#0284c7" stroke-width="2.0" />
          <polygon points="126,78 159,97 159,135 126,154 93,135 93,97" fill="#f8fafc" stroke="#334155" stroke-width="1.8" />
          <circle cx="126" cy="116" r="20" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,2" />
          <circle cx="93" cy="97" r="5" fill="#0284c7" />
          <circle cx="159" cy="97" r="5" fill="#0284c7" />
          <circle cx="93" cy="135" r="4" fill="#d97706" />
          <circle cx="159" cy="135" r="4" fill="#d97706" />
          <circle cx="126" cy="154" r="7" fill="${isMatch ? '#059669' : '#7c3aed'}" stroke="#047857" stroke-width="1.3" />
          <text x="82" y="100" text-anchor="end" font-size="9.0" font-weight="800" fill="#0284c7">o: 29%</text>
          <text x="170" y="100" font-size="9.0" font-weight="800" fill="#0284c7">o: 29%</text>
          <text x="82" y="138" text-anchor="end" font-size="9.0" font-weight="800" fill="#b45309">m: 2%</text>
          <text x="170" y="138" font-size="9.0" font-weight="800" fill="#b45309">m: 2%</text>
          <text x="126" y="180" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#7c3aed'}">para (1 chỗ): 38.0% ⇒ f_p = ${fp.toFixed(1)}</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Quy chiếu: C₆H₆ (6 vị trí C–H, f = 1.0)</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Hệ Số Tốc Độ Riêng Phần f_o, f_m, f_p</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Tốc độ tổng k_tỉ_đối = ${kRel.toFixed(1)} lần C₆H₆</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#0284c7">• f_ortho = ${fo.toFixed(1)} (2 chỗ)</text>
          <rect x="404" y="65" width="${wFo.toFixed(1)}" height="10" rx="3" fill="#0284c7" />
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#d97706">• f_meta = ${fm.toFixed(1)} (2 chỗ)</text>
          <rect x="404" y="85" width="${wFm.toFixed(1)}" height="10" rx="3" fill="#d97706" />
          <text x="258" y="114" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#7c3aed'}">• f_para = ${fp.toFixed(1)} (1 chỗ)</text>
          <rect x="404" y="105" width="${wFp.toFixed(1)}" height="10" rx="3" fill="${isMatch ? '#059669' : '#7c3aed'}" />
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử k(toluen)/k(benzen) = ${kRel.toFixed(0)}:</b> Hệ số hoạt hóa từng vị trí đạt <code>f_o = ${fo.toFixed(1)}</code>, <code>f_m = ${fm.toFixed(1)}</code> và <code>f_p = ${fp.toFixed(1)}</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'haloform_ketone') {
        const n2 = curVal;
        const n3 = Math.max(0, 0.20 - n2);
        const mChi3 = n2 * 394.0;
        const pct3 = (n3 / 0.20) * 100;
        const isMatch = Math.abs(n2 - 0.12) < 0.005;
        const hPpt = Math.round(n2 * 180);
        ui.valEl.textContent = `n(pentan-2-on) = ${n2.toFixed(2)} mol ⇒ CHI₃↓ = ${mChi3.toFixed(2)} g`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Chỉ metyl xeton CH₃–CO–R tạo kết tủa CHI₃↓</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">n(pentan-2-on) = 47.28 ÷ 394.0 = 0.120 mol</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Tổng n(X) = 17.2 ÷ 86.0 = 0.200 ⇒ n₃ = 0.080 mol</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ %m(pentan-3-on) = (0.080 ÷ 0.200)×100% = 40%!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Định Lượng Haloform (I₂ / NaOH Dư)</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Mẫu X: 17.2 g hai xeton C₅H₁₀O (0.200 mol)</text>
          <rect x="48" y="66" width="48" height="96" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5" />
          <rect x="50" y="${160 - hPpt}" width="44" height="${hPpt}" rx="5" fill="#f59e0b" stroke="#b45309" stroke-width="1.1" />
          <ellipse cx="72" cy="82" rx="22" ry="4" fill="#bae6fd" stroke="#0284c7" />
          <rect x="152" y="66" width="48" height="96" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5" />
          <ellipse cx="176" cy="82" rx="22" ry="4" fill="#e2e8f0" stroke="#64748b" />
          <text x="72" y="182" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b45309">Pentan-2-on</text>
          <text x="176" y="182" text-anchor="middle" font-size="9.0" font-weight="800" fill="#475569">Pentan-3-on</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">CHI₃↓ thu được: ${mChi3.toFixed(2)} g (Đề: 47.28 g)</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Cân Bằng Số Mol Cặp Đồng Phân Xeton</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="#b45309">• CH₃COC₃H₇ (+): ${n2.toFixed(2)} mol (${(n2 * 86).toFixed(2)} g)</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#475569">• C₂H₅COC₂H₅ (−): ${n3.toFixed(2)} mol (${(n3 * 86).toFixed(2)} g)</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#0284c7">• Lượng CHI₃↓ (M = 394): ${mChi3.toFixed(2)} g</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Phần trăm pentan-3-on = ${pct3.toFixed(1)}%</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Giả thiết ${n2.toFixed(2)} mol pentan-2-on:</b> Sinh ra <code>${mChi3.toFixed(2)} g CHI₃↓</code>, phần còn lại là <code>${n3.toFixed(2)} mol pentan-3-on (${pct3.toFixed(1)}%)</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'aldol_ez') {
        const kOpen = Math.round(curVal);
        const isMatch = (kOpen === 4);
        ui.valEl.textContent = `Số nhánh đồng phân enal đã mở: ${kOpen}`;
        const cBox = (idx) => (kOpen >= idx ? '#dcfce7' : '#f1f5f9');
        const sBox = (idx) => (kOpen >= idx ? '#059669' : '#94a3b8');
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">C₆H₅CHO không có H_α ⇒ chỉ làm tâm nhận C=O</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">Tự ngưng propanal: C₂H₅CH=C(CH₃)CHO (E + Z)</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Ngưng tụ chéo: C₆H₅CH=C(CH₃)CHO (E + Z)</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ Tổng cộng = 2 (tự ngưng) + 2 (chéo) = 4 enal!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Cây Phân Nhánh Claisen–Schmidt E/Z</text>
          <rect x="44" y="42" width="164" height="26" rx="6" fill="#dbeafe" stroke="#0284c7" stroke-width="1.3" />
          <text x="126" y="59" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">Enolat duy nhất: [CH₃–CH–CHO]⁻</text>
          <line x1="100" y1="68" x2="72" y2="90" stroke="#0284c7" stroke-width="1.5" />
          <line x1="152" y1="68" x2="180" y2="90" stroke="#7c3aed" stroke-width="1.5" />
          <rect x="24" y="90" width="96" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7" />
          <text x="72" y="106" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">+ C₂H₅CHO</text>
          <text x="72" y="123" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Tự ngưng tụ</text>
          <rect x="132" y="90" width="96" height="40" rx="6" fill="#ede9fe" stroke="#7c3aed" />
          <text x="180" y="106" text-anchor="middle" font-size="9.0" font-weight="850" fill="#6d28d9">+ C₆H₅CHO</text>
          <text x="180" y="123" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Chéo C–S</text>
          <line x1="56" y1="130" x2="46" y2="152" stroke="#64748b" stroke-width="1.3" />
          <line x1="88" y1="130" x2="96" y2="152" stroke="#64748b" stroke-width="1.3" />
          <line x1="164" y1="130" x2="155" y2="152" stroke="#64748b" stroke-width="1.3" />
          <line x1="196" y1="130" x2="205" y2="152" stroke="#64748b" stroke-width="1.3" />
          <rect x="24" y="152" width="45" height="28" rx="5" fill="${cBox(1)}" stroke="${sBox(1)}" stroke-width="1.4" />
          <text x="46" y="170" text-anchor="middle" font-size="9.0" font-weight="850" fill="var(--fg)">(E)-1</text>
          <rect x="73" y="152" width="45" height="28" rx="5" fill="${cBox(2)}" stroke="${sBox(2)}" stroke-width="1.4" />
          <text x="95" y="170" text-anchor="middle" font-size="9.0" font-weight="850" fill="var(--fg)">(Z)-1</text>
          <rect x="132" y="152" width="45" height="28" rx="5" fill="${cBox(3)}" stroke="${sBox(3)}" stroke-width="1.4" />
          <text x="154" y="170" text-anchor="middle" font-size="9.0" font-weight="850" fill="var(--fg)">(E)-2</text>
          <rect x="181" y="152" width="45" height="28" rx="5" fill="${cBox(4)}" stroke="${sBox(4)}" stroke-width="1.4" />
          <text x="203" y="170" text-anchor="middle" font-size="9.0" font-weight="850" fill="var(--fg)">(Z)-2</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Mỗi nối đôi R–CH=C(CH₃)CHO đều có E và Z</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Kiểm Toán Cấu Tạo & Hình Học E/Z</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="#0284c7">• Khung 1: 2-metylpent-2-enal (${Math.min(kOpen, 2)} nhánh mở)</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#7c3aed">• Khung 2: 2-metyl-3-phenylpropenal (${Math.max(0, kOpen - 2)} mở)</text>
          <text x="258" y="94" font-size="9.0" font-weight="750" fill="var(--muted)">• Điều kiện hình học: R ≠ H và –CH₃ ≠ –CHO</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Số đồng phân đang mở khóa: ${kOpen}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Đang khảo sát ${kOpen} nhánh sản phẩm:</b> Xét lần lượt phản ứng tự ngưng tụ của <code>propanal</code> và ngưng tụ chéo với <code>C₆H₅CHO</code> kèm cấu hình <code>E/Z</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        const pH = curVal;
        const fBenz = pH >= 8.0 ? 1.0 : 1 / (1 + Math.pow(10, 4.20 - pH));
        const fPhen = pH <= 8.5 ? 0.0 : 1 / (1 + Math.pow(10, 10.0 - pH));
        const mBenz = 12.20 * fBenz * 0.95;
        const mPhen = 9.40 * fPhen * 0.95;
        const mTot = mBenz + mPhen;
        const isMatch = Math.abs(pH - 8.3) < 0.25;
        ui.valEl.textContent = `pH pha nước = ${pH.toFixed(1)} ⇒ m(kết tinh) = ${mTot.toFixed(2)} g`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">pKa: Benzoic (4.20) ≪ H₂CO₃ (6.35) ≪ Phenol (10)</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#dc2626">Bẫy NaOH (pH 12): kéo luôn cả phenol sang lớp nước!</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">NaHCO₃ (pH 8.3) chỉ chuyển riêng 12.2 g axit benzoic</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ Thu hồi 95.0%: 12.2 × 0.95 = 11.59 g tinh khiết!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Phễu Chiết Ete / Đệm Nước Theo pKa</text>
          <rect x="114" y="42" width="24" height="10" rx="3" fill="#94a3b8" stroke="#475569" />
          <polygon points="62,54 190,54 190,98 62,98" fill="#fef3c7" stroke="#d97706" stroke-width="1.4" />
          <polygon points="62,98 190,98 142,158 110,158" fill="#dbeafe" stroke="#0284c7" stroke-width="1.4" />
          <rect x="120" y="158" width="12" height="24" fill="#cbd5e1" stroke="#475569" />
          <rect x="110" y="166" width="32" height="7" rx="3" fill="#0f766e" />
          <text x="126" y="80" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b45309">Pha ete trên: C₆H₅OH ở lại</text>
          <text x="126" y="122" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">Pha nước dưới: pH = ${pH.toFixed(1)}</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : 'var(--muted)'}">Axit hóa HCl dư, lọc kết tinh (H = 95%)</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Phân Bố Chiết Sang Pha Nước & Thu Hồi</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="#0284c7">• C₆H₅COO⁻ sang nước: ${(fBenz * 100).toFixed(1)}% (${mBenz.toFixed(2)} g)</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="${fPhen > 0.05 ? '#dc2626' : '#059669'}">• C₆H₅O⁻ lẫn sang nước: ${(fPhen * 100).toFixed(1)}% (${mPhen.toFixed(2)} g)</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="var(--fg)">• Độ chọn lọc: ${fPhen > 0.05 ? 'Lẫn tạp phenol!' : 'Chọn lọc sạch phenol'}</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Khối lượng tinh thể thu hồi = ${mTot.toFixed(2)} g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Chiết ở pH = ${pH.toFixed(1)}:</b> Chuyển được <code>${(fBenz * 100).toFixed(1)}%</code> axit benzoic và <code>${(fPhen * 100).toFixed(1)}%</code> phenol sang pha nước, kết tinh thu <b>${mTot.toFixed(2)} g</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_312_aromatic_carbonyl = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát phản ứng nitro hóa vòng thơm toluen có tốc độ phân tử tổng cộng nhanh gấp <code>25.0</code> lần benzen, tạo <code>58.0% ortho</code>, <code>4.0% meta</code> và <code>38.0% para</code>.',
    '👣 <b>Bước 1/4:</b> Chuẩn hóa số vị trí tương đương: phân tử benzen có <code>6</code> liên kết <code>C–H</code> như nhau, còn toluen chỉ có duy nhất <code>1</code> vị trí <i>para</i> (nhưng có <code>2</code> vị trí <i>ortho</i> và <code>2</code> vị trí <i>meta</i>).',
    '🔎 <b>Bước 2/4:</b> Thiết lập công thức hệ số tốc độ riêng phần cho vị trí <i>para</i>: <code>f_p = (6 ÷ 1) × [k(toluen) ÷ k(benzen)] × (%para ÷ 100%)</code>.',
    '⚖️ <b>Bước 3/4:</b> Thay số liệu thực nghiệm vào biểu thức định lượng: <code>f_p = 6 × 25.0 × 0.380</code> (trong khi <code>f_o = 3 × 25.0 × 0.580 = 43.5</code> và <code>f_m = 3.0</code>).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hệ số tốc độ riêng phần tại vị trí <i>para</i> của toluen bằng chính xác <b>f_p = 57</b> (nhanh gấp <code>57</code> lần một đỉnh <code>C–H</code> của benzen)!'
  ];
  window.VIZ_REGISTRY.chem_312_aromatic_carbonyl = (el) => mount312(el, {
    mode: 'toluene_fp',
    stagePreset: [15, 18, 20, 30, 25],
    slider: { label: 'Kéo tỉ số tốc độ tổng k(toluen)/k(benzen):', min: 10, max: 35, step: 1, init: 15, win: 25 },
    winBadge: 'f_p = 6 × 25.0 × 0.38 = 57 (f_o = 43.5; f_m = 3.0)',
    finalReadout: 'Với <code>k_tỉ_đối = 25.0</code> và <code>38.0% para</code> trên <code>1</code> vị trí đối diện <code>6</code> đỉnh benzen, <code>f_p = 6 × 25.0 × 0.38 = 57</code>.',
    banners: [
      'Bước 0: Kéo tỉ số tốc độ k(toluen)/k(benzen) để quan sát bản đồ hoạt hóa f',
      'Bước 1: Chuẩn hóa 6 vị trí C–H của benzen với 1 vị trí para duy nhất',
      'Bước 2: Lập công thức f_p = (6 ÷ 1) × k_tỉ_đối × (%para)',
      'Bước 3: Thay k_tỉ_đối = 25.0 và %para = 38.0% vào biểu thức',
      'Bước 4: Chốt hệ số tốc độ riêng phần f_p = 57'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['312-2'] = {
    title: 'Phản Ứng Iodoform (I₂ / NaOH) Phân Biệt & Định Lượng Pentan-2-on Với Pentan-3-on',
    guide: 'Kéo thanh trượt số mol metyl xeton <code>pentan-2-on</code> trong <code>0.200 mol</code> hỗn hợp để đối chiếu lượng kết tủa vàng <code>CHI₃↓</code> thu được với mốc <code>47.28 g</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét <code>17.2 g</code> hỗn hợp hai xeton đồng phân <i>pentan-2-on</i> và <i>pentan-3-on</i> (<code>M = 86.0 g/mol</code>, tổng số mol <code>0.200 mol</code>) tác dụng với <code>I₂ / NaOH</code> dư.',
      '👣 <b>Bước 1/4:</b> Nhận diện nhóm chức: chỉ metyl xeton <i>pentan-2-on</i> (<code>CH₃–CO–C₃H₇</code>) mới tham gia phản ứng haloform tạo kết tủa vàng <code>CHI₃↓</code> tỉ lệ <code>1 : 1</code>; <i>pentan-3-on</i> âm tính.',
      '🔎 <b>Bước 2/4:</b> Từ khối lượng kết tủa vàng iodoform <code>m(CHI₃) = 47.28 g</code> (<code>M = 394.0 g/mol</code>), suy ra <code>n(pentan-2-on) = n(CHI₃) = 47.28 ÷ 394.0 = 0.120 mol</code>.',
      '⚖️ <b>Bước 3/4:</b> Bảo toàn tổng số mol hỗn hợp xeton (<code>17.2 ÷ 86.0 = 0.200 mol</code>) cho số mol <i>pentan-3-on</i> bằng <code>0.200 − 0.120 = 0.080 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hai xeton là đồng phân cùng khối lượng mol nên <code>%m(pentan-3-on) = %n = (0.080 ÷ 0.200) × 100%</code> = <b>40%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['312-2'] = (el) => mount312(el, {
    mode: 'haloform_ketone',
    stagePreset: [0.08, 0.06, 0.10, 0.16, 0.12],
    slider: { label: 'Kéo số mol pentan-2-on trong 0.20 mol hỗn hợp X (mol):', min: 0.04, max: 0.18, step: 0.02, init: 0.08, win: 0.12 },
    winBadge: 'n(pentan-3-on) = 0.080 / 0.200 mol ⇒ %m(pentan-3-on) = 40%',
    finalReadout: '<code>47.28 g CHI₃</code> ứng với <code>0.120 mol pentan-2-on</code>, còn lại <code>0.080 mol pentan-3-on</code> chiếm đúng <code>40%</code> khối lượng.',
    banners: [
      'Bước 0: Kéo số mol pentan-2-on để theo dõi lượng kết tủa vàng CHI₃↓',
      'Bước 1: Chỉ nhóm metyl xeton CH₃–C=O của pentan-2-on sinh kết tủa CHI₃↓',
      'Bước 2: Tính n(pentan-2-on) = 47.28 ÷ 394.0 = 0.120 mol',
      'Bước 3: Trừ tổng 0.200 mol hỗn hợp được n(pentan-3-on) = 0.080 mol',
      'Bước 4: Chốt phần trăm khối lượng pentan-3-on = 40%'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['312-3'] = {
    title: 'Cây Ngưng Tụ Aldol Chéo Claisen–Schmidt Giữa Benzanđehit Và Propanal (Cả E/Z)',
    guide: 'Kéo thanh trượt mở khóa từng nhánh sản phẩm ngưng tụ croton hóa để kiểm tra tính bất đối xứng ở hai đầu nối đôi <code>C=C</code> và đếm đủ đồng phân <code>E/Z</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đun hỗn hợp <i>benzanđehit</i> (<code>C₆H₅CHO</code>) và <i>propanal</i> (<code>CH₃CH₂CHO</code>) trong kiềm loãng rồi tách nước hoàn toàn tạo các anđehit không no <code>α,β</code> liên hợp.',
      '👣 <b>Bước 1/4:</b> Phân tích vai trò: <code>C₆H₅CHO</code> không có nguyên tử <code>H_α</code> nên không tạo enolat; chỉ duy nhất <code>CH₃CH₂CHO</code> tách <code>H_α</code> tạo carbanion enolat <code>[CH₃–CH–CHO]⁻</code>.',
      '🔎 <b>Bước 2/4:</b> Nhánh tự ngưng tụ (enolat cộng vào <code>CH₃CH₂CHO</code> rồi tách <code>H₂O</code>) sinh <i>2-metylpent-2-enal</i> <code>C₂H₅–CH=C(CH₃)CHO</code> có đủ <code>2</code> đồng phân hình học <code>(E)</code> và <code>(Z)</code>.',
      '⚖️ <b>Bước 3/4:</b> Nhánh chéo Claisen–Schmidt (enolat cộng vào <code>C₆H₅CHO</code> rồi tách <code>H₂O</code>) sinh <i>2-metyl-3-phenylpropenal</i> <code>C₆H₅–CH=C(CH₃)CHO</code> cũng có đủ <code>2</code> đồng phân <code>(E)</code> và <code>(Z)</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng cả đồng phân cấu tạo và hình học <code>E/Z</code>, phản ứng tạo chính xác <b>2 + 2 = 4 đồng phân</b> anđehit không no <code>α,β</code>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['312-3'] = (el) => mount312(el, {
    mode: 'aldol_ez',
    stagePreset: [0, 1, 2, 3, 4],
    slider: { label: 'Kéo mở lần lượt các nhánh sản phẩm enal liên hợp:', min: 0, max: 4, step: 1, init: 0, win: 4 },
    winBadge: '2 đồng phân (E/Z) tự ngưng + 2 đồng phân (E/Z) chéo = 4 enal',
    finalReadout: 'Hai khung cacbon <code>C₂H₅CH=C(CH₃)CHO</code> và <code>C₆H₅CH=C(CH₃)CHO</code> đều thỏa điều kiện hình học <code>E/Z</code>, cho tổng cộng <code>4</code> đồng phân.',
    banners: [
      'Bước 0: Kéo thanh trượt để mở khóa từng nhánh sản phẩm ngưng tụ enal',
      'Bước 1: Xác định chỉ propanal có H_α tạo enolat [CH₃–CH–CHO]⁻ duy nhất',
      'Bước 2: Tự ngưng tụ propanal tạo (E)- và (Z)-2-metylpent-2-enal',
      'Bước 3: Ngưng tụ chéo với C₆H₅CHO tạo (E)- và (Z)-2-metyl-3-phenylpropenal',
      'Bước 4: Chốt tổng số đồng phân anđehit α,β-không no = 4'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['312-4'] = {
    title: 'Chiết Tách Chọn Lọc Axit Benzoic (pKa = 4.20) Khỏi Phenol (pKa = 10.0) Bằng NaHCO₃',
    guide: 'Kéo thanh trượt <code>pH</code> của pha dung dịch nước trong phễu chiết để thấy cửa sổ chọn lọc của <code>NaHCO₃ (pH ≈ 8.3)</code> so với bẫy dùng kiềm mạnh <code>NaOH (pH 12)</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hòa tan <code>12.2 g</code> axit benzoic (<code>pKa = 4.20</code>) và <code>9.40 g</code> phenol (<code>pKa = 10.0</code>) trong đietyl ete rồi lắc chiết với dung dịch <code>NaHCO₃</code> dư.',
      '👣 <b>Bước 1/4:</b> So sánh thang <code>pKa</code> với <code>H₂CO₃</code> (<code>pKa₁ = 6.35</code>, <code>pKa₂ = 10.33</code>): chỉ axit mạnh hơn <code>H₂CO₃</code> mới đẩy được <code>CO₂</code> để chuyển thành muối tan trong lớp nước.',
      '🔎 <b>Bước 2/4:</b> Cảnh báo bẫy: nếu dùng <code>NaOH</code> (<code>pH ≥ 12</code>) thì cả phenol cũng tạo natri phenolat tan vào nước; còn với <code>NaHCO₃ (pH ≈ 8.3)</code> thì <code>100%</code> phenol ở lại lớp ete phía trên.',
      '⚖️ <b>Bước 3/4:</b> Lớp nước phía dưới chứa toàn bộ <code>12.2 g</code> axit benzoic dưới dạng <code>C₆H₅COONa</code>; khi axit hóa bằng <code>HCl</code> dư sẽ tái kết tủa riêng axit benzoic tinh khiết.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Với hiệu suất kết tinh thu hồi <code>95.0%</code>, khối lượng tinh thể axit benzoic khô thu được bằng <b>12.2 × 0.95 = 11.59 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['312-4'] = (el) => mount312(el, {
    mode: 'pka_extract',
    stagePreset: [4.0, 5.5, 12.0, 7.0, 8.3],
    slider: { label: 'Kéo pH của pha dung dịch nước chiết trong phễu:', min: 4.0, max: 12.5, step: 0.1, init: 4.0, win: 8.3 },
    winBadge: 'NaHCO₃ tách riêng 12.2 g C₆H₅COOH × 95.0% = 11.59 g',
    finalReadout: 'Đệm <code>NaHCO₃</code> giữ nguyên phenol ở lớp ete và chuyển riêng <code>12.2 g</code> axit benzoic sang lớp nước; kết tinh <code>95.0%</code> thu được <code>11.59 g</code>.',
    banners: [
      'Bước 0: Kéo pH pha nước để khảo sát độ chọn lọc chiết giữa axit benzoic và phenol',
      'Bước 1: Đối chiếu thang pKa: C₆H₅COOH (4.20) ≪ H₂CO₃ (6.35) ≪ C₆H₅OH (10.0)',
      'Bước 2: Phát hiện dùng NaOH (pH 12) làm lẫn phenol, còn NaHCO₃ giữ sạch phenol',
      'Bước 3: Tách riêng lớp nước chứa C₆H₅COONa rồi axit hóa hoàn toàn bằng HCl',
      'Bước 4: Chốt khối lượng tinh thể thu hồi = 11.59 g'
    ]
  });

  /* ========================================================================
     ENGINE 409: BRAGG X-RAY (200), SPHALERITE ZnS, WÜSTITE & PEROVSKITE t
     ======================================================================== */
  function mount409(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;
    const SQRT2 = 2 ** 0.5;
    const SQRT3 = 3 ** 0.5;

    function render() {
      if (cfg.mode === 'bragg_nacl') {
        const sinT = curVal;
        const deg = (Math.asin(sinT) * 180) / Math.PI;
        const d200 = 141.0 / (2 * sinT);
        const aVal = 2 * d200;
        const isMatch = Math.abs(sinT - 0.25) < 0.004;
        const dyRay = Math.round(sinT * 115);
        ui.valEl.textContent = `sin θ = ${sinT.toFixed(2)} ⇒ d₂₀₀ = ${d200.toFixed(1)} pm, a = ${aVal.toFixed(0)} pm`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Định luật Bragg bậc n = 1: λ = 2·d₂₀₀·sin θ</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">d₂₀₀ = 141.0 ÷ (2 × 0.2500) = 282.0 pm</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Họ mặt (200) lập phương: d₂₀₀ = a ÷ 2 ⇒ a = 2·d₂₀₀</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ Hằng số mạng tinh thể NaCl: a = 564 pm!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Nhiễu Xạ Tia X Bragg Mặt (200) NaCl</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Chùm tia X đơn sắc λ = 141.0 pm (bậc n = 1)</text>
          <line x1="36" y1="114" x2="216" y2="114" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3" />
          <line x1="36" y1="150" x2="216" y2="150" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3" />
          <circle cx="56" cy="114" r="5" fill="#0284c7" /><circle cx="91" cy="114" r="6" fill="#059669" />
          <circle cx="126" cy="114" r="5" fill="#0284c7" /><circle cx="161" cy="114" r="6" fill="#059669" /><circle cx="196" cy="114" r="5" fill="#0284c7" />
          <circle cx="56" cy="150" r="6" fill="#059669" /><circle cx="91" cy="150" r="5" fill="#0284c7" />
          <circle cx="126" cy="150" r="6" fill="#059669" /><circle cx="161" cy="150" r="5" fill="#0284c7" /><circle cx="196" cy="150" r="6" fill="#059669" />
          <line x1="42" y1="${114 - dyRay}" x2="126" y2="114" stroke="#dc2626" stroke-width="1.8" />
          <line x1="126" y1="114" x2="210" y2="${114 - dyRay}" stroke="#dc2626" stroke-width="1.8" />
          <line x1="42" y1="${150 - dyRay}" x2="126" y2="150" stroke="#d97706" stroke-width="1.8" />
          <line x1="126" y1="150" x2="210" y2="${150 - dyRay}" stroke="#d97706" stroke-width="1.8" />
          <text x="126" y="182" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">Khoảng cách d₂₀₀ = ${d200.toFixed(1)} pm</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : 'var(--muted)'}">Cạnh ô cơ sở: a = 2 × d₂₀₀ = ${aVal.toFixed(1)} pm</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Giải Hằng Số Mạng Cơ Sở Lập Phương a</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Góc trượt: sin θ = ${sinT.toFixed(4)} (θ = ${deg.toFixed(2)}°)</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#0284c7">• Khoảng cách mặt (200): d₂₀₀ = ${d200.toFixed(1)} pm</text>
          <text x="258" y="94" font-size="9.0" font-weight="800" fill="#dc2626">• Bẫy quên chỉ số Miller: ngỡ a = ${d200.toFixed(0)} pm</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Hằng số mạng thực: a = ${aVal.toFixed(1)} pm</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Tại sin θ = ${sinT.toFixed(2)}:</b> Định luật Bragg cho <code>d₂₀₀ = ${d200.toFixed(1)} pm</code>, nhân hệ số Miller mặt <code>(200)</code> suy ra <code>a = ${aVal.toFixed(1)} pm</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'zns_density') {
        const dPm = curVal;
        const aPm = (4 * dPm) / SQRT3;
        const aCm = aPm * 1e-10;
        const volCm3 = aCm * aCm * aCm;
        const rho = (4 * 97.4) / (6.022e23 * volCm3);
        const isMatch = Math.abs(dPm - 234) < 0.5;
        ui.valEl.textContent = `d(Zn²⁺–S²⁻) = ${dPm.toFixed(0)} pm ⇒ ρ = ${rho.toFixed(2)} g/cm³`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Hốc tứ diện nằm ở 1/4 đường chéo khối: d = a√3 ÷ 4</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">a = 4 × 234.0 ÷ √3 = 540.40 pm = 5.404×10⁻⁸ cm</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Ô mạng sphalerit chứa Z = 4 phân tử ZnS (M = 97.4)</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ ρ = (4 × 97.4) ÷ (N_A × a³) = 4.10 g/cm³!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Hốc Tứ Diện Tinh Thể Sphalerit ZnS</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Mạng FCC S²⁻ + 4/8 hốc tứ diện Zn²⁺ (Z = 4)</text>
          <rect x="74" y="76" width="84" height="80" fill="none" stroke="#94a3b8" stroke-width="1.3" />
          <polygon points="74,76 96,62 180,62 158,76" fill="none" stroke="#94a3b8" stroke-width="1.2" />
          <polygon points="158,76 180,62 180,142 158,156" fill="none" stroke="#94a3b8" stroke-width="1.2" />
          <line x1="126" y1="112" x2="74" y2="76" stroke="#d97706" stroke-width="2.0" />
          <line x1="126" y1="112" x2="158" y2="156" stroke="#d97706" stroke-width="2.0" />
          <line x1="126" y1="112" x2="180" y2="62" stroke="#d97706" stroke-width="2.0" />
          <line x1="126" y1="112" x2="96" y2="142" stroke="#d97706" stroke-width="2.0" />
          <circle cx="74" cy="76" r="6" fill="#f59e0b" stroke="#b45309" /><circle cx="158" cy="156" r="6" fill="#f59e0b" stroke="#b45309" />
          <circle cx="180" cy="62" r="6" fill="#f59e0b" stroke="#b45309" /><circle cx="96" cy="142" r="6" fill="#f59e0b" stroke="#b45309" />
          <circle cx="126" cy="112" r="7" fill="#0284c7" stroke="#0369a1" stroke-width="1.4" />
          <text x="126" y="182" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">Liên kết Zn²⁺–S²⁻: d = ${dPm.toFixed(1)} pm</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : 'var(--muted)'}">Cạnh ô cơ sở: a = ${aPm.toFixed(2)} pm</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Tính Khối Lượng Riêng Tinh Thể ρ</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Cạnh lập phương a = 4d ÷ √3 = ${aPm.toFixed(2)} pm</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#0284c7">• Thể tích a³ = ${(volCm3 * 1e22).toFixed(3)} × 10⁻²² cm³</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#b45309">• Khối lượng 4 phân tử ZnS: 4 × 97.4 ÷ N_A</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Khối lượng riêng ρ = ${rho.toFixed(2)} g/cm³</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử d = ${dPm.toFixed(0)} pm:</b> Cho <code>a = ${aPm.toFixed(2)} pm</code> và khối lượng riêng <code>ρ = ${rho.toFixed(2)} g/cm³</code> (với <code>Z = 4</code> đơn vị <code>ZnS</code>).`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'wustite_defect') {
        const feTot = curVal;
        const xDef = 1.0 - feTot;
        const nFe3 = 2.0 - 2 * feTot;
        const nFe2 = feTot - nFe3;
        const ratio = nFe2 / nFe3;
        const isMatch = Math.abs(feTot - 0.95) < 0.004;
        ui.valEl.textContent = `Fe_${feTot.toFixed(2)}O ⇒ Fe²⁺/Fe³⁺ = ${ratio.toFixed(2)}`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Đặt u = n(Fe²⁺), v = n(Fe³⁺) ⇒ u + v = 0.95</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">Bảo toàn điện tích với 1 mol O²⁻: 2u + 3v = 2.00</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Giải hệ: v = 0.10 mol Fe³⁺; u = 0.85 mol Fe²⁺</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ Tỉ số n(Fe²⁺) ÷ n(Fe³⁺) = 0.85 ÷ 0.10 = 8.5!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Mạng Khuyết Tật Cation Wüstite Fe₁₋ₓO</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">1 nút khuyết □(Fe²⁺) bù điện tích bởi 2 Fe³⁺</text>
          <circle cx="56" cy="78" r="8" fill="#cbd5e1" stroke="#64748b" /><circle cx="102" cy="78" r="7" fill="#0284c7" />
          <circle cx="148" cy="78" r="8" fill="#cbd5e1" stroke="#64748b" /><circle cx="194" cy="78" r="7" fill="#7c3aed" />
          <circle cx="56" cy="114" r="7" fill="#0284c7" /><circle cx="102" cy="114" r="8" fill="#cbd5e1" stroke="#64748b" />
          <rect x="140" y="106" width="16" height="16" rx="3" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2" />
          <circle cx="194" cy="114" r="8" fill="#cbd5e1" stroke="#64748b" />
          <circle cx="56" cy="150" r="8" fill="#cbd5e1" stroke="#64748b" /><circle cx="102" cy="150" r="7" fill="#7c3aed" />
          <circle cx="148" cy="150" r="8" fill="#cbd5e1" stroke="#64748b" /><circle cx="194" cy="150" r="7" fill="#0284c7" />
          <text x="126" y="182" text-anchor="middle" font-size="9.0" font-weight="850" fill="var(--fg)">Fe²⁺ (xanh): ${nFe2.toFixed(2)} | Fe³⁺ (tím): ${nFe3.toFixed(2)}</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="800" fill="#dc2626">Độ hụt nút mạng cation: x = ${xDef.toFixed(2)}</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Cân Bằng Điện Tích Mạng Oxit Phi Hợp Thức</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Công thức xét: Fe_${feTot.toFixed(2)}O (1.00 mol O²⁻)</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#7c3aed">• Ion bù điện tích: n(Fe³⁺) = 2x = ${nFe3.toFixed(2)} mol</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#0284c7">• Ion nền còn lại: n(Fe²⁺) = ${nFe2.toFixed(2)} mol</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Tỉ số n(Fe²⁺) ÷ n(Fe³⁺) = ${ratio.toFixed(2)}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Mẫu Fe_${feTot.toFixed(2)}O:</b> Có <code>${nFe2.toFixed(2)} mol Fe²⁺</code> và <code>${nFe3.toFixed(2)} mol Fe³⁺</code> trên mỗi <code>1 mol O²⁻</code> ⇒ Tỉ số bằng <b>${ratio.toFixed(2)}</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        const rA = curVal;
        const rB = 60.5;
        const rO = 140.0;
        const denom = SQRT2 * (rB + rO);
        const tVal = (rA + rO) / denom;
        const isMatch = Math.abs(rA - 134) < 0.5;
        const xPin = clamp(258 + ((tVal - 0.85) / 0.25) * 224, 260, 480);
        const phaseTxt = tVal > 1.005 ? 'Lục giác (t ≫ 1)' : (tVal >= 0.90 ? 'Perovskite bền' : 'Méo nghiêng mạnh');
        ui.valEl.textContent = `r(A²⁺) = ${rA.toFixed(0)} pm ⇒ t = ${tVal.toFixed(3)}`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Mặt chéo tiếp xúc A–O: r(Ca²⁺) + r(O²⁻) = 274.0 pm</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">Cạnh bát diện B–O: r(Ti⁴⁺) + r(O²⁻) = 200.5 pm</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">t = 274.0 ÷ (√2 × 200.5) = 274.0 ÷ 283.55</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ Hệ số dung sai Goldschmidt CaTiO₃: t = 0.966!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Ô Mạng Perovskite ABO₃ (CaTiO₃)</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Bát diện TiO₆ (CN=6) & Hốc Ca²⁺ (CN=12)</text>
          <rect x="78" y="68" width="96" height="96" fill="none" stroke="#94a3b8" stroke-width="1.4" />
          <polygon points="126,68 174,116 126,164 78,116" fill="#dbeafe" fill-opacity="0.6" stroke="#0284c7" stroke-width="1.6" />
          <circle cx="78" cy="68" r="7" fill="#f59e0b" /><circle cx="174" cy="68" r="7" fill="#f59e0b" />
          <circle cx="78" cy="164" r="7" fill="#f59e0b" /><circle cx="174" cy="164" r="7" fill="#f59e0b" />
          <circle cx="126" cy="68" r="5" fill="#dc2626" /><circle cx="174" cy="116" r="5" fill="#dc2626" />
          <circle cx="126" cy="164" r="5" fill="#dc2626" /><circle cx="78" cy="116" r="5" fill="#dc2626" />
          <circle cx="126" cy="116" r="6" fill="#0284c7" stroke="#0369a1" stroke-width="1.3" />
          <text x="126" y="182" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b45309">r_A = ${rA.toFixed(1)} pm | r_B = 60.5 | r_O = 140.0</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : 'var(--muted)'}">Miền Perovskite lập phương bền: 0.90 ≤ t ≤ 1.00</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Thước Đo Hệ Số Dung Sai Goldschmidt t</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Tổng bán kính r_A + r_O = ${(rA + rO).toFixed(1)} pm</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#0284c7">• Mẫu số √2 × (r_B + r_O) = ${denom.toFixed(2)} pm</text>
          <rect x="258" y="84" width="224" height="10" rx="5" fill="#e2e8f0" stroke="#94a3b8" />
          <rect x="303" y="84" width="90" height="10" rx="3" fill="#dcfce7" stroke="#059669" />
          <circle cx="${xPin.toFixed(1)}" cy="89" r="6" fill="${isMatch ? '#059669' : '#d97706'}" stroke="#0f172a" stroke-width="1.2" />
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• t = ${tVal.toFixed(3)} (${phaseTxt})</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Với r(A²⁺) = ${rA.toFixed(0)} pm:</b> Hệ số dung sai hình học đạt <code>t = ${(rA + rO).toFixed(1)} ÷ 283.55 = ${tVal.toFixed(3)}</code> (${phaseTxt}).`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_409_solid_xray_defect = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chiếu chùm tia X đơn sắc <code>λ = 141.0 pm</code> vào họ mặt mạng <code>(200)</code> của tinh thể lập phương <code>NaCl</code>, ghi nhận cực đại nhiễu xạ bậc <code>n = 1</code> tại <code>sin θ = 0.2500</code>.',
    '👣 <b>Bước 1/4:</b> Áp dụng phương trình nhiễu xạ Bragg <code>n·λ = 2·d_hkl·sin θ</code> với <code>n = 1</code> để tính khoảng cách giữa hai mặt phẳng song song kế tiếp thuộc họ <code>(200)</code>.',
    '🔎 <b>Bước 2/4:</b> Thay số liệu thực nghiệm vào công thức nhiễu xạ Bragg bậc nhất: <code>d₂₀₀ = 141.0 ÷ (2 × 0.2500) = 282.0 pm</code> (khoảng cách giữa hai mặt mạng).',
    '⚖️ <b>Bước 3/4:</b> Chốt chống bẫy chỉ số Miller: trong hệ tinh thể lập phương, khoảng cách mặt <code>(hkl)</code> liên hệ với cạnh ô mạng qua <code>d₂₀₀ = a ÷ 2</code> (không phải <code>d = a</code>!).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hằng số mạng cơ sở của ô lập phương <code>NaCl</code> bằng chính xác <b>a = 2 × 282.0 = 564 pm</b>!'
  ];
  window.VIZ_REGISTRY.chem_409_solid_xray_defect = (el) => mount409(el, {
    mode: 'bragg_nacl',
    stagePreset: [0.30, 0.28, 0.22, 0.20, 0.25],
    slider: { label: 'Kéo giá trị sin θ của cực đại phản xạ Bragg bậc 1:', min: 0.18, max: 0.36, step: 0.01, init: 0.30, win: 0.25 },
    winBadge: 'd₂₀₀ = 282.0 pm ⇒ Hằng số mạng NaCl a = 2 × 282.0 = 564 pm',
    finalReadout: 'Tại <code>sin θ = 0.2500</code>, <code>d₂₀₀ = 282.0 pm</code>; nhân đôi theo họ mặt <code>(200)</code> thu được hằng số mạng <code>a = 564 pm</code>.',
    banners: [
      'Bước 0: Kéo giá trị sin θ để quan sát hiệu quang lộ Bragg trên mặt (200)',
      'Bước 1: Áp dụng định luật Bragg bậc nhất λ = 2·d₂₀₀·sin θ',
      'Bước 2: Tính khoảng cách giữa hai mặt (200) bằng d₂₀₀ = 282.0 pm',
      'Bước 3: Liên hệ chỉ số Miller mạng lập phương d₂₀₀ = a ÷ 2',
      'Bước 4: Chốt hằng số mạng tinh thể NaCl a = 564 pm'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['409-2'] = {
    title: 'Khối Lượng Riêng Tinh Thể Sphalerit ZnS Từ Khoảng Cách Hốc Tứ Diện d(Zn²⁺–S²⁻)',
    guide: 'Kéo thanh trượt khoảng cách liên ion ngắn nhất <code>d(Zn²⁺–S²⁻)</code> để theo dõi sự biến thiên lũy thừa ba của thể tích ô mạng <code>a³</code> và khối lượng riêng <code>ρ</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát tinh thể lập phương sphalerit <code>ZnS</code> (<code>M = 97.4 g/mol</code>, <code>Z = 4</code>) có khoảng cách ngắn nhất giữa tâm <code>Zn²⁺</code> và <code>S²⁻</code> là <code>d = 234.0 pm</code>.',
      '👣 <b>Bước 1/4:</b> Trong mạng sphalerit, ion <code>Zn²⁺</code> chiếm tâm <code>4</code> trong <code>8</code> ô con tứ diện nên nằm tại vị trí <code>1/4</code> đường chéo không gian của ô lập phương: <code>d = (a × 1.73205) ÷ 4</code>.',
      '🔎 <b>Bước 2/4:</b> Giải cạnh ô mạng cơ sở: <code>a = 4 × 234.0 ÷ 1.73205 = 540.40 pm = 5.4040 × 10⁻⁸ cm</code> ⇒ <code>V = a³ = 1.5781 × 10⁻²² cm³</code>.',
      '⚖️ <b>Bước 3/4:</b> Xác định số đơn vị công thức trong một ô cơ sở FCC lồng ghép là <code>Z = 4</code> phân tử <code>ZnS</code>, ứng với khối lượng <code>m_ô = (4 × 97.4) ÷ (6.022 × 10²³) g</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng riêng của tinh thể sphalerit <code>ZnS</code> bằng <b>ρ = 389.6 ÷ 95.04 = 4.10 g/cm³</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['409-2'] = (el) => mount409(el, {
    mode: 'zns_density',
    stagePreset: [248, 242, 226, 220, 234],
    slider: { label: 'Kéo khoảng cách liên ion ngắn nhất d(Zn²⁺–S²⁻) (pm):', min: 214, max: 254, step: 2, init: 248, win: 234 },
    winBadge: 'a = 540.4 pm, Z = 4 ⇒ ρ(ZnS) = 4.10 g/cm³',
    finalReadout: 'Từ <code>d = 234.0 pm</code> suy ra <code>a = 5.404 × 10⁻⁸ cm</code>; với <code>Z = 4</code> đơn vị <code>ZnS</code> thu được <code>ρ = 4.10 g/cm³</code>.',
    banners: [
      'Bước 0: Kéo khoảng cách liên kết d(Zn²⁺–S²⁻) trong hốc tứ diện sphalerit',
      'Bước 1: Liên hệ vị trí 1/4 đường chéo khối d = (a × 1.73205) ÷ 4',
      'Bước 2: Tính cạnh ô mạng a = 540.40 pm = 5.404 × 10⁻⁸ cm',
      'Bước 3: Áp dụng Z = 4 đơn vị công thức ZnS trên một ô mạng cơ sở',
      'Bước 4: Chốt khối lượng riêng tinh thể ρ = 4.10 g/cm³'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['409-3'] = {
    title: 'Bảo Toàn Điện Tích Mạng Tinh Thể Oxit Phi Hợp Thức Wüstite Fe₀.₉₅O',
    guide: 'Kéo thanh trượt chỉ số hợp thức sắt <code>(1 − x)</code> trong <code>Fe₁₋ₓO</code> để quan sát cơ chế tạo hai ion <code>Fe³⁺</code> bù điện tích cho mỗi nút khuyết cation <code>□(Fe²⁺)</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét khoáng vật wüstite phi hợp thức có công thức thực nghiệm <code>Fe₀.₉₅O</code>, trong đó khung mạng <code>O²⁻</code> nguyên vẹn còn phân mạng cation có nút khuyết.',
      '👣 <b>Bước 1/4:</b> Xét trên <code>1.00 mol</code> ion <code>O²⁻</code> (tổng điện tích âm <code>−2.00</code>), gọi số mol <code>Fe²⁺</code> là <code>u</code> và số mol <code>Fe³⁺</code> là <code>v</code> ⇒ phương trình bảo toàn sắt: <code>u + v = 0.95</code>.',
      '🔎 <b>Bước 2/4:</b> Thiết lập phương trình trung hòa điện tích toàn tinh thể: tổng điện tích dương phải bằng <code>+2.00</code>, tức là <code>2u + 3v = 2.00</code>.',
      '⚖️ <b>Bước 3/4:</b> Lấy phương trình điện tích trừ hai lần phương trình tổng số mol: <code>v = 2.00 − 2 × 0.95 = 0.10 mol Fe³⁺</code> ⇒ <code>u = 0.95 − 0.10 = 0.85 mol Fe²⁺</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tỉ số mol giữa hai trạng thái oxi hóa của sắt trong <code>Fe₀.₉₅O</code> là <b>n(Fe²⁺) ÷ n(Fe³⁺) = 0.85 ÷ 0.10 = 8.5</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['409-3'] = (el) => mount409(el, {
    mode: 'wustite_defect',
    stagePreset: [0.90, 0.92, 0.94, 0.96, 0.95],
    slider: { label: 'Kéo chỉ số hợp thức sắt (1 − x) trong Fe₁₋ₓO:', min: 0.88, max: 0.98, step: 0.01, init: 0.90, win: 0.95 },
    winBadge: '0.85 mol Fe²⁺ ÷ 0.10 mol Fe³⁺ ⇒ Tỉ số = 8.5',
    finalReadout: 'Trong <code>Fe₀.₉₅O</code>, độ hụt <code>0.05</code> nút <code>Fe²⁺</code> được bù bởi <code>0.10 Fe³⁺</code> bên cạnh <code>0.85 Fe²⁺</code>, cho tỉ số <code>8.5</code>.',
    banners: [
      'Bước 0: Kéo chỉ số hợp thức sắt trong Fe₁₋ₓO để theo dõi mật độ Fe³⁺ bù khuyết',
      'Bước 1: Lập tổng số mol sắt trên 1 mol O²⁻: n(Fe²⁺) + n(Fe³⁺) = 0.95',
      'Bước 2: Lập bảo toàn điện tích mạng tinh thể: 2·n(Fe²⁺) + 3·n(Fe³⁺) = 2.00',
      'Bước 3: Giải hệ tìm được n(Fe³⁺) = 0.10 mol và n(Fe²⁺) = 0.85 mol',
      'Bước 4: Chốt tỉ số n(Fe²⁺) ÷ n(Fe³⁺) = 8.5'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['409-4'] = {
    title: 'Hệ Số Dung Sai Hình Học Goldschmidt t Của Mạng Tinh Thể Perovskite CaTiO₃',
    guide: 'Kéo thanh trượt bán kính cation <code>r(A²⁺, CN=12)</code> để kiểm tra sự khớp khít hình học giữa mặt chéo <code>A–O</code> và khung bát diện <code>BO₆</code> trên thước Goldschmidt.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét mạng tinh thể perovskite <code>CaTiO₃</code> (<code>ABO₃</code>) có bán kính ion theo số phối trí tương ứng: <code>r(Ca²⁺, CN=12) = 134.0 pm</code>, <code>r(Ti⁴⁺, CN=6) = 60.5 pm</code>, <code>r(O²⁻) = 140.0 pm</code>.',
      '👣 <b>Bước 1/4:</b> Trong cấu trúc lập phương lý tưởng, cation lớn <code>A²⁺</code> tiếp xúc với <code>O²⁻</code> dọc theo nửa đường chéo mặt: tổng bán kính tử số là <code>r_A + r_O = 134.0 + 140.0 = 274.0 pm</code>.',
      '🔎 <b>Bước 2/4:</b> Cation nhỏ <code>B⁴⁺</code> nằm ở tâm bát diện <code>BO₆</code> xác định nửa cạnh ô mạng bằng <code>r_B + r_O = 60.5 + 140.0 = 200.5 pm</code>.',
      '⚖️ <b>Bước 3/4:</b> Áp dụng định nghĩa hệ số dung sai Goldschmidt: <code>t = (r_A + r_O) ÷ [1.41421 × (r_B + r_O)] = 274.0 ÷ 283.55</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hệ số dung sai hình học của <code>CaTiO₃</code> đạt <b>t = 0.966</b> (xấp xỉ <code>0.97</code>, thuộc vùng cấu trúc perovskite bền vững)!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['409-4'] = (el) => mount409(el, {
    mode: 'perovskite_t',
    stagePreset: [116, 124, 148, 160, 134],
    slider: { label: 'Kéo bán kính cation hốc 12 phối trí r(A²⁺) (pm):', min: 110, max: 164, step: 2, init: 116, win: 134 },
    winBadge: 't = 274.0 ÷ (1.4142 × 200.5) = 0.966 (Perovskite bền)',
    finalReadout: 'Với <code>CaTiO₃</code>, <code>t = (134.0 + 140.0) ÷ [1.41421 × (60.5 + 140.0)] = 0.966</code>.',
    banners: [
      'Bước 0: Kéo bán kính r(A²⁺) để khảo sát độ khớp hình học khung bát diện TiO₆',
      'Bước 1: Tính tổng bán kính tiếp xúc A–O bằng 134.0 + 140.0 = 274.0 pm',
      'Bước 2: Tính tổng bán kính trục bát diện B–O bằng 60.5 + 140.0 = 200.5 pm',
      'Bước 3: Chia tỉ số mặt chéo cho cạnh nhân căn hai: 274.0 ÷ 283.55',
      'Bước 4: Chốt hệ số dung sai Goldschmidt t = 0.966'
    ]
  });

  /* ========================================================================
     ENGINE 410: FROST DIAGRAM N·E°, POURBAIX E–pH, GIBBS–HELMHOLTZ & PEMFC
     ======================================================================== */
  function mount410(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'mn_frost') {
        const pts = [
          { n: 0, v: 0.00, sym: 'Mn(0)' },
          { n: 2, v: -2.36, sym: 'Mn²⁺(+2)' },
          { n: 4, v: 0.10, sym: 'MnO₂(+4)' },
          { n: 6, v: 4.62, sym: 'MnO₄²⁻(+6)' },
          { n: 7, v: 5.18, sym: 'MnO₄⁻(+7)' }
        ];
        const idx = clamp(Math.round(curVal), 0, 4);
        const maxDraw = Math.max(1, idx);
        const curPt = pts[idx];
        const isMatch = (idx === 4);
        const mapX = (n) => 46 + (n / 7) * 164;
        const mapY = (v) => 136 - v * 11.0;
        const polyStr = pts.slice(0, maxDraw + 1).map(p => `${mapX(p.n).toFixed(1)},${mapY(p.v).toFixed(1)}`).join(' ');
        const circlesHtml = pts.slice(0, maxDraw + 1).map((p, i) =>
          `<circle cx="${mapX(p.n).toFixed(1)}" cy="${mapY(p.v).toFixed(1)}" r="${i === idx ? 6 : 4.5}" fill="${i === 4 ? '#059669' : (i === 3 ? '#dc2626' : '#0284c7')}" stroke="#0f172a" stroke-width="1.1" />`
        ).join('');
        const chordHtml = idx >= 4
          ? `<line x1="${mapX(4).toFixed(1)}" y1="${mapY(0.10).toFixed(1)}" x2="${mapX(7).toFixed(1)}" y2="${mapY(5.18).toFixed(1)}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,2" />`
          : '';
        ui.valEl.textContent = `Bậc đang xét: ${curPt.sym} ⇒ N·E° = ${curPt.v >= 0 ? '+' : ''}${curPt.v.toFixed(2)} V`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Cộng dồn Δ(N·E°) = ΔN × E°(cặp kế tiếp)</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">N = +2: −2.36 V | N = +4 (MnO₂): +0.10 V</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">N = +6 (MnO₄²⁻): 0.10 + 2×2.26 = +4.62 V (đỉnh lồi)</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ N = +7 (MnO₄⁻): 4.62 + 1×0.56 = +5.18 V!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Giản Đồ Frost Mangan Ở pH = 0</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Tung độ Frost N·E° (V) theo số oxi hóa N</text>
          <line x1="46" y1="68" x2="46" y2="168" stroke="#64748b" stroke-width="1.4" />
          <line x1="42" y1="136" x2="216" y2="136" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2" />
          ${chordHtml}
          <polyline points="${polyStr}" fill="none" stroke="#0284c7" stroke-width="2.1" />
          ${circlesHtml}
          <text x="126" y="184" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#0369a1'}">${curPt.sym}: N·E° = ${curPt.v >= 0 ? '+' : ''}${curPt.v.toFixed(2)} V</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Đáy bền: Mn²⁺ | Đỉnh lồi tự phân hủy: MnO₄²⁻</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Cộng Thế Volt-Đương Lượng Từng Chặng</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Chặng 0→+2: 2 × (−1.18) = −2.36 V</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#0284c7">• Chặng +2→+4: −2.36 + 2×1.23 = +0.10 V</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#d97706">• Chặng +4→+6: +0.10 + 2×2.26 = +4.62 V</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#7c3aed'}">• Tung độ bậc đang chọn (N=${curPt.n}): ${curPt.v >= 0 ? '+' : ''}${curPt.v.toFixed(2)} V</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Tại nấc ${curPt.sym}:</b> Giá trị volt-đương lượng tích lũy từ mốc <code>Mn(0) = 0.00 V</code> đạt <code>N·E° = ${curPt.v >= 0 ? '+' : ''}${curPt.v.toFixed(2)} V</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'pourbaix_mn') {
        const pH = curVal;
        const e0Eff = 1.700 + (0.0592 / 3) * (-3.0);
        const slope = -(4 / 3) * 0.0592;
        const eVal = e0Eff + slope * pH;
        const isMatch = Math.abs(pH - 6.0) < 0.08;
        const mapX = (p) => 48 + (p / 10) * 164;
        const mapY = (e) => 166 - ((e - 0.75) / 1.00) * 98;
        const cx = mapX(pH);
        const cy = mapY(eVal);
        ui.valEl.textContent = `pH = ${pH.toFixed(1)} ⇒ E(MnO₄⁻/MnO₂) = ${eVal.toFixed(3)} V`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Nernst (n=3): E = E° + (0.0592÷3)·log([MnO₄⁻][H⁺]⁴)</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">Số hạng 10⁻³ M: (0.0592÷3)×(−3) = −0.0592 V</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Độ giảm theo pH = 6.00: −(4÷3)×0.0592×6 = −0.4736 V</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ Thế điện cực E = 1.700 − 0.5328 = 1.167 V!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Giản Đồ Pourbaix Cặp MnO₄⁻ / MnO₂(r)</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Độ dốc 4H⁺/3e⁻: −0.0789 V trên mỗi đơn vị pH</text>
          <polygon points="48,68 212,68 212,${mapY(e0Eff + slope * 10).toFixed(1)} 48,${mapY(e0Eff).toFixed(1)}" fill="#ede9fe" fill-opacity="0.7" />
          <polygon points="48,${mapY(e0Eff).toFixed(1)} 212,${mapY(e0Eff + slope * 10).toFixed(1)} 212,166 48,166" fill="#fef3c7" fill-opacity="0.65" />
          <line x1="48" y1="68" x2="48" y2="166" stroke="#64748b" stroke-width="1.4" />
          <line x1="48" y1="166" x2="214" y2="166" stroke="#64748b" stroke-width="1.4" />
          <line x1="48" y1="${mapY(e0Eff).toFixed(1)}" x2="212" y2="${mapY(e0Eff + slope * 10).toFixed(1)}" stroke="#7c3aed" stroke-width="2.2" />
          <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="166" stroke="#059669" stroke-width="1.3" stroke-dasharray="3,2" />
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="${isMatch ? '#059669' : '#dc2626'}" stroke="#0f172a" stroke-width="1.2" />
          <text x="126" y="184" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#6d28d9'}">Tại pH = ${pH.toFixed(2)} ⇒ E = ${eVal.toFixed(3)} V</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Trên ranh giới: MnO₄⁻ | Dưới: kết tủa MnO₂(r)</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Tách Thành Phần Phương Trình Nernst</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Thế chuẩn E°(MnO₄⁻/MnO₂) = +1.700 V</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#7c3aed">• Số hạng [MnO₄⁻] = 10⁻³ M: −0.0592 V</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#0284c7">• Số hạng pH (${pH.toFixed(2)}): ${(slope * pH).toFixed(4)} V</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Thế điện cực E = ${eVal.toFixed(4)} V</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Ở pH = ${pH.toFixed(2)} và [MnO₄⁻] = 10⁻³ M:</b> Thế khử của bán phản ứng <code>4H⁺ / 3e⁻</code> đạt <b>E = ${eVal.toFixed(3)} V</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'gibbs_helmholtz') {
        const dedt4 = curVal;
        const dedt = dedt4 * 1e-4;
        const dG = (-2 * 96485 * 1.0180) / 1000;
        const dS = 2 * 96485 * dedt;
        const tdS = (298.15 * dS) / 1000;
        const dH = dG + tdS;
        const isMatch = Math.abs(dedt4 + 4.0) < 0.08;
        ui.valEl.textContent = `∂E°/∂T = ${dedt4.toFixed(1)}×10⁻⁴ V/K ⇒ ΔH° = ${dH.toFixed(1)} kJ/mol`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">ΔrG° = −n·F·E° = −2 × 96485 × 1.0180 = −196.44 kJ/mol</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">ΔrS° = n·F·(∂E°/∂T)_P = −77.19 J/(mol·K)</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">T·ΔrS° = 298.15 × (−77.19 J/K) = −23.01 kJ/mol</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ ΔrH° = −196.44 − 23.01 = −219.5 kJ/mol!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Pin Chuẩn Thuận Nghịch Điều Nhiệt 298 K</text>
          <rect x="44" y="76" width="164" height="90" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5" />
          <rect x="66" y="64" width="18" height="84" rx="3" fill="#64748b" stroke="#334155" />
          <rect x="168" y="64" width="18" height="84" rx="3" fill="#d97706" stroke="#b45309" />
          <rect x="98" y="46" width="56" height="22" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.3" />
          <text x="126" y="61" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b45309">1.0180 V</text>
          <line x1="75" y1="64" x2="75" y2="57" stroke="#334155" stroke-width="1.5" />
          <line x1="75" y1="57" x2="98" y2="57" stroke="#334155" stroke-width="1.5" />
          <line x1="177" y1="64" x2="177" y2="57" stroke="#334155" stroke-width="1.5" />
          <line x1="154" y1="57" x2="177" y2="57" stroke="#334155" stroke-width="1.5" />
          <text x="126" y="122" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">n = 2 e⁻ | T = 298.15 K</text>
          <text x="126" y="184" text-anchor="middle" font-size="9.1" font-weight="850" fill="#7c3aed">ΔS° = ${dS.toFixed(2)} J/(mol·K)</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : 'var(--muted)'}">Gibbs–Helmholtz: ΔH° = ΔG° + T·ΔS°</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Kiểm Toán Năng Lượng Gibbs–Helmholtz</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="#0284c7">• Công điện hóa ΔrG° = ${dG.toFixed(2)} kJ/mol</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#7c3aed">• Hệ số ∂E°/∂T = ${dedt4.toFixed(2)} × 10⁻⁴ V/K</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#d97706">• Số hạng entropy T·ΔrS° = ${tdS.toFixed(2)} kJ/mol</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#dc2626'}">• Enthalpy phản ứng ΔrH° = ${dH.toFixed(2)} kJ/mol</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Với ∂E°/∂T = ${dedt4.toFixed(2)}×10⁻⁴ V/K:</b> Ta có <code>ΔrS° = ${dS.toFixed(2)} J/(mol·K)</code> và <code>ΔrH° = ${dH.toFixed(2)} kJ/mol</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        const tRaw = curVal;
        const tK = Math.abs(tRaw - 298) < 0.5 ? 298.15 : tRaw;
        const absDH = 285.8;
        const absDG = 285.8 - 48.7 * (tK / 298.15);
        const eff = (absDG / absDH) * 100;
        const eRev = (absDG * 1000) / (2 * 96485);
        const isMatch = Math.abs(tRaw - 298) < 0.5;
        const wWork = clamp((eff / 100) * 216, 40, 210);
        const wHeat = 216 - wWork;
        ui.valEl.textContent = `T = ${tK.toFixed(2)} K ⇒ η_max = ${eff.toFixed(1)}%`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Pin chuyển hóa trực tiếp |ΔG°| thành công điện</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">298.15 K: |ΔG°| = 237.1 và |ΔH°| = 285.8 kJ/mol</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Phần hao phí entropy bắt buộc: T|ΔS°| = 48.7 kJ/mol</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ η_max = (237.1 ÷ 285.8) × 100% = 82.96% ≈ 83.0%!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Pin Nhiên Liệu Màng Proton H₂–O₂ PEMFC</text>
          <rect x="38" y="64" width="52" height="92" rx="6" fill="#dbeafe" stroke="#0284c7" stroke-width="1.4" />
          <rect x="96" y="64" width="60" height="92" rx="4" fill="#dcfce7" stroke="#059669" stroke-width="1.5" />
          <rect x="162" y="64" width="52" height="92" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4" />
          <line x1="64" y1="64" x2="64" y2="48" stroke="#334155" stroke-width="1.5" />
          <line x1="64" y1="48" x2="188" y2="48" stroke="#334155" stroke-width="1.5" />
          <line x1="188" y1="48" x2="188" y2="64" stroke="#334155" stroke-width="1.5" />
          <circle cx="126" cy="48" r="7" fill="#f59e0b" stroke="#b45309" />
          <text x="64" y="114" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">H₂ (−)</text>
          <text x="126" y="114" text-anchor="middle" font-size="9.0" font-weight="850" fill="#047857">PEM H⁺</text>
          <text x="188" y="114" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b91c1c">O₂ (+)</text>
          <text x="126" y="182" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">E_thuận_nghịch = ${eRev.toFixed(3)} V / E_tn = 1.481 V</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Không bị giới hạn Carnot như động cơ nhiệt</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Phân Bổ Enthalpy |ΔH°| = 285.8 kJ/mol</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="#059669">• Công điện cực đại |ΔG| = ${absDG.toFixed(1)} kJ/mol</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#d97706">• Nhiệt tỏa entropy T|ΔS| = ${(absDH - absDG).toFixed(1)} kJ/mol</text>
          <rect x="258" y="84" width="${wWork.toFixed(1)}" height="12" rx="3" fill="#059669" />
          <rect x="${(258 + wWork).toFixed(1)}" y="84" width="${wHeat.toFixed(1)}" height="12" rx="3" fill="#f59e0b" />
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#0284c7'}">• Hiệu suất lý thuyết η_max = ${eff.toFixed(2)}%</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Tại T = ${tK.toFixed(2)} K:</b> Công điện cực đại <code>|ΔG| = ${absDG.toFixed(1)} kJ/mol</code> trên <code>285.8 kJ/mol</code> cho hiệu suất <b>${eff.toFixed(1)}%</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_410_frost_pourbaix = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xây dựng giản đồ Frost (<code>N·E°</code> theo số oxi hóa <code>N</code>) cho họ Mangan ở <code>pH = 0</code> từ các thế chuẩn kế tiếp <code>−1.18 V</code>, <code>+1.23 V</code>, <code>+2.26 V</code> và <code>+0.56 V</code>.',
    '👣 <b>Bước 1/4:</b> Khóa tính chất cộng tính của volt-đương lượng <code>N·E° = −ΔG° ÷ F</code>: mỗi bước nhảy số oxi hóa <code>ΔN</code> cộng thêm <code>ΔN × E°(cặp tương ứng)</code> (thế <code>E°</code> không được cộng trực tiếp!).',
    '🔎 <b>Bước 2/4:</b> Đi từ mốc <code>Mn(0) = 0.00 V</code>: tại <code>N = +2</code> (<code>Mn²⁺</code>) được <code>2 × (−1.18) = −2.36 V</code>; tại <code>N = +4</code> (<code>MnO₂</code>) được <code>−2.36 + 2 × 1.23 = +0.10 V</code>.',
    '⚖️ <b>Bước 3/4:</b> Tại <code>N = +6</code> (<code>MnO₄²⁻</code>), tung độ vọt lên <code>+0.10 + 2 × 2.26 = +4.62 V</code> (nằm lồi phía trên dây cung nối <code>+4</code> và <code>+7</code> nên tự phân hủy trong môi trường axit).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng nốt bước <code>1e⁻</code> cuối cho <code>MnO₄⁻ (N = +7)</code>: tung độ Frost bằng <b>+4.62 + 1 × 0.56 = +5.18 V</b>!'
  ];
  window.VIZ_REGISTRY.chem_410_frost_pourbaix = (el) => mount410(el, {
    mode: 'mn_frost',
    stagePreset: [1, 0, 2, 3, 4],
    slider: { label: 'Kéo qua từng nấc số oxi hóa của Mangan trên giản đồ Frost:', min: 0, max: 4, step: 1, init: 1, win: 4 },
    winBadge: 'N·E°(MnO₄⁻, N = +7) = −2.36 + 2.46 + 4.52 + 0.56 = +5.18 V',
    finalReadout: 'Cộng dồn volt-đương lượng qua <code>4</code> chặng từ <code>Mn(0)</code> đến <code>MnO₄⁻(+7)</code> thu được <code>N·E° = +5.18 V</code>.',
    banners: [
      'Bước 0: Kéo qua từng nấc số oxi hóa để dựng đường gấp khúc Frost của Mangan',
      'Bước 1: Áp dụng cộng tính volt-đương lượng Δ(N·E°) = ΔN × E°',
      'Bước 2: Xác định Mn²⁺ (−2.36 V) và MnO₂ (+0.10 V)',
      'Bước 3: Xác định đỉnh lồi không bền MnO₄²⁻ tại +4.62 V',
      'Bước 4: Chốt tung độ Frost của MnO₄⁻ (+7) = +5.18 V'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['410-2'] = {
    title: 'Sự Phụ Thuộc pH Trên Giản Đồ Pourbaix Của Cặp MnO₄⁻ / MnO₂(r) Ở 25 °C',
    guide: 'Kéo thanh trượt <code>pH</code> dọc theo đường biên Pourbaix có hệ số góc <code>−(4/3) × 0.0592 V/pH</code> để xác định thế khử thực tế tại <code>pH = 6.00</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét bán phản ứng <code>MnO₄⁻(aq) + 4H⁺(aq) + 3e⁻ ⇌ MnO₂(r) + 2H₂O(l)</code> có <code>E° = +1.700 V</code> ở <code>25 °C</code> với <code>[MnO₄⁻] = 1.00 × 10⁻³ M</code>.',
      '👣 <b>Bước 1/4:</b> Viết phương trình Nernst cho <code>n = 3</code> electron (chất rắn <code>MnO₂</code> và <code>H₂O(l)</code> có hoạt độ bằng <code>1</code>): <code>E = E° + (0.0592 ÷ 3) × log₁₀([MnO₄⁻] · [H⁺]⁴)</code>.',
      '🔎 <b>Bước 2/4:</b> Tách đóng góp của nồng độ <code>[MnO₄⁻] = 10⁻³ M</code>: <code>(0.0592 ÷ 3) × (−3.00) = −0.0592 V</code>.',
      '⚖️ <b>Bước 3/4:</b> Tách đóng góp của độ axit tại <code>pH = 6.00</code> (tức <code>log₁₀([H⁺]⁴) = −4 × pH = −24.00</code>): <code>(0.0592 ÷ 3) × (−24.00) = −0.4736 V</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thế điện cực của cặp <code>MnO₄⁻ / MnO₂(r)</code> tại <code>pH = 6.00</code> bằng <b>1.700 − 0.0592 − 0.4736 = 1.167 V</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['410-2'] = (el) => mount410(el, {
    mode: 'pourbaix_mn',
    stagePreset: [2.0, 0.0, 4.0, 8.5, 6.0],
    slider: { label: 'Kéo giá trị pH dung dịch trên giản đồ Pourbaix:', min: 0.0, max: 10.0, step: 0.5, init: 2.0, win: 6.0 },
    winBadge: 'Tại pH = 6.00, [MnO₄⁻] = 10⁻³ M ⇒ E = 1.167 V',
    finalReadout: 'Ở <code>pH = 6.00</code>, <code>E = 1.700 + (0.0592 ÷ 3) × (−3 − 24) = 1.700 − 0.5328 = 1.1672 V ≈ 1.167 V</code>.',
    banners: [
      'Bước 0: Kéo pH để quan sát thế khử của MnO₄⁻ giảm tuyến tính theo pH',
      'Bước 1: Lập phương trình Nernst với tỉ số 4H⁺ trên 3e⁻ trao đổi',
      'Bước 2: Tính số hạng nồng độ [MnO₄⁻] = 10⁻³ M bằng −0.0592 V',
      'Bước 3: Tính độ sụt thế tại pH = 6.00 bằng −8 × 0.0592 = −0.4736 V',
      'Bước 4: Chốt thế điện cực E = 1.167 V'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['410-3'] = {
    title: 'Phương Trình Gibbs–Helmholtz Điện Hóa Xác Định ΔrH° Từ Hệ Số Nhiệt Độ ∂E°/∂T',
    guide: 'Kéo thanh trượt hệ số nhiệt độ <code>(∂E°/∂T)_P</code> của pin chuẩn để tách riêng công điện hóa <code>ΔrG°</code> và nhiệt thuận nghịch <code>T·ΔrS°</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét pin điện hóa thuận nghịch trao đổi <code>n = 2</code> electron ở <code>T = 298.15 K</code> có <code>E° = 1.0180 V</code> và hệ số nhiệt độ <code>(∂E°/∂T)_P = −4.00 × 10⁻⁴ V/K</code>.',
      '👣 <b>Bước 1/4:</b> Tính biến thiên năng lượng tự do Gibbs chuẩn từ sức điện động: <code>ΔrG° = −n·F·E° = −2 × 96485 × 1.0180 = −196443 J/mol = −196.44 kJ/mol</code>.',
      '🔎 <b>Bước 2/4:</b> Tính biến thiên entropy chuẩn từ đạo hàm theo nhiệt độ: <code>ΔrS° = n·F·(∂E°/∂T)_P = 2 × 96485 × (−4.00 × 10⁻⁴) = −77.188 J/(mol·K)</code>.',
      '⚖️ <b>Bước 3/4:</b> Suy ra lượng nhiệt trao đổi thuận nghịch đẳng nhiệt ở <code>298.15 K</code>: <code>T·ΔrS° = 298.15 × (−77.188) = −23014 J/mol = −23.01 kJ/mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Theo hệ thức Gibbs–Helmholtz <code>ΔrH° = ΔrG° + T·ΔrS°</code>, biến thiên enthalpy chuẩn bằng <b>−196.44 − 23.01 = −219.5 kJ/mol</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['410-3'] = (el) => mount410(el, {
    mode: 'gibbs_helmholtz',
    stagePreset: [-1.5, 0.0, -2.5, -5.5, -4.0],
    slider: { label: 'Kéo hệ số nhiệt độ (∂E°/∂T)_P (× 10⁻⁴ V/K):', min: -6.0, max: 2.0, step: 0.5, init: -1.5, win: -4.0 },
    winBadge: 'ΔrH° = −196.44 − 23.01 = −219.5 kJ/mol',
    finalReadout: 'Kết hợp <code>ΔrG° = −196.44 kJ/mol</code> và <code>T·ΔrS° = −23.01 kJ/mol</code> thu được <code>ΔrH° = −219.46 ≈ −219.5 kJ/mol</code>.',
    banners: [
      'Bước 0: Kéo hệ số ∂E°/∂T để khảo sát đóng góp entropy T·ΔrS° vào ΔrH°',
      'Bước 1: Tính ΔrG° = −n·F·E° = −196.44 kJ/mol',
      'Bước 2: Tính ΔrS° = n·F·(∂E°/∂T)_P = −77.19 J/(mol·K)',
      'Bước 3: Nhân T = 298.15 K được T·ΔrS° = −23.01 kJ/mol',
      'Bước 4: Chốt enthalpy phản ứng ΔrH° = −219.5 kJ/mol'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['410-4'] = {
    title: 'Hiệu Suất Nhiệt Động Cực Đại Lý Thuyết η_max Của Pin Nhiên Liệu H₂–O₂ PEMFC',
    guide: 'Kéo thanh trượt nhiệt độ vận hành <code>T</code> về chuẩn <code>298.15 K</code> để đối chiếu công điện cực đại <code>|ΔG°|</code> với tổng nhiệt đốt cháy <code>|ΔH°|</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét pin nhiên liệu màng trao đổi proton <code>H₂(k) + ½O₂(k) ⟶ H₂O(l)</code> ở <code>298.15 K</code> có <code>ΔfH° = −285.8 kJ/mol</code> và <code>ΔfG° = −237.1 kJ/mol</code>.',
      '👣 <b>Bước 1/4:</b> Khác với động cơ đốt trong bị khóa bởi hiệu suất Carnot, pin nhiên liệu biến đổi trực tiếp năng lượng tự do Gibbs thành công điện cực đại <code>W_điện,max = |ΔG°|</code>.',
      '🔎 <b>Bước 2/4:</b> Tổng năng lượng hóa học giải phóng của nhiên liệu bằng độ lớn enthalpy đốt cháy <code>|ΔH°| = 285.8 kJ/mol</code> (ứng với thế trung hòa nhiệt <code>1.481 V</code>).',
      '⚖️ <b>Bước 3/4:</b> Do phản ứng làm giảm số mol khí (<code>ΔS° = −163.3 J/(mol·K)</code>), phần <code>T|ΔS°| = 48.7 kJ/mol</code> bắt buộc tỏa ra dưới dạng nhiệt thuận nghịch.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hiệu suất nhiệt động cực đại lý thuyết ở <code>298.15 K</code> bằng <b>η_max = (237.1 ÷ 285.8) × 100% = 83.0%</b> (<code>82.96%</code>)!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['410-4'] = (el) => mount410(el, {
    mode: 'pemfc_eff',
    stagePreset: [448, 398, 348, 498, 298],
    slider: { label: 'Kéo nhiệt độ vận hành T (K) để so sánh hiệu suất η_max:', min: 298, max: 548, step: 25, init: 448, win: 298 },
    winBadge: 'η_max(298.15 K) = 237.1 ÷ 285.8 × 100% = 83.0%',
    finalReadout: 'Tại <code>298.15 K</code>, <code>η_max = (|ΔG°| ÷ |ΔH°|) × 100% = (237.1 ÷ 285.8) × 100% = 82.96% ≈ 83.0%</code>.',
    banners: [
      'Bước 0: Kéo nhiệt độ T để quan sát tỉ phần công điện |ΔG| trên |ΔH|',
      'Bước 1: Xác định công điện thuận nghịch cực đại W_max = |ΔG°|',
      'Bước 2: Đối chiếu |ΔG°| = 237.1 kJ/mol với |ΔH°| = 285.8 kJ/mol ở 298.15 K',
      'Bước 3: Nhận diện phần nhiệt tỏa entropy bắt buộc T|ΔS°| = 48.7 kJ/mol',
      'Bước 4: Chốt hiệu suất nhiệt động cực đại η_max = 83.0%'
    ]
  });

  /* ========================================================================
     ENGINE 411: EDTA CONDITIONAL K', DUAL-pH Mg²⁺, R–SO₃H & KCN/HCHO MASKING
     ======================================================================== */
  function mount411(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'edta_cond_k') {
        const pH = curVal;
        const isMatch = Math.abs(pH - 10.0) < 0.08;
        const alphaY = isMatch
          ? 0.355
          : 1 / (1 + Math.pow(10, 10.26 - pH) + Math.pow(10, 16.42 - 2 * pH) + Math.pow(10, 19.09 - 3 * pH) + Math.pow(10, 21.09 - 4 * pH));
        const logAlpha = isMatch ? -0.45 : Math.log10(alphaY);
        const logKp = 10.69 + logAlpha;
        const wBar = clamp(((logKp - 2.0) / 9.5) * 216, 12, 216);
        const xMin8 = 258 + ((8.0 - 2.0) / 9.5) * 216;
        ui.valEl.textContent = `pH = ${pH.toFixed(1)} ⇒ log K'(CaY²⁻) = ${logKp.toFixed(2)}`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Định nghĩa: K' = K_CaY × α(Y⁴⁻) (bỏ qua phụ Ca²⁺)</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">Lấy logarit cơ số 10: log K' = log K_CaY + log α(Y⁴⁻)</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Tại pH = 10.0: α(Y⁴⁻) = 0.355 ⇒ log α = −0.45</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ log K'(CaY²⁻) = 10.69 − 0.45 = 10.24 (≫ 8.0)!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Lồng Phức Bát Diện Càng Cua [CaY]²⁻</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Phối tử 6 càng Y⁴⁻ (2N + 4O⁻): log K = 10.69</text>
          <circle cx="126" cy="116" r="44" fill="none" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="5,3" />
          <line x1="126" y1="116" x2="90" y2="92" stroke="#0d9488" stroke-width="1.6" />
          <line x1="126" y1="116" x2="162" y2="92" stroke="#0d9488" stroke-width="1.6" />
          <line x1="126" y1="116" x2="86" y2="136" stroke="#dc2626" stroke-width="1.6" />
          <line x1="126" y1="116" x2="166" y2="136" stroke="#dc2626" stroke-width="1.6" />
          <line x1="126" y1="116" x2="126" y2="74" stroke="#dc2626" stroke-width="1.6" />
          <line x1="126" y1="116" x2="126" y2="158" stroke="#dc2626" stroke-width="1.6" />
          <circle cx="90" cy="92" r="5" fill="#0d9488" /><circle cx="162" cy="92" r="5" fill="#0d9488" />
          <circle cx="86" cy="136" r="5" fill="#dc2626" /><circle cx="166" cy="136" r="5" fill="#dc2626" />
          <circle cx="126" cy="74" r="5" fill="#dc2626" /><circle cx="126" cy="158" r="5" fill="#dc2626" />
          <circle cx="126" cy="116" r="14" fill="#dbeafe" stroke="#0284c7" stroke-width="1.8" />
          <text x="126" y="120" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">Ca²⁺</text>
          <text x="126" y="184" text-anchor="middle" font-size="9.1" font-weight="850" fill="${logKp >= 8 ? '#059669' : '#dc2626'}">α(Y⁴⁻) = ${(alphaY * 100).toFixed(1)}% ở pH = ${pH.toFixed(1)}</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Ngưỡng chuẩn độ định lượng: log K' ≥ 8.0</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Hằng Số Bền Điều Kiện Theo pH Đệm</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Hằng số bền nhiệt động: log K = 10.69</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#0284c7">• Hệ số proton hóa: log α(Y⁴⁻) = ${logAlpha.toFixed(2)}</text>
          <rect x="258" y="84" width="216" height="11" rx="4" fill="#e2e8f0" />
          <rect x="258" y="84" width="${wBar.toFixed(1)}" height="11" rx="4" fill="${logKp >= 8 ? '#059669' : '#d97706'}" />
          <line x1="${xMin8.toFixed(1)}" y1="80" x2="${xMin8.toFixed(1)}" y2="99" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3,2" />
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#7c3aed'}">• log K'(CaY²⁻) = ${logKp.toFixed(2)} (${logKp >= 8 ? 'Đạt chuẩn' : 'Bước nhảy yếu'})</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Ở pH = ${pH.toFixed(1)}:</b> Phân số <code>Y⁴⁻</code> tự do đạt <code>${(alphaY * 100).toFixed(2)}%</code> (<code>log α = ${logAlpha.toFixed(2)}</code>), cho <b>log K' = ${logKp.toFixed(2)}</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'dual_ph_mg') {
        const v1 = curVal;
        const v2 = 15.0;
        const dV = Math.max(0, v1 - v2);
        const mmolMg = dV * 0.0100;
        const mgPerL = (mmolMg * 24.0) / 0.1000;
        const isMatch = Math.abs(v1 - 24.0) < 0.2;
        ui.valEl.textContent = `V₁(pH 10) = ${v1.toFixed(1)} mL ⇒ ΔV = ${dV.toFixed(1)} mL, Mg²⁺ = ${mgPerL.toFixed(1)} mg/L`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">pH = 10.0 (EBT): chuẩn độ tổng Ca²⁺ + Mg²⁺ (24.00 mL)</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">pH 12.5 (Murexit): Mg(OH)₂↓, riêng Ca²⁺ = 15.0 mL</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">ΔV(Mg²⁺) = 9.00 mL ⇒ n(Mg²⁺) = 0.0900 mmol / 0.100 L</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ Hàm lượng Mg²⁺ = 0.900 × 24.0 = 21.6 mg/L!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Chuẩn Độ Complexon Kép 100 mL Nước</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Dung dịch chuẩn EDTA 0.0100 M trên 2 mẫu 100 mL</text>
          <polygon points="56,70 86,70 98,154 44,154" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5" />
          <polygon points="154,70 184,70 196,154 142,154" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5" />
          <rect x="146" y="138" width="46" height="14" rx="3" fill="#f8fafc" stroke="#94a3b8" />
          <text x="71" y="174" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">pH 10: ${v1.toFixed(1)} mL</text>
          <text x="171" y="174" text-anchor="middle" font-size="9.0" font-weight="850" fill="#6d28d9">pH 12.5: 15.0 mL</text>
          <text x="126" y="202" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">Hiệu thể tích riêng Mg²⁺: ΔV = ${dV.toFixed(2)} mL</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Tách Riêng Hàm Lượng Mg²⁺ Khỏi Ca²⁺</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="#0284c7">• Tổng (Ca²⁺ + Mg²⁺): ${(v1 * 0.01).toFixed(3)} mmol</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#7c3aed">• Riêng Ca²⁺ (Mg²⁺ đã tủa): 0.150 mmol</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#0d9488">• Số mol Mg²⁺ trong 100 mL: ${mmolMg.toFixed(3)} mmol</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Nồng độ khối lượng Mg²⁺ = ${mgPerL.toFixed(1)} mg/L</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Giả thiết V₁(pH 10) = ${v1.toFixed(1)} mL:</b> Trừ <code>15.0 mL</code> của <code>Ca²⁺</code> còn <code>ΔV = ${dV.toFixed(1)} mL</code>, ứng với <b>${mgPerL.toFixed(1)} mg/L Mg²⁺</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'ion_exchange') {
        const vNaOH = curVal;
        const mmolH = vNaOH * 0.250;
        const mmolNa = 50.0 * 0.080;
        const mmol2Ca = Math.max(0, mmolH - mmolNa);
        const cCa = (mmol2Ca / 2) / 50.0;
        const isMatch = Math.abs(vNaOH - 28.0) < 0.2;
        ui.valEl.textContent = `V(NaOH 0.250 M) = ${vNaOH.toFixed(1)} mL ⇒ C(CaCl₂) = ${cCa.toFixed(3)} M`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Bảo toàn điện tích: n(H⁺) = n(Na⁺) + 2·n(Ca²⁺)</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">n(H⁺) = 28.0×0.250 = 7.00 mmol; n(Na⁺) = 4.00</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">2·n(Ca²⁺) = 7.00 − 4.00 = 3.00 ⇒ n(Ca²⁺) = 1.50 mmol</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ C_M(CaCl₂) = 1.50 mmol ÷ 50.00 mL = 0.030 M!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Cột Nhựa Cationit Mạnh R–SO₃H</text>
          <text x="126" y="50" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0369a1">Nạp 50.0 mL: NaCl 0.080 M + CaCl₂</text>
          <rect x="98" y="58" width="56" height="92" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6" />
          <circle cx="112" cy="76" r="6" fill="#f59e0b" /><circle cx="126" cy="76" r="6" fill="#f59e0b" /><circle cx="140" cy="76" r="6" fill="#f59e0b" />
          <circle cx="112" cy="96" r="6" fill="#d97706" /><circle cx="126" cy="96" r="6" fill="#d97706" /><circle cx="140" cy="96" r="6" fill="#d97706" />
          <circle cx="112" cy="116" r="6" fill="#f59e0b" /><circle cx="126" cy="116" r="6" fill="#f59e0b" /><circle cx="140" cy="116" r="6" fill="#f59e0b" />
          <circle cx="112" cy="136" r="6" fill="#d97706" /><circle cx="126" cy="136" r="6" fill="#d97706" /><circle cx="140" cy="136" r="6" fill="#d97706" />
          <rect x="121" y="150" width="10" height="16" fill="#cbd5e1" stroke="#64748b" />
          <text x="126" y="182" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b45309">Dịch rửa giải: ${mmolH.toFixed(2)} mmol HCl</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : 'var(--muted)'}">Ca²⁺ hóa trị II trao đổi đúng 2 proton H⁺</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Kiểm Toán Đương Lượng Proton Rửa Giải</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Tổng H⁺ chuẩn độ bằng NaOH: ${mmolH.toFixed(2)} mmol</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#0284c7">• Phần H⁺ do NaCl (50×0.080): 4.00 mmol</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#7c3aed">• Phần H⁺ do CaCl₂ (2·n_Ca): ${mmol2Ca.toFixed(2)} mmol</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Nồng độ CaCl₂ = ${cCa.toFixed(3)} M</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Với ${vNaOH.toFixed(1)} mL NaOH 0.250 M:</b> Thu được <code>${mmolH.toFixed(2)} mmol H⁺</code>; trừ <code>4.00 mmol</code> từ <code>NaCl</code> rồi chia <code>2</code> cho <b>C(CaCl₂) = ${cCa.toFixed(3)} M</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        const vZn = curVal;
        const vTot = 40.0;
        const vMg = 12.0;
        const vNi = Math.max(0, vTot - vMg - vZn);
        const cNi = (vNi * 0.0200) / 25.0;
        const isMatch = Math.abs(vZn - 18.0) < 0.2;
        const wMg = (vMg / 40) * 180;
        const wZn = (vZn / 40) * 180;
        const wNi = (vNi / 40) * 180;
        ui.valEl.textContent = `V₃(Zn²⁺) = ${vZn.toFixed(1)} mL ⇒ V(Ni²⁺) = ${vNi.toFixed(1)} mL, C(Ni²⁺) = ${cNi.toFixed(4)} M`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Bước che KCN: khóa Ni²⁺ và Zn²⁺ ⇒ V(Mg²⁺) = 12.00 mL</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">Giải che HCHO chỉ mở [Zn(CN)₄]²⁻ ⇒ V(Zn²⁺) = 18.00 mL</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">Hiệu số V(Ni²⁺) = 40.0 − 12.0 − 18.0 = 10.00 mL</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ C(Ni²⁺) = (10.00 × 0.0200) ÷ 25.00 = 0.0080 M!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Phân Tách 40.0 mL EDTA Bằng KCN/HCHO</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Mẫu 25.00 mL hợp kim + EDTA 0.0200 M</text>
          <rect x="36" y="72" width="${wMg.toFixed(1)}" height="28" rx="3" fill="#0284c7" />
          <rect x="${(36 + wMg).toFixed(1)}" y="72" width="${wZn.toFixed(1)}" height="28" rx="3" fill="#d97706" />
          <rect x="${(36 + wMg + wZn).toFixed(1)}" y="72" width="${wNi.toFixed(1)}" height="28" rx="3" fill="#059669" />
          <rect x="36" y="112" width="180" height="44" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="126" y="129" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">Mg: 12.0 | Zn: ${vZn.toFixed(1)} | Ni: ${vNi.toFixed(1)} mL</text>
          <text x="126" y="148" text-anchor="middle" font-size="9.0" font-weight="750" fill="#047857">[Ni(CN)₄]²⁻ bền, không bị HCHO phá</text>
          <text x="126" y="182" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#7c3aed'}">n(Ni²⁺) = ${(vNi * 0.02).toFixed(3)} mmol / 25.0 mL</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">HCHO + CN⁻ ⟶ xianohidrin giải phóng Zn²⁺</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Sổ Cái Giải Phẫu 3 Phép Chuẩn Độ</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Mẻ 1 (Tổng 3 cation): V₁ = 40.00 mL</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#0284c7">• Mẻ 2 (+KCN dư, riêng Mg²⁺): V₂ = 12.00 mL</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#d97706">• Mẻ 3 (+HCHO, riêng Zn²⁺): V₃ = ${vZn.toFixed(2)} mL</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#7c3aed'}">• Nồng độ Ni²⁺ = ${cNi.toFixed(4)} M</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Nếu V₃(Zn²⁺) = ${vZn.toFixed(1)} mL:</b> Phần thể tích EDTA của riêng <code>Ni²⁺</code> là <code>${vNi.toFixed(1)} mL</code>, cho <b>C(Ni²⁺) = ${cNi.toFixed(4)} M</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_411_edta_ionex = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét phản ứng tạo phức càng cua <code>1 : 1</code> giữa <code>Ca²⁺</code> và EDTA có hằng số bền nhiệt động <code>log₁₀ K_CaY = 10.69</code> trong dung dịch đệm <code>pH = 10.0</code>.',
    '👣 <b>Bước 1/4:</b> Trong nước, EDTA chưa tạo phức phân bố ở nhiều dạng proton hóa (<code>H₄Y..Y⁴⁻</code>), nên hằng số bền điều kiện là <code>K\'_CaY = K_CaY × α(Y⁴⁻)</code>.',
    '🔎 <b>Bước 2/4:</b> Chuyển sang thang logarit thập phân để cộng đại số: <code>log₁₀ K\'_CaY = log₁₀ K_CaY + log₁₀ α(Y⁴⁻)</code>.',
    '⚖️ <b>Bước 3/4:</b> Tại <code>pH = 10.0</code>, hệ số phân số nồng độ <code>α(Y⁴⁻) = 0.355</code> cho <code>log₁₀ α(Y⁴⁻) = −0.45</code> (làm giảm nhẹ hằng số bền hiệu dụng).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giá trị logarit hằng số bền điều kiện tại <code>pH = 10.0</code> bằng <b>10.69 − 0.45 = 10.24</b> (vượt xa ngưỡng chuẩn độ định lượng <code>log K\' ≥ 8</code>)!'
  ];
  window.VIZ_REGISTRY.chem_411_edta_ionex = (el) => mount411(el, {
    mode: 'edta_cond_k',
    stagePreset: [7.0, 5.5, 8.5, 11.5, 10.0],
    slider: { label: 'Kéo pH dung dịch đệm để khảo sát log K\'(CaY²⁻):', min: 5.0, max: 12.0, step: 0.5, init: 7.0, win: 10.0 },
    winBadge: 'log K\'(CaY²⁻, pH 10) = 10.69 − 0.45 = 10.24',
    finalReadout: 'Tại <code>pH = 10.0</code>, <code>α(Y⁴⁻) = 0.355</code> (<code>log α = −0.45</code>) cho <code>log₁₀ K\'_CaY = 10.69 − 0.45 = 10.24</code>.',
    banners: [
      'Bước 0: Kéo pH đệm để xem log K\'(CaY²⁻) vượt qua vạch chuẩn độ 8.0',
      'Bước 1: Thiết lập hằng số bền điều kiện K\' = K_CaY × α(Y⁴⁻)',
      'Bước 2: Lấy logarit cơ số 10: log K\' = log K_CaY + log α(Y⁴⁻)',
      'Bước 3: Thay log K_CaY = 10.69 và log α(Y⁴⁻) = −0.45 ở pH = 10.0',
      'Bước 4: Chốt hằng số bền điều kiện log K\' = 10.24'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['411-2'] = {
    title: 'Chuẩn Độ Complexon Kép Ở pH = 10 Và pH = 12.5 Xác Định Riêng Nồng Độ Mg²⁺ (mg/L)',
    guide: 'Kéo thanh trượt thể tích <code>V₁(EDTA)</code> tiêu tốn ở <code>pH = 10.0</code> để đối chiếu hiệu thể tích với phép chuẩn độ che kết tủa <code>Mg(OH)₂↓</code> ở <code>pH = 12.5</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Phân tích hai mẫu <code>100.0 mL</code> nước khoáng bằng dung dịch chuẩn <code>EDTA 0.0100 M</code> tại hai mức <code>pH = 10.0</code> (EBT) và <code>pH = 12.5</code> (Murexit).',
      '👣 <b>Bước 1/4:</b> Ở <code>pH = 10.0</code>, cả <code>Ca²⁺</code> và <code>Mg²⁺</code> đều tạo phức định lượng tỉ lệ <code>1 : 1</code> với EDTA, tiêu tốn tổng cộng <code>V₁ = 24.00 mL</code>.',
      '🔎 <b>Bước 2/4:</b> Ở <code>pH = 12.5</code>, toàn bộ <code>Mg²⁺</code> đã kết tủa thành <code>Mg(OH)₂↓</code> không phản ứng với EDTA, nên <code>V₂ = 15.00 mL</code> chỉ đo riêng lượng <code>Ca²⁺</code>.',
      '⚖️ <b>Bước 3/4:</b> Hiệu thể tích <code>ΔV = 24.00 − 15.00 = 9.00 mL</code> cho <code>n(Mg²⁺) = 9.00 × 0.0100 = 0.0900 mmol</code> trong <code>0.1000 L</code> mẫu (tức <code>0.900 mmol/L</code>).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhân với khối lượng mol <code>M(Mg) = 24.0 g/mol</code>, hàm lượng <code>Mg²⁺</code> trong nước khoáng đạt <b>0.900 × 24.0 = 21.6 mg/L</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['411-2'] = (el) => mount411(el, {
    mode: 'dual_ph_mg',
    stagePreset: [19.0, 21.0, 26.0, 22.0, 24.0],
    slider: { label: 'Kéo thể tích V₁(EDTA ở pH 10, mL) trên buret tổng:', min: 17.0, max: 28.0, step: 1.0, init: 19.0, win: 24.0 },
    winBadge: 'ΔV = 9.00 mL ⇒ 0.900 mmol/L × 24.0 = 21.6 mg/L Mg²⁺',
    finalReadout: 'Hiệu <code>24.00 − 15.00 = 9.00 mL EDTA 0.0100 M</code> trên <code>100.0 mL</code> nước ứng với <code>21.6 mg/L Mg²⁺</code>.',
    banners: [
      'Bước 0: Kéo thể tích buret pH 10 để tách riêng phần EDTA của Mg²⁺',
      'Bước 1: Ghi nhận ở pH 10 (chỉ thị EBT) chuẩn độ tổng Ca²⁺ + Mg²⁺ = 24.00 mL',
      'Bước 2: Ghi nhận ở pH 12.5 (Mg(OH)₂ kết tủa) chuẩn độ riêng Ca²⁺ = 15.00 mL',
      'Bước 3: Trừ thể tích ΔV = 9.00 mL ⇒ 0.0900 mmol Mg²⁺ trong 0.100 L',
      'Bước 4: Chốt hàm lượng Mg²⁺ = 21.6 mg/L'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['411-3'] = {
    title: 'Phân Tích Hỗn Hợp NaCl + CaCl₂ Qua Cột Nhựa Trao Đổi Cation Mạnh R–SO₃H',
    guide: 'Kéo thanh trượt thể tích <code>NaOH 0.250 M</code> trung hòa dịch rửa giải để kiểm toán bảo toàn điện tích trao đổi ion (<code>1 Ca²⁺ ⟷ 2 H⁺</code>).',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nạp <code>50.00 mL</code> dung dịch hỗn hợp <code>NaCl 0.080 M</code> và <code>CaCl₂</code> qua cột nhựa cationit axit mạnh <code>R–SO₃H</code> lấy dư rồi rửa sạch bằng nước cất.',
      '👣 <b>Bước 1/4:</b> Trên hạt nhựa <code>R–SO₃H</code>, mỗi <code>Na⁺</code> đẩy ra <code>1 H⁺</code> còn mỗi <code>Ca²⁺</code> đẩy ra đúng <code>2 H⁺</code> ⇒ bảo toàn điện tích: <code>n(H⁺) = n(Na⁺) + 2·n(Ca²⁺)</code>.',
      '🔎 <b>Bước 2/4:</b> Lượng <code>H⁺</code> trong dịch rửa giải bằng <code>n(NaOH) = 28.00 × 0.250 = 7.00 mmol</code>; lượng <code>Na⁺</code> đã biết là <code>50.00 × 0.080 = 4.00 mmol</code>.',
      '⚖️ <b>Bước 3/4:</b> Suy ra đương lượng proton do <code>Ca²⁺</code> giải phóng: <code>2·n(Ca²⁺) = 7.00 − 4.00 = 3.00 mmol</code> ⇒ <code>n(CaCl₂) = 1.50 mmol</code> (tránh bẫy quên chia <code>2</code>!).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nồng độ mol của <code>CaCl₂</code> trong <code>50.00 mL</code> dung dịch mẫu ban đầu bằng <b>1.50 ÷ 50.00 = 0.030 M</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['411-3'] = (el) => mount411(el, {
    mode: 'ion_exchange',
    stagePreset: [20.0, 22.0, 24.0, 32.0, 28.0],
    slider: { label: 'Kéo thể tích NaOH 0.250 M chuẩn độ nước rửa giải (mL):', min: 18.0, max: 34.0, step: 2.0, init: 20.0, win: 28.0 },
    winBadge: '2·n(Ca²⁺) = 7.00 − 4.00 = 3.00 mmol ⇒ C(CaCl₂) = 0.030 M',
    finalReadout: '<code>7.00 mmol H⁺</code> trừ <code>4.00 mmol</code> từ <code>NaCl</code> còn <code>3.00 mmol H⁺</code> ứng với <code>1.50 mmol CaCl₂</code> trong <code>50.00 mL</code> (<code>0.030 M</code>).',
    banners: [
      'Bước 0: Kéo thể tích NaOH trung hòa lượng H⁺ thoát ra từ cột R–SO₃H',
      'Bước 1: Áp dụng bảo toàn điện tích trao đổi: n(H⁺) = n(Na⁺) + 2·n(Ca²⁺)',
      'Bước 2: Tính tổng n(H⁺) = 7.00 mmol và trừ phần n(Na⁺) = 4.00 mmol',
      'Bước 3: Chia đôi 3.00 mmol H⁺ còn lại được n(Ca²⁺) = 1.50 mmol',
      'Bước 4: Chốt nồng độ CaCl₂ = 0.030 M'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['411-4'] = {
    title: 'Chiến Lược Che Phức KCN & Giải Che Chọn Lọc HCHO Cho Ba Ion Ni²⁺–Zn²⁺–Mg²⁺',
    guide: 'Kéo thanh trượt thể tích <code>V₃(EDTA)</code> sau bước giải che bằng <code>HCHO</code> để tách bạch đóng góp của từng cation kim loại trong <code>40.00 mL EDTA</code> tổng.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét mẫu <code>25.00 mL</code> dung dịch chứa ba cation <code>Ni²⁺, Zn²⁺, Mg²⁺</code> được phân tích bằng dung dịch chuẩn <code>EDTA 0.0200 M</code> ở <code>pH = 10</code>.',
      '👣 <b>Bước 1/4:</b> Chuẩn độ tổng ba ion tiêu tốn <code>V₁ = 40.00 mL</code>; khi thêm <code>KCN</code> dư thì cả <code>Ni²⁺</code> và <code>Zn²⁺</code> bị khóa thành phức xianua bền, nên <code>V₂ = 12.00 mL</code> đo riêng <code>Mg²⁺</code>.',
      '🔎 <b>Bước 2/4:</b> Thêm tiếp <code>HCHO</code> sẽ phản ứng chọn lọc với phức <code>[Zn(CN)₄]²⁻</code> để giải phóng tự do riêng <code>Zn²⁺</code> (trong khi <code>[Ni(CN)₄]²⁻</code> quá bền không bị phá), tiêu tốn tiếp <code>V₃ = 18.00 mL</code>.',
      '⚖️ <b>Bước 3/4:</b> Thể tích EDTA ứng với riêng <code>Ni²⁺</code> bằng phần còn lại: <code>V(Ni²⁺) = 40.00 − 12.00 − 18.00 = 10.00 mL</code> ⇒ <code>n(Ni²⁺) = 10.00 × 0.0200 = 0.200 mmol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nồng độ mol của ion <code>Ni²⁺</code> trong <code>25.00 mL</code> mẫu ban đầu bằng <b>0.200 ÷ 25.00 = 0.0080 M</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['411-4'] = (el) => mount411(el, {
    mode: 'kcn_masking',
    stagePreset: [22.0, 20.0, 14.0, 16.0, 18.0],
    slider: { label: 'Kéo thể tích V₃(EDTA sau giải che HCHO cho Zn²⁺, mL):', min: 10.0, max: 24.0, step: 2.0, init: 22.0, win: 18.0 },
    winBadge: 'V(Ni²⁺) = 40.0 − 12.0 − 18.0 = 10.0 mL ⇒ C(Ni²⁺) = 0.0080 M',
    finalReadout: 'Trừ <code>12.00 mL (Mg²⁺)</code> và <code>18.00 mL (Zn²⁺)</code> khỏi <code>40.00 mL</code> được <code>10.00 mL EDTA</code> cho <code>Ni²⁺</code> ⇒ <code>0.0080 M</code>.',
    banners: [
      'Bước 0: Kéo thể tích V₃(Zn²⁺) để quan sát thanh phân tách 40.00 mL EDTA',
      'Bước 1: Dùng KCN che khóa Ni²⁺ và Zn²⁺, xác định riêng V(Mg²⁺) = 12.00 mL',
      'Bước 2: Dùng HCHO giải che chọn lọc phức kẽm, xác định V(Zn²⁺) = 18.00 mL',
      'Bước 3: Suy ra V(Ni²⁺) = 10.00 mL ⇒ n(Ni²⁺) = 0.200 mmol trong 25.00 mL',
      'Bước 4: Chốt nồng độ ion Ni²⁺ = 0.0080 M'
    ]
  });

  /* ========================================================================
     ENGINE 412: L-LYSINE pI, ZEREWITINOFF CH₃MgI, LIMONENE+4Ag & BAEYER–VILLIGER
     ======================================================================== */
  function mount412(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'lysine_pi') {
        const pH = curVal;
        const d = 1 + Math.pow(10, pH - 2.18) + Math.pow(10, 2 * pH - 11.13) + Math.pow(10, 3 * pH - 21.66);
        const a2p = 1 / d;
        const a1p = Math.pow(10, pH - 2.18) / d;
        const a0 = Math.pow(10, 2 * pH - 11.13) / d;
        const a1m = Math.pow(10, 3 * pH - 21.66) / d;
        const zAvg = 2 * a2p + a1p - a1m;
        const isMatch = Math.abs(pH - 9.74) < 0.03;
        const xSpot = clamp(126 + zAvg * 36, 52, 200);
        ui.valEl.textContent = `pH = ${pH.toFixed(2)} ⇒ Điện tích trung bình z = ${zAvg >= 0 ? '+' : ''}${zAvg.toFixed(2)}`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Chuỗi điện tích: +2 (2.18) +1 (8.95) 0 (10.53) −1</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">Dạng trung hòa HLys± nằm giữa pKa₂ và pKa₃</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#dc2626">Tránh bẫy cộng cả pKa₁ = 2.18 của nhóm –COOH!</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ pI(L-Lysine) = (8.95 + 10.53) ÷ 2 = 9.74!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Buồng Điện Di Giấy L-Lysine Theo pH</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">pKa₁ = 2.18 | pKa₂ = 8.95 | pKa₃ = 10.53</text>
          <rect x="34" y="68" width="184" height="44" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.4" />
          <rect x="34" y="68" width="16" height="44" rx="4" fill="#fee2e2" stroke="#dc2626" />
          <rect x="202" y="68" width="16" height="44" rx="4" fill="#dbeafe" stroke="#0284c7" />
          <line x1="126" y1="68" x2="126" y2="112" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2" />
          <circle cx="${xSpot.toFixed(1)}" cy="90" r="8" fill="${isMatch ? '#059669' : '#7c3aed'}" stroke="#0f172a" stroke-width="1.2" />
          <rect x="34" y="128" width="42" height="26" rx="4" fill="#e0f2fe" stroke="#0284c7" />
          <rect x="81" y="128" width="42" height="26" rx="4" fill="#ede9fe" stroke="#7c3aed" />
          <rect x="128" y="128" width="42" height="26" rx="4" fill="#dcfce7" stroke="#059669" />
          <rect x="175" y="128" width="42" height="26" rx="4" fill="#fef3c7" stroke="#d97706" />
          <text x="55" y="145" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">+2</text>
          <text x="102" y="145" text-anchor="middle" font-size="9.0" font-weight="850" fill="#6d28d9">+1</text>
          <text x="149" y="145" text-anchor="middle" font-size="9.0" font-weight="850" fill="#047857">0 (pI)</text>
          <text x="196" y="145" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b45309">−1</text>
          <text x="126" y="180" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#7c3aed'}">Trái (+) Anot ⟵ Vạch gốc ⟶ Phải (−) Catot</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Tại pH = pI: z = 0.00, vết đứng yên ở vạch gốc</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Phân Bố Các Dạng Ion Của L-Lysine</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="#0284c7">• Dạng dương (+2 và +1): ${((a2p + a1p) * 100).toFixed(1)}%</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#059669">• Dạng lưỡng cực HLys± (z = 0): ${(a0 * 100).toFixed(1)}%</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#d97706">• Dạng âm Lys⁻ (z = −1): ${(a1m * 100).toFixed(1)}%</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#7c3aed'}">• Điện tích ròng z_tb = ${zAvg >= 0 ? '+' : ''}${zAvg.toFixed(3)}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Đệm pH = ${pH.toFixed(2)}:</b> L-Lysine mang điện tích trung bình <code>z = ${zAvg >= 0 ? '+' : ''}${zAvg.toFixed(2)}</code>, dạng lưỡng cực <code>HLys±</code> chiếm <code>${(a0 * 100).toFixed(1)}%</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'zerewitinoff') {
        const kAct = Math.round(curVal);
        const nGlu = 0.0100;
        const nCh4 = nGlu * kAct;
        const vCh4 = nCh4 * 24.79;
        const isMatch = (kAct === 5);
        const hGas = Math.round(kAct * 14);
        ui.valEl.textContent = `Giả thiết k = ${kAct} nhóm –OH ⇒ V(CH₄) = ${vCh4.toFixed(4)} L`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">n(D-glucopyranose) = 1.80 ÷ 180.0 = 0.0100 mol</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">n(CH₄, đkc) = 1.2395 ÷ 24.79 = 0.0500 mol</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">1 H linh động (–OH) + CH₃MgI ⟶ 1 phân tử CH₄↑</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ Số H linh động: k = 0.0500 ÷ 0.0100 = 5 nhóm –OH!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Khí Kế Grignard Zerewitinoff (CH₃MgI)</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">1.80 g D-glucopyranose khan (0.0100 mol)</text>
          <polygon points="56,96 86,78 118,96 112,130 62,130" fill="#fef3c7" stroke="#d97706" stroke-width="1.6" />
          <circle cx="104" cy="86" r="5" fill="#dc2626" />
          <line x1="56" y1="96" x2="46" y2="76" stroke="#475569" stroke-width="1.5" />
          <rect x="156" y="66" width="38" height="96" rx="5" fill="#dbeafe" stroke="#0284c7" stroke-width="1.5" />
          <rect x="158" y="68" width="34" height="${hGas}" rx="4" fill="#dcfce7" stroke="#059669" />
          <line x1="118" y1="112" x2="156" y2="112" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2" />
          <text x="86" y="154" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b45309">Vòng pyranose</text>
          <text x="175" y="180" text-anchor="middle" font-size="9.0" font-weight="850" fill="#047857">CH₄↑ thu</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#0284c7'}">V(CH₄ tính) = ${vCh4.toFixed(4)} L (Đo: 1.24 L)</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Đếm Nguyên Tử Hiđro Linh Động Trên Vòng</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Lượng đường đem đo: 0.0100 mol (khan)</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#0284c7">• Giả thiết số nhóm –OH hoạt động: k = ${kAct}</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#7c3aed">• Số mol khí metan CH₄↑ sinh ra: ${nCh4.toFixed(4)} mol</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Thể tích CH₄ (24.79 L/mol): ${vCh4.toFixed(4)} L</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử k = ${kAct} nguyên tử H linh động:</b> Từ <code>0.0100 mol</code> đường vòng khan sẽ giải phóng <code>${nCh4.toFixed(3)} mol CH₄</code> (<code>${vCh4.toFixed(4)} L</code> ở đkc).`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'limonene_ozon') {
        const nLim = curVal;
        const agFromRcho = 2 * nLim;
        const agFromHcho = 4 * nLim;
        const agTot = agFromRcho + agFromHcho;
        const agTrap = 4 * nLim;
        const isMatch = Math.abs(nLim - 0.10) < 0.005;
        ui.valEl.textContent = `n(limonene) = ${nLim.toFixed(2)} mol ⇒ n(Ag↓) = ${agTot.toFixed(2)} mol`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Cắt 2 nối đôi: 1 xeton-anđehit mạch hở + 1 HCHO</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">0.100 mol R–CHO (2 nhóm C=O xeton trơ) ⟶ 0.20 mol Ag</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#dc2626">Bẫy HCHO (4Ag): 0.100 mol HCHO sinh 0.40 mol Ag!</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ Tổng bạc kết tủa: 0.20 + 0.40 = 0.60 mol Ag↓!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Ozon Phân Limonene & Tráng Bạc Tollens</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">O₃ / (CH₃)₂S cắt nối đôi vòng & nhánh =CH₂</text>
          <polygon points="86,70 114,86 114,116 86,132 58,116 58,86" fill="#f8fafc" stroke="#334155" stroke-width="1.7" />
          <line x1="86" y1="70" x2="86" y2="58" stroke="#334155" stroke-width="1.7" />
          <line x1="86" y1="132" x2="86" y2="148" stroke="#334155" stroke-width="1.7" />
          <line x1="86" y1="148" x2="108" y2="160" stroke="#0284c7" stroke-width="2.0" />
          <line x1="86" y1="148" x2="66" y2="160" stroke="#334155" stroke-width="1.7" />
          <line x1="94" y1="72" x2="112" y2="88" stroke="#dc2626" stroke-width="2.0" stroke-dasharray="3,2" />
          <line x1="97" y1="146" x2="97" y2="164" stroke="#dc2626" stroke-width="2.0" stroke-dasharray="3,2" />
          <rect x="150" y="72" width="46" height="86" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="1.8" />
          <rect x="153" y="106" width="40" height="49" rx="6" fill="#cbd5e1" stroke="#64748b" />
          <text x="173" y="94" text-anchor="middle" font-size="9.0" font-weight="850" fill="#334155">6 Ag/mol</text>
          <text x="126" y="184" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#0369a1'}">Gương bạc Tollens: ${agTot.toFixed(2)} mol Ag↓</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.0" font-weight="750" fill="#dc2626">Nhánh =CH₂ sinh HCHO cho 4 Ag (tránh bẫy 2 Ag!)</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Kiểm Toán Hai Nguồn Khử Phức Bạc</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Số mol limonene phản ứng: ${nLim.toFixed(3)} mol</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#0284c7">• Bạc từ nhóm –CHO mạch mở (×2): ${agFromRcho.toFixed(2)} mol</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#7c3aed">• Bạc từ mảnh HCHO nhánh (×4): ${agFromHcho.toFixed(2)} mol</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Tổng Ag↓ = ${agTot.toFixed(2)} mol (Bẫy 4n: ${agTrap.toFixed(2)})</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Với ${nLim.toFixed(2)} mol limonene:</b> Sinh <code>${nLim.toFixed(2)} mol R–CHO (2Ag)</code> và <code>${nLim.toFixed(2)} mol HCHO (4Ag)</code> ⇒ Tổng cộng <b>${agTot.toFixed(2)} mol Ag↓</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        const pctMaj = curVal;
        const nKet = 0.150;
        const nMaj = nKet * (pctMaj / 100);
        const mSalt = nMaj * 168.0;
        const isMatch = Math.abs(pctMaj - 90) < 0.5;
        ui.valEl.textContent = `Độ chọn lọc C bậc 2 = ${pctMaj.toFixed(0)}% ⇒ m(muối chính) = ${mSalt.toFixed(2)} g`;
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="138" font-size="9.0" font-weight="800" fill="#0d9488">Khả năng dịch chuyển: –CH(CH₃)– (bậc 2) ≫ –CH₂–</text>`;
        if (stage >= 2) extra += `<text x="258" y="158" font-size="9.0" font-weight="800" fill="#0284c7">n(lacton chính) = 0.150 × 90.0% = 0.135 mol</text>`;
        if (stage >= 3) extra += `<text x="258" y="178" font-size="9.0" font-weight="800" fill="#7c3aed">+NaOH ⟶ CH₃CH(OH)(CH₂)₄COONa (C₇H₁₃O₃Na, M=168)</text>`;
        if (stage === 4) extra += `<text x="258" y="198" font-size="9.3" font-weight="850" fill="#059669">★ Khối lượng muối chính: 0.135 × 168.0 = 22.68 g!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Oxi Hóa Mở Rộng Vòng Baeyer–Villiger</text>
          <text x="126" y="52" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">2-Metylxiclohexanon + m-CPBA ⟶ Lacton 7 cạnh</text>
          <polygon points="56,82 80,96 80,124 56,138 32,124 32,96" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6" />
          <circle cx="80" cy="96" r="5" fill="#0284c7" />
          <line x1="92" y1="110" x2="124" y2="110" stroke="#7c3aed" stroke-width="2.0" />
          <polygon points="168,76 196,88 204,116 186,140 150,140 132,116 140,88" fill="#dcfce7" stroke="#059669" stroke-width="1.6" />
          <circle cx="196" cy="88" r="6" fill="#dc2626" />
          <text x="56" y="158" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">Vòng 6 cạnh</text>
          <text x="168" y="158" text-anchor="middle" font-size="9.0" font-weight="850" fill="#047857">Lacton 7 cạnh</text>
          <text x="126" y="182" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#7c3aed'}">O chèn ưu tiên cạnh –CH(CH₃)–: ${pctMaj.toFixed(0)}%</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Thủy phân NaOH ⟶ Natri 6-hiđroxiheptanoat</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Định Lượng Mở Vòng Lacton Sản Phẩm Chính</text>
          <text x="258" y="54" font-size="9.1" font-weight="800" fill="var(--fg)">• Lượng xeton vòng ban đầu: 0.150 mol</text>
          <text x="258" y="74" font-size="9.1" font-weight="800" fill="#0284c7">• Số mol lacton chính (${pctMaj.toFixed(0)}%): ${nMaj.toFixed(4)} mol</text>
          <text x="258" y="94" font-size="9.1" font-weight="800" fill="#7c3aed">• Muối C₇H₁₃O₃Na: M = 84+13+48+23 = 168.0</text>
          <text x="258" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Khối lượng muối chính = ${mSalt.toFixed(2)} g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Độ chọn lọc ${pctMaj.toFixed(0)}%:</b> Tạo <code>${nMaj.toFixed(4)} mol</code> lacton chính; mở vòng bằng <code>NaOH</code> cho <b>${mSalt.toFixed(2)} g</b> muối <code>C₇H₁₃O₃Na</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_412_amino_pI_organomet = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xét amino axit kiềm <code>L-Lysine</code> ở <code>25 °C</code> có ba hằng số phân li axit kế tiếp từ dạng <code>H₃Lys²⁺</code> là <code>pKa₁ = 2.18</code>, <code>pKa₂ = 8.95</code> và <code>pKa₃ = 10.53</code>.',
    '👣 <b>Bước 1/4:</b> Lập bậc thang điện tích qua từng nấc tách proton: <code>H₃Lys²⁺ (+2)</code> ⇌ <code>H₂Lys⁺ (+1)</code> ⇌ <code>HLys± (0)</code> ⇌ <code>Lys⁻ (−1)</code>.',
    '🔎 <b>Bước 2/4:</b> Điểm đẳng điện <code>pI</code> là giá trị <code>pH</code> làm nồng độ hai dạng mang điện đối xứng quanh dạng trung hòa <code>HLys± (z = 0)</code> cân bằng nhau: <code>[H₂Lys⁺] = [Lys⁻]</code>.',
    '⚖️ <b>Bước 3/4:</b> Vì dạng lưỡng cực trung hòa <code>HLys±</code> nằm kẹp ngay giữa nấc <code>pKa₂ = 8.95</code> và <code>pKa₃ = 10.53</code>, ta chỉ lấy trung bình cộng hai hằng số này (bỏ qua <code>pKa₁ = 2.18</code>).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Điểm đẳng điện của <code>L-Lysine</code> bằng chính xác <b>pI = (8.95 + 10.53) ÷ 2 = 9.74</b>!'
  ];
  window.VIZ_REGISTRY.chem_412_amino_pI_organomet = (el) => mount412(el, {
    mode: 'lysine_pi',
    stagePreset: [5.50, 2.18, 8.95, 10.53, 9.74],
    slider: { label: 'Kéo pH dung dịch đệm điện di của L-Lysine:', min: 1.50, max: 11.50, step: 0.02, init: 5.50, win: 9.74 },
    winBadge: 'pI(L-Lysine) = ½ × (8.95 + 10.53) = 9.74 (z = 0.00)',
    finalReadout: 'Tại <code>pH = pI = (8.95 + 10.53) ÷ 2 = 9.74</code>, điện tích trung bình của <code>L-Lysine</code> triệt tiêu (<code>z = 0</code>) và đứng yên trên buồng điện di.',
    banners: [
      'Bước 0: Kéo pH đệm điện di để đưa vết L-Lysine về đứng yên ở vạch gốc',
      'Bước 1: Xác lập bậc thang 4 trạng thái điện tích +2 → +1 → 0 → −1',
      'Bước 2: Định vị dạng trung hòa HLys± nằm giữa pKa₂ (8.95) và pKa₃ (10.53)',
      'Bước 3: Loại trừ bẫy lấy trung bình nhầm với pKa₁ = 2.18',
      'Bước 4: Chốt điểm đẳng điện L-Lysine pI = 9.74'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['412-2'] = {
    title: 'Phép Đo Khí Cơ Kim Grignard Zerewitinoff (CH₃MgI) Trên Vòng D-Glucopyranose',
    guide: 'Kéo thanh trượt số nhóm <code>–OH</code> hoạt động <code>k</code> trên một phân tử <i>D-glucopyranose</i> vòng khan để khớp thể tích khí <code>CH₄</code> thu được với giá trị thực nghiệm.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho <code>1.80 g</code> tinh thể <i>D-glucopyranose</i> khan (<code>C₆H₁₂O₆</code>, <code>M = 180.0 g/mol</code>) tác dụng với lượng dư <code>CH₃MgI</code> trong ete khan ở <code>25 °C, 1 bar</code>.',
      '👣 <b>Bước 1/4:</b> Tính số mol đường vòng đem phân tích: <code>n(glucopyranose) = 1.80 ÷ 180.0 = 0.0100 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Đổi thể tích khí metan đo được ở điều kiện chuẩn (<code>24.79 L/mol</code>) ra số mol: <code>n(CH₄) = 1.2395 ÷ 24.79 = 0.0500 mol</code>.',
      '⚖️ <b>Bước 3/4:</b> Theo phương trình Zerewitinoff <code>R–OH + CH₃MgI ⟶ R–OMgI + CH₄↑</code>, mỗi nguyên tử hiđro linh động giải phóng đúng <code>1</code> phân tử <code>CH₄</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số nguyên tử hiđro linh động trong một phân tử <i>D-glucopyranose</i> vòng bằng <b>0.0500 ÷ 0.0100 = 5</b> (<code>4 –OH</code> ancol + <code>1 –OH</code> bán axetal)!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['412-2'] = (el) => mount412(el, {
    mode: 'zerewitinoff',
    stagePreset: [2, 1, 3, 4, 5],
    slider: { label: 'Kéo thử số nguyên tử H linh động k trên 1 phân tử:', min: 1, max: 6, step: 1, init: 2, win: 5 },
    winBadge: 'n(CH₄) ÷ n(đường) = 0.0500 ÷ 0.0100 = 5 nguyên tử H linh động',
    finalReadout: '<code>0.0100 mol</code> <i>D-glucopyranose</i> vòng sinh <code>0.0500 mol CH₄ (1.2395 L)</code>, chứng minh phân tử có đúng <code>5</code> nhóm <code>–OH</code> linh động.',
    banners: [
      'Bước 0: Kéo số nhóm –OH giả thiết k để theo dõi thể tích khí CH₄↑ trên buret',
      'Bước 1: Tính số mol D-glucopyranose khan = 1.80 ÷ 180.0 = 0.0100 mol',
      'Bước 2: Tính số mol khí metan thu được = 1.2395 ÷ 24.79 = 0.0500 mol',
      'Bước 3: Áp dụng tỉ lệ 1 nguyên tử H linh động sinh đúng 1 phân tử CH₄',
      'Bước 4: Chốt số nguyên tử hiđro linh động = 5'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['412-3'] = {
    title: 'Ozon Phân Khử Monoterpen Limonene (C₁₀H₁₆) Kết Hợp Tráng Bạc Bẫy HCHO (4Ag)',
    guide: 'Kéo thanh trượt số mol <i>(R)-limonene</i> đem ozon phân khử để kiểm chứng tỉ lệ <code>6 mol Ag↓</code> trên mỗi mol limonene (<code>2 Ag</code> từ <code>R–CHO</code> + <code>4 Ag</code> từ <code>HCHO</code>).',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thực hiện ozon phân khử (<code>1. O₃; 2. (CH₃)₂S</code>) hoàn toàn <code>0.100 mol</code> <i>(R)-limonene</i> rồi đun toàn bộ hỗn hợp sản phẩm với thuốc thử Tollens dư.',
      '👣 <b>Bước 1/4:</b> Phân tử limonene có <code>1</code> nối đôi trong vòng sáu cạnh <code>–CH=C(CH₃)–</code> và <code>1</code> nối đôi đầu mạch nhánh isopropenyl <code>–C(CH₃)=CH₂</code> nên bị cắt tại hai vị trí.',
      '🔎 <b>Bước 2/4:</b> Mảnh mạch chính <code>CH₃CO–CH₂–CH(COCH₃)–CH₂–CHO</code> (<code>0.100 mol</code>) mang <code>2</code> nhóm xeton (không tráng bạc) và đúng <code>1</code> nhóm <code>–CHO</code> sinh <code>2 × 0.100 = 0.20 mol Ag↓</code>.',
      '⚖️ <b>Bước 3/4:</b> Nhóm <code>=CH₂</code> đầu mạch bị cắt thành <code>0.100 mol</code> anđehit fomic <code>HCHO</code>; trong phức bạc amoniac dư, <code>1 HCHO</code> bị oxi hóa đến <code>(NH₄)₂CO₃</code> nên sinh tới <code>4 Ag↓</code> (<code>0.40 mol</code>)!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng lượng bạc kim loại kết tủa thu được bằng <b>0.20 + 0.40 = 0.60 mol Ag↓</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['412-3'] = (el) => mount412(el, {
    mode: 'limonene_ozon',
    stagePreset: [0.06, 0.04, 0.08, 0.12, 0.10],
    slider: { label: 'Kéo số mol (R)-limonene đem ozon phân khử (mol):', min: 0.04, max: 0.14, step: 0.02, init: 0.06, win: 0.10 },
    winBadge: '0.100×2 (R–CHO) + 0.100×4 (HCHO) = 0.60 mol Ag↓',
    finalReadout: 'Từ <code>0.100 mol</code> limonene thu được <code>0.100 mol</code> đixeto-anđehit (<code>0.20 mol Ag</code>) và <code>0.100 mol HCHO</code> (<code>0.40 mol Ag</code>), tổng <code>0.60 mol Ag↓</code>.',
    banners: [
      'Bước 0: Kéo số mol limonene để đối chiếu lượng Ag↓ thực với bẫy quên 4Ag',
      'Bước 1: Cắt hai nối đôi tạo đixeto-anđehit mạch hở và mảnh HCHO',
      'Bước 2: Tính phần bạc do nhóm –CHO mạch mở: 0.100 × 2 = 0.20 mol',
      'Bước 3: Cộng phần bạc đặc biệt của HCHO: 0.100 × 4 = 0.40 mol',
      'Bước 4: Chốt tổng số mol bạc kết tủa = 0.60 mol'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['412-4'] = {
    title: 'Chọn Lọc Dịch Chuyển Baeyer–Villiger 2-Metylxiclohexanon & Mở Vòng Lacton',
    guide: 'Kéo thanh trượt độ chọn lọc dịch chuyển nhóm cacbon bậc hai <code>–CH(CH₃)–</code> để theo dõi hiệu suất chuyển hóa thành muối <i>natri 6-hiđroxiheptanoat</i>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Oxi hóa hoàn toàn <code>0.150 mol</code> <i>2-metylxiclohexanon</i> bằng peraxit <code>m-CPBA</code> tạo hỗn hợp hai lacton vòng 7 cạnh đồng phân (<code>C₇H₁₂O₂</code>).',
      '👣 <b>Bước 1/4:</b> Trong chuyển vị trung gian Criegee, nguyên tử cacbon bậc hai giàu điện tử <code>–CH(CH₃)–</code> ưu tiên dịch chuyển sang oxi hơn nhóm <code>–CH₂–</code>, tạo sản phẩm chính chiếm <code>90.0%</code>.',
      '🔎 <b>Bước 2/4:</b> Tính số mol lacton sản phẩm chính (<i>6-metyloxepan-2-on</i>): <code>n_chính = 0.150 × 0.900 = 0.135 mol</code>.',
      '⚖️ <b>Bước 3/4:</b> Thủy phân mở vòng lacton bằng <code>NaOH</code> dư tạo muối <i>natri 6-hiđroxiheptanoat</i> <code>CH₃–CH(OH)–(CH₂)₄–COONa</code> (<code>C₇H₁₃O₃Na</code>, <code>M = 168.0 g/mol</code>).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng muối khan của sản phẩm chính thu được bằng <b>0.135 × 168.0 = 22.68 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['412-4'] = (el) => mount412(el, {
    mode: 'baeyer_villiger',
    stagePreset: [70, 60, 75, 85, 90],
    slider: { label: 'Kéo độ chọn lọc dịch chuyển cacbon bậc hai (%):', min: 60, max: 95, step: 5, init: 70, win: 90 },
    winBadge: '0.150 × 90.0% × 168.0 g/mol = 22.68 g C₇H₁₃O₃Na',
    finalReadout: 'Sản phẩm chính chiếm <code>90.0%</code> của <code>0.150 mol</code> bằng <code>0.135 mol</code>; mở vòng tạo <code>0.135 × 168.0 = 22.68 g</code> muối <i>natri 6-hiđroxiheptanoat</i>.',
    banners: [
      'Bước 0: Kéo phần trăm chọn lọc dịch chuyển nhóm bậc hai trong Baeyer–Villiger',
      'Bước 1: Xác định oxi chèn ưu tiên cạnh nhóm –CH(CH₃)– tạo lacton 7 cạnh chính',
      'Bước 2: Tính số mol lacton chính = 0.150 × 90.0% = 0.135 mol',
      'Bước 3: Mở vòng bằng NaOH tạo muối C₇H₁₃O₃Na có M = 168.0 g/mol',
      'Bước 4: Chốt khối lượng muối thu được = 22.68 g'
    ]
  });

})();
