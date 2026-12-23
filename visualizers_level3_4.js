/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — VIRTUAL LABS CẤP ĐỘ 3 & 4 (301..308 & 401..408)
   16 Primary 5-Stage SVG Labs + 48 Variant 5-Stage SVG Labs = 64 Interactive Labs
   Strict Anti-Spoiler Stage 0 • Zero-CDN SVG • Dual-Theme High Contrast
   ========================================================================== */

(function () {
  window.VIZ_REGISTRY = window.VIZ_REGISTRY || {};
  window.VIZ_STAGE_CAPTIONS_EXT = window.VIZ_STAGE_CAPTIONS_EXT || {};
  window.VARIANT_VIZ_REGISTRY = window.VARIANT_VIZ_REGISTRY || {};
  window.VARIANT_STAGE_CAPTIONS = window.VARIANT_STAGE_CAPTIONS || {};

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function mountShell(mountEl, sliderLabel, min, max, step, initVal, unitStr, extraBtnsHtml) {
    mountEl.innerHTML = `
      <div class="viz-svg-wrap">
        <svg viewBox="0 0 520 276" class="viz-svg" role="img" aria-label="Mô hình thí nghiệm Hóa học ảo"></svg>
      </div>
      <div class="viz-controls">
        <div class="ctrl-row">
          <span>${sliderLabel}: <b class="readout-mono" data-role="val">${initVal}${unitStr ? ' ' + unitStr : ''}</b></span>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">${extraBtnsHtml || ''}</div>
        </div>
        <input type="range" class="ctrl-slider" min="${min}" max="${max}" step="${step}" value="${initVal}" />
      </div>
      <div class="readout-box" data-role="readout"></div>
    `;
    return {
      svg: mountEl.querySelector('svg'),
      slider: mountEl.querySelector('input.ctrl-slider'),
      valEl: mountEl.querySelector('[data-role="val"]'),
      readout: mountEl.querySelector('[data-role="readout"]')
    };
  }

  const SUP_CHAR_MAP = {
    '-': '⁻', '+': '⁺', '0': '⁰', '1': '¹', '2': '²', '3': '³',
    '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '.': '·'
  };
  function fmtSup(s) {
    return String(s).split('').map(ch => SUP_CHAR_MAP[ch] || ch).join('');
  }

  function drawSolidWedge(x1, y1, x2, y2, halfW, col) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const p1 = `${x1.toFixed(1)},${y1.toFixed(1)}`;
    const p2 = `${(x2 + nx * halfW).toFixed(1)},${(y2 + ny * halfW).toFixed(1)}`;
    const p3 = `${(x2 - nx * halfW).toFixed(1)},${(y2 - ny * halfW).toFixed(1)}`;
    return `<polygon points="${p1} ${p2} ${p3}" fill="${col}"/>`;
  }

  function drawHashedWedge(x1, y1, x2, y2, halfW, col, nBars) {
    const n = nBars || 5;
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    let out = '';
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      const cx = x1 + dx * t, cy = y1 + dy * t;
      const hw = halfW * (0.22 + 0.78 * t);
      out += `<line x1="${(cx - nx * hw).toFixed(1)}" y1="${(cy - ny * hw).toFixed(1)}" x2="${(cx + nx * hw).toFixed(1)}" y2="${(cy + ny * hw).toFixed(1)}" stroke="${col}" stroke-width="1.45" stroke-linecap="round"/>`;
    }
    return out;
  }

  function topBanner(kicker, rightStatus, badgeColor) {
    const col = badgeColor || '#0284c7';
    const rFs = 9.3;
    const availW = 496 - 22 - rightStatus.length * rFs * 0.61 - 18;
    const kFs = clamp(availW / Math.max(1, kicker.length * 0.59), 9.0, 10.1).toFixed(2);
    return `
      <rect x="14" y="10" width="492" height="24" rx="6" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1"/>
      <text x="22" y="25.5" font-size="${kFs}" font-weight="800" fill="var(--fg)">${kicker}</text>
      <text x="496" y="25.5" text-anchor="end" font-size="${rFs}" font-weight="800" fill="${col}">${rightStatus}</text>
    `;
  }

  function bottomStage4Badge(textStr) {
    const fs = clamp(470 / Math.max(1, (textStr.length + 3) * 0.57), 9.0, 10.2).toFixed(2);
    return `
      <rect x="14" y="244" width="492" height="23" rx="6" fill="rgba(16,185,129,0.14)" stroke="#059669" stroke-width="1.4"/>
      <text x="260" y="259.5" text-anchor="middle" font-size="${fs}" font-weight="900" fill="#059669">🎯 ${textStr}</text>
    `;
  }

  function bottomHintStrip(textStr, col) {
    const c = col || '#0284c7';
    const fs = clamp(472 / Math.max(1, textStr.length * 0.56), 9.0, 10.0).toFixed(2);
    return `
      <rect x="14" y="244" width="492" height="23" rx="6" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1"/>
      <text x="260" y="259.5" text-anchor="middle" font-size="${fs}" font-weight="750" fill="${c}">${textStr}</text>
    `;
  }

  /* ========================================================================
     ENGINE 301: Ô MẠNG TINH THỂ 2.5D (FCC / BCC / KIM CƯƠNG) & HÌNH HỌC VSEPR
     ======================================================================== */
  function projectIso(nx, ny, nz, yawDeg, cx, cy, scale) {
    const rad = (yawDeg * Math.PI) / 180;
    const x0 = nx - 0.5, y0 = ny - 0.5, z0 = nz - 0.5;
    const xr = x0 * Math.cos(rad) - z0 * Math.sin(rad);
    const zr = x0 * Math.sin(rad) + z0 * Math.cos(rad);
    const pitch = 0.42;
    const sx = cx + xr * scale;
    const sy = cy - y0 * scale + zr * scale * pitch;
    return { x: sx, y: sy, depth: zr + y0 * 0.2 };
  }

  function createCrystalLab(cfg) {
    return function (mountEl) {
      let stage = 0;
      let yaw = 28;
      const ui = mountShell(mountEl, 'Góc xoay quan sát 3D φ', -45, 75, 1, yaw, '°');

      function render() {
        ui.valEl.textContent = yaw + '°';
        const cx = 145, cy = 142, sc = 96;
        const corners = [
          [0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0],
          [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]
        ];
        const edges = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [0, 4], [1, 5], [2, 6], [3, 7]
        ];
        const pCorners = corners.map(c => projectIso(c[0], c[1], c[2], yaw, cx, cy, sc));

        let edgesSvg = edges.map(([i, j]) => {
          const A = pCorners[i], B = pCorners[j];
          const back = (A.depth + B.depth) < -0.35;
          return `<line x1="${A.x.toFixed(1)}" y1="${A.y.toFixed(1)}" x2="${B.x.toFixed(1)}" y2="${B.y.toFixed(1)}" stroke="var(--muted)" stroke-width="${back ? '1.1' : '1.6'}" stroke-dasharray="${back ? '3,3' : 'none'}" opacity="${back ? '0.55' : '0.85'}"/>`;
        }).join('');

        const atoms = corners.map(c => ({ pos: c, role: 'corner', r: 10.5, col: '#0284c7' }));
        if (cfg.lattice === 'FCC' || cfg.lattice === 'DIAMOND') {
          const faces = [[0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5]];
          faces.forEach(f => atoms.push({ pos: f, role: 'face', r: 12.5, col: '#0d9488' }));
        }
        if (cfg.lattice === 'BCC') {
          atoms.push({ pos: [0.5, 0.5, 0.5], role: 'body', r: 14.5, col: '#d97706' });
        }
        if (cfg.lattice === 'DIAMOND') {
          const tets = [[0.25, 0.25, 0.25], [0.75, 0.75, 0.25], [0.75, 0.25, 0.75], [0.25, 0.75, 0.75]];
          tets.forEach(t => atoms.push({ pos: t, role: 'tet', r: 11.5, col: '#7c3aed' }));
        }

        let diagLineSvg = '';
        if (stage >= 2) {
          let A = pCorners[0], B = pCorners[6];
          if (cfg.lattice === 'FCC') {
            A = projectIso(0, 0, 1, yaw, cx, cy, sc);
            B = projectIso(1, 1, 1, yaw, cx, cy, sc);
          } else if (cfg.lattice === 'DIAMOND') {
            A = pCorners[0];
            B = projectIso(0.25, 0.25, 0.25, yaw, cx, cy, sc);
          }
          diagLineSvg = `<line x1="${A.x.toFixed(1)}" y1="${A.y.toFixed(1)}" x2="${B.x.toFixed(1)}" y2="${B.y.toFixed(1)}" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="5,3"/>`;
        }

        const sortedAtoms = atoms.map(a => {
          const pr = projectIso(a.pos[0], a.pos[1], a.pos[2], yaw, cx, cy, sc);
          return Object.assign({}, a, pr);
        }).sort((u, v) => u.depth - v.depth);

        const atomsSvg = sortedAtoms.map(a => {
          const hi = (stage >= 1 && a.role !== 'corner') ? 'stroke="#ffffff" stroke-width="1.8"' : 'stroke="var(--card)" stroke-width="1.2"';
          return `<circle cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="${a.r}" fill="${a.col}" fill-opacity="0.92" ${hi}/>`;
        }).join('');

        // Right analytical slice & panel (x = 274..504)
        let rightSvg = `
          <rect x="272" y="42" width="234" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.2"/>
          <text x="286" y="62" font-size="11" font-weight="900" fill="var(--fg)">${cfg.panelTitle}</text>
          <text x="286" y="81" font-size="10" font-weight="700" fill="var(--muted)">• Đỉnh lập phương: 8 nút (${cfg.sym})</text>
          <text x="286" y="98" font-size="10" font-weight="700" fill="#0d9488">• ${cfg.innerNodesText}</text>
        `;

        if (stage === 0) {
          rightSvg += `
            <rect x="280" y="114" width="218" height="106" rx="8" fill="var(--card)" stroke="var(--border)" stroke-width="1"/>
            <text x="389" y="142" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0284c7">Trạng thái khảo sát ban đầu</text>
            <text x="389" y="163" text-anchor="middle" font-size="9.6" fill="var(--fg)">${cfg.givenLine1}</text>
            <text x="389" y="182" text-anchor="middle" font-size="9.6" fill="var(--fg)">${cfg.givenLine2}</text>
            <text x="389" y="203" text-anchor="middle" font-size="9.4" font-weight="750" fill="#d97706">Hãy tự đếm Z và trục tiếp xúc!</text>
          `;
        } else if (stage === 1) {
          rightSvg += `
            <rect x="280" y="114" width="218" height="106" rx="8" fill="var(--card)" stroke="#0284c7" stroke-width="1.2"/>
            <text x="389" y="136" text-anchor="middle" font-size="10.2" font-weight="850" fill="#0284c7">Bước 1: Đếm số nguyên tử Z / ô</text>
            <text x="389" y="160" text-anchor="middle" font-size="10.0" font-weight="800" fill="var(--fg)">${cfg.zFormula}</text>
            <text x="389" y="184" text-anchor="middle" font-size="10.3" font-weight="900" fill="#059669">⇒ Z = ${cfg.Z} nguyên tử / ô cơ sở</text>
            <text x="389" y="205" text-anchor="middle" font-size="9.3" fill="var(--muted)">Phần cầu nằm trọn trong 6 mặt biên</text>
          `;
        } else if (stage === 2) {
          rightSvg += `
            <rect x="280" y="114" width="218" height="106" rx="8" fill="var(--card)" stroke="#dc2626" stroke-width="1.2"/>
            <text x="389" y="136" text-anchor="middle" font-size="10.2" font-weight="850" fill="#dc2626">Bước 2: Lát cắt tiếp xúc cầu cứng</text>
            <circle cx="330" cy="172" r="14" fill="#0284c7" opacity="0.85"/>
            <circle cx="360" cy="172" r="16" fill="#d97706" opacity="0.88"/>
            <circle cx="390" cy="172" r="14" fill="#0284c7" opacity="0.85"/>
            <line x1="316" y1="172" x2="404" y2="172" stroke="#dc2626" stroke-width="2"/>
            <text x="451" y="168" text-anchor="middle" font-size="10.0" font-weight="900" fill="#dc2626">${cfg.touchEq}</text>
            <text x="389" y="207" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--fg)">${cfg.touchSub}</text>
          `;
        } else if (stage === 3) {
          rightSvg += `
            <rect x="280" y="114" width="218" height="106" rx="8" fill="var(--card)" stroke="#d97706" stroke-width="1.2"/>
            <text x="389" y="136" text-anchor="middle" font-size="10.2" font-weight="850" fill="#d97706">Bước 3: Thiết lập biểu thức định lượng</text>
            <text x="389" y="162" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--fg)">${cfg.step3Line1}</text>
            <text x="389" y="185" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0284c7">${cfg.step3Line2}</text>
            <text x="389" y="206" text-anchor="middle" font-size="9.3" fill="var(--muted)">Đồng nhất hệ đơn vị chuẩn trước khi chốt</text>
          `;
        } else {
          rightSvg += `
            <rect x="280" y="114" width="218" height="106" rx="8" fill="rgba(16,185,129,0.10)" stroke="#059669" stroke-width="1.5"/>
            <text x="389" y="138" text-anchor="middle" font-size="10.3" font-weight="900" fill="#059669">Bước 4: Kết quả tinh thể học chuẩn</text>
            <text x="389" y="167" text-anchor="middle" font-size="12.2" font-weight="900" fill="#059669">${cfg.ansBig}</text>
            <text x="389" y="191" text-anchor="middle" font-size="9.6" font-weight="750" fill="var(--fg)">${cfg.ansNote}</text>
            <text x="389" y="209" text-anchor="middle" font-size="9.3" fill="var(--muted)">Độ đặc khít mạng: ${cfg.packingStr}</text>
          `;
        }

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage], stage === 2 ? '#dc2626' : '#0284c7');

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4 • Góc φ = ' + yaw + '°')}
          <text x="145" y="54" text-anchor="middle" font-size="10.2" font-weight="850" fill="var(--fg)">Ô mạng cơ sở ${cfg.lattice} (${cfg.sym})</text>
          ${edgesSvg}
          ${diagLineSvg}
          ${atomsSvg}
          <text x="145" y="232" text-anchor="middle" font-size="9.6" font-weight="750" fill="var(--muted)">Cạnh ô mạng: a ${stage >= 2 ? '• ' + cfg.touchEq : ''}</text>
          ${rightSvg}
          ${foot}
        `;

        ui.readout.innerHTML = stage < 4
          ? `<b>Trạng thái ô mạng ${cfg.lattice}:</b> Góc xoay <code>φ = ${yaw}°</code> • ${cfg.readoutPre}`
          : `<b>Kết luận nghiệm thu:</b> <code>${cfg.ansBig}</code> (${cfg.ansNote}).`;
      }

      ui.slider.addEventListener('input', () => {
        yaw = parseInt(ui.slider.value, 10) || 0;
        render();
      });

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = clamp(st, 0, 4);
        yaw = [28, 36, 44, 22, 32][stage];
        ui.slider.value = String(yaw);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  // Variant 301-2: VSEPR Xenon molecules (XeF2, XeF4, XeO3)
  function createXeVseprLab(mountEl) {
    let stage = 0;
    let molIdx = 0; // 0: XeF2, 1: XeF4, 2: XeO3
    const btns = `
      <button type="button" class="btn-strip-action" data-mol="0">XeF₂</button>
      <button type="button" class="btn-strip-action" data-mol="1">XeF₄</button>
      <button type="button" class="btn-strip-action" data-mol="2">XeO₃</button>
    `;
    const ui = mountShell(mountEl, 'Chọn phân tử khảo sát (1→3)', 0, 2, 1, 0, '', btns);
    const molNames = ['XeF₂', 'XeF₄', 'XeO₃'];

    function drawMoleculeCard(idx, x0, active, st) {
      const cx = x0 + 78, cy = 136;
      const borderCol = active ? '#0284c7' : 'var(--border)';
      let geom = '';
      if (idx === 0) {
        // XeF2 linear vertical F-Xe-F + 3 equatorial lone pairs if st >= 1
        geom += `<line x1="${cx}" y1="${cy - 44}" x2="${cx}" y2="${cy + 44}" stroke="var(--fg)" stroke-width="2.6"/>`;
        geom += `<circle cx="${cx}" cy="${cy - 46}" r="11" fill="#059669"/><text x="${cx}" y="${cy - 42.5}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff">F</text>`;
        geom += `<circle cx="${cx}" cy="${cy + 46}" r="11" fill="#059669"/><text x="${cx}" y="${cy + 49.5}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff">F</text>`;
        if (st >= 1) {
          [[-38, -10], [38, -10], [0, 22]].forEach(([dx, dy]) => {
            geom += `<line x1="${cx}" y1="${cy}" x2="${cx + dx}" y2="${cy + dy}" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3,2"/>`;
            geom += `<ellipse cx="${cx + dx}" cy="${cy + dy}" rx="11" ry="7" fill="rgba(245,158,11,0.26)" stroke="#d97706" stroke-width="1.3"/>`;
            geom += `<text x="${cx + dx}" y="${cy + dy + 3}" text-anchor="middle" font-size="9" font-weight="900" fill="#d97706">:</text>`;
          });
        }
      } else if (idx === 1) {
        // XeF4 square planar + 2 axial lone pairs if st >= 2
        [[-36, -22], [36, -22], [-36, 22], [36, 22]].forEach(([dx, dy]) => {
          geom += `<line x1="${cx}" y1="${cy}" x2="${cx + dx}" y2="${cy + dy}" stroke="var(--fg)" stroke-width="2.2"/>`;
          geom += `<circle cx="${cx + dx}" cy="${cy + dy}" r="10" fill="#059669"/><text x="${cx + dx}" y="${cy + dy + 3.5}" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fff">F</text>`;
        });
        if (st >= 2) {
          [[0, -45], [0, 45]].forEach(([dx, dy]) => {
            geom += `<line x1="${cx}" y1="${cy}" x2="${cx + dx}" y2="${cy + dy}" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3,2"/>`;
            geom += `<ellipse cx="${cx + dx}" cy="${cy + dy}" rx="11" ry="7" fill="rgba(245,158,11,0.26)" stroke="#d97706" stroke-width="1.3"/>`;
            geom += `<text x="${cx + dx}" y="${cy + dy + 3}" text-anchor="middle" font-size="9" font-weight="900" fill="#d97706">:</text>`;
          });
        }
      } else {
        // XeO3 trigonal pyramidal + 1 top lone pair if st >= 3
        [[-36, 30], [36, 30], [0, 44]].forEach(([dx, dy]) => {
          geom += `<line x1="${cx - 2}" y1="${cy}" x2="${cx + dx - 2}" y2="${cy + dy}" stroke="#dc2626" stroke-width="1.8"/>`;
          geom += `<line x1="${cx + 2}" y1="${cy}" x2="${cx + dx + 2}" y2="${cy + dy}" stroke="#dc2626" stroke-width="1.8"/>`;
          geom += `<circle cx="${cx + dx}" cy="${cy + dy}" r="10" fill="#dc2626"/><text x="${cx + dx}" y="${cy + dy + 3.5}" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fff">O</text>`;
        });
        if (st >= 3) {
          geom += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 44}" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3,2"/>`;
          geom += `<ellipse cx="${cx}" cy="${cy - 45}" rx="12" ry="8" fill="rgba(245,158,11,0.26)" stroke="#d97706" stroke-width="1.4"/>`;
          geom += `<text x="${cx}" y="${cy - 42}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#d97706">:</text>`;
        }
      }
      geom += `<circle cx="${cx}" cy="${cy}" r="14" fill="#0284c7" stroke="#fff" stroke-width="1.5"/>`;
      geom += `<text x="${cx}" y="${cy + 3.8}" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">Xe</text>`;

      const eLabel = (idx === 0 && st >= 1) ? 'E₁ = 3 cặp (AX₂E₃)'
        : (idx === 1 && st >= 2) ? 'E₂ = 2 cặp (AX₄E₂)'
        : (idx === 2 && st >= 3) ? 'E₃ = 1 cặp (AX₃E₁)'
        : ['E₁ = ? cặp', 'E₂ = ? cặp', 'E₃ = ? cặp'][idx];

      return `
        <rect x="${x0}" y="42" width="156" height="194" rx="10" fill="var(--card-alt)" stroke="${borderCol}" stroke-width="${active ? '2' : '1.1'}"/>
        <text x="${cx}" y="60" text-anchor="middle" font-size="11" font-weight="900" fill="var(--fg)">${molNames[idx]}</text>
        ${geom}
        <text x="${cx}" y="222" text-anchor="middle" font-size="9.6" font-weight="800" fill="${eLabel.includes('?') ? 'var(--muted)' : '#d97706'}">${eLabel}</text>
      `;
    }

    function render() {
      ui.valEl.textContent = molNames[molIdx];
      const cards = [0, 1, 2].map(i => drawMoleculeCard(i, 14 + i * 168, i === molIdx, stage)).join('');
      const strips = [
        'Khảo sát 8 electron hóa trị của Xe khi tạo liên kết đơn Xe–F và liên kết đôi với O',
        'Phân tử XeF₂: dùng 2e liên kết, còn 6e tự do ⇒ E₁ = 3 cặp ở mặt phẳng xích đạo (thẳng 180°)',
        'Phân tử XeF₄: dùng 4e liên kết, còn 4e tự do ⇒ E₂ = 2 cặp ở hai đỉnh đối diện (vuông phẳng)',
        'Phân tử XeO₃: dùng 6e cho 3 nối đôi, còn 2e tự do ⇒ E₃ = 1 cặp ở đỉnh chóp tam giác'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('E₁ = 3, E₂ = 2, E₃ = 1 ⇒ Mã cấu trúc S = 100·E₁ + 10·E₂ + E₃ = 321')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Mô hình lực đẩy cặp electron vỏ hóa trị VSEPR của Xenon (8 e hóa trị)', 'Đang chọn: ' + molNames[molIdx])}
        ${cards}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Phân tích ${molNames[molIdx]}:</b> Nguyên tử <code>Xe</code> có <code>8</code> electron hóa trị; mỗi liên kết đơn <code>Xe–F</code> dùng <code>1e</code>, mỗi nối đôi với <code>O</code> dùng <code>2e</code>.`
        : `<b>Hoàn tất giải mã VSEPR:</b> <code>XeF₂ (E₁=3)</code> • <code>XeF₄ (E₂=2)</code> • <code>XeO₃ (E₃=1)</code> ⇒ <code>S = 321</code>.`;
    }

    ui.slider.addEventListener('input', () => {
      molIdx = parseInt(ui.slider.value, 10) || 0;
      render();
    });
    mountEl.querySelectorAll('[data-mol]').forEach(b => {
      b.addEventListener('click', () => {
        molIdx = parseInt(b.getAttribute('data-mol'), 10) || 0;
        ui.slider.value = String(molIdx);
        render();
      });
    });

    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      molIdx = stage === 1 ? 0 : (stage === 2 ? 1 : (stage === 3 ? 2 : 0));
      ui.slider.value = String(molIdx);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  /* ========================================================================
     ENGINE 302: CÂN BẢO TOÀN ELECTRON & QUY ĐỔI NGUYÊN TỬ Fe–Cu–O–S
     ======================================================================== */
  function createRedoxBalanceLab(cfg) {
    return function (mountEl) {
      let stage = 0;
      let prog = 35; // 0..100% reaction progress
      const ui = mountShell(mountEl, 'Tiến độ hòa tan & trao đổi electron', 0, 100, 1, prog, '%');

      function render() {
        ui.valEl.textContent = prog + '%';
        const fracP = prog / 100;
        const barMaxW = 198;

        // Left Erlenmeyer reaction flask (x = 14..180)
        const solidH = Math.max(4, Math.round(20 * (1 - 0.82 * fracP)));
        const bubbles = [0, 1, 2, 3, 4].map(k => {
          const by = 186 - ((prog * 1.1 + k * 17) % 74);
          const bx = 74 + (k % 4) * 14;
          return `<circle cx="${bx}" cy="${by.toFixed(1)}" r="${k % 2 === 0 ? '3.3' : '2.5'}" fill="none" stroke="${cfg.gasColor}" stroke-width="1.35" opacity="${prog > 2 ? '0.9' : '0.35'}"/>`;
        }).join('');

        const flaskTitle = 'Bình: ' + cfg.acidLabel;
        const flaskTitleFs = clamp(148 / Math.max(1, flaskTitle.length * 0.59), 9.0, 10.1).toFixed(2);

        const flaskSvg = `
          <rect x="14" y="42" width="166" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="97" y="56" text-anchor="middle" font-size="${flaskTitleFs}" font-weight="850" fill="var(--fg)">${flaskTitle}</text>
          <ellipse cx="97" cy="96" rx="19" ry="3.2" fill="var(--card)" stroke="var(--fg)" stroke-width="1.6"/>
          <path d="M 78 96 L 78 116 L 44 196 Q 41 206 52 206 L 142 206 Q 153 206 150 196 L 116 116 L 116 96" fill="none" stroke="var(--fg)" stroke-width="1.9"/>
          <path d="M 56 164 Q 97 168 138 164 L 148 196 Q 150 203 141 203 L 53 203 Q 44 203 46 196 Z" fill="${cfg.solColor}" opacity="0.30"/>
          <line x1="126" y1="146" x2="133" y2="146" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="132" y1="162" x2="139" y2="162" stroke="var(--muted)" stroke-width="1.2"/>
          <line x1="138" y1="178" x2="145" y2="178" stroke="var(--muted)" stroke-width="1.2"/>
          <polygon points="62,202 74,${202 - solidH} 96,${203 - Math.round(solidH * 0.75)} 104,202" fill="#78350f" opacity="0.88"/>
          <polygon points="94,202 110,${202 - Math.round(solidH * 0.9)} 128,${203 - Math.round(solidH * 0.6)} 132,202" fill="#92400e" opacity="0.85"/>
          ${bubbles}
          <line x1="97" y1="94" x2="97" y2="82" stroke="${cfg.gasColor}" stroke-width="1.8"/>
          <polygon points="97,77 93.5,83 100.5,83" fill="${cfg.gasColor}"/>
          <text x="97" y="73" text-anchor="middle" font-size="9.3" font-weight="850" fill="${cfg.gasColor}">${cfg.gasLabel}</text>
          <text x="97" y="223" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--muted)">${cfg.solidLabel}</text>
        `;

        // Right electron conservation bars (x = 188..506)
        const giveBars = cfg.givers.map((g, idx) => {
          const y = 84 + idx * 24;
          const showVal = stage >= 1;
          const w = Math.round(barMaxW * (g.molE / cfg.totalE) * (stage === 0 ? 0.5 * fracP + 0.15 : 1));
          return `
            <text x="202" y="${y + 11}" font-size="9.5" font-weight="800" fill="var(--fg)">${g.label}</text>
            <rect x="292" y="${y}" width="${Math.max(8, w)}" height="14" rx="4" fill="${g.col}"/>
            <text x="496" y="${y + 11}" text-anchor="end" font-size="9.4" font-weight="800" fill="${g.col}">${showVal ? g.valTxt : '? mol e'}</text>
          `;
        }).join('');

        const takeStartY = 88 + cfg.givers.length * 24 + 14;
        const takeBars = cfg.takers.map((t, idx) => {
          const y = takeStartY + idx * 24;
          const unlocked = (idx === 0 && stage >= 2) || (idx >= 1 && stage >= 3);
          const w = unlocked ? Math.round(barMaxW * (t.molE / cfg.totalE)) : Math.round(45 * fracP + 12);
          return `
            <text x="202" y="${y + 11}" font-size="9.5" font-weight="800" fill="var(--fg)">${t.label}</text>
            <rect x="292" y="${y}" width="${Math.max(8, w)}" height="14" rx="4" fill="${unlocked ? t.col : 'var(--border-bright)'}"/>
            <text x="496" y="${y + 11}" text-anchor="end" font-size="9.4" font-weight="800" fill="${unlocked ? t.col : 'var(--muted)'}">${unlocked ? t.valTxt : 'Đang ẩn (?)'}</text>
          `;
        }).join('');

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Tiến độ: ' + prog + '% • Bước ' + stage + '/4')}
          ${flaskSvg}
          <rect x="188" y="42" width="318" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="202" y="61" font-size="10.3" font-weight="900" fill="#059669">⚡ Bảng Kiểm Toán Bảo Toàn Electron Toàn Trình</text>
          <text x="202" y="76" font-size="9.2" font-weight="800" fill="var(--muted)">NGUỒN NHƯỜNG ELECTRON:</text>
          ${giveBars}
          <line x1="200" y1="${takeStartY - 13}" x2="496" y2="${takeStartY - 13}" stroke="var(--border-bright)" stroke-dasharray="4,3"/>
          <text x="202" y="${takeStartY - 2}" font-size="9.2" font-weight="800" fill="var(--muted)">KÊNH NHẬN ELECTRON (∑nhận = ∑nhường):</text>
          ${takeBars}
          ${foot}
        `;

        ui.readout.innerHTML = stage < 4
          ? `<b>Quy đổi nguyên tử:</b> ${cfg.readoutPre} • Tiến độ hòa tan mô phỏng: <code>${prog}%</code>.`
          : `<b>Chốt bảo toàn electron:</b> <code>∑nₑ = ${cfg.totalE.toFixed(2)} mol</code> ⇒ <b>${cfg.stage4Banner}</b>`;
      }

      ui.slider.addEventListener('input', () => {
        prog = parseInt(ui.slider.value, 10) || 0;
        render();
      });

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = clamp(st, 0, 4);
        prog = [35, 55, 75, 92, 100][stage];
        ui.slider.value = String(prog);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  /* ========================================================================
     ENGINE 303: BURET CHUẨN ĐỘ ĐỔI MÀU CHỈ THỊ, ĐIỆN CỰC pH & ĐƯỜNG CONG pH
     ======================================================================== */
  function createTitrationLab(cfg) {
    return function (mountEl) {
      let stage = 0;
      let vCur = cfg.vInit;
      const ui = mountShell(mountEl, cfg.sliderLbl, cfg.vMin, cfg.vMax, cfg.vStep, vCur, cfg.vUnit);

      function render() {
        ui.valEl.textContent = Number(vCur).toFixed(cfg.vDec) + (cfg.vUnit ? ' ' + cfg.vUnit : '');
        const curPH = cfg.pHAt(vCur);
        const flaskCol = cfg.colorAt(vCur, curPH);
        const showExactPH = (stage === 4 || Math.abs(vCur - cfg.vAns) > 1e-4);

        // Left Graduated Burette + Stopcock + Falling Drop + Erlenmeyer Flask + Glass pH Electrode (x = 14..168)
        const fracV = clamp((vCur - cfg.vMin) / Math.max(1e-6, cfg.vMax - cfg.vMin), 0, 1);
        const liqLevel = 68 + Math.round(44 * fracV);
        const isWarder = cfg.vMax === 50.0 && cfg.phMax === 13.0;
        const warderBubbles = (isWarder && vCur >= 34)
          ? `<circle cx="76" cy="196" r="2.1" fill="none" stroke="#dc2626" stroke-width="1.1"/><circle cx="86" cy="191" r="2.4" fill="none" stroke="#dc2626" stroke-width="1.1"/>`
          : '';
        const buretteTicks = [74, 83, 92, 101, 110].map(ty =>
          `<line x1="75" y1="${ty}" x2="79.5" y2="${ty}" stroke="var(--fg)" stroke-width="1.1"/>`
        ).join('');
        const noteStr = cfg.flaskNote(vCur, curPH, stage);
        const noteFs = clamp(142 / Math.max(1, noteStr.length * 0.57), 9.0, 9.4).toFixed(2);

        const buretteSvg = `
          <rect x="14" y="42" width="154" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="91" y="57" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">${cfg.apparatusTitle}</text>
          <!-- Lab Stand & Clamp -->
          <line x1="34" y1="64" x2="34" y2="210" stroke="var(--muted)" stroke-width="2.2"/>
          <line x1="24" y1="210" x2="50" y2="210" stroke="var(--muted)" stroke-width="2.4"/>
          <line x1="34" y1="92" x2="74" y2="92" stroke="var(--muted)" stroke-width="1.8"/>
          <!-- Graduated Burette Body & Titrant Column -->
          <path d="M 74 64 L 74 118 L 79 133 L 81 133 L 86 118 L 86 64 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4"/>
          <path d="M 75.2 ${liqLevel} L 84.8 ${liqLevel} L 84.8 118 L 80 130 L 75.2 118 Z" fill="#38bdf8" opacity="0.58"/>
          ${buretteTicks}
          <!-- PTFE Stopcock Valve -->
          <line x1="68" y1="123" x2="90" y2="123" stroke="#dc2626" stroke-width="2.4"/>
          <polygon points="90,119.5 97,123 90,126.5" fill="#dc2626"/>
          <circle cx="80" cy="123" r="2.4" fill="var(--card)" stroke="#dc2626" stroke-width="1.3"/>
          <!-- Falling Titrant Teardrop -->
          <path d="M 80 136 C 77.4 140.5, 77.4 143.8, 80 143.8 C 82.6 143.8, 82.6 140.5, 80 136 Z" fill="#0284c7"/>
          <!-- Erlenmeyer Flask & Indicator Solution -->
          <ellipse cx="85" cy="149" rx="13" ry="2.2" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4"/>
          <path d="M 72 149 L 72 163 L 50 203 Q 47 210 56 210 L 114 210 Q 123 210 120 203 L 98 163 L 98 149" fill="none" stroke="var(--fg)" stroke-width="1.7"/>
          <path d="M 60 184 Q 85 186.5 110 184 L 119 203 Q 121 208.5 113 208.5 L 57 208.5 Q 49 208.5 51 203 Z" fill="${flaskCol}" stroke="var(--border)" stroke-width="0.8"/>
          <line x1="75" y1="205.5" x2="93" y2="205.5" stroke="var(--fg)" stroke-width="2.5" stroke-linecap="round"/>
          ${warderBubbles}
          <!-- Immersed Glass pH Electrode & Sensor Lead -->
          <path d="M 93 145 Q 93 135 110 135 L 136 135" fill="none" stroke="#0d9488" stroke-width="1.5"/>
          <line x1="93" y1="145" x2="93" y2="198" stroke="#0d9488" stroke-width="2.4"/>
          <circle cx="93" cy="200" r="3.6" fill="#38bdf8" stroke="#0d9488" stroke-width="1.4"/>
          <text x="138" y="138" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0d9488">${showExactPH ? curPH.toFixed(1) : 'pH?'}</text>
          <text x="91" y="226" text-anchor="middle" font-size="${noteFs}" font-weight="800" fill="var(--fg)">${noteStr}</text>
        `;

        // Right Calibrated pH Curve Graph (card x = 176..506, plot box x = 224..490, y = 68..204)
        const gx0 = 224, gx1 = 490, gy0 = 204, gy1 = 68;
        const mapX = (v) => gx0 + ((v - cfg.vMin) / Math.max(1e-6, cfg.vMax - cfg.vMin)) * (gx1 - gx0);
        const mapY = (ph) => gy0 - ((clamp(ph, cfg.phMin, cfg.phMax) - cfg.phMin) / (cfg.phMax - cfg.phMin)) * (gy0 - gy1);

        const pts = [];
        const N = 68;
        for (let i = 0; i <= N; i++) {
          const vv = cfg.vMin + (i / N) * (cfg.vMax - cfg.vMin);
          pts.push(`${mapX(vv).toFixed(1)},${mapY(cfg.pHAt(vv)).toFixed(1)}`);
        }

        const cxDot = mapX(vCur), cyDot = mapY(curPH);
        const placedLabels = [];
        function reserveY(prefY, xL, xR) {
          let y = clamp(prefY, gy1 + 11, gy0 - 7);
          for (let pass = 0; pass < 6; pass++) {
            const hit = placedLabels.find(p => Math.min(xR, p.xR) - Math.max(xL, p.xL) > -4 && Math.abs(y - p.y) < 15);
            if (!hit) break;
            const up = hit.y - 16;
            const dn = hit.y + 16;
            y = (up >= gy1 + 11) ? up : clamp(dn, gy1 + 11, gy0 - 7);
          }
          placedLabels.push({ y, xL, xR });
          return y;
        }

        let guidesSvg = '';
        if (stage >= 2 && cfg.guide2) {
          const gx = mapX(cfg.guide2.v);
          const g2End = gx > 350;
          const wEst = cfg.guide2.lbl.length * 5.4;
          const tx = g2End ? gx - 5 : gx + 5;
          const ty = reserveY(gy1 + 12, g2End ? tx - wEst : tx, g2End ? tx : tx + wEst);
          guidesSvg += `<line x1="${gx.toFixed(1)}" y1="${gy1}" x2="${gx.toFixed(1)}" y2="${gy0}" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4,3"/>`;
          guidesSvg += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${g2End ? 'end' : 'start'}" font-size="9.1" font-weight="800" fill="#d97706">${cfg.guide2.lbl}</text>`;
        }
        if (stage >= 1 && cfg.guide1) {
          const gy = mapY(cfg.guide1.ph);
          const g1Left = cxDot > 350;
          const wEst = cfg.guide1.lbl.length * 5.4;
          const tx = g1Left ? gx0 + 6 : gx1 - 4;
          const ty = reserveY(gy + 13, g1Left ? tx : tx - wEst, g1Left ? tx + wEst : tx);
          guidesSvg += `<line x1="${gx0}" y1="${gy.toFixed(1)}" x2="${gx1}" y2="${gy.toFixed(1)}" stroke="#0d9488" stroke-width="1.2" stroke-dasharray="4,3"/>`;
          guidesSvg += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${g1Left ? 'start' : 'end'}" font-size="9.1" font-weight="800" fill="#0d9488">${cfg.guide1.lbl}</text>`;
        }
        if (stage >= 3 && cfg.guide3) {
          const gx = mapX(cfg.guide3.v), gy = mapY(cfg.guide3.ph);
          const wEst = cfg.guide3.lbl.length * 5.4;
          const tx = clamp(gx - 6, gx0 + wEst + 4, gx1 - 6);
          const ty = reserveY(gy - 10, tx - wEst, tx);
          guidesSvg += `<circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="5" fill="none" stroke="#7c3aed" stroke-width="1.8"/>`;
          guidesSvg += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="end" font-size="9.1" font-weight="850" fill="#7c3aed">${cfg.guide3.lbl}</text>`;
        }

        const dotLabel = showExactPH ? `pH = ${curPH.toFixed(2)}` : 'pH = ?';
        const dotEnd = cxDot > 350;
        const dotW = dotLabel.length * 5.6;
        const dotX = dotEnd ? clamp(cxDot - 8, gx0 + dotW + 4, gx1 - 6) : clamp(cxDot + 8, gx0 + 6, gx1 - dotW - 4);
        const dotY = reserveY(cyDot - 9, dotEnd ? dotX - dotW : dotX, dotEnd ? dotX : dotX + dotW);

        const yTicks = [cfg.phMin, (cfg.phMin + cfg.phMax) / 2, cfg.phMax].map(p => {
          const yy = mapY(p);
          return `<line x1="${gx0 - 4}" y1="${yy.toFixed(1)}" x2="${gx0}" y2="${yy.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2"/><text x="${gx0 - 7}" y="${(yy + 3.2).toFixed(1)}" text-anchor="end" font-size="9.1" font-weight="750" fill="var(--muted)">${p.toFixed(0)}</text>`;
        }).join('');

        const xTicks = [0, 0.5, 1].map(u => {
          const xx = gx0 + u * (gx1 - gx0);
          return `<line x1="${xx.toFixed(1)}" y1="${gy0}" x2="${xx.toFixed(1)}" y2="${gy0 + 3.5}" stroke="var(--muted)" stroke-width="1.2"/>`;
        }).join('');

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4')}
          ${buretteSvg}
          <rect x="176" y="42" width="330" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="55" stroke="var(--fg)" stroke-width="1.4"/>
          <polygon points="${gx0},51 ${gx0 - 3},57 ${gx0 + 3},57" fill="var(--fg)"/>
          <line x1="${gx0}" y1="${gy0}" x2="${gx1 + 5}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
          <polygon points="${gx1 + 9},${gy0} ${gx1 + 3},${gy0 - 3} ${gx1 + 3},${gy0 + 3}" fill="var(--fg)"/>
          <text x="${gx0 + 8}" y="58" font-size="9.6" font-weight="900" fill="var(--fg)">pH</text>
          <text x="${gx1}" y="${gy0 + 18}" text-anchor="end" font-size="9.3" font-weight="800" fill="var(--muted)">${cfg.xAxisLbl}</text>
          ${yTicks}
          ${xTicks}
          ${guidesSvg}
          <polyline points="${pts.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.4"/>
          <circle cx="${cxDot.toFixed(1)}" cy="${cyDot.toFixed(1)}" r="5.2" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>
          <text x="${dotX.toFixed(1)}" y="${dotY.toFixed(1)}" text-anchor="${dotEnd ? 'end' : 'start'}" font-size="9.4" font-weight="900" fill="#dc2626">${dotLabel}</text>
          ${foot}
        `;

        ui.readout.innerHTML = stage < 4
          ? `<b>Thông số buret:</b> <code>${cfg.xShort} = ${Number(vCur).toFixed(cfg.vDec)} ${cfg.vUnit}</code> • ${showExactPH ? `Giá trị đo tại điểm này: <code>pH ≈ ${curPH.toFixed(2)}</code>` : 'Đang tại điểm cần tính — hãy tự thiết lập cân bằng!'}`
          : `<b>Điểm chốt chuẩn độ:</b> <b>${cfg.stage4Banner}</b>`;
      }

      ui.slider.addEventListener('input', () => {
        vCur = parseFloat(ui.slider.value);
        render();
      });

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = clamp(st, 0, 4);
        vCur = cfg.stageVals[stage];
        ui.slider.value = String(vCur);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  /* ========================================================================
     ENGINE 304: NHIỆT ĐỘNG HỌC GIBBS ΔG°(T), CHU TRÌNH HESS & CÂN BẰNG KHÍ
     ======================================================================== */
  function createThermoLab(cfg) {
    return function (mountEl) {
      let stage = 0;
      let param = cfg.stageVals[0];
      const ui = mountShell(mountEl, cfg.sliderLbl, cfg.min, cfg.max, cfg.step, param, cfg.unit);

      function render() {
        ui.valEl.textContent = Number(param).toFixed(cfg.dec) + (cfg.unit ? ' ' + cfg.unit : '');
        let bodySvg = '';

        if (cfg.mode === 'hess') {
          // Calibrated Hess 3-Node Vector Cycle & Enthalpy Level Staircase
          const showStep2 = stage >= 2;
          const showAns = stage === 4;
          bodySvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="268" y="59" text-anchor="middle" font-size="10.4" font-weight="900" fill="var(--fg)">Chu Trình Vector 3 Đỉnh &amp; Bậc Thang Enthalpy Chuẩn Ở 298 K (Hess)</text>
            <!-- Calibrated Left Enthalpy Axis -->
            <line x1="62" y1="210" x2="62" y2="72" stroke="var(--fg)" stroke-width="1.4"/>
            <polygon points="62,67 59,73 65,73" fill="var(--fg)"/>
            <line x1="57" y1="86" x2="62" y2="86" stroke="#0284c7" stroke-width="1.5"/>
            <text x="54" y="89" text-anchor="end" font-size="9.0" font-weight="800" fill="#0284c7">0.0</text>
            <line x1="57" y1="138" x2="62" y2="138" stroke="#d97706" stroke-width="1.5"/>
            <text x="54" y="141" text-anchor="end" font-size="9.0" font-weight="800" fill="#d97706">${showAns ? '−110.5' : 'H°?'}</text>
            <line x1="57" y1="204" x2="62" y2="204" stroke="#059669" stroke-width="1.5"/>
            <text x="54" y="207" text-anchor="end" font-size="9.0" font-weight="800" fill="#059669">−393.5</text>

            <!-- Node A Top level: C(graphit) + O2(k) -->
            <line x1="84" y1="86" x2="236" y2="86" stroke="#0284c7" stroke-width="3.0"/>
            <circle cx="160" cy="86" r="4.5" fill="#0284c7" stroke="#fff" stroke-width="1.2"/>
            <text x="160" y="77" text-anchor="middle" font-size="9.8" font-weight="850" fill="#0284c7">Đỉnh A: C(gr) + O₂(k) [0.0 kJ]</text>

            <!-- Node B Mid level: CO(k) + 1/2 O2(k) -->
            <line x1="312" y1="138" x2="478" y2="138" stroke="#d97706" stroke-width="3.0"/>
            <circle cx="395" cy="138" r="4.5" fill="#d97706" stroke="#fff" stroke-width="1.2"/>
            <text x="395" y="129" text-anchor="middle" font-size="9.8" font-weight="850" fill="#d97706">Đỉnh B: CO(k) + ½ O₂(k)</text>

            <!-- Node C Bottom level: CO2(k) -->
            <line x1="162" y1="204" x2="394" y2="204" stroke="#059669" stroke-width="3.0"/>
            <circle cx="278" cy="204" r="4.5" fill="#059669" stroke="#fff" stroke-width="1.2"/>
            <text x="278" y="221" text-anchor="middle" font-size="9.8" font-weight="850" fill="#059669">Đỉnh C: CO₂(k) [Đáy bền nhiệt động]</text>

            <!-- Vector 1: A -> C -->
            <line x1="164" y1="90" x2="218" y2="198" stroke="#0284c7" stroke-width="2.2"/>
            <polygon points="220,202 212,195 220,191" fill="#0284c7"/>
            <text x="132" y="154" text-anchor="middle" font-size="9.5" font-weight="850" fill="#0284c7">ΔH°₁ = −393.5 kJ</text>

            <!-- Vector 2: B -> C (or reversed C -> B at stage >= 2) -->
            <line x1="384" y1="142" x2="342" y2="198" stroke="${showStep2 ? '#7c3aed' : '#dc2626'}" stroke-width="2.2" stroke-dasharray="${showStep2 ? '5,3' : 'none'}"/>
            <polygon points="${showStep2 ? '386,140 377,145 385,150' : '340,201 341,191 349,196'}" fill="${showStep2 ? '#7c3aed' : '#dc2626'}"/>
            <text x="428" y="177" text-anchor="middle" font-size="9.5" font-weight="850" fill="${showStep2 ? '#7c3aed' : '#dc2626'}">${showStep2 ? '−ΔH°₂ = +283.0 kJ' : 'ΔH°₂ = −283.0 kJ'}</text>

            <!-- Target Vector: A -> B -->
            <line x1="232" y1="88" x2="314" y2="134" stroke="${stage >= 1 ? (showAns ? '#059669' : '#d97706') : 'var(--border-bright)'}" stroke-width="2.5" stroke-dasharray="${stage >= 1 ? 'none' : '4,3'}"/>
            <polygon points="317,136 307,135 312,127" fill="${stage >= 1 ? (showAns ? '#059669' : '#d97706') : 'var(--muted)'}"/>
            <text x="292" y="100" text-anchor="middle" font-size="9.8" font-weight="900" fill="${stage >= 1 ? (showAns ? '#059669' : '#d97706') : 'var(--muted)'}">${stage === 0 ? 'ΔfH°(CO) = ?' : (showAns ? 'ΔfH° = −110.5 kJ/mol' : 'ΔfH°(CO) = ΔH°₁ − ΔH°₂')}</text>
          `;
        } else {
          // Calibrated Thermodynamic Plot + Detailed Reactor Apparatus
          const gx0 = 228, gx1 = 490, gy0 = 204, gy1 = 68;
          const mapX = (x) => gx0 + ((x - cfg.min) / (cfg.max - cfg.min)) * (gx1 - gx0);
          const yVal = cfg.yAt(param);
          const mapY = (y) => gy0 - ((clamp(y, cfg.yMin, cfg.yMax) - cfg.yMin) / (cfg.yMax - cfg.yMin)) * (gy0 - gy1);

          const pts = [];
          for (let i = 0; i <= 60; i++) {
            const xx = cfg.min + (i / 60) * (cfg.max - cfg.min);
            pts.push(`${mapX(xx).toFixed(1)},${mapY(cfg.yAt(xx)).toFixed(1)}`);
          }
          const zeroY = (cfg.yMin < 0 && cfg.yMax > 0) ? mapY(0) : null;
          const cxDot = mapX(param), cyDot = mapY(yVal);
          const hideSpoiler = stage === 0 && Math.abs(param - cfg.ansX) < 1e-3;
          const reactorColor = cfg.reactorFill(param, yVal);

          // Select specialized industrial/physical reactor drawing
          let vesselSvg = '';
          if (Math.abs(cfg.ansX - 1111) < 1) {
            // 304-1: Refractory Shaft/Rotary Lime Kiln for CaCO3 -> CaO + CO2
            const hot = yVal <= 0;
            vesselSvg = `
              <path d="M 74 72 L 74 84 L 54 156 L 60 166 L 124 166 L 130 156 L 110 84 L 110 72 Z" fill="${reactorColor}" stroke="var(--fg)" stroke-width="1.8"/>
              <line x1="92" y1="78" x2="92" y2="66" stroke="#059669" stroke-width="1.8"/>
              <polygon points="92,62 88.5,68 95.5,68" fill="#059669"/>
              <polygon points="64,154 78,136 96,144 114,135 122,154" fill="rgba(148,163,184,0.45)" stroke="var(--muted)" stroke-width="1"/>
              <polygon points="68,165 73,152 78,165" fill="${hot ? '#ef4444' : '#f59e0b'}"/>
              <polygon points="87,165 92,149 97,165" fill="${hot ? '#dc2626' : '#f59e0b'}"/>
              <polygon points="106,165 111,152 116,165" fill="${hot ? '#ef4444' : '#f59e0b'}"/>
            `;
          } else if (Math.abs(cfg.ansX - 773) < 1) {
            // 304-4: Haber-Bosch High-Pressure Multi-Bed Catalytic Synthesis Reactor
            vesselSvg = `
              <path d="M 58 84 Q 92 68 126 84 L 126 154 Q 92 170 58 154 Z" fill="${reactorColor}" stroke="var(--fg)" stroke-width="1.8"/>
              <line x1="62" y1="102" x2="122" y2="102" stroke="#d97706" stroke-width="2" stroke-dasharray="4,2"/>
              <line x1="62" y1="122" x2="122" y2="122" stroke="#d97706" stroke-width="2" stroke-dasharray="4,2"/>
              <line x1="62" y1="142" x2="122" y2="142" stroke="#d97706" stroke-width="2" stroke-dasharray="4,2"/>
              <circle cx="74" cy="99" r="2.3" fill="#78350f"/><circle cx="92" cy="99" r="2.3" fill="#78350f"/><circle cx="110" cy="99" r="2.3" fill="#78350f"/>
              <circle cx="74" cy="119" r="2.3" fill="#78350f"/><circle cx="92" cy="119" r="2.3" fill="#78350f"/><circle cx="110" cy="119" r="2.3" fill="#78350f"/>
              <polyline points="42,78 58,86 66,86" fill="none" stroke="#0284c7" stroke-width="1.8"/>
              <polyline points="118,154 134,162 144,162" fill="none" stroke="#059669" stroke-width="1.8"/>
            `;
          } else {
            // 304-3: Isothermal Gas Cylinder with Movable Piston (N2O4 <=> 2NO2)
            const py = 74 + cfg.pistonShift(param);
            vesselSvg = `
              <path d="M 52 74 L 52 162 L 132 162 L 132 74" fill="none" stroke="var(--fg)" stroke-width="1.9"/>
              <polygon points="53,${py + 8} 131,${py + 8} 131,161 53,161" fill="${reactorColor}"/>
              <polygon points="53,${py} 131,${py} 131,${py + 8} 53,${py + 8}" fill="var(--muted)"/>
              <line x1="92" y1="64" x2="92" y2="${py}" stroke="var(--fg)" stroke-width="2.4"/>
              <line x1="76" y1="64" x2="108" y2="64" stroke="var(--fg)" stroke-width="2.4"/>
              <circle cx="72" cy="${Math.min(152, py + 24)}" r="2.8" fill="#b45309"/>
              <circle cx="96" cy="${Math.min(154, py + 34)}" r="2.8" fill="#b45309"/>
              <circle cx="114" cy="${Math.min(150, py + 22)}" r="2.8" fill="#b45309"/>
            `;
          }

          const midStr = cfg.reactorMidTxt(param, yVal, stage);
          const subStr = cfg.reactorSubTxt(param, yVal, stage);
          const midFs = clamp(144 / Math.max(1, midStr.length * 0.58), 9.0, 9.8).toFixed(2);
          const subFs = clamp(144 / Math.max(1, subStr.length * 0.57), 9.0, 9.4).toFixed(2);

          const leftReactor = `
            <rect x="14" y="42" width="156" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="92" y="58" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">${cfg.reactorTitle}</text>
            ${vesselSvg}
            <text x="92" y="185" text-anchor="middle" font-size="${midFs}" font-weight="900" fill="var(--fg)">${midStr}</text>
            <text x="92" y="204" text-anchor="middle" font-size="${subFs}" font-weight="800" fill="#0284c7">${subStr}</text>
            <text x="92" y="222" text-anchor="middle" font-size="9.1" fill="var(--muted)">${cfg.reactorFoot}</text>
          `;

          const yTickVals = zeroY !== null
            ? [cfg.yMin, 0, cfg.yMax]
            : [cfg.yMin, (cfg.yMin + cfg.yMax) / 2, cfg.yMax];
          const yTicksSvg = yTickVals.map(yv => {
            const yy = mapY(yv);
            const txt = Math.abs(yv) >= 10 ? yv.toFixed(0) : yv.toFixed(1);
            return `<line x1="${gx0 - 4}" y1="${yy.toFixed(1)}" x2="${gx0}" y2="${yy.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2"/><text x="${gx0 - 6}" y="${(yy + 3.2).toFixed(1)}" text-anchor="end" font-size="9.0" font-weight="750" fill="var(--muted)">${txt}</text>`;
          }).join('');
          const xTicksSvg = [0, 0.5, 1].map(u => {
            const xx = gx0 + u * (gx1 - gx0);
            return `<line x1="${xx.toFixed(1)}" y1="${gy0}" x2="${xx.toFixed(1)}" y2="${gy0 + 3.5}" stroke="var(--muted)" stroke-width="1.2"/>`;
          }).join('');

          const zonesSvg = zeroY !== null ? `
            <polygon points="${gx0},${gy1} ${gx1},${gy1} ${gx1},${zeroY.toFixed(1)} ${gx0},${zeroY.toFixed(1)}" fill="rgba(245,158,11,0.09)"/>
            <polygon points="${gx0},${zeroY.toFixed(1)} ${gx1},${zeroY.toFixed(1)} ${gx1},${gy0} ${gx0},${gy0}" fill="rgba(16,185,129,0.11)"/>
            <line x1="${gx0}" y1="${zeroY.toFixed(1)}" x2="${gx1}" y2="${zeroY.toFixed(1)}" stroke="#059669" stroke-width="1.4" stroke-dasharray="5,3"/>
            <text x="${gx1 - 6}" y="${gy1 + 12}" text-anchor="end" font-size="9.0" font-weight="800" fill="#d97706">Vùng không tự diễn biến (ΔG° &gt; 0)</text>
            <text x="${gx0 + 6}" y="${(gy0 - 7).toFixed(1)}" font-size="9.0" font-weight="850" fill="#059669">Vùng tự diễn biến (ΔG° &lt; 0)</text>
          ` : '';

          const dotStr = hideSpoiler ? '?' : cfg.dotTxt(param, yVal, stage);
          const dotEnd = cxDot > 375;
          const dotW = dotStr.length * 5.6;
          const dotTx = dotEnd ? clamp(cxDot - 8, gx0 + dotW + 6, gx1 - 6) : clamp(cxDot + 8, gx0 + 6, gx1 - dotW - 6);
          let dotTy = clamp(cyDot - 9, gy1 + 25, gy0 - 20);
          if (zeroY !== null && Math.abs(dotTy - zeroY) < 9) {
            dotTy = cyDot <= zeroY ? zeroY - 10 : Math.min(gy0 - 20, zeroY + 14);
          }

          bodySvg = `
            ${leftReactor}
            <rect x="178" y="42" width="328" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            ${zonesSvg}
            <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="55" stroke="var(--fg)" stroke-width="1.4"/>
            <polygon points="${gx0},51 ${gx0 - 3},57 ${gx0 + 3},57" fill="var(--fg)"/>
            <line x1="${gx0}" y1="${gy0}" x2="${gx1 + 5}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
            <polygon points="${gx1 + 9},${gy0} ${gx1 + 3},${gy0 - 3} ${gx1 + 3},${gy0 + 3}" fill="var(--fg)"/>
            ${yTicksSvg}
            ${xTicksSvg}
            ${stage >= 2 ? `<line x1="${mapX(cfg.guideX).toFixed(1)}" y1="${gy1}" x2="${mapX(cfg.guideX).toFixed(1)}" y2="${gy0}" stroke="#d97706" stroke-width="1.3" stroke-dasharray="3,3"/>` : ''}
            <polyline points="${pts.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.5"/>
            <circle cx="${cxDot.toFixed(1)}" cy="${cyDot.toFixed(1)}" r="5.2" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>
            <text x="190" y="57" font-size="9.3" font-weight="850" fill="var(--fg)">${cfg.yLbl}</text>
            <text x="${gx1}" y="${gy0 + 18}" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--muted)">${cfg.xLbl}</text>
            <text x="${dotTx.toFixed(1)}" y="${dotTy.toFixed(1)}" text-anchor="${dotEnd ? 'end' : 'start'}" font-size="9.4" font-weight="900" fill="#dc2626">${dotStr}</text>
          `;
        }

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4')}
          ${bodySvg}
          ${foot}
        `;

        ui.readout.innerHTML = stage < 4
          ? `<b>Thông số nhiệt động:</b> ${cfg.readoutFn(param, stage)}`
          : `<b>Kết luận nhiệt động:</b> <b>${cfg.stage4Banner}</b>`;
      }

      ui.slider.addEventListener('input', () => {
        param = parseFloat(ui.slider.value);
        render();
      });

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = clamp(st, 0, 4);
        param = cfg.stageVals[stage];
        ui.slider.value = String(param);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  /* ========================================================================
     ENGINE 305: ĐỒNG PHÂN LẬP THỂ 3D (E/Z, R/S, MESO) & CƠ CHẾ SN2 / AE
     ======================================================================== */
  function createStereoMechLab(cfg) {
    return function (mountEl) {
      let stage = 0;
      let xi = cfg.stageVals[0]; // 0..100 reaction/explorer coordinate
      const ui = mountShell(mountEl, cfg.sliderLbl, 0, 100, 1, xi, '%');

      function render() {
        ui.valEl.textContent = xi + '%';
        const f = xi / 100;
        let centerSvg = '';

        if (cfg.mode === 'centers' && !cfg.symmetric) {
          // 305-1: Authentic 3D Skeletal Zig-Zag C1-C7 of 6-chlorohept-3-en-2-ol with Cram wedges & hashed dashes
          const hi2 = stage >= 1 || f >= 0.25;
          const hi34 = stage >= 1 || f >= 0.50;
          const hi6 = stage >= 1 || f >= 0.78;
          const c2Col = hi2 ? '#0284c7' : 'var(--fg)';
          const c34Col = hi34 ? '#0d9488' : 'var(--fg)';
          const c6Col = hi6 ? '#7c3aed' : 'var(--fg)';

          const footLine = stage === 0
            ? 'Quét thanh trượt dọc khung cacbon 3D để kiểm tra từng tâm sp³ và liên kết đôi C=C'
            : (stage === 1
              ? 'Định vị các đơn vị lập thể độc lập: C2* (–OH), nối đôi C3=C4 (E/Z) và C6* (–Cl)'
              : 'Hai đầu mạch bất đối xứng hoàn toàn (C2–OH ≠ C6–Cl) ⇒ Không có đồng phân meso suy biến!');

          centerSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="260" y="59" text-anchor="middle" font-size="10.2" font-weight="900" fill="var(--fg)">${cfg.molHeader}</text>

            <!-- Zig-Zag Skeletal Carbon Backbone C1..C7 -->
            <polyline points="64,152 126,120 190,150 258,120 322,150 388,120 450,152" fill="none" stroke="var(--fg)" stroke-width="2.5" stroke-linejoin="round"/>
            <!-- Explicit trans (3E) C3=C4 pi bond & vinylic C-H bonds -->
            <line x1="192" y1="142" x2="255" y2="113" stroke="${c34Col}" stroke-width="2.4"/>
            <line x1="190" y1="150" x2="190" y2="176" stroke="${c34Col}" stroke-width="1.6"/>
            <text x="190" y="187" text-anchor="middle" font-size="9.0" font-weight="800" fill="${c34Col}">H</text>
            <line x1="258" y1="120" x2="258" y2="94" stroke="${c34Col}" stroke-width="1.6"/>
            <text x="258" y="89" text-anchor="middle" font-size="9.0" font-weight="800" fill="${c34Col}">H</text>

            <!-- Chiral Center C2*: Solid Cram Wedge (-OH) & Hashed Dash (-H) -->
            ${drawSolidWedge(126, 120, 106, 86, 5.0, c2Col)}
            <text x="100" y="81" text-anchor="middle" font-size="9.5" font-weight="900" fill="${c2Col}">HO</text>
            ${drawHashedWedge(126, 120, 146, 86, 4.8, 'var(--muted)', 5)}
            <text x="150" y="81" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">H</text>
            <circle cx="126" cy="120" r="3.8" fill="${c2Col}"/>

            <!-- Achiral C5 (-CH2-): two identical H substituents -->
            ${drawSolidWedge(322, 150, 309, 176, 3.8, 'var(--muted)')}
            ${drawHashedWedge(322, 150, 335, 176, 3.8, 'var(--muted)', 4)}
            <text x="306" y="188" text-anchor="middle" font-size="9.0" fill="var(--muted)">H</text>
            <text x="338" y="188" text-anchor="middle" font-size="9.0" fill="var(--muted)">H</text>

            <!-- Chiral Center C6*: Solid Cram Wedge (-Cl) & Hashed Dash (-H) -->
            ${drawSolidWedge(388, 120, 368, 86, 5.0, c6Col)}
            <text x="364" y="81" text-anchor="middle" font-size="9.5" font-weight="900" fill="${c6Col}">Cl</text>
            ${drawHashedWedge(388, 120, 408, 86, 4.8, 'var(--muted)', 5)}
            <text x="412" y="81" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">H</text>
            <circle cx="388" cy="120" r="3.8" fill="${c6Col}"/>

            <!-- Terminal Methyl Groups & Stereocenter Annotations -->
            <text x="45" y="157" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--muted)">H₃C</text>
            <text x="470" y="157" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--muted)">CH₃</text>
            <text x="126" y="166" text-anchor="middle" font-size="9.3" font-weight="900" fill="${c2Col}">${stage >= 1 ? 'C2* (2R/2S)' : 'C2'}</text>
            <text x="234" y="166" text-anchor="middle" font-size="9.3" font-weight="900" fill="${c34Col}">${stage >= 1 ? '3E / 3Z' : 'C3=C4'}</text>
            <text x="388" y="166" text-anchor="middle" font-size="9.3" font-weight="900" fill="${c6Col}">${stage >= 1 ? 'C6* (6R/6S)' : 'C6'}</text>

            <text x="260" y="218" text-anchor="middle" font-size="9.4" font-weight="850" fill="${stage >= 2 ? '#0d9488' : 'var(--fg)'}">${footLine}</text>
          `;
        } else if (cfg.mode === 'centers' && cfg.symmetric) {
          // 305-3: 3D Wedge-Dash Chain of symmetric OHC-CH(OH)-CH(OH)-CH(OH)-CHO with internal mirror plane sigma
          const showSigma = stage >= 2 || f >= 0.62;
          centerSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="260" y="59" text-anchor="middle" font-size="10.1" font-weight="900" fill="var(--fg)">${cfg.molHeader}</text>

            <!-- Symmetric 3D Carbon Chain C1-C2*-C3-C4*-C5 reflected across x = 260 -->
            <polyline points="94,128 176,154 260,124 344,154 426,128" fill="none" stroke="var(--fg)" stroke-width="2.5" stroke-linejoin="round"/>

            <!-- Left Aldehyde C1=O & H -->
            <line x1="92" y1="127" x2="72" y2="100" stroke="#dc2626" stroke-width="2.0"/>
            <line x1="97" y1="124" x2="77" y2="97" stroke="#dc2626" stroke-width="2.0"/>
            <text x="67" y="94" text-anchor="middle" font-size="9.4" font-weight="900" fill="#dc2626">O</text>
            <line x1="94" y1="128" x2="68" y2="148" stroke="var(--muted)" stroke-width="1.7"/>
            <text x="58" y="154" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">H</text>

            <!-- Right Aldehyde C5=O & H (exact mirror image of C1) -->
            <line x1="428" y1="127" x2="448" y2="100" stroke="#dc2626" stroke-width="2.0"/>
            <line x1="423" y1="124" x2="443" y2="97" stroke="#dc2626" stroke-width="2.0"/>
            <text x="453" y="94" text-anchor="middle" font-size="9.4" font-weight="900" fill="#dc2626">O</text>
            <line x1="426" y1="128" x2="452" y2="148" stroke="var(--muted)" stroke-width="1.7"/>
            <text x="462" y="154" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">H</text>

            <!-- C2* (left): Solid Cram Wedge (-OH) & Hashed Dash (-H) -->
            ${drawSolidWedge(176, 154, 152, 118, 5.0, '#0284c7')}
            <text x="145" y="113" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0284c7">HO</text>
            ${drawHashedWedge(176, 154, 158, 186, 4.6, 'var(--muted)', 5)}
            <text x="152" y="198" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">H</text>
            <circle cx="176" cy="154" r="3.8" fill="#0284c7"/>
            <text x="114" y="174" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0284c7">${stage >= 1 ? 'C2* (2R)' : 'C2*'}</text>

            <!-- C4* (right, mirror image of C2*): Solid Cram Wedge (-OH) & Hashed Dash (-H) -->
            ${drawSolidWedge(344, 154, 368, 118, 5.0, '#0284c7')}
            <text x="375" y="113" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0284c7">OH</text>
            ${drawHashedWedge(344, 154, 362, 186, 4.6, 'var(--muted)', 5)}
            <text x="368" y="198" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">H</text>
            <circle cx="344" cy="154" r="3.8" fill="#0284c7"/>
            <text x="406" y="174" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0284c7">${stage >= 1 ? 'C4* (4S)' : 'C4*'}</text>

            <!-- Pseudoasymmetric C3 lying strictly IN the vertical mirror plane sigma -->
            ${drawSolidWedge(260, 124, 260, 90, 4.8, '#d97706')}
            <text x="238" y="88" text-anchor="end" font-size="9.3" font-weight="900" fill="#d97706">HO</text>
            ${drawHashedWedge(260, 124, 260, 158, 4.6, 'var(--muted)', 5)}
            <text x="276" y="164" font-size="9.1" font-weight="800" fill="var(--muted)">H</text>
            <circle cx="260" cy="124" r="4.0" fill="#d97706"/>
            <text x="260" y="185" text-anchor="middle" font-size="9.2" font-weight="900" fill="#d97706">${stage >= 3 ? 'C3 giả bất đối (3r / 3s)' : 'C3 trung tâm'}</text>

            <!-- Explicit Vertical Internal Mirror Plane sigma -->
            ${showSigma ? `
              <line x1="260" y1="67" x2="260" y2="202" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3"/>
              <path d="M 206 104 Q 260 92 314 104" fill="none" stroke="#dc2626" stroke-width="1.5"/>
              <polygon points="203,105 211,100 210,107" fill="#dc2626"/>
              <polygon points="317,105 309,100 310,107" fill="#dc2626"/>
              <text x="384" y="78" text-anchor="middle" font-size="9.1" font-weight="900" fill="#dc2626">Mặt phẳng gương nội phân tử σ</text>
            ` : ''}
            <text x="260" y="220" text-anchor="middle" font-size="9.3" font-weight="850" fill="${showSigma ? '#dc2626' : 'var(--fg)'}">${stage === 0 ? 'Hai đầu đều là –CHO: kiểm tra phép phản xạ gương nội phân tử qua C3' : 'Phản xạ qua σ biến (2R) ↔ (4S) chồng khít ⇒ Dạng meso không quay mặt phẳng phân cực!'}</text>
          `;
        } else {
          // 305-2 (SN2 Walden 3D Inversion + G(xi) profile) & 305-4 (Planar sp2 2p Carbocation 1,2-H- Shift + Double-Well E(xi))
          const gx0 = 296, gx1 = 492, gy0 = 200, gy1 = 74;
          const pts = [];
          for (let i = 0; i <= 50; i++) {
            const u = i / 50;
            const eNorm = cfg.mode === 'sn2'
              ? 0.22 + 0.68 * Math.exp(-Math.pow((u - 0.5) / 0.22, 2)) - 0.14 * u
              : 0.25 + 0.62 * Math.exp(-Math.pow((u - 0.30) / 0.14, 2)) + 0.34 * Math.exp(-Math.pow((u - 0.66) / 0.13, 2)) - 0.16 * u;
            const px = gx0 + u * (gx1 - gx0);
            const py = gy0 - eNorm * (gy0 - gy1);
            pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
          }
          const curENorm = cfg.mode === 'sn2'
            ? 0.22 + 0.68 * Math.exp(-Math.pow((f - 0.5) / 0.22, 2)) - 0.14 * f
            : 0.25 + 0.62 * Math.exp(-Math.pow((f - 0.30) / 0.14, 2)) + 0.34 * Math.exp(-Math.pow((f - 0.66) / 0.13, 2)) - 0.16 * f;
          const dotX = gx0 + f * (gx1 - gx0);
          const dotY = gy0 - curENorm * (gy0 - gy1);

          let leftMech = '';
          if (cfg.mode === 'sn2') {
            const cx = 146, cy = 136;
            const umbDx = -(0.5 - f) * 26; // -13 (tilted left in R) -> 0 (planar TS) -> +13 (inverted right in S)
            const umbX = cx + umbDx;
            const nx = 44 + f * 48; // CN- approaches from 44 -> 92
            const bx = 198 + f * 42; // Br- departs from 198 -> 240
            const isTS = f >= 0.38 && f <= 0.65;
            const hX = cx + umbDx * 0.7 + (f >= 0.5 ? 16 : -16);

            leftMech = `
              <text x="140" y="58" text-anchor="middle" font-size="10.0" font-weight="900" fill="var(--fg)">Nghịch Đảo Chiếc Ô Walden Sₙ2 (180°)</text>
              ${isTS ? `
                <ellipse cx="${cx}" cy="${cy}" rx="12" ry="44" fill="rgba(124,58,237,0.09)" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="3,2"/>
                <text x="140" y="74" text-anchor="middle" font-size="9.1" font-weight="900" fill="#7c3aed">[NC^δ− ⋯ C(sp²) ⋯ Br^δ−]‡ (Lưỡng tháp)</text>
              ` : ''}
              <!-- Backside 180 deg Curved Nucleophilic Attack Arrow (substrate phase) -->
              ${f < 0.38 ? `
                <path d="M ${nx + 6} ${cy - 15} Q ${(nx + cx) / 2} ${cy - 40} ${cx - 9} ${cy - 12}" fill="none" stroke="#059669" stroke-width="2.0"/>
                <polygon points="${cx - 7},${cy - 9} ${cx - 15},${cy - 12} ${cx - 10},${cy - 18}" fill="#059669"/>
                <path d="M ${(cx + bx) / 2 - 4} ${cy - 6} Q ${(cx + bx) / 2 + 12} ${cy - 24} ${bx - 8} ${cy - 13}" fill="none" stroke="#dc2626" stroke-width="1.7"/>
                <polygon points="${bx - 6},${cy - 11} ${bx - 14},${cy - 12} ${bx - 10},${cy - 18}" fill="#dc2626"/>
              ` : ''}

              <!-- Axial Forming NC-C Bond & Breaking C-Br Bond -->
              <line x1="${(nx + 13).toFixed(1)}" y1="${cy}" x2="${cx - 10}" y2="${cy}" stroke="#059669" stroke-width="2.3" stroke-dasharray="${f < 0.62 ? '4,2.5' : 'none'}"/>
              <circle cx="${nx.toFixed(1)}" cy="${cy}" r="12.5" fill="#059669"/>
              <text x="${nx.toFixed(1)}" y="${cy + 3.5}" text-anchor="middle" font-size="9.1" font-weight="900" fill="#fff">${f > 0.65 ? 'NC' : 'CN⁻'}</text>

              <line x1="${cx + 10}" y1="${cy}" x2="${(bx - 13).toFixed(1)}" y2="${cy}" stroke="#dc2626" stroke-width="2.3" stroke-dasharray="${f > 0.38 ? '4,2.5' : 'none'}"/>
              <circle cx="${bx.toFixed(1)}" cy="${cy}" r="12.5" fill="#dc2626"/>
              <text x="${bx.toFixed(1)}" y="${cy + 3.5}" text-anchor="middle" font-size="9.1" font-weight="900" fill="#fff">${f > 0.38 ? 'Br⁻' : 'Br'}</text>

              <!-- 3 Equatorial/Umbrella Substituents: in-plane C2H5, Solid Cram Wedge CH3, Hashed Dash H -->
              <line x1="${cx}" y1="${cy}" x2="${umbX.toFixed(1)}" y2="${cy - 38}" stroke="var(--fg)" stroke-width="2.2"/>
              <text x="${umbX.toFixed(1)}" y="${cy - 43}" text-anchor="middle" font-size="9.3" font-weight="850" fill="var(--fg)">C₂H₅</text>
              ${drawSolidWedge(cx, cy, umbX, cy + 37, 4.8, 'var(--fg)')}
              <text x="${umbX.toFixed(1)}" y="${cy + 50}" text-anchor="middle" font-size="9.3" font-weight="850" fill="var(--fg)">CH₃</text>
              ${drawHashedWedge(cx, cy, hX, cy + 18, 4.2, 'var(--muted)', 5)}
              <text x="${(hX + (f >= 0.5 ? 8 : -8)).toFixed(1)}" y="${cy + 23}" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">H</text>

              <circle cx="${cx}" cy="${cy}" r="11" fill="#0284c7" stroke="#fff" stroke-width="1.3"/>
              <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="9.4" font-weight="900" fill="#fff">C*</text>
              <text x="140" y="220" text-anchor="middle" font-size="9.4" font-weight="850" fill="#7c3aed">${f < 0.38 ? 'Chất đầu tứ diện: (R)-2-bromobutan' : (f <= 0.65 ? '3 nhóm C₂H₅, CH₃, H đồng phẳng xích đạo!' : 'Sản phẩm lật ô Walden: Cấu hình (S)')}</text>
            `;
          } else {
            // 305-4: Planar sp2 Secondary Carbocation with Figure-8 Empty 2p Orbital + Curved 1,2-Hydride Shift Arrow
            leftMech = `
              <text x="140" y="58" text-anchor="middle" font-size="9.9" font-weight="900" fill="var(--fg)">Chuyển Vị 1,2-H⁻ Vào Obitan 2p Trống</text>
              <!-- C3 substituents: two methyls + migrating H -->
              <line x1="92" y1="120" x2="58" y2="102" stroke="var(--fg)" stroke-width="2.1"/>
              <text x="43" y="105" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">H₃C</text>
              <line x1="92" y1="120" x2="58" y2="140" stroke="var(--fg)" stroke-width="2.1"/>
              <text x="43" y="144" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">H₃C</text>
              <line x1="92" y1="120" x2="92" y2="88" stroke="#059669" stroke-width="2.5"/>
              <circle cx="92" cy="80" r="7.5" fill="#059669"/>
              <text x="92" y="83.5" text-anchor="middle" font-size="9.1" font-weight="900" fill="#fff">H</text>

              <!-- C3 - C2+ sigma bond -->
              <line x1="92" y1="120" x2="168" y2="120" stroke="var(--fg)" stroke-width="2.5"/>
              <circle cx="92" cy="120" r="4.0" fill="var(--fg)"/>

              <!-- Planar sp2 C2+ Figure-8 Empty 2p Orbital Lobes -->
              <path d="M 168 117 C 154 96, 156 76, 168 76 C 180 76, 182 96, 168 117 Z" fill="rgba(217,119,6,0.24)" stroke="#d97706" stroke-width="1.5"/>
              <path d="M 168 123 C 154 144, 156 162, 168 162 C 180 162, 182 144, 168 123 Z" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="3,2"/>
              <text x="190" y="86" font-size="9.0" font-weight="850" fill="#d97706">2p trống</text>

              <!-- C2+ trigonal planar substituents (-CH3 & -H) -->
              <line x1="168" y1="120" x2="206" y2="103" stroke="var(--fg)" stroke-width="2.1"/>
              <text x="224" y="106" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">CH₃</text>
              <line x1="168" y1="120" x2="206" y2="139" stroke="var(--fg)" stroke-width="2.1"/>
              <text x="217" y="143" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">H</text>
              <circle cx="168" cy="120" r="8.2" fill="#d97706" stroke="#fff" stroke-width="1.2"/>
              <text x="168" y="123.5" text-anchor="middle" font-size="9.4" font-weight="900" fill="#fff">C⁺</text>

              <!-- Crisp Curved 1,2-Hydride Migration Arrow into empty 2p lobe (0px bleed!) -->
              <path d="M 96 100 Q 130 70 157 88" fill="none" stroke="#059669" stroke-width="2.2"/>
              <polygon points="160,90 151,89 156,82" fill="#059669"/>
              <text x="128" y="73" text-anchor="middle" font-size="9.1" font-weight="900" fill="#059669">1,2-H⁻ (×3.0)</text>

              <!-- Rearranged Tertiary Carbocation summary well inside card -->
              <text x="140" y="183" text-anchor="middle" font-size="9.3" font-weight="900" fill="#059669">⇒ C⁺ bậc 3 bền: (CH₃)₂C⁺–CH₂CH₃</text>
              <text x="140" y="201" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">${stage >= 3 ? 'Phân chia động học 3 : 1 ⇒ 75% sản phẩm chuyển vị' : 'Bền hóa siêu liên hợp từ 8 liên kết α-C–H'}</text>
              <text x="140" y="219" text-anchor="middle" font-size="9.0" fill="var(--muted)">Cộng Cl⁻ tạo nhánh chính 2-clo-2-metylbutan</text>
            `;
          }

          centerSvg = `
            <rect x="14" y="42" width="252" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            ${leftMech}
            <rect x="274" y="42" width="232" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="390" y="59" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Giản Đồ Thế Năng Cơ Chế E(ξ)</text>
            <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="66" stroke="var(--fg)" stroke-width="1.3"/>
            <polygon points="${gx0},62 ${gx0 - 2.8},67 ${gx0 + 2.8},67" fill="var(--fg)"/>
            <line x1="${gx0}" y1="${gy0}" x2="${gx1 + 3}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
            <polygon points="${gx1 + 7},${gy0} ${gx1 + 2},${gy0 - 2.8} ${gx1 + 2},${gy0 + 2.8}" fill="var(--fg)"/>
            <polyline points="${pts.join(' ')}" fill="none" stroke="#7c3aed" stroke-width="2.4"/>
            <circle cx="${dotX.toFixed(1)}" cy="${dotY.toFixed(1)}" r="5.0" fill="#dc2626" stroke="#fff" stroke-width="1.4"/>
            ${cfg.mode === 'sn2'
              ? `<text x="${(gx0 + (gx1 - gx0) * 0.5).toFixed(1)}" y="78" text-anchor="middle" font-size="9.0" font-weight="850" fill="#7c3aed">Đỉnh TS ‡</text>`
              : `<text x="${(gx0 + (gx1 - gx0) * 0.46).toFixed(1)}" y="114" text-anchor="middle" font-size="9.0" font-weight="850" fill="#d97706">C⁺(2°)</text><text x="${(gx0 + (gx1 - gx0) * 0.84).toFixed(1)}" y="148" text-anchor="middle" font-size="9.0" font-weight="900" fill="#059669">C⁺(3°)</text>`
            }
            <text x="${gx1}" y="${gy0 + 17}" text-anchor="end" font-size="9.1" font-weight="800" fill="var(--muted)">Tọa độ phản ứng ξ (${xi}%)</text>
          `;
        }

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4')}
          ${centerSvg}
          ${foot}
        `;
        ui.readout.innerHTML = stage < 4
          ? `<b>Khảo sát cơ chế &amp; lập thể:</b> Tiến trình <code>ξ = ${xi}%</code> • ${cfg.readoutPre}`
          : `<b>Kết luận hóa lập thể:</b> <b>${cfg.stage4Banner}</b>`;
      }

      ui.slider.addEventListener('input', () => {
        xi = parseInt(ui.slider.value, 10) || 0;
        render();
      });

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = clamp(st, 0, 4);
        xi = cfg.stageVals[stage];
        ui.slider.value = String(xi);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  /* ========================================================================
     ENGINE 306: CHUẨN ĐỘ OXI HÓA KHỬ WINKLER DO, KMnO₄ & KIO₃–VITAMIN C
     ======================================================================== */
  function createRedoxTitrationLab(cfg) {
    return function (mountEl) {
      let stage = 0;
      let vBuret = cfg.stageVals[0];
      const ui = mountShell(mountEl, cfg.sliderLbl, 0, cfg.vMax, 0.25, vBuret, 'mL');

      function render() {
        ui.valEl.textContent = vBuret.toFixed(2) + ' mL';
        const ratio = vBuret / cfg.vEq;
        const solCol = cfg.colorFn(ratio, stage);
        const isWinkler = Math.abs(cfg.vEq - 10.50) < 0.05;
        const isHotOre = Math.abs(cfg.vEq - 20.00) < 0.05;

        const benchFs = clamp(206 / Math.max(1, cfg.benchTitle.length * 0.58), 9.0, 10.0).toFixed(2);
        const endStr = cfg.endpointTxt(ratio, stage);
        const endFs = clamp(206 / Math.max(1, endStr.length * 0.58), 9.0, 9.5).toFixed(2);

        // Specialized Vessel 1 (Winkler ground-glass BOD bottle / Heated MnO2 beaker / Volumetric flask)
        let vessel1Svg = '';
        if (isWinkler) {
          const flocs = stage <= 1
            ? `<circle cx="46" cy="171" r="2.6" fill="#78350f"/><circle cx="54" cy="173" r="3.0" fill="#92400e"/><circle cx="63" cy="171" r="2.7" fill="#78350f"/><circle cx="71" cy="173" r="2.4" fill="#92400e"/>`
            : '';
          vessel1Svg = `
            <path d="M 44 88 L 49 94 L 67 94 L 72 88" fill="none" stroke="var(--fg)" stroke-width="1.4"/>
            <polygon points="51,78 65,78 63,93 53,93" fill="var(--muted)" stroke="var(--fg)" stroke-width="1.2"/>
            <path d="M 49 94 L 49 104 L 33 118 L 33 173 Q 33 179 39 179 L 77 179 Q 83 179 83 173 L 83 118 L 67 104 L 67 94 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.6"/>
            <path d="M 35 120 L 81 120 L 81 172 Q 81 177 76 177 L 40 177 Q 35 177 35 172 Z" fill="${cfg.bottleCol(stage)}" opacity="0.76"/>
            ${flocs}
          `;
        } else if (isHotOre) {
          const oreH = stage === 0 ? 11 : 4;
          vessel1Svg = `
            <path d="M 36 96 L 36 172 Q 36 178 42 178 L 74 178 Q 80 178 80 172 L 80 96" fill="none" stroke="var(--fg)" stroke-width="1.6"/>
            <path d="M 38 124 L 78 124 L 78 171 Q 78 176 73 176 L 43 176 Q 38 176 38 171 Z" fill="${cfg.bottleCol(stage)}" opacity="0.72"/>
            <polygon points="44,176 52,${176 - oreH} 64,${176 - Math.round(oreH * 0.8)} 72,176" fill="#292524"/>
            <line x1="32" y1="181" x2="84" y2="181" stroke="#dc2626" stroke-width="2.2"/>
            <path d="M 50 92 Q 47 84 51 78" fill="none" stroke="#d97706" stroke-width="1.3"/>
            <path d="M 64 92 Q 61 84 65 78" fill="none" stroke="#d97706" stroke-width="1.3"/>
          `;
        } else {
          // Calibrated Volumetric Flask (100 mL / 250 mL)
          vessel1Svg = `
            <polygon points="53,76 63,76 61.5,84 54.5,84" fill="var(--muted)" stroke="var(--fg)" stroke-width="1.1"/>
            <path d="M 53 84 L 53 118 L 34 160 Q 30 178 44 178 L 72 178 Q 86 178 82 160 L 63 118 L 63 84 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.6"/>
            <path d="M 54 102 L 62 102 L 62 118 L 80 160 Q 83 176 71 176 L 45 176 Q 33 176 36 160 L 54 118 Z" fill="${cfg.bottleCol(stage)}" opacity="0.72"/>
            <line x1="49" y1="102" x2="67" y2="102" stroke="#dc2626" stroke-width="1.4"/>
          `;
        }

        const liqTop = 72 + Math.round(36 * clamp(vBuret / cfg.vMax, 0, 1));
        const buretTicks = [76, 86, 96, 106].map(ty =>
          `<line x1="170" y1="${ty}" x2="174.5" y2="${ty}" stroke="var(--fg)" stroke-width="1.0"/>`
        ).join('');

        // Left Lab Bench (x = 14..238)
        const leftBench = `
          <rect x="14" y="42" width="224" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="126" y="58" text-anchor="middle" font-size="${benchFs}" font-weight="850" fill="var(--fg)">${cfg.benchTitle}</text>
          ${vessel1Svg}
          <text x="58" y="196" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">${cfg.vessel1Lbl}</text>
          <!-- Stoichiometric Aliquot Arrow -->
          <line x1="92" y1="138" x2="124" y2="138" stroke="#0284c7" stroke-width="2"/>
          <polygon points="127,138 119,133.5 119,142.5" fill="#0284c7"/>
          <text x="109" y="129" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0284c7">${cfg.factorLbl}</text>
          <!-- Vessel 2: Graduated Burette with Stopcock + Erlenmeyer Conical Flask -->
          <path d="M 169 66 L 169 114 L 173.5 126 L 175.5 126 L 180 114 L 180 66 Z" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4"/>
          <path d="M 170.2 ${liqTop} L 178.8 ${liqTop} L 178.8 114 L 174.5 123 L 170.2 114 Z" fill="${cfg.titrantCol}" opacity="0.82"/>
          ${buretTicks}
          <line x1="163" y1="118" x2="185" y2="118" stroke="#dc2626" stroke-width="2.2"/>
          <polygon points="185,115 191,118 185,121" fill="#dc2626"/>
          <circle cx="174.5" cy="132" r="2.2" fill="${cfg.titrantCol}"/>
          <ellipse cx="174.5" cy="139" rx="10" ry="1.8" fill="var(--card)" stroke="var(--fg)" stroke-width="1.3"/>
          <path d="M 164.5 139 L 164.5 150 L 143 182 Q 140 188 148 188 L 201 188 Q 209 188 206 182 L 184.5 150 L 184.5 139" fill="none" stroke="var(--fg)" stroke-width="1.6"/>
          <path d="M 151 166 Q 174.5 168.5 198 166 L 205 182 Q 206 186.5 199 186.5 L 150 186.5 Q 143 186.5 144 182 Z" fill="${solCol}"/>
          <text x="174.5" y="199" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Bình chuẩn độ</text>
          <text x="126" y="221" text-anchor="middle" font-size="${endFs}" font-weight="850" fill="var(--fg)">${endStr}</text>
        `;

        // Right Stoichiometric Bridge & Equivalence Meter (x = 246..506)
        const pctBar = clamp(ratio, 0, 1.18);
        const wFill = Math.round((pctBar / 1.18) * 224);
        const eqX = 264 + Math.round((1.0 / 1.18) * 224);
        const bridgeStr = stage >= 1 ? cfg.bridgeEq : 'Thiết lập chuỗi tỉ lệ mol phản ứng...';
        const bridgeFs = clamp(224 / Math.max(1, bridgeStr.length * 0.58), 9.0, 9.6).toFixed(2);
        const ratioStr = stage >= 2 ? cfg.ratioRule : 'Chuyển sang Bước 2 để mở tỉ lệ chuẩn';
        const ratioFs = clamp(224 / Math.max(1, ratioStr.length * 0.57), 9.0, 9.4).toFixed(2);
        const calcStr = stage >= 3 ? cfg.step3Calc : 'Kéo buret dò sự đổi màu sắc nét tại điểm cuối';
        const calcFs = clamp(240 / Math.max(1, calcStr.length * 0.58), 9.0, 9.6).toFixed(2);
        const indFs = clamp(240 / Math.max(1, cfg.indicatorNote.length * 0.57), 9.0, 9.3).toFixed(2);

        const rightPanel = `
          <rect x="246" y="42" width="260" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="260" y="60" font-size="10.1" font-weight="900" fill="#0284c7">Cầu Nối Đương Lượng Electron</text>
          <rect x="256" y="70" width="240" height="46" rx="7" fill="var(--card)" stroke="var(--border)"/>
          <text x="376" y="89" text-anchor="middle" font-size="${bridgeFs}" font-weight="850" fill="var(--fg)">${bridgeStr}</text>
          <text x="376" y="107" text-anchor="middle" font-size="${ratioFs}" font-weight="800" fill="#0d9488">${ratioStr}</text>

          <text x="260" y="135" font-size="9.3" font-weight="800" fill="var(--muted)">Thanh tiến trình đương lượng chuẩn độ:</text>
          <rect x="264" y="143" width="224" height="16" rx="5" fill="var(--card)" stroke="var(--border-bright)"/>
          <rect x="264" y="143" width="${Math.max(4, wFill)}" height="16" rx="5" fill="${ratio >= 0.995 && ratio <= 1.03 ? '#059669' : '#0284c7'}"/>
          <line x1="${eqX}" y1="138" x2="${eqX}" y2="165" stroke="#dc2626" stroke-width="2.0"/>
          <polygon points="${eqX},138 ${eqX - 3.5},132 ${eqX + 3.5},132" fill="#dc2626"/>
          <text x="494" y="179" text-anchor="end" font-size="9.2" font-weight="850" fill="#dc2626">${stage >= 2 ? 'Điểm tương đương (' + cfg.vEq.toFixed(2) + ' mL)' : 'Ngưỡng điểm cuối ↑'}</text>

          <text x="376" y="203" text-anchor="middle" font-size="${calcFs}" font-weight="850" fill="var(--fg)">${calcStr}</text>
          <text x="376" y="221" text-anchor="middle" font-size="${indFs}" fill="var(--muted)">${cfg.indicatorNote}</text>
        `;

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'V = ' + vBuret.toFixed(2) + ' mL • Bước ' + stage + '/4')}
          ${leftBench}
          ${rightPanel}
          ${foot}
        `;

        ui.readout.innerHTML = stage < 4
          ? `<b>Thực hành chuẩn độ:</b> Đã nhỏ <code>${vBuret.toFixed(2)} mL</code> dung dịch chuẩn • ${cfg.indicatorNote}`
          : `<b>Kết quả phân tích định lượng:</b> <b>${cfg.stage4Banner}</b>`;
      }

      ui.slider.addEventListener('input', () => {
        vBuret = parseFloat(ui.slider.value);
        render();
      });

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = clamp(st, 0, 4);
        vBuret = cfg.stageVals[stage];
        ui.slider.value = String(vBuret);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  /* ========================================================================
     ENGINE 401: TRƯỜNG TINH THỂ BÁT DIỆN 3D [ML₆]ⁿ⁺, UV-VIS & ĐỘNG HỌC PHÓNG XẠ
     ======================================================================== */
  function createComplexOrDecayLab(cfg) {
    return function (mountEl) {
      let stage = 0;
      let val = cfg.stageVals[0];
      const ui = mountShell(mountEl, cfg.sliderLbl, cfg.min, cfg.max, cfg.step, val, cfg.unit);

      function render() {
        ui.valEl.textContent = Number(val).toFixed(cfg.dec) + (cfg.unit ? ' ' + cfg.unit : '');
        let mainSvg = '';

        if (cfg.mode === 'decay') {
          // 401-3: Radioactive U-238 -> Pb-206 decay & ingrowth curves in Zircon crystal
          const gx0 = 216, gx1 = 488, gy0 = 204, gy1 = 64;
          const tHalf = 4.47;
          const lam = Math.LN2 / tHalf;
          const mapX = (t) => gx0 + (t / cfg.max) * (gx1 - gx0);
          const mapY = (f) => gy0 - f * (gy0 - gy1);
          const ptsU = [], ptsPb = [];
          for (let i = 0; i <= 60; i++) {
            const tt = (i / 60) * cfg.max;
            const fu = Math.exp(-lam * tt);
            ptsU.push(`${mapX(tt).toFixed(1)},${mapY(fu).toFixed(1)}`);
            ptsPb.push(`${mapX(tt).toFixed(1)},${mapY(1 - fu).toFixed(1)}`);
          }
          const fuCur = Math.exp(-lam * val);
          const ratioCur = (1 - fuCur) / fuCur;
          const cx = mapX(val);
          const yTicks = [0, 0.5, 1.0].map(f => {
            const yy = mapY(f);
            return `<line x1="${gx0 - 4}" y1="${yy.toFixed(1)}" x2="${gx0}" y2="${yy.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2"/><text x="${gx0 - 6}" y="${(yy + 3.2).toFixed(1)}" text-anchor="end" font-size="9.0" fill="var(--muted)">${Math.round(f * 100)}%</text>`;
          }).join('');

          mainSvg = `
            <rect x="14" y="42" width="160" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="94" y="59" text-anchor="middle" font-size="10.0" font-weight="850" fill="var(--fg)">Tinh thể Zircon ZrSiO₄</text>
            <polygon points="94,72 142,108 126,184 62,184 46,108" fill="rgba(14,165,233,0.13)" stroke="#0284c7" stroke-width="1.9"/>
            <line x1="46" y1="108" x2="142" y2="108" stroke="#0284c7" stroke-width="1.0" opacity="0.32"/>
            <line x1="94" y1="72" x2="62" y2="184" stroke="#0284c7" stroke-width="1.0" opacity="0.26"/>
            <line x1="94" y1="72" x2="126" y2="184" stroke="#0284c7" stroke-width="1.0" opacity="0.26"/>
            <text x="94" y="122" text-anchor="middle" font-size="9.7" font-weight="900" fill="#0284c7">²³⁸U còn: ${(fuCur * 100).toFixed(1)}%</text>
            <text x="94" y="143" text-anchor="middle" font-size="9.7" font-weight="900" fill="#dc2626">²⁰⁶Pb sinh: ${((1 - fuCur) * 100).toFixed(1)}%</text>
            <text x="94" y="167" text-anchor="middle" font-size="9.5" font-weight="850" fill="#d97706">Pb / U = ${ratioCur.toFixed(3)}</text>
            <text x="94" y="216" text-anchor="middle" font-size="9.2" fill="var(--muted)">Bảo toàn: N₀ = N(U) + N(Pb)</text>

            <rect x="182" y="42" width="324" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="54" stroke="var(--fg)" stroke-width="1.4"/>
            <polygon points="${gx0},50 ${gx0 - 3},56 ${gx0 + 3},56" fill="var(--fg)"/>
            <line x1="${gx0}" y1="${gy0}" x2="${gx1 + 4}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
            <polygon points="${gx1 + 8},${gy0} ${gx1 + 2},${gy0 - 3} ${gx1 + 2},${gy0 + 3}" fill="var(--fg)"/>
            ${yTicks}
            <polyline points="${ptsU.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.4"/>
            <polyline points="${ptsPb.join(' ')}" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5,3"/>
            <line x1="${cx.toFixed(1)}" y1="${gy1}" x2="${cx.toFixed(1)}" y2="${gy0}" stroke="#059669" stroke-width="1.5" stroke-dasharray="3,3"/>
            <circle cx="${cx.toFixed(1)}" cy="${mapY(fuCur).toFixed(1)}" r="4.8" fill="#0284c7" stroke="#fff"/>
            <circle cx="${cx.toFixed(1)}" cy="${mapY(1 - fuCur).toFixed(1)}" r="4.8" fill="#dc2626" stroke="#fff"/>
            <text x="${gx1 - 6}" y="${gy1 + 12}" text-anchor="end" font-size="9.3" font-weight="850" fill="#0284c7">— Hạt mẹ ²³⁸U(t)</text>
            <text x="${gx1 - 6}" y="${gy1 + 28}" text-anchor="end" font-size="9.3" font-weight="850" fill="#dc2626">-- Hạt con ²⁰⁶Pb(t)</text>
            <text x="${gx1}" y="${gy0 + 18}" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--muted)">Thời gian địa chất t (tỷ năm)</text>
          `;
        } else {
          // Octahedral Crystal Field Splitting Diagram + 3D [ML6]n+ Complex & UV-Vis A(lambda) (401-1, 401-2, 401-4)
          const normV = clamp((val - cfg.min) / Math.max(1e-6, cfg.max - cfg.min), 0, 1);
          const splitHalf = clamp(24 + normV * 24, 23, 48);
          const baryY = 142;
          const egY = baryY - splitHalf * 0.92;
          const t2gY = baryY + splitHalf * 0.72;
          const isLowSpin = cfg.canSwitchSpin ? (val > cfg.spinCross) : cfg.defaultLowSpin;

          const occ = cfg.getOccupancy(isLowSpin, stage);
          const drawOrbital = (ox, oy, up, dn) => `
            <line x1="${ox - 10}" y1="${oy.toFixed(1)}" x2="${ox + 10}" y2="${oy.toFixed(1)}" stroke="var(--fg)" stroke-width="2.4"/>
            ${up ? drawSpinArrowSvg(dn ? ox - 3.8 : ox, oy - 7.5, true, '#0284c7') : ''}
            ${dn ? drawSpinArrowSvg(ox + 3.8, oy - 7.5, false, '#dc2626') : ''}
          `;

          const t2gSvg = [0, 1, 2].map(i => drawOrbital(130 + i * 28, t2gY, occ.t2gUp[i], occ.t2gDn[i])).join('');
          const egSvg = [0, 1].map(i => drawOrbital(144 + i * 32, egY, occ.egUp[i], occ.egDn[i])).join('');
          const diagTitleFs = clamp(250 / Math.max(1, cfg.diagramTitle.length * 0.58), 9.0, 10.0).toFixed(2);

          // 3D Octahedral Complex [ML6]n+ coordinates inside Right Card (x = 290..506)
          const mCx = 342, mCy = 104;
          const ligCol = isLowSpin ? '#059669' : '#0284c7';
          const ligPts = [
            [mCx, mCy - 29], [mCx, mCy + 29],
            [mCx - 26, mCy + 8], [mCx + 20, mCy + 11],
            [mCx + 26, mCy - 8], [mCx - 20, mCy - 11]
          ];
          const octWireSvg = `
            <polygon points="${ligPts[2][0]},${ligPts[2][1]} ${ligPts[3][0]},${ligPts[3][1]} ${ligPts[4][0]},${ligPts[4][1]} ${ligPts[5][0]},${ligPts[5][1]}" fill="rgba(124,58,237,0.06)" stroke="var(--muted)" stroke-width="1.0" stroke-dasharray="2.5,2"/>
            ${[2, 3, 4, 5].map(k => `
              <line x1="${ligPts[0][0]}" y1="${ligPts[0][1]}" x2="${ligPts[k][0]}" y2="${ligPts[k][1]}" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2,2" opacity="0.7"/>
              <line x1="${ligPts[1][0]}" y1="${ligPts[1][1]}" x2="${ligPts[k][0]}" y2="${ligPts[k][1]}" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2,2" opacity="0.7"/>
              <line x1="${mCx}" y1="${mCy}" x2="${ligPts[k][0]}" y2="${ligPts[k][1]}" stroke="var(--fg)" stroke-width="1.6"/>
            `).join('')}
            <line x1="${mCx}" y1="${ligPts[0][1]}" x2="${mCx}" y2="${ligPts[1][1]}" stroke="var(--fg)" stroke-width="1.7"/>
            ${ligPts.map(([lx, ly]) => `<circle cx="${lx}" cy="${ly}" r="4.6" fill="${ligCol}" stroke="#fff" stroke-width="1.0"/>`).join('')}
            <circle cx="${mCx}" cy="${mCy}" r="8.8" fill="${cfg.complexColor(isLowSpin, val)}" stroke="#fff" stroke-width="1.4"/>
          `;

          // Compact UV-Vis Absorption Peak A(lambda) on top-right (x = 404..494, y = 76..128)
          const uvX0 = 404, uvX1 = 492, uvY0 = 128;
          const peakU = cfg.unit === 'nm' ? ((498 - cfg.min) / (cfg.max - cfg.min)) : (isLowSpin ? 0.28 : 0.68);
          const curU = cfg.unit === 'nm' ? normV : peakU;
          const uvPts = [];
          for (let i = 0; i <= 24; i++) {
            const u = i / 24;
            const amp = 42 * Math.exp(-Math.pow((u - peakU) / 0.20, 2));
            uvPts.push(`${(uvX0 + u * (uvX1 - uvX0)).toFixed(1)},${(uvY0 - 3 - amp).toFixed(1)}`);
          }
          const curUvX = uvX0 + curU * (uvX1 - uvX0);
          const curUvY = uvY0 - 3 - 42 * Math.exp(-Math.pow((curU - peakU) / 0.20, 2));

          const rL0 = `${cfg.complexFormula(isLowSpin)} • ${cfg.rightLine1(isLowSpin, val, stage)}`;
          const rL2 = cfg.rightLine2(isLowSpin, val, stage);
          const rL3 = cfg.rightLine3(isLowSpin, val, stage);
          const rFs0 = clamp(200 / Math.max(1, rL0.length * 0.58), 9.0, 9.5).toFixed(2);
          const rFs2 = clamp(200 / Math.max(1, rL2.length * 0.57), 9.0, 9.5).toFixed(2);
          const rFs3 = clamp(200 / Math.max(1, rL3.length * 0.57), 9.0, 9.4).toFixed(2);

          mainSvg = `
            <!-- Left CFT Orbital Splitting Card (x = 14..282, 0px bleed!) -->
            <rect x="14" y="42" width="268" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="148" y="58" text-anchor="middle" font-size="${diagTitleFs}" font-weight="900" fill="var(--fg)">${cfg.diagramTitle}</text>
            <line x1="22" y1="${baryY}" x2="74" y2="${baryY}" stroke="var(--muted)" stroke-width="2.4"/>
            <text x="20" y="${baryY - 13}" font-size="9.0" font-weight="800" fill="var(--muted)">Tự do (${cfg.dCount})</text>
            <line x1="74" y1="${baryY}" x2="116" y2="${egY.toFixed(1)}" stroke="var(--border-bright)" stroke-dasharray="3,3"/>
            <line x1="74" y1="${baryY}" x2="116" y2="${t2gY.toFixed(1)}" stroke="var(--border-bright)" stroke-dasharray="3,3"/>
            <line x1="116" y1="${baryY}" x2="272" y2="${baryY}" stroke="var(--border)" stroke-dasharray="4,4"/>
            ${egSvg}
            ${t2gSvg}
            <text x="160" y="${(t2gY + 14).toFixed(1)}" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">dxy  dyz  dxz</text>
            <text x="274" y="${(egY + 3.5).toFixed(1)}" text-anchor="end" font-size="9.3" font-weight="900" fill="#d97706">eg (+0.6Δo)</text>
            <text x="274" y="${(t2gY + 3.5).toFixed(1)}" text-anchor="end" font-size="9.3" font-weight="900" fill="#059669">t₂g (−0.4Δo)</text>
            <!-- Double arrow for Delta-o -->
            <line x1="112" y1="${(egY + 5).toFixed(1)}" x2="112" y2="${(t2gY - 5).toFixed(1)}" stroke="#7c3aed" stroke-width="1.8"/>
            <polygon points="112,${egY.toFixed(1)} 109,${(egY + 6).toFixed(1)} 115,${(egY + 6).toFixed(1)}" fill="#7c3aed"/>
            <polygon points="112,${t2gY.toFixed(1)} 109,${(t2gY - 6).toFixed(1)} 115,${(t2gY - 6).toFixed(1)}" fill="#7c3aed"/>
            <text x="107" y="${((egY + t2gY) / 2 + 10.5).toFixed(1)}" text-anchor="end" font-size="9.4" font-weight="900" fill="#7c3aed">Δo</text>

            <!-- Right 3D Octahedral Complex [ML6]n+ & UV-Vis A(lambda) Card (x = 290..506) -->
            <rect x="290" y="42" width="216" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="398" y="58" text-anchor="middle" font-size="9.9" font-weight="900" fill="#7c3aed">${cfg.rightTitle}</text>
            ${octWireSvg}
            <line x1="${uvX0}" y1="${uvY0}" x2="${uvX0}" y2="76" stroke="var(--fg)" stroke-width="1.2"/>
            <line x1="${uvX0}" y1="${uvY0}" x2="${uvX1}" y2="${uvY0}" stroke="var(--fg)" stroke-width="1.2"/>
            <polyline points="${uvPts.join(' ')}" fill="none" stroke="#7c3aed" stroke-width="2.0"/>
            <circle cx="${curUvX.toFixed(1)}" cy="${curUvY.toFixed(1)}" r="3.8" fill="#dc2626" stroke="#fff" stroke-width="1.1"/>
            <text x="448" y="74" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">Phổ A(λ)</text>

            <text x="398" y="156" text-anchor="middle" font-size="${rFs0}" font-weight="850" fill="var(--fg)">${rL0}</text>
            <text x="398" y="180" text-anchor="middle" font-size="${rFs2}" font-weight="800" fill="#0284c7">${rL2}</text>
            <text x="398" y="206" text-anchor="middle" font-size="${rFs3}" font-weight="750" fill="#d97706">${rL3}</text>
          `;
        }

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4')}
          ${mainSvg}
          ${foot}
        `;
        ui.readout.innerHTML = stage < 4
          ? `<b>Thông số phức chất / hạt nhân:</b> ${cfg.readoutPre}`
          : `<b>Kết quả nghiệm thu:</b> <b>${cfg.stage4Banner}</b>`;
      }

      ui.slider.addEventListener('input', () => {
        val = parseFloat(ui.slider.value);
        render();
      });

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = clamp(st, 0, 4);
        val = cfg.stageVals[stage];
        ui.slider.value = String(val);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  /* ========================================================================
     ENGINE 402: PIN ĐIỆN HÓA NERNST, ĐỒ THỊ ĐIỆN PHÂN & LATIMER – FROST
     ======================================================================== */
  function createElectrochemLab(cfg) {
    return function (mountEl) {
      let stage = 0;
      let param = cfg.stageVals[0];
      const ui = mountShell(mountEl, cfg.sliderLbl, cfg.min, cfg.max, cfg.step, param, cfg.unit);

      function render() {
        ui.valEl.textContent = Number(param).toFixed(cfg.dec) + (cfg.unit ? ' ' + cfg.unit : '');
        let bodySvg = '';

        if (cfg.mode === 'cell') {
          // Authentic Two-Beaker Galvanic Cell with Salt Bridge Ion Migration & Digital Voltmeter
          const eVal = cfg.calcE(param);
          const hideAns = (stage === 0 && Math.abs(param - cfg.ansParam) < 1e-4);
          const voltStr = hideAns ? 'E = ? V' : `E = ${eVal.toFixed(3)} V`;
          const n1Str = stage >= 1 ? cfg.nernstStep1 : 'Xác định E°(pin) và số e trao đổi n';
          const n2Str = stage >= 2 ? cfg.nernstStep2(param) : 'Thiết lập thương số phản ứng Q';
          const n3Str = stage >= 3 ? cfg.nernstStep3(param) : 'Tính số hạng logarit (0.0592/n)·log Q';

          bodySvg = `
            <rect x="14" y="42" width="292" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <!-- Voltmeter & External Wire with Electron Flow Arrows -->
            <polyline points="67,104 67,62 128,62" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
            <polyline points="192,62 253,62 253,104" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
            <polygon points="103,62 96,58.5 96,65.5" fill="#0284c7"/>
            <polygon points="225,62 218,58.5 218,65.5" fill="#0284c7"/>
            <rect x="128" y="48" width="64" height="26" rx="6" fill="var(--card)" stroke="#059669" stroke-width="1.8"/>
            <text x="160" y="65" text-anchor="middle" font-size="9.5" font-weight="900" fill="#059669">${voltStr}</text>
            <text x="98" y="55" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0284c7">e⁻</text>
            <text x="222" y="55" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0284c7">e⁻</text>

            <!-- Left Anode Glass Beaker -->
            <path d="M 34 118 L 34 198 Q 34 204 40 204 L 122 204 Q 128 204 128 198 L 128 118" fill="none" stroke="var(--fg)" stroke-width="1.6"/>
            <path d="M 36 134 Q 81 137 126 134 L 126 197 Q 126 202 120 202 L 42 202 Q 36 202 36 197 Z" fill="rgba(56,189,248,0.18)"/>
            <polygon points="56,104 78,104 78,190 56,190" fill="#64748b" stroke="var(--fg)" stroke-width="1.2"/>
            <circle cx="94" cy="176" r="3.2" fill="#0284c7" opacity="0.65"/>
            <circle cx="108" cy="186" r="3.2" fill="#0284c7" opacity="0.65"/>
            <text x="67" y="152" text-anchor="middle" font-size="9.4" font-weight="900" fill="#fff">${cfg.anodeSym}</text>
            <text x="81" y="221" text-anchor="middle" font-size="9.1" font-weight="800" fill="#dc2626">Anot (−): ${cfg.anodeTxt}</text>

            <!-- Right Cathode Glass Beaker -->
            <path d="M 192 118 L 192 198 Q 192 204 198 204 L 280 204 Q 286 204 286 198 L 286 118" fill="none" stroke="var(--fg)" stroke-width="1.6"/>
            <path d="M 194 134 Q 239 137 284 134 L 284 197 Q 284 202 278 202 L 200 202 Q 194 202 194 197 Z" fill="rgba(16,185,129,0.16)"/>
            <polygon points="242,104 264,104 264,190 242,190" fill="#94a3b8" stroke="var(--fg)" stroke-width="1.2"/>
            <circle cx="212" cy="176" r="3.2" fill="#059669" opacity="0.65"/>
            <circle cx="226" cy="186" r="3.2" fill="#059669" opacity="0.65"/>
            <text x="253" y="152" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0f172a">${cfg.cathodeSym}</text>
            <text x="239" y="221" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">Catot (+): ${cfg.cathodeTxt(param)}</text>

            <!-- Inverted U-Tube Salt Bridge KNO3 with Ion Migration Arrows -->
            <path d="M 110 156 L 110 96 Q 110 88 120 88 L 200 88 Q 210 88 210 96 L 210 156" fill="none" stroke="#d97706" stroke-width="8.5" stroke-linecap="round" opacity="0.40"/>
            <line x1="146" y1="88" x2="132" y2="88" stroke="#dc2626" stroke-width="1.3"/>
            <line x1="174" y1="88" x2="188" y2="88" stroke="#059669" stroke-width="1.3"/>
            <text x="160" y="105" text-anchor="middle" font-size="9.1" font-weight="850" fill="#d97706">Cầu muối KNO₃</text>

            <!-- Right Nernst Analytical Panel -->
            <rect x="314" y="42" width="192" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="410" y="61" text-anchor="middle" font-size="10.0" font-weight="900" fill="#0284c7">Phân Tích Phương Trình Nernst</text>
            <text x="410" y="89" text-anchor="middle" font-size="${clamp(178 / Math.max(1, n1Str.length * 0.57), 9.0, 9.6).toFixed(2)}" font-weight="800" fill="var(--fg)">${n1Str}</text>
            <text x="410" y="120" text-anchor="middle" font-size="${clamp(178 / Math.max(1, n2Str.length * 0.57), 9.0, 9.6).toFixed(2)}" font-weight="800" fill="#d97706">${n2Str}</text>
            <text x="410" y="152" text-anchor="middle" font-size="${clamp(178 / Math.max(1, n3Str.length * 0.57), 9.0, 9.6).toFixed(2)}" font-weight="800" fill="#7c3aed">${n3Str}</text>
            <text x="410" y="194" text-anchor="middle" font-size="${stage === 4 ? '10.8' : '9.3'}" font-weight="900" fill="#059669">${stage === 4 ? cfg.ansShort : 'Kéo thanh trượt khảo sát độ nhạy E'}</text>
          `;
        } else if (cfg.mode === 'electrolysis') {
          // 402-2: Piecewise linear electrolysis mass loss graph vs ne = It/F (0px overlap & 0px bleed!)
          const gx0 = 224, gx1 = 490, gy0 = 202, gy1 = 68;
          const ne = (5.0 * param) / 96500;
          const dmOf = (e) => {
            const cu = Math.min(0.20, e / 2) * 64;
            const h2 = Math.max(0, (e - 0.40) / 2) * 2;
            const cl2 = Math.min(0.12, e / 2) * 71;
            const o2 = Math.max(0, (e - 0.24) / 4) * 32;
            return cu + h2 + cl2 + o2;
          };
          const mapX = (e) => gx0 + (e / 0.72) * (gx1 - gx0);
          const mapY = (m) => gy0 - (m / 28) * (gy0 - gy1);
          const pts = [0, 0.24, 0.40, 0.72].map(e => `${mapX(e).toFixed(1)},${mapY(dmOf(e)).toFixed(1)}`).join(' ');
          const curDm = dmOf(ne);

          const yTicks = [0, 14, 28].map(m => {
            const yy = mapY(m);
            return `<line x1="${gx0 - 4}" y1="${yy.toFixed(1)}" x2="${gx0}" y2="${yy.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2"/><text x="${gx0 - 6}" y="${(yy + 3.2).toFixed(1)}" text-anchor="end" font-size="9.0" fill="var(--muted)">${m}</text>`;
          }).join('');

          const dmLabel = (stage === 0 && Math.abs(param - 11580) < 5) ? 'Δm = ?' : 'Δm = ' + curDm.toFixed(2) + ' g';
          const curX = mapX(ne), curY = mapY(curDm);
          const dmEnd = curX > 365;
          const dmW = dmLabel.length * 5.7;
          const dmTx = dmEnd ? clamp(curX - 8, gx0 + dmW + 6, gx1 - 6) : clamp(curX + 8, gx0 + 6, gx1 - dmW - 6);
          const dmTy = clamp(curY - 10, gy1 + 8, gy0 - 46);

          bodySvg = `
            <rect x="14" y="42" width="160" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="94" y="58" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">Bình điện phân (I = 5.0 A)</text>
            <!-- DC Battery Symbol & Leads -->
            <polyline points="56,90 56,70 88,70" fill="none" stroke="var(--fg)" stroke-width="1.5"/>
            <line x1="88" y1="65" x2="88" y2="75" stroke="#dc2626" stroke-width="2.2"/>
            <line x1="98" y1="62" x2="98" y2="78" stroke="#059669" stroke-width="2.0"/>
            <polyline points="98,70 132,70 132,90" fill="none" stroke="var(--fg)" stroke-width="1.5"/>
            <!-- Electrolytic Cell Vessel -->
            <path d="M 34 88 L 34 176 Q 34 182 40 182 L 148 182 Q 154 182 154 176 L 154 88" fill="none" stroke="var(--fg)" stroke-width="1.6"/>
            <path d="M 36 102 L 152 102 L 152 175 Q 152 180 146 180 L 42 180 Q 36 180 36 175 Z" fill="rgba(14,165,233,0.16)"/>
            <line x1="94" y1="90" x2="94" y2="180" stroke="var(--muted)" stroke-dasharray="3,3"/>
            <polygon points="50,86 62,86 62,162 50,162" fill="#b45309"/>
            <polygon points="126,86 138,86 138,162 126,162" fill="#475569"/>
            <circle cx="122" cy="128" r="2.4" fill="none" stroke="#059669" stroke-width="1.2"/>
            <circle cx="142" cy="118" r="2.6" fill="none" stroke="#059669" stroke-width="1.2"/>
            ${ne > 0.40 ? `<circle cx="66" cy="124" r="2.4" fill="none" stroke="#0284c7" stroke-width="1.2"/>` : ''}
            <text x="56" y="198" text-anchor="middle" font-size="9.1" font-weight="850" fill="#b45309">Catot: Cu${ne > 0.4 ? '+H₂' : ''}</text>
            <text x="132" y="198" text-anchor="middle" font-size="9.1" font-weight="850" fill="#059669">Anot: Cl₂${ne > 0.24 ? '+O₂' : ''}</text>
            <text x="94" y="220" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0284c7">nₑ = ${ne.toFixed(3)} mol</text>

            <rect x="182" y="42" width="324" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="192" y="57" font-size="9.3" font-weight="850" fill="var(--fg)">Δm (g)</text>
            <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="55" stroke="var(--fg)" stroke-width="1.4"/>
            <polygon points="${gx0},51 ${gx0 - 3},57 ${gx0 + 3},57" fill="var(--fg)"/>
            <line x1="${gx0}" y1="${gy0}" x2="${gx1 + 4}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
            <polygon points="${gx1 + 8},${gy0} ${gx1 + 2},${gy0 - 3} ${gx1 + 2},${gy0 + 3}" fill="var(--fg)"/>
            ${yTicks}
            ${stage >= 2 ? `<line x1="${mapX(0.24).toFixed(1)}" y1="${gy1}" x2="${mapX(0.24).toFixed(1)}" y2="${gy0}" stroke="#d97706" stroke-dasharray="3,3"/><text x="${(mapX(0.24) + 5).toFixed(1)}" y="${gy0 - 25}" font-size="9.0" font-weight="850" fill="#d97706">← Hết Cl⁻ (0.24)</text>` : ''}
            ${stage >= 3 ? `<line x1="${mapX(0.40).toFixed(1)}" y1="${gy1}" x2="${mapX(0.40).toFixed(1)}" y2="${gy0}" stroke="#7c3aed" stroke-dasharray="3,3"/><text x="${(mapX(0.40) + 5).toFixed(1)}" y="${gy0 - 8}" font-size="9.0" font-weight="850" fill="#7c3aed">← Hết Cu²⁺ (0.40)</text>` : ''}
            <polyline points="${pts}" fill="none" stroke="#0284c7" stroke-width="2.5"/>
            <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="5" fill="#dc2626" stroke="#fff" stroke-width="1.4"/>
            <text x="${gx1}" y="${gy0 + 18}" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--muted)">Số mol electron nₑ = It/F (mol)</text>
            <text x="${dmTx.toFixed(1)}" y="${dmTy.toFixed(1)}" text-anchor="${dmEnd ? 'end' : 'start'}" font-size="9.5" font-weight="900" fill="#dc2626">${dmLabel}</text>
          `;
        } else {
          // 402-4: Combined Latimer Reduction Potential Diagram + Frost Convex Peak Diagram (Cu2+ / Cu+ / Cu0)
          bodySvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="260" y="59" text-anchor="middle" font-size="10.2" font-weight="900" fill="var(--fg)">Giản Đồ Thế Khử Latimer &amp; Đồi Năng Lượng Frost Của Đồng (25 °C)</text>
            <!-- Top Latimer Diagram -->
            <rect x="44" y="74" width="72" height="32" rx="7" fill="#0284c7"/><text x="80" y="94" text-anchor="middle" font-size="10.6" font-weight="900" fill="#fff">Cu²⁺</text>
            <rect x="224" y="74" width="72" height="32" rx="7" fill="#d97706"/><text x="260" y="94" text-anchor="middle" font-size="10.6" font-weight="900" fill="#fff">Cu⁺</text>
            <rect x="404" y="74" width="72" height="32" rx="7" fill="#059669"/><text x="440" y="94" text-anchor="middle" font-size="10.6" font-weight="900" fill="#fff">Cu(r)</text>
            <line x1="118" y1="90" x2="220" y2="90" stroke="var(--fg)" stroke-width="2"/><polygon points="222,90 214,85.5 214,94.5" fill="var(--fg)"/>
            <text x="169" y="83" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">+0.153 V (1e)</text>
            <line x1="298" y1="90" x2="400" y2="90" stroke="#dc2626" stroke-width="2"/><polygon points="402,90 394,85.5 394,94.5" fill="#dc2626"/>
            <text x="349" y="83" text-anchor="middle" font-size="9.4" font-weight="900" fill="#dc2626">${stage >= 1 ? '+0.527 V (1e)' : 'E°(Cu⁺/Cu) = ?'}</text>
            <path d="M 80 108 Q 260 144 440 108" fill="none" stroke="#0284c7" stroke-width="1.7" stroke-dasharray="5,3"/>
            <polygon points="440,108 431,108 435,115" fill="#0284c7"/>
            <text x="260" y="123" text-anchor="middle" font-size="9.2" font-weight="850" fill="#0284c7">Gộp 2e: E°(Cu²⁺/Cu) = +0.340 V</text>

            <!-- Bottom-Left Frost Diagram nE° vs Oxidation State N (0, +1, +2) -->
            <line x1="48" y1="208" x2="48" y2="144" stroke="var(--fg)" stroke-width="1.3"/>
            <polygon points="48,140 45.5,146 50.5,146" fill="var(--fg)"/>
            <line x1="48" y1="208" x2="196" y2="208" stroke="var(--fg)" stroke-width="1.3"/>
            <line x1="62" y1="202" x2="182" y2="156" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3,2"/>
            <polyline points="62,202 122,162 182,156" fill="none" stroke="#d97706" stroke-width="2.2"/>
            <circle cx="62" cy="202" r="4.2" fill="#059669"/>
            <circle cx="122" cy="162" r="4.6" fill="#d97706" stroke="#dc2626" stroke-width="1.2"/>
            <circle cx="182" cy="156" r="4.2" fill="#0284c7"/>
            <text x="122" y="152" text-anchor="middle" font-size="9.0" font-weight="900" fill="#d97706">Đồi lồi Cu⁺</text>
            <text x="122" y="223" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">Frost nE° theo số OXH (0, +1, +2)</text>

            <!-- Bottom-Right Quantitative Nernst Disproportionation Ledger -->
            <text x="356" y="156" text-anchor="middle" font-size="9.3" font-weight="850" fill="var(--fg)">${stage >= 1 ? 'Bảo toàn nE°: E°(Cu⁺/Cu) = 2(0.340) − 0.153 = +0.527 V' : 'Cộng tính ΔG° = −nFE° để tìm thế nấc Cu⁺/Cu'}</text>
            <text x="356" y="182" text-anchor="middle" font-size="9.3" font-weight="850" fill="#7c3aed">${stage >= 2 ? '2Cu⁺ ⇌ Cu²⁺ + Cu (n = 1e): ΔE° = +0.374 V > 0' : 'Cu⁺ nằm trên đồi lồi Frost ⇒ Tự phân hủy!'}</text>
            <text x="356" y="208" text-anchor="middle" font-size="9.6" font-weight="900" fill="#059669">${stage >= 3 ? 'log₁₀ K = 0.374 ÷ 0.0592' + (stage === 4 ? ' = 6.32 (K ≈ 2.08×10⁶)' : '') : 'Chuyển bước để chốt hằng số cân bằng K'}</text>
          `;
        }

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4')}
          ${bodySvg}
          ${foot}
        `;
        ui.readout.innerHTML = stage < 4
          ? `<b>Thông số điện hóa:</b> ${cfg.readoutPre}`
          : `<b>Kết luận điện hóa:</b> <b>${cfg.stage4Banner}</b>`;
      }

      ui.slider.addEventListener('input', () => {
        param = parseFloat(ui.slider.value);
        render();
      });

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = clamp(st, 0, 4);
        param = cfg.stageVals[stage];
        ui.slider.value = String(param);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  /* ========================================================================
     ENGINE 403: ĐỘNG HỌC BẬC 1–2, ARRHENIUS & MICHAELIS–MENTEN
     ======================================================================== */
  function createKineticsLab(cfg) {
    return function (mountEl) {
      let stage = 0;
      let xVal = cfg.stageVals[0];
      const ui = mountShell(mountEl, cfg.sliderLbl, cfg.min, cfg.max, cfg.step, xVal, cfg.unit);

      function render() {
        ui.valEl.textContent = Number(xVal).toFixed(cfg.dec) + (cfg.unit ? ' ' + cfg.unit : '');
        const gx0 = 66, gx1 = 304, gy0 = 204, gy1 = 64;
        const mapX = (x) => gx0 + ((x - cfg.min) / (cfg.max - cfg.min)) * (gx1 - gx0);
        const mapY = (y) => gy0 - ((clamp(y, cfg.yMin, cfg.yMax) - cfg.yMin) / (cfg.yMax - cfg.yMin)) * (gy0 - gy1);

        const curvesSvg = cfg.curves.map(c => {
          const pts = [];
          for (let i = 0; i <= 60; i++) {
            const xx = cfg.min + (i / 60) * (cfg.max - cfg.min);
            pts.push(`${mapX(xx).toFixed(1)},${mapY(c.fn(xx)).toFixed(1)}`);
          }
          return `<polyline points="${pts.join(' ')}" fill="none" stroke="${c.col}" stroke-width="2.4" stroke-dasharray="${c.dash || 'none'}"/>`;
        }).join('');

        const yTicks = [0, 0.5, 1].map(u => {
          const yy = gy0 - u * (gy0 - gy1);
          return `<line x1="${gx0 - 4}" y1="${yy.toFixed(1)}" x2="${gx0}" y2="${yy.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2"/>`;
        }).join('');
        const xTicks = [0, 0.33, 0.67, 1].map(u => {
          const xx = gx0 + u * (gx1 - gx0);
          return `<line x1="${xx.toFixed(1)}" y1="${gy0}" x2="${xx.toFixed(1)}" y2="${gy0 + 3.5}" stroke="var(--muted)" stroke-width="1.2"/>`;
        }).join('');

        const mainY = cfg.curves[0].fn(xVal);
        const cx = mapX(xVal), cy = mapY(mainY);
        const s1 = cfg.side1(xVal, mainY, stage);
        const s2 = stage >= 1 ? cfg.side2 : 'Đang khảo sát dữ kiện gốc';
        const s3 = stage >= 2 ? cfg.side3 : 'Mở Bước 2 để xem hằng số';
        const s4 = stage === 4 ? cfg.ansShort : (stage === 3 ? cfg.side4 : '');

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4')}
          <rect x="14" y="42" width="308" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="54" stroke="var(--fg)" stroke-width="1.4"/>
          <polygon points="${gx0},50 ${gx0 - 3},56 ${gx0 + 3},56" fill="var(--fg)"/>
          <line x1="${gx0}" y1="${gy0}" x2="${gx1 + 4}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
          <polygon points="${gx1 + 8},${gy0} ${gx1 + 2},${gy0 - 3} ${gx1 + 2},${gy0 + 3}" fill="var(--fg)"/>
          ${yTicks}
          ${xTicks}
          <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${gy0}" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,2" opacity="0.55"/>
          <line x1="${gx0}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,2" opacity="0.55"/>
          ${stage >= 2 && cfg.guideLine ? cfg.guideLine(mapX, mapY, gx0, gx1, gy0, gy1) : ''}
          ${curvesSvg}
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>
          <text x="${gx0 - 6}" y="${gy1 + 4}" text-anchor="end" font-size="9.1" font-weight="800" fill="var(--fg)">${cfg.yLbl}</text>
          <text x="${gx1}" y="${gy0 + 18}" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--muted)">${cfg.xLbl}</text>

          <rect x="330" y="42" width="176" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="418" y="61" text-anchor="middle" font-size="10.0" font-weight="900" fill="#0284c7">${cfg.sideTitle}</text>
          <text x="418" y="90" text-anchor="middle" font-size="${clamp(162 / Math.max(1, s1.length * 0.58), 9.0, 9.5).toFixed(2)}" font-weight="800" fill="var(--fg)">${s1}</text>
          <text x="418" y="118" text-anchor="middle" font-size="${clamp(162 / Math.max(1, s2.length * 0.58), 9.0, 9.5).toFixed(2)}" font-weight="800" fill="#0d9488">${s2}</text>
          <text x="418" y="146" text-anchor="middle" font-size="${clamp(162 / Math.max(1, s3.length * 0.58), 9.0, 9.5).toFixed(2)}" font-weight="800" fill="#d97706">${s3}</text>
          ${s4 ? `<text x="418" y="178" text-anchor="middle" font-size="${clamp(162 / Math.max(1, s4.length * 0.58), 9.0, 10.2).toFixed(2)}" font-weight="900" fill="#059669">${s4}</text>` : ''}
          <!-- Molecular Kinetic Transformation Schematic -->
          <circle cx="378" cy="212" r="6" fill="#0284c7" opacity="0.85"/>
          <line x1="388" y1="212" x2="408" y2="212" stroke="var(--muted)" stroke-width="1.5"/>
          <circle cx="418" cy="212" r="6" fill="#d97706" opacity="0.85"/>
          <line x1="428" y1="212" x2="448" y2="212" stroke="#059669" stroke-width="1.5"/>
          <circle cx="458" cy="212" r="6" fill="#059669" opacity="0.9"/>
          ${foot}
        `;

        ui.readout.innerHTML = stage < 4
          ? `<b>Động học thực nghiệm:</b> <code>${cfg.xShort} = ${Number(xVal).toFixed(cfg.dec)} ${cfg.unit}</code> • ${cfg.readoutPre}`
          : `<b>Kết quả động học:</b> <b>${cfg.stage4Banner}</b>`;
      }

      ui.slider.addEventListener('input', () => {
        xVal = parseFloat(ui.slider.value);
        render();
      });

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = clamp(st, 0, 4);
        xVal = cfg.stageVals[stage];
        ui.slider.value = String(xVal);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  /* ========================================================================
     ENGINE 404: GIẢN ĐỒ LOGARIT Ksp, KẾT TỦA PHÂN ĐOẠN & TẠO PHỨC
     ======================================================================== */
  function createKspLab(cfg) {
    return function (mountEl) {
      let stage = 0;
      let pVal = cfg.stageVals[0];
      const ui = mountShell(mountEl, cfg.sliderLbl, cfg.min, cfg.max, cfg.step, pVal, cfg.unit);

      function render() {
        ui.valEl.textContent = Number(pVal).toFixed(cfg.dec) + (cfg.unit ? ' ' + cfg.unit : '');
        const gx0 = 224, gx1 = 490, gy0 = 202, gy1 = 72;
        const mapX = (x) => gx0 + ((x - cfg.min) / (cfg.max - cfg.min)) * (gx1 - gx0);
        const mapY = (ly) => gy0 - ((clamp(ly, cfg.lyMin, cfg.lyMax) - cfg.lyMin) / (cfg.lyMax - cfg.lyMin)) * (gy0 - gy1);

        // Place curve labels on guaranteed non-overlapping vertical tiers inside [gy1+18 .. gy0-8] & x <= 488
        const usedLineYs = [];
        const linesSvg = cfg.lines.map(L => {
          const pts = [];
          for (let i = 0; i <= 60; i++) {
            const xx = cfg.min + (i / 60) * (cfg.max - cfg.min);
            pts.push(`${mapX(xx).toFixed(1)},${mapY(L.fn(xx)).toFixed(1)}`);
          }
          let lyPos = clamp(mapY(L.fn(cfg.max)) - 6, gy1 + 18, gy0 - 8);
          for (const py of usedLineYs) {
            if (Math.abs(lyPos - py) < 18) {
              lyPos = (py - 19 >= gy1 + 18) ? py - 19 : clamp(py + 19, gy1 + 18, gy0 - 8);
            }
          }
          usedLineYs.push(lyPos);
          return `<polyline points="${pts.join(' ')}" fill="none" stroke="${L.col}" stroke-width="2.4"/><text x="${gx1 - 4}" y="${lyPos.toFixed(1)}" text-anchor="end" font-size="9.1" font-weight="850" fill="${L.col}">${L.lbl}</text>`;
        }).join('');

        const yTicks = [cfg.lyMin, (cfg.lyMin + cfg.lyMax) / 2, cfg.lyMax].map(yv => {
          const yy = mapY(yv);
          const lbl = Math.abs(yv) >= 1 ? yv.toFixed(1) : yv.toFixed(2);
          return `<line x1="${gx0 - 4}" y1="${yy.toFixed(1)}" x2="${gx0}" y2="${yy.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2"/><text x="${gx0 - 6}" y="${(yy + 3.2).toFixed(1)}" text-anchor="end" font-size="9.0" fill="var(--muted)">${lbl}</text>`;
        }).join('');
        const xTicks = [0, 0.5, 1].map(u => {
          const xx = gx0 + u * (gx1 - gx0);
          return `<line x1="${xx.toFixed(1)}" y1="${gy0}" x2="${xx.toFixed(1)}" y2="${gy0 + 3.5}" stroke="var(--muted)" stroke-width="1.2"/>`;
        }).join('');

        const curX = mapX(pVal);
        const pptInfo = cfg.beakerState(pVal, stage);
        const midFs = clamp(142 / Math.max(1, pptInfo.midTxt.length * 0.58), 9.0, 9.5).toFixed(2);
        const subFs = clamp(144 / Math.max(1, pptInfo.subTxt.length * 0.57), 9.0, 9.3).toFixed(2);
        const pptMound = pptInfo.pptH > 0
          ? `<path d="M 44 190 Q 68 ${190 - pptInfo.pptH * 1.15} 94 ${190 - pptInfo.pptH} Q 120 ${190 - pptInfo.pptH * 1.15} 144 190 Z" fill="${pptInfo.pptCol}" stroke="var(--border)" stroke-width="0.8"/>`
          : '';

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4')}
          <!-- Left Glass Beaker with Dropper, Solution Meniscus & Precipitate Mound (0px bleed!) -->
          <rect x="14" y="42" width="160" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="94" y="58" text-anchor="middle" font-size="9.9" font-weight="850" fill="var(--fg)">${cfg.beakerTitle}</text>
          <path d="M 90 66 L 98 66 L 96 76 L 92 76 Z" fill="var(--muted)"/>
          <circle cx="94" cy="83" r="2.3" fill="#0284c7"/>
          <path d="M 40 88 L 40 184 Q 40 192 48 192 L 140 192 Q 148 192 148 184 L 148 88" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
          <path d="M 42 112 Q 94 115 146 112 L 146 183 Q 146 190 139 190 L 49 190 Q 42 190 42 183 Z" fill="${pptInfo.solCol}"/>
          <circle cx="64" cy="128" r="2.2" fill="#0284c7" opacity="0.5"/>
          <circle cx="122" cy="130" r="2.2" fill="#059669" opacity="0.5"/>
          ${pptMound}
          <text x="94" y="150" text-anchor="middle" font-size="${midFs}" font-weight="850" fill="var(--fg)">${pptInfo.midTxt}</text>
          <text x="94" y="216" text-anchor="middle" font-size="${subFs}" font-weight="800" fill="${pptInfo.statusCol}">${pptInfo.subTxt}</text>

          <!-- Right Calibrated Log-C / Solubility Diagram -->
          <rect x="182" y="42" width="324" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="192" y="57" font-size="9.2" font-weight="850" fill="var(--fg)">${cfg.yLbl}</text>
          ${stage >= 2 && cfg.windowRect ? cfg.windowRect(mapX, gy1, gy0) : ''}
          <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="60" stroke="var(--fg)" stroke-width="1.4"/>
          <polygon points="${gx0},56 ${gx0 - 3},62 ${gx0 + 3},62" fill="var(--fg)"/>
          <line x1="${gx0}" y1="${gy0}" x2="${gx1 + 4}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
          <polygon points="${gx1 + 8},${gy0} ${gx1 + 2},${gy0 - 3} ${gx1 + 2},${gy0 + 3}" fill="var(--fg)"/>
          ${yTicks}
          ${xTicks}
          ${linesSvg}
          <line x1="${curX.toFixed(1)}" y1="${gy1}" x2="${curX.toFixed(1)}" y2="${gy0}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
          <text x="${gx1}" y="${gy0 + 18}" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--muted)">${cfg.xLbl}</text>
          ${foot}
        `;

        ui.readout.innerHTML = stage < 4
          ? `<b>Trạng thái cân bằng dị thể:</b> <code>${cfg.xShort} = ${Number(pVal).toFixed(cfg.dec)} ${cfg.unit}</code> • ${pptInfo.subTxt}`
          : `<b>Kết quả cân bằng Ksp:</b> <b>${cfg.stage4Banner}</b>`;
      }

      ui.slider.addEventListener('input', () => {
        pVal = parseFloat(ui.slider.value);
        render();
      });

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = clamp(st, 0, 4);
        pVal = cfg.stageVals[stage];
        ui.slider.value = String(pVal);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  /* ========================================================================
     ENGINE 405: CONTIG PEPTIT 3 TẦNG, VÒNG HAWORTH 3D & HÓA HỌC XANH IBUPROFEN
     ======================================================================== */
  function createBioOrgLab(cfg) {
    return function (mountEl) {
      let stage = 0;
      let val = cfg.stageVals[0];
      const ui = mountShell(mountEl, cfg.sliderLbl, cfg.min, cfg.max, cfg.step, val, cfg.unit);

      function render() {
        ui.valEl.textContent = Number(val).toFixed(cfg.dec) + (cfg.unit ? ' ' + cfg.unit : '');
        let contentSvg = '';

        if (cfg.mode === 'peptide_seq') {
          // 405-1: Clean 3-Tier Overlapping Enzymatic Contig Alignment Map (0px overlap!)
          const lv = Math.max(stage, Math.round(val));
          const slots = [
            { pos: 1, rev: stage >= 1, name: 'Val', code: '3', col: '#0284c7' },
            { pos: 2, rev: stage >= 3, name: 'Phe', code: '6', col: '#7c3aed' },
            { pos: 3, rev: stage >= 2, name: 'Lys', code: '4', col: '#0d9488' },
            { pos: 4, rev: stage >= 3, name: 'Ala', code: '2', col: '#d97706' },
            { pos: 5, rev: stage >= 3, name: 'Glu', code: '5', col: '#dc2626' },
            { pos: 6, rev: stage >= 3, name: 'Gly', code: '1', col: '#059669' }
          ];
          const boxes = slots.map((sl, i) => {
            const x = 46 + i * 74;
            return `
              ${i > 0 ? `<line x1="${x - 16}" y1="88" x2="${x}" y2="88" stroke="var(--fg)" stroke-width="2.4"/>` : ''}
              <rect x="${x}" y="71" width="58" height="34" rx="6" fill="${sl.rev ? sl.col : 'var(--card)'}" stroke="${sl.rev ? sl.col : 'var(--border-bright)'}" stroke-width="1.6"/>
              <text x="${x + 29}" y="85" text-anchor="middle" font-size="9.8" font-weight="900" fill="${sl.rev ? '#fff' : 'var(--fg)'}">${sl.rev ? sl.name : 'Gốc #' + sl.pos}</text>
              <text x="${x + 29}" y="99" text-anchor="middle" font-size="9.0" font-weight="800" fill="${sl.rev ? '#fff' : 'var(--muted)'}">${sl.rev ? 'Mã: ' + sl.code : '?'}</text>
              <line x1="${x + 29}" y1="105" x2="${x + 29}" y2="112" stroke="var(--border-bright)" stroke-width="1.1"/>
            `;
          }).join('');

          const t2LeftTxt = stage === 0
            ? 'Tầng 2: Edman PITC & Trypsin T₁ (?)'
            : (stage === 1 ? '✂ Edman PITC đầu N ⇒ #1 = Val (3)' : '✂ Edman: #1=Val(3) | T₁: #3=Lys(4)');
          const t2RightTxt = stage >= 2
            ? '✂ Trypsin T₂(4–6): Ala–Glu + Glu–Gly'
            : 'Mảnh Trypsin đầu C: T₂ (vị trí 4–6)';
          const t3LeftTxt = stage >= 3
            ? '✂ Chymo C₁: Val–Phe(6)'
            : 'Tầng 3: Chymotrypsin';
          const t3RightTxt = stage >= 3
            ? 'Chồng lấp C₂ ∩ T₂ ⇒ Lys(4)–Ala(2)–Glu(5)–Gly(1)'
            : 'Đối chiếu mảnh Chymotrypsin C₂ (3–6) với T₂ (4–6)';

          contentSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <!-- Header Row (y = 58) -->
            <text x="26" y="58" font-size="9.4" font-weight="900" fill="#0284c7">H₂N– (Đầu N)</text>
            <text x="260" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Bản Đồ Chồng Lấp Contig Giải Trình Tự</text>
            <text x="494" y="58" text-anchor="end" font-size="9.4" font-weight="900" fill="#059669">(Đầu C) –COOH</text>

            <!-- Tier 1: Hexapeptide Backbone H2N-[1]-[2]-[3]-[4]-[5]-[6]-COOH -->
            <line x1="28" y1="88" x2="46" y2="88" stroke="#0284c7" stroke-width="2.2"/>
            <circle cx="28" cy="88" r="3.0" fill="#0284c7"/>
            ${boxes}
            <line x1="474" y1="88" x2="492" y2="88" stroke="#059669" stroke-width="2.2"/>
            <circle cx="492" cy="88" r="3.0" fill="#059669"/>

            <!-- Vertical Enzymatic Cleavage Guides (strictly line+arrow, zero text collision!) -->
            ${lv >= 1 ? `<line x1="112" y1="68" x2="112" y2="119" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="3,2"/><polygon points="112,121 108.5,115 115.5,115" fill="#0284c7"/>` : ''}
            ${lv >= 2 ? `<line x1="260" y1="68" x2="260" y2="119" stroke="#0d9488" stroke-width="1.9" stroke-dasharray="3,2"/><polygon points="260,121 256.5,115 263.5,115" fill="#0d9488"/>` : ''}
            ${lv >= 3 ? `<line x1="186" y1="68" x2="186" y2="157" stroke="#7c3aed" stroke-width="1.9" stroke-dasharray="3,2"/><polygon points="186,159 182.5,153 189.5,153" fill="#7c3aed"/>` : ''}

            <!-- Tier 2 (y = 122..148): Edman PITC + Trypsin Contigs T1 & T2 -->
            <rect x="34" y="122" width="218" height="25" rx="6" fill="var(--card)" stroke="${stage >= 1 ? '#0284c7' : 'var(--border)'}" stroke-width="1.3"/>
            <text x="143" y="138" text-anchor="middle" font-size="9.1" font-weight="850" fill="${stage >= 1 ? '#0284c7' : 'var(--muted)'}">${t2LeftTxt}</text>
            <rect x="268" y="122" width="218" height="25" rx="6" fill="var(--card)" stroke="${stage >= 2 ? '#0d9488' : 'var(--border)'}" stroke-width="1.3"/>
            <text x="377" y="138" text-anchor="middle" font-size="9.1" font-weight="850" fill="${stage >= 2 ? '#0d9488' : 'var(--muted)'}">${t2RightTxt}</text>

            <!-- Tier 3 (y = 160..186): Chymotrypsin Overlapping Contigs C1 & C2 -->
            <rect x="34" y="160" width="144" height="25" rx="6" fill="var(--card)" stroke="${stage >= 3 ? '#7c3aed' : 'var(--border)'}" stroke-width="1.3"/>
            <text x="106" y="176" text-anchor="middle" font-size="9.0" font-weight="850" fill="${stage >= 3 ? '#7c3aed' : 'var(--muted)'}">${t3LeftTxt}</text>
            <rect x="194" y="160" width="292" height="25" rx="6" fill="var(--card)" stroke="${stage >= 3 ? '#059669' : 'var(--border)'}" stroke-width="1.3"/>
            <text x="340" y="176" text-anchor="middle" font-size="9.1" font-weight="850" fill="${stage >= 3 ? '#059669' : 'var(--muted)'}">${t3RightTxt}</text>

            <!-- Footer Legend Row (y = 215) -->
            <text x="260" y="215" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">${stage >= 3 ? 'Khớp 3 tầng Contig: Val(3)–Phe(6)–Lys(4)–Ala(2)–Glu(5)–Gly(1)' : 'Quy ước mã: Gly=1, Ala=2, Val=3, Lys=4, Glu=5, Phe=6'}</text>
          `;
        } else if (cfg.mode === 'haworth') {
          // 405-2: Accurate 6-Membered Pyranose Haworth Perspective Ring (upper-right O, thickened front edge, C5 -CH2OH, C1 anomeric flip)
          const pctBeta = val;
          const rot = (pctBeta / 100) * 18.7 + (1 - pctBeta / 100) * 112.2;
          const drawPyranose = (cx, cy, isBeta, pct) => `
            <!-- Pyranose Ring Plane & Back Bonds -->
            <polygon points="${cx - 22},${cy - 18} ${cx + 22},${cy - 18} ${cx + 44},${cy + 4} ${cx + 22},${cy + 24} ${cx - 22},${cy + 24} ${cx - 44},${cy + 4}" fill="var(--card)"/>
            <polyline points="${cx - 44},${cy + 4} ${cx - 22},${cy - 18} ${cx + 22},${cy - 18} ${cx + 44},${cy + 4}" fill="none" stroke="#0284c7" stroke-width="1.9"/>
            <!-- Thickened Lower-Front Haworth 3D Perspective Edge (C4-C3-C2-C1) -->
            <polygon points="${cx - 44},${cy + 4} ${cx - 21},${cy + 21.5} ${cx + 21},${cy + 21.5} ${cx + 44},${cy + 4} ${cx + 23},${cy + 26.2} ${cx - 23},${cy + 26.2}" fill="#0284c7"/>
            <!-- Upper-Right Ring Oxygen Atom -->
            <circle cx="${cx + 22}" cy="${cy - 18}" r="7.5" fill="#dc2626"/>
            <text x="${cx + 22}" y="${cy - 14.8}" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fff">O</text>
            <!-- C5 -CH2OH equatorial-up & C2, C3, C4 D-glucose axial OH ticks -->
            <line x1="${cx - 22}" y1="${cy - 18}" x2="${cx - 22}" y2="${cy - 40}" stroke="var(--fg)" stroke-width="1.8"/>
            <text x="${cx - 22}" y="${cy - 44}" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">CH₂OH</text>
            <line x1="${cx - 44}" y1="${cy + 4}" x2="${cx - 44}" y2="${cy + 19}" stroke="var(--muted)" stroke-width="1.4"/>
            <line x1="${cx - 22}" y1="${cy + 24}" x2="${cx - 22}" y2="${cy + 9}" stroke="var(--muted)" stroke-width="1.4"/>
            <line x1="${cx + 22}" y1="${cy + 24}" x2="${cx + 22}" y2="${cy + 37}" stroke="var(--muted)" stroke-width="1.4"/>
            <!-- C1 Anomeric -OH (axial-down alpha vs equatorial-up beta) -->
            <line x1="${cx + 44}" y1="${cy + 4}" x2="${cx + 44}" y2="${isBeta ? cy - 22 : cy + 30}" stroke="${isBeta ? '#059669' : '#d97706'}" stroke-width="2.5"/>
            <text x="${cx + 44}" y="${isBeta ? cy - 27 : cy + 42}" text-anchor="middle" font-size="9.4" font-weight="900" fill="${isBeta ? '#059669' : '#d97706'}">OH(${isBeta ? 'β' : 'α'})</text>
            <text x="${cx}" y="${cy + 62}" text-anchor="middle" font-size="9.3" font-weight="850" fill="var(--fg)">${isBeta ? 'β-D-Glucozơ (+18.7°)' : 'α-D-Glucozơ (+112.2°)'}</text>
            <text x="${cx}" y="${cy + 79}" text-anchor="middle" font-size="9.3" font-weight="900" fill="${isBeta ? '#059669' : '#d97706'}">Tỉ phần: ${pct.toFixed(1)}%</text>
          `;

          const angRad = ((90 - rot) * Math.PI) / 180;
          const pxPol = 458 + 14 * Math.cos(angRad), pyPol = 110 - 14 * Math.sin(angRad);

          contentSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            ${drawPyranose(102, 122, false, 100 - pctBeta)}
            <!-- Open-Chain Aldehyde Mutarotation Bridge -->
            <text x="210" y="106" text-anchor="middle" font-size="9.0" font-weight="850" fill="#7c3aed">–CH=O</text>
            <line x1="186" y1="120" x2="232" y2="120" stroke="#0284c7" stroke-width="1.8"/>
            <polygon points="235,120 228,116.5 228,123.5" fill="#0284c7"/>
            <line x1="234" y1="128" x2="188" y2="128" stroke="#0284c7" stroke-width="1.8"/>
            <polygon points="185,128 192,124.5 192,131.5" fill="#0284c7"/>
            <text x="210" y="145" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">Mở vòng</text>
            ${drawPyranose(320, 122, true, pctBeta)}

            <!-- Optical Polarimeter Readout Card -->
            <rect x="418" y="60" width="80" height="122" rx="8" fill="var(--card)" stroke="#7c3aed" stroke-width="1.5"/>
            <text x="458" y="78" text-anchor="middle" font-size="9.2" font-weight="850" fill="#7c3aed">Phân cực kế</text>
            <circle cx="458" cy="110" r="18" fill="rgba(124,58,237,0.08)" stroke="#7c3aed" stroke-width="1.3"/>
            <line x1="458" y1="110" x2="${pxPol.toFixed(1)}" y2="${pyPol.toFixed(1)}" stroke="#dc2626" stroke-width="2.2"/>
            <text x="458" y="148" text-anchor="middle" font-size="10.8" font-weight="900" fill="var(--fg)">+${rot.toFixed(1)}°</text>
            <text x="458" y="168" text-anchor="middle" font-size="9.0" font-weight="800" fill="#059669">Đích: +52.7°</text>
          `;
        } else if (cfg.mode === 'alkaline_pept') {
          // 405-3: Polymeric/Oligomeric n = 5 Monomer Rings with (n - 1) = 4 Cleaved Linkages & Glu Side-Chain -COOH (>= 18 geom!)
          const mons = [
            { lbl: 'Gly', col: '#0284c7' },
            { lbl: 'Ala', col: '#0d9488' },
            { lbl: 'Glu*', col: '#7c3aed', extraCooh: true },
            { lbl: 'Gly', col: '#0284c7' },
            { lbl: 'Ala', col: '#0d9488', termCooh: true }
          ];
          const chainSvg = mons.map((m, i) => {
            const cx = 58 + i * 74, cy = 98;
            const hex = `${cx - 19},${cy} ${cx - 10},${cy - 16} ${cx + 10},${cy - 16} ${cx + 19},${cy} ${cx + 10},${cy + 16} ${cx - 10},${cy + 16}`;
            const linkX = cx + 37;
            const bridge = i < 4 ? `
              <polyline points="${cx + 19},${cy} ${linkX},${cy + 6} ${cx + 55},${cy}" fill="none" stroke="var(--fg)" stroke-width="2.0"/>
              <line x1="${linkX}" y1="${cy - 14}" x2="${linkX}" y2="${cy + 18}" stroke="#dc2626" stroke-width="1.7" stroke-dasharray="3,2"/>
              <circle cx="${linkX}" cy="${cy - 16}" r="2.8" fill="#d97706"/>
            ` : '';
            const branch = m.extraCooh
              ? `<line x1="${cx}" y1="${cy + 16}" x2="${cx}" y2="${cy + 31}" stroke="#dc2626" stroke-width="2.2"/><circle cx="${cx}" cy="${cy + 34}" r="3.5" fill="#dc2626"/><text x="${cx}" y="${cy + 48}" text-anchor="middle" font-size="9.0" font-weight="900" fill="#dc2626">–COOH nhánh</text>`
              : (m.termCooh ? `<line x1="${cx + 19}" y1="${cy}" x2="${cx + 31}" y2="${cy}" stroke="#dc2626" stroke-width="2.0"/><circle cx="${cx + 33}" cy="${cy}" r="3.2" fill="#dc2626"/>` : '');
            return `
              <polygon points="${hex}" fill="var(--card)" stroke="${m.col}" stroke-width="1.9"/>
              <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="9.3" font-weight="900" fill="${m.col}">${m.lbl}</text>
              ${bridge}
              ${branch}
            `;
          }).join('');

          contentSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="260" y="59" text-anchor="middle" font-size="9.9" font-weight="900" fill="var(--fg)">Chuỗi n = 5 Gốc Monome &amp; Cắt (n − 1) = 4 Liên Kết Bằng NaOH Dư</text>
            ${chainSvg}
            <!-- Porcelain Evaporation Dish on Right (x = 420..492) -->
            <path d="M 424 102 Q 458 128 492 102 Z" fill="rgba(16,185,129,0.18)" stroke="#059669" stroke-width="1.8"/>
            <polygon points="438,104 452,95 466,99 478,104" fill="#059669" opacity="0.65"/>
            <line x1="458" y1="90" x2="458" y2="75" stroke="#0284c7" stroke-width="1.6"/>
            <polygon points="458,71 454.5,77 461.5,77" fill="#0284c7"/>
            <text x="458" y="130" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0284c7">${stage >= 2 ? '−0.20 H₂O↑' : 'Cô cạn'}</text>

            <!-- Bottom Clean Mass-Conservation Ledger (0px panel bleed!) -->
            <line x1="28" y1="158" x2="492" y2="158" stroke="var(--border)" stroke-dasharray="4,3"/>
            <text x="98" y="177" text-anchor="middle" font-size="9.3" font-weight="900" fill="#0284c7">0.10 mol (Gly)₂(Ala)₂Glu</text>
            <text x="98" y="196" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">${stage >= 1 ? 'M = 403 ⇒ m(P) = 40.30 g' : 'n=5 gốc − (n−1)=4 H₂O'}</text>
            <text x="98" y="216" text-anchor="middle" font-size="9.0" fill="var(--muted)">4 liên kết cắt + 2 đầu –COOH</text>

            <text x="260" y="177" text-anchor="middle" font-size="9.3" font-weight="900" fill="#d97706">+ 0.70 mol NaOH (28.0 g)</text>
            <text x="260" y="196" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">${stage >= 2 ? 'Pư: 0.60 mol | Dư: 0.10 mol' : 'Trung hòa tổng 6 nhóm axit'}</text>
            <text x="260" y="216" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${stage >= 2 ? 'Sinh 0.20 mol H₂O (3.60 g)' : 'Kiểm toán lượng H₂O tách ra'}</text>

            <text x="424" y="177" text-anchor="middle" font-size="9.3" font-weight="900" fill="#059669">⟶ Rắn khan cô cạn</text>
            <text x="424" y="196" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">GlyNa + AlaNa + GluNa₂</text>
            <text x="424" y="216" text-anchor="middle" font-size="9.8" font-weight="900" fill="#059669">${stage === 4 ? 'm(rắn) = 64.7 g' : (stage === 3 ? '40.3 + 28.0 − 3.6 g' : 'm(rắn) = ? g')}</text>
          `;
        } else {
          // 405-4: BHC 3-Step Green Catalytic Ibuprofen Pathway with Benzene Hexagon Intermediates & Brown 6-step AE comparison
          const steps = [
            { t: 'Isobutylbenzen', cond: '1.00 kmol (134 kg)', h: 'Nguyên liệu đầu', col: '#0284c7', ok: true, kind: 0 },
            { t: '1. Friedel–Crafts', cond: '(CH₃CO)₂O / HF', h: 'h₁ = 90.0%', col: '#0d9488', ok: stage >= 1, kind: 1 },
            { t: '2. Hiđro hóa', cond: 'H₂ / Raney-Ni', h: 'h₂ = 98.0%', col: '#d97706', ok: stage >= 2, kind: 2 },
            { t: '3. Cacbonyl hóa', cond: 'CO / xúc tác Pd', h: stage === 4 ? '174.42 kg Ibuprofen' : 'h₃ = 96.0%', col: '#059669', ok: stage >= 3, kind: 3 }
          ];
          const drawArStep = (cx, cy, kind, col) => {
            const bx = cx - 3;
            const hex = `${bx - 12},${cy} ${bx - 6},${cy - 10.5} ${bx + 6},${cy - 10.5} ${bx + 12},${cy} ${bx + 6},${cy + 10.5} ${bx - 6},${cy + 10.5}`;
            let rhs = '';
            if (kind === 1) {
              rhs = `<polyline points="${bx + 12},${cy} ${bx + 23},${cy} ${bx + 29},${cy + 8}" fill="none" stroke="${col}" stroke-width="1.7"/><line x1="${bx + 23}" y1="${cy}" x2="${bx + 23}" y2="${cy - 10}" stroke="#dc2626" stroke-width="1.8"/>`;
            } else if (kind === 2) {
              rhs = `<polyline points="${bx + 12},${cy} ${bx + 23},${cy} ${bx + 29},${cy + 8}" fill="none" stroke="${col}" stroke-width="1.7"/><line x1="${bx + 23}" y1="${cy}" x2="${bx + 23}" y2="${cy - 9}" stroke="#d97706" stroke-width="1.7"/><circle cx="${bx + 23}" cy="${cy - 10.5}" r="2.2" fill="#d97706"/>`;
            } else if (kind === 3) {
              rhs = `<polyline points="${bx + 12},${cy} ${bx + 22},${cy} ${bx + 30},${cy - 6}" fill="none" stroke="${col}" stroke-width="1.8"/><line x1="${bx + 22}" y1="${cy}" x2="${bx + 22}" y2="${cy + 9}" stroke="${col}" stroke-width="1.6"/><circle cx="${bx + 31.5}" cy="${cy - 7}" r="2.6" fill="#059669"/>`;
            }
            return `
              <polyline points="${bx - 29},${cy - 7} ${bx - 21},${cy} ${bx - 12},${cy}" fill="none" stroke="var(--fg)" stroke-width="1.6"/>
              <line x1="${bx - 21}" y1="${cy}" x2="${bx - 28}" y2="${cy + 7}" stroke="var(--fg)" stroke-width="1.6"/>
              <polygon points="${hex}" fill="none" stroke="${col}" stroke-width="1.7"/>
              <circle cx="${bx}" cy="${cy}" r="5.5" fill="none" stroke="${col}" stroke-width="1.2"/>
              ${rhs}
            `;
          };

          contentSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="260" y="58" text-anchor="middle" font-size="10.0" font-weight="900" fill="var(--fg)">Tổng Hợp Xanh Xúc Tác BHC 3 Bước Điều Chế Hoạt Chất Ibuprofen</text>
            ${steps.map((s, i) => {
              const x = 23 + i * 121;
              return `
                ${i > 0 ? `<line x1="${x - 12}" y1="122" x2="${x - 2}" y2="122" stroke="var(--fg)" stroke-width="1.9"/><polygon points="${x},122 ${x - 5.5},118.8 ${x - 5.5},125.2" fill="var(--fg)"/>` : ''}
                <rect x="${x}" y="68" width="109" height="110" rx="8" fill="var(--card)" stroke="${s.ok ? s.col : 'var(--border)'}" stroke-width="1.7"/>
                <text x="${x + 54.5}" y="84" text-anchor="middle" font-size="9.1" font-weight="900" fill="${s.col}">${s.t}</text>
                ${drawArStep(x + 54.5, 113, s.kind, s.col)}
                <text x="${x + 54.5}" y="146" text-anchor="middle" font-size="9.0" fill="var(--fg)">${s.cond}</text>
                <text x="${x + 54.5}" y="167" text-anchor="middle" font-size="9.1" font-weight="900" fill="${s.col}">${s.h}</text>
              `;
            }).join('')}
            <!-- Green Chemistry Atom Economy Comparison vs Brown 6-Step Route -->
            <rect x="34" y="188" width="138" height="10" rx="4" fill="#059669" opacity="0.88"/>
            <rect x="34" y="203" width="72" height="8" rx="4" fill="#d97706" opacity="0.72"/>
            <text x="180" y="197" font-size="9.1" font-weight="900" fill="#059669">BHC 3 bước xúc tác: AE = 77.4% ${stage >= 3 ? '• H(tổng) = 84.67%' : ''}</text>
            <text x="180" y="212" font-size="9.0" font-weight="750" fill="var(--muted)">Quy trình cũ Brown 6 bước: AE = 40.1% (nhiều chất thải muối)</text>
          `;
        }

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4')}
          ${contentSvg}
          ${foot}
        `;
        ui.readout.innerHTML = stage < 4
          ? `<b>Phân tích cấu trúc &amp; tổng hợp:</b> ${cfg.readoutPre}`
          : `<b>Kết quả nghiệm thu:</b> <b>${cfg.stage4Banner}</b>`;
      }

      ui.slider.addEventListener('input', () => {
        val = parseFloat(ui.slider.value);
        render();
      });

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = clamp(st, 0, 4);
        val = cfg.stageVals[stage];
        ui.slider.value = String(val);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  /* ========================================================================
     ENGINE 406: PHỔ KHỐI EI-MS, ĐỒNG VỊ HALOGEN, DBE & GIẾNG THẾ HOOKE IR
     ======================================================================== */
  function createSpectroscopyLab(cfg) {
    return function (mountEl) {
      let stage = 0;
      let cursor = cfg.stageVals[0];
      const ui = mountShell(mountEl, cfg.sliderLbl, cfg.min, cfg.max, cfg.step, cursor, cfg.unit);

      function render() {
        ui.valEl.textContent = Number(cursor).toFixed(cfg.dec) + (cfg.unit ? ' ' + cfg.unit : '');
        let specSvg = '';

        if (cfg.mode === 'ms_ir') {
          // 406-1: Calibrated IR Transmittance (left) + EI-MS Stick Spectrum with McLafferty m/z = 58 (0px overlap!)
          const irPts = [];
          for (let i = 0; i <= 64; i++) {
            const wn = 3600 - (i / 64) * 2600;
            const dipCO = 76 * Math.exp(-Math.pow((wn - 1718) / 38, 2));
            const dipCH = 34 * Math.exp(-Math.pow((wn - 2960) / 70, 2));
            const pctT = 92 - dipCO - dipCH;
            const px = 46 + (i / 64) * 188;
            const py = 194 - (pctT / 100) * 116;
            irPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
          }
          const irTicks = [3300, 1718, 1200].map(wn => {
            const tx = 46 + ((3600 - wn) / 2600) * 188;
            return `<line x1="${tx.toFixed(1)}" y1="194" x2="${tx.toFixed(1)}" y2="197.5" stroke="var(--muted)" stroke-width="1.2"/>`;
          }).join('');

          const msPeaks = [
            { mz: 15, h: 18, lbl: '15' },
            { mz: 29, h: 22, lbl: '29' },
            { mz: 43, h: 100, lbl: '43 (Base)', col: '#dc2626' },
            { mz: 58, h: 42, lbl: stage >= 3 ? '58 (Mc)' : 'm(Mc)=?', col: '#7c3aed' },
            { mz: 71, h: 16, lbl: '71' },
            { mz: 86, h: 30, lbl: '86 (M⁺•)', col: '#0284c7' }
          ];
          const mapMz = (m) => 284 + ((m - 10) / 90) * 204;
          const sticks = msPeaks.map(pk => {
            const x = mapMz(pk.mz);
            const yTop = 194 - (pk.h / 100) * 102; // Base peak yTop = 92 -> label at 85 (14px clear below title!)
            const c = pk.col || 'var(--fg)';
            return `
              <line x1="${x.toFixed(1)}" y1="194" x2="${x.toFixed(1)}" y2="${yTop.toFixed(1)}" stroke="${c}" stroke-width="${pk.col ? 2.8 : 1.8}"/>
              ${pk.col ? `<circle cx="${x.toFixed(1)}" cy="${yTop.toFixed(1)}" r="2.4" fill="${c}"/><text x="${x.toFixed(1)}" y="${(yTop - 6).toFixed(1)}" text-anchor="middle" font-size="9.1" font-weight="900" fill="${c}">${pk.lbl}</text>` : ''}
            `;
          }).join('');

          const curX = mapMz(clamp(cursor, 10, 100));

          specSvg = `
            <rect x="14" y="42" width="232" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="130" y="57" text-anchor="middle" font-size="9.9" font-weight="900" fill="var(--fg)">Phổ Hồng Ngoại IR (%T)</text>
            <line x1="46" y1="194" x2="46" y2="70" stroke="var(--fg)" stroke-width="1.2"/>
            <polygon points="46,66 43.3,71 48.7,71" fill="var(--fg)"/>
            <line x1="46" y1="194" x2="234" y2="194" stroke="var(--fg)" stroke-width="1.2"/>
            ${irTicks}
            <polyline points="${irPts.join(' ')}" fill="none" stroke="#0d9488" stroke-width="2.1"/>
            ${stage >= 2 ? `<text x="166" y="211" text-anchor="middle" font-size="9.1" font-weight="900" fill="#dc2626">1718 cm⁻¹ (C=O xeton)</text>` : `<text x="140" y="211" text-anchor="middle" font-size="9.1" fill="var(--muted)">3600 ⟶ 1000 cm⁻¹</text>`}
            <text x="130" y="226" text-anchor="middle" font-size="9.0" fill="var(--muted)">Vắng mặt O–H (3300) &amp; CHO (2720)</text>

            <rect x="254" y="42" width="252" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="380" y="57" text-anchor="middle" font-size="9.9" font-weight="900" fill="var(--fg)">Phổ Khối EI-MS (Cường Độ %)</text>
            <line x1="284" y1="194" x2="284" y2="70" stroke="var(--fg)" stroke-width="1.2"/>
            <polygon points="284,66 281.3,71 286.7,71" fill="var(--fg)"/>
            <line x1="284" y1="194" x2="490" y2="194" stroke="var(--fg)" stroke-width="1.2"/>
            <polygon points="494,194 489,191.3 489,196.7" fill="var(--fg)"/>
            ${sticks}
            <line x1="${curX.toFixed(1)}" y1="72" x2="${curX.toFixed(1)}" y2="194" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3,3"/>
            <text x="386" y="212" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">Tỉ số m/z (con trỏ quét: ${cursor})</text>
            <text x="386" y="227" text-anchor="middle" font-size="9.2" font-weight="850" fill="#0284c7">${stage >= 1 ? 'CTPT: C₅H₁₀O (DBE = 1)' : 'M⁺• = 86 • %C = 69.77%, %H = 11.63%'}</text>
          `;
        } else if (cfg.mode === 'isotope_ms') {
          // 406-2: Cl-CH2-CH2-Br Halogen Molecular Structure + M : M+2 : M+4 = 3 : 4 : 1 Isotopic Multiplet (>= 18 geom!)
          const bars = [
            { mz: 142, sub: '³⁵Cl⁷⁹Br', rel: 75, ratioTxt: stage >= 1 ? '3/8' : '?' },
            { mz: 144, sub: '³⁵Cl⁸¹Br+³⁷Cl⁷⁹Br', rel: 100, ratioTxt: stage >= 2 ? '4/8 (Base)' : '?' },
            { mz: 146, sub: '³⁷Cl⁸¹Br', rel: 25, ratioTxt: stage >= 3 ? '1/8' : '?' }
          ];
          const yTicks = [25, 50, 75, 100].map(p => {
            const yy = 194 - p * 1.02;
            return `<line x1="248" y1="${yy.toFixed(1)}" x2="252" y2="${yy.toFixed(1)}" stroke="var(--muted)" stroke-width="1.2"/>`;
          }).join('');

          specSvg = `
            <!-- Left Card: Molecular Halogen Structure Cl-CH2-CH2-Br -->
            <rect x="14" y="42" width="194" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="111" y="58" text-anchor="middle" font-size="9.7" font-weight="900" fill="var(--fg)">Phân Tử 1-Bromo-2-cloetan</text>
            <!-- Skeletal bonds & atoms Cl - C1(H2) - C2(H2) - Br -->
            <line x1="50" y1="118" x2="90" y2="118" stroke="#059669" stroke-width="2.3"/>
            <line x1="90" y1="118" x2="132" y2="118" stroke="var(--fg)" stroke-width="2.4"/>
            <line x1="132" y1="118" x2="172" y2="118" stroke="#dc2626" stroke-width="2.3"/>
            <line x1="90" y1="118" x2="90" y2="88" stroke="var(--muted)" stroke-width="1.6"/>
            <line x1="90" y1="118" x2="90" y2="148" stroke="var(--muted)" stroke-width="1.6"/>
            <line x1="132" y1="118" x2="132" y2="88" stroke="var(--muted)" stroke-width="1.6"/>
            <line x1="132" y1="118" x2="132" y2="148" stroke="var(--muted)" stroke-width="1.6"/>
            <circle cx="90" cy="83" r="5.5" fill="var(--card)" stroke="var(--muted)" stroke-width="1.2"/>
            <circle cx="90" cy="153" r="5.5" fill="var(--card)" stroke="var(--muted)" stroke-width="1.2"/>
            <circle cx="132" cy="83" r="5.5" fill="var(--card)" stroke="var(--muted)" stroke-width="1.2"/>
            <circle cx="132" cy="153" r="5.5" fill="var(--card)" stroke="var(--muted)" stroke-width="1.2"/>
            <circle cx="90" cy="118" r="7" fill="#334155"/><circle cx="132" cy="118" r="7" fill="#334155"/>
            <circle cx="46" cy="118" r="12" fill="#059669"/><text x="46" y="121.5" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fff">Cl</text>
            <circle cx="176" cy="118" r="13.5" fill="#dc2626"/><text x="176" y="121.5" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fff">Br</text>
            <text x="111" y="182" text-anchor="middle" font-size="9.1" font-weight="850" fill="#059669">³⁵Cl : ³⁷Cl = 3 : 1 (75% : 25%)</text>
            <text x="111" y="200" text-anchor="middle" font-size="9.1" font-weight="850" fill="#dc2626">⁷⁹Br : ⁸¹Br = 1 : 1 (50% : 50%)</text>
            <text x="111" y="219" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">Đa thức: (3 + x)(1 + x)</text>

            <!-- Right Card: Calibrated EI-MS Isotopic Multiplet Spectrum -->
            <rect x="216" y="42" width="290" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="361" y="58" text-anchor="middle" font-size="9.8" font-weight="900" fill="var(--fg)">Cụm Đồng Vị [M : M+2 : M+4]⁺• Trên EI-MS</text>
            <line x1="252" y1="194" x2="252" y2="70" stroke="var(--fg)" stroke-width="1.3"/>
            <polygon points="252,66 249.2,71 254.8,71" fill="var(--fg)"/>
            <line x1="252" y1="194" x2="486" y2="194" stroke="var(--fg)" stroke-width="1.3"/>
            <polygon points="490,194 485,191.2 485,196.8" fill="var(--fg)"/>
            ${yTicks}
            ${bars.map((b, i) => {
              const x = 294 + i * 74;
              const h = stage === 0 ? 54 : Math.round(b.rel * 1.00);
              const col = ['#0284c7', '#dc2626', '#7c3aed'][i];
              return `
                <line x1="${x}" y1="194" x2="${x}" y2="${194 - h}" stroke="${col}" stroke-width="6" stroke-linecap="round" opacity="${stage === 0 ? 0.38 : 0.92}"/>
                <circle cx="${x}" cy="${194 - h}" r="3.6" fill="${col}"/>
                <text x="${x}" y="${185 - h}" text-anchor="middle" font-size="9.3" font-weight="900" fill="${col}">${b.ratioTxt}</text>
                <text x="${x}" y="209" text-anchor="middle" font-size="9.2" font-weight="900" fill="var(--fg)">${b.mz}</text>
                <text x="${x}" y="223" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">${b.sub}</text>
              `;
            }).join('')}
          `;
        } else if (cfg.mode === 'dbe_calc') {
          // 406-3: DBE & Nitrogen Rule Ring + Pi-Bond Structural Decomposer for C12H17ClN2O2 (>= 16 geom, 0 Stage-0 '5' spoiler!)
          const stepCur = Math.max(stage, Math.round(cursor));
          const bx = 312, by = 124;
          const hexPts = `${bx - 22},${by} ${bx - 11},${by - 19} ${bx + 11},${by - 19} ${bx + 22},${by} ${bx + 11},${by + 19} ${bx - 11},${by + 19}`;

          specSvg = `
            <rect x="14" y="42" width="234" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="131" y="59" text-anchor="middle" font-size="9.8" font-weight="900" fill="#0284c7">Kiểm Toán Hóa Trị (Mức ${Math.round(cursor)}/4)</text>
            <circle cx="32" cy="83" r="3.2" fill="var(--fg)"/><text x="42" y="86.5" font-size="9.2" font-weight="${stepCur >= 1 ? '850' : '650'}" fill="var(--fg)">Cacbon (IV): C = 12</text>
            <circle cx="32" cy="107" r="3.2" fill="#0284c7"/><text x="42" y="110.5" font-size="9.2" font-weight="${stepCur >= 1 ? '850' : '650'}" fill="#0284c7">H + Cl (I): 17 + 1 = 18</text>
            <circle cx="32" cy="131" r="3.2" fill="#d97706"/><text x="42" y="134.5" font-size="9.2" font-weight="850" fill="#d97706">Nitơ (III): N = 2 (trừ N!)</text>
            <circle cx="32" cy="155" r="3.2" fill="var(--muted)"/><text x="42" y="158.5" font-size="9.2" fill="var(--muted)">Oxy (II): O = 2 (0 đổi DBE)</text>
            <line x1="28" y1="173" x2="234" y2="173" stroke="var(--border)" stroke-dasharray="3,2"/>
            <text x="131" y="194" text-anchor="middle" font-size="9.5" font-weight="900" fill="#059669">${stage >= 2 ? 'DBE = 12 + 1 − (18 − 2)/2' : 'DBE = C + 1 − (H + X − N)/2'}</text>
            <text x="131" y="216" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">${stage === 4 ? '⇒ Tổng vòng + liên kết π = 5' : 'Cộng gộp hóa trị tương đương H'}</text>

            <rect x="256" y="42" width="250" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="381" y="59" text-anchor="middle" font-size="9.8" font-weight="900" fill="#7c3aed">Phân Rã Vòng + Liên Kết π &amp; Quy Tắc N</text>
            <!-- Explicit Benzene Ring (1 ring + 3 pi bonds) + Amide -C(=O)-NH- (+1 pi) + Cl, OH, NR2 -->
            <polygon points="${hexPts}" fill="var(--card)" stroke="#0284c7" stroke-width="2.0" opacity="${stage >= 3 ? '1' : '0.55'}"/>
            <line x1="${bx - 16}" y1="${by - 1}" x2="${bx - 8}" y2="${by - 14}" stroke="#0284c7" stroke-width="1.7"/>
            <line x1="${bx + 9}" y1="${by - 14}" x2="${bx + 17}" y2="${by - 1}" stroke="#0284c7" stroke-width="1.7"/>
            <line x1="${bx - 8}" y1="${by + 14}" x2="${bx + 9}" y2="${by + 14}" stroke="#0284c7" stroke-width="1.7"/>
            <!-- Amide group attached right -->
            <polyline points="${bx + 22},${by} ${bx + 46},${by} ${bx + 62},${by + 12} ${bx + 82},${by + 4}" fill="none" stroke="var(--fg)" stroke-width="1.9"/>
            <line x1="${bx + 44}" y1="${by}" x2="${bx + 44}" y2="${by - 18}" stroke="#dc2626" stroke-width="1.8"/>
            <line x1="${bx + 48}" y1="${by}" x2="${bx + 48}" y2="${by - 18}" stroke="#dc2626" stroke-width="1.8"/>
            <circle cx="${bx + 46}" cy="${by - 22}" r="4.5" fill="#dc2626"/>
            <circle cx="${bx + 62}" cy="${by + 12}" r="4.5" fill="#d97706"/>
            <!-- Saturated Cl & OH substituents (0 pi) -->
            <line x1="${bx - 22}" y1="${by}" x2="${bx - 36}" y2="${by}" stroke="#059669" stroke-width="1.8"/>
            <circle cx="${bx - 39}" cy="${by}" r="4.5" fill="#059669"/>

            <text x="442" y="102" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0284c7">${stage >= 3 ? 'Benzen: 1 vòng + 3π' : 'Nhân thơm (?)'}</text>
            <text x="442" y="124" text-anchor="middle" font-size="9.1" font-weight="850" fill="#dc2626">${stage >= 3 ? 'Amit C=O: +1π' : 'Nhóm C=O (?)'}</text>
            <text x="442" y="146" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">–Cl, –OH, amin: 0π</text>
            <line x1="270" y1="173" x2="492" y2="173" stroke="var(--border)" stroke-dasharray="3,2"/>
            <text x="381" y="194" text-anchor="middle" font-size="9.2" font-weight="850" fill="var(--fg)">Quy tắc Nitơ: 2 nguyên tử N (số chẵn)</text>
            <text x="381" y="216" text-anchor="middle" font-size="9.3" font-weight="900" fill="#059669">${stage >= 3 ? '⇒ Khối lượng danh định M = 256 (chẵn!)' : 'Kiểm chứng tính chẵn lẻ phân tử khối M'}</text>
          `;
        } else {
          // 406-4: Morse/Harmonic Potential Parabola V(r) Comparing C-1H vs Heavier C-2D Vibrational Levels & FT-IR Shift (>= 18 geom!)
          const isDeut = cursor >= 1.5;
          const gx0 = 240, gx1 = 490, gy0 = 196, gy1 = 68;
          const mapW = (w) => gx0 + ((3500 - w) / 1700) * (gx1 - gx0);
          const ptsCH = [], ptsCD = [];
          for (let i = 0; i <= 70; i++) {
            const w = 3500 - (i / 70) * 1700;
            const yCH = gy1 + 8 + 102 * Math.exp(-Math.pow((w - 3020) / 36, 2));
            const yCD = gy1 + 8 + 102 * Math.exp(-Math.pow((w - 2216) / 36, 2));
            ptsCH.push(`${mapW(w).toFixed(1)},${yCH.toFixed(1)}`);
            ptsCD.push(`${mapW(w).toFixed(1)},${yCD.toFixed(1)}`);
          }
          const irTicks = [3400, 3020, 2600, 2200, 1800].map(w => {
            const xx = mapW(w);
            return `<line x1="${xx.toFixed(1)}" y1="${gy0}" x2="${xx.toFixed(1)}" y2="${gy0 + 3.5}" stroke="var(--muted)" stroke-width="1.2"/>`;
          }).join('');

          specSvg = `
            <!-- Left Card: Spring Oscillator + Morse/Harmonic Potential Well V(r) -->
            <rect x="14" y="42" width="198" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="113" y="58" text-anchor="middle" font-size="9.7" font-weight="900" fill="var(--fg)">Giếng Thế V(r) &amp; Mức Dao Động</text>
            <!-- Mini Harmonic Spring -->
            <circle cx="64" cy="79" r="10.5" fill="#334155"/><text x="64" y="82.5" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fff">¹²C</text>
            <polyline points="75,79 86,73 97,85 108,73 119,85 130,73 140,79" fill="none" stroke="#d97706" stroke-width="2.0"/>
            <circle cx="153" cy="79" r="${isDeut ? 11.5 : 9}" fill="${isDeut ? '#dc2626' : '#0284c7'}"/>
            <text x="153" y="82.5" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fff">${isDeut ? '²D' : '¹H'}</text>

            <!-- Morse / Harmonic Potential Parabola V(r) with C-H vs C-D vibrational levels -->
            <line x1="34" y1="178" x2="34" y2="100" stroke="var(--fg)" stroke-width="1.2"/>
            <polygon points="34,96 31.5,101 36.5,101" fill="var(--fg)"/>
            <line x1="34" y1="178" x2="196" y2="178" stroke="var(--fg)" stroke-width="1.2"/>
            <path d="M 48 102 Q 96 242 174 108" fill="none" stroke="var(--fg)" stroke-width="2.0"/>
            <!-- C-1H higher vibrational level (smaller reduced mass mu1) -->
            <line x1="68" y1="132" x2="146" y2="132" stroke="#0284c7" stroke-width="2.2"/>
            <text x="151" y="135" font-size="9.0" font-weight="900" fill="#0284c7">C–¹H</text>
            <!-- C-2D lower vibrational level in the exact same potential well k -->
            <line x1="78" y1="151" x2="134" y2="151" stroke="#dc2626" stroke-width="2.2"/>
            <text x="139" y="154" font-size="9.0" font-weight="900" fill="#dc2626">C–²D</text>
            <text x="42" y="108" font-size="9.0" font-weight="800" fill="var(--muted)">V(r)</text>

            <text x="113" y="198" text-anchor="middle" font-size="9.2" font-weight="850" fill="var(--fg)">${stage >= 1 ? (isDeut ? 'μ₂(C–D) = 12×2/14 = 12/7 u' : 'μ₁(C–H) = 12×1/13 = 12/13 u') : 'Cùng độ cứng k • μ = m₁m₂/(m₁+m₂)'}</text>
            <text x="113" y="218" text-anchor="middle" font-size="9.1" font-weight="850" fill="#7c3aed">${stage >= 2 ? 'ν̃₂ / ν̃₁ = √(μ₁/μ₂) = √(7/13)' : 'm(đồng vị) = ' + cursor.toFixed(2) + ' u'}</text>

            <!-- Right Card: Calibrated IR Isotope Shift Spectrum -->
            <rect x="220" y="42" width="286" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="363" y="58" text-anchor="middle" font-size="9.9" font-weight="900" fill="var(--fg)">Dịch Chuyển Đỉnh Hấp Thụ IR (%T)</text>
            <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="62" stroke="var(--fg)" stroke-width="1.2"/>
            <polygon points="${gx0},58 ${gx0 - 2.6},63 ${gx0 + 2.6},63" fill="var(--fg)"/>
            <line x1="${gx0}" y1="${gy0}" x2="${gx1 + 4}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.2"/>
            <polygon points="${gx1 + 8},${gy0} ${gx1 + 3},${gy0 - 2.6} ${gx1 + 3},${gy0 + 2.6}" fill="var(--fg)"/>
            ${irTicks}
            <polyline points="${ptsCH.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.2"/>
            <text x="${mapW(3020).toFixed(1)}" y="${gy0 - 6}" text-anchor="middle" font-size="9.1" font-weight="900" fill="#0284c7">C–¹H: 3020</text>
            ${stage >= 2 || isDeut ? `<polyline points="${ptsCD.join(' ')}" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="${stage === 4 ? 'none' : '4,3'}"/><text x="${mapW(2216).toFixed(1)}" y="${gy0 - 6}" text-anchor="middle" font-size="9.1" font-weight="900" fill="#dc2626">${stage === 4 ? 'C–²D: 2216' : 'C–²D: ? cm⁻¹'}</text>` : ''}
            <text x="${gx1}" y="${gy0 + 19}" text-anchor="end" font-size="9.1" font-weight="800" fill="var(--muted)">Số sóng ν̃ giảm dần: 3500 ⟶ 1800 cm⁻¹</text>
          `;
        }

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4')}
          ${specSvg}
          ${foot}
        `;
        ui.readout.innerHTML = stage < 4
          ? `<b>Phổ học phân tử:</b> ${cfg.readoutPre}`
          : `<b>Kết quả giải phổ:</b> <b>${cfg.stage4Banner}</b>`;
      }

      ui.slider.addEventListener('input', () => {
        cursor = parseFloat(ui.slider.value);
        render();
      });

      window.VIZ_ACTIVE_SET_STAGE = function (st) {
        stage = clamp(st, 0, 4);
        cursor = cfg.stageVals[stage];
        ui.slider.value = String(cursor);
        render();
      };
      window.VIZ_ACTIVE_SET_STAGE(0);
    };
  }

  /* ========================================================================
     ĐĂNG KÝ 12 PRIMARY VISUALIZERS (301..306 & 401..406 — BÀI 1)
     ======================================================================== */

  // 301-1: Cu FCC
  window.VIZ_REGISTRY.chem_301_vsepr = createCrystalLab({
    lattice: 'FCC', sym: 'Cu', Z: 4,
    bannerLeft: 'Tinh thể Đồng kim loại (Cu, M = 64.0 g/mol, r = 128 pm)',
    panelTitle: 'Cấu trúc Lập phương Tâm diện (FCC)',
    innerNodesText: 'Tâm mặt: 6 nút (mỗi nút chung 2 ô)',
    givenLine1: 'Bán kính nguyên tử r = 128 pm',
    givenLine2: 'Nₐ = 6.022 × 10²³ mol⁻¹',
    zFormula: 'Z = 8 × (1/8) + 6 × (1/2) = 1 + 3',
    touchEq: 'a√2 = 4r',
    touchSub: 'a = 2√2 · r ≈ 362.04 pm = 3.6204 × 10⁻⁸ cm',
    step3Line1: 'V(ô) = a³ ≈ 4.7453 × 10⁻²³ cm³',
    step3Line2: 'ρ = (4 × 64.0) ÷ (Nₐ × a³)',
    ansBig: 'ρ = 8.96 g/cm³',
    ansNote: 'Khớp chuẩn thực nghiệm Cu ở 25 °C',
    packingStr: '74.05% (π√2 / 6)',
    readoutPre: 'Mạng FCC có 8 nguyên tử ở đỉnh và 6 nguyên tử ở tâm 6 mặt hình lập phương.',
    stageStrips: [
      'Bước 0: Xoay khối lập phương 3D để quan sát vị trí 8 đỉnh và 6 tâm mặt của tinh thể Cu',
      'Bước 1: Cộng phần thể tích cầu nằm trong ô mạng: 8×(1/8) + 6×(1/2) = 4 nguyên tử Cu',
      'Bước 2: Kẻ đường chéo mặt đỏ đứt nét: 3 quả cầu chạm khít nhau cho a√2 = 4r',
      'Bước 3: Đổi a sang đơn vị cm (×10⁻⁸) rồi lập tỉ số khối lượng riêng ρ = (Z·M)/(Nₐ·a³)'
    ],
    stage4Banner: 'Z = 4, a = 3.620 × 10⁻⁸ cm ⇒ Khối lượng riêng tinh thể đồng ρ = 8.96 g/cm³'
  });
  window.VIZ_STAGE_CAPTIONS_EXT.chem_301_vsepr = [
    '🖼️ <b>Hình 3D ban đầu (Bước 0/4):</b> Ô mạng lập phương tâm diện (FCC) của đồng (<code>Cu</code>) với <code>r = 128 pm</code>; kéo thanh trượt góc xoay 3D để quan sát.',
    '👣 <b>Bước 1/4:</b> Tính số nguyên tử thuộc riêng 1 ô cơ sở: <code>8</code> đỉnh góp <code>1</code> + <code>6</code> tâm mặt góp <code>3</code> ⇒ <code>Z = 4</code> nguyên tử/ô.',
    '🔎 <b>Bước 2/4:</b> Bật đường chéo mặt đỏ: các quả cầu chỉ tiếp xúc dọc đường chéo mặt <code>a√2 = 4r ⇒ a ≈ 362.04 pm</code>.',
    '📐 <b>Bước 3/4:</b> Đổi <code>a = 3.6204 × 10⁻⁸ cm</code> tạo thể tích ô <code>a³ ≈ 4.745 × 10⁻²³ cm³</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng riêng của tinh thể đồng là <b>ρ = 8.96 g/cm³</b> (độ đặc khít 74.05%)!'
  ];

  // 302-1: Fe + O2 -> X + HNO3 -> Fe(NO3)3 + NO
  window.VIZ_REGISTRY.chem_302_redox = createRedoxBalanceLab({
    bannerLeft: 'Quy đổi 16.8 g Fe → Hỗn hợp X (Fe, FeO, Fe₃O₄, Fe₂O₃) + HNO₃ dư',
    acidLabel: 'HNO₃ loãng dư', gasLabel: 'NO (0.10 mol)', gasColor: '#dc2626', solColor: '#f59e0b',
    solidLabel: 'Rắn X quy về {0.30 Fe, x O}',
    totalE: 0.90,
    givers: [{ label: 'Fe⁰ → Fe⁺³ + 3e', molE: 0.90, valTxt: '0.90 mol e', col: '#059669' }],
    takers: [
      { label: 'N⁺⁵ + 3e → NO', molE: 0.30, valTxt: '0.30 mol e', col: '#dc2626' },
      { label: 'O⁰ + 2e → O⁻²', molE: 0.60, valTxt: '2x = 0.60 ⇒ x = 0.30', col: '#0284c7' }
    ],
    readoutPre: '<code>16.8 g Fe = 0.30 mol</code>; khí <code>NO = 2.479 / 24.79 = 0.10 mol</code>',
    stageStrips: [
      'Bước 0: Quy đổi hỗn hợp 4 chất rắn X về 2 nguyên tử {Fe, O} hòa tan trong HNO₃ dư',
      'Bước 1: Toàn bộ 0.30 mol Fe lên Fe³⁺ cung cấp tổng quỹ nhường 3 × 0.30 = 0.90 mol e',
      'Bước 2: Khí NO (0.10 mol) nhận 3 × 0.10 = 0.30 mol e từ quỹ electron',
      'Bước 3: Phần electron còn lại 0.90 − 0.30 = 0.60 mol e do nguyên tử O trong X nhận (2x = 0.60)'
    ],
    stage4Banner: 'n(O) = 0.30 mol ⇒ Khối lượng hỗn hợp X: m = 16.8 + 0.30 × 16 = 21.6 g'
  });
  window.VIZ_STAGE_CAPTIONS_EXT.chem_302_redox = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hòa tan hỗn hợp <code>X</code> (từ <code>16.8 g Fe</code> oxi hóa dở) vào <code>HNO₃</code> dư giải phóng <code>0.10 mol NO</code>.',
    '👣 <b>Bước 1/4:</b> Quy đổi toàn trình: <code>0.30 mol Fe⁰ → Fe³⁺</code> nhường tổng cộng <code>0.90 mol e</code>.',
    '🔎 <b>Bước 2/4:</b> Khấu trừ kênh nhận của khí <code>NO</code>: <code>0.10 × 3 = 0.30 mol e</code>.',
    '⚖️ <b>Bước 3/4:</b> Cân bằng electron cho oxy trong oxit: <code>2·n(O) = 0.90 − 0.30 = 0.60 ⇒ n(O) = 0.30 mol</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bảo toàn khối lượng <b>m = 16.8 + 0.30 × 16 = 21.6 g</b>!'
  ];

  // 303-1: Acetate buffer + NaOH
  window.VIZ_REGISTRY.chem_303_titrat = createTitrationLab({
    bannerLeft: 'Hệ đệm Axetat (0.20 mol CH₃COOH + 0.20 mol CH₃COONa / 1.00 L, pKₐ = 4.76)',
    apparatusTitle: 'Thêm kiềm vào hệ đệm',
    sliderLbl: 'Lượng NaOH rắn thêm vào n(NaOH)',
    vMin: 0.00, vMax: 0.16, vStep: 0.005, vInit: 0.00, vAns: 0.05, vDec: 3, vUnit: 'mol',
    xShort: 'n(NaOH)', xAxisLbl: 'Số mol NaOH thêm vào (0 → 0.16 mol)',
    phMin: 3.5, phMax: 6.5,
    pHAt: (n) => 4.76 + Math.log10((0.20 + n) / Math.max(0.005, 0.20 - n)),
    colorAt: (_, ph) => ph < 4.85 ? 'rgba(56,189,248,0.34)' : 'rgba(16,185,129,0.36)',
    flaskNote: (n) => `HA: ${(0.20 - n).toFixed(2)} | A⁻: ${(0.20 + n).toFixed(2)}`,
    guide1: { ph: 4.76, lbl: 'pH₀ = pKₐ = 4.76 (1:1)' },
    guide2: { v: 0.05, lbl: 'Mốc thêm 0.050 mol NaOH' },
    guide3: { v: 0.05, ph: 4.982, lbl: 'Tỉ số A⁻/HA = 5/3' },
    stageVals: [0.00, 0.02, 0.05, 0.08, 0.05],
    stageStrips: [
      'Bước 0: Tại n(NaOH) = 0, cặp liên hợp 0.20 M / 0.20 M ghim pH ban đầu tại pKₐ = 4.76',
      'Bước 1: Phản ứng trung hòa một chiều: CH₃COOH + OH⁻ ⟶ CH₃COO⁻ + H₂O',
      'Bước 2: Tại mốc thêm 0.050 mol NaOH: [CH₃COOH] giảm còn 0.150 M, [CH₃COO⁻] tăng lên 0.250 M',
      'Bước 3: Vùng đệm giữ đường cong rất thoải: pH = 4.76 + log₁₀(0.250 / 0.150) = 4.76 + log₁₀(5/3)'
    ],
    stage4Banner: 'Sau khi thêm 0.050 mol NaOH, hệ đệm ổn định tại pH = 4.98 (chỉ tăng +0.22 đơn vị)'
  });
  window.VIZ_STAGE_CAPTIONS_EXT.chem_303_titrat = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bình đệm chứa <code>0.200 M CH₃COOH</code> và <code>0.200 M CH₃COONa</code> có <code>pH₀ = pKₐ = 4.76</code>.',
    '👣 <b>Bước 1/4:</b> Kiềm mạnh <code>OH⁻</code> thêm vào bị thành phần axit <code>CH₃COOH</code> khóa gọn thành <code>CH₃COO⁻</code>.',
    '🔎 <b>Bước 2/4:</b> Tại mốc <code>0.050 mol NaOH</code>: nồng độ sau phản ứng là <code>0.150 M HA</code> và <code>0.250 M A⁻</code>.',
    '📐 <b>Bước 3/4:</b> Đường cong vùng đệm gần như nằm ngang nhờ hàm logarit tỉ số <code>5 : 3</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phương trình Henderson–Hasselbalch cho <b>pH = 4.76 + 0.22 = 4.98</b>!'
  ];

  // 304-1: CaCO3 Gibbs dG(T)
  window.VIZ_REGISTRY.chem_304_thermo = createThermoLab({
    mode: 'plot',
    bannerLeft: 'Nhiệt phân CaCO₃ ⇌ CaO + CO₂ (ΔH° = +178.3 kJ, ΔS° = +160.5 J/K)',
    sliderLbl: 'Nhiệt độ tuyệt đối lò nung T',
    min: 400, max: 1400, step: 5, dec: 0, unit: 'K',
    yMin: -60, yMax: 130, yLbl: 'ΔG°(kJ)', xLbl: 'Nhiệt độ T (400 → 1400 K)',
    yAt: (T) => 178.3 - (T * 0.1605),
    ansX: 1111, guideX: 1111,
    reactorTitle: 'Lò nung đá vôi CaCO₃',
    reactorFill: (_, dg) => dg <= 0 ? 'rgba(16,185,129,0.24)' : 'rgba(244,63,94,0.16)',
    pistonShift: (T) => clamp(Math.round(36 - (T - 400) * 0.03), 4, 38),
    reactorMidTxt: (_, dg) => dg <= 0 ? 'Tự diễn biến (ΔG° ≤ 0)' : 'Chưa tự phân hủy (1 bar)',
    reactorSubTxt: (T, dg) => `T = ${T.toFixed(0)} K → ΔG° = ${dg.toFixed(1)} kJ`,
    reactorFoot: 'P°(CO₂) = 1.00 bar',
    dotTxt: (T, dg) => `${T.toFixed(0)} K: ${dg.toFixed(1)} kJ`,
    readoutFn: (T) => `Tại <code>T = ${T.toFixed(0)} K</code>: <code>ΔG° = 178.3 − ${T.toFixed(0)} × 0.1605 = ${(178.3 - T * 0.1605).toFixed(2)} kJ/mol</code>.`,
    stageVals: [600, 850, 1050, 1250, 1111],
    stageStrips: [
      'Bước 0: Ở T = 600 K, ΔG° = +82.0 kJ/mol > 0 nên CaCO₃ bền vững ở áp suất chuẩn 1 bar',
      'Bước 1: Đổi đồng nhất đơn vị ΔH° = +178300 J/mol để ghép với ΔS° = +160.5 J/(mol·K)',
      'Bước 2: Khi tăng T, số hạng −T·ΔS° kéo đường thẳng ΔG°(T) dốc xuống cắt trục hoành',
      'Bước 3: Trên ngưỡng giao điểm (T = 1250 K), ΔG° < 0 nên đá vôi phân hủy mãnh liệt tạo CaO + CO₂'
    ],
    stage4Banner: 'Giao điểm ΔG°(T) = 0 đạt tại T(min) = 178300 ÷ 160.5 ≈ 1111 K (≈ 838 °C)'
  });
  window.VIZ_STAGE_CAPTIONS_EXT.chem_304_thermo = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khảo sát lò nung <code>CaCO₃</code> tại <code>600 K</code> (<code>ΔG° &gt; 0</code>, chưa tự phân hủy ở <code>1 bar</code>).',
    '👣 <b>Bước 1/4:</b> Đồng nhất đơn vị hệ SI: <code>ΔH° = +178300 J/mol</code> và <code>ΔS° = +160.5 J/(mol·K)</code>.',
    '🔎 <b>Bước 2/4:</b> Tăng nhiệt độ lên <code>1050 K</code> — đường thẳng <code>ΔG°(T)</code> tiến sát vạch mốc cân bằng <code>ΔG° = 0</code>.',
    '📐 <b>Bước 3/4:</b> Vượt lên <code>1250 K</code> (<code>ΔG° = −22.3 kJ/mol &lt; 0</code>) — phản ứng tự diễn biến hoàn toàn.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Ngưỡng tự diễn biến tối thiểu là <b>T = 178300 ÷ 160.5 ≈ 1111 K</b>!'
  ];

  // 305-1: 6-chlorohept-3-en-2-ol stereoisomers
  window.VIZ_REGISTRY.chem_305_stereo = createStereoMechLab({
    mode: 'centers', symmetric: false,
    bannerLeft: 'Quét đơn vị lập thể trên 6-clohept-3-en-2-ol: CH₃–CH(OH)–CH=CH–CH₂–CH(Cl)–CH₃',
    molHeader: 'Bản Đồ Tâm Lập Thể Quang Học (R/S) & Hình Học (E/Z) Dọc Mạch C1 → C7',
    sliderLbl: 'Quét kiểm tra dọc khung cacbon',
    nodes: [
      { x: 56, y: 142, lbl: 'C1', rawSub: 'CH₃', sub: 'Không', stereo: false },
      { x: 124, y: 116, lbl: 'C2*', rawSub: 'CH(OH)', sub: '2R / 2S', stereo: true, col: '#0284c7' },
      { x: 192, y: 142, lbl: 'C3=', rawSub: 'CH=', sub: 'Nối đôi', stereo: true, col: '#0d9488' },
      { x: 260, y: 116, lbl: '=C4', rawSub: '=CH', sub: '3E / 3Z', stereo: true, col: '#0d9488' },
      { x: 328, y: 142, lbl: 'C5', rawSub: 'CH₂', sub: 'Không', stereo: false },
      { x: 396, y: 116, lbl: 'C6*', rawSub: 'CH(Cl)', sub: '6R / 6S', stereo: true, col: '#7c3aed' },
      { x: 464, y: 142, lbl: 'C7', rawSub: 'CH₃', sub: 'Không', stereo: false }
    ],
    readoutPre: 'Kiểm tra từng cacbon <code>sp³</code> đủ 4 nhóm khác nhau và mỗi liên kết đôi <code>C=C</code> thỏa <code>a ≠ b</code> ở hai đầu.',
    stageVals: [15, 45, 75, 90, 100],
    stageStrips: [
      'Bước 0: Phân tử mạch hở 7 cacbon chưa đánh dấu các trung tâm lập thể',
      'Bước 1: Phát hiện 2 tâm bất đối C2* (–OH), C6* (–Cl) và 1 liên kết đôi hình học C3=C4',
      'Bước 2: Kiểm tra đối xứng: hai đầu mạch khác hẳn nhau nên không có mặt phẳng đối xứng (0 meso)',
      'Bước 3: Tổ hợp độc lập 3 công tắc nhị phân: (2R/2S) × (3E/3Z) × (6R/6S)'
    ],
    stage4Banner: 'n = 3 đơn vị lập thể độc lập trên khung bất đối xứng ⇒ Tổng N = 2³ = 8 đồng phân'
  });
  window.VIZ_STAGE_CAPTIONS_EXT.chem_305_stereo = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khung phân tử <i>6-clohept-3-en-2-ol</i> từ <code>C1</code> đến <code>C7</code>.',
    '👣 <b>Bước 1/4:</b> Xác định 3 đơn vị lập thể: <code>C2*</code>, liên kết đôi <code>C3=C4</code> và <code>C6*</code> (riêng <code>C5</code> là <code>–CH₂–</code> không bất đối).',
    '🔎 <b>Bước 2/4:</b> Hai đầu phân tử bất đối xứng hoàn toàn nên không có sự trùng lặp đồng phân <i>meso</i>.',
    '📐 <b>Bước 3/4:</b> Nhân tổ hợp độc lập 2 lựa chọn tại mỗi đơn vị lập thể.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Có tất cả <b>2³ = 8 đồng phân lập thể</b> (4 cặp đối quang)!'
  ];

  // 306-1: Winkler DO Titration
  window.VIZ_REGISTRY.chem_306_redoxtit = createRedoxTitrationLab({
    bannerLeft: 'Đo DO Winkler: 100 mL nước + MnSO₄/KI → Chuẩn độ Na₂S₂O₃ 0.01 M',
    benchTitle: 'Cố định O₂ → Giải phóng I₂ → Chuẩn độ',
    sliderLbl: 'Thể tích Na₂S₂O₃ 0.0100 M nhỏ từ buret',
    vMax: 14.0, vEq: 10.50,
    vessel1Lbl: 'Bình BOD 100 mL',
    factorLbl: 'Toàn mẫu',
    titrantCol: '#38bdf8',
    bottleCol: (st) => st === 0 ? '#bae6fd' : (st === 1 ? '#92400e' : '#d97706'),
    colorFn: (r) => r < 0.82 ? 'rgba(217,119,6,0.55)' : (r < 0.995 ? 'rgba(49,46,129,0.72)' : 'rgba(224,242,254,0.35)'),
    endpointTxt: (r) => r < 0.82 ? 'I₂ nâu vàng' : (r < 0.995 ? '+Hồ tinh bột: Xanh tím' : 'Mất màu xanh (Điểm cuối!)'),
    bridgeEq: '1 O₂ ⟶ 2 MnO(OH)₂↓ ⟶ 2 I₂ ⟶ 4 Na₂S₂O₃',
    ratioRule: 'Bảo toàn e (4e / O₂): n(O₂) = ¼ · n(Na₂S₂O₃)',
    step3Calc: 'm(O₂) = ¼ × 0.105 × 32 = 0.840 mg (trong 0.100 L)',
    indicatorNote: 'Thêm hồ tinh bột lúc vàng rơm → mất màu xanh tại điểm cuối',
    stageVals: [3.50, 7.00, 9.50, 10.25, 10.50],
    stageStrips: [
      'Bước 0: Mẫu nước 100.0 mL cố định O₂ rồi axit hóa giải phóng I₂ màu nâu vàng',
      'Bước 1: Chuỗi 3 phản ứng Winkler nối bắc cầu 1 mol O₂ tương đương 2 mol I₂ và 4 mol S₂O₃²⁻',
      'Bước 2: Nhỏ Na₂S₂O₃ tới khi dung dịch nhạt sang vàng rơm rồi thêm chỉ thị hồ tinh bột (xanh tím)',
      'Bước 3: Sát điểm tương đương (10.25 mL) — chuẩn bị bắt giọt làm mất màu xanh hoàn toàn'
    ],
    stage4Banner: 'V(Na₂S₂O₃) = 10.50 mL ⇒ n(O₂) = 2.625 × 10⁻⁵ mol ⇒ DO = 8.40 mg/L'
  });
  window.VIZ_STAGE_CAPTIONS_EXT.chem_306_redoxtit = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Bình Winkler <code>100.0 mL</code> giải phóng lượng <code>I₂</code> tương đương oxy hòa tan.',
    '👣 <b>Bước 1/4:</b> Bảo toàn electron xuyên trung gian <code>Mn, I</code> cho tỉ lệ vàng <code>n(O₂) = ¼ n(Na₂S₂O₃)</code>.',
    '🔎 <b>Bước 2/4:</b> Khi màu nâu nhạt sang vàng rơm, nhỏ hồ tinh bột tạo phức hấp phụ màu xanh tím nhạy.',
    '📐 <b>Bước 3/4:</b> Sát điểm tương đương — tính khối lượng <code>O₂</code> trong <code>0.1000 L</code> mẫu nước.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Điểm cuối mất màu tại <code>10.50 mL</code> ⇒ <b>DO = 8.40 mg/L</b>!'
  ];

  // 401-1: [Ti(H2O)6]3+ Crystal Field Splitting
  window.VIZ_REGISTRY.chem_401_complex = createComplexOrDecayLab({
    mode: 'cft',
    bannerLeft: 'Quang phổ hấp thụ d–d phức bát diện [Ti(H₂O)₆]³⁺ (Ti³⁺: 3d¹, λ(max) = 498 nm)',
    diagramTitle: 'Tách mức năng lượng 3d¹ trong trường bát diện',
    sliderLbl: 'Bước sóng chùm sáng kích thích λ',
    min: 400, max: 650, step: 2, dec: 0, unit: 'nm',
    dCount: '3d¹', canSwitchSpin: false, defaultLowSpin: false,
    getOccupancy: (_, st) => st === 2
      ? { t2gUp: [0, 0, 0], t2gDn: [0, 0, 0], egUp: [1, 0], egDn: [0, 0] }
      : { t2gUp: [1, 0, 0], t2gDn: [0, 0, 0], egUp: [0, 0], egDn: [0, 0] },
    rightTitle: 'Màu phức & Photon hν',
    complexColor: () => '#9333ea',
    complexFormula: () => '[Ti(H₂O)₆]³⁺',
    rightLine1: (_, w) => `Bước sóng quét: λ = ${w.toFixed(0)} nm`,
    rightLine2: (_, __, st) => st >= 1 ? 'Cấu hình cơ bản: t₂g¹ eg⁰' : 'Xác định số e 3d của Ti³⁺ (Z=22)',
    rightLine3: (_, __, st) => st >= 3 ? 'Δo = Nₐ·h·c / λ(max) (1 mol)' : 'Hấp thụ lục-lam (498 nm) → Tím đỏ',
    readoutPre: '<code>Ti (Z = 22) → Ti³⁺ (3d¹)</code> hấp thụ photon cực đại tại <code>λ(max) = 498 nm</code>.',
    stageVals: [560, 520, 498, 468, 498],
    stageStrips: [
      'Bước 0: Quét chùm sáng khả kiến qua dung dịch phức tím đỏ [Ti(H₂O)₆]³⁺',
      'Bước 1: Ion Ti³⁺ có cấu hình [Ar]3d¹ xếp 1 electron duy nhất ở phân mức dưới t₂g (−0.4Δo)',
      'Bước 2: Tại đỉnh cộng hưởng λ(max) = 498 nm, photon hν kích thích electron nhảy lên mức eg (+0.6Δo)',
      'Bước 3: Nhân năng lượng 1 photon (h·c / λ) với hằng số Avogadro Nₐ và đổi ra kJ/mol'
    ],
    stage4Banner: 'Tại λ(max) = 498 nm ⇒ Năng lượng tách trường tinh thể bát diện Δo = 240.4 kJ/mol'
  });
  window.VIZ_STAGE_CAPTIONS_EXT.chem_401_complex = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Hệ 5 obitan <code>3d</code> của <code>[Ti(H₂O)₆]³⁺</code> tách thành hai phân mức <code>t₂g</code> và <code>eg</code>.',
    '👣 <b>Bước 1/4:</b> Xác nhận <code>Ti³⁺</code> có đúng 1 electron <code>3d¹</code> nằm ở trạng thái cơ bản <code>t₂g¹ eg⁰</code>.',
    '🔎 <b>Bước 2/4:</b> Chùm photon tại <code>λ(max) = 498 nm</code> kích thích chuyển mức <code>t₂g¹ eg⁰ → t₂g⁰ eg¹</code>.',
    '📐 <b>Bước 3/4:</b> Quy năng lượng lên 1 mol ion phức: <code>Δo = (Nₐ · h · c) ÷ (498 × 10⁻⁹ m)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Năng lượng tách trường tinh thể đạt <b>Δo = 240.4 kJ/mol</b>!'
  ];

  // 402-1: Nernst Zn-Ag Galvanic Cell
  window.VIZ_REGISTRY.chem_402_electro = createElectrochemLab({
    mode: 'cell',
    bannerLeft: 'Pin Galvanic ở 25 °C: (−) Zn | Zn²⁺ (0.200 M) || Ag⁺ (C M) | Ag (+)',
    sliderLbl: 'Logarit nồng độ catot log₁₀[Ag⁺]',
    min: -4.0, max: 0.0, step: 0.1, dec: 1, unit: '',
    ansParam: -2.0,
    anodeSym: 'Zn', anodeTxt: 'Zn²⁺ 0.200 M',
    cathodeSym: 'Ag', cathodeTxt: (lg) => `Ag⁺ 10${fmtSup(lg.toFixed(1))} M`,
    calcE: (lg) => 1.560 - (0.0592 / 2) * Math.log10(0.200 / Math.pow(10, 2 * lg)),
    nernstStep1: 'E°(pin) = 0.80 − (−0.76) = 1.560 V (n=2)',
    nernstStep2: (lg) => `Q = [Zn²⁺]/[Ag⁺]² = ${(0.200 / Math.pow(10, 2 * lg)).toExponential(2)}`,
    nernstStep3: () => 'Tại [Ag⁺] = 0.010 M ⇒ Q = 2000',
    ansShort: 'E(pin) = 1.462 V',
    readoutPre: 'Thế chuẩn <code>E°(Zn²⁺/Zn) = −0.760 V</code>, <code>E°(Ag⁺/Ag) = +0.800 V</code>; đề bài hỏi tại <code>[Ag⁺] = 0.0100 M</code> (<code>log₁₀[Ag⁺] = −2.0</code>).',
    stageVals: [-1.0, -1.5, -2.5, -3.0, -2.0],
    stageStrips: [
      'Bước 0: Sơ đồ pin Zn–Ag với cầu muối KNO₃; kéo thanh trượt khảo sát [Ag⁺] khác nhau',
      'Bước 1: Phản ứng tổng Zn + 2Ag⁺ ⟶ Zn²⁺ + 2Ag trao đổi n = 2 electron với E°(pin) = +1.560 V',
      'Bước 2: Lưu ý hệ số tỉ lượng 2 của bạc làm mẫu số phải bình phương: Q = [Zn²⁺] ÷ [Ag⁺]²',
      'Bước 3: Với [Zn²⁺] = 0.200 M và [Ag⁺] = 0.0100 M, ta có Q = 0.200 ÷ 10⁻⁴ = 2000'
    ],
    stage4Banner: 'E(pin) = 1.560 − (0.0592 / 2) · log₁₀(2000) = 1.560 − 0.0977 = 1.462 V'
  });
  window.VIZ_STAGE_CAPTIONS_EXT.chem_402_electro = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Pin điện hóa <code>Zn–Ag</code> nối qua cầu muối <code>KNO₃</code> với electron chạy từ anot <code>Zn</code> sang catot <code>Ag</code>.',
    '👣 <b>Bước 1/4:</b> Tính sức điện động chuẩn <code>E°(pin) = 0.800 − (−0.760) = 1.560 V</code> với <code>n = 2</code>.',
    '🔎 <b>Bước 2/4:</b> Thiết lập đúng bậc mũ hợp thức trong thương số phản ứng <code>Q = [Zn²⁺] / [Ag⁺]²</code>.',
    '📐 <b>Bước 3/4:</b> Tại <code>[Ag⁺] = 0.0100 M</code>, thương số <code>Q = 2000</code> làm thế giảm nhẹ <code>0.098 V</code> so với điều kiện chuẩn.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Vôn kế tại <code>[Ag⁺] = 0.0100 M</code> chỉ chính xác <b>E(pin) = 1.462 V</b>!'
  ];

  // 403-1: Arrhenius Ea
  window.VIZ_REGISTRY.chem_403_kinetics = createKineticsLab({
    bannerLeft: 'Động học nhiệt độ Arrhenius: k₁(300 K) = 0.110, k₂(320 K) = 0.385 L/(mol·s)',
    sliderLbl: 'Nhiệt độ khảo sát T',
    min: 290, max: 335, step: 1, dec: 0, unit: 'K',
    xShort: 'T', xLbl: 'Nhiệt độ tuyệt đối T (290 → 335 K)', yLbl: 'k(M⁻¹s⁻¹)',
    yMin: 0, yMax: 0.85,
    curves: [{ col: '#0284c7', fn: (T) => 0.110 * Math.exp((49994.3 / 8.314) * (1 / 300 - 1 / T)) }],
    guideLine: (mapX, mapY, gx0, _, gy0) => `
      <circle cx="${mapX(300).toFixed(1)}" cy="${mapY(0.110).toFixed(1)}" r="4.2" fill="#059669"/>
      <circle cx="${mapX(320).toFixed(1)}" cy="${mapY(0.385).toFixed(1)}" r="4.2" fill="#7c3aed"/>
      <text x="${gx0 + 8}" y="${gy0 - 20}" font-size="9.2" font-weight="800" fill="#059669">T₁=300 K (k₁=0.110)</text>
      <text x="${gx0 + 8}" y="${gy0 - 36}" font-size="9.2" font-weight="800" fill="#7c3aed">T₂=320 K (k₂=0.385)</text>
    `,
    sideTitle: 'Phân Tích Độ Dốc Arrhenius',
    side1: (T, k) => `T = ${T.toFixed(0)} K ⇒ k ≈ ${k.toFixed(3)}`,
    side2: 'Tỉ số k₂ / k₁ = 3.500',
    side3: '1/T₁ − 1/T₂ = 1 / 4800 K⁻¹',
    side4: 'Ea = R × 4800 × ln(3.50)',
    ansShort: 'Ea = 50.0 kJ/mol',
    readoutPre: 'Đổi <code>27 °C = 300 K</code> và <code>47 °C = 320 K</code>; hằng số khí <code>R = 8.314 J/(mol·K)</code>.',
    stageVals: [295, 300, 320, 310, 320],
    stageStrips: [
      'Bước 0: Hằng số tốc độ k(T) tăng phi tuyến mạnh theo hàm mũ khi nâng nhiệt độ dung dịch',
      'Bước 1: Khi tăng 20 K từ 300 K lên 320 K, hằng số tốc độ tăng k₂/k₁ = 0.385/0.110 = 3.50 lần',
      'Bước 2: Biến đổi chính xác hiệu nghịch đảo: 1/300 − 1/320 = 20 / 96000 = 1 / 4800 K⁻¹',
      'Bước 3: Nhân Ea = 8.314 × 4800 × ln(3.500) = 49994 J/mol rồi đổi sang kJ/mol'
    ],
    stage4Banner: 'Năng lượng hoạt hóa Arrhenius của phản ứng là Ea = 50.0 kJ/mol'
  });
  window.VIZ_STAGE_CAPTIONS_EXT.chem_403_kinetics = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đường cong tăng tốc hàm mũ <code>k(T)</code> của phản ứng xà phòng hóa etyl axetat.',
    '👣 <b>Bước 1/4:</b> Đánh dấu mốc <code>T₁ = 300 K (k₁ = 0.110)</code> và tỉ số tăng tốc <code>k₂ / k₁ = 3.500</code>.',
    '🔎 <b>Bước 2/4:</b> Đánh dấu mốc <code>T₂ = 320 K (k₂ = 0.385)</code> với <code>1/T₁ − 1/T₂ = 1/4800 K⁻¹</code>.',
    '📐 <b>Bước 3/4:</b> Thay vào phương trình Arrhenius <code>Ea = R · ln(3.500) ÷ (1/4800)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Năng lượng hoạt hóa xác định được là <b>Ea = 50.0 kJ/mol</b>!'
  ];

  // 404-1: Mohr Fractional Precipitation Cl- vs CrO4^2-
  window.VIZ_REGISTRY.chem_404_ksp = createKspLab({
    bannerLeft: 'Kết tủa phân đoạn Mohr: NaCl 0.10 M + K₂CrO₄ 0.01 M bằng AgNO₃',
    beakerTitle: 'Bình kết tủa phân đoạn',
    sliderLbl: 'Chỉ số nồng độ bạc pAg = −log₁₀[Ag⁺]',
    min: 4.0, max: 9.5, step: 0.1, dec: 1, unit: '',
    xShort: 'pAg', xLbl: 'pAg giảm khi nhỏ thêm Ag⁺ (9.5 ⟶ 4.0)', yLbl: 'log₁₀[Ion]',
    lyMin: -6.5, lyMax: -0.5,
    lines: [
      { lbl: 'log[Cl⁻] bão hòa AgCl', col: '#0284c7', fn: (pAg) => Math.min(-1.0, Math.log10(1.8e-10) + pAg) },
      { lbl: 'log[CrO₄²⁻] bão hòa', col: '#dc2626', fn: (pAg) => Math.min(-2.0, -12 + 2 * pAg) }
    ],
    windowRect: (mapX, gy1, gy0) => `<line x1="${mapX(5.0).toFixed(1)}" y1="${gy1 - 6}" x2="${mapX(5.0).toFixed(1)}" y2="${gy0}" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,2"/><text x="${(mapX(5.0) + 4).toFixed(1)}" y="59" font-size="9.1" font-weight="900" fill="#d97706">Ngưỡng đỏ gạch pAg = 5.0</text>`,
    beakerState: (pAg) => {
      if (pAg > 8.74) return { solCol: 'rgba(250,204,21,0.22)', pptH: 0, pptCol: '#fff', midTxt: 'Chưa kết tủa', subTxt: '[Ag⁺] < 1.8×10⁻⁹ M', statusCol: 'var(--muted)' };
      if (pAg > 5.0) return { solCol: 'rgba(250,204,21,0.22)', pptH: 18, pptCol: '#e2e8f0', midTxt: 'Kết tủa trắng AgCl↓', subTxt: 'CrO₄²⁻ vẫn tan hoàn toàn', statusCol: '#0284c7' };
      return { solCol: 'rgba(250,204,21,0.18)', pptH: 24, pptCol: '#b91c1c', midTxt: 'AgCl + Vệt đỏ Ag₂CrO₄↓', subTxt: 'Chạm điểm cuối Mohr!', statusCol: '#dc2626' };
    },
    stageVals: [9.0, 7.5, 5.8, 5.2, 5.0],
    stageStrips: [
      'Bước 0: Nhỏ từ từ Ag⁺ (pAg giảm từ phải sang trái); so sánh ngưỡng kết tủa hai muối khác hợp thức',
      'Bước 1: AgCl (tỉ lệ 1:1) kết tủa trước từ [Ag⁺]₁ = 1.80 × 10⁻⁹ M (pAg = 8.74) tạo kết tủa trắng',
      'Bước 2: Ag₂CrO₄ đỏ gạch chỉ bắt đầu kết tủa khi [Ag⁺]₂ = √(10⁻¹² / 0.01) = 1.0×10⁻⁵ M (pAg = 5.0)',
      'Bước 3: Thế [Ag⁺]₂ = 1.00 × 10⁻⁵ M vào cân bằng AgCl: [Cl⁻] = 1.80 × 10⁻¹⁰ ÷ 10⁻⁵ M'
    ],
    stage4Banner: 'Khi Ag₂CrO₄ đỏ gạch xuất hiện (pAg = 5.00), [Cl⁻] còn lại chỉ là 18.0 μM (kết tủa 99.982%)'
  });
  window.VIZ_STAGE_CAPTIONS_EXT.chem_404_ksp = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Dung dịch chứa <code>0.100 M Cl⁻</code> và <code>0.0100 M CrO₄²⁻</code> trước khi chạm ngưỡng kết tủa.',
    '👣 <b>Bước 1/4:</b> Kết tủa trắng <code>AgCl</code> xuất hiện trước từ <code>pAg = 8.74</code> (<code>[Ag⁺] = 1.8 × 10⁻⁹ M</code>).',
    '🔎 <b>Bước 2/4:</b> Do bậc bình phương trong <code>[Ag⁺]²[CrO₄²⁻]</code>, chỉ thị <code>Ag₂CrO₄</code> đợi tới tận <code>pAg = 5.00</code> mới kết tủa.',
    '📐 <b>Bước 3/4:</b> Đọc giao điểm đường xanh <code>log[Cl⁻]</code> tại sát vạch <code>pAg = 5.00</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Nồng độ <code>Cl⁻</code> còn sót lại là <b>18.0 μM</b> (<code>1.80 × 10⁻⁵ M</code>)!'
  ];

  // 405-1: Hexapeptide Sequencing
  window.VIZ_REGISTRY.chem_405_peptid = createBioOrgLab({
    mode: 'peptide_seq',
    bannerLeft: 'Giải trình tự Hexapeptit X từ Gly(1), Ala(2), Val(3), Lys(4), Glu(5), Phe(6)',
    sliderLbl: 'Bước dò cắt mảnh enzyme',
    min: 0, max: 4, step: 1, dec: 0, unit: '',
    readoutPre: 'Thoái phân Edman cắt đầu N; Trypsin cắt đầu C của <code>Lys</code>; Chymotrypsin cắt đầu C của <code>Phe</code>.',
    stageVals: [0, 1, 2, 3, 4],
    stageStrips: [
      'Bước 0: Chuỗi 6 gốc α-amino axit [1]–[2]–[3]–[4]–[5]–[6] từ đầu N sang đầu C chưa mở khóa',
      'Bước 1: Thoái phân Edman tách chọn lọc đầu N cho dẫn xuất của Val ⇒ Ô #1 = Val (mã 3)',
      'Bước 2: Trypsin cắt bên phải Lys chia chuỗi thành hai tripeptit (3 + 3) ⇒ Ô #3 = Lys (mã 4)',
      'Bước 3: Chymotrypsin cắt sau Phe cho đipeptit đầu N ⇒ Ô #2 = Phe (6); ghép mảnh T₂ = Ala–Glu–Gly'
    ],
    stage4Banner: 'Trình tự hoàn chỉnh: Val–Phe–Lys–Ala–Glu–Gly ⇒ Mã 6 chữ số: 364251'
  });
  window.VIZ_STAGE_CAPTIONS_EXT.chem_405_peptid = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Khung hexapeptit 6 vị trí từ đầu N (trái) đến đầu C (phải).',
    '👣 <b>Bước 1/4:</b> Thoái phân Edman khóa cứng vị trí đầu N: <code>#1 = Val (3)</code>.',
    '🔎 <b>Bước 2/4:</b> Nhát cắt Trypsin sau <code>Lys</code> tạo 2 mảnh tripeptit khóa vị trí <code>#3 = Lys (4)</code>.',
    '📐 <b>Bước 3/4:</b> Nhát cắt Chymotrypsin khóa <code>#2 = Phe (6)</code> và chồng lấp mảnh <code>T₂</code> ra <code>Ala–Glu–Gly (251)</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Chuỗi <code>Val–Phe–Lys–Ala–Glu–Gly</code> có mã số <b>364251</b>!'
  ];

  // 406-1: Combined MS + IR of Pentan-2-one
  window.VIZ_REGISTRY.chem_406_spec = createSpectroscopyLab({
    mode: 'ms_ir',
    bannerLeft: 'Giải mã phổ IR + EI-MS của chất X mạch thẳng (M = 86, C₅H₁₀O)',
    sliderLbl: 'Con trỏ quét khối phổ m/z',
    min: 15, max: 90, step: 1, dec: 0, unit: '',
    readoutPre: 'IR có đỉnh mạnh <code>1718 cm⁻¹</code>; EI-MS có <code>M⁺• = 86</code>, base peak <code>m/z = 43</code> và mảnh chuyển vị McLafferty.',
    stageVals: [86, 71, 43, 58, 58],
    stageStrips: [
      'Bước 0: Phổ IR (trái) và phổ khối EI-MS (phải) của chất X chưa biết chỉ số k và m(Mc)',
      'Bước 1: Từ M = 86 và %C, %H suy ra công thức phân tử C₅H₁₀O ⇒ Độ bất bão hòa DBE = 1',
      'Bước 2: IR 1718 cm⁻¹ (xeton) + MS base peak m/z = 43 ([CH₃C≡O]⁺) chốt pentan-2-on (k = 2)',
      'Bước 3: Chuyển vị McLafferty tách etilen trung hòa C₂H₄ (28 u) tạo mảnh m(Mc) = 86 − 28 = 58'
    ],
    stage4Banner: 'Pentan-2-on (k = 2), DBE = 1, m/z(McLafferty) = 58 ⇒ Tổng S = 1 + 58 + 2 = 61'
  });
  window.VIZ_STAGE_CAPTIONS_EXT.chem_406_spec = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Tổ hợp phổ truyền qua hồng ngoại IR và phổ vạch khối lượng EI-MS của chất <code>X</code>.',
    '👣 <b>Bước 1/4:</b> Lập công thức phân tử <code>C₅H₁₀O</code> từ <code>M = 86</code> ⇒ Tính được <code>DBE = 1</code>.',
    '🔎 <b>Bước 2/4:</b> Đỉnh IR <code>1718 cm⁻¹</code> và base peak cắt α tại <code>m/z = 43</code> (<code>[CH₃CO]⁺</code>) xác nhận <i>pentan-2-on</i> (<code>k = 2</code>).',
    '📐 <b>Bước 3/4:</b> Nhờ có <code>H(γ)</code> ở <code>C5</code>, chuyển vị McLafferty tách <code>C₂H₄ (28)</code> tạo mảnh chẵn <code>m(Mc) = 58</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Tổng đặc trưng phổ học <b>S = 1 + 58 + 2 = 61</b>!'
  ];

  /* ========================================================================
     ĐĂNG KÝ 36 VARIANT VISUALIZERS (301-2 .. 406-4)
     ======================================================================== */

  // --- 301 VARIANTS ---
  window.VARIANT_VIZ_REGISTRY['301-2'] = createXeVseprLab;
  window.VARIANT_STAGE_CAPTIONS['301-2'] = {
    title: 'Mô Hình Cặp Electron Không Liên Kết VSEPR Của XeF₂, XeF₄ Và XeO₃',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ba phân tử cộng hóa trị của Xenon (<code>8</code> electron hóa trị); nhấp nút hoặc kéo thanh trượt để soi từng phân tử.',
      '👣 <b>Bước 1/4:</b> <code>XeF₂</code> dùng 2e tạo 2 liên kết đơn, còn 6e = <code>3</code> cặp tự do <code>E₁ = 3</code> (<code>AX₂E₃</code>, dạng thẳng).',
      '🔎 <b>Bước 2/4:</b> <code>XeF₄</code> dùng 4e tạo 4 liên kết đơn, còn 4e = <code>2</code> cặp tự do <code>E₂ = 2</code> (<code>AX₄E₂</code>, vuông phẳng).',
      '📐 <b>Bước 3/4:</b> <code>XeO₃</code> dùng 6e tạo 3 nối đôi với oxy, còn 2e = <code>1</code> cặp tự do <code>E₃ = 1</code> (<code>AX₃E₁</code>, chóp tam giác).',
      '🎯 <b>Bước 4/4:</b> Ghép mã <code>S = 100·E₁ + 10·E₂ + E₃ = <b>321</b></code>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['301-3'] = createCrystalLab({
    lattice: 'BCC', sym: 'α-Fe', Z: 2,
    bannerLeft: 'Tinh thể Sắt α-Fe mạng Lập phương Tâm khối (BCC, a = 286.6 pm)',
    panelTitle: 'Cấu trúc Lập phương Tâm khối (BCC)',
    innerNodesText: 'Tâm khối: 1 nút trọn vẹn ở chính giữa',
    givenLine1: 'Hằng số mạng a = 286.6 pm',
    givenLine2: 'Quả cầu tâm chạm 8 đỉnh',
    zFormula: 'Z = 8 × (1/8) + 1 × 1 = 1 + 1',
    touchEq: 'a√3 = 4r',
    touchSub: 'Đường chéo chính D = a√3 đi xuyên tâm khối',
    step3Line1: '4r = 286.6 × √3 ≈ 496.406 pm',
    step3Line2: 'r = (286.6 × 1.73205) ÷ 4',
    ansBig: 'r = 124.1 pm',
    ansNote: '2r = 248.2 pm < a (cạnh không chạm)',
    packingStr: '68.02% (π√3 / 8)',
    readoutPre: 'Mạng BCC có 8 nguyên tử ở đỉnh và 1 nguyên tử ở tâm khối lập phương.',
    stageStrips: [
      'Bước 0: Xoay khối lập phương BCC của α-Fe với hằng số mạng tia X a = 286.6 pm',
      'Bước 1: Đếm số nguyên tử trong 1 ô cơ sở BCC: 8×(1/8) + 1 = 2 nguyên tử Fe',
      'Bước 2: Bật đường chéo chính xuyên tâm khối: 3 quả cầu tiếp xúc cho D = a√3 = 4r',
      'Bước 3: Rút bán kính nguyên tử r = a√3 ÷ 4 và thay a = 286.6 pm'
    ],
    stage4Banner: 'Đường chéo chính BCC 4r = a√3 ⇒ Bán kính nguyên tử sắt r = 124.1 pm'
  });
  window.VARIANT_STAGE_CAPTIONS['301-3'] = {
    title: 'Ô Mạng Lập Phương Tâm Khối (BCC) & Đường Chéo Chính Tiếp Xúc Của Sắt α-Fe',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ô mạng BCC của <code>α-Fe</code> cạnh <code>a = 286.6 pm</code>.',
      '👣 <b>Bước 1/4:</b> Mỗi ô cơ sở BCC chứa <code>Z = 2</code> nguyên tử sắt.',
      '🔎 <b>Bước 2/4:</b> Quả cầu tâm khối chạm hai đỉnh đối diện dọc đường chéo chính <code>a√3 = 4r</code>.',
      '📐 <b>Bước 3/4:</b> Thiết lập phép tính <code>r = (286.6 × √3) ÷ 4</code>.',
      '🎯 <b>Bước 4/4:</b> Bán kính nguyên tử sắt là <b>r = 124.1 pm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['301-4'] = createCrystalLab({
    lattice: 'DIAMOND', sym: 'Si', Z: 8,
    bannerLeft: 'Tinh thể Bán dẫn Silic (Si) mạng Lập phương Kim Cương (sp³)',
    panelTitle: 'Mạng Kim Cương (FCC + 4 Hốc Tứ Diện)',
    innerNodesText: '6 tâm mặt + 4/8 hốc tứ diện xen kẽ',
    givenLine1: 'Số phối trí tứ diện CN = 4',
    givenLine2: 'Khoảng cách gần nhất 2r = a√3 / 4',
    zFormula: 'Z = 8(1/8) + 6(1/2) + 4 = 8',
    touchEq: '2r = a√3 / 4',
    touchSub: 'Suy ra bán kính r = a√3 / 8',
    step3Line1: 'V(8 cầu) = 8 × (4/3)π(a√3 / 8)³',
    step3Line2: 'P = (π√3 ÷ 16) × 100% (khử sạch a³)',
    ansBig: 'P = 34.0%',
    ansNote: 'Khung tứ diện cộng hóa trị rất thoáng',
    packingStr: '34.01% (π√3 / 16)',
    readoutPre: 'Các hạt tím là 4 nguyên tử Si nằm ở tâm của 4 trên 8 khối lập phương con cạnh <code>a/2</code>.',
    stageStrips: [
      'Bước 0: Quan sát khung FCC lồng thêm 4 nguyên tử Si tím ở 4 hốc tứ diện xen kẽ',
      'Bước 1: Tổng số nguyên tử trong 1 ô cơ sở kim cương là Z = 4 (FCC) + 4 (hốc) = 8 nguyên tử',
      'Bước 2: Hốc tứ diện (a/4, a/4, a/4) chạm đỉnh (0,0,0) ở khoảng cách 2r = a√3 / 4 ⇒ r = a√3 / 8',
      'Bước 3: Thay Z = 8 và r = a√3 / 8 vào tỉ số thể tích P = [8 × (4/3)πr³] ÷ a³'
    ],
    stage4Banner: 'Z = 8, r = a√3 / 8 ⇒ Độ đặc khít tinh thể Silic kiểu kim cương P = π√3 / 16 ≈ 34.0%'
  });
  window.VARIANT_STAGE_CAPTIONS['301-4'] = {
    title: 'Ô Mạng Lập Phương Kiểu Kim Cương & Hốc Tứ Diện Xen Kẽ Của Bán Dẫn Silic',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ô mạng tinh thể Silic kiểu kim cương với 4 hốc tứ diện màu tím được điền đầy.',
      '👣 <b>Bước 1/4:</b> Cộng khung FCC (<code>4</code>) và <code>4</code> hốc nội khối được <code>Z = 8</code> nguyên tử/ô.',
      '🔎 <b>Bước 2/4:</b> Liên kết cộng hóa trị ngắn nhất dài bằng <code>1/4</code> đường chéo chính: <code>r = a√3 / 8</code>.',
      '📐 <b>Bước 3/4:</b> Rút gọn đại số <code>a³</code> còn hằng số hình học thuần túy <code>π√3 / 16</code>.',
      '🎯 <b>Bước 4/4:</b> Độ đặc khít không gian của Silic đạt <b>P = 34.0%</b>!'
    ]
  };

  // --- 302 VARIANTS ---
  window.VARIANT_VIZ_REGISTRY['302-2'] = createRedoxBalanceLab({
    bannerLeft: 'Quy đổi 25.6 g sunfua Y {Fe, Cu, S} + H₂SO₄ đặc nóng dư',
    acidLabel: 'H₂SO₄ đặc nóng', gasLabel: 'SO₂ thoát ra', gasColor: '#d97706', solColor: '#0284c7',
    solidLabel: '25.6 g Y → {Fe, Cu, S}',
    totalE: 2.30,
    givers: [
      { label: '0.20 Fe → Fe⁺³', molE: 0.60, valTxt: '0.60 mol e', col: '#0284c7' },
      { label: '0.10 Cu → Cu⁺²', molE: 0.20, valTxt: '0.20 mol e', col: '#0d9488' },
      { label: '0.25 S⁰ → S⁺⁶', molE: 1.50, valTxt: '1.50 mol e', col: '#d97706' }
    ],
    takers: [
      { label: 'S⁺⁶ + 2e → SO₂↑', molE: 2.30, valTxt: '2·n(SO₂) = 2.30 mol e', col: '#dc2626' }
    ],
    readoutPre: 'Bảo toàn khối lượng tìm lưu huỳnh trong Y: <code>m(S) = 25.6 − (0.20×56 + 0.10×64)</code>',
    stageStrips: [
      'Bước 0: Quy đổi hỗn hợp nhiều khoáng sunfua Y về 3 nguyên tố độc lập {Fe, Cu, S}',
      'Bước 1: Bảo toàn khối lượng cho m(S) = 8.0 g (0.25 mol); đưa toàn bộ lên Fe³⁺, Cu²⁺, S⁺⁶',
      'Bước 2: Tổng electron nhường lên mức cực đại: 0.60 + 0.20 + 1.50 = 2.30 mol e',
      'Bước 3: Quy toàn bộ khí SO₂ về bán phản ứng thống nhất S⁺⁶ + 2e ⟶ SO₂'
    ],
    stage4Banner: '∑nₑ = 2.30 mol ⇒ Số mol khí SO₂ thoát ra: n(SO₂) = 2.30 ÷ 2 = 1.15 mol'
  });
  window.VARIANT_STAGE_CAPTIONS['302-2'] = {
    title: 'Quy Đổi Hỗn Hợp Sunfua {Fe, Cu, S} & Kiểm Toán Electron Với H₂SO₄ Đặc Nóng',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hòa tan <code>25.6 g</code> hỗn hợp sunfua <code>Y</code> trong <code>H₂SO₄</code> đặc nóng.',
      '👣 <b>Bước 1/4:</b> Tìm được <code>n(S) = 0.25 mol</code>; tính electron nhường của <code>Fe (0.60)</code>, <code>Cu (0.20)</code>, <code>S (1.50)</code>.',
      '🔎 <b>Bước 2/4:</b> Tổng nguồn nhường lên mức <code>+6</code> đạt <code>2.30 mol e</code>.',
      '📐 <b>Bước 3/4:</b> Mọi phân tử <code>SO₂</code> thoát ra ứng với <code>S⁺⁶</code> nhận <code>2e</code>.',
      '🎯 <b>Bước 4/4:</b> Tổng lượng khí thoát ra là <b>n(SO₂) = 1.15 mol</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['302-3'] = createRedoxBalanceLab({
    bannerLeft: 'Muối NH₄NO₃ ẩn: 11.3 g (Mg, Zn) + HNO₃ → 0.04 NO + 0.04 N₂O',
    acidLabel: 'HNO₃ loãng vừa đủ', gasLabel: 'NO + N₂O', gasColor: '#7c3aed', solColor: '#38bdf8',
    solidLabel: '0.20 Mg + 0.10 Zn (11.3 g)',
    totalE: 0.60,
    givers: [
      { label: '0.20 Mg → Mg²⁺', molE: 0.40, valTxt: '0.40 mol e', col: '#0284c7' },
      { label: '0.10 Zn → Zn²⁺', molE: 0.20, valTxt: '0.20 mol e', col: '#0d9488' }
    ],
    takers: [
      { label: 'Khí NO (3e) + N₂O (8e)', molE: 0.44, valTxt: '0.12 + 0.32 = 0.44 mol e', col: '#d97706' },
      { label: 'Ẩn: N⁺⁵ + 8e → NH₄NO₃', molE: 0.16, valTxt: 'Δnₑ = 0.16 ⇒ 0.02 mol', col: '#dc2626' }
    ],
    readoutPre: '<code>m(Zn) = 11.3 − 4.8 = 6.5 g (0.10 mol)</code>; đối chiếu electron kim loại với electron của khí',
    stageStrips: [
      'Bước 0: Hòa tan 11.3 g Mg và Zn trong HNO₃ loãng thu được dung dịch Z và 2 khí NO, N₂O',
      'Bước 1: Tổng electron hai kim loại nhường là 2(0.20) + 2(0.10) = 0.60 mol e',
      'Bước 2: Hai khí NO và N₂O mới chỉ nhận 3(0.04) + 8(0.04) = 0.44 mol e < 0.60 mol e!',
      'Bước 3: Độ hụt 0.16 mol e tố cáo có 0.16 ÷ 8 = 0.02 mol NH₄NO₃ (1.6 g) nằm trong dung dịch Z'
    ],
    stage4Banner: 'm(muối) = (11.3 + 62 × 0.60) + 80 × 0.02 = 48.5 + 1.6 = 50.1 g'
  });
  window.VARIANT_STAGE_CAPTIONS['302-3'] = {
    title: 'Phát Hiện Độ Hụt Electron & Muối NH₄NO₃ Ẩn Trong Dung Dịch Nitrat',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hòa tan <code>0.20 mol Mg</code> và <code>6.5 g Zn</code> vào <code>HNO₃</code> loãng.',
      '👣 <b>Bước 1/4:</b> Tổng số mol electron kim loại nhường đạt <code>0.60 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Khí <code>NO</code> và <code>N₂O</code> chỉ nhận <code>0.44 mol e</code> — phát hiện độ hụt <code>0.16 mol e</code>!',
      '📐 <b>Bước 3/4:</b> Lượng hụt tạo đúng <code>0.02 mol NH₄NO₃</code> (<code>1.6 g</code>) ẩn trong dung dịch <code>Z</code>.',
      '🎯 <b>Bước 4/4:</b> Tổng khối lượng muối khan là <b>m = 50.1 g</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['302-4'] = createRedoxBalanceLab({
    bannerLeft: '0.12 Fe₃O₄ + 0.15 Cu + 0.05 Fe(NO₃)₂ + 1.40 HCl → +AgNO₃ dư',
    acidLabel: '1.40 HCl rồi AgNO₃ dư', gasLabel: 'NO (2 đợt!)', gasColor: '#dc2626', solColor: '#10b981',
    solidLabel: 'Kết tủa cuối: AgCl + Ag',
    totalE: 0.47,
    givers: [
      { label: '0.12 Fe₃O₄ → 3Fe³⁺', molE: 0.12, valTxt: '0.12 mol e', col: '#0284c7' },
      { label: '0.15 Cu → Cu²⁺', molE: 0.30, valTxt: '0.30 mol e', col: '#0d9488' },
      { label: '0.05 Fe²⁺ → Fe³⁺', molE: 0.05, valTxt: '0.05 mol e', col: '#7c3aed' }
    ],
    takers: [
      { label: 'NO đợt 1 + NO đợt 2 (H⁺ dư)', molE: 0.33, valTxt: '3×(0.10 + 0.01) = 0.33 e', col: '#d97706' },
      { label: 'Ag⁺ + 1e → Ag↓ kết tủa', molE: 0.14, valTxt: 'n(Ag) = 0.14 mol', col: '#059669' }
    ],
    readoutPre: 'Kiểm tra lượng <code>H⁺</code> tiêu thụ ở giai đoạn 1: <code>2·n(O) + 4·n(NO₃⁻)₁ = 0.96 + 0.40 = 1.36 &lt; 1.40 mol</code>',
    stageStrips: [
      'Bước 0: Hòa tan hỗn hợp vào 1.40 mol HCl được dung dịch X, sau đó rót AgNO₃ dư vào X',
      'Bước 1: Cuối pư mọi Fe → Fe³⁺, Cu → Cu²⁺ ⇒ Tổng nhường = 0.12 + 0.30 + 0.05 = 0.47 mol e',
      'Bước 2: Dung dịch X dư 0.04 mol H⁺! Gặp NO₃⁻ (AgNO₃) thoát thêm 0.01 mol NO (tổng 0.11 mol)',
      'Bước 3: Bảo toàn e: n(Ag) = 0.47 − 3×0.11 = 0.14 mol; bảo toàn Cl: n(AgCl) = 1.40 mol'
    ],
    stage4Banner: 'm(kết tủa) = 1.40 × 143.5 (AgCl) + 0.14 × 108 (Ag) = 200.90 + 15.12 = 216.02 g'
  });
  window.VARIANT_STAGE_CAPTIONS['302-4'] = {
    title: 'Kiểm Toán H⁺ Dư Tái Sinh NO & Bảo Toàn Electron Toàn Trình Hai Giai Đoạn',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Quá trình 2 giai đoạn nối tiếp: hòa tan bằng <code>1.40 mol HCl</code> rồi nhỏ <code>AgNO₃</code> dư.',
      '👣 <b>Bước 1/4:</b> Tổng electron hỗn hợp đầu nhường lên <code>Fe³⁺, Cu²⁺</code> là <code>0.47 mol e</code>.',
      '🔎 <b>Bước 2/4:</b> <code>0.04 mol H⁺ dư</code> trong <code>X</code> gặp <code>NO₃⁻</code> từ <code>AgNO₃</code> sinh thêm <code>0.01 mol NO</code> (tổng <code>0.11 mol NO</code>).',
      '📐 <b>Bước 3/4:</b> Số mol bạc kim loại thực tế chỉ còn <code>n(Ag) = 0.47 − 0.33 = 0.14 mol</code> cùng <code>1.40 mol AgCl</code>.',
      '🎯 <b>Bước 4/4:</b> Tổng khối lượng kết tủa thu được là <b>m = 216.02 g</b>!'
    ]
  };

  // --- 303 VARIANTS ---
  window.VARIANT_VIZ_REGISTRY['303-2'] = createTitrationLab({
    bannerLeft: 'Chuẩn độ 25.0 mL HCOOH 0.100 M (Kₐ = 1.80 × 10⁻⁴) bằng NaOH 0.100 M ở 25 °C',
    apparatusTitle: 'Buret NaOH 0.100 M',
    sliderLbl: 'Thể tích NaOH nhỏ từ buret V',
    vMin: 0.0, vMax: 35.0, vStep: 0.5, vInit: 10.0, vAns: 25.0, vDec: 1, vUnit: 'mL',
    xShort: 'V(NaOH)', xAxisLbl: 'Thể tích NaOH 0.100 M (0 → 35 mL)',
    phMin: 2.0, phMax: 12.5,
    pHAt: (v) => {
      if (v <= 0.05) return 2.37;
      if (v < 24.95) return 3.7447 + Math.log10(v / (25.0 - v));
      if (Math.abs(v - 25.0) <= 0.06) return 8.2218;
      return 14.0 + Math.log10(((v - 25.0) * 0.100) / (25.0 + v));
    },
    colorAt: (v) => v < 24.95 ? 'rgba(224,242,254,0.35)' : 'rgba(236,72,153,0.45)',
    flaskNote: (v) => v < 24.95 ? 'Phenolphtalein: Không màu' : 'Phenolphtalein: Hồng nhạt!',
    guide1: { ph: 3.74, lbl: 'Nửa TĐ: pH = pKₐ = 3.74' },
    guide2: { v: 25.0, lbl: 'V(tđ) = 25.0 mL (V(tổng) = 50 mL)' },
    guide3: { v: 25.0, ph: 8.22, lbl: 'Thủy phân HCOO⁻ 0.050 M' },
    stageVals: [10.0, 12.5, 24.0, 26.0, 25.0],
    stageStrips: [
      'Bước 0: Nhỏ NaOH vào 25.0 mL HCOOH 0.100 M; kéo thanh trượt thể tích dò bước nhảy pH',
      'Bước 1: Tại V = 12.5 mL (nửa tương đương), pH = pKₐ = 3.74 nằm giữa vùng đệm fomat',
      'Bước 2: Tại điểm tương đương V = 25.0 mL, tổng V = 50.0 mL ⇒ C(HCOO⁻) = 0.0500 M',
      'Bước 3: Giải thủy phân bazơ liên hợp HCOO⁻ với Kb = Kw / Kₐ = 5.56 × 10⁻¹¹'
    ],
    stage4Banner: '[OH⁻] = √(0.0500 × 5.556 × 10⁻¹¹) = 1.667 × 10⁻⁶ M ⇒ Điểm tương đương có pH = 8.22'
  });
  window.VARIANT_STAGE_CAPTIONS['303-2'] = {
    title: 'Đường Cong Chuẩn Độ HCOOH Bằng NaOH & Bước Nhảy Thủy Phân Tại Điểm Tương Đương',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Chuẩn độ <code>25.0 mL HCOOH 0.100 M</code> bằng <code>NaOH 0.100 M</code>.',
      '👣 <b>Bước 1/4:</b> Đi qua vùng đệm fomat với tâm điểm nửa tương đương <code>pH = 3.74</code>.',
      '🔎 <b>Bước 2/4:</b> Chú ý hiệu ứng pha loãng đôi thể tích tại <code>V = 25.0 mL</code>: <code>C(HCOO⁻) = 0.0500 M</code>.',
      '📐 <b>Bước 3/4:</b> Thủy phân <code>HCOO⁻</code> làm bước nhảy vọt qua <code>pH &gt; 7</code>, đổi màu hồng phenolphtalein.',
      '🎯 <b>Bước 4/4:</b> Giá trị chính xác tại điểm tương đương là <b>pH = 8.22</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['303-3'] = createTitrationLab({
    bannerLeft: 'Pha 500.0 mL Hệ đệm Photphat sinh lý pH = 7.40 (C(tổng) = 0.200 M, pKₐ₂ = 7.20)',
    apparatusTitle: 'Bình định mức 500 mL',
    sliderLbl: 'Phần trăm mol dạng bazơ Na₂HPO₄',
    vMin: 15, vMax: 85, vStep: 0.5, vInit: 50.0, vAns: 61.3, vDec: 1, vUnit: '%',
    xShort: '%Na₂HPO₄', xAxisLbl: 'Phần trăm mol Na₂HPO₄ trong tổng 0.100 mol photphat (%)',
    phMin: 6.2, phMax: 8.2,
    pHAt: (pct) => 7.20 + Math.log10(pct / (100 - pct)),
    colorAt: (_, ph) => Math.abs(ph - 7.40) < 0.06 ? 'rgba(16,185,129,0.38)' : 'rgba(56,189,248,0.28)',
    flaskNote: (pct) => `m(Na₂HPO₄) = ${(0.100 * (pct / 100) * 142).toFixed(2)} g`,
    guide1: { ph: 7.20, lbl: 'Tỉ lệ 1:1 ⇒ pH = pKₐ₂ = 7.20' },
    guide2: { v: 61.31, lbl: 'Đích pH sinh lý = 7.40' },
    guide3: { v: 61.31, ph: 7.40, lbl: 'r = 10⁰·²⁰ = 1.585' },
    stageVals: [50.0, 40.0, 58.0, 68.0, 61.3],
    stageStrips: [
      'Bước 0: Chọn cặp liên hợp nấc 2 (H₂PO₄⁻ / HPO₄²⁻) có pKₐ₂ = 7.20 sát pH 7.40 nhất',
      'Bước 1: Tổng số mol photphat trong 500.0 mL dung dịch 0.200 M là n(tổng) = 0.1000 mol',
      'Bước 2: Từ 7.40 = 7.20 + log₁₀(r) suy ra tỉ số [HPO₄²⁻] / [H₂PO₄⁻] = 10⁰·²⁰ ≈ 1.5849',
      'Bước 3: Dạng bazơ Na₂HPO₄ (M = 142.0) chiếm 1.5849 ÷ 2.5849 = 61.314% tổng số mol'
    ],
    stage4Banner: 'n(Na₂HPO₄) = 0.06131 mol ⇒ Khối lượng Na₂HPO₄ khan cần cân: m = 8.71 g'
  });
  window.VARIANT_STAGE_CAPTIONS['303-3'] = {
    title: 'Thiết Kế Tỉ Lệ Cặp Muối NaH₂PO₄ / Na₂HPO₄ Cho Hệ Đệm Sinh Lý pH 7.40',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khảo sát <code>pH</code> của hệ đệm photphat nấc 2 quanh <code>pKₐ₂ = 7.20</code>.',
      '👣 <b>Bước 1/4:</b> Định mức <code>0.500 L × 0.200 M</code> cần tổng cộng <code>0.1000 mol</code> hai muối.',
      '🔎 <b>Bước 2/4:</b> Tỉ số mol bazơ / axit để đạt <code>pH = 7.40</code> là <code>10⁰·²⁰ = 1.5849</code>.',
      '📐 <b>Bước 3/4:</b> Tính số mol <code>Na₂HPO₄</code> chiếm <code>61.31%</code> (<code>0.06131 mol</code>).',
      '🎯 <b>Bước 4/4:</b> Nhân với <code>M = 142.0 g/mol</code> được khối lượng cân <b>m = 8.71 g</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['303-4'] = createTitrationLab({
    bannerLeft: 'Chuẩn độ kép Warder 25.0 mL hỗn hợp (NaOH + Na₂CO₃) bằng HCl 0.100 M',
    apparatusTitle: 'Chuẩn độ 2 chỉ thị',
    sliderLbl: 'Tổng thể tích HCl 0.100 M đã nhỏ',
    vMin: 0.0, vMax: 50.0, vStep: 1.0, vInit: 10.0, vAns: 42.0, vDec: 1, vUnit: 'mL',
    xShort: 'V(tổng)(HCl)', xAxisLbl: 'Tổng thể tích HCl 0.100 M nhỏ từ mốc 0 (0 → 50 mL)',
    phMin: 2.0, phMax: 13.0,
    pHAt: (v) => {
      if (v < 18) return 12.6 - 0.08 * v;
      if (v < 30) return 10.33 + 0.55 * Math.log10(Math.max(0.08, (30 - v) / Math.max(0.1, v - 18)));
      if (Math.abs(v - 30) < 0.4) return 8.34;
      if (v < 42) return 6.35 + 0.55 * Math.log10(Math.max(0.08, (42 - v) / Math.max(0.1, v - 30)));
      if (Math.abs(v - 42) < 0.4) return 3.85;
      return 2.4 - 0.02 * (v - 42);
    },
    colorAt: (v) => v < 30 ? 'rgba(236,72,153,0.45)' : (v < 42 ? 'rgba(250,204,21,0.34)' : 'rgba(239,68,68,0.48)'),
    flaskNote: (v) => v < 30 ? 'Phenolphtalein: Hồng' : (v < 42 ? 'Metyl da cam: Vàng' : 'Metyl da cam: Đỏ cam!'),
    guide1: { ph: 8.34, lbl: 'Chốt 1 (PP mất hồng): pH ≈ 8.3' },
    guide2: { v: 30.0, lbl: 'V₁ = 30.0 mL (OH⁻ + CO₃²⁻→HCO₃⁻)' },
    guide3: { v: 42.0, ph: 3.85, lbl: '+V₂ = +12.0 mL (HCO₃⁻→CO₂)' },
    stageVals: [10.0, 30.0, 36.0, 45.0, 42.0],
    stageStrips: [
      'Bước 0: Nhỏ HCl 0.100 M vào 25.0 mL mẫu A (NaOH + Na₂CO₃) có mặt phenolphtalein màu hồng',
      'Bước 1: Chốt 1 tại V₁ = 30.0 mL (pH ≈ 8.3): hết sạch NaOH và CO₃²⁻ vừa chuyển hết thành HCO₃⁻',
      'Bước 2: Thêm metyl da cam (vàng) rồi nhỏ thêm V₂ = 12.0 mL (tổng 42.0 mL) để chuyển hết HCO₃⁻ → CO₂',
      'Bước 3: Suy ra Na₂CO₃ ăn 12.0 mL ở mỗi nấc ⇒ Riêng NaOH ăn V₁ − V₂ = 30.0 − 12.0 = 18.0 mL HCl!'
    ],
    stage4Banner: 'n(NaOH) = 18.0 × 0.100 = 1.80 mmol ⇒ Nồng độ [NaOH] = 1.80 ÷ 25.0 = 0.072 M'
  });
  window.VARIANT_STAGE_CAPTIONS['303-4'] = {
    title: 'Đường Cong Chuẩn Độ Hai Bước Nhảy Warder (NaOH + Na₂CO₃) Với Hai Chỉ Thị',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Mẫu kiềm hỗn hợp có màu hồng của phenolphtalein ở vùng <code>pH &gt; 10</code>.',
      '👣 <b>Bước 1/4:</b> Mất màu hồng tại <code>V₁ = 30.0 mL</code> (<code>pH ≈ 8.3</code>): <code>n(NaOH) + n(Na₂CO₃) = 3.00 mmol</code>.',
      '🔎 <b>Bước 2/4:</b> Thêm metyl da cam, nhỏ thêm <code>V₂ = 12.0 mL</code> tới <code>42.0 mL</code>: <code>n(Na₂CO₃) = 1.20 mmol</code>.',
      '📐 <b>Bước 3/4:</b> Hiệu số thể tích <code>V₁ − V₂ = 18.0 mL</code> tách riêng lượng <code>NaOH = 1.80 mmol</code>.',
      '🎯 <b>Bước 4/4:</b> Chia cho <code>25.0 mL</code> mẫu thu được <b>[NaOH] = 0.072 M</b>!'
    ]
  };

  // --- 304 VARIANTS ---
  window.VARIANT_VIZ_REGISTRY['304-2'] = createThermoLab({
    mode: 'hess',
    bannerLeft: 'Chu trình nhiệt hóa học Định luật Hess xác định ΔfH°₂₉₈ của khí CO(k)',
    sliderLbl: 'Nhánh khảo sát trên chu trình Hess',
    min: 0, max: 2, step: 1, dec: 0, unit: '',
    readoutFn: (_, st) => st < 2 ? 'Hai phản ứng đốt cháy đo được: <code>ΔH°₁ = −393.5 kJ/mol</code> và <code>ΔH°₂ = −283.0 kJ/mol</code>.' : 'Đảo chiều phản ứng (2) biến <code>−283.0</code> thành <code>+283.0 kJ/mol</code> rồi cộng với (1).',
    stageVals: [0, 1, 2, 2, 2],
    stageStrips: [
      'Bước 0: Hai phép đốt cháy trực tiếp C(graphit) và CO(k) cùng dẫn về đáy bền CO₂(k)',
      'Bước 1: Cần tìm độ chênh enthalpy từ bậc [C + O₂] xuống bậc trung gian [CO + ½ O₂]',
      'Bước 2: Giữ nguyên chiều phản ứng (1) và đảo ngược mũi tên phản ứng (2) (−ΔH°₂ = +283.0 kJ)',
      'Bước 3: Cộng khép kín chu trình: ΔfH°(CO) = ΔH°₁ + (−ΔH°₂) = −393.5 + 283.0'
    ],
    stage4Banner: 'Enthalpy tạo thành chuẩn của khí CO ở 298 K là ΔfH°₂₉₈ = −110.5 kJ/mol'
  });
  window.VARIANT_STAGE_CAPTIONS['304-2'] = {
    title: 'Giản Đồ Bậc Thang Enthalpy Chu Trình Hess: C(graphit) → CO(k) → CO₂(k)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hai phản ứng đốt cháy thực nghiệm của than chì và khí <code>CO</code> về cùng mức đáy <code>CO₂</code>.',
      '👣 <b>Bước 1/4:</b> Xác định mũi tên mục tiêu tạo thành 1 mol <code>CO(k)</code> từ đơn chất bền.',
      '🔎 <b>Bước 2/4:</b> Đảo ngược chiều mũi tên (2) thành <code>CO₂ → CO + ½ O₂</code> (<code>+283.0 kJ/mol</code>).',
      '📐 <b>Bước 3/4:</b> Khử trung gian <code>CO₂</code> theo tính chất hàm trạng thái của Enthalpy.',
      '🎯 <b>Bước 4/4:</b> Giá trị cần tìm là <b>ΔfH°₂₉₈(CO) = −110.5 kJ/mol</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['304-3'] = createThermoLab({
    mode: 'plot',
    bannerLeft: 'Cân bằng phân li N₂O₄(k) ⇌ 2NO₂(k) ở 298 K (ΔrG° = +4.73 kJ/mol, Kp = 0.1482)',
    sliderLbl: 'Áp suất tổng P giữ trên piston',
    min: 0.2, max: 3.0, step: 0.1, dec: 2, unit: 'bar',
    yMin: 5, yMax: 48, yLbl: 'α (%)', xLbl: 'Áp suất tổng P lúc cân bằng (0.20 → 3.00 bar)',
    yAt: (P) => Math.sqrt(0.14821 / (4 * P + 0.14821)) * 100,
    ansX: 1.0, guideX: 1.0,
    reactorTitle: 'Xi-lanh N₂O₄ ⇌ 2NO₂',
    reactorFill: (_, al) => `rgba(180,83,9,${clamp(al / 75, 0.14, 0.58).toFixed(2)})`,
    pistonShift: (P) => clamp(Math.round(8 + P * 10), 10, 38),
    reactorMidTxt: (P) => `P = ${P.toFixed(2)} bar`,
    reactorSubTxt: (_, al, st) => st === 0 ? 'Màu nâu đỏ NO₂ đổi theo P' : `n(tổng) = 1 + α (${al.toFixed(1)}%)`,
    reactorFoot: 'T = 298 K không đổi',
    dotTxt: (P, al) => `${P.toFixed(1)} bar: ${al.toFixed(1)}%`,
    readoutFn: (P) => `Ở <code>P = ${P.toFixed(2)} bar</code>: tăng áp suất nén piston đẩy cân bằng về phía ít mol khí <code>N₂O₄</code> (màu nâu nhạt đi).`,
    stageVals: [2.2, 1.8, 1.4, 0.5, 1.0],
    stageStrips: [
      'Bước 0: Xi-lanh khí N₂O₄ ⇌ 2NO₂ ở 298 K; kéo thanh trượt áp suất P quan sát định luật Le Chatelier',
      'Bước 1: Từ ΔrG° = +4730 J/mol tính hằng số cân bằng Kp = exp(−4730 / (8.314×298)) = 0.1482',
      'Bước 2: Nhớ tổng số mol khí lúc cân bằng là (1 − α) + 2α = 1 + α ⇒ Kp = 4α²P ÷ (1 − α²)',
      'Bước 3: Thay P = 1.00 bar vào 4α² / (1 − α²) = 0.14821 để giải ra độ phân li α'
    ],
    stage4Banner: 'Ở 298 K và P = 1.00 bar: Kp = 0.1482 ⇒ Độ phân li cân bằng α = 18.9%'
  });
  window.VARIANT_STAGE_CAPTIONS['304-3'] = {
    title: 'Xi-lanh Khí Đẳng Nhiệt N₂O₄ ⇌ 2NO₂ & Đường Cong Độ Phân Li α Theo Áp Suất P',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khảo sát xi-lanh khí <code>N₂O₄ ⇌ 2NO₂</code> ở <code>P = 2.20 bar</code>.',
      '👣 <b>Bước 1/4:</b> Đổi <code>ΔrG° = +4730 J/mol</code> sang <code>Kp = e⁻¹·⁹⁰⁹ = 0.1482</code>.',
      '🔎 <b>Bước 2/4:</b> Lập phân áp suất theo tổng mol khí <code>1 + α</code> thu được <code>Kp = 4α²P / (1 − α²)</code>.',
      '📐 <b>Bước 3/4:</b> Kiểm tra sự tăng vọt độ phân li khi hạ áp suất xuống <code>0.50 bar</code>.',
      '🎯 <b>Bước 4/4:</b> Đưa piston về đúng <code>P = 1.00 bar</code> chốt <b>α = 18.9%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['304-4'] = createThermoLab({
    mode: 'plot',
    bannerLeft: 'Chuyển đổi Kp ↔ Kc phản ứng Haber: N₂ + 3H₂ ⇌ 2NH₃ (Δn = −2)',
    sliderLbl: 'Nhiệt độ tháp tổng hợp T',
    min: 600, max: 900, step: 1, dec: 0, unit: 'K',
    yMin: 0.8, yMax: 2.6, yLbl: '10⁵/(RT)²', xLbl: 'Nhiệt độ T (600 → 900 K, tại 773 K có Kc = 0.0600)',
    yAt: (T) => (0.0600 / Math.pow(0.08314 * T, 2)) * 1e5,
    ansX: 773, guideX: 773,
    reactorTitle: 'Tháp tổng hợp NH₃',
    reactorFill: () => 'rgba(14,165,233,0.20)',
    pistonShift: () => 14,
    reactorMidTxt: () => 'N₂ + 3H₂ ⇌ 2NH₃',
    reactorSubTxt: () => 'Δn(khí) = 2 − 4 = −2',
    reactorFoot: 'R = 0.08314 L·bar/(mol·K)',
    dotTxt: (T, val) => `${T.toFixed(0)} K: a=${val.toFixed(2)}`,
    readoutFn: (T) => `Tích số <code>R·T</code> tại <code>${T.toFixed(0)} K</code> bằng <code>${(0.08314 * T).toFixed(2)} L·bar/mol</code>.`,
    stageVals: [650, 700, 820, 860, 773],
    stageStrips: [
      'Bước 0: Phản ứng tổng hợp NH₃ từ 4 mol khí đầu tạo 2 mol khí sản phẩm',
      'Bước 1: Xác định biến thiên số mol khí Δn = 2 − (1 + 3) = −2 (số mũ âm!)',
      'Bước 2: Chọn đúng hằng số R = 0.08314 L·bar/(mol·K) và đổi 500 °C → T = 773 K',
      'Bước 3: Tính R·T = 64.267 L·bar/mol ⇒ Kp = 0.0600 ÷ (64.267)² bar⁻²'
    ],
    stage4Banner: 'Tại T = 773 K: Kp = 1.45 × 10⁻⁵ bar⁻² ⇒ Hệ số cần tìm a = 1.45'
  });
  window.VARIANT_STAGE_CAPTIONS['304-4'] = {
    title: 'Hệ Thức Chuyển Đổi Kp = Kc · (RT)⁻² Trong Tháp Tổng Hợp Amoniac Haber–Bosch',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khảo sát nhân tử chuyển đổi <code>(RT)⁻²</code> theo nhiệt độ tuyệt đối <code>T</code>.',
      '👣 <b>Bước 1/4:</b> Biến thiên số mol pha khí của phương trình là <code>Δn = 2 − 4 = −2</code>.',
      '🔎 <b>Bước 2/4:</b> Đổi <code>500 °C = 773 K</code> và dùng <code>R = 0.08314 L·bar/(mol·K)</code>.',
      '📐 <b>Bước 3/4:</b> Chia <code>Kc = 0.0600</code> cho <code>(64.267)² = 4130.3</code>.',
      '🎯 <b>Bước 4/4:</b> Tại <code>773 K</code> thu được <code>Kp = 1.45 × 10⁻⁵ bar⁻²</code> ⇒ <b>a = 1.45</b>!'
    ]
  };

  // --- 305 VARIANTS ---
  window.VARIANT_VIZ_REGISTRY['305-2'] = createStereoMechLab({
    mode: 'sn2',
    bannerLeft: '(R)-2-bromobutan + NaCN/DMSO: Nghịch đảo Walden Sₙ2 (92%) & Racemic (8%)',
    sliderLbl: 'Tọa độ tiến trình phản ứng Sₙ2 ξ',
    readoutPre: '<code>CN⁻</code> tấn công mặt sau góc <code>180°</code>; đồng phân <code>(S)</code> tinh khiết có <code>[α]₀ = +25.0°</code>.',
    stageVals: [10, 50, 85, 95, 100],
    stageStrips: [
      'Bước 0: Chất đầu (R)-2-bromobutan tinh khiết 100% trước khi tác nhân CN⁻ tấn công',
      'Bước 1: Trạng thái chuyển tiếp phẳng 5 phối trí [NC···C···Br]‡ làm lật ngược chiếc ô Walden',
      'Bước 2: Nhóm –CN vẫn giữ hạng ưu tiên CIP #1 như –Br nên nghịch đảo Walden biến (R) thành (S)',
      'Bước 3: 8% racemic hóa tự triệt tiêu góc quay cực ⇒ Độ dư đối quang sản phẩm ee = 92.0%'
    ],
    stage4Banner: '%(S) = 96%, %(R) = 4% ⇒ ee = 92.0% ⇒ Góc quay cực riêng [α] = +25.0° × 0.920 = +23.0°'
  });
  window.VARIANT_STAGE_CAPTIONS['305-2'] = {
    title: 'Cơ Chế Nghịch Đảo Chiếc Ô Walden Sₙ2 & Độ Dư Đối Quang ee Trên Phân Cực Kế',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Phân tử <code>(R)-2-bromobutan</code> và tác nhân nucleophin <code>CN⁻</code> tiến vào từ phía đối diện.',
      '👣 <b>Bước 1/4:</b> Đỉnh rào năng lượng <code>ξ = 50%</code>: trạng thái chuyển tiếp lưỡng tháp tam giác phẳng.',
      '🔎 <b>Bước 2/4:</b> Hoàn tất lật ô Walden sang cấu hình <code>(S)-2-metylbutanenitril</code>.',
      '📐 <b>Bước 3/4:</b> Tách <code>92% Sₙ2</code> + <code>8% racemic</code> cho <code>96% (S) : 4% (R) ⇒ ee = 92.0%</code>.',
      '🎯 <b>Bước 4/4:</b> Góc quay cực riêng của hỗn hợp sản phẩm là <b>[α] = +23.0°</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['305-3'] = createStereoMechLab({
    mode: 'centers', symmetric: true,
    bannerLeft: 'Phân tử đối xứng 2,3,4-trihiđroxipentanđial: OHC–C²H(OH)–C³H(OH)–C⁴H(OH)–CHO',
    molHeader: 'Mặt Phẳng Đối Xứng Gương σ & Tâm Giả Bất Đối C3 (3r / 3s) Khi Hai Đầu Giống Nhau',
    sliderLbl: 'Quét kiểm tra đối xứng hai nửa phân tử',
    nodes: [
      { x: 56, y: 142, lbl: 'C1', rawSub: '–CHO', sub: 'Đầu trái', stereo: false },
      { x: 124, y: 116, lbl: 'C2*', rawSub: 'CH(OH)', sub: '2R / 2S', stereo: true, col: '#0284c7' },
      { x: 192, y: 142, lbl: '—', rawSub: 'Liên kết', sub: 'Nửa trái', stereo: false },
      { x: 260, y: 116, lbl: 'C3', rawSub: 'CH(OH)', sub: 'Tâm r / s', stereo: true, col: '#dc2626' },
      { x: 328, y: 142, lbl: '—', rawSub: 'Liên kết', sub: 'Nửa phải', stereo: false },
      { x: 396, y: 116, lbl: 'C4*', rawSub: 'CH(OH)', sub: '4R / 4S', stereo: true, col: '#0284c7' },
      { x: 464, y: 142, lbl: 'C5', rawSub: '–CHO', sub: 'Đầu phải', stereo: false }
    ],
    readoutPre: 'Hai đầu đều là <code>–CHO</code> nên phép quay <code>180°</code> chồng khít <code>(2S, 4R)</code> lên <code>(2R, 4S)</code>!',
    stageVals: [15, 40, 70, 90, 100],
    stageStrips: [
      'Bước 0: Phân tử đối xứng hai đầu OHC–CH(OH)–CH(OH)–CH(OH)–CHO; không được áp vội 2³ = 8!',
      'Bước 1: Khi hai đầu cùng cấu hình (2R,4R) hoặc (2S,4S): C3 không giả bất đối ⇒ 2 đồng phân quang hoạt',
      'Bước 2: Bật mặt phẳng gương σ qua C3 khi một bên 2R, một bên 4S: (2R,4S) trùng với (2S,4R)!',
      'Bước 3: Khi hai đầu trái cấu hình (R > S), C3 giả bất đối tạo 2 đồng phân meso: (2R,3r,4S) & (2R,3s,4S)'
    ],
    stage4Banner: '2 đồng phân quang hoạt [(2R,4R), (2S,4S)] + 2 đồng phân meso ⇒ Tổng đúng 4 đồng phân!'
  });
  window.VARIANT_STAGE_CAPTIONS['305-3'] = {
    title: 'Phân Tích Đối Xứng Nội Phân Tử & Tâm Giả Bất Đối C3 (3r / 3s)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khung 5 cacbon đối xứng hai đầu <code>–CHO</code>.',
      '👣 <b>Bước 1/4:</b> Cặp cùng cấu hình <code>(2R, 4R)</code> và <code>(2S, 4S)</code> làm <code>C3</code> mất tính bất đối ⇒ cho <code>2</code> đối quang.',
      '🔎 <b>Bước 2/4:</b> Mặt phẳng đối xứng gương <code>σ</code> đi qua chính giữa <code>C3</code> khi hai bên trái cấu hình <code>(2R, 4S)</code>.',
      '📐 <b>Bước 3/4:</b> Tâm giả bất đối <code>C3</code> tách thành hai cấu hình <i>meso</i> riêng biệt <code>3r</code> và <code>3s</code>.',
      '🎯 <b>Bước 4/4:</b> Tổng cộng có chính xác <b>4 đồng phân lập thể</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['305-4'] = createStereoMechLab({
    mode: 'ae_shift',
    bannerLeft: 'Cộng AE 3-metylbut-1-en + HCl: Chuyển vị 1,2-H⁻ gấp 3.0 lần bắt Cl⁻',
    sliderLbl: 'Tiến trình phản ứng qua hố thế năng carbocation',
    readoutPre: 'Tổng sản phẩm <code>0.400 mol C₅H₁₁Cl</code> (<code>M = 106.5 g/mol</code>) chia theo tỉ số tốc độ <code>3.00 : 1.00</code>.',
    stageVals: [10, 32, 66, 88, 100],
    stageStrips: [
      'Bước 0: Cộng proton H⁺ theo Markovnikov vào C1 của (CH₃)₂CH–CH=CH₂',
      'Bước 1: Tạo trung gian carbocation bậc hai (CH₃)₂CH–C⁺H–CH₃ tại hố thế năng thứ nhất',
      'Bước 2: H⁻ từ C3 trượt sang C2 (1,2-hydride shift) sập xuống hố carbocation bậc ba sâu hơn!',
      'Bước 3: Tỉ số tốc độ 3 : 1 cho 75% sản phẩm chuyển vị (0.75 × 0.400 = 0.300 mol)'
    ],
    stage4Banner: 'n(2-clo-2-metylbutan) = 0.300 mol × 106.5 g/mol ⇒ Khối lượng m = 31.95 g'
  });
  window.VARIANT_STAGE_CAPTIONS['305-4'] = {
    title: 'Giản Đồ Năng Lượng Hai Hố Thế Carbocation & Chuyển Vị 1,2-Hiđrua',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Anken <i>3-metylbut-1-en</i> tiếp nhận proton <code>H⁺</code> ở bước mở đầu.',
      '👣 <b>Bước 1/4:</b> Hình thành carbocation bậc hai <code>(CH₃)₂CH–C⁺H–CH₃</code>.',
      '🔎 <b>Bước 2/4:</b> Chuyển vị <code>1,2-H⁻</code> vượt rào thấp sang carbocation bậc ba bền vững.',
      '📐 <b>Bước 3/4:</b> Phân chia động học <code>3 : 1</code> cho <code>0.300 mol</code> sản phẩm chuyển vị.',
      '🎯 <b>Bước 4/4:</b> Khối lượng <i>2-clo-2-metylbutan</i> thu được là <b>31.95 g</b>!'
    ]
  };

  // --- 306 VARIANTS ---
  window.VARIANT_VIZ_REGISTRY['306-2'] = createRedoxTitrationLab({
    bannerLeft: 'Chuẩn độ 1.960 g muối Mohr (hút 20/100 mL) bằng KMnO₄ 0.0080 M',
    benchTitle: 'Bình định mức 100 mL → Pipet 20 mL',
    sliderLbl: 'Thể tích KMnO₄ 0.00800 M nhỏ từ buret',
    vMax: 28.0, vEq: 23.50,
    vessel1Lbl: 'Định mức 100 mL',
    factorLbl: 'Trích 1/5',
    titrantCol: '#9333ea',
    bottleCol: () => '#bbf7d0',
    colorFn: (r) => r < 0.998 ? 'rgba(187,247,208,0.35)' : 'rgba(217,70,239,0.42)',
    endpointTxt: (r) => r < 0.998 ? 'Dung dịch không màu' : 'Hồng nhạt bền 30s (Điểm cuối!)',
    bridgeEq: '5 Fe²⁺ + MnO₄⁻ + 8 H⁺ ⟶ 5 Fe³⁺ + Mn²⁺ + 4 H₂O',
    ratioRule: 'n(Fe²⁺, 20 mL) = 5 · n(KMnO₄) • Hệ số bình = ×5',
    step3Calc: 'n(100 mL) = 5 × 9.40×10⁻⁴ = 4.70×10⁻³ mol (× 392 g/mol)',
    indicatorNote: 'Tự chỉ thị bằng giọt KMnO₄ tím hồng dư đầu tiên',
    stageVals: [8.00, 15.00, 21.00, 23.00, 23.50],
    stageStrips: [
      'Bước 0: Hòa tan 1.960 g mẫu vào bình 100.0 mL, dùng pipet trích 20.00 mL đem chuẩn độ',
      'Bước 1: Trong môi trường H₂SO₄ loãng, 1 mol MnO₄⁻ oxi hóa đúng 5 mol Fe²⁺',
      'Bước 2: Đừng quên hệ số trích mẫu k = 100.0 ÷ 20.00 = 5 lần để quy về cả lọ mẫu cân!',
      'Bước 3: Tại sát điểm cuối, tính khối lượng muối Mohr nguyên chất m = n(tổng) × 392.0 g/mol'
    ],
    stage4Banner: 'V = 23.50 mL ⇒ m(Mohr) = 1.8424 g / 1.960 g ⇒ Độ tinh khiết đạt 94.0%'
  });
  window.VARIANT_STAGE_CAPTIONS['306-2'] = {
    title: 'Hệ Thống Định Mức 100 mL – Trích Mẫu 20 mL & Chuẩn Độ Tự Chỉ Thị KMnO₄',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Quy trình pha mẫu <code>1.960 g</code> thành <code>100.0 mL</code> và hút <code>20.00 mL</code> vào bình nón.',
      '👣 <b>Bước 1/4:</b> Tỉ lệ hợp thức chuẩn độ permanganat: <code>n(Fe²⁺) = 5 · n(KMnO₄)</code>.',
      '🔎 <b>Bước 2/4:</b> Nhân hệ số pha loãng <code>× 5</code> để quy từ phần trích lên toàn mẫu.',
      '📐 <b>Bước 3/4:</b> Khối lượng phân tử muối Mohr <code>M = 392.0 g/mol</code>.',
      '🎯 <b>Bước 4/4:</b> Điểm cuối hồng nhạt tại <code>23.50 mL</code> chốt độ tinh khiết <b>94.0%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['306-3'] = createRedoxTitrationLab({
    bannerLeft: 'Chuẩn độ ngược 0.500 g quặng MnO₂ bằng H₂C₂O₄ + KMnO₄ 0.020 M',
    benchTitle: 'Hòa tan quặng bằng H₂C₂O₄ dư → Chuẩn độ dư',
    sliderLbl: 'Thể tích KMnO₄ 0.0200 M chuẩn độ H₂C₂O₄ dư',
    vMax: 26.0, vEq: 20.00,
    vessel1Lbl: '6.00 mmol H₂C₂O₄',
    factorLbl: 'Còn dư',
    titrantCol: '#9333ea',
    bottleCol: (st) => st === 0 ? '#44403c' : '#e2e8f0',
    colorFn: (r) => r < 0.998 ? 'rgba(241,245,249,0.4)' : 'rgba(217,70,239,0.42)',
    endpointTxt: (r) => r < 0.998 ? 'Đang chuẩn độ nóng 65 °C' : 'Hồng nhạt bền (Hết H₂C₂O₄ dư!)',
    bridgeEq: 'n(H₂C₂O₄ đầu) = n(MnO₂) + (5/2)·n(KMnO₄)',
    ratioRule: 'Tổng H₂C₂O₄ đầu = 50.0 × 0.120 = 6.00 mmol',
    step3Calc: 'n(H₂C₂O₄ dư) = 1.00 mmol ⇒ n(MnO₂) = 5.00 mmol',
    indicatorNote: 'Đun ấm 60–70 °C tạo Mn²⁺ tự xúc tác, tránh phân hủy',
    stageVals: [6.00, 12.00, 17.50, 19.50, 20.00],
    stageStrips: [
      'Bước 0: Hòa tan 0.500 g quặng MnO₂ rắn bằng lượng dư chính xác 6.00 mmol H₂C₂O₄ nóng',
      'Bước 1: Tổng quỹ 6.00 mmol H₂C₂O₄ chia làm 2 phần: phần ăn bởi MnO₂ + phần dư ăn bởi KMnO₄',
      'Bước 2: Phản ứng chuẩn độ nóng 60–70 °C có tỉ lệ n(H₂C₂O₄ dư) = (5/2) · n(KMnO₄)',
      'Bước 3: Trừ lượng dư 1.00 mmol khỏi 6.00 mmol tìm được số mol MnO₂ (M = 87.0 g/mol)'
    ],
    stage4Banner: 'V = 20.00 mL ⇒ n(MnO₂) = 5.00 mmol (0.435 g) ⇒ Hàm lượng MnO₂ = 87.0%'
  });
  window.VARIANT_STAGE_CAPTIONS['306-3'] = {
    title: 'Kỹ Thuật Chuẩn Độ Ngược Quặng Pyrolusit (MnO₂) Ở 60–70 °C',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Dùng <code>50.00 mL H₂C₂O₄ 0.120 M</code> (<code>6.00 mmol</code>) hòa tan hết mẫu quặng rắn.',
      '👣 <b>Bước 1/4:</b> Thiết lập bảo toàn electron giữa tổng <code>H₂C₂O₄</code> với <code>MnO₂</code> và <code>KMnO₄</code>.',
      '🔎 <b>Bước 2/4:</b> Chuẩn độ phần <code>H₂C₂O₄</code> còn thừa theo tỉ lệ <code>5 : 2</code>.',
      '📐 <b>Bước 3/4:</b> Tìm được <code>n(MnO₂) = 6.00 − 1.00 = 5.00 mmol</code>.',
      '🎯 <b>Bước 4/4:</b> Khối lượng <code>0.435 g / 0.500 g</code> cho hàm lượng <b>MnO₂ = 87.0%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['306-4'] = createRedoxTitrationLab({
    bannerLeft: 'Định lượng viên Vitamin C (hút 25/250 mL) bằng KIO₃ 0.010 M + KI',
    benchTitle: 'Bình 250 mL → Pipet 25 mL (+KI, tinh bột)',
    sliderLbl: 'Thể tích KIO₃ 0.0100 M nhỏ từ buret',
    vMax: 24.0, vEq: 19.00,
    vessel1Lbl: '1 viên / 250 mL',
    factorLbl: 'Trích 1/10',
    titrantCol: '#38bdf8',
    bottleCol: () => '#fef08a',
    colorFn: (r) => r < 0.998 ? 'rgba(254,249,195,0.35)' : 'rgba(30,58,138,0.78)',
    endpointTxt: (r) => r < 0.998 ? 'Vitamin C khử sạch I₂ (Không màu)' : 'Bật màu xanh tím sắc nét!',
    bridgeEq: 'IO₃⁻ + 5I⁻ + 6H⁺ ⟶ 3I₂;  C₆H₈O₆ + I₂ ⟶ C₆H₆O₆ + 2HI',
    ratioRule: 'Bắc cầu: n(Vit C) = 3·n(KIO₃) • Hệ số bình ×10',
    step3Calc: 'n(viên) = 10 × 3 × 0.190 = 5.70 mmol (×176 mg)',
    indicatorNote: 'Có sẵn hồ tinh bột — giọt KIO₃ dư bật màu xanh tím!',
    stageVals: [5.00, 11.00, 16.00, 18.50, 19.00],
    stageStrips: [
      'Bước 0: Hòa tan viên sủi vào 250.0 mL nước đun sôi để nguội, hút 25.00 mL thêm KI dư & hồ tinh bột',
      'Bước 1: Mỗi 1 mol KIO₃ gặp KI dư sinh ra tại chỗ 3 mol I₂ (tương đương trao đổi 6 mol e!)',
      'Bước 2: Mỗi phân tử Vitamin C (M = 176.0) nhường 2e nên n(Vitamin C) = 3 · n(KIO₃)',
      'Bước 3: Nhân hệ số định mức 250 ÷ 25 = 10 và đổi khối lượng ra đơn vị miligam (mg)'
    ],
    stage4Banner: 'V(KIO₃) = 19.00 mL ⇒ n(viên) = 5.70 mmol ⇒ Hàm lượng Vitamin C = 1003.2 mg'
  });
  window.VARIANT_STAGE_CAPTIONS['306-4'] = {
    title: 'Sinh Iot In-Situ Từ KIO₃ – KI & Chuẩn Độ Hàm Lượng Viên Sủi Vitamin C',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Trích <code>25.00 mL</code> (tức <code>1/10</code> viên sủi) có sẵn <code>KI</code> dư và hồ tinh bột không màu.',
      '👣 <b>Bước 1/4:</b> <code>IO₃⁻</code> sinh <code>3 I₂</code> tại chỗ và bị Vitamin C khử ngay tức khắc.',
      '🔎 <b>Bước 2/4:</b> Thiết lập tỉ lệ <code>n(C₆H₈O₆) = 3 · n(KIO₃)</code> (trao đổi <code>6e</code> trên mỗi <code>KIO₃</code>).',
      '📐 <b>Bước 3/4:</b> Quy lên bình <code>250.0 mL</code> (<code>× 10</code>) với <code>M = 176.0 g/mol</code>.',
      '🎯 <b>Bước 4/4:</b> Bật màu xanh tím tại <code>19.00 mL</code> ⇒ Viên sủi chứa <b>1003.2 mg</b> Vitamin C!'
    ]
  };

  // --- 401 VARIANTS ---
  window.VARIANT_VIZ_REGISTRY['401-2'] = createComplexOrDecayLab({
    mode: 'cft',
    bannerLeft: 'Chuyển Spin Fe²⁺ (3d⁶): [Fe(H₂O)₆]²⁺ (yếu) vs [Fe(CN)₆]⁴⁻ (mạnh)',
    diagramTitle: 'Cạnh tranh Δo và năng lượng ghép đôi P (3d⁶)',
    sliderLbl: 'Độ mạnh trường phối tử Δo / P',
    min: 0.5, max: 1.8, step: 0.05, dec: 2, unit: '',
    dCount: '3d⁶', canSwitchSpin: true, spinCross: 1.0, defaultLowSpin: false,
    getOccupancy: (low) => low
      ? { t2gUp: [1, 1, 1], t2gDn: [1, 1, 1], egUp: [0, 0], egDn: [0, 0] }
      : { t2gUp: [1, 1, 1], t2gDn: [1, 0, 0], egUp: [1, 1], egDn: [0, 0] },
    rightTitle: 'Từ tính & Cấu hình spin',
    complexColor: (low) => low ? '#eab308' : '#10b981',
    complexFormula: (low) => low ? '[Fe(CN)₆]⁴⁻' : '[Fe(H₂O)₆]²⁺',
    rightLine1: (low) => low ? 'Trường mạnh (Δo > P): Spin thấp' : 'Trường yếu (Δo < P): Spin cao',
    rightLine2: (low, _, st) => st === 0 ? 'Đếm số electron độc thân n' : (low ? 't₂g⁶ eg⁰ ⇒ n₂ = 0 (Nghịch từ)' : 't₂g⁴ eg² ⇒ n₁ = 4 (Thuận từ)'),
    rightLine3: (low, _, st) => st >= 3 ? (low ? 'μs₂ = 0.00 μB' : 'μs₁ = √(4×6) = √24 μB') : 'μs = √[n(n + 2)] μB',
    readoutPre: 'Kéo thanh trượt vượt qua ngưỡng <code>Δo / P = 1.00</code> để thấy cả 2 electron trên <code>eg</code> sập xuống ghép đôi ở <code>t₂g</code>!',
    stageVals: [0.65, 0.75, 1.35, 1.55, 1.65],
    stageStrips: [
      'Bước 0: Ion Fe²⁺ có cấu hình 3d⁶; kéo thanh trượt dãy quang hóa từ H₂O sang CN⁻',
      'Bước 1: Với H₂O trường yếu (Δo < P): cấu hình spin cao t₂g⁴ eg² có n₁ = 4 electron độc thân',
      'Bước 2: Thay bằng CN⁻ trường mạnh (Δo > P): nhảy sang spin thấp t₂g⁶ eg⁰ có n₂ = 0 electron độc thân',
      'Bước 3: Tính hiệu mô-men từ spin Δμs = √[4(4+2)] − 0 = √24 μB'
    ],
    stage4Banner: 'μs([Fe(H₂O)₆]²⁺) = 4.90 μB, μs([Fe(CN)₆]⁴⁻) = 0 ⇒ Độ giảm Δμs = 4.90 μB'
  });
  window.VARIANT_STAGE_CAPTIONS['401-2'] = {
    title: 'Bước Nhảy Spin Cao ↔ Spin Thấp Của Phức Bát Diện Fe(II) 3d⁶ & Mô-men Từ',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khảo sát phân bố 6 electron <code>3d</code> của <code>Fe²⁺</code> theo tỉ số <code>Δo / P</code>.',
      '👣 <b>Bước 1/4:</b> Phức <code>[Fe(H₂O)₆]²⁺</code> spin cao (<code>t₂g⁴ eg²</code>) có <code>n₁ = 4</code> electron độc thân.',
      '🔎 <b>Bước 2/4:</b> Vượt qua <code>Δo &gt; P</code>: phức <code>[Fe(CN)₆]⁴⁻</code> dồn thành <code>t₂g⁶ eg⁰</code> nghịch từ (<code>n₂ = 0</code>).',
      '📐 <b>Bước 3/4:</b> Áp dụng công thức <code>μs = √[n(n + 2)] = √24 μB</code>.',
      '🎯 <b>Bước 4/4:</b> Độ giảm mô-men từ spin là <b>Δμs = 4.90 μB</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['401-3'] = createComplexOrDecayLab({
    mode: 'decay',
    bannerLeft: 'Định tuổi Zircon bằng phân rã ²³⁸U → ²⁰⁶Pb (t₁/₂ = 4.47 tỷ năm)',
    sliderLbl: 'Thời gian địa chất t trôi qua',
    min: 0.2, max: 6.0, step: 0.05, dec: 2, unit: 'tỷ năm',
    readoutPre: 'Tại thời điểm hiện tại tỉ số đo được là <code>n(²⁰⁶Pb) / n(²³⁸U) = 0.350</code>.',
    stageVals: [0.80, 1.30, 2.60, 3.40, 1.94],
    stageStrips: [
      'Bước 0: Kéo thanh trượt thời gian địa chất t để quan sát đường giảm ²³⁸U và đường tăng ²⁰⁶Pb',
      'Bước 1: Bảo toàn số hạt nhân gốc: N₀(²³⁸U) = N(t)(²³⁸U) + N(t)(²⁰⁶Pb) ⇒ N₀ / N(t) = 1 + 0.350 = 1.350',
      'Bước 2: Mới có 25.9% lượng ²³⁸U phân rã nên tuổi mẫu chắc chắn nhỏ hơn một nửa của 4.47 tỷ năm',
      'Bước 3: Áp dụng động học bậc nhất t = (4.47 ÷ ln 2) × ln(1.350)'
    ],
    stage4Banner: 'Tại tỉ số Pb/U = 0.350 ⇒ Tuổi mẫu khoáng vật Zircon là t = 1.94 tỷ năm'
  });
  window.VARIANT_STAGE_CAPTIONS['401-3'] = {
    title: 'Đường Cong Phân Rã Mẹ ²³⁸U – Tích Lũy Con ²⁰⁶Pb Trong Tinh Thể Zircon',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Sự phân rã mũ bậc nhất của <code>²³⁸U</code> song hành với sự tích lũy <code>²⁰⁶Pb</code> trong Zircon.',
      '👣 <b>Bước 1/4:</b> Khôi phục lượng mẹ ban đầu: <code>N₀ / N(t) = 1 + n(Pb)/n(U) = 1.350</code>.',
      '🔎 <b>Bước 2/4:</b> Đối chiếu vùng thời gian quanh 1–3 tỷ năm trên đồ thị.',
      '📐 <b>Bước 3/4:</b> Tính <code>t = (4.47 / 0.69315) × 0.3001</code>.',
      '🎯 <b>Bước 4/4:</b> Chốt điểm cắt <code>Pb/U = 0.350</code> tại tuổi <b>t = 1.94 tỷ năm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['401-4'] = createComplexOrDecayLab({
    mode: 'cft',
    bannerLeft: 'So sánh năng lượng bền hóa CFSE: [Cr(NH₃)₆]³⁺ (3d³) & [Co(NH₃)₆]³⁺ (3d⁶)',
    diagramTitle: 'So sánh cấu hình trơ động học t₂g³ (d³) và t₂g⁶ (d⁶)',
    sliderLbl: 'Chọn phức chất khảo sát (1: Cr³⁺ | 2: Co³⁺)',
    min: 1, max: 2, step: 1, dec: 0, unit: '',
    dCount: '3d³ / 3d⁶', canSwitchSpin: true, spinCross: 1.5, defaultLowSpin: false,
    getOccupancy: (isCo) => isCo
      ? { t2gUp: [1, 1, 1], t2gDn: [1, 1, 1], egUp: [0, 0], egDn: [0, 0] }
      : { t2gUp: [1, 1, 1], t2gDn: [0, 0, 0], egUp: [0, 0], egDn: [0, 0] },
    rightTitle: 'Kiểm toán CFSE & Ghép đôi P',
    complexColor: (isCo) => isCo ? '#d97706' : '#eab308',
    complexFormula: (isCo) => isCo ? '[Co(NH₃)₆]³⁺' : '[Cr(NH₃)₆]³⁺',
    rightLine1: (isCo) => isCo ? 'Co³⁺ (3d⁶ spin thấp): t₂g⁶ eg⁰' : 'Cr³⁺ (3d³): t₂g³ eg⁰',
    rightLine2: (isCo, _, st) => st < 1 ? 'Đếm số cặp ghép đôi p và p₀' : (isCo ? 'Ion tự do d⁶ có sẵn p₀ = 1 cặp!' : 'p = p₀ = 0 ⇒ |CFSE₁| = 1.2 Δo₁'),
    rightLine3: (isCo, _, st) => st >= 2 ? (isCo ? '|CFSE₂| = 2.4(22900) − 2(21000)' : '|CFSE₁| = 1.2 × 21600 = 25920') : 'Tránh bẫy trừ 3P ở cấu hình d⁶!',
    readoutPre: 'Kéo thanh trượt giữa <code>1 ([Cr(NH₃)₆]³⁺)</code> và <code>2 ([Co(NH₃)₆]³⁺)</code> để đối chiếu số cặp ghép đôi <code>p − p₀</code>.',
    stageVals: [1, 1, 2, 2, 2],
    stageStrips: [
      'Bước 0: Hai phức bát diện nổi tiếng bền động học của Cr³⁺ (Z=24, 3d³) và Co³⁺ (Z=27, 3d⁶)',
      'Bước 1: Phức [Cr(NH₃)₆]³⁺ (t₂g³): p = p₀ = 0 ⇒ |CFSE₁| = 3 × 0.4 × 21600 = 25920 cm⁻¹',
      'Bước 2: Phức [Co(NH₃)₆]³⁺ (t₂g⁶): p = 3 nhưng ion tự do d⁶ đã có p₀ = 1 ⇒ chỉ trừ 2P!',
      'Bước 3: Tính |CFSE₂| = 2.4 × 22900 − 2 × 21000 = 54960 − 42000 = 12960 cm⁻¹'
    ],
    stage4Banner: '|CFSE₁| + |CFSE₂| = 25920 + 12960 = 38880 cm⁻¹'
  });
  window.VARIANT_STAGE_CAPTIONS['401-4'] = {
    title: 'Kiểm Toán Năng Lượng Bền Hóa CFSE & Số Cặp Ghép Đôi (p − p₀) Của Cr³⁺ Và Co³⁺',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khảo sát mức <code>t₂g</code> của <code>[Cr(NH₃)₆]³⁺</code> và <code>[Co(NH₃)₆]³⁺</code>.',
      '👣 <b>Bước 1/4:</b> Cấu hình <code>3d³</code> không tốn năng lượng ghép đôi: <code>|CFSE₁| = 25920 cm⁻¹</code>.',
      '🔎 <b>Bước 2/4:</b> Phát hiện bẫy của <code>3d⁶</code>: ion tự do vốn đã có <code>p₀ = 1</code> cặp ghép đôi nên <code>p − p₀ = 2</code>!',
      '📐 <b>Bước 3/4:</b> Tính được <code>|CFSE₂| = 54960 − 42000 = 12960 cm⁻¹</code>.',
      '🎯 <b>Bước 4/4:</b> Tổng độ lớn bền hóa đạt <b>38880 cm⁻¹</b>!'
    ]
  };

  // --- 402 VARIANTS ---
  window.VARIANT_VIZ_REGISTRY['402-2'] = createElectrochemLab({
    mode: 'electrolysis',
    bannerLeft: 'Đồ thị điện phân 0.20 CuSO₄ + 0.24 NaCl (I = 5.00 A, F = 96500)',
    sliderLbl: 'Thời gian điện phân t',
    min: 0, max: 13500, step: 150, dec: 0, unit: 's',
    readoutPre: 'Đồ thị <code>Δm(t)</code> đổi độ dốc tại <code>nₑ = 0.24 mol</code> (hết <code>Cl⁻</code>) và <code>nₑ = 0.40 mol</code> (hết <code>Cu²⁺</code>).',
    stageVals: [3000, 4632, 7720, 10200, 11580],
    stageStrips: [
      'Bước 0: Điện phân dòng không đổi I = 5.00 A; kéo thanh trượt thời gian t dò các điểm gãy khúc',
      'Bước 1: Tại t = 11580 s, tổng quỹ electron trao đổi là nₑ = (5.00 × 11580) ÷ 96500 = 0.600 mol',
      'Bước 2: Mốc nₑ = 0.24 mol: Anot hết Cl⁻ (0.12 mol Cl₂ = 8.52 g), chuyển sang thoát 0.09 mol O₂',
      'Bước 3: Mốc nₑ = 0.40 mol: Catot hết Cu²⁺ (0.20 mol Cu = 12.80 g), chuyển sang thoát 0.10 mol H₂'
    ],
    stage4Banner: 'Tại t = 11580 s (nₑ = 0.60 mol): Δm = 12.80(Cu) + 0.20(H₂) + 8.52(Cl₂) + 2.88(O₂) = 24.40 g'
  });
  window.VARIANT_STAGE_CAPTIONS['402-2'] = {
    title: 'Đồ Thị Ba Đoạn Tuyến Tính Δm(t) Khi Điện Phân Hỗn Hợp CuSO₄ + NaCl',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Đoạn đầu tiên (<code>nₑ ≤ 0.24 mol</code>) chỉ thoát <code>Cu</code> ở catot và <code>Cl₂</code> ở anot (độ dốc lớn nhất).',
      '👣 <b>Bước 1/4:</b> Chạm điểm gãy thứ nhất tại <code>4632 s</code> (<code>nₑ = 0.24 mol</code>): hết <code>Cl⁻</code>, anot bắt đầu thoát <code>O₂</code>.',
      '🔎 <b>Bước 2/4:</b> Chạm điểm gãy thứ hai tại <code>7720 s</code> (<code>nₑ = 0.40 mol</code>): hết <code>Cu²⁺</code>, catot bắt đầu thoát <code>H₂</code>.',
      '📐 <b>Bước 3/4:</b> Từ <code>0.40 → 0.60 mol e</code> là đoạn điện phân nước thuần túy.',
      '🎯 <b>Bước 4/4:</b> Tại <code>t = 11580 s</code>, tổng độ giảm khối lượng dung dịch là <b>Δm = 24.4 g</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['402-3'] = createElectrochemLab({
    mode: 'cell',
    bannerLeft: 'Pin nồng độ đo pKsp(AgCl): (−) Ag | AgCl(r), KCl 0.100 M || AgNO₃ 0.100 M | Ag (+)',
    sliderLbl: 'Giả thiết chỉ số pKsp(AgCl) thử nghiệm',
    min: 8.0, max: 11.5, step: 0.05, dec: 2, unit: '',
    ansParam: 9.77,
    anodeSym: 'Ag', anodeTxt: 'KCl 0.1 M + AgCl↓',
    cathodeSym: 'Ag', cathodeTxt: () => 'AgNO₃ 0.100 M',
    calcE: (pk) => 0.0592 * (pk - 2.0),
    nernstStep1: 'Pin nồng độ Ag⁺/Ag: E°(pin) = 0 V, n = 1',
    nernstStep2: () => '[Ag⁺](−) = Ksp / 0.100 = 10·Ksp',
    nernstStep3: () => 'E = 0.0592 · (pKsp − 2.00) V',
    ansShort: 'pKsp = 9.77',
    readoutPre: 'Vôn kế thực nghiệm chỉ <code>E(pin) = 0.460 V</code>; kéo thanh trượt <code>pKsp</code> để khớp đúng số chỉ vôn kế!',
    stageVals: [8.50, 9.00, 9.40, 10.40, 9.77],
    stageStrips: [
      'Bước 0: Hai điện cực Ag giống hệt nhau tạo sức điện động nhờ chênh lệch [Ag⁺] khổng lồ giữa 2 ngăn',
      'Bước 1: Vì cùng cặp Ag⁺/Ag (n = 1) nên E(pin) = 0.0592 · log₁₀([Ag⁺](+) ÷ [Ag⁺](−))',
      'Bước 2: Trong ngăn KCl 0.100 M có AgCl bão hòa nên [Ag⁺](−) = Ksp ÷ 0.100 = 10 · Ksp',
      'Bước 3: Tỉ số 0.100 ÷ (10·Ksp) = 10⁻² / Ksp ⇒ pKsp − 2.00 = 0.460 ÷ 0.0592 = 7.77'
    ],
    stage4Banner: 'Khớp E(pin) = 0.460 V tại pKsp(AgCl) = 7.77 + 2.00 = 9.77 (Ksp ≈ 1.70 × 10⁻¹⁰)'
  });
  window.VARIANT_STAGE_CAPTIONS['402-3'] = {
    title: 'Pin Nồng Độ Hai Điện Cực Bạc Đo Trực Tiếp Chỉ Số Tích Số Tan pKsp(AgCl)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Sơ đồ pin nồng độ <code>Ag/AgCl</code> đối đầu <code>Ag/Ag⁺ (0.100 M)</code>.',
      '👣 <b>Bước 1/4:</b> Hiệu thế chuẩn bằng <code>0 V</code> với <code>n = 1</code> electron trao đổi.',
      '🔎 <b>Bước 2/4:</b> Kết tủa <code>AgCl</code> khóa <code>[Ag⁺](−) = 10 · Ksp</code>.',
      '📐 <b>Bước 3/4:</b> Tránh bẫy triệt tiêu <code>0.100</code>: xuất hiện số hạng <code>pKsp − 2.00</code>.',
      '🎯 <b>Bước 4/4:</b> Đạt đúng <code>E = 0.460 V</code> tại <b>pKsp = 9.77</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['402-4'] = createElectrochemLab({
    mode: 'latimer',
    bannerLeft: 'Giản đồ Latimer của Đồng: E°(Cu²⁺/Cu) = +0.340 V, E°(Cu²⁺/Cu⁺) = +0.153 V (25 °C)',
    sliderLbl: 'Bước phân tích giản đồ Latimer',
    min: 0, max: 4, step: 1, dec: 0, unit: '',
    readoutPre: 'Thế điện cực không cộng tính trực tiếp — phải cộng tính qua <code>ΔG° = −nFE°</code>!',
    stageVals: [0, 1, 2, 3, 4],
    stageStrips: [
      'Bước 0: Sơ đồ Latimer Cu²⁺ → Cu⁺ → Cu chưa biết thế khử của nấc bên phải E°(Cu⁺/Cu)',
      'Bước 1: Bảo toàn n·E°: 1×0.153 + 1×E°(Cu⁺/Cu) = 2×0.340 ⇒ E°(Cu⁺/Cu) = +0.527 V',
      'Bước 2: Phản ứng 2Cu⁺ ⇌ Cu²⁺ + Cu chỉ trao đổi n = 1 electron với ΔE° = 0.527 − 0.153 = +0.374 V',
      'Bước 3: Áp dụng log₁₀ K = (n · ΔE°) ÷ 0.0592 = 0.374 ÷ 0.0592'
    ],
    stage4Banner: 'E°(Cu⁺/Cu) = +0.527 V, n = 1 ⇒ log₁₀ K = 6.32 (K ≈ 2.08 × 10⁶)'
  });
  window.VARIANT_STAGE_CAPTIONS['402-4'] = {
    title: 'Giản Đồ Thế Khử Latimer & Cân Bằng Tự Phân Hủy 2Cu⁺ ⇌ Cu²⁺ + Cu',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hai dữ kiện thế khử chuẩn trên giản đồ Latimer của nguyên tố Đồng.',
      '👣 <b>Bước 1/4:</b> Dùng <code>2 × 0.340 − 0.153</code> tìm ra thế khử <code>E°(Cu⁺/Cu) = +0.527 V</code>.',
      '🔎 <b>Bước 2/4:</b> Thế bên phải lớn hơn bên trái chứng tỏ <code>Cu⁺</code> tự phân hủy với <code>ΔE° = +0.374 V</code> (<code>n = 1</code>!).',
      '📐 <b>Bước 3/4:</b> Thiết lập <code>log₁₀ K = (1 × 0.374) ÷ 0.0592</code>.',
      '🎯 <b>Bước 4/4:</b> Hằng số cân bằng tự phân hủy có <b>log₁₀ K = 6.32</b>!'
    ]
  };

  // --- 403 VARIANTS ---
  window.VARIANT_VIZ_REGISTRY['403-2'] = createKineticsLab({
    bannerLeft: 'Động học Bậc 2 đime hóa 2C₄H₆ → C₈H₁₂ ([A]₀ = 0.020 M, t₁/₂ đầu tiên = 250 s)',
    sliderLbl: 'Thời gian phản ứng t',
    min: 0, max: 1200, step: 25, dec: 0, unit: 's',
    xShort: 't', xLbl: 'Thời gian t (0 → 1200 s)', yLbl: '[A](M)',
    yMin: 0, yMax: 0.021,
    curves: [
      { col: '#0284c7', fn: (t) => 0.020 / (1 + t / 250) },
      { col: '#94a3b8', dash: '4,3', fn: (t) => 0.020 * Math.exp(-(Math.LN2 / 250) * t) }
    ],
    guideLine: (mapX, mapY) => `
      <line x1="${mapX(250).toFixed(1)}" y1="${mapY(0).toFixed(1)}" x2="${mapX(250).toFixed(1)}" y2="${mapY(0.010).toFixed(1)}" stroke="#0d9488" stroke-dasharray="3,2"/>
      <line x1="${mapX(750).toFixed(1)}" y1="${mapY(0).toFixed(1)}" x2="${mapX(750).toFixed(1)}" y2="${mapY(0.005).toFixed(1)}" stroke="#d97706" stroke-dasharray="3,2"/>
    `,
    sideTitle: 'So Sánh Bậc 2 vs Bậc 1',
    side1: (t, c) => `t = ${t} s: còn ${((c / 0.02) * 100).toFixed(1)}%`,
    side2: '50% đầu: t₁/₂ = 250 s',
    side3: '75% (còn 1/4): 250 + 500 = 750 s',
    side4: '80% (còn 1/5): t = (0.8/0.2)×250',
    ansShort: 't(80%) = 1000 s',
    readoutPre: 'Đường xanh liền là <b>Bậc 2</b> (đuôi giảm chậm dần); đường xám đứt là giả định nhầm Bậc 1.',
    stageVals: [100, 250, 750, 900, 1000],
    stageStrips: [
      'Bước 0: So sánh sự suy giảm nồng độ bậc 2 (xanh) với bậc 1 (xám đứt nét) có cùng t₁/₂ = 250 s',
      'Bước 1: Chu kỳ bán hủy đầu tiên (còn 50%) mất 250 s ⇒ 1 ÷ (k·[A]₀) = 250 s',
      'Bước 2: Chu kỳ bán hủy thứ hai (từ 50% xuống 25%) kéo dài gấp đôi (500 s), nâng tổng lên 750 s!',
      'Bước 3: Tại 80% chuyển hóa ([A] = 0.20[A]₀), ta có t = [0.80 ÷ (1 − 0.80)] × 250 = 4 × 250'
    ],
    stage4Banner: 'Đạt 80% chuyển hóa bậc hai (còn 20% C₄H₆) tại đúng t = 1000 s'
  });
  window.VARIANT_STAGE_CAPTIONS['403-2'] = {
    title: 'Đường Cong Suy Giảm Hypebol Động Học Bậc 2 & Sự Kéo Dài Chu Kỳ Bán Hủy',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Đường cong <code>[C₄H₆](t)</code> bậc 2 tách dần lên phía trên đường mũ bậc 1 sau mốc 250 s.',
      '👣 <b>Bước 1/4:</b> Mốc chuyển hóa 50% đầu tiên tại <code>t₁/₂ = 250 s</code>.',
      '🔎 <b>Bước 2/4:</b> Mốc chuyển hóa 75% cần tới <code>250 + 500 = 750 s</code> vì tần suất va chạm đôi giảm mạnh.',
      '📐 <b>Bước 3/4:</b> Công thức tỉ lệ bậc 2: <code>t = [x / (1 − x)] · t₁/₂</code> với <code>x = 0.80</code>.',
      '🎯 <b>Bước 4/4:</b> Thời gian chuyển hóa 80% là <b>t = 1000 s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['403-3'] = createKineticsLab({
    bannerLeft: 'Động học Enzyme Michaelis–Menten: k₁=2×10⁷, k₋₁=6×10³, k₂=4×10³',
    sliderLbl: 'Nồng độ cơ chất [S]',
    min: 0.0, max: 2.5, step: 0.1, dec: 1, unit: 'mM',
    xShort: '[S]', xLbl: 'Nồng độ cơ chất [S] (0 → 2.5 mM)', yLbl: 'v₀(μM/s)',
    yMin: 0, yMax: 105,
    curves: [{ col: '#059669', fn: (s) => (100.0 * s) / (0.5 + s) }],
    guideLine: (mapX, mapY, gx0, gx1) => `
      <line x1="${gx0}" y1="${mapY(100).toFixed(1)}" x2="${gx1}" y2="${mapY(100).toFixed(1)}" stroke="#dc2626" stroke-dasharray="4,3"/>
      <line x1="${mapX(0.5).toFixed(1)}" y1="${mapY(0).toFixed(1)}" x2="${mapX(0.5).toFixed(1)}" y2="${mapY(50).toFixed(1)}" stroke="#0284c7" stroke-dasharray="3,2"/>
    `,
    sideTitle: 'Thông Số Trạng Thái Dừng',
    side1: (s, v) => `[S]=${s.toFixed(1)} mM ⇒ v₀=${v.toFixed(1)}`,
    side2: 'KM = (k₋₁+k₂)/k₁ = 0.50 mM',
    side3: 'Vmax = k₂[E]₀ = 100.0 μM/s',
    side4: '[S] = 1.5 mM = 3·KM ⇒ 3/4 Vmax',
    ansShort: 'v₀ = 75.0 μM/s',
    readoutPre: 'Xấp xỉ trạng thái dừng <code>d[ES]/dt = 0</code> đòi hỏi giữ đủ cả <code>k₋₁ + k₂</code> trên tử số của <code>KM</code>!',
    stageVals: [0.2, 0.5, 1.0, 2.0, 1.5],
    stageStrips: [
      'Bước 0: Đường cong bão hòa hypebol Michaelis–Menten của tốc độ đầu v₀ theo [S]',
      'Bước 1: Giải d[ES]/dt = 0 được hằng số Michaelis KM = (6000 + 4000) ÷ (2×10⁷) = 0.50 mM',
      'Bước 2: Tốc độ bão hòa trần Vmax = k₂·[E]₀ = 4000 × 2.5×10⁻⁸ = 1.00×10⁻⁴ M/s = 100.0 μM/s',
      'Bước 3: Tại [S] = 1.5 mM (= 3·KM), tỉ lệ enzyme ở dạng ES là 1.5 ÷ (0.5 + 1.5) = 75%'
    ],
    stage4Banner: 'Tại [S] = 1.5 mM: v₀ = 100.0 × 1.5 ÷ (0.5 + 1.5) = 75.0 μM/s'
  });
  window.VARIANT_STAGE_CAPTIONS['403-3'] = {
    title: 'Đường Cong Bão Hòa Enzyme Michaelis–Menten Từ Xấp Xỉ Trạng Thái Dừng',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Vùng nồng độ thấp <code>[S] = 0.2 mM</code> khi phần lớn tâm enzyme còn trống.',
      '👣 <b>Bước 1/4:</b> Tại <code>[S] = KM = 0.50 mM</code>, tốc độ đạt đúng một nửa <code>Vmax</code>.',
      '🔎 <b>Bước 2/4:</b> Đường tiệm cận ngang đỏ biểu diễn <code>Vmax = 100.0 μM/s</code>.',
      '📐 <b>Bước 3/4:</b> Khảo sát vùng bão hòa cao <code>[S] = 2.0 mM</code>.',
      '🎯 <b>Bước 4/4:</b> Đưa về đúng <code>[S] = 1.5 mM</code> chốt <b>v₀ = 75.0 μM/s</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['403-4'] = createKineticsLab({
    bannerLeft: 'Phản ứng Bậc 1 Song song: A → B (k₁ = 0.018) & A → C (k₂ = 0.012)',
    sliderLbl: 'Thời gian phản ứng t',
    min: 0, max: 60, step: 1, dec: 1, unit: 'phút',
    xShort: 't', xLbl: 'Thời gian t (0 → 60 phút)', yLbl: 'C (M)',
    yMin: 0, yMax: 0.52,
    curves: [
      { col: '#059669', fn: (t) => 0.500 * (1 - Math.exp(-0.030 * t)) * 0.60 },
      { col: '#0284c7', fn: (t) => 0.500 * Math.exp(-0.030 * t) },
      { col: '#d97706', dash: '4,3', fn: (t) => 0.500 * (1 - Math.exp(-0.030 * t)) * 0.40 }
    ],
    guideLine: (mapX, _, __, ___, gy0, gy1) => `<line x1="${mapX(23.105).toFixed(1)}" y1="${gy1}" x2="${mapX(23.105).toFixed(1)}" y2="${gy0}" stroke="#7c3aed" stroke-dasharray="3,2"/>`,
    sideTitle: 'Kiểm Soát Động Học 3 : 2',
    side1: (t, b) => `t=${t.toFixed(0)}p: [B]≈${b.toFixed(3)} M`,
    side2: 'k(tổng) = 0.018 + 0.012 = 0.030',
    side3: 't = 23.105 p = ln 2 / 0.030 (t₁/₂!)',
    side4: 'Δ[A] = 0.250 M • [B]/[C] = 3/2',
    ansShort: '[B] = 0.150 M',
    readoutPre: 'Xanh dương: <code>[A](t)</code> giảm theo <code>k₁+k₂</code>; Xanh lá: <code>[B](t)</code> (60%); Cam đứt: <code>[C](t)</code> (40%).',
    stageVals: [8.0, 15.0, 35.0, 50.0, 23.1],
    stageStrips: [
      'Bước 0: Ba đường nồng độ [A](t), [B](t), [C](t) thỏa bảo toàn [A] + [B] + [C] = 0.500 M mọi lúc',
      'Bước 1: Chất đầu A bị tiêu thụ theo hằng số tốc độ tổng k(tổng) = k₁ + k₂ = 0.030 phút⁻¹',
      'Bước 2: Nhận diện t = 23.105 phút chính là 1 chu kỳ bán hủy chung ln 2 / 0.030 ⇒ Δ[A] = 0.250 M!',
      'Bước 3: Tỉ lệ phân nhánh bất biến k₁ / (k₁ + k₂) = 0.018 / 0.030 = 60% lượng Δ[A] chuyển sang B'
    ],
    stage4Banner: 'Tại t = 23.105 phút: Δ[A] = 0.250 M ⇒ Nồng độ [B] = 0.60 × 0.250 = 0.150 M'
  });
  window.VARIANT_STAGE_CAPTIONS['403-4'] = {
    title: 'Đồ Thị Nồng Độ Phản Ứng Bậc Nhất Song Song & Tỉ Số Phân Nhánh Bất Biến k₁ : k₂',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Sự suy giảm đồng thời của <code>[A]</code> và tăng trưởng song hành của <code>[B], [C]</code>.',
      '👣 <b>Bước 1/4:</b> Tốc độ cạn bể chứa <code>A</code> quyết định bởi tổng <code>k₁ + k₂ = 0.030 phút⁻¹</code>.',
      '🔎 <b>Bước 2/4:</b> Tỉ số <code>[B] / [C] = 3 / 2</code> giữ nguyên không đổi ở mọi thời điểm.',
      '📐 <b>Bước 3/4:</b> Tại <code>t = 23.105 phút = t₁/₂</code>, tổng sản phẩm <code>[B] + [C] = 0.250 M</code>.',
      '🎯 <b>Bước 4/4:</b> Nhánh chính thu được <b>[B] = 0.150 M</b> (và <code>[C] = 0.100 M</code>)!'
    ]
  };

  // --- 404 VARIANTS ---
  window.VARIANT_VIZ_REGISTRY['404-2'] = createKspLab({
    bannerLeft: 'Hòa tan 0.030 mol AgCl(r) trong 1.00 L NH₃ (K = Ksp·β₂ = 2.88×10⁻³)',
    beakerTitle: 'Hòa tan AgCl bằng NH₃',
    sliderLbl: 'Tổng nồng độ NH₃ ban đầu C₀',
    min: 0.10, max: 0.90, step: 0.02, dec: 2, unit: 'M',
    xShort: 'C₀(NH₃)', xLbl: 'Nồng độ NH₃ ban đầu C₀ (0.10 → 0.90 M)', yLbl: 'S(mol/L)',
    lyMin: 0.0, lyMax: 0.045,
    lines: [
      { lbl: 'Độ tan tối đa S(C₀)', col: '#0284c7', fn: (c) => (c * 0.053666) / (1 + 2 * 0.053666) },
      { lbl: 'Mức cần hòa tan 0.030 M', col: '#059669', fn: () => 0.030 }
    ],
    windowRect: (mapX, gy1, gy0) => `<line x1="${mapX(0.619).toFixed(1)}" y1="${gy1}" x2="${mapX(0.619).toFixed(1)}" y2="${gy0}" stroke="#dc2626" stroke-dasharray="4,2"/>`,
    beakerState: (c) => {
      const sMax = (c * 0.053666) / (1 + 2 * 0.053666);
      const rem = Math.max(0, 0.030 - sMax);
      return rem > 0.0004
        ? { solCol: 'rgba(56,189,248,0.16)', pptH: Math.round(6 + rem * 550), pptCol: '#e2e8f0', midTxt: '[Ag(NH₃)₂]⁺ + Cl⁻', subTxt: 'Còn dư rắn AgCl chưa tan!', statusCol: '#d97706' }
        : { solCol: 'rgba(16,185,129,0.20)', pptH: 0, pptCol: '#fff', midTxt: 'Dung dịch trong suốt!', subTxt: 'Đã tan hết 0.030 mol AgCl', statusCol: '#059669' };
    },
    stageVals: [0.24, 0.40, 0.56, 0.76, 0.62],
    stageStrips: [
      'Bước 0: Thêm dần NH₃ vào cốc chứa 0.0300 mol kết tủa trắng AgCl trong 1.00 L nước',
      'Bước 1: Ghép cân bằng hòa tan K = Ksp · β₂ = 1.80×10⁻¹⁰ × 1.60×10⁷ = 2.88 × 10⁻³',
      'Bước 2: Nếu chỉ lấy C₀ = 0.56 M (= [NH₃] tự do lúc cân bằng) thì cốc VẪN CÒN kết tủa chưa tan hết!',
      'Bước 3: Phải cộng thêm 2 × 0.0300 = 0.0600 M NH₃ nằm trong phức [Ag(NH₃)₂]⁺ vào tổng C₀!'
    ],
    stage4Banner: 'C₀ = [NH₃](cb) + 2S = 0.5590 + 0.0600 = 0.619 M ≈ 0.62 M (vừa tan trong suốt hoàn toàn)'
  });
  window.VARIANT_STAGE_CAPTIONS['404-2'] = {
    title: 'Cân Bằng Ghép Ksp × β₂ & Bẫy Bảo Toàn Phối Tử Khi Hòa Tan AgCl Bằng NH₃',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ở <code>C₀ = 0.24 M</code>, một phần lớn kết tủa <code>AgCl</code> vẫn nằm lại dưới đáy cốc.',
      '👣 <b>Bước 1/4:</b> Tích hằng số cân bằng <code>K = Ksp · β₂ = 2.88 × 10⁻³</code>.',
      '🔎 <b>Bước 2/4:</b> Tại <code>C₀ = 0.56 M</code> (bẫy quên cộng lượng <code>NH₃</code> tạo phức!), kết tủa vẫn chưa tan hết!',
      '📐 <b>Bước 3/4:</b> Vượt lên <code>0.76 M</code> dung dịch trong suốt hoàn toàn.',
      '🎯 <b>Bước 4/4:</b> Ngưỡng tối thiểu vừa tan sạch <code>0.030 mol AgCl</code> là <b>C₀ = 0.62 M</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['404-3'] = createKspLab({
    bannerLeft: 'Độ tan khoáng vật CaF₂ theo pH đệm (Ksp = 3.9×10⁻¹¹, Kₐ = 6.5×10⁻⁴)',
    beakerTitle: 'Cốc đệm hòa tan CaF₂',
    sliderLbl: 'Giá trị pH cố định của dung dịch đệm',
    min: 1.8, max: 6.0, step: 0.1, dec: 1, unit: '',
    xShort: 'pH', xLbl: 'pH của hệ đệm (1.8 ⟶ 6.0)', yLbl: 'S(mmol/L)',
    lyMin: 0.15, lyMax: 1.25,
    lines: [
      { lbl: 'Độ tan S(pH) theo mmol/L', col: '#0284c7', fn: (ph) => Math.cbrt((3.90e-11 * Math.pow(1 + Math.pow(10, -ph) / 6.50e-4, 2)) / 4) * 1000 },
      { lbl: 'Độ tan trong nước S₀ = 0.214', col: '#94a3b8', fn: () => 0.2136 }
    ],
    windowRect: (mapX, gy1, gy0) => `<line x1="${mapX(3.0).toFixed(1)}" y1="${gy1}" x2="${mapX(3.0).toFixed(1)}" y2="${gy0}" stroke="#059669" stroke-dasharray="4,2"/>`,
    beakerState: (ph) => ({
      solCol: ph < 3.5 ? 'rgba(244,63,94,0.16)' : 'rgba(56,189,248,0.16)',
      pptH: clamp(Math.round(10 + ph * 2.5), 10, 24), pptCol: '#cbd5e1',
      midTxt: ph < 3.8 ? 'F⁻ + H⁺ ⇌ HF mạnh!' : 'Chủ yếu F⁻ tự do',
      subTxt: `Hệ số 1 + [H⁺]/Kₐ = ${(1 + Math.pow(10, -ph) / 6.5e-4).toFixed(2)}`,
      statusCol: '#0284c7'
    }),
    stageVals: [5.5, 4.0, 2.5, 2.2, 3.0],
    stageStrips: [
      'Bước 0: Ở pH ≥ 5.5 (gần trung tính), F⁻ không bị proton hóa nên độ tan CaF₂ chỉ là 0.214 mmol/L',
      'Bước 1: Khi giảm pH, H⁺ kéo F⁻ thành axit yếu HF làm tổng flo hòa tan C(F) = [F⁻] + [HF] = 2S tăng vọt',
      'Bước 2: Hệ số proton hóa tại pH = 3.00 là 1 + 10⁻³ / (6.50×10⁻⁴) = 2.5385 ⇒ [F⁻] = 2S / 2.5385',
      'Bước 3: Thay vào Ksp = S · [F⁻]² = 4S³ ÷ (2.5385)² = 3.90 × 10⁻¹¹ rồi khai căn bậc ba'
    ],
    stage4Banner: 'Tại đệm pH = 3.00: Độ tan cân bằng của CaF₂ tăng lên S = 0.398 mmol/L'
  });
  window.VARIANT_STAGE_CAPTIONS['404-3'] = {
    title: 'Đường Cong Tăng Độ Tan Khoáng Vật Fluorite (CaF₂) Trong Môi Trường Đệm Axit',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ở vùng <code>pH = 5.5</code>, đường độ tan nằm sát đường nền trong nước <code>0.214 mmol/L</code>.',
      '👣 <b>Bước 1/4:</b> Hạ xuống <code>pH = 4.0</code> — cân bằng phụ <code>F⁻ + H⁺ ⇌ HF</code> bắt đầu kéo kết tủa tan thêm.',
      '🔎 <b>Bước 2/4:</b> Ở vùng <code>pH &lt; 3</code>, đường cong <code>S(pH)</code> bứt tốc dốc đứng lên trên.',
      '📐 <b>Bước 3/4:</b> Chú ý hệ số <code>4S³</code> do mỗi phân tử <code>CaF₂</code> tan ra <code>2</code> tiểu phân chứa Flo.',
      '🎯 <b>Bước 4/4:</b> Tại vạch <code>pH = 3.00</code> thu được độ tan <b>S = 0.398 mmol/L</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['404-4'] = createKspLab({
    bannerLeft: 'Cửa sổ pH tách chọn lọc hoàn toàn Fe³⁺ (0.010 M → ≤10⁻⁶ M) khỏi Mg²⁺ (0.100 M)',
    beakerTitle: 'Bể kết tủa chọn lọc',
    sliderLbl: 'Điều chỉnh pH dung dịch thủy luyện',
    min: 1.5, max: 11.0, step: 0.1, dec: 2, unit: '',
    xShort: 'pH', xLbl: 'pH dung dịch (1.5 ⟶ 11.0)', yLbl: 'log₁₀[Mⁿ⁺]',
    lyMin: -7.5, lyMax: 0.0,
    lines: [
      { lbl: 'log[Fe³⁺] cân bằng', col: '#d97706', fn: (ph) => Math.min(-2.0, -38 + 3 * (14 - ph)) },
      { lbl: 'log[Mg²⁺] cân bằng', col: '#0284c7', fn: (ph) => Math.min(-1.0, -11 + 2 * (14 - ph)) }
    ],
    windowRect: (mapX, gy1, gy0) => {
      const x1 = mapX(3.333).toFixed(1), x2 = mapX(9.0).toFixed(1);
      const xc = ((mapX(3.333) + mapX(9.0)) / 2).toFixed(1);
      return `
        <polygon points="${x1},${gy1} ${x2},${gy1} ${x2},${gy0} ${x1},${gy0}" fill="rgba(16,185,129,0.12)"/>
        <line x1="${x1}" y1="${gy1}" x2="${x1}" y2="${gy0}" stroke="#059669" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="${x2}" y1="${gy1}" x2="${x2}" y2="${gy0}" stroke="#059669" stroke-width="1.2" stroke-dasharray="3,2"/>
        <text x="${xc}" y="59" text-anchor="middle" font-size="9.2" font-weight="900" fill="#059669">Cửa sổ tách sạch [3.33 .. 9.00]</text>
      `;
    },
    beakerState: (ph) => {
      if (ph < 2.0) return { solCol: 'rgba(245,158,11,0.25)', pptH: 0, pptCol: '#92400e', midTxt: 'Fe³⁺ & Mg²⁺ đều tan', subTxt: 'Chưa kết tủa', statusCol: 'var(--muted)' };
      if (ph < 3.33) return { solCol: 'rgba(245,158,11,0.18)', pptH: 12, pptCol: '#92400e', midTxt: 'Đang kết tủa Fe(OH)₃', subTxt: '[Fe³⁺] vẫn > 10⁻⁶ M!', statusCol: '#d97706' };
      if (ph <= 9.0) return { solCol: 'rgba(56,189,248,0.16)', pptH: 20, pptCol: '#92400e', midTxt: 'Sạch Fe³⁺ • Giữ trọn Mg²⁺', subTxt: 'VÙNG TÁCH LÝ TƯỞNG!', statusCol: '#059669' };
      return { solCol: 'rgba(56,189,248,0.10)', pptH: 28, pptCol: '#cbd5e1', midTxt: 'Lẫn kết tủa trắng Mg(OH)₂!', subTxt: 'Vượt quá pH(max) = 9.00', statusCol: '#dc2626' };
    },
    stageVals: [1.80, 2.60, 6.00, 9.60, 6.20],
    stageStrips: [
      'Bước 0: Nâng dần pH dung dịch chứa Fe³⁺ 0.010 M và Mg²⁺ 0.100 M từ môi trường axit mạnh',
      'Bước 1: Fe(OH)₃ bắt đầu kết tủa từ pH 2.00 nhưng chỉ KẾT TỦA HOÀN TOÀN (≤ 10⁻⁶ M) từ pH(min) = 3.33!',
      'Bước 2: Bật dải xanh cửa sổ lý tưởng: Mg²⁺ 0.100 M đứng yên trong dung dịch cho tới tận pH(max) = 9.00',
      'Bước 3: Nếu nâng quá pH 9.00 (ví dụ 9.60), Mg(OH)₂ kết tủa trắng làm hỏng độ tinh khiết phân tách'
    ],
    stage4Banner: 'pH(min) = 3.33, pH(max) = 9.00 ⇒ Độ rộng cửa sổ tách chọn lọc ΔpH = 5.67'
  });
  window.VARIANT_STAGE_CAPTIONS['404-4'] = {
    title: 'Giản Đồ Cửa Sổ pH Tách Chọn Lọc Hoàn Toàn Fe(OH)₃ Khỏi Dung Dịch Mg²⁺',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ở <code>pH = 1.80</code>, cả hai ion <code>Fe³⁺</code> và <code>Mg²⁺</code> đều nằm hoàn toàn trong pha lỏng.',
      '👣 <b>Bước 1/4:</b> Tránh bẫy <code>pH = 2.00</code>: phải lên tới <code>pH(min) = 3.33</code> thì <code>[Fe³⁺]</code> mới giảm xuống <code>10⁻⁶ M</code>.',
      '🔎 <b>Bước 2/4:</b> Miền xanh lá từ <code>3.33</code> đến <code>9.00</code> là cửa sổ vàng lọc bỏ sạch <code>Fe(OH)₃</code>.',
      '📐 <b>Bước 3/4:</b> Quá ngưỡng <code>pH(max) = 9.00</code> xuất hiện kết tủa <code>Mg(OH)₂</code>.',
      '🎯 <b>Bước 4/4:</b> Độ rộng cửa sổ tách chọn lọc đạt <b>ΔpH = 9.00 − 3.33 = 5.67</b>!'
    ]
  };

  // --- 405 VARIANTS ---
  window.VARIANT_VIZ_REGISTRY['405-2'] = createBioOrgLab({
    mode: 'haworth',
    bannerLeft: 'Quay hỗ biến D-Glucozơ: α (+112.2°) ⇌ β (+18.7°), [α](cb) = +52.7°',
    sliderLbl: 'Phần trăm đồng phân β-D-glucopiranozơ',
    min: 0, max: 100, step: 0.5, dec: 1, unit: '%',
    readoutPre: 'Kéo thanh trượt phần trăm dạng <code>β</code> cho tới khi phân cực kế chỉ đúng <code>+52.7°</code>!',
    stageVals: [20.0, 40.0, 50.0, 80.0, 63.6],
    stageStrips: [
      'Bước 0: So sánh hai vòng Haworth: α-OH hướng xuống (axial) và β-OH hướng lên (equatorial bền hơn)',
      'Bước 1: Hòa tan tinh thể α (+112.2°), vòng bán axetal mở qua dạng –CHO rồi đóng sang dạng β bền',
      'Bước 2: Nếu tỉ lệ 50% : 50% thì góc quay cực là +65.45° — vẫn cao hơn giá trị cân bằng +52.7°!',
      'Bước 3: Giải phương trình đường chéo 18.7x + 112.2(1 − x) = 52.7 ⇒ tỉ lệ β : α = 59.5 : 34.0 = 7 : 4'
    ],
    stage4Banner: 'Khớp [α](cb) = +52.7° khi đồng phân bền β-D-glucopiranozơ chiếm 63.6%'
  });
  window.VARIANT_STAGE_CAPTIONS['405-2'] = {
    title: 'Vòng Haworth Hai Anome α / β D-Glucopiranozơ & Phân Cực Kế Quay Hỗ Biến',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Công thức Haworth 6 cạnh của hai anome <code>α</code> và <code>β</code> cùng số chỉ phân cực kế.',
      '👣 <b>Bước 1/4:</b> Nhóm <code>–OH</code> ở <code>C1</code> chuyển từ hướng xuống (<code>α</code>) sang hướng lên (<code>β</code>) qua vết anđehit hở.',
      '🔎 <b>Bước 2/4:</b> Thử mốc <code>50% : 50%</code> cho <code>+65.5° &gt; +52.7°</code> chứng tỏ dạng <code>β</code> phải chiếm trên <code>50%</code>.',
      '📐 <b>Bước 3/4:</b> Giải <code>93.5x = 59.5</code> tìm tỉ phần chính xác của dạng <code>β</code>.',
      '🎯 <b>Bước 4/4:</b> Tại cân bằng, dạng <code>β-D-glucopiranozơ</code> chiếm <b>63.6%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['405-3'] = createBioOrgLab({
    mode: 'alkaline_pept',
    bannerLeft: 'Thủy phân 0.10 mol (Gly)₂(Ala)₂(Glu) bằng 0.70 mol NaOH → Cô cạn',
    sliderLbl: 'Bước kiểm toán bảo toàn khối lượng',
    min: 0, max: 4, step: 1, dec: 0, unit: '',
    readoutPre: 'Gốc <code>Glu</code> (<code>M = 147</code>) có <b>2 nhóm <code>–COOH</code></b> nên tạo muối đinatri <code>GluNa₂</code> (<code>M = 191</code>)!',
    stageVals: [0, 1, 2, 3, 4],
    stageStrips: [
      'Bước 0: Pentapeptit mạch hở chứa 4 liên kết peptit và 1 gốc axit đicacboxylic Glu',
      'Bước 1: Tính phân tử khối peptit M(P) = 2(75) + 2(89) + 147 − 4(18) = 403 ⇒ m(P) = 40.30 g',
      'Bước 2: Có 6 nhóm –COOH sau cắt mạch nên ăn 0.60 mol NaOH (dư 0.10 mol) và sinh 0.20 mol H₂O!',
      'Bước 3: Bảo toàn khối lượng m = 40.30 + 0.70×40.0 − 0.20×18.0 (hoặc cộng thẳng 3 muối + NaOH dư)'
    ],
    stage4Banner: 'Khối lượng chất rắn khan sau cô cạn (3 muối natri + 0.10 mol NaOH dư) là m = 64.7 g'
  });
  window.VARIANT_STAGE_CAPTIONS['405-3'] = {
    title: 'Kiểm Toán Nhóm –COOH Mạch Nhánh Glu & Bảo Toàn Khối Lượng Thủy Phân Kiềm',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Thành phần phản ứng gồm <code>0.100 mol (Gly)₂(Ala)₂Glu</code> và <code>0.700 mol NaOH</code>.',
      '👣 <b>Bước 1/4:</b> Khối lượng của <code>0.100 mol</code> pentapeptit là <code>40.30 g</code>.',
      '🔎 <b>Bước 2/4:</b> Nhờ thêm 1 nhóm <code>–COOH</code> nhánh của <code>Glu</code>, phản ứng tách ra <code>0.200 mol H₂O</code>.',
      '📐 <b>Bước 3/4:</b> Khấu trừ hơi nước bay hơi khỏi tổng khối lượng chất tham gia.',
      '🎯 <b>Bước 4/4:</b> Khối lượng chất rắn khan thu được là <b>m = 64.7 g</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['405-4'] = createBioOrgLab({
    mode: 'ibuprofen',
    bannerLeft: 'Tổng hợp xanh Ibuprofen 3 bước BHC từ 134 kg Isobutylbenzen',
    sliderLbl: 'Giai đoạn dây chuyền phản ứng xúc tác',
    min: 0, max: 4, step: 1, dec: 0, unit: '',
    readoutPre: 'Đổi <code>134.0 kg C₁₀H₁₄ (M = 134.0) = 1.000 kmol</code>; Ibuprofen <code>C₁₃H₁₈O₂</code> có <code>M = 206.0 kg/kmol</code>.',
    stageVals: [0, 1, 2, 3, 4],
    stageStrips: [
      'Bước 0: Nạp 134.0 kg (1.000 kmol) nguyên liệu đầu isobutylbenzen vào dây chuyền xúc tác 3 bước',
      'Bước 1: Sau Bước 1 (Acyl hóa Friedel–Crafts trong HF, h₁ = 90.0%) thu được 0.900 kmol xeton thơm',
      'Bước 2: Sau Bước 2 (Hiđro hóa Raney-Ni, h₂ = 98.0%) thu được 0.8820 kmol ancol trung gian',
      'Bước 3: Sau Bước 3 (Cacbonyl hóa +CO/Pd, h₃ = 96.0%) đạt hiệu suất toàn chuỗi H = 84.672%'
    ],
    stage4Banner: 'n(Ibuprofen) = 0.84672 kmol × 206.0 kg/kmol ⇒ Sản lượng Ibuprofen = 174.42 kg'
  });
  window.VARIANT_STAGE_CAPTIONS['405-4'] = {
    title: 'Dây Chuyền Tổng Hợp Xanh BHC 3 Giai Đoạn Sản Xuất Hoạt Chất Ibuprofen',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Sơ đồ dòng 3 thiết bị phản ứng nối tiếp từ <code>1.000 kmol</code> isobutylbenzen.',
      '👣 <b>Bước 1/4:</b> Hiệu suất acyl hóa đạt <code>90.0%</code>.',
      '🔎 <b>Bước 2/4:</b> Cộng hợp <code>H₂</code> kinh tế nguyên tử 100% đạt hiệu suất <code>98.0%</code>.',
      '📐 <b>Bước 3/4:</b> Cacbonyl hóa bằng <code>CO</code> (<code>96.0%</code>) cho hiệu suất tích gộp <code>84.672%</code>.',
      '🎯 <b>Bước 4/4:</b> Khối lượng dược chất tinh khiết thu được là <b>174.42 kg</b>!'
    ]
  };

  // --- 406 VARIANTS ---
  window.VARIANT_VIZ_REGISTRY['406-2'] = createSpectroscopyLab({
    mode: 'isotope_ms',
    bannerLeft: 'Cụm peak đồng vị M : (M+2) : (M+4) của C₂H₄BrCl (Cl = 3:1, Br = 1:1)',
    sliderLbl: 'Bước giải tổ hợp xác suất đồng vị',
    min: 0, max: 4, step: 1, dec: 0, unit: '',
    readoutPre: 'Đa thức sinh đồng vị của 1 nguyên tử Clo và 1 nguyên tử Brom là <code>(3 + x)(1 + x)</code>.',
    stageVals: [0, 1, 2, 3, 4],
    stageStrips: [
      'Bước 0: Ba vạch ion phân tử tại m/z = 142 (M), 144 (M+2) và 146 (M+4) chưa mở tỉ lệ cường độ',
      'Bước 1: Vạch M (³⁵Cl + ⁷⁹Br) có xác suất P(M) = (3/4) × (1/2) = 3/8',
      'Bước 2: Vạch M+2 gồm 2 tổ hợp (³⁵Cl⁸¹Br + ³⁷Cl⁷⁹Br) nên P(M+2) = (3/4)(1/2) + (1/4)(1/2) = 4/8!',
      'Bước 3: Vạch M+4 (³⁷Cl + ⁸¹Br) có xác suất P(M+4) = (1/4) × (1/2) = 1/8'
    ],
    stage4Banner: 'Tỉ lệ tối giản I(M) : I(M+2) : I(M+4) = 3 : 4 : 1 ⇒ Mã đồng vị 3 chữ số: 341'
  });
  window.VARIANT_STAGE_CAPTIONS['406-2'] = {
    title: 'Phổ Cụm Đồng Vị Ion Phân Tử M : (M+2) : (M+4) Của Dẫn Xuất C₂H₄BrCl',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ba vị trí khối lượng <code>142, 144, 146</code> của ion phân tử <code>C₂H₄BrCl⁺•</code>.',
      '👣 <b>Bước 1/4:</b> Xác suất cặp đồng vị nhẹ nhất tại vạch <code>M</code> là <code>3/8</code>.',
      '🔎 <b>Bước 2/4:</b> Vạch giữa <code>M + 2</code> cộng gộp 2 hoán vị đồng vị vươn lên cực đại <code>4/8</code>!',
      '📐 <b>Bước 3/4:</b> Vạch nặng nhất <code>M + 4</code> chiếm xác suất <code>1/8</code>.',
      '🎯 <b>Bước 4/4:</b> Tỉ lệ cường độ <code>3 : 4 : 1</code> ứng với mã số <b>341</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['406-3'] = createSpectroscopyLab({
    mode: 'dbe_calc',
    bannerLeft: 'Độ bất bão hòa DBE & Quy tắc Nitơ cho chất chuyển hóa dược phẩm C₁₂H₁₇ClN₂O₂',
    sliderLbl: 'Bước kiểm toán hóa trị & vòng – liên kết π',
    min: 0, max: 4, step: 1, dec: 0, unit: '',
    readoutPre: 'Trong <code>C₁₂H₁₇ClN₂O₂</code>: <code>Cl</code> cộng với <code>H</code>, <code>N</code> mang dấu trừ trong ngoặc, còn <code>O</code> không ảnh hưởng <code>DBE</code>.',
    stageVals: [0, 1, 2, 3, 4],
    stageStrips: [
      'Bước 0: Phân tích công thức phân tử C₁₂H₁₇ClN₂O₂ gồm các nguyên tố C, H, Cl, N, O',
      'Bước 1: Quy đổi hóa trị 1 tương đương: H(tương đương) = H + X − N = 17 + 1 − 2 = 16',
      'Bước 2: Thay vào công thức DBE = C + 1 − 16 ÷ 2 = 12 + 1 − 8',
      'Bước 3: Kiểm chứng: 1 vòng benzen (DBE = 4) + 1 nhóm amit –CONH– (DBE = 1), thỏa Quy tắc Nitơ'
    ],
    stage4Banner: 'C₁₂H₁₇ClN₂O₂ có độ bất bão hòa chính xác DBE = 5 (1 vòng thơm + 4 liên kết π)'
  });
  window.VARIANT_STAGE_CAPTIONS['406-3'] = {
    title: 'Kiểm Toán Độ Bất Bão Hòa Tổng Quát DBE & Cấu Trúc Nhóm Chức C₁₂H₁₇ClN₂O₂',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Phân loại hóa trị từng nguyên tố trong <code>C₁₂H₁₇ClN₂O₂</code>.',
      '👣 <b>Bước 1/4:</b> Xử lý đúng dấu của halogen (<code>+1</code>) và nitơ (<code>−2</code>) trong số hiđro tương đương.',
      '🔎 <b>Bước 2/4:</b> Thiết lập phép tính <code>DBE = 12 + 1 − 16/2</code>.',
      '📐 <b>Bước 3/4:</b> Đối chiếu khớp hoàn toàn với 1 vòng benzen (<code>4</code>) + 1 nhóm cacbonyl amit (<code>1</code>).',
      '🎯 <b>Bước 4/4:</b> Độ bất bão hòa của hợp chất là <b>DBE = 5</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['406-4'] = createSpectroscopyLab({
    mode: 'hooke_ir',
    bannerLeft: 'Định luật Hooke Hồng ngoại IR: Dịch chuyển đồng vị CHCl₃ (3020 cm⁻¹) ⟶ CDCl₃',
    sliderLbl: 'Khối lượng đồng vị hiđro gắn với ¹²C (1.00 = ¹H | 2.00 = ²D)',
    min: 1.0, max: 2.0, step: 0.25, dec: 2, unit: 'u',
    readoutPre: 'Hằng số lực liên kết <code>k</code> không đổi khi thay đồng vị; số sóng tỉ lệ nghịch với <code>√μ</code>!',
    stageVals: [1.0, 1.25, 1.5, 1.75, 2.0],
    stageStrips: [
      'Bước 0: Dao động hóa trị ¹²C–¹H trong CHCl₃ hấp thụ sắc nét tại ν̃₁ = 3020 cm⁻¹',
      'Bước 1: Tính khối lượng rút gọn μ = m₁m₂/(m₁+m₂): μ₁(C–H) = 12/13 u và μ₂(C–D) = 12/7 u',
      'Bước 2: Không được chia √2! Tỉ số chuẩn theo Hooke là ν̃₂ / ν̃₁ = √(μ₁ / μ₂) = √(7 / 13) ≈ 0.7338',
      'Bước 3: Nhân 3020 cm⁻¹ × √(7 / 13) để tìm vị trí đỉnh hấp thụ C–D trong vùng cửa sổ phổ IR'
    ],
    stage4Banner: 'Thay ¹H bằng ²D (CDCl₃): Đỉnh hấp thụ IR dịch xuống ν̃(C–D) = 2216 cm⁻¹'
  });
  window.VARIANT_STAGE_CAPTIONS['406-4'] = {
    title: 'Dao Động Tử Điều Hòa Định Luật Hooke & Dịch Chuyển Đỉnh Phổ IR Từ C–H Sang C–D',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Lò xo liên kết <code>¹²C–¹H</code> dao động tại số sóng gốc <code>3020 cm⁻¹</code>.',
      '👣 <b>Bước 1/4:</b> Xác định hai khối lượng rút gọn <code>μ₁ = 12/13 u</code> và <code>μ₂ = 12/7 u</code>.',
      '🔎 <b>Bước 2/4:</b> Tỉ số tần số phụ thuộc vào <code>√(μ₁ / μ₂) = √(7 / 13)</code>.',
      '📐 <b>Bước 3/4:</b> Quan sát đỉnh hấp thụ trượt dần về vùng số sóng thấp hơn khi tăng khối lượng đồng vị.',
      '🎯 <b>Bước 4/4:</b> Tại <code>m = 2.00 u (²D)</code>, đỉnh phổ dừng tại <b>ν̃₂ = 2216 cm⁻¹</b>!'
    ]
  };

  /* ========================================================================
     ENGINE 307: TÍNH CHẤT TẬP HỢP DUNG DỊCH (ΔTf, Π), VAN 'T HOFF & ĐIME HÓA
     ======================================================================== */

  // 307-1 Primary: Cryoscopy C2H6O2 in 500 g H2O reaching -9.30 °C (155 g)
  function createCryoscopy307Lab(mountEl) {
    let stage = 0;
    let massG = 62;
    const ui = mountShell(mountEl, 'Khối lượng etylen glicol m(C₂H₆O₂)', 20, 200, 1, massG, 'g');
    const stageVals = [62, 93, 124, 186, 155];

    function render() {
      ui.valEl.textContent = massG + ' g';
      const mol = massG / 62.0;
      const molality = mol / 0.500;
      const dtf = 1.86 * molality;
      const tf = -dtf;
      const tfTxt = (tf < 0 ? '−' : '') + Math.abs(tf).toFixed(2);
      const safe = tf <= -9.295;

      // Left Cooling Cell (x = 14..186)
      const liqAlpha = clamp(0.18 + (massG / 200) * 0.42, 0.18, 0.62).toFixed(2);
      const mercY = clamp(162 - ((tf + 14) / 20) * 76, 86, 166);
      const iceFlakes = !safe ? `
        <polygon points="74,154 79,147 84,154 79,161" fill="rgba(56,189,248,0.45)" stroke="#0284c7" stroke-width="1"/>
        <polygon points="100,158 105,151 110,158 105,165" fill="rgba(56,189,248,0.45)" stroke="#0284c7" stroke-width="1"/>
      ` : '';

      const leftSvg = `
        <rect x="14" y="42" width="172" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="100" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Bình Nghiệm Lạnh (500 g H₂O)</text>
        <rect x="44" y="76" width="112" height="98" rx="8" fill="rgba(148,163,184,0.14)" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="3,2"/>
        <path d="M 58 84 L 58 164 Q 58 170 64 170 L 122 170 Q 128 170 128 164 L 128 84" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
        <rect x="60" y="114" width="66" height="54" rx="4" fill="rgba(16,185,129,${liqAlpha})"/>
        <circle cx="74" cy="130" r="2.5" fill="#059669" opacity="0.65"/>
        <circle cx="94" cy="142" r="2.5" fill="#059669" opacity="0.65"/>
        <circle cx="112" cy="128" r="2.5" fill="#059669" opacity="0.65"/>
        <circle cx="88" cy="156" r="2.5" fill="#059669" opacity="0.65"/>
        ${iceFlakes}
        <rect x="136" y="74" width="8" height="92" rx="4" fill="var(--card)" stroke="var(--fg)" stroke-width="1.3"/>
        <line x1="144" y1="88" x2="148" y2="88" stroke="var(--muted)" stroke-width="1.1"/>
        <line x1="144" y1="108" x2="148" y2="108" stroke="var(--muted)" stroke-width="1.1"/>
        <line x1="144" y1="128" x2="148" y2="128" stroke="var(--muted)" stroke-width="1.1"/>
        <line x1="144" y1="148" x2="148" y2="148" stroke="var(--muted)" stroke-width="1.1"/>
        <circle cx="140" cy="166" r="6.5" fill="#dc2626"/>
        <rect x="138.2" y="${mercY.toFixed(1)}" width="3.6" height="${(166 - mercY).toFixed(1)}" fill="#dc2626"/>
        <text x="100" y="194" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">m = ${massG} g • b = ${molality.toFixed(2)} mol/kg</text>
        <text x="100" y="214" text-anchor="middle" font-size="9.7" font-weight="900" fill="${safe ? '#059669' : '#d97706'}">T(đông) = ${tfTxt} °C</text>
      `;

      // Right Cooling Curve T(t) (x = 196..506)
      const gx0 = 240, gx1 = 492, gy1 = 92, gy0 = 196;
      const mapT = (tVal) => clamp(gy1 + ((6 - tVal) / 20) * (gy0 - gy1), gy1 + 2, gy0 - 2);
      const yZero = mapT(0);
      const yTarget = mapT(-9.30);
      const yCur = mapT(tf);
      const yDip = clamp(yCur + 5, gy1 + 4, gy0 - 2);

      const eqLines = [
        'Chuẩn H₂O: 0.00 °C | Đích chống đông: −9.30 °C',
        'ΔTf = 0.00 − (−9.30) = 9.30 °C (chất không điện ly i = 1)',
        'Nồng độ molan cần đạt: b = 9.30 ÷ 1.86 = 5.00 mol/kg',
        'Số mol trong 0.500 kg nước: n = 5.00 × 0.500 = 2.50 mol',
        'Khớp chuẩn −9.30 °C tại m = 2.50 × 62.0 = 155 g'
      ];

      const rightSvg = `
        <rect x="196" y="42" width="310" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="351" y="58" text-anchor="middle" font-size="9.8" font-weight="900" fill="var(--fg)">Đường Cong Nguội Lạnh &amp; Hạ Điểm Đông Đặc ΔTf</text>
        <text x="351" y="76" text-anchor="middle" font-size="9.2" font-weight="850" fill="${stage === 4 ? '#059669' : '#0284c7'}">${eqLines[stage]}</text>
        <line x1="${gx0}" y1="${gy1}" x2="${gx0}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
        <polygon points="${gx0},${gy1 - 4} ${gx0 - 2.8},${gy1 + 1} ${gx0 + 2.8},${gy1 + 1}" fill="var(--fg)"/>
        <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
        <polygon points="${gx1 + 4},${gy0} ${gx1 - 1},${gy0 - 2.8} ${gx1 - 1},${gy0 + 2.8}" fill="var(--fg)"/>
        <line x1="${gx0 - 3.5}" y1="${yZero.toFixed(1)}" x2="${gx0}" y2="${yZero.toFixed(1)}" stroke="#0284c7" stroke-width="1.2"/>
        <line x1="${gx0 - 3.5}" y1="${yTarget.toFixed(1)}" x2="${gx0}" y2="${yTarget.toFixed(1)}" stroke="#dc2626" stroke-width="1.2"/>
        <text x="${gx0 - 6}" y="${(yZero + 3).toFixed(1)}" text-anchor="end" font-size="9.0" font-weight="800" fill="#0284c7">0.0°</text>
        <text x="${gx0 - 6}" y="${(yTarget + 3).toFixed(1)}" text-anchor="end" font-size="9.0" font-weight="800" fill="#dc2626">−9.3°</text>
        <polyline points="${gx0},${mapT(5).toFixed(1)} 286,${yZero.toFixed(1)} 486,${yZero.toFixed(1)}" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4,3"/>
        <line x1="${gx0}" y1="${yTarget.toFixed(1)}" x2="${gx1}" y2="${yTarget.toFixed(1)}" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="5,3"/>
        <polyline points="${gx0},${mapT(5).toFixed(1)} 304,${yDip.toFixed(1)} 322,${yCur.toFixed(1)} 486,${yCur.toFixed(1)}" fill="none" stroke="${safe ? '#059669' : '#d97706'}" stroke-width="2.5"/>
        <circle cx="404" cy="${yCur.toFixed(1)}" r="4.8" fill="${safe ? '#059669' : '#d97706'}" stroke="#fff" stroke-width="1.4"/>
        ${stage >= 1 ? `<line x1="454" y1="${yZero.toFixed(1)}" x2="454" y2="${yTarget.toFixed(1)}" stroke="#7c3aed" stroke-width="1.8"/>` : ''}
        <text x="364" y="216" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">Thời gian làm lạnh t • ΔTf(thử) = ${dtf.toFixed(2)} °C</text>
      `;

      const strips = [
        'Bước 0: Kéo m(C₂H₆O₂) để hạ thềm đông đặc từ 0.00 °C xuống vạch −9.30 °C',
        'Bước 1: Etylen glicol không điện ly (i = 1) có độ hạ điểm đông đặc ΔTf = 9.30 °C',
        'Bước 2: Từ ΔTf = Kf · b suy ra nồng độ molan b = 9.30 ÷ 1.86 = 5.00 mol/kg',
        'Bước 3: Nhân với 0.500 kg nước được n = 2.50 mol C₂H₆O₂ (M = 62.0 g/mol)'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('b = 5.00 mol/kg ⇒ n = 2.50 mol ⇒ Khối lượng etylen glicol m = 155 g')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Nghiệm lạnh C₂H₆O₂ / 500 g H₂O (Kf = 1.86)', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Nghiệm lạnh két nước:</b> Với <code>m = ${massG} g C₂H₆O₂</code> trong <code>0.500 kg H₂O</code>, nồng độ molan là <code>b = ${molality.toFixed(2)} mol/kg</code> ⇒ điểm bắt đầu đóng băng <code>Tf = ${tfTxt} °C</code>.`
        : `<b>Kết luận nghiệm thu:</b> Cần hòa tan đúng <b>155 g</b> etylen glicol (<code>2.50 mol</code>) vào <code>500 g</code> nước để hạ điểm đông đặc tới <code>−9.30 °C</code>.`;
    }

    ui.slider.addEventListener('input', () => {
      massG = parseFloat(ui.slider.value);
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      massG = stageVals[stage];
      ui.slider.value = String(massG);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  // 307-2 Variant: Semipermeable membrane osmometer measuring enzyme molar mass (36.0 kDa)
  function createOsmometer307Lab(mountEl) {
    let stage = 0;
    let mKda = 24.0;
    const ui = mountShell(mountEl, 'Khối lượng mol giả định M(enzyme)', 15.0, 60.0, 0.5, mKda, 'kDa');
    const stageVals = [24.0, 30.0, 45.0, 33.0, 36.0];

    function render() {
      ui.valEl.textContent = mKda.toFixed(1) + ' kDa';
      const piAtm = (18.0 / (mKda * 1000)) * 0.0820 * 300;
      const dh = clamp((piAtm / 0.030) * 52, 6, 54);
      const targetDh = (0.0123 / 0.030) * 52;
      const hit = Math.abs(mKda - 36.0) < 0.3;

      const leftSvg = `
        <rect x="14" y="42" width="190" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="109" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Ống Thẩm Thấu Màng Bán Thấm</text>
        <path d="M 56 76 L 56 154 Q 56 172 74 172 L 144 172 Q 162 172 162 154 L 162 76" fill="none" stroke="var(--fg)" stroke-width="2"/>
        <path d="M 78 76 L 78 148 Q 78 152 84 152 L 134 152 Q 140 152 140 148 L 140 76" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
        <rect x="58" y="132" width="18" height="36" fill="rgba(56,189,248,0.28)"/>
        <rect x="142" y="${(132 - dh).toFixed(1)}" width="18" height="${(36 + dh).toFixed(1)}" fill="rgba(16,185,129,0.34)"/>
        <rect x="76" y="154" width="66" height="16" fill="rgba(56,189,248,0.26)"/>
        <line x1="109" y1="151" x2="109" y2="173" stroke="#d97706" stroke-width="2.4" stroke-dasharray="3,2"/>
        <line x1="136" y1="${(132 - targetDh).toFixed(1)}" x2="168" y2="${(132 - targetDh).toFixed(1)}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
        <circle cx="151" cy="144" r="3.2" fill="#059669"/><circle cx="149" cy="126" r="3.2" fill="#059669"/><circle cx="153" cy="110" r="3.2" fill="#059669"/>
        <text x="109" y="194" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">M(thử) = ${mKda.toFixed(1)} kDa</text>
        <text x="109" y="214" text-anchor="middle" font-size="9.5" font-weight="900" fill="${hit ? '#059669' : '#0284c7'}">Π = ${piAtm.toFixed(4)} atm</text>
      `;

      const gx0 = 256, gx1 = 492, gy1 = 92, gy0 = 196;
      const mapM = (m) => gx0 + ((m - 15) / 45) * (gx1 - gx0);
      const mapP = (p) => clamp(gy0 - (p / 0.032) * (gy0 - gy1), gy1 + 2, gy0 - 2);
      const pts = [];
      for (let m = 15; m <= 60; m += 1.5) {
        const p = (18.0 / (m * 1000)) * 24.6;
        pts.push(`${mapM(m).toFixed(1)},${mapP(p).toFixed(1)}`);
      }
      const eqLines = [
        'Mốc áp suất thẩm thấu đo được: Π = 0.0123 atm ở 300 K',
        'c = Π ÷ (RT) = 0.0123 ÷ (0.0820 × 300) = 5.00 × 10⁻⁴ M',
        'Số mol enzyme trong 0.100 L: n = 5.00 × 10⁻⁵ mol',
        'Khối lượng mol: M = 1.80 g ÷ (5.00 × 10⁻⁵ mol)',
        'Khớp cột áp thực nghiệm tại M = 36000 g/mol = 36.0 kDa'
      ];

      const rightSvg = `
        <rect x="214" y="42" width="292" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="360" y="58" text-anchor="middle" font-size="9.7" font-weight="900" fill="var(--fg)">Đường Cong Thẩm Thấu Π(M) = (m ÷ MV)·RT</text>
        <text x="360" y="76" text-anchor="middle" font-size="9.1" font-weight="850" fill="${stage === 4 ? '#059669' : '#0284c7'}">${eqLines[stage]}</text>
        <line x1="${gx0}" y1="${gy1}" x2="${gx0}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
        <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
        <text x="${gx0 - 5}" y="${(mapP(0.028) + 3).toFixed(1)}" text-anchor="end" font-size="9.0" font-weight="750" fill="var(--muted)">0.028</text>
        <text x="${gx0 - 5}" y="${(mapP(0.0123) + 3).toFixed(1)}" text-anchor="end" font-size="9.0" font-weight="850" fill="#dc2626">0.0123</text>
        <line x1="${gx0}" y1="${mapP(0.0123).toFixed(1)}" x2="${gx1}" y2="${mapP(0.0123).toFixed(1)}" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="5,3"/>
        <polyline points="${pts.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.3"/>
        <circle cx="${mapM(mKda).toFixed(1)}" cy="${mapP(piAtm).toFixed(1)}" r="5" fill="${hit ? '#059669' : '#d97706'}" stroke="#fff" stroke-width="1.4"/>
        <text x="360" y="216" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">Trục M: 15.0 ⟶ 60.0 kDa (1 kDa = 1000 g/mol)</text>
      `;

      const strips = [
        'Bước 0: Kéo M(enzyme) để cột áp thẩm thấu khớp vạch đỏ Π = 0.0123 atm',
        'Bước 1: Van \'t Hoff Π = cRT với RT = 24.60 L·atm/mol ⇒ c = 5.00 × 10⁻⁴ M',
        'Bước 2: Lượng chất trong V = 100.0 mL = 0.100 L là n = 5.00 × 10⁻⁵ mol',
        'Bước 3: Khối lượng mol M = 1.80 ÷ (5.00 × 10⁻⁵) = 36000 g/mol → đổi kDa'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('c = 0.500 mM ⇒ n = 50.0 μmol ⇒ M(enzyme) = 36000 g/mol = 36.0 kDa')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Thẩm thấu kế Enzyme (1.80 g / 100 mL)', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Đo thẩm thấu đại phân tử:</b> Tại <code>M = ${mKda.toFixed(1)} kDa</code>, dung dịch <code>18.0 g/L</code> sinh ra áp suất thẩm thấu <code>Π = ${piAtm.toFixed(4)} atm</code> ở <code>300 K</code>.`
        : `<b>Kết luận nghiệm thu:</b> Enzyme có khối lượng mol phân tử chính xác <b>M = 36.0 kDa</b> (<code>36000 g/mol</code>).`;
    }

    ui.slider.addEventListener('input', () => {
      mKda = parseFloat(ui.slider.value);
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      mKda = stageVals[stage];
      ui.slider.value = String(mKda);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  // 307-3 Variant: Weak acid HA freezing-point Van 't Hoff i = 1 + alpha (5.0%)
  function createWeakAcidCryo307Lab(mountEl) {
    let stage = 0;
    let alphaPct = 12.0;
    const ui = mountShell(mountEl, 'Độ điện ly khảo sát α', 0.0, 20.0, 0.5, alphaPct, '%');
    const stageVals = [12.0, 0.0, 10.0, 8.0, 5.0];

    function render() {
      ui.valEl.textContent = alphaPct.toFixed(1) + ' %';
      const alpha = alphaPct / 100;
      const iVal = 1 + alpha;
      const bTot = 0.200 * iVal;
      const dtf = 1.86 * bTot;
      const wHA = Math.round(132 * (1 - alpha));
      const wIon = Math.max(4, Math.round(132 * alpha));
      const hit = Math.abs(alphaPct - 5.0) < 0.2;

      const leftSvg = `
        <rect x="14" y="42" width="192" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="110" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Vi Mô Phân Ly HA ⇌ H⁺ + A⁻</text>
        <text x="28" y="82" font-size="9.2" font-weight="800" fill="var(--fg)">Phân tử HA dư: ${(0.200 * (1 - alpha)).toFixed(3)} m</text>
        <rect x="28" y="90" width="${wHA}" height="12" rx="4" fill="#0284c7"/>
        <circle cx="170" cy="96" r="3.0" fill="#0284c7"/><circle cx="180" cy="96" r="3.0" fill="#0284c7"/><circle cx="190" cy="96" r="3.0" fill="#0284c7"/>
        <text x="28" y="120" font-size="9.2" font-weight="800" fill="#d97706">Ion H⁺ sinh ra: ${(0.200 * alpha).toFixed(3)} m</text>
        <rect x="28" y="128" width="${wIon}" height="12" rx="4" fill="#d97706"/>
        <circle cx="176" cy="134" r="2.7" fill="#d97706"/><circle cx="188" cy="134" r="2.7" fill="#d97706"/>
        <text x="28" y="158" font-size="9.2" font-weight="800" fill="#059669">Ion A⁻ sinh ra: ${(0.200 * alpha).toFixed(3)} m</text>
        <rect x="28" y="166" width="${wIon}" height="12" rx="4" fill="#059669"/>
        <circle cx="176" cy="172" r="3.1" fill="#059669"/><circle cx="188" cy="172" r="3.1" fill="#059669"/>
        <text x="110" y="196" text-anchor="middle" font-size="9.4" font-weight="900" fill="#7c3aed">Hệ số i = 1 + α = ${iVal.toFixed(3)}</text>
        <text x="110" y="215" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">Tổng hạt: ${bTot.toFixed(3)} mol/kg</text>
      `;

      const gx0 = 256, gx1 = 492, gy1 = 92, gy0 = 196;
      const mapA = (a) => gx0 + (a / 20) * (gx1 - gx0);
      const mapD = (d) => clamp(gy0 - ((d - 0.365) / 0.085) * (gy0 - gy1), gy1 + 2, gy0 - 2);
      const eqLines = [
        'Đo đông đặc: Tf = −0.3906 °C ⇒ ΔTf = 0.3906 °C',
        'Chưa phân ly (α = 0): ΔTf° = 0.3720 °C',
        'Hệ số thực tế: i = 0.3906 ÷ 0.3720 = 1.050',
        'HA tách đôi cho i = 1 + α ⇒ α = i − 1',
        'Giao điểm thực nghiệm đạt tại α = 5.0%'
      ];

      const rightSvg = `
        <rect x="214" y="42" width="292" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="360" y="58" text-anchor="middle" font-size="9.7" font-weight="900" fill="var(--fg)">Đồ Thị Van 't Hoff ΔTf = (1 + α)·Kf·b</text>
        <text x="360" y="76" text-anchor="middle" font-size="9.1" font-weight="850" fill="${stage === 4 ? '#059669' : '#0284c7'}">${eqLines[stage]}</text>
        <line x1="${gx0}" y1="${gy1}" x2="${gx0}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
        <polygon points="${gx0},${gy1 - 4} ${gx0 - 2.8},${gy1 + 1} ${gx0 + 2.8},${gy1 + 1}" fill="var(--fg)"/>
        <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
        <polygon points="${gx1 + 4},${gy0} ${gx1 - 1},${gy0 - 2.8} ${gx1 - 1},${gy0 + 2.8}" fill="var(--fg)"/>
        <line x1="${gx0 - 3.5}" y1="${mapD(0.440).toFixed(1)}" x2="${gx0}" y2="${mapD(0.440).toFixed(1)}" stroke="var(--muted)" stroke-width="1.2"/>
        <line x1="${gx0 - 3.5}" y1="${mapD(0.372).toFixed(1)}" x2="${gx0}" y2="${mapD(0.372).toFixed(1)}" stroke="#0284c7" stroke-width="1.2"/>
        <line x1="${mapA(5).toFixed(1)}" y1="${gy0}" x2="${mapA(5).toFixed(1)}" y2="${gy0 + 3.5}" stroke="var(--muted)" stroke-width="1.2"/>
        <line x1="${mapA(10).toFixed(1)}" y1="${gy0}" x2="${mapA(10).toFixed(1)}" y2="${gy0 + 3.5}" stroke="var(--muted)" stroke-width="1.2"/>
        <line x1="${mapA(20).toFixed(1)}" y1="${gy0}" x2="${mapA(20).toFixed(1)}" y2="${gy0 + 3.5}" stroke="var(--muted)" stroke-width="1.2"/>
        <text x="${gx0 - 5}" y="${(mapD(0.440) + 3).toFixed(1)}" text-anchor="end" font-size="9.0" font-weight="750" fill="var(--muted)">0.44</text>
        <text x="${gx0 - 5}" y="${(mapD(0.372) + 3).toFixed(1)}" text-anchor="end" font-size="9.0" font-weight="800" fill="#0284c7">0.372</text>
        <line x1="${gx0}" y1="${mapD(0.3906).toFixed(1)}" x2="${gx1}" y2="${mapD(0.3906).toFixed(1)}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>
        <line x1="${mapA(0).toFixed(1)}" y1="${mapD(0.3720).toFixed(1)}" x2="${mapA(20).toFixed(1)}" y2="${mapD(0.4464).toFixed(1)}" stroke="#0284c7" stroke-width="2.3"/>
        <line x1="${mapA(alphaPct).toFixed(1)}" y1="${mapD(dtf).toFixed(1)}" x2="${mapA(alphaPct).toFixed(1)}" y2="${gy0}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3,2"/>
        <circle cx="${mapA(alphaPct).toFixed(1)}" cy="${mapD(dtf).toFixed(1)}" r="5" fill="${hit ? '#059669' : '#d97706'}" stroke="#fff" stroke-width="1.4"/>
        <text x="372" y="216" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">α = ${alphaPct.toFixed(1)}% • ΔTf(thử) = ${dtf.toFixed(4)} °C</text>
      `;

      const strips = [
        'Bước 0: Trượt độ điện ly α để khớp đường Van \'t Hoff với vạch ΔTf = 0.3906 °C',
        'Bước 1: Nếu chưa phân ly (i = 1), độ hạ nền là ΔTf° = 1.86 × 0.200 = 0.3720 °C',
        'Bước 2: Hệ số Van \'t Hoff thực nghiệm: i = 0.3906 ÷ 0.3720 = 1.050',
        'Bước 3: Với cân bằng HA ⇌ H⁺ + A⁻ (ν = 2): i = 1 + α ⇒ α = 1.050 − 1 = 0.050'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('i = 0.3906 ÷ 0.3720 = 1.050 ⇒ Độ điện ly của axit HA là α = 5.0%')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Nghiệm lạnh axit yếu HA 0.200 mol/kg', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Phân tích điện ly:</b> Ở <code>α = ${alphaPct.toFixed(1)}%</code>, hệ số Van 't Hoff là <code>i = ${iVal.toFixed(3)}</code> làm điểm đông đặc hạ xuống <code>−${dtf.toFixed(4)} °C</code>.`
        : `<b>Kết luận nghiệm thu:</b> Độ điện ly của axit yếu <code>HA</code> ở nồng độ <code>0.200 mol/kg</code> bằng <b>α = 5.0%</b>.`;
    }

    ui.slider.addEventListener('input', () => {
      alphaPct = parseFloat(ui.slider.value);
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      alphaPct = stageVals[stage];
      ui.slider.value = String(alphaPct);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  // 307-4 Variant: Cyclic H-bonded CH3COOH dimerization in benzene i = 1 - beta/2 (90%)
  function createDimerCryo307Lab(mountEl) {
    let stage = 0;
    let betaPct = 40;
    const ui = mountShell(mountEl, 'Phần trăm đime hóa β', 0, 100, 2, betaPct, '%');
    const stageVals = [40, 10, 60, 80, 90];

    function render() {
      ui.valEl.textContent = betaPct + ' %';
      const beta = betaPct / 100;
      const iVal = 1 - beta / 2;
      const dtf = 2.560 * iVal;
      const ringOp = clamp(0.25 + 0.72 * beta, 0.25, 0.98).toFixed(2);
      const hit = betaPct === 90;

      const leftSvg = `
        <rect x="14" y="42" width="202" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="115" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Đime Vòng (CH₃COOH)₂ Trong Benzen</text>
        <g opacity="${ringOp}">
          <polygon points="56,124 84,96 146,96 174,124 146,152 84,152" fill="rgba(245,158,11,0.10)" stroke="var(--fg)" stroke-width="1.6"/>
          <line x1="94" y1="96" x2="136" y2="96" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="3,2"/>
          <line x1="94" y1="152" x2="136" y2="152" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="3,2"/>
          <circle cx="84" cy="96" r="3.4" fill="#dc2626"/><circle cx="146" cy="96" r="3.4" fill="#dc2626"/>
          <circle cx="84" cy="152" r="3.4" fill="#dc2626"/><circle cx="146" cy="152" r="3.4" fill="#dc2626"/>
          <circle cx="56" cy="124" r="10" fill="#334155"/><text x="56" y="127.5" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fff">C</text>
          <circle cx="174" cy="124" r="10" fill="#334155"/><text x="174" y="127.5" text-anchor="middle" font-size="9.0" font-weight="900" fill="#fff">C</text>
          <text x="115" y="88" text-anchor="middle" font-size="9.0" font-weight="900" fill="#dc2626">C=O ··· H–O</text>
          <text x="115" y="170" text-anchor="middle" font-size="9.0" font-weight="900" fill="#dc2626">O–H ··· O=C</text>
        </g>
        <text x="115" y="194" text-anchor="middle" font-size="9.4" font-weight="900" fill="#7c3aed">i = 1 − β/2 = ${iVal.toFixed(3)}</text>
        <text x="115" y="214" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">Đang xét: β = ${betaPct}% đime hóa</text>
      `;

      const gx0 = 266, gx1 = 492, gy1 = 92, gy0 = 196;
      const mapB = (b) => gx0 + (b / 100) * (gx1 - gx0);
      const mapD = (d) => clamp(gy0 - ((d - 1.15) / 1.55) * (gy0 - gy1), gy1 + 2, gy0 - 2);
      const eqLines = [
        '6.00 g CH₃COOH / 200 g benzen • Đo ΔTf = 1.408 °C',
        'Nồng độ danh định b₀ = 0.500 mol/kg ⇒ ΔTf° = 2.560 °C',
        'Hệ số Van \'t Hoff thu gọn: i = 1.408 ÷ 2.560 = 0.550',
        'Ghép đôi 2 monome → 1 đime: i = 1 − β/2 = 0.550',
        'Khớp vạch thực nghiệm 1.408 °C tại độ đime hóa β = 90%'
      ];

      const rightSvg = `
        <rect x="224" y="42" width="282" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="365" y="58" text-anchor="middle" font-size="9.7" font-weight="900" fill="var(--fg)">Sự Sụt Giảm ΔTf Khi Tạo Đime Vòng</text>
        <text x="365" y="76" text-anchor="middle" font-size="9.1" font-weight="850" fill="${stage === 4 ? '#059669' : '#0284c7'}">${eqLines[stage]}</text>
        <line x1="${gx0}" y1="${gy1}" x2="${gx0}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
        <polygon points="${gx0},${gy1 - 4} ${gx0 - 2.8},${gy1 + 1} ${gx0 + 2.8},${gy1 + 1}" fill="var(--fg)"/>
        <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
        <polygon points="${gx1 + 4},${gy0} ${gx1 - 1},${gy0 - 2.8} ${gx1 - 1},${gy0 + 2.8}" fill="var(--fg)"/>
        <line x1="${gx0 - 3.5}" y1="${mapD(2.56).toFixed(1)}" x2="${gx0}" y2="${mapD(2.56).toFixed(1)}" stroke="#0284c7" stroke-width="1.2"/>
        <line x1="${gx0 - 3.5}" y1="${mapD(1.408).toFixed(1)}" x2="${gx0}" y2="${mapD(1.408).toFixed(1)}" stroke="#dc2626" stroke-width="1.2"/>
        <text x="${gx0 - 5}" y="${(mapD(2.56) + 3).toFixed(1)}" text-anchor="end" font-size="9.0" font-weight="800" fill="#0284c7">2.56</text>
        <text x="${gx0 - 5}" y="${(mapD(1.408) + 3).toFixed(1)}" text-anchor="end" font-size="9.0" font-weight="850" fill="#dc2626">1.41</text>
        <line x1="${gx0}" y1="${mapD(1.408).toFixed(1)}" x2="${gx1}" y2="${mapD(1.408).toFixed(1)}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>
        <line x1="${mapB(0).toFixed(1)}" y1="${mapD(2.560).toFixed(1)}" x2="${mapB(100).toFixed(1)}" y2="${mapD(1.280).toFixed(1)}" stroke="#0284c7" stroke-width="2.3"/>
        <circle cx="${mapB(betaPct).toFixed(1)}" cy="${mapD(dtf).toFixed(1)}" r="5" fill="${hit ? '#059669' : '#d97706'}" stroke="#fff" stroke-width="1.4"/>
        <text x="376" y="216" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">β: 0% ⟶ 100% • ΔTf(thử) = ${dtf.toFixed(3)} °C</text>
      `;

      const strips = [
        'Bước 0: Kéo độ đime hóa β để hạ số hạt tự do trong benzen tới ΔTf = 1.408 °C',
        'Bước 1: Nếu tồn tại hoàn toàn dạng đơn phân (β = 0): ΔTf° = 5.12 × 0.500 = 2.560 °C',
        'Bước 2: Hai cầu liên kết hiđro ghép đôi phân tử làm i giảm còn 1.408 ÷ 2.560 = 0.550',
        'Bước 3: Giải phương trình bảo toàn hạt 1 − β/2 = 0.550 ⇒ β/2 = 0.450'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('i = 0.550 = 1 − β/2 ⇒ Phần trăm CH₃COOH đã đime hóa là β = 90%')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Đime hóa CH₃COOH trong benzen (Kf = 5.12)', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Hiệp hợp phân tử trong dung môi không phân cực:</b> Tại <code>β = ${betaPct}%</code>, hệ số <code>i = ${iVal.toFixed(3)}</code> cho <code>ΔTf = ${dtf.toFixed(3)} °C</code>.`
        : `<b>Kết luận nghiệm thu:</b> Có đúng <b>90%</b> số phân tử <code>CH₃COOH</code> ban đầu đã kết đôi thành đime vòng <code>(CH₃COOH)₂</code>.`;
    }

    ui.slider.addEventListener('input', () => {
      betaPct = parseInt(ui.slider.value, 10) || 0;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      betaPct = stageVals[stage];
      ui.slider.value = String(betaPct);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  /* ========================================================================
     ENGINE 308: GIẢN ĐỒ ORBITAL PHÂN TỬ (MO), TỪ TÍNH & CHU TRÌNH BORN–HABER
     ======================================================================== */

  function drawSpinArrowSvg(x, yCenter, up, col) {
    const yTop = yCenter - 5.5, yBot = yCenter + 5.5;
    if (up) {
      return `<line x1="${x}" y1="${yBot}" x2="${x}" y2="${yTop}" stroke="${col}" stroke-width="1.7"/><polyline points="${x - 2.6},${yTop + 3.2} ${x},${yTop} ${x + 2.6},${yTop + 3.2}" fill="none" stroke="${col}" stroke-width="1.6"/>`;
    }
    return `<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" stroke="${col}" stroke-width="1.7"/><polyline points="${x - 2.6},${yBot - 3.2} ${x},${yBot} ${x + 2.6},${yBot - 3.2}" fill="none" stroke="${col}" stroke-width="1.6"/>`;
  }

  function drawOrbitalSlot(x, y, w, h, nElec, strokeCol) {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3.5" fill="var(--card)" stroke="${strokeCol}" stroke-width="1.4"/>`;
    const yc = y + h / 2;
    if (nElec >= 1) s += drawSpinArrowSvg(x + (nElec === 1 ? w / 2 : w * 0.34), yc, true, strokeCol);
    if (nElec >= 2) s += drawSpinArrowSvg(x + w * 0.66, yc, false, '#dc2626');
    return s;
  }

  // 308-1 Primary: Interactive MO diagram for O₂⁺ / O₂ / O₂⁻ / O₂²⁻, bond order of O₂⁻ (1.5)
  function createDioxygenMOLab(mountEl) {
    let stage = 0;
    let spIdx = 1; // 0: O₂⁺, 1: O₂, 2: O₂⁻, 3: O₂²⁻
    const btns = `
      <button type="button" class="btn-strip-action" data-oxy="0">O₂⁺</button>
      <button type="button" class="btn-strip-action" data-oxy="1">O₂</button>
      <button type="button" class="btn-strip-action" data-oxy="2">O₂⁻</button>
      <button type="button" class="btn-strip-action" data-oxy="3">O₂²⁻</button>
    `;
    const ui = mountShell(mountEl, 'Chọn tiểu phân họ Oxy', 0, 3, 1, spIdx, '', btns);
    const species = [
      { name: 'O₂⁺ (Đioxyl)', totE: 11, na: 3, piStar: [1, 0], unp: 1, boTxt: '2.5', lenPm: 112 },
      { name: 'O₂ (Oxy phân tử)', totE: 12, na: 4, piStar: [1, 1], unp: 2, boTxt: '2.0', lenPm: 121 },
      { name: 'O₂⁻ (Superoxit)', totE: 13, na: 5, piStar: [2, 1], unp: 1, boTxt: '1.5', lenPm: 134 },
      { name: 'O₂²⁻ (Peoxit)', totE: 14, na: 6, piStar: [2, 2], unp: 0, boTxt: '1.0', lenPm: 149 }
    ];
    const stageVals = [1, 0, 3, 2, 2];

    function render() {
      const sp = species[spIdx];
      ui.valEl.textContent = sp.name.split(' ')[0];
      const hideTargetBo = (spIdx === 2 && stage < 4);
      const boShow = hideTargetBo ? '(8 − 5) ÷ 2 = ?' : sp.boTxt;

      const leftSvg = `
        <rect x="14" y="42" width="280" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="154" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Giản Đồ MO Phân Lớp 2p: ${sp.name}</text>
        <line x1="68" y1="142" x2="136" y2="80" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3,2"/>
        <line x1="240" y1="142" x2="172" y2="80" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3,2"/>
        <line x1="68" y1="142" x2="114" y2="118" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3,2"/>
        <line x1="240" y1="142" x2="194" y2="118" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3,2"/>
        <line x1="68" y1="142" x2="114" y2="164" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3,2"/>
        <line x1="240" y1="142" x2="194" y2="164" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3,2"/>
        <line x1="68" y1="142" x2="136" y2="200" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3,2"/>
        <line x1="240" y1="142" x2="172" y2="200" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3,2"/>

        <rect x="30" y="135" width="38" height="14" rx="3" fill="var(--card)" stroke="var(--muted)" stroke-width="1.2"/>
        <rect x="240" y="135" width="38" height="14" rx="3" fill="var(--card)" stroke="var(--muted)" stroke-width="1.2"/>
        <text x="49" y="128" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">2p(O)</text>
        <text x="259" y="128" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">2p(O⁻)</text>

        ${drawOrbitalSlot(136, 72, 36, 16, 0, '#dc2626')}
        <text x="180" y="84" font-size="9.2" font-weight="850" fill="#dc2626">σ*₂p</text>

        ${drawOrbitalSlot(114, 110, 36, 16, sp.piStar[0], '#d97706')}
        ${drawOrbitalSlot(158, 110, 36, 16, sp.piStar[1], '#d97706')}
        <text x="200" y="122" font-size="9.2" font-weight="900" fill="#d97706">π*₂p</text>

        ${drawOrbitalSlot(114, 156, 36, 16, 2, '#0284c7')}
        ${drawOrbitalSlot(158, 156, 36, 16, 2, '#0284c7')}
        <text x="200" y="168" font-size="9.2" font-weight="900" fill="#0284c7">π₂p</text>

        ${drawOrbitalSlot(136, 192, 36, 16, 2, '#059669')}
        <text x="180" y="204" font-size="9.2" font-weight="900" fill="#059669">σ₂p</text>
        <text x="154" y="224" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Lõi hóa trị dưới: (σ₂s)²(σ*₂s)² đã bão hòa</text>
      `;

      const rightSvg = `
        <rect x="304" y="42" width="202" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="405" y="60" text-anchor="middle" font-size="9.8" font-weight="900" fill="var(--fg)">Kiểm Toán MO &amp; Từ Tính</text>
        <text x="405" y="82" text-anchor="middle" font-size="9.4" font-weight="850" fill="#0284c7">Tổng e hóa trị: ${sp.totE} electron</text>
        <text x="405" y="102" text-anchor="middle" font-size="9.3" font-weight="800" fill="#059669">Tổng e liên kết: Nb = 8 e</text>
        <text x="405" y="122" text-anchor="middle" font-size="9.3" font-weight="800" fill="#dc2626">Phản liên kết: Na = ${sp.na} e</text>
        <text x="405" y="144" text-anchor="middle" font-size="9.3" font-weight="850" fill="#7c3aed">${sp.unp > 0 ? 'Thuận từ (' + sp.unp + ' e độc thân)' : 'Nghịch từ (0 e độc thân)'}</text>
        <text x="405" y="166" text-anchor="middle" font-size="9.2" font-weight="750" fill="var(--muted)">Độ dài d(O–O) ≈ ${sp.lenPm} pm</text>
        <rect x="318" y="180" width="174" height="40" rx="7" fill="var(--card)" stroke="${stage === 4 ? '#059669' : '#0284c7'}" stroke-width="1.4"/>
        <text x="405" y="196" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">Bậc liên kết (Nb − Na) ÷ 2</text>
        <text x="405" y="214" text-anchor="middle" font-size="10.2" font-weight="900" fill="${stage === 4 ? '#059669' : '#0284c7'}">BO = ${boShow}</text>
      `;

      const strips = [
        'Bước 0: Ở O₂ trung hòa (12 e hóa trị), mức π*₂p chứa 2 e độc thân cùng chiều spin',
        'Bước 1: Bớt 1e ở π*₂p tạo O₂⁺ làm BO tăng lên 2.5 và liên kết co ngắn (112 pm)',
        'Bước 2: Nhận 2e tạo peoxit O₂²⁻ làm đầy (π*₂p)⁴ nên nghịch từ và BO giảm còn 1.0',
        'Bước 3: Với superoxit O₂⁻ (13 e hóa trị), electron thứ 13 đi vào tạo (π*₂p)³'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('Superoxit O₂⁻ có Nb = 8, Na = 5 (hoặc 6 và 3 ở 2p) ⇒ Bậc liên kết = 1.5')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Giản đồ MO họ oxy: O₂⁺, O₂, O₂⁻, O₂²⁻', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Phân tích ${sp.name}:</b> Phân lớp <code>π*₂p</code> hiện chứa <code>${sp.piStar[0] + sp.piStar[1]}</code> electron • Tính chất: <b>${sp.unp > 0 ? 'Thuận từ' : 'Nghịch từ'}</b>.`
        : `<b>Kết luận nghiệm thu:</b> Ion superoxit <code>O₂⁻</code> thuận từ (<code>1 e</code> độc thân) và có <b>bậc liên kết = 1.5</b>.`;
    }

    ui.slider.addEventListener('input', () => {
      spIdx = parseInt(ui.slider.value, 10) || 0;
      render();
    });
    mountEl.querySelectorAll('[data-oxy]').forEach(b => {
      b.addEventListener('click', () => {
        spIdx = parseInt(b.getAttribute('data-oxy'), 10) || 0;
        ui.slider.value = String(spIdx);
        render();
      });
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      spIdx = stageVals[stage];
      ui.slider.value = String(spIdx);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  // 308-2 Variant: 2s-2p orbital mixing MO diagram of B2 (2.83 uB)
  function createBoronMixingMOLab(mountEl) {
    let stage = 0;
    let mixPct = 0;
    const ui = mountShell(mountEl, 'Cường độ trộn lẫn năng lượng 2s–2p', 0, 100, 5, mixPct, '%');
    const stageVals = [0, 35, 70, 95, 100];

    function render() {
      ui.valEl.textContent = mixPct + ' %';
      const inverted = mixPct >= 50;
      const ySigma = Math.round(166 - (mixPct / 100) * 56); // shifts 166 to 110
      const yPi = Math.round(114 + (mixPct / 100) * 48);    // shifts 114 to 162
      const unp = inverted ? 2 : 0;

      // Ensure label y positions never collide during crossing around mixPct ~ 50%
      const lblSigmaY = Math.abs((ySigma + 12) - (yPi + 12)) < 18 ? (ySigma < yPi ? ySigma + 4 : ySigma + 20) : ySigma + 12;
      const lblPiY = Math.abs((ySigma + 12) - (yPi + 12)) < 18 ? (yPi >= ySigma ? yPi + 20 : yPi + 4) : yPi + 12;

      const leftSvg = `
        <rect x="14" y="42" width="274" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="151" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Đảo Mức σ₂p / π₂p Trong Đibo B₂ (6 e hóa trị)</text>
        <line x1="21" y1="182" x2="21" y2="76" stroke="var(--muted)" stroke-width="1.2"/>
        <polygon points="21,71 18.4,76.5 23.6,76.5" fill="var(--muted)"/>
        <line x1="62" y1="143" x2="133" y2="${ySigma + 8}" stroke="#7c3aed" stroke-width="1.05" stroke-dasharray="3,2" opacity="0.65"/>
        <line x1="240" y1="143" x2="169" y2="${ySigma + 8}" stroke="#7c3aed" stroke-width="1.05" stroke-dasharray="3,2" opacity="0.65"/>
        <line x1="62" y1="143" x2="111" y2="${yPi + 8}" stroke="#059669" stroke-width="1.05" stroke-dasharray="3,2" opacity="0.65"/>
        <line x1="240" y1="143" x2="191" y2="${yPi + 8}" stroke="#059669" stroke-width="1.05" stroke-dasharray="3,2" opacity="0.65"/>
        ${drawOrbitalSlot(28, 135, 34, 16, 1, 'var(--muted)')}
        ${drawOrbitalSlot(240, 135, 34, 16, 1, 'var(--muted)')}
        <text x="45" y="128" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">2p(B)</text>
        <text x="257" y="128" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">2p(B)</text>

        ${drawOrbitalSlot(133, ySigma, 36, 16, inverted ? 0 : 2, '#7c3aed')}
        <text x="198" y="${lblSigmaY}" font-size="9.2" font-weight="900" fill="#7c3aed">σ₂p</text>

        ${drawOrbitalSlot(111, yPi, 36, 16, inverted ? 1 : 0, '#059669')}
        ${drawOrbitalSlot(155, yPi, 36, 16, inverted ? 1 : 0, '#059669')}
        <text x="74" y="${lblPiY}" font-size="9.2" font-weight="900" fill="#059669">π₂p</text>

        <text x="151" y="202" text-anchor="middle" font-size="9.2" font-weight="850" fill="${inverted ? '#059669' : '#d97706'}">${inverted ? 'Đã đảo mức: (π₂p_x)¹(π₂p_y)¹ thấp hơn σ₂p!' : 'Chưa trộn s–p: σ₂p nằm dưới π₂p (giả định)'}</text>
        <text x="151" y="222" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Lớp dưới (σ₂s)²(σ*₂s)² chiếm 4 electron</text>
      `;

      const muTxt = !inverted
        ? 'μs = 0.00 μB (sai thực nghiệm!)'
        : (stage === 4 ? 'μs = 2.83 μB' : (stage === 3 ? 'μs = √(2 × 4) = √8 μB' : 'μs = √[n(n + 2)] = ? μB'));

      const rightSvg = `
        <rect x="298" y="42" width="208" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="402" y="60" text-anchor="middle" font-size="9.8" font-weight="900" fill="var(--fg)">Mômen Từ Spin Phân Tử B₂</text>
        <text x="402" y="82" text-anchor="middle" font-size="9.3" font-weight="850" fill="var(--fg)">Tổng electron B₂: 10 e (6 e hóa trị)</text>
        <text x="402" y="104" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">Còn 2 electron điền vào vùng 2p</text>
        <text x="402" y="126" text-anchor="middle" font-size="9.3" font-weight="850" fill="#7c3aed">Trộn lẫn 2s–2p: ${mixPct}%</text>
        <text x="402" y="148" text-anchor="middle" font-size="9.4" font-weight="900" fill="${inverted ? '#059669' : '#dc2626'}">Số e độc thân: n = ${unp}</text>
        <text x="402" y="170" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">Công thức: μs = √[n(n + 2)]</text>
        <rect x="312" y="182" width="180" height="38" rx="7" fill="var(--card)" stroke="${stage === 4 ? '#059669' : '#0284c7'}" stroke-width="1.4"/>
        <text x="402" y="205" text-anchor="middle" font-size="9.8" font-weight="900" fill="${stage === 4 ? '#059669' : '#0284c7'}">${muTxt}</text>
      `;

      const strips = [
        'Bước 0: Bỏ qua trộn 2s–2p (0%) sẽ xếp 2e vào σ₂p làm B₂ nghịch từ (trái thực tế!)',
        'Bước 1: Ở đầu chu kỳ 2, hiệu E(2p) − E(2s) nhỏ gây tương tác đẩy mạnh σ₂s–σ₂p',
        'Bước 2: Khi trộn mạnh (≥ 50%), mức σ₂p bị đẩy cao hơn cặp suy biến π₂p_x = π₂p_y',
        'Bước 3: Quy tắc Hund xếp 2e độc thân vào (π₂p_x)¹(π₂p_y)¹ ⇒ n = 2 ⇒ μs = √[2(2+2)]'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('B₂ có cấu hình (π₂p_x)¹(π₂p_y)¹ với n = 2 ⇒ Mômen từ spin μs = 2.83 μB')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Trộn lẫn 2s–2p & Từ tính MO phân tử B₂', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Hiệu ứng trộn lẫn s–p:</b> Kéo thanh trộn lẫn vượt <code>50%</code> để quan sát mức <code>σ₂p</code> vượt lên trên cặp suy biến <code>π₂p</code> làm xuất hiện <code>n = 2</code> spin độc thân.`
        : `<b>Kết luận nghiệm thu:</b> Đibo <code>B₂</code> thuận từ ở trạng thái cơ bản với <code>n = 2</code> và <b>μs = √8 ≈ 2.83 μB</b>.`;
    }

    ui.slider.addEventListener('input', () => {
      mixPct = parseInt(ui.slider.value, 10) || 0;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      mixPct = stageVals[stage];
      ui.slider.value = String(mixPct);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  // 308-3 Variant: Born-Haber thermodynamic energy staircase for MgO (3845 kJ/mol)
  function createBornHaberMgOLab(mountEl) {
    let stage = 0;
    let stepCur = 1;
    const ui = mountShell(mountEl, 'Quét bậc năng lượng Born–Haber', 1, 6, 1, stepCur, '');
    const stageVals = [1, 2, 4, 5, 6];

    function render() {
      ui.valEl.textContent = 'Bậc ' + stepCur + '/6';
      const mapH = (h) => clamp(206 - ((h + 750) / 4250) * 134, 68, 210);
      const yMgO = mapH(-602), yRef = mapH(0), ySub = mapH(148), yIon = mapH(2337);
      const yAtom = mapH(2586), yO1 = mapH(2445), yO2 = mapH(3243);

      const leftSvg = `
        <rect x="14" y="42" width="290" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="159" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Bậc Thang Enthalpy Chu Trình MgO (kJ/mol)</text>

        <line x1="28" y1="${yRef.toFixed(1)}" x2="96" y2="${yRef.toFixed(1)}" stroke="var(--fg)" stroke-width="2"/>
        <line x1="28" y1="${yMgO.toFixed(1)}" x2="112" y2="${yMgO.toFixed(1)}" stroke="#059669" stroke-width="2.4"/>
        <line x1="82" y1="${ySub.toFixed(1)}" x2="132" y2="${ySub.toFixed(1)}" stroke="#0284c7" stroke-width="2" opacity="${stepCur >= 1 ? '1' : '0.3'}"/>
        <line x1="118" y1="${yIon.toFixed(1)}" x2="174" y2="${yIon.toFixed(1)}" stroke="#0284c7" stroke-width="2" opacity="${stepCur >= 2 ? '1' : '0.3'}"/>
        <line x1="160" y1="${yAtom.toFixed(1)}" x2="212" y2="${yAtom.toFixed(1)}" stroke="#d97706" stroke-width="2" opacity="${stepCur >= 3 ? '1' : '0.3'}"/>
        <line x1="198" y1="${yO1.toFixed(1)}" x2="248" y2="${yO1.toFixed(1)}" stroke="#7c3aed" stroke-width="2" opacity="${stepCur >= 4 ? '1' : '0.3'}"/>
        <line x1="226" y1="${yO2.toFixed(1)}" x2="292" y2="${yO2.toFixed(1)}" stroke="#dc2626" stroke-width="2.5" opacity="${stepCur >= 5 ? '1' : '0.3'}"/>

        <line x1="46" y1="${yRef.toFixed(1)}" x2="46" y2="${(yMgO - 3).toFixed(1)}" stroke="#059669" stroke-width="1.5"/>
        <polygon points="46,${yMgO.toFixed(1)} 43.3,${(yMgO - 5).toFixed(1)} 48.7,${(yMgO - 5).toFixed(1)}" fill="#059669"/>
        <line x1="88" y1="${yRef.toFixed(1)}" x2="88" y2="${ySub.toFixed(1)}" stroke="#0284c7" stroke-width="1.4" opacity="${stepCur >= 1 ? '0.9' : '0.3'}"/>
        <line x1="125" y1="${ySub.toFixed(1)}" x2="125" y2="${(yIon + 3).toFixed(1)}" stroke="#0284c7" stroke-width="1.5" opacity="${stepCur >= 2 ? '0.9' : '0.3'}"/>
        <polygon points="125,${yIon.toFixed(1)} 122.4,${(yIon + 5).toFixed(1)} 127.6,${(yIon + 5).toFixed(1)}" fill="#0284c7" opacity="${stepCur >= 2 ? '0.9' : '0.3'}"/>
        <line x1="167" y1="${yIon.toFixed(1)}" x2="167" y2="${yAtom.toFixed(1)}" stroke="#d97706" stroke-width="1.4" opacity="${stepCur >= 3 ? '0.9' : '0.3'}"/>
        <line x1="205" y1="${yAtom.toFixed(1)}" x2="205" y2="${yO1.toFixed(1)}" stroke="#7c3aed" stroke-width="1.4" opacity="${stepCur >= 4 ? '0.9' : '0.3'}"/>
        <line x1="238" y1="${yO1.toFixed(1)}" x2="238" y2="${(yO2 + 3).toFixed(1)}" stroke="#dc2626" stroke-width="2.0" opacity="${stepCur >= 5 ? '1' : '0.25'}"/>
        <polygon points="238,${yO2.toFixed(1)} 235.3,${(yO2 + 5).toFixed(1)} 240.7,${(yO2 + 5).toFixed(1)}" fill="#dc2626" opacity="${stepCur >= 5 ? '1' : '0.25'}"/>
        ${stepCur >= 6 || stage >= 3 ? `<line x1="274" y1="${yMgO.toFixed(1)}" x2="274" y2="${yO2.toFixed(1)}" stroke="#059669" stroke-width="2.6" stroke-dasharray="4,2"/>` : ''}

        <text x="150" y="78" text-anchor="middle" font-size="9.1" font-weight="900" fill="#dc2626">${stepCur >= 5 ? 'Đỉnh Mg²⁺(k) + O²⁻(k): +3243 kJ' : 'Đang leo bậc nguyên tử hóa &amp; ion hóa'}</text>
        <text x="148" y="102" text-anchor="middle" font-size="9.0" font-weight="850" fill="#dc2626">${stepCur >= 5 ? 'Bẫy O⁻ + e → O²⁻: +798 (THU NHIỆT!)' : 'Chú ý dấu của ΔegH₁ và ΔegH₂'}</text>
        <text x="98" y="176" font-size="9.0" font-weight="800" fill="var(--fg)">0: Mg(r) + ½O₂(k)</text>
        <text x="98" y="218" font-size="9.1" font-weight="900" fill="#059669">−602: MgO(r) bền</text>
      `;

      const ulTxt = stage === 4 ? 'UL = 3845 kJ/mol' : (stage === 3 ? 'UL = 3243 − (−602) kJ/mol' : 'UL(phân ly mạng) = ? kJ/mol');
      const rightSvg = `
        <rect x="314" y="42" width="192" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="410" y="60" text-anchor="middle" font-size="9.7" font-weight="900" fill="var(--fg)">Sổ Cái Kiểm Toán Born–Haber</text>
        <text x="410" y="80" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">• ΔsubH°(Mg) = +148 kJ/mol</text>
        <text x="410" y="98" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">• I₁ + I₂ = +738 + 1451 = +2189</text>
        <text x="410" y="116" text-anchor="middle" font-size="9.1" font-weight="850" fill="#d97706">• ½ D(O=O) = 498 ÷ 2 = +249</text>
        <text x="410" y="134" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">• ΔegH₁(O → O⁻) = −141 (tỏa)</text>
        <text x="410" y="152" text-anchor="middle" font-size="9.1" font-weight="900" fill="#dc2626">• ΔegH₂(O⁻ → O²⁻) = +798 (thu!)</text>
        <text x="410" y="172" text-anchor="middle" font-size="9.2" font-weight="850" fill="#059669">• ΔfH°(MgO, r) = −602 kJ/mol</text>
        <rect x="326" y="184" width="168" height="36" rx="7" fill="var(--card)" stroke="${stage === 4 ? '#059669' : '#0284c7'}" stroke-width="1.4"/>
        <text x="410" y="206" text-anchor="middle" font-size="9.6" font-weight="900" fill="${stage === 4 ? '#059669' : '#0284c7'}">${ulTxt}</text>
      `;

      const strips = [
        'Bước 0: Mốc đơn chất Mg(r) + ½O₂(k) = 0 và đáy tinh thể MgO(r) ở −602 kJ/mol',
        'Bước 1: Chú ý hệ số ½ cho oxy: nguyên tử hóa 1 mol O(k) cần ½ × 498 = +249 kJ/mol',
        'Bước 2: Đẩy thêm 1e vào O⁻ chịu lực đẩy Coulomb nên ΔegH₂ = +798 kJ/mol (thu nhiệt!)',
        'Bước 3: Đỉnh khí ion Mg²⁺(k) + O²⁻(k) đạt +3243 kJ/mol ⇒ UL = +3243 − (−602)'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('Đỉnh khí ion +3243 − đáy MgO (−602) ⇒ Năng lượng mạng lưới UL = 3845 kJ/mol')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Chu trình nhiệt Born–Haber mạng lưới MgO', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Định luật Hess chu trình tinh thể:</b> Cẩn thận hai bẫy dấu kinh điển: <code>½D(O=O) = +249 kJ/mol</code> và quá trình gắn electron thứ hai <code>O⁻ → O²⁻</code> thu nhiệt mạnh <code>+798 kJ/mol</code>.`
        : `<b>Kết luận nghiệm thu:</b> Năng lượng phân ly mạng lưới tinh thể của <code>MgO</code> là <b>UL = 3845 kJ/mol</b>.`;
    }

    ui.slider.addEventListener('input', () => {
      stepCur = parseInt(ui.slider.value, 10) || 1;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      stepCur = stageVals[stage];
      ui.slider.value = String(stepCur);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  // 308-4 Variant: Cambridge C3L6 Born-Haber disproportionation 2 MgCl(s) to Mg(s) + MgCl2(s) (-392 kJ/mol)
  function createMgClParadoxLab(mountEl) {
    let stage = 0;
    let stepCur = 0;
    const ui = mountShell(mountEl, 'Bước giải mã nghịch lý MgCl(r)', 0, 4, 1, stepCur, '');
    const stageVals = [0, 1, 2, 3, 4];

    function render() {
      ui.valEl.textContent = 'Mức ' + stepCur + '/4';
      const showParadox = Math.max(stage, stepCur) >= 1;
      const showCompare = Math.max(stage, stepCur) >= 2;

      const leftSvg = `
        <rect x="14" y="42" width="234" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="131" y="60" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Chu Trình Tạo Muối Giả Định MgCl(r)</text>
        <text x="131" y="82" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">• Thăng hoa Mg: +148 kJ/mol</text>
        <text x="131" y="102" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">• Ion hóa I₁(Mg): +738 kJ/mol</text>
        <text x="131" y="122" text-anchor="middle" font-size="9.1" font-weight="800" fill="#d97706">• Nguyên tử hóa ½Cl₂: +121 kJ/mol</text>
        <text x="131" y="142" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">• Gắn e vào Cl(k): −349 kJ/mol</text>
        <text x="131" y="162" text-anchor="middle" font-size="9.1" font-weight="850" fill="#059669">• Tạo mạng MgCl(r): −783 kJ/mol</text>
        <rect x="28" y="176" width="206" height="44" rx="7" fill="var(--card)" stroke="#0284c7" stroke-width="1.3"/>
        <text x="131" y="194" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0284c7">${showParadox ? 'ΔfH°(MgCl, r) = −125 kJ/mol < 0!' : 'Cộng 5 số hạng để tìm ΔfH°(MgCl)'}</text>
        <text x="131" y="213" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">${showParadox ? 'Nghịch lý: Bền hơn Mg + ½Cl₂!' : 'Liệu ΔfH°(MgCl) dương hay âm?'}</text>
      `;

      const drTxt = stage === 4
        ? 'ΔrH° = −392 kJ/mol'
        : (stage === 3 ? 'ΔrH° = −642 − 2×(−125) kJ/mol' : 'ΔrH°(tự oxi hóa–khử) = ?');

      const rightSvg = `
        <rect x="258" y="42" width="248" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="382" y="60" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Thác Nhiệt Động Tự Phân Hủy 2 MgCl(r)</text>
        <line x1="270" y1="175" x2="270" y2="75" stroke="var(--muted)" stroke-width="1.2"/>
        <polygon points="270,70 267.4,75.5 272.6,75.5" fill="var(--muted)"/>
        <line x1="278" y1="84" x2="366" y2="84" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="3,2"/>
        <circle cx="278" cy="84" r="2.6" fill="var(--muted)"/>
        <text x="434" y="87" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">0: 2Mg + Cl₂</text>

        <line x1="302" y1="84" x2="302" y2="108" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="2,2"/>
        <polygon points="302,112 299.4,107 304.6,107" fill="#0284c7"/>
        <line x1="362" y1="84" x2="362" y2="164" stroke="#059669" stroke-width="1.4" stroke-dasharray="3,2"/>
        <polygon points="362,168 359.4,163 364.6,163" fill="#059669"/>

        <line x1="278" y1="112" x2="386" y2="112" stroke="#0284c7" stroke-width="2.4"/>
        <circle cx="278" cy="112" r="2.8" fill="#0284c7"/>
        <text x="444" y="115" text-anchor="middle" font-size="9.1" font-weight="900" fill="#0284c7">${showCompare ? '2MgCl: −250 kJ' : '2 MgCl(r)'}</text>

        <line x1="332" y1="116" x2="332" y2="162" stroke="#dc2626" stroke-width="2.6"/>
        <polyline points="327,156 332,164 337,156" fill="none" stroke="#dc2626" stroke-width="2.4"/>

        <line x1="278" y1="168" x2="386" y2="168" stroke="#059669" stroke-width="2.6"/>
        <circle cx="278" cy="168" r="2.8" fill="#059669"/>
        <text x="444" y="171" text-anchor="middle" font-size="9.1" font-weight="900" fill="#059669">${showCompare ? 'Mg + MgCl₂: −642' : 'Mg + MgCl₂(r)'}</text>

        <rect x="272" y="182" width="220" height="38" rx="7" fill="var(--card)" stroke="${stage === 4 ? '#059669' : '#dc2626'}" stroke-width="1.4"/>
        <text x="382" y="205" text-anchor="middle" font-size="9.8" font-weight="900" fill="${stage === 4 ? '#059669' : '#dc2626'}">${drTxt}</text>
      `;

      const strips = [
        'Bước 0: Kiểm tra vì sao MgCl(r) không bền dù năng lượng ion hóa I₁(Mg) khá thấp',
        'Bước 1: Bất ngờ 1: ΔfH°(MgCl, r) = 148 + 738 + 121 − 349 − 783 = −125 kJ/mol (< 0!)',
        'Bước 2: Nhưng 2 mol MgCl(r) (−250 kJ) cao hơn hẳn hố thế Mg(r) + MgCl₂(r) (−642 kJ)!',
        'Bước 3: Định luật Hess cho 2MgCl(r) → Mg(r) + MgCl₂(r): ΔrH° = −642 − 2 × (−125)'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('Phản ứng 2MgCl(r) → Mg(r) + MgCl₂(r) tỏa nhiệt dữ dội: ΔrH° = −392 kJ/mol')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Nghịch lý nhiệt động tự phân hủy MgCl(r)', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Bài toán kinh điển Cambridge C3L6:</b> Một chất có <code>ΔfH° &lt; 0</code> vẫn tự hủy hoàn toàn nếu tồn tại kênh tự oxi hóa – khử dẫn xuống trạng thái mạng lưới ion hóa trị hai bền hơn nhiều.`
        : `<b>Kết luận nghiệm thu:</b> Biến thiên enthalpy chuẩn của phản ứng tự phân hủy <code>2MgCl(r) → Mg(r) + MgCl₂(r)</code> là <b>−392 kJ/mol</b>.`;
    }

    ui.slider.addEventListener('input', () => {
      stepCur = parseInt(ui.slider.value, 10) || 0;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      stepCur = stageVals[stage];
      ui.slider.value = String(stepCur);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  /* ========================================================================
     ENGINE 407: ĐÓNG VÒNG DIELS–ALDER [4+2], ROBINSON & TỔNG HỢP HỘI TỤ
     ======================================================================== */

  // 407-1 Primary: Diels-Alder Endo vs Exo kinetic energy profile (ddG‡ = 5.48 kJ/mol at 300 K, 90.0%)
  function createDielsAlderEndoLab(mountEl) {
    let stage = 0;
    let ddg = 2.48;
    const ui = mountShell(mountEl, 'Chênh lệch rào hoạt hóa ΔΔG‡', 0.00, 8.00, 0.04, ddg, 'kJ/mol');
    const stageVals = [2.48, 3.60, 4.48, 6.40, 5.48];

    function render() {
      ui.valEl.textContent = ddg.toFixed(2) + ' kJ/mol';
      const rt = 0.008314 * 300; // 2.4942 kJ/mol
      const ratio = Math.exp(ddg / rt);
      const pctEndo = (ratio / (ratio + 1)) * 100;
      const hit = Math.abs(ddg - 5.48) < 0.05;

      // Reaction profile curves
      const exoPts = [], endoPts = [];
      const yPeakExo = 96;
      const yPeakEndo = clamp(96 + ddg * 5.8, 96, 146);
      for (let i = 0; i <= 48; i++) {
        const u = i / 48;
        const x = 34 + u * 238;
        const base = 174 + u * 14;
        const bumpExo = (base - yPeakExo) * Math.exp(-Math.pow((u - 0.48) / 0.20, 2));
        const bumpEndo = (base - yPeakEndo) * Math.exp(-Math.pow((u - 0.48) / 0.20, 2));
        exoPts.push(`${x.toFixed(1)},${(base - bumpExo).toFixed(1)}`);
        endoPts.push(`${x.toFixed(1)},${(base - bumpEndo).toFixed(1)}`);
      }

      const leftSvg = `
        <rect x="14" y="42" width="274" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="151" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Giản Đồ Năng Lượng Tự Do Diels–Alder (300 K)</text>
        <text x="151" y="76" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--muted)">Đỏ đứt: TS(exo) • Xanh liền: TS(endo) thấp hơn</text>
        <line x1="30" y1="196" x2="30" y2="88" stroke="var(--fg)" stroke-width="1.3"/>
        <polygon points="30,83 27.3,88.5 32.7,88.5" fill="var(--fg)"/>
        <line x1="30" y1="196" x2="274" y2="196" stroke="var(--fg)" stroke-width="1.3"/>
        <polygon points="278,196 272.5,193.3 272.5,198.7" fill="var(--fg)"/>
        <polyline points="${exoPts.join(' ')}" fill="none" stroke="#dc2626" stroke-width="2.0" stroke-dasharray="4,3"/>
        <polyline points="${endoPts.join(' ')}" fill="none" stroke="#059669" stroke-width="2.5"/>
        <line x1="148" y1="${yPeakExo.toFixed(1)}" x2="148" y2="${yPeakEndo.toFixed(1)}" stroke="#7c3aed" stroke-width="2.2"/>
        <circle cx="148" cy="${yPeakExo.toFixed(1)}" r="3.5" fill="#dc2626"/>
        <circle cx="148" cy="${yPeakEndo.toFixed(1)}" r="3.8" fill="#059669"/>
        <text x="151" y="216" text-anchor="middle" font-size="9.2" font-weight="850" fill="#7c3aed">ΔΔG‡ = ${ddg.toFixed(2)} kJ/mol • RT = 2.494 kJ/mol</text>
      `;

      const wEndo = Math.round(172 * (pctEndo / 100));
      const rightSvg = `
        <rect x="298" y="42" width="208" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="402" y="57" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Xen Phủ Quỹ Đạo 2p Thứ Cấp Endo</text>
        <!-- Primary sigma-forming dashed interactions (C1...C_alpha & C4...C_alpha') -->
        <line x1="346" y1="93" x2="356" y2="118" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="2.5,2"/>
        <line x1="458" y1="93" x2="448" y2="118" stroke="#e11d48" stroke-width="1.3" stroke-dasharray="2.5,2"/>
        <!-- Secondary endo 2p-2p orbital overlap connectors (C2...C=O(+) & C3...C=O(-)) -->
        <line x1="380" y1="74" x2="380" y2="103" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="2,1.5"/>
        <line x1="424" y1="74" x2="424" y2="103" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="2,1.5"/>
        <!-- Upper Deck: s-cis Diene C1=C2-C3=C4 backbone -->
        <polyline points="346,92 380,73 424,73 458,92" fill="none" stroke="var(--fg)" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Lower Deck: Dienophile C_alpha=C_alpha' with endo tucked C=O groups -->
        <line x1="356" y1="119" x2="448" y2="119" stroke="#059669" stroke-width="2.4"/>
        <line x1="356" y1="119" x2="380" y2="103" stroke="var(--fg)" stroke-width="1.7"/>
        <line x1="380" y1="103" x2="394" y2="101" stroke="#dc2626" stroke-width="2.0"/>
        <line x1="448" y1="119" x2="424" y2="103" stroke="var(--fg)" stroke-width="1.7"/>
        <line x1="424" y1="103" x2="410" y2="101" stroke="#dc2626" stroke-width="2.0"/>
        <circle cx="395" cy="101" r="2.5" fill="#dc2626"/>
        <circle cx="409" cy="101" r="2.5" fill="#dc2626"/>
        <!-- Phase-shaded 2p orbital lobes: (+) sky-blue #0284c7, (-) rose #e11d48 -->
        <!-- Primary C1(+)/C_alpha(+) & C4(-)/C_alpha'(-) lobes -->
        <ellipse cx="348" cy="99" rx="3.8" ry="5.5" fill="rgba(2,132,199,0.34)" stroke="#0284c7" stroke-width="1.1"/>
        <ellipse cx="354" cy="112" rx="3.8" ry="5.5" fill="rgba(2,132,199,0.34)" stroke="#0284c7" stroke-width="1.1"/>
        <ellipse cx="456" cy="99" rx="3.8" ry="5.5" fill="rgba(225,29,72,0.32)" stroke="#e11d48" stroke-width="1.1"/>
        <ellipse cx="450" cy="112" rx="3.8" ry="5.5" fill="rgba(225,29,72,0.32)" stroke="#e11d48" stroke-width="1.1"/>
        <!-- Secondary C2(+)...C=O(+) constructive blue-blue overlap -->
        <ellipse cx="380" cy="67" rx="3.4" ry="4.5" fill="rgba(225,29,72,0.24)" stroke="#e11d48" stroke-width="1.0"/>
        <ellipse cx="380" cy="80" rx="4.4" ry="6.4" fill="rgba(2,132,199,0.42)" stroke="#0284c7" stroke-width="1.2"/>
        <ellipse cx="380" cy="95" rx="4.4" ry="6.4" fill="rgba(2,132,199,0.42)" stroke="#0284c7" stroke-width="1.2"/>
        <!-- Secondary C3(-)...C=O(-) constructive rose-rose overlap -->
        <ellipse cx="424" cy="67" rx="3.4" ry="4.5" fill="rgba(2,132,199,0.24)" stroke="#0284c7" stroke-width="1.0"/>
        <ellipse cx="424" cy="80" rx="4.4" ry="6.4" fill="rgba(225,29,72,0.40)" stroke="#e11d48" stroke-width="1.2"/>
        <ellipse cx="424" cy="95" rx="4.4" ry="6.4" fill="rgba(225,29,72,0.40)" stroke="#e11d48" stroke-width="1.2"/>
        <text x="307" y="79" font-size="9.0" font-weight="850" fill="var(--fg)">C2–C3</text>
        <text x="307" y="106" font-size="9.0" font-weight="850" fill="#dc2626">C=O</text>
        <text x="497" y="88" text-anchor="end" font-size="9.0" font-weight="900" fill="#0284c7">(+/+)</text>
        <text x="497" y="107" text-anchor="end" font-size="9.0" font-weight="900" fill="#e11d48">(−/−)</text>
        <text x="402" y="139" text-anchor="middle" font-size="9.0" font-weight="850" fill="#7c3aed">Xen phủ 2p thứ cấp C2,C3 ⋯ C=O</text>
        <text x="402" y="158" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0284c7">k(endo) / k(exo) = ${ratio.toFixed(2)} : 1</text>
        <rect x="316" y="168" width="172" height="14" rx="5" fill="#dc2626" opacity="0.78"/>
        <rect x="316" y="168" width="${wEndo}" height="14" rx="5" fill="#059669"/>
        <text x="402" y="200" text-anchor="middle" font-size="9.6" font-weight="900" fill="${hit ? '#059669' : 'var(--fg)'}">${stage === 4 ? 'Hỗn hợp động học: Endo = 90.0%' : 'Endo = ' + pctEndo.toFixed(1) + '% | Exo = ' + (100 - pctEndo).toFixed(1) + '%'}</text>
        <text x="402" y="220" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">${stage >= 1 ? 'Eyring: k(endo)/k(exo) = exp(ΔΔG‡ ÷ RT)' : 'Trượt ΔΔG‡ khảo sát chọn lọc động học'}</text>
      `;

      const strips = [
        'Bước 0: Kéo ΔΔG‡ quan sát sự hạ thấp đỉnh TS(endo) nhờ tương tác quỹ đạo thứ cấp',
        'Bước 1: Đổi sang hệ SI ở T = 300 K: RT = 8.314 × 300 = 2494.2 J/mol = 2.4942 kJ/mol',
        'Bước 2: Theo phương trình Eyring, tỉ số tốc độ k(endo)/k(exo) = exp(ΔΔG‡ ÷ RT)',
        'Bước 3: Thay ΔΔG‡ = 5480 J/mol được số mũ 2.1971 ⇒ k(endo)/k(exo) = 9.00 : 1'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('k(endo) : k(exo) = 9.00 : 1 ⇒ Phần trăm sản phẩm Endo đạt 90.0%')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Động học Diels–Alder Endo/Exo ở 300 K', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Kiểm soát động học Pericyclic:</b> Ở <code>ΔΔG‡ = ${ddg.toFixed(2)} kJ/mol</code> (<code>300 K</code>), hướng <i>endo</i> nhanh gấp <code>${ratio.toFixed(2)}</code> lần hướng <i>exo</i>.`
        : `<b>Kết luận nghiệm thu:</b> Khi <code>ΔΔG‡ = 5.48 kJ/mol</code> ở <code>300 K</code>, sản phẩm <i>endo</i> chiếm đúng <b>90.0%</b> số mol.`;
    }

    ui.slider.addEventListener('input', () => {
      ddg = parseFloat(ui.slider.value);
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      ddg = stageVals[stage];
      ui.slider.value = String(ddg);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  // 407-2 Variant: Concerted syn Diels-Alder stereochemistry of (2E,4E)-hexa-2,4-diene + fumaronitrile (2)
  // Strict Stage-0 Firewall: zero ASCII '2' in rendered Stage-0 text!
  function createSynDielsAlderStereoLab(mountEl) {
    let stage = 0;
    let phi = 35;
    const ui = mountShell(mountEl, 'Góc nghiêng quan sát lập thể φ', -45, 45, 5, phi, '°');
    const stageVals = [35, 15, -20, 25, 30];

    function render() {
      ui.valEl.textContent = phi + ' °';
      const skew = Math.round(phi * 0.24);
      const cx = 128, cy = 138;

      const leftSub1 = stage === 0
        ? 'Đien (E,E) s-cis + Fumaronitril trans'
        : 'Hai nhóm CH₃ cùng phía (cis) • Hai CN ngược phía';
      const leftSub2 = stage === 0
        ? 'Góc nhìn φ = ' + phi + '° • Bốn tâm bất đối mới'
        : 'Bốn tâm lập thể mới C3, C4, C5, C6 trên vòng';

      const leftSvg = `
        <rect x="14" y="42" width="238" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="133" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Đóng Vòng Đồng Bộ Syn Xiclohexen</text>
        <polygon points="${cx - 42},${cy - 17} ${cx - 5 + skew},${cy - 31} ${cx + 38 + skew},${cy - 16} ${cx + 38 - skew},${cy + 17} ${cx - 5 - skew},${cy + 31} ${cx - 42},${cy + 16}" fill="rgba(2,132,199,0.08)" stroke="var(--fg)" stroke-width="2.1"/>
        <line x1="${cx - 36}" y1="${cy - 12}" x2="${cx - 36}" y2="${cy + 12}" stroke="#0284c7" stroke-width="2.4"/>
        <line x1="${cx - 58}" y1="${cy}" x2="${cx + 52}" y2="${cy}" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="3,2.5"/>
        <circle cx="${cx - 5 + skew}" cy="${cy - 31}" r="2.6" fill="#059669"/>
        <circle cx="${cx - 5 - skew}" cy="${cy + 31}" r="2.6" fill="#059669"/>
        <circle cx="${cx + 38 + skew}" cy="${cy - 16}" r="2.6" fill="#dc2626"/>
        <circle cx="${cx + 38 - skew}" cy="${cy + 17}" r="2.6" fill="#7c3aed"/>

        <polygon points="${cx - 5 + skew},${cy - 31} ${cx - 11 + skew},${cy - 48} ${cx + 1 + skew},${cy - 48}" fill="#059669"/>
        <text x="${cx - 5 + skew}" y="${cy - 52}" text-anchor="middle" font-size="9.1" font-weight="900" fill="#059669">Me(▲)</text>

        <polygon points="${cx - 5 - skew},${cy + 31} ${cx - 11 - skew},${cy + 46} ${cx + 1 - skew},${cy + 46}" fill="#059669"/>
        <text x="${cx - 5 - skew}" y="${cy + 56}" text-anchor="middle" font-size="9.1" font-weight="900" fill="#059669">Me(▲)</text>

        <polygon points="${cx + 38 + skew},${cy - 16} ${cx + 60 + skew},${cy - 24} ${cx + 60 + skew},${cy - 14}" fill="#dc2626"/>
        <text x="${cx + 68 + skew}" y="${cy - 17}" text-anchor="middle" font-size="9.1" font-weight="900" fill="#dc2626">CN</text>

        ${drawHashedWedge(cx + 38 - skew, cy + 17, cx + 60 - skew, cy + 24, 7.5, '#7c3aed', 5)}
        <text x="${cx + 69 - skew}" y="${cy + 28}" text-anchor="middle" font-size="9.1" font-weight="900" fill="#7c3aed">CN</text>

        <text x="133" y="218" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--muted)">${stage === 0 ? leftSub1 : leftSub2}</text>
      `;

      let rightRows;
      if (stage === 0) {
        rightRows = [
          { y: 82, col: 'var(--fg)', txt: '• Tiếp cận mặt trên tạo cấu hình A' },
          { y: 104, col: '#0284c7', txt: '• Tiếp cận mặt dưới tạo ảnh gương B' },
          { y: 126, col: '#dc2626', txt: '• Nhóm CN dạng trans phá mặt gương σ' },
          { y: 148, col: '#7c3aed', txt: '• Phép quay trục đối xứng của fumaronitril:' },
          { y: 170, col: 'var(--muted)', txt: 'Biến hướng endo trùng khít hướng exo!' },
          { y: 192, col: '#059669', txt: '• Xoay góc φ để kiểm tra tính bất đối' },
          { y: 214, col: '#d97706', txt: 'Chuyển bước để chốt số đồng phân lập thể!' }
        ];
      } else {
        rightRows = [
          { y: 82, col: '#059669', txt: '• (2E,4E) out–out khóa cis-(3-Me, 6-Me)' },
          { y: 104, col: '#dc2626', txt: '• Fumaronitril khóa trans-(4-CN, 5-CN)' },
          { y: 126, col: '#7c3aed', txt: stage >= 2 ? '• Vòng chỉ có trục C₂, KHÔNG có mặt σ!' : '• Đang kiểm tra mặt phẳng đối xứng gương σ' },
          { y: 148, col: '#0284c7', txt: stage >= 3 ? '• (3R,4R,5R,6S) ≠ ảnh gương (3S,4S,5S,6R)' : '• So sánh tấn công mặt trên vs mặt dưới' },
          { y: 170, col: 'var(--muted)', txt: stage >= 3 ? '• Đảo endo/exo trùng nhau do đối xứng C₂' : '• Kiểm tra xem endo/exo có khác nhau không' },
          { y: 194, col: stage === 4 ? '#059669' : '#d97706', txt: stage === 4 ? '⇒ Tạo đúng 1 cặp đối quang raxemic (±)' : '• Loại trừ bẫy meso và bẫy nhân đôi endo/exo' },
          { y: 216, col: stage === 4 ? '#059669' : '#0284c7', txt: stage === 4 ? 'Tổng số sản phẩm = 2 đồng phân lập thể' : 'Đang tổng hợp số lượng đồng phân...' }
        ];
      }

      const rightSvg = `
        <rect x="262" y="42" width="244" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="384" y="60" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Phép Thử Đối Xứng Gương &amp; Đếm Đồng Phân</text>
        ${rightRows.map(r => `<text x="384" y="${r.y}" text-anchor="middle" font-size="9.1" font-weight="850" fill="${r.col}">${r.txt}</text>`).join('')}
      `;

      const strips = [
        'Bước 0: Khảo sát cộng đồng bộ syn của fumaronitril trans vào hệ đien (E,E) s-cis',
        'Bước 1: Hai nhóm metyl out–out trên (2E,4E)-hexa-2,4-đien luôn ở cùng phía (cis-3,6)',
        'Bước 2: Hai nhóm –CN trans ở C4, C5 phá mặt gương σ làm phân tử có tính thủ tính',
        'Bước 3: Do fumaronitril đối xứng C₂, endo trùng exo ⇒ chỉ tạo 1 cặp đối quang'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('Cặp đối quang (3R,4R,5R,6S) & (3S,4S,5S,6R) ⇒ Tạo đúng 2 đồng phân lập thể')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Lập thể đóng vòng Diels–Alder đồng bộ Syn', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Đối xứng quỹ đạo Woodward–Hoffmann:</b> Phản ứng đóng vòng diễn ra đồng bộ <i>syn</i> giữ nguyên cấu hình tương đối của cả đien và đienophin.`
        : `<b>Kết luận nghiệm thu:</b> Phản ứng chỉ tạo ra <b>2</b> đồng phân lập thể (một cặp đối quang raxemic, không có đồng phân <i>meso</i>).`;
    }

    ui.slider.addEventListener('input', () => {
      phi = parseInt(ui.slider.value, 10) || 0;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      phi = stageVals[stage];
      ui.slider.value = String(phi);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  // 407-3 Variant: Two-step L-proline Robinson annulation to Wieland-Miescher ketone (24.2 g)
  function createRobinsonWMLab(mountEl) {
    let stage = 0;
    let stepCur = 0;
    const ui = mountShell(mountEl, 'Giai đoạn tổng hợp Robinson', 0, 4, 1, stepCur, '');
    const stageVals = [0, 1, 2, 3, 4];

    function render() {
      ui.valEl.textContent = 'Bước ' + stepCur + '/4';
      const lv = Math.max(stage, stepCur);

      const card1 = `
        <rect x="14" y="42" width="152" height="192" rx="10" fill="var(--card-alt)" stroke="#0284c7" stroke-width="1.3"/>
        <text x="90" y="58" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0284c7">Nguyên Liệu Đion</text>
        <polygon points="90,78 112,91 112,117 90,130 68,117 68,91" fill="rgba(2,132,199,0.10)" stroke="var(--fg)" stroke-width="1.8"/>
        <line x1="112" y1="91" x2="128" y2="83" stroke="#dc2626" stroke-width="2.1"/>
        <line x1="68" y1="91" x2="52" y2="83" stroke="#dc2626" stroke-width="2.1"/>
        <line x1="90" y1="78" x2="90" y2="65" stroke="#059669" stroke-width="2.2"/>
        <text x="90" y="152" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">C₇H₁₀O₂ (M = 126.0)</text>
        <text x="90" y="172" text-anchor="middle" font-size="9.1" font-weight="800" fill="var(--fg)">m₀ = 25.20 g (+ MVK dư)</text>
        <text x="90" y="192" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">2-metyl-1,3-đion</text>
        <text x="90" y="214" text-anchor="middle" font-size="9.4" font-weight="900" fill="#0284c7">${lv >= 1 ? 'n₀ = 0.200 mol' : 'n₀ = 25.20 ÷ 126 = ?'}</text>
      `;

      const card2 = `
        <rect x="184" y="42" width="152" height="192" rx="10" fill="var(--card-alt)" stroke="#d97706" stroke-width="1.3"/>
        <text x="260" y="58" text-anchor="middle" font-size="9.5" font-weight="900" fill="#d97706">1. Cộng Michael</text>
        <polygon points="248,82 270,95 270,121 248,134 226,121 226,95" fill="rgba(245,158,11,0.10)" stroke="var(--fg)" stroke-width="1.8"/>
        <polyline points="248,82 268,70 288,80 304,70" fill="none" stroke="#d97706" stroke-width="2.1"/>
        <text x="260" y="152" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">Triketon 1,5-đixeton</text>
        <text x="260" y="172" text-anchor="middle" font-size="9.1" font-weight="850" fill="#d97706">Hiệu suất h₁ = 85.0%</text>
        <text x="260" y="192" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">Gắn mạch 3-oxobutyl</text>
        <text x="260" y="214" text-anchor="middle" font-size="9.4" font-weight="900" fill="#d97706">${lv >= 2 ? 'n₁ = 0.170 mol' : 'n₁ = n₀ × 0.85 = ?'}</text>
      `;

      const card3 = `
        <rect x="354" y="42" width="152" height="192" rx="10" fill="var(--card-alt)" stroke="#059669" stroke-width="1.4"/>
        <text x="430" y="58" text-anchor="middle" font-size="9.5" font-weight="900" fill="#059669">2. Aldol L-Proline</text>
        <polygon points="416,82 436,94 436,120 416,132 396,120 396,94" fill="rgba(16,185,129,0.12)" stroke="var(--fg)" stroke-width="1.8"/>
        <polygon points="436,94 456,82 476,94 476,120 456,132 436,120" fill="rgba(16,185,129,0.18)" stroke="#059669" stroke-width="1.9"/>
        <line x1="454" y1="127" x2="471" y2="117" stroke="#059669" stroke-width="1.8"/>
        <polygon points="436,94 432,74 440,74" fill="#dc2626"/>
        <text x="430" y="152" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">C₁₁H₁₄O₂ (M = 178.0)</text>
        <text x="430" y="172" text-anchor="middle" font-size="9.1" font-weight="850" fill="#7c3aed">Hiệu suất h₂ = 80.0%</text>
        <text x="430" y="192" text-anchor="middle" font-size="9.1" font-weight="800" fill="#0284c7">${lv >= 3 ? 'n₂ = 0.136 mol' : 'Tách H₂O tạo enon'}</text>
        <text x="430" y="214" text-anchor="middle" font-size="9.8" font-weight="900" fill="#059669">${stage === 4 ? 'm = 24.2 g' : 'm(Wieland) = ? g'}</text>
      `;

      const arrows = `
        <line x1="168" y1="134" x2="181" y2="134" stroke="var(--fg)" stroke-width="2"/>
        <polyline points="177,130 182,134 177,138" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
        <line x1="338" y1="134" x2="351" y2="134" stroke="var(--fg)" stroke-width="2"/>
        <polyline points="347,130 352,134 347,138" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
      `;

      const strips = [
        'Bước 0: Tổng hợp bất đối xứng xeton hai vòng Wieland–Miescher xúc tác L-proline',
        'Bước 1: Đổi chất đầu: n₀ = 25.20 ÷ 126.0 = 0.200 mol 2-metyl-1,3-đion (MVK dư)',
        'Bước 2: Cộng Michael (h₁ = 85.0%) thu được n₁ = 0.200 × 0.85 = 0.170 mol triketon',
        'Bước 3: Đóng vòng aldol tách H₂O (h₂ = 80.0%) cho n₂ = 0.136 mol C₁₁H₁₄O₂ (M = 178)'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('n = 0.200 × 0.85 × 0.80 = 0.136 mol ⇒ Khối lượng xeton Wieland–Miescher = 24.2 g')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Chuỗi Robinson tổng hợp Wieland–Miescher', 'Bước ' + stage + '/4')}
        ${card1}
        ${card2}
        ${card3}
        ${arrows}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Đóng vòng Robinson (Hajos–Parrish–Eder–Sauer–Wiechert):</b> Gồm cộng hợp Michael tạo 1,5-đixeton nối tiếp ngưng tụ aldol nội phân tử tách <code>1 H₂O</code> tạo khung xiclohexenon hai vòng.`
        : `<b>Kết luận nghiệm thu:</b> Khối lượng xeton <i>Wieland–Miescher</i> tinh chế được là <b>24.2 g</b> (<code>24.208 g</code>).`;
    }

    ui.slider.addEventListener('input', () => {
      stepCur = parseInt(ui.slider.value, 10) || 0;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      stepCur = stageVals[stage];
      ui.slider.value = String(stepCur);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  // 407-4 Variant: Convergent tree vs 6-step linear synthesis yield comparator (40.96%)
  function createConvergentSynthLab(mountEl) {
    let stage = 0;
    let hStep = 65;
    const ui = mountShell(mountEl, 'Hiệu suất mỗi bước đơn lẻ h', 50, 95, 5, hStep, '%');
    const stageVals = [65, 75, 80, 85, 80];

    function render() {
      ui.valEl.textContent = hStep + ' %';
      const f = hStep / 100;
      const linPct = Math.pow(f, 6) * 100;
      const convPct = Math.pow(f, 4) * 100;
      const fragMol = Math.pow(f, 3);

      // Linear 7 nodes
      const linNodes = [0, 1, 2, 3, 4, 5, 6].map(k => {
        const x = 36 + k * 41;
        const op = clamp(Math.pow(f, k), 0.22, 1).toFixed(2);
        return `
          ${k < 6 ? `<line x1="${x + 8}" y1="98" x2="${x + 33}" y2="98" stroke="#d97706" stroke-width="1.8"/>` : ''}
          <circle cx="${x}" cy="98" r="8" fill="#d97706" fill-opacity="${op}" stroke="var(--fg)" stroke-width="1"/>
        `;
      }).join('');

      // Convergent binary tree nodes
      const convSvg = `
        <line x1="48" y1="150" x2="188" y2="150" stroke="#0284c7" stroke-width="1.8"/>
        <line x1="48" y1="184" x2="188" y2="184" stroke="#0284c7" stroke-width="1.8"/>
        <line x1="196" y1="150" x2="262" y2="167" stroke="#059669" stroke-width="2.2"/>
        <line x1="196" y1="184" x2="262" y2="167" stroke="#059669" stroke-width="2.2"/>
        ${[0, 1, 2, 3].map(k => `<circle cx="${44 + k * 49}" cy="150" r="7.5" fill="${k === 3 ? '#0284c7' : '#38bdf8'}" stroke="var(--fg)" stroke-width="1"/>`).join('')}
        ${[0, 1, 2, 3].map(k => `<circle cx="${44 + k * 49}" cy="184" r="7.5" fill="${k === 3 ? '#0284c7' : '#38bdf8'}" stroke="var(--fg)" stroke-width="1"/>`).join('')}
        <circle cx="270" cy="167" r="10.5" fill="#059669" stroke="#fff" stroke-width="1.5"/>
        <text x="270" y="170.5" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fff">T</text>
      `;

      const leftSvg = `
        <rect x="14" y="42" width="292" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="160" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Tuyến Tính (6 Bước) vs Cây Hội Tụ (3 + 1)</text>
        <text x="160" y="78" text-anchor="middle" font-size="9.0" font-weight="800" fill="#d97706">Tuyến tính nối tiếp: H(tuyến) = h⁶</text>
        ${linNodes}
        <text x="160" y="130" text-anchor="middle" font-size="9.0" font-weight="850" fill="#0284c7">Hội tụ song song: M₁ → X (3 bước) &amp; M₂ → Y (3 bước)</text>
        ${convSvg}
        <text x="160" y="216" text-anchor="middle" font-size="9.1" font-weight="850" fill="#059669">${stage >= 2 ? 'Tại h = ' + hStep + '%: n(X) = n(Y) = ' + fragMol.toFixed(4) + ' mol' : 'Chuỗi dài nhất từ M₁ chỉ qua 4 bước phản ứng!'}</text>
      `;

      const hLinBar = clamp(Math.round(linPct * 1.15), 6, 98);
      const hConvBar = clamp(Math.round(convPct * 1.15), 10, 102);

      const rightSvg = `
        <rect x="316" y="42" width="190" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="411" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">So Sánh Hiệu Suất (h = ${hStep}%)</text>
        <line x1="336" y1="180" x2="486" y2="180" stroke="var(--fg)" stroke-width="1.3"/>
        <rect x="352" y="${180 - hLinBar}" width="38" height="${hLinBar}" rx="4" fill="#d97706" opacity="0.88"/>
        <rect x="432" y="${180 - hConvBar}" width="38" height="${hConvBar}" rx="4" fill="#059669"/>
        <text x="371" y="76" text-anchor="middle" font-size="9.0" font-weight="850" fill="#d97706">Tuyến (h⁶)</text>
        <text x="451" y="76" text-anchor="middle" font-size="9.0" font-weight="900" fill="#059669">Hội tụ (h⁴)</text>
        <text x="411" y="198" text-anchor="middle" font-size="9.2" font-weight="850" fill="#d97706">Tuyến tính: ${linPct.toFixed(2)}%</text>
        <text x="411" y="218" text-anchor="middle" font-size="9.5" font-weight="900" fill="#059669">${stage === 4 ? 'Hội tụ (h=80%): 40.96%' : 'Hội tụ (theo M₁): ' + convPct.toFixed(2) + '%'}</text>
      `;

      const strips = [
        'Bước 0: Kéo hiệu suất đơn bước h để so sánh sơ đồ hội tụ với chuỗi tuyến tính 6 bước',
        'Bước 1: Nhánh M₁ (1.00 mol) qua 3 bước (80%/bước) cho n(X) = 0.80³ = 0.5120 mol',
        'Bước 2: Nhánh M₂ (1.00 mol) độc lập cung cấp n(Y) = 0.80³ = 0.5120 mol (tỉ lệ 1 : 1)',
        'Bước 3: Ghép hội tụ X + Y → T ở bước cuối (80%) cho n(T) = 0.5120 × 0.80 = 0.4096 mol'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('H(hội tụ) = 0.80⁴ × 100% = 40.96% (cao gấp 1.56 lần sơ đồ tuyến tính 26.21%)')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Tổng hợp Hội tụ vs Tuyến tính (6 bước)', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Chiến lược tổng hợp toàn phần dược chất:</b> Ở <code>h = ${hStep}%</code>/bước, sơ đồ tuyến tính còn <code>${linPct.toFixed(2)}%</code> trong khi sơ đồ hội tụ đạt <code>${convPct.toFixed(2)}%</code> tính theo <code>1.00 mol M₁</code>.`
        : `<b>Kết luận nghiệm thu:</b> Hiệu suất tổng thu nhận dược chất <code>T</code> theo <code>1.00 mol M₁</code> đạt <b>40.96%</b>.`;
    }

    ui.slider.addEventListener('input', () => {
      hStep = parseInt(ui.slider.value, 10) || 65;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      hStep = stageVals[stage];
      ui.slider.value = String(hStep);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  /* ========================================================================
     ENGINE 408: GIẢI MÃ PHỔ CỘNG HƯỞNG TỪ HẠT NHÂN ¹H-NMR (qNMR, J & dd)
     ======================================================================== */

  // 408-1 Primary: Quantitative 1H-NMR (qNMR) methyl pivalate vs (CH3)2SO2 (87.0 mg)
  function createQNmrLab(mountEl) {
    let stage = 0;
    let massMg = 58.0;
    const ui = mountShell(mountEl, 'Khối lượng metyl pivalat m(este)', 30.0, 120.0, 1.0, massMg, 'mg');
    const stageVals = [58.0, 69.0, 104.0, 76.0, 87.0];

    function render() {
      ui.valEl.textContent = massMg.toFixed(1) + ' mg';
      const nStd = 47.0 / 94.0; // 0.500 mmol
      const nEst = massMg / 116.0;
      const ratioI = (nEst * 9) / (nStd * 6); // I(1.20) / I(3.00)
      const hit = Math.abs(massMg - 87.0) < 0.4;

      const gx0 = 30, gx1 = 296, gy0 = 192;
      const mapD = (d) => gx0 + ((4.2 - d) / 4.2) * (gx1 - gx0);
      const xOme = mapD(3.65), xStd = mapD(3.00), xPiv = mapD(1.20), xTms = mapD(0.05);
      const hStd = 44;
      const hPiv = clamp(Math.round(hStd * ratioI * 0.92), 18, 102);
      const hTarget = Math.round(hStd * 2.25 * 0.92);
      const hOme = clamp(Math.round(hPiv / 3), 8, 36);

      const specPts = [
        `${gx0},${gy0}`,
        `${(xOme - 4).toFixed(1)},${gy0}`, `${xOme.toFixed(1)},${gy0 - hOme}`, `${(xOme + 4).toFixed(1)},${gy0}`,
        `${(xStd - 5).toFixed(1)},${gy0}`, `${xStd.toFixed(1)},${gy0 - hStd}`, `${(xStd + 5).toFixed(1)},${gy0}`,
        `${(xPiv - 6).toFixed(1)},${gy0}`, `${xPiv.toFixed(1)},${gy0 - hPiv}`, `${(xPiv + 6).toFixed(1)},${gy0}`,
        `${(xTms - 3).toFixed(1)},${gy0}`, `${xTms.toFixed(1)},${gy0 - 10}`, `${gx1},${gy0}`
      ].join(' ');

      const ppmTicks = [4.0, 3.5, 3.0, 2.5, 2.0, 1.2, 0.05].map(d => {
        const tx = mapD(d).toFixed(1);
        return `<line x1="${tx}" y1="${gy0}" x2="${tx}" y2="${gy0 + 3.5}" stroke="var(--muted)" stroke-width="1.1"/>`;
      }).join('');

      const leftSvg = `
        <rect x="14" y="42" width="300" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="164" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Phổ Định Lượng qNMR Trong CDCl₃</text>
        <text x="164" y="76" text-anchor="middle" font-size="9.2" font-weight="850" fill="${hit ? '#059669' : '#0284c7'}">Tỉ số tích phân I(1.20) : I(3.00) = ${ratioI.toFixed(2)} : 1.00</text>
        <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="86" stroke="var(--fg)" stroke-width="1.2"/>
        <polygon points="${gx0},81 ${gx0 - 2.6},86.5 ${gx0 + 2.6},86.5" fill="var(--fg)"/>
        <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
        ${ppmTicks}
        <line x1="${(xPiv - 18).toFixed(1)}" y1="${gy0 - hTarget}" x2="${(xPiv + 18).toFixed(1)}" y2="${gy0 - hTarget}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
        <polyline points="${specPts}" fill="none" stroke="#059669" stroke-width="2.1"/>
        <circle cx="${xStd.toFixed(1)}" cy="${gy0 - hStd}" r="2.3" fill="#7c3aed"/>
        <circle cx="${xPiv.toFixed(1)}" cy="${gy0 - hPiv}" r="2.5" fill="#059669"/>
        <path d="M ${(xStd - 14).toFixed(1)} ${gy0 - 12} Q ${xStd.toFixed(1)} ${gy0 - 12} ${(xStd + 14).toFixed(1)} ${gy0 - 34}" fill="none" stroke="#7c3aed" stroke-width="1.7"/>
        <path d="M ${(xPiv - 16).toFixed(1)} ${gy0 - 12} Q ${xPiv.toFixed(1)} ${gy0 - 12} ${(xPiv + 16).toFixed(1)} ${gy0 - Math.min(92, 12 + Math.round(22 * ratioI))}" fill="none" stroke="#d97706" stroke-width="1.8"/>
        <text x="${xStd.toFixed(1)}" y="214" text-anchor="middle" font-size="9.0" font-weight="850" fill="#7c3aed">3.00 (6H)</text>
        <text x="${xPiv.toFixed(1)}" y="214" text-anchor="middle" font-size="9.0" font-weight="900" fill="#059669">1.20 (9H)</text>
        <text x="${(xTms - 4).toFixed(1)}" y="214" text-anchor="end" font-size="9.0" font-weight="750" fill="var(--muted)">0 ppm</text>
      `;

      const rightSvg = `
        <rect x="324" y="42" width="182" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="415" y="60" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Kiểm Toán Chuẩn Nội</text>
        <text x="415" y="82" text-anchor="middle" font-size="9.1" font-weight="800" fill="#7c3aed">Chuẩn (CH₃)₂SO₂: 47.0 mg</text>
        <text x="415" y="102" text-anchor="middle" font-size="9.1" font-weight="850" fill="var(--fg)">${stage >= 1 ? 'n(chuẩn) = 47÷94 = 0.500 mmol' : 'M(chuẩn) = 94.0 • N = 6H'}</text>
        <text x="415" y="122" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">Pivalat: M = 116.0 (N = 9H)</text>
        <text x="415" y="142" text-anchor="middle" font-size="9.1" font-weight="850" fill="#dc2626">Đích đo: I₁ / I₀ = 2.25 : 1.00</text>
        <text x="415" y="164" text-anchor="middle" font-size="9.0" font-weight="800" fill="#0284c7">${stage >= 2 ? 'n(X)/0.500 = (2.25/9)÷(1/6)' : 'Phải chia diện tích I cho số H!'}</text>
        <text x="415" y="186" text-anchor="middle" font-size="9.2" font-weight="900" fill="#d97706">${stage >= 3 ? '⇒ n(pivalat) = 0.750 mmol' : 'Đang thử m = ' + massMg.toFixed(1) + ' mg'}</text>
        <text x="415" y="212" text-anchor="middle" font-size="9.8" font-weight="900" fill="${stage === 4 ? '#059669' : '#0284c7'}">${stage === 4 ? 'm = 87.0 mg' : 'Khớp vạch đỏ 2.25!'}</text>
      `;

      const strips = [
        'Bước 0: Trượt m(pivalat) để đỉnh t-butyl 1.20 ppm (9H) khớp vạch chuẩn I = 2.25',
        'Bước 1: Số mol chuẩn nội (CH₃)₂SO₂ (6H): n(chuẩn) = 47.0 ÷ 94.0 = 0.500 mmol',
        'Bước 2: Quy tắc qNMR: diện tích tích phân I tỉ lệ với tích (số mol × số proton H)',
        'Bước 3: n(este) = 0.500 × (2.25 ÷ 9) ÷ (1.00 ÷ 6) = 0.500 × 1.50 = 0.750 mmol'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('n(pivalat) = 0.750 mmol × 116.0 mg/mmol ⇒ Khối lượng m = 87.0 mg')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Phổ định lượng qNMR: Pivalat & (CH₃)₂SO₂', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Phân tích định lượng qNMR:</b> Với <code>m = ${massMg.toFixed(1)} mg</code> metyl pivalat, tỉ lệ tích phân <code>I(1.20 ppm) : I(3.00 ppm)</code> đạt <code>${ratioI.toFixed(2)} : 1.00</code>.`
        : `<b>Kết luận nghiệm thu:</b> Mẫu chứa chính xác <b>87.0 mg</b> metyl pivalat (<code>0.750 mmol</code>).`;
    }

    ui.slider.addEventListener('input', () => {
      massMg = parseFloat(ui.slider.value);
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      massMg = stageVals[stage];
      ui.slider.value = String(massMg);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  // 408-2 Variant: 400 MHz 1H-NMR ethyl quartet 1:3:3:1 splitting 3J = 21.6 Hz (0.054 ppm)
  function createQuartetJLab(mountEl) {
    let stage = 0;
    let f0 = 300;
    const ui = mountShell(mountEl, 'Tần số máy cộng hưởng từ f₀', 200, 600, 50, f0, 'MHz');
    const stageVals = [300, 500, 250, 600, 400];

    function render() {
      ui.valEl.textContent = f0 + ' MHz';
      const dPpm = 21.6 / f0;
      const gapPx = (7.2 / f0) * 2500; // visual contraction as f0 increases!
      const cxQ = 350, gy0 = 190;
      const xs = [-1.5, -0.5, 0.5, 1.5].map(k => cxQ + k * gapPx);
      const hs = [30, 90, 90, 30];

      const curvePts = [`214,${gy0}`];
      for (let px = 216; px <= 484; px += 2) {
        let yDrop = 0;
        for (let k = 0; k < 4; k++) {
          yDrop += hs[k] / (1 + Math.pow((px - xs[k]) / 3.2, 2));
        }
        curvePts.push(`${px},${(gy0 - yDrop).toFixed(1)}`);
      }
      curvePts.push(`486,${gy0}`);

      const leftSvg = `
        <rect x="14" y="42" width="172" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="100" y="58" text-anchor="middle" font-size="9.5" font-weight="900" fill="var(--fg)">Tam Giác Pascal (–CH₂–)</text>
        <text x="100" y="82" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">Chưa ghép: 1</text>
        <text x="100" y="106" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0284c7">Ghép 1H: 1 : 1</text>
        <text x="100" y="130" text-anchor="middle" font-size="9.2" font-weight="800" fill="#7c3aed">Ghép 2H: 1 : 2 : 1</text>
        <text x="100" y="154" text-anchor="middle" font-size="9.4" font-weight="900" fill="#059669">Ghép 3H: 1 : 3 : 3 : 1</text>
        <text x="100" y="182" text-anchor="middle" font-size="9.2" font-weight="850" fill="#dc2626">J(kề nhau) = 7.2 Hz</text>
        <text x="100" y="210" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">J(Hz) độc lập với từ trường!</text>
      `;

      const eqLines = [
        'Đếm số khoảng cách J giữa vạch số 1 và vạch số 4!',
        'Bẫy hàng rào: 4 vạch quartet chỉ tạo ra ĐÚNG 3 khoảng J!',
        'Độ rộng toàn cụm: Δν = 3 × 7.2 Hz = 21.6 Hz (mọi máy)',
        'Quy đổi thang hóa học: Δδ (ppm) = Δν (Hz) ÷ f₀ (MHz)',
        'Tại f₀ = 400 MHz: Δδ(vạch 1–4) = 21.6 ÷ 400 = 0.054 ppm'
      ];

      const footSub = stage === 0
        ? 'Thử f₀ = ' + f0 + ' MHz • Tăng f₀ làm cụm co hẹp trên ppm'
        : 'Tại f₀ = ' + f0 + ' MHz ⇒ Khoảng vạch 1–4: Δδ = ' + dPpm.toFixed(3) + ' ppm';

      const qSticks = xs.map((xx, k) => `
        <line x1="${xx.toFixed(1)}" y1="${gy0}" x2="${xx.toFixed(1)}" y2="${gy0 - hs[k]}" stroke="#0284c7" stroke-width="1.1" stroke-dasharray="2,2" opacity="0.55"/>
        <circle cx="${xx.toFixed(1)}" cy="${gy0 - hs[k]}" r="2.3" fill="#0284c7"/>
      `).join('');
      const qTicks = [230, 290, 350, 410, 470].map(tx => `<line x1="${tx}" y1="${gy0}" x2="${tx}" y2="${gy0 + 3.5}" stroke="var(--muted)" stroke-width="1.1"/>`).join('');

      const rightSvg = `
        <rect x="196" y="42" width="310" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="351" y="58" text-anchor="middle" font-size="9.7" font-weight="900" fill="var(--fg)">Cụm Quartet –OCH₂– (Tâm 4.120 ppm, ${f0} MHz)</text>
        <text x="351" y="76" text-anchor="middle" font-size="9.1" font-weight="850" fill="${stage === 4 ? '#059669' : '#0284c7'}">${eqLines[stage]}</text>
        <line x1="214" y1="${gy0}" x2="486" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
        ${qTicks}
        ${qSticks}
        <polyline points="${curvePts.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.2"/>
        <line x1="${xs[0].toFixed(1)}" y1="92" x2="${xs[3].toFixed(1)}" y2="92" stroke="#dc2626" stroke-width="1.8"/>
        <polygon points="${xs[0].toFixed(1)},92 ${(xs[0] + 4.5).toFixed(1)},89.5 ${(xs[0] + 4.5).toFixed(1)},94.5" fill="#dc2626"/>
        <polygon points="${xs[3].toFixed(1)},92 ${(xs[3] - 4.5).toFixed(1)},89.5 ${(xs[3] - 4.5).toFixed(1)},94.5" fill="#dc2626"/>
        <line x1="${xs[0].toFixed(1)}" y1="88" x2="${xs[0].toFixed(1)}" y2="152" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="${xs[3].toFixed(1)}" y1="88" x2="${xs[3].toFixed(1)}" y2="152" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
        <text x="351" y="214" text-anchor="middle" font-size="9.2" font-weight="850" fill="${stage === 4 ? '#059669' : 'var(--muted)'}">${footSub}</text>
      `;

      const strips = [
        'Bước 0: Đổi tần số máy f₀ (MHz): J (Hz) cố định nhưng bề rộng Δδ (ppm) co giãn',
        'Bước 1: Giữa 4 đỉnh cụm quartet (vạch 1..4) chỉ có (4 − 1) = 3 khoảng tách J đều nhau',
        'Bước 2: Khoảng cách tần số hai vạch ngoài cùng là Δν = 3 × 7.2 = 21.6 Hz',
        'Bước 3: Quy đổi 1 ppm = f₀(MHz) Hz ⇒ Δδ(ngoài) = Δν(Hz) ÷ f₀(MHz)'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('Δν(vạch 1–4) = 3J = 21.6 Hz ⇒ Trên máy 400 MHz: Δδ = 21.6 ÷ 400 = 0.054 ppm')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Tách vạch Quartet 1:3:3:1 trên NMR 400 MHz', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Quy đổi phổ học NMR:</b> Hằng số ghép spin <code>J = 7.2 Hz</code> là bản chất nội tại phân tử; khi nâng từ trường <code>f₀</code>, khoảng <code>Δδ (ppm)</code> thu hẹp lại.`
        : `<b>Kết luận nghiệm thu:</b> Khoảng cách độ dịch chuyển hóa học giữa hai vạch ngoài cùng trên máy <code>400 MHz</code> là <b>0.054 ppm</b>.`;
    }

    ui.slider.addEventListener('input', () => {
      f0 = parseInt(ui.slider.value, 10) || 300;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      f0 = stageVals[stage];
      ui.slider.value = String(f0);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  // 408-3 Variant: Acetylacetone Keto (3.60 ppm, 2H) vs H-bonded Enol (5.50 ppm, 1H) (85%)
  function createKetoEnolNmrLab(mountEl) {
    let stage = 0;
    let enolPct = 50;
    const ui = mountShell(mountEl, 'Phần trăm số mol dạng Enol', 10, 95, 1, enolPct, '%');
    const stageVals = [50, 65, 74, 80, 85];

    function render() {
      ui.valEl.textContent = enolPct + ' %';
      const ketoPct = 100 - enolPct;
      // Scale simulated integrals so total proton-weighted sum matches (17 + 6 = 23 at 85:15, scale factor 0.20)
      const iEnolSim = enolPct * 0.20;           // 1H * enolPct * 0.2 (at 85% gives 17.0)
      const iKetoSim = ketoPct * 2 * 0.20;       // 2H * ketoPct * 0.2 (at 15% gives 6.0)
      const hit = enolPct === 85;

      const leftSvg = `
        <rect x="14" y="42" width="208" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="118" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Vòng Chelat Nội Phân Tử Enol</text>
        <polygon points="118,74 150,92 150,122 118,138 86,122 86,92" fill="rgba(16,185,129,0.12)" stroke="#059669" stroke-width="2"/>
        <line x1="92" y1="119" x2="118" y2="132" stroke="#059669" stroke-width="1.8"/>
        <line x1="144" y1="95" x2="144" y2="119" stroke="#059669" stroke-width="1.8"/>
        <line x1="86" y1="122" x2="64" y2="132" stroke="var(--fg)" stroke-width="1.8"/>
        <line x1="150" y1="122" x2="172" y2="132" stroke="var(--fg)" stroke-width="1.8"/>
        <circle cx="64" cy="132" r="3.0" fill="var(--muted)"/>
        <circle cx="172" cy="132" r="3.0" fill="var(--muted)"/>
        <line x1="94" y1="90" x2="142" y2="90" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="3,2"/>
        <circle cx="86" cy="92" r="3.6" fill="#dc2626"/>
        <circle cx="150" cy="92" r="3.6" fill="#dc2626"/>
        <circle cx="114" cy="90" r="2.5" fill="#d97706"/>
        <text x="118" y="85" text-anchor="middle" font-size="9.0" font-weight="900" fill="#dc2626">O–H ··· O=C</text>
        <text x="118" y="156" text-anchor="middle" font-size="9.1" font-weight="900" fill="#059669">Enol: =CH– (1H, 5.50 ppm)</text>
        <text x="118" y="175" text-anchor="middle" font-size="9.1" font-weight="900" fill="#0284c7">Keto: –CH₂– (2H, 3.60 ppm)</text>
        <text x="118" y="194" text-anchor="middle" font-size="9.0" font-weight="850" fill="#dc2626">Đo phổ: I(5.50)=17.0 | I(3.60)=6.0</text>
        <text x="118" y="214" text-anchor="middle" font-size="9.2" font-weight="850" fill="var(--fg)">Thử: ${enolPct}% Enol : ${ketoPct}% Keto</text>
      `;

      const gy0 = 190, xEn = 304, xKe = 434;
      const hEn = clamp(Math.round(iEnolSim * 5.2), 10, 96);
      const hKe = clamp(Math.round(iKetoSim * 5.2), 10, 96);
      const hEnTarg = Math.round(17.0 * 5.2);
      const hKeTarg = Math.round(6.0 * 5.2);

      const eqLines = [
        `Mô phỏng: I(5.50) = ${iEnolSim.toFixed(1)} | I(3.60) = ${iKetoSim.toFixed(1)}`,
        'Enol góp 1H (5.50 ppm) • Keto góp 2H (3.60 ppm)',
        'Bẫy 73.9% SAI! Chuẩn hóa: (17÷1) : (6÷2)',
        'Tỉ lệ mol thực n(Enol) : n(Keto) = 17.0 : 3.0',
        'Khớp tích phân 17.0 : 6.0 tại 85% Enol!'
      ];

      const rightSvg = `
        <rect x="232" y="42" width="274" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="369" y="58" text-anchor="middle" font-size="9.7" font-weight="900" fill="var(--fg)">Đối Chiếu Tích Phân ¹H-NMR (CDCl₃)</text>
        <text x="369" y="76" text-anchor="middle" font-size="9.1" font-weight="850" fill="${hit ? '#059669' : '#0284c7'}">${eqLines[stage]}</text>
        <line x1="252" y1="${gy0}" x2="252" y2="88" stroke="var(--fg)" stroke-width="1.2"/>
        <polygon points="252,83 249.4,88.5 254.6,88.5" fill="var(--fg)"/>
        <line x1="252" y1="${gy0}" x2="488" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
        <line x1="270" y1="${gy0}" x2="270" y2="${gy0 + 3.5}" stroke="var(--muted)" stroke-width="1.1"/>
        <line x1="${xEn}" y1="${gy0}" x2="${xEn}" y2="${gy0 + 3.5}" stroke="#059669" stroke-width="1.2"/>
        <line x1="${xKe}" y1="${gy0}" x2="${xKe}" y2="${gy0 + 3.5}" stroke="#0284c7" stroke-width="1.2"/>
        <line x1="472" y1="${gy0}" x2="472" y2="${gy0 + 3.5}" stroke="var(--muted)" stroke-width="1.1"/>
        <line x1="${xEn - 18}" y1="${gy0 - hEnTarg}" x2="${xEn + 18}" y2="${gy0 - hEnTarg}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
        <line x1="${xKe - 18}" y1="${gy0 - hKeTarg}" x2="${xKe + 18}" y2="${gy0 - hKeTarg}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
        <path d="M ${xEn - 18} ${gy0 - 10} Q ${xEn} ${gy0 - 10} ${xEn + 18} ${gy0 - Math.min(90, 10 + Math.round(hEn * 0.65))}" fill="none" stroke="#d97706" stroke-width="1.5"/>
        <path d="M ${xKe - 18} ${gy0 - 10} Q ${xKe} ${gy0 - 10} ${xKe + 18} ${gy0 - Math.min(90, 10 + Math.round(hKe * 0.65))}" fill="none" stroke="#0284c7" stroke-width="1.5"/>
        <polyline points="252,${gy0} ${xEn - 6},${gy0} ${xEn},${gy0 - hEn} ${xEn + 6},${gy0} ${xKe - 6},${gy0} ${xKe},${gy0 - hKe} ${xKe + 6},${gy0} 488,${gy0}" fill="none" stroke="#059669" stroke-width="2.3"/>
        <text x="${xEn}" y="214" text-anchor="middle" font-size="9.1" font-weight="900" fill="#059669">5.50 ppm (1H)</text>
        <text x="${xKe}" y="214" text-anchor="middle" font-size="9.1" font-weight="900" fill="#0284c7">3.60 ppm (2H)</text>
      `;

      const strips = [
        'Bước 0: Kéo %Enol để hai đỉnh 5.50 và 3.60 ppm khớp vạch chuẩn đỏ 17.0 : 6.0',
        'Bước 1: Trọng số proton: vạch 5.50 ppm đại diện 1H; vạch 3.60 ppm đại diện 2H',
        'Bước 2: Chuẩn hóa tích phân cho 1H: n(Enol) : n(Keto) = (17.0÷1) : (6.0÷2) = 17 : 3',
        'Bước 3: Phần trăm mol Enol = 17.0 ÷ (17.0 + 3.0) × 100% = 17.0 ÷ 20.0 × 100%'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('n(Enol) : n(Keto) = 17.0 : 3.0 ⇒ Phần trăm dạng Enol tại cân bằng = 85%')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Cân bằng Keto–Enol Axetylaxeton qua ¹H-NMR', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Hằng số tautome hóa Keto–Enol:</b> Dạng <b>Enol</b> chiếm ưu thế vượt trội trong <code>CDCl₃</code> nhờ hệ liên hợp <code>C=C–C=O</code> và liên kết hiđro nội phân tử vòng 6 cạnh bền vững.`
        : `<b>Kết luận nghiệm thu:</b> Tại trạng thái cân bằng, dạng <b>Enol</b> chiếm <b>85%</b> số mol (<code>K = 17/3 ≈ 5.67</code>).`;
    }

    ui.slider.addEventListener('input', () => {
      enolPct = parseInt(ui.slider.value, 10) || 50;
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      enolPct = stageVals[stage];
      ui.slider.value = String(enolPct);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  // 408-4 Variant: Styrene vinyl H_X ABX Doublet-of-Doublets (dd) J_trans = 17.6 Hz, J_cis = 10.8 Hz (6.8 Hz)
  function createStyreneAbxLab(mountEl) {
    let stage = 0;
    let jCis = 8.4;
    const ui = mountShell(mountEl, 'Hằng số ghép cis ³J(cis)', 4.0, 15.0, 0.4, jCis, 'Hz');
    const stageVals = [8.4, 9.6, 12.0, 10.0, 10.8];

    function render() {
      ui.valEl.textContent = jCis.toFixed(1) + ' Hz';
      const jTrans = 17.6;
      const innerGap = Math.abs(jTrans - jCis);
      const cxT = 351;
      const mapHz = (hz) => cxT + hz * 7.4; // -18..+18 Hz fits 218..484

      const bL = -jTrans / 2, bR = jTrans / 2;
      const f1 = bL - jCis / 2, f2 = bL + jCis / 2, f3 = bR - jCis / 2, f4 = bR + jCis / 2;
      const sorted = [f1, f2, f3, f4].sort((a, b) => a - b);

      const leftSvg = `
        <rect x="14" y="42" width="172" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="100" y="58" text-anchor="middle" font-size="9.6" font-weight="900" fill="var(--fg)">Hệ Vinyl ABX Stiren</text>
        <line x1="74" y1="106" x2="124" y2="106" stroke="var(--fg)" stroke-width="2.4"/>
        <line x1="74" y1="112" x2="124" y2="112" stroke="var(--fg)" stroke-width="2.4"/>
        <line x1="74" y1="108" x2="48" y2="86" stroke="var(--muted)" stroke-width="1.8"/>
        <line x1="74" y1="110" x2="48" y2="132" stroke="#059669" stroke-width="2.1"/>
        <line x1="124" y1="108" x2="150" y2="86" stroke="#0284c7" stroke-width="2.1"/>
        <line x1="124" y1="110" x2="150" y2="132" stroke="#7c3aed" stroke-width="2.1"/>
        <text x="38" y="86" text-anchor="middle" font-size="9.0" font-weight="850" fill="var(--muted)">Ph</text>
        <text x="38" y="138" text-anchor="middle" font-size="9.2" font-weight="900" fill="#059669">Hₓ</text>
        <text x="160" y="86" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0284c7">Hₐ</text>
        <text x="160" y="138" text-anchor="middle" font-size="9.2" font-weight="900" fill="#7c3aed">Hᵦ</text>
        <text x="100" y="158" text-anchor="middle" font-size="9.1" font-weight="850" fill="#0284c7">³J(trans, Hₓ–Hₐ) = 17.6 Hz</text>
        <text x="100" y="177" text-anchor="middle" font-size="9.1" font-weight="850" fill="#7c3aed">³J(cis, Hₓ–Hᵦ) = ${jCis.toFixed(1)} Hz</text>
        <text x="100" y="196" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--fg)">Tách vạch kép của kép (dd)</text>
        <text x="100" y="215" text-anchor="middle" font-size="9.0" font-weight="800" fill="var(--muted)">Cường độ 1 : 1 : 1 : 1</text>
      `;

      const eqLines = [
        'Kéo ³J(cis) quan sát khoảng cách vạch trong 2 & 3',
        'Tầng 1 (trans 17.6 Hz): tách đôi tại ±8.8 Hz',
        'Tầng 2 (cis 10.8 Hz): tách thành ±14.2 & ±3.4 Hz',
        'Khoảng 2 vạch trong: Δν₂₃ = J(trans) − J(cis)',
        'J(trans)=17.6 & J(cis)=10.8 ⇒ Δν(2–3) = 6.8 Hz'
      ];

      const rightSvg = `
        <rect x="196" y="42" width="310" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
        <text x="351" y="58" text-anchor="middle" font-size="9.7" font-weight="900" fill="var(--fg)">Cây Tách Vạch Kép Của Kép (dd) Của Hₓ</text>
        <text x="351" y="76" text-anchor="middle" font-size="9.0" font-weight="850" fill="${stage === 4 ? '#059669' : '#0284c7'}">${eqLines[stage]}</text>

        <line x1="${cxT}" y1="86" x2="${mapHz(bL).toFixed(1)}" y2="114" stroke="#0284c7" stroke-width="1.7"/>
        <line x1="${cxT}" y1="86" x2="${mapHz(bR).toFixed(1)}" y2="114" stroke="#0284c7" stroke-width="1.7"/>

        <line x1="${mapHz(bL).toFixed(1)}" y1="114" x2="${mapHz(f1).toFixed(1)}" y2="146" stroke="#7c3aed" stroke-width="1.6"/>
        <line x1="${mapHz(bL).toFixed(1)}" y1="114" x2="${mapHz(f2).toFixed(1)}" y2="146" stroke="#7c3aed" stroke-width="1.6"/>
        <line x1="${mapHz(bR).toFixed(1)}" y1="114" x2="${mapHz(f3).toFixed(1)}" y2="146" stroke="#7c3aed" stroke-width="1.6"/>
        <line x1="${mapHz(bR).toFixed(1)}" y1="114" x2="${mapHz(f4).toFixed(1)}" y2="146" stroke="#7c3aed" stroke-width="1.6"/>

        <line x1="214" y1="192" x2="488" y2="192" stroke="var(--fg)" stroke-width="1.3"/>
        ${sorted.map((hz, idx) => {
          const x = mapHz(hz).toFixed(1);
          const inner = (idx === 1 || idx === 2);
          return `<line x1="${x}" y1="148" x2="${x}" y2="192" stroke="${inner ? '#dc2626' : '#059669'}" stroke-width="2.6"/>`;
        }).join('')}

        <line x1="${mapHz(sorted[1]).toFixed(1)}" y1="170" x2="${mapHz(sorted[2]).toFixed(1)}" y2="170" stroke="#dc2626" stroke-width="2.0"/>
        <text x="351" y="214" text-anchor="middle" font-size="9.2" font-weight="900" fill="${stage === 4 ? '#059669' : '#dc2626'}">Khoảng vạch trong (2 ↔ 3): Δν = ${innerGap.toFixed(1)} Hz</text>
      `;

      const strips = [
        'Bước 0: Kéo thanh ³J(cis) quan sát cụm 4 vạch 1 : 1 : 1 : 1 (kép của kép — dd)',
        'Bước 1: Tầng tách lớn ³J(trans) = 17.6 Hz đẩy hai tâm phụ ra ±8.8 Hz quanh ν₀',
        'Bước 2: Tầng tách nhỏ ³J(cis) = 10.8 Hz đưa hai vạch trong về −3.4 Hz và +3.4 Hz',
        'Bước 3: Khoảng cách giữa hai vạch trong cùng (2 & 3) bằng |³J(trans) − ³J(cis)|'
      ];
      const foot = stage === 4
        ? bottomStage4Badge('Δν(vạch 2 ↔ vạch 3) = ³J(trans) − ³J(cis) = 17.6 − 10.8 = 6.8 Hz')
        : bottomHintStrip(strips[stage]);

      ui.svg.innerHTML = `
        ${topBanner('Cây tách vạch Kép của Kép (dd) Stiren Hₓ', 'Bước ' + stage + '/4')}
        ${leftSvg}
        ${rightSvg}
        ${foot}
      `;
      ui.readout.innerHTML = stage < 4
        ? `<b>Phân tích cây tách vạch nhị cấp ABX:</b> Hai vạch ngoài cùng cách nhau <code>J(trans) + J(cis)</code>, còn hai vạch trong cùng cách nhau <code>|J(trans) − J(cis)| = ${innerGap.toFixed(1)} Hz</code>.`
        : `<b>Kết luận nghiệm thu:</b> Hai vạch trong cùng của cụm <code>dd</code> proton <code>Hₓ</code> cách nhau đúng <b>6.8 Hz</b>.`;
    }

    ui.slider.addEventListener('input', () => {
      jCis = parseFloat(ui.slider.value);
      render();
    });
    window.VIZ_ACTIVE_SET_STAGE = function (st) {
      stage = clamp(st, 0, 4);
      jCis = stageVals[stage];
      ui.slider.value = String(jCis);
      render();
    };
    window.VIZ_ACTIVE_SET_STAGE(0);
  }

  /* ========================================================================
     ĐĂNG KÝ 16 NEW GLOBAL LABS (307, 308, 407, 408 — 4 PRIMARY + 12 VARIANTS)
     ======================================================================== */

  // --- TOPIC 307 ---
  window.VIZ_REGISTRY.chem_307_collig = createCryoscopy307Lab;
  window.VIZ_STAGE_CAPTIONS_EXT.chem_307_collig = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Đường cong nguội lạnh của nước nguyên chất (<code>0.00 °C</code>) và dung dịch chống đông <code>C₂H₆O₂</code> trong <code>500 g H₂O</code>.',
    '👣 <b>Bước 1/4:</b> Etylen glicol không điện ly (<code>i = 1</code>); để đông đặc ở <code>−9.30 °C</code> cần độ hạ điểm đông đặc <code>ΔTf = 9.30 °C</code>.',
    '🔎 <b>Bước 2/4:</b> Từ <code>ΔTf = Kf · b</code> suy ra nồng độ molan cần đạt: <code>b = 9.30 ÷ 1.86 = 5.00 mol/kg</code>.',
    '📐 <b>Bước 3/4:</b> Trong <code>0.500 kg</code> nước cần hòa tan <code>n = 5.00 × 0.500 = 2.50 mol C₂H₆O₂</code> (<code>M = 62.0 g/mol</code>).',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng etylen glicol cần hòa tan là <b>m = 2.50 × 62.0 = 155 g</b>!'
  ];

  window.VARIANT_VIZ_REGISTRY['307-2'] = createOsmometer307Lab;
  window.VARIANT_STAGE_CAPTIONS['307-2'] = {
    title: 'Thẩm Thấu Kế Màng Bán Thấm Xác Định Khối Lượng Phân Tử Enzyme (Π = cRT)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Ống chữ U ngăn bằng màng bán thấm chứa <code>1.80 g</code> enzyme trong <code>100.0 mL</code> dung dịch ở <code>300 K</code>.',
      '👣 <b>Bước 1/4:</b> Từ <code>Π = 0.0123 atm</code> và <code>RT = 24.60 L·atm/mol</code> tìm được <code>c = 5.00 × 10⁻⁴ mol/L</code>.',
      '🔎 <b>Bước 2/4:</b> Tính số mol đại phân tử enzyme trong <code>0.100 L</code>: <code>n = 5.00 × 10⁻⁵ mol</code>.',
      '📐 <b>Bước 3/4:</b> Lập tỉ số khối lượng mol <code>M = 1.80 ÷ (5.00 × 10⁻⁵) = 36000 g/mol</code>.',
      '🎯 <b>Bước 4/4:</b> Quy đổi sang kilodalton thu được <b>M = 36.0 kDa</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['307-3'] = createWeakAcidCryo307Lab;
  window.VARIANT_STAGE_CAPTIONS['307-3'] = {
    title: 'Xác Định Độ Điện Ly α Của Axit Yếu HA Qua Độ Hạ Điểm Đông Đặc Van \'t Hoff',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khảo sát sự phân ly một phần <code>HA ⇌ H⁺ + A⁻</code> ở nồng độ molan <code>b = 0.200 mol/kg</code>.',
      '👣 <b>Bước 1/4:</b> Mốc giả định chưa phân ly (<code>α = 0</code>) cho <code>ΔTf° = 1.86 × 0.200 = 0.3720 °C</code>.',
      '🔎 <b>Bước 2/4:</b> Thực nghiệm đo được <code>ΔTf = 0.3906 °C</code> ứng với hệ số Van \'t Hoff <code>i = 0.3906 ÷ 0.3720 = 1.050</code>.',
      '📐 <b>Bước 3/4:</b> Với axit đơn chức phân ly thành <code>2</code> ion, <code>i = 1 + α ⇒ α = 1.050 − 1 = 0.050</code>.',
      '🎯 <b>Bước 4/4:</b> Độ điện ly của axit yếu <code>HA</code> bằng <b>α = 5.0%</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['307-4'] = createDimerCryo307Lab;
  window.VARIANT_STAGE_CAPTIONS['307-4'] = {
    title: 'Đime Hóa Vòng Liên Kết Hiđro Kép Của CH₃COOH Trong Benzen (i = 1 − β/2)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Cấu trúc vòng đime 8 cạnh <code>(CH₃COOH)₂</code> bền hóa nhờ hai cầu liên kết hiđro trong benzen khan.',
      '👣 <b>Bước 1/4:</b> Nồng độ molan danh định <code>b₀ = (6.00/60.0) ÷ 0.200 = 0.500 mol/kg ⇒ ΔTf° = 2.560 °C</code>.',
      '🔎 <b>Bước 2/4:</b> Độ hạ điểm đông đặc thực tế chỉ đạt <code>1.408 °C</code> ⇒ <code>i = 1.408 ÷ 2.560 = 0.550</code>.',
      '📐 <b>Bước 3/4:</b> Cứ <code>2</code> phân tử gộp thành <code>1</code> đime nên <code>i = 1 − β/2 = 0.550 ⇒ β/2 = 0.450</code>.',
      '🎯 <b>Bước 4/4:</b> Phần trăm axit axetic tham gia đime hóa đạt <b>β = 90%</b>!'
    ]
  };

  // --- TOPIC 308 ---
  window.VIZ_REGISTRY.chem_308_moborn = createDioxygenMOLab;
  window.VIZ_STAGE_CAPTIONS_EXT.chem_308_moborn = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Giản đồ năng lượng MO của <code>O₂</code> trung hòa với <code>2</code> electron độc thân trên mức phản liên kết <code>π*₂p</code>.',
    '👣 <b>Bước 1/4:</b> Đối chiếu ion <code>O₂⁺</code> (<code>BO = 2.5</code>): mất bớt electron phản liên kết giúp liên kết bền và ngắn hơn.',
    '🔎 <b>Bước 2/4:</b> Đối chiếu ion peoxit <code>O₂²⁻</code> (<code>BO = 1.0</code>): lấp đầy <code>(π*₂p)⁴</code> làm phân tử nghịch từ.',
    '📐 <b>Bước 3/4:</b> Chuyển sang ion superoxit <code>O₂⁻</code> (<code>13</code> e hóa trị): cấu hình <code>(σ₂s)²(σ*₂s)²(σ₂p)²(π₂p)⁴(π*₂p)³</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Bậc liên kết của ion <code>O₂⁻</code> bằng <b>(8 − 5) ÷ 2 = 1.5</b>!'
  ];

  window.VARIANT_VIZ_REGISTRY['308-2'] = createBoronMixingMOLab;
  window.VARIANT_STAGE_CAPTIONS['308-2'] = {
    title: 'Hiệu Ứng Trộn Lẫn Orbital 2s–2p & Mômen Từ Spin Của Phân Tử Đibo (B₂)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Mô hình giả định chưa trộn lẫn <code>2s–2p</code> sẽ đặt <code>σ₂p</code> dưới <code>π₂p</code> và dự đoán sai <code>B₂</code> nghịch từ.',
      '👣 <b>Bước 1/4:</b> Tương tác đẩy giữa các MO cùng đối xứng <code>σ₂s</code> và <code>σ₂p</code> nâng năng lượng của <code>σ₂p</code> lên cao.',
      '🔎 <b>Bước 2/4:</b> Cặp orbital liên kết suy biến <code>π₂p_x = π₂p_y</code> trở thành mức nhận <code>2</code> electron ngoài cùng của <code>B₂</code>.',
      '📐 <b>Bước 3/4:</b> Quy tắc Hund buộc <code>2</code> electron đứng độc thân song song <code>(π₂p_x)¹(π₂p_y)¹ ⇒ n = 2</code>.',
      '🎯 <b>Bước 4/4:</b> Mômen từ chỉ do spin là <b>μs = √[2(2 + 2)] = √8 ≈ 2.83 μB</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['308-3'] = createBornHaberMgOLab;
  window.VARIANT_STAGE_CAPTIONS['308-3'] = {
    title: 'Giản Đồ Bậc Thang Nhiệt Động Born–Haber & Năng Lượng Mạng Lưới Tinh Thể MgO',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Mốc chuẩn đơn chất <code>Mg(r) + ½O₂(k)</code> ở <code>0 kJ/mol</code> và tinh thể <code>MgO(r)</code> ở <code>−602 kJ/mol</code>.',
      '👣 <b>Bước 1/4:</b> Thăng hoa, ion hóa hai nấc <code>Mg → Mg²⁺</code> và cắt <code>½</code> mol liên kết đôi <code>O=O (+249 kJ/mol)</code>.',
      '🔎 <b>Bước 2/4:</b> Bước gắn electron thứ hai <code>O⁻(k) + e⁻ → O²⁻(k)</code> thu nhiệt rất mạnh (<code>+798 kJ/mol</code>)!',
      '📐 <b>Bước 3/4:</b> Đỉnh trạng thái ion khí <code>Mg²⁺(k) + O²⁻(k)</code> nằm tại <code>+3243 kJ/mol</code>.',
      '🎯 <b>Bước 4/4:</b> Năng lượng phân ly mạng lưới của <code>MgO</code> đạt <b>UL = 3243 − (−602) = 3845 kJ/mol</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['308-4'] = createMgClParadoxLab;
  window.VARIANT_STAGE_CAPTIONS['308-4'] = {
    title: 'Giải Mã Nghịch Lý Nhiệt Động Muối Giả Định MgCl(r) Qua Tự Oxi Hóa – Khử',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Khảo sát chu trình Born–Haber ước tính cho tinh thể muối hóa trị một giả định <code>MgCl(r)</code>.',
      '👣 <b>Bước 1/4:</b> Cộng 5 quá trình thành phần thu được <code>ΔfH°(MgCl, r) = −125 kJ/mol &lt; 0</code> (tỏa nhiệt so với đơn chất!).',
      '🔎 <b>Bước 2/4:</b> Đặt <code>2 mol MgCl(r) (−250 kJ)</code> cạnh hệ <code>Mg(r) + MgCl₂(r) (−642 kJ)</code> sâu hơn vượt trội.',
      '📐 <b>Bước 3/4:</b> Tính enthalpy tự phân hủy <code>2MgCl(r) → Mg(r) + MgCl₂(r)</code> theo định luật Hess.',
      '🎯 <b>Bước 4/4:</b> Phản ứng tỏa nhiệt dữ dội với <b>ΔrH° = −642 − 2×(−125) = −392 kJ/mol</b>!'
    ]
  };

  // --- TOPIC 407 ---
  window.VIZ_REGISTRY.chem_407_diels = createDielsAlderEndoLab;
  window.VIZ_STAGE_CAPTIONS_EXT.chem_407_diels = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Giản đồ năng lượng tự do so sánh hai trạng thái chuyển tiếp <i>endo</i> và <i>exo</i> ở <code>300 K</code>.',
    '👣 <b>Bước 1/4:</b> Tương tác quỹ đạo thứ cấp HOMO–LUMO hạ thấp đỉnh hoạt hóa <code>TS(endo)</code> một lượng <code>ΔΔG‡ = 5.480 kJ/mol</code>.',
    '🔎 <b>Bước 2/4:</b> Tính tích nhiệt năng <code>RT = 8.314 × 300 = 2494.2 J/mol</code> để đưa vào phương trình Eyring.',
    '📐 <b>Bước 3/4:</b> Tỉ số tốc độ <code>k(endo) / k(exo) = exp(5480 ÷ 2494.2) = exp(2.1971) = 9.00</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Phần trăm sản phẩm <i>endo</i> trong hỗn hợp động học bằng <b>90.0%</b>!'
  ];

  window.VARIANT_VIZ_REGISTRY['407-2'] = createSynDielsAlderStereoLab;
  window.VARIANT_STAGE_CAPTIONS['407-2'] = {
    title: 'Hóa Lập Thể Đóng Vòng Diels–Alder Đồng Bộ Syn & Đối Xứng Trục Quay C₂',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Vòng xiclohexen hình thành từ phản ứng cộng đồng bộ <i>syn</i> giữa đien <code>(E,E) s-cis</code> và fumaronitril <i>trans</i>.',
      '👣 <b>Bước 1/4:</b> Hai nhóm metyl <i>out–out</i> trên <code>(2E,4E)-hexa-2,4-đien</code> bị khóa chặt ở vị trí <i>cis</i> (cùng hướng lên hoặc cùng hướng xuống).',
      '🔎 <b>Bước 2/4:</b> Hai nhóm <code>–CN</code> <i>trans</i> giữ nguyên cấu hình ngược phía ở <code>C4, C5</code>, triệt tiêu hoàn toàn mặt phẳng đối xứng gương <code>σ</code>.',
      '📐 <b>Bước 3/4:</b> Do đienophin có trục đối xứng <code>C₂</code>, hướng <i>endo</i> và <i>exo</i> trùng làm một; tấn công hai mặt cho đúng <code>1</code> cặp đối quang.',
      '🎯 <b>Bước 4/4:</b> Phản ứng sinh ra chính xác <b>2</b> đồng phân lập thể (hỗn hợp raxemic)!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['407-3'] = createRobinsonWMLab;
  window.VARIANT_STAGE_CAPTIONS['407-3'] = {
    title: 'Chuỗi Đóng Vòng Robinson Xúc Tác L-Proline Tổng Hợp Xeton Wieland–Miescher',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Dây chuyền 2 bước biến đổi <code>2-metylxiclohexan-1,3-đion</code> và <code>MVK</code> thành khung tiền chất steroid hai vòng.',
      '👣 <b>Bước 1/4:</b> Khối lượng đầu <code>25.20 g</code> ứng với <code>n₀ = 25.20 ÷ 126.0 = 0.200 mol</code> đion.',
      '🔎 <b>Bước 2/4:</b> Bước cộng Michael (<code>85.0%</code>) tạo ra <code>n₁ = 0.200 × 0.850 = 0.170 mol</code> triketon trung gian.',
      '📐 <b>Bước 3/4:</b> Bước đóng vòng aldol bất đối xứng xúc tác <code>L-proline</code> (<code>80.0%</code>) tạo <code>n₂ = 0.136 mol C₁₁H₁₄O₂</code>.',
      '🎯 <b>Bước 4/4:</b> Khối lượng xeton <i>Wieland–Miescher</i> tinh chế được là <b>0.136 × 178.0 = 24.2 g</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['407-4'] = createConvergentSynthLab;
  window.VARIANT_STAGE_CAPTIONS['407-4'] = {
    title: 'Định Lý Cây Tổng Hợp Hội Tụ (Convergent) So Với Dây Chuyền Tuyến Tính 6 Bước',
    caps: [
      '🖼️ <b>Bước 0/4:</b> So sánh trực quan sự hao hụt lũy tiến trên chuỗi tuyến tính <code>6</code> bước với kiến trúc nhị phân hội tụ.',
      '👣 <b>Bước 1/4:</b> Mảnh <code>X</code> tổng hợp từ <code>1.00 mol M₁</code> qua <code>3</code> bước (<code>80%/bước</code>) đạt <code>0.80³ = 0.5120 mol</code>.',
      '🔎 <b>Bước 2/4:</b> Mảnh <code>Y</code> điều chế song song độc lập từ <code>1.00 mol M₂</code> cũng sẵn sàng <code>0.5120 mol</code> để ghép <code>1 : 1</code>.',
      '📐 <b>Bước 3/4:</b> Bước ghép cuối <code>X + Y → T</code> (<code>80%</code>) thu được <code>n(T) = 0.5120 × 0.80 = 0.4096 mol</code>.',
      '🎯 <b>Bước 4/4:</b> Hiệu suất tổng theo <code>M₁</code> đạt <b>40.96%</b> (vượt xa mức <code>26.21%</code> của chuỗi tuyến tính)!'
    ]
  };

  // --- TOPIC 408 ---
  window.VIZ_REGISTRY.chem_408_nmr = createQNmrLab;
  window.VIZ_STAGE_CAPTIONS_EXT.chem_408_nmr = [
    '🖼️ <b>Hình ban đầu (Bước 0/4):</b> Phổ định lượng <code>¹H-NMR</code> gồm vạch chuẩn nội <code>(CH₃)₂SO₂</code> tại <code>3.00 ppm (6H)</code> và metyl pivalat tại <code>1.20 ppm (9H)</code>.',
    '👣 <b>Bước 1/4:</b> Tính số mol chất chuẩn nội: <code>n(chuẩn) = 47.0 mg ÷ 94.0 mg/mmol = 0.500 mmol</code>.',
    '🔎 <b>Bước 2/4:</b> Chuẩn hóa diện tích tích phân trên mỗi proton: <code>(I_este ÷ 9) : (I_chuẩn ÷ 6) = (2.25 ÷ 9) : (1.00 ÷ 6) = 1.50</code>.',
    '📐 <b>Bước 3/4:</b> Số mol metyl pivalat trong ống đo là <code>n(este) = 0.500 × 1.50 = 0.750 mmol</code>.',
    '🎯 <b>Đáp án cuối (Bước 4/4):</b> Khối lượng metyl pivalat là <b>m = 0.750 × 116.0 = 87.0 mg</b>!'
  ];

  window.VARIANT_VIZ_REGISTRY['408-2'] = createQuartetJLab;
  window.VARIANT_STAGE_CAPTIONS['408-2'] = {
    title: 'Tam Giác Pascal Cụm Quartet 1:3:3:1 & Quy Đổi Hằng Số Ghép J (Hz) Sang Δδ (ppm)',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Cụm <code>4</code> vạch <code>quartet</code> của nhóm <code>–OCH₂–</code> tại <code>4.120 ppm</code> co giãn trên thang <code>ppm</code> khi đổi tần số máy <code>f₀</code>.',
      '👣 <b>Bước 1/4:</b> Giữa vạch ngoài cùng thứ nhất và vạch ngoài cùng thứ tư có đúng <code>3</code> khoảng tách <code>J</code> (tránh bẫy nhân <code>4</code>!).',
      '🔎 <b>Bước 2/4:</b> Hiệu tần số hai vạch ngoài cùng là <code>Δν = 3 × 7.2 Hz = 21.6 Hz</code> không đổi trên mọi máy NMR.',
      '📐 <b>Bước 3/4:</b> Chia cho tần số cộng hưởng <code>f₀ = 400 MHz</code> (<code>1 ppm = 400 Hz</code>).',
      '🎯 <b>Bước 4/4:</b> Khoảng cách độ dịch chuyển hóa học hai vạch ngoài cùng là <b>Δδ = 21.6 ÷ 400 = 0.054 ppm</b>!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['408-3'] = createKetoEnolNmrLab;
  window.VARIANT_STAGE_CAPTIONS['408-3'] = {
    title: 'Đo Cân Bằng Tautome Hóa Keto–Enol Của Axetylaxeton Qua Tích Phân ¹H-NMR',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Hai tín hiệu đặc trưng trong <code>CDCl₃</code>: dạng <b>Enol</b> vòng chelat ở <code>5.50 ppm (1H)</code> và dạng <b>Keto</b> ở <code>3.60 ppm (2H)</code>.',
      '👣 <b>Bước 1/4:</b> Xác định trọng số proton: vạch <code>=CH–</code> chỉ đại diện <code>1H</code>, còn vạch <code>–CH₂–</code> đại diện cho <code>2H</code>.',
      '🔎 <b>Bước 2/4:</b> Quy đổi tích phân thực nghiệm về tỉ lệ mol: <code>n(Enol) : n(Keto) = (17.0 ÷ 1) : (6.0 ÷ 2) = 17.0 : 3.0</code>.',
      '📐 <b>Bước 3/4:</b> Thiết lập phần trăm mol <code>%Enol = 17.0 ÷ (17.0 + 3.0) × 100%</code>.',
      '🎯 <b>Bước 4/4:</b> Dạng <b>Enol</b> bền vững chiếm tới <b>85%</b> hỗn hợp cân bằng!'
    ]
  };

  window.VARIANT_VIZ_REGISTRY['408-4'] = createStyreneAbxLab;
  window.VARIANT_STAGE_CAPTIONS['408-4'] = {
    title: 'Cây Tách Vạch Nhị Cấp Kép Của Kép (dd) Hệ Vinyl ABX Trong Phân Tử Stiren',
    caps: [
      '🖼️ <b>Bước 0/4:</b> Proton <code>Hₓ</code> của stiren ghép không tương đương với <code>Hₐ (trans)</code> và <code>Hᵦ (cis)</code> tạo cụm <code>4</code> vạch <code>1:1:1:1</code>.',
      '👣 <b>Bước 1/4:</b> Tầng tách thứ nhất bởi <code>³J(trans) = 17.6 Hz</code> đẩy hai nhánh ra vị trí <code>−8.8 Hz</code> và <code>+8.8 Hz</code>.',
      '🔎 <b>Bước 2/4:</b> Tầng tách thứ hai bởi <code>³J(cis) = 10.8 Hz</code> chia tiếp mỗi nhánh <code>±5.4 Hz</code> thành <code>−14.2, −3.4, +3.4, +14.2 Hz</code>.',
      '📐 <b>Bước 3/4:</b> Hai vạch nằm gần tâm nhất (vạch số 2 và vạch số 3) nằm tại <code>−3.4 Hz</code> và <code>+3.4 Hz</code>.',
      '🎯 <b>Bước 4/4:</b> Khoảng cách tần số giữa hai vạch trong cùng bằng <b>17.6 − 10.8 = 6.8 Hz</b>!'
    ]
  };
})();
