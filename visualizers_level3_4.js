/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — VIRTUAL LABS CẤP ĐỘ 3 & 4 (301..306 & 401..406)
   12 Primary 5-Stage SVG Labs + 36 Variant 5-Stage SVG Labs = 48 Interactive Labs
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

  function topBanner(kicker, rightStatus, badgeColor) {
    const col = badgeColor || '#0284c7';
    const rFs = 9.5;
    const availW = 496 - 22 - rightStatus.length * rFs * 0.52 - 14;
    const kFs = clamp(availW / Math.max(1, kicker.length * 0.52), 9.0, 10.2).toFixed(2);
    return `
      <rect x="14" y="10" width="492" height="24" rx="6" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1"/>
      <text x="22" y="26" font-size="${kFs}" font-weight="800" fill="var(--fg)">${kicker}</text>
      <text x="496" y="26" text-anchor="end" font-size="${rFs}" font-weight="800" fill="${col}">${rightStatus}</text>
    `;
  }

  function bottomStage4Badge(textStr) {
    const fs = clamp(476 / Math.max(1, (textStr.length + 3) * 0.52), 9.0, 10.3).toFixed(2);
    return `
      <rect x="14" y="244" width="492" height="23" rx="6" fill="rgba(16,185,129,0.14)" stroke="#059669" stroke-width="1.4"/>
      <text x="260" y="259.5" text-anchor="middle" font-size="${fs}" font-weight="900" fill="#059669">🎯 ${textStr}</text>
    `;
  }

  function bottomHintStrip(textStr, col) {
    const c = col || '#0284c7';
    const fs = clamp(476 / Math.max(1, textStr.length * 0.52), 9.0, 10.0).toFixed(2);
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
            <rect x="286" y="114" width="206" height="106" rx="8" fill="var(--card)" stroke="var(--border)" stroke-width="1"/>
            <text x="389" y="142" text-anchor="middle" font-size="10.4" font-weight="800" fill="#0284c7">Trạng thái khảo sát ban đầu</text>
            <text x="389" y="163" text-anchor="middle" font-size="9.8" fill="var(--fg)">${cfg.givenLine1}</text>
            <text x="389" y="182" text-anchor="middle" font-size="9.8" fill="var(--fg)">${cfg.givenLine2}</text>
            <text x="389" y="203" text-anchor="middle" font-size="9.6" font-weight="750" fill="#d97706">Hãy tự đếm Z và trục tiếp xúc!</text>
          `;
        } else if (stage === 1) {
          rightSvg += `
            <rect x="286" y="114" width="206" height="106" rx="8" fill="var(--card)" stroke="#0284c7" stroke-width="1.2"/>
            <text x="389" y="136" text-anchor="middle" font-size="10.4" font-weight="850" fill="#0284c7">Bước 1: Đếm số nguyên tử Z / ô</text>
            <text x="389" y="160" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--fg)">${cfg.zFormula}</text>
            <text x="389" y="184" text-anchor="middle" font-size="10.5" font-weight="900" fill="#059669">⇒ Z = ${cfg.Z} nguyên tử / ô cơ sở</text>
            <text x="389" y="205" text-anchor="middle" font-size="9.5" fill="var(--muted)">Phần cầu nằm trọn trong 6 mặt biên</text>
          `;
        } else if (stage === 2) {
          rightSvg += `
            <rect x="286" y="114" width="206" height="106" rx="8" fill="var(--card)" stroke="#dc2626" stroke-width="1.2"/>
            <text x="389" y="136" text-anchor="middle" font-size="10.4" font-weight="850" fill="#dc2626">Bước 2: Lát cắt tiếp xúc cầu cứng</text>
            <circle cx="332" cy="172" r="14" fill="#0284c7" opacity="0.85"/>
            <circle cx="362" cy="172" r="16" fill="#d97706" opacity="0.88"/>
            <circle cx="392" cy="172" r="14" fill="#0284c7" opacity="0.85"/>
            <line x1="318" y1="172" x2="406" y2="172" stroke="#dc2626" stroke-width="2"/>
            <text x="450" y="168" text-anchor="middle" font-size="10.2" font-weight="900" fill="#dc2626">${cfg.touchEq}</text>
            <text x="389" y="207" text-anchor="middle" font-size="9.7" font-weight="750" fill="var(--fg)">${cfg.touchSub}</text>
          `;
        } else if (stage === 3) {
          rightSvg += `
            <rect x="286" y="114" width="206" height="106" rx="8" fill="var(--card)" stroke="#d97706" stroke-width="1.2"/>
            <text x="389" y="136" text-anchor="middle" font-size="10.4" font-weight="850" fill="#d97706">Bước 3: Thiết lập biểu thức định lượng</text>
            <text x="389" y="162" text-anchor="middle" font-size="10" font-weight="800" fill="var(--fg)">${cfg.step3Line1}</text>
            <text x="389" y="185" text-anchor="middle" font-size="10" font-weight="800" fill="#0284c7">${cfg.step3Line2}</text>
            <text x="389" y="206" text-anchor="middle" font-size="9.5" fill="var(--muted)">Đồng nhất hệ đơn vị chuẩn trước khi chốt</text>
          `;
        } else {
          rightSvg += `
            <rect x="286" y="114" width="206" height="106" rx="8" fill="rgba(16,185,129,0.10)" stroke="#059669" stroke-width="1.5"/>
            <text x="389" y="138" text-anchor="middle" font-size="10.5" font-weight="900" fill="#059669">Bước 4: Kết quả tinh thể học chuẩn</text>
            <text x="389" y="167" text-anchor="middle" font-size="12.5" font-weight="900" fill="#059669">${cfg.ansBig}</text>
            <text x="389" y="191" text-anchor="middle" font-size="9.8" font-weight="750" fill="var(--fg)">${cfg.ansNote}</text>
            <text x="389" y="209" text-anchor="middle" font-size="9.4" fill="var(--muted)">Độ đặc khít mạng: ${cfg.packingStr}</text>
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

        // Left reaction flask (x = 18..178)
        const solidH = Math.max(4, Math.round(24 * (1 - 0.85 * fracP)));
        const bubbles = [0, 1, 2, 3].map(k => {
          const by = 176 - ((prog * 1.1 + k * 24) % 86);
          const bx = 76 + (k % 3) * 18;
          return prog > 5 ? `<circle cx="${bx}" cy="${by.toFixed(1)}" r="3.6" fill="none" stroke="${cfg.gasColor}" stroke-width="1.4"/>` : '';
        }).join('');

        const flaskSvg = `
          <rect x="14" y="42" width="166" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="97" y="60" text-anchor="middle" font-size="10.4" font-weight="850" fill="var(--fg)">Bình hòa tan ${cfg.acidLabel}</text>
          <path d="M 78 74 L 78 106 L 44 196 Q 41 206 52 206 L 142 206 Q 153 206 150 196 L 116 106 L 116 74" fill="none" stroke="var(--fg)" stroke-width="2"/>
          <path d="M 55 166 L 139 166 L 148 196 Q 150 203 141 203 L 53 203 Q 44 203 46 196 Z" fill="${cfg.solColor}" opacity="0.32"/>
          <rect x="68" y="${202 - solidH}" width="58" height="${solidH}" rx="3" fill="#78350f" opacity="0.85"/>
          ${bubbles}
          <text x="97" y="84" text-anchor="middle" font-size="9.5" font-weight="800" fill="${cfg.gasColor}">↑ ${cfg.gasLabel}</text>
          <text x="97" y="223" text-anchor="middle" font-size="9.4" font-weight="750" fill="var(--muted)">${cfg.solidLabel}</text>
        `;

        // Right electron conservation bars (x = 190..506)
        const giveBars = cfg.givers.map((g, idx) => {
          const y = 84 + idx * 24;
          const showVal = stage >= 1;
          const w = Math.round(barMaxW * (g.molE / cfg.totalE) * (stage === 0 ? 0.5 * fracP + 0.15 : 1));
          return `
            <text x="202" y="${y + 11}" font-size="9.6" font-weight="800" fill="var(--fg)">${g.label}</text>
            <rect x="292" y="${y}" width="${Math.max(8, w)}" height="14" rx="4" fill="${g.col}"/>
            <text x="496" y="${y + 11}" text-anchor="end" font-size="9.5" font-weight="800" fill="${g.col}">${showVal ? g.valTxt : '? mol e'}</text>
          `;
        }).join('');

        const takeStartY = 88 + cfg.givers.length * 24 + 14;
        const takeBars = cfg.takers.map((t, idx) => {
          const y = takeStartY + idx * 24;
          const unlocked = (idx === 0 && stage >= 2) || (idx >= 1 && stage >= 3);
          const w = unlocked ? Math.round(barMaxW * (t.molE / cfg.totalE)) : Math.round(45 * fracP + 12);
          return `
            <text x="202" y="${y + 11}" font-size="9.6" font-weight="800" fill="var(--fg)">${t.label}</text>
            <rect x="292" y="${y}" width="${Math.max(8, w)}" height="14" rx="4" fill="${unlocked ? t.col : 'var(--border-bright)'}"/>
            <text x="496" y="${y + 11}" text-anchor="end" font-size="9.5" font-weight="800" fill="${unlocked ? t.col : 'var(--muted)'}">${unlocked ? t.valTxt : 'Đang ẩn (?)'}</text>
          `;
        }).join('');

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Tiến độ: ' + prog + '% • Bước ' + stage + '/4')}
          ${flaskSvg}
          <rect x="188" y="42" width="318" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="202" y="61" font-size="10.4" font-weight="900" fill="#059669">⚡ Bảng Kiểm Toán Bảo Toàn Electron Toàn Trình</text>
          <text x="202" y="76" font-size="9.3" font-weight="800" fill="var(--muted)">NGUỒN NHƯỜNG ELECTRON:</text>
          ${giveBars}
          <line x1="200" y1="${takeStartY - 13}" x2="496" y2="${takeStartY - 13}" stroke="var(--border-bright)" stroke-dasharray="4,3"/>
          <text x="202" y="${takeStartY - 2}" font-size="9.3" font-weight="800" fill="var(--muted)">KÊNH NHẬN ELECTRON (∑nhận = ∑nhường):</text>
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
     ENGINE 303: BURET CHUẨN ĐỘ ĐỔI MÀU CHỈ THỊ & ĐƯỜNG CONG pH TƯƠNG TÁC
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

        // Left Burette + Erlenmeyer Flask (x = 14..166)
        const liqLevel = 54 + Math.round(38 * ((vCur - cfg.vMin) / Math.max(1e-6, cfg.vMax - cfg.vMin)));
        const buretteSvg = `
          <rect x="14" y="42" width="154" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="91" y="58" text-anchor="middle" font-size="10.2" font-weight="850" fill="var(--fg)">${cfg.apparatusTitle}</text>
          <rect x="85" y="64" width="12" height="62" rx="2" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5"/>
          <rect x="86.5" y="${liqLevel}" width="9" height="${Math.max(2, 125 - liqLevel)}" fill="#38bdf8" opacity="0.55"/>
          <line x1="80" y1="128" x2="102" y2="128" stroke="#dc2626" stroke-width="2.4"/>
          <circle cx="91" cy="138" r="2.6" fill="#38bdf8"/>
          <path d="M 81 146 L 81 162 L 56 205 Q 53 212 62 212 L 120 212 Q 129 212 126 205 L 101 162 L 101 146" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
          <path d="M 65 186 L 117 186 L 125 205 Q 127 210 119 210 L 63 210 Q 55 210 57 205 Z" fill="${flaskCol}" stroke="var(--border)" stroke-width="0.8"/>
          <text x="91" y="226" text-anchor="middle" font-size="9.4" font-weight="800" fill="var(--fg)">${cfg.flaskNote(vCur, curPH, stage)}</text>
        `;

        // Right pH Curve Graph (x = 178..506, plot box x = 216..490, y = 58..210)
        const gx0 = 218, gx1 = 488, gy0 = 208, gy1 = 58;
        const mapX = (v) => gx0 + ((v - cfg.vMin) / Math.max(1e-6, cfg.vMax - cfg.vMin)) * (gx1 - gx0);
        const mapY = (ph) => gy0 - ((clamp(ph, cfg.phMin, cfg.phMax) - cfg.phMin) / (cfg.phMax - cfg.phMin)) * (gy0 - gy1);

        const pts = [];
        const N = 64;
        for (let i = 0; i <= N; i++) {
          const vv = cfg.vMin + (i / N) * (cfg.vMax - cfg.vMin);
          pts.push(`${mapX(vv).toFixed(1)},${mapY(cfg.pHAt(vv)).toFixed(1)}`);
        }

        const cxDot = mapX(vCur), cyDot = mapY(curPH);
        let guidesSvg = '';
        if (stage >= 1 && cfg.guide1) {
          const gy = mapY(cfg.guide1.ph);
          const g1Left = cxDot > 335;
          guidesSvg += `<line x1="${gx0}" y1="${gy.toFixed(1)}" x2="${gx1}" y2="${gy.toFixed(1)}" stroke="#0d9488" stroke-width="1.2" stroke-dasharray="4,3"/>`;
          guidesSvg += `<text x="${g1Left ? gx0 + 6 : gx1 - 4}" y="${(gy + 13).toFixed(1)}" text-anchor="${g1Left ? 'start' : 'end'}" font-size="9.1" font-weight="800" fill="#0d9488">${cfg.guide1.lbl}</text>`;
        }
        if (stage >= 2 && cfg.guide2) {
          const gx = mapX(cfg.guide2.v);
          const g2End = gx > 335;
          guidesSvg += `<line x1="${gx.toFixed(1)}" y1="${gy1}" x2="${gx.toFixed(1)}" y2="${gy0}" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4,3"/>`;
          guidesSvg += `<text x="${(g2End ? gx - 5 : gx + 5).toFixed(1)}" y="${gy1 + 12}" text-anchor="${g2End ? 'end' : 'start'}" font-size="9.1" font-weight="800" fill="#d97706">${cfg.guide2.lbl}</text>`;
        }
        if (stage >= 3 && cfg.guide3) {
          const gx = mapX(cfg.guide3.v), gy = mapY(cfg.guide3.ph);
          guidesSvg += `<circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="5" fill="none" stroke="#7c3aed" stroke-width="1.8"/>`;
          guidesSvg += `<text x="${clamp(gx - 6, gx0 + 55, gx1 - 6).toFixed(1)}" y="${clamp(gy - 9, gy1 + 26, gy0 - 10).toFixed(1)}" text-anchor="end" font-size="9.2" font-weight="850" fill="#7c3aed">${cfg.guide3.lbl}</text>`;
        }

        const showExactPH = (stage === 4 || Math.abs(vCur - cfg.vAns) > 1e-4);
        const dotLabel = showExactPH ? `pH = ${curPH.toFixed(2)}` : 'pH = ?';
        const dotEnd = cxDot > 335;
        const dotX = dotEnd ? clamp(cxDot - 8, gx0 + 62, gx1 - 6) : clamp(cxDot + 8, gx0 + 6, gx1 - 62);
        let dotY = clamp(cyDot - 8, gy1 + 14, gy0 - 8);
        if (stage >= 2 && cfg.guide2 && dotY < gy1 + 25) {
          dotY = Math.max(cyDot + 14, gy1 + 26);
        }
        if (stage >= 3 && cfg.guide3) {
          const g3y = clamp(mapY(cfg.guide3.ph) - 9, gy1 + 26, gy0 - 10);
          if (Math.abs(dotY - g3y) < 14) {
            dotY = clamp(g3y + 15, gy1 + 26, gy0 - 6);
          }
        }
        if (stage >= 1 && cfg.guide1) {
          const g1y = mapY(cfg.guide1.ph) + 13;
          if (Math.abs(dotY - g1y) < 14) {
            dotY = clamp(g1y - 16, gy1 + 26, gy0 - 6);
          }
        }

        const yTicks = [cfg.phMin, (cfg.phMin + cfg.phMax) / 2, cfg.phMax].map(p => {
          const yy = mapY(p);
          return `<line x1="${gx0 - 3}" y1="${yy.toFixed(1)}" x2="${gx0}" y2="${yy.toFixed(1)}" stroke="var(--muted)"/><text x="${gx0 - 6}" y="${(yy + 3.2).toFixed(1)}" text-anchor="end" font-size="9.2" fill="var(--muted)">${p.toFixed(0)}</text>`;
        }).join('');

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4')}
          ${buretteSvg}
          <rect x="176" y="42" width="330" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <line x1="${gx0}" y1="${gy1}" x2="${gx0}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
          <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
          <text x="${gx0 - 10}" y="${gy1 - 4}" font-size="9.5" font-weight="850" fill="var(--fg)">pH</text>
          <text x="${gx1}" y="${gy0 + 17}" text-anchor="end" font-size="9.4" font-weight="800" fill="var(--muted)">${cfg.xAxisLbl}</text>
          ${yTicks}
          ${guidesSvg}
          <polyline points="${pts.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.4"/>
          <circle cx="${cxDot.toFixed(1)}" cy="${cyDot.toFixed(1)}" r="5.2" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>
          <text x="${dotX.toFixed(1)}" y="${dotY.toFixed(1)}" text-anchor="${dotEnd ? 'end' : 'start'}" font-size="9.5" font-weight="900" fill="#dc2626">${dotLabel}</text>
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
          // Multi-level Hess Energy Cycle Diagram
          const showStep2 = stage >= 2;
          const showAns = stage === 4;
          bodySvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="260" y="61" text-anchor="middle" font-size="10.8" font-weight="900" fill="var(--fg)">Giản Đồ Bậc Thang Enthalpy Chuẩn Ở 298 K (Định Luật Hess)</text>
            <!-- Top level: C(graphit) + O2(k) -->
            <line x1="56" y1="84" x2="220" y2="84" stroke="#0284c7" stroke-width="3.2"/>
            <text x="138" y="77" text-anchor="middle" font-size="10.2" font-weight="850" fill="#0284c7">C(graphit) + O₂(k) [Mốc 0.0 kJ]</text>
            <!-- Mid level: CO(k) + 1/2 O2(k) -->
            <line x1="286" y1="136" x2="462" y2="136" stroke="#d97706" stroke-width="3.2"/>
            <text x="374" y="128" text-anchor="middle" font-size="10.2" font-weight="850" fill="#d97706">CO(k) + ½ O₂(k)</text>
            <!-- Bottom level: CO2(k) -->
            <line x1="140" y1="204" x2="390" y2="204" stroke="#059669" stroke-width="3.2"/>
            <text x="265" y="220" text-anchor="middle" font-size="10.2" font-weight="850" fill="#059669">CO₂(k) [Đáy bền nhiệt động]</text>

            <!-- Arrow 1: C + O2 -> CO2 -->
            <line x1="148" y1="86" x2="195" y2="198" stroke="#0284c7" stroke-width="2.2"/>
            <polygon points="195,202 187,194 196,190" fill="#0284c7"/>
            <text x="108" y="152" text-anchor="middle" font-size="9.8" font-weight="850" fill="#0284c7">ΔH°₁ = −393.5 kJ</text>

            <!-- Arrow 2: CO + 1/2 O2 -> CO2 (or reversed at stage >= 2) -->
            <line x1="364" y1="139" x2="328" y2="198" stroke="${showStep2 ? '#7c3aed' : '#dc2626'}" stroke-width="2.2" stroke-dasharray="${showStep2 ? '5,3' : 'none'}"/>
            <polygon points="${showStep2 ? '365,137 357,144 366,147' : '327,201 327,191 335,196'}" fill="${showStep2 ? '#7c3aed' : '#dc2626'}"/>
            <text x="414" y="177" text-anchor="middle" font-size="9.8" font-weight="850" fill="${showStep2 ? '#7c3aed' : '#dc2626'}">${showStep2 ? '−ΔH°₂ = +283.0 kJ' : 'ΔH°₂ = −283.0 kJ'}</text>

            <!-- Target Arrow: C + O2 -> CO + 1/2 O2 -->
            ${stage >= 1 ? `
              <line x1="216" y1="86" x2="288" y2="132" stroke="${showAns ? '#059669' : '#d97706'}" stroke-width="2.6"/>
              <polygon points="291,134 281,133 286,125" fill="${showAns ? '#059669' : '#d97706'}"/>
              <text x="276" y="99" font-size="10.2" font-weight="900" fill="${showAns ? '#059669' : '#d97706'}">${showAns ? 'ΔfH° = −110.5 kJ/mol' : 'ΔfH°(CO) = ΔH°₁ − ΔH°₂'}</text>
            ` : ''}
          `;
        } else {
          // Plot curve + left physical reactor / piston schematic
          const gx0 = 216, gx1 = 488, gy0 = 208, gy1 = 58;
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

          // Left reactor schematic
          const reactorColor = cfg.reactorFill(param, yVal);
          const leftReactor = `
            <rect x="14" y="42" width="156" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="92" y="60" text-anchor="middle" font-size="10.2" font-weight="850" fill="var(--fg)">${cfg.reactorTitle}</text>
            <rect x="44" y="78" width="96" height="106" rx="8" fill="${reactorColor}" stroke="var(--fg)" stroke-width="1.8"/>
            <rect x="46" y="${78 + cfg.pistonShift(param)}" width="92" height="10" rx="2" fill="var(--muted)"/>
            <text x="92" y="142" text-anchor="middle" font-size="10.2" font-weight="900" fill="var(--fg)">${cfg.reactorMidTxt(param, yVal, stage)}</text>
            <text x="92" y="206" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">${cfg.reactorSubTxt(param, yVal, stage)}</text>
            <text x="92" y="223" text-anchor="middle" font-size="9.2" fill="var(--muted)">${cfg.reactorFoot}</text>
          `;

          bodySvg = `
            ${leftReactor}
            <rect x="178" y="42" width="328" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <line x1="${gx0}" y1="${gy1}" x2="${gx0}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
            <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
            ${zeroY !== null ? `<line x1="${gx0}" y1="${zeroY.toFixed(1)}" x2="${gx1}" y2="${zeroY.toFixed(1)}" stroke="#059669" stroke-width="1.3" stroke-dasharray="5,3"/><text x="${gx1 - 4}" y="${(zeroY + 13).toFixed(1)}" text-anchor="end" font-size="9.2" font-weight="800" fill="#059669">Mốc cân bằng ΔG° = 0</text>` : ''}
            ${stage >= 2 ? `<line x1="${mapX(cfg.guideX).toFixed(1)}" y1="${gy1}" x2="${mapX(cfg.guideX).toFixed(1)}" y2="${gy0}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3,3"/>` : ''}
            <polyline points="${pts.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.5"/>
            <circle cx="${cxDot.toFixed(1)}" cy="${cyDot.toFixed(1)}" r="5.2" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>
            <text x="${gx0 - 6}" y="${gy1 + 4}" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--fg)">${cfg.yLbl}</text>
            <text x="${gx1}" y="${gy0 + 17}" text-anchor="end" font-size="9.3" font-weight="800" fill="var(--muted)">${cfg.xLbl}</text>
            <text x="${clamp(cxDot + 8, gx0 + 10, gx1 - 92).toFixed(1)}" y="${(zeroY !== null && Math.abs((cyDot - 8) - (zeroY + 13)) < 14 ? zeroY - 7 : clamp(cyDot - 9, gy1 + 14, gy0 - 8)).toFixed(1)}" font-size="9.5" font-weight="900" fill="#dc2626">${hideSpoiler ? '?' : cfg.dotTxt(param, yVal, stage)}</text>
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
     ENGINE 305: ĐỒNG PHÂN LẬP THỂ (E/Z, R/S, MESO) & CƠ CHẾ SN2 / AE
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

        if (cfg.mode === 'centers') {
          // 305-1 & 305-3: Stereogenic centers & symmetry plane scanner
          const isSym = cfg.symmetric;
          centerSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="260" y="61" text-anchor="middle" font-size="10.6" font-weight="900" fill="var(--fg)">${cfg.molHeader}</text>
            <!-- Carbon backbone chain -->
            <polyline points="56,142 124,116 192,142 260,116 328,142 396,116 464,142" fill="none" stroke="var(--fg)" stroke-width="2.6"/>
            ${cfg.nodes.map((nd, idx) => {
              const active = (stage >= 1 && nd.stereo) || (f * cfg.nodes.length >= idx);
              const col = nd.stereo ? (stage >= 1 ? nd.col : '#64748b') : 'var(--muted)';
              return `
                <circle cx="${nd.x}" cy="${nd.y}" r="${nd.stereo ? 15 : 10}" fill="${nd.stereo && active ? nd.col : 'var(--card)'}" stroke="${col}" stroke-width="2"/>
                <text x="${nd.x}" y="${nd.y + 3.5}" text-anchor="middle" font-size="9.4" font-weight="900" fill="${nd.stereo && active ? '#fff' : 'var(--fg)'}">${nd.lbl}</text>
                <text x="${nd.x}" y="${nd.y + (idx % 2 === 0 ? 29 : -21)}" text-anchor="middle" font-size="9.4" font-weight="800" fill="${col}">${stage >= 1 ? nd.sub : nd.rawSub}</text>
              `;
            }).join('')}
            ${isSym && stage >= 2 ? `
              <line x1="260" y1="70" x2="260" y2="215" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3"/>
              <text x="382" y="80" text-anchor="middle" font-size="9.2" font-weight="900" fill="#dc2626">Mặt phẳng đối xứng σ (khi C2, C4 trái cấu hình)</text>
            ` : ''}
            ${!isSym && stage >= 2 ? `
              <text x="260" y="216" text-anchor="middle" font-size="9.8" font-weight="850" fill="#0d9488">Hai đầu mạch bất đối xứng hoàn toàn ⇒ Không tồn tại đồng phân meso suy biến!</text>
            ` : ''}
          `;
        } else {
          // 305-2 (SN2 Walden umbrella + E(xi) curve) & 305-4 (AE 1,2-H shift + double-well E(xi))
          const umbrellaTilt = (0.5 - f) * 26; // +13 (R) -> 0 (planar TS) -> -13 (S)
          const gx0 = 250, gx1 = 490, gy0 = 205, gy1 = 64;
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

          const cx = 118, cy = 136;
          const leftMech = cfg.mode === 'sn2'
            ? `
              <text x="118" y="60" text-anchor="middle" font-size="10.2" font-weight="850" fill="var(--fg)">Nghịch đảo chiếc ô Walden Sₙ2</text>
              <!-- Incoming CN- and Leaving Br- -->
              <line x1="${cx - 58 + f * 24}" y1="${cy}" x2="${cx - 14}" y2="${cy}" stroke="#059669" stroke-width="2.2" stroke-dasharray="${f < 0.55 ? '4,3' : 'none'}"/>
              <circle cx="${cx - 64 + f * 24}" cy="${cy}" r="12" fill="#059669"/><text x="${cx - 64 + f * 24}" y="${cy + 3.5}" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fff">CN⁻</text>
              <line x1="${cx + 14}" y1="${cy}" x2="${cx + 34 + f * 26}" y2="${cy}" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="${f > 0.45 ? '4,3' : 'none'}"/>
              <circle cx="${cx + 42 + f * 26}" cy="${cy}" r="12" fill="#dc2626"/><text x="${cx + 42 + f * 26}" y="${cy + 3.5}" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fff">Br⁻</text>
              <!-- 3 inverting substituents -->
              <line x1="${cx}" y1="${cy}" x2="${cx + umbrellaTilt}" y2="${cy - 44}" stroke="var(--fg)" stroke-width="2.3"/>
              <text x="${cx + umbrellaTilt}" y="${cy - 49}" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">C₂H₅</text>
              <line x1="${cx}" y1="${cy}" x2="${cx + umbrellaTilt}" y2="${cy + 44}" stroke="var(--fg)" stroke-width="2.3"/>
              <text x="${cx + umbrellaTilt}" y="${cy + 56}" text-anchor="middle" font-size="9.4" font-weight="850" fill="var(--fg)">CH₃</text>
              <line x1="${cx}" y1="${cy}" x2="${cx + umbrellaTilt * 0.8}" y2="${cy + 20}" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="3,2"/>
              <text x="${cx + umbrellaTilt * 0.8 + 12}" y="${cy + 24}" font-size="9.2" font-weight="800" fill="var(--muted)">H</text>
              <circle cx="${cx}" cy="${cy}" r="13" fill="#0284c7"/><text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">C*</text>
              <text x="118" y="222" text-anchor="middle" font-size="9.6" font-weight="850" fill="#7c3aed">${f < 0.35 ? 'Cấu hình đầu: (R)' : (f < 0.65 ? 'Trạng thái chuyển tiếp phẳng ‡' : 'Sản phẩm lật ô: (S)')}</text>
            `
            : `
              <text x="118" y="60" text-anchor="middle" font-size="10.2" font-weight="850" fill="var(--fg)">Chuyển vị 1,2-Hiđrua Carbocation</text>
              <rect x="28" y="78" width="180" height="52" rx="8" fill="var(--card)" stroke="#d97706" stroke-width="1.4"/>
              <text x="118" y="97" text-anchor="middle" font-size="9.6" font-weight="850" fill="#d97706">Carbocation bậc 2: (CH₃)₂CH–C⁺HCH₃</text>
              <text x="118" y="116" text-anchor="middle" font-size="9.3" fill="var(--fg)">Nhánh trực tiếp (+Cl⁻): tỉ phần 1 phần</text>
              <line x1="118" y1="130" x2="118" y2="152" stroke="#059669" stroke-width="2.4"/>
              <polygon points="118,156 113,148 123,148" fill="#059669"/>
              <text x="166" y="146" font-size="9.2" font-weight="900" fill="#059669">1,2-H⁻ shift (×3.0)</text>
              <rect x="28" y="158" width="180" height="54" rx="8" fill="var(--card)" stroke="#059669" stroke-width="1.6"/>
              <text x="118" y="177" text-anchor="middle" font-size="9.6" font-weight="900" fill="#059669">Carbocation bậc 3: (CH₃)₂C⁺–C₂H₅</text>
              <text x="118" y="196" text-anchor="middle" font-size="9.3" fill="var(--fg)">Bền siêu liên hợp • Nhánh chính 3 phần</text>
            `;

          centerSvg = `
            <rect x="14" y="42" width="208" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            ${leftMech}
            <rect x="230" y="42" width="276" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="368" y="60" text-anchor="middle" font-size="10.2" font-weight="850" fill="var(--fg)">Giản đồ thế năng cơ chế E(ξ)</text>
            <line x1="${gx0}" y1="${gy1}" x2="${gx0}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
            <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.3"/>
            <polyline points="${pts.join(' ')}" fill="none" stroke="#7c3aed" stroke-width="2.4"/>
            <circle cx="${dotX.toFixed(1)}" cy="${dotY.toFixed(1)}" r="5.2" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>
            <text x="${gx1}" y="${gy0 + 16}" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--muted)">Tọa độ phản ứng ξ (${xi}%)</text>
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

        // Left 3-vessel lab bench (Sample bottle / Dilution -> Erlenmeyer under Burette)
        const leftBench = `
          <rect x="14" y="42" width="224" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="126" y="59" text-anchor="middle" font-size="10.2" font-weight="850" fill="var(--fg)">${cfg.benchTitle}</text>
          <!-- Vessel 1: Sample / Winkler Bottle -->
          <rect x="30" y="96" width="54" height="84" rx="8" fill="var(--card)" stroke="var(--fg)" stroke-width="1.6"/>
          <rect x="47" y="83" width="20" height="13" rx="2" fill="var(--muted)"/>
          <rect x="32" y="122" width="50" height="56" rx="6" fill="${cfg.bottleCol(stage)}" opacity="0.72"/>
          <text x="57" y="196" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">${cfg.vessel1Lbl}</text>
          <!-- Arrow -->
          <line x1="92" y1="138" x2="122" y2="138" stroke="#0284c7" stroke-width="2"/>
          <polygon points="125,138 117,133 117,143" fill="#0284c7"/>
          <text x="108" y="129" text-anchor="middle" font-size="9" font-weight="850" fill="#0284c7">${cfg.factorLbl}</text>
          <!-- Vessel 2: Burette + Titration Flask -->
          <rect x="165" y="68" width="10" height="54" rx="2" fill="var(--card)" stroke="var(--fg)" stroke-width="1.4"/>
          <rect x="166.5" y="${72 + Math.round(36 * (vBuret / cfg.vMax))}" width="7" height="${Math.max(3, 48 - Math.round(36 * (vBuret / cfg.vMax)))}" fill="${cfg.titrantCol}"/>
          <path d="M 161 132 L 161 146 L 138 186 Q 136 192 144 192 L 196 192 Q 204 192 202 186 L 179 146 L 179 132" fill="none" stroke="var(--fg)" stroke-width="1.6"/>
          <path d="M 146 168 L 194 168 L 201 186 Q 202 190 195 190 L 145 190 Q 138 190 139 186 Z" fill="${solCol}"/>
          <text x="170" y="210" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--fg)">${cfg.endpointTxt(ratio, stage)}</text>
        `;

        // Right Stoichiometric Bridge & Equivalence Meter (x = 246..506)
        const pctBar = clamp(ratio, 0, 1.18);
        const wFill = Math.round((pctBar / 1.18) * 224);
        const eqX = 264 + Math.round((1.0 / 1.18) * 224);

        const rightPanel = `
          <rect x="246" y="42" width="260" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="262" y="61" font-size="10.3" font-weight="900" fill="#0284c7">Cầu Nối Đương Lượng Electron</text>
          <rect x="262" y="72" width="228" height="44" rx="7" fill="var(--card)" stroke="var(--border)"/>
          <text x="376" y="90" text-anchor="middle" font-size="9.7" font-weight="850" fill="var(--fg)">${stage >= 1 ? cfg.bridgeEq : 'Thiết lập chuỗi tỉ lệ mol phản ứng...'}</text>
          <text x="376" y="107" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0d9488">${stage >= 2 ? cfg.ratioRule : 'Chuyển sang Bước 2 để mở tỉ lệ chuẩn'}</text>

          <text x="262" y="136" font-size="9.5" font-weight="800" fill="var(--muted)">Thanh tiến trình đương lượng chuẩn độ:</text>
          <rect x="264" y="144" width="224" height="16" rx="5" fill="var(--card)" stroke="var(--border-bright)"/>
          <rect x="264" y="144" width="${wFill}" height="16" rx="5" fill="${ratio >= 0.995 && ratio <= 1.03 ? '#059669' : '#0284c7'}"/>
          <line x1="${eqX}" y1="139" x2="${eqX}" y2="166" stroke="#dc2626" stroke-width="2"/>
          <text x="${eqX}" y="178" text-anchor="middle" font-size="9.2" font-weight="850" fill="#dc2626">${stage >= 2 ? 'Điểm tương đương (' + cfg.vEq.toFixed(2) + ' mL)' : 'Ngưỡng điểm cuối'}</text>

          <text x="376" y="204" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">${stage >= 3 ? cfg.step3Calc : 'Kéo buret dò sự đổi màu sắc nét tại điểm cuối'}</text>
          <text x="376" y="222" text-anchor="middle" font-size="9.4" fill="var(--muted)">${cfg.indicatorNote}</text>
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
     ENGINE 401: TRƯỜNG TINH THỂ BÁT DIỆN t₂g/eg, TỪ TÍNH & ĐỘNG HỌC PHÓNG XẠ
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
          // 401-3: Radioactive U-238 -> Pb-206 decay & ingrowth curves
          const gx0 = 212, gx1 = 488, gy0 = 208, gy1 = 58;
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

          mainSvg = `
            <rect x="14" y="42" width="160" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="94" y="60" text-anchor="middle" font-size="10.2" font-weight="850" fill="var(--fg)">Tinh thể Zircon ZrSiO₄</text>
            <polygon points="94,74 142,110 126,184 62,184 46,110" fill="rgba(14,165,233,0.14)" stroke="#0284c7" stroke-width="2"/>
            <text x="94" y="122" text-anchor="middle" font-size="10" font-weight="900" fill="#0284c7">²³⁸U còn: ${(fuCur * 100).toFixed(1)}%</text>
            <text x="94" y="143" text-anchor="middle" font-size="10" font-weight="900" fill="#dc2626">²⁰⁶Pb sinh: ${((1 - fuCur) * 100).toFixed(1)}%</text>
            <text x="94" y="168" text-anchor="middle" font-size="9.6" font-weight="850" fill="#d97706">Pb / U = ${ratioCur.toFixed(3)}</text>
            <text x="94" y="216" text-anchor="middle" font-size="9.3" fill="var(--muted)">Bảo toàn: N₀ = N(U) + N(Pb)</text>

            <rect x="182" y="42" width="324" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <line x1="${gx0}" y1="${gy1}" x2="${gx0}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
            <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
            <polyline points="${ptsU.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.4"/>
            <polyline points="${ptsPb.join(' ')}" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5,3"/>
            <line x1="${cx.toFixed(1)}" y1="${gy1}" x2="${cx.toFixed(1)}" y2="${gy0}" stroke="#059669" stroke-width="1.5" stroke-dasharray="3,3"/>
            <circle cx="${cx.toFixed(1)}" cy="${mapY(fuCur).toFixed(1)}" r="4.8" fill="#0284c7" stroke="#fff"/>
            <circle cx="${cx.toFixed(1)}" cy="${mapY(1 - fuCur).toFixed(1)}" r="4.8" fill="#dc2626" stroke="#fff"/>
            <text x="${gx1 - 6}" y="${gy1 + 14}" text-anchor="end" font-size="9.4" font-weight="850" fill="#0284c7">— Hạt mẹ ²³⁸U(t)</text>
            <text x="${gx1 - 6}" y="${gy1 + 29}" text-anchor="end" font-size="9.4" font-weight="850" fill="#dc2626">-- Hạt con ²⁰⁶Pb(t)</text>
            <text x="${gx1}" y="${gy0 + 17}" text-anchor="end" font-size="9.3" font-weight="800" fill="var(--muted)">Thời gian địa chất t (tỷ năm)</text>
          `;
        } else {
          // Octahedral Crystal Field Splitting Diagram (401-1, 401-2, 401-4)
          const splitHalf = clamp(24 + (val - cfg.min) / Math.max(1e-6, cfg.max - cfg.min) * 38, 22, 64);
          const baryY = 140;
          const egY = baryY - splitHalf * 0.95;
          const t2gY = baryY + splitHalf * 0.72;
          const isLowSpin = cfg.canSwitchSpin ? (val > cfg.spinCross) : cfg.defaultLowSpin;

          const occ = cfg.getOccupancy(isLowSpin, stage);
          // Draw 3 t2g boxes & 2 eg boxes
          const drawOrbital = (ox, oy, up, dn) => `
            <line x1="${ox - 13}" y1="${oy}" x2="${ox + 13}" y2="${oy}" stroke="var(--fg)" stroke-width="2.4"/>
            ${up ? `<text x="${ox - 4}" y="${oy - 4}" text-anchor="middle" font-size="13" font-weight="900" fill="#0284c7">↑</text>` : ''}
            ${dn ? `<text x="${ox + 5}" y="${oy - 4}" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">↓</text>` : ''}
          `;

          const t2gSvg = [0, 1, 2].map(i => drawOrbital(186 + i * 38, t2gY, occ.t2gUp[i], occ.t2gDn[i])).join('');
          const egSvg = [0, 1].map(i => drawOrbital(205 + i * 42, egY, occ.egUp[i], occ.egDn[i])).join('');

          mainSvg = `
            <rect x="14" y="42" width="298" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="163" y="59" text-anchor="middle" font-size="10.3" font-weight="900" fill="var(--fg)">${cfg.diagramTitle}</text>
            <!-- Free ion 5d barycenter -->
            <line x1="28" y1="${baryY}" x2="96" y2="${baryY}" stroke="var(--muted)" stroke-width="2.4"/>
            <text x="62" y="${baryY - 8}" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--muted)">Ion tự do (${cfg.dCount})</text>
            <line x1="96" y1="${baryY}" x2="165" y2="${egY}" stroke="var(--border-bright)" stroke-dasharray="3,3"/>
            <line x1="96" y1="${baryY}" x2="165" y2="${t2gY}" stroke="var(--border-bright)" stroke-dasharray="3,3"/>
            <line x1="158" y1="${baryY}" x2="288" y2="${baryY}" stroke="var(--border)" stroke-dasharray="4,4"/>
            ${egSvg}
            ${t2gSvg}
            <text x="278" y="${egY + 4}" font-size="9.8" font-weight="900" fill="#d97706">eg (+0.6Δo)</text>
            <text x="278" y="${t2gY + 4}" font-size="9.8" font-weight="900" fill="#059669">t₂g (−0.4Δo)</text>
            <!-- Double arrow for Delta-o -->
            <line x1="146" y1="${egY + 3}" x2="146" y2="${t2gY - 3}" stroke="#7c3aed" stroke-width="1.8"/>
            <text x="138" y="${(egY + t2gY) / 2 + 4}" text-anchor="end" font-size="10" font-weight="900" fill="#7c3aed">Δo</text>

            <!-- Right spectroscopy / magnetic panel -->
            <rect x="320" y="42" width="186" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="413" y="61" text-anchor="middle" font-size="10.2" font-weight="900" fill="#7c3aed">${cfg.rightTitle}</text>
            <circle cx="413" cy="108" r="26" fill="${cfg.complexColor(isLowSpin, val)}" stroke="var(--fg)" stroke-width="1.5"/>
            <text x="413" y="112" text-anchor="middle" font-size="9.6" font-weight="900" fill="#fff">${cfg.complexFormula(isLowSpin)}</text>
            <text x="413" y="154" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">${cfg.rightLine1(isLowSpin, val, stage)}</text>
            <text x="413" y="176" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0284c7">${cfg.rightLine2(isLowSpin, val, stage)}</text>
            <text x="413" y="202" text-anchor="middle" font-size="9.4" font-weight="750" fill="#d97706">${cfg.rightLine3(isLowSpin, val, stage)}</text>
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
     ENGINE 402: PIN ĐIỆN HÓA NERNST, ĐỒ THỊ ĐIỆN PHÂN & GIẢN ĐỒ LATIMER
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
          // Two-beaker Galvanic cell with salt bridge & digital voltmeter
          const eVal = cfg.calcE(param);
          const hideAns = (stage === 0 && Math.abs(param - cfg.ansParam) < 1e-4);
          const voltStr = hideAns ? 'E = ? V' : `E = ${eVal.toFixed(3)} V`;

          bodySvg = `
            <rect x="14" y="42" width="292" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <!-- Voltmeter & External Wire -->
            <polyline points="68,108 68,62 132,62" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
            <polyline points="188,62 252,62 252,108" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
            <rect x="128" y="48" width="64" height="26" rx="6" fill="var(--card)" stroke="#059669" stroke-width="1.8"/>
            <text x="160" y="65" text-anchor="middle" font-size="9.6" font-weight="900" fill="#059669">${voltStr}</text>
            <text x="100" y="57" text-anchor="middle" font-size="9.2" font-weight="850" fill="#0284c7">e⁻ ⟶</text>
            <text x="220" y="57" text-anchor="middle" font-size="9.2" font-weight="850" fill="#0284c7">e⁻ ⟶</text>

            <!-- Left Anode Beaker -->
            <rect x="34" y="122" width="94" height="84" rx="6" fill="rgba(56,189,248,0.16)" stroke="var(--fg)" stroke-width="1.6"/>
            <rect x="56" y="104" width="22" height="86" rx="3" fill="#64748b" stroke="var(--fg)"/>
            <text x="67" y="152" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff">${cfg.anodeSym}</text>
            <text x="81" y="222" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">Anot (−): ${cfg.anodeTxt}</text>

            <!-- Right Cathode Beaker -->
            <rect x="192" y="122" width="94" height="84" rx="6" fill="rgba(16,185,129,0.15)" stroke="var(--fg)" stroke-width="1.6"/>
            <rect x="242" y="104" width="22" height="86" rx="3" fill="#94a3b8" stroke="var(--fg)"/>
            <text x="253" y="152" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f172a">${cfg.cathodeSym}</text>
            <text x="239" y="222" text-anchor="middle" font-size="9.4" font-weight="800" fill="#059669">Catot (+): ${cfg.cathodeTxt(param)}</text>

            <!-- Salt Bridge KNO3 -->
            <path d="M 110 154 L 110 96 Q 110 88 120 88 L 200 88 Q 210 88 210 96 L 210 154" fill="none" stroke="#d97706" stroke-width="9" stroke-linecap="round" opacity="0.42"/>
            <text x="160" y="102" text-anchor="middle" font-size="9.2" font-weight="850" fill="#d97706">Cầu muối KNO₃</text>

            <!-- Right Nernst analytical panel -->
            <rect x="314" y="42" width="192" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="410" y="62" text-anchor="middle" font-size="10.3" font-weight="900" fill="#0284c7">Phân Tích Phương Trình Nernst</text>
            <text x="410" y="88" text-anchor="middle" font-size="9.7" font-weight="800" fill="var(--fg)">${stage >= 1 ? cfg.nernstStep1 : 'Xác định E°(pin) và số e trao đổi n'}</text>
            <text x="410" y="118" text-anchor="middle" font-size="9.7" font-weight="800" fill="#d97706">${stage >= 2 ? cfg.nernstStep2(param) : 'Thiết lập thương số phản ứng Q'}</text>
            <text x="410" y="150" text-anchor="middle" font-size="9.7" font-weight="800" fill="#7c3aed">${stage >= 3 ? cfg.nernstStep3(param) : 'Tính số hạng logarit (0.0592/n)·log Q'}</text>
            <text x="410" y="192" text-anchor="middle" font-size="11" font-weight="900" fill="#059669">${stage === 4 ? cfg.ansShort : 'Kéo thanh trượt khảo sát độ nhạy E'}</text>
          `;
        } else if (cfg.mode === 'electrolysis') {
          // 402-2: Piecewise linear electrolysis mass loss graph vs ne = It/F
          const gx0 = 214, gx1 = 488, gy0 = 206, gy1 = 58;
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

          bodySvg = `
            <rect x="14" y="42" width="160" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="94" y="60" text-anchor="middle" font-size="10.2" font-weight="850" fill="var(--fg)">Bình điện phân (I = 5.0 A)</text>
            <rect x="34" y="76" width="120" height="106" rx="6" fill="rgba(14,165,233,0.15)" stroke="var(--fg)" stroke-width="1.6"/>
            <line x1="94" y1="76" x2="94" y2="182" stroke="var(--muted)" stroke-dasharray="3,3"/>
            <rect x="50" y="68" width="12" height="86" fill="#b45309"/>
            <rect x="126" y="68" width="12" height="86" fill="#475569"/>
            <text x="56" y="198" text-anchor="middle" font-size="9.2" font-weight="850" fill="#b45309">Catot: Cu${ne > 0.4 ? '+H₂' : ''}</text>
            <text x="132" y="198" text-anchor="middle" font-size="9.2" font-weight="850" fill="#059669">Anot: Cl₂${ne > 0.24 ? '+O₂' : ''}</text>
            <text x="94" y="220" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0284c7">nₑ = ${ne.toFixed(3)} mol</text>

            <rect x="182" y="42" width="324" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <line x1="${gx0}" y1="${gy1}" x2="${gx0}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
            <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
            ${stage >= 2 ? `<line x1="${mapX(0.24).toFixed(1)}" y1="${gy1}" x2="${mapX(0.24).toFixed(1)}" y2="${gy0}" stroke="#d97706" stroke-dasharray="3,3"/><text x="${mapX(0.24).toFixed(1)}" y="${gy1 + 12}" text-anchor="middle" font-size="9" font-weight="800" fill="#d97706">Hết Cl⁻ (0.24)</text>` : ''}
            ${stage >= 3 ? `<line x1="${mapX(0.40).toFixed(1)}" y1="${gy1}" x2="${mapX(0.40).toFixed(1)}" y2="${gy0}" stroke="#7c3aed" stroke-dasharray="3,3"/><text x="${mapX(0.40) + 12}" y="${gy1 + 25}" text-anchor="middle" font-size="9" font-weight="800" fill="#7c3aed">Hết Cu²⁺ (0.40)</text>` : ''}
            <polyline points="${pts}" fill="none" stroke="#0284c7" stroke-width="2.5"/>
            <circle cx="${mapX(ne).toFixed(1)}" cy="${mapY(curDm).toFixed(1)}" r="5" fill="#dc2626" stroke="#fff" stroke-width="1.4"/>
            <text x="${gx0 - 6}" y="${gy1 + 4}" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--fg)">Δm(g)</text>
            <text x="${gx1}" y="${gy0 + 17}" text-anchor="end" font-size="9.3" font-weight="800" fill="var(--muted)">Số mol electron nₑ = It/F (mol)</text>
            <text x="${clamp(mapX(ne) - 8, gx0 + 55, gx1 - 12).toFixed(1)}" y="${clamp(mapY(curDm) - 9, gy1 + 16, gy0 - 10).toFixed(1)}" text-anchor="end" font-size="9.6" font-weight="900" fill="#dc2626">${stage === 0 && Math.abs(param - 11580) < 5 ? 'Δm = ?' : 'Δm = ' + curDm.toFixed(2) + ' g'}</text>
          `;
        } else {
          // 402-4: Latimer & Frost Diagram for Cu2+ / Cu+ / Cu0
          bodySvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="260" y="60" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">Giản Đồ Thế Khử Latimer &amp; Đồi Năng Lượng Frost Của Đồng (25 °C)</text>
            <!-- Latimer boxes -->
            <rect x="44" y="80" width="76" height="36" rx="8" fill="#0284c7"/><text x="82" y="102" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">Cu²⁺</text>
            <rect x="222" y="80" width="76" height="36" rx="8" fill="#d97706"/><text x="260" y="102" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">Cu⁺</text>
            <rect x="400" y="80" width="76" height="36" rx="8" fill="#059669"/><text x="438" y="102" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">Cu(r)</text>
            <line x1="122" y1="98" x2="218" y2="98" stroke="var(--fg)" stroke-width="2"/><polygon points="220,98 212,93 212,103" fill="var(--fg)"/>
            <text x="170" y="90" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">+0.153 V (1e)</text>
            <line x1="300" y1="98" x2="396" y2="98" stroke="#dc2626" stroke-width="2"/><polygon points="398,98 390,93 390,103" fill="#dc2626"/>
            <text x="348" y="90" text-anchor="middle" font-size="9.6" font-weight="900" fill="#dc2626">${stage >= 1 ? '+0.527 V (1e)' : 'E°(Cu⁺/Cu) = ?'}</text>
            <path d="M 82 118 Q 260 164 438 118" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="5,3"/>
            <text x="260" y="152" text-anchor="middle" font-size="9.6" font-weight="850" fill="#0284c7">Quá trình gộp 2e: E°(Cu²⁺/Cu) = +0.340 V ⇒ 2×0.340 = 1×0.153 + 1×E°(Cu⁺/Cu)</text>
            <text x="260" y="186" text-anchor="middle" font-size="10" font-weight="850" fill="#7c3aed">${stage >= 2 ? 'Tự phân hủy 2Cu⁺ ⇌ Cu²⁺ + Cu (n = 1e): ΔE° = 0.527 − 0.153 = +0.374 V > 0' : 'Vì E°(phải) > E°(trái) nên Cu⁺ tự phân hủy mạnh trong nước!'}</text>
            <text x="260" y="214" text-anchor="middle" font-size="10" font-weight="900" fill="#059669">${stage >= 3 ? 'log₁₀ K = (1 × 0.374) ÷ 0.0592' + (stage === 4 ? ' = 6.32 (K ≈ 2.08 × 10⁶)' : '') : 'Kéo thanh trượt nhiệt độ để kiểm tra hệ số Nernst'}</text>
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
        const gx0 = 64, gx1 = 304, gy0 = 206, gy1 = 58;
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

        const mainY = cfg.curves[0].fn(xVal);
        const cx = mapX(xVal), cy = mapY(mainY);

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4')}
          <rect x="14" y="42" width="308" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <line x1="${gx0}" y1="${gy1}" x2="${gx0}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
          <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
          ${stage >= 2 && cfg.guideLine ? cfg.guideLine(mapX, mapY, gx0, gx1, gy0, gy1) : ''}
          ${curvesSvg}
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>
          <text x="${gx0 - 6}" y="${gy1 + 4}" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--fg)">${cfg.yLbl}</text>
          <text x="${gx1}" y="${gy0 + 18}" text-anchor="end" font-size="9.3" font-weight="800" fill="var(--muted)">${cfg.xLbl}</text>

          <rect x="330" y="42" width="176" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="418" y="62" text-anchor="middle" font-size="10.2" font-weight="900" fill="#0284c7">${cfg.sideTitle}</text>
          <text x="418" y="92" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--fg)">${cfg.side1(xVal, mainY, stage)}</text>
          <text x="418" y="122" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0d9488">${stage >= 1 ? cfg.side2 : 'Đang khảo sát dữ kiện gốc'}</text>
          <text x="418" y="154" text-anchor="middle" font-size="9.6" font-weight="800" fill="#d97706">${stage >= 2 ? cfg.side3 : 'Mở Bước 2 để xem hằng số'}</text>
          <text x="418" y="194" text-anchor="middle" font-size="10.4" font-weight="900" fill="#059669">${stage === 4 ? cfg.ansShort : (stage === 3 ? cfg.side4 : '')}</text>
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
        const gx0 = 216, gx1 = 488, gy0 = 206, gy1 = 58;
        const mapX = (x) => gx0 + ((x - cfg.min) / (cfg.max - cfg.min)) * (gx1 - gx0);
        const mapY = (ly) => gy0 - ((clamp(ly, cfg.lyMin, cfg.lyMax) - cfg.lyMin) / (cfg.lyMax - cfg.lyMin)) * (gy0 - gy1);

        const usedLineYs = [];
        const linesSvg = cfg.lines.map(L => {
          const pts = [];
          for (let i = 0; i <= 60; i++) {
            const xx = cfg.min + (i / 60) * (cfg.max - cfg.min);
            pts.push(`${mapX(xx).toFixed(1)},${mapY(L.fn(xx)).toFixed(1)}`);
          }
          let lyPos = clamp(mapY(L.fn(cfg.max)) - 5, gy1 + 12, gy0 - 6);
          for (const py of usedLineYs) {
            if (Math.abs(lyPos - py) < 15) {
              lyPos = py - 16 >= gy1 + 12 ? py - 16 : py + 16;
            }
          }
          usedLineYs.push(lyPos);
          return `<polyline points="${pts.join(' ')}" fill="none" stroke="${L.col}" stroke-width="2.4"/><text x="${gx1 - 6}" y="${lyPos.toFixed(1)}" text-anchor="end" font-size="9.2" font-weight="850" fill="${L.col}">${L.lbl}</text>`;
        }).join('');

        const curX = mapX(pVal);
        const pptInfo = cfg.beakerState(pVal, stage);

        const foot = stage === 4
          ? bottomStage4Badge(cfg.stage4Banner)
          : bottomHintStrip(cfg.stageStrips[stage]);

        ui.svg.innerHTML = `
          ${topBanner(cfg.bannerLeft, 'Bước ' + stage + '/4')}
          <!-- Left Beaker with Precipitate / Complex Dissolution -->
          <rect x="14" y="42" width="160" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          <text x="94" y="60" text-anchor="middle" font-size="10.2" font-weight="850" fill="var(--fg)">${cfg.beakerTitle}</text>
          <path d="M 42 78 L 42 186 Q 42 194 50 194 L 138 194 Q 146 194 146 186 L 146 78" fill="none" stroke="var(--fg)" stroke-width="1.8"/>
          <rect x="44" y="102" width="100" height="90" rx="4" fill="${pptInfo.solCol}"/>
          ${pptInfo.pptH > 0 ? `<rect x="46" y="${192 - pptInfo.pptH}" width="96" height="${pptInfo.pptH}" rx="3" fill="${pptInfo.pptCol}"/>` : ''}
          <text x="94" y="140" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">${pptInfo.midTxt}</text>
          <text x="94" y="216" text-anchor="middle" font-size="9.4" font-weight="800" fill="${pptInfo.statusCol}">${pptInfo.subTxt}</text>

          <!-- Right Log-C Diagram -->
          <rect x="182" y="42" width="324" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
          ${stage >= 2 && cfg.windowRect ? cfg.windowRect(mapX, gy1, gy0) : ''}
          <line x1="${gx0}" y1="${gy1}" x2="${gx0}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
          <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.4"/>
          ${linesSvg}
          <line x1="${curX.toFixed(1)}" y1="${gy1}" x2="${curX.toFixed(1)}" y2="${gy0}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
          <text x="${gx0 - 6}" y="${gy1 + 4}" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--fg)">${cfg.yLbl}</text>
          <text x="${gx1}" y="${gy0 + 18}" text-anchor="end" font-size="9.3" font-weight="800" fill="var(--muted)">${cfg.xLbl}</text>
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
     ENGINE 405: GIẢI TRÌNH TỰ PEPTIT, VÒNG HAWORTH & TỔNG HỢP IBUPROFEN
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
          // 405-1: 6-slot hexapeptide sequencer with Edman, Trypsin, Chymotrypsin cuts
          const slots = [
            { pos: 1, rev: stage >= 1, name: 'Val', code: '3', col: '#0284c7' },
            { pos: 2, rev: stage >= 3, name: 'Phe', code: '6', col: '#7c3aed' },
            { pos: 3, rev: stage >= 2, name: 'Lys', code: '4', col: '#0d9488' },
            { pos: 4, rev: stage >= 3, name: 'Ala', code: '2', col: '#d97706' },
            { pos: 5, rev: stage >= 3, name: 'Glu', code: '5', col: '#dc2626' },
            { pos: 6, rev: stage >= 3, name: 'Gly', code: '1', col: '#059669' }
          ];
          const boxes = slots.map((sl, i) => {
            const x = 36 + i * 76;
            return `
              ${i > 0 ? `<line x1="${x - 16}" y1="118" x2="${x}" y2="118" stroke="var(--fg)" stroke-width="2.6"/>` : ''}
              <rect x="${x}" y="94" width="60" height="48" rx="8" fill="${sl.rev ? sl.col : 'var(--card)'}" stroke="${sl.rev ? sl.col : 'var(--border-bright)'}" stroke-width="1.8"/>
              <text x="${x + 30}" y="115" text-anchor="middle" font-size="10.8" font-weight="900" fill="${sl.rev ? '#fff' : 'var(--fg)'}">${sl.rev ? sl.name : 'Gốc #' + sl.pos}</text>
              <text x="${x + 30}" y="132" text-anchor="middle" font-size="9.4" font-weight="800" fill="${sl.rev ? '#fff' : 'var(--muted)'}">${sl.rev ? 'Mã: ' + sl.code : '?'}</text>
            `;
          }).join('');

          contentSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="36" y="64" font-size="10" font-weight="900" fill="#0284c7">Đầu N (–NH₂)</text>
            <text x="484" y="64" text-anchor="end" font-size="10" font-weight="900" fill="#059669">Đầu C (–COOH)</text>
            ${boxes}
            ${stage >= 1 ? `<line x1="104" y1="74" x2="104" y2="156" stroke="#0284c7" stroke-width="2" stroke-dasharray="4,2"/><text x="104" y="70" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0284c7">✂ Edman</text>` : ''}
            ${stage >= 2 ? `<line x1="256" y1="74" x2="256" y2="162" stroke="#0d9488" stroke-width="2.2" stroke-dasharray="4,2"/><text x="256" y="176" text-anchor="middle" font-size="9.3" font-weight="900" fill="#0d9488">✂ Trypsin (sau Lys → 3 + 3)</text>` : ''}
            ${stage >= 3 ? `<line x1="180" y1="74" x2="180" y2="156" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="4,2"/><text x="180" y="70" text-anchor="middle" font-size="9.2" font-weight="900" fill="#7c3aed">✂ Chymotrypsin (sau Phe)</text>` : ''}
            <text x="260" y="214" text-anchor="middle" font-size="9.8" font-weight="850" fill="var(--fg)">${stage >= 3 ? 'Chồng lấp mảnh T₂: Ala–Glu + Glu–Gly ⇒ Ala–Glu–Gly' : 'Quy ước: Gly=1, Ala=2, Val=3, Lys=4, Glu=5, Phe=6'}</text>
          `;
        } else if (cfg.mode === 'haworth') {
          // 405-2: Haworth alpha vs beta D-glucopyranose mutarotation
          const pctBeta = val;
          const rot = (pctBeta / 100) * 18.7 + (1 - pctBeta / 100) * 112.2;
          const drawPyranose = (cx, cy, isBeta, pct) => `
            <polygon points="${cx - 32},${cy - 22} ${cx + 22},${cy - 22} ${cx + 46},${cy + 4} ${cx + 22},${cy + 30} ${cx - 32},${cy + 30} ${cx - 52},${cy + 4}" fill="var(--card)" stroke="#0284c7" stroke-width="2"/>
            <circle cx="${cx + 22}" cy="${cy - 22}" r="8.5" fill="#dc2626"/><text x="${cx + 22}" y="${cy - 18.8}" text-anchor="middle" font-size="9.2" font-weight="900" fill="#fff">O</text>
            <!-- C5 CH2OH up -->
            <line x1="${cx - 32}" y1="${cy - 22}" x2="${cx - 32}" y2="${cy - 44}" stroke="var(--fg)" stroke-width="1.8"/>
            <text x="${cx - 32}" y="${cy - 48}" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--fg)">CH₂OH</text>
            <!-- C1 Anomeric OH (up for beta, down for alpha) -->
            <line x1="${cx + 46}" y1="${cy + 4}" x2="${cx + 46}" y2="${isBeta ? cy - 24 : cy + 32}" stroke="${isBeta ? '#059669' : '#d97706'}" stroke-width="2.4"/>
            <text x="${cx + 46}" y="${isBeta ? cy - 29 : cy + 44}" text-anchor="middle" font-size="9.8" font-weight="900" fill="${isBeta ? '#059669' : '#d97706'}">OH (${isBeta ? 'β' : 'α'})</text>
            <text x="${cx}" y="${cy + 62}" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">${isBeta ? 'β-D-Glucozơ (+18.7°)' : 'α-D-Glucozơ (+112.2°)'}</text>
            <text x="${cx}" y="${cy + 78}" text-anchor="middle" font-size="9.5" font-weight="900" fill="${isBeta ? '#059669' : '#d97706'}">Tỉ phần: ${pct.toFixed(1)}%</text>
          `;

          contentSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            ${drawPyranose(118, 122, false, 100 - pctBeta)}
            <text x="236" y="128" text-anchor="middle" font-size="16" font-weight="900" fill="#0284c7">⇌</text>
            <text x="236" y="146" text-anchor="middle" font-size="9.2" font-weight="800" fill="var(--muted)">Mở vòng &lt;0.01%</text>
            ${drawPyranose(352, 122, true, pctBeta)}
            <rect x="424" y="64" width="72" height="92" rx="8" fill="var(--card)" stroke="#7c3aed" stroke-width="1.5"/>
            <text x="460" y="84" text-anchor="middle" font-size="9.3" font-weight="850" fill="#7c3aed">Phân cực kế</text>
            <text x="460" y="114" text-anchor="middle" font-size="11.2" font-weight="900" fill="var(--fg)">+${rot.toFixed(1)}°</text>
            <text x="460" y="142" text-anchor="middle" font-size="9.1" font-weight="800" fill="#059669">Đích: +52.7°</text>
          `;
        } else if (cfg.mode === 'alkaline_pept') {
          // 405-3: Pentapeptide (Gly)2(Ala)2(Glu) + NaOH mass conservation
          contentSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="260" y="62" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">Sơ Đồ Bảo Toàn Khối Lượng &amp; Nhóm –COOH Khi Thủy Phân Kiềm Pentapeptit</text>
            <rect x="28" y="82" width="142" height="104" rx="8" fill="var(--card)" stroke="#0284c7" stroke-width="1.5"/>
            <text x="99" y="103" text-anchor="middle" font-size="10" font-weight="900" fill="#0284c7">0.10 mol (Gly)₂(Ala)₂Glu</text>
            <text x="99" y="123" text-anchor="middle" font-size="9.4" fill="var(--fg)">• 4 liên kết –CO–NH–</text>
            <text x="99" y="141" text-anchor="middle" font-size="9.4" font-weight="800" fill="#dc2626">• 2 đầu –COOH tự do!</text>
            <text x="99" y="162" text-anchor="middle" font-size="9.5" font-weight="850" fill="var(--muted)">${stage >= 1 ? 'M = 403 ⇒ m(P) = 40.3 g' : 'M = 2·75+2·89+147−4·18'}</text>

            <text x="184" y="136" text-anchor="middle" font-size="13" font-weight="900" fill="var(--fg)">+</text>
            <rect x="198" y="92" width="102" height="84" rx="8" fill="var(--card)" stroke="#d97706" stroke-width="1.5"/>
            <text x="249" y="116" text-anchor="middle" font-size="10" font-weight="900" fill="#d97706">0.70 mol NaOH</text>
            <text x="249" y="138" text-anchor="middle" font-size="9.3" fill="var(--fg)">${stage >= 2 ? 'Pư: 0.60 | Dư: 0.10' : 'm(NaOH) = 28.0 g'}</text>
            <text x="249" y="158" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0284c7">${stage >= 2 ? 'Tách 0.20 mol H₂O' : 'Đếm số NaOH phản ứng'}</text>

            <text x="316" y="136" text-anchor="middle" font-size="14" font-weight="900" fill="#059669">⟶</text>
            <rect x="332" y="82" width="158" height="104" rx="8" fill="var(--card)" stroke="#059669" stroke-width="1.6"/>
            <text x="411" y="102" text-anchor="middle" font-size="10" font-weight="900" fill="#059669">Rắn khan sau cô cạn</text>
            <text x="411" y="122" text-anchor="middle" font-size="9.3" fill="var(--fg)">0.20 GlyNa + 0.20 AlaNa</text>
            <text x="411" y="140" text-anchor="middle" font-size="9.3" font-weight="800" fill="#7c3aed">+ 0.10 GluNa₂ (2 Na!)</text>
            <text x="411" y="158" text-anchor="middle" font-size="9.3" fill="var(--fg)">+ 0.10 mol NaOH dư</text>
            <text x="411" y="177" text-anchor="middle" font-size="10" font-weight="900" fill="#059669">${stage === 4 ? 'm = 64.7 g' : (stage === 3 ? '40.3 + 28.0 − 0.20×18' : 'm = ? g')}</text>
          `;
        } else {
          // 405-4: BHC 3-Step Green Ibuprofen Cascade
          const steps = [
            { t: 'Isobutylbenzen', sub: '1.000 kmol (134.0 kg)', h: 'Nguyên liệu đầu', col: '#0284c7', ok: true },
            { t: 'Bước 1: Friedel–Crafts', sub: '+(CH₃CO)₂O / HF', h: 'h₁ = 90.0%', col: '#0d9488', ok: stage >= 1 },
            { t: 'Bước 2: Hiđro hóa', sub: '+H₂ / Raney-Ni', h: 'h₂ = 98.0%', col: '#d97706', ok: stage >= 2 },
            { t: 'Bước 3: Cacbonyl hóa', sub: '+CO / xúc tác Pd', h: stage === 4 ? '174.42 kg Ibuprofen' : 'h₃ = 96.0%', col: '#059669', ok: stage >= 3 }
          ];
          contentSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="260" y="62" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">Dây Chuyền Hóa Học Xanh BHC 3 Bước Tổng Hợp Hoạt Chất Ibuprofen</text>
            ${steps.map((s, i) => {
              const x = 24 + i * 121;
              return `
                ${i > 0 ? `<line x1="${x - 13}" y1="128" x2="${x}" y2="128" stroke="var(--fg)" stroke-width="2"/>` : ''}
                <rect x="${x}" y="82" width="108" height="96" rx="8" fill="var(--card)" stroke="${s.ok ? s.col : 'var(--border)'}" stroke-width="1.8"/>
                <text x="${x + 54}" y="104" text-anchor="middle" font-size="9.4" font-weight="900" fill="${s.col}">${s.t}</text>
                <text x="${x + 54}" y="128" text-anchor="middle" font-size="9.1" fill="var(--fg)">${s.sub}</text>
                <text x="${x + 54}" y="156" text-anchor="middle" font-size="9.6" font-weight="900" fill="${s.col}">${s.h}</text>
              `;
            }).join('')}
            <text x="260" y="210" text-anchor="middle" font-size="9.8" font-weight="850" fill="#7c3aed">${stage >= 3 ? 'H(tổng) = 0.90 × 0.98 × 0.96 = 84.672% • Độ kinh tế nguyên tử AE = 77.4%' : 'Bảo toàn 1 : 1 khung nhân thơm từ C₁₀H₁₄ (M = 134) sang Ibuprofen C₁₃H₁₈O₂ (M = 206)'}</text>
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
     ENGINE 406: PHỔ KHỐI EI-MS, PHỔ HỒNG NGOẠI IR & ĐỘ BẤT BÃO HÒA DBE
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
          // 406-1: Combined IR Transmittance (left) + EI-MS m/z Stick Spectrum (right)
          // Left IR plot x=46..234, y=62..196 (wavenumber 3600 -> 1000 cm-1)
          const irPts = [];
          for (let i = 0; i <= 64; i++) {
            const wn = 3600 - (i / 64) * 2600;
            const dipCO = 78 * Math.exp(-Math.pow((wn - 1718) / 38, 2));
            const dipCH = 36 * Math.exp(-Math.pow((wn - 2960) / 70, 2));
            const pctT = 92 - dipCO - dipCH;
            const px = 46 + (i / 64) * 188;
            const py = 196 - (pctT / 100) * 130;
            irPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
          }

          // Right MS stick plot x=284..488, y=62..196 (m/z 10..100)
          const msPeaks = [
            { mz: 15, h: 18, lbl: '15' },
            { mz: 29, h: 22, lbl: '29' },
            { mz: 43, h: 100, lbl: '43 (Base)', col: '#dc2626' },
            { mz: 58, h: 38, lbl: stage >= 3 ? '58 (McLafferty)' : 'm(Mc) = ?', col: '#7c3aed' },
            { mz: 71, h: 16, lbl: '71' },
            { mz: 86, h: 28, lbl: '86 (M⁺•)', col: '#0284c7' }
          ];
          const mapMz = (m) => 284 + ((m - 10) / 90) * 204;
          const sticks = msPeaks.map(pk => {
            const x = mapMz(pk.mz);
            const yTop = 196 - (pk.h / 100) * 124;
            const c = pk.col || 'var(--fg)';
            return `
              <line x1="${x.toFixed(1)}" y1="196" x2="${x.toFixed(1)}" y2="${yTop.toFixed(1)}" stroke="${c}" stroke-width="${pk.col ? 3 : 1.8}"/>
              ${pk.col ? `<text x="${x.toFixed(1)}" y="${(yTop - 5).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="900" fill="${c}">${pk.lbl}</text>` : ''}
            `;
          }).join('');

          const curX = mapMz(clamp(cursor, 10, 100));

          specSvg = `
            <rect x="14" y="42" width="232" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="130" y="58" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">Phổ Hồng Ngoại IR (%T)</text>
            <line x1="46" y1="64" x2="46" y2="196" stroke="var(--fg)" stroke-width="1.2"/>
            <line x1="46" y1="196" x2="234" y2="196" stroke="var(--fg)" stroke-width="1.2"/>
            <polyline points="${irPts.join(' ')}" fill="none" stroke="#0d9488" stroke-width="2.1"/>
            ${stage >= 2 ? `<text x="182" y="212" text-anchor="middle" font-size="9.2" font-weight="900" fill="#dc2626">1718 cm⁻¹ (C=O xeton)</text>` : `<text x="140" y="212" text-anchor="middle" font-size="9.2" fill="var(--muted)">3600 ⟶ 1000 cm⁻¹</text>`}
            <text x="130" y="227" text-anchor="middle" font-size="9.1" fill="var(--muted)">Không có O–H (3300) &amp; CHO (2720)</text>

            <rect x="254" y="42" width="252" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="380" y="58" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fg)">Phổ Khối EI-MS (Cường độ %)</text>
            <line x1="284" y1="64" x2="284" y2="196" stroke="var(--fg)" stroke-width="1.2"/>
            <line x1="284" y1="196" x2="488" y2="196" stroke="var(--fg)" stroke-width="1.2"/>
            ${sticks}
            <line x1="${curX.toFixed(1)}" y1="66" x2="${curX.toFixed(1)}" y2="196" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3,3"/>
            <text x="386" y="214" text-anchor="middle" font-size="9.3" font-weight="800" fill="var(--muted)">Trục tỉ số khối / điện tích m/z (con trỏ: ${cursor})</text>
            <text x="386" y="228" text-anchor="middle" font-size="9.3" font-weight="850" fill="#0284c7">${stage >= 1 ? 'CTPT: C₅H₁₀O (DBE = 1)' : 'M⁺• = 86 • %C = 69.77%, %H = 11.63%'}</text>
          `;
        } else if (cfg.mode === 'isotope_ms') {
          // 406-2: M : M+2 : M+4 Isotope Multiplet for C2H4BrCl
          const bars = [
            { mz: 142, tag: '[M]⁺• (³⁵Cl + ⁷⁹Br)', rel: 75, ratioTxt: stage >= 1 ? '3/8' : '?' },
            { mz: 144, tag: '[M+2]⁺• (³⁵Cl⁸¹Br + ³⁷Cl⁷⁹Br)', rel: 100, ratioTxt: stage >= 2 ? '4/8 (Base cụm)' : '?' },
            { mz: 146, tag: '[M+4]⁺• (³⁷Cl + ⁸¹Br)', rel: 25, ratioTxt: stage >= 3 ? '1/8' : '?' }
          ];
          specSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="260" y="61" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">Vân Tay Đồng Vị Halogen Của C₂H₄BrCl Trên Cụm Ion Phân Tử EI-MS</text>
            <line x1="62" y1="74" x2="62" y2="198" stroke="var(--fg)" stroke-width="1.4"/>
            <line x1="62" y1="198" x2="466" y2="198" stroke="var(--fg)" stroke-width="1.4"/>
            ${bars.map((b, i) => {
              const x = 136 + i * 124;
              const h = stage === 0 ? 55 : Math.round(b.rel * 1.08);
              const col = ['#0284c7', '#dc2626', '#7c3aed'][i];
              return `
                <rect x="${x - 16}" y="${198 - h}" width="32" height="${h}" rx="4" fill="${col}" opacity="${stage === 0 ? 0.35 : 0.9}"/>
                <text x="${x}" y="${192 - h}" text-anchor="middle" font-size="9.6" font-weight="900" fill="${col}">${b.ratioTxt}</text>
                <text x="${x}" y="214" text-anchor="middle" font-size="9.8" font-weight="900" fill="var(--fg)">m/z = ${b.mz}</text>
                <text x="${x}" y="228" text-anchor="middle" font-size="9.0" font-weight="750" fill="var(--muted)">${b.tag}</text>
              `;
            }).join('')}
          `;
        } else if (cfg.mode === 'dbe_calc') {
          // 406-3: DBE & Nitrogen Rule structural decomposer for C12H17ClN2O2
          const stepCur = Math.max(stage, Math.round(cursor));
          specSvg = `
            <rect x="14" y="42" width="492" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="260" y="62" text-anchor="middle" font-size="10.5" font-weight="900" fill="var(--fg)">Giải Mã Độ Bất Bão Hòa DBE &amp; Quy Tắc Nitơ Cho C₁₂H₁₇ClN₂O₂</text>
            <rect x="30" y="78" width="214" height="136" rx="8" fill="var(--card)" stroke="#0284c7" stroke-width="1.4"/>
            <text x="137" y="98" text-anchor="middle" font-size="10" font-weight="900" fill="#0284c7">Kiểm toán hóa trị (Mức quét: ${Math.round(cursor)}/4)</text>
            <text x="137" y="120" text-anchor="middle" font-size="9.5" font-weight="${stepCur >= 1 ? '850' : '600'}" fill="var(--fg)">• Cacbon (hóa trị 4): C = 12</text>
            <text x="137" y="139" text-anchor="middle" font-size="9.5" font-weight="${stepCur >= 1 ? '850' : '600'}" fill="#0284c7">• H + Halogen (hóa trị 1): 17 + 1 = 18</text>
            <text x="137" y="158" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706">• Nitơ (hóa trị 3): N = 2 (trừ N!)</text>
            <text x="137" y="177" text-anchor="middle" font-size="9.5" fill="var(--muted)">• Oxy (hóa trị 2): O = 2 (không đổi DBE)</text>
            <text x="137" y="199" text-anchor="middle" font-size="9.8" font-weight="900" fill="#059669">${stage >= 2 ? 'DBE = 12 + 1 − (18 − 2)/2' : 'DBE = C + 1 − (H + X − N)/2'}</text>

            <rect x="262" y="78" width="228" height="136" rx="8" fill="var(--card)" stroke="#7c3aed" stroke-width="1.4"/>
            <text x="376" y="98" text-anchor="middle" font-size="10" font-weight="900" fill="#7c3aed">Đối chiếu cấu trúc &amp; Quy tắc Nitơ</text>
            <polygon points="322,126 340,116 358,126 358,146 340,156 322,146" fill="none" stroke="#0284c7" stroke-width="2" opacity="${stage >= 3 ? '1' : '0.35'}"/>
            <circle cx="340" cy="136" r="10" fill="none" stroke="#0284c7" stroke-width="1.5" opacity="${stage >= 3 ? '1' : '0.35'}"/>
            <text x="422" y="132" text-anchor="middle" font-size="9.5" font-weight="850" fill="#0284c7">${stage >= 3 ? 'Vòng thơm: 1 vòng + 3π' : 'Khung thơm + nhóm chức ?'}</text>
            <text x="422" y="152" text-anchor="middle" font-size="9.5" font-weight="850" fill="#dc2626">${stage >= 3 ? 'Nhóm amit –CONH–: +1π' : 'Tự cộng tổng vòng + π!'}</text>
            <text x="376" y="182" text-anchor="middle" font-size="9.4" fill="var(--muted)">Nhóm –OH, –Cl, amin no: không góp π</text>
            <text x="376" y="201" text-anchor="middle" font-size="9.8" font-weight="900" fill="#059669">${stage >= 3 ? 'Quy tắc Nitơ: 2 N (chẵn) ⇒ M = 256 (chẵn)' : 'Kiểm tra tính chẵn lẻ khối lượng phân tử'}</text>
          `;
        } else {
          // 406-4: Hooke IR Isotope Shift C-H (3020 cm-1) vs C-D (2216 cm-1)
          const isDeut = cursor >= 1.5;
          const gx0 = 224, gx1 = 488, gy0 = 198, gy1 = 62;
          const mapW = (w) => gx0 + ((3500 - w) / 1700) * (gx1 - gx0);
          const ptsCH = [], ptsCD = [];
          for (let i = 0; i <= 70; i++) {
            const w = 3500 - (i / 70) * 1700;
            const yCH = gy1 + 12 + 106 * Math.exp(-Math.pow((w - 3020) / 36, 2));
            const yCD = gy1 + 12 + 106 * Math.exp(-Math.pow((w - 2216) / 36, 2));
            ptsCH.push(`${mapW(w).toFixed(1)},${yCH.toFixed(1)}`);
            ptsCD.push(`${mapW(w).toFixed(1)},${yCD.toFixed(1)}`);
          }

          specSvg = `
            <rect x="14" y="42" width="182" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="105" y="60" text-anchor="middle" font-size="10.1" font-weight="900" fill="var(--fg)">Dao động tử điều hòa Hooke</text>
            <circle cx="58" cy="126" r="20" fill="#334155"/><text x="58" y="130" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">¹²C</text>
            <polyline points="78,126 88,118 98,134 108,118 118,134 128,118 136,126" fill="none" stroke="#d97706" stroke-width="2.2"/>
            <circle cx="152" cy="126" r="${isDeut ? 16 : 12}" fill="${isDeut ? '#dc2626' : '#0284c7'}"/>
            <text x="152" y="130" text-anchor="middle" font-size="9.6" font-weight="900" fill="#fff">${isDeut ? '²D' : '¹H'}</text>
            <text x="105" y="172" text-anchor="middle" font-size="9.6" font-weight="850" fill="var(--fg)">${stage >= 1 ? (isDeut ? 'μ₂ = 12×2/(12+2) = 12/7 u' : 'μ₁ = 12×1/(12+1) = 12/13 u') : 'μ = m₁m₂ / (m₁ + m₂)'}</text>
            <text x="105" y="196" text-anchor="middle" font-size="9.5" font-weight="850" fill="#7c3aed">${stage >= 2 ? 'ν̃₂ / ν̃₁ = √(μ₁ / μ₂) = √(7/13)' : 'Hằng số lực lò xo k không đổi'}</text>
            <text x="105" y="218" text-anchor="middle" font-size="9.2" fill="var(--muted)">m = ${cursor.toFixed(2)} u</text>

            <rect x="204" y="42" width="302" height="192" rx="10" fill="var(--card-alt)" stroke="var(--border)" stroke-width="1.1"/>
            <text x="355" y="59" text-anchor="middle" font-size="10.1" font-weight="900" fill="var(--fg)">Dịch Chuyển Đỉnh Hấp Thụ IR (%T)</text>
            <line x1="${gx0}" y1="${gy1}" x2="${gx0}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.2"/>
            <line x1="${gx0}" y1="${gy0}" x2="${gx1}" y2="${gy0}" stroke="var(--fg)" stroke-width="1.2"/>
            <polyline points="${ptsCH.join(' ')}" fill="none" stroke="#0284c7" stroke-width="2.2"/>
            <text x="${mapW(3020).toFixed(1)}" y="${gy0 - 6}" text-anchor="middle" font-size="9.2" font-weight="900" fill="#0284c7">C–¹H: 3020</text>
            ${stage >= 2 || isDeut ? `<polyline points="${ptsCD.join(' ')}" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="${stage === 4 ? 'none' : '4,3'}"/><text x="${mapW(2216).toFixed(1)}" y="${gy0 - 6}" text-anchor="middle" font-size="9.2" font-weight="900" fill="#dc2626">${stage === 4 ? 'C–²D: 2216' : 'C–²D: ? cm⁻¹'}</text>` : ''}
            <text x="${gx1}" y="${gy0 + 18}" text-anchor="end" font-size="9.2" font-weight="800" fill="var(--muted)">Số sóng ν̃ giảm dần: 3500 ⟶ 1800 cm⁻¹</text>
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
    windowRect: (mapX, gy1, gy0) => `<line x1="${mapX(5.0).toFixed(1)}" y1="${gy1}" x2="${mapX(5.0).toFixed(1)}" y2="${gy0}" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,2"/><text x="${mapX(5.0) + 5}" y="${gy1 + 13}" font-size="9.1" font-weight="900" fill="#d97706">Ngưỡng đỏ gạch pAg = 5.0</text>`,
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
    bannerLeft: '(R)-2-bromobutan + NaCN / DMSO → 92% Sₙ2 (nghịch đảo Walden) + 8% Racemic hóa',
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
    windowRect: (mapX, gy1, gy0) => `
      <rect x="${mapX(3.333).toFixed(1)}" y="${gy1}" width="${(mapX(9.0) - mapX(3.333)).toFixed(1)}" height="${gy0 - gy1}" fill="rgba(16,185,129,0.13)"/>
      <text x="${((mapX(3.333) + mapX(9.0)) / 2).toFixed(1)}" y="${gy1 + 14}" text-anchor="middle" font-size="9.2" font-weight="900" fill="#059669">Cửa sổ tách sạch [3.33 .. 9.00]</text>
    `,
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
      'Bước 0: Phân tích công thức phân tử C₁₂H₁₇ClN₂O₂ chứa đủ 5 nguyên tố C, H, Cl, N, O',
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
})();
