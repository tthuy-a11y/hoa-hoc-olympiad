/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — INTERACTIVE 5-STAGE SVG VIRTUAL LABS (LEVELS 1 & 2)
   12 Primary Virtual Labs (101..106, 201..206) + 36 Variant Virtual Labs
   ========================================================================== */

(function () {
  window.VIZ_REGISTRY = window.VIZ_REGISTRY || {};
  window.VARIANT_VIZ_REGISTRY = window.VARIANT_VIZ_REGISTRY || {};
  window.VIZ_STAGE_CAPTIONS_EXT = window.VIZ_STAGE_CAPTIONS_EXT || {};
  window.VARIANT_STAGE_CAPTIONS = window.VARIANT_STAGE_CAPTIONS || {};

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  const SUP_DIGITS = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  const SUB_DIGITS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  function toSup(n) {
    return String(n).replace(/[0-9]/g, (d) => SUP_DIGITS[d] || d);
  }
  function toSub(n) {
    return String(n).replace(/[0-9]/g, (d) => SUB_DIGITS[d] || d);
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

  function drawBohrAtom(cx, cy, zNum, nNum, sym, aMass, shells, showMass) {
    const radii = [29, 41, 53, 65];
    let rings = '';
    shells.forEach((cnt, sIdx) => {
      const r = radii[sIdx] || (29 + sIdx * 12);
      rings += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="3,2" />`;
      for (let k = 0; k < cnt; k++) {
        const ang = (2 * Math.PI * k) / cnt - Math.PI / 2;
        const ex = (cx + r * Math.cos(ang)).toFixed(1);
        const ey = (cy + r * Math.sin(ang)).toFixed(1);
        rings += `<circle cx="${ex}" cy="${ey}" r="2.6" fill="#0284c7" />`;
      }
    });
    const nuclideTag = (showMass === false)
      ? `${toSub(zNum)}${sym}`
      : `${toSup(aMass)}${toSub(zNum)}${sym}`;
    return `
      <g>
        ${rings}
        <circle cx="${cx - 6}" cy="${cy - 5}" r="3.5" fill="#dc2626" fill-opacity="0.24" />
        <circle cx="${cx + 6}" cy="${cy - 4}" r="3.5" fill="#64748b" fill-opacity="0.28" />
        <circle cx="${cx}" cy="${cy + 6}" r="3.5" fill="#dc2626" fill-opacity="0.22" />
        <circle cx="${cx}" cy="${cy}" r="19.5" fill="#dc2626" fill-opacity="0.14" stroke="#dc2626" stroke-width="1.5" />
        <text x="${cx}" y="${cy - 3.5}" text-anchor="middle" font-size="10.0" font-weight="850" fill="var(--fg)">${nuclideTag}</text>
        <text x="${cx}" y="${cy + 10.5}" text-anchor="middle" font-size="9.0" font-weight="750" fill="#dc2626">${zNum}p·${nNum}n</text>
      </g>
    `;
  }

  /* ========================================================================
     ENGINE 101: BOHR SHELL, MAGNETIC-SECTOR MS & ISOTOPE MASS LEVER
     ======================================================================== */
  function mount101(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'isotope_lever') {
        const pct1 = curVal;
        const pct2 = 100 - pct1;
        const mAvg = (cfg.a1 * pct1 + cfg.a2 * pct2) / 100;
        ui.valEl.textContent = `${pct1}% ${cfg.sym1} · ${pct2}% ${cfg.sym2}`;

        const xL = 290, xR = 468;
        const mapX = (m) => xL + ((m - cfg.a1) / (cfg.a2 - cfg.a1)) * (xR - xL);
        const xCur = mapX(mAvg);
        const xTarget = mapX(cfg.mTarget);
        const h1 = Math.max(6, Math.round(0.76 * pct1));
        const h2 = Math.max(6, Math.round(0.76 * pct2));

        let extraLayer = '';
        if (stage >= 1) {
          extraLayer += `
            <line x1="${xTarget.toFixed(1)}" y1="100" x2="${xTarget.toFixed(1)}" y2="188" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,3" />
            <text x="494" y="54" text-anchor="end" font-size="9.2" font-weight="800" fill="#d97706">M̄ chuẩn = ${cfg.mTarget}</text>
          `;
        }
        if (stage >= 2) {
          const d1 = Math.abs(cfg.mTarget - cfg.a1).toFixed(2).replace(/\.00$/, '');
          const d2 = Math.abs(cfg.a2 - cfg.mTarget).toFixed(2).replace(/\.00$/, '');
          extraLayer += `
            <line x1="${xL}" y1="208" x2="${xTarget.toFixed(1)}" y2="208" stroke="#0284c7" stroke-width="2" />
            <line x1="${xTarget.toFixed(1)}" y1="208" x2="${xR}" y2="208" stroke="#7c3aed" stroke-width="2" />
            <text x="${((xL + xTarget) / 2).toFixed(1)}" y="222" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">Δ₁=${d1}</text>
            <text x="${((xTarget + xR) / 2).toFixed(1)}" y="222" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">Δ₂=${d2}</text>
          `;
        }
        if (stage >= 3) {
          if (cfg.compoundMol) {
            const molIso2 = (cfg.compoundMol * (pct2 / 100)).toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
            extraLayer += `
              <text x="379" y="88" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0d9488">${cfg.compoundMol} mol CuSO₄ ⇒ n(${cfg.sym2}) = ${molIso2} mol</text>
            `;
          } else {
            extraLayer += `
              <text x="379" y="88" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0d9488">Đòn bẩy: n(${cfg.sym1}) : n(${cfg.sym2}) = Δ₂ : Δ₁ = 3 : 1</text>
            `;
          }
        }
        if (stage === 4) {
          extraLayer += `<circle cx="${xTarget.toFixed(1)}" cy="184" r="5.5" fill="none" stroke="#059669" stroke-width="2" />`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="206" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="117" y="32" text-anchor="middle" font-size="10.0" font-weight="850" fill="var(--fg)">Hạt Nhân &amp; Vỏ ${cfg.elemSym} (Z = ${cfg.z})</text>
          ${drawBohrAtom(117, 118, cfg.z, cfg.a1 - cfg.z, cfg.elemSym, cfg.a1, cfg.shells)}
          <text x="117" y="203" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--muted)">Vỏ electron: (${cfg.shells.join(', ')})</text>
          <text x="117" y="220" text-anchor="middle" font-size="9.1" font-weight="750" fill="#0284c7">${cfg.sym1} (${cfg.a1 - cfg.z}n) &amp; ${cfg.sym2} (${cfg.a2 - cfg.z}n)</text>

          <rect x="228" y="14" width="278" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="367" y="32" text-anchor="middle" font-size="10.0" font-weight="850" fill="var(--fg)">Khối Phổ Kế Từ Trường &amp; Phổ m/z</text>

          <rect x="238" y="54" width="12" height="16" rx="2" fill="#475569" />
          <path d="M 262,48 L 288,48 A 24,24 0 0,1 288,78 L 262,78 Z" fill="#0284c7" fill-opacity="0.12" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3,2" />
          <text x="274" y="67" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">B</text>
          <path d="M 250,60 Q 286,60 ${xL},104" fill="none" stroke="#0284c7" stroke-width="1.7" />
          <path d="M 250,64 Q 328,64 ${xR},104" fill="none" stroke="#7c3aed" stroke-width="1.7" stroke-dasharray="4,2" />

          <line x1="258" y1="184" x2="490" y2="184" stroke="var(--fg)" stroke-width="1.8" />
          <line x1="258" y1="104" x2="258" y2="184" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="${xL}" y1="184" x2="${xL}" y2="189" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="${xR}" y1="184" x2="${xR}" y2="189" stroke="var(--fg)" stroke-width="1.5" />

          <path d="M ${xL - 8},184 Q ${xL},${184 - h1 * 1.1} ${xL + 8},184" fill="#0284c7" fill-opacity="0.22" />
          <line x1="${xL}" y1="184" x2="${xL}" y2="${184 - h1}" stroke="#0284c7" stroke-width="3.2" />
          <circle cx="${xL}" cy="${184 - h1}" r="3.2" fill="#0284c7" />
          <text x="${xL}" y="${176 - h1}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">${pct1}%</text>
          <text x="${xL}" y="200" text-anchor="middle" font-size="9.3" font-weight="850" fill="var(--fg)">m/z ${cfg.a1}</text>

          <path d="M ${xR - 8},184 Q ${xR},${184 - h2 * 1.1} ${xR + 8},184" fill="#7c3aed" fill-opacity="0.22" />
          <line x1="${xR}" y1="184" x2="${xR}" y2="${184 - h2}" stroke="#7c3aed" stroke-width="3.2" />
          <circle cx="${xR}" cy="${184 - h2}" r="3.2" fill="#7c3aed" />
          <text x="${xR}" y="${176 - h2}" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">${pct2}%</text>
          <text x="${xR}" y="200" text-anchor="middle" font-size="9.3" font-weight="850" fill="var(--fg)">m/z ${cfg.a2}</text>

          <polygon points="${xCur.toFixed(1)},184 ${(xCur - 6).toFixed(1)},195 ${(xCur + 6).toFixed(1)},195" fill="#059669" />
          <text x="494" y="70" text-anchor="end" font-size="9.4" font-weight="850" fill="#059669">M̄ thử = ${mAvg.toFixed(2)}</text>
          ${extraLayer}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          const extraRead = cfg.compoundMol
            ? ` • Lượng ${cfg.sym2} ứng với tỉ lệ thử: <b>${(cfg.compoundMol * (pct2 / 100) * cfg.a2).toFixed(2)} g</b>`
            : '';
          ui.readout.innerHTML = `🔬 <b>Phổ đồng vị thử nghiệm:</b> <code>${cfg.sym1} = ${pct1}%</code>, <code>${cfg.sym2} = ${pct2}%</code> → <code>M̄<sub>thử</sub> = ${mAvg.toFixed(2)}</code> (mốc đề bài: <code>${cfg.mTarget}</code>)${extraRead}.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'particle_sum') {
        const p = curVal;
        const e = p;
        const n = 40 - 2 * p;
        const diff = n - p;
        const aMass = p + n;
        const syms = { 8: 'O', 9: 'F', 10: 'Ne', 11: 'Na', 12: 'Mg', 13: 'Al', 14: 'Si', 15: 'P', 16: 'S', 17: 'Cl' };
        const sym = syms[p] || 'X';
        const shells = p <= 10 ? [2, p - 2] : [2, 8, p - 10];
        ui.valEl.textContent = `Thử Z = p = ${p} (${sym}) → n = ${n}, e = ${e}`;

        const barScale = 2.35;
        const hp = p * barScale, hn = Math.max(4, n * barScale), he = e * barScale;
        let extra = '';
        if (stage >= 1) {
          extra += `<text x="367" y="98" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">Trung hòa điện: e = p ⇒ 2p + n = 40</text>`;
        }
        if (stage === 2) {
          const okCol = diff === 1 ? '#059669' : '#d97706';
          extra += `<text x="367" y="114" text-anchor="middle" font-size="9.1" font-weight="800" fill="${okCol}">Hiệu hạt nhân: n − p = ${n} − ${p} = ${diff} (khớp 1!)</text>`;
        } else if (stage >= 3) {
          extra += `<text x="367" y="114" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">Hệ: 2p + n = 40 &amp; n − p = 1 ⇒ p = 13, n = 14</text>`;
        }
        if (stage >= 3) {
          const ratio = (n / p).toFixed(2);
          extra += `<text x="367" y="220" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">Vỏ (${shells.join(', ')}) · Tỉ số n ÷ p = ${ratio} ∈ [1.0, 1.5]</text>`;
        }
        if (stage === 4) {
          extra += `<circle cx="367" cy="158" r="5" fill="none" stroke="#059669" stroke-width="2" />`;
        }

        const leftFooter = stage === 4
          ? `²⁷₁₃Al: Vỏ (${shells.join(', ')}) · Số khối A = 27`
          : `Vỏ e: (${shells.join(', ')}) · Tổng p+n+e = ${p + n + e}`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="206" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="117" y="32" text-anchor="middle" font-size="10.0" font-weight="850" fill="var(--fg)">Mô Hình Nguyên Tử ${sym} (Z = ${p})</text>
          ${drawBohrAtom(117, 118, p, n, sym, aMass, shells, stage === 4)}
          <text x="117" y="216" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">${leftFooter}</text>

          <rect x="228" y="14" width="278" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="367" y="32" text-anchor="middle" font-size="10.0" font-weight="850" fill="var(--fg)">Lệch Điện Trường &amp; Cân Bằng 40 Hạt</text>

          <text x="241" y="49" text-anchor="middle" font-size="9.2" font-weight="900" fill="#dc2626">+</text>
          <line x1="248" y1="45" x2="332" y2="45" stroke="#dc2626" stroke-width="2.3" />
          <text x="241" y="84" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0284c7">−</text>
          <line x1="248" y1="81" x2="332" y2="81" stroke="#0284c7" stroke-width="2.3" />

          <path d="M 244,63 Q 258,63 276,47" fill="none" stroke="#0284c7" stroke-width="1.8" />
          <circle cx="276" cy="47" r="2.2" fill="#0284c7" />
          <line x1="244" y1="63" x2="334" y2="63" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2" />
          <path d="M 244,63 Q 302,63.5 334,70" fill="none" stroke="#dc2626" stroke-width="1.8" />

          <text x="341" y="51" font-size="9.0" font-weight="800" fill="#0284c7">e⁻ nhẹ lệch gắt về (+)</text>
          <text x="341" y="65" font-size="9.0" font-weight="750" fill="var(--muted)">n⁰ trung hòa đi thẳng</text>
          <text x="341" y="79" font-size="9.0" font-weight="800" fill="#dc2626">p⁺ nặng lệch nhẹ (−)</text>

          <line x1="262" y1="188" x2="474" y2="188" stroke="var(--fg)" stroke-width="1.6" />
          <rect x="284" y="${(188 - hp).toFixed(1)}" width="32" height="${hp.toFixed(1)}" rx="4" fill="#dc2626" />
          <text x="300" y="${(182 - hp).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#dc2626">${p}</text>
          <text x="300" y="202" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">p (+)</text>

          <rect x="351" y="${(188 - hn).toFixed(1)}" width="32" height="${hn.toFixed(1)}" rx="4" fill="#64748b" />
          <text x="367" y="${(182 - hn).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">${n}</text>
          <text x="367" y="202" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">n (0)</text>

          <rect x="418" y="${(188 - he).toFixed(1)}" width="32" height="${he.toFixed(1)}" rx="4" fill="#0284c7" />
          <text x="434" y="${(182 - he).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">${e}</text>
          <text x="434" y="202" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">e (−)</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, '²⁷₁₃Al (13p, 14n, 13e) ⇒ Số khối A = 27')}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `🧮 <b>Cấu hình thử (${sym}, Z = ${p}):</b> <code>p = e = ${p}</code>, <code>n = 40 − 2p = ${n}</code>, vỏ <code>(${shells.join(', ')})</code> → Hiệu hạt nhân <code>n − p = ${diff}</code> (mục tiêu <code>n − p = 1</code>).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> Tại <code>p = 13, n = 14, e = 13</code> (Nhôm <code>²⁷₁₃Al</code>, cấu hình vỏ <code>2, 8, 3</code>), hiệu <code>n − p = 1</code> và số khối <code>A = 13 + 14 = 27</code>.`;
        }
      } else {
        // mode === 'cl2_ms'
        const p = curVal / 100;
        const q = 1 - p;
        const f70 = p * p * 100;
        const f72 = 2 * p * q * 100;
        const f74 = q * q * 100;
        ui.valEl.textContent = `³⁵Cl: ${curVal}% · ³⁷Cl: ${100 - curVal}%`;

        const h70 = Math.max(4, f70 * 0.95);
        const h72 = Math.max(4, f72 * 0.95);
        const h74 = Math.max(4, f74 * 0.95);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="120" y="218" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">2 ô chéo (35,37) &amp; (37,35) gộp vào M = 72!</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="494" y="54" text-anchor="end" font-size="9.0" font-weight="800" fill="#0d9488">(p + q)² = p² + 2pq + q²</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="370" y="220" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">Khi p = 3q ⇒ Tỉ lệ 3 đỉnh = 9 : 6 : 1</text>`;
        }
        if (stage === 4) {
          extra += `<circle cx="370" cy="${(186 - h72).toFixed(1)}" r="5.5" fill="none" stroke="#059669" stroke-width="2" />`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="212" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="120" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Ghép Cặp Cộng Hóa Trị Cl–Cl</text>
          <circle cx="96" cy="49" r="9" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="1.3" />
          <circle cx="112" cy="49" r="9" fill="#7c3aed" fill-opacity="0.22" stroke="#7c3aed" stroke-width="1.3" />
          <line x1="96" y1="49" x2="112" y2="49" stroke="var(--fg)" stroke-width="1.6" />
          <text x="156" y="52" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">Cl₂⁺ (Z = 17)</text>

          <text x="104" y="74" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">³⁵Cl (${curVal}%)</text>
          <text x="176" y="74" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">³⁷Cl (${100 - curVal}%)</text>
          <text x="42" y="109" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">³⁵Cl</text>
          <text x="42" y="167" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">³⁷Cl</text>

          <rect x="68" y="82" width="68" height="50" rx="6" fill="#0284c7" fill-opacity="0.14" stroke="#0284c7" />
          <text x="102" y="103" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">M = 70</text>
          <text x="102" y="120" text-anchor="middle" font-size="9.1" font-weight="750" fill="#0284c7">${f70.toFixed(1)}%</text>

          <rect x="142" y="82" width="68" height="50" rx="6" fill="#d97706" fill-opacity="0.18" stroke="#d97706" stroke-width="1.4" />
          <text x="176" y="103" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">M = 72</text>
          <text x="176" y="120" text-anchor="middle" font-size="9.1" font-weight="750" fill="#d97706">${(p * q * 100).toFixed(1)}%</text>

          <rect x="68" y="140" width="68" height="50" rx="6" fill="#d97706" fill-opacity="0.18" stroke="#d97706" stroke-width="1.4" />
          <text x="102" y="161" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">M = 72</text>
          <text x="102" y="178" text-anchor="middle" font-size="9.1" font-weight="750" fill="#d97706">${(p * q * 100).toFixed(1)}%</text>

          <rect x="142" y="140" width="68" height="50" rx="6" fill="#7c3aed" fill-opacity="0.14" stroke="#7c3aed" />
          <text x="176" y="161" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">M = 74</text>
          <text x="176" y="178" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">${f74.toFixed(1)}%</text>
          <line x1="136" y1="140" x2="142" y2="132" stroke="#d97706" stroke-width="1.6" />

          <rect x="234" y="14" width="272" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="370" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Chùm Ion Từ Trường &amp; Phổ Cl₂ (m/z)</text>

          <rect x="244" y="50" width="11" height="15" rx="2" fill="#475569" />
          <path d="M 264,45 L 288,45 A 20,20 0 0,1 288,72 L 264,72 Z" fill="#0d9488" fill-opacity="0.13" stroke="#0d9488" stroke-width="1.2" stroke-dasharray="3,2" />
          <path d="M 255,55 Q 290,55 300,96" fill="none" stroke="#0284c7" stroke-width="1.5" />
          <path d="M 255,58 Q 326,58 370,96" fill="none" stroke="#d97706" stroke-width="1.7" />
          <path d="M 255,61 Q 368,61 440,96" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="3,2" />

          <line x1="262" y1="186" x2="480" y2="186" stroke="var(--fg)" stroke-width="1.6" />
          <line x1="262" y1="100" x2="262" y2="186" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="300" y1="186" x2="300" y2="191" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="370" y1="186" x2="370" y2="191" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="440" y1="186" x2="440" y2="191" stroke="var(--fg)" stroke-width="1.4" />

          <path d="M 290,186 Q 300,${(186 - h70 * 1.08).toFixed(1)} 310,186" fill="#0284c7" fill-opacity="0.22" />
          <line x1="300" y1="186" x2="300" y2="${(186 - h70).toFixed(1)}" stroke="#0284c7" stroke-width="3.2" />
          <circle cx="300" cy="${(186 - h70).toFixed(1)}" r="3.2" fill="#0284c7" />
          <text x="300" y="${(178 - h70).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">${f70.toFixed(1)}%</text>
          <text x="300" y="203" text-anchor="middle" font-size="9.3" font-weight="850" fill="var(--fg)">70</text>

          <path d="M 360,186 Q 370,${(186 - h72 * 1.08).toFixed(1)} 380,186" fill="#d97706" fill-opacity="0.24" />
          <line x1="370" y1="186" x2="370" y2="${(186 - h72).toFixed(1)}" stroke="#d97706" stroke-width="3.2" />
          <circle cx="370" cy="${(186 - h72).toFixed(1)}" r="3.2" fill="#d97706" />
          <text x="370" y="${(178 - h72).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#d97706">${f72.toFixed(1)}%</text>
          <text x="370" y="203" text-anchor="middle" font-size="9.3" font-weight="850" fill="var(--fg)">72</text>

          <path d="M 430,186 Q 440,${(186 - h74 * 1.08).toFixed(1)} 450,186" fill="#7c3aed" fill-opacity="0.22" />
          <line x1="440" y1="186" x2="440" y2="${(186 - h74).toFixed(1)}" stroke="#7c3aed" stroke-width="3.2" />
          <circle cx="440" cy="${(186 - h74).toFixed(1)}" r="3.2" fill="#7c3aed" />
          <text x="440" y="${(178 - h74).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">${f74.toFixed(1)}%</text>
          <text x="440" y="203" text-anchor="middle" font-size="9.3" font-weight="850" fill="var(--fg)">74</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, 'Vạch M = 72 (³⁵Cl³⁷Cl): 2 × 75% × 25% = 37.5%')}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `📊 <b>Phổ Cl₂ ứng với p = ${curVal}%:</b> Vạch <code>70</code>: <b>${f70.toFixed(2)}%</b> • Vạch <code>72</code> (gộp 2 ô chéo): <b>${f72.toFixed(2)}%</b> • Vạch <code>74</code>: <b>${f74.toFixed(2)}%</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> Tại <code>%(³⁵Cl) = 75%</code>, phân tử hỗn tạp <code>³⁵Cl³⁷Cl (M = 72)</code> chiếm <code>2 × 0.75 × 0.25 = 37.5%</code>.`;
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
     ENGINE 102: MASS CONSERVATION BALANCE, GAS DENSITY & OXIDE ACID DISSOLUTION
     ======================================================================== */
  function mount102(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'calcination') {
        // 102-1: Limestone CaCO3 + inert → CaO + CO2 (loss 13.2g, residue 26.8g, ans 75%)
        const pctPurity = curVal;
        const mTotal = 40.0;
        const mCaCO3 = (mTotal * pctPurity) / 100;
        const mInert = mTotal - mCaCO3;
        const mCO2 = mCaCO3 * 0.44;
        const mResidue = mTotal - mCO2;
        const tilt = clamp((13.2 - mCO2) * 1.4, -8, 8);
        ui.valEl.textContent = `Thử độ tinh khiết CaCO₃: ${pctPurity}%`;

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="372" y="56" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0284c7">m(đá vôi) = 26.8 + 13.2 = 40.0 g</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="372" y="74" text-anchor="middle" font-size="9.3" font-weight="750" fill="#d97706">n(CO₂) = 13.2 ÷ 44 = 0.30 mol = n(CaCO₃)</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="372" y="214" text-anchor="middle" font-size="9.2" font-weight="750" fill="#7c3aed">m(CaCO₃) = 30.0 g · m(tạp chất) = 10.0 g</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="214" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="121" y="32" text-anchor="middle" font-size="10.0" font-weight="850" fill="var(--fg)">Cân Phân Tích Nung Đá Vôi Mở</text>
          <path d="M 105,114 A 18,18 0 0,1 137,114" fill="none" stroke="var(--border-bright)" stroke-width="1.3" />
          <line x1="121" y1="130" x2="${(121 + tilt * 1.1).toFixed(1)}" y2="108" stroke="#dc2626" stroke-width="1.6" />
          <polygon points="113,214 129,214 121,130" fill="#64748b" />
          <rect x="86" y="214" width="70" height="7" rx="3" fill="#475569" />
          <g transform="rotate(${tilt.toFixed(1)}, 121, 130)">
            <line x1="48" y1="130" x2="194" y2="130" stroke="var(--fg)" stroke-width="2.8" />
            <circle cx="121" cy="130" r="3.5" fill="#d97706" />
            <line x1="56" y1="130" x2="56" y2="164" stroke="var(--muted)" stroke-width="1.3" />
            <line x1="186" y1="130" x2="186" y2="164" stroke="var(--muted)" stroke-width="1.3" />
            <path d="M36,164 L76,164 L70,176 L42,176 Z" fill="#0284c7" fill-opacity="0.28" stroke="#0284c7" stroke-width="1.4" />
            <polygon points="45,164 67,164 64,151 48,151" fill="#d97706" />
            <path d="M51,192 Q56,178 61,192 Z" fill="#f97316" />
            <text x="56" y="206" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">${mResidue.toFixed(1)} g rắn</text>
            <path d="M166,164 L206,164 L200,176 L172,176 Z" fill="#059669" fill-opacity="0.25" stroke="#059669" stroke-width="1.4" />
            <rect x="175" y="148" width="22" height="16" rx="2" fill="#059669" />
            <text x="186" y="192" text-anchor="middle" font-size="9.0" font-weight="800" fill="#059669">Chuẩn 26.8 g</text>
          </g>
          <text x="64" y="68" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">CO₂↑ (${mCO2.toFixed(1)} g)</text>
          <circle cx="50" cy="96" r="3.5" fill="#dc2626" fill-opacity="0.45" />
          <circle cx="62" cy="85" r="4.5" fill="#dc2626" fill-opacity="0.35" />
          <circle cx="72" cy="98" r="3.0" fill="#dc2626" fill-opacity="0.40" />

          <rect x="236" y="14" width="270" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="371" y="32" text-anchor="middle" font-size="10.0" font-weight="850" fill="var(--fg)">Sổ Cái Bảo Toàn Khối Lượng (40.0 g)</text>
          <text x="256" y="96" font-size="9.1" font-weight="750" fill="var(--fg)">Trước nung: CaCO₃ (${mCaCO3.toFixed(1)} g) + Tạp (${mInert.toFixed(1)} g)</text>
          <rect x="256" y="102" width="${(mCaCO3 * 5.6).toFixed(1)}" height="22" rx="4" fill="#0284c7" />
          <rect x="${(256 + mCaCO3 * 5.6).toFixed(1)}" y="102" width="${(mInert * 5.6).toFixed(1)}" height="22" rx="4" fill="#94a3b8" />

          <text x="256" y="152" font-size="9.1" font-weight="750" fill="var(--fg)">Sau nung: Rắn (${mResidue.toFixed(1)} g) + Khí CO₂↑ (${mCO2.toFixed(1)} g)</text>
          <rect x="256" y="158" width="${(mResidue * 5.6).toFixed(1)}" height="22" rx="4" fill="#059669" />
          <rect x="${(256 + mResidue * 5.6).toFixed(1)}" y="158" width="${(mCO2 * 5.6).toFixed(1)}" height="22" rx="4" fill="#dc2626" />
          <line x1="256" y1="190" x2="480" y2="190" stroke="var(--border-bright)" stroke-width="1.2" stroke-dasharray="3,2" />
          ${extra}
          ${svgStageBanner(stage, cfg.banners, 'Độ tinh khiết CaCO₃ = 30.0 ÷ 40.0 = 75%')}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `⚖️ <b>Thử mẫu 40.0 g chứa ${pctPurity}% CaCO₃:</b> Khí <code>CO₂</code> thoát ra = <b>${mCO2.toFixed(2)} g</b> (mục tiêu thực nghiệm giảm <code>13.2 g</code>), bã rắn còn <b>${mResidue.toFixed(2)} g</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> <code>m(đá vôi) = 26.8 + 13.2 = 40.0 g</code>, <code>m(CaCO₃) = 30.0 g</code> → Phần trăm <code>CaCO₃ = 75%</code>.`;
        }
      } else if (cfg.mode === 'metal_acid') {
        // 102-2: 10.4g (Mg + Fe) + HCl → 0.30 mol H2 + 31.7g salt
        const prog = curVal / 100;
        const nH2 = 0.30 * prog;
        const nHCl = 2 * nH2;
        const mCl = nHCl * 35.5;
        const mSaltCur = 10.4 * prog + mCl;
        ui.valEl.textContent = `Tiến độ hòa tan kim loại: ${curVal}%`;

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="370" y="56" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0284c7">Bảo toàn H: n(HCl pư) = 2 × n(H₂)</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="370" y="75" text-anchor="middle" font-size="9.2" font-weight="750" fill="#d97706">Mỗi H₂ thoát ra gắn 2 Cl⁻ (71 g/mol) vào muối</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="370" y="214" text-anchor="middle" font-size="9.2" font-weight="750" fill="#7c3aed">0.20 mol Mg (4.8 g) + 0.10 mol Fe (5.6 g) = 10.4 g</text>`;
        }

        const rScale = Math.max(0.22, 1 - 0.78 * prog);
        const gasW = clamp(6 + 48 * prog, 6, 54);
        const xp = 130 + gasW;
        ui.svg.innerHTML = `
          <rect x="14" y="14" width="212" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="120" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Hệ Kín Thu Khí H₂ Bằng Xi-lanh</text>

          <path d="M51,68 L73,68 L73,92 L98,176 Q99,181 93,181 L31,181 Q25,181 26,176 L51,92 Z" fill="#0284c7" fill-opacity="0.10" stroke="var(--fg)" stroke-width="1.6" />
          <path d="M36,144 Q62,148 88,144 L96,176 Q97,180 92,180 L32,180 Q27,180 28,176 Z" fill="#0d9488" fill-opacity="0.28" />
          <path d="M36,144 Q62,148 88,144" fill="none" stroke="#0d9488" stroke-width="1.3" />
          <polygon points="48,60 76,60 73,73 51,73" fill="#334155" stroke="var(--fg)" stroke-width="1.1" />

          <path d="M 62,79 L 62,48 L 112,48 L 112,104 L 122,104" fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-opacity="0.35" />
          <path d="M 62,79 L 62,48 L 112,48 L 112,104 L 122,104" fill="none" stroke="#475569" stroke-width="1.6" />

          <rect x="122" y="100" width="7" height="8" rx="1.5" fill="var(--card)" stroke="var(--fg)" stroke-width="1.2" />
          <rect x="129" y="90" width="64" height="28" rx="3" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="193" y1="86" x2="193" y2="122" stroke="var(--fg)" stroke-width="1.6" />
          <rect x="130" y="91.5" width="${gasW.toFixed(1)}" height="25" fill="#0284c7" fill-opacity="0.28" />
          <line x1="139" y1="90" x2="139" y2="96" stroke="var(--muted)" stroke-width="1.0" />
          <line x1="149" y1="90" x2="149" y2="96" stroke="var(--muted)" stroke-width="1.0" />
          <line x1="159" y1="90" x2="159" y2="96" stroke="var(--muted)" stroke-width="1.0" />
          <line x1="169" y1="90" x2="169" y2="96" stroke="var(--muted)" stroke-width="1.0" />
          <line x1="179" y1="90" x2="179" y2="96" stroke="var(--muted)" stroke-width="1.0" />
          <rect x="${xp.toFixed(1)}" y="91" width="4.5" height="26" rx="1" fill="#1e293b" />
          <line x1="${(xp + 4.5).toFixed(1)}" y1="104" x2="${(xp + 21).toFixed(1)}" y2="104" stroke="#475569" stroke-width="2.5" />
          <line x1="${(xp + 21).toFixed(1)}" y1="94" x2="${(xp + 21).toFixed(1)}" y2="114" stroke="#334155" stroke-width="2.6" />

          <text x="162" y="79" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">Xi-lanh đo H₂</text>
          <text x="162" y="137" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">${nH2.toFixed(2)} mol H₂</text>
          <text x="162" y="155" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">Nút cao su kín</text>

          <circle cx="49" cy="173" r="${(5.2 * rScale).toFixed(1)}" fill="#64748b" />
          <circle cx="62" cy="174" r="${(5.8 * rScale).toFixed(1)}" fill="#475569" />
          <circle cx="75" cy="173" r="${(4.8 * rScale).toFixed(1)}" fill="#94a3b8" />
          <circle cx="53" cy="${(140 - 24 * prog).toFixed(1)}" r="2.8" fill="#0284c7" />
          <circle cx="63" cy="${(134 - 30 * prog).toFixed(1)}" r="3.3" fill="#0284c7" />
          <circle cx="71" cy="${(142 - 20 * prog).toFixed(1)}" r="2.5" fill="#38bdf8" />

          <text x="120" y="200" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Khí H₂ thu trong xi-lanh: ${nH2.toFixed(2)} mol</text>
          <text x="120" y="218" text-anchor="middle" font-size="9.1" font-weight="750" fill="#0d9488">Đã tiêu thụ: ${nHCl.toFixed(2)} mol HCl</text>

          <rect x="234" y="14" width="272" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="370" y="32" text-anchor="middle" font-size="10.0" font-weight="850" fill="var(--fg)">Ghép Gốc Cl⁻ Tạo Muối Clorua Khan</text>
          <text x="260" y="101" font-size="9.2" font-weight="800" fill="var(--fg)">Kim loại (${(10.4 * prog).toFixed(1)} g) + Gốc Cl⁻ (${mCl.toFixed(2)} g)</text>
          <rect x="260" y="108" width="${(10.4 * prog * 6.2).toFixed(1)}" height="26" rx="4" fill="#d97706" />
          <rect x="${(260 + 10.4 * prog * 6.2).toFixed(1)}" y="108" width="${(mCl * 6.2).toFixed(1)}" height="26" rx="4" fill="#059669" />
          <line x1="260" y1="142" x2="462" y2="142" stroke="var(--border-bright)" stroke-width="1.2" />
          <text x="370" y="164" text-anchor="middle" font-size="10.2" font-weight="850" fill="#059669">Muối clorua tạo thành: ${mSaltCur.toFixed(2)} g</text>
          <text x="370" y="184" text-anchor="middle" font-size="9.1" font-weight="700" fill="var(--muted)">(Tiến độ 100% ứng với đúng 0.30 mol H₂ thu được)</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, 'm(muối khan) = 10.4 + 0.60 × 35.5 = 31.7 g')}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `🧪 <b>Ở tiến độ ${curVal}%:</b> Thoát <code>${nH2.toFixed(2)} mol H₂</code> → Kéo theo <code>${nHCl.toFixed(2)} mol Cl⁻</code> (<code>${mCl.toFixed(2)} g</code>) tạo <b>${mSaltCur.toFixed(2)} g</b> muối.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> Khi thoát đủ <code>0.30 mol H₂</code>, <code>n(Cl⁻) = 0.60 mol</code> → <code>m(muối khan) = 10.4 + 21.3 = 31.7 g</code>.`;
        }
      } else if (cfg.mode === 'gas_density') {
        // 102-3: 0.80 mol (CO + CO2), d(X/H2) = 20 ⇒ M_bar = 40 ⇒ n(CO2) = 0.60 mol ⇒ m(CO2) = 26.4 g
        const nCO2 = curVal;
        const nCO = +(0.80 - nCO2).toFixed(2);
        const mCO2 = nCO2 * 44;
        const mCO = nCO * 28;
        const mAvg = (mCO2 + mCO) / 0.80;
        const dH2 = mAvg / 2;
        ui.valEl.textContent = `Thử n(CO₂) = ${nCO2.toFixed(2)} mol · n(CO) = ${nCO.toFixed(2)} mol`;

        const xMap = (m) => 260 + ((m - 28) / 16) * 218;
        const xCur = xMap(mAvg);
        const xTarget = xMap(40);

        let extra = '';
        if (stage >= 1) {
          extra += `
            <line x1="${xTarget.toFixed(1)}" y1="64" x2="${xTarget.toFixed(1)}" y2="174" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,3" />
            <text x="${xTarget.toFixed(1)}" y="56" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">M̄ đích = 20 × 2 = 40</text>
          `;
        }
        if (stage >= 2) {
          extra += `<text x="370" y="198" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">Đường chéo: n(CO) : n(CO₂) = (44−40) : (40−28) = 1 : 3</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="370" y="216" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">Tổng 0.80 mol ⇒ n(CO₂) = 0.60 mol · n(CO) = 0.20 mol</text>`;
        }

        const beamTilt = clamp((40 - mAvg) * 0.45, -5, 5);
        ui.svg.innerHTML = `
          <rect x="14" y="14" width="212" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="120" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Cân Tỉ Khối Khí Đẳng Tích (Cùng T, P)</text>

          <line x1="68" y1="50" x2="172" y2="50" stroke="#64748b" stroke-width="1.6" stroke-dasharray="3,2" />
          <circle cx="120" cy="50" r="7.5" fill="var(--card)" stroke="#0284c7" stroke-width="1.3" />
          <line x1="120" y1="50" x2="124" y2="46" stroke="#dc2626" stroke-width="1.4" />

          <rect x="64" y="61" width="8" height="16" fill="var(--card)" stroke="#0284c7" stroke-width="1.4" />
          <rect x="59" y="64" width="18" height="4.5" rx="1.5" fill="#475569" />
          <line x1="68" y1="56" x2="68" y2="64" stroke="#d97706" stroke-width="2.2" />
          <line x1="60" y1="56" x2="76" y2="56" stroke="#d97706" stroke-width="2.4" stroke-linecap="round" />
          <circle cx="68" cy="106" r="29" fill="#0284c7" fill-opacity="0.12" stroke="#0284c7" stroke-width="1.7" />
          <circle cx="54" cy="91" r="2.6" fill="#0284c7" />
          <circle cx="59.5" cy="91" r="2.6" fill="#dc2626" />
          <circle cx="75" cy="91" r="2.4" fill="#dc2626" />
          <circle cx="80" cy="91" r="2.7" fill="#7c3aed" />
          <circle cx="85" cy="91" r="2.4" fill="#dc2626" />
          <text x="68" y="109" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0284c7">Bình X</text>
          <text x="68" y="123" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">CO + CO₂</text>

          <rect x="168" y="61" width="8" height="16" fill="var(--card)" stroke="#059669" stroke-width="1.4" />
          <rect x="163" y="64" width="18" height="4.5" rx="1.5" fill="#475569" />
          <line x1="172" y1="56" x2="172" y2="64" stroke="#d97706" stroke-width="2.2" />
          <line x1="164" y1="56" x2="180" y2="56" stroke="#d97706" stroke-width="2.4" stroke-linecap="round" />
          <circle cx="172" cy="106" r="29" fill="#059669" fill-opacity="0.11" stroke="#059669" stroke-width="1.7" />
          <circle cx="163" cy="91" r="2.2" fill="#059669" />
          <circle cx="167.5" cy="91" r="2.2" fill="#059669" />
          <circle cx="178" cy="92" r="2.2" fill="#059669" />
          <circle cx="182.5" cy="92" r="2.2" fill="#059669" />
          <text x="172" y="109" text-anchor="middle" font-size="9.1" font-weight="850" fill="#059669">Bình H₂</text>
          <text x="172" y="123" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">M = 2.0</text>

          <g transform="rotate(${beamTilt.toFixed(1)}, 120, 152)">
            <line x1="54" y1="152" x2="186" y2="152" stroke="var(--fg)" stroke-width="2.4" />
            <line x1="68" y1="136" x2="68" y2="152" stroke="#64748b" stroke-width="1.5" />
            <line x1="172" y1="136" x2="172" y2="152" stroke="#64748b" stroke-width="1.5" />
          </g>
          <polygon points="113,168 127,168 120,152" fill="#d97706" />

          <text x="120" y="186" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">CO: ${nCO.toFixed(2)} mol · CO₂: ${nCO2.toFixed(2)} mol</text>
          <text x="120" y="203" text-anchor="middle" font-size="9.2" font-weight="850" fill="var(--fg)">Tỉ khối đo: d(X/H₂) = ${dH2.toFixed(2)}</text>
          <text x="120" y="220" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">M(CO) = 28 · M(CO₂) = 44 · M(H₂) = 2</text>

          <rect x="234" y="14" width="272" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="370" y="32" text-anchor="middle" font-size="10.0" font-weight="850" fill="var(--fg)">Trục Khối Lượng Mol Trung Bình M̄(X)</text>
          <line x1="260" y1="150" x2="478" y2="150" stroke="var(--fg)" stroke-width="2.2" />
          <line x1="314.5" y1="146" x2="314.5" y2="154" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="369.0" y1="146" x2="369.0" y2="154" stroke="var(--muted)" stroke-width="1.2" />
          <circle cx="260" cy="150" r="5" fill="#0284c7" />
          <text x="260" y="170" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">28 (CO)</text>
          <circle cx="478" cy="150" r="5" fill="#7c3aed" />
          <text x="478" y="170" text-anchor="middle" font-size="9.3" font-weight="800" fill="#7c3aed">44 (CO₂)</text>
          <polygon points="${xCur.toFixed(1)},148 ${(xCur - 7).toFixed(1)},133 ${(xCur + 7).toFixed(1)},133" fill="#059669" />
          <text x="${clamp(xCur, 302, 438).toFixed(1)}" y="122" text-anchor="middle" font-size="9.6" font-weight="850" fill="#059669">M̄ = ${mAvg.toFixed(1)} (d = ${dH2.toFixed(1)})</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, 'Khối lượng CO₂ = 0.60 × 44 = 26.4 g')}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `🎈 <b>Hỗn hợp thử (0.80 mol):</b> <code>M̄ = ${mAvg.toFixed(2)} g/mol</code> → <code>d<sub>X/H₂</sub> = ${dH2.toFixed(2)}</code> (cần đạt <code>d = 20</code>); <code>m(CO₂)<sub>thử</sub> = ${mCO2.toFixed(2)} g</code>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> <code>M̄ = 40 g/mol</code> → <code>n(CO₂) = 0.60 mol</code> → <code>m(CO₂) = 0.60 × 44 = 26.4 g</code>.`;
        }
      } else {
        // 102-4: 16.8g Fe → 22.4g oxides (FeO, Fe3O4, Fe2O3) + V mL HCl 2.0 M → ans 350 mL
        const vMl = curVal;
        const nHCl = (vMl / 1000) * 2.0;
        const nODiss = Math.min(0.35, nHCl / 2);
        const pctDiss = Math.min(100, (nODiss / 0.35) * 100);
        ui.valEl.textContent = `Thể tích HCl 2.0 M nhỏ vào: ${vMl} mL`;

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="370" y="56" text-anchor="middle" font-size="9.3" font-weight="800" fill="#d97706">m(O oxit) = 22.4 − 16.8 = 5.6 g ⇒ n(O) = 0.35 mol</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="370" y="75" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">Bản chất hòa tan: O(oxit) + 2H⁺ ⟶ H₂O</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="370" y="214" text-anchor="middle" font-size="9.2" font-weight="750" fill="#7c3aed">Cần tối thiểu n(HCl) = 2 × 0.35 = 0.70 mol</text>`;
        }

        const oxR = Math.max(1.4, 5.2 * (1 - 0.82 * (pctDiss / 100)));
        ui.svg.innerHTML = `
          <rect x="14" y="14" width="212" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="120" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Chuẩn Độ Hòa Tan 22.4 g Oxit Sắt</text>
          <path d="M113,44 L127,44 L127,86 L122,94 L118,94 L113,86 Z" fill="#0284c7" fill-opacity="0.20" stroke="#0284c7" stroke-width="1.3" />
          <line x1="114" y1="54" x2="119" y2="54" stroke="#0284c7" stroke-width="1.1" />
          <line x1="114" y1="64" x2="119" y2="64" stroke="#0284c7" stroke-width="1.1" />
          <line x1="114" y1="74" x2="119" y2="74" stroke="#0284c7" stroke-width="1.1" />
          <line x1="111" y1="88" x2="129" y2="88" stroke="#475569" stroke-width="2.2" />
          <circle cx="120" cy="102" r="2.3" fill="#0284c7" />
          <circle cx="120" cy="112" r="2.3" fill="#0284c7" />
          <path d="M74,118 L166,118 L160,192 L80,192 Z" fill="#0d9488" fill-opacity="0.12" stroke="var(--fg)" stroke-width="1.6" />
          <path d="M77,140 Q120,145 163,140 L159,190 L81,190 Z" fill="#f59e0b" fill-opacity="0.20" />
          <circle cx="102" cy="183" r="${oxR.toFixed(1)}" fill="#7c2d12" />
          <circle cx="116" cy="184" r="${oxR.toFixed(1)}" fill="#9a3412" />
          <circle cx="130" cy="183" r="${oxR.toFixed(1)}" fill="#7c2d12" />
          <circle cx="142" cy="184" r="${(oxR * 0.85).toFixed(1)}" fill="#9a3412" />
          <text x="120" y="162" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Đã tan: ${pctDiss.toFixed(0)}% lượng oxit</text>
          <text x="120" y="216" text-anchor="middle" font-size="9.2" font-weight="750" fill="#0284c7">n(HCl đã nhỏ) = ${nHCl.toFixed(2)} mol</text>

          <rect x="234" y="14" width="272" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="370" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Quy Đổi Nguyên Tố (Fe + O) Với Axit</text>
          <text x="262" y="99" font-size="9.1" font-weight="800" fill="var(--fg)">Thành phần 22.4 g oxit: Fe (16.8 g) + O (5.6 g)</text>
          <rect x="262" y="106" width="150" height="20" rx="4" fill="#475569" />
          <rect x="412" y="106" width="64" height="20" rx="4" fill="#dc2626" />
          <text x="337" y="120" text-anchor="middle" font-size="9.1" font-weight="800" fill="#ffffff">Fe: 0.30 mol</text>
          <text x="444" y="120" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ffffff">O: 0.35</text>

          <text x="262" y="152" font-size="9.2" font-weight="800" fill="var(--fg)">Oxi đã ghép 2H⁺ tạo H₂O: ${nODiss.toFixed(2)} / 0.35 mol</text>
          <rect x="262" y="160" width="214" height="14" rx="4" fill="var(--card)" stroke="var(--border-bright)" />
          <rect x="262" y="160" width="${Math.max(4, 214 * (pctDiss / 100)).toFixed(1)}" height="14" rx="4" fill="#059669" />
          ${extra}
          ${svgStageBanner(stage, cfg.banners, 'Thể tích HCl 2.0 M vừa đủ: V = 350 mL')}
        `;
        if (stage < 4) {
          const rem = Math.max(0, 0.35 - nODiss);
          ui.readout.innerHTML = `🧪 <b>Nhỏ ${vMl} mL HCl 2.0 M (${nHCl.toFixed(2)} mol H⁺):</b> Hòa tan được <code>${nODiss.toFixed(2)} mol O</code> trong oxit, còn lại <code>${rem.toFixed(2)} mol O</code> chưa tan.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> <code>n(O) = 0.35 mol ⇒ n(HCl) = 0.70 mol ⇒ V = 350 mL</code> dung dịch <code>HCl 2.0 M</code>.`;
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
     ENGINE 103: DIAGONAL MIXING LEVER & SOLUBILITY CRYSTALLIZATION S(T)
     ======================================================================== */
  function mount103(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'mix_lever') {
        // 103-1 (mix 10% + 25% → 600g 15%, win 400g) or 103-2 (add solid 100% to 320g 15% → 20%, win 20g)
        let m1, m2, c1, c2, cTarget, cCur, mTot;
        if (cfg.subMode === 'two_sol') {
          m1 = curVal;
          m2 = 600 - m1;
          c1 = 10; c2 = 25; cTarget = 15;
          mTot = 600;
          cCur = (m1 * c1 + m2 * c2) / mTot;
          ui.valEl.textContent = `m(A 10%) = ${m1} g · m(B 25%) = ${m2} g`;
        } else {
          m1 = 320;
          m2 = curVal;
          c1 = 15; c2 = 100; cTarget = 20;
          mTot = m1 + m2;
          cCur = (m1 * c1 + m2 * c2) / mTot;
          ui.valEl.textContent = `Muối KNO₃ khan thêm vào: m = ${m2} g`;
        }

        const tilt = clamp((cCur - cTarget) * 1.6, -9, 9);
        let extra = '';
        if (stage >= 1) {
          extra += `<text x="370" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="370" y="72" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="370" y="216" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="212" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="120" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Cốc Pha Chế Dung Dịch Thực Nghiệm</text>
          <line x1="146" y1="54" x2="130" y2="184" stroke="#64748b" stroke-width="2.2" />
          <circle cx="147" cy="52" r="3.2" fill="#64748b" />
          <path d="M68,74 L172,74 L164,190 L76,190 Z" fill="#0284c7" fill-opacity="0.10" stroke="var(--fg)" stroke-width="1.6" />
          <path d="M72,110 Q120,115 168,110 L163,188 L77,188 Z" fill="#0284c7" fill-opacity="${clamp(cCur / 55, 0.16, 0.55).toFixed(2)}" />
          <path d="M72,110 Q120,115 168,110" fill="none" stroke="#0284c7" stroke-width="1.3" />
          <line x1="72" y1="100" x2="79" y2="100" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="73" y1="122" x2="80" y2="122" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="74" y1="144" x2="81" y2="144" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="75" y1="166" x2="82" y2="166" stroke="var(--muted)" stroke-width="1.1" />
          <text x="120" y="144" text-anchor="middle" font-size="10.8" font-weight="900" fill="var(--fg)">C% = ${cCur.toFixed(2)}%</text>
          <text x="120" y="164" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Tổng m(dd) = ${mTot} g</text>
          <text x="120" y="214" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">Mục tiêu nồng độ đích: ${cTarget}%</text>

          <rect x="234" y="14" width="272" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="370" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Đòn Bẩy Đường Chéo Quanh Mốc ${cTarget}%</text>
          <path d="M 344,120 A 20,20 0 0,1 380,120" fill="none" stroke="var(--border-bright)" stroke-width="1.2" stroke-dasharray="3,2" />
          <polygon points="354,174 370,174 362,138" fill="#d97706" />
          <g transform="rotate(${tilt.toFixed(1)}, 362, 138)">
            <line x1="266" y1="138" x2="474" y2="138" stroke="var(--fg)" stroke-width="2.8" />
            <circle cx="274" cy="125" r="13" fill="#0284c7" />
            <text x="274" y="129" text-anchor="middle" font-size="9.0" font-weight="850" fill="#ffffff">${c1}%</text>
            <circle cx="466" cy="125" r="13" fill="#7c3aed" />
            <text x="466" y="129" text-anchor="middle" font-size="9.0" font-weight="850" fill="#ffffff">${c2}%</text>
          </g>
          <text x="282" y="190" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">${m1} g</text>
          <text x="362" y="190" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">Đích ${cTarget}%</text>
          <text x="458" y="190" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">${m2} g</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `🧪 <b>Pha trộn thử:</b> Khối lượng chất tan = <code>${((mTot * cCur) / 100).toFixed(2)} g</code> trên <code>${mTot} g</code> dung dịch → <code>C%<sub>thử</sub> = ${cCur.toFixed(2)}%</code> (mục tiêu <code>${cTarget}%</code>).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else {
        // Solubility curve S(T) + Crystallization beaker (103-3 KNO3 anhydrous; 103-4 CuSO4.5H2O hydrate)
        const temp = curVal;
        let sCur, mCryst, crystLabel, crystColor;
        if (cfg.subMode === 'kno3') {
          const u = (temp - 20) / 60;
          sCur = 32 + 138 * (0.35 * u + 0.65 * u * u);
          if (Math.abs(temp - 20) < 0.2) sCur = 32;
          if (Math.abs(temp - 80) < 0.2) sCur = 170;
          mCryst = Math.max(0, 340 - 2 * sCur);
          crystLabel = 'KNO₃ khan';
          crystColor = '#0284c7';
        } else {
          // CuSO4: S(30)=25, S(85)=58; 316g at 85C ⇒ 116g CuSO4 + 200g H2O
          const u = (temp - 30) / 55;
          sCur = 25 + 33 * (0.45 * u + 0.55 * u * u);
          if (Math.abs(temp - 30) < 0.2) sCur = 25;
          if (Math.abs(temp - 85) < 0.2) sCur = 58;
          const xMol = Math.max(0, (11600 - 200 * sCur) / (16000 - 90 * sCur));
          mCryst = 250 * xMol;
          crystLabel = 'CuSO₄·5H₂O';
          crystColor = '#0284c7';
        }
        ui.valEl.textContent = `Nhiệt độ dung dịch: T = ${temp} °C`;

        const tMin = cfg.tLow, tMax = cfg.tHigh;
        const sMax = cfg.subMode === 'kno3' ? 185 : 70;
        const px = (t) => 54 + ((t - tMin) / (tMax - tMin)) * 224;
        const py = (s) => 188 - (s / sMax) * 110;

        const pts = [];
        for (let i = 0; i <= 24; i++) {
          const tt = tMin + ((tMax - tMin) * i) / 24;
          const uu = (tt - tMin) / (tMax - tMin);
          const ss = cfg.subMode === 'kno3'
            ? (32 + 138 * (0.35 * uu + 0.65 * uu * uu))
            : (25 + 33 * (0.45 * uu + 0.55 * uu * uu));
          pts.push(`${px(tt).toFixed(1)},${py(ss).toFixed(1)}`);
        }
        const curX = px(temp), curY = py(sCur);
        const pileH = clamp(mCryst * (cfg.subMode === 'kno3' ? 0.11 : 0.24), 2, 32);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="159" y="51" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="159" y="66" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="408" y="216" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="288" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="158" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Đường Cong Độ Tan S(T) (g / 100 g H₂O)</text>
          <line x1="52" y1="188" x2="284" y2="188" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="54" y1="74" x2="54" y2="190" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="50" y1="131" x2="54" y2="131" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="50" y1="84" x2="54" y2="84" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="166" y1="188" x2="166" y2="192" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="${curX.toFixed(1)}" y1="${curY.toFixed(1)}" x2="54" y2="${curY.toFixed(1)}" stroke="#0284c7" stroke-width="1.1" stroke-dasharray="3,2" />
          <polyline points="${pts.join(' ')}" fill="none" stroke="${crystColor}" stroke-width="2.4" />
          <line x1="${curX.toFixed(1)}" y1="${curY.toFixed(1)}" x2="${curX.toFixed(1)}" y2="188" stroke="#d97706" stroke-width="1.3" stroke-dasharray="3,2" />
          <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.4" />
          <text x="56" y="204" font-size="9.0" font-weight="750" fill="var(--muted)">${tMin} °C (S=${cfg.sLow})</text>
          <text x="282" y="204" text-anchor="end" font-size="9.0" font-weight="750" fill="var(--muted)">${tMax} °C (S=${cfg.sHigh})</text>
          <text x="168" y="220" text-anchor="middle" font-size="9.2" font-weight="800" fill="#dc2626">Tại ${temp} °C: S ≈ ${sCur.toFixed(1)} g / 100 g H₂O</text>

          <rect x="310" y="14" width="196" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="408" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Bể Đá Làm Lạnh Kết Tinh</text>
          <path d="M336,144 L480,144 L474,192 L342,192 Z" fill="#38bdf8" fill-opacity="0.16" stroke="#0284c7" stroke-width="1.2" />
          <polygon points="344,178 354,174 356,184 345,186" fill="#bae6fd" fill-opacity="0.7" />
          <polygon points="460,176 470,173 471,184 461,186" fill="#bae6fd" fill-opacity="0.7" />
          <path d="M354,66 L462,66 L454,184 L362,184 Z" fill="#0284c7" fill-opacity="0.12" stroke="var(--fg)" stroke-width="1.6" />
          <path d="M358,94 Q408,99 458,94 L453,182 L363,182 Z" fill="#38bdf8" fill-opacity="0.24" />
          <line x1="448" y1="50" x2="448" y2="152" stroke="#dc2626" stroke-width="2.2" />
          <circle cx="448" cy="154" r="4" fill="#dc2626" />
          <path d="M366,182 Q408,${(182 - pileH * 1.35).toFixed(1)} 450,182 Z" fill="${cfg.subMode === 'kno3' ? '#94a3b8' : '#0284c7'}" fill-opacity="0.86" />
          <polygon points="392,180 400,${(180 - pileH * 0.7).toFixed(1)} 408,180" fill="#ffffff" fill-opacity="0.35" />
          <polygon points="408,180 417,${(180 - pileH * 0.85).toFixed(1)} 426,180" fill="#ffffff" fill-opacity="0.35" />
          <text x="401" y="110" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Tinh thể tách ra</text>
          <text x="401" y="125" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0284c7">${crystLabel}</text>
          <text x="401" y="143" text-anchor="middle" font-size="9.8" font-weight="900" fill="#059669">${mCryst.toFixed(1)} g ↓</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `❄️ <b>Hạ nhiệt về ${temp} °C:</b> Độ tan <code>S ≈ ${sCur.toFixed(1)} g / 100 g H₂O</code> → Lượng tinh thể <code>${crystLabel}</code> lắng xuống đáy cốc = <b>${mCryst.toFixed(1)} g</b>.`;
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
     ENGINE 104: EYRING ENTHALPY PROFILE ΔH / Ea, CALORIMETER & KINETICS CURVE
     ======================================================================== */
  function mount104(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'calorimeter') {
        // 104-1 (CaO exo, win 5.6g ⇒ +13C) or 104-2 (NH4NO3 endo, win 16.0g ⇒ 19C)
        const mass = curVal;
        const nMol = mass / cfg.molarMass;
        const qKj = nMol * Math.abs(cfg.dH);
        const dT = qKj / cfg.heatCapKj;
        const tFinal = cfg.isExo ? (cfg.t0 + dT) : (cfg.t0 - dT);
        ui.valEl.textContent = `Khối lượng ${cfg.formula} thử: ${mass.toFixed(1)} g`;

        const yReact = cfg.isExo ? 106 : 158;
        const yProd = cfg.isExo ? 158 : 106;
        const yPeak = 56;
        const yPeakCat = 76;
        const colMain = cfg.isExo ? '#dc2626' : '#0284c7';
        const mercH = clamp(28 + (tFinal - 10) * 2.1, 14, 96);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="157" y="201" text-anchor="middle" font-size="9.1" font-weight="800" fill="${colMain}">${cfg.st1Text}</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="157" y="218" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="408" y="216" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
        }

        const dhTipY = cfg.isExo ? (yProd - 5) : (yProd + 5);
        ui.svg.innerHTML = `
          <rect x="14" y="14" width="288" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="158" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Giản Đồ Eyring (${cfg.isExo ? 'Tỏa Nhiệt ΔH &lt; 0' : 'Thu Nhiệt ΔH &gt; 0'})</text>
          <line x1="44" y1="180" x2="282" y2="180" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="44" y1="46" x2="44" y2="182" stroke="var(--fg)" stroke-width="1.4" />
          <polygon points="41,49 47,49 44,42" fill="var(--fg)" />
          <polygon points="280,177 280,183 287,180" fill="var(--fg)" />

          <line x1="88" y1="${yReact}" x2="268" y2="${yReact}" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="3,3" />
          <line x1="88" y1="${yPeak}" x2="148" y2="${yPeak}" stroke="#d97706" stroke-width="1.0" stroke-dasharray="3,2" />
          <path d="M 88,${yReact} C 114,${yReact} 124,${yPeakCat} 148,${yPeakCat} C 172,${yPeakCat} 184,${yProd} 208,${yProd}" fill="none" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,2.5" />
          <path d="M 50,${yReact} L 88,${yReact} C 114,${yReact} 122,${yPeak} 148,${yPeak} C 174,${yPeak} 184,${yProd} 208,${yProd} L 272,${yProd}" fill="none" stroke="${colMain}" stroke-width="2.4" />
          <circle cx="148" cy="${yPeak}" r="3.2" fill="${colMain}" />
          <text x="148" y="${yPeak - 6}" text-anchor="middle" font-size="9.0" font-weight="850" fill="var(--fg)">[‡]</text>
          <text x="184" y="${yPeakCat - 4}" font-size="9.0" font-weight="800" fill="#059669">Xúc tác</text>

          <line x1="90" y1="${yPeak + 3}" x2="90" y2="${yReact - 2}" stroke="#d97706" stroke-width="1.5" />
          <polygon points="87.5,${yPeak + 6} 92.5,${yPeak + 6} 90,${yPeak + 1}" fill="#d97706" />
          <polygon points="87.5,${yReact - 5} 92.5,${yReact - 5} 90,${yReact}" fill="#d97706" />
          <text x="84" y="${((yPeak + yReact) / 2 + 3).toFixed(1)}" text-anchor="end" font-size="9.1" font-weight="850" fill="#d97706">Eₐ</text>

          <text x="68" y="${yReact + 14}" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Chất đầu</text>
          <text x="242" y="${cfg.isExo ? (yProd + 14) : (yProd - 7)}" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Sản phẩm</text>
          <line x1="264" y1="${yReact}" x2="264" y2="${yProd}" stroke="#059669" stroke-width="1.8" />
          <polygon points="261,${dhTipY} 267,${dhTipY} 264,${yProd}" fill="#059669" />
          <text x="258" y="${((yReact + yProd) / 2 + 3).toFixed(1)}" text-anchor="end" font-size="9.1" font-weight="850" fill="#059669">ΔH=${cfg.dH > 0 ? '+' : ''}${cfg.dH}</text>

          <rect x="310" y="14" width="196" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="408" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Nhiệt Lượng Kế Cách Nhiệt</text>
          <rect x="334" y="84" width="104" height="6" rx="3" fill="#64748b" />
          <path d="M338,90 L434,90 L426,184 L346,184 Z" fill="var(--card)" stroke="var(--muted)" stroke-width="1.4" />
          <path d="M345,92 L427,92 L421,179 L351,179 Z" fill="${colMain}" fill-opacity="0.08" stroke="var(--fg)" stroke-width="1.5" />
          <path d="M348,116 Q386,121 424,116 L420,178 L352,178 Z" fill="${colMain}" fill-opacity="0.18" />
          <line x1="360" y1="62" x2="360" y2="168" stroke="#64748b" stroke-width="2" />
          <circle cx="360" cy="58" r="4" fill="none" stroke="#64748b" stroke-width="1.8" />

          <rect x="454" y="56" width="14" height="118" rx="7" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4" />
          <circle cx="461" cy="174" r="9.5" fill="${colMain}" />
          <rect x="458" y="${(174 - mercH).toFixed(1)}" width="6" height="${mercH.toFixed(1)}" rx="3" fill="${colMain}" />
          <line x1="468" y1="74" x2="473" y2="74" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="468" y1="94" x2="473" y2="94" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="468" y1="114" x2="473" y2="114" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="468" y1="134" x2="473" y2="134" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="468" y1="154" x2="473" y2="154" stroke="var(--muted)" stroke-width="1.1" />

          <text x="392" y="134" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Q = ${qKj.toFixed(2)} kJ</text>
          <text x="392" y="152" text-anchor="middle" font-size="9.8" font-weight="900" fill="${colMain}">${cfg.showDeltaOnly ? `ΔT = +${dT.toFixed(1)} °C` : `T = ${tFinal.toFixed(1)} °C`}</text>
          <text x="392" y="170" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">n = ${nMol.toFixed(2)} mol</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `🌡️ <b>Thử ${mass.toFixed(1)} g ${cfg.formula} (${nMol.toFixed(2)} mol):</b> Nhiệt trao đổi <code>Q = ${qKj.toFixed(2)} kJ</code> → Biến thiên <code>${cfg.isExo ? '+' : '−'}${dT.toFixed(2)} °C</code>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'kinetics_h2o2') {
        // 104-3: 2H2O2 ⇒ 2H2O + O2 in 0.10 L; at t=40s, n(O2)=0.030 mol ⇒ v(H2O2)=0.015 mol/(L.s)
        const tSec = curVal;
        const nO2 = +(0.030 * (tSec / 40) * (1.25 - 0.25 * (tSec / 40))).toFixed(4);
        const nH2O2 = 2 * nO2;
        const dC = nH2O2 / 0.10;
        const vAvg = tSec > 0 ? dC / tSec : 0;
        ui.valEl.textContent = `Thời gian khảo sát Δt = ${tSec} s`;

        const px = (t) => 54 + (t / 60) * 224;
        const py = (mol) => 186 - (mol / 0.095) * 106;
        const ptsO2 = [], ptsH2O2 = [];
        for (let s = 0; s <= 60; s += 5) {
          const o2 = 0.030 * (s / 40) * (1.25 - 0.25 * (s / 40));
          ptsO2.push(`${px(s).toFixed(1)},${py(o2).toFixed(1)}`);
          ptsH2O2.push(`${px(s).toFixed(1)},${py(2 * o2).toFixed(1)}`);
        }

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="160" y="52" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">Hệ số 2 : 1 ⇒ n(H₂O₂ pư) = 2 × n(O₂)</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="408" y="52" text-anchor="middle" font-size="9.1" font-weight="800" fill="#d97706">|ΔC(H₂O₂)| = n(H₂O₂) ÷ 0.10 L</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="408" y="216" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">Tại 40 s: |ΔC| = 0.60 M ÷ 40 s</text>`;
        }

        const syrW = clamp(nO2 * 2100, 6, 92);
        ui.svg.innerHTML = `
          <rect x="14" y="14" width="288" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="158" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Đồ Thị Động Học O₂ Sinh Ra &amp; H₂O₂ Mất Đi</text>
          <line x1="54" y1="186" x2="284" y2="186" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="54" y1="64" x2="54" y2="188" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="128.7" y1="186" x2="128.7" y2="190" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="203.3" y1="186" x2="203.3" y2="190" stroke="var(--muted)" stroke-width="1.2" />
          <line x1="54" y1="186" x2="${px(tSec).toFixed(1)}" y2="${py(nH2O2).toFixed(1)}" stroke="#059669" stroke-width="1.1" stroke-dasharray="3,2" />
          <polyline points="${ptsO2.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.2" />
          <polyline points="${ptsH2O2.join(' ')}" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4,2" />
          <circle cx="${px(tSec).toFixed(1)}" cy="${py(nO2).toFixed(1)}" r="4.5" fill="#0284c7" />
          <circle cx="${px(tSec).toFixed(1)}" cy="${py(nH2O2).toFixed(1)}" r="4.5" fill="#dc2626" />
          <text x="278" y="160" text-anchor="end" font-size="9.0" font-weight="800" fill="#0284c7">n(O₂)</text>
          <text x="278" y="82" text-anchor="end" font-size="9.0" font-weight="800" fill="#dc2626">n(H₂O₂ pư)</text>
          <text x="164" y="212" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">t = ${tSec} s → n(O₂) = ${nO2.toFixed(3)} mol</text>

          <rect x="310" y="14" width="196" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="408" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Bình Xúc Tác MnO₂ &amp; Xilanh O₂</text>
          <path d="M336,92 L348,92 L348,108 L364,142 L320,142 L336,108 Z" fill="#0284c7" fill-opacity="0.12" stroke="var(--fg)" stroke-width="1.4" />
          <polygon points="334,88 350,88 348,95 336,95" fill="#334155" />
          <circle cx="334" cy="138" r="2.5" fill="#1e293b" />
          <circle cx="342" cy="139" r="2.8" fill="#1e293b" />
          <circle cx="350" cy="138" r="2.5" fill="#1e293b" />
          <circle cx="340" cy="124" r="2.2" fill="#0284c7" />
          <circle cx="345" cy="115" r="2.4" fill="#0284c7" />
          <path d="M342,95 L342,78 L382,78 L382,108 L390,108" fill="none" stroke="#64748b" stroke-width="1.8" />

          <text x="436" y="88" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">O₂: ${nO2.toFixed(3)} mol</text>
          <rect x="390" y="96" width="96" height="24" rx="4" fill="var(--card)" stroke="#0284c7" stroke-width="1.3" />
          <rect x="390" y="96" width="${syrW.toFixed(1)}" height="24" rx="3" fill="#0284c7" fill-opacity="0.34" />
          <line x1="${(390 + syrW).toFixed(1)}" y1="97" x2="${(390 + syrW).toFixed(1)}" y2="119" stroke="#0f172a" stroke-width="2.4" />
          <line x1="414" y1="96" x2="414" y2="101" stroke="var(--muted)" stroke-width="1" />
          <line x1="438" y1="96" x2="438" y2="101" stroke="var(--muted)" stroke-width="1" />
          <line x1="462" y1="96" x2="462" y2="101" stroke="var(--muted)" stroke-width="1" />

          <text x="408" y="164" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">|ΔC(H₂O₂)| = ${dC.toFixed(3)} M</text>
          <text x="408" y="186" text-anchor="middle" font-size="9.6" font-weight="900" fill="#059669">v̄ = ${vAvg.toFixed(4)} mol/(L·s)</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, 'Tốc độ TB: v̄(H₂O₂) = 0.015 mol/(L·s)')}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `⏱️ <b>Khoảng Δt = ${tSec} s:</b> <code>n(O₂) = ${nO2.toFixed(3)} mol</code> → <code>n(H₂O₂ pư) = ${nH2O2.toFixed(3)} mol</code> trên <code>0.10 L</code> → <code>v̄ = ${vAvg.toFixed(4)} mol/(L·s)</code>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> Tại <code>Δt = 40 s</code>, <code>n(O₂) = 0.030 mol ⇒ |ΔC(H₂O₂)| = 0.60 M ⇒ v̄ = 0.015 mol/(L·s)</code>.`;
        }
      } else {
        // 104-4: Catalyst barrier drop dEa (slider 0..45, win 30 ⇒ E'_a,rev = 95 kJ/mol)
        const drop = curVal;
        const eaFwdCat = 85 - drop;
        const eaRevUncat = 125;
        const eaRevCat = eaFwdCat + 40;
        ui.valEl.textContent = `Độ hạ đỉnh rào thế do xúc tác: −${drop} kJ/mol`;

        const yR = 140, yP = 180;
        const yPeak0 = 55;
        const yPeakCat = yPeak0 + drop;

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="392" y="54" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">ΔH = −40 kJ/mol giữ nguyên bất biến!</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="392" y="72" text-anchor="middle" font-size="9.2" font-weight="800" fill="#d97706">E′(thuận) = 85 − ΔE = ${eaFwdCat} kJ/mol</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="392" y="216" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">E′(nghịch) = E′(thuận) − ΔH = ${eaFwdCat} + 40</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="492" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="152" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Giản Đồ Rào Thế Eyring Khi Có Xúc Tác Pt</text>
          <line x1="40" y1="202" x2="274" y2="202" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="40" y1="42" x2="40" y2="204" stroke="var(--fg)" stroke-width="1.5" />
          <polygon points="37,45 43,45 40,38" fill="var(--fg)" />
          <line x1="90" y1="${yR}" x2="256" y2="${yR}" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3,3" />
          <line x1="154" y1="${yPeakCat}" x2="232" y2="${yPeakCat}" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,2" />

          <path d="M 46,${yR} L 90,${yR} C 120,${yR} 128,${yPeak0} 154,${yPeak0} C 178,${yPeak0} 188,${yP} 212,${yP} L 268,${yP}" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3" />
          <path d="M 46,${yR} L 90,${yR} C 120,${yR} 128,${yPeakCat} 154,${yPeakCat} C 178,${yPeakCat} 188,${yP} 212,${yP} L 268,${yP}" fill="none" stroke="#059669" stroke-width="2.5" />
          <circle cx="154" cy="${yPeak0}" r="2.8" fill="#94a3b8" />
          <circle cx="154" cy="${yPeakCat}" r="3.4" fill="#059669" />
          <text x="142" y="${yPeak0 - 4}" text-anchor="end" font-size="9.0" font-weight="750" fill="var(--muted)">[‡]</text>
          <text x="68" y="${yR - 6}" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">A + B</text>
          <text x="244" y="${yP + 14}" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">C (−40)</text>

          <line x1="224" y1="${yPeakCat + 3}" x2="224" y2="${yP - 3}" stroke="#dc2626" stroke-width="1.8" />
          <polygon points="221,${yPeakCat + 6} 227,${yPeakCat + 6} 224,${yPeakCat + 1}" fill="#dc2626" />
          <polygon points="221,${yP - 6} 227,${yP - 6} 224,${yP - 1}" fill="#dc2626" />
          <text x="230" y="${((yPeakCat + yP) / 2 + 3).toFixed(1)}" font-size="9.0" font-weight="850" fill="#dc2626">E′ₙ=${eaRevCat}</text>

          <circle cx="356" cy="92" r="4.5" fill="#64748b" />
          <circle cx="374" cy="92" r="4.5" fill="#64748b" />
          <circle cx="392" cy="92" r="4.5" fill="#64748b" />
          <circle cx="410" cy="92" r="4.5" fill="#64748b" />
          <circle cx="428" cy="92" r="4.5" fill="#64748b" />
          <text x="442" y="95" font-size="9.0" font-weight="700" fill="var(--muted)">Bề mặt Pt</text>

          <rect x="290" y="106" width="204" height="90" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="392" y="128" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">Chưa XT: E(th)=85 · E(ng)=${eaRevUncat}</text>
          <text x="392" y="152" text-anchor="middle" font-size="9.4" font-weight="850" fill="#059669">Có XT (−${drop}): E′(thuận) = ${eaFwdCat} kJ/mol</text>
          <text x="392" y="178" text-anchor="middle" font-size="10.0" font-weight="900" fill="#dc2626">E′(nghịch) = ${eaRevCat} kJ/mol</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, 'Hạ 30 kJ/mol ⇒ E′(nghịch) = 55 + 40 = 95 kJ/mol')}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `⚡ <b>Hạ đỉnh rào thế ${drop} kJ/mol:</b> <code>E′<sub>a,thuận</sub> = ${eaFwdCat} kJ/mol</code>, <code>ΔH = −40 kJ/mol</code> → <code>E′<sub>a,nghịch</sub> = ${eaRevCat} kJ/mol</code>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> Khi xúc tác hạ đỉnh <code>30 kJ/mol</code>, <code>E′<sub>a,thuận</sub> = 55 kJ/mol</code> và <code>E′<sub>a,nghịch</sub> = 55 − (−40) = 95 kJ/mol</code>.`;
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
     ENGINE 105: AUTHENTIC LIEBIG COMBUSTION GLASSWARE TRAIN (QUARTZ + U-TUBE + KOH)
     ======================================================================== */
  function mount105(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      const state = cfg.compute(curVal);
      ui.valEl.textContent = state.sliderText;

      let extra = '';
      if (stage >= 1) {
        extra += `<text x="260" y="186" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
      }
      if (stage >= 2) {
        extra += `<text x="260" y="203" text-anchor="middle" font-size="9.1" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
      }
      if (stage >= 3) {
        extra += `<text x="260" y="220" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
      }

      ui.svg.innerHTML = `
        <rect x="14" y="14" width="492" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="260" y="32" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Dây Chuyền Phân Tích Nguyên Tố Liebig (Ống Đốt CuO – Ống U H₂SO₄ – Bình KOH)</text>

        <text x="33" y="72" text-anchor="middle" font-size="9.0" font-weight="800" fill="#dc2626">O₂ dư</text>
        <line x1="21" y1="83" x2="41" y2="83" stroke="#dc2626" stroke-width="1.8" />
        <polygon points="38,80 38,86 44,83" fill="#dc2626" />

        <line x1="46" y1="71" x2="174" y2="71" stroke="var(--fg)" stroke-width="1.8" />
        <line x1="46" y1="95" x2="174" y2="95" stroke="var(--fg)" stroke-width="1.8" />
        <rect x="46" y="72" width="128" height="22" fill="#dc2626" fill-opacity="0.08" />
        <polygon points="44,70 50,72 50,94 44,96" fill="#475569" />
        <polygon points="176,70 170,72 170,94 176,96" fill="#475569" />

        <polygon points="58,92 94,92 89,83 63,83" fill="#d97706" stroke="var(--fg)" stroke-width="1" />
        <ellipse cx="76" cy="83" rx="10" ry="3.2" fill="#ef4444" />

        <circle cx="116" cy="88" r="3.2" fill="#1e293b" />
        <circle cx="124" cy="87" r="3.2" fill="#334155" />
        <circle cx="132" cy="89" r="3.2" fill="#1e293b" />
        <circle cx="140" cy="87" r="3.2" fill="#334155" />
        <circle cx="148" cy="88" r="3.2" fill="#1e293b" />
        <circle cx="128" cy="81" r="3.0" fill="#475569" />
        <circle cx="138" cy="81" r="3.0" fill="#1e293b" />
        <text x="132" y="65" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Hạt CuO nóng</text>

        <path d="M68,118 Q76,95 84,118 Z" fill="#f97316" fill-opacity="0.88" />
        <path d="M72,118 Q76,105 80,118 Z" fill="#38bdf8" />
        <path d="M122,118 Q130,95 138,118 Z" fill="#f97316" fill-opacity="0.88" />
        <path d="M126,118 Q130,105 134,118 Z" fill="#38bdf8" />
        <line x1="60" y1="118" x2="148" y2="118" stroke="#64748b" stroke-width="2" />

        <text x="108" y="138" text-anchor="middle" font-size="9.1" font-weight="800" fill="#dc2626">${state.sampleTag}</text>
        <text x="108" y="154" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">O₂ pư: ${state.nO2.toFixed(2)} mol</text>

        <path d="M 176,83 L 214,83 L 214,56 L 238,56 L 238,70" fill="none" stroke="#64748b" stroke-width="2.1" />

        <text x="264" y="49" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0284c7">Ống U: H₂SO₄ đặc / CaCl₂</text>
        <path d="M 232,64 L 232,106 A 30,26 0 0,0 292,106 L 292,64 L 280,64 L 280,105 A 18,15 0 0,1 244,105 L 244,64 Z" fill="#0284c7" fill-opacity="0.14" stroke="#0284c7" stroke-width="1.6" />
        <rect x="231" y="60" width="14" height="5" rx="1.5" fill="#475569" />
        <rect x="279" y="60" width="14" height="5" rx="1.5" fill="#475569" />
        <circle cx="238" cy="84" r="3.4" fill="#38bdf8" />
        <circle cx="238" cy="98" r="3.4" fill="#0284c7" />
        <circle cx="246" cy="114" r="3.5" fill="#38bdf8" />
        <circle cx="262" cy="121" r="3.6" fill="#0284c7" />
        <circle cx="278" cy="114" r="3.5" fill="#38bdf8" />
        <circle cx="286" cy="98" r="3.4" fill="#0284c7" />
        <circle cx="286" cy="84" r="3.4" fill="#38bdf8" />
        <text x="262" y="144" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">H₂O: ${state.mH2O.toFixed(2)} g (${state.nH2O.toFixed(2)} mol)</text>
        <text x="262" y="160" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">⇒ n(H) = ${(2 * state.nH2O).toFixed(2)} mol</text>

        <path d="M 286,70 L 286,56 L 398,56 L 398,123" fill="none" stroke="#64748b" stroke-width="2.1" />

        <text x="418" y="49" text-anchor="middle" font-size="9.0" font-weight="850" fill="#059669">Bình sục dd KOH dư</text>
        <path d="M 382,72 L 392,64 L 428,64 L 438,72 L 438,126 Q 438,132 431,132 L 389,132 Q 382,132 382,126 Z" fill="var(--card)" stroke="#059669" stroke-width="1.6" />
        <path d="M 383,92 Q 410,96 437,92 L 437,126 Q 437,131 431,131 L 389,131 Q 383,131 383,126 Z" fill="#059669" fill-opacity="0.22" />
        <rect x="391" y="60" width="38" height="5" rx="1.5" fill="#475569" />
        <line x1="398" y1="65" x2="398" y2="123" stroke="#334155" stroke-width="2" />
        <path d="M 422,74 L 422,56 L 444,56" fill="none" stroke="#64748b" stroke-width="1.8" />
        <polygon points="442,53.5 442,58.5 448,56" fill="#64748b" />
        <circle cx="405" cy="121" r="2.6" fill="#059669" />
        <circle cx="411" cy="113" r="3.0" fill="#10b981" />
        <circle cx="407" cy="104" r="2.8" fill="#059669" />
        <circle cx="415" cy="98" r="2.4" fill="#10b981" />

        <text x="414" y="146" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">CO₂: ${state.mCO2.toFixed(2)} g (${state.nCO2.toFixed(2)} mol)</text>
        <text x="414" y="162" text-anchor="middle" font-size="9.0" font-weight="750" fill="#059669">⇒ n(C) = ${state.nCO2.toFixed(2)} mol</text>

        <line x1="28" y1="171" x2="492" y2="171" stroke="var(--border)" stroke-width="1" />
        ${extra}
        ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
      `;
      if (stage < 4) {
        ui.readout.innerHTML = state.readoutHtml;
      } else {
        ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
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
     ENGINE 106: PAPER CHROMATOGRAPHY (Rf), EXTRACTION (KD) & DISTILLATION
     ======================================================================== */
  function mount106(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'chromatography') {
        // 106-1 (baseline 1.5 cm, front up to 9.5 cm ⇒ d_dm = 8.0 cm, spot at 5.1 cm ⇒ Rf = 0.45)
        // 106-2 (d_dm up to 12.0 cm, RfA = 0.35, RfB = 0.75 ⇒ delta_d = 4.8 cm)
        const prog = curVal / 100;
        const baseCm = cfg.baseCm;
        const dDm = cfg.maxRunCm * prog;
        const yBottom = 204;
        const scalePx = cfg.pxPerCm;
        const yBase = yBottom - baseCm * scalePx;
        const yFront = yBase - dDm * scalePx;

        let spotsSvg = '';
        cfg.spots.forEach((sp) => {
          const dSp = dDm * sp.rf;
          const ySp = yBase - dSp * scalePx;
          spotsSvg += `
            <circle cx="94" cy="${ySp.toFixed(1)}" r="5.0" fill="${sp.color}" fill-opacity="0.88" />
            <line x1="100" y1="${ySp.toFixed(1)}" x2="110" y2="${ySp.toFixed(1)}" stroke="${sp.color}" stroke-width="1.2" />
            <text x="113" y="${(ySp + 3).toFixed(1)}" font-size="9.0" font-weight="800" fill="${sp.color}">${sp.name} (${(baseCm + dSp).toFixed(2)} cm)</text>
          `;
        });

        let rulerTicks = '';
        for (let k = 0; k <= 5; k++) {
          const ty = yBottom - k * 27;
          rulerTicks += `<line x1="31" y1="${ty}" x2="37" y2="${ty}" stroke="var(--muted)" stroke-width="1.1" />`;
        }

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="385" y="68" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="385" y="90" text-anchor="middle" font-size="9.1" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="385" y="210" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
        }

        ui.valEl.textContent = `Quãng đường dung môi chạy: ${dDm.toFixed(1)} cm`;
        ui.svg.innerHTML = `
          <rect x="14" y="14" width="242" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="135" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Bình Triển Khai Sắc Ký Giấy</text>
          <line x1="22" y1="45" x2="248" y2="45" stroke="#475569" stroke-width="2.6" />
          <rect x="24" y="46" width="222" height="170" rx="5" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4" />
          <path d="M26,197 Q135,200 244,197 L244,214 L26,214 Z" fill="#38bdf8" fill-opacity="0.32" />
          <line x1="31" y1="64" x2="31" y2="206" stroke="var(--muted)" stroke-width="1.1" />
          ${rulerTicks}
          <rect x="68" y="50" width="52" height="156" fill="#f8fafc" fill-opacity="0.18" stroke="var(--border-bright)" />
          <circle cx="94" cy="53" r="2.2" fill="#64748b" />
          <line x1="68" y1="${yBase.toFixed(1)}" x2="120" y2="${yBase.toFixed(1)}" stroke="var(--fg)" stroke-width="1.3" stroke-dasharray="3,2" />
          <text x="65" y="${(yBase + 3).toFixed(1)}" text-anchor="end" font-size="9.0" font-weight="750" fill="var(--muted)">Gốc</text>
          ${prog > 0.03 ? `<line x1="68" y1="${yFront.toFixed(1)}" x2="120" y2="${yFront.toFixed(1)}" stroke="#0284c7" stroke-width="1.6" />` : ''}
          ${spotsSvg}

          <rect x="264" y="14" width="242" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="385" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Thước Đo Quy Chiếu Vạch Xuất Phát</text>
          <rect x="276" y="110" width="218" height="74" rx="7" fill="var(--card)" stroke="var(--border)" />
          <text x="385" y="132" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">d(dung môi từ vạch chì) = ${dDm.toFixed(2)} cm</text>
          <text x="385" y="154" text-anchor="middle" font-size="9.3" font-weight="850" fill="#059669">${cfg.liveMetric(dDm)}</text>
          <text x="385" y="174" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">Rf = d(chất) ÷ d(dung môi) bất biến!</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `📏 <b>Đang chạy dung môi (${dDm.toFixed(2)} cm từ vạch xuất phát):</b> ${cfg.liveMetric(dDm)}.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'extraction') {
        // 106-3: Separatory funnel I2 extraction (0.60g in 100 mL water, KD=8, win n=2 ⇒ 0.024 g)
        const nSplits = curVal;
        const vEach = 100 / nSplits;
        const q = 100 / (100 + 8.0 * vEach);
        const mRem = 0.60 * Math.pow(q, nSplits);
        const mExt = 0.60 - mRem;
        ui.valEl.textContent = `Chia 100 mL dung môi thành ${nSplits} lần × ${vEach.toFixed(1)} mL`;

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="375" y="60" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">KD = C(hc) ÷ C(nước) = 8.0 (tỉ số nồng độ!)</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="375" y="80" text-anchor="middle" font-size="9.1" font-weight="750" fill="#d97706">Mỗi lần 50 mL: q = 100 ÷ (100 + 8×50) = 0.20</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="375" y="212" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">Lần 1 còn 0.120 g → Lần 2 còn 0.120 × 0.20</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="222" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="125" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Phễu Chiết Lỏng – Lỏng (I₂)</text>
          <line x1="42" y1="48" x2="42" y2="202" stroke="#64748b" stroke-width="2.4" />
          <line x1="42" y1="96" x2="88" y2="96" stroke="#64748b" stroke-width="2" />
          <polygon points="116,46 134,46 131,56 119,56" fill="#64748b" />
          <path d="M70,56 L180,56 L163,138 L131,166 L119,166 L87,138 Z" fill="none" stroke="var(--fg)" stroke-width="1.8" />
          <path d="M74,70 Q125,74 176,70 L169,108 L81,108 Z" fill="#9333ea" fill-opacity="${clamp(0.22 + mExt, 0.28, 0.78).toFixed(2)}" />
          <path d="M81,108 L169,108 L162,138 L131,164 L119,164 L88,138 Z" fill="#d97706" fill-opacity="${clamp(0.14 + mRem * 1.2, 0.14, 0.72).toFixed(2)}" />
          <line x1="112" y1="170" x2="138" y2="170" stroke="#475569" stroke-width="3.2" />
          <circle cx="139" cy="170" r="3.2" fill="#0284c7" />
          <line x1="125" y1="166" x2="125" y2="184" stroke="var(--fg)" stroke-width="2.6" />
          <circle cx="125" cy="190" r="2.2" fill="#d97706" />
          <path d="M104,186 L146,186 L143,204 L107,204 Z" fill="none" stroke="var(--muted)" stroke-width="1.3" />
          <text x="125" y="93" text-anchor="middle" font-size="9.1" font-weight="850" fill="#ffffff">Hữu cơ: ${mExt.toFixed(3)} g</text>
          <text x="125" y="127" text-anchor="middle" font-size="9.0" font-weight="850" fill="var(--fg)">Nước: ${mRem.toFixed(3)} g</text>
          <text x="125" y="220" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Đầu: 0.600 g I₂ / 100 mL H₂O</text>

          <rect x="244" y="14" width="262" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="375" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">So Sánh Lượng I₂ Sót Lại Trong Nước</text>
          <rect x="262" y="100" width="226" height="86" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="375" y="123" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Hệ số sót mỗi bậc: q = ${q.toFixed(3)}</text>
          <text x="375" y="147" text-anchor="middle" font-size="10.0" font-weight="900" fill="#dc2626">I₂ còn lại sau ${nSplits} lần: ${mRem.toFixed(4)} g</text>
          <text x="375" y="170" text-anchor="middle" font-size="9.2" font-weight="800" fill="#059669">Hiệu suất thu hồi: ${((mExt / 0.60) * 100).toFixed(1)}%</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, 'Sau 2 lần chiết × 50 mL: còn sót 0.024 g I₂')}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `🧪 <b>Phương án chiết ${nSplits} lần × ${vEach.toFixed(1)} mL:</b> Mỗi bậc còn lại tỉ phần <code>q = ${q.toFixed(3)}</code> → Sau ${nSplits} bậc lớp nước còn <b>${mRem.toFixed(4)} g I₂</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> Với <code>2</code> lần chiết × <code>50 mL</code>, <code>q = 0.20</code> → Lượng <code>I₂</code> sót lại = <code>0.60 × 0.20² = 0.024 g</code>.`;
        }
      } else {
        // 106-4: Fractional distillation 250g crude (100g EtOH, 135g H2O, 15g Glycerol ⇒ 6%)
        const mDist = curVal;
        const mPot = 250 - mDist;
        const mEtDist = 0.95 * mDist;
        const mWaDist = 0.05 * mDist;
        const mEtPot = 100 - mEtDist;
        const mWaPot = 135 - mWaDist;
        ui.valEl.textContent = `Lượng dịch cất đã hứng (≤ 80 °C): ${mDist} g`;

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="376" y="58" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">Khi hứng đủ 100 g dịch cất ⇒ Bình đun còn 150 g</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="376" y="78" text-anchor="middle" font-size="9.1" font-weight="750" fill="#d97706">Glixerol (sôi 290 °C) nằm lại 100% ở bình đun!</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="376" y="212" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">m(glixerol) = 150 − (5.0 + 130.0) = 15.0 g</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="224" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="126" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Hệ Chưng Cất Phân Đoạn (78–80 °C)</text>
          <path d="M62,196 Q68,180 74,196 Z" fill="#f97316" />
          <circle cx="68" cy="154" r="27" fill="#d97706" fill-opacity="0.18" stroke="var(--fg)" stroke-width="1.6" />
          <path d="M43,158 Q68,162 93,158 A 26,26 0 0,1 43,158 Z" fill="#d97706" fill-opacity="0.32" />
          <circle cx="62" cy="166" r="2.2" fill="#fbbf24" />
          <circle cx="73" cy="162" r="2.4" fill="#fbbf24" />
          <rect x="61" y="76" width="14" height="52" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="62" y1="92" x2="68" y2="96" stroke="#64748b" stroke-width="1.2" />
          <line x1="74" y1="102" x2="68" y2="106" stroke="#64748b" stroke-width="1.2" />
          <line x1="62" y1="112" x2="68" y2="116" stroke="#64748b" stroke-width="1.2" />
          <line x1="68" y1="54" x2="68" y2="86" stroke="#dc2626" stroke-width="1.8" />
          <circle cx="68" cy="87" r="3" fill="#dc2626" />

          <line x1="75" y1="86" x2="180" y2="132" stroke="#64748b" stroke-width="2.2" />
          <path d="M92,87 L160,117 L155,128 L87,98 Z" fill="#0284c7" fill-opacity="0.24" stroke="#0284c7" stroke-width="1.4" />
          <line x1="150" y1="126" x2="144" y2="140" stroke="#0284c7" stroke-width="2" />
          <polygon points="146.5,129 151.5,131 151,125" fill="#0284c7" />
          <text x="132" y="153" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">H₂O vào ↑</text>
          <line x1="98" y1="90" x2="104" y2="75" stroke="#0284c7" stroke-width="2" />
          <polygon points="101,77 106,79 105,73" fill="#0284c7" />
          <text x="109" y="72" font-size="9.0" font-weight="800" fill="#0284c7">H₂O ra</text>
          <circle cx="182" cy="140" r="2.3" fill="#059669" />
          <path d="M174,146 L198,146 L208,186 L164,186 Z" fill="#059669" fill-opacity="0.22" stroke="var(--fg)" stroke-width="1.5" />

          <text x="68" y="156" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">${mPot.toFixed(0)} g</text>
          <text x="68" y="214" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">Bình cầu đun</text>
          <text x="186" y="174" text-anchor="middle" font-size="9.1" font-weight="850" fill="#059669">${mDist.toFixed(0)} g</text>
          <text x="186" y="214" text-anchor="middle" font-size="9.0" font-weight="750" fill="#059669">Bình hứng</text>
          <text x="172" y="96" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">Sinh hàn Liebig</text>

          <rect x="246" y="14" width="260" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="376" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Kiểm Toán Cân Bằng Vật Chất (250 g)</text>
          <rect x="256" y="96" width="240" height="92" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="376" y="118" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">Dịch cất (95%): ${mEtDist.toFixed(1)} g EtOH + ${mWaDist.toFixed(1)} g H₂O</text>
          <text x="376" y="142" text-anchor="middle" font-size="9.1" font-weight="800" fill="#d97706">Bình đun còn: ${mEtPot.toFixed(1)} g EtOH + ${mWaPot.toFixed(1)} g H₂O</text>
          <text x="376" y="166" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">+ Cặn sôi cao (Glixerol 290 °C) không bay hơi</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, '%m(glixerol) = 15.0 ÷ 250 × 100% = 6%')}
        `;
        if (stage < 4) {
          ui.readout.innerHTML = `⚗️ <b>Đã cất ${mDist} g sang bình hứng:</b> Bình cầu đun còn lại <b>${mPot} g</b> hỗn hợp lỏng (chứa etanol sót, nước và toàn bộ glixerol không bay hơi).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> Khi hứng <code>100 g</code> dịch cất, bình đun còn <code>150 g</code> → <code>m(glixerol) = 150 − 135 = 15.0 g</code> (<code>6%</code> của <code>250 g</code>).`;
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
     ENGINE 201: PERIODIC TABLE, RADIAL SHELLS & AUFBAU 3d/4s ORBITAL DIAGRAM
     ======================================================================== */
  const ELEMENTS_36 = [
    null,
    { z: 1, s: 'H', p: 1, g: 'IA', cfg: '1s¹', ep: 0, s4: 0, sh: [1], d3: 0, s3: 0, p3: 0 },
    { z: 2, s: 'He', p: 1, g: 'VIIIA', cfg: '1s²', ep: 0, s4: 0, sh: [2], d3: 0, s3: 0, p3: 0 },
    { z: 3, s: 'Li', p: 2, g: 'IA', cfg: '[He] 2s¹', ep: 0, s4: 0, sh: [2, 1], d3: 0, s3: 0, p3: 0 },
    { z: 4, s: 'Be', p: 2, g: 'IIA', cfg: '[He] 2s²', ep: 0, s4: 0, sh: [2, 2], d3: 0, s3: 0, p3: 0 },
    { z: 5, s: 'B', p: 2, g: 'IIIA', cfg: '[He] 2s² 2p¹', ep: 1, s4: 0, sh: [2, 3], d3: 0, s3: 0, p3: 0 },
    { z: 6, s: 'C', p: 2, g: 'IVA', cfg: '[He] 2s² 2p²', ep: 2, s4: 0, sh: [2, 4], d3: 0, s3: 0, p3: 0 },
    { z: 7, s: 'N', p: 2, g: 'VA', cfg: '[He] 2s² 2p³', ep: 3, s4: 0, sh: [2, 5], d3: 0, s3: 0, p3: 0 },
    { z: 8, s: 'O', p: 2, g: 'VIA', cfg: '[He] 2s² 2p⁴', ep: 4, s4: 0, sh: [2, 6], d3: 0, s3: 0, p3: 0 },
    { z: 9, s: 'F', p: 2, g: 'VIIA', cfg: '[He] 2s² 2p⁵', ep: 5, s4: 0, sh: [2, 7], d3: 0, s3: 0, p3: 0 },
    { z: 10, s: 'Ne', p: 2, g: 'VIIIA', cfg: '1s² 2s² 2p⁶', ep: 6, s4: 0, sh: [2, 8], d3: 0, s3: 0, p3: 0 },
    { z: 11, s: 'Na', p: 3, g: 'IA', cfg: '[Ne] 3s¹', ep: 6, s4: 0, sh: [2, 8, 1], d3: 0, s3: 1, p3: 0 },
    { z: 12, s: 'Mg', p: 3, g: 'IIA', cfg: '1s² 2s² 2p⁶ 3s²', ep: 6, s4: 0, sh: [2, 8, 2], d3: 0, s3: 2, p3: 0 },
    { z: 13, s: 'Al', p: 3, g: 'IIIA', cfg: '1s² 2s² 2p⁶ 3s² 3p¹', ep: 7, s4: 0, sh: [2, 8, 3], d3: 0, s3: 2, p3: 1 },
    { z: 14, s: 'Si', p: 3, g: 'IVA', cfg: '[Ne] 3s² 3p²', ep: 8, s4: 0, sh: [2, 8, 4], d3: 0, s3: 2, p3: 2 },
    { z: 15, s: 'P', p: 3, g: 'VA', cfg: '[Ne] 3s² 3p³', ep: 9, s4: 0, sh: [2, 8, 5], d3: 0, s3: 2, p3: 3 },
    { z: 16, s: 'S', p: 3, g: 'VIA', cfg: '1s² 2s² 2p⁶ 3s² 3p⁴', ep: 10, s4: 0, sh: [2, 8, 6], d3: 0, s3: 2, p3: 4 },
    { z: 17, s: 'Cl', p: 3, g: 'VIIA', cfg: '1s² 2s² 2p⁶ 3s² 3p⁵', ep: 11, s4: 0, sh: [2, 8, 7], d3: 0, s3: 2, p3: 5 },
    { z: 18, s: 'Ar', p: 3, g: 'VIIIA', cfg: '1s² 2s² 2p⁶ 3s² 3p⁶', ep: 12, s4: 0, sh: [2, 8, 8], d3: 0, s3: 2, p3: 6 },
    { z: 19, s: 'K', p: 4, g: 'IA', cfg: '[Ar] 4s¹', ep: 12, s4: 1, sh: [2, 8, 8, 1], d3: 0 },
    { z: 20, s: 'Ca', p: 4, g: 'IIA', cfg: '[Ar] 4s²', ep: 12, s4: 2, sh: [2, 8, 8, 2], d3: 0 },
    { z: 21, s: 'Sc', p: 4, g: 'IIIB', cfg: '[Ar] 3d¹ 4s²', ep: 12, s4: 2, sh: [2, 8, 9, 2], d3: 1 },
    { z: 22, s: 'Ti', p: 4, g: 'IVB', cfg: '[Ar] 3d² 4s²', ep: 12, s4: 2, sh: [2, 8, 10, 2], d3: 2 },
    { z: 23, s: 'V', p: 4, g: 'VB', cfg: '[Ar] 3d³ 4s²', ep: 12, s4: 2, sh: [2, 8, 11, 2], d3: 3 },
    { z: 24, s: 'Cr', p: 4, g: 'VIB', cfg: '[Ar] 3d⁵ 4s¹ ★', ep: 12, s4: 1, sh: [2, 8, 13, 1], d3: 5 },
    { z: 25, s: 'Mn', p: 4, g: 'VIIB', cfg: '[Ar] 3d⁵ 4s²', ep: 12, s4: 2, sh: [2, 8, 13, 2], d3: 5 },
    { z: 26, s: 'Fe', p: 4, g: 'VIIIB', cfg: '[Ar] 3d⁶ 4s²', ep: 12, s4: 2, sh: [2, 8, 14, 2], d3: 6 },
    { z: 27, s: 'Co', p: 4, g: 'VIIIB', cfg: '[Ar] 3d⁷ 4s²', ep: 12, s4: 2, sh: [2, 8, 15, 2], d3: 7 },
    { z: 28, s: 'Ni', p: 4, g: 'VIIIB', cfg: '[Ar] 3d⁸ 4s²', ep: 12, s4: 2, sh: [2, 8, 16, 2], d3: 8 },
    { z: 29, s: 'Cu', p: 4, g: 'IB', cfg: '[Ar] 3d¹⁰ 4s¹ ★', ep: 12, s4: 1, sh: [2, 8, 18, 1], d3: 10 },
    { z: 30, s: 'Zn', p: 4, g: 'IIB', cfg: '[Ar] 3d¹⁰ 4s²', ep: 12, s4: 2, sh: [2, 8, 18, 2], d3: 10 },
    { z: 31, s: 'Ga', p: 4, g: 'IIIA', cfg: '[Ar] 3d¹⁰ 4s² 4p¹', ep: 13, s4: 2, sh: [2, 8, 18, 3], d3: 10 },
    { z: 32, s: 'Ge', p: 4, g: 'IVA', cfg: '[Ar] 3d¹⁰ 4s² 4p²', ep: 14, s4: 2, sh: [2, 8, 18, 4], d3: 10 },
    { z: 33, s: 'As', p: 4, g: 'VA', cfg: '[Ar] 3d¹⁰ 4s² 4p³', ep: 15, s4: 2, sh: [2, 8, 18, 5], d3: 10 },
    { z: 34, s: 'Se', p: 4, g: 'VIA', cfg: '[Ar] 3d¹⁰ 4s² 4p⁴', ep: 16, s4: 2, sh: [2, 8, 18, 6], d3: 10 },
    { z: 35, s: 'Br', p: 4, g: 'VIIA', cfg: '[Ar] 3d¹⁰ 4s² 4p⁵', ep: 17, s4: 2, sh: [2, 8, 18, 7], d3: 10 },
    { z: 36, s: 'Kr', p: 4, g: 'VIIIA', cfg: '[Ar] 3d¹⁰ 4s² 4p⁶', ep: 18, s4: 2, sh: [2, 8, 18, 8], d3: 10 }
  ];

  function drawOrbitalBoxes(x0, y0, nBoxes, nElec, label, accentCol) {
    const bw = 24, bh = 24;
    let out = '';
    for (let i = 0; i < nBoxes; i++) {
      const bx = x0 + i * bw;
      out += `<rect x="${bx}" y="${y0}" width="${bw}" height="${bh}" fill="var(--card)" stroke="${accentCol}" stroke-width="1.3" />`;
      const hasUp = nElec > i;
      const hasDn = nElec > (nBoxes + i);
      if (hasUp) {
        const ax = hasDn ? (bx + 8.5) : (bx + 12);
        out += `<polyline points="${ax},${y0 + 20} ${ax},${y0 + 4} ${ax - 3.2},${y0 + 8.5}" fill="none" stroke="${accentCol}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />`;
      }
      if (hasDn) {
        const ax = bx + 15.5;
        out += `<polyline points="${ax},${y0 + 4} ${ax},${y0 + 20} ${ax + 3.2},${y0 + 15.5}" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />`;
      }
    }
    const midX = x0 + (nBoxes * bw) / 2;
    out += `<text x="${midX.toFixed(1)}" y="${y0 + bh + 13}" text-anchor="middle" font-size="9.0" font-weight="800" fill="${accentCol}">${label}</text>`;
    return out;
  }

  function mount201(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      const z = clamp(Math.round(curVal), 1, 36);
      const el = ELEMENTS_36[z];
      const hideZ = Boolean(cfg.maskZPreWin && stage < 4 && z === cfg.slider.win);
      const hideEp = Boolean(cfg.maskEpPreWin && stage < 4);
      const zDisp = hideZ ? 'Z = ?' : `Z = ${z}`;
      ui.valEl.textContent = hideZ
        ? `Đang soi ${el.s} (${zDisp} — Chu kỳ ${el.p}, Nhóm ${el.g})`
        : `Đang soi Z = ${z} (${el.s} — Chu kỳ ${el.p}, Nhóm ${el.g})`;

      const activeHi = (Array.isArray(cfg.stageHighlights) && cfg.stageHighlights[stage])
        ? cfg.stageHighlights[stage]
        : (stage >= 2 ? (cfg.highlightSet || []) : []);

      // 8 Main-Group Columns (IA .. VIIIA) for Periods 2, 3, and 4A
      const groupHeadersA = ['IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA'];
      const mainRows = [
        [3, 4, 5, 6, 7, 8, 9, 10],
        [11, 12, 13, 14, 15, 16, 17, 18],
        [19, 20, 31, 32, 33, 34, 35, 36]
      ];
      let cellsSvg = '';
      groupHeadersA.forEach((gh, cIdx) => {
        const hx = 20 + cIdx * 27.5 + 12.75;
        cellsSvg += `<text x="${hx.toFixed(1)}" y="43" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">${gh}</text>`;
      });

      mainRows.forEach((rArr, rIdx) => {
        const cy = 47 + rIdx * 22;
        rArr.forEach((zz, cIdx) => {
          const cx = 20 + cIdx * 27.5;
          const item = ELEMENTS_36[zz];
          const isCur = zz === z;
          const isHi = activeHi.includes(zz);
          const fill = isCur ? '#0284c7' : (isHi ? '#059669' : 'var(--card)');
          const txtCol = (isCur || isHi) ? '#ffffff' : 'var(--fg)';
          cellsSvg += `
            <g data-n="${zz}" style="cursor:pointer;">
              <rect x="${cx.toFixed(1)}" y="${cy}" width="25.5" height="20" rx="3.5" fill="${fill}" stroke="${isCur ? '#0284c7' : 'var(--border-bright)'}" stroke-width="${isCur ? '1.8' : '1'}" />
              <text x="${(cx + 12.75).toFixed(1)}" y="${cy + 13.8}" text-anchor="middle" font-size="9.2" font-weight="850" fill="${txtCol}">${item.s}</text>
            </g>
          `;
        });
      });
      // Marker indicating insertion of d-block between 20 Ca (IIA) and 31 Ga (IIIA)
      cellsSvg += `<line x1="74" y1="90" x2="74" y2="115" stroke="#d97706" stroke-width="1.5" stroke-dasharray="2.5,1.5" />`;

      // Separated d-Block Transition Metal Strip (Chu kỳ 4 — Nhóm B)
      const dBlock = [
        { z: 21, gh: 'IIIB' },
        { z: 22, gh: 'IVB' },
        { z: 24, gh: 'VIB' },
        { z: 26, gh: 'VIIIB' },
        { z: 29, gh: 'IB' },
        { z: 30, gh: 'IIB' }
      ];
      cellsSvg += `<rect x="20" y="115" width="218" height="44" rx="5" fill="var(--card)" fill-opacity="0.55" stroke="var(--border-bright)" stroke-dasharray="3,2" />`;
      dBlock.forEach((dItem, idx) => {
        const cx = 23 + idx * 36;
        const cy = 132;
        const zz = dItem.z;
        const item = ELEMENTS_36[zz];
        const isCur = zz === z;
        const isHi = activeHi.includes(zz);
        const fill = isCur ? '#0284c7' : (isHi ? '#059669' : 'var(--card)');
        const txtCol = (isCur || isHi) ? '#ffffff' : 'var(--fg)';
        cellsSvg += `
          <text x="${cx + 16}" y="128" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">${dItem.gh}</text>
          <g data-n="${zz}" style="cursor:pointer;">
            <rect x="${cx}" y="${cy}" width="32" height="22" rx="3.5" fill="${fill}" stroke="${isCur ? '#0284c7' : 'var(--border-bright)'}" stroke-width="${isCur ? '1.8' : '1'}" />
            <text x="${cx + 16}" y="${cy + 14.8}" text-anchor="middle" font-size="9.0" font-weight="850" fill="${txtCol}">${zz}${item.s}</text>
          </g>
        `;
      });

      // Compact radial concentric shell rings in bottom-left of Left Panel
      const rcx = 46, rcy = 195;
      let radialSvg = `<circle cx="${rcx}" cy="${rcy}" r="4.5" fill="#dc2626" />`;
      const sRadii = [9.5, 15, 20.5, 26];
      el.sh.forEach((cnt, sIdx) => {
        const rr = sRadii[sIdx];
        radialSvg += `<circle cx="${rcx}" cy="${rcy}" r="${rr}" fill="none" stroke="var(--border-bright)" stroke-width="1.0" stroke-dasharray="2.5,2" />`;
        const showDots = Math.min(cnt, 8);
        for (let k = 0; k < showDots; k++) {
          const ang = (2 * Math.PI * k) / showDots - Math.PI / 2;
          radialSvg += `<circle cx="${(rcx + rr * Math.cos(ang)).toFixed(1)}" cy="${(rcy + rr * Math.sin(ang)).toFixed(1)}" r="1.7" fill="#0284c7" />`;
        }
      });

      // Accurate Aufbau quantum orbital boxes for ALL elements Z = 1..36
      let orbitalSvg = '';
      if (z <= 2) {
        orbitalSvg += drawOrbitalBoxes(368, 70, 1, z, `1s (${z}e)`, '#0284c7');
      } else if (z <= 10) {
        const e2s = Math.min(2, Math.max(0, z - 2));
        const e2p = Math.max(0, z - 4);
        orbitalSvg += drawOrbitalBoxes(292, 70, 1, 2, '1s (2e)', '#64748b');
        orbitalSvg += drawOrbitalBoxes(338, 70, 1, e2s, `2s (${e2s}e)`, '#d97706');
        orbitalSvg += drawOrbitalBoxes(384, 70, 3, e2p, `2p (${e2p}e)`, '#0284c7');
      } else if (z <= 18) {
        const e3s = el.s3 || 0;
        const e3p = el.p3 || 0;
        orbitalSvg += drawOrbitalBoxes(274, 70, 3, 6, '2p (6e)', '#7c3aed');
        orbitalSvg += drawOrbitalBoxes(364, 70, 1, e3s, `3s (${e3s}e)`, '#d97706');
        orbitalSvg += drawOrbitalBoxes(404, 70, 3, e3p, `3p (${e3p}e)`, '#0284c7');
      } else if (z <= 30) {
        const isAnom = (z === 24 || z === 29);
        const col3d = isAnom ? '#059669' : '#0284c7';
        orbitalSvg += drawOrbitalBoxes(286, 70, 5, el.d3, `3d (${el.d3}e)`, col3d);
        orbitalSvg += drawOrbitalBoxes(428, 70, 1, el.s4, `4s (${el.s4}e)`, '#d97706');
      } else {
        const e4p = z - 30;
        orbitalSvg += `
          <rect x="274" y="70" width="54" height="24" rx="4" fill="var(--card)" stroke="#059669" stroke-width="1.3" />
          <text x="301" y="85.5" text-anchor="middle" font-size="9.0" font-weight="850" fill="#059669">3d¹⁰</text>
          <text x="301" y="107" text-anchor="middle" font-size="9.0" font-weight="800" fill="#059669">Bão hòa</text>
        `;
        orbitalSvg += drawOrbitalBoxes(342, 70, 1, 2, '4s (2e)', '#d97706');
        orbitalSvg += drawOrbitalBoxes(384, 70, 3, e4p, `4p (${e4p}e)`, '#0284c7');
      }

      const pSummary = hideEp
        ? 'Đếm e trên 2p &amp; 3p'
        : `Tổng e(p): ${el.ep}e`;
      const shSummary = hideZ
        ? `${el.sh[el.sh.length - 1]}e lớp ngoài cùng`
        : `Lớp vỏ: (${el.sh.join(', ')})`;

      let extra = '';
      if (stage >= 1) {
        extra += `<text x="380" y="162" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
      }
      if (stage >= 2) {
        extra += `<text x="380" y="184" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
      }
      if (stage >= 3) {
        extra += `<text x="380" y="206" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
      }

      ui.svg.innerHTML = `
        <rect x="14" y="14" width="232" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="130" y="30" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Bảng Tuần Hoàn Căn Đúng Cột Nhóm</text>
        ${cellsSvg}
        ${radialSvg}
        <text x="158" y="180" text-anchor="middle" font-size="9.2" font-weight="850" fill="#0284c7">${el.s} (${zDisp}) · Chu kỳ ${el.p}</text>
        <text x="158" y="197" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Nhóm ${el.g} · ${pSummary}</text>
        <text x="158" y="214" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">${shSummary}</text>

        <rect x="254" y="14" width="252" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="380" y="30" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Giản Đồ Ô Lượng Tử Orbital &amp; Spin (↑↓)</text>
        <text x="380" y="54" text-anchor="middle" font-size="9.8" font-weight="900" fill="#059669">${el.s} (${zDisp}) : ${el.cfg}</text>
        ${orbitalSvg}
        <text x="380" y="132" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">${cfg.metricLine(el, stage)}</text>
        <line x1="268" y1="143" x2="492" y2="143" stroke="var(--border)" stroke-width="1" />
        ${extra}
        ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
      `;

      ui.svg.querySelectorAll('[data-n]').forEach((node) => {
        node.addEventListener('click', () => {
          curVal = parseInt(node.getAttribute('data-n'), 10);
          ui.slider.value = String(curVal);
          render();
        });
      });

      if (stage < 4) {
        const epRead = hideEp ? 'hãy cộng số mũi tên trên các ô phân lớp <code>p</code>' : `Tổng electron phân lớp <code>p</code> = <b>${el.ep}</b>`;
        ui.readout.innerHTML = `⚛️ <b>Nguyên tố đang chọn ${el.s} (${zDisp}):</b> Cấu hình <code>${el.cfg}</code> • ${epRead} • ${cfg.metricLine(el, stage)}.`;
      } else {
        ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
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
     ENGINE 202: QUARTZ REDUCTION TUBE FURNACE & THERMITE CRUCIBLE TRAIN
     ======================================================================== */
  function mount202(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      const st = cfg.compute(curVal);
      ui.valEl.textContent = st.sliderText;

      if (cfg.apparatus === 'tube_co') {
        let extra = '';
        if (stage >= 1) {
          extra += `<text x="381" y="60" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="381" y="80" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="381" y="210" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
        }

        const redProg = clamp((curVal - cfg.slider.min) / Math.max(1, cfg.slider.max - cfg.slider.min), 0, 1);
        const oxCol = redProg > 0.65 ? '#64748b' : (redProg > 0.35 ? '#92400e' : '#9a3412');
        const pptH = clamp(st.trapHeight * 0.65, 2, 20);
        const trapTag = cfg.trapLabel || 'Ca(OH)₂';

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="234" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="131" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">${cfg.leftHeading || 'Ống Thạch Anh Khử Oxit &amp; Bình Nước Vôi'}</text>

          <text x="31" y="73" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">CO/H₂</text>
          <line x1="20" y1="84" x2="40" y2="84" stroke="#0284c7" stroke-width="1.8" />
          <polygon points="37,81 37,87 43,84" fill="#0284c7" />

          <text x="105" y="61" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">${st.solidText}</text>
          <line x1="44" y1="71" x2="166" y2="71" stroke="var(--fg)" stroke-width="1.8" />
          <line x1="44" y1="97" x2="166" y2="97" stroke="var(--fg)" stroke-width="1.8" />
          <rect x="44" y="72" width="122" height="24" fill="#dc2626" fill-opacity="0.09" />
          <polygon points="42,70 48,72 48,96 42,98" fill="#475569" />
          <polygon points="168,70 162,72 162,96 168,98" fill="#475569" />

          <polygon points="62,94 146,94 140,84 68,84" fill="#d97706" stroke="var(--fg)" stroke-width="1" />
          <circle cx="80" cy="84" r="3.4" fill="${oxCol}" />
          <circle cx="92" cy="83" r="3.6" fill="${oxCol}" />
          <circle cx="104" cy="84" r="3.5" fill="${oxCol}" />
          <circle cx="116" cy="83" r="3.6" fill="${oxCol}" />
          <circle cx="128" cy="84" r="3.4" fill="${oxCol}" />

          <path d="M88,124 Q96,99 104,124 Z" fill="#f97316" fill-opacity="0.9" />
          <path d="M92,124 Q96,110 100,124 Z" fill="#38bdf8" />
          <path d="M108,124 Q116,99 124,124 Z" fill="#f97316" fill-opacity="0.9" />
          <path d="M112,124 Q116,110 120,124 Z" fill="#38bdf8" />
          <line x1="78" y1="124" x2="134" y2="124" stroke="#64748b" stroke-width="2" />

          <path d="M 168,84 L 204,84 L 204,168" fill="none" stroke="#64748b" stroke-width="2.1" />
          <path d="M 193,124 L 215,124 L 215,136 L 236,182 L 172,182 L 193,136 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5" />
          <path d="M 184,150 Q 204,153 224,150 L 235,181 L 173,181 Z" fill="#38bdf8" fill-opacity="0.22" />
          <circle cx="209" cy="164" r="2.3" fill="#0284c7" />
          <circle cx="200" cy="156" r="2.5" fill="#0284c7" />
          <path d="M 176,181 Q 204,${(181 - pptH * 1.4).toFixed(1)} 232,181 Z" fill="#f8fafc" stroke="#059669" stroke-width="1.2" />
          <text x="204" y="120" text-anchor="middle" font-size="9.0" font-weight="800" fill="#059669">${trapTag}</text>

          <text x="122" y="198" text-anchor="middle" font-size="9.0" font-weight="800" fill="#dc2626">${st.leftSub1}</text>
          <text x="122" y="216" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">${st.leftSub2}</text>

          <rect x="256" y="14" width="250" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="381" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Sổ Cái Trao Đổi Nguyên Tử Oxi</text>
          <rect x="268" y="96" width="226" height="88" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="381" y="120" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">${st.boxLine1}</text>
          <text x="381" y="144" text-anchor="middle" font-size="9.6" font-weight="900" fill="#059669">${st.boxLine2}</text>
          <text x="381" y="168" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">${st.boxLine3}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
      } else {
        let extra = '';
        if (stage >= 1) {
          extra += `<text x="381" y="175" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="381" y="194" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="381" y="213" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
        }

        let assaySvg = '';
        if (cfg.thermiteBranch === 'dual') {
          const h1 = 14;
          const h2 = clamp((st.nH2Branch2 || 0.18) * 115, 10, 38);
          assaySvg = `
            <text x="318" y="49" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0284c7">1/2 Y + NaOH dư</text>
            <path d="M286,66 L298,66 L298,77 L312,112 L272,112 L286,77 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4" />
            <path d="M278,90 Q292,93 306,90 L311,111 L273,111 Z" fill="#0284c7" fill-opacity="0.24" />
            <polygon points="284,62 300,62 298,68 286,68" fill="#334155" />
            <circle cx="286" cy="108" r="2.6" fill="#7c2d12" />
            <circle cx="295" cy="108" r="2.6" fill="#7c2d12" />
            <circle cx="292" cy="84" r="1.9" fill="#0284c7" />
            <path d="M292,64 L292,55 L340,55 L340,108" fill="none" stroke="#64748b" stroke-width="1.6" />
            <rect x="330" y="64" width="20" height="48" rx="3" fill="var(--card)" stroke="#0284c7" stroke-width="1.3" />
            <rect x="331" y="${(65 + h1).toFixed(1)}" width="18" height="${(46 - h1).toFixed(1)}" fill="#0284c7" fill-opacity="0.28" />
            <text x="318" y="128" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0284c7">0.075 mol H₂↑</text>
            <text x="318" y="144" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">(Chỉ Al dư tan)</text>

            <text x="442" y="49" text-anchor="middle" font-size="9.0" font-weight="850" fill="#059669">1/2 Y + HCl dư</text>
            <path d="M410,66 L422,66 L422,77 L436,112 L396,112 L410,77 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4" />
            <path d="M402,90 Q416,93 430,90 L435,111 L397,111 Z" fill="#059669" fill-opacity="0.24" />
            <polygon points="408,62 424,62 422,68 410,68" fill="#334155" />
            <circle cx="412" cy="96" r="2.1" fill="#059669" />
            <circle cx="419" cy="86" r="2.3" fill="#059669" />
            <path d="M416,64 L416,55 L464,55 L464,108" fill="none" stroke="#64748b" stroke-width="1.6" />
            <rect x="454" y="64" width="20" height="48" rx="3" fill="var(--card)" stroke="#059669" stroke-width="1.3" />
            <rect x="455" y="${(65 + h2).toFixed(1)}" width="18" height="${Math.max(4, 46 - h2).toFixed(1)}" fill="#059669" fill-opacity="0.28" />
            <text x="442" y="128" text-anchor="middle" font-size="9.1" font-weight="850" fill="#059669">${(st.nH2Branch2 || 0).toFixed(3)} mol H₂↑</text>
            <text x="442" y="144" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">(Đề: 0.225 mol H₂)</text>
          `;
        } else {
          const syrW = clamp((st.nH2Single || 0.18) * 145, 8, 66);
          const xp = 368 + syrW;
          assaySvg = `
            <path d="M292,66 L308,66 L308,79 L326,116 L274,116 L292,79 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5" />
            <path d="M281,92 Q300,95 319,92 L325,115 L275,115 Z" fill="#0284c7" fill-opacity="0.26" />
            <polygon points="290,61 310,61 308,68 292,68" fill="#334155" />
            <circle cx="292" cy="112" r="2.7" fill="#475569" />
            <circle cx="301" cy="112" r="2.8" fill="#7c2d12" />
            <circle cx="309" cy="112" r="2.5" fill="#475569" />
            <circle cx="298" cy="86" r="2.2" fill="#0284c7" />
            <path d="M300,63 L300,52 L354,52 L354,88 L366,88" fill="none" stroke="#64748b" stroke-width="1.8" />
            <text x="412" y="66" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0284c7">Y + NaOH dư → Xi-lanh H₂</text>
            <rect x="366" y="75" width="76" height="26" rx="3" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4" />
            <rect x="367" y="76.5" width="${syrW.toFixed(1)}" height="23" fill="#0284c7" fill-opacity="0.28" />
            <line x1="384" y1="75" x2="384" y2="80" stroke="var(--muted)" stroke-width="1" />
            <line x1="402" y1="75" x2="402" y2="80" stroke="var(--muted)" stroke-width="1" />
            <line x1="420" y1="75" x2="420" y2="80" stroke="var(--muted)" stroke-width="1" />
            <rect x="${xp.toFixed(1)}" y="76" width="4" height="24" fill="#1e293b" />
            <line x1="${(xp + 4).toFixed(1)}" y1="88" x2="${(xp + 20).toFixed(1)}" y2="88" stroke="#475569" stroke-width="2.4" />
            <line x1="${(xp + 20).toFixed(1)}" y1="79" x2="${(xp + 20).toFixed(1)}" y2="97" stroke="#334155" stroke-width="2.5" />
            <text x="381" y="128" text-anchor="middle" font-size="9.3" font-weight="900" fill="#059669">${st.boxLine2}</text>
            <text x="381" y="145" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">${st.boxLine3}</text>
          `;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="234" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="131" y="31" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Bình Kín Nhiệt Nhôm (Không Không Khí)</text>

          <text x="174" y="54" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">Dây mồi Mg</text>
          <line x1="133" y1="51" x2="145" y2="51" stroke="#d97706" stroke-width="1.2" />
          <rect x="58" y="63" width="146" height="9" rx="3" fill="#475569" stroke="var(--fg)" stroke-width="1.3" />
          <circle cx="67" cy="67.5" r="2.1" fill="#cbd5e1" />
          <circle cx="195" cy="67.5" r="2.1" fill="#cbd5e1" />
          <rect x="126" y="55" width="10" height="14" rx="2" fill="#94a3b8" stroke="var(--fg)" stroke-width="1.1" />
          <line x1="131" y1="47" x2="131" y2="104" stroke="#f59e0b" stroke-width="2.2" />
          <circle cx="131" cy="104" r="3.5" fill="#fef08a" stroke="#f97316" stroke-width="1.2" />

          <path d="M68,72 L194,72 L190,157 Q189,163 182,163 L80,163 Q73,163 72,157 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.7" />
          <path d="M71,106 L191,106 L190,135 L72,135 Z" fill="#64748b" fill-opacity="0.26" />
          <path d="M72,135 L190,135 L189,157 Q188,162 182,162 L80,162 Q74,162 73,157 Z" fill="#ea580c" fill-opacity="0.62" />

          <text x="131" y="92" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">${st.solidText}</text>
          <text x="131" y="124" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Xỉ Al₂O₃ + Al dư</text>
          <text x="131" y="152" text-anchor="middle" font-size="9.0" font-weight="850" fill="#ffffff">Lớp Fe đặc dưới đáy</text>
          <text x="131" y="188" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${st.leftSub1}</text>
          <text x="131" y="209" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">${st.leftSub2}</text>

          <rect x="256" y="14" width="250" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="381" y="31" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">Định Lượng Khí H₂ Với Kiềm &amp; Axit</text>
          ${assaySvg}
          <line x1="268" y1="156" x2="494" y2="156" stroke="var(--border)" stroke-width="1" />
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
      }

      if (stage < 4) {
        ui.readout.innerHTML = st.readoutHtml;
      } else {
        ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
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
     ENGINE 203 & 204: LIVE PRECIPITATE / GAS TITRATION GRAPHS + LIVE BEAKER
     ======================================================================== */
  function mountGraphTitration(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      const xVal = curVal;
      const yVal = cfg.yFunc(xVal);
      const yAlt = cfg.yAltFunc ? cfg.yAltFunc(xVal) : null;
      ui.valEl.textContent = `${cfg.xSym} = ${xVal.toFixed(2)} ${cfg.xUnit}`;

      const x0 = 52, x1 = 306, y0 = 176, y1 = 76;
      const px = (x) => x0 + (x / cfg.xMax) * (x1 - x0);
      const py = (y) => y0 - (y / cfg.yMax) * (y0 - y1);

      const pts = [];
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const xx = (cfg.xMax * i) / steps;
        pts.push(`${px(xx).toFixed(1)},${py(cfg.yFunc(xx)).toFixed(1)}`);
      }
      let altPoly = '';
      if (cfg.yAltFunc) {
        const pts2 = [];
        for (let i = 0; i <= steps; i++) {
          const xx = (cfg.xMax * i) / steps;
          pts2.push(`${px(xx).toFixed(1)},${py(cfg.yAltFunc(xx)).toFixed(1)}`);
        }
        altPoly = `<polyline points="${pts2.join(' ')}" fill="none" stroke="#7c3aed" stroke-width="2.1" stroke-dasharray="5,3" />`;
      }

      const cx = px(xVal), cy = py(yVal);

      // Anti-spoiler & anti-crowding tick filter
      const rawTicks = (cfg.xTicks || []).filter((tk) => {
        if (stage < 3 && Math.abs(tk - cfg.slider.win) < 1e-6 && !cfg.keepWinTickAtStage0) {
          return false;
        }
        return true;
      });
      const shownTicks = [];
      rawTicks.forEach((tk) => {
        const tx = px(tk);
        if (shownTicks.length > 0 && Math.abs(tx - px(shownTicks[shownTicks.length - 1])) < 21) {
          // If stage >= 3 and current tk is win, replace the crowded predecessor with win
          if (Math.abs(tk - cfg.slider.win) < 1e-6) {
            shownTicks[shownTicks.length - 1] = tk;
          }
          return;
        }
        shownTicks.push(tk);
      });

      let ticksSvg = '';
      shownTicks.forEach((tk) => {
        const tx = px(tk);
        ticksSvg += `
          <line x1="${tx.toFixed(1)}" y1="${y0}" x2="${tx.toFixed(1)}" y2="${y0 + 4}" stroke="var(--fg)" />
          <text x="${tx.toFixed(1)}" y="${y0 + 15}" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">${tk}</text>
        `;
      });

      let extra = '';
      if (stage >= 1) {
        extra += `<text x="168" y="45" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
      }
      if (stage >= 2) {
        if (cfg.targetY !== undefined) {
          const ty = py(cfg.targetY);
          extra += `<line x1="${x0}" y1="${ty.toFixed(1)}" x2="${x1}" y2="${ty.toFixed(1)}" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4,3" />`;
        }
        extra += `<text x="168" y="207" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">${cfg.st2Text}</text>`;
      }
      if (stage >= 3) {
        extra += `<text x="168" y="223" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
      }
      if (stage === 4) {
        extra += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="8" fill="none" stroke="#059669" stroke-width="1.8" />`;
      }

      const pileRatio = clamp(yVal / cfg.yMax, 0, 1);
      const pileH = cfg.isGasGraph ? 0 : (pileRatio * 28);
      const bubblesSvg = (cfg.isGasGraph && yVal > 0.005)
        ? `<circle cx="406" cy="148" r="3.8" fill="#0284c7" fill-opacity="0.6" /><circle cx="422" cy="134" r="4.5" fill="#0284c7" fill-opacity="0.5" /><circle cx="414" cy="118" r="4.0" fill="#0284c7" fill-opacity="0.4" />`
        : '';

      ui.svg.innerHTML = `
        <rect x="14" y="14" width="308" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="168" y="31" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">${cfg.graphTitle}</text>
        <line x1="${x0}" y1="${y0}" x2="${x1 + 6}" y2="${y0}" stroke="var(--fg)" stroke-width="1.5" />
        <line x1="${x0}" y1="${y1 - 6}" x2="${x0}" y2="${y0}" stroke="var(--fg)" stroke-width="1.5" />
        <line x1="${x0 - 4}" y1="${y1}" x2="${x0}" y2="${y1}" stroke="var(--fg)" stroke-width="1.3" />
        ${ticksSvg}
        ${altPoly}
        <polyline points="${pts.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.5" />
        <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${y0}" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2" />
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.8" fill="#dc2626" stroke="#ffffff" stroke-width="1.3" />
        ${yAlt !== null ? `<circle cx="${cx.toFixed(1)}" cy="${py(yAlt).toFixed(1)}" r="4.3" fill="#7c3aed" stroke="#ffffff" stroke-width="1.2" />` : ''}
        <text x="46" y="${y1 + 3}" text-anchor="end" font-size="9.0" font-weight="750" fill="var(--muted)">${cfg.yMax}</text>

        <rect x="330" y="14" width="176" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
        <text x="418" y="31" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">${cfg.beakerTitle}</text>
        <path d="M412,42 L424,42 L424,72 L420,78 L416,78 L412,72 Z" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="1.2" />
        <line x1="410" y1="73" x2="426" y2="73" stroke="#475569" stroke-width="2" />
        <circle cx="418" cy="85" r="2.2" fill="#0284c7" />
        <path d="M368,92 L468,92 L461,172 L375,172 Z" fill="#0284c7" fill-opacity="0.11" stroke="var(--fg)" stroke-width="1.6" />
        <path d="M372,114 Q418,118 464,114 L460,170 L376,170 Z" fill="#38bdf8" fill-opacity="0.22" />
        ${pileH > 0.5 ? `<path d="M378,170 Q418,${(170 - pileH * 1.45).toFixed(1)} 458,170 Z" fill="#94a3b8" fill-opacity="0.88" />` : ''}
        ${bubblesSvg}
        <text x="418" y="193" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">${cfg.yLabel}: ${yVal.toFixed(2)} ${cfg.yUnit}</text>
        ${yAlt !== null ? `<text x="418" y="212" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">TN1: ${yAlt.toFixed(2)} mol</text>` : `<text x="418" y="212" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">${cfg.subRead(xVal, yVal)}</text>`}
        ${extra}
        ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
      `;

      if (stage < 4) {
        ui.readout.innerHTML = `📈 <b>Trạng thái tại ${cfg.xSym} = ${xVal.toFixed(2)} ${cfg.xUnit}:</b> <code>${cfg.yLabel} = ${yVal.toFixed(2)} ${cfg.yUnit}</code> • ${cfg.subRead(xVal, yVal)}.`;
      } else {
        ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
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
     ENGINE 205: 2D ESTER MOLECULAR CLEAVAGE & ALLIHN REFLUX SAPONIFICATION
     ======================================================================== */
  function mount205(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      const st = cfg.compute(curVal, stage);
      ui.valEl.textContent = st.sliderText;

      if (cfg.subMode === 'isomer_board') {
        // 205-3: 6 open-chain monofunctional C4H8O2 isomers reacting with NaOH (4 Esters + 2 Carboxylic Acids)
        const unlocked = st.unlockedCount || 2;
        const cards = [
          { x: 24, y: 52, w: 150, tag: '(1) Propyl fomat', f: 'H–COO–CH₂CH₂CH₃', col: '#0284c7' },
          { x: 180, y: 52, w: 150, tag: '(2) Isopropyl fomat', f: 'H–COO–CH(CH₃)₂', col: '#0284c7' },
          { x: 24, y: 104, w: 150, tag: '(3) Etyl axetat', f: 'CH₃–COO–CH₂CH₃', col: '#0284c7' },
          { x: 180, y: 104, w: 150, tag: '(4) Metyl propionat', f: 'CH₃CH₂–COO–CH₃', col: '#0284c7' },
          { x: 342, y: 52, w: 152, tag: '(5) Axit butanoic', f: 'CH₃CH₂CH₂–COOH', col: '#059669' },
          { x: 342, y: 104, w: 152, tag: '(6) Axit isobutyric', f: '(CH₃)₂CH–COOH', col: '#059669' }
        ];
        let cardsSvg = '';
        cards.forEach((c, idx) => {
          const isOpen = (idx + 1) <= unlocked;
          const isNext = (idx + 1) === (unlocked + 1);
          const isNewest = (idx + 1) === unlocked || (unlocked === 2 && idx < 2);
          if (isOpen) {
            cardsSvg += `
              <rect x="${c.x}" y="${c.y}" width="${c.w}" height="46" rx="6" fill="${c.col}" fill-opacity="${isNewest ? '0.18' : '0.09'}" stroke="${c.col}" stroke-width="${isNewest ? '1.7' : '1.1'}" />
              <line x1="${c.x + 10}" y1="${c.y + 23}" x2="${c.x + c.w - 10}" y2="${c.y + 23}" stroke="${c.col}" stroke-opacity="0.32" stroke-width="1" />
              <text x="${c.x + c.w / 2}" y="${c.y + 16.5}" text-anchor="middle" font-size="9.0" font-weight="850" fill="${c.col}">${c.tag}</text>
              <text x="${c.x + c.w / 2}" y="${c.y + 37.5}" text-anchor="middle" font-size="9.2" font-weight="850" fill="var(--fg)">${c.f}</text>
            `;
          } else if (isNext) {
            cardsSvg += `
              <rect x="${c.x}" y="${c.y}" width="${c.w}" height="46" rx="6" fill="var(--card)" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="3,2" />
              <text x="${c.x + c.w / 2}" y="${c.y + 27}" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Đang dò tiếp cấu tạo...</text>
            `;
          }
        });

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="260" y="188" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="260" y="204" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="260" y="220" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="492" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="260" y="30" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">${cfg.labHeading}</text>
          <text x="177" y="45" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0284c7">Nhóm Este: R–COO–R′ (R′ ≠ H)</text>
          <text x="418" y="45" text-anchor="middle" font-size="9.0" font-weight="850" fill="#059669">Nhóm Axit: R–COOH</text>
          <line x1="336" y1="40" x2="336" y2="152" stroke="var(--border-bright)" stroke-width="1.1" stroke-dasharray="3,2" />
          ${cardsSvg}
          <line x1="26" y1="157" x2="494" y2="157" stroke="var(--border)" stroke-width="1" />
          <text x="260" y="172" text-anchor="middle" font-size="9.1" font-weight="850" fill="#dc2626">${st.stoichTag}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
      } else if (cfg.subMode === 'triglyceride') {
        // 205-2: Authentic 3-branch Glycerol Triester + 3 NaOH ⟶ 3 R-COONa + HO-CH2-CH(OH)-CH2-OH
        let extra = '';
        if (stage >= 1) {
          extra += `<text x="171" y="182" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="171" y="199" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="171" y="216" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
        }

        let branchesSvg = '';
        [62, 95, 128].forEach((ry, bIdx) => {
          const chLbl = bIdx === 1 ? 'HC' : 'H₂C';
          branchesSvg += `
            <text x="34" y="${ry + 3}" text-anchor="middle" font-size="9.0" font-weight="850" fill="var(--fg)">${chLbl}</text>
            <line x1="46" y1="${ry}" x2="55" y2="${ry}" stroke="var(--fg)" stroke-width="1.6" />
            <text x="61" y="${ry + 3}" text-anchor="middle" font-size="9.1" font-weight="850" fill="#059669">O</text>
            <line x1="67" y1="${ry}" x2="78" y2="${ry}" stroke="var(--fg)" stroke-width="1.6" />
            <text x="84" y="${ry + 3}" text-anchor="middle" font-size="9.2" font-weight="900" fill="var(--fg)">C</text>
            <line x1="82.5" y1="${ry - 6}" x2="82.5" y2="${ry - 13}" stroke="#dc2626" stroke-width="1.4" />
            <line x1="85.5" y1="${ry - 6}" x2="85.5" y2="${ry - 13}" stroke="#dc2626" stroke-width="1.4" />
            <text x="84" y="${ry - 14.5}" text-anchor="middle" font-size="9.0" font-weight="850" fill="#dc2626">O</text>
            <line x1="90" y1="${ry}" x2="101" y2="${ry}" stroke="var(--fg)" stroke-width="1.6" />
            <text x="108" y="${ry + 3}" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0284c7">R</text>
          `;
        });

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="314" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="171" y="31" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">${cfg.labHeading}</text>

          <line x1="34" y1="68" x2="34" y2="85" stroke="var(--fg)" stroke-width="1.7" />
          <line x1="34" y1="101" x2="34" y2="118" stroke="var(--fg)" stroke-width="1.7" />
          ${branchesSvg}
          <line x1="72.5" y1="50" x2="72.5" y2="138" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2" />

          <text x="150" y="86" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0284c7">+ 3 NaOH</text>
          <line x1="122" y1="95" x2="177" y2="95" stroke="#059669" stroke-width="1.7" />
          <polygon points="174,92 174,98 181,95" fill="#059669" />
          <text x="150" y="109" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">t°</text>

          <text x="219" y="98" text-anchor="middle" font-size="9.1" font-weight="900" fill="#059669">3 R–COONa</text>
          <text x="260" y="98" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">+</text>

          <text x="294" y="65" text-anchor="middle" font-size="9.0" font-weight="850" fill="#7c3aed">H₂C–OH</text>
          <line x1="281" y1="68" x2="281" y2="85" stroke="#7c3aed" stroke-width="1.6" />
          <text x="294" y="98" text-anchor="middle" font-size="9.0" font-weight="850" fill="#7c3aed">HC–OH</text>
          <line x1="281" y1="101" x2="281" y2="118" stroke="#7c3aed" stroke-width="1.6" />
          <text x="294" y="131" text-anchor="middle" font-size="9.0" font-weight="850" fill="#7c3aed">H₂C–OH</text>

          <text x="171" y="154" text-anchor="middle" font-size="9.1" font-weight="800" fill="#dc2626">${st.stoichTag}</text>
          <line x1="28" y1="165" x2="314" y2="165" stroke="var(--border)" stroke-width="1" />

          <rect x="336" y="14" width="170" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="421" y="31" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Đun Xà Phòng Hóa</text>
          <rect x="413" y="42" width="16" height="48" rx="4" fill="#0284c7" fill-opacity="0.16" stroke="#0284c7" stroke-width="1.3" />
          <line x1="405" y1="82" x2="413" y2="82" stroke="#0284c7" stroke-width="1.6" />
          <line x1="429" y1="50" x2="437" y2="50" stroke="#0284c7" stroke-width="1.6" />
          <circle cx="421" cy="52" r="4.2" fill="var(--card)" stroke="var(--fg)" stroke-width="1.1" />
          <circle cx="421" cy="65" r="4.2" fill="var(--card)" stroke="var(--fg)" stroke-width="1.1" />
          <circle cx="421" cy="78" r="4.2" fill="var(--card)" stroke="var(--fg)" stroke-width="1.1" />
          <line x1="421" y1="84" x2="421" y2="96" stroke="var(--fg)" stroke-width="2" />
          <circle cx="421" cy="113" r="18" fill="#d97706" fill-opacity="0.16" stroke="var(--fg)" stroke-width="1.6" />
          <path d="M404,116 Q421,120 438,116 A 17,17 0 0,1 404,116 Z" fill="#059669" fill-opacity="0.28" />
          <path d="M416,143 Q421,131 426,143 Z" fill="#f97316" />

          <text x="421" y="162" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">${st.massLine1}</text>
          <text x="421" y="184" text-anchor="middle" font-size="9.2" font-weight="900" fill="#059669">${st.massLine2}</text>
          <text x="421" y="206" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">${st.massLine3}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
      } else {
        // 205-1 (dynamic monoester R1-C(=O)-O-R2) & 205-4 (phenyl acetate CH3-C(=O)-O-C6H5 + 2 NaOH)
        const fRaw = st.structFormula || '';
        const isPhenol = fRaw.includes('C₆H₅');
        let r1Lbl = 'H₃C', r2Lbl = 'C₂H₅', prod1 = 'CH₃COONa', prod2 = '+ C₂H₅OH';
        if (isPhenol) {
          r1Lbl = 'H₃C'; r2Lbl = 'C₆H₅';
          prod1 = 'CH₃COONa'; prod2 = '+ C₆H₅ONa + H₂O↑';
        } else if (fRaw.startsWith('H')) {
          r1Lbl = 'H'; r2Lbl = 'C₃H₇';
          prod1 = 'HCOONa'; prod2 = '+ C₃H₇OH';
        } else if (fRaw.startsWith('C₂H₅')) {
          r1Lbl = 'C₂H₅'; r2Lbl = 'CH₃';
          prod1 = 'C₂H₅COONa'; prod2 = '+ CH₃OH';
        }

        const r2GroupSvg = isPhenol
          ? `
            <polygon points="156,95 165,83 179,83 188,95 179,107 165,107" fill="#7c3aed" fill-opacity="0.14" stroke="#7c3aed" stroke-width="1.5" />
            <circle cx="172" cy="95" r="6.5" fill="none" stroke="#7c3aed" stroke-width="1.2" />
          `
          : `<text x="174" y="98.5" text-anchor="middle" font-size="9.6" font-weight="850" fill="#7c3aed">${r2Lbl}</text>`;

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="171" y="182" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="171" y="199" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="171" y="216" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="314" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="171" y="31" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">${cfg.labHeading}</text>

          <text x="46" y="98.5" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">${r1Lbl}</text>
          <line x1="65" y1="95" x2="88" y2="95" stroke="var(--fg)" stroke-width="1.8" />
          <text x="97" y="98.5" text-anchor="middle" font-size="10.0" font-weight="900" fill="var(--fg)">C</text>

          <line x1="94.5" y1="84" x2="94.5" y2="65" stroke="var(--fg)" stroke-width="1.7" />
          <line x1="99.5" y1="84" x2="99.5" y2="65" stroke="var(--fg)" stroke-width="1.7" />
          <text x="97" y="59" text-anchor="middle" font-size="9.8" font-weight="900" fill="#dc2626">O</text>

          <line x1="106" y1="95" x2="132" y2="95" stroke="var(--fg)" stroke-width="1.8" />
          <line x1="119" y1="74" x2="119" y2="116" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2" />
          <text x="140" y="98.5" text-anchor="middle" font-size="9.8" font-weight="900" fill="#059669">O</text>
          <line x1="148" y1="95" x2="156" y2="95" stroke="var(--fg)" stroke-width="1.8" />
          ${r2GroupSvg}

          <circle cx="68" cy="128" r="12" fill="#0284c7" fill-opacity="0.14" stroke="#0284c7" stroke-width="1.2" />
          <text x="68" y="131.5" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0284c7">${isPhenol ? '2OH⁻' : 'NaOH'}</text>
          <path d="M 80,124 Q 95,120 96,105" fill="none" stroke="#0284c7" stroke-width="1.6" />
          <polygon points="93,108 99,108 96,102" fill="#0284c7" />

          <line x1="192" y1="95" x2="214" y2="95" stroke="#059669" stroke-width="1.8" />
          <polygon points="211,92 211,98 218,95" fill="#059669" />
          <text x="268" y="88" text-anchor="middle" font-size="9.1" font-weight="850" fill="#059669">${prod1}</text>
          <text x="268" y="106" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">${prod2}</text>

          <text x="171" y="154" text-anchor="middle" font-size="9.1" font-weight="800" fill="#dc2626">${st.stoichTag}</text>
          <line x1="28" y1="165" x2="314" y2="165" stroke="var(--border)" stroke-width="1" />

          <rect x="336" y="14" width="170" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="421" y="31" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Đun Hồi Lưu Sinh Hàn</text>

          <rect x="413" y="42" width="16" height="48" rx="4" fill="#0284c7" fill-opacity="0.16" stroke="#0284c7" stroke-width="1.3" />
          <line x1="405" y1="82" x2="413" y2="82" stroke="#0284c7" stroke-width="1.6" />
          <line x1="429" y1="50" x2="437" y2="50" stroke="#0284c7" stroke-width="1.6" />
          <circle cx="421" cy="52" r="4.2" fill="var(--card)" stroke="var(--fg)" stroke-width="1.1" />
          <circle cx="421" cy="65" r="4.2" fill="var(--card)" stroke="var(--fg)" stroke-width="1.1" />
          <circle cx="421" cy="78" r="4.2" fill="var(--card)" stroke="var(--fg)" stroke-width="1.1" />
          <line x1="421" y1="84" x2="421" y2="96" stroke="var(--fg)" stroke-width="2" />

          <circle cx="421" cy="113" r="18" fill="#d97706" fill-opacity="0.16" stroke="var(--fg)" stroke-width="1.6" />
          <path d="M404,116 Q421,120 438,116 A 17,17 0 0,1 404,116 Z" fill="#059669" fill-opacity="0.28" />
          <path d="M416,143 Q421,131 426,143 Z" fill="#f97316" />

          <text x="421" y="162" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">${st.massLine1}</text>
          <text x="421" y="184" text-anchor="middle" font-size="9.2" font-weight="900" fill="#059669">${st.massLine2}</text>
          <text x="421" y="206" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">${st.massLine3}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;
      }

      if (stage < 4) {
        ui.readout.innerHTML = st.readoutHtml;
      } else {
        ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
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
     ENGINE 206: SELF-REAGENT CROSS MATRIX + LIVE TEST TUBES & HYDRATE CRYSTAL
     ======================================================================== */
  function mount206(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      if (cfg.mode === 'matrix') {
        const activeRow = clamp(Math.round(curVal), 0, cfg.chems.length - 1);
        const N = cfg.chems.length;
        ui.valEl.textContent = `Đang thử nhỏ chéo hàng #${activeRow + 1}: ${cfg.rowTags[activeRow]}`;

        const cellW = N === 4 ? 43 : 35;
        const cellH = N === 4 ? 32 : 26;
        const xStart = 74, yStart = 60;

        let gridSvg = '';
        for (let r = 0; r < N; r++) {
          const lbl = stage >= 3 ? cfg.chems[r] : cfg.rowTags[r];
          gridSvg += `<text x="${xStart - 6}" y="${yStart + r * cellH + cellH * 0.65}" text-anchor="end" font-size="9.0" font-weight="800" fill="${r === activeRow ? '#0284c7' : 'var(--fg)'}">${lbl}</text>`;
          gridSvg += `<text x="${xStart + r * cellW + cellW / 2}" y="${yStart - 6}" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">${cfg.rowTags[r]}</text>`;
          for (let c = 0; c < N; c++) {
            const cx = xStart + c * cellW;
            const cy = yStart + r * cellH;
            const sym = cfg.grid[r][c];
            const isHi = r === activeRow;
            const fill = r === c ? 'var(--border)' : (sym.includes('↓') && sym.includes('↑') ? '#7c3aed' : (sym.includes('↑') ? '#0284c7' : (sym.includes('↓') ? '#059669' : 'var(--card)')));
            const op = r === c ? '0.35' : (sym === '—' ? '1' : (isHi ? '0.28' : '0.14'));
            gridSvg += `
              <g data-idx="${r}" style="cursor:pointer;">
                <rect x="${cx}" y="${cy}" width="${cellW - 2}" height="${cellH - 2}" rx="4" fill="${fill}" fill-opacity="${op}" stroke="${isHi ? '#0284c7' : 'var(--border-bright)'}" stroke-width="${isHi ? '1.6' : '1'}" />
                <text x="${cx + (cellW - 2) / 2}" y="${cy + (cellH - 2) * 0.66}" text-anchor="middle" font-size="9.0" font-weight="850" fill="var(--fg)">${r === c ? '×' : sym}</text>
              </g>
            `;
          }
        }

        // Realistic round-bottom glass test tubes for activeRow vs columns 0..N-1
        const tubeSpacing = N === 4 ? 46 : 38;
        const tubeX0 = N === 4 ? 316 : 308;
        let tubesSvg = `
          <line x1="286" y1="68" x2="486" y2="68" stroke="#64748b" stroke-width="2" />
          <line x1="286" y1="112" x2="486" y2="112" stroke="#64748b" stroke-width="1.6" />
        `;
        for (let c = 0; c < N; c++) {
          const tx = tubeX0 + c * tubeSpacing;
          const sym = cfg.grid[activeRow][c];
          const hasGas = sym.includes('↑');
          const hasPpt = sym.includes('↓');
          const liqCol = c === activeRow ? '#94a3b8' : (hasGas && hasPpt ? '#7c3aed' : (hasGas ? '#0284c7' : (hasPpt ? '#059669' : '#38bdf8')));
          tubesSvg += `
            <path d="M ${tx - 10},52 L ${tx - 10},102 A 10,10 0 0,0 ${tx + 10},102 L ${tx + 10},52" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4" />
            <line x1="${tx - 12}" y1="52" x2="${tx + 12}" y2="52" stroke="var(--fg)" stroke-width="1.5" />
            <path d="M ${tx - 9},78 Q ${tx},81 ${tx + 9},78 L ${tx + 9},102 A 9,9 0 0,1 ${tx - 9},102 Z" fill="${liqCol}" fill-opacity="0.24" />
            ${hasPpt ? `<path d="M ${tx - 8},104 Q ${tx},94 ${tx + 8},104 A 8,8 0 0,1 ${tx - 8},104 Z" fill="#f8fafc" stroke="#059669" stroke-width="1.1" />` : ''}
            ${hasGas ? `<circle cx="${tx - 3}" cy="92" r="2.0" fill="#0284c7" /><circle cx="${tx + 3}" cy="84" r="2.3" fill="#0284c7" /><circle cx="${tx}" cy="73" r="2.1" fill="#0284c7" />` : ''}
            <text x="${tx}" y="127" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">${cfg.rowTags[c]}</text>
          `;
        }

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="386" y="168" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="386" y="188" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="386" y="208" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="246" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="137" y="32" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Ma Trận Nhỏ Chéo ${N} × ${N}</text>
          ${gridSvg}
          <text x="137" y="218" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">↑: sủi khí · ↓: kết tủa trắng · —: trong suốt</text>

          <rect x="268" y="14" width="238" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="387" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Giá Ống Nghiệm Nhỏ Thử Ống ${cfg.rowTags[activeRow]}</text>
          ${tubesSvg}
          <text x="387" y="147" text-anchor="middle" font-size="9.2" font-weight="850" fill="#0284c7">Ống ${cfg.rowTags[activeRow]}: ${cfg.rowSummaries[activeRow]}</text>
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        ui.svg.querySelectorAll('[data-idx]').forEach((node) => {
          node.addEventListener('click', () => {
            curVal = parseInt(node.getAttribute('data-idx'), 10);
            ui.slider.value = String(curVal);
            render();
          });
        });

        if (stage < 4) {
          ui.readout.innerHTML = `🧪 <b>Ống ${cfg.rowTags[activeRow]}:</b> Chữ ký hiện tượng với ${N - 1} ống còn lại là <b>${cfg.rowSummaries[activeRow]}</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'epsom_hydrate') {
        // 206-2: [Mg(H2O)6]2+ · SO4^2- · (n-6)H2O octahedral coordination + 250 °C porcelain crucible & analytical balance
        const nWater = Math.round(curVal);
        const st = cfg.compute(nWater);
        ui.valEl.textContent = `Thử chỉ số nước kết tinh n = ${nWater} H₂O`;

        const octPts = [
          [78, 63], [78, 163],
          [37, 96], [119, 96],
          [37, 130], [119, 130]
        ];
        let coordSvg = `
          <polygon points="37,96 119,96 119,130 37,130" fill="#059669" fill-opacity="0.06" stroke="#059669" stroke-width="1.0" stroke-dasharray="2.5,2" />
          <line x1="78" y1="63" x2="78" y2="163" stroke="#059669" stroke-width="1.2" />
        `;
        octPts.forEach((pt, idx) => {
          const hasW = idx < Math.min(nWater, 6);
          coordSvg += `<line x1="78" y1="113" x2="${pt[0]}" y2="${pt[1]}" stroke="#0284c7" stroke-width="1.2" ${hasW ? '' : 'stroke-dasharray="2,2"'} />`;
          coordSvg += `
            <rect x="${pt[0] - 13}" y="${pt[1] - 8}" width="26" height="16" rx="5" fill="${hasW ? '#0284c7' : 'var(--card)'}" stroke="#0284c7" stroke-width="1.2" ${hasW ? '' : 'stroke-dasharray="2,2"'} />
            <text x="${pt[0]}" y="${pt[1] + 3.2}" text-anchor="middle" font-size="9.0" font-weight="850" fill="${hasW ? '#ffffff' : '#0284c7'}">H₂O</text>
          `;
        });

        let bridgeSvg = '';
        if (nWater > 6) {
          bridgeSvg = `
            <line x1="132" y1="98" x2="146" y2="110" stroke="#d97706" stroke-width="1.2" stroke-dasharray="2.5,2" />
            <line x1="132" y1="128" x2="146" y2="116" stroke="#d97706" stroke-width="1.2" stroke-dasharray="2.5,2" />
            <line x1="174" y1="113" x2="190" y2="113" stroke="#d97706" stroke-width="1.3" stroke-dasharray="2.5,2" />
            <rect x="146" y="105" width="28" height="16" rx="5" fill="#d97706" />
            <text x="160" y="116.5" text-anchor="middle" font-size="9.0" font-weight="850" fill="#ffffff">H₂O</text>
            ${nWater > 7 ? `<text x="160" y="96" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">+${nWater - 7} H₂O</text>` : ''}
          `;
        } else {
          bridgeSvg = `<line x1="132" y1="113" x2="190" y2="113" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3,2" />`;
        }

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="378" y="168" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="378" y="188" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="378" y="208" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
        }

        const coordCaption = nWater >= 6
          ? `[Mg(H₂O)₆]SO₄ · ${nWater - 6}H₂O (cầu H)`
          : `Đang điền cầu bát diện (${nWater}/6 H₂O)`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="228" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="128" y="31" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Phối Trí Bát Diện [Mg(H₂O)₆]²⁺</text>
          ${coordSvg}
          <circle cx="78" cy="113" r="14" fill="#059669" />
          <text x="78" y="116.5" text-anchor="middle" font-size="9.0" font-weight="850" fill="#ffffff">Mg²⁺</text>
          ${bridgeSvg}
          <rect x="190" y="100" width="42" height="26" rx="6" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed" stroke-width="1.4" />
          <text x="211" y="116.5" text-anchor="middle" font-size="9.0" font-weight="850" fill="#7c3aed">SO₄²⁻</text>
          <text x="128" y="194" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">M(hidrat thử) = ${st.molarMass} g/mol</text>
          <text x="128" y="213" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">${coordCaption}</text>

          <rect x="250" y="14" width="256" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="378" y="31" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Chén Nung Sứ 250 °C &amp; Cân Điện Tử</text>

          <text x="308" y="54" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${nWater} H₂O↑ (250 °C)</text>
          <path d="M298,74 Q301,64 298,58" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="2,2" />
          <path d="M318,74 Q315,64 318,58" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="2,2" />
          <path d="M282,78 L334,78 L325,108 L291,108 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5" />
          <ellipse cx="308" cy="102" rx="14" ry="3.5" fill="#cbd5e1" />
          <line x1="274" y1="109" x2="342" y2="109" stroke="#475569" stroke-width="2.2" />
          <line x1="282" y1="109" x2="275" y2="136" stroke="#64748b" stroke-width="1.8" />
          <line x1="334" y1="109" x2="341" y2="136" stroke="#64748b" stroke-width="1.8" />
          <path d="M303,134 Q308,115 313,134 Z" fill="#f97316" />

          <text x="434" y="54" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">Đề: 24.6 → 12.0 g</text>
          <rect x="382" y="60" width="104" height="46" rx="4" fill="var(--card)" stroke="var(--border-bright)" stroke-width="1.2" />
          <line x1="398" y1="98" x2="470" y2="98" stroke="#64748b" stroke-width="2" />
          <line x1="434" y1="98" x2="434" y2="106" stroke="#64748b" stroke-width="2.2" />
          <polygon points="412,98 456,98 451,88 417,88" fill="#059669" fill-opacity="0.25" stroke="#059669" stroke-width="1.2" />
          <rect x="376" y="106" width="116" height="28" rx="5" fill="#0f172a" />
          <text x="434" y="124" text-anchor="middle" font-size="9.2" font-weight="900" fill="#34d399">${st.mSample.toFixed(1)} → 12.0 g</text>

          <line x1="264" y1="148" x2="492" y2="148" stroke="var(--border)" stroke-width="1" />
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = st.readoutHtml;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else {
        // 206-4: 3D Octahedral Alum Crystal dissolution + NaOH buret + Al(OH)3 amphoteric right-branch titration plot
        const nWater = Math.round(curVal);
        const st = cfg.compute(nWater);
        ui.valEl.textContent = `Thử chỉ số nước kết tinh x = ${nWater} H₂O`;

        const nAl = st.nAlTrial;
        const x0 = 280, x1 = 486, y0 = 126, y1 = 54;
        const px = (molNa) => x0 + clamp(molNa / 0.28, 0, 1) * (x1 - x0);
        const py = (molPpt) => y0 - clamp(molPpt / 0.075, 0, 1) * (y0 - y1);
        const polyPts = `${x0},${y0} ${px(3 * nAl).toFixed(1)},${py(nAl).toFixed(1)} ${px(4 * nAl).toFixed(1)},${y0}`;
        const xNa = px(0.16);
        const yPpt = py(st.nPptAt016);
        const yGoal = py(0.040);

        let extra = '';
        if (stage >= 1) {
          extra += `<text x="378" y="168" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
        }
        if (stage >= 2) {
          extra += `<text x="378" y="188" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
        }
        if (stage >= 3) {
          extra += `<text x="378" y="208" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="228" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="128" y="31" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Tinh Thể Bát Diện Phèn &amp; Nhỏ NaOH</text>

          <polygon points="56,52 30,84 52,94 82,84" fill="#38bdf8" fill-opacity="0.22" stroke="#0284c7" stroke-width="1.4" />
          <polygon points="56,116 30,84 52,94 82,84" fill="#7c3aed" fill-opacity="0.16" stroke="#0284c7" stroke-width="1.4" />
          <line x1="56" y1="52" x2="52" y2="94" stroke="#0284c7" stroke-width="1.4" />
          <line x1="52" y1="94" x2="56" y2="116" stroke="#0284c7" stroke-width="1.4" />
          <polyline points="30,84 60,74 82,84" fill="none" stroke="#0284c7" stroke-width="1.0" stroke-dasharray="2.5,2" />
          <polyline points="56,52 60,74 56,116" fill="none" stroke="#0284c7" stroke-width="1.0" stroke-dasharray="2.5,2" />
          <text x="56" y="134" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">23.70 g phèn</text>
          <text x="56" y="150" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">(${nWater} H₂O)</text>

          <path d="M84,82 Q104,74 122,98" fill="none" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="3,2" />
          <polygon points="118,97 124,101 124,94" fill="#0284c7" />

          <path d="M162,42 L174,42 L174,72 L170,78 L166,78 L162,72 Z" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="1.2" />
          <line x1="160" y1="73" x2="176" y2="73" stroke="#475569" stroke-width="2" />
          <circle cx="168" cy="86" r="2.2" fill="#0284c7" />
          <text x="204" y="60" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">0.16 NaOH</text>

          <path d="M116,96 L220,96 L213,172 L123,172 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5" />
          <path d="M119,116 Q168,120 217,116 L212,170 L124,170 Z" fill="#38bdf8" fill-opacity="0.20" />
          <path d="M128,170 Q168,148 208,170 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2" />
          <text x="168" y="136" text-anchor="middle" font-size="9.0" font-weight="850" fill="var(--fg)">Keo Al(OH)₃↓</text>
          <text x="168" y="152" text-anchor="middle" font-size="9.0" font-weight="800" fill="#059669">Đề: 3.12 g</text>

          <text x="128" y="194" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">M(phèn thử) = ${st.molarMass} g/mol</text>
          <text x="128" y="213" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">n(Al³⁺ thử) = ${nAl.toFixed(4)} mol</text>

          <rect x="250" y="14" width="256" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="378" y="31" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--fg)">Đồ Thị Lưỡng Tính 3 : 1 Của Al(OH)₃↓</text>

          <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="${x0}" y1="${yGoal.toFixed(1)}" x2="${x1}" y2="${yGoal.toFixed(1)}" stroke="#059669" stroke-width="1.3" stroke-dasharray="4,3" />
          <line x1="${xNa.toFixed(1)}" y1="${y1}" x2="${xNa.toFixed(1)}" y2="${y0}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3,2" />
          <polyline points="${polyPts}" fill="none" stroke="#0284c7" stroke-width="2.2" />
          <circle cx="${xNa.toFixed(1)}" cy="${yPpt.toFixed(1)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2" />

          <text x="382" y="144" text-anchor="middle" font-size="9.0" font-weight="850" fill="#059669">Tại 0.16 NaOH: tủa thử = ${(st.nPptAt016 * 78).toFixed(2)} g (đề: 3.12 g)</text>
          <line x1="264" y1="151" x2="492" y2="151" stroke="var(--border)" stroke-width="1" />
          ${extra}
          ${svgStageBanner(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = st.readoutHtml;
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
     REGISTER ALL 12 PRIMARY + 36 VARIANT VIRTUAL LAB CONFIGURATIONS
     ======================================================================== */

  // --- TOPIC 101 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_101_atom = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cấu tạo nguyên tử <code>Cl (Z = 17)</code> và phổ hai đồng vị <code>³⁵Cl, ³⁷Cl</code> ở mức thử nghiệm ban đầu.',
    '👣 <b>Bước 1/4:</b> Đánh dấu vạch nguyên tử khối trung bình thực nghiệm <code>M̄ = 35.5</code> trên trục khối phổ.',
    '🔎 <b>Bước 2/4:</b> Đo hai cánh tay đòn khối lượng tới mốc <code>35.5</code>: bên trái <code>Δ₁ = 0.5</code>, bên phải <code>Δ₂ = 1.5</code>.',
    '⚖️ <b>Bước 3/4:</b> Theo quy tắc đòn bẩy, tỉ lệ số nguyên tử <code>³⁵Cl : ³⁷Cl = Δ₂ : Δ₁ = 1.5 : 0.5 = 3 : 1</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đồng vị nhẹ <code>³⁵Cl</code> chiếm chính xác <b>75%</b> tổng số nguyên tử clo tự nhiên!'
  ];
  window.VIZ_REGISTRY.chem_101_atom = (el) => mount101(el, {
    mode: 'isotope_lever', z: 17, elemSym: 'Cl', a1: 35, a2: 37, sym1: '³⁵Cl', sym2: '³⁷Cl', mTarget: 35.5,
    shells: [2, 8, 7],
    stagePreset: [50, 60, 65, 70, 75],
    slider: { label: 'Kéo thử phần trăm đồng vị ³⁵Cl (%):', min: 10, max: 90, step: 5, init: 50, win: 75 },
    banners: ['Bước 0: Kéo thanh trượt tìm tỉ lệ % làm M̄ khớp vạch 35.5', 'Bước 1: Khóa mốc khối phổ M̄(Cl) = 35.50', 'Bước 2: So sánh cánh tay đòn Δ₁ = 0.5 và Δ₂ = 1.5', 'Bước 3: Tỉ lệ số nguyên tử n(³⁵Cl) : n(³⁷Cl) = 3 : 1', 'Bước 4: Chốt đáp án %(³⁵Cl) = 75%'],
    winBadge: '%(³⁵Cl) = 75% · %(³⁷Cl) = 25%',
    finalReadout: 'Tại <code>75% ³⁵Cl</code> và <code>25% ³⁷Cl</code>, <code>M̄ = 0.75 × 35 + 0.25 × 37 = 35.50</code>.'
  });

  window.VARIANT_STAGE_CAPTIONS['101-2'] = {
    title: 'Cân Bằng Ba Hạt Cơ Bản (p, n, e) Trong Nguyên Tử Kim Loại X',
    guide: 'Kéo thanh trượt thay đổi số proton <code>p</code> để quan sát cấu trúc vỏ electron – hạt nhân tự cân bằng tổng hạt <code>2p + n = 40</code> và kiểm tra hiệu số hạt trong nhân.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mô hình hạt nhân – lớp vỏ nguyên tử kim loại <code>X</code> khi quét thử số proton <code>p</code> dưới ràng buộc tổng hạt <code>p + n + e = 40</code>.',
      '👣 <b>Bước 1/4:</b> Nguyên tử trung hòa về điện luôn có số electron vỏ bằng số proton nhân (<code>e = p</code>), rút gọn phương trình tổng hạt thành <code>2p + n = 40</code>.',
      '🔎 <b>Bước 2/4:</b> Quan sát bảng đếm hạt riêng trong vùng hạt nhân (chỉ gồm <code>n</code> và <code>p</code>): kiểm tra điều kiện hạt không mang điện nhiều hơn hạt mang điện <code>n − p = 1</code>.',
      '📐 <b>Bước 3/4:</b> Giải hệ <code>2p + n = 40</code> và <code>n − p = 1</code> (đồng thời thỏa mãn dải bền đồng vị <code>1 ≤ n ÷ p ≤ 1.5</code>) khóa nghiệm duy nhất tại <code>p = 13</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nguyên tử Nhôm (<code>Al: p = 13, n = 14, e = 13</code>) có số khối hạt nhân bằng <b>A = 13 + 14 = 27</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['101-2'] = (el) => mount101(el, {
    mode: 'particle_sum',
    stagePreset: [12, 14, 13, 13, 13],
    slider: { label: 'Kéo thử số hạt proton p (Z):', min: 10, max: 16, step: 1, init: 12, win: 13 },
    banners: ['Bước 0: Thay đổi p sao cho tổng 2p + n luôn bằng 40', 'Bước 1: Áp dụng điều kiện trung hòa điện e = p', 'Bước 2: Soi hiệu số hạt trong nhân n − p = 1', 'Bước 3: Kiểm tra tỉ số bền n ÷ p ∈ [1.0, 1.5]', 'Bước 4: Chốt p = 13, n = 14 ⇒ Số khối A = 27']
  });

  window.VARIANT_STAGE_CAPTIONS['101-3'] = {
    title: 'Phổ Đồng Vị Đồng (⁶³Cu / ⁶⁵Cu) & Lượng ⁶⁵Cu Trong Tinh Thể CuSO₄',
    guide: 'Kéo thanh trượt phần trăm đồng vị nhẹ <code>⁶³Cu</code> để dịch chuyển điểm tựa khối lượng mol trung bình <code>M̄(Cu)</code> khớp vạch phổ của mẫu <code>CuSO₄</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thanh đòn bẩy khối phổ hai đồng vị bền <code>⁶³Cu</code> và <code>⁶⁵Cu</code> của nguyên tố đồng (<code>Z = 29</code>) gắn với mẫu muối khan <code>CuSO₄</code>.',
      '👣 <b>Bước 1/4:</b> Đọc mốc nguyên tử khối trung bình <code>M̄(Cu) = 63.54</code> trên trục phổ ⇒ Khối lượng mol phân tử chính xác của muối là <code>M(CuSO₄) = 159.54 g/mol</code>.',
      '🔎 <b>Bước 2/4:</b> Cánh tay đòn từ <code>63</code> tới <code>63.54</code> bằng <code>Δ₁ = 0.54</code> trên tổng khoảng cách <code>2.00 u</code>, xác định phần trăm số nguyên tử <code>%(⁶⁵Cu) = 0.54 ÷ 2 = 27%</code>.',
      '⚗️ <b>Bước 3/4:</b> Quy đổi mẫu tinh thể <code>319.08 g CuSO₄</code> trên cân phân tích thành số mol nguyên tố đồng: <code>n(Cu) = 319.08 ÷ 159.54 = 2.00 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Với <code>n(⁶⁵Cu) = 2.00 × 27% = 0.54 mol</code>, khối lượng riêng đồng vị <code>⁶⁵Cu</code> là <b>0.54 × 65 = 35.1 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['101-3'] = (el) => mount101(el, {
    mode: 'isotope_lever', z: 29, elemSym: 'Cu', a1: 63, a2: 65, sym1: '⁶³Cu', sym2: '⁶⁵Cu', mTarget: 63.54,
    compoundMol: 2.0, shells: [2, 8, 18, 1],
    stagePreset: [50, 60, 68, 71, 73],
    slider: { label: 'Kéo thử phần trăm đồng vị ⁶³Cu (%):', min: 25, max: 90, step: 1, init: 50, win: 73 },
    banners: ['Bước 0: Kéo thanh trượt khớp M̄(Cu) = 63.54', 'Bước 1: Từ M(CuSO₄) = 159.54 suy ra n(Cu) = 2.00 mol', 'Bước 2: Đòn bẩy cho %(⁶⁵Cu) = 0.54 ÷ 2 = 27%', 'Bước 3: Số mol riêng n(⁶⁵Cu) = 2.00 × 0.27 = 0.54 mol', 'Bước 4: Nhân số khối riêng 65 ⇒ m(⁶⁵Cu) = 35.1 g'],
    winBadge: '0.54 mol ⁶⁵Cu × 65 g/mol = 35.1 g',
    finalReadout: 'Với <code>27% ⁶⁵Cu</code> trong <code>2.00 mol CuSO₄</code>, khối lượng <code>⁶⁵Cu = 0.54 × 65 = 35.1 g</code>.'
  });

  window.VARIANT_STAGE_CAPTIONS['101-4'] = {
    title: 'Bảng Tổ Hợp Xác Suất & Ba Đỉnh Phổ Khối Lượng Phân Tử Cl₂',
    guide: 'Kéo thanh trượt tỉ lệ nguyên tử <code>³⁵Cl</code> để quan sát sự biến thiên diện tích 4 ô ma trận tổ hợp xác suất và chiều cao 3 vạch phổ phân tử <code>Cl₂</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng ma trận xác suất <code>2 × 2</code> ghép ngẫu nhiên hai nguyên tử clo tạo ra ba đỉnh phổ khối lượng phân tử <code>Cl₂</code> tại <code>m/z = 70, 72, 74</code>.',
      '👣 <b>Bước 1/4:</b> Quan sát hai ô đường chéo phụ <code>(³⁵Cl–³⁷Cl)</code> và <code>(³⁷Cl–³⁵Cl)</code> trên ma trận: cả hai hoán vị đều chập vào chung đỉnh phân tử khối <code>M = 72</code>!',
      '🔎 <b>Bước 2/4:</b> Thiết lập khai triển nhị thức Newton chuẩn hóa cho tổng cường độ ba vạch phổ: <code>(p + q)² = p² + 2pq + q² = 100%</code>.',
      '📊 <b>Bước 3/4:</b> Khi kéo thanh trượt về đúng tỉ lệ tự nhiên <code>p = 75% (3/4)</code> và <code>q = 25% (1/4)</code>, chiều cao ba đỉnh phổ lập tỉ lệ <code>9 : 6 : 1</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đỉnh phân tử hỗn tạp <code>³⁵Cl³⁷Cl (M = 72)</code> chiếm chính xác <b>2 × 75% × 25% = 37.5%</b> tổng số phân tử!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['101-4'] = (el) => mount101(el, {
    mode: 'cl2_ms',
    stagePreset: [50, 60, 65, 70, 75],
    slider: { label: 'Kéo thử phần trăm nguyên tử ³⁵Cl (%):', min: 20, max: 90, step: 5, init: 50, win: 75 },
    banners: ['Bước 0: Quan sát sự phân bố 4 ô tổ hợp thành 3 vạch phổ', 'Bước 1: Hai hoán vị vị trí (35,37) và (37,35) cùng có M = 72', 'Bước 2: Thiết lập công thức xác suất vạch giữa = 2pq', 'Bước 3: Thay p = 3/4, q = 1/4 ⇒ Tỉ lệ 9 : 6 : 1', 'Bước 4: Chốt %(M = 72) = 6/16 = 37.5%']
  });

  // --- TOPIC 102 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_102_masslaw = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nung mẫu đá vôi trên cân hai đĩa mở — khí <code>CO₂</code> thoát ra làm đĩa cân bên trái nhẹ đi.',
    '👣 <b>Bước 1/4:</b> Bảo toàn khối lượng khôi phục mẫu ban đầu: <code>m(đá vôi) = 26.8 + 13.2 = 40.0 g</code>.',
    '🔎 <b>Bước 2/4:</b> Quy đổi độ giảm khối lượng thành số mol khí: <code>n(CO₂) = 13.2 ÷ 44 = 0.30 mol = n(CaCO₃)</code>.',
    '⚖️ <b>Bước 3/4:</b> Tách bạch <code>30.0 g CaCO₃</code> nguyên chất và <code>10.0 g</code> tạp chất trơ nằm lại trong bã rắn.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phần trăm khối lượng <code>CaCO₃</code> trong đá vôi là <b>30.0 ÷ 40.0 = 75%</b>!'
  ];
  window.VIZ_REGISTRY.chem_102_masslaw = (el) => mount102(el, {
    mode: 'calcination',
    stagePreset: [55, 60, 65, 70, 75],
    slider: { label: 'Thử độ tinh khiết %CaCO₃ trong 40 g đá vôi:', min: 40, max: 95, step: 5, init: 55, win: 75 },
    banners: ['Bước 0: Kéo độ tinh khiết thử nghiệm để cân bằng đĩa cân 26.8 g', 'Bước 1: Bảo toàn khối lượng ⇒ Mẫu đá vôi đầu nặng 40.0 g', 'Bước 2: Độ hụt 13.2 g là CO₂ ⇒ n(CaCO₃) = 0.30 mol', 'Bước 3: Khối lượng CaCO₃ nguyên chất = 30.0 g', 'Bước 4: Chốt %m(CaCO₃) = 75%']
  });

  window.VARIANT_STAGE_CAPTIONS['102-2'] = {
    title: 'Hòa Tan Hỗn Hợp (Mg, Fe) Trong HCl & Bảo Toàn Gốc Clorua Tạo Muối',
    guide: 'Kéo thanh trượt tiến độ hòa tan hỗn hợp <code>(Mg, Fe)</code> trong dung dịch <code>HCl</code> để theo dõi lượng bọt khí <code>H₂</code> thoát ra và lượng gốc <code>Cl⁻</code> chuyển vào muối.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cốc phản ứng hòa tan hoàn toàn <code>10.4 g</code> hỗn hợp bột <code>(Mg, Fe)</code> trong dung dịch <code>HCl</code> dư giải phóng bọt khí <code>H₂↑</code> vào ống thu.',
      '👣 <b>Bước 1/4:</b> Theo bảo toàn nguyên tố hiđro (<code>2HCl ⟶ H₂↑ + 2Cl⁻</code>), cứ thoát ra <code>1 mol</code> khí <code>H₂</code> thì có đúng <code>2 mol</code> ion <code>Cl⁻</code> đi vào muối kim loại.',
      '🔎 <b>Bước 2/4:</b> Khi ống đong thu đủ <code>0.30 mol H₂</code>, tổng lượng anion clorua gắn với hai cation <code>Mg²⁺, Fe²⁺</code> trong dung dịch là <code>n(Cl⁻) = 2 × 0.30 = 0.60 mol</code>.',
      '⚗️ <b>Bước 3/4:</b> Kiểm tra nghiệm thực của hệ kim loại trên bảng hiển thị: <code>0.20 mol Mg (4.8 g) + 0.10 mol Fe (5.6 g) = 10.4 g</code> (cả hai đều dương hợp lí).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cô cạn dung dịch thu được khối lượng muối clorua khan bằng <b>10.4 + 0.60 × 35.5 = 31.7 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['102-2'] = (el) => mount102(el, {
    mode: 'metal_acid',
    stagePreset: [40, 55, 70, 85, 100],
    slider: { label: 'Kéo tiến độ phản ứng hòa tan (%):', min: 10, max: 100, step: 5, init: 40, win: 100 },
    banners: ['Bước 0: Kéo tiến độ hòa tan quan sát lượng H₂ và Cl⁻ tăng tỉ lệ', 'Bước 1: Bảo toàn H ⇒ n(HCl pư) = 2 × n(H₂)', 'Bước 2: Ghép m(muối) = m(kim loại) + m(Cl⁻)', 'Bước 3: Đối chiếu nghiệm riêng 0.20 mol MgCl₂ + 0.10 mol FeCl₂', 'Bước 4: Chốt khối lượng muối khan = 31.7 g']
  });

  window.VARIANT_STAGE_CAPTIONS['102-3'] = {
    title: 'Đòn Bẩy Tỉ Khối Hỗn Hợp Khí CO – CO₂ Đối Với Khí Hiđro',
    guide: 'Kéo thanh trượt số mol <code>CO₂</code> trong bình kín để quan sát đòn bẩy khối lượng mol trung bình <code>M̄</code> dịch chuyển giữa hai đầu mút <code>CO (28)</code> và <code>CO₂ (44)</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bình khí kín chứa <code>0.80 mol</code> hỗn hợp <code>X (CO, CO₂)</code> kết nối với thanh đòn bẩy đo khối lượng mol trung bình <code>M̄(X)</code>.',
      '👣 <b>Bước 1/4:</b> Từ dữ kiện tỉ khối hơi đối với hiđro <code>d(X/H₂) = 20</code>, xác định vạch điểm tựa cân bằng trên trục khối lượng mol tại <code>M̄(X) = 20 × 2 = 40 g/mol</code>.',
      '🔎 <b>Bước 2/4:</b> Đo khoảng cách từ hai đầu mút <code>CO (28)</code> và <code>CO₂ (44)</code> tới mốc <code>40</code>: quy tắc đường chéo cho tỉ lệ mol <code>n(CO) : n(CO₂) = 4 : 12 = 1 : 3</code>.',
      '📐 <b>Bước 3/4:</b> Phân bổ tổng lượng khí <code>0.80 mol</code> trong bình theo tỉ lệ <code>1 : 3</code> thu được <code>n(CO) = 0.20 mol</code> và <code>n(CO₂) = 0.60 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhân số mol với phân tử khối <code>44 g/mol</code> chốt khối lượng riêng khí <code>CO₂</code> bằng <b>0.60 × 44 = 26.4 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['102-3'] = (el) => mount102(el, {
    mode: 'gas_density',
    stagePreset: [0.30, 0.40, 0.45, 0.50, 0.60],
    slider: { label: 'Kéo thử số mol CO₂ trong 0.80 mol hỗn hợp:', min: 0.10, max: 0.75, step: 0.05, init: 0.30, win: 0.60 },
    banners: ['Bước 0: Kéo thử số mol CO₂ để đưa tỉ khối d(X/H₂) về 20', 'Bước 1: Đổi tỉ khối ra M̄(X) = 20 × 2 = 40 g/mol', 'Bước 2: Tỉ lệ mol n(CO) : n(CO₂) = 4 : 12 = 1 : 3', 'Bước 3: Xác định n(CO₂) = 0.60 mol', 'Bước 4: Chốt khối lượng m(CO₂) = 26.4 g']
  });

  window.VARIANT_STAGE_CAPTIONS['102-4'] = {
    title: 'Quy Đổi Nguyên Tố (Fe, O) Khi Hòa Tan Hỗn Hợp Ba Oxit Sắt Bằng HCl',
    guide: 'Kéo thanh trượt thể tích dung dịch <code>HCl 2.0 M</code> nhỏ từ buret để theo dõi quá trình ion <code>H⁺</code> kết hợp vừa đủ với nguyên tử oxi trong hỗn hợp ba oxit sắt.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Buret chuẩn độ nhỏ dung dịch <code>HCl 2.0 M</code> xuống cốc chứa <code>22.4 g</code> hỗn hợp ba oxit sắt (được điều chế từ <code>16.8 g Fe</code>).',
      '👣 <b>Bước 1/4:</b> Áp dụng bảo toàn khối lượng cho giai đoạn đốt sắt trước đó để tách riêng lượng nguyên tử oxi trong hỗn hợp: <code>m(O) = 22.4 − 16.8 = 5.6 g (0.35 mol O)</code>.',
      '🔎 <b>Bước 2/4:</b> Quan sát sơ đồ quy đổi ion trong cốc: bản chất hòa tan vừa đủ mọi oxit kim loại bằng axit luôn là phản ứng <code>O²⁻(oxit) + 2H⁺ ⟶ H₂O</code>.',
      '⚗️ <b>Bước 3/4:</b> Bảo toàn nguyên tố O và H cho thấy tổng số mol axit clohiđric phản ứng vừa đủ bằng <code>n(HCl) = n(H⁺) = 2 · n(O) = 2 × 0.35 = 0.70 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Mực chất lỏng trên buret dừng đúng điểm hòa tan hết oxit tại thể tích <b>V(HCl) = 0.70 ÷ 2.0 = 350 mL</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['102-4'] = (el) => mount102(el, {
    mode: 'oxide_acid',
    stagePreset: [175, 225, 275, 300, 350],
    slider: { label: 'Kéo thể tích dung dịch HCl 2.0 M (mL):', min: 100, max: 450, step: 25, init: 175, win: 350 },
    banners: ['Bước 0: Nhỏ thử HCl 2.0 M quan sát tiến độ hòa tan lượng oxi oxit', 'Bước 1: Bảo toàn khối lượng ⇒ n(O trong oxit) = 0.35 mol', 'Bước 2: Ghép ion 2H⁺ + O(oxit) ⟶ H₂O', 'Bước 3: Cần đúng n(HCl) = 0.70 mol', 'Bước 4: Chốt thể tích V(dd HCl 2.0 M) = 350 mL']
  });

  // --- TOPIC 103 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_103_solub = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Trộn hai dung dịch <code>NaCl 10%</code> và <code>NaCl 25%</code> trên cân đòn bẩy nồng độ với tổng khối lượng dung dịch khóa ở <code>600 g</code>.',
    '👣 <b>Bước 1/4:</b> Đặt điểm tựa cân bằng tại nồng độ đích <code>15%</code> trên thước đo ⇒ Hai cánh tay đòn chênh lệch nồng độ là <code>ΔC₁ = 5%</code> và <code>ΔC₂ = 10%</code>.',
    '🔎 <b>Bước 2/4:</b> Theo quy tắc đường chéo bảo toàn chất tan, khối lượng hai dung dịch tỉ lệ nghịch với tay đòn: <code>m(A) : m(B) = 10 : 5 = 2 : 1</code>.',
    '⚖️ <b>Bước 3/4:</b> Chia tổng khối lượng <code>600 g</code> trên thanh đòn thành <code>2 + 1 = 3</code> phần bằng nhau, trong đó dung dịch <code>10%</code> chiếm <code>2</code> phần.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng dung dịch <code>NaCl 10%</code> cần lấy là <b>400 g</b> (phối trộn với <code>200 g</code> dung dịch <code>NaCl 25%</code>)!'
  ];
  window.VIZ_REGISTRY.chem_103_solub = (el) => mount103(el, {
    mode: 'mix_lever', subMode: 'two_sol',
    stagePreset: [250, 300, 325, 350, 400],
    slider: { label: 'Kéo thử khối lượng dung dịch A (NaCl 10%, g):', min: 100, max: 500, step: 25, init: 250, win: 400 },
    st1Text: 'Cánh tay đòn: |15 − 10| = 5 và |25 − 15| = 10',
    st2Text: 'Đường chéo: m(A) ÷ m(B) = 10 ÷ 5 = 2 ÷ 1',
    st3Text: 'Tổng m(A) + m(B) = 600 g (chia 3 phần)',
    winBadge: 'm(dd NaCl 10%) = 400 g · m(dd 25%) = 200 g',
    finalReadout: 'Trộn <code>400 g</code> dd <code>10%</code> (<code>40 g NaCl</code>) với <code>200 g</code> dd <code>25%</code> (<code>50 g NaCl</code>) được <code>600 g</code> dd <code>15%</code>.',
    banners: ['Bước 0: Kéo thanh trượt tìm lượng dd A giúp đòn bẩy thăng bằng ở 15%', 'Bước 1: Đo hiệu nồng độ hai bên mốc đích 15%', 'Bước 2: Lập tỉ số khối lượng m(A) : m(B) = 2 : 1', 'Bước 3: Giải trên tổng khối lượng 600 g', 'Bước 4: Chốt đáp án m(A) = 400 g']
  });

  window.VARIANT_STAGE_CAPTIONS['103-2'] = {
    title: 'Hòa Tan Thêm Tinh Thể KNO₃ Khan (100%) Vào Dung Dịch KNO₃ 15%',
    guide: 'Kéo thanh trượt khối lượng tinh thể <code>KNO₃</code> khan thêm vào cốc để quan sát nồng độ phần trăm tăng dần trong khi khối lượng dung môi nước giữ bất biến.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thêm từng lượng nhỏ tinh thể <code>KNO₃</code> khan (<code>C = 100%</code>) vào <code>320 g</code> dung dịch <code>15%</code>.',
      '👣 <b>Bước 1/4:</b> Nhận diện bất biến vàng: khối lượng dung môi nước giữ nguyên <code>320 × 85% = 272 g</code>!',
      '🔎 <b>Bước 2/4:</b> Trong dung dịch đích <code>20%</code>, lượng nước <code>272 g</code> đó chiếm đúng <code>80%</code> tổng khối lượng.',
      '📐 <b>Bước 3/4:</b> Suy ra khối lượng dung dịch sau khi pha là <code>272 ÷ 0.80 = 340 g</code> (hoặc đường chéo tỉ lệ <code>1 : 16</code>).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Lượng muối <code>KNO₃</code> khan cần hòa tan thêm là <b>340 − 320 = 20 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['103-2'] = (el) => mount103(el, {
    mode: 'mix_lever', subMode: 'add_solid',
    stagePreset: [10, 12, 14, 16, 20],
    slider: { label: 'Kéo thử khối lượng KNO₃ khan thêm vào (g):', min: 0, max: 45, step: 2, init: 10, win: 20 },
    st1Text: 'Bất biến nước: m(H₂O) = 320 × 85% = 272 g',
    st2Text: 'Đường chéo (100%): m ÷ 320 = (20−15) ÷ (100−20)',
    st3Text: 'm ÷ 320 = 5 ÷ 80 = 1 ÷ 16 ⇒ m(dd mới) = 340 g',
    winBadge: 'Thêm đúng m = 20 g KNO₃ khan → C% = 20.00%',
    finalReadout: 'Hòa tan thêm <code>20 g KNO₃</code> khan vào <code>320 g</code> dd <code>15%</code> được <code>340 g</code> dd chứa <code>68 g KNO₃</code> (<code>20%</code>).',
    banners: ['Bước 0: Kéo lượng muối khan thêm vào để nâng C% từ 15% lên 20%', 'Bước 1: Khóa bất biến dung môi m(H₂O) = 272 g', 'Bước 2: Áp dụng đường chéo giữa 15% và 100% quanh đích 20%', 'Bước 3: Khối lượng dung dịch mới = 272 ÷ 0.80 = 340 g', 'Bước 4: Chốt khối lượng muối thêm m = 20 g']
  });

  window.VARIANT_STAGE_CAPTIONS['103-3'] = {
    title: 'Đường Cong Độ Tan KNO₃ & Kết Tinh Muối Khan Khi Hạ Từ 80 °C Về 20 °C',
    guide: 'Kéo thanh trượt hạ nhiệt độ dung dịch bão hòa dọc theo đường cong độ tan <code>S(T)</code> để quan sát lượng tinh thể <code>KNO₃</code> khan tách ra dưới đáy cốc.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đường cong độ tan dốc đứng của <code>KNO₃</code> từ <code>80 °C (S = 170)</code> xuống vùng nhiệt độ thấp.',
      '👣 <b>Bước 1/4:</b> Ở <code>80 °C</code>, mẫu chuẩn <code>100 + 170 = 270 g</code> gấp đôi lên thành <code>540 g</code> gồm <code>200 g H₂O</code> và <code>340 g KNO₃</code>.',
      '🔎 <b>Bước 2/4:</b> Tinh thể tách ra là muối khan nên toàn bộ <code>200 g H₂O</code> vẫn nằm nguyên trong pha dung dịch.',
      '❄️ <b>Bước 3/4:</b> Ở <code>20 °C (S = 32)</code>, <code>200 g H₂O</code> chỉ còn giữ lại được tối đa <code>2 × 32 = 64 g KNO₃</code> hòa tan.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Lượng tinh thể <code>KNO₃</code> khan tách ra ở <code>20 °C</code> là <b>340 − 64 = 276 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['103-3'] = (el) => mount103(el, {
    mode: 'solubility', subMode: 'kno3', tLow: 20, tHigh: 80, sLow: 32, sHigh: 170,
    stagePreset: [60, 50, 40, 30, 20],
    slider: { label: 'Kéo hạ nhiệt độ dung dịch T (°C):', min: 20, max: 80, step: 5, init: 60, win: 20 },
    st1Text: 'Ở 80 °C (540 g dd): 200 g H₂O + 340 g KNO₃',
    st2Text: 'Muối kết tinh khan ⇒ m(H₂O) = 200 g bất biến',
    st3Text: 'Ở 20 °C: còn tan 2 × 32 = 64 g KNO₃',
    winBadge: 'Tại 20 °C: Kết tinh 340 − 64 = 276 g KNO₃ khan',
    finalReadout: 'Khi hạ xuống <code>20 °C</code>, <code>200 g</code> nước giữ lại <code>64 g KNO₃</code>, tách ra <code>276 g KNO₃</code> khan.',
    banners: ['Bước 0: Kéo hạ nhiệt độ từ 80 °C để quan sát tinh thể KNO₃ lắng xuống', 'Bước 1: Phân tích 540 g dd ở 80 °C thành 200 g H₂O + 340 g KNO₃', 'Bước 2: Giữ cố định 200 g dung môi nước', 'Bước 3: Tính sức chứa tối đa ở 20 °C là 64 g KNO₃', 'Bước 4: Chốt khối lượng kết tinh = 276 g']
  });

  window.VARIANT_STAGE_CAPTIONS['103-4'] = {
    title: 'Kết Tinh Phèn Xanh Ngậm Nước CuSO₄·5H₂O Khi Hạ Từ 85 °C Về 30 °C',
    guide: 'Kéo thanh trượt hạ nhiệt độ dung dịch <code>CuSO₄</code> bão hòa để quan sát tinh thể ngậm nước <code>CuSO₄·5H₂O</code> kết tinh đồng thời kéo cả muối lẫn nước khỏi pha lỏng.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Làm lạnh <code>316 g</code> dung dịch <code>CuSO₄</code> bão hòa từ <code>85 °C (S = 58)</code> xuống <code>30 °C</code> làm tách ra tinh thể xanh lam <code>CuSO₄·5H₂O</code>.',
      '👣 <b>Bước 1/4:</b> Phân tích thành phần cốc ban đầu ở <code>85 °C</code> (<code>316 g = 2 × 158 g</code> mẫu chuẩn): dung dịch chứa <code>116 g CuSO₄</code> nguyên chất và <code>200 g H₂O</code>.',
      '🔎 <b>Bước 2/4:</b> Đặt <code>x</code> là số mol tinh thể <code>CuSO₄·5H₂O (M = 250 g/mol)</code> tách ra ở đáy cốc ⇒ Pha lỏng mất đồng thời <code>160x g CuSO₄</code> và <code>90x g H₂O</code>!',
      '❄️ <b>Bước 3/4:</b> Thiết lập tỉ lệ bão hòa của nước cái ở <code>30 °C (S = 25 g / 100 g H₂O)</code>: <code>(116 − 160x) ÷ (200 − 90x) = 25 ÷ 100 ⇒ x = 0.48 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng tinh thể phèn xanh <code>CuSO₄·5H₂O</code> thu được dưới đáy cốc bằng <b>0.48 × 250 = 120 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['103-4'] = (el) => mount103(el, {
    mode: 'solubility', subMode: 'cuso4', tLow: 30, tHigh: 85, sLow: 25, sHigh: 58,
    stagePreset: [65, 55, 45, 35, 30],
    slider: { label: 'Kéo hạ nhiệt độ dung dịch T (°C):', min: 30, max: 85, step: 5, init: 65, win: 30 },
    st1Text: 'Ở 85 °C (316 g dd): 200 g H₂O + 116 g CuSO₄',
    st2Text: 'Hidrat: (116 − 160x) ÷ (200 − 90x) = 25 ÷ 100',
    st3Text: 'Giải ra x = 0.48 mol tinh thể',
    winBadge: 'Tại 30 °C: Kết tinh 0.48 × 250 = 120 g CuSO₄·5H₂O',
    finalReadout: 'Ở <code>30 °C</code> tách ra <code>0.48 mol CuSO₄·5H₂O</code> nặng <code>120 g</code> (dung dịch còn <code>39.2 g CuSO₄ / 156.8 g H₂O</code>).',
    banners: ['Bước 0: Hạ nhiệt độ quan sát tinh thể xanh CuSO₄·5H₂O kéo theo cả nước kết tinh', 'Bước 1: Tách 316 g dd đầu thành 116 g CuSO₄ và 200 g H₂O', 'Bước 2: Trừ đồng thời 160x gam CuSO₄ và 90x gam H₂O', 'Bước 3: Áp tỉ số bão hòa S₃₀ = 25/100 giải được x = 0.48 mol', 'Bước 4: Chốt khối lượng tinh thể m = 120 g']
  });

  // --- TOPIC 104 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_104_exoendo = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Giản đồ năng lượng phản ứng tỏa nhiệt tôi vôi <code>CaO + H₂O</code> (<code>ΔH = −65 kJ/mol</code>) đặt cạnh mặt cắt nhiệt lượng kế cốc xốp.',
    '👣 <b>Bước 1/4:</b> Trên giản đồ enthalpy, bậc sản phẩm nằm thấp hơn chất đầu ⇒ Hóa năng giải phóng thành nhiệt năng truyền trực tiếp vào khối nước trong cốc.',
    '🔎 <b>Bước 2/4:</b> Hòa tan hết <code>5.6 g CaO (M = 56 g/mol)</code> ứng với <code>n = 0.10 mol</code> phản ứng, lượng nhiệt tỏa ra trong cốc xốp là <code>Q = 0.10 × 65 = 6.5 kJ</code>.',
    '🌡️ <b>Bước 3/4:</b> Quan sát cột thủy ngân nhiệt kế dâng cao: chia nhiệt lượng <code>Q = 6.5 kJ</code> cho tổng nhiệt dung của hệ trong cốc <code>C = 0.50 kJ/°C</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhiệt kế trong nhiệt lượng kế cốc xốp ghi nhận độ tăng nhiệt độ <b>ΔT = 6.5 ÷ 0.50 = 13 °C</b>!'
  ];
  window.VIZ_REGISTRY.chem_104_exoendo = (el) => mount104(el, {
    mode: 'calorimeter', isExo: true, showDeltaOnly: true, formula: 'CaO', molarMass: 56, dH: -65, heatCapKj: 0.50, t0: 25,
    stagePreset: [2.8, 3.5, 4.2, 4.9, 5.6],
    slider: { label: 'Kéo thử khối lượng CaO cho vào cốc (g):', min: 1.4, max: 8.4, step: 0.7, init: 2.8, win: 5.6 },
    st1Text: 'ΔH = −65 kJ/mol &lt; 0: Tỏa nhiệt vào nước',
    st2Text: '5.6 g CaO = 0.10 mol ⇒ Q = 0.10 × 65 = 6.5 kJ',
    st3Text: 'ΔT = Q ÷ C = 6.5 ÷ 0.50',
    winBadge: '5.6 g CaO tỏa 6.5 kJ → Tăng ΔT = 13 °C',
    finalReadout: '<code>0.10 mol CaO</code> tỏa ra <code>6.5 kJ</code> truyền cho hệ <code>C = 0.50 kJ/°C</code> làm tăng đúng <code>13 °C</code>.',
    banners: ['Bước 0: Kéo khối lượng CaO quan sát cột nhiệt kế dâng lên', 'Bước 1: Xác nhận chiều tỏa nhiệt ΔH = −65 kJ/mol', 'Bước 2: Tính n(CaO) = 0.10 mol ⇒ Q = 6.5 kJ', 'Bước 3: Chia nhiệt dung C = 0.50 kJ/°C', 'Bước 4: Chốt độ tăng nhiệt độ ΔT = 13 °C']
  });

  window.VARIANT_STAGE_CAPTIONS['104-2'] = {
    title: 'Giản Đồ Thu Nhiệt & Túi Chườm Lạnh Y Tế NH₄NO₃',
    guide: 'Kéo thanh trượt khối lượng muối <code>NH₄NO₃</code> hòa tan trong túi chườm để quan sát giản đồ thu nhiệt và mức hạ cột nhiệt kế của dung dịch.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hòa tan <code>NH₄NO₃</code> thu nhiệt (<code>ΔH = +25.0 kJ/mol</code>) rút nhiệt từ <code>250 g</code> dung dịch.',
      '👣 <b>Bước 1/4:</b> Mức sản phẩm cao hơn chất đầu ⇒ Quá trình hút nhiệt làm cột nhiệt kế hạ xuống dưới <code>24.0 °C</code>.',
      '🔎 <b>Bước 2/4:</b> Với <code>16.0 g NH₄NO₃ (M = 80)</code> có <code>n = 0.20 mol</code> ⇒ Thu vào <code>Q = 5.0 kJ = 5000 J</code>.',
      '❄️ <b>Bước 3/4:</b> Tổng nhiệt dung <code>m·c = 250 × 4.0 = 1000 J/°C</code> ⇒ Độ hạ nhiệt độ <code>ΔT = 5.0 °C</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhiệt độ cuối cùng của túi chườm lạnh là <b>24.0 − 5.0 = 19 °C</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['104-2'] = (el) => mount104(el, {
    mode: 'calorimeter', isExo: false, showDeltaOnly: false, formula: 'NH₄NO₃', molarMass: 80, dH: 25, heatCapKj: 1.0, t0: 24,
    stagePreset: [8.0, 10.0, 12.0, 14.0, 16.0],
    slider: { label: 'Kéo thử khối lượng NH₄NO₃ trong túi chườm (g):', min: 4.0, max: 28.0, step: 2.0, init: 8.0, win: 16.0 },
    st1Text: 'ΔH = +25.0 kJ/mol &gt; 0: Thu nhiệt làm lạnh',
    st2Text: '16.0 g ÷ 80 = 0.20 mol ⇒ Q(thu) = 5000 J',
    st3Text: 'm·c = 1000 J/°C ⇒ Hạ ΔT = 5.0 °C',
    winBadge: 'Nhiệt độ cuối của túi chườm: T = 24.0 − 5.0 = 19 °C',
    finalReadout: '<code>0.20 mol NH₄NO₃</code> thu <code>5000 J</code> làm <code>250 g</code> dung dịch hạ từ <code>24.0 °C</code> xuống <code>19 °C</code>.',
    banners: ['Bước 0: Thay đổi lượng muối NH₄NO₃ quan sát độ hạ nhiệt độ túi chườm', 'Bước 1: Quá trình thu nhiệt rút nhiệt năng từ chính dung dịch', 'Bước 2: Đổi 16.0 g NH₄NO₃ = 0.20 mol ⇒ Q = 5000 J', 'Bước 3: Độ giảm nhiệt độ ΔT = 5000 ÷ 1000 = 5.0 °C', 'Bước 4: Chốt nhiệt độ cuối cùng T = 19 °C']
  });

  window.VARIANT_STAGE_CAPTIONS['104-3'] = {
    title: 'Động Học Phân Hủy H₂O₂ Có Xúc Tác MnO₂ & Tốc Độ Trung Bình',
    guide: 'Kéo thanh trượt chọn mốc thời gian đo <code>Δt</code> để đối chiếu độ dốc đường thoát khí <code>O₂</code> với đường tiêu thụ <code>H₂O₂</code> trên đồ thị động học có xúc tác <code>MnO₂</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bình phản ứng phân hủy <code>100 mL (0.10 L)</code> dung dịch <code>H₂O₂</code> trên bề mặt xúc tác <code>MnO₂</code> đồng bộ với đồ thị số mol khí <code>O₂(t)</code>.',
      '👣 <b>Bước 1/4:</b> Theo hệ số tỉ lượng <code>2H₂O₂ ⟶ 2H₂O + O₂↑</code>, độ giảm số mol <code>H₂O₂</code> trên đồ thị luôn gấp đôi số mol bọt khí <code>O₂</code> thu được!',
      '🔎 <b>Bước 2/4:</b> Chia lượng <code>H₂O₂</code> đã phân hủy cho thể tích dung dịch không đổi <code>V = 0.10 L</code> để quy đổi sang độ giảm nồng độ mol <code>|ΔC(H₂O₂)|</code>.',
      '⏱️ <b>Bước 3/4:</b> Đọc tọa độ trên đồ thị tại mốc thời gian <code>Δt = 40 s</code>: <code>n(O₂) = 0.030 mol ⇒ n(H₂O₂ pư) = 0.060 mol ⇒ |ΔC| = 0.60 mol/L</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tốc độ trung bình tính theo chất phản ứng <code>H₂O₂</code> trong <code>40 s</code> đầu là <b>v̄ = 0.60 ÷ 40 = 0.015 mol/(L·s)</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['104-3'] = (el) => mount104(el, {
    mode: 'kinetics_h2o2',
    stagePreset: [15, 20, 25, 30, 40],
    slider: { label: 'Kéo mốc thời gian đo Δt (giây):', min: 10, max: 60, step: 5, init: 15, win: 40 },
    banners: ['Bước 0: Kéo thời gian Δt để đọc số mol O₂ thoát vào ống thu khí', 'Bước 1: Nhân hệ số tỉ lượng 2 ⇒ n(H₂O₂ pư) = 2 × n(O₂)', 'Bước 2: Chia cho thể tích dung dịch V = 0.10 L', 'Bước 3: Tại Δt = 40 s thu được |ΔC(H₂O₂)| = 0.60 mol/L', 'Bước 4: Chốt tốc độ trung bình v̄(H₂O₂) = 0.015 mol/(L·s)']
  });

  window.VARIANT_STAGE_CAPTIONS['104-4'] = {
    title: 'Giản Đồ Hạ Rào Thế Năng Lượng Hoạt Hóa Khi Có Mặt Xúc Tác Pt',
    guide: 'Kéo thanh trượt điều chỉnh mức hạ đỉnh rào thế hoạt hóa trên bề mặt xúc tác <code>Pt</code> để so sánh chiều cao rào thế thuận và nghịch quanh mốc <code>ΔH</code> cố định.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đối chiếu đường rào thế chưa xúc tác (nét đứt) và đường có xúc tác <code>Pt</code> (nét liền xanh).',
      '👣 <b>Bước 1/4:</b> Xúc tác không làm dịch chuyển mức năng lượng đầu và cuối ⇒ <code>ΔH = −40 kJ/mol</code> bất biến!',
      '🔎 <b>Bước 2/4:</b> Khi đỉnh rào thế hạ <code>30 kJ/mol</code>, năng lượng hoạt hóa thuận giảm còn <code>85 − 30 = 55 kJ/mol</code>.',
      '📐 <b>Bước 3/4:</b> Đi ngược từ thung lũng sản phẩm <code>C</code> (thấp hơn <code>40 kJ/mol</code>) lên đỉnh mới phải cộng thêm <code>40 kJ/mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Năng lượng hoạt hóa nghịch khi có xúc tác là <b>55 + 40 = 95 kJ/mol</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['104-4'] = (el) => mount104(el, {
    mode: 'catalyst_ea',
    stagePreset: [10, 15, 20, 25, 30],
    slider: { label: 'Kéo mức hạ đỉnh rào thế của xúc tác (kJ/mol):', min: 0, max: 45, step: 5, init: 10, win: 30 },
    banners: ['Bước 0: Kéo thanh trượt quan sát đỉnh rào thế hạ đều cho cả 2 chiều', 'Bước 1: Ghi nhận bất biến nhiệt động ΔH = −40 kJ/mol', 'Bước 2: Tính rào thế thuận mới E′(thuận) = 85 − 30 = 55 kJ/mol', 'Bước 3: Áp dụng E′(nghịch) = E′(thuận) − ΔH', 'Bước 4: Chốt E′(nghịch) = 95 kJ/mol']
  });

  // --- TOPIC 105 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_105_fuel = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dây chuyền lò đốt cháy hoàn toàn hiđrocacbon <code>X</code> dẫn sản phẩm qua Bình 1 đựng <code>H₂SO₄</code> đặc rồi qua Bình 2 đựng <code>KOH</code>.',
    '👣 <b>Bước 1/4:</b> Đọc độ tăng khối lượng hai bình hấp thụ: Bình 1 giữ lại <code>7.2 g H₂O (0.40 mol)</code>; Bình 2 giữ lại <code>13.2 g CO₂ (0.30 mol)</code>.',
    '🔎 <b>Bước 2/4:</b> Bảo toàn nguyên tố C và H chuyển từ <code>X</code> sang sản phẩm: <code>m(C) = 0.30 × 12 = 3.60 g</code> và <code>m(H) = 2 × 0.40 × 1 = 0.80 g</code>.',
    '⚖️ <b>Bước 3/4:</b> Đối chiếu tỉ lệ mol nguyên tử <code>n(C) : n(H) = 0.30 : 0.80 = 3 : 8</code> trên mô hình phân tử xác nhận <code>X</code> là khí propan <code>C₃H₈</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng khối lượng hai nguyên tố thành phần thu được khối lượng mẫu đem đốt là <b>m(X) = 3.60 + 0.80 = 4.4 g</b>!'
  ];
  window.VIZ_REGISTRY.chem_105_fuel = (el) => mount105(el, {
    stagePreset: [20, 40, 60, 80, 100],
    slider: { label: 'Kéo tiến độ đốt cháy mẫu hiđrocacbon X (%):', min: 20, max: 100, step: 20, init: 20, win: 100 },
    compute: (pct) => {
      const f = pct / 100;
      const nH2O = 0.40 * f, nCO2 = 0.30 * f, nO2 = 0.50 * f;
      const mC = 12 * nCO2, mH = 2 * nH2O;
      return {
        sliderText: `Đã đốt cháy ${pct}% mẫu X`,
        sampleTag: `m(C+H) = ${(mC + mH).toFixed(2)} g`,
        nO2, nH2O, mH2O: 18 * nH2O, nCO2, mCO2: 44 * nCO2,
        readoutHtml: `🔥 <b>Ở ${pct}% mẫu cháy:</b> Bình 1 thu <code>${(18 * nH2O).toFixed(2)} g H₂O</code>, Bình 2 thu <code>${(44 * nCO2).toFixed(2)} g CO₂</code> → Tổng <code>m(C) + m(H) = ${(mC + mH).toFixed(2)} g</code>.`
      };
    },
    st1Text: 'Bình 1 (H₂SO₄ đặc): n(H₂O) = 7.2 ÷ 18 = 0.40 mol · Bình 2 (KOH): n(CO₂) = 0.30 mol',
    st2Text: 'Bảo toàn C &amp; H: m(C) = 3.60 g · m(H) = 2 × 0.40 = 0.80 g',
    st3Text: 'Hiđrocacbon chỉ gồm C và H ⇒ m(X) = m(C) + m(H)',
    winBadge: 'Khối lượng mẫu X đã đốt: m = 3.60 + 0.80 = 4.4 g',
    finalReadout: 'Toàn bộ mẫu chứa <code>3.60 g C</code> và <code>0.80 g H</code> → <code>m(X) = 4.4 g (0.10 mol C₃H₈)</code>.',
    banners: ['Bước 0: Quan sát thứ tự bắt buộc Bình H₂SO₄ đặc đặt trước Bình KOH', 'Bước 1: Đổi độ tăng khối lượng hai bình sang n(H₂O) và n(CO₂)', 'Bước 2: Tính m(C) = 3.60 g và m(H) = 0.80 g', 'Bước 3: Nhận diện C₃H₈ từ tỉ lệ C : H = 3 : 8', 'Bước 4: Chốt khối lượng mẫu m = 4.4 g']
  });

  window.VARIANT_STAGE_CAPTIONS['105-2'] = {
    title: 'Lập Công Thức Phân Tử Hiđrocacbon Khí (CH₂)ₙ Từ Tỉ Khối Với CH₄',
    guide: 'Kéo thanh trượt thử chỉ số bội <code>n</code> của công thức thực nghiệm <code>(CH₂)ₙ</code> để đối chiếu phân tử khối với phép đo tỉ khối hơi so với khí <code>CH₄</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Buồng đốt mẫu hiđrocacbon khí <code>Y</code> thu được <code>17.6 g CO₂</code> và <code>7.2 g H₂O</code> đặt cạnh mô hình lắp ghép bội số <code>(CH₂)ₙ</code>.',
      '👣 <b>Bước 1/4:</b> Quy đổi sản phẩm cháy trên cân phân tích: <code>n(CO₂) = 0.40 mol</code> và <code>n(H₂O) = 0.40 mol ⇒ n(C) : n(H) = 0.40 : 0.80 = 1 : 2</code>.',
      '🔎 <b>Bước 2/4:</b> Tỉ lệ tối giản <code>1 : 2</code> khóa công thức thực nghiệm của <code>Y</code> ở dạng <code>(CH₂)ₙ</code> với biểu thức phân tử khối <code>M(Y) = 14n (g/mol)</code>.',
      '📐 <b>Bước 3/4:</b> Đối chiếu cột đo tỉ khối hơi <code>d(Y/CH₄) = 3.5</code> suy ra <code>M(Y) = 3.5 × 16 = 56 g/mol ⇒ 14n = 56 ⇒ n = 4</code> (<code>C₄H₈</code>).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Một phân tử hiđrocacbon <code>C₄H₈</code> chứa tổng cộng <b>4 + 8 = 12 nguyên tử</b> C và H!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['105-2'] = (el) => mount105(el, {
    stagePreset: [2, 3, 5, 6, 4],
    slider: { label: 'Thử chỉ số n trong công thức (CH₂)ₙ:', min: 2, max: 6, step: 1, init: 2, win: 4 },
    compute: (n) => {
      const mMol = 14 * n;
      const dCH4 = mMol / 16;
      return {
        sliderText: `Thử C${n}H${2 * n} (M = ${mMol}, tổng ${3 * n} nguyên tử)`,
        sampleTag: `C${n}H${2 * n} (d/CH₄ = ${dCH4.toFixed(2)})`,
        nO2: 0.60, nH2O: 0.40, mH2O: 7.20, nCO2: 0.40, mCO2: 17.60,
        readoutHtml: `🧬 <b>Ứng viên C<sub>${n}</sub>H<sub>${2 * n}</sub>:</b> Đốt <code>${(0.40 / n).toFixed(2)} mol</code> đều cho <code>17.6 g CO₂</code> &amp; <code>7.2 g H₂O</code>, nhưng tỉ khối so với <code>CH₄</code> là <b>${dCH4.toFixed(2)}</b> (cần <code>3.50</code>).`
      };
    },
    st1Text: 'n(CO₂) = n(H₂O) = 0.40 mol ⇒ Tỉ lệ C : H = 1 : 2 ⇒ (CH₂)ₙ',
    st2Text: 'Tỉ khối d(Y/CH₄) = 3.5 ⇒ M(Y) = 3.5 × 16 = 56 g/mol',
    st3Text: 'Giải 14n = 56 ⇒ n = 4 (Công thức phân tử C₄H₈)',
    winBadge: 'Phân tử C₄H₈ có tổng 4 + 8 = 12 nguyên tử',
    finalReadout: 'Tại <code>n = 4 (C₄H₈)</code>, <code>M = 56 = 3.5 × 16</code> và tổng số nguyên tử trong 1 phân tử là <code>4 + 8 = 12</code>.',
    banners: ['Bước 0: Thử các giá trị n của họ (CH₂)ₙ so sánh với tỉ khối 3.5', 'Bước 1: Rút gọn n(C) : n(H) = 0.40 : 0.80 = 1 : 2', 'Bước 2: Tính phân tử khối M(Y) = 3.5 × 16 = 56 g/mol', 'Bước 3: Chốt n = 4 ⇒ Công thức phân tử C₄H₈', 'Bước 4: Chốt tổng số nguyên tử 4 + 8 = 12']
  });

  window.VARIANT_STAGE_CAPTIONS['105-3'] = {
    title: 'Đốt Hỗn Hợp Nhiên Liệu Khí CH₄ – C₃H₈ (0.30 mol) & Bảo Toàn Oxi',
    guide: 'Kéo thanh trượt thay đổi thành phần số mol <code>C₃H₈</code> trong hỗn hợp khí nhiên liệu <code>(CH₄, C₃H₈)</code> để kiểm chứng hiệu số mol <code>n(H₂O) − n(CO₂)</code> và lượng <code>O₂</code> cần đốt.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Buồng đốt hỗn hợp nhiên liệu <code>G</code> gồm <code>0.30 mol</code> hai ankan khí <code>(CH₄, C₃H₈)</code> trong luồng oxi tạo <code>CO₂</code> và <code>H₂O</code>.',
      '👣 <b>Bước 1/4:</b> Đọc đồng hồ hấp thụ sản phẩm cacbon đioxit: khối lượng <code>22.0 g CO₂</code> tương ứng chính xác với <code>n(CO₂) = 22.0 ÷ 44.0 = 0.50 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Áp dụng bất biến đốt cháy của mọi ankan mạch hở <code>CₙH₂ₙ₊₂</code>: <code>n(H₂O) − n(CO₂) = n(ankan) = 0.30 mol ⇒ n(H₂O) = 0.80 mol</code>!',
      '⚗️ <b>Bước 3/4:</b> Kiểm toán nguyên tử oxi trên sơ đồ dòng cháy (vì ankan không chứa O): <code>2 · n(O₂) = 2 · n(CO₂) + n(H₂O) = 2(0.50) + 0.80 = 1.80 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Lượng khí oxi tiêu thụ vừa đủ là <b>0.90 mol O₂</b> (ứng với thành phần <code>0.20 mol CH₄ + 0.10 mol C₃H₈</code>)!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['105-3'] = (el) => mount105(el, {
    stagePreset: [0.20, 0.18, 0.16, 0.14, 0.10],
    slider: { label: 'Kéo thử số mol C₃H₈ trong 0.30 mol hỗn hợp G:', min: 0.02, max: 0.26, step: 0.02, init: 0.20, win: 0.10 },
    compute: (nC3) => {
      const nC1 = +(0.30 - nC3).toFixed(2);
      const nCO2 = nC1 + 3 * nC3;
      const nH2O = nCO2 + 0.30;
      const nO2 = nCO2 + 0.5 * nH2O;
      return {
        sliderText: `n(C₃H₈) = ${nC3.toFixed(2)} · n(CH₄) = ${nC1.toFixed(2)}`,
        sampleTag: `0.30 mol ankan`,
        nO2, nH2O, mH2O: 18 * nH2O, nCO2, mCO2: 44 * nCO2,
        readoutHtml: `🔥 <b>Thử ${nC1.toFixed(2)} CH₄ + ${nC3.toFixed(2)} C₃H₈:</b> Sinh <code>${(44 * nCO2).toFixed(1)} g CO₂</code> (đề cho <code>22.0 g</code>), luôn có <code>n(H₂O) − n(CO₂) = 0.30 mol</code>, cần <code>${nO2.toFixed(2)} mol O₂</code>.`
      };
    },
    st1Text: 'Từ m(CO₂) = 22.0 g suy ra n(CO₂) = 0.50 mol',
    st2Text: 'Mọi ankan: n(H₂O) = n(CO₂) + n(ankan) = 0.50 + 0.30 = 0.80 mol',
    st3Text: 'Bảo toàn O: n(O₂) = n(CO₂) + n(H₂O) ÷ 2 = 0.50 + 0.40',
    winBadge: 'Số mol O₂ đốt cháy vừa đủ: n(O₂) = 0.90 mol',
    finalReadout: 'Với <code>0.50 mol CO₂</code> và <code>0.80 mol H₂O</code>, lượng oxi cần dùng là <code>n(O₂) = 0.90 mol</code>.',
    banners: ['Bước 0: Kéo tỉ lệ hai ankan để khớp 22.0 g CO₂ ở Bình 2', 'Bước 1: Đổi 22.0 g CO₂ = 0.50 mol', 'Bước 2: Dùng n(H₂O) − n(CO₂) = 0.30 ⇒ n(H₂O) = 0.80 mol', 'Bước 3: Bảo toàn nguyên tố O tìm n(O₂)', 'Bước 4: Chốt đáp án n(O₂) = 0.90 mol']
  });

  window.VARIANT_STAGE_CAPTIONS['105-4'] = {
    title: 'Phân Tích Hợp Chất Hữu Cơ Chứa Oxi (4.40 g Z, M = 88) & Cân Bằng Cháy',
    guide: 'Kéo thanh trượt thử hệ số cân bằng của phân tử <code>O₂</code> ngoài không khí để kiểm tra bảo toàn nguyên tố oxi khi trong phân tử chất hữu cơ <code>Z</code> đã có sẵn 2 nguyên tử oxi.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Phân tích đốt cháy <code>4.40 g</code> hợp chất hữu cơ thơm <code>Z (C, H, O)</code> thu được <code>8.80 g CO₂</code> và <code>3.60 g H₂O</code> trên dây chuyền hấp thụ.',
      '👣 <b>Bước 1/4:</b> Kiểm toán khối lượng nguyên tố: <code>m(C) = 2.40 g (0.20 mol)</code>, <code>m(H) = 0.40 g (0.40 mol)</code> ⇒ Phần hụt <code>4.40 − 2.80 = 1.60 g</code> chính là Oxi trong <code>Z</code>!',
      '🔎 <b>Bước 2/4:</b> Từ <code>n(O) = 0.10 mol</code> suy ra tỉ lệ <code>C : H : O = 2 : 4 : 1</code>; kết hợp phân tử khối <code>M = 88 g/mol</code> xác định công thức <code>C₄H₈O₂</code>.',
      '⚗️ <b>Bước 3/4:</b> Cân bằng phương trình đốt cháy <code>1 C₄H₈O₂ + 5 O₂ ⟶ 4 CO₂ + 4 H₂O</code> (vế phải cần <code>12 O</code>, trừ <code>2 O</code> có sẵn trong <code>Z</code> còn <code>5 O₂</code>!).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng toàn bộ hệ số nguyên tối giản của phương trình thu được <b>1 + 5 + 4 + 4 = 14</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['105-4'] = (el) => mount105(el, {
    stagePreset: [3, 4, 6, 7, 5],
    slider: { label: 'Kéo thử hệ số b của O₂ khi đốt 1 phân tử C₄H₈O₂:', min: 3, max: 7, step: 1, init: 3, win: 5 },
    compute: (bCoef) => {
      const oLeft = 2 + 2 * bCoef;
      const oRight = 4 * 2 + 4 * 1;
      return {
        sliderText: `Thử 1 C₄H₈O₂ + ${bCoef} O₂ → 4 CO₂ + 4 H₂O`,
        sampleTag: `4.40 g Z (0.05 mol)`,
        nO2: 0.05 * bCoef, nH2O: 0.20, mH2O: 3.60, nCO2: 0.20, mCO2: 8.80,
        readoutHtml: `⚖️ <b>Thử hệ số b = ${bCoef}:</b> Tổng nguyên tử O vế trái = <code>2 (trong Z) + 2×${bCoef} = ${oLeft}</code> so với vế phải <code>4×2 + 4×1 = ${oRight}</code>.`
      };
    },
    st1Text: 'm(O trong Z) = 4.40 − (2.40 + 0.40) = 1.60 g ⇒ 0.10 mol O',
    st2Text: 'Tỉ lệ C : H : O = 2 : 4 : 1 &amp; M = 88 ⇒ Công thức C₄H₈O₂',
    st3Text: 'Cân bằng O: 2 + 2b = 12 ⇒ b = 5 (1 C₄H₈O₂ + 5 O₂ → 4 CO₂ + 4 H₂O)',
    winBadge: 'Tổng hệ số nguyên tối giản: 1 + 5 + 4 + 4 = 14',
    finalReadout: 'Phương trình tối giản <code>C₄H₈O₂ + 5O₂ ⟶ 4CO₂ + 4H₂O</code> có tổng hệ số <code>1 + 5 + 4 + 4 = 14</code>.',
    banners: ['Bước 0: Thử hệ số O₂ và đối chiếu số nguyên tử O hai vế', 'Bước 1: Phát hiện 1.60 g Oxi nằm sẵn trong 4.40 g Z', 'Bước 2: Lập công thức phân tử C₄H₈O₂ từ M = 88', 'Bước 3: Trừ 2 O nội phân tử ⇒ Hệ số O₂ bằng 5', 'Bước 4: Chốt tổng hệ số a + b + c + d = 14']
  });

  // --- TOPIC 106 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_106_separ = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bản sắc ký giấy đặt trong bình bão hòa hơi dung môi với vạch xuất phát kẻ bút chì nằm cách mép dưới <code>1.5 cm</code>.',
    '👣 <b>Bước 1/4:</b> Đọc thước đo bên cạnh bản giấy và khấu trừ gốc vạch chì <code>1.5 cm</code>: quãng đường tiền tuyến dung môi thực chạy là <code>9.5 − 1.5 = 8.0 cm</code>.',
    '🔎 <b>Bước 2/4:</b> Xác định tâm vết xanh lục của <i>diệp lục a</i> trên bản giấy: quãng đường sắc tố thực dịch chuyển từ vạch chì là <code>5.1 − 1.5 = 3.6 cm</code>.',
    '📏 <b>Bước 3/4:</b> Kiểm chứng trên đồ thị tỉ lệ mao dẫn: thương số <code>d(vết chất) ÷ d(dung môi)</code> luôn giữ không đổi dọc suốt quá trình khai triển.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hệ số lưu giữ sắc ký của <i>diệp lục a</i> trong hệ dung môi này bằng <b>Rf = 3.6 ÷ 8.0 = 0.45</b>!'
  ];
  window.VIZ_REGISTRY.chem_106_separ = (el) => mount106(el, {
    mode: 'chromatography', baseCm: 1.5, maxRunCm: 8.0, pxPerCm: 14.5,
    spots: [{ name: 'Diệp lục a', rf: 0.45, color: '#059669' }],
    stagePreset: [40, 55, 70, 85, 100],
    slider: { label: 'Kéo tiến độ triển khai dung môi (%):', min: 25, max: 100, step: 15, init: 40, win: 100 },
    liveMetric: (dDm) => `Tọa độ vết từ mép giấy: ${(1.5 + 0.45 * dDm).toFixed(2)} cm`,
    st1Text: 'Gốc quy chiếu: vạch chì 1.5 cm (không tính từ 0!)',
    st2Text: 'Khi dừng: d(dung môi) = 9.5 − 1.5 = 8.0 cm',
    st3Text: 'd(diệp lục a) = 5.1 − 1.5 = 3.6 cm',
    winBadge: 'Hệ số lưu giữ: Rf = 3.6 ÷ 8.0 = 0.45',
    finalReadout: 'Trừ gốc <code>1.5 cm</code>: <code>d(chất) = 3.6 cm</code>, <code>d(dung môi) = 8.0 cm</code> → <code>R<sub>f</sub> = 0.45</code>.',
    banners: ['Bước 0: Kéo tiến độ chạy sắc ký quan sát vết diệp lục a đi lên', 'Bước 1: Quy chiếu mọi độ cao về vạch xuất phát bút chì (1.5 cm)', 'Bước 2: Tính d(dung môi) = 9.5 − 1.5 = 8.0 cm', 'Bước 3: Tính d(diệp lục a) = 5.1 − 1.5 = 3.6 cm', 'Bước 4: Chốt hệ số lưu giữ Rf = 0.45']
  });

  window.VARIANT_STAGE_CAPTIONS['106-2'] = {
    title: 'Độ Tách Rời Hai Vết Hoạt Chất A (Rf = 0.35) & B (Rf = 0.75)',
    guide: 'Kéo thanh trượt tiến độ dâng của tiền tuyến dung môi trên bản sắc ký để quan sát khoảng cách tách rời tuyến tính giữa hai vết hoạt chất <code>A</code> và <code>B</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai vết dược chất <code>A (Rf = 0.35)</code> và <code>B (Rf = 0.75)</code> xuất phát từ cùng vạch chì bắt đầu tách đôi khi dung môi leo lên.',
      '👣 <b>Bước 1/4:</b> Quan sát tốc độ di chuyển vi mô: chất <code>A</code> phân cực mạnh bị pha tĩnh giữ lại (<code>0.35 d</code>), còn chất <code>B</code> ít phân cực trôi nhanh theo pha động (<code>0.75 d</code>).',
      '🔎 <b>Bước 2/4:</b> Độ chênh lệch hệ số lưu giữ <code>ΔRf = Rf(B) − Rf(A) = 0.75 − 0.35 = 0.40</code> quyết định độ mở góc tách giữa hai tâm vết.',
      '📏 <b>Bước 3/4:</b> Khi tiền tuyến dung môi chạm vạch dừng ở độ cao <code>d = 12.0 cm</code> tính từ vạch xuất phát: <code>d(A) = 4.20 cm</code> và <code>d(B) = 9.00 cm</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khoảng cách phân giải giữa hai tâm vết hoạt chất trên bản sắc ký là <b>9.00 − 4.20 = 4.8 cm</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['106-2'] = (el) => mount106(el, {
    mode: 'chromatography', baseCm: 0.8, maxRunCm: 12.0, pxPerCm: 11.2,
    spots: [
      { name: 'Vết A (0.35)', rf: 0.35, color: '#0284c7' },
      { name: 'Vết B (0.75)', rf: 0.75, color: '#d97706' }
    ],
    stagePreset: [35, 50, 65, 80, 100],
    slider: { label: 'Kéo tiến độ chạy dung môi tới 12.0 cm (%):', min: 25, max: 100, step: 5, init: 35, win: 100 },
    liveMetric: (dDm) => `Độ tách Δd hiện tại = ${(0.40 * dDm).toFixed(2)} cm`,
    st1Text: 'd(A) = 0.35 × d(dm) · d(B) = 0.75 × d(dm)',
    st2Text: 'Hiệu hệ số ΔRf = 0.75 − 0.35 = 0.40',
    st3Text: 'Tại d(dm) = 12.0 cm: d(A) = 4.2 cm, d(B) = 9.0 cm',
    winBadge: 'Khoảng cách hai tâm vết: Δd = 4.8 cm',
    finalReadout: 'Khi <code>d<sub>dm</sub> = 12.0 cm</code>, tâm hai vết cách nhau <code>9.0 − 4.2 = 4.8 cm</code>.',
    banners: ['Bước 0: Quan sát hai vết A và B tách xa dần khi dung môi dâng cao', 'Bước 1: Biểu diễn quãng đường từng vết theo Rf', 'Bước 2: Xác định hiệu hệ số ΔRf = 0.40', 'Bước 3: Thay d(dung môi) = 12.0 cm', 'Bước 4: Chốt khoảng cách Δd = 4.8 cm']
  });

  window.VARIANT_STAGE_CAPTIONS['106-3'] = {
    title: 'Phễu Chiết Lỏng – Lỏng Nhiều Bậc Tách Iot (KD = 8.0)',
    guide: 'Kéo thanh trượt thay đổi số bậc chia nhỏ thể tích dung môi hữu cơ trong phễu chiết để so sánh lượng <code>I₂</code> còn sót lại trong pha nước theo cấp số nhân.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai phễu chiết đối chứng tách <code>0.60 g I₂</code> khỏi <code>100 mL</code> nước: chiết gộp 1 lần <code>100 mL</code> so với chia nhỏ nhiều bậc chiết.',
      '👣 <b>Bước 1/4:</b> Thiết lập cân bằng phân bố Nernst giữa hai pha không trộn lẫn với <code>KD = C(hữu cơ) ÷ C(nước) = 8.0</code> cho <code>100 mL</code> nước và <code>50 mL</code> dung môi.',
      '🔎 <b>Bước 2/4:</b> Mở khóa xả Lần chiết 1 (<code>50 mL</code>): phân số <code>I₂</code> còn lại trong pha nước là <code>q = 100 ÷ (100 + 8 × 50) = 0.20</code>, tức còn <code>0.120 g</code>.',
      '⚗️ <b>Bước 3/4:</b> Rót tiếp <code>50 mL</code> dung môi hữu cơ mới tinh khiết vào lắc Lần chiết 2: lượng <code>I₂</code> sót lại tiếp tục giảm còn <code>0.20</code> lần của <code>0.120 g</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Sau 2 bậc chiết liên tiếp (<code>2 × 50 mL</code>), pha nước nhạt màu chỉ còn sót <b>0.60 × 0.20² = 0.024 g I₂</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['106-3'] = (el) => mount106(el, {
    mode: 'extraction',
    stagePreset: [1, 3, 4, 3, 2],
    slider: { label: 'Thử số lần chia đều 100 mL dung môi chiết (n lần):', min: 1, max: 4, step: 1, init: 1, win: 2 },
    banners: ['Bước 0: Kéo thử số lần chia nhỏ 100 mL dung môi để so sánh hiệu quả', 'Bước 1: Đổi khối lượng sang nồng độ C = m ÷ V trong biểu thức KD = 8.0', 'Bước 2: Với V(hc) = 50 mL ⇒ Tỉ phần sót mỗi lần q = 100/500 = 0.20', 'Bước 3: Sau lần 1 còn 0.120 g; chiết tiếp lần 2 nhân thêm 0.20', 'Bước 4: Chốt lượng I₂ còn sót sau 2 lần = 0.024 g']
  });

  window.VARIANT_STAGE_CAPTIONS['106-4'] = {
    title: 'Chưng Cất Phân Đoạn Rượu Thô (250 g) & Cân Bằng Cặn Sôi Cao Glixerol',
    guide: 'Kéo thanh trượt khối lượng dịch cất thu sang bình hứng ở <code>≤ 80 °C</code> để theo dõi cân bằng vật chất của cấu tử sôi cao glixerol nằm lại toàn bộ trong bình cầu đun.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chưng cất <code>250 g</code> mẫu rượu thô ở <code>≤ 80 °C</code> thu phân đoạn đẳng phí sang bình hứng.',
      '👣 <b>Bước 1/4:</b> Khi hứng đủ <code>100 g</code> dịch cất, trong bình cầu đun còn lại đúng <code>250 − 100 = 150 g</code> chất lỏng.',
      '🔎 <b>Bước 2/4:</b> Vì glixerol sôi ở <code>290 °C</code> nên không bay hơi ở <code>80 °C</code> mà nằm trọn vẹn trong <code>150 g</code> bã bình cầu!',
      '⚖️ <b>Bước 3/4:</b> Trừ <code>5.0 g</code> etanol sót và <code>130.0 g</code> nước trong bình cầu ⇒ <code>m(glixerol) = 150 − 135 = 15.0 g</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phần trăm khối lượng glixerol trong mẫu đầu là <b>15.0 ÷ 250 = 6%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['106-4'] = (el) => mount106(el, {
    mode: 'distillation',
    stagePreset: [40, 50, 70, 80, 100],
    slider: { label: 'Kéo khối lượng dịch cất đã thu sang bình hứng (g):', min: 20, max: 100, step: 10, init: 40, win: 100 },
    banners: ['Bước 0: Kéo tiến độ chưng cất phân đoạn sôi thấp sang bình hứng', 'Bước 1: Bảo toàn khối lượng ⇒ Bình cầu còn 250 − 100 = 150 g', 'Bước 2: Glixerol (290 °C) không bay hơi sang bình hứng ở 80 °C', 'Bước 3: m(glixerol) = 150 − (5.0 + 130.0) = 15.0 g', 'Bước 4: Chốt %m(glixerol) trong 250 g mẫu đầu = 6%']
  });

  // --- TOPIC 201 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_201_period = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Quét bảng tuần hoàn tìm phi kim <code>R</code> tạo oxit cao nhất <code>RO₃</code> có khối lượng <code>R</code> gấp mười sáu lần khối lượng <code>H</code> trong hiđrua khí.',
    '👣 <b>Bước 1/4:</b> Quan sát cột nhóm trên bảng tuần hoàn: công thức oxit cao nhất <code>RO₃</code> cho biết hóa trị cao nhất với oxi là <code>6</code> ⇒ <code>R</code> thuộc nhóm <code>VIA</code>.',
    '🔎 <b>Bước 2/4:</b> Áp dụng quy tắc tổng hóa trị bằng 8 của Mendeleev: hóa trị với hiđro là <code>8 − 6 = 2</code>, khóa công thức hợp chất khí ở dạng <code>H₂R</code>.',
    '📐 <b>Bước 3/4:</b> Giải tỉ số khối lượng trong phân tử <code>H₂R</code>: <code>M(R) ÷ (2 × 1.0) = 16 ⇒ M(R) = 32 g/mol</code>, định danh Lưu huỳnh (<code>1s²2s²2p⁶3s²3p⁴</code>).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Ô nguyên tố Lưu huỳnh (<code>S</code>, chu kỳ 3, nhóm VIA) có số hiệu nguyên tử <b>Z = 16</b>!'
  ];
  window.VIZ_REGISTRY.chem_201_period = (el) => mount201(el, {
    highlightSet: [16],
    maskZPreWin: true,
    stagePreset: [14, 8, 16, 16, 16],
    stageHighlights: [[], [8, 16, 34], [8, 16], [16], [16]],
    slider: { label: 'Quét thử số hiệu nguyên tử Z (1..36):', min: 6, max: 35, step: 1, init: 14, win: 16 },
    metricLine: (e) => `Nhóm ${e.g} · Chu kỳ ${e.p}`,
    st1Text: 'Oxit RO₃ ⇒ Hóa trị VI với O (Nhóm VIA)',
    st2Text: 'Quy tắc bù 8: Hóa trị II với H ⇒ Khí H₂R',
    st3Text: 'M(R) ÷ 2 = 16 ⇒ M(R) = 32 (Lưu huỳnh S)',
    winBadge: 'Nguyên tố S (1s²2s²2p⁶3s²3p⁴) → Z = 16',
    finalReadout: 'Lưu huỳnh (<code>S</code>, chu kỳ 3, nhóm <code>VIA</code>) có oxit <code>SO₃</code>, hiđrua <code>H₂S (32:2 = 16:1)</code> và <code>Z = 16</code>.',
    banners: ['Bước 0: Kéo thanh Z hoặc nhấp ô nguyên tố để dò nhóm VIA', 'Bước 1: RO₃ ⇒ R thuộc nhóm VIA', 'Bước 2: Suy ra hợp chất khí với hiđro là H₂R', 'Bước 3: Giải M(R) = 32 ⇒ Lưu huỳnh (S)', 'Bước 4: Chốt số hiệu nguyên tử Z = 16']
  });

  window.VARIANT_STAGE_CAPTIONS['201-2'] = {
    title: 'Hai Nguyên Tố Kế Tiếp Cùng Chu Kỳ (ZA + ZB = 25) & Tổng Electron Phân Lớp p',
    guide: 'Kéo thanh trượt thử số hiệu nguyên tử <code>Z</code> trên hàng chu kỳ để kiểm tra cặp nguyên tố kế tiếp có tổng điện tích hạt nhân bằng <code>25</code> và đếm electron trên các phân lớp <code>p</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thanh trượt quét các cặp ô nguyên tố đứng sát cạnh nhau trên cùng một hàng ngang chu kỳ của bảng tuần hoàn hóa học.',
      '👣 <b>Bước 1/4:</b> Đứng kế tiếp cùng một chu kỳ cho <code>Z(B) − Z(A) = 1</code>; kết hợp phương trình <code>Z(A) + Z(B) = 25</code> giải được nghiệm duy nhất <code>Z(A) = 12, Z(B) = 13</code>.',
      '🔎 <b>Bước 2/4:</b> Kiểm tra trên sơ đồ bảng tuần hoàn: <code>Mg (Z = 12)</code> và <code>Al (Z = 13)</code> đều có đúng 3 lớp electron nên cùng nằm ở chu kỳ 3 (không bị nhảy hàng!).',
      '📐 <b>Bước 3/4:</b> Khai triển cấu hình electron theo mức năng lượng của nguyên tử <code>B (Al, Z = 13)</code> trên hình: <code>1s² 2s² 2p⁶ 3s² 3p¹</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng toàn bộ electron cư trú trên các phân lớp <code>2p⁶</code> và <code>3p¹</code> của <code>Al</code> thu được <b>6 + 1 = 7 electron</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['201-2'] = (el) => mount201(el, {
    highlightSet: [12, 13],
    maskEpPreWin: true,
    stagePreset: [10, 12, 13, 13, 13],
    stageHighlights: [[], [12], [12, 13], [12, 13], [12, 13]],
    slider: { label: 'Kéo thử số hiệu nguyên tử Z của nguyên tố B:', min: 8, max: 20, step: 1, init: 10, win: 13 },
    metricLine: (e) => `Nếu Z(B)=${e.z} thì Z(A)=${e.z - 1} ⇒ Tổng Z = ${2 * e.z - 1}`,
    st1Text: 'Hệ: Z(A) + Z(B) = 25 và Z(B) − Z(A) = 1',
    st2Text: 'Giải hệ: A là Mg (Z=12), B là Al (Z=13)',
    st3Text: 'Al (Z=13): hai phân lớp p gồm 2p⁶ và 3p¹',
    winBadge: 'Tổng electron phân lớp p của Al: 6 + 1 = 7 electron',
    finalReadout: 'Nguyên tử <code>Al (Z = 13)</code> có hai phân lớp <code>p</code> là <code>2p⁶</code> và <code>3p¹</code> ⇒ Tổng <code>7</code> electron <code>p</code>.',
    banners: ['Bước 0: Tìm vị trí Z(B) sao cho Z(B) + (Z(B)−1) = 25', 'Bước 1: Giải hệ tìm Z(A) = 12 và Z(B) = 13', 'Bước 2: Xác nhận Mg và Al cùng thuộc chu kỳ 3', 'Bước 3: Cộng cả phân lớp 2p⁶ bên trong với 3p¹ bên ngoài', 'Bước 4: Chốt tổng electron phân lớp p = 7']
  });

  window.VARIANT_STAGE_CAPTIONS['201-3'] = {
    title: 'Cặp Ion Đẳng Electron X²⁺ và Y⁻ Cùng Có Vỏ Khí Hiếm Argon (Z = 18)',
    guide: 'Kéo thanh trượt soi cấu hình electron quanh mốc khí hiếm <code>Ar (18e)</code> để xác định nguyên tử nhường electron tạo cation <code>X²⁺</code> và nguyên tử nhận electron tạo anion <code>Y⁻</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Sơ đồ vỏ electron đối xứng lấy nguyên tử khí hiếm <code>Argon (Z = 18, cấu hình 1s²2s²2p⁶3s²3p⁶)</code> làm tâm quy chiếu đẳng electron.',
      '👣 <b>Bước 1/4:</b> Cation <code>X²⁺</code> còn lại <code>18e</code> sau khi đã nhường đi <code>2e</code> lớp ngoài cùng ⇒ Nguyên tử trung hòa <code>X</code> có <code>Z = 18 + 2 = 20</code> (Canxi, <code>Ca</code>)!',
      '🔎 <b>Bước 2/4:</b> Anion <code>Y⁻</code> đạt vỏ bền <code>18e</code> sau khi nhận thêm <code>1e</code> vào lớp ngoài cùng ⇒ Nguyên tử trung hòa <code>Y</code> có <code>Z = 18 − 1 = 17</code> (Clo, <code>Cl</code>)!',
      '⚗️ <b>Bước 3/4:</b> Liên kết tĩnh điện giữa <code>Ca²⁺</code> và hai ion <code>Cl⁻</code> tạo thành mạng tinh thể muối ion bền vững <code>XY₂</code> chính là <code>CaCl₂</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng nguyên tử khối chuẩn xác định khối lượng mol phân tử của <code>CaCl₂</code> bằng <b>40.0 + 2 × 35.5 = 111 g/mol</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['201-3'] = (el) => mount201(el, {
    highlightSet: [17, 18, 20],
    stagePreset: [18, 20, 17, 20, 20],
    stageHighlights: [[18], [18, 20], [17, 18, 20], [17, 18, 20], [17, 18, 20]],
    slider: { label: 'Soi cấu hình quanh mốc khí hiếm Ar (Z = 18):', min: 15, max: 22, step: 1, init: 18, win: 20 },
    metricLine: (e) => (e.z === 18 ? 'Tâm đối xứng khí hiếm Ar: vỏ bền 18e' : (e.z === 20 ? 'Ca mất 2e → Ca²⁺ (18e giống Ar)' : (e.z === 17 ? 'Cl nhận 1e → Cl⁻ (18e giống Ar)' : `Lệch so với vỏ Ar (18e): ${e.z > 18 ? '+' : ''}${e.z - 18}e`))),
    st1Text: 'X²⁺ (18e) ⇒ Z(X) = 20 (Ca, M = 40)',
    st2Text: 'Y⁻ (18e) ⇒ Z(Y) = 17 (Cl, M = 35.5)',
    st3Text: 'Ghép hợp chất ion XY₂: muối CaCl₂',
    winBadge: 'M(CaCl₂) = 40 + 2 × 35.5 = 111 g/mol',
    finalReadout: '<code>X = Ca (Z = 20, M = 40)</code> và <code>Y = Cl (Z = 17, M = 35.5)</code> tạo <code>CaCl₂</code> có <code>M = 111 g/mol</code>.',
    banners: ['Bước 0: Soi các nguyên tố quanh khí hiếm Ar (18 electron)', 'Bước 1: Khôi phục cation X²⁺ ⇒ Z(X) = 20 (Ca)', 'Bước 2: Khôi phục anion Y⁻ ⇒ Z(Y) = 17 (Cl)', 'Bước 3: Ghép hợp chất CaCl₂', 'Bước 4: Chốt phân tử khối M = 111 g/mol']
  });

  window.VARIANT_STAGE_CAPTIONS['201-4'] = {
    title: 'Quét Chu Kỳ 4 Tìm Đủ Các Nguyên Tố Có Cấu Hình Ngoài Cùng 4s¹',
    guide: 'Kéo thanh trượt quét dọc 18 nguyên tố thuộc chu kỳ 4 (<code>Z = 19..36</code>) để phát hiện các bước nhảy electron bán bão hòa và bão hòa gấp rút từ <code>4s²</code> sang phân lớp <code>3d</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bộ quét cấu hình electron chạy dọc 18 ô nguyên tố của chu kỳ 4 (<code>Z = 19..36</code>) để lọc các nguyên tử có lớp ngoài cùng <code>4s¹</code>.',
      '👣 <b>Bước 1/4:</b> Ô mở đầu chu kỳ 4 ở nhóm IA là kim loại kiềm Kali hiển thị cấu hình chuẩn <code>K (Z = 19): [Ar] 4s¹</code> (nghiệm thứ nhất).',
      '🔎 <b>Bước 2/4:</b> Tại <code>Z = 24</code>, hiệu ứng bền hóa bán bão hòa phân lớp <code>3d⁵</code> hút 1 electron từ <code>4s²</code> vào trong tạo cấu hình Crom <code>Cr: [Ar] 3d⁵ 4s¹</code>!',
      '⚡ <b>Bước 3/4:</b> Tại <code>Z = 29</code>, hiệu ứng bão hòa kín phân lớp <code>3d¹⁰</code> tạo bước nhảy bất thường thứ hai ở nguyên tử Đồng <code>Cu: [Ar] 3d¹⁰ 4s¹</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng số hiệu nguyên tử của cả 3 nguyên tố thỏa mãn trong chu kỳ 4 thu được <b>∑Z = 19 + 24 + 29 = 72</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['201-4'] = (el) => mount201(el, {
    highlightSet: [19, 24, 29],
    stagePreset: [22, 19, 24, 29, 29],
    stageHighlights: [[], [19], [19, 24], [19, 24, 29], [19, 24, 29]],
    slider: { label: 'Quét dọc chu kỳ 4 (Z = 19..36):', min: 19, max: 36, step: 1, init: 22, win: 29 },
    metricLine: (e) => (e.s4 === 1 ? '★ Thỏa mãn cấu hình ngoài cùng 4s¹!' : 'Lớp ngoài cùng có ≥ 2e (không phải 4s¹)'),
    st1Text: 'Nghiệm 1 (Nhóm IA): K (Z = 19) — [Ar] 4s¹',
    st2Text: 'Nghiệm 2 (bán bão hòa): Cr (24) [Ar]3d⁵4s¹',
    st3Text: 'Nghiệm 3 (bão hòa 3d): Cu (29) [Ar]3d¹⁰4s¹',
    winBadge: 'Ba nguyên tố K(19), Cr(24), Cu(29) → ∑Z = 72',
    finalReadout: 'Quét trọn chu kỳ 4 có đúng 3 nguyên tố <code>4s¹</code> là <code>K (19), Cr (24), Cu (29)</code> → <code>∑Z = 72</code>.',
    banners: ['Bước 0: Kéo thanh Z từ 19 đến 36 để săn các cấu hình 4s¹', 'Bước 1: Ghi nhận Kali (Z = 19: [Ar] 4s¹)', 'Bước 2: Phát hiện ngoại lệ bán bão hòa Crom (Z = 24: [Ar] 3d⁵ 4s¹)', 'Bước 3: Phát hiện ngoại lệ bão hòa Đồng (Z = 29: [Ar] 3d¹⁰ 4s¹)', 'Bước 4: Chốt tổng ∑Z = 19 + 24 + 29 = 72']
  });

  // --- TOPIC 202 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_202_thermite = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Luồng khí <code>CO</code> dư đi qua ống sứ nung đỏ đựng <code>24.0 g (MgO, CuO, Fe₂O₃)</code> rồi dẫn khí thoát ra sục vào bình nước vôi trong.',
    '👣 <b>Bước 1/4:</b> Quan sát trong ống sứ: <code>MgO</code> bền nhiệt không bị khử; độ sụt khối lượng chất rắn chính là nguyên tử oxi bị lấy đi: <code>24.0 − 19.2 = 4.8 g O</code>.',
    '🔎 <b>Bước 2/4:</b> Quy đổi độ giảm khối lượng rắn trên cân điện tử thành số mol nguyên tử oxi phản ứng: <code>n(O bị tách) = 4.8 ÷ 16.0 = 0.30 mol</code>.',
    '⚗️ <b>Bước 3/4:</b> Theo bảo toàn nguyên tố oxi qua phản ứng <code>CO + O(oxit) ⟶ CO₂</code>, số mol kết tủa ở bình vôi trong bằng <code>n(CaCO₃↓) = n(CO₂) = 0.30 mol</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bình nước vôi trong dư thu được khối lượng kết tủa trắng bằng <b>0.30 × 100 = 30 g CaCO₃</b>!'
  ];
  window.VIZ_REGISTRY.chem_202_thermite = (el) => mount202(el, {
    apparatus: 'tube_co',
    stagePreset: [20, 40, 60, 80, 100],
    slider: { label: 'Kéo tiến độ khử oxit trong ống sứ (%):', min: 20, max: 100, step: 20, init: 20, win: 100 },
    compute: (pct) => {
      const f = pct / 100;
      const mO = 4.8 * f;
      const nO = mO / 16;
      const mSolid = 24.0 - mO;
      const mPpt = nO * 100;
      return {
        sliderText: `Tiến độ khử oxit: ${pct}%`,
        solidText: `${mSolid.toFixed(1)} g rắn`,
        trapHeight: nO * 82,
        leftSub1: `Đã tách: ${mO.toFixed(2)} g O (${nO.toFixed(2)} mol)`,
        leftSub2: `MgO bền nhiệt không bị CO khử`,
        boxLine1: `Δm(rắn giảm) = 24.0 − ${mSolid.toFixed(1)} = ${mO.toFixed(2)} g`,
        boxLine2: `n(CO₂) = n(O tách) = ${nO.toFixed(2)} mol → ${mPpt.toFixed(1)} g ↓`,
        boxLine3: `CO + O(oxit) → CO₂ · CO₂ → CaCO₃↓`,
        readoutHtml: `🔥 <b>Ở tiến độ ${pct}%:</b> Rắn trong ống còn <code>${mSolid.toFixed(2)} g</code> (giảm <code>${mO.toFixed(2)} g O</code>) → Bình nước vôi thu <b>${mPpt.toFixed(1)} g CaCO₃↓</b>.`
      };
    },
    st1Text: 'm(O bị tách) = 24.0 − 19.2 = 4.8 g',
    st2Text: 'n(O tách) = 4.8 ÷ 16 = 0.30 mol (chia 16!)',
    st3Text: 'n(CaCO₃↓) = n(CO₂) = n(O) = 0.30 mol',
    winBadge: 'Kết tủa trắng thu được: m(CaCO₃) = 30 g',
    finalReadout: 'Độ giảm khối lượng rắn <code>4.8 g</code> ứng với <code>0.30 mol O</code> → <code>0.30 mol CO₂</code> → <code>30 g CaCO₃</code>.',
    banners: ['Bước 0: Kéo tiến độ khử quan sát rắn nhẹ dần và kết tủa tăng dần', 'Bước 1: Tính khối lượng nguyên tử O bị tách = 4.8 g', 'Bước 2: Đổi ra n(O) = 4.8 ÷ 16 = 0.30 mol', 'Bước 3: Bảo toàn C &amp; O ⇒ n(CaCO₃) = 0.30 mol', 'Bước 4: Chốt khối lượng kết tủa m = 30 g']
  });

  window.VARIANT_STAGE_CAPTIONS['202-2'] = {
    title: 'Nhiệt Nhôm Hoàn Toàn Al – Fe₂O₃ (34.8 g) Chia Hai Phần Thử NaOH & HCl',
    guide: 'Kéo thanh trượt giả thiết số mol <code>Fe₂O₃</code> ban đầu trong chén nhiệt nhôm để đối chiếu lượng khí <code>H₂</code> thoát ra ở hai phần thí nghiệm tác dụng riêng rẽ với <code>NaOH</code> và <code>HCl</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chén sứ sau phản ứng nhiệt nhôm hoàn toàn thu được <code>34.8 g</code> hỗn hợp rắn <code>Y</code>, đem chia đôi thành hai phần bằng nhau (<code>17.4 g/phần</code>).',
      '👣 <b>Bước 1/4:</b> Nhỏ dung dịch <code>NaOH</code> dư vào Phần 1 thấy sủi <code>0.075 mol H₂</code> ⇒ Trong <code>Y</code> còn kim loại <code>Al</code> dư nên oxit <code>Fe₂O₃</code> đã bị khử hết sạch 100%!',
      '🔎 <b>Bước 2/4:</b> Hòa tan Phần 2 bằng <code>HCl</code> dư thu được <code>0.225 mol H₂</code> ⇒ Lượng khí do riêng bột <code>Fe</code> sinh ra ở một nửa hỗn hợp là <code>0.225 − 0.075 = 0.150 mol</code>.',
      '⚗️ <b>Bước 3/4:</b> Quy ngược lên toàn bộ hai phần hỗn hợp <code>Y</code>: tổng số mol sắt là <code>n(Fe) = 2 × 0.150 = 0.30 mol ⇒ n(Fe₂O₃ ban đầu) = 0.15 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhân với <code>M(Fe₂O₃) = 160 g/mol</code> xác định khối lượng sắt(III) oxit ban đầu bằng <b>0.15 × 160 = 24 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['202-2'] = (el) => mount202(el, {
    apparatus: 'thermite',
    thermiteBranch: 'dual',
    stagePreset: [0.075, 0.10, 0.125, 0.175, 0.15],
    slider: { label: 'Kéo thử số mol Fe₂O₃ ban đầu (mol):', min: 0.05, max: 0.20, step: 0.025, init: 0.075, win: 0.15 },
    compute: (nOx) => {
      const mOx = nOx * 160;
      const mAlTot = 34.8 - mOx;
      const nFeHalf = nOx;
      const nH2HalfHCl = 0.075 + nFeHalf;
      return {
        sliderText: `Thử n(Fe₂O₃ đầu) = ${nOx.toFixed(3)} mol (${mOx.toFixed(1)} g)`,
        solidText: `Tổng Y = 34.8 g`,
        nH2Branch2: nH2HalfHCl,
        leftSub1: `1/2 Y + NaOH → 0.075 mol H₂ (Al dư)`,
        leftSub2: `1/2 Y + HCl → ${nH2HalfHCl.toFixed(3)} mol H₂`,
        boxLine1: `Mỗi phần có n(Fe) = ${nFeHalf.toFixed(3)} mol`,
        boxLine2: `Khí H₂ ở Phần 2 thử = ${nH2HalfHCl.toFixed(3)} mol`,
        boxLine3: `m(Fe₂O₃) = ${mOx.toFixed(1)} g · m(Al đầu) = ${mAlTot.toFixed(1)} g`,
        readoutHtml: `🧪 <b>Thử n(Fe₂O₃) = ${nOx.toFixed(3)} mol (${mOx.toFixed(1)} g):</b> Với <code>0.075 mol H₂</code> ở Phần 1, Phần 2 sẽ sinh <b>${nH2HalfHCl.toFixed(3)} mol H₂</b> (cần khớp <code>0.225 mol</code>).`
      };
    },
    st1Text: 'Phần 1 + NaOH có H₂ ⇒ Al dư, Fe₂O₃ hết',
    st2Text: 'n(Fe ở 1/2 Y) = 0.225 − 0.075 = 0.150 mol',
    st3Text: 'Cả 2 phần: n(Fe) = 0.30 ⇒ n(Fe₂O₃) = 0.15',
    winBadge: 'Khối lượng sắt(III) oxit đầu: m(Fe₂O₃) = 24 g',
    finalReadout: 'Hai phần chứa tổng <code>0.30 mol Fe</code> → <code>0.15 mol Fe₂O₃</code> nặng <code>24 g</code> (cùng <code>10.8 g Al</code>).',
    banners: ['Bước 0: Thử lượng Fe₂O₃ đầu để khớp 0.225 mol H₂ ở Phần 2', 'Bước 1: Khẳng định Fe₂O₃ hết sạch nhờ khí H₂ ở Phần 1', 'Bước 2: Trừ khí hai phần tìm n(Fe mỗi phần) = 0.150 mol', 'Bước 3: Nhân đôi cho 2 phần ⇒ n(Fe tổng) = 0.30 mol', 'Bước 4: Chốt m(Fe₂O₃) = 0.15 × 160 = 24 g']
  });

  window.VARIANT_STAGE_CAPTIONS['202-3'] = {
    title: 'Hiệu Suất Nhiệt Nhôm Không Hoàn Toàn 8Al (0.30) + 3Fe₃O₄ (0.12)',
    guide: 'Kéo thanh trượt hiệu suất phản ứng nhiệt nhôm <code>H%</code> giữa <code>Al</code> và <code>Fe₃O₄</code> để quan sát lượng <code>Al</code> còn dư giải phóng khí <code>H₂</code> trong dung dịch kiềm.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nung <code>0.30 mol Al</code> với <code>0.12 mol Fe₃O₄</code> đạt hiệu suất <code>H%</code> rồi đo <code>Al</code> dư bằng <code>NaOH</code>.',
      '👣 <b>Bước 1/4:</b> So sánh chất giới hạn: <code>0.30 ÷ 8 = 0.0375 &lt; 0.12 ÷ 3 = 0.0400</code> ⇒ Hiệu suất tính theo <code>Al</code>!',
      '🔎 <b>Bước 2/4:</b> Từ <code>0.27 mol H₂</code> thoát ra với <code>NaOH</code> dư, tìm được <code>n(Al dư) = (2/3) × 0.27 = 0.18 mol</code>.',
      '📐 <b>Bước 3/4:</b> Lượng nhôm thực tế đã tham gia nhiệt nhôm là <code>0.30 − 0.18 = 0.12 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hiệu suất phản ứng nhiệt nhôm là <b>H = 0.12 ÷ 0.30 = 40%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['202-3'] = (el) => mount202(el, {
    apparatus: 'thermite',
    thermiteBranch: 'single',
    stagePreset: [70, 60, 50, 30, 40],
    slider: { label: 'Kéo thử hiệu suất nhiệt nhôm H tính theo Al (%):', min: 10, max: 90, step: 10, init: 70, win: 40 },
    compute: (hPct) => {
      const nAlReact = 0.30 * (hPct / 100);
      const nAlRem = 0.30 - nAlReact;
      const nH2 = 1.5 * nAlRem;
      return {
        sliderText: `Thử hiệu suất H = ${hPct}%`,
        solidText: `8Al + 3Fe₃O₄ (H=${hPct}%)`,
        nH2Single: nH2,
        leftSub1: `Al phản ứng: ${nAlReact.toFixed(2)} mol · Al dư: ${nAlRem.toFixed(2)} mol`,
        leftSub2: `0.30/8 &lt; 0.12/3 ⇒ H% tính theo Al`,
        boxLine1: `Y + NaOH dư → n(H₂) = 1.5 × n(Al dư)`,
        boxLine2: `Khí H₂ thu = ${nH2.toFixed(3)} mol (đề: 0.270)`,
        boxLine3: `Fe₃O₄ pư: ${(nAlReact * 3 / 8).toFixed(3)} / 0.120 mol`,
        readoutHtml: `⚡ <b>Ở hiệu suất thử H = ${hPct}%:</b> Còn <code>${nAlRem.toFixed(2)} mol Al</code> dư → Tác dụng <code>NaOH</code> sinh <b>${nH2.toFixed(3)} mol H₂</b> (mục tiêu thực nghiệm <code>0.27 mol</code>).`
      };
    },
    st1Text: '0.30/8 &lt; 0.12/3 ⇒ Tính hiệu suất theo Al',
    st2Text: 'n(Al dư) = (2/3) × 0.27 = 0.18 mol',
    st3Text: 'n(Al phản ứng) = 0.30 − 0.18 = 0.12 mol',
    winBadge: 'Hiệu suất nhiệt nhôm: H = 0.12 ÷ 0.30 × 100% = 40%',
    finalReadout: '<code>Al</code> là chất giới hạn; đã phản ứng <code>0.12 / 0.30 mol</code> → Hiệu suất <code>H = 40%</code>.',
    banners: ['Bước 0: Kéo thử hiệu suất H% để khớp lượng khí 0.27 mol H₂', 'Bước 1: Xác định chất giới hạn chuẩn tính hiệu suất là Al', 'Bước 2: Từ 0.27 mol H₂ tính được n(Al dư) = 0.18 mol', 'Bước 3: Suy ra n(Al đã phản ứng) = 0.12 mol', 'Bước 4: Chốt hiệu suất H = 40%']
  });

  window.VARIANT_STAGE_CAPTIONS['202-4'] = {
    title: 'Khử (0.10 Fe₂O₃ + 0.20 CuO) Bằng Hỗn Hợp Khí G (CO, H₂) Có Tỉ Khối 6.2',
    guide: 'Kéo thanh trượt phần trăm số mol <code>H₂</code> trong hỗn hợp khí khử <code>(CO, H₂)</code> để khớp tỉ khối hơi thực nghiệm và theo dõi lượng hơi nước ngưng tụ sau ống sứ.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Luồng khí tổng hợp <code>G (CO, H₂)</code> có tỉ khối <code>d(G/H₂) = 6.2</code> đi qua ống sứ nung nóng khử vừa đủ <code>0.10 mol Fe₂O₃</code> và <code>0.20 mol CuO</code>.',
      '👣 <b>Bước 1/4:</b> Đếm tổng số mol nguyên tử oxi trong hai oxit kim loại: <code>∑n(O) = 3 × 0.10 + 1 × 0.20 = 0.50 mol</code>, bằng đúng tổng số mol khí khử <code>n(G) = 0.50 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Từ <code>M̄(G) = 6.2 × 2 = 12.4 g/mol</code>, sơ đồ đường chéo giữa <code>CO (28)</code> và <code>H₂ (2)</code> cho tỉ lệ số mol <code>n(CO) : n(H₂) = 10.4 : 15.6 = 2 : 3</code>.',
      '⚗️ <b>Bước 3/4:</b> Chia <code>0.50 mol</code> hỗn hợp khí <code>G</code> theo tỉ lệ <code>2 : 3</code> được <code>0.20 mol CO</code> và <code>0.30 mol H₂</code>; bảo toàn hiđro cho <code>n(H₂O) = n(H₂) = 0.30 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Lượng hơi nước ngưng tụ ở ống sinh hàn sau phản ứng nặng chính xác <b>0.30 × 18.0 = 5.4 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['202-4'] = (el) => mount202(el, {
    apparatus: 'tube_co',
    leftHeading: 'Ống Khử (CO+H₂) &amp; Bẫy Ngưng H₂O',
    trapLabel: 'Ngưng H₂O',
    stagePreset: [30, 40, 50, 70, 60],
    slider: { label: 'Kéo thử phần trăm số mol H₂ trong 0.50 mol khí G (%):', min: 20, max: 80, step: 10, init: 30, win: 60 },
    compute: (pctH2) => {
      const fH2 = pctH2 / 100;
      const nH2 = 0.50 * fH2;
      const nCO = 0.50 - nH2;
      const mAvg = (2 * nH2 + 28 * nCO) / 0.50;
      const dH2 = mAvg / 2;
      const mWater = nH2 * 18;
      return {
        sliderText: `Thử ${pctH2}% H₂ (${nH2.toFixed(2)} mol) · ${100 - pctH2}% CO`,
        solidText: `∑n(O) = 0.50 mol`,
        trapHeight: mWater * 3.8,
        leftSub1: `Tỉ khối thử d(G/H₂) = ${dH2.toFixed(2)} (đề: 6.20)`,
        leftSub2: `n(CO) + n(H₂) = ∑n(O) = 0.50 mol`,
        boxLine1: `M̄(G) thử = ${mAvg.toFixed(1)} g/mol`,
        boxLine2: `Hơi nước ngưng = ${mWater.toFixed(2)} g (${nH2.toFixed(2)} mol)`,
        boxLine3: `CO + O → CO₂ (${nCO.toFixed(2)}) · H₂ + O → H₂O`,
        readoutHtml: `🎈 <b>Hỗn hợp 0.50 mol G chứa ${pctH2}% H₂:</b> Tỉ khối <code>d<sub>G/H₂</sub> = ${dH2.toFixed(2)}</code> (cần khớp <code>6.20</code>), sinh ra <b>${mWater.toFixed(2)} g H₂O</b>.`
      };
    },
    st1Text: '∑n(O oxit) = 3×0.10 + 0.20 = 0.50 = n(G)',
    st2Text: 'M̄(G) = 12.4 ⇒ CO : H₂ = 2 : 3 (60% H₂)',
    st3Text: 'n(H₂O) = n(H₂) = 0.30 mol',
    winBadge: 'Khối lượng nước thu được: m(H₂O) = 0.30 × 18 = 5.4 g',
    finalReadout: 'Tại <code>60% H₂</code> (<code>0.30 mol H₂ + 0.20 mol CO</code>), <code>d = 6.2</code> và <code>m(H₂O) = 5.4 g</code>.',
    banners: ['Bước 0: Kéo %H₂ trong 0.50 mol khí G để khớp tỉ khối d = 6.2', 'Bước 1: Bảo toàn O ⇒ n(CO) + n(H₂) = 0.50 mol', 'Bước 2: Đường chéo tỉ khối chốt tỉ lệ CO : H₂ = 2 : 3', 'Bước 3: Tìm được n(H₂O) = n(H₂) = 0.30 mol', 'Bước 4: Chốt khối lượng nước m(H₂O) = 5.4 g']
  });

  // --- TOPIC 203 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_203_co2graph = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đồ thị kết tủa dạng tam giác vuông cân đối xứng khi sục từ từ khí <code>CO₂</code> vào dung dịch chứa <code>0.25 mol Ca(OH)₂</code>.',
    '👣 <b>Bước 1/4:</b> Đỉnh tam giác đạt cực đại <code>0.25 mol CaCO₃↓</code> tại <code>n(CO₂) = 0.25 mol</code> và kết tủa tan sạch về <code>0</code> tại mốc <code>n(OH⁻) = 0.50 mol</code>.',
    '🔎 <b>Bước 2/4:</b> Kẻ đường chuẩn nằm ngang ở mức <code>n(↓) = 15.0 ÷ 100 = 0.15 mol</code> cắt hai sườn tam giác tại hai hoành độ đối xứng nhau.',
    '📐 <b>Bước 3/4:</b> Đối chiếu điều kiện lượng khí lớn nhất (nhánh phải đang hòa tan kết tủa thành <code>Ca(HCO₃)₂</code>): áp dụng <code>n(CO₂) = n(OH⁻) − n(CaCO₃↓)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Hoành độ giao điểm bên phải xác định lượng khí đã sục vào bình là <b>0.50 − 0.15 = 0.35 mol CO₂</b>!'
  ];
  window.VIZ_REGISTRY.chem_203_co2graph = (el) => mountGraphTitration(el, {
    graphTitle: 'Đồ Thị Tam Giác Cân n(CaCO₃↓) Theo n(CO₂)',
    beakerTitle: 'Bình Ca(OH)₂ (0.25 mol)',
    xSym: 'n(CO₂)', xUnit: 'mol', yLabel: 'n(↓)', yUnit: 'mol',
    xMax: 0.55, yMax: 0.28, xTicks: [0, 0.15, 0.25, 0.35, 0.50], targetY: 0.15,
    yFunc: (x) => (x <= 0.25 ? x : Math.max(0, 0.50 - x)),
    subRead: (x, y) => `m(CaCO₃↓) = ${(y * 100).toFixed(1)} g`,
    stagePreset: [0.10, 0.25, 0.15, 0.40, 0.35],
    slider: { label: 'Kéo lượng khí CO₂ sục vào bình (mol):', min: 0.05, max: 0.50, step: 0.05, init: 0.10, win: 0.35 },
    st1Text: 'n(OH⁻) = 0.50 mol · Đỉnh cực đại 0.25 mol ↓',
    st2Text: 'Vạch n(↓) = 0.15 mol cắt nhánh phải (&gt; 0.25)',
    st3Text: 'n(CO₂) = n(OH⁻) − n(↓) = 0.50 − 0.15',
    winBadge: 'Nhánh hòa tan tủa: n(CO₂) = 0.35 mol (15.0 g ↓)',
    finalReadout: 'Ở nhánh phải, tại <code>n(CO₂) = 0.35 mol</code> thu được đúng <code>0.15 mol = 15.0 g CaCO₃↓</code>.',
    banners: ['Bước 0: Kéo thanh n(CO₂) quan sát kết tủa tăng lên đỉnh rồi tan dần', 'Bước 1: Xác định tổng n(OH⁻) = 0.50 mol và đỉnh 0.25 mol', 'Bước 2: Kẻ vạch ngang n(CaCO₃↓) = 0.15 mol', 'Bước 3: Áp công thức nhánh phải n(CO₂) = 0.50 − 0.15', 'Bước 4: Chốt đáp án n(CO₂) = 0.35 mol']
  });

  window.VARIANT_STAGE_CAPTIONS['203-2'] = {
    title: 'Đồ Thị Hình Thang Cân Khi Sục CO₂ Vào Hỗn Hợp Ba(OH)₂ & NaOH',
    guide: 'Kéo thanh trượt số mol khí <code>CO₂</code> sục vào hỗn hợp kiềm <code>Ba(OH)₂ + NaOH</code> để quan sát điểm chạy dọc ba miền của đồ thị kết tủa hình thang cân.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đồ thị kết tủa hình thang cân đặc trưng khi sục khí <code>CO₂</code> từ từ vào bình chứa <code>0.15 mol Ba(OH)₂</code> và <code>0.20 mol NaOH</code> (<code>∑OH⁻ = 0.50 mol</code>).',
      '👣 <b>Bước 1/4:</b> Quan sát ba đoạn trên đồ thị: kết tủa đạt đỉnh <code>0.15 mol</code> tại <code>0.15 mol CO₂</code> và giữ thềm phẳng ngang suốt tới <code>0.50 − 0.15 = 0.35 mol CO₂</code> (nhờ <code>NaOH</code> đệm!).',
      '🔎 <b>Bước 2/4:</b> Tại hoành độ <code>n(CO₂) = 0.42 mol</code> nằm trên sườn dốc xuống (<code>0.35 → 0.50</code>), lượng ion cacbonat còn lại là <code>n(CO₃²⁻) = 0.50 − 0.42 = 0.08 mol</code>.',
      '⚗️ <b>Bước 3/4:</b> Đối chiếu chất giới hạn tạo tủa trong bình giữa <code>Ba²⁺ (0.15 mol)</code> và <code>CO₃²⁻ (0.08 mol)</code> cho <code>n(BaCO₃↓) = min(0.15, 0.08) = 0.08 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nhân với khối lượng mol <code>M(BaCO₃) = 197 g/mol</code> thu được lượng kết tủa trắng là <b>0.08 × 197 = 15.76 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['203-2'] = (el) => mountGraphTitration(el, {
    graphTitle: 'Đồ Thị Hình Thang Cân n(BaCO₃↓) Theo n(CO₂)',
    beakerTitle: 'Ba(OH)₂ + NaOH',
    xSym: 'n(CO₂)', xUnit: 'mol', yLabel: 'n(↓)', yUnit: 'mol',
    xMax: 0.55, yMax: 0.18, xTicks: [0, 0.15, 0.35, 0.42, 0.50], targetY: 0.08,
    yFunc: (x) => (x <= 0.15 ? x : (x <= 0.35 ? 0.15 : Math.max(0, 0.50 - x))),
    subRead: (x, y) => `m(BaCO₃↓) = ${(y * 197).toFixed(2)} g`,
    stagePreset: [0.10, 0.22, 0.34, 0.46, 0.42],
    slider: { label: 'Kéo số mol CO₂ sục vào hỗn hợp kiềm (mol):', min: 0.06, max: 0.50, step: 0.04, init: 0.10, win: 0.42 },
    st1Text: 'Đỉnh phẳng giữ 0.15 mol ↓ từ mốc 0.15 đến 0.35 mol CO₂',
    st2Text: 'Tại 0.42 mol: n(CO₃²⁻) = 0.50 − 0.42 = 0.08 mol',
    st3Text: '0.08 &lt; 0.15 ⇒ n(BaCO₃↓) = 0.08 mol',
    winBadge: 'Tại n(CO₂) = 0.42 mol: m(BaCO₃) = 0.08 × 197 = 15.76 g',
    finalReadout: 'Tại <code>n(CO₂) = 0.42 mol</code>, lượng kết tủa còn lại là <code>0.08 × 197 = 15.76 g BaCO₃</code>.',
    banners: ['Bước 0: Kéo n(CO₂) khám phá 3 vùng của hình thang cân', 'Bước 1: Tính tổng n(OH⁻) = 0.50 mol và mốc gãy 0.35 mol', 'Bước 2: Tính n(CO₃²⁻) = 0.50 − 0.42 = 0.08 mol', 'Bước 3: Đối chiếu Ba²⁺ dư (0.15 &gt; 0.08)', 'Bước 4: Chốt khối lượng kết tủa = 15.76 g']
  });

  window.VARIANT_STAGE_CAPTIONS['203-3'] = {
    title: 'Đồ Thị Có Đoạn Trễ Khi Nhỏ Từ Từ HCl Vào (0.20 Na₂CO₃ + 0.15 NaHCO₃)',
    guide: 'Kéo thanh trượt số mol <code>HCl</code> nhỏ rất từ từ vào cốc chứa hỗn hợp <code>CO₃²⁻</code> và <code>HCO₃⁻</code> để quan sát đoạn trễ không thoát khí và giai đoạn sủi bọt <code>CO₂</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Buret nhỏ rất từ từ từng giọt axit <code>HCl</code> kèm khuấy đều vào cốc chứa hỗn hợp muối cacbonat (<code>0.20 mol CO₃²⁻</code>) và hiđrocacbonat ban đầu.',
      '👣 <b>Bước 1/4:</b> Quan sát đoạn trễ nằm ngang <code>0 → 0.20 mol HCl</code> trên đồ thị: chưa hề có bọt khí thoát ra vì <code>H⁺</code> ưu tiên chuyển <code>CO₃²⁻</code> thành <code>HCO₃⁻</code>!',
      '🔎 <b>Bước 2/4:</b> Kết thúc giai đoạn chuyển hóa nấc một tại mốc <code>0.20 mol HCl</code>, toàn bộ muối trong cốc đã quy tụ thành tổng cộng <code>0.20 + 0.15 = 0.35 mol HCO₃⁻</code>.',
      '⚗️ <b>Bước 3/4:</b> Nhỏ tiếp từ mốc <code>0.20</code> tới hết <code>0.35 mol HCl</code>, phần axit còn lại <code>0.35 − 0.20 = 0.15 mol H⁺</code> phản ứng tỉ lệ <code>1 : 1</code> giải phóng bọt khí <code>CO₂↑</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Đồ thị thể tích khí chạm mốc cuối với tổng lượng khí cacbon đioxit thoát ra bằng <b>0.15 mol CO₂</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['203-3'] = (el) => mountGraphTitration(el, {
    isGasGraph: true,
    graphTitle: 'Đồ Thị Thoát Khí n(CO₂↑) Theo n(HCl Nhỏ Vào)',
    beakerTitle: 'Nhỏ H⁺ Vào CO₃²⁻/HCO₃⁻',
    xSym: 'n(HCl)', xUnit: 'mol', yLabel: 'n(CO₂↑)', yUnit: 'mol',
    xMax: 0.60, yMax: 0.38, xTicks: [0, 0.20, 0.35, 0.55], targetY: 0.15,
    yFunc: (x) => (x <= 0.20 ? 0 : Math.min(0.35, x - 0.20)),
    subRead: (x, y) => (x <= 0.20 ? 'Nấc 1: chưa thoát khí!' : `Nấc 2: thoát ${y.toFixed(2)} mol CO₂`),
    stagePreset: [0.10, 0.20, 0.25, 0.30, 0.35],
    slider: { label: 'Kéo số mol HCl nhỏ rất từ từ vào cốc (mol):', min: 0.05, max: 0.55, step: 0.05, init: 0.10, win: 0.35 },
    st1Text: 'Đoạn trễ 0 → 0.20 mol HCl: CO₃²⁻ + H⁺ → HCO₃⁻',
    st2Text: 'Qua mốc 0.20 mol HCl: n(CO₂↑) = n(H⁺) − 0.20',
    st3Text: 'HCO₃⁻ (0.35) &gt; H⁺ dư (0.15)',
    winBadge: 'Tại n(HCl) = 0.35 mol → Thoát đúng 0.15 mol CO₂↑',
    finalReadout: '<code>0.20 mol HCl</code> đầu không sinh khí; <code>0.15 mol HCl</code> còn lại sinh đúng <code>0.15 mol CO₂</code>.',
    banners: ['Bước 0: Kéo n(HCl) qua mốc 0.20 mol để thấy bọt khí bắt đầu xuất hiện', 'Bước 1: Xác định đoạn trễ nấc 1 tốn 0.20 mol H⁺', 'Bước 2: Cộng tổng n(HCO₃⁻) sau nấc 1 = 0.35 mol', 'Bước 3: Tính H⁺ dư sang nấc 2 = 0.35 − 0.20 = 0.15 mol', 'Bước 4: Chốt lượng khí n(CO₂) = 0.15 mol']
  });

  window.VARIANT_STAGE_CAPTIONS['203-4'] = {
    title: 'So Sánh Hai Đường Đồ Thị Đảo Chiều: HCl Vào X (Nét Đứt) vs X Vào HCl (Nét Liền)',
    guide: 'Kéo thanh trượt số mol <code>HCl</code> để đối chiếu trực tiếp hai đường đồ thị thoát khí <code>CO₂</code> khi đảo ngược thứ tự nhỏ giọt giữa dung dịch axit và hỗn hợp muối cacbonat.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đối chiếu trực tiếp hai cơ chế: TN1 nối tiếp có đoạn trễ (tím đứt) và TN2 đồng thời từ gốc O (xanh liền).',
      '👣 <b>Bước 1/4:</b> Từ TN1 (<code>0.30 mol HCl</code> cho <code>0.14 mol CO₂</code>, còn <code>HCO₃⁻</code>) giải ra <code>a = 0.30 − 0.14 = 0.16 mol K₂CO₃</code>.',
      '🔎 <b>Bước 2/4:</b> Ở TN2 (nhỏ <code>X</code> vào <code>HCl</code>), hai muối phản ứng đồng thời theo tỉ lệ <code>0.16 : 0.08 = 2 : 1</code> ngay từ giọt đầu!',
      '📐 <b>Bước 3/4:</b> Độ dốc đường thẳng TN2 là <code>(0.16 + 0.08) ÷ (2×0.16 + 0.08) = 0.24 ÷ 0.40 = 3 ÷ 5</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tại <code>0.30 mol HCl</code>, Thí nghiệm 2 thoát <b>y = (3/5) × 0.30 = 0.18 mol CO₂</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['203-4'] = (el) => mountGraphTitration(el, {
    isGasGraph: true,
    graphTitle: 'Đối Chiếu TN2 (X→HCl, xanh) &amp; TN1 (HCl→X, tím)',
    beakerTitle: 'Cốc TN2: X Vào HCl',
    xSym: 'n(HCl)', xUnit: 'mol', yLabel: 'TN2 CO₂', yUnit: 'mol',
    xMax: 0.44, yMax: 0.26, xTicks: [0, 0.16, 0.30, 0.40], targetY: 0.18,
    yFunc: (x) => Math.min(0.24, 0.60 * x),
    yAltFunc: (x) => (x <= 0.16 ? 0 : Math.min(0.24, x - 0.16)),
    subRead: (x, y) => `Chênh lệch TN2 − TN1 = ${(y - (x <= 0.16 ? 0 : Math.min(0.24, x - 0.16))).toFixed(2)} mol`,
    stagePreset: [0.12, 0.16, 0.24, 0.34, 0.30],
    slider: { label: 'Kéo lượng HCl có mặt trong thí nghiệm (mol):', min: 0.08, max: 0.42, step: 0.02, init: 0.12, win: 0.30 },
    st1Text: 'TN1 (nét đứt): 0.14 = 0.30 − a ⇒ a = 0.16 mol K₂CO₃',
    st2Text: 'TN2 (nét liền): 0.16k CO₃²⁻ &amp; 0.08k HCO₃⁻ đồng thời!',
    st3Text: '0.40k = 0.30 ⇒ k = 0.75',
    winBadge: 'Tại 0.30 mol HCl: TN2 thoát y = 0.24 × 0.75 = 0.18 mol CO₂',
    finalReadout: 'Cùng <code>0.30 mol HCl</code>: TN1 chỉ thoát <code>0.14 mol</code>, còn TN2 thoát tới <code>y = 0.18 mol CO₂</code>.',
    banners: ['Bước 0: So sánh khoảng cách thẳng đứng giữa đường đồng thời và đường nối tiếp', 'Bước 1: Giải TN1 chốt a = 0.16 mol K₂CO₃', 'Bước 2: Thiết lập tỉ lệ đồng thời 2 : 1 cho TN2', 'Bước 3: Giải 0.40k = 0.30 ⇒ k = 0.75', 'Bước 4: Chốt lượng khí TN2 y = 0.18 mol']
  });

  // --- TOPIC 204 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_204_al3graph = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đồ thị tam giác lệch tỉ lệ độ dốc <code>3 : 1</code> khi nhỏ từ từ dung dịch kiềm <code>NaOH</code> vào cốc chứa <code>0.20 mol AlCl₃</code>.',
    '👣 <b>Bước 1/4:</b> Nhánh trái tăng thoải tới đỉnh <code>0.20 mol ↓</code> tại <code>0.60 mol OH⁻</code>; nhánh phải hòa tan dốc đứng về <code>0</code> tại <code>4 × 0.20 = 0.80 mol OH⁻</code>.',
    '🔎 <b>Bước 2/4:</b> Đổi khối lượng kết tủa keo trắng <code>11.7 g ÷ 78 g/mol = 0.15 mol Al(OH)₃↓</code> rồi kẻ đường ngang cắt hai sườn đồ thị.',
    '📐 <b>Bước 3/4:</b> Tại giao điểm nhánh phải (đã tạo phức tan <code>[Al(OH)₄]⁻</code> một phần), áp dụng hệ thức <code>n(NaOH) = 4 · n(Al³⁺) − n(Al(OH)₃↓)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Lượng kiềm cực đại trên nhánh hòa tan để còn <code>11.7 g</code> kết tủa là <b>0.80 − 0.15 = 0.65 mol NaOH</b>!'
  ];
  window.VIZ_REGISTRY.chem_204_al3graph = (el) => mountGraphTitration(el, {
    graphTitle: 'Đồ Thị Tam Giác Lệch 3 : 1 n(Al(OH)₃↓) Theo n(NaOH)',
    beakerTitle: 'AlCl₃ (0.20) + NaOH',
    xSym: 'n(NaOH)', xUnit: 'mol', yLabel: 'n(↓)', yUnit: 'mol',
    xMax: 0.85, yMax: 0.23, xTicks: [0, 0.45, 0.60, 0.65, 0.80], targetY: 0.15,
    yFunc: (x) => (x <= 0.60 ? x / 3 : Math.max(0, 0.80 - x)),
    subRead: (x, y) => `m(Al(OH)₃↓) = ${(y * 78).toFixed(2)} g`,
    stagePreset: [0.30, 0.60, 0.45, 0.70, 0.65],
    slider: { label: 'Kéo số mol NaOH nhỏ vào cốc (mol):', min: 0.15, max: 0.80, step: 0.05, init: 0.30, win: 0.65 },
    st1Text: 'Tạo tủa cần 3 OH⁻ (đỉnh 0.60) · Tan tủa chỉ cần 1 OH⁻ (đáy 0.80)',
    st2Text: 'Mức kết tủa 11.7 g ứng với n(↓) = 0.15 mol',
    st3Text: 'BTĐT: n(Na⁺) = 0.60 + 0.05',
    winBadge: 'Nhánh phải: n(NaOH) = 4×0.20 − 0.15 = 0.65 mol',
    finalReadout: 'Tại <code>n(NaOH) = 0.65 mol</code>, kết tủa cực đại <code>0.20 mol</code> bị hòa tan mất <code>0.05 mol</code> còn <code>0.15 mol (11.7 g)</code>.',
    banners: ['Bước 0: Kéo n(NaOH) cảm nhận độ dốc bất đối xứng 3 : 1 của hai sườn', 'Bước 1: Xác định đỉnh tại 0.60 mol và điểm tan sạch tại 0.80 mol', 'Bước 2: Đổi 11.7 g Al(OH)₃ = 0.15 mol kết tủa', 'Bước 3: Dùng 4n(Al³⁺) − n(↓) hoặc Bảo toàn Điện tích', 'Bước 4: Chốt đáp án n(NaOH) = 0.65 mol']
  });

  window.VARIANT_STAGE_CAPTIONS['204-2'] = {
    title: 'Đồ Thị Dịch Pha Khi Nhỏ NaOH 2.0 M Vào (0.12 HCl + 0.18 AlCl₃)',
    guide: 'Kéo thanh trượt số mol <code>NaOH</code> nhỏ vào dung dịch <code>(HCl + AlCl₃)</code> để quan sát đoạn trễ trung hòa axit đầu tiên và sự dịch pha toàn bộ tam giác kết tủa lưỡng tính sang phải.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đồ thị kết tủa có đoạn trễ phẳng đầu tiên <code>0 → 0.12 mol NaOH</code> do kiềm phải trung hòa hết axit mạnh <code>HCl</code> trước khi gặp <code>Al³⁺</code>.',
      '👣 <b>Bước 1/4:</b> Toàn bộ hình tam giác lệch tỉ lệ <code>3 : 1</code> của <code>0.18 mol AlCl₃</code> trên hệ trục tọa độ bị tịnh tiến nguyên vẹn sang bên phải một đoạn <code>+0.12 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Để thể tích <code>NaOH</code> đạt giá trị cực đại mà vẫn thu được <code>0.10 mol Al(OH)₃↓</code>, gióng đường ngang chọn giao điểm nằm trên sườn hòa tan bên phải.',
      '⚡ <b>Bước 3/4:</b> Kiểm chứng bằng bảo toàn điện tích dung dịch sau lọc: <code>n(Na⁺) = n(Cl⁻) + n([Al(OH)₄]⁻) = (0.12 + 3×0.18) + (0.18 − 0.10) = 0.74 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chia tổng số mol kiềm cho nồng độ <code>2.0 M</code> chốt thể tích lớn nhất cần dùng là <b>0.74 ÷ 2.0 = 370 mL</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['204-2'] = (el) => mountGraphTitration(el, {
    graphTitle: 'Đồ Thị Dịch Trục n(Al(OH)₃↓) Theo n(NaOH)',
    beakerTitle: 'HCl + AlCl₃ + NaOH',
    xSym: 'n(NaOH)', xUnit: 'mol', yLabel: 'n(↓)', yUnit: 'mol',
    xMax: 0.90, yMax: 0.21, xTicks: [0, 0.12, 0.66, 0.74, 0.84], targetY: 0.10,
    yFunc: (x) => (x <= 0.12 ? 0 : (x <= 0.66 ? (x - 0.12) / 3 : Math.max(0, 0.84 - x))),
    subRead: (x, y) => `V(dd NaOH 2M) = ${(x * 500).toFixed(0)} mL`,
    stagePreset: [0.08, 0.12, 0.66, 0.78, 0.74],
    slider: { label: 'Kéo số mol NaOH nhỏ vào hỗn hợp (mol):', min: 0.08, max: 0.86, step: 0.02, init: 0.08, win: 0.74 },
    st1Text: 'Đoạn trễ trung hòa HCl: 0 → 0.12 mol NaOH',
    st2Text: 'Nhánh cực đại NaOH ứng với n(↓) = 0.10 mol',
    st3Text: 'n(OH⁻)max = 0.12 + 4(0.18) − 0.10 = 0.74 mol',
    winBadge: 'n(NaOH)max = 0.74 mol → V(2.0 M) = 370 mL',
    finalReadout: 'Cần tối đa <code>0.74 mol NaOH</code> ứng với <code>370 mL</code> dung dịch <code>NaOH 2.0 M</code>.',
    banners: ['Bước 0: Kéo n(NaOH) vượt qua đoạn trễ trung hòa HCl 0.12 mol', 'Bước 1: Dựng tam giác lệch 3 : 1 tịnh tiến từ mốc 0.12 đến 0.84', 'Bước 2: Cắt ngang mức kết tủa 0.10 mol ở nhánh phải', 'Bước 3: Bảo toàn điện tích chốt n(NaOH) = 0.74 mol', 'Bước 4: Đổi sang thể tích V = 370 mL']
  });

  window.VARIANT_STAGE_CAPTIONS['204-3'] = {
    title: 'Đồ Thị Lật Gương 1 : 3 Khi Nhỏ HCl Vào (0.10 NaOH + 0.24 NaAlO₂)',
    guide: 'Kéo thanh trượt số mol <code>HCl</code> nhỏ vào hỗn hợp <code>(NaOH + NaAlO₂)</code> để quan sát đồ thị tam giác lật gương với sườn tạo tủa dốc <code>1:1</code> và sườn hòa tan thoải <code>3:1</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đồ thị khi nhỏ axit <code>HCl</code> vào hỗn hợp <code>(0.10 NaOH + 0.24 NaAlO₂)</code> có dạng lật gương: sườn tạo tủa dốc <code>1:1</code>, sườn tan thoải <code>3:1</code>!',
      '👣 <b>Bước 1/4:</b> Axit trung hòa <code>0.10 mol NaOH</code> ở đoạn trễ đầu, rồi đẩy kết tủa vọt lên đỉnh cực đại <code>0.24 mol Al(OH)₃↓</code> tại mốc <code>0.10 + 0.24 = 0.34 mol HCl</code>.',
      '🔎 <b>Bước 2/4:</b> Đổi lượng kết tủa mục tiêu <code>12.48 g ÷ 78 = 0.16 mol ↓</code>; trên nhánh phải, phần kết tủa đã bị axit hòa tan bớt là <code>0.24 − 0.16 = 0.08 mol</code>.',
      '📐 <b>Bước 3/4:</b> Theo phương trình <code>Al(OH)₃ + 3H⁺ ⟶ Al³⁺ + 3H₂O</code>, hòa tan <code>0.08 mol</code> kết tủa tiêu tốn thêm <code>3 × 0.08 = 0.24 mol HCl</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng lượng axit chạm đỉnh với lượng axit hòa tan bớt tủa cho giá trị lớn nhất <b>n(HCl) = 0.34 + 0.24 = 0.58 mol</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['204-3'] = (el) => mountGraphTitration(el, {
    graphTitle: 'Đồ Thị Tam Giác Đảo 1 : 3 n(Al(OH)₃↓) Theo n(HCl)',
    beakerTitle: 'NaOH + NaAlO₂ + HCl',
    xSym: 'n(HCl)', xUnit: 'mol', yLabel: 'n(↓)', yUnit: 'mol',
    xMax: 1.12, yMax: 0.27, xTicks: [0, 0.10, 0.34, 0.58, 1.06], targetY: 0.16,
    yFunc: (x) => (x <= 0.10 ? 0 : (x <= 0.34 ? (x - 0.10) : Math.max(0, (1.06 - x) / 3))),
    subRead: (x, y) => `m(Al(OH)₃↓) = ${(y * 78).toFixed(2)} g`,
    stagePreset: [0.14, 0.34, 0.50, 0.66, 0.58],
    slider: { label: 'Kéo số mol HCl nhỏ vào dung dịch (mol):', min: 0.06, max: 1.06, step: 0.04, init: 0.14, win: 0.58 },
    st1Text: 'Tạo tủa 1:1 (0.10→0.34) · Hòa tan tủa 3:1 (0.34→1.06)',
    st2Text: '12.48 g ↓ = 0.16 mol ⇒ Lượng tủa bị hòa tan = 0.08 mol',
    st3Text: 'n(H⁺)max = 0.10 + 4(0.24) − 3(0.16) = 0.58 mol',
    winBadge: 'Lượng HCl lớn nhất: n(HCl) = 0.58 mol (12.48 g ↓)',
    finalReadout: 'Tại <code>n(HCl) = 0.58 mol</code>, dung dịch chứa <code>0.34 mol Na⁺, 0.08 mol Al³⁺, 0.58 mol Cl⁻</code> và còn <code>12.48 g ↓</code>.',
    banners: ['Bước 0: Quan sát sườn trái dốc 1 : 1 và sườn phải thoải dài 1 : 3', 'Bước 1: Đạt cực đại 0.24 mol ↓ tại n(HCl) = 0.34 mol', 'Bước 2: Xác định mức kết tủa 12.48 g = 0.16 mol', 'Bước 3: Nhân hệ số 3 cho 0.08 mol tủa bị axit hòa tan', 'Bước 4: Chốt đáp án n(HCl)max = 0.58 mol']
  });

  window.VARIANT_STAGE_CAPTIONS['204-4'] = {
    title: 'Đồ Thị Khối Lượng Kết Tủa Kép BaSO₄ + Al(OH)₃ Khi Nhỏ Ba(OH)₂ Vào Al₂(SO₄)₃',
    guide: 'Kéo thanh trượt số mol <code>Ba(OH)₂</code> thêm vào dung dịch <code>Al₂(SO₄)₃</code> để theo dõi sự chồng chập giữa nền kết tủa bền <code>BaSO₄</code> và đỉnh kết tủa lưỡng tính <code>Al(OH)₃</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đồ thị tổ hợp tổng khối lượng kết tủa kép <code>m(BaSO₄ + Al(OH)₃)</code> biến thiên theo số mol <code>Ba(OH)₂</code> nhỏ vào <code>0.10 mol Al₂(SO₄)₃</code>.',
      '👣 <b>Bước 1/4:</b> Đường tổng khối lượng chạm đỉnh cao nhất <code>85.50 g</code> tại <code>0.30 mol Ba(OH)₂</code>, nơi tạo đồng thời cực đại <code>0.30 mol BaSO₄</code> và <code>0.20 mol Al(OH)₃</code>.',
      '🔎 <b>Bước 2/4:</b> Trong miền <code>0.30 → 0.40 mol Ba(OH)₂</code>, nền kết tủa <code>BaSO₄ (69.90 g)</code> trơ với kiềm giữ phẳng, chỉ riêng phần <code>Al(OH)₃</code> bị <code>OH⁻</code> hòa tan dần!',
      '⚗️ <b>Bước 3/4:</b> Tại vạch <code>0.36 mol Ba(OH)₂ (0.72 mol OH⁻)</code>, lượng hiđroxit nhôm còn lại là <code>n(Al(OH)₃) = 4 × 0.20 − 0.72 = 0.08 mol (6.24 g)</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cộng hai pha rắn không tan trong cốc thu được tổng khối lượng kết tủa bằng <b>69.90 + 6.24 = 76.14 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['204-4'] = (el) => mountGraphTitration(el, {
    graphTitle: 'Tổng Khối Lượng Kết Tủa Kép m(↓) (g) Theo n(Ba(OH)₂)',
    beakerTitle: 'Al₂(SO₄)₃ + Ba(OH)₂',
    xSym: 'n(Ba(OH)₂)', xUnit: 'mol', yLabel: 'm(↓)', yUnit: 'g',
    xMax: 0.46, yMax: 92, xTicks: [0, 0.30, 0.36, 0.40], targetY: 76.14,
    yFunc: (x) => {
      const mBa = Math.min(0.30, x) * 233;
      const nOh = 2 * x;
      const nAl = nOh <= 0.60 ? (nOh / 3) : Math.max(0, 0.80 - nOh);
      return mBa + nAl * 78;
    },
    subRead: (x) => `BaSO₄: ${(Math.min(0.30, x) * 233).toFixed(1)} g`,
    stagePreset: [0.15, 0.30, 0.33, 0.39, 0.36],
    slider: { label: 'Kéo số mol Ba(OH)₂ trộn vào 0.10 mol Al₂(SO₄)₃:', min: 0.06, max: 0.44, step: 0.03, init: 0.15, win: 0.36 },
    st1Text: 'Kênh 1: BaSO₄↓ đạt trần cố định 0.30 × 233 = 69.90 g',
    st2Text: 'Kênh 2: n(OH⁻) = 0.72 mol hòa tan một phần Al(OH)₃↓',
    st3Text: 'n(Al(OH)₃ còn) = 0.80 − 0.72 = 0.08 mol ⇒ 6.24 g',
    winBadge: 'Tổng kết tủa tại 0.36 mol Ba(OH)₂: 69.90 + 6.24 = 76.14 g',
    finalReadout: 'Thu được <code>0.30 mol BaSO₄ (69.90 g)</code> và <code>0.08 mol Al(OH)₃ (6.24 g)</code> → Tổng <code>76.14 g</code>.',
    banners: ['Bước 0: Quan sát đường cong kết tủa kép giảm về sàn 69.9 g chứ không về 0', 'Bước 1: Chốt lượng kết tủa bền BaSO₄ = 0.30 mol (69.90 g)', 'Bước 2: Tính tổng n(OH⁻) = 2 × 0.36 = 0.72 mol', 'Bước 3: Tìm phần Al(OH)₃ còn lại = 0.08 mol (6.24 g)', 'Bước 4: Cộng hai kết tủa chốt m = 76.14 g']
  });

  // --- TOPIC 205 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_205_ester = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mô phỏng đun hồi lưu cắt liên kết este của <code>13.2 g C₄H₈O₂ (0.15 mol)</code> bằng dung dịch chứa <code>0.20 mol NaOH</code> lấy dư.',
    '👣 <b>Bước 1/4:</b> Phản ứng xà phòng hóa este đơn chức mạch hở diễn ra tỉ lệ <code>1 : 1</code> không sinh nước: <code>RCOOR′ + NaOH ⟶ RCOONa + R′OH</code>.',
    '🔎 <b>Bước 2/4:</b> Quan sát chén cô cạn: <code>14.3 g</code> chất rắn khan chứa đồng thời <code>0.15 mol</code> muối <code>RCOONa</code> và <code>0.05 mol NaOH</code> còn dư (<code>2.0 g</code>).',
    '⚖️ <b>Bước 3/4:</b> Áp dụng Định luật Bảo toàn Khối lượng toàn hệ: <code>m(ancol R′OH) = m(este) + m(NaOH ban đầu) − m(rắn khan) = 13.2 + 8.0 − 14.3 = 6.9 g</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chia cho <code>0.15 mol</code> este phản ứng thu được khối lượng mol ancol là <b>M(R′OH) = 6.9 ÷ 0.15 = 46 g/mol</b> (<code>C₂H₅OH</code>)!'
  ];
  window.VIZ_REGISTRY.chem_205_ester = (el) => mount205(el, {
    labHeading: 'Thủy Phân Este C₄H₈O₂ (13.2 g = 0.15 mol) Với 0.20 mol NaOH',
    stagePreset: [1, 3, 2, 2, 2],
    slider: { label: 'Thử 3 cấu tạo este C₄H₈O₂ (1: Fomat, 2: Axetat, 3: Propionat):', min: 1, max: 3, step: 1, init: 1, win: 2 },
    compute: (rawIdx, stage) => {
      const idx = clamp(Math.round(rawIdx), 1, 3);
      const list = [
        null,
        { f: 'H−COO | −C₃H₇', mSalt: 68, mAlc: 60, name: 'Propyl fomat' },
        { f: 'CH₃−COO | −C₂H₅', mSalt: 82, mAlc: 46, name: 'Etyl axetat' },
        { f: 'C₂H₅−COO | −CH₃', mSalt: 96, mAlc: 32, name: 'Metyl propionat' }
      ];
      const it = list[idx];
      const solid = 0.15 * it.mSalt + 0.05 * 40;
      const alcMass = 0.15 * it.mAlc;
      const maskAns = (stage !== undefined && stage < 4 && idx === 2);
      return {
        sliderText: `Đang thử #${idx}: ${it.name}`,
        structFormula: it.f,
        stoichTag: `0.15 mol E + 0.15 mol NaOH (+ 0.05 dư)`,
        massLine1: `Muối ${(0.15 * it.mSalt).toFixed(1)} g + NaOH dư 2.0 g`,
        massLine2: `Rắn = ${solid.toFixed(1)} g (đề: 14.3 g)`,
        massLine3: maskAns ? `Ancol: ${alcMass.toFixed(1)} g (0.15 mol)` : `Ancol: ${alcMass.toFixed(1)} g (M = ${it.mAlc})`,
        readoutHtml: maskAns
          ? `🧪 <b>Thử ${it.name}:</b> Khớp đúng <code>${solid.toFixed(1)} g</code> rắn khan! Phần ancol tách ra có khối lượng <code>${alcMass.toFixed(1)} g</code> ứng với <code>0.15 mol</code>.`
          : `🧪 <b>Thử ${it.name}:</b> Tạo <code>${solid.toFixed(1)} g</code> chất rắn khan (mục tiêu <code>14.3 g</code>) và ancol có <code>M = ${it.mAlc} g/mol</code>.`
      };
    },
    st1Text: 'n(E) = 13.2 ÷ 88 = 0.15 mol (NaOH dư 0.05 mol)',
    st2Text: 'BTKL: 13.2 + 8.0 = 14.3 + m(ancol)',
    st3Text: 'm(ancol) = 6.9 g · n(ancol) = 0.15 mol',
    winBadge: 'Etyl axetat → Ancol C₂H₅OH có M = 6.9 ÷ 0.15 = 46 g/mol',
    finalReadout: 'Khớp chính xác <code>14.3 g</code> rắn khan tại etyl axetat → Ancol thu được là <code>C₂H₅OH (M = 46 g/mol)</code>.',
    banners: ['Bước 0: Kéo chọn thử 3 gốc este C₄H₈O₂ đối chiếu khối lượng rắn khan 14.3 g', 'Bước 1: Tính n(este) = 0.15 mol và m(NaOH đầu) = 8.0 g', 'Bước 2: Áp dụng Bảo toàn Khối lượng gộp cả NaOH dư', 'Bước 3: Tìm khối lượng ancol = 21.2 − 14.3 = 6.9 g', 'Bước 4: Chốt M(ancol) = 46 g/mol']
  });

  window.VARIANT_STAGE_CAPTIONS['205-2'] = {
    title: 'Xà Phòng Hóa Chất Béo Triglixerit (44.5 g) Tỉ Lệ 1 : 3 Tạo Glixerol',
    guide: 'Kéo thanh trượt tiến độ xà phòng hóa phân tử triglixerit bằng dung dịch <code>NaOH</code> để quan sát quá trình cắt đồng thời 3 liên kết este giải phóng glixerol và muối xà phòng.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bình đun xà phòng hóa cắt đồng thời ba nhóm chức este của <code>44.5 g</code> chất béo trung tính <code>(RCOO)₃C₃H₅</code> bằng lượng vừa đủ <code>NaOH</code>.',
      '👣 <b>Bước 1/4:</b> Đọc lượng ancol đa chức tách ra ở lớp dưới: <code>4.60 g</code> glixerol <code>C₃H₅(OH)₃ (M = 92.0 g/mol)</code> tương ứng với <code>n(glixerol) = 0.050 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Theo hợp thức bắt buộc <code>1 : 3</code> của phân tử triglixerit, số mol kiềm đã phản ứng vừa đủ là <code>n(NaOH) = 3 × 0.050 = 0.150 mol (6.00 g)</code>!',
      '⚖️ <b>Bước 3/4:</b> Áp dụng Định luật Bảo toàn Khối lượng cho toàn nồi xà phòng: <code>m(muối) = m(chất béo) + m(NaOH) − m(glixerol) = 44.5 + 6.00 − 4.60</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Cô cạn hỗn hợp sau phản ứng thu được khối lượng muối xà phòng khan bằng <b>45.9 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['205-2'] = (el) => mount205(el, {
    subMode: 'triglyceride',
    labHeading: 'Xà Phòng Hóa Triglixerit Tinh Khiết (44.5 g → 4.60 g Glixerol)',
    stagePreset: [20, 40, 60, 80, 100],
    slider: { label: 'Kéo tiến độ xà phòng hóa chất béo (%):', min: 20, max: 100, step: 20, init: 20, win: 100 },
    compute: (pct) => {
      const f = pct / 100;
      const nGly = 0.050 * f;
      const nNa = 3 * nGly;
      const mSalt = (44.5 + 6.0 - 4.6) * f;
      return {
        sliderText: `Tiến độ đun xà phòng hóa: ${pct}%`,
        structFormula: '(R−COO)₃ | −C₃H₅ + 3NaOH',
        stoichTag: `Tỉ lệ mol bất biến 1 : 3 : 3 : 1`,
        massLine1: `NaOH: ${(nNa * 40).toFixed(2)} g (${nNa.toFixed(3)} mol)`,
        massLine2: `Xà phòng: ${mSalt.toFixed(2)} g`,
        massLine3: `Glixerol: ${(nGly * 92).toFixed(2)} g (ΔM = +28)`,
        readoutHtml: `🧼 <b>Ở tiến độ ${pct}%:</b> Tạo <code>${(nGly * 92).toFixed(2)} g</code> glixerol, tiêu thụ <code>${nNa.toFixed(3)} mol NaOH</code>, thu <b>${mSalt.toFixed(2)} g</b> muối.`
      };
    },
    st1Text: 'n(glixerol) = 4.60 ÷ 92 = 0.050 mol',
    st2Text: 'Tỉ lệ 1 : 3 ⇒ n(NaOH) = 3 × 0.050 = 0.150 mol',
    st3Text: 'BTKL: m(muối) = 44.5 + 6.00 − 4.60',
    winBadge: 'Khối lượng muối xà phòng khan: m = 45.9 g',
    finalReadout: '<code>44.5 g</code> chất béo + <code>6.00 g NaOH</code> tạo <code>45.9 g</code> muối xà phòng khan và <code>4.60 g</code> glixerol.',
    banners: ['Bước 0: Kéo tiến độ đun xà phòng hóa quan sát tỉ lệ 3 NaOH : 1 Glixerol', 'Bước 1: Đổi 4.60 g glixerol (M = 92) = 0.050 mol', 'Bước 2: Nhân hệ số 3 tìm n(NaOH) = 0.150 mol', 'Bước 3: Áp dụng Bảo toàn Khối lượng toàn phản ứng', 'Bước 4: Chốt khối lượng muối xà phòng = 45.9 g']
  });

  window.VARIANT_STAGE_CAPTIONS['205-3'] = {
    title: 'Bộ Sưu Tập Đầy Đủ Các Đồng Phân Đơn Chức Mạch Hở C₄H₈O₂ Tác Dụng NaOH',
    guide: 'Kéo thanh trượt mở khóa lần lượt các khung mạch cacbon và vị trí nhóm chức <code>–COOH / –COO–</code> của <code>C₄H₈O₂</code> có khả năng phản ứng với dung dịch <code>NaOH</code> đun nóng.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng phân loại đồng phân cấu tạo mở khóa lần lượt các mạch cacbon đơn chức mạch hở của <code>C₄H₈O₂ (DBE = 1)</code> tác dụng được với <code>NaOH</code>.',
      '👣 <b>Bước 1/4:</b> Nhóm thứ nhất là họ axit cacboxylic <code>C₃H₇–COOH</code>: gốc propyl có <b>2</b> dạng mạch (thẳng <i>n-propyl</i> và nhánh <i>isopropyl</i>) cho <b>2</b> axit.',
      '🔎 <b>Bước 2/4:</b> Nhóm thứ hai bắt đầu họ este với đầu fomat <code>H–COO–C₃H₇</code>: gốc ancol <code>C₃H₇–</code> cũng phân nhánh thành <b>2</b> đồng phân este fomat.',
      '📐 <b>Bước 3/4:</b> Dịch chuyển nhóm chức <code>–COO–</code> sang giữa mạch cacbon thu thêm <b>1</b> este axetat (<code>CH₃COOC₂H₅</code>) và <b>1</b> este propionat (<code>C₂H₅COOCH₃</code>).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng hợp cả hai họ axit và este mạch hở thu được chính xác <b>2 + 4 = 6 đồng phân</b> cấu tạo!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['205-3'] = (el) => mount205(el, {
    subMode: 'isomer_board',
    labHeading: 'Phân Loại Đồng Phân Đơn Chức Mạch Hở C₄H₈O₂ + NaOH',
    stagePreset: [1, 2, 3, 4, 5],
    slider: { label: 'Mở khóa lần lượt các cấu tạo C₄H₈O₂ + NaOH (1..5):', min: 1, max: 5, step: 1, init: 1, win: 5 },
    compute: (rawGrp) => {
      const grp = clamp(Math.round(rawGrp), 1, 5);
      const steps = [
        null,
        { f: 'H−COO−C₃H₇', cnt: 2, note: 'Hai este fomat (n-propyl &amp; isopropyl)' },
        { f: 'CH₃−COO−C₂H₅', cnt: 3, note: 'Thêm etyl axetat (đã mở 3 este)' },
        { f: 'C₂H₅−COO−CH₃', cnt: 4, note: 'Thêm metyl propionat (đủ 4 đồng phân este)' },
        { f: 'CH₃CH₂CH₂−COOH', cnt: 5, note: 'Mở sang họ axit: axit butanoic mạch thẳng' },
        { f: '(CH₃)₂CH−COOH', cnt: 6, note: 'Thêm axit 2-metylpropanoic mạch nhánh' }
      ];
      const g = steps[grp];
      return {
        unlockedCount: g.cnt,
        sliderText: `Bước dò #${grp}: Đã mở ${g.cnt} cấu tạo`,
        structFormula: g.f,
        stoichTag: `Đã liệt kê ${g.cnt} cấu tạo mạch hở (k = 1) phản ứng được với NaOH`,
        readoutHtml: `🗂️ <b>Đang mở ${g.cnt} cấu tạo:</b> Mới thêm <code>${g.f}</code> — ${g.note}.`
      };
    },
    st1Text: 'Tính cả họ Este R−COO−R′ lẫn họ Axit R−COOH đơn chức mạch hở!',
    st2Text: 'Họ Este R−COO−R′ (R′ ≠ H): 2 fomat + 1 axetat + 1 propionat = 4',
    st3Text: 'Họ Axit C₃H₇−COOH: mạch thẳng + mạch nhánh (2 đồng phân)',
    winBadge: 'Tổng cộng: 4 Este + 2 Axit = 6 đồng phân cấu tạo',
    finalReadout: 'Họ <code>C₄H₈O₂</code> đơn chức mạch hở tác dụng <code>NaOH</code> gồm đúng <code>6</code> đồng phân (4 este + 2 axit).',
    banners: ['Bước 0: Kéo thanh trượt mở khóa từng cấu tạo −COO− và −COOH trên bảng', 'Bước 1: Nhớ xét cả hai họ Este và Axit cacboxylic mạch hở', 'Bước 2: Mở đủ 4 đồng phân Este (2 fomat + 1 axetat + 1 propionat)', 'Bước 3: Mở tiếp đồng phân Axit cacboxylic C₃H₇COOH', 'Bước 4: Chốt tổng cộng 4 + 2 = 6 đồng phân']
  });

  window.VARIANT_STAGE_CAPTIONS['205-4'] = {
    title: 'Xà Phòng Hóa Este Của Phenol CH₃COOC₆H₅ (Tỉ Lệ 1 : 2 Sinh 2 Muối + H₂O)',
    guide: 'Kéo thanh trượt số mol <code>NaOH</code> tác dụng với phenyl axetat để quan sát hai nấc phản ứng liên tiếp tạo hai muối hữu cơ kèm sự tách phân tử <code>H₂O</code> bay hơi khi cô cạn.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Mô phỏng đun nóng <code>0.15 mol</code> este thơm phenyl axetat <code>CH₃COOC₆H₅ (M = 136 g/mol, nặng 20.4 g)</code> với dung dịch chứa <code>0.40 mol NaOH</code>.',
      '👣 <b>Bước 1/4:</b> Nấc cắt este đầu tiên tiêu thụ <code>0.15 mol NaOH</code> tạo ra muối natri axetat <code>CH₃COONa</code> và giải phóng vòng phenol tự do <code>C₆H₅OH</code>.',
      '🔎 <b>Bước 2/4:</b> Vì phenol có tính axit yếu, nó phản ứng ngay lập tức với <code>0.15 mol NaOH</code> thứ hai tạo muối <code>C₆H₅ONa</code> kèm theo <b><code>0.15 mol H₂O</code></b>!',
      '⚖️ <b>Bước 3/4:</b> Khi cô cạn chén sứ, <code>0.15 mol H₂O (2.70 g)</code> bay hơi thoát khỏi hệ, để lại hai muối hữu cơ cùng <code>0.40 − 0.30 = 0.10 mol NaOH</code> dư.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bảo toàn khối lượng cho lượng chất rắn khan thu được là <b>20.4 + 0.40×40 − 2.7 = 33.7 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['205-4'] = (el) => mount205(el, {
    labHeading: 'Xà Phòng Hóa 2 Nấc: CH₃COOC₆H₅ (0.15) + NaOH (0.40 mol)',
    stagePreset: [0.20, 0.30, 0.35, 0.40, 0.40],
    slider: { label: 'Kéo lượng NaOH cho vào 0.15 mol phenyl axetat (mol):', min: 0.15, max: 0.45, step: 0.05, init: 0.20, win: 0.40 },
    compute: (nNa, stage) => {
      const nReact = Math.min(0.30, nNa);
      const nH2O = Math.max(0, nReact - 0.15);
      const mSolidIfFull = 0.15 * 136 + nNa * 40 - nH2O * 18;
      const maskAns = (stage !== undefined && stage < 4 && Math.abs(nNa - 0.40) < 0.01);
      return {
        sliderText: `Tổng NaOH ban đầu = ${nNa.toFixed(2)} mol`,
        structFormula: 'CH₃−COO | −C₆H₅ + 2NaOH',
        stoichTag: `Sinh 2 muối + 1 H₂O (bay hơi khi cô cạn!)`,
        massLine1: `Este 20.4 g + NaOH ${(nNa * 40).toFixed(1)} g`,
        massLine2: maskAns ? `2 muối + 0.10 mol NaOH dư` : `Rắn khan = ${mSolidIfFull.toFixed(1)} g`,
        massLine3: `Trừ H₂O bay hơi: ${(nH2O * 18).toFixed(2)} g`,
        readoutHtml: maskAns
          ? `⚗️ <b>Với 0.40 mol NaOH (16.0 g):</b> Sinh <code>0.15 mol H₂O (2.70 g)</code> bay hơi khi cô cạn — lấy <code>20.4 + 16.0 − 2.7</code> để tìm khối lượng rắn!`
          : `⚗️ <b>Với ${nNa.toFixed(2)} mol NaOH:</b> Sinh ra <code>${nH2O.toFixed(2)} mol H₂O</code> bay hơi khi cô cạn, để lại <b>${mSolidIfFull.toFixed(2)} g</b> rắn.`
      };
    },
    st1Text: 'Tỉ lệ 1:2, không tráng bạc ⇒ CH₃COOC₆H₅ (M=136)',
    st2Text: 'CH₃COOC₆H₅ + 2NaOH ⟶ CH₃COONa + C₆H₅ONa + H₂O↑',
    st3Text: 'Cô cạn: trừ m(H₂O↑) = 0.15 × 18 = 2.7 g',
    winBadge: 'Chất rắn khan: 20.4 + 16.0 − 2.7 = 33.7 g',
    finalReadout: 'Gồm <code>12.3 g CH₃COONa + 17.4 g C₆H₅ONa + 4.0 g NaOH dư = 33.7 g</code>.',
    banners: ['Bước 0: Quan sát sự hình thành H₂O ở nấc phản ứng thứ hai của gốc phenol', 'Bước 1: Chốt cấu tạo duy nhất CH₃COOC₆H₅ (không tráng bạc)', 'Bước 2: Xác định n(H₂O sinh ra) = n(este) = 0.15 mol', 'Bước 3: Bảo toàn khối lượng có trừ 2.7 g hơi nước', 'Bước 4: Chốt khối lượng rắn khan = 33.7 g']
  });

  // --- TOPIC 206 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_206_ident = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng ma trận nhỏ chéo <code>4 × 4</code> giữa bốn ống nghiệm mất nhãn <code>(I), (II), (III), (IV)</code> không dùng thêm thuốc thử ngoài.',
    '👣 <b>Bước 1/4:</b> Trong tập chất <code>{Na₂CO₃, HCl, BaCl₂, NaCl}</code>, chỉ có hai cặp tương tác tạo dấu hiệu quan sát được là sủi bọt <code>CO₂↑</code> và kết tủa trắng <code>BaCO₃↓</code>.',
    '🔎 <b>Bước 2/4:</b> Dò hàng ngang của ống <code>(I)</code> trên bảng ma trận: đây là hàng duy nhất xuất hiện đồng thời <b>cả ô sủi khí <code>↑</code> lẫn ô kết tủa trắng <code>↓</code></b>!',
    '🧪 <b>Bước 3/4:</b> Khóa danh tính từng lọ từ hàng <code>(I)</code>: <code>(I) = Na₂CO₃</code>, lọ sủi khí <code>(II) = HCl</code>, lọ tạo tủa <code>(III) = BaCl₂</code> và lọ trơ <code>(IV) = NaCl</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Muối <code>Na₂CO₃</code> trong ống nghiệm <code>(I)</code> có khối lượng mol phân tử bằng <b>2×23 + 12 + 3×16 = 106 g/mol</b>!'
  ];
  window.VIZ_REGISTRY.chem_206_ident = (el) => mount206(el, {
    mode: 'matrix',
    rowTags: ['(I)', '(II)', '(III)', '(IV)'],
    chems: ['Na₂CO₃', 'HCl', 'BaCl₂', 'NaCl'],
    rowSummaries: ['1 khí ↑ + 1 tủa ↓', '1 khí ↑', '1 tủa ↓', 'Không hiện tượng'],
    grid: [
      ['×', '↑', '↓', '—'],
      ['↑', '×', '—', '—'],
      ['↓', '—', '×', '—'],
      ['—', '—', '—', '×']
    ],
    stagePreset: [1, 2, 3, 0, 0],
    slider: { label: 'Chọn ống nghiệm cần kiểm tra hàng ngang (1..4):', min: 0, max: 3, step: 1, init: 1, win: 0 },
    st1Text: 'Khí: Na₂CO₃ + HCl · Tủa: Na₂CO₃ + BaCl₂',
    st2Text: 'Duy nhất Na₂CO₃ có cả (1↑, 1↓) ⇒ Ống (I)!',
    st3Text: '(I)Na₂CO₃ · (II)HCl · (III)BaCl₂ · (IV)NaCl',
    winBadge: 'Ống (I) là Na₂CO₃ → M = 2×23 + 12 + 48 = 106 g/mol',
    finalReadout: 'Ống <code>(I)</code> có chữ ký <code>(1↑, 1↓)</code> chính là <code>Na₂CO₃</code> với phân tử khối <code>106 g/mol</code>.',
    banners: ['Bước 0: Nhấp từng hàng trên bảng 4×4 để xem chữ ký hiện tượng', 'Bước 1: Xác định hai phản ứng ion tạo khí CO₂↑ và tạo tủa BaCO₃↓', 'Bước 2: Ghép chữ ký (1↑, 1↓) của ống (I) với Na₂CO₃', 'Bước 3: Hoàn tất định danh cả 4 ống nghiệm', 'Bước 4: Chốt M(Na₂CO₃) = 106 g/mol']
  });

  window.VARIANT_STAGE_CAPTIONS['206-2'] = {
    title: 'Phân Tích Nhiệt Tách Nước Tinh Thể Muối Epsom MgSO₄·nH₂O (24.6 g → 12.0 g)',
    guide: 'Kéo thanh trượt thử chỉ số phân tử nước kết tinh <code>n</code> bao quanh mạng lưới <code>MgSO₄</code> để khớp đồng thời khối lượng tinh thể muối Epsom trước và sau khi sấy khan.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chén sứ nung <code>24.6 g</code> tinh thể muối Epsom <code>MgSO₄·nH₂O</code> ở <code>250 °C</code> làm các phân tử nước kết tinh tách khỏi mạng tinh thể.',
      '👣 <b>Bước 1/4:</b> Cân điện tử hiển thị bã rắn khan không đổi ở <code>12.0 g MgSO₄ (M = 120 g/mol)</code>, xác định số mol muối khan <code>n(MgSO₄) = 12.0 ÷ 120 = 0.10 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Bảo toàn khối lượng xác định lượng hơi nước đã thoát ra khỏi chén nung: <code>m(H₂O) = 24.6 − 12.0 = 12.6 g ⇒ n(H₂O) = 12.6 ÷ 18.0 = 0.70 mol</code>.',
      '📐 <b>Bước 3/4:</b> Đối chiếu tỉ số hợp thức giữa số mol nước kết tinh và số mol phân tử muối khan: <code>n = n(H₂O) ÷ n(MgSO₄) = 0.70 ÷ 0.10</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tinh thể muối Epsom có chỉ số nước kết tinh nguyên bằng <b>n = 7</b> (công thức <code>MgSO₄·7H₂O</code>)!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['206-2'] = (el) => mount206(el, {
    mode: 'epsom_hydrate', coreFormula: 'MgSO₄',
    stagePreset: [4, 5, 6, 8, 7],
    slider: { label: 'Thử số phân tử nước kết tinh n (1..10):', min: 2, max: 10, step: 1, init: 4, win: 7 },
    compute: (n) => {
      const mMol = 120 + 18 * n;
      const mSample = 0.10 * mMol;
      return {
        molarMass: mMol,
        mSample,
        line1: `Với 0.10 mol MgSO₄ (12.0 g khan):`,
        line2: `Khối lượng tinh thể = ${mSample.toFixed(1)} g (đề: 24.6 g)`,
        line3: `Nước tách ra: ${(1.8 * n).toFixed(1)} g (${(0.1 * n).toFixed(2)} mol H₂O)`,
        readoutHtml: `🔥 <b>Thử MgSO₄·${n}H₂O (M = ${mMol}):</b> <code>0.10 mol</code> tinh thể nặng <b>${mSample.toFixed(1)} g</b> (mục tiêu thực nghiệm <code>24.6 g</code>).`
      };
    },
    st1Text: 'n(MgSO₄ khan) = 12.0 ÷ 120 = 0.10 mol',
    st2Text: 'm(H₂O tách) = 24.6 − 12.0 = 12.6 g (0.70 mol)',
    st3Text: 'Tỉ số hidrat: n = 0.70 ÷ 0.10',
    winBadge: 'Muối Epsom chuẩn: MgSO₄·7H₂O → n = 7',
    finalReadout: 'Tại <code>n = 7</code>, <code>0.10 mol MgSO₄·7H₂O</code> nặng đúng <code>24.6 g</code> và sấy còn <code>12.0 g MgSO₄</code>.',
    banners: ['Bước 0: Kéo thử chỉ số n sao cho 0.10 mol tinh thể nặng đúng 24.6 g', 'Bước 1: Đổi 12.0 g MgSO₄ khan = 0.10 mol', 'Bước 2: Tính lượng nước bay hơi = 12.6 g (0.70 mol)', 'Bước 3: Chia tỉ lệ mol n(H₂O) ÷ n(MgSO₄)', 'Bước 4: Chốt đáp án n = 7']
  });

  window.VARIANT_STAGE_CAPTIONS['206-3'] = {
    title: 'Ma Trận 5 × 5 & Phép Thử Bậc 2 Phá Đối Xứng Cặp (Na₂CO₃, H₂SO₄)',
    guide: 'Kéo thanh trượt duyệt qua 5 lọ mất nhãn trên bảng ma trận phản ứng chéo <code>5 × 5</code> để phân tích chữ ký hiện tượng sơ cấp và phép thử axit hóa kết tủa bậc hai.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bảng ma trận nhỏ chéo <code>5 × 5</code> làm lộ diện cặp lọ đối xứng <code>(B)</code> và <code>(C)</code> có cùng thống kê sơ cấp <code>(1 kết tủa ↓ + 1 khí không mùi ↑)</code>!',
      '👣 <b>Bước 1/4:</b> Tách ngay được lọ <code>(A) = Ba(OH)₂</code> nhờ hàng hiện tượng duy nhất có ô vừa kết tủa trắng vừa bốc khí mùi khai <code>NH₃↑</code> với <code>(NH₄)₂SO₄</code>.',
      '🔎 <b>Bước 2/4:</b> Hai kết tủa trắng sinh ra khi cho <code>(A)</code> lần lượt gặp cặp lọ trùng chữ ký <code>(B), (C)</code> chính là <code>BaCO₃↓</code> và <code>BaSO₄↓</code>.',
      '🧪 <b>Bước 3/4:</b> Thực hiện phép thử bậc hai: gạn lấy kết tủa của cặp <code>(A)+(B)</code> nhỏ dung dịch <code>(C)</code> vào thấy sủi bọt tan trong suốt ⇒ Tủa là <code>BaCO₃</code>, nên <code>(B) = Na₂CO₃, (C) = H₂SO₄</code>!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chất tan <code>H₂SO₄</code> đựng trong lọ <code>(C)</code> có khối lượng mol phân tử bằng <b>2×1 + 32 + 4×16 = 98 g/mol</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['206-3'] = (el) => mount206(el, {
    mode: 'matrix',
    rowTags: ['(A)', '(B)', '(C)', '(D)', '(E)'],
    chems: ['Ba(OH)₂', 'Na₂CO₃', 'H₂SO₄', '(NH₄)₂SO₄', 'NaOH'],
    rowSummaries: ['1(↓↑) + 2↓', '1↓ + 1↑ (tủa tan ở B2)', '1↓ + 1↑ (hòa tan tủa B)', '1(↓↑) + 1↑khai', '1↑khai'],
    grid: [
      ['×', '↓', '↓', '↓↑', '—'],
      ['↓', '×', '↑', '—', '—'],
      ['↓', '↑', '×', '—', '—'],
      ['↓↑', '—', '—', '×', '↑'],
      ['—', '—', '—', '↑', '×']
    ],
    stagePreset: [3, 0, 1, 2, 2],
    slider: { label: 'Duyệt 5 lọ mất nhãn trên ma trận (1..5):', min: 0, max: 4, step: 1, init: 3, win: 2 },
    st1Text: '(A) = Ba(OH)₂ · (B),(C) ∈ {Na₂CO₃, H₂SO₄}',
    st2Text: 'Bậc 2: BaCO₃↓ + H₂SO₄ → BaSO₄↓ + CO₂↑ + H₂O',
    st3Text: 'Tủa (A+B) sủi khí ở (C) ⇒ (B)Na₂CO₃, (C)H₂SO₄',
    winBadge: 'Lọ (C) là axit H₂SO₄ → M = 2 + 32 + 64 = 98 g/mol',
    finalReadout: 'Dung dịch <code>(C)</code> hòa tan kết tủa <code>BaCO₃</code> sủi khí <code>CO₂↑</code> nên <code>(C)</code> là <code>H₂SO₄ (M = 98 g/mol)</code>.',
    banners: ['Bước 0: Nhấp so sánh hai hàng (B) và (C) có chữ ký bậc 1 giống nhau', 'Bước 1: Khóa lọ (A) = Ba(OH)₂ từ 3 kết tủa trắng', 'Bước 2: Phân biệt BaCO₃↓ và BaSO₄↓ bằng phép thử bậc 2', 'Bước 3: Xác định (C) là axit H₂SO₄ hòa tan kết tủa của (B)', 'Bước 4: Chốt M(H₂SO₄) = 98 g/mol']
  });

  window.VARIANT_STAGE_CAPTIONS['206-4'] = {
    title: 'Giải Mã Tinh Thể Phèn Chua KAl(SO₄)₂·xH₂O (23.70 g) Qua Kết Tủa Lưỡng Tính',
    guide: 'Kéo thanh trượt thử chỉ số nước kết tinh <code>x</code> trong công thức phèn chua <code>KAl(SO₄)₂·xH₂O</code> để khớp số mol ion <code>Al³⁺</code> suy ra từ thí nghiệm kết tủa lưỡng tính.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Sơ đồ hòa tan <code>23.70 g</code> tinh thể phèn chua <code>KAl(SO₄)₂·xH₂O</code> vào nước rồi chuẩn độ tạo kết tủa keo lưỡng tính bằng <code>0.16 mol NaOH</code>.',
      '👣 <b>Bước 1/4:</b> Lọc cân lượng kết tủa còn lại ở nhánh hòa tan kiềm dư: <code>3.12 g Al(OH)₃ (M = 78 g/mol)</code> ứng với <code>n(Al(OH)₃↓) = 0.040 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Áp dụng phương trình nhánh phải <code>n(OH⁻) = 4 · n(Al³⁺) − n(↓) ⇒ 0.16 = 4 · n(Al³⁺) − 0.040</code>, giải ra <code>n(Al³⁺) = 0.050 mol = n(phèn)</code>.',
      '📐 <b>Bước 3/4:</b> Tính khối lượng mol toàn tinh thể phèn: <code>M = 23.70 ÷ 0.050 = 474.0 g/mol</code>; trừ phần muối khan <code>M(KAl(SO₄)₂) = 258.0</code> còn <code>216.0 g/mol</code> nước.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chia phần khối lượng nước cho <code>18.0 g/mol</code> chốt chỉ số kết tinh của phèn chua là <b>x = 216.0 ÷ 18.0 = 12</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['206-4'] = (el) => mount206(el, {
    mode: 'alum_amphoteric', coreFormula: 'KAl(SO₄)₂',
    stagePreset: [6, 8, 10, 14, 12],
    slider: { label: 'Thử chỉ số nước kết tinh x trong phèn chua (4..16):', min: 4, max: 16, step: 2, init: 6, win: 12 },
    compute: (x) => {
      const mMol = 258 + 18 * x;
      const mSample05 = 0.05 * mMol;
      const nAlTrial = 23.70 / mMol;
      const nPptAt016 = clamp(4 * nAlTrial - 0.16, 0, nAlTrial);
      return {
        molarMass: mMol,
        nAlTrial,
        nPptAt016,
        line1: `Từ đồ thị Al³⁺: n(phèn) = 0.050 mol`,
        line2: `0.050 mol phèn thử = ${mSample05.toFixed(2)} g (đề: 23.70 g)`,
        line3: `M(KAl(SO₄)₂ khan) = 258 + 18 × ${x} = ${mMol} g/mol`,
        readoutHtml: `💎 <b>Thử KAl(SO₄)₂·${x}H₂O (M = ${mMol}):</b> Hòa tan <code>23.70 g</code> phèn cho <code>${nAlTrial.toFixed(4)} mol Al³⁺</code> → Tại <code>0.16 mol NaOH</code> thu <b>${(nPptAt016 * 78).toFixed(2)} g</b> tủa (mục tiêu <code>3.12 g</code>).`
      };
    },
    st1Text: 'Nhánh phải: 0.16 = 4 × n(Al³⁺) − 0.040',
    st2Text: 'n(phèn) = 0.050 ⇒ M = 23.70 ÷ 0.050 = 474',
    st3Text: 'Khối lượng H₂O: 18x = 474 − 258 = 216',
    winBadge: 'Phèn chua chuẩn KAl(SO₄)₂·12H₂O → x = 12',
    finalReadout: 'Với <code>n(phèn) = 0.050 mol</code> và <code>M = 474 g/mol</code>, chỉ số nước kết tinh là <code>x = 12</code>.',
    banners: ['Bước 0: Kéo thử chỉ số x để khớp 3.12 g kết tủa tại 0.16 mol NaOH', 'Bước 1: Truy n(Al³⁺) = 0.050 mol từ 0.16 NaOH &amp; 3.12 g tủa', 'Bước 2: Tính phân tử khối phèn M = 474 g/mol', 'Bước 3: Trừ khối lượng muối khan KAl(SO₄)₂ = 258 g/mol', 'Bước 4: Chốt chỉ số nước kết tinh x = 12']
  });

  /* ========================================================================
     GLOBAL EXPANSION v3.0 — TOPICS 107, 108, 207, 208 (16 NEW VIRTUAL LABS)
     ======================================================================== */
  function svgStageBannerDirect(st, texts, winBadge) {
    return svgStageBanner(st, texts, winBadge);
  }

  function anthocyaninColor(ph) {
    if (ph < 2.3) return '#dc2626';
    if (ph < 4.1) return '#e11d48';
    if (ph < 6.0) return '#a855f7';
    if (ph < 7.4) return '#7c3aed';
    if (ph < 8.9) return '#0284c7';
    return '#059669';
  }

  /* ========================================================================
     ENGINE 107: ANTHOCYANIN pH SPECTRUM, ANTACID, ACID RAIN, DILUTION & LIMING
     ======================================================================== */
  function mount107(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      let extra = '';
      if (stage >= 1) {
        extra += `<text x="373" y="164" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
      }
      if (stage >= 2) {
        extra += `<text x="373" y="184" text-anchor="middle" font-size="9.1" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
      }
      if (stage >= 3) {
        extra += `<text x="373" y="204" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
      }

      if (cfg.mode === 'antacid') {
        const nHCl = curVal;
        const nBicReact = Math.min(5.0, nHCl);
        const nMgHCl = clamp(nHCl - 5.0, 0, 10.0);
        const remFrac = clamp((15.0 - nHCl) / 15.0, 0, 1);
        let ph = 7.0;
        if (nHCl < 15) {
          ph = 7.05 + 1.35 * ((15 - nHCl) / 12);
        } else if (nHCl > 15) {
          ph = -Math.log10((nHCl - 15) / 100);
        }
        const liqCol = anthocyaninColor(ph);
        const xPh = 36 + clamp((ph - 1) / 11, 0, 1) * 178;
        const pillRx = (20 * remFrac).toFixed(1);
        const statusMsg = nHCl < 15 ? 'Trạng thái: Viên thuốc còn dư bazơ' : (nHCl === 15 ? 'Điểm tương đương: Trung hòa vừa khít!' : 'Trạng thái: Dư axit HCl dịch vị!');
        ui.valEl.textContent = `Nhỏ ${nHCl} mmol HCl · pH ≈ ${ph.toFixed(2)}`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Cốc Dịch Vị &amp; Thang pH</text>

          <path d="M120,38 L128,38 L126,50 L122,50 Z" fill="#0284c7" fill-opacity="0.3" stroke="#0284c7" stroke-width="1.1" />
          <circle cx="124" cy="56" r="2.2" fill="#dc2626" />
          <path d="M68,60 L180,60 L174,140 L74,140 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5" />
          <path d="M71,82 Q124,86 177,82 L173,138 L75,138 Z" fill="${liqCol}" fill-opacity="0.28" />
          <line x1="72" y1="96" x2="78" y2="96" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="73" y1="112" x2="79" y2="112" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="74" y1="128" x2="80" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <text x="124" y="75" text-anchor="middle" font-size="9.2" font-weight="850" fill="${liqCol}">pH = ${ph.toFixed(2)}</text>
          <text x="124" y="108" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Chỉ thị Anthocyanin</text>
          ${remFrac > 0.02 ? `<ellipse cx="124" cy="131" rx="${pillRx}" ry="4.2" fill="#f8fafc" stroke="#64748b" stroke-width="1.1" />` : ''}
          <circle cx="96" cy="94" r="2.6" fill="${liqCol}" fill-opacity="0.6" />
          <circle cx="152" cy="90" r="3.0" fill="${liqCol}" fill-opacity="0.6" />
          <circle cx="114" cy="121" r="2.2" fill="#0284c7" fill-opacity="0.55" />
          <circle cx="135" cy="118" r="2.4" fill="#0284c7" fill-opacity="0.55" />
          <text x="124" y="158" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">290 mg Mg(OH)₂ + 420 mg NaHCO₃</text>

          <rect x="36" y="172" width="30" height="11" rx="2" fill="#dc2626" />
          <rect x="66" y="172" width="30" height="11" fill="#e11d48" />
          <rect x="96" y="172" width="30" height="11" fill="#a855f7" />
          <rect x="126" y="172" width="30" height="11" fill="#7c3aed" />
          <rect x="156" y="172" width="30" height="11" fill="#0284c7" />
          <rect x="186" y="172" width="28" height="11" rx="2" fill="#059669" />
          <polygon points="${xPh.toFixed(1)},184 ${(xPh - 5).toFixed(1)},194 ${(xPh + 5).toFixed(1)},194" fill="var(--fg)" />
          <text x="42" y="212" text-anchor="middle" font-size="9.0" font-weight="750" fill="#dc2626">pH 2</text>
          <text x="98" y="212" text-anchor="middle" font-size="9.0" font-weight="750" fill="#a855f7">pH 5</text>
          <text x="150" y="212" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">pH 8</text>
          <text x="202" y="212" text-anchor="middle" font-size="9.0" font-weight="750" fill="#059669">pH 12</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Cân Bằng Trung Hòa Antacid</text>
          <text x="256" y="58" font-size="9.1" font-weight="800" fill="#0284c7">NaHCO₃ đã nhận: ${nBicReact.toFixed(1)} mmol H⁺</text>
          <rect x="256" y="65" width="230" height="14" rx="4" fill="var(--card)" stroke="var(--border)" />
          <rect x="256" y="65" width="${((nBicReact / 5.0) * 115).toFixed(1)}" height="14" rx="4" fill="#0284c7" />

          <text x="256" y="99" font-size="9.1" font-weight="800" fill="#7c3aed">Mg(OH)₂ đã nhận: ${nMgHCl.toFixed(1)} mmol H⁺</text>
          <rect x="256" y="106" width="230" height="14" rx="4" fill="var(--card)" stroke="var(--border)" />
          <rect x="256" y="106" width="${((nMgHCl / 10.0) * 230).toFixed(1)}" height="14" rx="4" fill="#7c3aed" />
          <text x="374" y="139" text-anchor="middle" font-size="9.2" font-weight="800" fill="${liqCol}">${statusMsg}</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🧪 <b>Thử nhỏ ${nHCl} mmol HCl:</b> <code>NaHCO₃</code> tiêu thụ <code>${nBicReact.toFixed(1)} mmol</code>, <code>Mg(OH)₂</code> tiêu thụ <code>${nMgHCl.toFixed(1)} mmol</code> → dịch vị có <b>pH ≈ ${ph.toFixed(2)}</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'acid_rain') {
        const ph2 = curVal;
        const dPh = +(5.6 - ph2).toFixed(1);
        const ratio = Math.pow(10, dPh);
        const col2 = anthocyaninColor(ph2);
        const ratioStr = Math.abs(ratio - 100) < 0.2 ? '100' : ratio.toFixed(2);
        const barW = clamp(dPh / 2.4, 0.04, 1) * 224;
        ui.valEl.textContent = `Mẫu mưa đo pH₂ = ${ph2.toFixed(1)} · ΔpH = ${dPh.toFixed(1)}`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Ống Nghiệm So Màu Mưa Axit</text>

          <line x1="34" y1="84" x2="214" y2="84" stroke="#64748b" stroke-width="2" />
          <line x1="34" y1="146" x2="214" y2="146" stroke="#64748b" stroke-width="2" />

          <circle cx="75" cy="49" r="2.5" fill="#a855f7" />
          <ellipse cx="75" cy="58" rx="22" ry="3.2" fill="var(--card)" stroke="var(--fg)" stroke-width="1.3" />
          <path d="M55,58 L55,136 A 20,18 0 0,0 95,136 L95,58" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5" />
          <path d="M56,90 Q75,94 94,90 L94,136 A 19,17 0 0,1 56,136 Z" fill="#a855f7" fill-opacity="0.36" />
          <line x1="56" y1="76" x2="63" y2="76" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="56" y1="92" x2="63" y2="92" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="56" y1="108" x2="63" y2="108" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="56" y1="124" x2="63" y2="124" stroke="var(--muted)" stroke-width="1.1" />
          <text x="75" y="175" text-anchor="middle" font-size="9.1" font-weight="800" fill="#a855f7">Mưa sạch</text>
          <text x="75" y="193" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">pH₁ = 5.6</text>

          <circle cx="173" cy="49" r="2.5" fill="${col2}" />
          <ellipse cx="173" cy="58" rx="22" ry="3.2" fill="var(--card)" stroke="var(--fg)" stroke-width="1.3" />
          <path d="M153,58 L153,136 A 20,18 0 0,0 193,136 L193,58" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5" />
          <path d="M154,90 Q173,94 192,90 L192,136 A 19,17 0 0,1 154,136 Z" fill="${col2}" fill-opacity="0.42" />
          <line x1="154" y1="76" x2="161" y2="76" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="154" y1="92" x2="161" y2="92" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="154" y1="108" x2="161" y2="108" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="154" y1="124" x2="161" y2="124" stroke="var(--muted)" stroke-width="1.1" />
          <text x="173" y="175" text-anchor="middle" font-size="9.1" font-weight="800" fill="${col2}">Mưa đo</text>
          <text x="173" y="193" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">pH₂ = ${ph2.toFixed(1)}</text>
          <text x="124" y="217" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">Chỉ thị bắp cải tím Anthocyanin</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Thang Logarit Tỉ Số [H⁺]</text>
          <text x="374" y="56" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">Độ giảm bậc: ΔpH = 5.6 − ${ph2.toFixed(1)} = ${dPh.toFixed(1)}</text>
          <rect x="261" y="72" width="224" height="18" rx="5" fill="var(--card)" stroke="var(--border)" />
          <rect x="261" y="72" width="${barW.toFixed(1)}" height="18" rx="5" fill="${col2}" />
          <line x1="261" y1="90" x2="261" y2="95" stroke="var(--fg)" stroke-width="1.2" />
          <line x1="354" y1="90" x2="354" y2="95" stroke="#d97706" stroke-width="1.2" />
          <line x1="448" y1="90" x2="448" y2="95" stroke="#059669" stroke-width="1.2" />
          <text x="264" y="110" font-size="9.0" font-weight="750" fill="var(--muted)">×1</text>
          <text x="354" y="110" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">×10</text>
          <text x="482" y="110" text-anchor="end" font-size="9.0" font-weight="750" fill="#dc2626">×251</text>
          <text x="374" y="136" text-anchor="middle" font-size="9.5" font-weight="850" fill="${col2}">Tỉ số [H⁺]₂ ÷ [H⁺]₁ = ${ratioStr} lần</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🌧️ <b>Mẫu thử pH₂ = ${ph2.toFixed(1)}:</b> Giảm <code>${dPh.toFixed(1)}</code> đơn vị so với mưa sạch (<code>pH₁ = 5.6</code>) → nồng độ <code>[H⁺]</code> gấp <b>${ratioStr} lần</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'dilution') {
        const vMl = curVal;
        const kDil = vMl / 10.0;
        const cH = 0.10 / kDil;
        const ph = -Math.log10(cH);
        const phStr = Math.abs(ph - 3.0) < 0.005 ? '3.0' : ph.toFixed(2);
        const col = anthocyaninColor(ph);
        const fVol = clamp(vMl / 1000, 0.05, 1);
        const yMen = fVol <= 0.85
          ? (170 - (fVol / 0.85) * 58)
          : (112 - ((fVol - 0.85) / 0.15) * 38);
        const stopY = vMl >= 995 ? 46 : 40;
        const flaskBodyPath = 'M 121,54 L 121,110 C 119,124 88,138 88,158 C 88,173 95,180 103,180 L 153,180 C 161,180 168,173 168,158 C 168,138 137,124 135,110 L 135,54 Z';
        ui.valEl.textContent = `Định mức V = ${vMl} mL (×${kDil.toFixed(0)})`;

        ui.svg.innerHTML = `
          <defs>
            <clipPath id="vf1000-clip">
              <path d="${flaskBodyPath}" />
            </clipPath>
          </defs>
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="31" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Pipet Bầu &amp; Bình Định Mức 1000 mL</text>

          <rect x="44.5" y="48" width="3" height="30" fill="var(--card)" stroke="var(--fg)" stroke-width="1.2" />
          <line x1="42" y1="62" x2="50" y2="62" stroke="#dc2626" stroke-width="1.4" />
          <ellipse cx="46" cy="95" rx="7" ry="17" fill="var(--card)" stroke="var(--fg)" stroke-width="1.3" />
          <ellipse cx="46" cy="97" rx="5.5" ry="13" fill="#dc2626" fill-opacity="0.34" />
          <path d="M44.5,112 L44.5,142 L46,150 L47.5,142 L47.5,112 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.2" />
          <text x="46" y="166" text-anchor="middle" font-size="9.0" font-weight="800" fill="#dc2626">Pipet</text>
          <text x="46" y="180" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">10 mL</text>

          <rect x="117" y="${stopY - 3}" width="22" height="3.5" rx="1.5" fill="#475569" />
          <polygon points="120,${stopY} 136,${stopY} 134,${stopY + 9} 122,${stopY + 9}" fill="#94a3b8" stroke="var(--fg)" stroke-width="1.1" />
          ${vMl < 995 ? `<path d="M98,48 Q114,44 126,56" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3,2" />` : ''}

          <path d="${flaskBodyPath}" fill="var(--card)" stroke="var(--fg)" stroke-width="1.6" />
          <g clip-path="url(#vf1000-clip)">
            <rect x="86" y="${yMen.toFixed(1)}" width="84" height="${(182 - yMen).toFixed(1)}" fill="${col}" fill-opacity="0.32" />
            ${fVol > 0.85
              ? `<path d="M 121,${(yMen - 1.6).toFixed(1)} Q 128,${(yMen + 1.4).toFixed(1)} 135,${(yMen - 1.6).toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.6" />`
              : `<line x1="88" y1="${yMen.toFixed(1)}" x2="168" y2="${yMen.toFixed(1)}" stroke="${col}" stroke-width="1.4" />`}
          </g>
          <path d="${flaskBodyPath}" fill="none" stroke="var(--fg)" stroke-width="1.6" />
          <line x1="119" y1="54" x2="137" y2="54" stroke="var(--fg)" stroke-width="1.9" />
          <line x1="118" y1="74" x2="138" y2="74" stroke="#dc2626" stroke-width="1.9" />
          <text x="142" y="77" font-size="9.0" font-weight="850" fill="#dc2626">Vạch 1000 mL</text>
          <text x="128" y="162" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">1000 mL</text>

          <text x="124" y="198" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Gốc: 10.0 mL HCl (pH₀ = 1.0)</text>
          <text x="124" y="217" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Thể tích hiện tại: V = ${vMl} mL</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Bảo Toàn Mol H⁺ &amp; Độ pH</text>
          <rect x="256" y="50" width="234" height="90" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="373" y="72" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">Hệ số pha loãng k = ${kDil.toFixed(0)} lần</text>
          <text x="373" y="96" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">Nồng độ [H⁺] = ${cH.toFixed(4)} mol/L</text>
          <text x="373" y="122" text-anchor="middle" font-size="9.8" font-weight="900" fill="${col}">Độ pH đo được = ${phStr}</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `💧 <b>Pha 10.0 mL HCl (0.10 M) tới ${vMl} mL:</b> Pha loãng <code>${kDil.toFixed(0)} lần</code> → <code>[H⁺] = ${cH.toFixed(4)} M</code> → <b>pH = ${phStr}</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else {
        // lake_liming (107-4, ans 100 kg)
        const mKg = curVal;
        const nCaCO3 = mKg * 10;
        const nHUsed = Math.min(2000, 2 * nCaCO3);
        const nHRem = Math.max(0, 2000 - 2 * nCaCO3);
        let ph = 7.0;
        if (nHRem > 0) {
          ph = -Math.log10(nHRem / 2.0e7);
        } else if (mKg > 100) {
          ph = 7.45;
        }
        const col = anthocyaninColor(ph);
        const wUsed = (nHUsed / 2000) * 230;
        const wRem = (nHRem / 2000) * 230;
        const lakeNote = nHRem > 0 ? 'Hồ còn dư axit (pH dưới trung tính)' : (mKg === 100 ? 'Vừa đủ trung hòa hết toàn bộ H⁺!' : 'Đã khử hết H⁺ &amp; dư bột đá vôi');
        ui.valEl.textContent = `Rải ${mKg} kg CaCO₃ · pH hồ ≈ ${ph.toFixed(2)}`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Hồ Bắc Âu &amp; Đá Vôi CaCO₃</text>
          <polygon points="44,52 78,52 70,72 52,72" fill="#94a3b8" stroke="var(--fg)" stroke-width="1.2" />
          <text x="150" y="66" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">Rải: ${mKg} kg CaCO₃</text>
          <path d="M28,96 Q124,102 220,96 L196,172 Q124,178 52,172 Z" fill="${col}" fill-opacity="0.30" stroke="${col}" stroke-width="1.6" />
          <line x1="192" y1="74" x2="192" y2="128" stroke="#475569" stroke-width="2.2" />
          <circle cx="192" cy="130" r="3.2" fill="#0284c7" />
          <circle cx="57" cy="80" r="2.2" fill="#f8fafc" stroke="#64748b" />
          <circle cx="64" cy="87" r="2.2" fill="#f8fafc" stroke="#64748b" />
          <circle cx="59" cy="92" r="2.0" fill="#f8fafc" stroke="#64748b" />
          <circle cx="88" cy="116" r="2.4" fill="#059669" fill-opacity="0.55" />
          <circle cx="104" cy="112" r="2.6" fill="#059669" fill-opacity="0.55" />
          <circle cx="144" cy="115" r="2.3" fill="#059669" fill-opacity="0.55" />
          <text x="124" y="134" text-anchor="middle" font-size="9.2" font-weight="850" fill="var(--fg)">V = 2.0×10⁷ L · pH = ${ph.toFixed(2)}</text>
          <text x="124" y="155" text-anchor="middle" font-size="9.0" font-weight="750" fill="${col}">H⁺ còn lại: ${nHRem} mol</text>
          <text x="124" y="198" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">CaCO₃ + 2H⁺ ⟶ Ca²⁺ + CO₂↑ + H₂O</text>
          <text x="124" y="217" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">Mốc nhiễm axit đầu: pH₀ = 4.0</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Kiểm Toán Mol H⁺ Toàn Hồ</text>
          <text x="374" y="58" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Đã khử ${nHUsed} mol ÷ Tổng 2000 mol H⁺</text>
          <rect x="258" y="70" width="${wUsed.toFixed(1)}" height="20" rx="4" fill="#059669" />
          <rect x="${(258 + wUsed).toFixed(1)}" y="70" width="${wRem.toFixed(1)}" height="20" rx="4" fill="#e11d48" />
          <line x1="258" y1="95" x2="488" y2="95" stroke="var(--border-bright)" stroke-width="1.1" />
          <text x="374" y="114" text-anchor="middle" font-size="9.2" font-weight="750" fill="#0284c7">Lượng đá vôi đã nạp: ${nCaCO3} mol</text>
          <text x="374" y="136" text-anchor="middle" font-size="9.2" font-weight="800" fill="${col}">${lakeNote}</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🏞️ <b>Rải thử ${mKg} kg CaCO₃ (${nCaCO3} mol):</b> Trung hòa <code>${nHUsed} mol H⁺</code>, trong hồ còn dư <b>${nHRem} mol H⁺</b> (<code>pH ≈ ${ph.toFixed(2)}</code>).`;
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
     ENGINE 108: EUDIOMETER OVER WATER, NaN3 AIRBAG, BALLOON & TWO-BULB MIXING
     ======================================================================== */
  function mount108(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      let extra = '';
      if (stage >= 1) {
        extra += `<text x="374" y="164" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
      }
      if (stage >= 2) {
        extra += `<text x="374" y="184" text-anchor="middle" font-size="9.1" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
      }
      if (stage >= 3) {
        extra += `<text x="374" y="204" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
      }

      if (cfg.mode === 'eudiometer') {
        const vMl = curVal;
        const nDry = ((1.000 * (vMl / 1000)) / (0.0820 * 300)) * 1000;
        const nWetFake = (((786.7 / 760.0) * (vMl / 1000)) / (0.0820 * 300)) * 1000;
        const nDryStr = Math.abs(nDry - 25) < 0.03 ? '25.0' : nDry.toFixed(2);
        const gasH = 30 + (vMl / 820) * 64;
        ui.valEl.textContent = `V(khí ẩm) = ${vMl} mL ở 27 °C (300 K)`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Ống Đo Khí Eudiometer</text>
          <path d="M44,142 L204,142 L198,180 L50,180 Z" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="1.3" />
          <path d="M103,174 L103,64 A 21,16 0 0,1 145,64 L145,174" fill="var(--card)" stroke="var(--fg)" stroke-width="1.6" />
          <rect x="105" y="${(52 + gasH).toFixed(1)}" width="38" height="${(122 - gasH).toFixed(1)}" fill="#0284c7" fill-opacity="0.34" />
          <path d="M62,166 L124,166 L124,154" fill="none" stroke="#64748b" stroke-width="2" />
          <line x1="104" y1="74" x2="111" y2="74" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="104" y1="90" x2="111" y2="90" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="104" y1="106" x2="111" y2="106" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="104" y1="122" x2="111" y2="122" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="104" y1="138" x2="111" y2="138" stroke="var(--muted)" stroke-width="1.1" />
          <circle cx="116" cy="70" r="2.8" fill="#0284c7" />
          <circle cx="132" cy="82" r="2.8" fill="#0284c7" />
          <circle cx="124" cy="94" r="2.5" fill="#f59e0b" />
          <circle cx="124" cy="144" r="2.3" fill="#0284c7" />
          <text x="96" y="88" text-anchor="end" font-size="9.0" font-weight="800" fill="var(--fg)">27 °C</text>
          <text x="96" y="106" text-anchor="end" font-size="9.0" font-weight="750" fill="var(--muted)">300 K</text>
          <text x="151" y="96" font-size="9.0" font-weight="800" fill="#0284c7">${vMl} mL</text>
          <text x="124" y="199" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">P(ẩm) = 786.7 · P(H₂O) = 26.7 mmHg</text>
          <text x="124" y="218" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">Mực nước trong = ngoài chậu</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Áp Suất Riêng Phần Dalton</text>
          <text x="374" y="58" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">P(tổng) = P(O₂ khô) + P(hơi nước)</text>
          <rect x="258" y="69" width="218" height="20" rx="4" fill="#0284c7" />
          <rect x="476" y="69" width="12" height="20" rx="2" fill="#f59e0b" />
          <text x="374" y="112" text-anchor="middle" font-size="9.4" font-weight="850" fill="#059669">Lượng O₂ khô = ${nDryStr} mmol</text>
          <text x="374" y="135" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">(Quên trừ hơi nước: ${nWetFake.toFixed(2)} mmol — bẫy!)</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🫧 <b>Thu ${vMl} mL khí ẩm ở 27 °C:</b> Sau khi trừ <code>P(H₂O) = 26.7 mmHg</code>, lượng <code>O₂</code> khô thực tế là <b>${nDryStr} mmol</b> (nếu quên trừ bị vọt lên <code>${nWetFake.toFixed(2)} mmol</code>).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'airbag') {
        const mNaN3 = curVal;
        const nNaN3 = mNaN3 / 65.0;
        const n1 = 1.5 * nNaN3;
        const n2 = 0.1 * nNaN3;
        const nTot = n1 + n2;
        const vL = nTot * 24.5;
        const bagW = 68 + 54 * (mNaN3 / 162.5);
        const bagH = 25 + 19 * (mNaN3 / 162.5);
        const cxBag = (98 + 95 + bagW) / 2;
        ui.valEl.textContent = `Nạp ${mNaN3.toFixed(1)} g NaN₃ (${nNaN3.toFixed(2)} mol)`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="31" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Mặt Cắt Cụm Túi Khí Ô Tô (NaN₃)</text>

          <text x="52" y="52" text-anchor="middle" font-size="9.0" font-weight="800" fill="#ea580c">Kíp điện</text>
          <line x1="52" y1="55" x2="47" y2="98" stroke="#ea580c" stroke-width="1.1" />
          <text x="114" y="52" text-anchor="middle" font-size="9.0" font-weight="800" fill="#64748b">Màng lọc xỉ</text>
          <line x1="104" y1="55" x2="90" y2="83" stroke="#64748b" stroke-width="1.1" />

          <polygon points="18,122 38,112 38,121 18,131" fill="#475569" />
          <line x1="42" y1="84" x2="33" y2="65" stroke="#334155" stroke-width="4" stroke-linecap="round" />
          <circle cx="32" cy="63" r="5" fill="#1e293b" />
          <line x1="42" y1="144" x2="33" y2="163" stroke="#334155" stroke-width="4" stroke-linecap="round" />
          <circle cx="32" cy="165" r="5" fill="#1e293b" />

          <rect x="38" y="84" width="57" height="60" rx="4" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5" />
          <rect x="40" y="100" width="13" height="28" rx="2" fill="#334155" />
          <polygon points="53,109 60,106 57,114 61,120 53,118" fill="#f97316" />
          <rect x="54" y="87" width="31" height="54" fill="#d97706" fill-opacity="0.22" />
          <circle cx="62" cy="96" r="2.6" fill="#d97706" />
          <circle cx="71" cy="96" r="2.6" fill="#ea580c" />
          <circle cx="79" cy="96" r="2.6" fill="#64748b" />
          <circle cx="63" cy="113" r="2.6" fill="#ea580c" />
          <circle cx="72" cy="113" r="2.6" fill="#d97706" />
          <circle cx="79" cy="113" r="2.6" fill="#64748b" />
          <circle cx="62" cy="130" r="2.6" fill="#d97706" />
          <circle cx="71" cy="130" r="2.6" fill="#64748b" />
          <circle cx="79" cy="130" r="2.6" fill="#ea580c" />
          <rect x="86" y="86" width="7" height="56" fill="#94a3b8" fill-opacity="0.45" stroke="#475569" stroke-width="1" stroke-dasharray="2,2" />

          <path d="M 95,89 C 122,${(114 - bagH * 1.12).toFixed(1)} ${(95 + bagW).toFixed(1)},${(114 - bagH).toFixed(1)} ${(95 + bagW).toFixed(1)},114 C ${(95 + bagW).toFixed(1)},${(114 + bagH).toFixed(1)} 122,${(114 + bagH * 1.12).toFixed(1)} 95,139 Z" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="1.8" />
          <path d="M 96,100 Q ${(95 + bagW * 0.45).toFixed(1)},92 ${(95 + bagW * 0.82).toFixed(1)},98" fill="none" stroke="#0284c7" stroke-width="1" stroke-dasharray="3,2" />
          <path d="M 96,128 Q ${(95 + bagW * 0.45).toFixed(1)},136 ${(95 + bagW * 0.82).toFixed(1)},130" fill="none" stroke="#0284c7" stroke-width="1" stroke-dasharray="3,2" />
          <line x1="94" y1="102" x2="104" y2="100" stroke="#0284c7" stroke-width="1.4" />
          <line x1="94" y1="126" x2="104" y2="128" stroke="#0284c7" stroke-width="1.4" />

          <text x="${cxBag.toFixed(1)}" y="111" text-anchor="middle" font-size="9.3" font-weight="850" fill="#0284c7">${vL.toFixed(1)} L N₂</text>
          <text x="${cxBag.toFixed(1)}" y="127" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">(${nTot.toFixed(2)} mol)</text>

          <text x="124" y="182" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">Buồng rắn: NaN₃ + KNO₃ + SiO₂</text>
          <text x="124" y="199" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">(1) 2NaN₃ ⟶ 2Na + 3N₂↑</text>
          <text x="124" y="216" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">(2) 10Na + 2KNO₃ ⟶ Oxit + N₂↑</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Ngân Sách Khí N₂ Hai Nấc</text>
          <text x="374" y="58" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Nấc 1: ${n1.toFixed(2)} mol + Nấc 2: ${n2.toFixed(2)} mol N₂</text>
          <rect x="258" y="69" width="${((n1 / 4.2) * 224).toFixed(1)}" height="20" rx="4" fill="#0284c7" />
          <rect x="${(258 + (n1 / 4.2) * 224).toFixed(1)}" y="69" width="${Math.max(4, (n2 / 4.2) * 224).toFixed(1)}" height="20" rx="2" fill="#d97706" />
          <text x="374" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Tổng mol khí: ${nTot.toFixed(2)} mol (24.5 L/mol)</text>
          <text x="374" y="135" text-anchor="middle" font-size="9.6" font-weight="850" fill="#059669">Thể tích túi bung: V = ${vL.toFixed(1)} L</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🚗 <b>Nạp ${mNaN3.toFixed(1)} g NaN₃:</b> Phản ứng (1) sinh <code>${n1.toFixed(2)} mol N₂</code>, phản ứng khử <code>Na</code> bởi <code>KNO₃</code> cộng thêm <code>${n2.toFixed(2)} mol N₂</code> → <b>V = ${vL.toFixed(1)} L</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'balloon') {
        const pCur = curVal;
        const tCur = 225 + ((pCur - 20) / 80) * 75;
        const vCur = 4.00 * (100 / pCur) * (tCur / 300);
        const vStr = Math.abs(vCur - 15) < 0.02 ? '15.0' : vCur.toFixed(2);
        const cyBal = 78 + ((pCur - 20) / 80) * 68;
        const rBal = 14.5 * Math.cbrt(vCur / 4.00);
        ui.valEl.textContent = `Áp suất ngoài P = ${pCur.toFixed(0)} kPa · T = ${tCur.toFixed(1)} K`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Bóng Thám Không Heli</text>
          <rect x="32" y="46" width="184" height="136" rx="8" fill="#0284c7" fill-opacity="0.09" stroke="var(--border)" />
          <line x1="38" y1="56" x2="45" y2="56" stroke="#7c3aed" stroke-width="1.3" />
          <line x1="38" y1="80" x2="44" y2="80" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="38" y1="104" x2="44" y2="104" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="38" y1="128" x2="44" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="38" y1="152" x2="44" y2="152" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="38" y1="172" x2="45" y2="172" stroke="#059669" stroke-width="1.3" />
          <path d="M96,118 Q104,110 114,116 Q122,112 128,118 Z" fill="#94a3b8" fill-opacity="0.25" />

          <text x="49" y="61" font-size="9.0" font-weight="750" fill="#7c3aed">20 kPa · 225 K</text>
          <text x="49" y="175" font-size="9.0" font-weight="750" fill="#059669">100 kPa · 300 K</text>
          <circle cx="164" cy="${cyBal.toFixed(1)}" r="${rBal.toFixed(1)}" fill="#0284c7" fill-opacity="0.28" stroke="#0284c7" stroke-width="1.8" />
          <circle cx="${(164 - rBal * 0.3).toFixed(1)}" cy="${(cyBal - rBal * 0.2).toFixed(1)}" r="2.2" fill="#0284c7" />
          <circle cx="${(164 + rBal * 0.28).toFixed(1)}" cy="${(cyBal + rBal * 0.2).toFixed(1)}" r="2.2" fill="#0284c7" />
          <line x1="160" y1="${(cyBal + rBal).toFixed(1)}" x2="162" y2="${(cyBal + rBal + 9).toFixed(1)}" stroke="var(--fg)" stroke-width="1.1" />
          <line x1="168" y1="${(cyBal + rBal).toFixed(1)}" x2="166" y2="${(cyBal + rBal + 9).toFixed(1)}" stroke="var(--fg)" stroke-width="1.1" />
          <polygon points="159,${(cyBal + rBal + 9).toFixed(1)} 169,${(cyBal + rBal + 9).toFixed(1)} 168,${(cyBal + rBal + 15).toFixed(1)} 160,${(cyBal + rBal + 15).toFixed(1)}" fill="#d97706" />

          <text x="124" y="199" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">P = ${pCur.toFixed(0)} kPa · T = ${tCur.toFixed(1)} K</text>
          <text x="124" y="218" text-anchor="middle" font-size="9.2" font-weight="850" fill="#0284c7">Thể tích bóng: V = ${vStr} m³</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Phương Trình Trạng Thái</text>
          <text x="374" y="58" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Khí kín không rò: P·V ÷ T = hằng số</text>
          <rect x="258" y="71" width="48" height="14" rx="3" fill="#059669" />
          <text x="314" y="82" font-size="9.0" font-weight="750" fill="var(--fg)">Mặt đất: V₁ = 4.00 m³</text>
          <rect x="258" y="97" width="${(vCur * 12).toFixed(1)}" height="14" rx="3" fill="#0284c7" />
          <text x="374" y="135" text-anchor="middle" font-size="9.4" font-weight="850" fill="#0284c7">Độ giãn thể tích V ÷ V₁ = ${(vCur / 4.0).toFixed(2)} lần</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🎈 <b>Ở độ cao có P = ${pCur.toFixed(0)} kPa, T = ${tCur.toFixed(1)} K:</b> Vỏ bóng giãn tới thể tích <b>V = ${vStr} m³</b> (gấp <code>${(vCur / 4.0).toFixed(2)} lần</code> mặt đất).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else {
        // two_bulbs (108-4, ans 2.50 atm)
        const prog = curVal / 100;
        const pA = 4.00 - prog * (4.00 - 2.50);
        const pB = 1.60 + prog * (2.50 - 1.60);
        const hA = pA * 16;
        const hB = pB * 16;
        ui.valEl.textContent = `Tiến độ trộn đẳng nhiệt qua khóa K: ${curVal}%`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Hệ Hai Bình Cầu &amp; Khóa K</text>
          <text x="122" y="74" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">Khóa K (${curVal}%)</text>
          <line x1="95" y1="116" x2="142" y2="116" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="95" y1="124" x2="142" y2="124" stroke="var(--fg)" stroke-width="1.5" />
          <polygon points="113,108 125,108 119,120" fill="#d97706" />
          <circle cx="119" cy="120" r="3.2" fill="#d97706" />

          <circle cx="66" cy="120" r="30" fill="#0284c7" fill-opacity="0.20" stroke="#0284c7" stroke-width="1.7" />
          <circle cx="52" cy="106" r="2.2" fill="#0284c7" />
          <circle cx="80" cy="106" r="2.2" fill="#0284c7" />
          <circle cx="56" cy="136" r="2.2" fill="#0284c7" />
          <text x="66" y="116" text-anchor="middle" font-size="9.4" font-weight="850" fill="#0284c7">N₂</text>
          <text x="66" y="133" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">3.0 L</text>

          <circle cx="178" cy="120" r="37" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="1.7" />
          <circle cx="160" cy="102" r="2.3" fill="#7c3aed" />
          <circle cx="196" cy="104" r="2.3" fill="#7c3aed" />
          <circle cx="192" cy="138" r="2.3" fill="#7c3aed" />
          ${prog > 0.2 ? `<circle cx="162" cy="138" r="2.2" fill="#0284c7" /><circle cx="78" cy="134" r="2.2" fill="#7c3aed" />` : ''}
          <text x="178" y="116" text-anchor="middle" font-size="9.4" font-weight="850" fill="#7c3aed">Ar</text>
          <text x="178" y="133" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">5.0 L</text>

          <text x="66" y="182" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">${pA.toFixed(2)} atm</text>
          <text x="178" y="182" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">${pB.toFixed(2)} atm</text>
          <text x="124" y="216" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">Trước mở: 4.0 atm &amp; 1.6 atm (cùng T)</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Bảo Toàn Tích Số Đẳng Nhiệt</text>
          <line x1="274" y1="126" x2="474" y2="126" stroke="var(--fg)" stroke-width="1.5" />
          <line x1="274" y1="86" x2="474" y2="86" stroke="#059669" stroke-width="1.2" stroke-dasharray="4,3" />
          <rect x="304" y="${(126 - hA).toFixed(1)}" width="36" height="${hA.toFixed(1)}" rx="4" fill="#0284c7" />
          <text x="322" y="${(120 - hA).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">${pA.toFixed(2)}</text>
          <text x="322" y="141" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Bình A</text>

          <rect x="404" y="${(126 - hB).toFixed(1)}" width="36" height="${hB.toFixed(1)}" rx="4" fill="#7c3aed" />
          <text x="422" y="${(120 - hB).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">${pB.toFixed(2)}</text>
          <text x="422" y="141" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Bình B</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🔀 <b>Trộn đẳng nhiệt (${curVal}%):</b> Áp suất nhánh trái <code>P<sub>A</sub> = ${pA.toFixed(2)} atm</code> và nhánh phải <code>P<sub>B</sub> = ${pB.toFixed(2)} atm</code> đang san bằng về cùng mức.`;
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
     ENGINE 207: UV-VIS BEER-LAMBERT, TRANSMITTANCE DECAY, STEEL Mn & DUAL-WAVE
     ======================================================================== */
  function mount207(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      let extra = '';
      if (stage >= 1) {
        extra += `<text x="374" y="164" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
      }
      if (stage >= 2) {
        extra += `<text x="374" y="184" text-anchor="middle" font-size="9.1" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
      }
      if (stage >= 3) {
        extra += `<text x="374" y="204" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
      }

      if (cfg.mode === 'beer_cal') {
        const cUm = curVal;
        const abs = 0.0024 * cUm;
        const trans = Math.pow(10, -abs) * 100;
        const px = (c) => 272 + (c / 240) * 204;
        const py = (a) => 124 - (a / 0.60) * 66;
        const opCuv = clamp(0.16 + cUm / 280, 0.18, 0.90);
        ui.valEl.textContent = `c(KMnO₄) = ${cUm} μM · A = ${abs.toFixed(3)}`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Buồng Đo Quang UV–Vis 525 nm</text>

          <circle cx="34" cy="105" r="9" fill="#fbbf24" fill-opacity="0.32" stroke="#d97706" stroke-width="1.3" />
          <line x1="34" y1="91" x2="34" y2="87" stroke="#d97706" stroke-width="1.3" />
          <line x1="34" y1="119" x2="34" y2="123" stroke="#d97706" stroke-width="1.3" />
          <polygon points="50,117 62,92 74,117" fill="#16a34a" fill-opacity="0.22" stroke="#16a34a" stroke-width="1.3" />
          <line x1="74" y1="105" x2="96" y2="105" stroke="#22c55e" stroke-width="3.2" />
          <polygon points="92,101 92,109 98,105" fill="#22c55e" />

          <rect x="100" y="68" width="46" height="74" rx="4" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5" />
          <path d="M101,80 Q123,83 145,80 L145,140 L101,140 Z" fill="#9333ea" fill-opacity="${opCuv.toFixed(2)}" />

          <line x1="146" y1="105" x2="182" y2="105" stroke="#22c55e" stroke-width="2.4" stroke-opacity="${(trans / 100).toFixed(2)}" />
          <circle cx="198" cy="105" r="14" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4" />
          <text x="198" y="108" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Det</text>
          <text x="124" y="165" text-anchor="middle" font-size="9.1" font-weight="800" fill="#9333ea">KMnO₄ ${cUm} μM (l = 1.00 cm)</text>
          <text x="124" y="186" text-anchor="middle" font-size="9.2" font-weight="850" fill="var(--fg)">Độ hấp thụ: A = ${abs.toFixed(3)}</text>
          <text x="124" y="208" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">Độ truyền qua: T = ${trans.toFixed(1)}%</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Đường Chuẩn Beer–Lambert</text>
          <text x="374" y="54" text-anchor="middle" font-size="9.0" font-weight="750" fill="#d97706">Mức mẫu chưa biết: Aₓ = 0.360</text>
          <line x1="272" y1="124" x2="480" y2="124" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="272" y1="124" x2="272" y2="56" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="340" y1="124" x2="340" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="408" y1="124" x2="408" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="476" y1="124" x2="476" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="272" y1="${py(0.360).toFixed(1)}" x2="480" y2="${py(0.360).toFixed(1)}" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4,3" />
          <line x1="272" y1="124" x2="${px(240).toFixed(1)}" y2="${py(0.576).toFixed(1)}" stroke="#9333ea" stroke-width="2" />
          <circle cx="${px(200).toFixed(1)}" cy="${py(0.480).toFixed(1)}" r="4" fill="#0284c7" />
          <circle cx="${px(cUm).toFixed(1)}" cy="${py(abs).toFixed(1)}" r="4.8" fill="#059669" stroke="#ffffff" stroke-width="1.2" />
          <text x="272" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">0</text>
          <text x="340" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">80</text>
          <text x="408" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">160</text>
          <text x="472" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">240</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🌈 <b>Thử nồng độ c = ${cUm} μM ở 525 nm:</b> Máy UV–Vis đo được <b>A = ${abs.toFixed(3)}</b> (cần khớp mức hấp thụ của mẫu là <code>Aₓ = 0.360</code>).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'transmittance') {
        const lCm = curVal;
        const tPct = 100 * Math.pow(0.5, lCm);
        const abs = lCm * Math.log10(2);
        const cellW = lCm * 26;
        const outH = Math.max(1.5, 11 * (tPct / 100));
        const px = (l) => 272 + (l / 4.0) * 204;
        const py = (t) => 124 - (t / 100) * 64;
        const pts = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map((l) => `${px(l).toFixed(1)},${py(100 * Math.pow(0.5, l)).toFixed(1)}`).join(' ');
        ui.valEl.textContent = `Bề dày cuvette l = ${lCm.toFixed(1)} cm · T = ${tPct.toFixed(1)}%`;

        let sliceLines = '';
        for (let s = 1; s < Math.ceil(lCm); s++) {
          const sx = 64 + s * 26;
          sliceLines += `<line x1="${sx}" y1="76" x2="${sx}" y2="134" stroke="#0284c7" stroke-width="1" stroke-dasharray="2,2" />`;
        }

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Chuỗi Cuvette Truyền Sáng</text>
          <text x="124" y="58" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">Quang trình: l = ${lCm.toFixed(2)} cm</text>

          <circle cx="34" cy="105" r="8" fill="#fbbf24" fill-opacity="0.32" stroke="#d97706" stroke-width="1.3" />
          <line x1="42" y1="105" x2="64" y2="105" stroke="#f59e0b" stroke-width="4" />
          <rect x="64" y="75" width="${cellW.toFixed(1)}" height="60" rx="4" fill="#0284c7" fill-opacity="0.30" stroke="#0284c7" stroke-width="1.6" />
          ${sliceLines}
          <rect x="${(64 + cellW).toFixed(1)}" y="${(105 - outH / 2).toFixed(1)}" width="${(188 - 64 - cellW).toFixed(1)}" height="${outH.toFixed(1)}" fill="#f59e0b" />
          <circle cx="202" cy="105" r="13" fill="var(--card)" stroke="var(--fg)" stroke-width="1.3" />
          <polygon points="198,101 198,109 206,105" fill="#d97706" />

          <text x="124" y="164" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">Mốc l₁ = 1.00 cm: T₁ = 50.0%</text>
          <text x="124" y="185" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">Độ hấp thụ cộng tính: A = ${abs.toFixed(3)}</text>
          <text x="124" y="207" text-anchor="middle" font-size="9.3" font-weight="850" fill="#059669">Ánh sáng truyền qua: T = ${tPct.toFixed(1)}%</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Suy Giảm Mũ Độ Truyền Qua</text>
          <text x="374" y="54" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">Mỗi lớp 1.00 cm hấp thụ tiếp 50% tia tới</text>
          <line x1="272" y1="124" x2="480" y2="124" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="272" y1="124" x2="272" y2="58" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="323" y1="124" x2="323" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="374" y1="124" x2="374" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="425" y1="124" x2="425" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="476" y1="124" x2="476" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <polyline fill="none" stroke="#0284c7" stroke-width="2.1" points="${pts}" />
          <circle cx="${px(lCm).toFixed(1)}" cy="${py(tPct).toFixed(1)}" r="4.8" fill="#d97706" stroke="#ffffff" stroke-width="1.2" />
          <text x="272" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">0</text>
          <text x="323" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">1 cm</text>
          <text x="374" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">2 cm</text>
          <text x="425" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">3 cm</text>
          <text x="476" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">4 cm</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🔦 <b>Cuvette dày l = ${lCm.toFixed(2)} cm:</b> Độ hấp thụ <code>A = ${abs.toFixed(3)}</code> tăng tuyến tính, còn độ truyền qua giảm hàm mũ xuống <b>T = ${tPct.toFixed(1)}%</b>.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'steel_mn') {
        // 207-3: ans 1 / 1.0 / 1.00 (%). Strict Stage-0: NO standalone 1, 1.0, or 1.00!
        const pctMn = curVal;
        const mMnMg = 550 * (pctMn / 100);
        const nMnMmol = mMnMg / 55.0;
        const cA = nMnMmol / 0.250;
        const cB = cA * 0.25;
        const absCalc = 2400 * (cB / 1000);
        const barW = clamp(absCalc / 0.40, 0.05, 1) * 224;
        const xTarget = 258 + (0.240 / 0.40) * 224;
        ui.valEl.textContent = `Thử hàm lượng Mn = ${pctMn.toFixed(2)}%`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Sơ Đồ Pha Loãng Mẫu Thép</text>
          <text x="148" y="54" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">Hút 25 mL định mức (×4)</text>

          <path d="M40,78 L56,78 L66,118 L30,118 Z" fill="#64748b" fill-opacity="0.22" stroke="var(--fg)" stroke-width="1.3" />
          <polygon points="40,113 48,108 55,113" fill="#475569" />
          <text x="48" y="136" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">0.550 g</text>

          <path d="M68,94 Q88,78 106,86" fill="none" stroke="#9333ea" stroke-width="1.4" />
          <polygon points="103,82 108,87 101,88" fill="#9333ea" />
          <path d="M109,68 L109,91 C108,98 94,104 94,113 C94,119 97,122 102,122 L124,122 C129,122 132,119 132,113 C132,104 118,98 117,91 L117,68 Z" fill="#9333ea" fill-opacity="0.34" stroke="#9333ea" stroke-width="1.4" />
          <line x1="106" y1="78" x2="120" y2="78" stroke="#dc2626" stroke-width="1.5" />
          <text x="113" y="136" text-anchor="middle" font-size="9.0" font-weight="800" fill="#9333ea">250 mL</text>

          <path d="M126,72 Q152,58 176,72" fill="none" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="3,2" />
          <polygon points="173,68 179,72 172,74" fill="#0284c7" />
          <path d="M179,70 L179,92 C178,99 166,105 166,113 C166,119 169,122 174,122 L192,122 C197,122 200,119 200,113 C200,105 188,99 187,92 L187,70 Z" fill="#9333ea" fill-opacity="0.20" stroke="#9333ea" stroke-width="1.4" />
          <line x1="176" y1="80" x2="190" y2="80" stroke="#dc2626" stroke-width="1.5" />
          <line x1="201" y1="108" x2="218" y2="108" stroke="#10b981" stroke-width="1.6" stroke-dasharray="2,2" />
          <circle cx="221" cy="108" r="3.5" fill="#10b981" />
          <text x="183" y="136" text-anchor="middle" font-size="9.0" font-weight="800" fill="#9333ea">100 mL</text>

          <text x="124" y="170" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Thử ${pctMn.toFixed(2)}% ⇒ ${mMnMg.toFixed(2)} mg Mn</text>
          <text x="124" y="192" text-anchor="middle" font-size="9.0" font-weight="750" fill="#7c3aed">Bình đo (525 nm, 10 mm): ${cB.toFixed(3)} mM</text>
          <text x="124" y="214" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">Hệ số hấp thụ ε = 2400 L/(mol·cm)</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Truy Ngược Nồng Độ MnO₄⁻</text>
          <text x="374" y="58" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">A(thử) = ${absCalc.toFixed(3)} · Mốc đo A = 0.240</text>
          <rect x="258" y="69" width="224" height="18" rx="4" fill="var(--card)" stroke="var(--border)" />
          <rect x="258" y="69" width="${barW.toFixed(1)}" height="18" rx="4" fill="#9333ea" />
          <line x1="${xTarget.toFixed(1)}" y1="65" x2="${xTarget.toFixed(1)}" y2="91" stroke="#059669" stroke-width="2" />
          <text x="374" y="112" text-anchor="middle" font-size="9.1" font-weight="750" fill="#0284c7">Bình gốc 250 mL: c = ${cA.toFixed(3)} mM</text>
          <text x="374" y="135" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">Tổng mol Mn trong mẫu = ${nMnMmol.toFixed(3)} mmol</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `⚙️ <b>Giả sử mẫu thép 0.550 g chứa ${pctMn.toFixed(2)}% Mn:</b> Sau oxi hóa thành <code>MnO₄⁻</code> (<code>250 mL</code>) và pha loãng <code>25 → 100 mL</code>, độ hấp thụ ở <code>525 nm</code> là <b>A = ${absCalc.toFixed(3)}</b> (đề đo <code>0.240</code>).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else {
        // dual_wave (207-4, ans 0.20 mM)
        const cX = curVal;
        const cY = (0.550 - 0.50 * cX) / 3.00;
        const a420X = 4.00 * cX;
        const a420Y = 1.00 * cY;
        const a420Tot = a420X + a420Y;
        const wX = clamp(a420X / 1.40, 0.02, 1) * 224;
        const wY = clamp(a420Y / 1.40, 0.02, 1) * 224;
        const xGoal = 258 + (0.950 / 1.40) * 224;
        const hPeakX = 18 + cX * 190;
        const hPeakY = 18 + cY * 190;
        ui.valEl.textContent = `Thử c(X) = ${cX.toFixed(2)} mM · c(Y) = ${cY.toFixed(3)} mM`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Phổ Hấp Thụ Kép 420/560 nm</text>
          <line x1="36" y1="146" x2="214" y2="146" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="36" y1="50" x2="36" y2="146" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="33" y1="78" x2="36" y2="78" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="33" y1="112" x2="36" y2="112" stroke="var(--muted)" stroke-width="1.1" />
          <path d="M40,146 Q82,${(146 - hPeakX).toFixed(1)} 144,146" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="1.8" />
          <path d="M104,146 Q168,${(146 - hPeakY).toFixed(1)} 210,146" fill="#e11d48" fill-opacity="0.22" stroke="#e11d48" stroke-width="1.8" />
          <line x1="82" y1="54" x2="82" y2="146" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3,2" />
          <line x1="168" y1="54" x2="168" y2="146" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="3,2" />
          <circle cx="82" cy="${(146 - hPeakX * 0.52).toFixed(1)}" r="3.2" fill="#0284c7" />
          <circle cx="168" cy="${(146 - hPeakY * 0.52).toFixed(1)}" r="3.2" fill="#e11d48" />
          <text x="82" y="163" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">420 nm</text>
          <text x="168" y="163" text-anchor="middle" font-size="9.0" font-weight="800" fill="#e11d48">560 nm</text>
          <text x="124" y="191" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">c(X) = ${cX.toFixed(2)} · c(Y) = ${cY.toFixed(3)} mM</text>
          <text x="124" y="213" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">Khóa sẵn A(560) = 0.550 (l = 1.00 cm)</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Hệ Cộng Tính Hai Cấu Tử</text>
          <text x="374" y="58" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Ở 420 nm: A(thử) = ${a420Tot.toFixed(3)} (đo: 0.950)</text>
          <rect x="258" y="69" width="${wX.toFixed(1)}" height="18" rx="3" fill="#0284c7" />
          <rect x="${(258 + wX).toFixed(1)}" y="69" width="${wY.toFixed(1)}" height="18" rx="3" fill="#e11d48" />
          <line x1="${xGoal.toFixed(1)}" y1="64" x2="${xGoal.toFixed(1)}" y2="92" stroke="#059669" stroke-width="2" />
          <polygon points="${(xGoal - 3.5).toFixed(1)},63 ${(xGoal + 3.5).toFixed(1)},63 ${xGoal.toFixed(1)},68" fill="#059669" />
          <text x="374" y="112" text-anchor="middle" font-size="9.1" font-weight="750" fill="var(--fg)">Aₓ(420) = ${a420X.toFixed(3)} + Aᵧ(420) = ${a420Y.toFixed(3)}</text>
          <text x="374" y="135" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">ε(420): 4.00 &amp; 1.00 · ε(560): 0.50 &amp; 3.00</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🔬 <b>Thử c(X) = ${cX.toFixed(2)} mM (ứng với c(Y) = ${cY.toFixed(3)} mM khớp 560 nm):</b> Tổng hấp thụ tại <code>420 nm</code> đạt <b>${a420Tot.toFixed(3)}</b> (cần khớp <code>0.950</code>).`;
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
     ENGINE 208: MULTI-STEP TGA FURNACE (HEATING COILS, HANGDOWN & THERMOCOUPLE)
     ======================================================================== */
  function oxalateMassAt(t) {
    if (t < 100) return 14.60;
    if (t < 220) return 14.60 - 1.80 * ((t - 100) / 120);
    if (t < 420) return 12.80;
    if (t < 500) return 12.80 - 2.80 * ((t - 420) / 80);
    if (t < 700) return 10.00;
    if (t < 830) return 10.00 - 4.40 * ((t - 700) / 130);
    return 5.60;
  }

  function dolomiteMassAt(t) {
    if (t < 350) return 18.40;
    if (t < 520) return 18.40 - 4.40 * ((t - 350) / 170);
    if (t < 680) return 14.00;
    if (t < 860) return 14.00 - 4.40 * ((t - 680) / 180);
    return 9.60;
  }

  function mount208(mountEl, cfg) {
    const ui = createLabShell(mountEl, cfg.slider);
    let stage = 0;
    let curVal = cfg.slider.init;

    function render() {
      let extra = '';
      if (stage >= 1) {
        extra += `<text x="374" y="164" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">${cfg.st1Text}</text>`;
      }
      if (stage >= 2) {
        extra += `<text x="374" y="184" text-anchor="middle" font-size="9.1" font-weight="750" fill="#d97706">${cfg.st2Text}</text>`;
      }
      if (stage >= 3) {
        extra += `<text x="374" y="204" text-anchor="middle" font-size="9.1" font-weight="750" fill="#7c3aed">${cfg.st3Text}</text>`;
      }

      if (cfg.mode === 'tga_oxalate') {
        const temp = curVal;
        const mCur = oxalateMassAt(temp);
        const dm = 14.60 - mCur;
        const gasMsg = temp < 105 ? 'Chưa tách khí' : (temp < 420 ? 'Tách hơi H₂O↑' : (temp < 700 ? 'Thoát khí CO↑' : 'Thoát khí CO₂↑'));
        const px = (t) => 276 + ((t - 50) / 850) * 204;
        const py = (m) => 124 - ((m - 4.5) / 11.0) * 68;
        const gridTs = [50, 100, 220, 420, 500, 700, 830, 900];
        const pts = gridTs.map((t) => `${px(t).toFixed(1)},${py(oxalateMassAt(t)).toFixed(1)}`).join(' ');
        ui.valEl.textContent = `Lò TGA T = ${temp} °C · Còn ${mCur.toFixed(2)} g`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Lò Vi Cân Nhiệt TGA</text>
          <rect x="44" y="54" width="160" height="102" rx="8" fill="#dc2626" fill-opacity="0.10" stroke="#dc2626" stroke-width="1.4" />

          <line x1="96" y1="45" x2="152" y2="45" stroke="#475569" stroke-width="2.2" />
          <polygon points="120,45 128,45 124,40" fill="#d97706" />
          <line x1="124" y1="45" x2="124" y2="120" stroke="#64748b" stroke-width="1.4" />

          <polyline points="50,66 57,72 50,78 57,84 50,90 57,96 50,102 57,108 50,114 57,120 50,126 57,132 50,138" fill="none" stroke="#ef4444" stroke-width="1.8" />
          <polyline points="198,66 191,72 198,78 191,84 198,90 191,96 198,102 191,108 198,114 191,120 198,126 191,132 198,138" fill="none" stroke="#ef4444" stroke-width="1.8" />

          <polyline points="34,146 76,146 88,136" fill="none" stroke="#d97706" stroke-width="1.5" />
          <circle cx="88" cy="136" r="2.6" fill="#d97706" />

          <text x="124" y="72" text-anchor="middle" font-size="9.1" font-weight="850" fill="#dc2626">T = ${temp} °C · Δm = −${dm.toFixed(2)} g</text>
          <text x="124" y="92" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">${gasMsg}</text>
          <path d="M94,120 L154,120 L147,140 L101,140 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5" />
          <rect x="73" y="166" width="102" height="24" rx="5" fill="#0f172a" />
          <text x="124" y="182" text-anchor="middle" font-size="9.8" font-weight="900" fill="#38bdf8">${mCur.toFixed(2)} g</text>
          <text x="124" y="214" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Mẫu đầu: 14.60 g CaC₂O₄·xH₂O</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Giản Đồ TGA Ba Nấc Giảm</text>
          <line x1="276" y1="124" x2="482" y2="124" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="276" y1="124" x2="276" y2="54" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="292" y1="124" x2="292" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="385" y1="124" x2="385" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="468" y1="124" x2="468" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <polyline fill="none" stroke="#0284c7" stroke-width="2.1" points="${pts}" />
          <circle cx="${px(temp).toFixed(1)}" cy="${py(mCur).toFixed(1)}" r="4.8" fill="#dc2626" stroke="#ffffff" stroke-width="1.2" />
          <text x="271" y="63" text-anchor="end" font-size="9.0" font-weight="700" fill="var(--muted)">14.6</text>
          <text x="271" y="90" text-anchor="end" font-size="9.0" font-weight="700" fill="var(--muted)">10.0</text>
          <text x="271" y="120" text-anchor="end" font-size="9.0" font-weight="700" fill="var(--muted)">5.6</text>
          <text x="292" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">100 °C</text>
          <text x="385" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">500 °C</text>
          <text x="468" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">850 °C</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🔥 <b>Tại T = ${temp} °C:</b> Vi cân TGA ghi nhận khối lượng mẫu rắn là <b>${mCur.toFixed(2)} g</b> (đã hụt <code>${dm.toFixed(2)} g</code> so với <code>14.60 g</code> ban đầu).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'tga_cuso4') {
        // 208-2: ans 1 (integer y = 1). Strict Stage-0: NO standalone "1" anywhere!
        const yVal = Math.round(curVal);
        const wLost = 5 - yVal;
        const mPred = 16.00 + 1.80 * yVal;
        const dmPred = 25.00 - mPred;
        const py = (m) => 124 - ((m - 15.0) / 11.0) * 62;
        const keptBridge = yVal >= 1;
        const coordKept = Math.max(0, yVal - 1);
        const sqPts = [
          [38, 84], [104, 84],
          [38, 144], [104, 144]
        ];
        let watersSvg = `<polygon points="38,84 104,84 104,144 38,144" fill="#0284c7" fill-opacity="0.05" stroke="#0284c7" stroke-width="1.0" stroke-dasharray="2.5,2" />`;
        sqPts.forEach((pt, idx) => {
          const kept = idx < coordKept;
          watersSvg += `<line x1="71" y1="114" x2="${pt[0]}" y2="${pt[1]}" stroke="#0284c7" stroke-width="1.3" ${kept ? '' : 'stroke-dasharray="2,2"'} />`;
          watersSvg += `
            <rect x="${pt[0] - 13}" y="${pt[1] - 8}" width="26" height="16" rx="5" fill="${kept ? '#0284c7' : 'var(--card)'}" stroke="#0284c7" stroke-width="1.3" ${kept ? '' : 'stroke-dasharray="2,2"'} />
            <text x="${pt[0]}" y="${pt[1] + 3.2}" text-anchor="middle" font-size="9.0" font-weight="850" fill="${kept ? '#ffffff' : '#0284c7'}">H₂O</text>
          `;
        });
        ui.valEl.textContent = `Thử hidrat CuSO₄·${yVal}H₂O (y = ${yVal})`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="31" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">Cấu Trúc [Cu(H₂O)₄]SO₄·H₂O</text>
          <text x="124" y="51" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Mẫu đầu: 25.00 g (M = 250.0 g/mol)</text>
          ${watersSvg}
          <circle cx="71" cy="114" r="14" fill="#0284c7" />
          <text x="71" y="117.5" text-anchor="middle" font-size="9.0" font-weight="850" fill="#ffffff">Cu²⁺</text>

          <line x1="117" y1="88" x2="136" y2="109" stroke="#0d9488" stroke-width="1.3" stroke-dasharray="2.5,2" />
          <line x1="117" y1="140" x2="136" y2="119" stroke="#0d9488" stroke-width="1.3" stroke-dasharray="2.5,2" />
          <line x1="164" y1="110" x2="184" y2="106" stroke="#d97706" stroke-width="1.3" stroke-dasharray="2.5,2" />
          <line x1="164" y1="118" x2="184" y2="122" stroke="#d97706" stroke-width="1.3" stroke-dasharray="2.5,2" />
          <rect x="136" y="106" width="28" height="16" rx="5" fill="${keptBridge ? '#0d9488' : 'var(--card)'}" stroke="#0d9488" stroke-width="1.3" ${keptBridge ? '' : 'stroke-dasharray="2,2"'} />
          <text x="150" y="117.2" text-anchor="middle" font-size="9.0" font-weight="850" fill="${keptBridge ? '#ffffff' : '#0d9488'}">H₂O</text>
          <text x="150" y="136" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0d9488">Cầu H</text>

          <rect x="184" y="101" width="42" height="26" rx="6" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed" stroke-width="1.3" />
          <text x="205" y="117.5" text-anchor="middle" font-size="9.0" font-weight="800" fill="#7c3aed">SO₄²⁻</text>
          <text x="124" y="188" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">Thử y = ${yVal} ⇒ Tách ${wLost} phân tử H₂O</text>
          <text x="124" y="210" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">Cầu hiđro kép với SO₄²⁻ bền trên 220 °C</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Thềm Đẳng Nhiệt 115 °C</text>
          <text x="374" y="55" text-anchor="middle" font-size="9.0" font-weight="800" fill="#059669">Thềm thực nghiệm ở 115 °C: 17.80 g</text>
          <line x1="274" y1="124" x2="480" y2="124" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="274" y1="62" x2="274" y2="124" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="274" y1="${py(17.80).toFixed(1)}" x2="480" y2="${py(17.80).toFixed(1)}" stroke="#059669" stroke-width="1.5" stroke-dasharray="4,3" />
          <polyline fill="none" stroke="#d97706" stroke-width="2.2" points="278,${py(25.00).toFixed(1)} 338,${py(25.00).toFixed(1)} 382,${py(mPred).toFixed(1)} 476,${py(mPred).toFixed(1)}" />
          <circle cx="430" cy="${py(mPred).toFixed(1)}" r="4.2" fill="#d97706" stroke="#ffffff" stroke-width="1.1" />
          <text x="374" y="142" text-anchor="middle" font-size="9.2" font-weight="850" fill="#d97706">Thềm thử (y = ${yVal}): ${mPred.toFixed(2)} g (−${dmPred.toFixed(2)} g)</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `💎 <b>Thử cấu hình CuSO₄·${yVal}H₂O (tách ${wLost} H₂O):</b> Khối lượng chất rắn ứng với thềm thử là <b>${mPred.toFixed(2)} g</b> (mục tiêu đo ở <code>115 °C</code> là <code>17.80 g</code>).`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else if (cfg.mode === 'volcano') {
        const prog = curVal / 100;
        const mA = 8.00 * (1 - prog);
        const mB = 12.60 - 5.00 * prog;
        const mGasB = 5.00 * prog;
        const coneCol = prog > 0.5 ? '#15803d' : '#ea580c';
        const wSolid = (mB / 12.60) * 224;
        const wGas = (mGasB / 12.60) * 224;
        ui.valEl.textContent = `Tiến độ nhiệt phân ở 260 °C: ${curVal}%`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Nhiệt Phân 260 °C: A &amp; B</text>

          <text x="70" y="68" text-anchor="middle" font-size="9.0" font-weight="750" fill="#64748b">N₂O↑ + H₂O↑</text>
          <path d="M62,98 Q66,84 70,76" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="2,2" />
          <path d="M38,120 L102,120 L94,148 L46,148 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4" />
          ${mA > 0.2 ? `<rect x="52" y="136" width="${(36 * (1 - prog)).toFixed(1)}" height="9" rx="3" fill="#cbd5e1" />` : ''}
          <line x1="48" y1="148" x2="44" y2="162" stroke="#64748b" stroke-width="1.6" />
          <line x1="92" y1="148" x2="96" y2="162" stroke="#64748b" stroke-width="1.6" />
          <path d="M66,162 Q70,150 74,162 Z" fill="#f97316" />
          <text x="70" y="177" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Muối A trắng</text>
          <text x="70" y="195" text-anchor="middle" font-size="9.0" font-weight="750" fill="#64748b">Cặn: ${mA.toFixed(2)} g</text>

          <text x="176" y="68" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">N₂↑ + 4H₂O↑</text>
          <path d="M176,112 Q164,88 156,96" fill="none" stroke="#f97316" stroke-width="1.3" stroke-dasharray="2,2" />
          <path d="M176,112 Q188,86 196,95" fill="none" stroke="#f97316" stroke-width="1.3" stroke-dasharray="2,2" />
          <circle cx="164" cy="92" r="2.2" fill="#fbbf24" />
          <circle cx="176" cy="84" r="2.5" fill="#f97316" />
          <circle cx="188" cy="91" r="2.2" fill="#fbbf24" />
          <circle cx="170" cy="100" r="2.0" fill="#15803d" />
          <path d="M144,120 L208,120 L200,148 L152,148 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4" />
          <polygon points="154,146 198,146 176,${(132 - 16 * prog).toFixed(1)}" fill="${coneCol}" fill-opacity="0.88" />
          <line x1="154" y1="148" x2="150" y2="162" stroke="#64748b" stroke-width="1.6" />
          <line x1="198" y1="148" x2="202" y2="162" stroke="#64748b" stroke-width="1.6" />
          <path d="M172,162 Q176,150 180,162 Z" fill="#f97316" />
          <text x="176" y="177" text-anchor="middle" font-size="9.0" font-weight="800" fill="${coneCol}">Muối B cam</text>
          <text x="176" y="195" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Rắn: ${mB.toFixed(2)} g</text>
          <text x="124" y="218" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">Đầu: 12.60 g (NH₄)₂Cr₂O₇ (M = 252.0)</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Bảo Toàn Crom &amp; Cặn Rắn</text>
          <text x="374" y="58" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">Rắn B = ${mB.toFixed(2)} g · Khí thoát = ${mGasB.toFixed(2)} g</text>
          <rect x="258" y="69" width="${wSolid.toFixed(1)}" height="20" rx="4" fill="${coneCol}" />
          <rect x="${(258 + wSolid).toFixed(1)}" y="69" width="${wGas.toFixed(1)}" height="20" rx="3" fill="#94a3b8" />
          <text x="374" y="112" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--fg)">A: NH₄NO₃ ⟶ N₂O↑ + 2H₂O↑ (không cặn)</text>
          <text x="374" y="135" text-anchor="middle" font-size="9.1" font-weight="800" fill="#15803d">B: (NH₄)₂Cr₂O₇ ⟶ Cr₂O₃(r) + N₂↑ + 4H₂O↑</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🌋 <b>Nhiệt phân ở 260 °C (${curVal}%):</b> Chén A (<code>NH₄NO₃</code>) còn <code>${mA.toFixed(2)} g</code>, chén B (<code>12.60 g (NH₄)₂Cr₂O₇</code>) còn <b>${mB.toFixed(2)} g</b> chất rắn.`;
        } else {
          ui.readout.innerHTML = `✅ <b>Hoàn tất kiểm chứng:</b> ${cfg.finalReadout}`;
        }
      } else {
        // tga_dolomite (208-4, ans 9.60 g). Live TGA pen traces up to current temp so Stage 0 (550 C) shows 14.00 g without spoiling 9.60!
        const temp = curVal;
        const mCur = dolomiteMassAt(temp);
        const dm = 18.40 - mCur;
        const phaseNote = temp < 360 ? 'Hai cacbonat bền' : (temp < 685 ? 'MgO + CaCO₃ bền' : 'CaCO₃ phân hủy → CaO');
        const px = (t) => 276 + ((t - 200) / 700) * 204;
        const py = (m) => 124 - ((m - 7.5) / 12.0) * 68;
        const maxDrawT = stage === 4 ? 900 : temp;
        const knots = [200, 350, 520, 550, 680, 860, 900].filter((t) => t < maxDrawT);
        knots.push(maxDrawT);
        const pts = knots.map((t) => `${px(t).toFixed(1)},${py(dolomiteMassAt(t)).toFixed(1)}`).join(' ');
        ui.valEl.textContent = `Nhiệt độ nung T = ${temp} °C · Rắn = ${mCur.toFixed(2)} g`;

        ui.svg.innerHTML = `
          <rect x="14" y="14" width="220" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="124" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Lò TGA Nung Khoáng Dolomit</text>
          <rect x="44" y="54" width="160" height="102" rx="8" fill="#d97706" fill-opacity="0.11" stroke="#d97706" stroke-width="1.4" />

          <line x1="96" y1="45" x2="152" y2="45" stroke="#475569" stroke-width="2.2" />
          <polygon points="120,45 128,45 124,40" fill="#d97706" />
          <line x1="124" y1="45" x2="124" y2="120" stroke="#64748b" stroke-width="1.4" />

          <polyline points="50,66 57,72 50,78 57,84 50,90 57,96 50,102 57,108 50,114 57,120 50,126 57,132 50,138" fill="none" stroke="#ea580c" stroke-width="1.8" />
          <polyline points="198,66 191,72 198,78 191,84 198,90 191,96 198,102 191,108 198,114 191,120 198,126 191,132 198,138" fill="none" stroke="#ea580c" stroke-width="1.8" />

          <polyline points="34,146 76,146 88,136" fill="none" stroke="#0284c7" stroke-width="1.5" />
          <circle cx="88" cy="136" r="2.6" fill="#0284c7" />

          <text x="124" y="72" text-anchor="middle" font-size="9.1" font-weight="850" fill="#d97706">T = ${temp} °C · CO₂↑ = ${dm.toFixed(2)} g</text>
          <text x="124" y="92" text-anchor="middle" font-size="9.0" font-weight="750" fill="#0284c7">${phaseNote}</text>
          <path d="M94,120 L154,120 L147,140 L101,140 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5" />
          <rect x="73" y="166" width="102" height="24" rx="5" fill="#0f172a" />
          <text x="124" y="182" text-anchor="middle" font-size="9.8" font-weight="900" fill="#34d399">${mCur.toFixed(2)} g</text>
          <text x="124" y="214" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Mẫu đầu: 18.40 g (MgCO₃, CaCO₃)</text>

          <rect x="242" y="14" width="264" height="218" rx="10" fill="var(--card-alt)" stroke="var(--border)" />
          <text x="374" y="32" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">Giản Đồ TGA Hai Thềm CO₂</text>
          <line x1="276" y1="124" x2="482" y2="124" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="276" y1="124" x2="276" y2="54" stroke="var(--fg)" stroke-width="1.4" />
          <line x1="284" y1="124" x2="284" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="379" y1="124" x2="379" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <line x1="472" y1="124" x2="472" y2="128" stroke="var(--muted)" stroke-width="1.1" />
          <polyline fill="none" stroke="#059669" stroke-width="2.2" points="${pts}" />
          <circle cx="${px(temp).toFixed(1)}" cy="${py(mCur).toFixed(1)}" r="4.8" fill="#d97706" stroke="#ffffff" stroke-width="1.2" />
          <text x="271" y="64" text-anchor="end" font-size="9.0" font-weight="700" fill="var(--muted)">18.4</text>
          <text x="271" y="90" text-anchor="end" font-size="9.0" font-weight="700" fill="var(--muted)">14.0</text>
          <text x="271" y="120" text-anchor="end" font-size="9.0" font-weight="700" fill="var(--muted)">8.0</text>
          <text x="284" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">200 °C</text>
          <text x="379" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">550 °C</text>
          <text x="472" y="140" text-anchor="middle" font-size="9.0" font-weight="700" fill="var(--muted)">900 °C</text>
          ${extra}
          ${svgStageBannerDirect(stage, cfg.banners, cfg.winBadge)}
        `;

        if (stage < 4) {
          ui.readout.innerHTML = `🪨 <b>Đo TGA tại T = ${temp} °C:</b> Mẫu khoáng còn nặng <b>${mCur.toFixed(2)} g</b> (đã giải phóng <code>${dm.toFixed(2)} g</code> khí <code>CO₂</code>).`;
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
     REGISTRATIONS FOR TOPICS 107, 108, 207, 208 (4 PRIMARY + 12 VARIANTS)
     ======================================================================== */

  // --- TOPIC 107 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_107_phind = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nhỏ dung dịch <code>HCl</code> dịch vị vào cốc chứa viên kháng axit (<code>290 mg Mg(OH)₂ + 420 mg NaHCO₃</code>) có mặt chỉ thị bắp cải tím anthocyanin.',
    '👣 <b>Bước 1/4:</b> Quy đổi hoạt chất kiềm thứ nhất trên bảng hiển thị số mol: <code>n(Mg(OH)₂) = 290 mg ÷ 58.0 mg/mmol = 5.0 mmol</code>.',
    '🔎 <b>Bước 2/4:</b> Quy đổi tiếp thành phần muối hiđrocacbonat thứ hai trong viên thuốc: <code>n(NaHCO₃) = 420 mg ÷ 84.0 mg/mmol = 5.0 mmol</code>.',
    '⚗️ <b>Bước 3/4:</b> Quan sát bọt khí <code>CO₂</code> và đổi màu chỉ thị: mỗi phân tử <code>Mg(OH)₂</code> trung hòa <code>2H⁺</code>, còn mỗi <code>NaHCO₃</code> trung hòa <code>1H⁺</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng dung lượng axit dịch vị <code>HCl</code> được trung hòa tối đa là <b>2 × 5.0 + 1 × 5.0 = 15 mmol</b>!'
  ];
  window.VIZ_REGISTRY.chem_107_phind = (el) => mount107(el, {
    mode: 'antacid',
    stagePreset: [6, 9, 11, 13, 15],
    slider: { label: 'Kéo lượng HCl dịch vị thử phản ứng (mmol):', min: 3, max: 19, step: 1, init: 6, win: 15 },
    st1Text: 'n(Mg(OH)₂) = 290 ÷ 58.0 = 5.0 mmol',
    st2Text: 'n(NaHCO₃) = 420 ÷ 84.0 = 5.0 mmol',
    st3Text: 'Tỉ lượng: Mg(OH)₂ + 2H⁺ · NaHCO₃ + 1H⁺',
    winBadge: 'Tổng HCl tối đa: 2×5.0 + 1×5.0 = 15 mmol',
    finalReadout: '<code>5.0 mmol Mg(OH)₂</code> khử <code>10.0 mmol HCl</code> và <code>5.0 mmol NaHCO₃</code> khử <code>5.0 mmol HCl</code> → Tổng cộng <code>15 mmol HCl</code>.',
    banners: [
      'Bước 0: Kéo lượng HCl quan sát đổi màu anthocyanin tại điểm tương đương',
      'Bước 1: Đổi 290 mg Mg(OH)₂ (M = 58.0) thành 5.0 mmol',
      'Bước 2: Đổi 420 mg NaHCO₃ (M = 84.0) thành 5.0 mmol',
      'Bước 3: Nhân hệ số tỉ lượng 2 cho Mg(OH)₂ và 1 cho NaHCO₃',
      'Bước 4: Chốt tổng lượng axit trung hòa = 15 mmol HCl'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['107-2'] = {
    title: 'Thang Logarit pH & So Màu Anthocyanin Giữa Mưa Sạch (5.6) Và Mưa Axit (3.6)',
    guide: 'Kéo thanh trượt độ <code>pH</code> của mẫu nước mưa khu công nghiệp để quan sát sự đổi màu chỉ thị anthocyanin bắp cải tím và tỉ số bậc lũy thừa 10 của nồng độ <code>[H⁺]</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai ống nghiệm so màu chỉ thị anthocyanin bắp cải tím giữa nước mưa sạch (<code>pH₁ = 5.6</code>, tím hồng) và mẫu mưa axit khu công nghiệp.',
      '👣 <b>Bước 1/4:</b> Theo định nghĩa thang logarit thập phân Sørensen, nồng độ ion hiđro biến thiên theo hàm mũ <code>[H⁺] = 10⁻ᵖᴴ (mol/L)</code>.',
      '🔎 <b>Bước 2/4:</b> Khi mẫu mưa axit chuyển chỉ thị sang đỏ hồng tại <code>pH₂ = 3.6</code>, độ sụt giảm trên thang đo là <code>ΔpH = 5.6 − 3.6 = 2.0</code> đơn vị.',
      '📊 <b>Bước 3/4:</b> Quan sát trục logarit trên hình: cứ mỗi <code>1.0</code> đơn vị <code>pH</code> giảm xuống tương ứng với nồng độ <code>[H⁺]</code> tăng lên gấp <code>10</code> lần (tránh bẫy nhân 2!).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Độ giảm <code>2.0</code> đơn vị <code>pH</code> chứng tỏ độ axit <code>[H⁺]</code> của mưa khu công nghiệp cao gấp <b>10² = 100 lần</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['107-2'] = (el) => mount107(el, {
    mode: 'acid_rain',
    stagePreset: [5.2, 4.8, 4.4, 4.0, 3.6],
    slider: { label: 'Kéo độ pH mẫu mưa khu công nghiệp (pH₂):', min: 3.2, max: 5.6, step: 0.4, init: 5.2, win: 3.6 },
    st1Text: 'Định nghĩa thang pH: [H⁺] = 10⁻ᵖᴴ mol/L',
    st2Text: 'Hiệu bậc axit: ΔpH = 5.6 − 3.6 = 2.0 đơn vị',
    st3Text: 'Mỗi bậc giảm 1.0 pH ⇒ [H⁺] tăng gấp 10 lần',
    winBadge: 'Tỉ số [H⁺]₂ ÷ [H⁺]₁ = 10² = 100 lần',
    finalReadout: 'Tại <code>pH₂ = 3.6</code>, <code>[H⁺]₂ ÷ [H⁺]₁ = 10⁻³·⁶ ÷ 10⁻⁵·⁶ = 10² = 100 lần</code>.',
    banners: [
      'Bước 0: Kéo hạ pH₂ từ 5.6 về 3.6 quan sát màu anthocyanin đỏ dần',
      'Bước 1: Viết biểu thức nồng độ mol [H⁺] theo cơ số 10',
      'Bước 2: Tính hiệu độ giảm ΔpH = 5.6 − 3.6 = 2.0 bậc',
      'Bước 3: Nhân lũy thừa cơ số 10 cho 2 bậc giảm liên tiếp',
      'Bước 4: Chốt nồng độ [H⁺] mưa axit cao gấp 100 lần'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['107-3'] = {
    title: 'Pha Loãng Axit Mạnh HCl (10.0 mL, pH = 1.0) Thành 1000 mL Trong Bình Định Mức',
    guide: 'Kéo thanh trượt thể tích nước cất thêm vào bình định mức để quan sát sự giảm nồng độ ion <code>[H⁺]</code> và bước dịch chuyển tương ứng trên thang logarit <code>pH</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cho <code>10.0 mL</code> dung dịch <code>HCl</code> (<code>pH = 1.0</code>) vào bình định mức và thêm dần nước cất tinh khiết tới vạch <code>1000 mL</code>.',
      '👣 <b>Bước 1/4:</b> Từ <code>pH₀ = 1.0</code> suy ra nồng độ proton ban đầu là <code>[H⁺]₀ = 10⁻¹·⁰ = 0.10 mol/L</code>.',
      '🔎 <b>Bước 2/4:</b> Bảo toàn số mol chất tan khi thêm nước: <code>n(H⁺) = 0.0100 L × 0.10 M = 1.0 × 10⁻³ mol</code>.',
      '💧 <b>Bước 3/4:</b> Chia cho thể tích cuối <code>V = 1.00 L</code> thu được nồng độ mới <code>[H⁺] = 1.0 × 10⁻³ mol/L</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Pha loãng axit mạnh <code>100</code> lần làm <code>pH</code> tăng thêm <code>2.0</code> đơn vị tới <b>pH = 3.0</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['107-3'] = (el) => mount107(el, {
    mode: 'dilution',
    stagePreset: [200, 400, 600, 800, 1000],
    slider: { label: 'Kéo thể tích bình định mức V (mL):', min: 50, max: 1000, step: 50, init: 200, win: 1000 },
    st1Text: 'Mẫu gốc pH = 1.0 ⇒ [H⁺]₀ = 0.10 mol/L',
    st2Text: 'Bảo toàn mol: n(H⁺) = 0.010 × 0.10 = 0.0010 mol',
    st3Text: 'Ở V = 1.00 L ⇒ [H⁺] mới = 1.0 × 10⁻³ mol/L',
    winBadge: 'Pha loãng 100 lần: pH = −lg(10⁻³) = 3.0',
    finalReadout: 'Khi định mức tới <code>1000 mL (1.00 L)</code>, <code>[H⁺]</code> giảm <code>100</code> lần còn <code>1.0 × 10⁻³ M</code> → <code>pH = 3.0</code>.',
    banners: [
      'Bước 0: Thêm nước cất vào bình định mức quan sát [H⁺] giảm và pH tăng',
      'Bước 1: Quy đổi pH₀ = 1.0 ra nồng độ [H⁺]₀ = 0.10 M',
      'Bước 2: Bảo toàn lượng mol n(H⁺) = 0.0010 mol không đổi',
      'Bước 3: Tính nồng độ sau định mức 1.00 L',
      'Bước 4: Chốt giá trị pH sau pha loãng = 3.0'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['107-4'] = {
    title: 'Xử Lý Hồ Nước Ngọt Bắc Âu Nhiễm Axit (2.0 × 10⁷ L, pH = 4.0) Bằng Bột Đá Vôi CaCO₃',
    guide: 'Kéo thanh trượt khối lượng bột đá vôi <code>CaCO₃</code> rải xuống hồ nước ngọt nhiễm axit để theo dõi phản ứng trung hòa ion <code>H⁺</code> dư và sự phục hồi pH sinh thái.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tàu rải bột đá vôi mịn <code>CaCO₃</code> xuống hồ nước ngọt Bắc Âu (<code>V = 2.0 × 10⁷ L</code>, đang bị axit hóa ở <code>pH = 4.0</code>) để phục hồi hệ sinh thái.',
      '👣 <b>Bước 1/4:</b> Đọc nồng độ ion hiđro tự do trong nước hồ từ đầu đo <code>pH = 4.0</code>: mỗi lít nước hồ đang chứa <code>[H⁺] = 1.0 × 10⁻⁴ mol/L</code>.',
      '🔎 <b>Bước 2/4:</b> Nhân nồng độ với toàn bộ dung tích hồ <code>2.0 × 10⁷ L</code> thu được tổng lượng axit cần xử lý là <code>n(H⁺) = 2.0 × 10⁷ × 10⁻⁴ = 2000 mol</code>.',
      '⚖️ <b>Bước 3/4:</b> Theo phản ứng khử chua <code>CaCO₃ + 2H⁺ ⟶ Ca²⁺ + CO₂↑ + H₂O</code>, mỗi mol đá vôi tiêu thụ <code>2 mol H⁺</code> nên cần <code>2000 ÷ 2 = 1000 mol CaCO₃</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Với <code>M(CaCO₃) = 100 g/mol = 0.100 kg/mol</code>, khối lượng đá vôi tối thiểu cần rải là <b>1000 × 0.100 = 100 kg</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['107-4'] = (el) => mount107(el, {
    mode: 'lake_liming',
    stagePreset: [40, 60, 80, 120, 100],
    slider: { label: 'Kéo lượng bột đá vôi CaCO₃ rải hồ (kg):', min: 20, max: 140, step: 20, init: 40, win: 100 },
    st1Text: 'pH = 4.0 ⇒ [H⁺] = 1.0 × 10⁻⁴ mol/L',
    st2Text: 'Tổng mol axit hồ: 2.0×10⁷ × 10⁻⁴ = 2000 mol H⁺',
    st3Text: 'Tỉ lệ 1 CaCO₃ : 2 H⁺ ⇒ n(CaCO₃) = 1000 mol',
    winBadge: 'Khối lượng CaCO₃: 1000 × 0.100 = 100 kg',
    finalReadout: 'Toàn hồ chứa <code>2000 mol H⁺</code> cần đúng <code>1000 mol CaCO₃</code> = <code>100 000 g = 100 kg</code>.',
    banners: [
      'Bước 0: Rải thử bột đá vôi CaCO₃ cho tới khi khử hết H⁺ dư trong hồ',
      'Bước 1: Suy ra nồng độ [H⁺] = 1.0 × 10⁻⁴ M từ pH = 4.0',
      'Bước 2: Nhân thể tích 2.0 × 10⁷ L được tổng 2000 mol H⁺',
      'Bước 3: Chia đôi theo tỉ lượng CaCO₃ + 2H⁺ được 1000 mol CaCO₃',
      'Bước 4: Đổi 1000 mol × 100 g/mol sang đơn vị chuẩn = 100 kg'
    ]
  });

  // --- TOPIC 108 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_108_gaslaw = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Thu khí <code>O₂</code> đẩy nước trong ống đo Eudiometer ở <code>27 °C</code> (<code>300 K</code>) khi mực nước trong ống ngang bằng ngoài chậu (<code>P<sub>tổng</sub> = 786.7 mmHg</code>).',
    '👣 <b>Bước 1/4:</b> Cân bằng thủy tĩnh hai mặt thoáng cho <code>P(khí ẩm) = P(khí quyển) = 786.7 mmHg</code>.',
    '🔎 <b>Bước 2/4:</b> Áp dụng định luật Dalton trừ áp suất hơi nước bão hòa: <code>P(O₂ khô) = 786.7 − 26.7 = 760.0 mmHg = 1.000 atm</code>.',
    '📐 <b>Bước 3/4:</b> Đổi đơn vị chuẩn cho phương trình <code>PV = nRT</code>: <code>V = 0.615 L</code>, <code>T = 300 K</code>, <code>R = 0.0820 L·atm/(mol·K)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Lượng khí oxi khô thu được là <b>n(O₂) = 0.615 ÷ 24.6 = 0.0250 mol = 25 mmol</b>!'
  ];
  window.VIZ_REGISTRY.chem_108_gaslaw = (el) => mount108(el, {
    mode: 'eudiometer',
    stagePreset: [328, 410, 492, 574, 615],
    slider: { label: 'Kéo thể tích khí ẩm thu trong ống V (mL):', min: 205, max: 820, step: 41, init: 328, win: 615 },
    st1Text: 'Mực nước ngang nhau ⇒ P(ẩm) = 786.7 mmHg',
    st2Text: 'Trừ hơi nước: P(O₂) = 786.7 − 26.7 = 760.0 mmHg',
    st3Text: 'Chuẩn khí: 1.000 atm · 0.615 L · T = 300 K',
    winBadge: 'n(O₂ khô) = 0.615 ÷ (0.0820 × 300) = 25 mmol',
    finalReadout: 'Với <code>P(O₂) = 1.000 atm</code> và <code>V = 0.615 L</code> ở <code>300 K</code>, <code>n(O₂) = 0.0250 mol = 25 mmol</code>.',
    banners: [
      'Bước 0: Kéo thể tích khí thu được và đối chiếu bẫy quên trừ hơi nước',
      'Bước 1: Xác định tổng áp suất khí ẩm bằng 786.7 mmHg',
      'Bước 2: Trừ P(H₂O) = 26.7 mmHg còn đúng 760.0 mmHg = 1.000 atm',
      'Bước 3: Thay V = 0.615 L và T = 300 K vào PV = nRT',
      'Bước 4: Chốt số milimol khí oxi khô = 25 mmol'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['108-2'] = {
    title: 'Cơ Chế Bung Túi Khí Ô Tô Hai Giai Đoạn Từ 130 g NaN₃ Và KNO₃ Dư',
    guide: 'Kéo thanh trượt khối lượng thuốc phóng <code>NaN₃</code> nạp trong mô-đun an toàn để quan sát hai giai đoạn phản ứng nối tiếp bơm căng khí <code>N₂</code> vào túi khí ô tô.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Cảm biến va chạm kích hoạt kíp nổ đốt hỗn hợp rắn <code>NaN₃ + KNO₃</code> trong bộ sinh khí để bơm căng túi khí bảo vệ bằng khí <code>N₂</code>.',
      '👣 <b>Bước 1/4:</b> Đổi khối lượng thuốc phóng chính nạp trong buồng đốt sang số mol: <code>n(NaN₃) = 130 g ÷ 65.0 g/mol = 2.00 mol</code> natri azit.',
      '🔎 <b>Bước 2/4:</b> Giai đoạn nổ sơ cấp <code>2NaN₃ ⟶ 2Na + 3N₂↑</code> bung ra <code>3.00 mol N₂</code> đồng thời sinh ra <code>2.00 mol</code> kim loại <code>Na</code> nóng chảy nguy hiểm.',
      '⚗️ <b>Bước 3/4:</b> Giai đoạn khóa an toàn <code>10Na + 2KNO₃ ⟶ K₂O + 5Na₂O + N₂↑</code> chuyển hết <code>2.00 mol Na</code> thành oxit rắn và cộng thêm <code>0.20 mol N₂</code> nữa!',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng cộng <code>3.20 mol N₂</code> giãn nở ở <code>25 °C, 1 atm (24.5 L/mol)</code> bơm túi đạt thể tích <b>3.20 × 24.5 = 78.4 L</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['108-2'] = (el) => mount108(el, {
    mode: 'airbag',
    stagePreset: [65.0, 81.25, 97.5, 113.75, 130.0],
    slider: { label: 'Kéo lượng thuốc phóng NaN₃ nạp túi (g):', min: 32.5, max: 162.5, step: 16.25, init: 65.0, win: 130.0 },
    st1Text: 'n(NaN₃) = 130 ÷ 65.0 = 2.00 mol',
    st2Text: 'Nấc (1): 2.00 mol NaN₃ → 2.00 Na + 3.00 mol N₂',
    st3Text: 'Nấc (2): 2.00 mol Na + KNO₃ → thêm 0.20 mol N₂!',
    winBadge: 'Tổng 3.20 mol N₂ × 24.5 L/mol = 78.4 L',
    finalReadout: 'Cộng cả hai nấc phản ứng thu được <code>3.00 + 0.20 = 3.20 mol N₂</code> → <code>V = 3.20 × 24.5 = 78.4 L</code>.',
    banners: [
      'Bước 0: Kéo khối lượng NaN₃ quan sát hai nguồn sinh khí N₂ bơm túi',
      'Bước 1: Tính số mol NaN₃ ban đầu = 2.00 mol',
      'Bước 2: Tính 3.00 mol N₂ từ sự nhiệt phân NaN₃ ở nấc 1',
      'Bước 3: Cộng 0.20 mol N₂ sinh thêm khi KNO₃ oxy hóa 2.00 mol Na',
      'Bước 4: Nhân thể tích mol 24.5 L/mol chốt V = 78.4 L'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['108-3'] = {
    title: 'Giãn Nở Khí Quyển Bóng Thám Không Heli Từ Mặt Đất Lên Tầng Bình Lưu',
    guide: 'Kéo thanh trượt giảm áp suất khí quyển theo độ cao để quan sát sự giãn nở thể tích của bóng thám không khí heli theo phương trình trạng thái khí lý tưởng <code>PV/T = const</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bóng khí tượng bơm <code>V₁ = 4.00 m³</code> khí heli ở mặt đất (<code>100 kPa, 300 K</code>) bay cao dần vào vùng áp suất thấp.',
      '👣 <b>Bước 1/4:</b> Vỏ bóng kín không rò rỉ khí nên tỉ số <code>P₁V₁ ÷ T₁ = P₂V₂ ÷ T₂</code> được bảo toàn.',
      '🔎 <b>Bước 2/4:</b> Áp suất giảm <code>5</code> lần (<code>100 → 20.0 kPa</code>) kéo thể tích bóng phình gấp <code>5.00</code> lần.',
      '❄️ <b>Bước 3/4:</b> Đồng thời nhiệt độ tuyệt đối hạ từ <code>300 K</code> xuống <code>225 K</code> co nhẹ thể tích theo hệ số <code>225 ÷ 300 = 0.75</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Thể tích bóng trên tầng bình lưu đạt <b>V₂ = 4.00 × 5.00 × 0.75 = 15.0 m³</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['108-3'] = (el) => mount108(el, {
    mode: 'balloon',
    stagePreset: [80, 60, 50, 30, 20],
    slider: { label: 'Kéo áp suất khí quyển theo độ cao P (kPa):', min: 20, max: 100, step: 10, init: 80, win: 20 },
    st1Text: 'Lượng He không đổi ⇒ P₁V₁ ÷ T₁ = P₂V₂ ÷ T₂',
    st2Text: 'Thừa số giảm áp: P₁ ÷ P₂ = 100 ÷ 20.0 = 5.00',
    st3Text: 'Thừa số hạ nhiệt: T₂ ÷ T₁ = 225 ÷ 300 = 0.75',
    winBadge: 'Thể tích V₂ = 4.00 × 5.00 × 0.75 = 15.0 m³',
    finalReadout: 'Tại <code>P₂ = 20.0 kPa</code> và <code>T₂ = 225 K</code>, <code>V₂ = 4.00 × (100 ÷ 20.0) × (225 ÷ 300) = 15.0 m³</code>.',
    banners: [
      'Bước 0: Kéo giảm áp suất ngoài theo độ cao quan sát bóng heli phình to',
      'Bước 1: Áp dụng phương trình trạng thái khí lý tưởng P₁V₁/T₁ = P₂V₂/T₂',
      'Bước 2: Lập tỉ số áp suất P₁ ÷ P₂ = 5.00',
      'Bước 3: Nhân tỉ số nhiệt độ tuyệt đối Kelvin T₂ ÷ T₁ = 0.75',
      'Bước 4: Chốt thể tích bóng trên tầng bình lưu V₂ = 15.0 m³'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['108-4'] = {
    title: 'Trộn Đẳng Nhiệt Hai Bình Cầu Cứng Qua Khóa K (3.0 L N₂ & 5.0 L Ar)',
    guide: 'Kéo thanh trượt tiến độ khuếch tán khí qua khóa <code>K</code> giữa hai bình cầu cứng đẳng nhiệt để theo dõi sự san bằng áp suất riêng phần theo Định luật Dalton.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hai bình cầu thủy tinh cứng <code>A (3.0 L N₂, 4.0 atm)</code> và <code>B (5.0 L Ar, 1.6 atm)</code> nối qua khóa <code>K</code> đặt ngập trong bể điều nhiệt đẳng nhiệt.',
      '👣 <b>Bước 1/4:</b> Vì hai khí hiếm – trơ không phản ứng hóa học và nhiệt độ tuyệt đối <code>T</code> giữ không đổi, tổng tích số <code>P·V = n·R·T</code> của toàn hệ được bảo toàn.',
      '🔎 <b>Bước 2/4:</b> Cộng lượng <code>P·V</code> tích trữ trong hai bình trước khi mở khóa: <code>P₁V₁ + P₂V₂ = 4.0 × 3.0 + 1.6 × 5.0 = 12.0 + 8.0 = 20.0 L·atm</code>.',
      '📐 <b>Bước 3/4:</b> Khi mở thông khóa <code>K</code>, hai khí khuếch tán đan xen choán đầy toàn bộ thể tích thông nhau <code>V<sub>tổng</sub> = 3.0 + 5.0 = 8.0 L</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Áp kế tổng ở trạng thái cân bằng đẳng nhiệt chỉ chính xác <b>P = 20.0 ÷ 8.0 = 2.50 atm</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['108-4'] = (el) => mount108(el, {
    mode: 'two_bulbs',
    stagePreset: [20, 40, 60, 80, 100],
    slider: { label: 'Kéo tiến độ khuếch tán qua khóa K (%):', min: 0, max: 100, step: 20, init: 20, win: 100 },
    st1Text: 'Đẳng nhiệt T = const ⇒ Bảo toàn tổng P·V',
    st2Text: 'P(A)·V(A) + P(B)·V(B) = 12.0 + 8.0 = 20.0 L·atm',
    st3Text: 'Thể tích chung hệ: V = 3.0 + 5.0 = 8.0 L',
    winBadge: 'Áp suất tổng P(sau) = 20.0 ÷ 8.0 = 2.50 atm',
    finalReadout: 'Áp suất riêng phần <code>P(N₂) = 1.50 atm</code> + <code>P(Ar) = 1.00 atm</code> → <code>P<sub>sau</sub> = 2.50 atm</code>.',
    banners: [
      'Bước 0: Kéo tiến độ khuếch tán quan sát hai cột áp suất hội tụ',
      'Bước 1: Bảo toàn tổng số mol khí n = n(N₂) + n(Ar) ở cùng nhiệt độ T',
      'Bước 2: Cộng tích số P·V hai bình = 12.0 + 8.0 = 20.0 L·atm',
      'Bước 3: Chia cho tổng thể tích bình thông nhau V = 8.0 L',
      'Bước 4: Chốt áp suất cân bằng P(sau) = 2.50 atm'
    ]
  });

  // --- TOPIC 207 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_207_beer = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Chùm sáng đơn sắc lục <code>λ = 525 nm</code> chiếu qua cuvette <code>l = 1.00 cm</code> chứa dung dịch tím <code>KMnO₄</code> đồng bộ với đồ thị đường chuẩn <code>A(c)</code>.',
    '👣 <b>Bước 1/4:</b> Dung dịch chuẩn <code>c₀ = 200 μM</code> cho độ hấp thụ <code>A₀ = 0.480</code>, xác lập đường chuẩn tuyến tính đi qua gốc tọa độ <code>(0, 0)</code>.',
    '🔎 <b>Bước 2/4:</b> Theo định luật Beer–Lambert <code>A = ε · l · c</code> (giữ cố định <code>λ</code> và <code>l = 1.00 cm</code>), độ hấp thụ quang tỉ lệ thuận bậc nhất với nồng độ mol.',
    '📊 <b>Bước 3/4:</b> Gióng ngang giá trị đo của mẫu <code>Aₓ = 0.360</code> cắt đường chuẩn rồi hạ vuông góc xuống trục nồng độ: <code>cₓ ÷ 200 = 0.360 ÷ 0.480 = 0.75</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nồng độ dung dịch <code>KMnO₄</code> chưa biết xác định từ đường chuẩn bằng <b>cₓ = 200 × 0.75 = 150 μM</b>!'
  ];
  window.VIZ_REGISTRY.chem_207_beer = (el) => mount207(el, {
    mode: 'beer_cal',
    stagePreset: [80, 110, 130, 170, 150],
    slider: { label: 'Kéo nồng độ KMnO₄ thử trong cuvette c (μM):', min: 40, max: 240, step: 10, init: 80, win: 150 },
    st1Text: 'Mẫu chuẩn: c₀ = 200 μM cho A₀ = 0.480',
    st2Text: 'Cùng cuvette 1.00 cm ⇒ A tỉ lệ thuận với c',
    st3Text: 'cₓ ÷ 200 = Aₓ ÷ A₀ = 0.360 ÷ 0.480 = 3 ÷ 4',
    winBadge: 'Nồng độ mẫu đo: cₓ = 150 μM (ε = 2400)',
    finalReadout: 'Tại <code>cₓ = 150 μM</code>, độ hấp thụ khớp chính xác <code>Aₓ = 0.360</code> trên đường chuẩn Beer–Lambert.',
    banners: [
      'Bước 0: Kéo nồng độ KMnO₄ đưa điểm đo xanh khớp vạch Aₓ = 0.360',
      'Bước 1: Đánh dấu điểm chuẩn (200 μM, A₀ = 0.480) trên đồ thị',
      'Bước 2: Áp dụng tính tuyến tính A = ε·l·c trong cùng cuvette 1.00 cm',
      'Bước 3: Lập tỉ số Aₓ ÷ A₀ = 0.360 ÷ 0.480 = 0.75',
      'Bước 4: Chốt nồng độ mẫu KMnO₄ cₓ = 150 μM'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['207-2'] = {
    title: 'Bẫy Phi Tuyến Độ Truyền Qua T% Khi Tăng Bề Dày Cuvette Từ 1.00 cm Lên 3.00 cm',
    guide: 'Kéo thanh trượt tăng bề dày quang trình cuvette <code>l (cm)</code> để quan sát sự tăng tuyến tính của độ hấp thụ <code>A</code> và sự suy giảm hàm mũ cơ số mười của độ truyền qua <code>T%</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát cường độ chùm sáng truyền qua dung dịch phức <code>Cu²⁺</code> khi thay đổi bề dày cuvette <code>l</code> (biết ở <code>1.00 cm</code> thì <code>T₁ = 50.0%</code>).',
      '👣 <b>Bước 1/4:</b> Tránh bẫy cộng tuyến tính vào <code>T%</code>: đại lượng tỉ lệ thuận với <code>l</code> là độ hấp thụ <code>A = −log₁₀(T) = ε·l·c</code>!',
      '🔎 <b>Bước 2/4:</b> Khi tăng bề dày từ <code>1.00 cm</code> lên <code>3.00 cm</code> (gấp <code>3</code> lần), độ hấp thụ tăng gấp ba: <code>A₂ = 3 × A₁</code>.',
      '📐 <b>Bước 3/4:</b> Quy đổi ngược logarit: <code>−log₁₀(T₂) = 3 × [−log₁₀(T₁)] ⇔ T₂ = (T₁)³</code> (mỗi lớp <code>1 cm</code> chặn một nửa tia sáng còn lại!).',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Độ truyền qua ở cuvette <code>3.00 cm</code> là <b>(0.500)³ = 0.125 = 12.5%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['207-2'] = (el) => mount207(el, {
    mode: 'transmittance',
    stagePreset: [1.5, 1.0, 2.0, 2.5, 3.0],
    slider: { label: 'Kéo bề dày quang học cuvette l (cm):', min: 0.5, max: 4.0, step: 0.5, init: 1.5, win: 3.0 },
    st1Text: 'Chỉ độ hấp thụ A = −lg(T) mới tỉ lệ thuận với l',
    st2Text: 'Bề dày l₂ = 3·l₁ ⇒ Độ hấp thụ A₂ = 3·A₁',
    st3Text: 'Hàm mũ truyền qua: T₂ = (T₁)³ = (0.500)³',
    winBadge: 'Ở l₂ = 3.00 cm: T₂ = 0.500³ = 12.5%',
    finalReadout: 'Qua <code>3</code> lớp dày <code>1.00 cm</code> nối tiếp: <code>100% → 50.0% → 25.0% → 12.5%</code>.',
    banners: [
      'Bước 0: Thay đổi bề dày cuvette l quan sát đường cong suy giảm mũ T(l)',
      'Bước 1: Xác lập quan hệ logarit A = −log₁₀(T) = ε·l·c',
      'Bước 2: Nhân ba độ hấp thụ A₂ = 3·A₁ khi l tăng từ 1.00 lên 3.00 cm',
      'Bước 3: Suy ra quy luật nhân lũy thừa T₂ = (T₁)³',
      'Bước 4: Chốt độ truyền qua T₂ = 12.5%'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['207-3'] = {
    title: 'Định Lượng Phần Trăm Mangan Trong Mẫu Thép Qua Pha Loãng Nối Tiếp & UV–Vis',
    guide: 'Kéo thanh trượt thử hàm lượng phần trăm mangan trong mẫu thép hợp kim để theo dõi chuỗi pha loãng định mức nối tiếp và tín hiệu hấp thụ quang ở bước sóng <code>525 nm</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hòa tan <code>0.550 g</code> thép, oxi hóa mangan thành <code>MnO₄⁻</code> định mức <code>250.0 mL</code>, rồi hút <code>25.0 mL</code> pha thành <code>100.0 mL</code> đem đo quang ở <code>525 nm</code>.',
      '👣 <b>Bước 1/4:</b> Từ <code>A = 0.240</code> với <code>ε = 2400 L·mol⁻¹·cm⁻¹</code> và <code>l = 1.00 cm</code>, nồng độ bình đo là <code>c₂ = 0.240 ÷ 2400 = 1.00 × 10⁻⁴ M</code>.',
      '🔎 <b>Bước 2/4:</b> Khôi phục hệ số pha loãng <code>100.0 ÷ 25.0 = 4</code> lần ⇒ nồng độ bình gốc <code>250.0 mL</code> là <code>c₁ = 4.00 × 10⁻⁴ M</code>.',
      '⚗️ <b>Bước 3/4:</b> Tổng số mol mangan trong mẫu thép: <code>n(Mn) = 0.250 L × 4.00 × 10⁻⁴ M = 1.00 × 10⁻⁴ mol ⇒ m(Mn) = 0.00550 g</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phần trăm khối lượng mangan trong thép bằng <b>0.00550 ÷ 0.550 × 100% = 1.00%</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['207-3'] = (el) => mount207(el, {
    mode: 'steel_mn',
    stagePreset: [0.60, 0.80, 1.20, 1.40, 1.00],
    slider: { label: 'Kéo thử phần trăm Mn trong 0.550 g thép (%):', min: 0.40, max: 1.60, step: 0.20, init: 0.60, win: 1.00 },
    st1Text: 'Bình 2: c₂ = 0.240 ÷ 2400 = 0.100 mmol/L',
    st2Text: 'Pha loãng 4 lần (25→100 mL) ⇒ c₁ = 0.400 mM',
    st3Text: 'Trong 250 mL: 0.100 mmol Mn ⇒ m = 5.50 mg',
    winBadge: 'Hàm lượng Mn: 5.50 mg ÷ 550 mg = 1.00%',
    finalReadout: 'Với <code>n(Mn) = 1.00 × 10⁻⁴ mol (5.50 mg)</code> trong <code>550 mg</code> thép, hàm lượng là <code>1.00%</code>.',
    banners: [
      'Bước 0: Kéo thử %Mn trong mẫu thép để khớp vạch đo A = 0.240',
      'Bước 1: Tính nồng độ Bình đo c₂ = A ÷ (ε·l) = 1.00 × 10⁻⁴ M',
      'Bước 2: Nhân hệ số pha loãng 4 lần tìm nồng độ Bình gốc c₁',
      'Bước 3: Nhân thể tích 0.250 L và M(Mn) = 55.0 tìm m(Mn) = 0.00550 g',
      'Bước 4: Chốt phần trăm khối lượng %Mn = 1.00%'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['207-4'] = {
    title: 'Giải Hệ Phương Trình Quang Phổ Hấp Thụ Hai Cấu Tử (X, Y) Tại 420 nm & 560 nm',
    guide: 'Kéo thanh trượt thay đổi nồng độ cấu tử <code>X</code> trong cuvette hỗn hợp hai phẩm màu để quan sát tổng độ hấp thụ cộng tính Beer–Lambert tại hai bước sóng <code>420 nm</code> và <code>560 nm</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Máy quang phổ quét cuvette <code>l = 1.00 cm</code> chứa hỗn hợp hai phẩm màu độc lập <code>(X, Y)</code> tại hai cực đại <code>420 nm (A = 0.950)</code> và <code>560 nm (A = 0.550)</code>.',
      '👣 <b>Bước 1/4:</b> Áp dụng tính cộng tính độ hấp thụ Beer–Lambert tại bước sóng <code>420 nm</code>: <code>4.00 · c(X) + 1.00 · c(Y) = 0.950</code> (phương trình 1, tính theo <code>mM</code>).',
      '🔎 <b>Bước 2/4:</b> Thiết lập tiếp phương trình cộng tính quang phổ thứ hai tại bước sóng <code>560 nm</code>: <code>0.50 · c(X) + 3.00 · c(Y) = 0.550</code> (phương trình 2).',
      '📐 <b>Bước 3/4:</b> Khử ẩn <code>c(Y)</code> bằng tổ hợp tuyến tính <code>3 × (1) − (2)</code>: <code>(12.00 − 0.50) · c(X) = 2.850 − 0.550 ⇒ 11.50 · c(X) = 2.300</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Giải hệ phương trình trắc quang hai bước sóng thu được nồng độ cấu tử <code>X</code> bằng <b>2.300 ÷ 11.50 = 0.20 mM</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['207-4'] = (el) => mount207(el, {
    mode: 'dual_wave',
    stagePreset: [0.12, 0.16, 0.24, 0.28, 0.20],
    slider: { label: 'Kéo thử nồng độ chất X trong hỗn hợp (mM):', min: 0.08, max: 0.32, step: 0.04, init: 0.12, win: 0.20 },
    st1Text: 'Tại 420 nm: 4.00·c(X) + 1.00·c(Y) = 0.950',
    st2Text: 'Tại 560 nm: 0.50·c(X) + 3.00·c(Y) = 0.550',
    st3Text: 'Khử c(Y): 11.50·c(X) = 3×0.950 − 0.550 = 2.300',
    winBadge: 'Nồng độ chất X: c(X) = 0.20 mM (Y: 0.15 mM)',
    finalReadout: 'Hỗn hợp gồm <code>c(X) = 0.20 mM</code> và <code>c(Y) = 0.15 mM</code> khớp đồng thời <code>A(420) = 0.950</code> và <code>A(560) = 0.550</code>.',
    banners: [
      'Bước 0: Kéo c(X) sao cho tổng hấp thụ tại 420 nm chạm đúng mốc 0.950',
      'Bước 1: Lập phương trình cộng tính Beer–Lambert thứ nhất ở 420 nm',
      'Bước 2: Lập phương trình cộng tính Beer–Lambert thứ hai ở 560 nm',
      'Bước 3: Nhân 3 phương trình đầu rồi trừ phương trình sau để khử c(Y)',
      'Bước 4: Chốt nồng độ chất X = 0.20 mM'
    ]
  });

  // --- TOPIC 208 ---
  window.VIZ_STAGE_CAPTIONS_EXT.chem_208_tga = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nung <code>14.60 g</code> tinh thể <code>CaC₂O₄·xH₂O</code> trên vi cân nhiệt <code>TGA</code> qua 3 thềm khối lượng <code>12.80 g → 10.00 g → 5.60 g</code>.',
    '👣 <b>Bước 1/4:</b> Từ bã rắn cuối <code>5.60 g CaO (M = 56.0)</code> suy ra số mol toàn chuỗi là <code>n = 5.60 ÷ 56.0 = 0.100 mol</code>!',
    '🔎 <b>Bước 2/4:</b> Nấc 1 tách nước mất <code>14.60 − 12.80 = 1.80 g H₂O (0.100 mol) ⇒ x = 0.100 ÷ 0.100 = 1</code>.',
    '🔥 <b>Bước 3/4:</b> Đối chiếu chéo Nấc 2 mất <code>2.80 g CO (0.100 mol)</code> và Nấc 3 mất <code>4.40 g CO₂ (0.100 mol)</code> khớp hoàn toàn!',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng mol tinh thể <code>CaC₂O₄·H₂O</code> bằng <b>14.60 ÷ 0.100 = 146 g/mol</b>!'
  ];
  window.VIZ_REGISTRY.chem_208_tga = (el) => mount208(el, {
    mode: 'tga_oxalate',
    stagePreset: [150, 300, 500, 700, 850],
    slider: { label: 'Kéo nhiệt độ lò phân tích TGA T (°C):', min: 50, max: 900, step: 50, init: 150, win: 850 },
    st1Text: 'Bã cuối 5.60 g CaO (M = 56) ⇒ n = 0.100 mol',
    st2Text: 'Nấc 1 mất 1.80 g H₂O (0.100 mol) ⇒ x = 1',
    st3Text: 'Nấc 2: −2.80 g CO · Nấc 3: −4.40 g CO₂',
    winBadge: 'M(CaC₂O₄·H₂O) = 14.60 ÷ 0.100 = 146 g/mol',
    finalReadout: 'Tinh thể là <code>CaC₂O₄·H₂O</code> (<code>0.100 mol</code> nặng <code>14.60 g</code>) có khối lượng mol <code>M = 146 g/mol</code>.',
    banners: [
      'Bước 0: Quét nhiệt độ lò TGA từ 50 °C tới 900 °C qua 3 nấc tách khí',
      'Bước 1: Tính số mol gốc n = 0.100 mol từ 5.60 g CaO ở thềm cuối',
      'Bước 2: Xác định x = 1 từ 1.80 g H₂O thoát ra ở nấc đầu tiên',
      'Bước 3: Kiểm chứng bảo toàn khối lượng qua nấc thoát CO và CO₂',
      'Bước 4: Chốt khối lượng mol phân tử M = 146 g/mol'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['208-2'] = {
    title: 'Tách Nước Phân Bậc Tinh Thể Phèn Xanh CuSO₄·5H₂O Trên Thềm TGA 115 °C',
    guide: 'Kéo thanh trượt thử số phân tử nước bền còn giữ lại <code>y</code> ở thềm đẳng nhiệt <code>115 °C</code> để đối chiếu với đường cong mất khối lượng trên vi cân nhiệt <code>TGA</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Giữ đẳng nhiệt <code>25.00 g</code> tinh thể <code>CuSO₄·5H₂O</code> (<code>M = 250.0 g/mol</code>) ở <code>115 °C</code> thấy khối lượng dừng ổn định tại thềm <code>17.80 g</code>.',
      '👣 <b>Bước 1/4:</b> Quy đổi lượng mẫu ban đầu: <code>n(CuSO₄·5H₂O) = 25.00 ÷ 250.0 = 0.100 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Khối lượng hơi nước đã thoát ra ở <code>115 °C</code> là <code>Δm = 25.00 − 17.80 = 7.20 g</code>.',
      '💧 <b>Bước 3/4:</b> Số mol nước đã tách là <code>7.20 ÷ 18.0 = 0.400 mol</code>, tức mỗi phân tử muối đã mất đúng <code>4</code> phân tử nước phối trí vòng ngoài.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Số phân tử nước bền gắn cầu hiđro với <code>SO₄²⁻</code> còn lại trong <code>CuSO₄·yH₂O</code> là <b>y = 5 − 4 = 1</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['208-2'] = (el) => mount208(el, {
    mode: 'tga_cuso4',
    stagePreset: [3, 4, 2, 0, 1],
    slider: { label: 'Thử chỉ số nước còn giữ lại y ở 115 °C:', min: 0, max: 4, step: 1, init: 3, win: 1 },
    st1Text: 'n(CuSO₄·5H₂O) = 25.00 ÷ 250.0 = 0.100 mol',
    st2Text: 'Hơi nước bay ra ở 115 °C: 25.00 − 17.80 = 7.20 g',
    st3Text: 'n(H₂O tách) = 0.400 mol (tách 4 phân tử)',
    winBadge: 'Còn lại CuSO₄·H₂O bền liên kết cầu H ⇒ y = 1',
    finalReadout: 'Ở <code>115 °C</code> tách <code>4 H₂O</code> phối trí, còn lại <code>0.100 mol CuSO₄·1H₂O (17.80 g)</code> → <code>y = 1</code>.',
    banners: [
      'Bước 0: Kéo thử chỉ số y để thềm khối lượng khớp mốc 17.80 g ở 115 °C',
      'Bước 1: Đổi 25.00 g phèn xanh (M = 250.0) thành 0.100 mol',
      'Bước 2: Tính độ hụt khối lượng Δm = 25.00 − 17.80 = 7.20 g H₂O',
      'Bước 3: Suy ra 4 phân tử H₂O phối trí vòng ngoài đã bay hơi',
      'Bước 4: Chốt giá trị nguyên y = 1'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['208-3'] = {
    title: 'Thí Nghiệm Núi Lửa Hóa Học (NH₄)₂Cr₂O₇ Đối Chiếu Với Muối Bay Hơi Hết NH₄NO₃',
    guide: 'Kéo thanh trượt tiến độ nhiệt phân ở <code>260 °C</code> để quan sát sự tương phản giữa muối <code>NH₄NO₃</code> bay hơi sạch và thí nghiệm núi lửa <code>(NH₄)₂Cr₂O₇</code> để lại tro lục <code>Cr₂O₃</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nhiệt phân song song ở <code>260 °C</code> muối trắng <code>A (NH₄NO₃)</code> và <code>12.60 g</code> muối da cam <code>B ((NH₄)₂Cr₂O₇, M = 252.0)</code>.',
      '👣 <b>Bước 1/4:</b> Muối <code>A</code> phân hủy thành <code>N₂O↑ + 2H₂O↑</code> không để lại cặn; muối <code>B</code> tự oxi hóa – khử nội phân tử tạo <code>N₂↑ + 4H₂O↑ + Cr₂O₃(r)</code>.',
      '🔎 <b>Bước 2/4:</b> Số mol amoni đicromat đem nhiệt phân là <code>n(B) = 12.60 ÷ 252.0 = 0.0500 mol</code>.',
      '🌋 <b>Bước 3/4:</b> Bảo toàn nguyên tố Crom (<code>2 Cr</code> trong mỗi phân tử): <code>n(Cr₂O₃) = n((NH₄)₂Cr₂O₇) = 0.0500 mol</code>.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng oxit lục thẫm <code>Cr₂O₃ (M = 152.0)</code> thu được bằng <b>0.0500 × 152.0 = 7.60 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['208-3'] = (el) => mount208(el, {
    mode: 'volcano',
    stagePreset: [20, 40, 60, 80, 100],
    slider: { label: 'Kéo tiến độ nhiệt phân ở 260 °C (%):', min: 0, max: 100, step: 20, init: 20, win: 100 },
    st1Text: 'A bay hơi sạch · B tự oxi hóa khử sinh Cr₂O₃ lục',
    st2Text: 'n((NH₄)₂Cr₂O₇) = 12.60 ÷ 252.0 = 0.0500 mol',
    st3Text: 'Bảo toàn nguyên tố Cr ⇒ n(Cr₂O₃) = 0.0500 mol',
    winBadge: 'Khối lượng Cr₂O₃ = 0.0500 × 152.0 = 7.60 g',
    finalReadout: 'Nhiệt phân hoàn toàn <code>0.0500 mol (NH₄)₂Cr₂O₇</code> để lại đúng <code>0.0500 × 152.0 = 7.60 g Cr₂O₃</code>.',
    banners: [
      'Bước 0: Kéo tiến độ nhiệt phân quan sát muối cam B biến thành oxit lục',
      'Bước 1: Viết phương trình tự oxi hóa – khử (NH₄)₂Cr₂O₇ → Cr₂O₃ + N₂ + 4H₂O',
      'Bước 2: Đổi 12.60 g muối B (M = 252.0) thành 0.0500 mol',
      'Bước 3: Bảo toàn Cr suy ra n(Cr₂O₃) = 0.0500 mol',
      'Bước 4: Nhân M(Cr₂O₃) = 152.0 chốt khối lượng rắn = 7.60 g'
    ]
  });

  window.VARIANT_STAGE_CAPTIONS['208-4'] = {
    title: 'Giản Đồ TGA Hai Thềm Tách Khí CO₂ Của Mẫu Khoáng Dolomit (MgCO₃ + CaCO₃)',
    guide: 'Kéo thanh trượt quét nhiệt độ lò nung <code>TGA</code> từ <code>200 °C</code> lên <code>900 °C</code> để quan sát rõ hai thềm phân hủy tách biệt của <code>MgCO₃ (550 °C)</code> và <code>CaCO₃ (900 °C)</code>.',
    caps: [
      '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Nung <code>18.40 g</code> mẫu khoáng <code>(MgCO₃, CaCO₃)</code> tới thềm thứ nhất <code>550 °C</code> (chỉ <code>MgCO₃</code> phân hủy) thấy còn <code>14.00 g</code> rắn.',
      '👣 <b>Bước 1/4:</b> Độ giảm ở <code>550 °C</code> là <code>18.40 − 14.00 = 4.40 g CO₂ (0.100 mol) ⇒ n(MgCO₃) = 0.100 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Khối lượng <code>MgCO₃</code> là <code>0.100 × 84.0 = 8.40 g</code> ⇒ phần <code>CaCO₃</code> trong mẫu đầu là <code>18.40 − 8.40 = 10.00 g (0.100 mol)</code>!',
      '🔥 <b>Bước 3/4:</b> Nâng tiếp lên <code>900 °C</code>, <code>0.100 mol CaCO₃</code> phân hủy hoàn toàn thoát thêm <code>0.100 × 44.0 = 4.40 g CO₂</code> nữa.',
      '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng hỗn hợp oxit <code>(MgO + CaO)</code> cuối cùng bằng <b>14.00 − 4.40 = 9.60 g</b>!'
    ]
  };
  window.VARIANT_VIZ_REGISTRY['208-4'] = (el) => mount208(el, {
    mode: 'tga_dolomite',
    stagePreset: [450, 550, 650, 750, 900],
    slider: { label: 'Kéo nhiệt độ nung mẫu khoáng T (°C):', min: 200, max: 900, step: 50, init: 450, win: 900 },
    st1Text: 'Ở 550 °C mất 4.40 g CO₂ ⇒ 0.100 mol MgCO₃',
    st2Text: '8.40 g MgCO₃ ⇒ Còn 10.00 g CaCO₃ (0.100 mol)',
    st3Text: 'Ở 900 °C: 0.100 mol CaCO₃ mất thêm 4.40 g CO₂',
    winBadge: 'Bã rắn (MgO + CaO): 14.00 − 4.40 = 9.60 g',
    finalReadout: 'Hỗn hợp oxit cuối cùng gồm <code>4.00 g MgO + 5.60 g CaO = 9.60 g</code>.',
    banners: [
      'Bước 0: Kéo nhiệt độ lò qua mốc 550 °C lên 900 °C để ghi thềm TGA thứ hai',
      'Bước 1: Từ độ hụt 4.40 g CO₂ ở 550 °C suy ra 0.100 mol MgCO₃ (8.40 g)',
      'Bước 2: Trừ khối lượng đầu được 10.00 g CaCO₃ = 0.100 mol',
      'Bước 3: Tính lượng CO₂ thoát thêm ở 900 °C bằng 4.40 g',
      'Bước 4: Chốt khối lượng (MgO + CaO) cuối cùng = 9.60 g'
    ]
  });

})();
