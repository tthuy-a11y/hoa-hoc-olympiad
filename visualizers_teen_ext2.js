/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — INTERACTIVE 5-STAGE SVG VIRTUAL LABS (TEEN EXT 2)
   5 Primary Virtual Labs (210..214) + 15 Variant Virtual Labs = 20 Labs (100 Stages)
   Topics:
     210: Oleum (H₂SO₄·nSO₃), >100% Alligation, Atomic Sulfate & 2-Regime Zn + H₂SO₄
     211: Unsaturated HC Train, π-Bond Conservation, Butane Cracking & C₂H₂ Dimer
     212: Alcohol Proof + Na, Cassava-to-69° Bioprocess, Sucrose Tollens & Ester Kc
     213: Cl₂ Purification Train, NH₃ Drying Trap, Bauxite Tree & Brine 3-Reagent
     214: H₃PO₄ T-Scale, P₂O₅ + Mixed Alkali, Ba(HCO₃)₂ + NaHSO₄ & Cu(NO₃)₂ → pH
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

  /* ========================================================================
     ENGINE 210: OLEUM TITRATION, >100% ALLIGATION, ATOMIC SULFATE & Zn REACTOR
     ======================================================================== */
  function mount210(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'oleum_titration') {
        const n = Math.round(curVal);
        const mOleum = 98 + 80 * n;
        const molOleum = 8.45 / mOleum;
        const molAcid = (n + 1) * molOleum;
        const molNaOH = 2 * molAcid;
        const vNaOH = molNaOH * 1000;
        const isMatch = (n === cfg.slider.win);
        ui.valEl.textContent = `Thử n = ${n} (H₂SO₄·${n}SO₃, M = ${mOleum})`;

        const buretLevel = clamp(54 + (vNaOH - 180) * 1.15, 48, 86);
        const barReqW = clamp((vNaOH / 220) * 198, 20, 210);
        const barStdW = (200 / 220) * 198;
        const flaskFill = isMatch ? '#10b981' : '#f59e0b';

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="266" y="150" font-size="9.1" font-weight="800" fill="#0d9488">H₂SO₄ + 2NaOH ⟶ Na₂SO₄ + 2H₂O</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="266" y="166" font-size="9.1" font-weight="800" fill="#0284c7">n(H₂SO₄) = ½n(NaOH) = 0.100 mol</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="266" y="182" font-size="9.1" font-weight="800" fill="#7c3aed">M_tb = 8.45 ÷ 0.100 = 84.5 g / mol axit</text>`;
          extra += `<text x="266" y="198" font-size="9.1" font-weight="800" fill="#d97706">(98 + 80n) ÷ (n + 1) = 84.5</text>`;
        }
        if (stage === 4) {
          extra += `<text x="266" y="216" font-size="9.3" font-weight="850" fill="#059669">★ Giải ra n = 3 ⇒ H₂SO₄·3SO₃ (M = 338)</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="230" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="129" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Bình Pha Oleum &amp; Buret NaOH 1 M</text>

          <rect x="30" y="48" width="66" height="44" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3" />
          <text x="63" y="65" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">8.45 g mẫu</text>
          <text x="63" y="81" text-anchor="middle" font-size="9.0" font-weight="800" fill="#92400e">H₂SO₄·${n}SO₃</text>
          <path d="M 96,70 Q 114,70 122,118" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3,2" />

          <rect x="150" y="42" width="14" height="58" rx="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3" />
          <rect x="151.5" y="${buretLevel.toFixed(1)}" width="11" height="${(98 - buretLevel).toFixed(1)}" fill="#38bdf8" fill-opacity="0.55" />
          <line x1="146" y1="102" x2="168" y2="102" stroke="#334155" stroke-width="2.2" />
          <line x1="157" y1="100" x2="157" y2="112" stroke="#0284c7" stroke-width="1.6" />
          <circle cx="157" cy="118" r="2.2" fill="#0284c7" />
          <text x="198" y="62" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">NaOH</text>
          <text x="198" y="77" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">1.00 M</text>

          <path d="M 145,122 L 169,122 L 186,178 Q 188,184 180,184 L 134,184 Q 126,184 128,178 Z" fill="none" stroke="var(--fg)" stroke-width="1.6" />
          <path d="M 134,158 L 180,158 L 185,178 Q 186,182 180,182 L 134,182 Q 128,182 129,178 Z" fill="${flaskFill}" fill-opacity="0.28" />
          <text x="72" y="156" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">+ ${n} H₂O</text>
          <text x="72" y="172" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : '#d97706'}">→ ${n + 1} H₂SO₄</text>

          <text x="129" y="201" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">M(oleum thử) = ${mOleum} g/mol</text>
          <text x="129" y="218" text-anchor="middle" font-size="9.0" font-weight="750" fill="${isMatch ? '#059669' : 'var(--muted)'}">${isMatch ? '✓ Trung hòa vừa khít 200.0 mL!' : 'Chưa khớp vạch 200.0 mL chuẩn'}</text>

          <rect x="252" y="14" width="254" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="379" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Cân Bằng Mol H⁺ &amp; Lượng Kiềm</text>

          <text x="266" y="50" font-size="9.0" font-weight="800" fill="#d97706">NaOH cần (n=${n}): ${molNaOH.toFixed(3)} mol (${vNaOH.toFixed(1)} mL)</text>
          <rect x="266" y="56" width="214" height="13" rx="4" fill="var(--border)" fill-opacity="0.35" />
          <rect x="266" y="56" width="${barReqW.toFixed(1)}" height="13" rx="4" fill="${isMatch ? '#059669' : '#d97706'}" />

          <text x="266" y="86" font-size="9.0" font-weight="800" fill="#0284c7">Mốc chuẩn đề bài: 0.200 mol (200.0 mL)</text>
          <rect x="266" y="92" width="214" height="13" rx="4" fill="var(--border)" fill-opacity="0.35" />
          <rect x="266" y="92" width="${barStdW.toFixed(1)}" height="13" rx="4" fill="#0284c7" />

          <text x="266" y="132" font-size="9.1" font-weight="800" fill="var(--fg)">n(oleum) = 8.45 ÷ ${mOleum} = ${molOleum.toFixed(4)} mol</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🧪 <b>Phép thử n = ${n}:</b> <code>8.45 g H₂SO₄·${n}SO₃</code> (<code>M = ${mOleum}</code>) tạo <code>${molAcid.toFixed(4)} mol H₂SO₄</code>, cần <b>${vNaOH.toFixed(1)} mL</b> <code>NaOH 1.00 M</code> (mốc thực nghiệm: <code>200.0 mL</code>).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'oleum_alligation') {
        const mOl = curVal;
        const mAcidFromOl = mOl * (294.0 / 258.0);
        const mAcidInit = 250.0 * 0.17;
        const mAcidTot = mAcidInit + mAcidFromOl;
        const mSolTot = 250.0 + mOl;
        const cMix = (mAcidTot / mSolTot) * 100;
        const isMatch = Math.abs(mOl - cfg.slider.win) < 0.5;
        ui.valEl.textContent = `m(oleum) = ${mOl} g → C% = ${cMix.toFixed(2)}%`;

        const xL = 262, xR = 482;
        const cVirt = 29400 / 258;
        const mapX = (c) => xL + ((c - 17.0) / (cVirt - 17.0)) * (xR - xL);
        const xTarget = mapX(50.0);
        const xCur = clamp(mapX(cMix), xL, xR);
        const liqH = clamp(32 + (mOl / 180) * 34, 30, 68);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="252" y="135" font-size="9.0" font-weight="800" fill="#0d9488">H₂SO₄·2SO₃ (258 g) + 2H₂O ⟶ 3H₂SO₄ (294 g)</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="252" y="152" font-size="9.1" font-weight="800" fill="#7c3aed">Nồng độ ảo C* = 294 ÷ 258 = 113.95%</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="252" y="169" font-size="9.0" font-weight="800" fill="#0284c7">Δ₁ = 50 − 17 = 33 · Δ₂ = 113.95 − 50 = 63.95</text>`;
          extra += `<text x="252" y="186" font-size="9.0" font-weight="800" fill="#d97706">m ÷ 250 = 33 ÷ (2750/43) = 129 ÷ 250</text>`;
        }
        if (stage === 4) {
          extra += `<text x="252" y="206" font-size="9.3" font-weight="850" fill="#059669">★ Khớp C = 50.00% tại m(oleum) = 129 g!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="218" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="123" y="31" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Pha Oleum Vào 250 g H₂SO₄ 17%</text>

          <rect x="74" y="44" width="98" height="28" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3" />
          <text x="123" y="62" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">+ ${mOl} g H₂SO₄·2SO₃</text>
          <line x1="123" y1="72" x2="123" y2="94" stroke="#d97706" stroke-width="2" stroke-dasharray="3,2" />

          <rect x="58" y="96" width="130" height="82" rx="7" fill="none" stroke="var(--fg)" stroke-width="1.6" />
          <rect x="60" y="${(176 - liqH).toFixed(1)}" width="126" height="${liqH.toFixed(1)}" rx="5" fill="${isMatch ? '#10b981' : '#0284c7'}" fill-opacity="0.24" />
          <text x="123" y="132" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">250 g dd 17.0%</text>
          <text x="123" y="156" text-anchor="middle" font-size="10.0" font-weight="850" fill="${isMatch ? '#059669' : '#0284c7'}">C% = ${cMix.toFixed(2)}%</text>

          <text x="123" y="198" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">m(dd sau) = 250 + ${mOl} = ${mSolTot} g</text>
          <text x="123" y="216" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Σm(H₂SO₄) = ${mAcidTot.toFixed(2)} g</text>

          <rect x="240" y="14" width="266" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="373" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Đòn Bẩy Đường Chéo Nồng Độ Ảo</text>

          <text x="${xTarget.toFixed(1)}" y="54" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">Mốc 50.0%</text>
          <line x1="${xL}" y1="72" x2="${xR}" y2="72" stroke="var(--fg)" stroke-width="2" />
          <line x1="${xL}" y1="66" x2="${xL}" y2="78" stroke="#0284c7" stroke-width="2" />
          <line x1="${xR}" y1="66" x2="${xR}" y2="78" stroke="#7c3aed" stroke-width="2" />
          <line x1="${xTarget.toFixed(1)}" y1="58" x2="${xTarget.toFixed(1)}" y2="84" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3,2" />
          <polygon points="${xCur.toFixed(1)},72 ${(xCur - 6).toFixed(1)},84 ${(xCur + 6).toFixed(1)},84" fill="${isMatch ? '#059669' : '#dc2626'}" />

          <text x="${xL}" y="96" text-anchor="start" font-size="9.0" font-weight="800" fill="#0284c7">17.0%</text>
          <text x="${xR}" y="96" text-anchor="end" font-size="9.0" font-weight="800" fill="#7c3aed">${stage >= 2 ? 'C* = 113.95%' : 'Oleum (>100%)'}</text>

          <text x="252" y="117" font-size="9.1" font-weight="800" fill="${isMatch ? '#059669' : 'var(--fg)'}">C% thử = ${cMix.toFixed(2)}% (lệch ${(cMix - 50.0).toFixed(2)}%)</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `⚖️ <b>Phối trộn thử m = ${mOl} g oleum:</b> Tổng chất tan <code>H₂SO₄ = 42.50 + ${mAcidFromOl.toFixed(2)} = ${mAcidTot.toFixed(2)} g</code> trong <code>${mSolTot} g</code> dung dịch → <b>C% = ${cMix.toFixed(2)}%</b> (mục tiêu: <code>50.00%</code>).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'atomic_sulfate') {
        const nSO2 = curVal;
        const nO = 0.10;
        const mOxide = 13.12;
        const mMetal = mOxide - 16.0 * nO;
        const nSO4 = nO + nSO2;
        const mSalt = mMetal + 96.0 * nSO4;
        const isMatch = Math.abs(nSO2 - cfg.slider.win) < 0.005;
        ui.valEl.textContent = `n(SO₂) = ${nSO2.toFixed(2)} mol → m(muối) = ${mSalt.toFixed(2)} g`;

        const wMetal = (mMetal / 42.0) * 224;
        const wSO4_O = ((96.0 * nO) / 42.0) * 224;
        const wSO4_S = ((96.0 * nSO2) / 42.0) * 224;

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="256" y="132" font-size="9.1" font-weight="800" fill="#0284c7">m(KL) = 13.12 − 16 × 0.10 = 11.52 g</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="256" y="149" font-size="9.0" font-weight="800" fill="#0d9488">Bảo toàn e: n(e nhường) = 2n(O) + 2n(SO₂)</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="256" y="166" font-size="9.0" font-weight="800" fill="#7c3aed">n(SO₄²⁻ tạo muối) = ½n(e) = n(O) + n(SO₂)</text>`;
          extra += `<text x="256" y="183" font-size="9.0" font-weight="800" fill="#d97706">Tại 0.18 mol SO₂ ⇒ n(SO₄²⁻) = 0.28 mol</text>`;
        }
        if (stage === 4) {
          extra += `<text x="256" y="203" font-size="9.3" font-weight="850" fill="#059669">★ m = 11.52 + 96 × 0.28 = 38.40 g!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="222" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="125" y="31" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Quy Đổi {Fe, Cu, O} + H₂SO₄ Đặc</text>

          <rect x="28" y="46" width="90" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3" />
          <text x="73" y="63" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">Phần Kim Loại</text>
          <text x="73" y="80" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">${stage >= 1 ? '11.52 g (Fe, Cu)' : 'Fe + Cu nguyên tử'}</text>

          <rect x="130" y="46" width="94" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3" />
          <text x="177" y="63" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">Nguyên Tử O</text>
          <text x="177" y="80" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">0.10 mol (1.60 g)</text>

          <rect x="44" y="110" width="162" height="66" rx="8" fill="#ede9fe" fill-opacity="0.55" stroke="#7c3aed" stroke-width="1.4" />
          <text x="125" y="132" text-anchor="middle" font-size="9.2" font-weight="850" fill="#6d28d9">+ H₂SO₄ đặc, nóng (dư)</text>
          <text x="125" y="150" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">SO₂↑ thoát: ${nSO2.toFixed(2)} mol</text>
          <text x="125" y="167" text-anchor="middle" font-size="9.0" font-weight="750" fill="#059669">Dd: Fe₂(SO₄)₃ + CuSO₄</text>

          <text x="125" y="198" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Tổng mẫu đầu: 13.12 g rắn</text>
          <text x="125" y="216" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">n(SO₄²⁻ ghép muối) = ${nSO4.toFixed(2)} mol</text>

          <rect x="244" y="14" width="262" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="375" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Ghép Gốc SO₄²⁻ Tạo Muối Khan</text>

          <text x="256" y="52" font-size="9.0" font-weight="800" fill="var(--muted)">Cơ cấu khối lượng muối sunfat khan:</text>
          <rect x="256" y="60" width="${wMetal.toFixed(1)}" height="18" rx="3" fill="#0284c7" />
          <rect x="${(256 + wMetal).toFixed(1)}" y="60" width="${wSO4_O.toFixed(1)}" height="18" fill="#d97706" />
          <rect x="${(256 + wMetal + wSO4_O).toFixed(1)}" y="60" width="${wSO4_S.toFixed(1)}" height="18" rx="3" fill="#7c3aed" />

          <text x="256" y="94" font-size="9.0" font-weight="800" fill="#0284c7">■ KL (${mMetal.toFixed(2)})</text>
          <text x="342" y="94" font-size="9.0" font-weight="800" fill="#d97706">■ SO₄/O (9.60)</text>
          <text x="428" y="94" font-size="9.0" font-weight="800" fill="#7c3aed">■ SO₄/SO₂</text>

          <text x="256" y="114" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">m(muối khan) = ${mSalt.toFixed(2)} g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🔬 <b>Đang thu n(SO₂) = ${nSO2.toFixed(2)} mol:</b> Số mol gốc sunfat tạo muối <code>n(SO₄²⁻) = 0.10 + ${nSO2.toFixed(2)} = ${nSO4.toFixed(2)} mol</code> → Khối lượng muối tương ứng <b>${mSalt.toFixed(2)} g</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else {
        // mode === 'zn_two_regime'
        const nSO2 = curVal;
        const nZn = 0.25;
        const nH2 = nZn - nSO2;
        const mAvg = (64.0 * nSO2 + 2.0 * nH2) / nZn;
        const dH2 = mAvg / 2.0;
        const nAcid = nZn + nSO2;
        const isMatch = Math.abs(nSO2 - cfg.slider.win) < 0.005;
        ui.valEl.textContent = `SO₂: ${nSO2.toFixed(2)} · H₂: ${nH2.toFixed(2)} → M̄ = ${mAvg.toFixed(2)}`;

        const xL = 262, xR = 486;
        const mapM = (m) => xL + ((m - 2.0) / 62.0) * (xR - xL);
        const xTarget = mapM(39.2);
        const xCur = clamp(mapM(mAvg), xL, xR);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="256" y="130" font-size="9.0" font-weight="800" fill="#0284c7">Bảo toàn e: n(SO₂) + n(H₂) = n(Zn) = 0.25</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="256" y="147" font-size="9.0" font-weight="800" fill="#0d9488">M̄ = (64·n_SO₂ + 2·n_H₂) ÷ 0.25 = 39.2</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="256" y="164" font-size="9.0" font-weight="800" fill="#7c3aed">Giải hệ ⇒ n(SO₂) = 0.15; n(H₂) = 0.10 mol</text>`;
          extra += `<text x="256" y="181" font-size="9.0" font-weight="800" fill="#d97706">Bảo toàn S: n(H₂SO₄) = n(ZnSO₄) + n(SO₂)</text>`;
        }
        if (stage === 4) {
          extra += `<text x="256" y="201" font-size="9.3" font-weight="850" fill="#059669">★ n(H₂SO₄) = 0.25 + 0.15 = 0.40 mol!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="222" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="125" y="31" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Bình Zn + H₂SO₄ (Đặc → Loãng)</text>

          <rect x="28" y="46" width="194" height="60" rx="7" fill="#fef3c7" fill-opacity="0.6" stroke="#d97706" stroke-width="1.3" />
          <text x="125" y="65" text-anchor="middle" font-size="9.2" font-weight="850" fill="#b45309">Giai Đoạn 1: H₂SO₄ Đang Đặc</text>
          <text x="125" y="83" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Zn + 2H₂SO₄ ⟶ ZnSO₄ + SO₂↑ + 2H₂O</text>
          <text x="125" y="99" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">Thoát SO₂ (M=64): ${nSO2.toFixed(2)} mol</text>

          <rect x="28" y="114" width="194" height="60" rx="7" fill="#e0f2fe" fill-opacity="0.65" stroke="#0284c7" stroke-width="1.3" />
          <text x="125" y="133" text-anchor="middle" font-size="9.2" font-weight="850" fill="#0369a1">Giai Đoạn 2: Axit Đã Loãng Dần</text>
          <text x="125" y="151" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Zn + H₂SO₄(l) ⟶ ZnSO₄ + H₂↑</text>
          <text x="125" y="167" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">Thoát H₂ (M=2): ${nH2.toFixed(2)} mol</text>

          <text x="125" y="198" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Tổng Zn tan hết: 16.25 g = 0.25 mol</text>
          <text x="125" y="216" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : 'var(--muted)'}">Σn(H₂SO₄ thử) = ${nAcid.toFixed(2)} mol</text>

          <rect x="244" y="14" width="262" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="375" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Thước Tỉ Khối Khí &amp; Bảo Toàn S</text>

          <text x="${xTarget.toFixed(1)}" y="53" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">M̄ = 39.2</text>
          <line x1="${xL}" y1="70" x2="${xR}" y2="70" stroke="var(--fg)" stroke-width="2" />
          <line x1="${xTarget.toFixed(1)}" y1="57" x2="${xTarget.toFixed(1)}" y2="83" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3,2" />
          <polygon points="${xCur.toFixed(1)},70 ${(xCur - 6).toFixed(1)},82 ${(xCur + 6).toFixed(1)},82" fill="${isMatch ? '#059669' : '#7c3aed'}" />
          <text x="${xL}" y="94" font-size="9.0" font-weight="800" fill="#0284c7">H₂ (2)</text>
          <text x="${xR}" y="94" text-anchor="end" font-size="9.0" font-weight="800" fill="#7c3aed">SO₂ (64)</text>

          <text x="256" y="113" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">M̄ thử = ${mAvg.toFixed(2)} (d/H₂ = ${dH2.toFixed(2)})</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `⚗️ <b>Phân bổ thử:</b> <code>${nSO2.toFixed(2)} mol SO₂</code> + <code>${nH2.toFixed(2)} mol H₂</code> → <code>M̄<sub>thử</sub> = ${mAvg.toFixed(2)} g/mol</code> (mốc đề bài: <code>39.20 g/mol</code>), tiêu thụ <b>${nAcid.toFixed(2)} mol H₂SO₄</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      }
    }

    ui.slider.addEventListener('input', () => {
      curVal = parseFloat(ui.slider.value);
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      const preset = resolveStageVal(cfg, stage);
      if (preset !== null) {
        curVal = preset;
        ui.slider.value = String(curVal);
      }
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  /* ========================================================================
     ENGINE 211: UNSATURATED HC TRAIN, PI-CONSERVATION, CRACKING & C2H2 DIMER
     ======================================================================== */
  function mount211(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'gas_train_hc') {
        const pctCH4 = Math.round(curVal);
        const nC2H2 = 0.050;
        const nC2H4 = 0.100;
        const nCH4 = 0.250 * (pctCH4 / 100);
        const nTotTrial = nC2H2 + nC2H4 + nCH4;
        const isMatch = (pctCH4 === cfg.slider.win);
        ui.valEl.textContent = `Thử %V(CH₄) = ${pctCH4}% (n = ${nCH4.toFixed(3)} mol)`;

        const scaleW = 200 / 0.32;
        const w1 = nC2H2 * scaleW;
        const w2 = nC2H4 * scaleW;
        const w3 = nCH4 * scaleW;
        const xTarget = 26 + 0.250 * scaleW;

        let rightInfo = '';
        if (stage === 0) {
          rightInfo = `
            <text x="262" y="162" font-size="9.1" font-weight="800" fill="var(--fg)">Kéo %CH₄ để khớp tổng đầu vào 0.250 mol</text>
            <text x="262" y="180" font-size="9.0" font-weight="750" fill="var(--muted)">Khí kế thu riêng metan trơ sau 2 bình rửa</text>
          `;
        } else {
          rightInfo += `<text x="262" y="160" font-size="9.1" font-weight="800" fill="#d97706">Bình 1: n(C₂H₂) = 12.0 ÷ 240 = 0.050 mol</text>`;
          if (stage >= 2) {
            rightInfo += `<text x="262" y="177" font-size="9.1" font-weight="800" fill="#dc2626">Bình 2: n(C₂H₄) = 2.80 ÷ 28.0 = 0.100 mol</text>`;
          }
          if (stage >= 3) {
            rightInfo += `<text x="262" y="194" font-size="9.1" font-weight="800" fill="#0284c7">Khí thoát: n(CH₄) = 0.250 − 0.150 = 0.100</text>`;
          }
          if (stage === 4) {
            rightInfo += `<text x="262" y="213" font-size="9.3" font-weight="850" fill="#059669">★ %V(CH₄) = (0.100 ÷ 0.250) × 100% = 40%!</text>`;
          }
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="492" height="118" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="260" y="30" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Dây Chuyền Phân Tích Khí: AgNO₃/NH₃ ⟶ Nước Br₂ ⟶ Khí Kế CH₄</text>

          <rect x="24" y="54" width="76" height="52" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3" />
          <text x="62" y="74" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">0.250 mol X</text>
          <text x="62" y="92" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">CH₄,C₂H₄,C₂H₂</text>
          <line x1="100" y1="80" x2="122" y2="80" stroke="var(--fg)" stroke-width="1.8" />

          <rect x="122" y="44" width="112" height="74" rx="8" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.4" />
          <text x="178" y="62" text-anchor="middle" font-size="9.1" font-weight="850" fill="#a16207">Bình (1) AgNO₃/NH₃</text>
          <rect x="130" y="94" width="96" height="18" rx="4" fill="#fde047" stroke="#ca8a04" stroke-width="1" />
          <text x="178" y="107" text-anchor="middle" font-size="9.0" font-weight="850" fill="#854d0e">C₂Ag₂↓: 12.0 g</text>
          <line x1="234" y1="80" x2="256" y2="80" stroke="var(--fg)" stroke-width="1.8" />

          <rect x="256" y="44" width="112" height="74" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4" />
          <text x="312" y="62" text-anchor="middle" font-size="9.1" font-weight="850" fill="#c2410c">Bình (2) Nước Br₂</text>
          <text x="312" y="83" text-anchor="middle" font-size="9.0" font-weight="800" fill="#9a3412">Giữ sạch C₂H₄</text>
          <text x="312" y="103" text-anchor="middle" font-size="9.1" font-weight="850" fill="#c2410c">Δm = +2.80 g</text>
          <line x1="368" y1="80" x2="390" y2="80" stroke="var(--fg)" stroke-width="1.8" />

          <rect x="390" y="44" width="104" height="74" rx="8" fill="#ecfdf5" stroke="${isMatch ? '#059669' : '#0284c7'}" stroke-width="1.5" />
          <text x="442" y="62" text-anchor="middle" font-size="9.1" font-weight="850" fill="#047857">Khí Kế CH₄</text>
          <text x="442" y="83" text-anchor="middle" font-size="9.2" font-weight="850" fill="var(--fg)">Thử: ${pctCH4}%</text>
          <text x="442" y="103" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${nCH4.toFixed(3)} mol</text>

          <rect x="14" y="138" width="492" height="94" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="26" y="158" font-size="9.1" font-weight="850" fill="var(--fg)">Kiểm tra tổng mol: ${nTotTrial.toFixed(3)} / 0.250 mol</text>
          <rect x="26" y="168" width="${w1.toFixed(1)}" height="18" rx="3" fill="#eab308" />
          <rect x="${(26 + w1).toFixed(1)}" y="168" width="${w2.toFixed(1)}" height="18" fill="#ea580c" />
          <rect x="${(26 + w1 + w2).toFixed(1)}" y="168" width="${w3.toFixed(1)}" height="18" rx="3" fill="#059669" />
          <line x1="${xTarget.toFixed(1)}" y1="163" x2="${xTarget.toFixed(1)}" y2="192" stroke="var(--fg)" stroke-width="1.8" stroke-dasharray="3,2" />
          <text x="26" y="206" font-size="9.0" font-weight="800" fill="var(--muted)">■ C₂H₂ ■ C₂H₄ ■ CH₄ (vạch đứt = 0.250)</text>
          ${rightInfo}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🧪 <b>Đối chiếu lưu lượng:</b> Với giả thiết <code>%V(CH₄) = ${pctCH4}%</code> (<code>${nCH4.toFixed(3)} mol</code>), tổng 3 khí bằng <b>${nTotTrial.toFixed(3)} mol</b> (mốc nạp ban đầu: <code>0.250 mol</code>).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'pi_conservation') {
        const nH2Rxn = curVal;
        const nPiInit = 0.50;
        const nX = 0.80;
        const mX = 13.20;
        const nY = nX - nH2Rxn;
        const mAvgY = mX / nY;
        const nBr2 = nPiInit - nH2Rxn;
        const isMatch = Math.abs(nH2Rxn - cfg.slider.win) < 0.005;
        ui.valEl.textContent = `n(H₂ pư) = ${nH2Rxn.toFixed(2)} → M̄(Y) = ${mAvgY.toFixed(2)}`;

        const barW = 222;
        const wH2 = (nH2Rxn / nPiInit) * barW;
        const wBr2 = (nBr2 / nPiInit) * barW;

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="262" y="132" font-size="9.0" font-weight="800" fill="#0284c7">n_π(X) = 2×0.15 + 1×0.20 = 0.50 mol</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="262" y="149" font-size="9.0" font-weight="800" fill="#0d9488">BTKL: m(Y) = m(X) = 13.20 g; M̄(Y) = 24</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="262" y="166" font-size="9.0" font-weight="800" fill="#7c3aed">n(Y) = 13.2÷24 = 0.55 ⇒ n(H₂ pư) = 0.80−0.55</text>`;
          extra += `<text x="262" y="183" font-size="9.0" font-weight="800" fill="#d97706">Bảo toàn π: n(Br₂) = n_π(X) − n(H₂ pư)</text>`;
        }
        if (stage === 4) {
          extra += `<text x="262" y="203" font-size="9.3" font-weight="850" fill="#059669">★ n(Br₂ pư) = 0.50 − 0.25 = 0.25 mol!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="228" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="128" y="31" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Buồng Xúc Tác Ni, t° &amp; Bình Br₂</text>

          <rect x="28" y="46" width="200" height="56" rx="7" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.3" />
          <text x="128" y="64" text-anchor="middle" font-size="9.1" font-weight="850" fill="#6d28d9">Nạp X: 0.15 C₂H₂ + 0.20 C₃H₆ + 0.45 H₂</text>
          <text x="128" y="82" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Xúc tác Ni, t° → Hỗn hợp Y (${nY.toFixed(2)} mol)</text>
          <text x="128" y="97" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">Độ giảm mol Δn = n(H₂ pư) = ${nH2Rxn.toFixed(2)}</text>

          <rect x="28" y="114" width="200" height="60" rx="7" fill="#ffedd5" stroke="#ea580c" stroke-width="1.3" />
          <text x="128" y="134" text-anchor="middle" font-size="9.2" font-weight="850" fill="#c2410c">Sục Toàn Bộ Y Qua Bình Br₂ Dư</text>
          <text x="128" y="153" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Br₂ phá nốt phần liên kết π còn lại:</text>
          <text x="128" y="168" text-anchor="middle" font-size="9.1" font-weight="850" fill="#c2410c">n(Br₂ hấp thụ) = ${nBr2.toFixed(2)} mol</text>

          <text x="128" y="198" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">m(X) = m(Y) = 13.20 g · n(X) = 0.80 mol</text>
          <text x="128" y="216" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : '#d97706'}">M̄(Y thử) = ${mAvgY.toFixed(2)} (mốc chuẩn: 24.00)</text>

          <rect x="250" y="14" width="256" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="378" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Thanh Bảo Toàn Liên Kết π (0.50 mol)</text>

          <text x="262" y="52" font-size="9.0" font-weight="800" fill="var(--muted)">Tổng quỹ liên kết π cố định = 0.50 mol:</text>
          <rect x="262" y="60" width="${wH2.toFixed(1)}" height="20" rx="4" fill="#0d9488" />
          <rect x="${(262 + wH2).toFixed(1)}" y="60" width="${wBr2.toFixed(1)}" height="20" rx="4" fill="#ea580c" />
          <text x="262" y="95" font-size="9.0" font-weight="800" fill="#0d9488">■ H₂ cộng (${nH2Rxn.toFixed(2)})</text>
          <text x="378" y="95" font-size="9.0" font-weight="800" fill="#ea580c">■ Br₂ cộng (${nBr2.toFixed(2)})</text>

          <text x="262" y="114" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Σn(π) = ${nH2Rxn.toFixed(2)} + ${nBr2.toFixed(2)} = 0.50 mol</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🔗 <b>Bảo toàn liên kết π:</b> Khi <code>n(H₂ pư) = ${nH2Rxn.toFixed(2)} mol</code>, hỗn hợp <code>Y</code> còn <code>${nY.toFixed(2)} mol</code> (<code>M̄<sub>Y</sub> = ${mAvgY.toFixed(2)} g/mol</code> so với <code>24.00</code>) và bình brom phản ứng <b>${nBr2.toFixed(2)} mol Br₂</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'butane_cracking') {
        const hPct = Math.round(curVal);
        const h = hPct / 100;
        const nY = 1.00 + h;
        const mAvg = 58.0 / nY;
        const dHe = mAvg / 4.0;
        const isMatch = (hPct === cfg.slider.win);
        ui.valEl.textContent = `H = ${hPct}% → d(Y/He) = ${dHe.toFixed(2)} (M̄ = ${mAvg.toFixed(2)})`;

        const xL = 264, xR = 486;
        const mapM = (m) => xL + ((m - 32.0) / (52.0 - 32.0)) * (xR - xL);
        const xTarget = mapM(40.0);
        const xCur = clamp(mapM(mAvg), xL, xR);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="258" y="130" font-size="9.0" font-weight="800" fill="#0284c7">Cả 3 hướng bẻ mạch đều tách 1 phân tử → 2</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="258" y="147" font-size="9.0" font-weight="800" fill="#0d9488">Bất biến độ nở mol: n(pư) = n(Y) − n₀</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="258" y="164" font-size="9.0" font-weight="800" fill="#7c3aed">BTKL: n(Y) ÷ n₀ = 58.0 ÷ 40.0 = 1.45</text>`;
          extra += `<text x="258" y="181" font-size="9.0" font-weight="800" fill="#d97706">H = (n(Y) − n₀) ÷ n₀ = 1.45 − 1.00 = 0.45</text>`;
        }
        if (stage === 4) {
          extra += `<text x="258" y="201" font-size="9.3" font-weight="850" fill="#059669">★ Hiệu suất crăckinh butan H = 45%!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="31" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Lò Crăckinh C₄H₁₀ → Hỗn Hợp 7 Khí</text>

          <rect x="28" y="46" width="196" height="32" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3" />
          <text x="126" y="66" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">Nạp chuẩn: 1.00 mol C₄H₁₀ (58.0 g)</text>

          <rect x="28" y="88" width="196" height="86" rx="7" fill="#f1f5f9" stroke="#64748b" stroke-width="1.3" />
          <text x="40" y="107" font-size="9.0" font-weight="800" fill="#0284c7">① C₄H₁₀ ⟶ CH₄ + C₃H₆ (Δn = +1)</text>
          <text x="40" y="125" font-size="9.0" font-weight="800" fill="#0d9488">② C₄H₁₀ ⟶ C₂H₆ + C₂H₄ (Δn = +1)</text>
          <text x="40" y="143" font-size="9.0" font-weight="800" fill="#7c3aed">③ C₄H₁₀ ⟶ C₄H₈ + H₂ (Δn = +1)</text>
          <text x="40" y="161" font-size="9.0" font-weight="750" fill="var(--muted)">④ C₄H₁₀ dư: ${(1 - h).toFixed(2)} mol</text>

          <text x="126" y="197" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Sau bẻ mạch: n(Y) = 1 + ${h.toFixed(2)} = ${nY.toFixed(2)} mol</text>
          <text x="126" y="215" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Tổng khối lượng giữ nguyên: m(Y) = 58.0 g</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Đồng Hồ Nở Mol &amp; Tỉ Khối d(Y/He)</text>

          <text x="${xTarget.toFixed(1)}" y="53" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">M̄ = 40.0 (d=10)</text>
          <line x1="${xL}" y1="70" x2="${xR}" y2="70" stroke="var(--fg)" stroke-width="2" />
          <line x1="${xTarget.toFixed(1)}" y1="57" x2="${xTarget.toFixed(1)}" y2="83" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3,2" />
          <polygon points="${xCur.toFixed(1)},70 ${(xCur - 6).toFixed(1)},82 ${(xCur + 6).toFixed(1)},82" fill="${isMatch ? '#059669' : '#0284c7'}" />
          <text x="${xL}" y="94" font-size="9.0" font-weight="800" fill="#7c3aed">M̄ = 32</text>
          <text x="${xR}" y="94" text-anchor="end" font-size="9.0" font-weight="800" fill="#0284c7">M̄ = 52</text>

          <text x="258" y="113" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">M̄(Y) = ${mAvg.toFixed(2)} · d(Y/He) = ${dHe.toFixed(2)}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🔥 <b>Crăckinh thử H = ${hPct}%:</b> Từ <code>1.00 mol C₄H₁₀</code> nở thành <code>${nY.toFixed(2)} mol Y</code> → <code>M̄<sub>Y</sub> = ${mAvg.toFixed(2)} g/mol</code>, tỉ khối <b>d(Y/He) = ${dHe.toFixed(2)}</b> (mốc đề bài: <code>10.00</code>).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else {
        // mode === 'acetylene_dimer'
        const hPct = Math.round(curVal);
        const h = hPct / 100;
        const nInit = 0.40;
        const nRxn = nInit * h;
        const nRem = nInit - nRxn;
        const nDim = 0.5 * nRxn;
        const m1 = nRem * 240.0;
        const m2 = nDim * 159.0;
        const mTot = m1 + m2;
        const isMatch = (hPct === cfg.slider.win);
        ui.valEl.textContent = `H = ${hPct}% → Kết tủa = ${mTot.toFixed(2)} g`;

        const w1 = clamp((m1 / 80.0) * 214, 6, 214);
        const w2 = clamp((m2 / 80.0) * 214, 6, 214);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="258" y="132" font-size="9.0" font-weight="800" fill="#0284c7">H = 75% ⇒ C₂H₂ pư = 0.30; dư = 0.10 mol</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="258" y="149" font-size="9.0" font-weight="800" fill="#0d9488">2C₂H₂ ⟶ C₄H₄ ⇒ n(vinylaxetilen) = 0.15 mol</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="258" y="166" font-size="9.0" font-weight="800" fill="#ca8a04">HC≡CH thế 2 Ag ⟶ 0.10 × 240 = 24.00 g</text>`;
          extra += `<text x="258" y="183" font-size="9.0" font-weight="800" fill="#d97706">HC≡C−CH=CH₂ thế 1 Ag ⟶ 0.15 × 159 = 23.85 g</text>`;
        }
        if (stage === 4) {
          extra += `<text x="258" y="203" font-size="9.3" font-weight="850" fill="#059669">★ Σm = 24.00 + 23.85 = 47.85 g!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="31" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Ống Đime Hóa &amp; Bình AgNO₃/NH₃</text>

          <rect x="28" y="45" width="196" height="46" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3" />
          <text x="126" y="63" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">0.40 mol C₂H₂ qua CuCl / NH₄Cl</text>
          <text x="126" y="80" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">2CH≡CH ⟶ CH≡C−CH=CH₂ (H = ${hPct}%)</text>

          <rect x="28" y="102" width="196" height="74" rx="7" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.4" />
          <text x="126" y="121" text-anchor="middle" font-size="9.1" font-weight="850" fill="#854d0e">Bẫy Số Nguyên Tử H Linh Động:</text>
          <text x="126" y="139" text-anchor="middle" font-size="9.0" font-weight="800" fill="#a16207">• HC≡CH (2 H đầu mạch) → C₂Ag₂ (240)</text>
          <text x="126" y="157" text-anchor="middle" font-size="9.0" font-weight="800" fill="#b45309">• HC≡C−CH=CH₂ (1 H!) → C₄H₃Ag (159)</text>

          <text x="126" y="197" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">C₂H₂ dư: ${nRem.toFixed(2)} · C₄H₄: ${nDim.toFixed(2)} mol</text>
          <text x="126" y="215" text-anchor="middle" font-size="9.0" font-weight="800" fill="${isMatch ? '#059669' : '#ca8a04'}">Tổng kết tủa vàng: ${mTot.toFixed(2)} g</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Cơ Cấu Hai Kết Tủa Thế Bạc</text>

          <text x="258" y="50" font-size="9.0" font-weight="800" fill="#ca8a04">C₂Ag₂ (M = 240): ${m1.toFixed(2)} g</text>
          <rect x="258" y="56" width="${w1.toFixed(1)}" height="12" rx="3" fill="#eab308" />
          <text x="258" y="84" font-size="9.0" font-weight="800" fill="#d97706">C₄H₃Ag (M = 159): ${m2.toFixed(2)} g</text>
          <rect x="258" y="90" width="${w2.toFixed(1)}" height="12" rx="3" fill="#f59e0b" />

          <text x="258" y="115" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Σm(tủa ở H=${hPct}%) = ${mTot.toFixed(2)} g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `⚗️ <b>Ở hiệu suất H = ${hPct}%:</b> Hỗn hợp sau đime hóa gồm <code>${nRem.toFixed(2)} mol C₂H₂ dư</code> (tạo <code>${m1.toFixed(2)} g C₂Ag₂</code>) và <code>${nDim.toFixed(2)} mol C₄H₄</code> (tạo <code>${m2.toFixed(2)} g C₄H₃Ag</code>) → Tổng <b>${mTot.toFixed(2)} g</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      }
    }

    ui.slider.addEventListener('input', () => {
      curVal = parseFloat(ui.slider.value);
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      const preset = resolveStageVal(cfg, stage);
      if (preset !== null) {
        curVal = preset;
        ui.slider.value = String(curVal);
      }
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  /* ========================================================================
     ENGINE 212: ALCOHOL + Na, CASSAVA BIOPROCESS, SUCROSE TOLLENS & ESTER Kc
     ======================================================================== */
  function mount212(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'alcohol_na') {
        const deg = Math.round(curVal);
        const vTot = 50.0;
        const vEt = vTot * (deg / 100);
        const vW = vTot - vEt;
        const mEt = vEt * 0.80;
        const mW = vW * 1.00;
        const nEt = mEt / 46.0;
        const nW = mW / 18.0;
        const nH2Et = 0.5 * nEt;
        const nH2W = 0.5 * nW;
        const nH2Tot = nH2Et + nH2W;
        const isMatch = (deg === cfg.slider.win);
        ui.valEl.textContent = `Rượu ${deg}° (${vEt.toFixed(1)} mL EtOH + ${vW.toFixed(1)} mL H₂O)`;

        const cylH = 92;
        const hEt = (deg / 100) * cylH;
        const hW = cylH - hEt;
        const wBarEt = clamp((nH2Et / 1.15) * 214, 6, 214);
        const wBarW = clamp((nH2W / 1.15) * 214, 6, 214);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="258" y="132" font-size="9.0" font-weight="800" fill="#7c3aed">Ở 46°: V(EtOH) = 23 mL; V(H₂O) = 27 mL</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="258" y="149" font-size="9.0" font-weight="800" fill="#d97706">n(EtOH) = (23 × 0.80) ÷ 46 = 0.40 mol</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="258" y="166" font-size="9.0" font-weight="800" fill="#0284c7">n(H₂O) = (27 × 1.00) ÷ 18 = 1.50 mol (bẫy!)</text>`;
          extra += `<text x="258" y="183" font-size="9.0" font-weight="800" fill="#0d9488">Cả hai đều có 1 H linh động ⇒ ×½</text>`;
        }
        if (stage === 4) {
          extra += `<text x="258" y="203" font-size="9.3" font-weight="850" fill="#059669">★ Σn(H₂) = 0.20 + 0.75 = 0.95 mol!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="31" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Ống Đong 50 mL (${deg}°) + Bình Na Dư</text>

          <rect x="34" y="54" width="44" height="${cylH}" rx="4" fill="none" stroke="var(--fg)" stroke-width="1.5" />
          <rect x="35.5" y="54" width="41" height="${hEt.toFixed(1)}" fill="#f59e0b" fill-opacity="0.38" />
          <rect x="35.5" y="${(54 + hEt).toFixed(1)}" width="41" height="${hW.toFixed(1)}" fill="#38bdf8" fill-opacity="0.45" />
          <text x="56" y="162" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">50 mL</text>

          <rect x="98" y="56" width="124" height="90" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.4" />
          <text x="160" y="75" text-anchor="middle" font-size="9.1" font-weight="850" fill="#047857">Bình Phản Ứng + Na Dư</text>
          <text x="160" y="94" text-anchor="middle" font-size="9.0" font-weight="800" fill="#b45309">EtOH + Na → ½H₂↑</text>
          <text x="160" y="111" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0369a1">H₂O + Na → ½H₂↑</text>
          <text x="160" y="132" text-anchor="middle" font-size="9.2" font-weight="850" fill="#059669">H₂↑ = ${nH2Tot.toFixed(3)} mol</text>

          <text x="126" y="196" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">EtOH: ${vEt.toFixed(1)} mL · Nước: ${vW.toFixed(1)} mL</text>
          <text x="126" y="214" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">n(EtOH)=${nEt.toFixed(2)} · n(H₂O)=${nW.toFixed(2)} mol</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Đóng Góp Kép Sinh Khí H₂</text>

          <text x="258" y="50" font-size="9.0" font-weight="800" fill="#d97706">H₂ từ C₂H₅OH: ${nH2Et.toFixed(3)} mol</text>
          <rect x="258" y="56" width="${wBarEt.toFixed(1)}" height="12" rx="3" fill="#f59e0b" />
          <text x="258" y="84" font-size="9.0" font-weight="800" fill="#0284c7">H₂ từ H₂O đi kèm: ${nH2W.toFixed(3)} mol</text>
          <rect x="258" y="90" width="${wBarW.toFixed(1)}" height="12" rx="3" fill="#0284c7" />

          <text x="258" y="115" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Σn(H₂ ở ${deg}°) = ${nH2Tot.toFixed(3)} mol</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `💧 <b>Ở độ rượu ${deg}°:</b> <code>${vEt.toFixed(1)} mL EtOH</code> sinh <code>${nH2Et.toFixed(3)} mol H₂</code> và <code>${vW.toFixed(1)} mL H₂O</code> sinh tới <code>${nH2W.toFixed(3)} mol H₂</code> → Tổng <b>${nH2Tot.toFixed(3)} mol H₂</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'cassava_bioprocess') {
        const h2Pct = Math.round(curVal);
        const nStarch = 80.0;
        const nGlu = nStarch * 0.75;
        const nEt = 2.0 * nGlu * (h2Pct / 100);
        const mEtKg = nEt * 0.046;
        const vEtL = mEtKg / 0.80;
        const vSanL = vEtL * (100.0 / 69.0);
        const isMatch = (h2Pct === cfg.slider.win);
        ui.valEl.textContent = `H₂ = ${h2Pct}% → Cồn 69° = ${vSanL.toFixed(2)} L`;

        let rightInfo = '';
        if (stage === 0) {
          rightInfo = `
            <text x="242" y="154" font-size="9.1" font-weight="800" fill="var(--fg)">Ứng H₂ = ${h2Pct}%: thu ${vEtL.toFixed(2)} L EtOH tinh khiết</text>
            <text x="242" y="174" font-size="9.0" font-weight="750" fill="var(--muted)">Pha nước cất được ${vSanL.toFixed(2)} L cồn sát khuẩn 69°</text>
          `;
        } else {
          rightInfo += `<text x="242" y="150" font-size="9.0" font-weight="800" fill="#d97706">Tinh bột: 16.2×80% = 12.96 kg (80 mol mắt xích)</text>`;
          if (stage >= 2) {
            rightInfo += `<text x="242" y="167" font-size="9.0" font-weight="800" fill="#0284c7">Thủy phân (75%) ⇒ n(glucozơ) = 80×0.75 = 60 mol</text>`;
          }
          if (stage >= 3) {
            rightInfo += `<text x="242" y="184" font-size="9.0" font-weight="800" fill="#7c3aed">Lên men (80%, ×2): n(EtOH) = 60×2×0.80 = 96 mol</text>`;
            rightInfo += `<text x="242" y="201" font-size="9.0" font-weight="800" fill="#0d9488">V(EtOH) = (96 × 0.046) ÷ 0.80 = 5.52 L</text>`;
          }
          if (stage === 4) {
            rightInfo += `<text x="242" y="219" font-size="9.3" font-weight="850" fill="#059669">★ V(cồn 69°) = 5.52 × 100 ÷ 69 = 8.0 L!</text>`;
          }
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="492" height="110" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="260" y="30" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Dây Chuyền Lên Men Sinh Học: Tinh Bột Sắn ⟶ Glucozơ ⟶ EtOH ⟶ Cồn 69°</text>

          <rect x="24" y="44" width="102" height="66" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3" />
          <text x="75" y="64" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">16.2 kg Sắn</text>
          <text x="75" y="82" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">80% tinh bột</text>
          <text x="75" y="99" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">M = 162/mắt</text>
          <line x1="126" y1="77" x2="144" y2="77" stroke="var(--fg)" stroke-width="1.8" />

          <rect x="144" y="44" width="104" height="66" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3" />
          <text x="196" y="64" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">Thủy Phân</text>
          <text x="196" y="82" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">H₁ = 75.0%</text>
          <text x="196" y="99" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">→ Glucozơ</text>
          <line x1="248" y1="77" x2="266" y2="77" stroke="var(--fg)" stroke-width="1.8" />

          <rect x="266" y="44" width="106" height="66" rx="7" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.3" />
          <text x="319" y="64" text-anchor="middle" font-size="9.1" font-weight="850" fill="#6d28d9">Lên Men Rượu</text>
          <text x="319" y="82" text-anchor="middle" font-size="9.1" font-weight="850" fill="#7c3aed">H₂ = ${h2Pct}%</text>
          <text x="319" y="99" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">1 Glu → 2 EtOH</text>
          <line x1="372" y1="77" x2="390" y2="77" stroke="var(--fg)" stroke-width="1.8" />

          <rect x="390" y="44" width="106" height="66" rx="7" fill="#ecfdf5" stroke="${isMatch ? '#059669' : '#0d9488'}" stroke-width="1.5" />
          <text x="443" y="64" text-anchor="middle" font-size="9.1" font-weight="850" fill="#047857">Bồn Cồn 69°</text>
          <text x="443" y="84" text-anchor="middle" font-size="9.6" font-weight="850" fill="#059669">${vSanL.toFixed(2)} L</text>
          <text x="443" y="100" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">D_r = 0.80</text>

          <rect x="14" y="130" width="492" height="102" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="26" y="152" font-size="9.1" font-weight="850" fill="var(--fg)">Sổ cái mẻ H₂ = ${h2Pct}%:</text>
          <text x="26" y="172" font-size="9.0" font-weight="800" fill="#7c3aed">• n(C₂H₅OH) = ${nEt.toFixed(1)} mol</text>
          <text x="26" y="191" font-size="9.0" font-weight="800" fill="#0284c7">• V(EtOH 100°) = ${vEtL.toFixed(2)} L</text>
          <text x="26" y="210" font-size="9.1" font-weight="850" fill="#059669">• V(cồn 69°) = ${vSanL.toFixed(2)} L</text>
          ${rightInfo}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🌾 <b>Chuỗi lên men ở H₂ = ${h2Pct}%:</b> Sinh ra <code>${nEt.toFixed(1)} mol EtOH</code> = <code>${vEtL.toFixed(2)} L</code> rượu khan → Pha thành <b>${vSanL.toFixed(2)} L cồn 69°</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'sucrose_tollens') {
        const hPct = Math.round(curVal);
        const h = hPct / 100;
        const nInit = 0.100;
        const nMono = nInit * h;
        const nRem = nInit - nMono;
        const nAg = 4.0 * nMono;
        const mAg = 108.0 * nAg;
        const isMatch = (hPct === cfg.slider.win);
        ui.valEl.textContent = `H = ${hPct}% → m(Ag↓) = ${mAg.toFixed(2)} g`;

        const mirrorStroke = (1.5 + 3.2 * h).toFixed(1);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="258" y="134" font-size="9.0" font-weight="800" fill="#0284c7">n₀(saccarozơ) = 34.2 ÷ 342.0 = 0.100 mol</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="258" y="151" font-size="9.0" font-weight="800" fill="#0d9488">H = 75% ⇒ 0.075 mol Glu + 0.075 mol Fruc</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="258" y="168" font-size="9.0" font-weight="800" fill="#7c3aed">Trong NH₃: Fruc ⇌ Glu nên cả hai đều cho 2Ag!</text>`;
          extra += `<text x="258" y="185" font-size="9.0" font-weight="800" fill="#d97706">n(Ag) = 4 × 0.075 = 0.300 mol (Sac dư → 0)</text>`;
        }
        if (stage === 4) {
          extra += `<text x="258" y="204" font-size="9.3" font-weight="850" fill="#059669">★ m(Ag) = 0.300 × 108.0 = 32.4 g!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="31" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Thủy Phân Saccarozơ &amp; Tráng Bạc</text>

          <rect x="28" y="48" width="96" height="62" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3" />
          <text x="76" y="67" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">34.2 g Đường</text>
          <text x="76" y="84" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">+ H⁺, t° (${hPct}%)</text>
          <text x="76" y="100" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">rồi trung hòa</text>
          <line x1="124" y1="79" x2="144" y2="79" stroke="var(--fg)" stroke-width="1.6" />

          <path d="M 148,46 L 198,46 L 198,154 A 25,25 0 0,1 148,154 Z" fill="#e0f2fe" fill-opacity="0.45" stroke="#64748b" stroke-width="1.5" />
          <path d="M 151,82 L 151,152 A 22,22 0 0,0 195,152 L 195,82" fill="none" stroke="#94a3b8" stroke-width="${mirrorStroke}" />
          <text x="173" y="122" text-anchor="middle" font-size="9.1" font-weight="850" fill="#334155">4Ag↓</text>

          <text x="126" y="198" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Saccarozơ dư: ${nRem.toFixed(3)} mol (0 Ag)</text>
          <text x="126" y="216" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#0284c7'}">Gương bạc: ${mAg.toFixed(2)} g Ag</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Quy Tắc Nhân Bốn (1 Sac pư → 4 Ag)</text>

          <rect x="258" y="45" width="236" height="24" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.1" />
          <text x="376" y="61" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0369a1">Glucozơ (${nMono.toFixed(3)}) ⟶ ${(2 * nMono).toFixed(3)} mol Ag</text>

          <rect x="258" y="74" width="236" height="24" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.1" />
          <text x="376" y="90" text-anchor="middle" font-size="9.0" font-weight="800" fill="#6d28d9">Fructozơ (${nMono.toFixed(3)}) ⇌ Glu ⟶ ${(2 * nMono).toFixed(3)} mol Ag</text>

          <text x="258" y="116" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Σn(Ag) = ${nAg.toFixed(3)} mol (${mAg.toFixed(2)} g)</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🪞 <b>Thủy phân ở H = ${hPct}%:</b> Tạo <code>${nMono.toFixed(3)} mol Glu</code> + <code>${nMono.toFixed(3)} mol Fruc</code> → Kết tủa gương bạc <code>${nAg.toFixed(3)} mol</code> = <b>${mAg.toFixed(2)} g Ag</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else {
        // mode === 'ester_kc'
        const hPct = Math.round(curVal);
        const x = hPct / 100;
        const nAc = 1.00 - x;
        const nAl = 1.60 - x;
        const nEs = x;
        const nW = x;
        const qVal = (nEs * nW) / (nAc * nAl);
        const isMatch = (hPct === cfg.slider.win);
        ui.valEl.textContent = `H = ${hPct}% (x = ${x.toFixed(2)}) → Q = ${qVal.toFixed(2)}`;

        const pxL = 258, pxR = 488, pyT = 46, pyB = 118;
        const mapHX = (hp) => pxL + ((hp - 20) / 70) * (pxR - pxL);
        const mapQY = (qv) => pyB - (clamp(qv, 0, 7.0) / 7.0) * (pyB - pyT);
        let pts = [];
        for (let hp = 20; hp <= 90; hp += 5) {
          const xx = hp / 100;
          const qq = (xx * xx) / ((1.0 - xx) * (1.6 - xx));
          pts.push(`${mapHX(hp).toFixed(1)},${mapQY(qq).toFixed(1)}`);
        }
        const yKc = mapQY(4.0);
        const cxCur = mapHX(hPct);
        const cyCur = mapQY(qVal);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="248" y="157" font-size="9.0" font-weight="800" fill="#0284c7">1.00 mol Axit &lt; 1.60 mol Ancol ⇒ H tính theo axit</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="248" y="173" font-size="9.0" font-weight="800" fill="#0d9488">Cân bằng: (1−x) Axit, (1.6−x) Ancol, x Este, x H₂O</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="248" y="189" font-size="9.0" font-weight="800" fill="#7c3aed">Kc = x² ÷ [(1 − x)(1.6 − x)] = 4.00</text>`;
          extra += `<text x="248" y="205" font-size="9.0" font-weight="800" fill="#d97706">3x² − 10.4x + 6.4 = 0 ⇒ x = 0.80 mol</text>`;
        }
        if (stage === 4) {
          extra += `<text x="248" y="221" font-size="9.2" font-weight="850" fill="#059669">★ Đạt cân bằng Q = Kc tại H = 80%!</text>`;
        }

        const dirLabel = isMatch
          ? '⇌ Đạt cân bằng hóa học Q = Kc!'
          : (qVal < 4.0 ? 'Q < Kc ⇒ Tiến tiếp chiều thuận ⟶' : 'Q > Kc ⇒ Dịch ngược chiều nghịch ⟵');

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="214" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="121" y="31" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Đun Hồi Lưu Este Hóa Thuận Nghịch</text>

          <rect x="108" y="42" width="26" height="36" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3" />
          <circle cx="121" cy="112" r="34" fill="#fef3c7" fill-opacity="0.55" stroke="var(--fg)" stroke-width="1.5" />
          <text x="121" y="108" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b45309">H₂SO₄ đặc, t°</text>
          <text x="121" y="123" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Kc = 4.00</text>

          <text x="121" y="166" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Axit: ${nAc.toFixed(2)} · Ancol: ${nAl.toFixed(2)} mol</text>
          <text x="121" y="183" text-anchor="middle" font-size="9.0" font-weight="800" fill="#059669">Este: ${nEs.toFixed(2)} · Nước: ${nW.toFixed(2)} mol</text>
          <text x="121" y="204" text-anchor="middle" font-size="9.0" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">${dirLabel}</text>

          <rect x="236" y="14" width="270" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="371" y="31" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Đường Cong Thương Số Q(H) vs Kc = 4.00</text>

          <line x1="${pxL}" y1="${pyB}" x2="${pxR}" y2="${pyB}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${pxL}" y1="${pyT}" x2="${pxL}" y2="${pyB}" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="${pxL}" y1="${yKc.toFixed(1)}" x2="${pxR}" y2="${yKc.toFixed(1)}" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4,2" />
          <text x="264" y="${(yKc - 4).toFixed(1)}" font-size="9.0" font-weight="800" fill="#d97706">Kc = 4.00</text>
          <polyline points="${pts.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2" />
          <circle cx="${cxCur.toFixed(1)}" cy="${cyCur.toFixed(1)}" r="4.5" fill="${isMatch ? '#059669' : '#dc2626'}" />

          <text x="248" y="141" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Q(${hPct}%) = ${x.toFixed(2)}² ÷ (${nAc.toFixed(2)}×${nAl.toFixed(2)}) = ${qVal.toFixed(2)}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `⚖️ <b>Trạng thái thử H = ${hPct}%:</b> Thương số phản ứng <code>Q = ${qVal.toFixed(2)}</code> so với hằng số cân bằng <code>K<sub>c</sub> = 4.00</code> (${qVal < 4.0 ? 'chưa tới cân bằng' : 'vượt quá cân bằng'}).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      }
    }

    ui.slider.addEventListener('input', () => {
      curVal = parseFloat(ui.slider.value);
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      const preset = resolveStageVal(cfg, stage);
      if (preset !== null) {
        curVal = preset;
        ui.slider.value = String(curVal);
      }
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  /* ========================================================================
     ENGINE 213: GAS PURIFICATION TRAINS, BAUXITE TREE & BRINE PURIFICATION
     ======================================================================== */
  function mount213(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'cl2_train') {
        const nNaOH = curVal;
        const nCl2Pure = 0.200;
        const nCl2Abs = Math.min(nCl2Pure, nNaOH / 2.0);
        const nCl2Esc = Math.max(0, nCl2Pure - nCl2Abs);
        const isMatch = Math.abs(nNaOH - cfg.slider.win) < 0.005;
        ui.valEl.textContent = `Bình (3): ${nNaOH.toFixed(2)} mol NaOH`;

        const statusTxt = nCl2Esc > 0.001
          ? `⚠ Thiếu kiềm, thoát ${(nCl2Esc * 1000).toFixed(0)} mmol Cl₂!`
          : (nNaOH > 0.405 ? `Kiềm dư ${(nNaOH - 0.40).toFixed(2)} mol NaOH` : '✓ Vừa khít khử sạch 100% Cl₂!');

        let rightInfo = '';
        if (stage === 0) {
          rightInfo = `
            <text x="236" y="156" font-size="9.1" font-weight="800" fill="var(--fg)">Chỉnh số mol NaOH ở bình (3) để hấp thụ Cl₂</text>
            <text x="236" y="176" font-size="9.0" font-weight="750" fill="var(--muted)">Lưu ý vai trò lọc tạp chất của bình (1) và (2)</text>
          `;
        } else {
          rightInfo += `<text x="236" y="154" font-size="9.0" font-weight="800" fill="#0284c7">n(MnO₂) = 21.75÷87 = 0.25 ⇒ Cl₂ = 0.25×80% = 0.20</text>`;
          if (stage >= 2) {
            rightInfo += `<text x="236" y="170" font-size="9.0" font-weight="800" fill="#0d9488">Bình (1) NaCl bh giữ sạch 0.040 mol HCl (bẫy!)</text>`;
          }
          if (stage >= 3) {
            rightInfo += `<text x="236" y="186" font-size="9.0" font-weight="800" fill="#7c3aed">Bình (2) H₂SO₄ đặc giữ 0.080 mol H₂O ⇒ Cl₂ khô</text>`;
            rightInfo += `<text x="236" y="202" font-size="9.0" font-weight="800" fill="#d97706">Bình (3): Cl₂ + 2NaOH ⟶ NaCl + NaClO + H₂O</text>`;
          }
          if (stage === 4) {
            rightInfo += `<text x="236" y="219" font-size="9.3" font-weight="850" fill="#059669">★ n(NaOH pư) = 2 × 0.20 = 0.40 mol!</text>`;
          }
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="492" height="114" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="260" y="30" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Dây Chuyền Điều Chế Khí Clo Khô: Bình Cầu ⟶ (1) NaCl(bh) ⟶ (2) H₂SO₄(đ) ⟶ (3) NaOH</text>

          <rect x="24" y="44" width="104" height="70" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3" />
          <text x="76" y="62" text-anchor="middle" font-size="9.0" font-weight="850" fill="#b45309">MnO₂ + HCl(đ)</text>
          <text x="76" y="79" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">21.75 g (H=80%)</text>
          <text x="76" y="96" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Cl₂ + HCl + H₂O</text>
          <line x1="128" y1="79" x2="146" y2="79" stroke="#84cc16" stroke-width="2.2" />

          <rect x="146" y="44" width="104" height="70" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3" />
          <text x="198" y="62" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">Bình (1) NaCl bh</text>
          <text x="198" y="80" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">Giữ 0.040 HCl</text>
          <text x="198" y="97" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Cl₂ không tan</text>
          <line x1="250" y1="79" x2="268" y2="79" stroke="#84cc16" stroke-width="2.2" />

          <rect x="268" y="44" width="104" height="70" rx="7" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.3" />
          <text x="320" y="62" text-anchor="middle" font-size="9.0" font-weight="850" fill="#6d28d9">Bình (2) H₂SO₄ đ</text>
          <text x="320" y="80" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">Giữ 0.080 H₂O</text>
          <text x="320" y="97" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Ra Cl₂ khô sạch</text>
          <line x1="372" y1="79" x2="390" y2="79" stroke="#84cc16" stroke-width="2.2" />

          <rect x="390" y="44" width="106" height="70" rx="7" fill="#ecfdf5" stroke="${isMatch ? '#059669' : '#d97706'}" stroke-width="1.5" />
          <text x="443" y="62" text-anchor="middle" font-size="9.0" font-weight="850" fill="#047857">Bình (3) NaOH</text>
          <text x="443" y="80" text-anchor="middle" font-size="9.2" font-weight="850" fill="var(--fg)">${nNaOH.toFixed(2)} mol</text>
          <text x="443" y="97" text-anchor="middle" font-size="9.0" font-weight="800" fill="${nCl2Esc > 0.001 ? '#dc2626' : '#059669'}">${nCl2Esc > 0.001 ? 'Cl₂ còn dư!' : 'Tạo Javen'}</text>

          <rect x="14" y="134" width="492" height="98" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="26" y="155" font-size="9.0" font-weight="850" fill="var(--fg)">Trạng thái bình hấp thụ (3):</text>
          <text x="26" y="174" font-size="9.0" font-weight="800" fill="#059669">• Cl₂ đã khử: ${(nCl2Abs * 1000).toFixed(0)} mmol</text>
          <text x="26" y="193" font-size="9.0" font-weight="800" fill="${nCl2Esc > 0.001 ? '#dc2626' : 'var(--muted)'}">• Cl₂ thoát ra: ${(nCl2Esc * 1000).toFixed(0)} mmol</text>
          <text x="26" y="213" font-size="9.0" font-weight="850" fill="${isMatch ? '#059669' : '#d97706'}">${statusTxt}</text>
          ${rightInfo}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🧪 <b>Kiểm tra bình hấp thụ (3):</b> Với <code>${nNaOH.toFixed(2)} mol NaOH</code>, bình khử được <code>${nCl2Abs.toFixed(3)} mol Cl₂</code> (${statusTxt}).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'nh3_drying') {
        const pct = Math.round(curVal);
        const f = pct / 100;
        const dmA = 1.80 * f;
        const dmB = 6.90 * f;
        const diff = dmB - dmA;
        const nh3ExitA = 0.30 * f;
        const isMatch = (pct === cfg.slider.win);
        ui.valEl.textContent = `Đã dẫn ${pct}% mẫu → Δm_B − Δm_A = ${diff.toFixed(2)} g`;

        const wA = clamp((dmA / 7.2) * 204, 6, 204);
        const wB = clamp((dmB / 7.2) * 204, 6, 204);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="266" y="134" font-size="9.0" font-weight="800" fill="#059669">Ống A (CaO bazơ): chỉ hút H₂O, nhả NH₃ khô</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="266" y="151" font-size="9.0" font-weight="800" fill="#dc2626">Bình B (H₂SO₄ axit): hút H₂O + nuốt sạch NH₃!</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="266" y="168" font-size="9.0" font-weight="800" fill="#0284c7">100% mẫu: Δm_A = m(H₂O) = 0.10×18 = 1.80 g</text>`;
          extra += `<text x="266" y="185" font-size="9.0" font-weight="800" fill="#7c3aed">Δm_B = m(H₂O) + m(NH₃) = 1.80 + 5.10 = 6.90 g</text>`;
        }
        if (stage === 4) {
          extra += `<text x="266" y="204" font-size="9.3" font-weight="850" fill="#059669">★ Δm_B − Δm_A = m(NH₃) = 5.10 g!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="232" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="130" y="31" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Ống Vôi Sống A vs Bình Axit B</text>

          <rect x="26" y="46" width="208" height="78" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.3" />
          <text x="130" y="64" text-anchor="middle" font-size="9.1" font-weight="850" fill="#047857">Ống A: CaO Rắn (Chuẩn Làm Khô)</text>
          <text x="130" y="83" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">CaO + H₂O ⟶ Ca(OH)₂ (Δm_A = +${dmA.toFixed(2)} g)</text>
          <text x="130" y="102" text-anchor="middle" font-size="9.0" font-weight="850" fill="#059669">✓ Thoát ra: ${nh3ExitA.toFixed(2)} mol NH₃ khô</text>

          <rect x="26" y="136" width="208" height="82" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3" />
          <text x="130" y="154" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b91c1c">Bình B: H₂SO₄ Đặc (Kỵ Khí Kiềm!)</text>
          <text x="130" y="173" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">2NH₃ + H₂SO₄ ⟶ (NH₄)₂SO₄</text>
          <text x="130" y="191" text-anchor="middle" font-size="9.0" font-weight="800" fill="#dc2626">✕ Khí thoát = 0 · Δm_B = +${dmB.toFixed(2)} g</text>

          <rect x="254" y="14" width="252" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="380" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Đối Chiếu Δm_B Và Δm_A</text>

          <text x="266" y="50" font-size="9.0" font-weight="800" fill="#059669">Ống A (chỉ giữ ẩm): +${dmA.toFixed(2)} g</text>
          <rect x="266" y="56" width="${wA.toFixed(1)}" height="12" rx="3" fill="#059669" />
          <text x="266" y="84" font-size="9.0" font-weight="800" fill="#dc2626">Bình B (giữ ẩm + NH₃): +${dmB.toFixed(2)} g</text>
          <rect x="266" y="90" width="${wB.toFixed(1)}" height="12" rx="3" fill="#dc2626" />

          <text x="266" y="116" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Độ chênh (ở ${pct}%): Δm_B − Δm_A = ${diff.toFixed(2)} g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `⚖️ <b>Sau khi dẫn ${pct}% mẫu khí ẩm:</b> <code>Δm<sub>A</sub> = ${dmA.toFixed(2)} g</code> (thu <code>${nh3ExitA.toFixed(2)} mol NH₃ khô</code>), còn <code>Δm<sub>B</sub> = ${dmB.toFixed(2)} g</code> → Hiệu số <b>${diff.toFixed(2)} g</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'bauxite_flow') {
        const nAl2O3 = curVal;
        const mSiO2 = 6.0;
        const mFe2O3 = 16.0;
        const mAl2O3 = 102.0 * nAl2O3;
        const mTotTrial = mSiO2 + mFe2O3 + mAl2O3;
        const nAlOH3 = 2.0 * nAl2O3;
        const mAlOH3 = 78.0 * nAlOH3;
        const isMatch = Math.abs(nAl2O3 - cfg.slider.win) < 0.005;
        ui.valEl.textContent = `n(Al₂O₃) = ${nAl2O3.toFixed(2)} mol → Σm = ${mTotTrial.toFixed(2)} g`;

        const scaleW = 190 / 38.0;
        const w1 = mSiO2 * scaleW;
        const w2 = mFe2O3 * scaleW;
        const w3 = mAl2O3 * scaleW;
        const xTarget = 26 + 32.2 * scaleW;

        let rightInfo = '';
        if (stage === 0) {
          rightInfo = `
            <text x="238" y="156" font-size="9.1" font-weight="800" fill="var(--fg)">Thử n(Al₂O₃) sao cho tổng 3 oxit khớp 32.20 g</text>
            <text x="238" y="176" font-size="9.0" font-weight="750" fill="var(--muted)">Từ đó suy ra kết tủa keo Al(OH)₃ ở bước (3)</text>
          `;
        } else {
          rightInfo += `<text x="238" y="154" font-size="9.0" font-weight="800" fill="#64748b">Bước (1) +HCl: tách riêng SiO₂ trơ = 6.0 g</text>`;
          if (stage >= 2) {
            rightInfo += `<text x="238" y="170" font-size="9.0" font-weight="800" fill="#b45309">Bước (2) +NaOH dư, nung: Fe₂O₃ = 16.0 g</text>`;
          }
          if (stage >= 3) {
            rightInfo += `<text x="238" y="186" font-size="9.0" font-weight="800" fill="#0284c7">m(Al₂O₃) = 32.2 − 6.0 − 16.0 = 10.2 g (0.10 mol)</text>`;
            rightInfo += `<text x="238" y="202" font-size="9.0" font-weight="800" fill="#7c3aed">+CO₂ dư (không tan lại!): n(Al(OH)₃) = 2×0.10</text>`;
          }
          if (stage === 4) {
            rightInfo += `<text x="238" y="219" font-size="9.3" font-weight="850" fill="#059669">★ m(Al(OH)₃) = 0.20 × 78.0 = 15.6 g!</text>`;
          }
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="492" height="114" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="260" y="30" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Sơ Đồ Tách Ba Oxit Quặng Bôxit (32.2 g): +HCl ⟶ +NaOH Đặc Dư ⟶ +CO₂ Dư</text>

          <rect x="24" y="44" width="102" height="70" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3" />
          <text x="75" y="62" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">Mẫu Bôxit</text>
          <text x="75" y="80" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Mốc: 32.20 g</text>
          <text x="75" y="97" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">3 oxit rắn</text>
          <line x1="126" y1="79" x2="144" y2="79" stroke="var(--fg)" stroke-width="1.8" />

          <rect x="144" y="44" width="104" height="70" rx="7" fill="#f1f5f9" stroke="#64748b" stroke-width="1.3" />
          <text x="196" y="62" text-anchor="middle" font-size="9.0" font-weight="850" fill="#334155">(1) +HCl Dư</text>
          <text x="196" y="80" text-anchor="middle" font-size="9.1" font-weight="850" fill="#475569">Lọc: 6.0 g SiO₂</text>
          <text x="196" y="97" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">Dd: Fe³⁺, Al³⁺</text>
          <line x1="248" y1="79" x2="266" y2="79" stroke="var(--fg)" stroke-width="1.8" />

          <rect x="266" y="44" width="108" height="70" rx="7" fill="#ffedd5" stroke="#ea580c" stroke-width="1.3" />
          <text x="320" y="62" text-anchor="middle" font-size="9.0" font-weight="850" fill="#c2410c">(2) +NaOH Dư</text>
          <text x="320" y="80" text-anchor="middle" font-size="9.1" font-weight="850" fill="#9a3412">Nung: 16 g Fe₂O₃</text>
          <text x="320" y="97" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">Dd: [Al(OH)₄]⁻</text>
          <line x1="374" y1="79" x2="392" y2="79" stroke="var(--fg)" stroke-width="1.8" />

          <rect x="392" y="44" width="104" height="70" rx="7" fill="#ecfdf5" stroke="${isMatch ? '#059669' : '#0284c7'}" stroke-width="1.5" />
          <text x="444" y="62" text-anchor="middle" font-size="9.0" font-weight="850" fill="#047857">(3) +CO₂ Dư</text>
          <text x="444" y="80" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">Al(OH)₃↓ keo</text>
          <text x="444" y="98" text-anchor="middle" font-size="9.2" font-weight="850" fill="#059669">${mAlOH3.toFixed(2)} g</text>

          <rect x="14" y="134" width="492" height="98" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="26" y="155" font-size="9.0" font-weight="850" fill="var(--fg)">Σm(3 oxit thử): ${mTotTrial.toFixed(2)} / 32.20 g</text>
          <rect x="26" y="166" width="${w1.toFixed(1)}" height="17" rx="3" fill="#64748b" />
          <rect x="${(26 + w1).toFixed(1)}" y="166" width="${w2.toFixed(1)}" height="17" fill="#ea580c" />
          <rect x="${(26 + w1 + w2).toFixed(1)}" y="166" width="${w3.toFixed(1)}" height="17" rx="3" fill="#0284c7" />
          <line x1="${xTarget.toFixed(1)}" y1="161" x2="${xTarget.toFixed(1)}" y2="189" stroke="var(--fg)" stroke-width="1.8" stroke-dasharray="3,2" />
          <text x="26" y="206" font-size="9.0" font-weight="800" fill="var(--muted)">■ SiO₂ (6) ■ Fe₂O₃ (16) ■ Al₂O₃ (${mAl2O3.toFixed(1)})</text>
          ${rightInfo}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🪨 <b>Thử n(Al₂O₃) = ${nAl2O3.toFixed(2)} mol (${mAl2O3.toFixed(2)} g):</b> Tổng mẫu bôxit bằng <code>${mTotTrial.toFixed(2)} g</code> (mốc đề bài: <code>32.20 g</code>), thu được <b>${mAlOH3.toFixed(2)} g Al(OH)₃</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else {
        // mode === 'brine_purify'
        const nCarb = curVal;
        const m1 = 0.020 * 58.0;
        const m2 = 0.025 * 233.0;
        const frac = Math.min(1.0, nCarb / 0.045);
        const m3 = 0.030 * frac * 100.0;
        const m4 = 0.015 * frac * 197.0;
        const mTot = m1 + m2 + m3 + m4;
        const nImpRem = Math.max(0, 0.045 - nCarb);
        const isMatch = Math.abs(nCarb - cfg.slider.win) < 0.002;
        ui.valEl.textContent = `Na₂CO₃ = ${nCarb.toFixed(3)} mol → Σm(tủa) = ${mTot.toFixed(2)} g`;

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="254" y="138" font-size="9.0" font-weight="800" fill="#0d9488">(1) +NaOH dư: 0.020 Mg(OH)₂↓ = 1.160 g</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="254" y="154" font-size="9.0" font-weight="800" fill="#0284c7">(2) +BaCl₂: 5.825 g BaSO₄↓, dư 0.015 Ba²⁺</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="254" y="170" font-size="9.0" font-weight="800" fill="#7c3aed">Cho Na₂CO₃ SAU BaCl₂ để kết tủa luôn Ba²⁺ dư!</text>`;
          extra += `<text x="254" y="186" font-size="9.0" font-weight="800" fill="#d97706">(3) 0.030 CaCO₃ (3.00 g) + 0.015 BaCO₃ (2.955 g)</text>`;
        }
        if (stage === 4) {
          extra += `<text x="254" y="204" font-size="9.2" font-weight="850" fill="#059669">★ Σm = 1.16 + 5.825 + 3.00 + 2.955 = 12.94 g!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="31" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Tinh Chế NaCl Qua 3 Thuốc Thử</text>

          <rect x="26" y="44" width="60" height="26" rx="5" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.2" />
          <text x="56" y="61" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0f766e">① NaOH</text>
          <rect x="94" y="44" width="60" height="26" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2" />
          <text x="124" y="61" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0369a1">② BaCl₂</text>
          <rect x="162" y="44" width="60" height="26" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2" />
          <text x="192" y="61" text-anchor="middle" font-size="9.0" font-weight="850" fill="#6d28d9">③ Na₂CO₃</text>

          <rect x="34" y="80" width="180" height="98" rx="8" fill="#f8fafc" stroke="var(--fg)" stroke-width="1.5" />
          <text x="124" y="100" text-anchor="middle" font-size="9.1" font-weight="850" fill="${nImpRem < 0.001 ? '#059669' : '#d97706'}">${nImpRem < 0.001 ? 'Dd NaCl sạch tạp chất!' : 'Còn sót Ca²⁺ / Ba²⁺ dư!'}</text>
          <rect x="38" y="114" width="172" height="14" fill="#99f6e4" />
          <text x="124" y="125" text-anchor="middle" font-size="9.0" font-weight="800" fill="#115e59">Mg(OH)₂↓ (1.16 g)</text>
          <rect x="38" y="129" width="172" height="15" fill="#bae6fd" />
          <text x="124" y="140" text-anchor="middle" font-size="9.0" font-weight="800" fill="#075985">BaSO₄↓ (5.825 g)</text>
          <rect x="38" y="145" width="172" height="30" rx="4" fill="#ddd6fe" />
          <text x="124" y="164" text-anchor="middle" font-size="9.0" font-weight="800" fill="#5b21b6">CaCO₃ + BaCO₃ (${(m3 + m4).toFixed(2)} g)</text>

          <text x="124" y="198" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Ion (Ca²⁺ + Ba²⁺) còn sót: ${(nImpRem * 1000).toFixed(0)} mmol</text>
          <text x="124" y="216" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#7c3aed'}">Tổng kết tủa: ${mTot.toFixed(2)} g</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Sổ Cái 4 Kết Tủa Tách Tạp Chất</text>

          <text x="254" y="52" font-size="9.0" font-weight="800" fill="#0d9488">• Mg(OH)₂: 1.160 g · BaSO₄: 5.825 g</text>
          <text x="254" y="70" font-size="9.0" font-weight="800" fill="#7c3aed">• CaCO₃: ${m3.toFixed(2)} g · BaCO₃: ${m4.toFixed(3)} g</text>
          <rect x="254" y="80" width="${clamp((mTot / 14.0) * 236, 12, 236).toFixed(1)}" height="16" rx="4" fill="${isMatch ? '#059669' : '#7c3aed'}" />

          <text x="254" y="118" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Ứng ${nCarb.toFixed(3)} mol Na₂CO₃ ⇒ Σm = ${mTot.toFixed(2)} g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🧂 <b>Ở bước (3) thêm ${nCarb.toFixed(3)} mol Na₂CO₃:</b> Tách được <code>${(m3 + m4).toFixed(3)} g</code> cacbonat (còn sót <code>${(nImpRem * 1000).toFixed(0)} mmol</code> ion hóa trị II), tổng 4 kết tủa đạt <b>${mTot.toFixed(2)} g</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      }
    }

    ui.slider.addEventListener('input', () => {
      curVal = parseFloat(ui.slider.value);
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      const preset = resolveStageVal(cfg, stage);
      if (preset !== null) {
        curVal = preset;
        ui.slider.value = String(curVal);
      }
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  /* ========================================================================
     ENGINE 214: H3PO4 T-SCALE, P2O5 + ALKALI, DUAL ACID-SALT & Cu(NO3)2 -> pH
     ======================================================================== */
  function mount214(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'h3po4_t_scale') {
        const nOH = curVal;
        const nP = 0.20;
        const tVal = nOH / nP;
        let n1 = 0, n2 = 0, n3 = 0;
        if (tVal <= 1.0) {
          n1 = nOH;
        } else if (tVal <= 2.0) {
          n2 = nOH - nP;
          n1 = 2 * nP - nOH;
        } else if (tVal <= 3.0) {
          n3 = nOH - 2 * nP;
          n2 = 3 * nP - nOH;
        } else {
          n3 = nP;
        }
        const mSalt = 120.0 * n1 + 142.0 * n2 + 164.0 * n3;
        const isMatch = Math.abs(nOH - cfg.slider.win) < 0.005;
        ui.valEl.textContent = `n(NaOH) = ${nOH.toFixed(2)} mol → T = ${tVal.toFixed(2)}`;

        const x0 = 54, x3 = 466;
        const mapT = (t) => x0 + (clamp(t, 0, 3.0) / 3.0) * (x3 - x0);
        const x1 = mapT(1.0), x2 = mapT(2.0);
        const xCur = mapT(tVal);

        let rightInfo = '';
        if (stage >= 1) {
          rightInfo += `<text x="244" y="153" font-size="9.0" font-weight="800" fill="#0284c7">Đề cho: n(NaOH) = 0.35 mol; n(H₃PO₄) = 0.20</text>`;
        }
        if (stage >= 2) {
          rightInfo += `<text x="244" y="170" font-size="9.0" font-weight="800" fill="#d97706">T = 0.35 ÷ 0.20 = 1.75 ∈ (1; 2) ⇒ 2 muối axit</text>`;
        }
        if (stage >= 3) {
          rightInfo += `<text x="244" y="187" font-size="9.0" font-weight="800" fill="#7c3aed">Hệ: x + y = 0.20 và x + 2y = 0.35</text>`;
          rightInfo += `<text x="244" y="204" font-size="9.0" font-weight="800" fill="#0d9488">x = 0.05 NaH₂PO₄ · y = 0.15 Na₂HPO₄</text>`;
        }
        if (stage === 4) {
          rightInfo += `<text x="244" y="221" font-size="9.2" font-weight="850" fill="#059669">★ m = 0.05×120 + 0.15×142 = 27.30 g!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="492" height="94" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="260" y="30" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Trục Ba Mốc Tỉ Số T = n(OH⁻) ÷ n(H₃PO₄) (Cố Định 0.20 mol H₃PO₄)</text>

          <rect x="${x1.toFixed(1)}" y="56" width="${(x2 - x1).toFixed(1)}" height="14" rx="3" fill="#fde68a" fill-opacity="0.55" />
          <line x1="${x0}" y1="63" x2="${x3}" y2="63" stroke="var(--fg)" stroke-width="2.2" />
          <circle cx="${x0}" cy="63" r="4" fill="#64748b" />
          <circle cx="${x1.toFixed(1)}" cy="63" r="4.5" fill="#0284c7" />
          <circle cx="${x2.toFixed(1)}" cy="63" r="4.5" fill="#d97706" />
          <circle cx="${x3}" cy="63" r="4.5" fill="#7c3aed" />
          <polygon points="${xCur.toFixed(1)},63 ${(xCur - 6).toFixed(1)},49 ${(xCur + 6).toFixed(1)},49" fill="${isMatch ? '#059669' : '#dc2626'}" />

          <text x="${x0}" y="86" text-anchor="middle" font-size="9.0" font-weight="800" fill="#64748b">0: H₃PO₄</text>
          <text x="${x1.toFixed(1)}" y="86" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0284c7">1: NaH₂PO₄</text>
          <text x="${x2.toFixed(1)}" y="86" text-anchor="middle" font-size="9.0" font-weight="850" fill="#d97706">2: Na₂HPO₄</text>
          <text x="${x3}" y="86" text-anchor="middle" font-size="9.0" font-weight="850" fill="#7c3aed">3: Na₃PO₄</text>

          <rect x="14" y="114" width="210" height="118" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="119" y="132" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">Phân Bố Muối Ở T = ${tVal.toFixed(2)}</text>
          <text x="26" y="153" font-size="9.0" font-weight="800" fill="#0284c7">• NaH₂PO₄ (120): ${n1.toFixed(2)} mol</text>
          <text x="26" y="172" font-size="9.0" font-weight="800" fill="#d97706">• Na₂HPO₄ (142): ${n2.toFixed(2)} mol</text>
          <text x="26" y="191" font-size="9.0" font-weight="800" fill="#7c3aed">• Na₃PO₄ (164): ${n3.toFixed(2)} mol</text>
          <text x="26" y="213" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Σm(muối) = ${mSalt.toFixed(2)} g</text>

          <rect x="232" y="114" width="274" height="118" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="244" y="136" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">T thử = ${tVal.toFixed(2)} ⇒ m(muối) = ${mSalt.toFixed(2)} g</text>
          ${rightInfo}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `📏 <b>Tại n(NaOH) = ${nOH.toFixed(2)} mol (T = ${tVal.toFixed(2)}):</b> Thu được <code>${n1.toFixed(2)} mol NaH₂PO₄</code>, <code>${n2.toFixed(2)} mol Na₂HPO₄</code>, <code>${n3.toFixed(2)} mol Na₃PO₄</code> → Tổng muối khan <b>${mSalt.toFixed(2)} g</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'p2o5_alkali') {
        const nP2O5 = curVal;
        const mP2O5 = 142.0 * nP2O5;
        const nP = 2.0 * nP2O5;
        const nOH = 0.70;
        const mAlkali = 32.80;
        const tVal = nOH / nP;
        const nH2ONet = (tVal >= 3.0) ? (3.0 * nP2O5) : (nOH - 3.0 * nP2O5);
        const mH2ONet = 18.0 * nH2ONet;
        const mSolid = mP2O5 + mAlkali - mH2ONet;
        const nOHRem = Math.max(0, nOH - 6.0 * nP2O5);
        const isMatch = Math.abs(nP2O5 - cfg.slider.win) < 0.002;
        ui.valEl.textContent = `P₂O₅ = ${nP2O5.toFixed(3)} mol (${mP2O5.toFixed(2)} g) → T = ${tVal.toFixed(2)}`;

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="256" y="134" font-size="9.0" font-weight="800" fill="#0284c7">14.2 g P₂O₅ = 0.10 mol ⇒ n(H₃PO₄) = 0.20 (×2!)</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="256" y="151" font-size="9.0" font-weight="800" fill="#7c3aed">ΣOH⁻ = 0.40 + 0.30 = 0.70 ⇒ T = 3.50 &gt; 3 (dư kiềm)</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="256" y="168" font-size="9.0" font-weight="800" fill="#0d9488">P₂O₅ + 6OH⁻ ⟶ 2PO₄³⁻ + 3H₂O ⇒ n(H₂O) = 0.30</text>`;
          extra += `<text x="256" y="185" font-size="9.0" font-weight="800" fill="#d97706">m(kiềm) = 0.40×40 + 0.30×56 = 32.80 g</text>`;
        }
        if (stage === 4) {
          extra += `<text x="256" y="204" font-size="9.2" font-weight="850" fill="#059669">★ m(rắn) = 14.2 + 32.8 − 5.4 = 41.60 g!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="222" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="125" y="31" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">P₂O₅ + (NaOH, KOH) → Cô Cạn</text>

          <rect x="28" y="45" width="194" height="52" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3" />
          <text x="125" y="64" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">Nạp: ${mP2O5.toFixed(2)} g P₂O₅ (${nP2O5.toFixed(3)} mol)</text>
          <text x="125" y="83" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Quy đổi hệ số 2: n(P) = ${nP.toFixed(2)} mol H₃PO₄</text>

          <rect x="28" y="108" width="194" height="68" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3" />
          <text x="125" y="127" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">Dd Kiềm: 0.40 NaOH + 0.30 KOH</text>
          <text x="125" y="145" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Σn(OH⁻) = 0.70 mol · m(kiềm) = 32.80 g</text>
          <text x="125" y="163" text-anchor="middle" font-size="9.0" font-weight="800" fill="${tVal > 3 ? '#7c3aed' : '#0284c7'}">T = ${tVal.toFixed(2)} (${tVal > 3 ? 'Dư ' + nOHRem.toFixed(2) + ' mol OH⁻' : 'Hết OH⁻'})</text>

          <text x="125" y="198" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">Nước tách khi cô cạn: ${mH2ONet.toFixed(2)} g</text>
          <text x="125" y="216" text-anchor="middle" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Rắn khan: ${mSolid.toFixed(2)} g</text>

          <rect x="244" y="14" width="262" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="375" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Sơ Đồ Bảo Toàn Khối Lượng Rắn</text>

          <rect x="256" y="48" width="238" height="44" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.2" />
          <text x="375" y="66" text-anchor="middle" font-size="9.0" font-weight="850" fill="#047857">m(P₂O₅) + m(NaOH + KOH) − m(H₂O bay hơi)</text>
          <text x="375" y="83" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">${mP2O5.toFixed(2)} + 32.80 − ${mH2ONet.toFixed(2)} = ${mSolid.toFixed(2)} g</text>

          <text x="256" y="116" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Rắn khan thu được: m = ${mSolid.toFixed(2)} g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🔥 <b>Thử ${nP2O5.toFixed(3)} mol P₂O₅ (${mP2O5.toFixed(2)} g):</b> Tỉ số <code>T = 0.70 ÷ ${nP.toFixed(2)} = ${tVal.toFixed(2)}</code> → Cô cạn thu được <b>${mSolid.toFixed(2)} g chất rắn khan</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'dual_acid_salt') {
        const x = curVal;
        const nBa = 0.15;
        const nHCO3 = 0.30;
        const nBaSO4 = Math.min(nBa, x);
        const nCO2 = Math.min(nHCO3, x);
        const mBaSO4 = 233.0 * nBaSO4;
        const mCO2 = 44.0 * nCO2;
        const mFiltrate = 400.0 - mBaSO4 - mCO2;
        const isMatch = Math.abs(x - cfg.slider.win) < 0.005;
        ui.valEl.textContent = `NaHSO₄ = ${x.toFixed(2)} mol → Nước lọc = ${mFiltrate.toFixed(2)} g`;

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="256" y="135" font-size="9.0" font-weight="800" fill="#0284c7">Có: 0.15 Ba²⁺, 0.30 HCO₃⁻, 0.20 H⁺, 0.20 SO₄²⁻</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="256" y="152" font-size="9.0" font-weight="800" fill="#7c3aed">Cặp 1 (Ba²⁺ thiếu): BaSO₄↓ = 0.15×233 = 34.95 g</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="256" y="169" font-size="9.0" font-weight="800" fill="#d97706">Cặp 2 (H⁺ thiếu!): CO₂↑ = 0.20×44 = 8.80 g</text>`;
          extra += `<text x="256" y="186" font-size="9.0" font-weight="800" fill="#0d9488">m(nước lọc) = m(dd đầu) − m(BaSO₄↓) − m(CO₂↑)</text>`;
        }
        if (stage === 4) {
          extra += `<text x="256" y="205" font-size="9.2" font-weight="850" fill="#059669">★ m = 400.0 − 34.95 − 8.80 = 356.25 g!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="222" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="125" y="31" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Trộn 200 g Ba(HCO₃)₂ + 200 g NaHSO₄</text>

          <rect x="36" y="48" width="178" height="126" rx="8" fill="#e0f2fe" fill-opacity="0.4" stroke="var(--fg)" stroke-width="1.5" />
          <text x="125" y="70" text-anchor="middle" font-size="9.1" font-weight="850" fill="#d97706">↑ Sủi khí CO₂: −${mCO2.toFixed(2)} g</text>
          <text x="125" y="88" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">(${nCO2.toFixed(2)} mol CO₂ bay đi)</text>

          <text x="125" y="118" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">Nước lọc: ${mFiltrate.toFixed(2)} g</text>

          <rect x="40" y="138" width="170" height="32" rx="5" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2" />
          <text x="125" y="158" text-anchor="middle" font-size="9.1" font-weight="850" fill="#334155">↓ Lắng BaSO₄: −${mBaSO4.toFixed(2)} g</text>

          <text x="125" y="196" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">Tổng 2 dung dịch đầu: 200 + 200 = 400.0 g</text>
          <text x="125" y="215" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Còn lại: ${mFiltrate.toFixed(2)} g</text>

          <rect x="244" y="14" width="262" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="375" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Hai Cặp Ion Giới Hạn Độc Lập</text>

          <rect x="256" y="45" width="238" height="25" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.1" />
          <text x="375" y="61" text-anchor="middle" font-size="9.0" font-weight="800" fill="#6d28d9">Ba²⁺ (0.15) + SO₄²⁻ (${x.toFixed(2)}) ⟶ ${nBaSO4.toFixed(2)} BaSO₄↓</text>

          <rect x="256" y="75" width="238" height="25" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.1" />
          <text x="375" y="91" text-anchor="middle" font-size="9.0" font-weight="800" fill="#b45309">HCO₃⁻ (0.30) + H⁺ (${x.toFixed(2)}) ⟶ ${nCO2.toFixed(2)} CO₂↑</text>

          <text x="256" y="118" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">m(nước lọc) = 400.0 − ${(mBaSO4 + mCO2).toFixed(2)} = ${mFiltrate.toFixed(2)} g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🧪 <b>Trộn với ${x.toFixed(2)} mol NaHSO₄:</b> Tách <code>${nBaSO4.toFixed(2)} mol BaSO₄↓ (${mBaSO4.toFixed(2)} g)</code> và thoát <code>${nCO2.toFixed(2)} mol CO₂↑ (${mCO2.toFixed(2)} g)</code> → Nước lọc nặng <b>${mFiltrate.toFixed(2)} g</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else {
        // mode === 'cuno3_pyrolysis_ph'
        const hPct = Math.round(curVal);
        const nInit = 0.100;
        const nRxn = nInit * (hPct / 100);
        const dm = 108.0 * nRxn;
        const mSolid = 18.80 - dm;
        const nNO2 = 2.0 * nRxn;
        const nO2 = 0.5 * nRxn;
        const cH = nNO2 / 5.00;
        const pH = -Math.log10(cH);
        const isMatch = (hPct === cfg.slider.win);
        ui.valEl.textContent = `Nhiệt phân ${hPct}% → Rắn = ${mSolid.toFixed(2)} g, pH = ${pH.toFixed(2)}`;

        const xL = 264, xR = 486;
        const mapPH = (p) => xL + ((clamp(p, 1.2, 2.8) - 1.2) / 1.6) * (xR - xL);
        const xCur = mapPH(pH);
        const xWin = mapPH(2.0);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="258" y="130" font-size="9.0" font-weight="800" fill="#0284c7">Cu(NO₃)₂ ⟶ CuO + 2NO₂↑ + ½O₂↑ (ΔM = 108)</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="258" y="147" font-size="9.0" font-weight="800" fill="#d97706">Δm = 18.8 − 16.1 = 2.7 g ⇒ n(pư) = 0.025 mol</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="258" y="164" font-size="9.0" font-weight="800" fill="#7c3aed">Khí: 0.050 NO₂ + 0.0125 O₂ (đúng tỉ lệ vàng 4:1)</text>`;
          extra += `<text x="258" y="181" font-size="9.0" font-weight="800" fill="#0d9488">4NO₂ + O₂ + 2H₂O ⟶ 4HNO₃ ⇒ [H⁺] = 0.050 ÷ 5</text>`;
        }
        if (stage === 4) {
          extra += `<text x="258" y="201" font-size="9.3" font-weight="850" fill="#059669">★ [H⁺] = 0.010 M = 10⁻² M ⇒ pH = 2.0!</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="31" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Nung Cu(NO₃)₂ → Hấp Thụ 5.00 L Nước</text>

          <rect x="28" y="46" width="196" height="54" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3" />
          <text x="126" y="64" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">Ống Nung: 18.80 g Cu(NO₃)₂</text>
          <text x="126" y="83" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Rắn còn: ${mSolid.toFixed(2)} g (mốc đề: 16.10 g)</text>

          <rect x="28" y="110" width="196" height="68" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3" />
          <text x="126" y="129" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0369a1">Bình 5.00 L H₂O Hấp Thụ NO₂ + O₂</text>
          <text x="126" y="147" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">NO₂: ${nNO2.toFixed(3)} · O₂: ${nO2.toFixed(4)} mol</text>
          <text x="126" y="165" text-anchor="middle" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : '#0284c7'}">[HNO₃] = ${cH.toFixed(4)} M</text>

          <text x="126" y="198" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">Độ giảm rắn Δm = ${dm.toFixed(2)} g</text>
          <text x="126" y="216" text-anchor="middle" font-size="9.2" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Máy đo pH = ${pH.toFixed(2)}</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Tỉ Lệ Vàng 4NO₂ : 1O₂ &amp; Thang pH</text>

          ${stage >= 1 ? `<line x1="${xWin.toFixed(1)}" y1="56" x2="${xWin.toFixed(1)}" y2="83" stroke="#059669" stroke-width="1.6" stroke-dasharray="3,2" />` : ''}
          <line x1="${xL}" y1="70" x2="${xR}" y2="70" stroke="var(--fg)" stroke-width="2" />
          <polygon points="${xCur.toFixed(1)},70 ${(xCur - 6).toFixed(1)},82 ${(xCur + 6).toFixed(1)},82" fill="${isMatch ? '#059669' : '#dc2626'}" />
          <text x="${xL}" y="94" font-size="9.0" font-weight="800" fill="#dc2626">pH 1.2</text>
          <text x="${xR}" y="94" text-anchor="end" font-size="9.0" font-weight="800" fill="#0284c7">pH 2.8</text>

          <text x="258" y="113" font-size="9.1" font-weight="850" fill="${isMatch ? '#059669' : 'var(--fg)'}">Rắn = ${mSolid.toFixed(2)} g ⇒ pH = ${pH.toFixed(2)}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🌡️ <b>Nhiệt phân thử ${hPct}%:</b> Rắn còn <code>${mSolid.toFixed(2)} g</code> (mốc đề bài: <code>16.10 g</code>), tạo <code>${nNO2.toFixed(3)} mol HNO₃</code> trong <code>5.00 L</code> → <b>pH = ${pH.toFixed(2)}</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      }
    }

    ui.slider.addEventListener('input', () => {
      curVal = parseFloat(ui.slider.value);
      render();
    });

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      const preset = resolveStageVal(cfg, stage);
      if (preset !== null) {
        curVal = preset;
        ui.slider.value = String(curVal);
      }
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  /* ========================================================================
     REGISTRATIONS & 5-STAGE CAPTIONS FOR TOPICS 210, 211, 212, 213, 214
     ======================================================================== */

  // --- TOPIC 210 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_210_oleum_acid = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hòa tan <code>8.45 g</code> mẫu oleum <code>H₂SO₄·nSO₃</code> vào nước cất rồi chuẩn độ dung dịch axit thu được bằng buret chứa <code>NaOH 1.00 M</code> tới đúng vạch <code>200.0 mL</code>.',
    '👣 <b>Bước 1/4:</b> Viết phản ứng hợp nước <code>H₂SO₄·nSO₃ + nH₂O ⟶ (n + 1)H₂SO₄</code> và phản ứng trung hòa <code>H₂SO₄ + 2NaOH ⟶ Na₂SO₄ + 2H₂O</code>.',
    '🔎 <b>Bước 2/4:</b> Từ <code>0.200 mol NaOH</code> đã dùng ở điểm tương đương, suy ra tổng số mol axit sunfuric tạo thành trong bình là <code>n(H₂SO₄) = 0.200 ÷ 2 = 0.100 mol</code>.',
    '⚖️ <b>Bước 3/4:</b> Thiết lập tỉ lệ hợp thức: cứ <code>1 mol</code> oleum nặng <code>(98 + 80n) g</code> sinh ra <code>(n + 1) mol H₂SO₄</code>, do đó <code>(98 + 80n) ÷ (n + 1) = 8.45 ÷ 0.100 = 84.5</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải phương trình bậc nhất <code>98 + 80n = 84.5n + 84.5 ⇒ 4.5n = 13.5</code> chốt chỉ số <b>n = 3</b> (<code>H₂SO₄·3SO₃</code>, <code>M = 338 g/mol</code>)!'
  ];
  window.VIZ_REGISTRY.chem_210_oleum_acid = (el) => mount210(el, {
    mode: 'oleum_titration',
    stagePreset: [1, 2, 4, 5, 3],
    slider: { label: 'Thử chỉ số gốc SO₃ trong công thức oleum (n):', min: 1, max: 5, step: 1, init: 1, win: 3 },
    winBadge: 'H₂SO₄·3SO₃ (M = 338) ⇒ Chỉ số n = 3',
    finalReadout: 'Mẫu <code>8.45 g H₂SO₄·3SO₃</code> (<code>0.0250 mol</code>) hợp nước sinh đúng <code>0.100 mol H₂SO₄</code>, trung hòa vừa khít <code>200 mL NaOH 1.00 M</code> → <code>n = 3</code>.',
    banners: [
      'Bước 0: Kéo thử giá trị nguyên n để lượng NaOH khớp vạch 200.0 mL',
      'Bước 1: Lập sơ đồ hợp nước oleum và phản ứng trung hòa với NaOH',
      'Bước 2: Từ 0.200 mol NaOH suy ra tổng n(H₂SO₄) = 0.100 mol',
      'Bước 3: Lập phương trình (98 + 80n) ÷ (n + 1) = 84.5',
      'Bước 4: Chốt công thức oleum H₂SO₄·3SO₃ với n = 3'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['210-2'] = {
    title: 'Quy Tắc Đường Chéo Nồng Độ Ảo Trên 100% Khi Pha Oleum H₂SO₄·2SO₃ Vào H₂SO₄ 17%',
    guide: 'Kéo thanh trượt khối lượng oleum <code>H₂SO₄·2SO₃</code> hòa vào <code>250 g</code> dung dịch <code>H₂SO₄ 17.0%</code> để đưa kim nồng độ về đúng mốc mục tiêu <code>50.0%</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Rót từ từ oleum <code>H₂SO₄·2SO₃</code> (<code>M = 258.0 g/mol</code>) vào cốc chứa sẵn <code>250 g</code> dung dịch <code>H₂SO₄ 17.0%</code> để nâng nồng độ lên đúng <code>50.0%</code>.',
      '👣 <b>Bước 1/4:</b> Xét sự tăng khối lượng chất tan do phản ứng hợp nước: <code>1 mol</code> (<code>258.0 g</code>) oleum lấy nước của dung dịch loãng tạo thành <code>3 mol H₂SO₄</code> nặng <code>3 × 98.0 = 294.0 g</code>.',
      '🔎 <b>Bước 2/4:</b> Quy đổi oleum <code>H₂SO₄·2SO₃</code> thành một dung dịch <code>H₂SO₄</code> có nồng độ phần trăm ảo vượt 100%: <code>C* = (294.0 ÷ 258.0) × 100% = 4900/43 % ≈ 113.95%</code>.',
      '📐 <b>Bước 3/4:</b> Áp dụng đòn bẩy đường chéo quanh tâm <code>50.0%</code>: <code>m(oleum) ÷ 250 = (50.0 − 17.0) ÷ (4900/43 − 50.0) = 33 ÷ (2750/43)</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Rút gọn tỉ số <code>(33 × 43) ÷ 2750 = 1419 ÷ 2750 = 129 ÷ 250</code>, suy ra khối lượng oleum cần dùng là <b>129 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['210-2'] = (el) => mount210(el, {
    mode: 'oleum_alligation',
    stagePreset: [80, 100, 115, 145, 129],
    slider: { label: 'Kéo khối lượng oleum H₂SO₄·2SO₃ pha thêm m (g):', min: 50, max: 180, step: 1, init: 80, win: 129 },
    winBadge: 'C*(oleum) = 113.95% ⇒ m(oleum) = 129 g',
    finalReadout: 'Hòa tan <code>129 g H₂SO₄·2SO₃ (0.50 mol)</code> vào <code>250 g dd 17%</code> tạo <code>189.5 g H₂SO₄</code> trong <code>379.0 g</code> dung dịch → đúng <code>50.0%</code>.',
    banners: [
      'Bước 0: Kéo khối lượng oleum quan sát nồng độ dung dịch tiến dần tới 50.0%',
      'Bước 1: Quy đổi 258 g H₂SO₄·2SO₃ tương đương 294 g H₂SO₄ nguyên chất',
      'Bước 2: Tính nồng độ ảo C* = 294 ÷ 258 × 100% = 113.95%',
      'Bước 3: Lập tỉ lệ đường chéo m(oleum) ÷ 250 = 33 ÷ 63.9535',
      'Bước 4: Chốt khối lượng oleum cần hòa tan = 129 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['210-3'] = {
    title: 'Quy Đổi Nguyên Tử {Fe, Cu, O} & Công Thức Gộp Gốc Sunfat Khi Hòa Tan Hỗn Hợp Oxit',
    guide: 'Kéo thanh trượt lượng khí <code>SO₂</code> thu được để quan sát cách hai dòng electron nhận của <code>O</code> (trong oxit) và <code>S⁺⁶</code> chuyển hóa thành số mol gốc <code>SO₄²⁻</code> trong muối khan.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hòa tan hoàn toàn <code>13.12 g</code> hỗn hợp <code>(Fe, FeO, CuO)</code> chứa <code>1.60 g</code> nguyên tố oxi (<code>0.10 mol O</code>) trong <code>H₂SO₄</code> đặc nóng dư sinh ra khí <code>SO₂</code>.',
      '👣 <b>Bước 1/4:</b> Quy đổi hỗn hợp đầu thành phần kim loại và nguyên tử oxi: <code>m(KL) = m(hỗn hợp) − m(O) = 13.12 − 1.60 = 11.52 g</code>.',
      '🔎 <b>Bước 2/4:</b> Bảo toàn electron cho toàn quá trình: tổng số mol electron kim loại nhường bằng tổng electron mà <code>O</code> và <code>S⁺⁶</code> nhận: <code>n(e) = 2n(O) + 2n(SO₂)</code>.',
      '⚖️ <b>Bước 3/4:</b> Trong muối sunfat trung hòa, điện tích dương của cation kim loại cân bằng với điện tích âm của <code>SO₄²⁻</code> nên <code>n(SO₄²⁻ muối) = ½n(e) = n(O) + n(SO₂) = 0.10 + 0.18 = 0.28 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng khối lượng kim loại và gốc sunfat thu được <b>m(muối khan) = 11.52 + 96.0 × 0.28 = 38.40 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['210-3'] = (el) => mount210(el, {
    mode: 'atomic_sulfate',
    stagePreset: [0.08, 0.10, 0.14, 0.16, 0.18],
    slider: { label: 'Kéo lượng khí SO₂ thoát ra n(SO₂) (mol):', min: 0.06, max: 0.22, step: 0.02, init: 0.08, win: 0.18 },
    winBadge: 'm(muối) = 11.52 + 96 × (0.10 + 0.18) = 38.40 g',
    finalReadout: 'Với <code>m(KL) = 11.52 g</code> và <code>n(SO₄²⁻) = 0.10 + 0.18 = 0.28 mol</code>, tổng khối lượng muối sunfat khan bằng <code>38.40 g</code>.',
    banners: [
      'Bước 0: Kéo lượng khí SO₂ theo dõi cơ cấu ghép gốc SO₄²⁻ vào kim loại',
      'Bước 1: Trừ 1.60 g oxi thu được khối lượng kim loại m(KL) = 11.52 g',
      'Bước 2: Bảo toàn electron suy ra n(e nhường) = 2n(O) + 2n(SO₂)',
      'Bước 3: Suy ra n(SO₄²⁻ trong muối) = 0.10 + 0.18 = 0.28 mol',
      'Bước 4: Chốt khối lượng muối sunfat khan = 38.40 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['210-4'] = {
    title: 'Bình Phản Ứng Hai Chế Độ Khi H₂SO₄ Đặc Loãng Dần Tác Dụng Với 0.25 mol Kẽm',
    guide: 'Kéo thanh trượt số mol <code>SO₂</code> thoát ra ở giai đoạn axit còn đặc để khớp tỉ khối hỗn hợp khí <code>d(X/H₂) = 19.6 (M̄ = 39.2)</code> và tính tổng axit <code>H₂SO₄</code> phản ứng.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đun <code>16.25 g Zn (0.25 mol)</code> với lượng vừa đủ <code>H₂SO₄</code> đặc: đầu tiên sinh khí <code>SO₂ (M = 64)</code>, sau đó axit loãng dần sinh tiếp khí <code>H₂ (M = 2)</code>.',
      '👣 <b>Bước 1/4:</b> Cả hai quá trình khử tạo <code>SO₂</code> và tạo <code>H₂</code> đều nhận đúng <code>2e</code> trên mỗi phân tử khí, nên bảo toàn electron cho ngay <code>n(SO₂) + n(H₂) = n(Zn) = 0.25 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Từ tỉ khối <code>d(X/H₂) = 19.6 ⇒ M̄(X) = 39.2 g/mol</code>, lập phương trình khối lượng khí: <code>64·n(SO₂) + 2·n(H₂) = 39.2 × 0.25 = 9.80 g</code>.',
      '⚖️ <b>Bước 3/4:</b> Giải hệ hai phương trình bậc nhất tìm được <code>n(SO₂) = 0.15 mol</code> và <code>n(H₂) = 0.10 mol</code>; toàn bộ kẽm chuyển hết vào <code>0.25 mol ZnSO₄</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bảo toàn nguyên tố lưu huỳnh <code>n(H₂SO₄) = n(ZnSO₄) + n(SO₂) = 0.25 + 0.15</code> chốt đáp số <b>0.40 mol</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['210-4'] = (el) => mount210(el, {
    mode: 'zn_two_regime',
    stagePreset: [0.08, 0.10, 0.12, 0.18, 0.15],
    slider: { label: 'Thử số mol khí SO₂ ở giai đoạn đầu n(SO₂) (mol):', min: 0.05, max: 0.20, step: 0.01, init: 0.08, win: 0.15 },
    winBadge: '0.15 SO₂ + 0.10 H₂ ⇒ n(H₂SO₄) = 0.40 mol',
    finalReadout: 'Tại <code>0.15 mol SO₂</code> và <code>0.10 mol H₂</code>, <code>M̄ = 39.2 g/mol</code> và bảo toàn S cho <code>n(H₂SO₄) = 0.25 + 0.15 = 0.40 mol</code>.',
    banners: [
      'Bước 0: Kéo phân bổ số mol SO₂ và H₂ sao cho M̄ khớp mốc 39.2 g/mol',
      'Bước 1: Bảo toàn electron lập tổng n(SO₂) + n(H₂) = n(Zn) = 0.25 mol',
      'Bước 2: Áp điều kiện tỉ khối 64·n(SO₂) + 2·n(H₂) = 9.80 g',
      'Bước 3: Giải ra n(SO₂) = 0.15 mol, n(H₂) = 0.10 mol và 0.25 mol ZnSO₄',
      'Bước 4: Bảo toàn lưu huỳnh chốt n(H₂SO₄) = 0.40 mol'
    ]
  });

  // --- TOPIC 211 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_211_unsat_hc = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dẫn chậm <code>0.250 mol</code> hỗn hợp khí <code>(CH₄, C₂H₄, C₂H₂)</code> tuần tự qua bình (1) đựng <code>AgNO₃/NH₃</code> dư và bình (2) đựng nước <code>Br₂</code> dư.',
    '👣 <b>Bước 1/4:</b> Tại bình (1), chỉ axetilen có nối ba đầu mạch tạo kết tủa vàng nhạt <code>C₂Ag₂ (M = 240.0)</code> ⇒ <code>n(C₂H₂) = 12.0 ÷ 240.0 = 0.050 mol</code>.',
    '🔎 <b>Bước 2/4:</b> Khí còn lại sang bình (2) chỉ có etilen bị giữ lại làm bình brom tăng <code>2.80 g</code> ⇒ <code>n(C₂H₄) = 2.80 ÷ 28.0 = 0.100 mol</code>.',
    '⚖️ <b>Bước 3/4:</b> Khí metan <code>CH₄</code> no không phản ứng thoát ra cuối dây chuyền có số mol <code>n(CH₄) = 0.250 − 0.050 − 0.100 = 0.100 mol</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tỉ lệ phần trăm thể tích bằng phần trăm số mol nên <b>%V(CH₄) = (0.100 ÷ 0.250) × 100% = 40%</b>!'
  ];
  window.VIZ_REGISTRY.chem_211_unsat_hc = (el) => mount211(el, {
    mode: 'gas_train_hc',
    stagePreset: [24, 32, 48, 56, 40],
    slider: { label: 'Thử phần trăm thể tích khí metan %V(CH₄) (%):', min: 16, max: 64, step: 4, init: 24, win: 40 },
    winBadge: 'n(CH₄) = 0.100 / 0.250 mol ⇒ %V(CH₄) = 40%',
    finalReadout: 'Hỗn hợp đầu gồm <code>0.050 mol C₂H₂ (20%)</code>, <code>0.100 mol C₂H₄ (40%)</code> và <code>0.100 mol CH₄</code> → <code>%V(CH₄) = 40%</code>.',
    banners: [
      'Bước 0: Kéo thử %CH₄ để tổng ba cấu tử khớp đúng 0.250 mol hỗn hợp đầu',
      'Bước 1: Từ 12.0 g kết tủa C₂Ag₂ (M = 240) tính được 0.050 mol C₂H₂',
      'Bước 2: Từ độ tăng 2.80 g bình nước brom tính được 0.100 mol C₂H₄',
      'Bước 3: Trừ tổng mol đầu suy ra khí thoát ra là 0.100 mol CH₄',
      'Bước 4: Chốt phần trăm thể tích metan %V(CH₄) = 40%'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['211-2'] = {
    title: 'Định Luật Bảo Toàn Liên Kết π Qua Buồng Hiđro Hóa (Ni, t°) Và Bình Nước Brom',
    guide: 'Kéo thanh trượt số mol <code>H₂</code> đã cộng vào liên kết <code>π</code> trên xúc tác <code>Ni</code> để khớp tỉ khối <code>M̄(Y) = 24.0</code> và đọc lượng <code>Br₂</code> phản ứng tiếp theo.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nung <code>0.15 mol C₂H₂</code>, <code>0.20 mol C₃H₆</code> và <code>0.45 mol H₂</code> (tổng <code>0.80 mol X</code>) với bột <code>Ni</code> thu được hỗn hợp <code>Y</code> có <code>M̄(Y) = 24.0 g/mol</code>.',
      '👣 <b>Bước 1/4:</b> Tính tổng số mol liên kết <code>π</code> ban đầu trong <code>X</code>: <code>n_π(X) = 2·n(C₂H₂) + 1·n(C₃H₆) = 2 × 0.15 + 1 × 0.20 = 0.50 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Bảo toàn khối lượng cho hỗn hợp khí kín: <code>m(Y) = m(X) = 0.15×26 + 0.20×42 + 0.45×2 = 13.20 g</code> ⇒ <code>n(Y) = 13.20 ÷ 24.0 = 0.55 mol</code>.',
      '🔗 <b>Bước 3/4:</b> Độ giảm số mol khí sau buồng xúc tác đúng bằng lượng hiđro đã cộng vào liên kết bội: <code>n(H₂ pư) = n(X) − n(Y) = 0.80 − 0.55 = 0.25 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Áp dụng bảo toàn liên kết <code>π</code> (<code>n_π = n_H₂ pư + n_Br₂ pư</code>), chốt ngay <b>n(Br₂) = 0.50 − 0.25 = 0.25 mol</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['211-2'] = (el) => mount211(el, {
    mode: 'pi_conservation',
    stagePreset: [0.15, 0.10, 0.20, 0.30, 0.25],
    slider: { label: 'Kéo số mol H₂ đã cộng trên xúc tác Ni n(H₂ pư) (mol):', min: 0.10, max: 0.40, step: 0.05, init: 0.15, win: 0.25 },
    winBadge: 'n_π = 0.50; n(H₂ pư) = 0.25 ⇒ n(Br₂) = 0.25 mol',
    finalReadout: 'Tổng quỹ <code>0.50 mol π</code> được chia cho <code>0.25 mol H₂</code> (ở buồng Ni) và <code>0.25 mol Br₂</code> (ở bình brom).',
    banners: [
      'Bước 0: Kéo lượng H₂ phản ứng trên thanh bảo toàn quỹ 0.50 mol liên kết π',
      'Bước 1: Đếm tổng liên kết π ban đầu n_π = 2(0.15) + 1(0.20) = 0.50 mol',
      'Bước 2: Bảo toàn khối lượng m(Y) = 13.20 g suy ra n(Y) = 0.55 mol',
      'Bước 3: Độ hụt số mol khí cho n(H₂ pư) = 0.80 − 0.55 = 0.25 mol',
      'Bước 4: Trừ quỹ liên kết π chốt n(Br₂ pư) = 0.25 mol'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['211-3'] = {
    title: 'Crăckinh Nhiệt Butan C₄H₁₀ Thành Hỗn Hợp 7 Khí & Bất Biến Độ Nở Số Mol',
    guide: 'Kéo thanh trượt hiệu suất crăckinh butan <code>H%</code> để quan sát sự nở thể tích mol làm giảm phân tử khối trung bình xuống đúng mốc <code>d(Y/He) = 10.0 (M̄ = 40.0)</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nung crăckinh butan <code>C₄H₁₀ (M = 58.0)</code> trong bình kín thu được hỗn hợp <code>Y</code> gồm 7 khí có tỉ khối so với heli bằng <code>d(Y/He) = 10.0</code>.',
      '👣 <b>Bước 1/4:</b> Cả ba hướng crăckinh (tạo <code>CH₄+C₃H₆</code>, <code>C₂H₆+C₂H₄</code>, hoặc <code>C₄H₈+H₂</code>) đều bẻ <code>1</code> phân tử butan thành <code>2</code> phân tử nhỏ hơn.',
      '🔎 <b>Bước 2/4:</b> Do đó độ tăng số mol khí luôn bằng đúng số mol butan đã tham gia crăckinh: <code>n(C₄H₁₀ pư) = n(Y) − n₀</code>, bất chấp tỉ lệ chia nhánh giữa 3 phản ứng!',
      '⚖️ <b>Bước 3/4:</b> Chọn <code>n₀ = 1.00 mol C₄H₁₀ (58.0 g)</code>; từ <code>M̄(Y) = 10.0 × 4.0 = 40.0 g/mol</code> và bảo toàn khối lượng suy ra <code>n(Y) = 58.0 ÷ 40.0 = 1.45 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Lượng butan đã phản ứng là <code>1.45 − 1.00 = 0.45 mol</code>, tương ứng hiệu suất crăckinh <b>H = 45%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['211-3'] = (el) => mount211(el, {
    mode: 'butane_cracking',
    stagePreset: [25, 30, 35, 60, 45],
    slider: { label: 'Kéo hiệu suất crăckinh nhiệt butan H (%):', min: 15, max: 75, step: 5, init: 25, win: 45 },
    winBadge: 'n(Y)/n₀ = 58 ÷ 40 = 1.45 ⇒ Hiệu suất H = 45%',
    finalReadout: 'Với chuẩn <code>1.00 mol C₄H₁₀</code>, tại <code>H = 45%</code> tổng mol khí nở lên <code>1.45 mol</code> cho <code>M̄ = 40.0 g/mol (d/He = 10.0)</code>.',
    banners: [
      'Bước 0: Kéo hiệu suất crăckinh H% để tỉ khối d(Y/He) chạm đúng mốc 10.0',
      'Bước 1: Nhận diện quy luật 1 phân tử C₄H₁₀ bẻ mạch luôn sinh 2 phân tử',
      'Bước 2: Thiết lập bất biến n(C₄H₁₀ pư) = n(Y) − n₀',
      'Bước 3: Từ M̄(Y) = 40.0 g/mol tính tỉ số nở mol n(Y)/n₀ = 1.45',
      'Bước 4: Chốt hiệu suất crăckinh butan H = 45%'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['211-4'] = {
    title: 'Đime Hóa Axetilen Thành Vinylaxetilen & Bẫy Hệ Số Thế Bạc Của Nối Ba Đầu Mạch',
    guide: 'Kéo thanh trượt hiệu suất đime hóa <code>2C₂H₂ ⟶ C₄H₄</code> để đối chiếu sự thay đổi tỉ lệ giữa hai kết tủa vàng <code>C₂Ag₂ (M = 240)</code> và <code>C₄H₃Ag (M = 159)</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dẫn <code>0.40 mol C₂H₂</code> qua xúc tác <code>CuCl/NH₄Cl</code> đime hóa thành vinylaxetilen (<code>H = 75.0%</code>), rồi sục toàn bộ hỗn hợp khí vào <code>AgNO₃/NH₃</code> dư.',
      '👣 <b>Bước 1/4:</b> Với hiệu suất <code>75.0%</code>, lượng axetilen đã đime hóa là <code>0.40 × 0.75 = 0.30 mol</code> và lượng axetilen còn dư là <code>0.40 − 0.30 = 0.10 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Theo phương trình <code>2CH≡CH ⟶ CH≡C−CH=CH₂</code>, số mol vinylaxetilen sinh ra bằng <code>0.30 ÷ 2 = 0.15 mol</code>.',
      '⚠️ <b>Bước 3/4:</b> Khắc phục bẫy cấu tạo: <code>HC≡CH</code> có 2 nguyên tử H đầu mạch tạo <code>0.10 mol C₂Ag₂ (24.00 g)</code>, còn <code>HC≡C−CH=CH₂</code> chỉ còn <b>1</b> H nối ba nên tạo <code>0.15 mol C₄H₃Ag (23.85 g)</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng khối lượng hai muối bạc kết tủa thu được <b>m = 24.00 + 23.85 = 47.85 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['211-4'] = (el) => mount211(el, {
    mode: 'acetylene_dimer',
    stagePreset: [50, 35, 60, 85, 75],
    slider: { label: 'Kéo hiệu suất đime hóa axetilen H (%):', min: 25, max: 90, step: 5, init: 50, win: 75 },
    winBadge: '24.00 g C₂Ag₂ + 23.85 g C₄H₃Ag = 47.85 g',
    finalReadout: 'Tại <code>H = 75%</code>, hỗn hợp tạo <code>0.10 mol C₂Ag₂ (24.00 g)</code> và <code>0.15 mol C₄H₃Ag (23.85 g)</code> → Tổng kết tủa <code>47.85 g</code>.',
    banners: [
      'Bước 0: Kéo hiệu suất đime hóa quan sát khối lượng hai kết tủa bạc thay đổi',
      'Bước 1: Tính 0.30 mol C₂H₂ phản ứng và 0.10 mol C₂H₂ còn dư ở H = 75%',
      'Bước 2: Chia đôi theo hệ số đime hóa được 0.15 mol vinylaxetilen C₄H₄',
      'Bước 3: Phân biệt C₂Ag₂ (thế 2 Ag, M=240) và C₄H₃Ag (thế 1 Ag, M=159)',
      'Bước 4: Cộng hai kết tủa chốt m = 47.85 g'
    ]
  });

  // --- TOPIC 212 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_212_etoh_gluco = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho toàn bộ <code>50.0 mL</code> dung dịch rượu etylic vào bình chứa kim loại <code>Na</code> lấy dư và thu toàn bộ khí <code>H₂</code> thoát ra vào xi-lanh đo khí.',
    '👣 <b>Bước 1/4:</b> Theo định nghĩa độ rượu <code>46°</code>, trong <code>50.0 mL</code> dung dịch có <code>V(C₂H₅OH) = 50.0 × 0.46 = 23.0 mL</code> và phần nước đi kèm là <code>V(H₂O) = 50.0 − 23.0 = 27.0 mL</code>.',
    '🔎 <b>Bước 2/4:</b> Đổi phần rượu nguyên chất sang số mol từ khối lượng riêng <code>D_r = 0.80 g/mL</code>: <code>n(C₂H₅OH) = (23.0 × 0.80) ÷ 46.0 = 18.4 ÷ 46.0 = 0.40 mol</code>.',
    '💧 <b>Bước 3/4:</b> Tránh bẫy quên dung môi nước! Phần nước nặng <code>27.0 × 1.00 = 27.0 g</code> tương ứng <code>n(H₂O) = 27.0 ÷ 18.0 = 1.50 mol</code> cũng phản ứng hết với <code>Na</code> dư!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Mỗi phân tử rượu và nước đều nhường 1 H linh động nên <b>n(H₂) = ½ × (0.40 + 1.50) = 0.20 + 0.75 = 0.95 mol</b>!'
  ];
  window.VIZ_REGISTRY.chem_212_etoh_gluco = (el) => mount212(el, {
    mode: 'alcohol_na',
    stagePreset: [70, 60, 36, 54, 46],
    slider: { label: 'Chỉnh độ rượu của 50.0 mL dung dịch đem thử (°):', min: 20, max: 90, step: 2, init: 70, win: 46 },
    winBadge: '0.20 mol H₂ (rượu) + 0.75 mol H₂ (nước) = 0.95 mol',
    finalReadout: 'Trong <code>50 mL rượu 46°</code> có <code>0.40 mol C₂H₅OH</code> và <code>1.50 mol H₂O</code>, tác dụng <code>Na</code> dư sinh <code>0.20 + 0.75 = 0.95 mol H₂</code>.',
    banners: [
      'Bước 0: Kéo độ rượu quan sát nước đi kèm sinh nhiều H₂ hơn cả ancol!',
      'Bước 1: Tách 50.0 mL rượu 46° thành 23.0 mL C₂H₅OH và 27.0 mL H₂O',
      'Bước 2: Nhân D_r = 0.80 g/mL tính được n(C₂H₅OH) = 0.40 mol',
      'Bước 3: Nhân D_n = 1.00 g/mL tính được n(H₂O) = 1.50 mol',
      'Bước 4: Cộng hai nguồn sinh khí chốt Σn(H₂) = 0.95 mol'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['212-2'] = {
    title: 'Dây Chuyền Thủy Phân – Lên Men 16.2 kg Sắn Khô Sản Xuất Cồn Y Tế Sát Khuẩn 69°',
    guide: 'Kéo thanh trượt hiệu suất lên men rượu <code>H₂%</code> để theo dõi dòng chuyển hóa từ mắt xích tinh bột qua glucozơ, etanol khan rồi pha thành cồn sát khuẩn <code>69°</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nạp <code>16.2 kg</code> sắn lát khô (chứa <code>80.0%</code> tinh bột) vào dây chuyền thủy phân (<code>H₁ = 75.0%</code>) nối tiếp bồn lên men rượu và bồn pha cồn <code>69°</code>.',
      '👣 <b>Bước 1/4:</b> Tính số mol mắt xích tinh bột <code>(C₆H₁₀O₅)ₙ</code> (<code>M = 162 g/mol</code>): <code>m(tinh bột) = 16.2 × 0.80 = 12.96 kg ⇒ n(mắt xích) = 12 960 ÷ 162 = 80.0 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Qua công đoạn thủy phân (<code>H₁ = 75.0%</code>) tạo <code>60.0 mol</code> glucozơ; tiếp tục lên men <code>C₆H₁₂O₆ ⟶ 2C₂H₅OH + 2CO₂↑</code> (<code>H₂ = 80.0%</code>) thu được <code>60.0 × 2 × 0.80 = 96.0 mol EtOH</code>.',
      '⚗️ <b>Bước 3/4:</b> Quy đổi <code>96.0 mol C₂H₅OH</code> sang thể tích rượu nguyên chất: <code>m = 96.0 × 46.0 = 4416 g = 4.416 kg ⇒ V(EtOH) = 4.416 ÷ 0.80 = 5.52 L</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đem pha loãng <code>5.52 L</code> rượu khan thành cồn <code>69°</code> thu được thể tích <b>V = 5.52 × 100 ÷ 69 = 8.0 L</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['212-2'] = (el) => mount212(el, {
    mode: 'cassava_bioprocess',
    stagePreset: [50, 60, 70, 90, 80],
    slider: { label: 'Kéo hiệu suất công đoạn lên men rượu H₂ (%):', min: 40, max: 95, step: 5, init: 50, win: 80 },
    winBadge: '96 mol EtOH = 5.52 L rượu khan ⇒ 8.0 L cồn 69°',
    finalReadout: 'Tại <code>H₁ = 75%, H₂ = 80%</code>, dây chuyền tạo <code>96.0 mol EtOH (5.52 L)</code> pha được đúng <code>8.0 L cồn sát khuẩn 69°</code>.',
    banners: [
      'Bước 0: Kéo hiệu suất lên men H₂% theo dõi sản lượng bồn cồn y tế 69°',
      'Bước 1: Đổi 12.96 kg tinh bột nguyên chất thành 80.0 mol mắt xích C₆H₁₀O₅',
      'Bước 2: Nhân hệ số 2 và hiệu suất hai chặng được 96.0 mol C₂H₅OH',
      'Bước 3: Chia khối lượng riêng D = 0.80 kg/L được 5.52 L rượu nguyên chất',
      'Bước 4: Chia độ cồn 0.69 chốt thể tích cồn 69° = 8.0 L'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['212-3'] = {
    title: 'Thủy Phân Không Hoàn Toàn Saccarozơ & Hệ Số Bốn Bạc (4Ag) Trong Phản Ứng Tollens',
    guide: 'Kéo thanh trượt hiệu suất thủy phân đường saccarozơ <code>H%</code> để quan sát sự nhân đôi lượng kết tủa bạc từ cả hai nhánh glucozơ và fructozơ trong môi trường <code>NH₃</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đun <code>34.2 g</code> saccarozơ (<code>M = 342.0</code>) với axit loãng đạt hiệu suất thủy phân <code>H</code>, trung hòa axit rồi tráng gương với lượng dư <code>AgNO₃/NH₃</code>.',
      '👣 <b>Bước 1/4:</b> Đổi lượng đường ban đầu sang số mol: <code>n₀(C₁₂H₂₂O₁₁) = 34.2 ÷ 342.0 = 0.100 mol</code>; phần saccarozơ chưa thủy phân không có nhóm <code>−CHO</code> mở vòng nên không tráng bạc.',
      '🔎 <b>Bước 2/4:</b> Với hiệu suất <code>H = 75.0%</code>, có <code>0.075 mol</code> saccarozơ thủy phân sinh ra đồng thời <code>0.075 mol</code> glucozơ và <code>0.075 mol</code> fructozơ.',
      '🪞 <b>Bước 3/4:</b> Trong môi trường kiềm <code>NH₃</code>, fructozơ chuyển hóa thuận nghịch thành glucozơ nên cũng tráng bạc cho <code>2 Ag</code> y hệt glucozơ ⇒ Tổng <code>n(Ag) = 2×0.075 + 2×0.075 = 0.300 mol</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng kết tủa bạc bám trên thành ống nghiệm bằng <b>0.300 × 108.0 = 32.4 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['212-3'] = (el) => mount212(el, {
    mode: 'sucrose_tollens',
    stagePreset: [50, 40, 60, 85, 75],
    slider: { label: 'Kéo hiệu suất thủy phân đường saccarozơ H (%):', min: 25, max: 95, step: 5, init: 50, win: 75 },
    winBadge: '0.075 mol Sac pư × 4 Ag × 108 = 32.4 g Ag',
    finalReadout: 'Tại <code>H = 75%</code>, <code>0.075 mol Glu + 0.075 mol Fruc</code> tráng gương tạo <code>0.300 mol Ag = 32.4 g</code>.',
    banners: [
      'Bước 0: Kéo hiệu suất thủy phân quan sát độ dày lớp bạc tráng gương',
      'Bước 1: Tính số mol saccarozơ ban đầu n₀ = 34.2 ÷ 342 = 0.100 mol',
      'Bước 2: Ở H = 75% thu được 0.075 mol glucozơ và 0.075 mol fructozơ',
      'Bước 3: Áp dụng quy tắc cả Glu và Fruc đều cho 2Ag ⇒ n(Ag) = 0.300 mol',
      'Bước 4: Nhân M(Ag) = 108.0 chốt khối lượng bạc = 32.4 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['212-4'] = {
    title: 'Đồ Thị Thương Số Phản Ứng Q(H) Cắt Hằng Số Cân Bằng Kc = 4.00 Trong Đun Hồi Lưu Este Hóa',
    guide: 'Kéo thanh trượt hiệu suất chuyển hóa <code>H%</code> để di chuyển điểm trạng thái trên đường cong thương số phản ứng <code>Q</code> cho tới khi cắt đúng đường ngang cân bằng <code>K<sub>c</sub> = 4.00</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đun hồi lưu <code>1.00 mol CH₃COOH</code> với <code>1.60 mol C₂H₅OH</code> (xúc tác <code>H₂SO₄</code> đặc) cho đến khi hệ đạt trạng thái cân bằng có <code>K<sub>c</sub> = 4.00</code>.',
      '👣 <b>Bước 1/4:</b> So sánh tỉ lệ đầu <code>1.00 &lt; 1.60</code> ⇒ hiệu suất phản ứng <code>H%</code> phải tính theo chất thiếu là axit axetic; gọi <code>x (0 &lt; x &lt; 1)</code> là số mol axit đã este hóa tại cân bằng.',
      '🔎 <b>Bước 2/4:</b> Lập bảng số mol tại cân bằng: <code>n(Axit) = 1.00 − x</code>, <code>n(Ancol) = 1.60 − x</code>, <code>n(Este) = x</code> và <code>n(H₂O) = x</code> (thể tích <code>V</code> tự triệt tiêu ở hai vế).',
      '📐 <b>Bước 3/4:</b> Thay vào biểu thức hằng số cân bằng: <code>K<sub>c</sub> = x² ÷ [(1.00 − x)(1.60 − x)] = 4.00 ⇒ 4(1.60 − 2.60x + x²) = x² ⇒ 3x² − 10.4x + 6.4 = 0</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải phương trình bậc hai loại nghiệm <code>x = 8/3 &gt; 1</code>, nhận nghiệm vật lý <code>x = 0.80 mol</code> ứng với hiệu suất <b>H = 80%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['212-4'] = (el) => mount212(el, {
    mode: 'ester_kc',
    stagePreset: [50, 35, 65, 85, 80],
    slider: { label: 'Kéo hiệu suất este hóa tính theo axit H (%):', min: 20, max: 90, step: 5, init: 50, win: 80 },
    winBadge: 'Q = 0.80² ÷ (0.20 × 0.80) = 4.00 = Kc ⇒ H = 80%',
    finalReadout: 'Tại <code>x = 0.80 mol (H = 80%)</code>, hệ gồm <code>0.20 Axit, 0.80 Ancol, 0.80 Este, 0.80 H₂O</code> khớp <code>K<sub>c</sub> = 4.00</code>.',
    banners: [
      'Bước 0: Kéo hiệu suất H% tìm giao điểm giữa đường cong Q(H) và đường Kc = 4.00',
      'Bước 1: Xác định hiệu suất tính theo chất thiếu CH₃COOH (1.00 mol)',
      'Bước 2: Biểu diễn số mol 4 cấu tử cân bằng theo ẩn x',
      'Bước 3: Đưa Kc = 4.00 về phương trình bậc hai 3x² − 10.4x + 6.4 = 0',
      'Bước 4: Chọn nghiệm hợp lý x = 0.80 mol chốt hiệu suất H = 80%'
    ]
  });

  // --- TOPIC 213 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_213_gas_purify = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đun <code>21.75 g MnO₂</code> với <code>HCl</code> đặc dư (<code>H = 80.0%</code>); luồng khí thô lẫn <code>0.040 mol HCl</code> và <code>0.080 mol H₂O</code> đi qua bình (1) <code>NaCl</code> bão hòa, bình (2) <code>H₂SO₄</code> đặc rồi vào bình (3) <code>NaOH</code>.',
    '👣 <b>Bước 1/4:</b> Tính lượng khí clo sinh ra từ bình cầu: <code>n(MnO₂) = 21.75 ÷ 87.0 = 0.250 mol ⇒ n(Cl₂) = 0.250 × 80.0% = 0.200 mol</code>.',
    '🔎 <b>Bước 2/4:</b> Phân tích chốt chặn tạp chất: bình (1) chứa <code>NaCl</code> bão hòa giữ lại toàn bộ <code>0.040 mol</code> khí <code>HCl</code> bay hơi (tránh bẫy cộng nhầm <code>HCl</code> vào bình kiềm số 3!).',
    '💧 <b>Bước 3/4:</b> Bình (2) chứa <code>H₂SO₄</code> đặc hút sạch <code>0.080 mol</code> hơi nước, nên luồng khí đi vào bình (3) chỉ còn duy nhất <code>0.200 mol Cl₂</code> khô tinh khiết.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Theo phương trình tạo nước Javen <code>Cl₂ + 2NaOH ⟶ NaCl + NaClO + H₂O</code>, số mol kiềm phản ứng ở bình (3) là <b>2 × 0.200 = 0.40 mol</b>!'
  ];
  window.VIZ_REGISTRY.chem_213_gas_purify = (el) => mount213(el, {
    mode: 'cl2_train',
    stagePreset: [0.20, 0.25, 0.30, 0.45, 0.40],
    slider: { label: 'Kéo số mol NaOH nạp vào bình hấp thụ (3) (mol):', min: 0.15, max: 0.50, step: 0.05, init: 0.20, win: 0.40 },
    winBadge: '0.040 HCl đã bị giữ ở bình 1 ⇒ Bình 3 dùng 0.40 mol NaOH',
    finalReadout: 'Chỉ <code>0.200 mol Cl₂</code> tinh khiết tới được bình (3) nên lượng <code>NaOH</code> tham gia phản ứng đúng bằng <code>0.40 mol</code>.',
    banners: [
      'Bước 0: Kéo lượng NaOH ở bình (3) để khử vừa hết luồng khí Cl₂ đi sang',
      'Bước 1: Đổi 21.75 g MnO₂ (H = 80%) được 0.200 mol khí Cl₂ sinh ra',
      'Bước 2: Loại bỏ bẫy 0.040 mol HCl vì đã bị bình (1) NaCl bão hòa giữ sạch',
      'Bước 3: Bình (2) H₂SO₄ đặc hút sạch ẩm, đưa 0.200 mol Cl₂ khô sang bình (3)',
      'Bước 4: Nhân hệ số 2 của phản ứng Javen chốt n(NaOH) = 0.40 mol'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['213-2'] = {
    title: 'Đối Chiếu Làm Khô Khí Amoniac Ẩm (0.30 mol NH₃ + 0.10 mol H₂O) Qua CaO Và H₂SO₄ Đặc',
    guide: 'Kéo thanh trượt tiến độ dẫn mẫu khí <code>NH₃</code> ẩm vào hai nhánh thí nghiệm song song để thấy sự khác biệt giữa chất làm khô kiềm tính <code>CaO</code> và chất làm khô axit <code>H₂SO₄</code> đặc.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dẫn hai mẫu khí amoniac ẩm giống hệt nhau (mỗi mẫu gồm <code>0.30 mol NH₃</code> và <code>0.10 mol H₂O</code>) lần lượt qua ống <code>A (CaO)</code> và bình <code>B (H₂SO₄ đặc)</code>.',
      '👣 <b>Bước 1/4:</b> Ở ống <code>A</code>, vôi sống <code>CaO</code> có tính bazơ nên chỉ tác dụng với hơi nước (<code>CaO + H₂O ⟶ Ca(OH)₂</code>), cho toàn bộ <code>0.30 mol NH₃</code> khô thoát ra hoàn toàn.',
      '🔎 <b>Bước 2/4:</b> Do đó độ tăng khối lượng của ống <code>A</code> chỉ bằng khối lượng hơi nước bị giữ lại: <code>Δm_A = m(H₂O) = 0.10 × 18.0 = 1.80 g</code>.',
      '⚠️ <b>Bước 3/4:</b> Ở bình <code>B</code>, <code>H₂SO₄</code> đặc vừa hút sạch hơi nước vừa trung hòa toàn bộ khí mang tính bazơ <code>NH₃</code> tạo muối <code>(NH₄)₂SO₄</code> ⇒ <code>Δm_B = m(H₂O) + m(NH₃) = 1.80 + 0.30×17.0 = 6.90 g</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hiệu số khối lượng tăng giữa hai bình đúng bằng phần khí <code>NH₃</code> bị giữ lại ở bình B: <b>Δm_B − Δm_A = 6.90 − 1.80 = 5.10 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['213-2'] = (el) => mount213(el, {
    mode: 'nh3_drying',
    stagePreset: [20, 40, 60, 80, 100],
    slider: { label: 'Kéo tiến độ dẫn mẫu khí NH₃ ẩm vào 2 nhánh (%):', min: 20, max: 100, step: 20, init: 20, win: 100 },
    winBadge: 'Δm_B (6.90 g) − Δm_A (1.80 g) = 5.10 g',
    finalReadout: 'Ống <code>CaO</code> chỉ tăng <code>1.80 g (H₂O)</code>, còn bình <code>H₂SO₄ đặc</code> tăng <code>6.90 g (H₂O + NH₃)</code> → Chênh lệch <code>5.10 g</code>.',
    banners: [
      'Bước 0: Kéo tiến độ bơm khí quan sát bình B nuốt mất toàn bộ khí NH₃!',
      'Bước 1: Phân tích ống A (CaO kiềm) chỉ giữ ẩm và nhả khí NH₃ khô',
      'Bước 2: Tính độ tăng ống A bằng m(H₂O) = 0.10 × 18.0 = 1.80 g',
      'Bước 3: Tính độ tăng bình B giữ cả H₂O lẫn 0.30 mol NH₃ bằng 6.90 g',
      'Bước 4: Trừ hai độ tăng chốt Δm_B − Δm_A = 5.10 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['213-3'] = {
    title: 'Sơ Đồ Tách Riêng Ba Oxit Trong 32.2 g Quặng Bôxit Đỏ (SiO₂ – Fe₂O₃ – Al₂O₃)',
    guide: 'Kéo thanh trượt giả thiết số mol <code>Al₂O₃</code> trong mẫu quặng để khớp tổng khối lượng <code>32.20 g</code> ban đầu và theo dõi lượng kết tủa keo <code>Al(OH)₃</code> ở nhánh sục <code>CO₂</code> dư.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Xử lý <code>32.2 g</code> hỗn hợp ba oxit <code>(Fe₂O₃, Al₂O₃, SiO₂)</code> tuần tự qua 3 bước: hòa tan bằng <code>HCl</code> dư, kiềm hóa bằng <code>NaOH</code> đặc dư rồi sục khí <code>CO₂</code> dư.',
      '👣 <b>Bước 1/4:</b> Ở bước (1) dùng <code>HCl</code> dư, oxit axit <code>SiO₂</code> không tan được lọc riêng cân nặng <code>6.0 g</code>; hai oxit còn lại tan thành muối <code>FeCl₃</code> và <code>AlCl₃</code>.',
      '🔎 <b>Bước 2/4:</b> Ở bước (2) thêm <code>NaOH</code> đặc dư, sắt kết tủa hết dạng <code>Fe(OH)₃</code> đem nung tái tạo được <code>16.0 g Fe₂O₃</code>, còn nhôm tan vào nước lọc dưới dạng phức <code>Na[Al(OH)₄]</code>.',
      '⚖️ <b>Bước 3/4:</b> Bảo toàn khối lượng mẫu đầu cho <code>m(Al₂O₃) = 32.2 − 6.0 − 16.0 = 10.2 g ⇒ n(Al₂O₃) = 10.2 ÷ 102.0 = 0.10 mol</code>; sục <code>CO₂</code> dư tái kết tủa hoàn toàn nhôm mà không hòa tan lại!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bảo toàn nguyên tố nhôm <code>n(Al(OH)₃) = 2·n(Al₂O₃) = 0.20 mol</code>, suy ra khối lượng kết tủa khô là <b>0.20 × 78.0 = 15.6 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['213-3'] = (el) => mount213(el, {
    mode: 'bauxite_flow',
    stagePreset: [0.06, 0.08, 0.12, 0.14, 0.10],
    slider: { label: 'Thử số mol Al₂O₃ trong mẫu bôxit n(Al₂O₃) (mol):', min: 0.04, max: 0.14, step: 0.02, init: 0.06, win: 0.10 },
    winBadge: '0.10 mol Al₂O₃ → 0.20 mol Al(OH)₃ = 15.6 g',
    finalReadout: 'Mẫu chứa <code>6.0 g SiO₂, 16.0 g Fe₂O₃</code> và <code>10.2 g Al₂O₃ (0.10 mol)</code> → Thu đúng <code>0.20 × 78.0 = 15.6 g Al(OH)₃</code>.',
    banners: [
      'Bước 0: Kéo số mol Al₂O₃ để tổng khối lượng 3 nhánh khớp đúng 32.20 g',
      'Bước 1: Ghi nhận nhánh (1) không tan trong HCl là 6.0 g SiO₂',
      'Bước 2: Ghi nhận nhánh (2) kết tủa kiềm đem nung cho 16.0 g Fe₂O₃',
      'Bước 3: Trừ tổng mẫu được 10.2 g Al₂O₃ = 0.10 mol',
      'Bước 4: Bảo toàn Al qua bước sục CO₂ dư chốt m(Al(OH)₃) = 15.6 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['213-4'] = {
    title: 'Tinh Chế Nước Muối NaCl Thô & Quy Tắc Bắt Buộc Nhỏ BaCl₂ Trước Na₂CO₃',
    guide: 'Kéo thanh trượt số mol <code>Na₂CO₃</code> thêm ở bước (3) để thấy vì sao phải dùng tới <code>0.045 mol CO₃²⁻</code> nhằm kết tủa hết cả <code>Ca²⁺</code> ban đầu lẫn phần <code>Ba²⁺</code> còn dư từ bước (2).',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tinh chế dung dịch <code>NaCl</code> lẫn <code>0.020 mol MgCl₂</code>, <code>0.030 mol CaCl₂</code> và <code>0.025 mol Na₂SO₄</code> bằng chuỗi thuốc thử: (1) <code>NaOH</code> dư, (2) <code>0.040 mol BaCl₂</code>, (3) <code>Na₂CO₃</code> dư.',
      '👣 <b>Bước 1/4:</b> Bước (1) thêm <code>NaOH</code> dư tách sạch magie dưới dạng kết tủa <code>Mg(OH)₂↓</code> (<code>M = 58.0</code>): <code>m₁ = 0.020 × 58.0 = 1.160 g</code>.',
      '🔎 <b>Bước 2/4:</b> Bước (2) thêm <code>0.040 mol BaCl₂</code> tách sạch <code>0.025 mol SO₄²⁻</code> thành <code>BaSO₄↓</code> (<code>m₂ = 0.025 × 233.0 = 5.825 g</code>), đồng thời để lại <code>0.040 − 0.025 = 0.015 mol Ba²⁺</code> dư trong dung dịch!',
      '⚠️ <b>Bước 3/4:</b> Nhờ cho <code>Na₂CO₃</code> sau <code>BaCl₂</code>, ion <code>CO₃²⁻</code> khóa trọn cả hai tạp chất: <code>0.030 mol CaCO₃↓ (3.000 g)</code> và <code>0.015 mol BaCO₃↓ (0.015 × 197.0 = 2.955 g)</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng đủ bốn chất kết tủa trên phễu lọc thu được <b>1.160 + 5.825 + 3.000 + 2.955 = 12.94 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['213-4'] = (el) => mount213(el, {
    mode: 'brine_purify',
    stagePreset: [0.015, 0.025, 0.030, 0.040, 0.045],
    slider: { label: 'Kéo lượng Na₂CO₃ thêm ở bước (3) (mol):', min: 0.015, max: 0.055, step: 0.005, init: 0.015, win: 0.045 },
    winBadge: '1.160 + 5.825 + 3.000 + 2.955 = 12.94 g kết tủa',
    finalReadout: 'Bốn kết tủa gồm <code>Mg(OH)₂ (1.16 g)</code>, <code>BaSO₄ (5.825 g)</code>, <code>CaCO₃ (3.00 g)</code> và <code>BaCO₃ (2.955 g)</code> có tổng khối lượng <code>12.94 g</code>.',
    banners: [
      'Bước 0: Kéo lượng Na₂CO₃ bước (3) để loại hết cả Ca²⁺ lẫn Ba²⁺ còn dư',
      'Bước 1: Tính kết tủa bước (1) m(Mg(OH)₂) = 0.020 × 58.0 = 1.160 g',
      'Bước 2: Tính m(BaSO₄) = 5.825 g và phát hiện 0.015 mol Ba²⁺ dư ở bước (2)',
      'Bước 3: Kết tủa đồng thời 3.000 g CaCO₃ và 2.955 g BaCO₃ ở bước (3)',
      'Bước 4: Cộng bốn kết tủa khô chốt tổng khối lượng = 12.94 g'
    ]
  });

  // --- TOPIC 214 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_214_h3po4_nitrate = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Rót dung dịch <code>NaOH</code> vào bình chứa cố định <code>0.20 mol H₃PO₄</code> (<code>100 mL × 2.00 M</code>) và quan sát kim tỉ số <code>T = n(OH⁻) ÷ n(H₃PO₄)</code> trượt qua 3 mốc nguyên <code>1, 2, 3</code>.',
    '👣 <b>Bước 1/4:</b> Đổi các dữ kiện thể tích và nồng độ đề bài ra số mol: <code>n(NaOH) = 0.250 × 1.40 = 0.35 mol</code> và <code>n(H₃PO₄) = 0.100 × 2.00 = 0.20 mol</code>.',
    '🔎 <b>Bước 2/4:</b> Lập tỉ số <code>T = 0.35 ÷ 0.20 = 1.75</code>; vì <code>1 &lt; 1.75 &lt; 2</code> nên phản ứng sinh ra đúng hai muối nằm kẹp hai đầu khoảng này là <code>NaH₂PO₄ (x mol)</code> và <code>Na₂HPO₄ (y mol)</code>.',
    '⚖️ <b>Bước 3/4:</b> Giải hệ bảo toàn <code>P</code> (<code>x + y = 0.20</code>) và bảo toàn <code>Na</code> (<code>x + 2y = 0.35</code>) tìm ngay <code>y = 0.15 mol Na₂HPO₄ (M = 142)</code> và <code>x = 0.05 mol NaH₂PO₄ (M = 120)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng khối lượng hỗn hợp hai muối khan thu được bằng <b>0.05 × 120.0 + 0.15 × 142.0 = 6.00 + 21.30 = 27.30 g</b>!'
  ];
  window.VIZ_REGISTRY.chem_214_h3po4_nitrate = (el) => mount214(el, {
    mode: 'h3po4_t_scale',
    stagePreset: [0.25, 0.20, 0.40, 0.30, 0.35],
    slider: { label: 'Kéo số mol NaOH rót vào 0.20 mol H₃PO₄ (mol):', min: 0.10, max: 0.60, step: 0.05, init: 0.25, win: 0.35 },
    winBadge: 'T = 1.75 ⇒ 0.05 NaH₂PO₄ + 0.15 Na₂HPO₄ = 27.30 g',
    finalReadout: 'Tại <code>T = 1.75</code>, dung dịch chứa <code>0.05 mol NaH₂PO₄ (6.00 g)</code> và <code>0.15 mol Na₂HPO₄ (21.30 g)</code> → Tổng <code>27.30 g</code>.',
    banners: [
      'Bước 0: Trượt số mol NaOH để khám phá 3 mốc chuyển muối trên thang T',
      'Bước 1: Tính số mol đề cho n(NaOH) = 0.35 mol và n(H₃PO₄) = 0.20 mol',
      'Bước 2: Định vị T = 1.75 ∈ (1; 2) tạo cặp muối NaH₂PO₄ và Na₂HPO₄',
      'Bước 3: Giải hệ bảo toàn P và Na được x = 0.05 mol, y = 0.15 mol',
      'Bước 4: Chốt tổng khối lượng hai muối khan = 27.30 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['214-2'] = {
    title: 'Bẫy Hệ Số Hai Của P₂O₅ & Vùng Kiềm Dư (T > 3) Khi Hòa Tan Vào Hỗn Hợp NaOH + KOH',
    guide: 'Kéo thanh trượt số mol <code>P₂O₅</code> hòa tan vào hỗn hợp cố định <code>(0.40 mol NaOH + 0.30 mol KOH)</code> để kiểm chứng quy đổi hệ số 2 nguyên tử <code>P</code> và định luật bảo toàn khối lượng.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hòa tan điphotpho pentaoxit <code>P₂O₅</code> (<code>M = 142.0</code>) vào dung dịch chứa đồng thời <code>0.40 mol NaOH</code> và <code>0.30 mol KOH</code> rồi cô cạn hoàn toàn lấy rắn khan.',
      '👣 <b>Bước 1/4:</b> Tránh bẫy quên hệ số 2 của nguyên tố photpho: <code>14.2 g P₂O₅ = 0.10 mol P₂O₅</code> khi hợp nước tương đương với <code>2 × 0.10 = 0.20 mol H₃PO₄</code>!',
      '🔎 <b>Bước 2/4:</b> Tổng số mol ion hiđroxit là <code>n(OH⁻) = 0.40 + 0.30 = 0.70 mol ⇒ T = 0.70 ÷ 0.20 = 3.50 &gt; 3</code>, chứng tỏ phản ứng tạo muối trung hòa <code>PO₄³⁻</code> và còn kiềm dư!',
      '⚖️ <b>Bước 3/4:</b> Viết gộp trực tiếp với oxit: <code>P₂O₅ + 6OH⁻ ⟶ 2PO₄³⁻ + 3H₂O</code>; toàn bộ <code>0.10 mol P₂O₅</code> phản ứng hết sinh ra đúng <code>3 × 0.10 = 0.30 mol H₂O</code> bay hơi khi cô cạn.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bảo toàn khối lượng <code>m(rắn) = m(P₂O₅) + m(NaOH) + m(KOH) − m(H₂O) = 14.2 + 16.0 + 16.8 − 5.4</code> chốt <b>41.60 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['214-2'] = (el) => mount214(el, {
    mode: 'p2o5_alkali',
    stagePreset: [0.150, 0.175, 0.125, 0.075, 0.100],
    slider: { label: 'Thử số mol P₂O₅ hòa vào dung dịch kiềm (mol):', min: 0.050, max: 0.200, step: 0.025, init: 0.150, win: 0.100 },
    winBadge: 'T = 3.50 > 3 ⇒ m(rắn) = 14.2 + 32.8 − 5.4 = 41.60 g',
    finalReadout: 'Tại <code>0.100 mol P₂O₅ (14.2 g)</code>, <code>T = 3.50 &gt; 3</code>, tách <code>0.30 mol H₂O (5.4 g)</code> để lại <code>41.60 g</code> rắn khan.',
    banners: [
      'Bước 0: Kéo lượng P₂O₅ theo dõi sự chuyển vùng T và khối lượng rắn cô cạn',
      'Bước 1: Nhân đôi số mol P₂O₅ (0.10 mol) thành 0.20 mol H₃PO₄ tương đương',
      'Bước 2: Tính T = 0.70 ÷ 0.20 = 3.50 > 3 xác nhận kiềm dư 0.10 mol OH⁻',
      'Bước 3: Từ P₂O₅ + 6OH⁻ → 2PO₄³⁻ + 3H₂O suy ra n(H₂O tách) = 0.30 mol',
      'Bước 4: Bảo toàn khối lượng chốt m(rắn khan) = 41.60 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['214-3'] = {
    title: 'Phản Ứng Trao Đổi Ion Kép & Hai Chất Giới Hạn Khác Nhau Giữa Ba(HCO₃)₂ Và NaHSO₄',
    guide: 'Kéo thanh trượt số mol muối axit <code>NaHSO₄</code> trong <code>200.0 g</code> dung dịch thứ hai để thấy hai phản ứng ion độc lập bị giới hạn bởi hai ion thiếu khác nhau.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trộn <code>200.0 g</code> dung dịch chứa <code>0.15 mol Ba(HCO₃)₂</code> với <code>200.0 g</code> dung dịch <code>NaHSO₄</code>, khuấy thoát hết khí <code>CO₂↑</code> và lọc bỏ kết tủa trắng <code>BaSO₄↓</code>.',
      '👣 <b>Bước 1/4:</b> Tách thành phần ion trước phản ứng (với <code>0.20 mol NaHSO₄</code>): hệ có <code>0.15 mol Ba²⁺</code>, <code>0.30 mol HCO₃⁻</code>, <code>0.20 mol Na⁺</code>, <code>0.20 mol H⁺</code> (<code>HSO₄⁻</code> điện li mạnh) và <code>0.20 mol SO₄²⁻</code>.',
      '🔎 <b>Bước 2/4:</b> Cặp kết tủa <code>Ba²⁺ + SO₄²⁻ ⟶ BaSO₄↓</code>: so sánh <code>0.15 &lt; 0.20</code> nên <code>Ba²⁺</code> hết ⇒ <code>n(BaSO₄) = 0.15 mol</code>, nặng <code>0.15 × 233.0 = 34.95 g</code>.',
      '💨 <b>Bước 3/4:</b> Cặp thoát khí <code>HCO₃⁻ + H⁺ ⟶ CO₂↑ + H₂O</code>: so sánh <code>0.30 &gt; 0.20</code> nên lần này <code>H⁺</code> mới là chất hết! ⇒ <code>n(CO₂) = 0.20 mol</code>, nặng <code>0.20 × 44.0 = 8.80 g</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trừ cả hai phần tách khỏi pha lỏng: <b>m(nước lọc) = 200.0 + 200.0 − 34.95 − 8.80 = 356.25 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['214-3'] = (el) => mount214(el, {
    mode: 'dual_acid_salt',
    stagePreset: [0.10, 0.15, 0.25, 0.30, 0.20],
    slider: { label: 'Kéo số mol NaHSO₄ trong 200 g dung dịch thứ hai (mol):', min: 0.10, max: 0.35, step: 0.05, init: 0.10, win: 0.20 },
    winBadge: '400.0 − 34.95 g BaSO₄ − 8.80 g CO₂ = 356.25 g',
    finalReadout: 'Tại <code>0.20 mol NaHSO₄</code>, tách <code>34.95 g BaSO₄↓</code> và <code>8.80 g CO₂↑</code> khỏi <code>400.0 g</code> hỗn hợp → Nước lọc nặng <code>356.25 g</code>.',
    banners: [
      'Bước 0: Kéo số mol NaHSO₄ quan sát đồng thời BaSO₄ lắng và CO₂ sủi bọt',
      'Bước 1: Phân li hoàn toàn các ion Ba²⁺, HCO₃⁻, H⁺ và SO₄²⁻ trong cốc',
      'Bước 2: Tính kết tủa theo ion thiếu Ba²⁺ được 0.15 mol BaSO₄ = 34.95 g',
      'Bước 3: Tính khí bay ra theo ion thiếu H⁺ được 0.20 mol CO₂ = 8.80 g',
      'Bước 4: Lấy 400.0 g trừ kết tủa và khí chốt m(nước lọc) = 356.25 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['214-4'] = {
    title: 'Nhiệt Phân Không Hoàn Toàn Cu(NO₃)₂ & Hấp Thụ Tỉ Lệ Vàng (4NO₂ + O₂) Vào 5.00 L Nước',
    guide: 'Kéo thanh trượt phần trăm <code>Cu(NO₃)₂</code> đã nhiệt phân để khớp khối lượng chất rắn còn lại <code>16.10 g</code> và đọc giá trị <code>pH</code> trên điện cực nhúng trong bình <code>5.00 L</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nung <code>18.8 g Cu(NO₃)₂</code> khan (<code>M = 188.0</code>) một thời gian rồi dẫn toàn bộ hỗn hợp khí nâu đỏ <code>(NO₂ + O₂)</code> hấp thụ hết vào nước tạo <code>5.00 L</code> dung dịch.',
      '👣 <b>Bước 1/4:</b> Xét phương trình nhiệt phân <code>Cu(NO₃)₂(r) ⟶ CuO(r) + 2NO₂↑ + ½O₂↑</code>: cứ <code>1 mol</code> muối phân hủy thì khối lượng rắn giảm <code>ΔM = 188.0 − 80.0 = 108.0 g</code>.',
      '🔎 <b>Bước 2/4:</b> Từ độ giảm khối lượng rắn thực tế <code>Δm = 18.8 − 16.1 = 2.7 g</code>, tính ngay số mol muối đã nhiệt phân mà không cần tìm phần muối dư: <code>n(pư) = 2.7 ÷ 108.0 = 0.025 mol</code>!',
      '⚗️ <b>Bước 3/4:</b> Hỗn hợp khí gồm <code>0.050 mol NO₂</code> và <code>0.0125 mol O₂</code> có đúng tỉ lệ vàng <code>4 : 1</code> nên hợp nước vừa khít (<code>4NO₂ + O₂ + 2H₂O ⟶ 4HNO₃</code>) sinh ra <code>0.050 mol HNO₃</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Trong <code>5.00 L</code> dung dịch, <code>[H⁺] = 0.050 ÷ 5.00 = 0.010 M = 10⁻² M</code> nên giá trị <b>pH = 2.0</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['214-4'] = (el) => mount214(el, {
    mode: 'cuno3_pyrolysis_ph',
    stagePreset: [75, 60, 45, 15, 25],
    slider: { label: 'Kéo phần trăm Cu(NO₃)₂ đã bị nhiệt phân H (%):', min: 15, max: 75, step: 5, init: 75, win: 25 },
    winBadge: 'Δm = 2.7 g ⇒ n(HNO₃) = 0.050 mol / 5.00 L ⇒ pH = 2.0',
    finalReadout: 'Tại <code>H = 25% (0.025 mol pư)</code>, rắn còn <code>16.10 g</code>, tạo <code>0.050 mol HNO₃</code> trong <code>5.00 L</code> (<code>[H⁺] = 0.010 M</code>) → <code>pH = 2.0</code>.',
    banners: [
      'Bước 0: Kéo mức độ nhiệt phân cho tới khi khối lượng rắn còn đúng 16.10 g',
      'Bước 1: Áp dụng tăng giảm khối lượng rắn ΔM = 188 − 80 = 108 g/mol',
      'Bước 2: Từ Δm = 2.7 g suy ra n(Cu(NO₃)₂ pư) = 2.7 ÷ 108 = 0.025 mol',
      'Bước 3: Nhận diện tỉ lệ vàng 0.050 NO₂ : 0.0125 O₂ tạo 0.050 mol HNO₃',
      'Bước 4: Chia thể tích 5.00 L được [H⁺] = 0.010 M chốt pH = 2.0'
    ]
  });

})();
