/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — INTERACTIVE 5-STAGE SVG VIRTUAL LABS (TEEN EXT 1)
   5 Primary Virtual Labs (109..112, 209) + 15 Variant Virtual Labs = 20 Labs (100 Stages)
   Topics:
     109: Valence Rule, Oxide %O & NPK Fertilizer Nutrient Tower (DAP, Urea, KCl)
     110: Limiting Reagent, Ammonia Yield, 3-Stage H₂SO₄ Cascade & Fe+S Heating
     111: Graham NH₃–HCl Diffusion Ring, Phase Heating Curve & Micro-Effusion
     112: Dual-Syringe Cu+%O₂ Air Assay, NaHCO₃ Baking Soda, Hard Water & Iron Rusting
     209: Metal Plate Δm Balance, Twin-Beaker R Assay, Mg+Fe Cascade & Fe+AgNO₃ 2-Stage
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
     ENGINE 109: VALENCE RULE M₂O₃, UREA %N, P₂O₅ EQUIVALENCE & NPK BLENDING
     ======================================================================== */
  function mount109(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'oxide_valence') {
        const mAtom = Math.round(curVal);
        const mOxide = 2 * mAtom + 48;
        const pctO = (48 / mOxide) * 100;
        const pctM = 100 - pctO;
        const isMatch = (mAtom === 56);
        ui.valEl.textContent = `Thử M = ${mAtom} g/mol ⇒ %O = ${pctO.toFixed(1)}%`;

        const barW = 224;
        const wM = clamp((pctM / 100) * barW, 24, barW - 24);
        const wO = barW - wM;
        const xTarget = 258 + 0.70 * barW;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="146" font-size="9.1" font-weight="800" fill="#0d9488">Hóa trị chéo: M(III) + O(II) ⟶ M₂O₃</text>`;
        if (stage >= 2) extra += `<text x="258" y="164" font-size="9.1" font-weight="800" fill="#0284c7">m(O) = 3 × 16 = 48 g/mol (chiếm 30%)</text>`;
        if (stage >= 3) extra += `<text x="258" y="182" font-size="9.1" font-weight="800" fill="#7c3aed">M(M₂O₃) = 48 ÷ 0.30 = 160 g/mol</text>`;
        if (stage === 4) extra += `<text x="258" y="202" font-size="9.3" font-weight="850" fill="#059669">★ 2M = 112 ⇒ M = 56 g/mol (Sắt — Fe₂O₃)</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Quy Tắc Hóa Trị Chéo M₂O₃</text>

          <circle cx="78" cy="84" r="24" fill="#dbeafe" stroke="#0284c7" stroke-width="1.6" />
          <text x="78" y="81" text-anchor="middle" font-size="10.2" font-weight="850" fill="#0369a1">M(III)</text>
          <text x="78" y="96" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">M = ${mAtom}</text>

          <circle cx="174" cy="84" r="24" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6" />
          <text x="174" y="81" text-anchor="middle" font-size="10.2" font-weight="850" fill="#b91c1c">O(II)</text>
          <text x="174" y="96" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">O = 16</text>

          <line x1="96" y1="102" x2="158" y2="138" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4,2" />
          <line x1="156" y1="102" x2="94" y2="138" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,2" />

          <rect x="44" y="144" width="164" height="42" rx="8" fill="${isMatch ? '#dcfce7' : '#fef3c7'}" stroke="${isMatch ? '#059669' : '#d97706'}" stroke-width="1.4" />
          <text x="126" y="162" text-anchor="middle" font-size="10.0" font-weight="850" fill="var(--fg)">CTHH: M₂O₃ (III×2 = II×3)</text>
          <text x="126" y="178" text-anchor="middle" font-size="9.1" font-weight="800" fill="#b45309">M(oxit) = 2×${mAtom} + 48 = ${mOxide}</text>
          <text x="126" y="212" text-anchor="middle" font-size="9.1" font-weight="750" fill="var(--muted)">Quặng hematit đỏ: %m(O) = 30.0%</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Cân Phần Trăm Khối Lượng Nguyên Tố</text>

          <text x="258" y="56" font-size="9.0" font-weight="800" fill="var(--muted)">Thanh 100% khối lượng phân tử M₂O₃:</text>
          <rect x="258" y="66" width="${wM.toFixed(1)}" height="24" rx="4" fill="#0284c7" />
          <rect x="${(258 + wM).toFixed(1)}" y="66" width="${wO.toFixed(1)}" height="24" rx="4" fill="#dc2626" />
          <line x1="${xTarget.toFixed(1)}" y1="60" x2="${xTarget.toFixed(1)}" y2="96" stroke="#059669" stroke-width="2.0" stroke-dasharray="3,2" />

          <text x="258" y="108" font-size="9.1" font-weight="800" fill="#0284c7">■ %M = ${pctM.toFixed(1)}%</text>
          <text x="374" y="108" font-size="9.1" font-weight="800" fill="#dc2626">■ %O = ${pctO.toFixed(1)}%</text>
          <text x="258" y="126" font-size="9.1" font-weight="800" fill="${isMatch ? '#059669' : '#d97706'}">Mục tiêu đề: %O chuẩn = 30.0%</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử nguyên tử khối M = ${mAtom} g/mol:</b> Phân tử khối <code>M(M₂O₃) = ${mOxide} g/mol</code> cho <code>%O = 48 ÷ ${mOxide} × 100% = ${pctO.toFixed(2)}%</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'urea_nutrient') {
        const pur = curVal;
        const pctN = pur * (28 / 60);
        const isMatch = Math.abs(pur - 90) < 0.2;
        ui.valEl.textContent = `Độ tinh khiết urê: ${pur.toFixed(0)}% ⇒ %N = ${pctN.toFixed(1)}%`;

        const hPure = Math.round(pur * 1.25);
        const hN = Math.round(pctN * 1.25);
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="146" font-size="9.1" font-weight="800" fill="#0d9488">M((NH₂)₂CO) = 2×16 + 28 = 60.0 g/mol</text>`;
        if (stage >= 2) extra += `<text x="258" y="164" font-size="9.1" font-weight="800" fill="#0284c7">1 mol urê chứa 2N ⇒ m(N) = 28.0 g/mol</text>`;
        if (stage >= 3) extra += `<text x="258" y="182" font-size="9.1" font-weight="800" fill="#7c3aed">%N(tinh khiết) = 28 ÷ 60 = 46.67%</text>`;
        if (stage === 4) extra += `<text x="258" y="202" font-size="9.3" font-weight="850" fill="#059669">★ Độ dinh dưỡng = 90% × (28/60) = 42.0%!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Bao Phân Đạm Urê (NH₂)₂CO</text>

          <rect x="58" y="48" width="54" height="132" rx="6" fill="#e2e8f0" stroke="#64748b" />
          <rect x="58" y="${180 - hPure}" width="54" height="${hPure}" rx="5" fill="#0284c7" />
          <text x="85" y="196" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">Urê ${pur.toFixed(0)}%</text>

          <rect x="142" y="48" width="54" height="132" rx="6" fill="#e2e8f0" stroke="#64748b" />
          <rect x="142" y="${180 - hN}" width="54" height="${hN}" rx="5" fill="${isMatch ? '#059669' : '#d97706'}" />
          <text x="169" y="196" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">%N = ${pctN.toFixed(1)}%</text>
          <text x="126" y="218" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Phụ gia chống ẩm không chứa N</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Kiểm Toán Nguyên Tố Nitơ Trên 100 g</text>
          <text x="258" y="60" font-size="9.2" font-weight="800" fill="var(--fg)">• Lượng (NH₂)₂CO nguyên chất: ${pur.toFixed(1)} g</text>
          <text x="258" y="80" font-size="9.2" font-weight="800" fill="var(--muted)">• Phụ gia trơ không đạm: ${(100 - pur).toFixed(1)} g</text>
          <text x="258" y="100" font-size="9.2" font-weight="800" fill="#0284c7">• Số mol urê: ${(pur / 60).toFixed(3)} mol</text>
          <text x="258" y="120" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">• Khối lượng N: ${pctN.toFixed(2)} g / 100 g phân</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Độ tinh khiết ${pur.toFixed(0)}%:</b> Trong <code>100 g</code> phân có <code>${pur.toFixed(1)} g (NH₂)₂CO</code> chứa <code>${pctN.toFixed(2)} g N</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'p2o5_equiv') {
        const pur = curVal;
        const molSalt = pur / 234.0;
        const pctP2O5 = molSalt * 142.0;
        const pctP = molSalt * 62.0;
        const isMatch = Math.abs(pur - 70.2) < 0.2;
        ui.valEl.textContent = `Ca(H₂PO₄)₂ = ${pur.toFixed(1)}% ⇒ %P₂O₅ = ${pctP2O5.toFixed(1)}%`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">M(Ca(H₂PO₄)₂) = 40 + 2×97 = 234 g/mol</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">Bảo toàn 2P: 1 Ca(H₂PO₄)₂ ⟺ 1 P₂O₅ (142)</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#dc2626">Bẫy sai: tính %P = ${pctP.toFixed(1)}% thay vì %P₂O₅!</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ 0.300 mol × 142 = 42.6% P₂O₅!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Tháp Quy Đổi Bảo Toàn Photpho</text>

          <rect x="34" y="48" width="184" height="44" rx="7" fill="#dbeafe" stroke="#0284c7" stroke-width="1.4" />
          <text x="126" y="66" text-anchor="middle" font-size="9.3" font-weight="850" fill="#0369a1">${pur.toFixed(1)} g Ca(H₂PO₄)₂ (M = 234)</text>
          <text x="126" y="83" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">n(muối) = ${molSalt.toFixed(3)} mol (chứa 2P)</text>

          <text x="126" y="114" text-anchor="middle" font-size="9.4" font-weight="850" fill="#7c3aed">⬇ Bảo toàn nguyên tố P (2P ⟶ P₂O₅)</text>

          <rect x="34" y="128" width="184" height="48" rx="7" fill="${isMatch ? '#dcfce7' : '#fef3c7'}" stroke="${isMatch ? '#059669' : '#d97706'}" stroke-width="1.4" />
          <text x="126" y="148" text-anchor="middle" font-size="9.5" font-weight="850" fill="#047857">P₂O₅ quy đổi (M = 142)</text>
          <text x="126" y="166" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">m(P₂O₅) = ${pctP2O5.toFixed(2)} g / 100 g</text>
          <text x="126" y="210" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Supephotphat kép không lẫn CaSO₄</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">So Sánh %P₂O₅ Chuẩn vs Bẫy %P</text>
          <rect x="258" y="54" width="${clamp(pctP2O5 * 4.2, 18, 224).toFixed(1)}" height="20" rx="4" fill="#059669" />
          <text x="258" y="88" font-size="9.1" font-weight="850" fill="#059669">■ Độ dinh dưỡng %P₂O₅ = ${pctP2O5.toFixed(2)}%</text>
          <rect x="258" y="98" width="${clamp(pctP * 4.2, 12, 224).toFixed(1)}" height="16" rx="4" fill="#dc2626" fill-opacity="0.7" />
          <text x="258" y="126" font-size="9.0" font-weight="800" fill="#dc2626">■ Chỉ riêng nguyên tố %P = ${pctP.toFixed(2)}%</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Mẫu chứa ${pur.toFixed(1)}% Ca(H₂PO₄)₂:</b> Ứng với <code>${molSalt.toFixed(3)} mol P₂O₅</code> tương đương = <b>${pctP2O5.toFixed(2)}% P₂O₅</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        // mode === 'npk_blend' (500 kg NPK 16-16-8)
        const mUrea = Math.round(curVal);
        const mDAP = 200; // fixed by 80 kg P2O5 / 0.40
        const mKali = 80; // fixed by 40 kg K2O / 0.50
        const nFromDAP = mDAP * 0.18; // 36 kg N
        const nFromUrea = mUrea * 0.44;
        const nTotal = nFromDAP + nFromUrea;
        const mFiller = 500 - (mDAP + mUrea + mKali);
        const isMatch = (mUrea === 100);
        ui.valEl.textContent = `m(Urê 44%N) = ${mUrea} kg ⇒ Tổng N = ${nTotal.toFixed(1)} kg`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">P₂O₅ cần: 500×16% = 80 kg ⇒ 200 kg DAP</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#d97706">200 kg DAP đã cấp sẵn: 200×18% = 36 kg N!</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">N cần bù từ Urê: 80 − 36 = 44 kg N</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ m(Urê) = 44 ÷ 0.44 = 100 kg (+120 kg độn)</text>`;

        const wDapN = (36 / 110) * 220;
        const wUreaN = clamp((nFromUrea / 110) * 220, 8, 145);
        const xGoal = 258 + (80 / 110) * 220;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Phễu Phối Trộn 500 kg NPK 16–16–8</text>

          <rect x="28" y="48" width="92" height="44" rx="6" fill="#fef3c7" stroke="#d97706" />
          <text x="74" y="65" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">DAP: 200 kg</text>
          <text x="74" y="81" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">18%N · 40%P₂O₅</text>

          <rect x="132" y="48" width="92" height="44" rx="6" fill="#dbeafe" stroke="#0284c7" />
          <text x="178" y="65" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">Urê: ${mUrea} kg</text>
          <text x="178" y="81" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">44%N · 0%P</text>

          <rect x="28" y="102" width="92" height="42" rx="6" fill="#ede9fe" stroke="#7c3aed" />
          <text x="74" y="119" text-anchor="middle" font-size="9.1" font-weight="850" fill="#6d28d9">Kali: 80 kg</text>
          <text x="74" y="135" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">50% K₂O (40 kg)</text>

          <rect x="132" y="102" width="92" height="42" rx="6" fill="#f1f5f9" stroke="#64748b" />
          <text x="178" y="119" text-anchor="middle" font-size="9.1" font-weight="850" fill="#475569">Phụ gia: ${mFiller} kg</text>
          <text x="178" y="135" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Đủ mẻ 500 kg</text>

          <text x="126" y="176" text-anchor="middle" font-size="9.3" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Đạm đạt: ${(nTotal / 5).toFixed(2)}% N (Đích 16.0%)</text>
          <text x="126" y="198" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Đích mẻ 500 kg: 80N – 80P₂O₅ – 40K₂O</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Cân Bằng Hai Nguồn Đạm N (Đích 80 kg)</text>
          <rect x="258" y="58" width="${wDapN.toFixed(1)}" height="22" rx="3" fill="#d97706" />
          <rect x="${(258 + wDapN).toFixed(1)}" y="58" width="${wUreaN.toFixed(1)}" height="22" rx="3" fill="#0284c7" />
          <line x1="${xGoal.toFixed(1)}" y1="50" x2="${xGoal.toFixed(1)}" y2="88" stroke="#059669" stroke-width="2.0" stroke-dasharray="3,2" />
          <text x="258" y="102" font-size="9.0" font-weight="800" fill="#d97706">■ N từ DAP: 36.0 kg</text>
          <text x="376" y="102" font-size="9.0" font-weight="800" fill="#0284c7">■ N từ Urê: ${nFromUrea.toFixed(1)} kg</text>
          <text x="258" y="122" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Tổng N hiện tại = ${nTotal.toFixed(1)} kg / 80.0 kg</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Phối trộn ${mUrea} kg Urê (44% N):</b> Cộng với <code>36.0 kg N</code> sẵn có trong <code>200 kg DAP</code> cho tổng cộng <b>${nTotal.toFixed(1)} kg N</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_109_valence = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát oxit cao nhất của kim loại hóa trị <code>III</code> có thành phần phần trăm khối lượng nguyên tố oxi bằng đúng <code>30.0%</code> (<code>O = 16.0</code>).',
    '👣 <b>Bước 1/4:</b> Áp dụng quy tắc hóa trị chéo giữa <code>M(III)</code> và <code>O(II)</code> (<code>III × 2 = II × 3</code>), thiết lập công thức phân tử oxit là <code>M₂O₃</code>.',
    '🔎 <b>Bước 2/4:</b> Trong <code>1 mol M₂O₃</code> có đúng <code>3 mol</code> nguyên tử oxi với khối lượng <code>m(O) = 3 × 16.0 = 48.0 g/mol</code> ứng với <code>30.0%</code>.',
    '⚖️ <b>Bước 3/4:</b> Suy ra khối lượng mol toàn phân tử oxit bằng <code>M(M₂O₃) = 48.0 ÷ 0.30 = 160.0 g/mol</code>, nên phần kim loại <code>2M = 160.0 − 48.0 = 112.0 g/mol</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nguyên tử khối của kim loại <code>M</code> bằng <b>112.0 ÷ 2 = 56 g/mol</b> (kim loại Sắt <code>Fe</code>, quặng hematit đỏ <code>Fe₂O₃</code>)!'
  ];
  window.VIZ_REGISTRY.chem_109_valence = (el) => mount109(el, {
    mode: 'oxide_valence',
    stagePreset: [36, 27, 44, 64, 56],
    slider: { label: 'Kéo thử nguyên tử khối kim loại M (g/mol):', min: 24, max: 80, step: 1, init: 36, win: 56 },
    winBadge: 'M = 56 g/mol (Sắt — Fe₂O₃ chứa đúng 30.0% O)',
    finalReadout: 'Với <code>M = 56 g/mol (Fe)</code>, phân tử khối <code>Fe₂O₃ = 160 g/mol</code> cho <code>%O = 48 ÷ 160 × 100% = 30.0%</code>.',
    banners: [
      'Bước 0: Kéo thanh trượt thử M để %m(O) trong M₂O₃ chạm đúng vạch 30.0%',
      'Bước 1: Lập công thức M₂O₃ từ hóa trị M(III) và O(II)',
      'Bước 2: Xác định khối lượng 3 nguyên tử O trong 1 mol oxit là 48.0 g',
      'Bước 3: Từ 48.0 ÷ 0.30 = 160.0 g/mol suy ra 2M = 112.0',
      'Bước 4: Chốt nguyên tử khối kim loại M = 56 g/mol (Fe)'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['109-2'] = {
    title: 'Kiểm Định Độ Dinh Dưỡng Thực Tế (%N) Của Bao Phân Đạm Urê Thương Phẩm 90%',
    guide: 'Kéo thanh trượt độ tinh khiết của bao phân đạm urê <code>(NH₂)₂CO</code> để quan sát mối liên hệ tỉ lệ thuận giữa hàm lượng muối nguyên chất và độ dinh dưỡng <code>%N</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát bao phân đạm urê thương phẩm chứa <code>90.0%</code> khối lượng <code>(NH₂)₂CO</code> nguyên chất và <code>10.0%</code> phụ gia chống vón không chứa nitơ.',
      '👣 <b>Bước 1/4:</b> Tính khối lượng mol phân tử urê <code>(NH₂)₂CO</code>: <code>M = 2 × (14 + 2) + 12 + 16 = 60.0 g/mol</code>.',
      '🔎 <b>Bước 2/4:</b> Mỗi phân tử <code>(NH₂)₂CO</code> mang <code>2</code> nguyên tử nitơ nên <code>1 mol</code> urê tinh khiết cung cấp <code>2 × 14.0 = 28.0 g N</code>.',
      '📊 <b>Bước 3/4:</b> Xét mẫu chuẩn <code>100.0 g</code> phân thương phẩm có <code>90.0 g (NH₂)₂CO</code>, ứng với số mol <code>90.0 ÷ 60.0 = 1.50 mol</code> urê.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng nitơ trong <code>100.0 g</code> phân bằng <code>1.50 × 28.0 = 42.0 g</code> ⇒ Độ dinh dưỡng đạt chính xác <b>42%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['109-2'] = (el) => mount109(el, {
    mode: 'urea_nutrient',
    stagePreset: [75, 80, 85, 95, 90],
    slider: { label: 'Kéo độ tinh khiết (NH₂)₂CO trong bao phân (%):', min: 60, max: 100, step: 1, init: 75, win: 90 },
    winBadge: 'Độ dinh dưỡng phân đạm urê 90% = 42% N',
    finalReadout: 'Bao urê độ tinh khiết <code>90.0%</code> có độ dinh dưỡng <code>%N = 90.0% × (28 ÷ 60) = 42.0%</code>.',
    banners: [
      'Bước 0: Kéo độ tinh khiết bao urê để theo dõi phần trăm đạm %N thực tế',
      'Bước 1: Tính khối lượng mol M((NH₂)₂CO) = 60.0 g/mol',
      'Bước 2: Đếm 2 nguyên tử N trong mỗi phân tử urê ⇒ 28.0 g N/mol',
      'Bước 3: Xét 100 g phân chứa 90.0 g urê = 1.50 mol (NH₂)₂CO',
      'Bước 4: Chốt độ dinh dưỡng %N = 42%'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['109-3'] = {
    title: 'Tháp Quy Đổi Bảo Toàn Photpho Từ Supephotphat Kép Ca(H₂PO₄)₂ Sang %P₂O₅',
    guide: 'Kéo thanh trượt hàm lượng muối <code>Ca(H₂PO₄)₂</code> trong phân supephotphat kép để đối chiếu trực tiếp độ dinh dưỡng chuẩn <code>%P₂O₅</code> với giá trị bẫy <code>%P</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Phân tích mẫu phân lân supephotphat kép thương phẩm chứa <code>70.2%</code> khối lượng <code>Ca(H₂PO₄)₂</code> nguyên chất và phần còn lại là tạp chất trơ.',
      '👣 <b>Bước 1/4:</b> Tính khối lượng mol <code>M(Ca(H₂PO₄)₂) = 40 + 2 × (2 + 31 + 64) = 234.0 g/mol</code> và <code>M(P₂O₅) = 2 × 31 + 5 × 16 = 142.0 g/mol</code>.',
      '🔎 <b>Bước 2/4:</b> Theo bảo toàn nguyên tố Photpho (<code>2P</code>), cứ <code>1 mol Ca(H₂PO₄)₂</code> tương đương đúng <code>1 mol P₂O₅</code> quy đổi.',
      '⚠️ <b>Bước 3/4:</b> Trong <code>100.0 g</code> mẫu phân có <code>70.2 ÷ 234.0 = 0.300 mol Ca(H₂PO₄)₂</code> ⇒ <code>n(P₂O₅ quy đổi) = 0.300 mol</code> (tránh bẫy tính theo nguyên tố <code>P = 62</code>!).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Độ dinh dưỡng chuẩn quốc tế của mẫu supephotphat kép bằng <b>0.300 × 142.0 = 42.6% P₂O₅</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['109-3'] = (el) => mount109(el, {
    mode: 'p2o5_equiv',
    stagePreset: [58.5, 63.0, 66.6, 75.0, 70.2],
    slider: { label: 'Kéo hàm lượng Ca(H₂PO₄)₂ nguyên chất (%):', min: 50.0, max: 90.0, step: 0.6, init: 58.5, win: 70.2 },
    winBadge: 'Độ dinh dưỡng chuẩn %P₂O₅ = 42.6%',
    finalReadout: '<code>70.2 g Ca(H₂PO₄)₂ (0.300 mol)</code> quy đổi bảo toàn <code>2P</code> cho đúng <code>0.300 × 142.0 = 42.6 g P₂O₅</code> (<code>42.6%</code>).',
    banners: [
      'Bước 0: Kéo hàm lượng Ca(H₂PO₄)₂ để quan sát tháp quy đổi sang P₂O₅',
      'Bước 1: Xác định M(Ca(H₂PO₄)₂) = 234.0 g/mol và M(P₂O₅) = 142.0 g/mol',
      'Bước 2: Bảo toàn 2 nguyên tử P ⇒ n(P₂O₅) = n(Ca(H₂PO₄)₂)',
      'Bước 3: Đổi 70.2 g muối trong 100 g phân ra đúng 0.300 mol',
      'Bước 4: Chốt độ dinh dưỡng phân lân = 42.6% P₂O₅'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['109-4'] = {
    title: 'Phễu Phối Trộn Mẻ 500 kg Phân Hỗn Hợp NPK 16–16–8 Từ DAP, Urê Và Kali',
    guide: 'Kéo thanh trượt khối lượng phân đạm urê <code>(44% N)</code> bổ sung vào mẻ <code>500 kg</code> để cộng dồn với lượng đạm có sẵn trong <code>DAP</code> chạm đúng vạch <code>80.0 kg N (16.0%)</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xưởng nông hóa cần phối trộn mẻ <code>500 kg</code> phân <code>NPK 16–16–8</code> (tức cần đúng <code>80 kg N</code>, <code>80 kg P₂O₅</code> và <code>40 kg K₂O</code>).',
      '👣 <b>Bước 1/4:</b> Toàn bộ <code>80 kg P₂O₅</code> chỉ lấy từ phân <code>DAP (18% N, 40% P₂O₅)</code> nên khóa cứng <code>m(DAP) = 80 ÷ 0.40 = 200 kg</code> (và <code>m(Kali 50%) = 80 kg</code>).',
      '🔎 <b>Bước 2/4:</b> Chốt chống bẫy: <code>200 kg DAP</code> đã mang sẵn vào mẻ trộn <code>200 × 18.0% = 36.0 kg N</code>!',
      '⚖️ <b>Bước 3/4:</b> Lượng nitơ thực tế còn thiếu cần bù từ phân đạm urê (<code>44.0% N</code>) chỉ là <code>m(N thiếu) = 80.0 − 36.0 = 44.0 kg</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng phân đạm urê cần phối trộn bằng <b>44.0 ÷ 0.44 = 100 kg</b> (kèm <code>120 kg</code> phụ gia trơ đủ <code>500 kg</code>)!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['109-4'] = (el) => mount109(el, {
    mode: 'npk_blend',
    stagePreset: [60, 75, 90, 120, 100],
    slider: { label: 'Kéo khối lượng phân Urê (44% N) phối trộn (kg):', min: 40, max: 160, step: 5, init: 60, win: 100 },
    winBadge: 'Cần đúng 100 kg Urê (36 kg N từ DAP + 44 kg N từ Urê = 80 kg)',
    finalReadout: 'Phối trộn <code>200 kg DAP + 100 kg Urê + 80 kg Kali + 120 kg phụ gia = 500 kg NPK 16–16–8</code>.',
    banners: [
      'Bước 0: Kéo thử lượng Urê để tổng đạm N của mẻ 500 kg chạm mốc 80.0 kg',
      'Bước 1: Bảo toàn P₂O₅ (80 kg) khóa chặt khối lượng DAP = 200 kg',
      'Bước 2: Trừ 36.0 kg N đã đi kèm sẵn trong 200 kg phân DAP',
      'Bước 3: Xác định lượng N cần bù thêm từ Urê là 80.0 − 36.0 = 44.0 kg',
      'Bước 4: Chốt khối lượng phân đạm Urê (44% N) = 100 kg'
    ]
  });

  /* ========================================================================
     ENGINE 110: LIMITING REAGENT Mg+O₂, NH₃ YIELD, 3-STAGE H₂SO₄ & Fe+S
     ======================================================================== */
  function mount110(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'mg_o2_limiting') {
        const pct = curVal;
        const nMgUsed = 0.30 * (pct / 100);
        const nO2Used = 0.5 * nMgUsed;
        const nMgLeft = 0.30 - nMgUsed;
        const nO2Left = 0.20 - nO2Used;
        const mMgO = nMgUsed * 40.0;
        const isDone = (pct === 100);
        ui.valEl.textContent = `Tiến độ cháy: ${pct}% ⇒ m(MgO) = ${mMgO.toFixed(2)} g`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">Đổi mol: n(Mg) = 0.30 · n(O₂) = 0.20 mol</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">Tỉ số: 0.30 ÷ 2 = 0.15 &lt; 0.20 ÷ 1 ⇒ Mg hết!</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#dc2626">Khí O₂ dư: 0.05 mol (1.60 g) không phải rắn!</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ m(MgO) = 0.30 × 40.0 = 12.0 g (cấm cộng 13.6!)</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Bình Kín Đốt 7.20 g Mg + 6.40 g O₂</text>

          <rect x="44" y="48" width="164" height="136" rx="12" fill="#f8fafc" stroke="#475569" stroke-width="1.8" />
          <text x="126" y="70" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">Pha khí O₂ còn: ${nO2Left.toFixed(3)} mol</text>
          <circle cx="76" cy="92" r="5.5" fill="#38bdf8" /><circle cx="85" cy="92" r="5.5" fill="#0284c7" />
          <circle cx="122" cy="98" r="5.5" fill="#38bdf8" /><circle cx="131" cy="98" r="5.5" fill="#0284c7" />
          <circle cx="166" cy="90" r="5.5" fill="#38bdf8" /><circle cx="175" cy="90" r="5.5" fill="#0284c7" />

          <rect x="54" y="144" width="144" height="32" rx="5" fill="${isDone ? '#dcfce7' : '#e2e8f0'}" stroke="${isDone ? '#059669' : '#64748b'}" />
          <text x="126" y="164" text-anchor="middle" font-size="9.2" font-weight="850" fill="var(--fg)">Bột trắng MgO: ${mMgO.toFixed(2)} g</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Mg kim loại còn: ${(nMgLeft * 24).toFixed(2)} g</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">So Sánh Lập Tỉ Số Chất Hết – Chất Dư</text>

          <text x="258" y="56" font-size="9.0" font-weight="800" fill="#0284c7">Mg còn: ${nMgLeft.toFixed(2)} mol · MgO: ${nMgUsed.toFixed(2)} mol</text>
          <rect x="258" y="64" width="${clamp(nMgUsed * 680, 4, 204).toFixed(1)}" height="16" rx="3" fill="#059669" />
          <text x="258" y="98" font-size="9.0" font-weight="800" fill="#d97706">O₂ pư: ${nO2Used.toFixed(3)} mol · O₂ dư: ${nO2Left.toFixed(3)} mol</text>
          <rect x="258" y="106" width="${clamp(nO2Used * 680, 4, 150).toFixed(1)}" height="16" rx="3" fill="#d97706" />
          <rect x="${(258 + clamp(nO2Used * 680, 4, 150) + 4).toFixed(1)}" y="106" width="${clamp(nO2Left * 680, 4, 80).toFixed(1)}" height="16" rx="3" fill="#38bdf8" />
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Tiến độ ${pct}%:</b> Đã tạo <code>${mMgO.toFixed(2)} g MgO</code>, trong pha khí còn <code>${(nO2Left * 32).toFixed(2)} g O₂</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'nh3_yield') {
        const hPct = curVal;
        const nH2React = 4.50 * (hPct / 100);
        const nN2React = nH2React / 3.0;
        const nNH3 = (2.0 / 3.0) * nH2React;
        const isMatch = (Math.abs(hPct - 60) < 0.2);
        ui.valEl.textContent = `Hiệu suất H = ${hPct}% (theo H₂) ⇒ n(NH₃) = ${nNH3.toFixed(2)} mol`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">So tỉ số: 2.00 ÷ 1 = 2.00 &gt; 4.50 ÷ 3 = 1.50</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">H₂ thiếu ⇒ Hiệu suất bắt buộc tính theo H₂!</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">1.80 mol NH₃ ⇒ n(H₂ pư) = 1.80×3/2 = 2.70 mol</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ H = 2.70 ÷ 4.50 × 100% = 60% (bẫy N₂ ra 45%!)</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Tháp Tổng Hợp Haber N₂ + 3H₂ ⇌ 2NH₃</text>

          <rect x="34" y="50" width="184" height="36" rx="6" fill="#dbeafe" stroke="#0284c7" />
          <text x="126" y="72" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369a1">Đầu vào: 2.00 mol N₂ + 4.50 mol H₂</text>

          <rect x="48" y="100" width="156" height="44" rx="8" fill="#fef3c7" stroke="#d97706" />
          <text x="126" y="118" text-anchor="middle" font-size="9.2" font-weight="850" fill="#b45309">Xúc tác Fe, t°, p (H = ${hPct}%)</text>
          <text x="126" y="135" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">H₂ pư: ${nH2React.toFixed(2)} · N₂ pư: ${nN2React.toFixed(2)} mol</text>

          <rect x="34" y="158" width="184" height="44" rx="7" fill="${isMatch ? '#dcfce7' : '#f1f5f9'}" stroke="${isMatch ? '#059669' : '#64748b'}" />
          <text x="126" y="177" text-anchor="middle" font-size="9.4" font-weight="850" fill="#047857">Thu được: ${nNH3.toFixed(2)} mol NH₃</text>
          <text x="126" y="194" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Mục tiêu thực nghiệm: 1.80 mol NH₃</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Đối Chiếu Chất Thiếu H₂ vs Chất Dư N₂</text>
          <text x="258" y="58" font-size="9.1" font-weight="800" fill="#0284c7">N₂ còn dư: ${(2.00 - nN2React).toFixed(2)} / 2.00 mol</text>
          <text x="258" y="80" font-size="9.1" font-weight="800" fill="#d97706">H₂ còn lại: ${(4.50 - nH2React).toFixed(2)} / 4.50 mol</text>
          <rect x="258" y="92" width="${clamp((nNH3 / 3.0) * 220, 10, 220).toFixed(1)}" height="20" rx="4" fill="${isMatch ? '#059669' : '#0284c7'}" />
          <line x1="${(258 + (1.80 / 3.0) * 220).toFixed(1)}" y1="86" x2="${(258 + (1.80 / 3.0) * 220).toFixed(1)}" y2="118" stroke="#059669" stroke-width="2" stroke-dasharray="3,2" />
          <text x="258" y="126" font-size="9.1" font-weight="800" fill="var(--fg)">Đích n(NH₃) = 1.80 mol tại vạch xanh</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử H = ${hPct}% (theo H₂):</b> Lượng <code>NH₃</code> sinh ra bằng <code>${nNH3.toFixed(2)} mol</code> (đích đề bài: <code>1.80 mol</code>).`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'pyrite_cascade') {
        const h3 = curVal;
        const nFeS2 = (150 * 0.80) / 120; // 1.00 kmol
        const nSO2 = 2.0 * nFeS2 * 0.80; // 1.60 kmol
        const nSO3 = nSO2 * 0.75;        // 1.20 kmol
        const nAcid = nSO3 * (h3 / 100);
        const mSol98 = (nAcid * 98) / 0.98; // = nAcid * 100
        const isMatch = (Math.abs(h3 - 95) < 0.2);
        ui.valEl.textContent = `H₃ = ${h3}% ⇒ m(dd H₂SO₄ 98%) = ${mSol98.toFixed(1)} kg`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">m(FeS₂) = 150×80% = 120 kg = 1.00 kmol</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">Bảo toàn 2S lý thuyết: n(S) = 2.00 kmol</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">H_gộp = 0.80 × 0.75 × 0.95 = 0.57 (57.0%)</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ 1.14 kmol × 98 ÷ 0.98 = 114 kg dd 98%!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Dây Chuyền 3 Tháp Sản Xuất H₂SO₄</text>

          <rect x="30" y="46" width="192" height="34" rx="6" fill="#fef3c7" stroke="#d97706" />
          <text x="126" y="67" text-anchor="middle" font-size="9.1" font-weight="800" fill="#b45309">1. Quặng 150 kg (80%) → 1.60 kmol SO₂</text>

          <rect x="30" y="92" width="192" height="34" rx="6" fill="#dbeafe" stroke="#0284c7" />
          <text x="126" y="113" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0369a1">2. Xúc tác V₂O₅ (75%) → 1.20 kmol SO₃</text>

          <rect x="30" y="138" width="192" height="42" rx="6" fill="${isMatch ? '#dcfce7' : '#ede9fe'}" stroke="${isMatch ? '#059669' : '#7c3aed'}" />
          <text x="126" y="156" text-anchor="middle" font-size="9.1" font-weight="850" fill="#047857">3. Tháp hấp thụ (H₃ = ${h3}%)</text>
          <text x="126" y="172" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Thu: ${nAcid.toFixed(2)} kmol → ${mSol98.toFixed(1)} kg dd 98%</text>
          <text x="126" y="208" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Triệt tiêu đẹp: 98 ÷ 0.98 = 100 kg/kmol!</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Hao Hụt Dòng Lưu Huỳnh Qua 3 Bậc</text>
          <text x="258" y="58" font-size="9.1" font-weight="800" fill="var(--fg)">• Gốc S trong FeS₂: 2.00 kmol (100%)</text>
          <text x="258" y="78" font-size="9.1" font-weight="800" fill="#d97706">• Sau lò đốt H₁=80%: 1.60 kmol SO₂</text>
          <text x="258" y="98" font-size="9.1" font-weight="800" fill="#0284c7">• Sau tiếp xúc H₂=75%: 1.20 kmol SO₃</text>
          <text x="258" y="118" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#7c3aed'}">• Thành phẩm H₃=${h3}%: ${nAcid.toFixed(2)} kmol H₂SO₄</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Tại H₃ = ${h3}%:</b> Thu được <code>${nAcid.toFixed(2)} kmol H₂SO₄</code> nguyên chất, pha thành <b>${mSol98.toFixed(1)} kg</b> dung dịch <code>98%</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        // mode === 'fe_s_heating'
        const hPct = curVal;
        const nFeS = 0.20 * (hPct / 100);
        const nFeLeft = 0.20 - nFeS;
        const mAvg = (34 * nFeS + 2 * nFeLeft) / 0.20;
        const dH2 = mAvg / 2.0;
        const isMatch = (Math.abs(hPct - 75) < 0.2);
        ui.valEl.textContent = `H(Fe) = ${hPct}% ⇒ d(X/H₂) = ${dH2.toFixed(2)} (M̄ = ${mAvg.toFixed(1)})`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">n(Fe)=0.20 &lt; n(S)=0.30 ⇒ H tính theo Fe!</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">Bất biến: n(H₂S)+n(H₂) = n(Fe đầu) = 0.20 mol</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">M̄ = 26.0 ⇒ n(H₂S):n(H₂) = 24:8 = 3:1</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ n(H₂S)=0.15 mol ⇒ H = 0.15÷0.20 = 75%!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Nung Kín Fe + S Rồi Hòa Tan HCl</text>

          <rect x="32" y="48" width="188" height="44" rx="7" fill="#fef3c7" stroke="#d97706" />
          <text x="126" y="66" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">Rắn sau nung (H = ${hPct}%):</text>
          <text x="126" y="83" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">${nFeS.toFixed(2)} FeS · ${nFeLeft.toFixed(2)} Fe dư · ${(0.30 - nFeS).toFixed(2)} S trơ</text>

          <text x="126" y="112" text-anchor="middle" font-size="9.2" font-weight="850" fill="#0284c7">⬇ + HCl dư (S rắn không tan!)</text>

          <rect x="32" y="124" width="188" height="54" rx="7" fill="${isMatch ? '#dcfce7' : '#dbeafe'}" stroke="${isMatch ? '#059669' : '#0284c7'}" />
          <text x="126" y="144" text-anchor="middle" font-size="9.2" font-weight="850" fill="var(--fg)">Khí X: ${nFeS.toFixed(2)} H₂S + ${nFeLeft.toFixed(2)} H₂</text>
          <text x="126" y="164" text-anchor="middle" font-size="9.1" font-weight="800" fill="#047857">Tổng mol khí bất biến = 0.20 mol</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">Tỉ khối đo được: d(X/H₂) = 13.0</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Thước Đo Khối Lượng Mol Khí M̄(X)</text>
          <rect x="258" y="60" width="${clamp(((mAvg - 2) / 32) * 220, 8, 220).toFixed(1)}" height="20" rx="4" fill="${isMatch ? '#059669' : '#d97706'}" />
          <line x1="${(258 + (24 / 32) * 220).toFixed(1)}" y1="52" x2="${(258 + (24 / 32) * 220).toFixed(1)}" y2="88" stroke="#059669" stroke-width="2" stroke-dasharray="3,2" />
          <text x="258" y="102" font-size="9.2" font-weight="850" fill="var(--fg)">M̄ hiện tại = ${mAvg.toFixed(2)} g/mol (Đích 26.0)</text>
          <text x="258" y="120" font-size="9.1" font-weight="800" fill="#0284c7">Tỉ khối d(X/H₂) = ${dH2.toFixed(2)} / 13.00</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Hiệu suất H = ${hPct}%:</b> Thu <code>${nFeS.toFixed(2)} mol H₂S</code> và <code>${nFeLeft.toFixed(2)} mol H₂</code> ⇒ <code>d(X/H₂) = ${dH2.toFixed(2)}</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_110_limiting = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nung nóng <code>7.20 g Mg</code> với <code>6.40 g</code> khí <code>O₂</code> trong bình kín hoàn toàn theo phương trình <code>2Mg(r) + O₂(k) ⟶ 2MgO(r)</code>.',
    '👣 <b>Bước 1/4:</b> Quy đổi số mol hai chất đầu vào: <code>n(Mg) = 7.20 ÷ 24.0 = 0.30 mol</code> và <code>n(O₂) = 6.40 ÷ 32.0 = 0.20 mol</code>.',
    '🔎 <b>Bước 2/4:</b> Lập tỉ số chia hệ số hợp thức: <code>0.30 ÷ 2 = 0.15 &lt; 0.20 ÷ 1 = 0.20</code> ⇒ Kim loại <code>Mg</code> cháy hết hoàn toàn, khí <code>O₂</code> còn dư!',
    '⚠️ <b>Bước 3/4:</b> Cảnh báo bẫy Bảo toàn khối lượng: còn <code>0.20 − 0.15 = 0.05 mol O₂ (1.60 g)</code> tồn tại ở pha khí nên cấm cộng gộp <code>7.20 + 6.40 = 13.6 g</code>!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tính theo chất giới hạn <code>Mg</code>: <code>n(MgO) = n(Mg) = 0.30 mol</code> ⇒ Khối lượng bột rắn <code>MgO</code> bằng <b>0.30 × 40.0 = 12 g</b>!'
  ];
  window.VIZ_REGISTRY.chem_110_limiting = (el) => mount110(el, {
    mode: 'mg_o2_limiting',
    stagePreset: [40, 60, 80, 90, 100],
    slider: { label: 'Kéo tiến độ phản ứng đốt cháy Mg (%):', min: 0, max: 100, step: 10, init: 40, win: 100 },
    winBadge: 'Mg hết, O₂ dư 1.60 g khí ⇒ m(MgO) = 12.0 g',
    finalReadout: 'Toàn bộ <code>0.30 mol Mg</code> chuyển thành <code>12.0 g MgO</code> rắn, còn dư <code>0.05 mol (1.60 g) O₂</code> ở pha khí.',
    banners: [
      'Bước 0: Kéo tiến độ đốt Mg trong bình kín để tách bạch pha rắn và pha khí',
      'Bước 1: Đổi dữ kiện ra n(Mg) = 0.30 mol và n(O₂) = 0.20 mol',
      'Bước 2: So sánh 0.30/2 < 0.20/1 xác định Mg là chất giới hạn',
      'Bước 3: Trừ 0.05 mol O₂ dư (1.60 g) nằm lại trong pha khí',
      'Bước 4: Chốt khối lượng bột trắng MgO = 12 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['110-2'] = {
    title: 'Tháp Tổng Hợp Haber N₂ + 3H₂ ⇌ 2NH₃ Khi Phối Trộn Lệch Tỉ Lệ Hợp Thức',
    guide: 'Kéo thanh trượt hiệu suất <code>H%</code> (tính theo chất thiếu <code>H₂</code>) để lượng amoniac sinh ra khớp mốc thực nghiệm <code>1.80 mol NH₃</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nạp <code>2.00 mol N₂</code> và <code>4.50 mol H₂</code> vào tháp xúc tác <code>Fe, t°</code>, sau phản ứng thu được <code>1.80 mol NH₃</code>.',
      '👣 <b>Bước 1/4:</b> Kiểm tra tỉ số mol đầu chia hệ số phương trình <code>N₂ + 3H₂ ⇌ 2NH₃</code>: <code>2.00 ÷ 1 = 2.00 &gt; 4.50 ÷ 3 = 1.50</code>.',
      '🔎 <b>Bước 2/4:</b> Khí <code>H₂</code> có tỉ số nhỏ hơn nên là chất giới hạn; theo quy ước hóa học, hiệu suất <code>H%</code> bắt buộc tính theo <code>H₂</code>!',
      '⚖️ <b>Bước 3/4:</b> Để tạo thành <code>1.80 mol NH₃</code>, lượng hiđro thực tế đã phản ứng là <code>n(H₂ pư) = 1.80 × 3 ÷ 2 = 2.70 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hiệu suất tổng hợp amoniac bằng <b>2.70 ÷ 4.50 × 100% = 60%</b> (tránh bẫy chia cho <code>N₂</code> ra <code>45%</code>)!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['110-2'] = (el) => mount110(el, {
    mode: 'nh3_yield',
    stagePreset: [30, 40, 50, 75, 60],
    slider: { label: 'Kéo thử hiệu suất phản ứng H theo H₂ (%):', min: 20, max: 90, step: 5, init: 30, win: 60 },
    winBadge: 'H = 2.70 ÷ 4.50 × 100% = 60%',
    finalReadout: 'Tính theo chất giới hạn <code>H₂</code>: <code>H = 2.70 ÷ 4.50 × 100% = 60%</code>.',
    banners: [
      'Bước 0: Kéo thử hiệu suất H% để sản lượng NH₃ chạm đúng 1.80 mol',
      'Bước 1: So sánh 2.00/1 > 4.50/3 phát hiện hỗn hợp thiếu H₂',
      'Bước 2: Khóa quy tắc tính hiệu suất theo chất thiếu H₂',
      'Bước 3: Từ 1.80 mol NH₃ suy ra n(H₂ pư) = 2.70 mol',
      'Bước 4: Chốt hiệu suất tổng hợp H = 60%'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['110-3'] = {
    title: 'Dây Chuyền Ba Công Đoạn Sản Xuất Dung Dịch H₂SO₄ 98% Từ 150 kg Quặng Pirit',
    guide: 'Kéo thanh trượt hiệu suất tháp hấp thụ <code>H₃</code> ở công đoạn cuối để theo dõi dòng bảo toàn nguyên tố Lưu huỳnh qua cả 3 bậc công nghiệp.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đưa <code>150 kg</code> quặng pirit chứa <code>80.0% FeS₂</code> qua 3 tháp nối tiếp với <code>H₁ = 80.0%, H₂ = 75.0%, H₃ = 95.0%</code>.',
      '👣 <b>Bước 1/4:</b> Lượng <code>FeS₂</code> nguyên chất (<code>M = 120.0</code>) là <code>150 × 80.0% = 120.0 kg</code>, ứng với đúng <code>1.00 kmol FeS₂</code>.',
      '🔎 <b>Bước 2/4:</b> Bảo toàn nguyên tố Lưu huỳnh (<code>1 FeS₂</code> có <code>2S</code>): lượng <code>H₂SO₄</code> lý thuyết tối đa là <code>2.00 kmol</code>.',
      '🏭 <b>Bước 3/4:</b> Nhân hiệu suất chuỗi 3 giai đoạn nối tiếp: <code>n(H₂SO₄ thực) = 2.00 × 0.80 × 0.75 × 0.95 = 1.14 kmol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng dung dịch <code>H₂SO₄ 98.0%</code> thu được bằng <b>1.14 × 98.0 ÷ 0.98 = 114 kg</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['110-3'] = (el) => mount110(el, {
    mode: 'pyrite_cascade',
    stagePreset: [70, 80, 85, 90, 95],
    slider: { label: 'Kéo hiệu suất tháp hấp thụ cuối H₃ (%):', min: 60, max: 100, step: 5, init: 70, win: 95 },
    winBadge: 'm(dd H₂SO₄ 98%) = 1.14 × 100 = 114 kg',
    finalReadout: 'Hiệu suất gộp <code>57.0%</code> trên <code>2.00 kmol S</code> tạo <code>1.14 kmol</code> axit = <code>114 kg</code> dung dịch <code>H₂SO₄ 98%</code>.',
    banners: [
      'Bước 0: Quan sát hao hụt dòng lưu huỳnh qua 3 công đoạn tiếp xúc',
      'Bước 1: Tính 120 kg FeS₂ nguyên chất = 1.00 kmol FeS₂',
      'Bước 2: Bảo toàn 2S suy ra trần lý thuyết 2.00 kmol H₂SO₄',
      'Bước 3: Nhân chuỗi hiệu suất 0.80 × 0.75 × 0.95 = 0.57',
      'Bước 4: Chốt khối lượng dung dịch H₂SO₄ 98% = 114 kg'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['110-4'] = {
    title: 'Nung Kín Bột Fe + S Không Hoàn Toàn & Bất Biến Số Mol Khí Khi Hòa Tan HCl',
    guide: 'Kéo thanh trượt hiệu suất nung <code>H%</code> giữa <code>Fe</code> và <code>S</code> để tỉ khối hỗn hợp khí <code>(H₂S, H₂)</code> thoát ra khi gặp <code>HCl</code> khớp mốc <code>d = 13.0</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nung kín <code>11.2 g Fe (0.20 mol)</code> với <code>9.60 g S (0.30 mol)</code> rồi hòa tan rắn sau nung bằng <code>HCl</code> dư thu khí <code>X (d/H₂ = 13.0)</code>.',
      '👣 <b>Bước 1/4:</b> Vì <code>n(Fe) = 0.20 &lt; n(S) = 0.30</code> nên <code>Fe</code> là chất thiếu (hiệu suất tính theo <code>Fe</code>) và lưu huỳnh dư không tan trong <code>HCl</code>.',
      '🔎 <b>Bước 2/4:</b> Bất biến vàng: cả <code>FeS</code> (sinh <code>1 H₂S</code>) lẫn <code>Fe dư</code> (sinh <code>1 H₂</code>) đều cho <code>n(khí X) = n(Fe đầu) = 0.20 mol</code>!',
      '⚖️ <b>Bước 3/4:</b> Đường chéo cho <code>H₂S (34)</code> và <code>H₂ (2)</code> với <code>M̄ = 26.0</code> cho tỉ lệ <code>n(H₂S) : n(H₂) = 24 : 8 = 3 : 1</code> ⇒ <code>n(H₂S) = 0.15 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số mol <code>FeS</code> bằng <code>0.15 mol</code> ⇒ Hiệu suất phản ứng nung đạt <b>0.15 ÷ 0.20 × 100% = 75%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['110-4'] = (el) => mount110(el, {
    mode: 'fe_s_heating',
    stagePreset: [45, 55, 65, 85, 75],
    slider: { label: 'Kéo thử hiệu suất nung Fe + S (%):', min: 25, max: 95, step: 5, init: 45, win: 75 },
    winBadge: 'n(H₂S) = 0.15 mol ⇒ H = 0.15 ÷ 0.20 = 75%',
    finalReadout: 'Tại <code>H = 75%</code>, hỗn hợp <code>0.15 mol H₂S + 0.05 mol H₂</code> có <code>M̄ = 26.0 g/mol</code> (<code>d/H₂ = 13.0</code>).',
    banners: [
      'Bước 0: Kéo hiệu suất nung để tỉ khối hỗn hợp khí (H₂S + H₂) chạm 13.0',
      'Bước 1: So sánh 0.20 mol Fe < 0.30 mol S ⇒ tính H% theo Fe',
      'Bước 2: Bảo toàn Fe suy ra tổng mol khí X luôn bằng 0.20 mol',
      'Bước 3: Từ M̄ = 26.0 giải ra n(H₂S) = 0.15 mol và n(H₂) = 0.05 mol',
      'Bước 4: Chốt hiệu suất phản ứng nung H = 75%'
    ]
  });

  /* ========================================================================
     ENGINE 111: GRAHAM NH₃–HCl RING, ICE MELTING PLATEAU & MICRO-EFFUSION
     ======================================================================== */
  function mount111(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'graham_tube') {
        const pctTime = curVal; // 20..100% of meeting time
        const dA_meet = 59.44;
        const dB_meet = 40.56;
        const xNH3 = 38 + (dA_meet * (pctTime / 100)) * 4.24; // tube x: 38..462 (len 424 px = 100 cm)
        const xHCl = 462 - (dB_meet * (pctTime / 100)) * 4.24;
        const dA_cur = dA_meet * (pctTime / 100);
        const dB_cur = dB_meet * (pctTime / 100);
        const met = (pctTime >= 100);
        ui.valEl.textContent = `Tiến trình khuếch tán: ${pctTime}% thời gian gặp nhau`;

        let extra = '';
        if (stage >= 1) extra += `<text x="36" y="160" font-size="9.1" font-weight="800" fill="#0d9488">Định luật Graham: v(NH₃)/v(HCl) = √(36.5 ÷ 17.0) ≈ 1.4653</text>`;
        if (stage >= 2) extra += `<text x="36" y="178" font-size="9.1" font-weight="800" fill="#0284c7">Cùng thời gian t ⇒ d_A / d_B = 1.4653 và d_A + d_B = 100.0 cm</text>`;
        if (stage >= 3) extra += `<text x="36" y="196" font-size="9.1" font-weight="800" fill="#7c3aed">NH₃ nhẹ hơn nên bay nhanh hơn, vòng khói lệch hẳn sang đầu HCl!</text>`;
        if (stage === 4) extra += `<text x="36" y="216" font-size="9.3" font-weight="850" fill="#059669">★ Vành khói trắng NH₄Cl(r) tại d_A = 100 × 1.4653 ÷ 2.4653 = 59.4 cm!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="492" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="260" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Ống Thủy Tinh Khuếch Tán Ngược Chiều NH₃(k) ↔ HCl(k) (L = 100.0 cm)</text>

          <rect x="38" y="64" width="424" height="36" rx="14" fill="#f8fafc" stroke="#475569" stroke-width="1.8" />
          <circle cx="48" cy="82" r="11" fill="#dbeafe" stroke="#0284c7" stroke-width="1.4" />
          <text x="48" y="54" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0284c7">A: NH₃ (M=17)</text>

          <circle cx="452" cy="82" r="11" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4" />
          <text x="452" y="54" text-anchor="middle" font-size="9.1" font-weight="850" fill="#dc2626">B: HCl (M=36.5)</text>

          <rect x="59" y="72" width="${Math.max(4, xNH3 - 59).toFixed(1)}" height="20" fill="#38bdf8" fill-opacity="0.32" />
          <rect x="${xHCl.toFixed(1)}" y="72" width="${Math.max(4, 441 - xHCl).toFixed(1)}" height="20" fill="#f87171" fill-opacity="0.30" />

          ${met ? `
            <rect x="${(xNH3 - 4).toFixed(1)}" y="65" width="8" height="34" rx="3" fill="#ffffff" stroke="#059669" stroke-width="2.0" />
            <text x="${xNH3.toFixed(1)}" y="118" text-anchor="middle" font-size="9.2" font-weight="850" fill="#059669">Vòng NH₄Cl(r) tại 59.4 cm</text>
          ` : `
            <text x="250" y="118" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Quãng đường đã đi: NH₃ = ${dA_cur.toFixed(1)} cm · HCl = ${dB_cur.toFixed(1)} cm</text>
          `}

          <line x1="38" y1="134" x2="462" y2="134" stroke="#64748b" stroke-width="1.2" />
          <text x="38" y="146" font-size="9.0" font-weight="750" fill="var(--muted)">0 cm</text>
          <text x="250" y="146" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">50.0 cm (Chính giữa)</text>
          <text x="462" y="146" text-anchor="end" font-size="9.0" font-weight="750" fill="var(--muted)">100.0 cm</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Tại ${pctTime}% thời gian gặp mặt:</b> Khí nhẹ <code>NH₃</code> đã tiến được <code>${dA_cur.toFixed(1)} cm</code> từ đầu A, trong khi <code>HCl</code> mới đi được <code>${dB_cur.toFixed(1)} cm</code> từ đầu B.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'ice_plateau') {
        const lam = Math.round(curVal);
        const qNeed = 150 * lam;
        const dtCalc = qNeed / 250.0;
        const isMatch = (lam === 334);
        ui.valEl.textContent = `Thử λ = ${lam} J/g ⇒ Bề rộng thềm 0 °C = ${dtCalc.toFixed(1)} s`;

        const xEnd = clamp(90 + (dtCalc / 260) * 120, 120, 218);
        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">Trên thềm 0 °C: T = const (phá liên kết H mạng đá)</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">Nhiệt cung cấp: Q = P × Δt = 250 × 200.4 = 50 100 J</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">Khối lượng mẫu nước đá tinh khiết: m = 150 g</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ λ = 50 100 ÷ 150 = 334 J/g (chuẩn quốc tế!)</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Đồ Thị Gia Nhiệt 150 g Nước Đá</text>

          <line x1="42" y1="192" x2="224" y2="192" stroke="#64748b" stroke-width="1.3" />
          <line x1="42" y1="48" x2="42" y2="192" stroke="#64748b" stroke-width="1.3" />
          <polyline points="42,176 90,136 ${xEnd.toFixed(1)},136 220,66" fill="none" stroke="${isMatch ? '#059669' : '#0284c7'}" stroke-width="2.4" />
          <line x1="182.5" y1="120" x2="182.5" y2="152" stroke="#d97706" stroke-width="1.8" stroke-dasharray="3,2" />

          <text x="36" y="140" text-anchor="end" font-size="9.0" font-weight="800" fill="#0284c7">0°</text>
          <text x="136" y="126" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b45309">Thềm 0 °C (${dtCalc.toFixed(1)} s)</text>
          <text x="126" y="214" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Đích thềm thực nghiệm: Δt = 200.4 s</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Kiểm Toán Năng Lượng Ẩn Nóng Chảy</text>
          <text x="258" y="60" font-size="9.1" font-weight="800" fill="var(--fg)">• Công suất bếp điện: P = 250 W (J/s)</text>
          <text x="258" y="80" font-size="9.1" font-weight="800" fill="#0284c7">• Khối lượng đá nóng chảy: m = 150 g</text>
          <text x="258" y="100" font-size="9.1" font-weight="800" fill="#d97706">• Nhiệt thử Q = 150 × ${lam} = ${qNeed} J</text>
          <text x="258" y="120" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">• Thời gian thềm = ${dtCalc.toFixed(1)} s / 200.4 s</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử λ = ${lam} J/g:</b> Cần <code>Q = ${qNeed} J</code>, ứng với thời gian thềm phẳng <code>${dtCalc.toFixed(1)} s</code> (thực nghiệm đo <code>200.4 s</code>).`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'effusion_alkane') {
        const mX = Math.round(curVal);
        const tX = 24.0 * Math.sqrt(mX / 32.0);
        const isMatch = (mX === 72);
        ui.valEl.textContent = `Thử M(X) = ${mX} g/mol ⇒ t(X) = ${tX.toFixed(2)} s`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">Cùng V = 50 mL: t(X)/t(O₂) = v(O₂)/v(X) = √(M_X/32)</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">Tỉ số thời gian: 36.0 ÷ 24.0 = 1.50 lần</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#dc2626">Bình phương hai vế: M_X ÷ 32 = 1.50² = 2.25 (bẫy 48!)</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ M(X) = 32.0 × 2.25 = 72 g/mol (Pentan C₅H₁₂)!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Buồng Thoát Khí Vi Xốp (Effusion)</text>

          <rect x="30" y="52" width="192" height="56" rx="8" fill="#dbeafe" stroke="#0284c7" />
          <text x="126" y="73" text-anchor="middle" font-size="9.2" font-weight="850" fill="#0369a1">Mẫu chuẩn: 50 mL O₂ (M = 32)</text>
          <text x="126" y="93" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Thời gian thoát hết: t₁ = 24.0 s</text>

          <rect x="30" y="124" width="192" height="62" rx="8" fill="${isMatch ? '#dcfce7' : '#fef3c7'}" stroke="${isMatch ? '#059669' : '#d97706'}" />
          <text x="126" y="146" text-anchor="middle" font-size="9.2" font-weight="850" fill="#b45309">Hơi ankan X (thử M = ${mX})</text>
          <text x="126" y="166" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">t₂ tính = ${tX.toFixed(2)} s (Đo = 36.0 s)</text>
          <text x="126" y="210" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Khí càng nặng thoát qua lỗ càng lâu</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">So Sánh Đồng Hồ Bấm Giây Thoát Khí</text>
          <rect x="258" y="56" width="128" height="18" rx="4" fill="#0284c7" />
          <text x="394" y="69" font-size="9.0" font-weight="800" fill="#0284c7">O₂: 24.0 s</text>
          <rect x="258" y="86" width="${clamp((tX / 24.0) * 128, 30, 224).toFixed(1)}" height="18" rx="4" fill="${isMatch ? '#059669' : '#d97706'}" />
          <line x1="${(258 + 1.5 * 128).toFixed(1)}" y1="80" x2="${(258 + 1.5 * 128).toFixed(1)}" y2="110" stroke="#059669" stroke-width="2" stroke-dasharray="3,2" />
          <text x="258" y="122" font-size="9.1" font-weight="850" fill="var(--fg)">t(X) = ${tX.toFixed(2)} s / Đích vạch xanh 36.00 s</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử M(X) = ${mX} g/mol:</b> Thời gian thoát <code>50 mL</code> là <code>24.0 × √(${mX}/32) = ${tX.toFixed(2)} s</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        // mode === 'four_stage_water' (50 g ice -10 C -> 100 C steam = 151.65 kJ)
        const seg = Math.round(curVal); // 1..4 segments included
        const qArr = [1.05, 16.70, 20.90, 113.00];
        const qSum = qArr.slice(0, seg).reduce((a, b) => a + b, 0);
        const isDone = (seg === 4);
        ui.valEl.textContent = `Cộng dồn ${seg}/4 chặng năng lượng ⇒ ΣQ = ${qSum.toFixed(2)} kJ`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">Q₁(đá −10→0°) = 1.05 kJ · Q₂(nóng chảy) = 16.70 kJ</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">Q₃(nước 0→100°) = 50×4.18×100 = 20.90 kJ</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">Q₄(hóa hơi 100°) = 50×2260 = 113.00 kJ (chiếm 74.5%!)</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ Tổng Q = 1.05 + 16.70 + 20.90 + 113.00 = 151.65 kJ!</text>`;

        const pts = ['40,186', '68,162', '118,162', '160,92', '224,92'].slice(0, seg + 1).join(' ');

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Đường Cong 4 Chặng (50 g Đá → Hơi)</text>

          <line x1="40" y1="196" x2="226" y2="196" stroke="#64748b" stroke-width="1.3" />
          <line x1="40" y1="50" x2="40" y2="196" stroke="#64748b" stroke-width="1.3" />
          <polyline points="40,186 68,162 118,162 160,92 224,92" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3,2" />
          <polyline points="${pts}" fill="none" stroke="${isDone ? '#059669' : '#0284c7'}" stroke-width="2.8" />
          <text x="92" y="153" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">0 °C</text>
          <text x="192" y="83" text-anchor="middle" font-size="9.0" font-weight="800" fill="#dc2626">100 °C</text>
          <text x="126" y="216" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Đang kích hoạt: ${seg} / 4 giai đoạn nhiệt</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Cơ Cấu 4 Khoản Nhiệt Lượng Cần Cấp</text>
          <text x="258" y="56" font-size="9.0" font-weight="800" fill="var(--fg)">1. Tăng nhiệt đá (−10→0 °C): 1.05 kJ</text>
          <text x="258" y="74" font-size="9.0" font-weight="800" fill="#0284c7">2. Nhiệt ẩn nóng chảy (0 °C): 16.70 kJ</text>
          <text x="258" y="92" font-size="9.0" font-weight="800" fill="#d97706">3. Đun nước lỏng (0→100 °C): 20.90 kJ</text>
          <text x="258" y="110" font-size="9.0" font-weight="800" fill="#dc2626">4. Nhiệt ẩn hóa hơi (100 °C): ${seg >= 4 ? '113.00 kJ' : '(chưa cộng)'}</text>
          <text x="258" y="128" font-size="9.1" font-weight="850" fill="${isDone ? '#059669' : '#0284c7'}">Tổng lũy kế hiện tại: ${qSum.toFixed(2)} kJ</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Cộng ${seg} chặng đầu:</b> Tổng nhiệt lượng đã nạp là <code>${qSum.toFixed(2)} kJ</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_111_phase_diff = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đặt đồng thời bông tẩm <code>NH₃</code> đặc ở đầu trái <code>A</code> và bông tẩm <code>HCl</code> đặc ở đầu phải <code>B</code> của ống thủy tinh dài <code>100.0 cm</code>.',
    '👣 <b>Bước 1/4:</b> Theo Định luật khuếch tán Graham ở cùng nhiệt độ: <code>v(NH₃) ÷ v(HCl) = √(M_HCl ÷ M_NH₃) = √(36.5 ÷ 17.0) ≈ 1.4653</code>.',
    '🔎 <b>Bước 2/4:</b> Trong cùng thời gian bay đến lúc gặp nhau, tỉ số quãng đường bằng tỉ số tốc độ: <code>d_A ÷ d_B = 1.4653</code> với <code>d_A + d_B = 100.0 cm</code>.',
    '☁️ <b>Bước 3/4:</b> Phân tử <code>NH₃ (M = 17)</code> nhẹ hơn phân tử <code>HCl (M = 36.5)</code> nên khuếch tán nhanh hơn, đẩy điểm gặp vượt qua mốc giữa <code>50 cm</code> về phía <code>B</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Vòng khói trắng <code>NH₄Cl(r)</code> xuất hiện cách đầu <code>A</code> đoạn <b>d_A = 100.0 × 1.4653 ÷ 2.4653 ≈ 59.4 cm</b>!'
  ];
  window.VIZ_REGISTRY.chem_111_phase_diff = (el) => mount111(el, {
    mode: 'graham_tube',
    stagePreset: [35, 55, 75, 90, 100],
    slider: { label: 'Kéo tiến trình khuếch tán hai luồng khí (%):', min: 20, max: 100, step: 5, init: 35, win: 100 },
    winBadge: 'Vòng khói trắng NH₄Cl cách đầu NH₃ đúng 59.4 cm',
    finalReadout: 'Hai khí gặp nhau tạo vành tinh thể <code>NH₄Cl(r)</code> tại <code>d_A = 59.44 ≈ 59.4 cm</code> (và <code>d_B = 40.6 cm</code>).',
    banners: [
      'Bước 0: Kéo tiến trình để quan sát hai luồng khí tiến lại gần nhau trong ống',
      'Bước 1: Tính tỉ số tốc độ Graham √(36.5 ÷ 17.0) ≈ 1.4653',
      'Bước 2: Lập hệ phương trình d_A / d_B = 1.4653 và d_A + d_B = 100 cm',
      'Bước 3: Xác nhận điểm gặp lệch sang phía khí nặng HCl (d_A > 50 cm)',
      'Bước 4: Chốt vị trí vòng khói trắng d_A = 59.4 cm'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['111-2'] = {
    title: 'Giải Mã Thềm Nhiệt Ẩn Nóng Chảy 0 °C Trên Đường Cong Gia Nhiệt 150 g Nước Đá',
    guide: 'Kéo thanh trượt thử giá trị nhiệt nóng chảy riêng <code>λ (J/g)</code> của nước đá để độ rộng thềm nằm ngang <code>0 °C</code> khớp đúng <code>200.4 giây</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đun <code>150 g</code> nước đá tinh khiết bằng nguồn nhiệt ổn định <code>P = 250 W</code>, ghi nhận thềm phẳng <code>0 °C</code> kéo dài <code>200.4 giây</code>.',
      '👣 <b>Bước 1/4:</b> Hiểu bản chất thềm phẳng <code>0 °C</code>: toàn bộ nhiệt nạp vào chỉ dùng để bứt gãy mạng liên kết hiđro của tinh thể đá nên nhiệt độ giữ không đổi.',
      '🔎 <b>Bước 2/4:</b> Tổng nhiệt lượng bếp truyền cho hệ trong suốt giai đoạn nóng chảy là <code>Q = P × Δt = 250 × 200.4 = 50 100 J</code>.',
      '⚖️ <b>Bước 3/4:</b> Áp dụng công thức nhiệt ẩn chuyển pha <code>Q = m × λ</code> cho khối lượng mẫu đá <code>m = 150 g</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhiệt nóng chảy riêng của nước đá bằng <b>λ = 50 100 ÷ 150 = 334 J/g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['111-2'] = (el) => mount111(el, {
    mode: 'ice_plateau',
    stagePreset: [260, 290, 310, 360, 334],
    slider: { label: 'Kéo thử nhiệt nóng chảy riêng λ (J/g):', min: 240, max: 400, step: 2, init: 260, win: 334 },
    winBadge: 'λ = 50 100 ÷ 150 = 334 J/g',
    finalReadout: 'Với <code>Q = 250 W × 200.4 s = 50 100 J</code> trên <code>150 g</code> đá, thu được <code>λ = 334 J/g</code>.',
    banners: [
      'Bước 0: Kéo thử λ để bề rộng thềm nóng chảy 0 °C khớp mốc 200.4 giây',
      'Bước 1: Nhận diện đoạn nằm ngang 0 °C là giai đoạn thu nhiệt ẩn nóng chảy',
      'Bước 2: Tính nhiệt lượng Q = 250 W × 200.4 s = 50 100 J',
      'Bước 3: Chia Q cho khối lượng nước đá m = 150 g',
      'Bước 4: Chốt nhiệt nóng chảy riêng λ = 334 J/g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['111-3'] = {
    title: 'Buồng Vi Xốp Thoát Khí (Effusion) Xác Định Phân Tử Khối Hơi Ankan X',
    guide: 'Kéo thanh trượt thử khối lượng mol <code>M(X)</code> của hơi ankan để thời gian thoát hết <code>50.0 mL</code> khớp đúng mốc đồng hồ bấm giây <code>36.0 giây</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cùng thể tích <code>50.0 mL</code> ở cùng <code>(T, P)</code>, khí <code>O₂ (M = 32.0)</code> thoát mất <code>24.0 s</code> còn hơi ankan <code>X</code> mất <code>36.0 s</code>.',
      '👣 <b>Bước 1/4:</b> Vì tốc độ thoát khí tỉ lệ nghịch với thời gian thoát hết cùng một thể tích, ta có <code>t(X) ÷ t(O₂) = √[M(X) ÷ M(O₂)]</code>.',
      '🔎 <b>Bước 2/4:</b> Tính tỉ số thời gian thực nghiệm: <code>t(X) ÷ t(O₂) = 36.0 ÷ 24.0 = 1.50</code>.',
      '⚠️ <b>Bước 3/4:</b> Bình phương hai vế khử căn thức: <code>M(X) ÷ 32.0 = (1.50)² = 2.25</code> (tránh bẫy quên bình phương lấy <code>32 × 1.5 = 48</code>!).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phân tử khối của ankan <code>X</code> bằng <b>32.0 × 2.25 = 72 g/mol</b> (hơi pentan <code>C₅H₁₂</code>)!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['111-3'] = (el) => mount111(el, {
    mode: 'effusion_alkane',
    stagePreset: [48, 56, 64, 86, 72],
    slider: { label: 'Kéo thử khối lượng mol ankan M(X) (g/mol):', min: 40, max: 100, step: 2, init: 48, win: 72 },
    winBadge: 'M(X) = 32.0 × 1.50² = 72 g/mol (C₅H₁₂)',
    finalReadout: 'Tại <code>M(X) = 72 g/mol (C₅H₁₂)</code>, thời gian thoát bằng <code>24.0 × √(72/32) = 36.0 s</code>.',
    banners: [
      'Bước 0: Kéo thử M(X) để đồng hồ thoát khí chạm đúng vạch 36.00 giây',
      'Bước 1: Thiết lập t(X)/t(O₂) = √(M_X / 32.0) cho cùng 50.0 mL khí',
      'Bước 2: Rút gọn tỉ số thời gian 36.0 ÷ 24.0 = 1.50',
      'Bước 3: Bình phương tỉ số (1.50)² = 2.25 trước khi nhân 32.0',
      'Bước 4: Chốt phân tử khối M(X) = 72 g/mol (Pentan)'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['111-4'] = {
    title: 'Cộng Dồn Bốn Chặng Nhiệt Lượng Biến 50.0 g Nước Đá −10 °C Thành Hơi Nước 100 °C',
    guide: 'Kéo thanh trượt kích hoạt lần lượt từ <code>1</code> đến <code>4</code> chặng truyền nhiệt trên giản đồ pha để kiểm toán đầy đủ cả nhiệt hiện lẫn nhiệt ẩn.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đun <code>50.0 g</code> nước đá từ <code>−10.0 °C</code> hóa hơi hoàn toàn ở <code>100.0 °C</code> qua 2 đoạn nghiêng tăng nhiệt và 2 thềm chuyển pha.',
      '👣 <b>Bước 1/4:</b> Tính 2 chặng đầu: nâng đá lên <code>0 °C</code> tốn <code>Q₁ = 50×2.10×10 = 1.05 kJ</code>; nóng chảy đá ở <code>0 °C</code> tốn <code>Q₂ = 50×334 = 16.70 kJ</code>.',
      '🔎 <b>Bước 2/4:</b> Chặng 3 đun nóng <code>50.0 g</code> nước lỏng từ <code>0 °C</code> đến điểm sôi <code>100 °C</code>: <code>Q₃ = 50×4.18×100 = 20 900 J = 20.90 kJ</code>.',
      '🔥 <b>Bước 3/4:</b> Chặng 4 hóa hơi hoàn toàn ở <code>100 °C</code> chiếm tỷ trọng năng lượng lớn nhất: <code>Q₄ = 50×2260 = 113 000 J = 113.00 kJ</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng nhiệt lượng cần cung cấp cho cả 4 giai đoạn bằng <b>1.05 + 16.70 + 20.90 + 113.00 = 151.65 kJ</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['111-4'] = (el) => mount111(el, {
    mode: 'four_stage_water',
    stagePreset: [1, 2, 3, 2, 4],
    slider: { label: 'Kéo chọn số giai đoạn truyền nhiệt cộng dồn (1–4):', min: 1, max: 4, step: 1, init: 1, win: 4 },
    winBadge: 'ΣQ = 1.05 + 16.70 + 20.90 + 113.00 = 151.65 kJ',
    finalReadout: 'Tổng cả 4 chặng năng lượng cho <code>50.0 g</code> nước đá từ <code>−10 °C</code> thành hơi ở <code>100 °C</code> bằng <code>151.65 kJ</code>.',
    banners: [
      'Bước 0: Kéo qua 4 chặng trên đường cong chuyển pha từ −10 °C tới 100 °C',
      'Bước 1: Cộng Q₁ = 1.05 kJ (làm ấm đá) và Q₂ = 16.70 kJ (nóng chảy 0 °C)',
      'Bước 2: Cộng tiếp Q₃ = 20.90 kJ đun nước lỏng từ 0 °C lên 100 °C',
      'Bước 3: Tính nhiệt ẩn hóa hơi Q₄ = 50 × 2260 = 113.00 kJ ở 100 °C',
      'Bước 4: Chốt tổng nhiệt lượng ΣQ = 151.65 kJ'
    ]
  });

  /* ========================================================================
     ENGINE 112: DUAL-SYRINGE %O₂, BAKING SODA, HARD WATER & IRON RUSTING
     ======================================================================== */
  function mount112(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'copper_syringes') {
        const pctPass = curVal; // 20..100% O2 absorbed
        const vO2 = 25.2 * (pctPass / 100);
        const vRem = 120.0 - vO2;
        const pctAir = (vO2 / 120.0) * 100;
        const isDone = (pctPass === 100);
        ui.valEl.textContent = `Tiến độ hấp thụ O₂ qua Cu đỏ: ${pctPass}% ⇒ Còn ${vRem.toFixed(1)} mL`;

        let extra = '';
        if (stage >= 1) extra += `<text x="36" y="160" font-size="9.1" font-weight="800" fill="#0d9488">Phản ứng giữ O₂ thành rắn: 2Cu(r, đỏ) + O₂(k) ⟶ 2CuO(r, đen)</text>`;
        if (stage >= 2) extra += `<text x="36" y="178" font-size="9.1" font-weight="800" fill="#dc2626">Bắt buộc để nguội về đúng 25 °C mới đọc vạch (tránh khí nở nhiệt!)</text>`;
        if (stage >= 3) extra += `<text x="36" y="196" font-size="9.1" font-weight="800" fill="#0284c7">Thể tích O₂ đã phản ứng: V(O₂) = 120.0 − 94.8 = 25.2 mL</text>`;
        if (stage === 4) extra += `<text x="36" y="216" font-size="9.3" font-weight="850" fill="#059669">★ %V(O₂) = 25.2 ÷ 120.0 × 100% = 21.0% (khớp chuẩn khí quyển!)</text>`;

        const wGas = clamp((vRem / 120.0) * 140, 60, 140);

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="492" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="260" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Hệ Hai Xi-Lanh Kín Bơm Không Khí Qua Ống Thạch Anh Chứa Đồng Nung Đỏ</text>

          <rect x="38" y="64" width="144" height="36" rx="5" fill="#f8fafc" stroke="#475569" stroke-width="1.6" />
          <rect x="${(182 - wGas).toFixed(1)}" y="66" width="${wGas.toFixed(1)}" height="32" fill="#dbeafe" />
          <rect x="${(176 - wGas).toFixed(1)}" y="62" width="7" height="40" rx="2" fill="#334155" />
          <text x="110" y="54" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">Xi-lanh A: ${vRem.toFixed(1)} mL</text>

          <rect x="182" y="73" width="156" height="18" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5" />
          <rect x="206" y="75" width="108" height="14" rx="3" fill="${isDone ? '#1e293b' : '#c2410c'}" />
          <text x="260" y="54" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isDone ? '#0f172a' : '#c2410c'}">${isDone ? 'CuO đen + Cu dư' : 'Phoi Cu nung đỏ'}</text>
          <text x="260" y="112" text-anchor="middle" font-size="9.0" font-weight="800" fill="#dc2626">🔥 Đèn cồn nung nóng → Để nguội 25 °C</text>

          <rect x="338" y="64" width="144" height="36" rx="5" fill="#f8fafc" stroke="#475569" stroke-width="1.6" />
          <rect x="340" y="62" width="7" height="40" rx="2" fill="#334155" />
          <text x="410" y="54" text-anchor="middle" font-size="9.1" font-weight="800" fill="#64748b">Xi-lanh B (Ép hết sang A)</text>

          <text x="260" y="138" text-anchor="middle" font-size="9.2" font-weight="850" fill="${isDone ? '#059669' : 'var(--fg)'}">Đã hấp thụ: ${vO2.toFixed(1)} mL O₂ (${pctAir.toFixed(1)}% thể tích mẫu 120.0 mL)</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Đang hấp thụ ${pctPass}% lượng O₂:</b> Thể tích khí đọc ở <code>25 °C</code> giảm từ <code>120.0 mL</code> xuống <code>${vRem.toFixed(1)} mL</code>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'baking_soda') {
        const pctPure = curVal; // 40..96% NaHCO3 in 20.0 g sample
        const mPure = 20.0 * (pctPure / 100);
        const molPure = mPure / 84.0;
        const mLoss = (molPure / 2.0) * 62.0; // 44 CO2 + 18 H2O per 2 mol NaHCO3
        const mRes = 20.0 - mLoss;
        const isMatch = (Math.abs(pctPure - 84) < 0.2);
        ui.valEl.textContent = `Thử %NaHCO₃ = ${pctPure}% ⇒ Bã rắn = ${mRes.toFixed(2)} g`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">2NaHCO₃(r) ⟶ Na₂CO₃(r) + CO₂↑ + H₂O↑</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">Độ hụt Δm = 20.0 − 13.8 = 6.20 g (CO₂ + H₂O)</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">2 mol NaHCO₃ (168 g) mất 44 + 18 = 62.0 g khí!</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ m(NaHCO₃) = 16.8 g ⇒ 16.8 ÷ 20.0 = 84%!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Chén Nung 20.0 g Bột Nở Ở 200 °C</text>

          <rect x="44" y="54" width="164" height="44" rx="7" fill="#fef3c7" stroke="#d97706" />
          <text x="126" y="72" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">Thoát hơi: CO₂↑ + H₂O↑</text>
          <text x="126" y="89" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Δm bay hơi = ${mLoss.toFixed(2)} g</text>

          <rect x="44" y="116" width="164" height="58" rx="8" fill="${isMatch ? '#dcfce7' : '#f1f5f9'}" stroke="${isMatch ? '#059669' : '#64748b'}" />
          <text x="126" y="138" text-anchor="middle" font-size="9.2" font-weight="850" fill="var(--fg)">Bã rắn Na₂CO₃ còn lại:</text>
          <text x="126" y="158" text-anchor="middle" font-size="9.4" font-weight="850" fill="#047857">${mRes.toFixed(2)} g (Đo = 13.80 g)</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Na₂CO₃ có sẵn hoàn toàn bền ở 200 °C</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Tăng Giảm Khối Lượng Nhiệt Phân</text>
          <text x="258" y="58" font-size="9.1" font-weight="800" fill="var(--fg)">• Lượng NaHCO₃ thử: ${mPure.toFixed(2)} g (${pctPure}%)</text>
          <text x="258" y="78" font-size="9.1" font-weight="800" fill="var(--muted)">• Lượng Na₂CO₃ tạp: ${(20 - mPure).toFixed(2)} g</text>
          <text x="258" y="98" font-size="9.1" font-weight="800" fill="#d97706">• Độ hụt tính được: ${mLoss.toFixed(2)} g / 6.20 g</text>
          <text x="258" y="118" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#0284c7'}">• Rắn sau nung: ${mRes.toFixed(2)} g / 13.80 g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử ${pctPure}% NaHCO₃:</b> Bay hơi mất <code>${mLoss.toFixed(2)} g (CO₂ + H₂O)</code>, còn lại <b>${mRes.toFixed(2)} g</b> rắn.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'hard_water') {
        const volL = curVal; // 4..20 L boiled
        const mCa = volL * 0.0025 * 100.0;
        const mMg = volL * 0.0015 * 84.0;
        const mTot = mCa + mMg;
        const isMatch = (Math.abs(volL - 20) < 0.2);
        ui.valEl.textContent = `Đun sôi V = ${volL} L nước cứng ⇒ m(cặn) = ${mTot.toFixed(2)} g`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">M(HCO₃)₂ ⟶ MCO₃↓ + CO₂↑ + H₂O (t°)</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">n(CaCO₃) = 20×0.0025 = 0.050 mol (5.00 g)</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">n(MgCO₃) = 20×0.0015 = 0.030 mol (2.52 g)</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ Tổng cặn đáy ấm = 5.00 + 2.52 = 7.52 g!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Ấm Đun Nước Cứng Tạm Thời (${volL} L)</text>

          <rect x="44" y="50" width="164" height="128" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6" />
          <text x="126" y="76" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0369a1">Ca(HCO₃)₂: 0.0025 M</text>
          <text x="126" y="96" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0369a1">Mg(HCO₃)₂: 0.0015 M</text>
          <rect x="48" y="${(174 - clamp(mTot * 3.2, 6, 26)).toFixed(1)}" width="156" height="${clamp(mTot * 3.2, 6, 26).toFixed(1)}" rx="4" fill="#fde68a" stroke="#d97706" />
          <text x="126" y="142" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">Cặn CaCO₃↓ + MgCO₃↓</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.1" font-weight="800" fill="${isMatch ? '#059669' : 'var(--fg)'}">Tổng cặn lắng: ${mTot.toFixed(2)} g</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Tách Hai Thành Phần Cặn Đá Vôi</text>
          <rect x="258" y="54" width="${clamp(mCa * 26, 10, 145).toFixed(1)}" height="18" rx="3" fill="#0284c7" />
          <text x="258" y="86" font-size="9.1" font-weight="800" fill="#0284c7">■ CaCO₃ (M=100): ${mCa.toFixed(2)} g</text>
          <rect x="258" y="96" width="${clamp(mMg * 26, 8, 120).toFixed(1)}" height="18" rx="3" fill="#7c3aed" />
          <text x="258" y="126" font-size="9.1" font-weight="800" fill="#7c3aed">■ MgCO₃ (M=84): ${mMg.toFixed(2)} g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Đun sôi ${volL} L nước giếng:</b> Lắng xuống <code>${mCa.toFixed(2)} g CaCO₃</code> và <code>${mMg.toFixed(2)} g MgCO₃</code> (tổng <b>${mTot.toFixed(2)} g</b>).`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        // mode === 'iron_absorber' (2.80 g Fe -> Fe2O3.H2O, delta m = +1.65 g)
        const pctConv = curVal; // 20..100%
        const nFe = 0.050 * (pctConv / 100);
        const nRust = nFe / 2.0;
        const mRust = nRust * 178.0;
        const mFeLeft = 2.80 * (1 - pctConv / 100);
        const dm = (mRust + mFeLeft) - 2.80;
        const isDone = (pctConv === 100);
        ui.valEl.textContent = `Sắt hóa gỉ: ${pctConv}% ⇒ Khối lượng tăng Δm = +${dm.toFixed(2)} g`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">n(Fe ban đầu) = 2.80 ÷ 56.0 = 0.050 mol</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">Bảo toàn 2Fe: n(Fe₂O₃·H₂O) = 0.050 ÷ 2 = 0.025 mol</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">M(Fe₂O₃·H₂O) = 160 + 18 = 178.0 g/mol ⇒ 4.45 g</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ Δm = 4.45 − 2.80 = +1.65 g (O₂ + H₂O cộng vào!)</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Gói Hút Oxy Bảo Quản Bánh (2.80 g Fe)</text>

          <rect x="38" y="54" width="176" height="114" rx="10" fill="${isDone ? '#ffedd5' : '#f1f5f9'}" stroke="${isDone ? '#c2410c' : '#64748b'}" stroke-width="1.6" stroke-dasharray="5,3" />
          <text x="126" y="78" text-anchor="middle" font-size="9.2" font-weight="850" fill="#c2410c">4Fe + 3O₂ + 2H₂O ⟶ 2Fe₂O₃·H₂O</text>
          <text x="126" y="102" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Gỉ nâu đỏ: ${mRust.toFixed(2)} g</text>
          <text x="126" y="122" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">Bột Fe chưa gỉ: ${mFeLeft.toFixed(2)} g</text>
          <text x="126" y="148" text-anchor="middle" font-size="9.3" font-weight="850" fill="#059669">Tổng cân nặng: ${(2.80 + dm).toFixed(2)} g</text>
          <text x="126" y="204" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">NaCl + than ẩm tăng tốc ăn mòn điện hóa</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Cân Phân Tích Độ Tăng Khối Lượng Δm</text>
          <rect x="258" y="56" width="120" height="20" rx="3" fill="#64748b" />
          <rect x="378" y="56" width="${clamp(dm * 45, 4, 96).toFixed(1)}" height="20" rx="3" fill="#ea580c" />
          <text x="258" y="94" font-size="9.0" font-weight="800" fill="#475569">■ Gốc Fe kim loại: 2.80 g</text>
          <text x="258" y="114" font-size="9.1" font-weight="850" fill="#ea580c">■ Phần (3O + H₂O) hút thêm: +${dm.toFixed(2)} g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Chuyển hóa ${pctConv}% bột Fe:</b> Khối lượng phần sắt tăng từ <code>2.80 g</code> lên <code>${(2.80 + dm).toFixed(2)} g</code> (<code>+${dm.toFixed(2)} g</code>).`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_112_air_water = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hệ kín gồm hai xi-lanh chứa <code>120.0 mL</code> không khí khô ở <code>25 °C, 1 atm</code> bơm qua ống thạch anh chứa phoi <code>Cu</code> dư nung đỏ.',
    '👣 <b>Bước 1/4:</b> Phoi đồng nung nóng khử chọn lọc toàn bộ khí oxy tạo chất rắn màu đen <code>2Cu(r) + O₂(k) ⟶ 2CuO(r)</code>, còn khí <code>N₂</code> và <code>Ar</code> trơ giữ nguyên.',
    '🔎 <b>Bước 2/4:</b> Nguyên tắc thực nghiệm sống còn: phải để toàn bộ ống và xi-lanh nguội hẳn về đúng <code>25 °C</code> ban đầu trước khi đọc vạch thể tích <code>94.8 mL</code>!',
    '⚖️ <b>Bước 3/4:</b> Độ sụt giảm thể tích khí ở cùng <code>(T, P)</code> chính bằng thể tích <code>O₂</code> có trong mẫu: <code>V(O₂) = 120.0 − 94.8 = 25.2 mL</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phần trăm thể tích oxy trong không khí khô bằng <b>25.2 ÷ 120.0 × 100% = 21%</b>!'
  ];
  window.VIZ_REGISTRY.chem_112_air_water = (el) => mount112(el, {
    mode: 'copper_syringes',
    stagePreset: [25, 50, 75, 90, 100],
    slider: { label: 'Kéo tiến trình bơm khí qua buồng đồng nung đỏ (%):', min: 20, max: 100, step: 5, init: 25, win: 100 },
    winBadge: 'V(O₂) = 25.2 mL ⇒ %V(O₂) = 25.2 ÷ 120.0 = 21%',
    finalReadout: 'Độ giảm thể tích ở cùng <code>25 °C, 1 atm</code> là <code>25.2 mL</code>, xác nhận không khí khô chứa <code>21.0% O₂</code>.',
    banners: [
      'Bước 0: Bơm 120.0 mL không khí qua phoi Cu nung đỏ và theo dõi vạch pít-tông',
      'Bước 1: Phoi Cu đỏ chuyển hóa toàn bộ O₂ thành CuO rắn màu đen',
      'Bước 2: Làm nguội hệ về đúng 25 °C, 1 atm đọc vạch 94.8 mL',
      'Bước 3: Tính thể tích O₂ phản ứng = 120.0 − 94.8 = 25.2 mL',
      'Bước 4: Chốt thành phần thể tích %V(O₂) = 21%'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['112-2'] = {
    title: 'Kiểm Định Độ Tinh Khiết Bột Nở Làm Bánh NaHCO₃ Lẫn Na₂CO₃ Bằng Nhiệt Phân 200 °C',
    guide: 'Kéo thanh trượt hàm lượng <code>%NaHCO₃</code> trong <code>20.0 g</code> mẫu bột nở để khối lượng bã rắn sau nung ở <code>200 °C</code> khớp mốc <code>13.8 g</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nung <code>20.0 g</code> mẫu bột nở (<code>NaHCO₃</code> lẫn <code>Na₂CO₃</code> bền nhiệt) ở <code>200 °C</code> đến khối lượng không đổi còn <code>13.8 g</code>.',
      '👣 <b>Bước 1/4:</b> Chỉ có <code>NaHCO₃</code> bị nhiệt phân ở <code>200 °C</code> theo phương trình <code>2NaHCO₃(r) ⟶ Na₂CO₃(r) + CO₂↑ + H₂O↑</code>.',
      '🔎 <b>Bước 2/4:</b> Độ hụt khối lượng chất rắn <code>Δm = 20.0 − 13.8 = 6.20 g</code> chính là tổng khối lượng khí <code>CO₂</code> và hơi <code>H₂O</code> thoát ra.',
      '⚖️ <b>Bước 3/4:</b> Cứ <code>2 mol NaHCO₃ (168.0 g)</code> phân hủy thoát ra <code>44.0 + 18.0 = 62.0 g</code> hơi ⇒ <code>6.20 g</code> hơi ứng với <code>0.20 mol NaHCO₃ = 16.8 g</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phần trăm khối lượng <code>NaHCO₃</code> nguyên chất trong bột nở bằng <b>16.8 ÷ 20.0 × 100% = 84%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['112-2'] = (el) => mount112(el, {
    mode: 'baking_soda',
    stagePreset: [60, 70, 78, 90, 84],
    slider: { label: 'Kéo thử hàm lượng NaHCO₃ trong mẫu bột nở (%):', min: 40, max: 96, step: 2, init: 60, win: 84 },
    winBadge: '16.8 g NaHCO₃ / 20.0 g mẫu ⇒ Độ tinh khiết = 84%',
    finalReadout: 'Độ giảm <code>6.20 g</code> ứng với <code>0.20 mol = 16.8 g NaHCO₃</code>, chiếm chính xác <code>84.0%</code> mẫu <code>20.0 g</code>.',
    banners: [
      'Bước 0: Kéo thử %NaHCO₃ để bã rắn sau nung chạm đúng 13.80 g',
      'Bước 1: Chỉ NaHCO₃ phân hủy giải phóng CO₂ + H₂O ở 200 °C',
      'Bước 2: Tính độ hụt khối lượng Δm = 20.0 − 13.8 = 6.20 g',
      'Bước 3: Tăng giảm khối lượng: 6.20 ÷ 62.0 × 2 = 0.20 mol NaHCO₃ (16.8 g)',
      'Bước 4: Chốt độ tinh khiết bột nở %NaHCO₃ = 84%'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['112-3'] = {
    title: 'Đun Sôi 20.0 L Nước Cứng Tạm Thời & Định Lượng Lớp Cặn Đá Vôi Đáy Ấm',
    guide: 'Kéo thanh trượt thể tích nước giếng đá vôi đem đun sôi từ <code>4 L</code> lên <code>20 L</code> để theo dõi sự tích tụ của hai muối kết tủa <code>CaCO₃↓</code> và <code>MgCO₃↓</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đun sôi kỹ <code>20.0 L</code> nước cứng tạm thời chứa đồng thời <code>Ca(HCO₃)₂ 0.0025 M</code> và <code>Mg(HCO₃)₂ 0.0015 M</code>.',
      '👣 <b>Bước 1/4:</b> Khi đun sôi, các muối hiđrocacbonat phân hủy tạo kết tủa cacbonat không tan bám thành cặn đáy ấm: <code>M(HCO₃)₂ ⟶ MCO₃↓ + CO₂↑ + H₂O</code>.',
      '🔎 <b>Bước 2/4:</b> Tính lượng cặn canxi cacbonat: <code>n(CaCO₃) = 20.0 × 0.0025 = 0.050 mol ⇒ m(CaCO₃) = 0.050 × 100.0 = 5.00 g</code>.',
      '⚖️ <b>Bước 3/4:</b> Tính lượng cặn magie cacbonat: <code>n(MgCO₃) = 20.0 × 0.0015 = 0.030 mol ⇒ m(MgCO₃) = 0.030 × 84.0 = 2.52 g</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng khối lượng lớp cặn rắn bám dưới đáy ấm bằng <b>5.00 + 2.52 = 7.52 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['112-3'] = (el) => mount112(el, {
    mode: 'hard_water',
    stagePreset: [8, 12, 16, 18, 20],
    slider: { label: 'Kéo thể tích nước cứng đem đun sôi V (L):', min: 4, max: 20, step: 2, init: 8, win: 20 },
    winBadge: 'm(cặn) = 5.00 g CaCO₃ + 2.52 g MgCO₃ = 7.52 g',
    finalReadout: 'Đun sôi <code>20.0 L</code> nước cứng tạm thời tách ra <code>5.00 g CaCO₃ + 2.52 g MgCO₃ = 7.52 g</code> cặn đáy ấm.',
    banners: [
      'Bước 0: Kéo thể tích nước đun sôi để quan sát sự lắng cặn đáy ấm',
      'Bước 1: Viết phương trình nhiệt phân muối Ca(HCO₃)₂ và Mg(HCO₃)₂',
      'Bước 2: Tính khối lượng kết tủa CaCO₃ = 0.050 × 100 = 5.00 g',
      'Bước 3: Tính khối lượng kết tủa MgCO₃ = 0.030 × 84 = 2.52 g',
      'Bước 4: Chốt tổng khối lượng cặn đáy ấm = 7.52 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['112-4'] = {
    title: 'Gói Hút Oxy Bảo Quản Bánh (2.80 g Bột Sắt) & Độ Tăng Khối Lượng Khi Hóa Gỉ',
    guide: 'Kéo thanh trượt phần trăm bột sắt đã chuyển hóa thành gỉ sắt hiđrat <code>Fe₂O₃·H₂O</code> để quan sát khối lượng oxy và ẩm bị khóa chặt vào gói bột.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Gói hút oxy chứa <code>2.80 g</code> bột sắt hoạt tính chuyển hóa hoàn toàn thành gỉ sắt hiđrat <code>Fe₂O₃·H₂O (M = 178.0 g/mol)</code>.',
      '👣 <b>Bước 1/4:</b> Quy đổi số mol bột sắt ban đầu trong gói bảo quản: <code>n(Fe) = 2.80 ÷ 56.0 = 0.050 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Bảo toàn nguyên tố Sắt (mỗi phân tử <code>Fe₂O₃·H₂O</code> chứa <code>2</code> nguyên tử <code>Fe</code>): <code>n(Fe₂O₃·H₂O) = 0.050 ÷ 2 = 0.025 mol</code>.',
      '⚖️ <b>Bước 3/4:</b> Khối lượng gỉ sắt thu được là <code>m(gỉ) = 0.025 × 178.0 = 4.45 g</code> (tăng lên do gắn thêm <code>3O + H₂O = 66 g/mol</code> từ không khí ẩm!).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Độ tăng khối lượng <code>Δm</code> của phần sắt sau khi hóa gỉ hoàn toàn bằng <b>4.45 − 2.80 = 1.65 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['112-4'] = (el) => mount112(el, {
    mode: 'iron_absorber',
    stagePreset: [40, 60, 75, 90, 100],
    slider: { label: 'Kéo tiến độ bột sắt hóa gỉ hút oxy (%):', min: 20, max: 100, step: 5, init: 40, win: 100 },
    winBadge: 'Δm = 4.45 − 2.80 = +1.65 g (0.025 mol × 66 g/mol)',
    finalReadout: '<code>2.80 g Fe (0.050 mol)</code> tạo <code>0.025 mol Fe₂O₃·H₂O (4.45 g)</code>, tăng thêm đúng <code>1.65 g</code>.',
    banners: [
      'Bước 0: Kéo tiến độ ăn mòn bột sắt hoạt tính trong gói hút oxy',
      'Bước 1: Đổi 2.80 g bột sắt (M = 56.0) thành 0.050 mol Fe',
      'Bước 2: Bảo toàn nguyên tố Fe suy ra 0.025 mol Fe₂O₃·H₂O',
      'Bước 3: Tính khối lượng gỉ sắt 0.025 × 178.0 = 4.45 g',
      'Bước 4: Chốt độ tăng khối lượng Δm = 1.65 g'
    ]
  });

  /* ========================================================================
     ENGINE 209: METAL PLATE Δm BALANCE, TWIN-BEAKER R, Mg+Fe CASCADE & Fe+Ag⁺
     ======================================================================== */
  function mount209(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'fe_cuso4_plate') {
        const nReact = curVal; // 0.02..0.18 mol CuSO4 reacted
        const dm = nReact * (64.0 - 56.0);
        const mPlate = 50.00 + dm;
        const nRem = 0.20 - nReact;
        const cmRem = nRem / 0.20;
        const isMatch = (Math.abs(nReact - 0.15) < 0.003);
        ui.valEl.textContent = `n(CuSO₄ pư) = ${nReact.toFixed(2)} mol ⇒ m(thanh) = ${mPlate.toFixed(2)} g`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">Fe(56) + Cu²⁺ ⟶ Fe²⁺ + Cu↓(64): +8.0 g/mol</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">Δm = 51.20 − 50.00 = +1.20 g ⇒ n_pư = 0.15 mol</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">n(CuSO₄ dư) = 0.20 − 0.15 = 0.050 mol</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ C_M(CuSO₄ dư) = 0.050 ÷ 0.200 = 0.25 M!</text>`;

        const blueOpacity = clamp(0.12 + cmRem * 0.45, 0.10, 0.60);

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Thanh Sắt Treo Cân Điện Tử (200 mL)</text>

          <rect x="64" y="44" width="124" height="26" rx="5" fill="#1e293b" />
          <text x="126" y="61" text-anchor="middle" font-size="9.8" font-weight="850" fill="#34d399">${mPlate.toFixed(2)} g (+${dm.toFixed(2)})</text>
          <line x1="126" y1="70" x2="126" y2="96" stroke="#475569" stroke-width="2" />

          <rect x="52" y="92" width="148" height="104" rx="8" fill="#0284c7" fill-opacity="${blueOpacity.toFixed(2)}" stroke="#0284c7" stroke-width="1.6" />
          <rect x="112" y="86" width="28" height="84" rx="3" fill="#64748b" />
          <rect x="110" y="114" width="32" height="${clamp(nReact * 340, 6, 58).toFixed(1)}" rx="3" fill="#c2410c" />
          <text x="126" y="186" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">CuSO₄ còn: ${cmRem.toFixed(2)} M</text>
          <text x="126" y="214" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Đích cân đọc: 51.20 g (tăng +1.20 g)</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Cân Bằng Tăng Giảm Khối Lượng Thanh</text>
          <text x="258" y="58" font-size="9.1" font-weight="800" fill="#dc2626">• Fe tan ra: −${(nReact * 56).toFixed(2)} g (${nReact.toFixed(2)} mol)</text>
          <text x="258" y="78" font-size="9.1" font-weight="800" fill="#c2410c">• Cu đỏ bám vào: +${(nReact * 64).toFixed(2)} g (${nReact.toFixed(2)} mol)</text>
          <text x="258" y="98" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#0284c7'}">• Độ tăng ròng Δm = +${dm.toFixed(2)} g / +1.20 g</text>
          <text x="258" y="118" font-size="9.1" font-weight="800" fill="var(--fg)">• Nồng độ CuSO₄ còn: ${cmRem.toFixed(2)} M</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Phản ứng ${nReact.toFixed(2)} mol CuSO₄:</b> Thanh sắt tăng <code>+${dm.toFixed(2)} g</code> (lên <code>${mPlate.toFixed(2)} g</code>), dung dịch còn <b>${cmRem.toFixed(2)} M</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'twin_beaker_r') {
        const mR = Math.round(curVal);
        const dm1 = 0.050 * (64.0 - mR);      // Cu(NO3)2 beaker (target -0.050 g)
        const dm2 = 0.050 * (216.0 - mR);     // AgNO3 beaker (0.100 mol Ag+ => 0.050 mol R, target +7.55 g)
        const isMatch = (mR === 65);
        ui.valEl.textContent = `Thử M(R) = ${mR} ⇒ Δm₁ = ${dm1.toFixed(3)} g · Δm₂ = +${dm2.toFixed(2)} g`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">Cốc 1: R + Cu²⁺ ⟶ R²⁺ + Cu↓ (thanh giảm ⇒ R &gt; 64!)</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">0.050 × (R − 64) = 0.050 g ⇒ R − 64 = 1</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">Cốc 2 đối chứng: 0.050 × (216 − 65) = +7.55 g!</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ R = 65 g/mol (Kẽm — Zn đứng trước Cu, Ag)!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Hai Cốc Đối Chứng Của Thanh R(II)</text>

          <rect x="26" y="54" width="94" height="122" rx="7" fill="#dbeafe" stroke="#0284c7" />
          <text x="73" y="74" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">Cốc Cu(NO₃)₂</text>
          <text x="73" y="94" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">0.050 mol Cu²⁺</text>
          <text x="73" y="124" text-anchor="middle" font-size="9.1" font-weight="850" fill="#dc2626">Δm₁=${dm1.toFixed(3)} g</text>
          <text x="73" y="156" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Đo: −0.050 g</text>

          <rect x="132" y="54" width="94" height="122" rx="7" fill="#f1f5f9" stroke="#64748b" />
          <text x="179" y="74" text-anchor="middle" font-size="9.1" font-weight="850" fill="#334155">Cốc AgNO₃</text>
          <text x="179" y="94" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">0.100 mol Ag⁺</text>
          <text x="179" y="124" text-anchor="middle" font-size="9.1" font-weight="850" fill="#059669">Δm₂=+${dm2.toFixed(2)} g</text>
          <text x="179" y="156" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Đo: +7.55 g</text>

          <text x="126" y="206" text-anchor="middle" font-size="9.1" font-weight="800" fill="${isMatch ? '#059669' : 'var(--fg)'}">Đang thử nguyên tử khối M(R) = ${mR}</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Giải Hệ Độ Biến Thiên Khối Lượng</text>
          <text x="258" y="58" font-size="9.1" font-weight="800" fill="var(--fg)">• Với Cu²⁺ (tỉ lệ 1:1): Δm₀ = 64 − R = ${64 - mR} g/mol</text>
          <text x="258" y="80" font-size="9.1" font-weight="800" fill="var(--fg)">• Với 2Ag⁺ (tỉ lệ 1:2): Δm₀ = 216 − R = ${216 - mR} g/mol</text>
          <text x="258" y="102" font-size="9.1" font-weight="800" fill="#dc2626">• Cốc 1 tính: ${dm1.toFixed(3)} g (Đích −0.050 g)</text>
          <text x="258" y="122" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#0284c7'}">• Cốc 2 tính: +${dm2.toFixed(2)} g (Đích +7.55 g)</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Thử M(R) = ${mR} g/mol:</b> Cho <code>Δm₁ = ${dm1.toFixed(3)} g</code> ở cốc đồng và <code>Δm₂ = +${dm2.toFixed(2)} g</code> ở cốc bạc.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else if (cfg.mode === 'priority_cascade') {
        const eFlow = curVal; // 0.04..0.18 mol electrons transferred (max needed by ions = 0.08 + 0.10 = 0.18 mol!)
        const nAgDep = Math.min(0.080, eFlow);
        const eAfterAg = Math.max(0, eFlow - 0.080);
        const nCuDep = Math.min(0.050, eAfterAg / 2.0);
        const nMgLeft = Math.max(0, 0.050 - eFlow / 2.0);
        const eFromFe = Math.max(0, eFlow - 0.100);
        const nFeLeft = Math.max(0, 0.050 - eFromFe / 2.0);
        const mSolid = nAgDep * 108.0 + nCuDep * 64.0 + nMgLeft * 24.0 + nFeLeft * 56.0;
        const isDone = (Math.abs(eFlow - 0.18) < 0.003);
        ui.valEl.textContent = `Trao đổi n(e) = ${eFlow.toFixed(2)} mol ⇒ m(rắn X) = ${mSolid.toFixed(2)} g`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">Thứ tự: Mg khử hết 0.08 Ag⁺ (tốn 0.04 Mg)</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#0284c7">0.01 Mg còn lại khử 0.01 Cu²⁺ (còn 0.04 Cu²⁺)</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">0.05 Fe khử nốt 0.04 Cu²⁺ ⇒ Còn 0.01 mol Fe dư!</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ m(X) = 8.64(Ag) + 3.20(Cu) + 0.56(Fe) = 12.40 g!</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Tháp Ưu Tiên Khử (Mg, Fe + Ag⁺, Cu²⁺)</text>

          <rect x="30" y="48" width="192" height="36" rx="6" fill="#f1f5f9" stroke="#64748b" />
          <text x="126" y="70" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">1. Ag↓ tách ra: ${nAgDep.toFixed(3)} mol (${(nAgDep * 108).toFixed(2)} g)</text>

          <rect x="30" y="94" width="192" height="36" rx="6" fill="#ffedd5" stroke="#c2410c" />
          <text x="126" y="116" text-anchor="middle" font-size="9.1" font-weight="850" fill="#c2410c">2. Cu↓ tách ra: ${nCuDep.toFixed(3)} mol (${(nCuDep * 64).toFixed(2)} g)</text>

          <rect x="30" y="140" width="192" height="44" rx="6" fill="${isDone ? '#dcfce7' : '#dbeafe'}" stroke="${isDone ? '#059669' : '#0284c7'}" />
          <text x="126" y="158" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">3. KL chưa tan: ${nFeLeft.toFixed(3)} Fe · ${nMgLeft.toFixed(3)} Mg</text>
          <text x="126" y="175" text-anchor="middle" font-size="9.1" font-weight="850" fill="#047857">Tổng rắn X = ${mSolid.toFixed(2)} g</text>
          <text x="126" y="210" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Tổng e ion nhận tối đa = 0.08 + 0.10 = 0.18 mol</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Kiểm Toán Bảo Toàn Electron Hệ 4 Chất</text>
          <text x="258" y="58" font-size="9.1" font-weight="800" fill="var(--fg)">• Trần e nhường (Mg + Fe→Fe²⁺): 0.200 mol</text>
          <text x="258" y="78" font-size="9.1" font-weight="800" fill="#0284c7">• Trần e nhận (Ag⁺ + Cu²⁺): 0.180 mol</text>
          <text x="258" y="98" font-size="9.1" font-weight="800" fill="#d97706">• Tiến trình e đã trao đổi: ${eFlow.toFixed(2)} / 0.18 mol</text>
          <text x="258" y="118" font-size="9.2" font-weight="850" fill="${isDone ? '#059669' : 'var(--fg)'}">• Khối lượng rắn X = ${mSolid.toFixed(2)} g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Tại ${eFlow.toFixed(2)} mol e trao đổi:</b> Rắn <code>X</code> đang có tổng khối lượng <b>${mSolid.toFixed(2)} g</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      } else {
        // mode === 'fe_agno3_twostage' (0.050 mol Fe + nAg mol AgNO3, win at 0.130 mol -> 14.04 g Ag)
        const nAgIn = curVal; // 0.04..0.15 mol AgNO3
        const nAgStage1 = Math.min(0.100, nAgIn);
        const nFe2 = nAgStage1 / 2.0;
        const nAgRem = Math.max(0, nAgIn - 0.100);
        const nAgStage2 = Math.min(nFe2, nAgRem);
        const nAgTot = nAgStage1 + nAgStage2;
        const mAg = nAgTot * 108.0;
        const isMatch = (Math.abs(nAgIn - 0.13) < 0.003);
        ui.valEl.textContent = `Rót n(AgNO₃) = ${nAgIn.toFixed(2)} mol ⇒ m(Ag↓) = ${mAg.toFixed(2)} g`;

        let extra = '';
        if (stage >= 1) extra += `<text x="258" y="144" font-size="9.0" font-weight="800" fill="#0d9488">Nấc 1: Fe(0.05) + 2Ag⁺(0.10) ⟶ Fe²⁺ + 2Ag↓</text>`;
        if (stage >= 2) extra += `<text x="258" y="162" font-size="9.0" font-weight="800" fill="#d97706">Còn dư Ag⁺: 0.130 − 0.100 = 0.030 mol Ag⁺!</text>`;
        if (stage >= 3) extra += `<text x="258" y="180" font-size="9.0" font-weight="800" fill="#7c3aed">Nấc 2: Fe²⁺ + Ag⁺(0.03) ⟶ Fe³⁺ + 0.030 Ag↓</text>`;
        if (stage === 4) extra += `<text x="258" y="200" font-size="9.3" font-weight="850" fill="#059669">★ Tổng Ag = 0.130 × 108 = 14.04 g (bẫy 10.80 g!)</text>`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Hai Nấc Oxi Hóa Sắt Bởi AgNO₃</text>

          <rect x="34" y="50" width="184" height="52" rx="7" fill="#dbeafe" stroke="#0284c7" />
          <text x="126" y="69" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">Nấc 1 (Fe → Fe²⁺, tối đa 0.10 Ag⁺)</text>
          <text x="126" y="88" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Ag↓ nấc 1: ${nAgStage1.toFixed(3)} mol (${(nAgStage1 * 108).toFixed(2)} g)</text>

          <rect x="34" y="114" width="184" height="56" rx="7" fill="${nAgStage2 > 0 ? '#fef3c7' : '#f1f5f9'}" stroke="${nAgStage2 > 0 ? '#d97706' : '#94a3b8'}" />
          <text x="126" y="134" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">Nấc 2 (Fe²⁺ → Fe³⁺ khi Ag⁺ &gt; 0.10)</text>
          <text x="126" y="153" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Ag↓ nấc 2: +${nAgStage2.toFixed(3)} mol (+${(nAgStage2 * 108).toFixed(2)} g)</text>
          <text x="126" y="206" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Tổng kết tủa Ag = ${mAg.toFixed(2)} g</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Thang Tỉ Lệ T = n(Ag⁺) / n(Fe)</text>
          <text x="258" y="58" font-size="9.1" font-weight="800" fill="var(--fg)">• Tỉ số hiện tại: T = ${(nAgIn / 0.05).toFixed(2)} (Mốc 2.0 → 3.0)</text>
          <text x="258" y="78" font-size="9.1" font-weight="800" fill="#0284c7">• Fe²⁺ trong dd: ${(nFe2 - nAgStage2).toFixed(3)} mol</text>
          <text x="258" y="98" font-size="9.1" font-weight="800" fill="#d97706">• Fe³⁺ sinh thêm: ${nAgStage2.toFixed(3)} mol</text>
          <text x="258" y="118" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : '#7c3aed'}">• Tổng n(Ag↓) = ${nAgTot.toFixed(3)} mol (${mAg.toFixed(2)} g)</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        ui.readout.innerHTML = stage < 4
          ? `🔬 <b>Với ${nAgIn.toFixed(2)} mol AgNO₃ (T = ${(nAgIn / 0.05).toFixed(2)}):</b> Thu được tổng cộng <code>${nAgTot.toFixed(3)} mol Ag</code> = <b>${mAg.toFixed(2)} g</b>.`
          : `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
      }
    }

    wireLabLifecycle(ui, cfg, () => stage, (s) => { stage = s; }, (v) => { curVal = v; }, render);
  }

  window.VIZ_STAGE_CAPTIONS_EXT.chem_209_metal_plate = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nhúng thanh sắt nặng <code>50.00 g</code> vào <code>200 mL</code> dung dịch <code>CuSO₄ 1.00 M (0.20 mol)</code>; sau thí nghiệm thanh nặng <code>51.20 g</code>.',
    '👣 <b>Bước 1/4:</b> Phương pháp tăng giảm khối lượng cho <code>Fe + CuSO₄ ⟶ FeSO₄ + Cu↓</code>: cứ <code>1 mol Fe (56 g)</code> tan có <code>1 mol Cu (64 g)</code> bám làm thanh tăng <code>+8.0 g</code>.',
    '🔎 <b>Bước 2/4:</b> Thanh kim loại tăng thực tế <code>Δm = 51.20 − 50.00 = +1.20 g</code> ⇒ Số mol <code>CuSO₄</code> đã phản ứng là <code>1.20 ÷ 8.0 = 0.150 mol</code>.',
    '⚖️ <b>Bước 3/4:</b> Lượng muối đồng còn dư lại trong dung dịch là <code>n(CuSO₄ dư) = 0.200 − 0.150 = 0.050 mol</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nồng độ mol của <code>CuSO₄</code> còn lại trong <code>200 mL (0.200 L)</code> dung dịch bằng <b>0.050 ÷ 0.200 = 0.25 M</b>!'
  ];
  window.VIZ_REGISTRY.chem_209_metal_plate = (el) => mount209(el, {
    mode: 'fe_cuso4_plate',
    stagePreset: [0.05, 0.08, 0.12, 0.18, 0.15],
    slider: { label: 'Kéo lượng CuSO₄ đã phản ứng n (mol):', min: 0.02, max: 0.18, step: 0.01, init: 0.05, win: 0.15 },
    winBadge: 'n_pư = 0.15 mol ⇒ C_M(CuSO₄ dư) = 0.05 ÷ 0.20 = 0.25 M',
    finalReadout: 'Thanh tăng <code>+1.20 g</code> ứng với <code>0.15 mol CuSO₄</code> phản ứng, còn lại <code>0.05 mol / 0.20 L = 0.25 M</code>.',
    banners: [
      'Bước 0: Kéo lượng CuSO₄ phản ứng để số chỉ cân chạm đúng 51.20 g',
      'Bước 1: Cứ 1 mol Fe thay bằng 1 mol Cu làm thanh tăng +8.0 g',
      'Bước 2: Từ Δm = +1.20 g suy ra n(CuSO₄ pư) = 1.20 ÷ 8.0 = 0.15 mol',
      'Bước 3: Trừ số mol đầu được n(CuSO₄ dư) = 0.20 − 0.15 = 0.05 mol',
      'Bước 4: Chốt nồng độ C_M(CuSO₄ còn lại) = 0.25 M'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['209-2'] = {
    title: 'Đối Chứng Hai Cốc Cu(NO₃)₂ (Thanh Giảm) & AgNO₃ (Thanh Tăng) Tìm Kim Loại R(II)',
    guide: 'Kéo thanh trượt thử nguyên tử khối <code>M(R)</code> của kim loại hóa trị II để thỏa mãn đồng thời độ giảm <code>−0.050 g</code> ở cốc đồng và độ tăng <code>+7.55 g</code> ở cốc bạc.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thanh <code>R(II)</code> giảm <code>0.050 g</code> khi phản ứng <code>0.050 mol Cu(NO₃)₂</code> nhưng tăng <code>7.55 g</code> khi phản ứng <code>0.100 mol AgNO₃</code>.',
      '👣 <b>Bước 1/4:</b> Ở cốc 1 (<code>R + Cu²⁺ ⟶ R²⁺ + Cu↓</code>), thanh bị giảm khối lượng chứng tỏ <code>R</code> nặng hơn đồng (<code>M_R &gt; 64.0</code>).',
      '🔎 <b>Bước 2/4:</b> Lập phương trình giảm khối lượng cốc 1: <code>0.050 × (M_R − 64.0) = 0.050 g ⇒ M_R − 64.0 = 1.0 ⇒ M_R = 65.0</code>.',
      '⚖️ <b>Bước 3/4:</b> Kiểm chứng độc lập ở cốc 2 (<code>R + 2Ag⁺ ⟶ R²⁺ + 2Ag↓</code>): <code>0.050 mol R</code> đẩy <code>0.100 mol Ag</code> tăng <code>0.050 × (216 − 65) = +7.55 g</code> (khớp 100%!).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nguyên tử khối của kim loại <code>R</code> bằng <b>65 g/mol</b> (kim loại Kẽm <code>Zn</code>)!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['209-2'] = (el) => mount209(el, {
    mode: 'twin_beaker_r',
    stagePreset: [56, 60, 68, 72, 65],
    slider: { label: 'Kéo thử nguyên tử khối kim loại M(R) (g/mol):', min: 24, max: 75, step: 1, init: 56, win: 65 },
    winBadge: 'M(R) = 65 g/mol (Kẽm — Zn khớp cả hai cốc)',
    finalReadout: 'Kim loại <code>Zn (M = 65 g/mol)</code> giảm <code>0.050 g</code> trong <code>Cu(NO₃)₂</code> và tăng <code>7.55 g</code> trong <code>AgNO₃</code>.',
    banners: [
      'Bước 0: Kéo thử M(R) để khớp đồng thời số đo Δm₁ và Δm₂ ở hai cốc',
      'Bước 1: Thanh giảm trong Cu(NO₃)₂ chứng tỏ M(R) > 64.0',
      'Bước 2: Giải 0.050 × (M_R − 64.0) = 0.050 suy ra M_R = 65.0',
      'Bước 3: Kiểm chứng cốc bạc 0.050 × (216 − 65) = +7.55 g',
      'Bước 4: Chốt nguyên tử khối R = 65 g/mol (Zn)'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['209-3'] = {
    title: 'Tháp Ưu Tiên Oxi Hóa – Khử Cho Hỗn Hợp Bột Mg + Fe Vào AgNO₃ + Cu(NO₃)₂',
    guide: 'Kéo thanh trượt số mol electron trao đổi từ <code>0.04</code> đến <code>0.18 mol</code> để quan sát thứ tự kết tủa tuần tự <code>Ag↓ → Cu↓</code> và lượng <code>Fe</code> còn dư.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho <code>0.050 mol Mg + 0.050 mol Fe</code> vào dung dịch chứa <code>0.080 mol AgNO₃</code> và <code>0.050 mol Cu(NO₃)₂</code>.',
      '👣 <b>Bước 1/4:</b> Chất khử mạnh nhất gặp chất oxi hóa mạnh nhất trước: <code>0.040 mol Mg</code> khử sạch <code>0.080 mol Ag⁺</code> tạo <code>0.080 mol Ag↓ (8.64 g)</code>.',
      '🔎 <b>Bước 2/4:</b> Lượng <code>Mg</code> còn lại (<code>0.010 mol</code>) khử tiếp <code>0.010 mol Cu²⁺</code>; còn lại <code>0.040 mol Cu²⁺</code> trong dung dịch.',
      '⚖️ <b>Bước 3/4:</b> Đến lượt <code>0.050 mol Fe</code> khử hết <code>0.040 mol Cu²⁺</code> (tổng <code>0.050 mol Cu↓ = 3.20 g</code>) và vẫn còn dư <code>0.010 mol Fe (0.56 g)</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng khối lượng chất rắn <code>X</code> thu được bằng <b>8.64 + 3.20 + 0.56 = 12.4 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['209-3'] = (el) => mount209(el, {
    mode: 'priority_cascade',
    stagePreset: [0.06, 0.08, 0.12, 0.15, 0.18],
    slider: { label: 'Kéo tổng số mol electron trao đổi n(e) (mol):', min: 0.04, max: 0.18, step: 0.01, init: 0.06, win: 0.18 },
    winBadge: 'm(X) = 8.64 g Ag + 3.20 g Cu + 0.56 g Fe dư = 12.40 g',
    finalReadout: 'Rắn <code>X</code> gồm <code>0.080 mol Ag</code>, <code>0.050 mol Cu</code> và <code>0.010 mol Fe</code> dư, nặng đúng <code>12.40 g</code>.',
    banners: [
      'Bước 0: Kéo tiến trình trao đổi electron theo quy tắc ưu tiên khử',
      'Bước 1: Mg khử sạch 0.080 mol Ag⁺ tạo 8.64 g Ag kết tủa trước tiên',
      'Bước 2: 0.010 mol Mg còn lại khử tiếp 0.010 mol Cu²⁺',
      'Bước 3: Fe khử nốt 0.040 mol Cu²⁺ và còn dư 0.010 mol Fe (0.56 g)',
      'Bước 4: Chốt khối lượng chất rắn X = 12.4 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['209-4'] = {
    title: 'Bẫy Oxi Hóa Nấc Hai (Fe²⁺ + Ag⁺ ⟶ Fe³⁺ + Ag↓) Khi AgNO₃ Vượt Ngưỡng 2 : 1',
    guide: 'Kéo thanh trượt lượng <code>AgNO₃</code> rót vào <code>0.050 mol Fe</code> vượt qua mốc <code>0.10 mol</code> để kích hoạt nấc phản ứng thứ hai tạo muối <code>Fe³⁺</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho <code>2.80 g Fe (0.050 mol)</code> vào dung dịch chứa <code>0.130 mol AgNO₃</code> (tỉ số <code>T = 0.130 ÷ 0.050 = 2.60 ∈ (2 ; 3)</code>).',
      '👣 <b>Bước 1/4:</b> Nấc 1 (<code>Fe + 2Ag⁺ ⟶ Fe²⁺ + 2Ag↓</code>): <code>0.050 mol Fe</code> tan hết tạo <code>0.050 mol Fe²⁺</code> và <code>0.100 mol Ag↓</code> đầu tiên.',
      '🔎 <b>Bước 2/4:</b> Chốt chống bẫy dừng sớm: sau nấc 1 vẫn còn dư <code>0.130 − 0.100 = 0.030 mol Ag⁺</code> trong dung dịch!',
      '⚡ <b>Bước 3/4:</b> Nấc 2 tự động xảy ra tiếp: <code>Fe²⁺ + Ag⁺ ⟶ Fe³⁺ + Ag↓</code> tiêu thụ hết <code>0.030 mol Ag⁺</code> dư, sinh thêm <code>0.030 mol Ag↓</code> nữa!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Toàn bộ <code>0.130 mol Ag⁺</code> đều chuyển thành bạc kết tủa ⇒ <b>m(Ag) = 0.130 × 108.0 = 14.04 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['209-4'] = (el) => mount209(el, {
    mode: 'fe_agno3_twostage',
    stagePreset: [0.06, 0.10, 0.11, 0.14, 0.13],
    slider: { label: 'Kéo số mol AgNO₃ cho vào 0.050 mol Fe (mol):', min: 0.04, max: 0.15, step: 0.01, init: 0.06, win: 0.13 },
    winBadge: 'n(Ag↓) = 0.100 + 0.030 = 0.130 mol ⇒ 14.04 g Ag',
    finalReadout: 'Qua cả 2 nấc (<code>Fe → Fe²⁺ → Fe³⁺</code>), toàn bộ <code>0.130 mol Ag⁺</code> tạo <code>14.04 g Ag</code>.',
    banners: [
      'Bước 0: Kéo số mol AgNO₃ vượt mốc 0.10 mol để quan sát nấc 2 xuất hiện',
      'Bước 1: Nấc 1 hòa tan hết 0.050 mol Fe tạo 0.050 Fe²⁺ và 0.100 Ag↓',
      'Bước 2: Phát hiện còn dư 0.130 − 0.100 = 0.030 mol Ag⁺',
      'Bước 3: Nấc 2: Ag⁺ dư oxi hóa tiếp Fe²⁺ lên Fe³⁺ sinh thêm 0.030 mol Ag↓',
      'Bước 4: Chốt khối lượng kết tủa bạc = 14.04 g'
    ]
  });

})();
