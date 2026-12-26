/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO v6.0 — COMPLETE 52-TOPIC & 20-EXAM-SET EXPANSION
   • 10 Bộ Sinh Bài Tập Biến Số Động Mới (113, 215, 309–312, 409–412)
   • 4 Bộ Đề Thi Olympiad Cấp 3 & Cấp 4 Mới (32 Câu Hỏi Chuyên Sâu)
   • Cân Bằng Trọn Vẹn 4 Cấp Độ: 5 + 5 + 5 + 5 = 20 Bộ Đề (160 Câu Hỏi)
   ========================================================================== */

(function () {
  const frac = function (n, d) {
    return '<span class="m-frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  };
  const rxn = function (cond) {
    return '<span class="chem-arrow">' + (cond ? '<span class="cond">' + cond + '</span>' : '') + '<span class="arr">⟶</span></span>';
  };
  const eqRxn = function (cond) {
    return '<span class="chem-arrow">' + (cond ? '<span class="cond">' + cond + '</span>' : '') + '<span class="arr">⇌</span></span>';
  };

  const ensureRng = function (rng) {
    return (rng && typeof rng.pick === 'function' && typeof rng.int === 'function')
      ? rng
      : {
          next: function () { return Math.random(); },
          int: function (min, max) { return min + Math.floor(Math.random() * (max - min + 1)); },
          pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; }
        };
  };

  const buildDrill = function (cfg) {
    const unit = cfg.unit || '';
    const hints = Array.isArray(cfg.hints) ? cfg.hints : [];
    const hintHtml = cfg.hintHtml || hints.map(function (h, idx) {
      return '<b>Gợi ý ' + String(idx + 1) + ':</b> ' + h;
    }).join('<br/>');
    return {
      title: cfg.title,
      statementHtml: cfg.statementHtml,
      unit: unit,
      answerUnit: unit,
      answerPlaceholder: cfg.answerPlaceholder || (unit ? 'Nhập kết quả (' + unit + ')...' : 'Nhập kết quả số...'),
      acceptedAnswers: cfg.acceptedAnswers,
      tolerance: cfg.tolerance,
      answerTolerance: cfg.tolerance,
      answerDisplay: cfg.answerDisplay,
      finalAnswerHtml: '<b>' + cfg.answerDisplay + (unit ? ' ' + unit : '') + '</b>',
      hints: hints,
      hintHtml: hintHtml,
      solutionHtml: cfg.solutionHtml
    };
  };

  /* ========================================================================
     PHẦN 1: 10 BỘ SINH BÀI TẬP BIẾN SỐ ĐỘNG MỚI (113, 215, 309–312, 409–412)
     ======================================================================== */
  const V60_DRILL_GENERATORS = {
    // 113: Cầu nối C% ↔ C_M theo khối lượng riêng D & Pha loãng trong bình định mức
    113: function (rng) {
      rng = ensureRng(rng);
      const stocks = [
        { name: 'axit sunfuric H₂SO₄', formula: 'H₂SO₄', mw: 98.0, cPct: 98.0, d: 1.84, c1: 18.40 },
        { name: 'axit clohiđric HCl', formula: 'HCl', mw: 36.5, cPct: 36.5, d: 1.18, c1: 11.80 },
        { name: 'axit nitric HNO₃', formula: 'HNO₃', mw: 63.0, cPct: 63.0, d: 1.40, c1: 14.00 },
        { name: 'kiềm natri hiđroxit NaOH', formula: 'NaOH', mw: 40.0, cPct: 32.0, d: 1.35, c1: 10.80 }
      ];
      const plans = [
        { vFlask: 250, v1: 12.5, df: 20 },
        { vFlask: 250, v1: 25.0, df: 10 },
        { vFlask: 500, v1: 25.0, df: 20 },
        { vFlask: 500, v1: 50.0, df: 10 },
        { vFlask: 1000, v1: 25.0, df: 40 },
        { vFlask: 1000, v1: 50.0, df: 20 }
      ];
      const st = rng.pick(stocks);
      const pl = rng.pick(plans);
      const c2 = +(st.c1 / pl.df).toFixed(3);
      const c2Disp = Number.isInteger(c2 * 100) ? c2.toFixed(2) : c2.toFixed(3);
      const nSolute = +(st.c1 * pl.v1 / 1000).toFixed(4);
      const ansStr = Number.isInteger(pl.v1) ? String(pl.v1) : pl.v1.toFixed(1);
      const acc = Array.from(new Set([ansStr, pl.v1.toFixed(1), pl.v1.toFixed(2), ansStr.replace('.', ','), pl.v1.toFixed(1).replace('.', ',')]));

      return buildDrill({
        title: 'Cầu Nối C% ↔ C_M Theo Khối Lượng Riêng D & Pha Chế Bình Định Mức ' + st.formula,
        statementHtml: 'Nhãn chai dung dịch ' + st.name + ' đặc trong phòng thí nghiệm ghi nồng độ phần trăm <code>C% = ' + st.cPct.toFixed(1) + '%</code> và khối lượng riêng <code>D = ' + st.d.toFixed(2) + ' g/mL</code> (biết <code>M(' + st.formula + ') = ' + st.mw.toFixed(1) + ' g/mol</code>). Để pha chế chính xác <code>' + pl.vFlask + '.0 mL</code> dung dịch <code>' + st.formula + ' ' + c2Disp + ' M</code> trong bình định mức, học sinh cần đong bao nhiêu <code>mL</code> dung dịch <code>' + st.formula + '</code> đặc từ chai gốc?',
        unit: 'mL',
        answerPlaceholder: 'Nhập thể tích dung dịch đặc cần lấy (mL)...',
        acceptedAnswers: acc,
        tolerance: { value: pl.v1, relTol: 0.004, absTol: 0.08 },
        answerDisplay: ansStr,
        hints: [
          'Chuyển đổi nồng độ chai gốc từ <code>C%</code> sang nồng độ mol <code>C₁</code> bằng công thức cầu nối <code>C₁ = (10 · C% · D) ÷ M</code>.',
          'Thay số cho <code>' + st.formula + '</code>: <code>C₁ = (10 × ' + st.cPct.toFixed(1) + ' × ' + st.d.toFixed(2) + ') ÷ ' + st.mw.toFixed(1) + ' = ' + st.c1.toFixed(2) + ' M</code>.',
          'Áp dụng bảo toàn số mol chất tan khi pha loãng: <code>C₁ · V₁ = C₂ · V₂ ⇒ V₁ = (' + c2Disp + ' × ' + pl.vFlask + '.0) ÷ ' + st.c1.toFixed(2) + '</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Thiết lập cầu nối chuyển đổi <code>C% ↔ C<sub>M</sub></code> của dung dịch đặc gốc):</b> Xét <code>1.00 L = 1000 mL</code> dung dịch <code>' + st.formula + '</code> đặc trong chai: khối lượng dung dịch là <code>1000 · D (g)</code>, khối lượng chất tan nguyên chất là <code>1000 · D · (C% ÷ 100) = 10 · C% · D (g)</code>. Chia cho khối lượng mol <code>M = ' + st.mw.toFixed(1) + ' g/mol</code> ta được công thức chuẩn:</p>' +
          '<div class="math-block"><code>C₁</code> = ' + frac('10 · C% · D', 'M') + ' = ' + frac('10 × ' + st.cPct.toFixed(1) + ' × ' + st.d.toFixed(2), st.mw.toFixed(1)) + ' = <code>' + st.c1.toFixed(2) + ' M</code></div>' +
          '<p><b>Bước 2 (Bảo toàn số mol chất tan khi pha loãng trong bình định mức):</b> Khi rót từ từ phần dung dịch đặc thể tích <code>V₁ (mL)</code> vào nước cất rồi định mức đến vạch <code>V₂ = ' + pl.vFlask + '.0 mL</code>, lượng chất tan <code>' + st.formula + '</code> không đổi (<code>n₁ = n₂ = ' + nSolute + ' mol</code>):</p>' +
          '<div class="math-block"><code>C₁ · V₁ = C₂ · V₂</code> &nbsp;⇒&nbsp; <code>V₁</code> = ' + frac('C₂ · V₂', 'C₁') + '</div>' +
          '<p><b>Bước 3 (Thay số chi tiết từng đại lượng):</b> Giữ đồng nhất đơn vị thể tích theo <code>mL</code> ở cả tử số và vế trái:</p>' +
          '<div class="math-block"><code>V₁</code> = ' + frac(c2Disp + ' M × ' + pl.vFlask + '.0 mL', st.c1.toFixed(2) + ' M') + ' = <b>' + ansStr + ' mL</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng quy tắc an toàn thực nghiệm &amp; Cảnh báo bẫy):</b> Kiểm tra khối lượng dung dịch đặc đã lấy: <code>' + ansStr + ' mL × ' + st.d.toFixed(2) + ' g/mL × ' + st.cPct.toFixed(1) + '% = ' + (nSolute * st.mw).toFixed(2) + ' g</code> ứng với <code>' + nSolute + ' mol</code> trong <code>' + (pl.vFlask / 1000).toFixed(3) + ' L</code> (đúng bằng <code>' + c2Disp + ' M</code>!). <i>Bẫy thường gặp:</i> Quên hệ số <code>10</code> trong công thức <code>10 · C% · D ÷ M</code> hoặc rót nước trực tiếp vào axit đặc thay vì rót chậm axit đặc vào nước cất!</p>'
      });
    },

    // 215: Bài toán hai phần hỗn hợp kim loại (Na/K/Ba) – Al vào nước dư so với kiềm NaOH dư
    215: function (rng) {
      rng = ensureRng(rng);
      const metals = [
        { sym: 'Na', name: 'natri', mw: 23.0, z: 1, ionEq: 'Na + H₂O ⟶ NaOH + ½H₂↑' },
        { sym: 'K', name: 'kali', mw: 39.0, z: 1, ionEq: 'K + H₂O ⟶ KOH + ½H₂↑' },
        { sym: 'Ba', name: 'bari', mw: 137.0, z: 2, ionEq: 'Ba + 2H₂O ⟶ Ba(OH)₂ + H₂↑' }
      ];
      const mt = rng.pick(metals);
      const nOH = rng.pick([0.08, 0.10, 0.12, 0.16, 0.20]);
      const nM = +(nOH / mt.z).toFixed(3);
      const nAlRem = rng.pick([0.06, 0.08, 0.10, 0.12, 0.14]);
      const nAl = +(nOH + nAlRem).toFixed(3);
      const nH2_1 = +(2.0 * nOH).toFixed(2);
      const nH2_2 = +(nH2_1 + 1.5 * nAlRem).toFixed(2);
      const mHalf = +(nM * mt.mw + nAl * 27.0).toFixed(2);
      const mTotal = +(2 * mHalf).toFixed(2);
      const ansStr = Number.isInteger(mTotal) ? mTotal.toFixed(1) : Number(mTotal.toFixed(2)).toString();
      const acc = Array.from(new Set([ansStr, mTotal.toFixed(2), ansStr.replace('.', ','), mTotal.toFixed(2).replace('.', ',')]));

      return buildDrill({
        title: 'Hai Phần Hỗn Hợp ' + mt.sym + ' – Al Hòa Vào Nước Dư So Với Dung Dịch NaOH Dư',
        statementHtml: 'Chia hỗn hợp đồng nhất gồm kim loại <b>' + mt.name + ' (<code>' + mt.sym + ' = ' + mt.mw.toFixed(1) + '</code>)</b> và <b>nhôm (<code>Al = 27.0</code>)</b> thành <b>hai phần bằng nhau</b>. <b>Phần 1</b> cho vào lượng nước lấy dư, sau khi phản ứng ngừng hoàn toàn thu được <code>' + nH2_1.toFixed(2) + ' mol</code> khí <code>H₂</code> và còn lại một phần chất rắn không tan. <b>Phần 2</b> cho vào dung dịch <code>NaOH</code> lấy dư thấy tan hết hoàn toàn, thu được <code>' + nH2_2.toFixed(2) + ' mol</code> khí <code>H₂</code>. Tính tổng khối lượng của <b>cả hỗn hợp ban đầu</b> (gồm cả hai phần, theo đơn vị <code>g</code>).',
        unit: 'g',
        answerPlaceholder: 'Nhập tổng khối lượng hỗn hợp ban đầu (g)...',
        acceptedAnswers: acc,
        tolerance: { value: mTotal, relTol: 0.004, absTol: 0.06 },
        answerDisplay: ansStr,
        hints: [
          'Ở Phần 1 còn chất rắn không tan chứng tỏ <code>Al</code> còn dư và toàn bộ <code>OH⁻</code> sinh ra từ <code>' + mt.sym + '</code> (<code>n(OH⁻) = ' + mt.z + ' · n(' + mt.sym + ')</code>) đã bị tiêu thụ hết để hòa tan một phần <code>Al</code>.',
          'Tổng <code>H₂</code> ở Phần 1 thỏa mãn <code>n₁(H₂) = 0.5 · n(OH⁻) + 1.5 · n(OH⁻) = 2.0 · n(OH⁻) = ' + nH2_1.toFixed(2) + ' mol ⇒ n(OH⁻) = ' + nOH.toFixed(2) + ' mol</code> (tức <code>n(' + mt.sym + ') = ' + nM + ' mol</code> mỗi phần).',
          'Độ chênh khí <code>n₂(H₂) − n₁(H₂) = ' + (nH2_2 - nH2_1).toFixed(2) + ' mol</code> đúng bằng <code>1.5 · n(Al dư ở P1)</code>; tìm tổng <code>n(Al)</code> một phần rồi <b>nhân đôi</b> cho cả hai phần!'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Biện luận chất dư ở Phần 1 &amp; Thiết lập hệ thức mol <code>OH⁻</code>):</b> Gọi <code>x = n(' + mt.sym + ')</code> và <code>y = n(Al)</code> trong <b>một phần</b>. Khi cho Phần 1 vào nước dư, <code>' + mt.sym + '</code> tan hết tạo <code>n(OH⁻) = ' + mt.z + 'x (mol)</code> và giải phóng <code>0.5 · (' + mt.z + 'x) mol H₂</code>. Vì sau phản ứng vẫn còn chất rắn không tan (<code>Al</code> dư) và ở Phần 2 lượng khí tăng lên (<code>' + nH2_2.toFixed(2) + ' &gt; ' + nH2_1.toFixed(2) + '</code>), toàn bộ <code>' + mt.z + 'x mol OH⁻</code> ở Phần 1 đã hòa tan vừa đúng <code>' + mt.z + 'x mol Al</code> theo tỉ lệ <code>1 : 1</code>:</p>' +
          '<div class="math-block"><code>' + mt.ionEq + '</code><br/><code>Al + OH⁻ + H₂O</code> ' + rxn('') + ' <code>AlO₂⁻ + 1.5 H₂↑</code> &nbsp;⇒&nbsp; <code>n₁(H₂) = 0.5(' + mt.z + 'x) + 1.5(' + mt.z + 'x) = 2.0 · (' + mt.z + 'x)</code></div>' +
          '<p><b>Bước 2 (Giải số mol từng kim loại trong một phần từ độ chênh khí <code>Δn(H₂)</code>):</b> Từ Phần 1 rút ngay <code>' + mt.z + 'x = ' + nH2_1.toFixed(2) + ' ÷ 2.0 = ' + nOH.toFixed(2) + ' mol ⇒ x = n(' + mt.sym + ') = ' + nM + ' mol</code>. Sang Phần 2 dùng <code>NaOH</code> dư, phần nhôm còn sót của Phần 1 là <code>(y − ' + nOH.toFixed(2) + ') mol</code> tan nốt sinh thêm lượng khí chênh lệch:</p>' +
          '<div class="math-block"><code>Δn(H₂) = n₂(H₂) − n₁(H₂) = ' + nH2_2.toFixed(2) + ' − ' + nH2_1.toFixed(2) + ' = ' + (nH2_2 - nH2_1).toFixed(2) + ' mol = 1.5 · (y − ' + nOH.toFixed(2) + ')</code><br/>⇒&nbsp; <code>y − ' + nOH.toFixed(2) + ' = ' + nAlRem.toFixed(2) + ' mol</code> &nbsp;⇒&nbsp; <code>y = n(Al) = ' + nAl.toFixed(2) + ' mol</code></div>' +
          '<p><b>Bước 3 (Tính khối lượng một phần &amp; Nhân đôi cho toàn bộ hỗn hợp ban đầu):</b></p>' +
          '<div class="math-block"><code>m<sub>1 phần</sub> = ' + nM + ' × ' + mt.mw.toFixed(1) + ' + ' + nAl.toFixed(2) + ' × 27.0 = ' + (nM * mt.mw).toFixed(2) + ' + ' + (nAl * 27.0).toFixed(2) + ' = ' + mHalf.toFixed(2) + ' g</code><br/><code>m<sub>hỗn hợp đầu</sub> = 2 × ' + mHalf.toFixed(2) + '</code> = <b>' + ansStr + ' g</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng bảo toàn electron Phần 2 &amp; Cảnh báo bẫy):</b> Ở Phần 2: <code>' + mt.z + ' · n(' + mt.sym + ') + 3 · n(Al) = ' + nOH.toFixed(2) + ' + 3 × ' + nAl.toFixed(2) + ' = ' + (nOH + 3 * nAl).toFixed(2) + ' mol e = 2 · n₂(H₂) = 2 × ' + nH2_2.toFixed(2) + '</code> (khớp 100%!). <i>Bẫy kinh điển:</i> (1) Quên nhân <code>2</code> vì hỗn hợp ban đầu được chia làm hai phần bằng nhau; (2) Với <code>Ba</code> hóa trị II, quên hệ số <code>1 Ba</code> sinh tới <code>2 OH⁻</code> hòa tan được <code>2 Al</code>!</p>'
      });
    },

    // 309: Tự oxi hóa - khử song song tạo KCl, KClO và KClO3 khi sục Cl2 vào KOH đun ấm
    309: function (rng) {
      rng = ensureRng(rng);
      const nKClO = rng.pick([0.04, 0.06, 0.08, 0.09, 0.10, 0.12]);
      const nKClO3 = rng.pick([0.05, 0.06, 0.07, 0.08, 0.10, 0.12]);
      const nKCl = +(nKClO + 5 * nKClO3).toFixed(2);
      const nCl2 = +(nKClO + 3 * nKClO3).toFixed(2);
      const nKOHRem = rng.pick([0.10, 0.15, 0.20]);
      const nKOHInit = +(2 * nCl2 + nKOHRem).toFixed(2);
      const ansStr = nKClO3.toFixed(2);
      const acc = Array.from(new Set([ansStr, String(nKClO3), ansStr.replace('.', ','), String(nKClO3).replace('.', ',')]));

      return buildDrill({
        title: 'Tự Oxi Hóa – Khử Song Song Tạo KClO & KClO₃ Khi Sục Khí Cl₂ Vào KOH Ấm',
        statementHtml: 'Sục hoàn toàn <code>' + nCl2.toFixed(2) + ' mol</code> khí <code>Cl₂</code> vào dung dịch chứa <code>' + nKOHInit.toFixed(2) + ' mol KOH</code> đun ấm ở <code>55 °C</code>, sau khi phản ứng kết thúc thu được dung dịch chứa đồng thời ba muối <code>KCl</code>, <code>KClO</code>, <code>KClO₃</code> và <code>' + nKOHRem.toFixed(2) + ' mol KOH</code> còn dư. Phân tích định lượng ion clorua cho thấy số mol <code>KCl</code> trong dung dịch bằng <code>' + nKCl.toFixed(2) + ' mol</code>. Tính số mol muối <code>KClO₃</code> tạo thành trong dung dịch (theo đơn vị <code>mol</code>).',
        unit: 'mol',
        answerPlaceholder: 'Nhập số mol KClO₃ (mol)...',
        acceptedAnswers: acc,
        tolerance: { value: nKClO3, relTol: 0.005, absTol: 0.001 },
        answerDisplay: ansStr,
        hints: [
          'Gọi <code>x = n(KClO)</code> và <code>y = n(KClO₃)</code>. Áp dụng Bảo toàn Nguyên tố Clo cho toàn bộ <code>' + nCl2.toFixed(2) + ' mol Cl₂</code>: <code>n(KCl) + x + y = 2 · n(Cl₂) = ' + (2 * nCl2).toFixed(2) + ' mol</code>.',
          'Áp dụng Định luật Bảo toàn Electron cho quá trình tự oxi hóa – khử từ <code>Cl⁰</code> sang <code>Cl⁻¹ (KCl)</code>, <code>Cl⁺¹ (KClO)</code> và <code>Cl⁺⁵ (KClO₃)</code>: <code>1 · x + 5 · y = 1 · n(KCl) = ' + nKCl.toFixed(2) + '</code>.',
          'Trừ hai phương trình cho nhau để khử <code>x</code>: <code>4y = ' + nKCl.toFixed(2) + ' − (' + (2 * nCl2).toFixed(2) + ' − ' + nKCl.toFixed(2) + ') = 2 · [n(KCl) − n(Cl₂)]</code>!'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Phân tích hai phản ứng tự oxi hóa – khử song song của <code>Cl₂</code> trong kiềm ấm):</b> Ở nhiệt độ trung gian (<code>50–60 °C</code>), một phần <code>ClO⁻</code> chuyển hóa thành <code>ClO₃⁻</code> nên xảy ra đồng thời hai quá trình tự oxi hóa – khử độc lập: <code>Cl₂ + 2KOH ⟶ KCl + KClO + H₂O</code> và <code>3Cl₂ + 6KOH ⟶ 5KCl + KClO₃ + 3H₂O</code>. Đặt <code>x = n(KClO)</code> và <code>y = n(KClO₃)</code>.</p>' +
          '<p><b>Bước 2 (Thiết lập hệ phương trình Bảo toàn Nguyên tố Clo &amp; Bảo toàn Electron):</b> Với tổng nguyên tử clo đầu vào <code>2 · n(Cl₂) = 2 × ' + nCl2.toFixed(2) + ' = ' + (2 * nCl2).toFixed(2) + ' mol</code> và nhánh khử duy nhất <code>Cl⁰ + 1e ⟶ Cl⁻¹</code> có <code>n(KCl) = ' + nKCl.toFixed(2) + ' mol</code>:</p>' +
          '<div class="math-block">(1) Bảo toàn Clo: &nbsp; <code>x + y = 2 · n(Cl₂) − n(KCl) = ' + (2 * nCl2).toFixed(2) + ' − ' + nKCl.toFixed(2) + ' = ' + (nKClO + nKClO3).toFixed(2) + ' mol</code><br/>(2) Bảo toàn Electron (<code>Cl⁰ → Cl⁺¹ + 1e</code> ; <code>Cl⁰ → Cl⁺⁵ + 5e</code>): &nbsp; <code>1 · x + 5 · y = n(KCl) = ' + nKCl.toFixed(2) + ' mol</code></div>' +
          '<p><b>Bước 3 (Giải hệ hai ẩn bậc nhất tìm chính xác <code>n(KClO₃)</code>):</b> Lấy phương trình (2) trừ phương trình (1) vế theo vế:</p>' +
          '<div class="math-block"><code>4y = ' + nKCl.toFixed(2) + ' − ' + (nKClO + nKClO3).toFixed(2) + ' = ' + (4 * nKClO3).toFixed(2) + ' mol</code> &nbsp;⇒&nbsp; <code>y = n(KClO₃)</code> = ' + frac((4 * nKClO3).toFixed(2), '4') + ' = <b>' + ansStr + ' mol</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng Bảo toàn Kali toàn dung dịch &amp; Cảnh báo bẫy):</b> Từ (1) suy ra <code>n(KClO) = ' + nKClO.toFixed(2) + ' mol</code>. Kiểm tra tổng số mol <code>K⁺</code> trong ba muối cộng kiềm dư: <code>' + nKCl.toFixed(2) + ' + ' + nKClO.toFixed(2) + ' + ' + ansStr + ' + ' + nKOHRem.toFixed(2) + ' = ' + nKOHInit.toFixed(2) + ' mol</code> khớp tuyệt đối với <code>n(KOH)<sub>đầu</sub></code>! <i>Bẫy thường gặp:</i> Gán nhầm số oxi hóa của clo trong <code>KClO₃</code> là <code>+3</code> thay vì <code>+5</code>!</p>'
      });
    },

    // 310: Chuyển đổi nhiệt đốt cháy đẳng tích ΔU trong bom nhiệt lượng kế sang enthalpy ΔcH°298
    310: function (rng) {
      rng = ensureRng(rng);
      const fuels = [
        { name: 'benzen lỏng C₆H₆(l)', eq: 'C₆H₆(l) + 7.5 O₂(k) ⟶ 6CO₂(k) + 3H₂O(l)', dnGas: -1.5, nMol: 0.0100, cCal: 10.90, dT: 3.00 },
        { name: 'toluen lỏng C₇H₈(l)', eq: 'C₇H₈(l) + 9 O₂(k) ⟶ 7CO₂(k) + 4H₂O(l)', dnGas: -2.0, nMol: 0.0050, cCal: 9.76, dT: 2.00 },
        { name: 'xiclohexan lỏng C₆H₁₂(l)', eq: 'C₆H₁₂(l) + 9 O₂(k) ⟶ 6CO₂(k) + 6H₂O(l)', dnGas: -3.0, nMol: 0.0050, cCal: 9.78, dT: 2.00 },
        { name: 'etanol lỏng C₂H₅OH(l)', eq: 'C₂H₅OH(l) + 3 O₂(k) ⟶ 2CO₂(k) + 3H₂O(l)', dnGas: -1.0, nMol: 0.0200, cCal: 10.92, dT: 2.50 },
        { name: 'axeton lỏng CH₃COCH₃(l)', eq: 'C₃H₆O(l) + 4 O₂(k) ⟶ 3CO₂(k) + 3H₂O(l)', dnGas: -1.0, nMol: 0.0100, cCal: 8.93, dT: 2.00 }
      ];
      const fl = rng.pick(fuels);
      const qV = +(fl.cCal * fl.dT).toFixed(4);
      const dU = -(qV / fl.nMol);
      const dngRT = (fl.dnGas * 8.314 * 298.15) / 1000;
      const dH = dU + dngRT;
      const absOne = Math.abs(dH).toFixed(1);
      const ansAscii = '-' + absOne;
      const ansUni = '−' + absOne;
      const acc = [ansAscii, ansUni, ansAscii.replace('.', ','), ansUni.replace('.', ',')];

      return buildDrill({
        title: 'Nhiệt Lượng Kế Bom Đẳng Tích (ΔU ↔ ΔH°) Khi Đốt Cháy ' + fl.name,
        statementHtml: 'Đốt cháy hoàn toàn <code>' + fl.nMol.toFixed(4) + ' mol</code> <b>' + fl.name + '</b> trong bom nhiệt lượng kế thể tích không đổi ở <code>T = 298.15 K</code> tạo thành khí <code>CO₂(k)</code> và nước lỏng <code>H₂O(l)</code>. Nhiệt lượng tỏa ra làm toàn bộ hệ nhiệt lượng kế (có nhiệt dung tổng cộng <code>C<sub>cal</sub> = ' + fl.cCal.toFixed(2) + ' kJ/K</code>) tăng nhiệt độ thêm <code>ΔT = ' + fl.dT.toFixed(2) + ' K</code>. Cho <code>R = 8.314 J/(mol·K)</code>. Tính biến thiên enthalpy đốt cháy chuẩn <code>Δ<sub>c</sub>H°<sub>298</sub></code> của ' + fl.name + ' (theo <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân, <b>giữ dấu âm</b>).',
        unit: 'kJ/mol',
        answerPlaceholder: 'Nhập ΔcH°298 (kJ/mol, giữ dấu âm)...',
        acceptedAnswers: acc,
        tolerance: { value: dH, relTol: 0.002, absTol: 0.25 },
        answerDisplay: ansUni,
        hints: [
          'Trong bom nhiệt lượng kế đẳng tích (<code>ΔV = 0</code>), nhiệt tỏa ra đo được tương ứng với biến thiên nội năng mol: <code>Δ<sub>c</sub>U° = −(C<sub>cal</sub> · ΔT) ÷ n = ' + dU.toFixed(2) + ' kJ/mol</code>.',
          'Viết phương trình đốt cháy <code>1 mol</code> chất lỏng tạo <code>CO₂(k)</code> và <code>H₂O(l)</code>: <code>' + fl.eq + '</code> ⇒ chỉ tính các chất ở pha khí cho <code>Δn<sub>khí</sub> = ' + fl.dnGas.toFixed(1) + '</code>.',
          'Chuyển sang enthalpy chuẩn (nhớ đổi <code>Δn<sub>khí</sub> · R · T</code> chia <code>1000</code> ra <code>kJ/mol</code>!): <code>Δ<sub>c</sub>H° = Δ<sub>c</sub>U° + (Δn<sub>khí</sub> · R · T) ÷ 1000</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Tính nhiệt đẳng tích <code>q<sub>V</sub></code> &amp; Biến thiên nội năng đốt cháy <code>Δ<sub>c</sub>U°</code>):</b> Vì bom thép giữ thể tích cố định (<code>W = 0</code>), toàn bộ nhiệt lượng mà hệ nhiệt lượng kế hấp thụ bằng độ giảm nội năng của phản ứng đốt cháy <code>' + fl.nMol.toFixed(4) + ' mol</code> nhiên liệu:</p>' +
          '<div class="math-block"><code>q<sub>V</sub> = C<sub>cal</sub> · ΔT = ' + fl.cCal.toFixed(2) + ' × ' + fl.dT.toFixed(2) + ' = ' + qV.toFixed(3) + ' kJ</code> &nbsp;⇒&nbsp; <code>Δ<sub>c</sub>U° = −</code>' + frac(qV.toFixed(3) + ' kJ', fl.nMol.toFixed(4) + ' mol') + ' = <code>−' + Math.abs(dU).toFixed(2) + ' kJ/mol</code></div>' +
          '<p><b>Bước 2 (Xác định độ biến thiên số mol pha khí <code>Δn<sub>khí</sub></code> ở <code>298.15 K</code>):</b> Tại <code>25 °C</code>, cả nhiên liệu đầu lẫn nước sản phẩm đều ở pha lỏng ngưng tụ nên không đóng góp vào <code>Δ(pV) ≈ Δn<sub>khí</sub>RT</code>:</p>' +
          '<div class="math-block"><code>' + fl.eq + '</code> &nbsp;⇒&nbsp; <code>Δn<sub>khí</sub> = n<sub>khí(sp)</sub> − n<sub>khí(đầu)</sub> = ' + fl.dnGas.toFixed(1) + '</code></div>' +
          '<p><b>Bước 3 (Cộng số hạng công giãn nở khí <code>Δn<sub>khí</sub>RT</code> đã đổi sang <code>kJ/mol</code>):</b></p>' +
          '<div class="math-block"><code>Δn<sub>khí</sub> · R · T</code> = ' + frac('(' + fl.dnGas.toFixed(1) + ') × 8.314 × 298.15', '1000') + ' = <code>−' + Math.abs(dngRT).toFixed(3) + ' kJ/mol</code><br/><code>Δ<sub>c</sub>H°<sub>298</sub> = Δ<sub>c</sub>U° + Δn<sub>khí</sub>RT = −' + Math.abs(dU).toFixed(2) + ' − ' + Math.abs(dngRT).toFixed(3) + '</code> ≈ <b>' + ansUni + ' kJ/mol</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng vật lí &amp; Cảnh báo bẫy đơn vị):</b> Do <code>Δn<sub>khí</sub> = ' + fl.dnGas.toFixed(1) + ' &lt; 0</code>, khi cháy đẳng áp khí quyển nén vào hệ sinh công hỗ trợ tỏa thêm nhiệt ra ngoài nên <code>Δ<sub>c</sub>H°</code> âm hơn <code>Δ<sub>c</sub>U°</code>. <i>Bẫy chết người:</i> (1) Đếm nhầm <code>H₂O(l)</code> vào <code>Δn<sub>khí</sub></code>; (2) Cộng trực tiếp <code>J/mol</code> vào <code>kJ/mol</code> mà quên chia <code>1000</code>!</p>'
      });
    },

    // 311: Phân số nồng độ α1(pH) của dạng lưỡng tính HA- trong hệ axit yếu hai nấc H2A
    311: function (rng) {
      rng = ensureRng(rng);
      const systems = [
        { name: 'hệ đệm cacbonat huyết tương (H₂CO₃ / HCO₃⁻ / CO₃²⁻)', sp1: 'HCO₃⁻', pka1: 6.35, pka2: 10.35, phList: [7.15, 7.35, 7.55, 8.35] },
        { name: 'hệ sunfua hòa tan (H₂S / HS⁻ / S²⁻)', sp1: 'HS⁻', pka1: 7.00, pka2: 12.90, phList: [7.60, 8.00, 8.50] },
        { name: 'hệ axit oxalic (H₂C₂O₄ / HC₂O₄⁻ / C₂O₄²⁻)', sp1: 'HC₂O₄⁻', pka1: 1.25, pka2: 4.27, phList: [2.25, 2.76, 3.27] },
        { name: 'hệ axit malonic (H₂Mal / HMal⁻ / Mal²⁻)', sp1: 'HMal⁻', pka1: 2.85, pka2: 5.70, phList: [3.65, 4.28, 4.85] }
      ];
      const sys = rng.pick(systems);
      const ph = rng.pick(sys.phList);
      const termAcid = Math.pow(10, sys.pka1 - ph);
      const termBase = Math.pow(10, ph - sys.pka2);
      const denom = termAcid + 1.0 + termBase;
      const pctExact = (100.0 / denom);
      const ans1 = pctExact.toFixed(1);
      const ans2 = pctExact.toFixed(2);
      const acc = Array.from(new Set([ans1, ans2, ans1.replace('.', ','), ans2.replace('.', ',')]));

      return buildDrill({
        title: 'Phân Số Nồng Độ α₁(pH) Của Ion ' + sys.sp1 + ' Trong ' + sys.name,
        statementHtml: 'Ở <code>25 °C</code>, xét <b>' + sys.name + '</b> có hai hằng số axit liên tiếp là <code>pK<sub>a1</sub> = ' + sys.pka1.toFixed(2) + '</code> và <code>pK<sub>a2</sub> = ' + sys.pka2.toFixed(2) + '</code>. Khi dung dịch được giữ ổn định ở <code>pH = ' + ph.toFixed(2) + '</code>, hãy tính phần trăm số mol (<code>α₁ × 100%</code>) của dạng trung gian <code>' + sys.sp1 + '</code> so với tổng nồng độ toàn phần các dạng tồn tại của hệ (theo <code>%</code>, làm tròn đến 1 chữ số thập phân).',
        unit: '%',
        answerPlaceholder: 'Nhập phần trăm dạng ' + sys.sp1 + ' (%)...',
        acceptedAnswers: acc,
        tolerance: { value: pctExact, relTol: 0.004, absTol: 0.15 },
        answerDisplay: ans1,
        hints: [
          'Công thức phân số nồng độ dạng trung gian <code>HA⁻</code> của axit hai nấc là <code>α₁ = ([H⁺] · K<sub>a1</sub>) ÷ ([H⁺]² + [H⁺] · K<sub>a1</sub> + K<sub>a1</sub> · K<sub>a2</sub>)</code>.',
          'Chia cả tử số và mẫu số cho <code>[H⁺] · K<sub>a1</sub></code> để đưa về dạng lũy thừa cơ số <code>10</code> cực gọn: <code>α₁ = 1 ÷ [10<sup>(pKa1 − pH)</sup> + 1 + 10<sup>(pH − pKa2)</sup>]</code>.',
          'Thay <code>pK<sub>a1</sub> − pH = ' + (sys.pka1 - ph).toFixed(2) + '</code> và <code>pH − pK<sub>a2</sub> = ' + (ph - sys.pka2).toFixed(2) + '</code> vào mẫu số rồi nhân <code>100%</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Thiết lập tỉ số nồng độ các dạng tồn tại theo <code>pH</code> và <code>pK<sub>a</sub></code>):</b> Gọi <code>C<sub>0</sub> = [H₂A] + [HA⁻] + [A²⁻]</code>. Từ hai cân bằng phân li nấc 1 và nấc 2, biểu diễn <code>[H₂A]</code> và <code>[A²⁻]</code> theo nồng độ dạng trung gian <code>[HA⁻]</code> (tức <code>[' + sys.sp1 + ']</code>):</p>' +
          '<div class="math-block">' + frac('[H₂A]', '[HA⁻]') + ' = ' + frac('[H⁺]', 'K<sub>a1</sub>') + ' = <code>10<sup>pKa1 − pH</sup></code> &nbsp;;&nbsp; ' + frac('[A²⁻]', '[HA⁻]') + ' = ' + frac('K<sub>a2</sub>', '[H⁺]') + ' = <code>10<sup>pH − pKa2</sup></code></div>' +
          '<p><b>Bước 2 (Rút gọn biểu thức chuẩn hóa phân số nồng độ <code>α₁</code>):</b></p>' +
          '<div class="math-block"><code>α₁</code> = ' + frac('[' + sys.sp1 + ']', 'C<sub>0</sub>') + ' = ' + frac('1', '10<sup>pKa1 − pH</sup> + 1 + 10<sup>pH − pKa2</sup>') + '</div>' +
          '<p><b>Bước 3 (Thay số chi tiết tại <code>pH = ' + ph.toFixed(2) + '</code>):</b> Với <code>pK<sub>a1</sub> − pH = ' + sys.pka1.toFixed(2) + ' − ' + ph.toFixed(2) + ' = ' + (sys.pka1 - ph).toFixed(2) + '</code> và <code>pH − pK<sub>a2</sub> = ' + ph.toFixed(2) + ' − ' + sys.pka2.toFixed(2) + ' = ' + (ph - sys.pka2).toFixed(2) + '</code>:</p>' +
          '<div class="math-block"><code>10<sup>' + (sys.pka1 - ph).toFixed(2) + '</sup> = ' + termAcid.toFixed(5) + '</code> &nbsp;;&nbsp; <code>10<sup>' + (ph - sys.pka2).toFixed(2) + '</sup> = ' + termBase.toFixed(5) + '</code><br/><code>%(' + sys.sp1 + ') = α₁ × 100%</code> = ' + frac('100%', denom.toFixed(5)) + ' = <code>' + ans2 + '%</code> ≈ <b>' + ans1 + '%</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng tổng phân số nồng độ <code>α₀ + α₁ + α₂ = 100%</code> &amp; Cảnh báo bẫy):</b> Tại <code>pH = ' + ph.toFixed(2) + '</code> nằm trong miền <code>(pK<sub>a1</sub>, pK<sub>a2</sub>)</code>, dạng axit <code>H₂A</code> chiếm <code>' + (100 * termAcid / denom).toFixed(2) + '%</code> và dạng bazơ <code>A²⁻</code> chiếm <code>' + (100 * termBase / denom).toFixed(2) + '%</code> (tổng ba dạng đúng bằng <code>100.00%</code>!). <i>Bẫy thường gặp:</i> Bỏ qua nấc 2 hoặc đảo dấu số mũ <code>pH − pK<sub>a1</sub></code> với <code>pK<sub>a1</sub> − pH</code>!</p>'
      });
    },

    // 312: Hệ số tốc độ riêng phần (Partial Rate Factor f_p & f_o) trong thế thơm SE_Ar
    312: function (rng) {
      rng = ensureRng(rng);
      const substrates = [
        { name: 'toluen C₆H₅CH₃', rxnName: 'nitro hóa', kRel: 25.0, pO: 58.0, pM: 4.0, pP: 38.0 },
        { name: 'etylbenzen C₆H₅C₂H₅', rxnName: 'nitro hóa', kRel: 22.0, pO: 45.0, pM: 5.0, pP: 50.0 },
        { name: 'tert-butylbenzen C₆H₅C(CH₃)₃', rxnName: 'nitro hóa', kRel: 15.0, pO: 12.0, pM: 8.0, pP: 80.0 },
        { name: 'cumen C₆H₅CH(CH₃)₂', rxnName: 'nitro hóa', kRel: 20.0, pO: 30.0, pM: 7.5, pP: 62.5 },
        { name: 'anisol C₆H₅OCH₃', rxnName: 'brom hóa có kiểm soát', kRel: 150.0, pO: 34.0, pM: 1.0, pP: 65.0 }
      ];
      const sub = rng.pick(substrates);
      const askPara = rng.pick([true, true, false]);
      const posName = askPara ? 'para' : 'ortho';
      const symF = askPara ? 'f<sub>p</sub>' : 'f<sub>o</sub>';
      const nPos = askPara ? 1 : 2;
      const pctPos = askPara ? sub.pP : sub.pO;
      const statFactor = 6 / nPos;
      const fVal = +(statFactor * sub.kRel * (pctPos / 100)).toFixed(2);
      const ansStr = Number.isInteger(fVal) ? String(fVal) : fVal.toFixed(1);
      const acc = Array.from(new Set([ansStr, fVal.toFixed(1), ansStr.replace('.', ','), fVal.toFixed(1).replace('.', ',')]));

      return buildDrill({
        title: 'Hệ Số Tốc Độ Riêng Phần (' + (askPara ? 'f_p' : 'f_o') + ') Trong Thế Thơm SE_Ar Của ' + sub.name,
        statementHtml: 'Khi thực hiện phản ứng <b>' + sub.rxnName + '</b> ở cùng điều kiện nhiệt độ và dung môi, tốc độ phản ứng thế tổng cộng của một phân tử <b>' + sub.name + '</b> nhanh gấp <code>k<sub>rel</sub> = ' + sub.kRel.toFixed(1) + '</code> lần tốc độ của một phân tử benzen <code>C₆H₆</code> (có <code>6</code> vị trí <code>C–H</code> tương đương), tạo hỗn hợp sản phẩm đơn thế gồm <code>' + sub.pO.toFixed(1) + '%</code> đồng phân <i>ortho</i>, <code>' + sub.pM.toFixed(1) + '%</code> đồng phân <i>meta</i> và <code>' + sub.pP.toFixed(1) + '%</code> đồng phân <i>para</i>. Tính hệ số tốc độ riêng phần <code>' + symF + '</code> của một vị trí <i>' + posName + '</i> trên ' + sub.name + ' so với một vị trí <code>C–H</code> đơn lẻ của benzen.',
        unit: '',
        answerPlaceholder: 'Nhập hệ số tốc độ riêng phần...',
        acceptedAnswers: acc,
        tolerance: { value: fVal, relTol: 0.004, absTol: 0.1 },
        answerDisplay: ansStr,
        hints: [
          'Một phân tử benzen <code>C₆H₆</code> có <b><code>6</code> vị trí <code>C–H</code> tương đương</b>, nên nếu gọi <code>k₀</code> là tốc độ thế tại 1 đỉnh đơn lẻ của benzen thì <code>k<sub>benzen</sub> = 6 · k₀</code>.',
          'Trên phân tử đơn thế <code>C₆H₅–X</code> có <b><code>' + nPos + '</code> vị trí <i>' + posName + '</i></b> tương đương, chiếm <code>' + pctPos.toFixed(1) + '%</code> tổng tốc độ <code>k<sub>C₆H₅X</sub> = ' + sub.kRel.toFixed(1) + ' · (6 k₀)</code>.',
          'Chia cho số vị trí <code>' + nPos + '</code>: <code>' + symF + ' = (6 ÷ ' + nPos + ') × k<sub>rel</sub> × (%' + posName + ' ÷ 100) = ' + statFactor + ' × ' + sub.kRel.toFixed(1) + ' × ' + (pctPos / 100).toFixed(3) + '</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Chuẩn hóa hệ số thống kê số vị trí phản ứng giữa <code>C₆H₆</code> và <code>C₆H₅X</code>):</b> Gọi <code>k₀</code> là hằng số tốc độ thế tại <b>một đỉnh <code>C–H</code> đơn lẻ</b> của benzen. Vì benzen có <code>6</code> đỉnh tương đương hoàn toàn nên tổng tốc độ phân tử benzen là <code>k<sub>benzen</sub> = 6 · k₀</code>, suy ra tổng tốc độ phân tử ' + sub.name + ' là <code>k<sub>tổng</sub> = ' + sub.kRel.toFixed(1) + ' × 6 k₀ = ' + (6 * sub.kRel).toFixed(1) + ' k₀</code>.</p>' +
          '<p><b>Bước 2 (Thiết lập công thức hệ số tốc độ riêng phần <code>' + symF + '</code> cho vị trí <i>' + posName + '</i>):</b> Trên vòng <code>C₆H₅X</code> có đúng <b><code>n<sub>' + posName + '</sub> = ' + nPos + '</code> vị trí <i>' + posName + '</i></b> đóng góp tổng cộng <code>' + pctPos.toFixed(1) + '%</code> lượng sản phẩm (dưới kiểm soát động học):</p>' +
          '<div class="math-block"><code>' + nPos + ' · (' + symF + ' · k₀) = (%' + posName + ' ÷ 100) · (6 · k<sub>rel</sub> · k₀)</code> &nbsp;⇒&nbsp; <code>' + symF + '</code> = ' + frac('6', String(nPos)) + ' · <code>k<sub>rel</sub></code> · ' + frac('%' + posName, '100') + '</div>' +
          '<p><b>Bước 3 (Thay số chi tiết từng đại lượng):</b></p>' +
          '<div class="math-block"><code>' + symF + ' = ' + statFactor + ' × ' + sub.kRel.toFixed(1) + ' × ' + (pctPos / 100).toFixed(3) + '</code> = <b>' + ansStr + '</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng tổng các hệ số riêng phần <code>2f<sub>o</sub> + 2f<sub>m</sub> + f<sub>p</sub> = 6k<sub>rel</sub></code> &amp; Cảnh báo bẫy):</b> Thử lại toàn vòng: <code>2f<sub>o</sub> + 2f<sub>m</sub> + f<sub>p</sub> = 6 × ' + sub.kRel.toFixed(1) + ' × (' + sub.pO.toFixed(1) + '% + ' + sub.pM.toFixed(1) + '% + ' + sub.pP.toFixed(1) + '%) = ' + (6 * sub.kRel).toFixed(1) + '</code> (khớp 100%!). <i>Bẫy kinh điển:</i> Quên hệ số thống kê <code>6</code> của benzen hoặc quên chia <code>2</code> khi tính <code>f<sub>o</sub>, f<sub>m</sub></code> (có <code>2</code> đỉnh <i>ortho</i> nhưng chỉ <code>1</code> đỉnh <i>para</i>)!</p>'
      });
    },

    // 409: Định luật nhiễu xạ tia X Bragg (nλ = 2d_hkl sinθ) xác định hằng số mạng lập phương a
    409: function (rng) {
      rng = ensureRng(rng);
      const crystals = [
        { name: 'natri clorua NaCl', hkl: '(200)', s2: 4, lam: 141.0, sinT: 0.2500 },
        { name: 'kali clorua KCl', hkl: '(200)', s2: 4, lam: 126.0, sinT: 0.2000 },
        { name: 'magie oxit MgO (periclase)', hkl: '(200)', s2: 4, lam: 168.4, sinT: 0.4000 },
        { name: 'xesi clorua CsCl', hkl: '(212)', s2: 9, lam: 165.0, sinT: 0.6000 },
        { name: 'canxi fluorua CaF₂ (fluorit)', hkl: '(221)', s2: 9, lam: 145.6, sinT: 0.4000 },
        { name: 'silic đơn tinh thể Si', hkl: '(111)', s2: 3, lam: 156.8, sinT: 0.2500 }
      ];
      const cr = rng.pick(crystals);
      const dHkl = cr.lam / (2.0 * cr.sinT);
      const rootS2 = Math.pow(cr.s2, 0.5);
      const aExact = dHkl * rootS2;
      const aRound1 = Number(aExact.toFixed(1));
      const ansStr = Number.isInteger(aRound1) ? String(aRound1) : aExact.toFixed(1);
      const acc = Array.from(new Set([ansStr, aExact.toFixed(1), ansStr.replace('.', ','), aExact.toFixed(1).replace('.', ',')]));

      return buildDrill({
        title: 'Nhiễu Xạ Tia X Bragg Trên Mặt ' + cr.hkl + ' Tinh Thể Lập Phương ' + cr.name,
        statementHtml: 'Chiếu chùm tia X đơn sắc có bước sóng <code>λ = ' + cr.lam.toFixed(1) + ' pm</code> vào họ mặt mạng <code>' + cr.hkl + '</code> (có <code>h² + k² + l² = ' + cr.s2 + '</code>) của tinh thể lập phương <b>' + cr.name + '</b>, máy nhiễu xạ ghi nhận đỉnh phản xạ bậc nhất (<code>n = 1</code>) tại góc trượt Bragg <code>θ</code> thỏa mãn <code>sin θ = ' + cr.sinT.toFixed(4) + '</code>. Tính hằng số mạng cơ sở <code>a</code> của ô mạng lập phương (theo đơn vị <code>pm</code>, làm tròn đến 1 chữ số thập phân nếu cần).',
        unit: 'pm',
        answerPlaceholder: 'Nhập hằng số mạng a (pm)...',
        acceptedAnswers: acc,
        tolerance: { value: aExact, relTol: 0.003, absTol: 0.6 },
        answerDisplay: ansStr,
        hints: [
          'Áp dụng phương trình nhiễu xạ Bragg với bậc phản xạ <code>n = 1</code> để tìm khoảng cách giữa hai mặt mạng song song liên tiếp: <code>d<sub>hkl</sub> = λ ÷ (2 · sin θ) = ' + dHkl.toFixed(2) + ' pm</code>.',
          'Trong hệ tinh thể lập phương, khoảng cách mặt mạng liên hệ với cạnh ô mạng <code>a</code> qua chỉ số Miller: <code>d<sub>hkl</sub> = a ÷ √(h² + k² + l²)</code>.',
          'Suy ra <code>a = d<sub>hkl</sub> · √' + cr.s2 + ' = ' + dHkl.toFixed(2) + ' × ' + rootS2.toFixed(4) + '</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Tính khoảng cách liên mặt phẳng mạng <code>d<sub>hkl</sub></code> từ Định luật Bragg):</b> Điều kiện giao thoa tăng cường giữa hai tia X phản xạ trên hai mặt mạng kế tiếp cách nhau <code>d<sub>hkl</sub></code> ở bậc nhiễu xạ <code>n = 1</code> là hiệu quang trình <code>2 · d<sub>hkl</sub> · sin θ = n · λ</code>:</p>' +
          '<div class="math-block"><code>d<sub>' + cr.hkl + '</sub></code> = ' + frac('n · λ', '2 · sin θ') + ' = ' + frac('1 × ' + cr.lam.toFixed(1) + ' pm', '2 × ' + cr.sinT.toFixed(4)) + ' = <code>' + dHkl.toFixed(2) + ' pm</code></div>' +
          '<p><b>Bước 2 (Liên hệ hình học trực giao của hệ tinh thể lập phương):</b> Với ba trục ô mạng vuông góc và bằng nhau (<code>a = b = c</code>, <code>α = β = γ = 90°</code>), họ mặt Miller <code>' + cr.hkl + '</code> có <code>h² + k² + l² = ' + cr.s2 + '</code>:</p>' +
          '<div class="math-block"><code>d<sub>hkl</sub></code> = ' + frac('a', '√(h² + k² + l²)') + ' &nbsp;⇒&nbsp; <code>a = d<sub>' + cr.hkl + '</sub> · √' + cr.s2 + '</code></div>' +
          '<p><b>Bước 3 (Thay số chi tiết xác định hằng số mạng <code>a</code>):</b></p>' +
          '<div class="math-block"><code>a = ' + dHkl.toFixed(2) + ' pm × ' + rootS2.toFixed(4) + '</code> = <b>' + ansStr + ' pm</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng ngược góc nhiễu xạ &amp; Cảnh báo bẫy):</b> Từ <code>a = ' + aExact.toFixed(2) + ' pm</code> suy ra <code>d = ' + dHkl.toFixed(2) + ' pm</code> và <code>2d sin θ = 2 × ' + dHkl.toFixed(2) + ' × ' + cr.sinT.toFixed(4) + ' = ' + cr.lam.toFixed(1) + ' pm = λ</code> (khớp 100%!). <i>Bẫy kinh điển:</i> (1) Đồng nhất sai lầm <code>d<sub>' + cr.hkl + '</sub> = a</code> (quên nhân <code>√(h² + k² + l²)</code>); (2) Quên hệ số <code>2</code> trong mẫu số <code>2 · sin θ</code> của phương trình Bragg!</p>'
      });
    },

    // 410: Sự phụ thuộc pH trên giản đồ Pourbaix theo phương trình Nernst đa proton ở 25 °C
    410: function (rng) {
      rng = ensureRng(rng);
      const couples = [
        {
          name: 'MnO₄⁻ / MnO₂(r)',
          halfEq: 'MnO₄⁻(aq) + 4H⁺(aq) + 3e⁻ ⇌ MnO₂(r) + 2H₂O(l)',
          e0: 1.700, mH: 4, nE: 3,
          concDesc: '[MnO₄⁻] = 1.00 × 10⁻³ M', logQ: -3
        },
        {
          name: 'MnO₄⁻ / MnO₂(r)',
          halfEq: 'MnO₄⁻(aq) + 4H⁺(aq) + 3e⁻ ⇌ MnO₂(r) + 2H₂O(l)',
          e0: 1.700, mH: 4, nE: 3,
          concDesc: '[MnO₄⁻] = 1.00 × 10⁻² M', logQ: -2
        },
        {
          name: 'VO₂⁺ / VO²⁺',
          halfEq: 'VO₂⁺(aq) + 2H⁺(aq) + e⁻ ⇌ VO²⁺(aq) + H₂O(l)',
          e0: 1.000, mH: 2, nE: 1,
          concDesc: '[VO₂⁺] = [VO²⁺] = 1.00 × 10⁻² M', logQ: 0
        },
        {
          name: 'Cr₂O₇²⁻ / Cr³⁺',
          halfEq: 'Cr₂O₇²⁻(aq) + 14H⁺(aq) + 6e⁻ ⇌ 2Cr³⁺(aq) + 7H₂O(l)',
          e0: 1.330, mH: 14, nE: 6,
          concDesc: '[Cr₂O₇²⁻] = 1.00 × 10⁻² M và [Cr³⁺] = 1.00 × 10⁻² M', logQ: 2
        },
        {
          name: 'O₂(k) / H₂O(l)',
          halfEq: 'O₂(k) + 4H⁺(aq) + 4e⁻ ⇌ 2H₂O(l)',
          e0: 1.229, mH: 4, nE: 4,
          concDesc: 'áp suất riêng phần P(O₂) = 1.00 bar', logQ: 0
        }
      ];
      const cp = rng.pick(couples);
      const ph = rng.pick([3.00, 4.00, 5.00, 6.00, 7.00]);
      const slopePh = (cp.mH * 0.0592) / cp.nE;
      const concTerm = (0.0592 / cp.nE) * cp.logQ;
      const eVal = cp.e0 + concTerm - slopePh * ph;
      const ans3 = eVal.toFixed(3);
      const ans2 = eVal.toFixed(2);
      const acc = Array.from(new Set([ans3, ans2, '+' + ans3, ans3.replace('.', ','), ans2.replace('.', ',')]));

      return buildDrill({
        title: 'Thế Điện Cực Phụ Thuộc pH Trên Giản Đồ Pourbaix Của Cặp ' + cp.name,
        statementHtml: 'Ở <code>25 °C</code> (lấy hệ số Nernst <code>(RT ln 10) ÷ F = 0.0592 V</code>), xét bán phản ứng khử <code>' + cp.halfEq + '</code> có thế khử chuẩn <code>E° = +' + cp.e0.toFixed(3) + ' V</code>. Tính thế điện cực cân bằng <code>E</code> của cặp trên trong dung dịch có ' + cp.concDesc + ' và được đệm ổn định tại <code>pH = ' + ph.toFixed(2) + '</code> (theo đơn vị <code>V</code>, làm tròn đến 3 chữ số thập phân).',
        unit: 'V',
        answerPlaceholder: 'Nhập thế điện cực E (V)...',
        acceptedAnswers: acc,
        tolerance: { value: eVal, relTol: 0.003, absTol: 0.004 },
        answerDisplay: ans3,
        hints: [
          'Bán phản ứng trao đổi <code>n = ' + cp.nE + '</code> electron và tiêu thụ <code>m = ' + cp.mH + '</code> proton <code>H⁺</code> ở vế dạng oxi hóa; chất rắn nguyên chất và dung môi <code>H₂O(l)</code> có hoạt độ bằng <code>1</code>.',
          'Tách riêng số hạng nồng độ phi-proton (<code>log₁₀([Ox] ÷ [Kh]) = ' + cp.logQ + '</code>) và số hạng độ dốc Pourbaix theo <code>pH</code>: <code>−(' + cp.mH + ' ÷ ' + cp.nE + ') × 0.0592 × pH</code>.',
          'Thay <code>pH = ' + ph.toFixed(2) + '</code> vào <code>E = ' + cp.e0.toFixed(3) + ' + (0.0592 ÷ ' + cp.nE + ') × (' + cp.logQ + ') − (' + cp.mH + ' × 0.0592 ÷ ' + cp.nE + ') × ' + ph.toFixed(2) + '</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Nhận diện hệ số proton – electron <code>(m, n)</code> của ranh giới Pourbaix):</b> Trong bán phản ứng <code>' + cp.halfEq + '</code>, vế trái nhận <code>n = ' + cp.nE + '</code> electron đi kèm <code>m = ' + cp.mH + '</code> ion <code>H⁺</code>. Các pha ngưng tụ tinh khiết (như <code>MnO₂(r)</code>, <code>H₂O(l)</code>) có hoạt độ quy ước bằng <code>1</code>.</p>' +
          '<p><b>Bước 2 (Thiết lập phương trình Nernst tách tường minh độ dốc <code>pH</code>):</b> Với <code>log₁₀([H⁺]<sup>' + cp.mH + '</sup>) = −' + cp.mH + ' · pH</code> và tỉ số logarit các tiểu phân còn lại <code>log₁₀ Q<sub>Ox/Kh</sub> = ' + cp.logQ + '</code>:</p>' +
          '<div class="math-block"><code>E = E° +</code> ' + frac('0.0592', String(cp.nE)) + ' · <code>log₁₀ Q<sub>Ox/Kh</sub> −</code> ' + frac(cp.mH + ' × 0.0592', String(cp.nE)) + ' · <code>pH</code></div>' +
          '<p><b>Bước 3 (Thay số chi tiết ở <code>pH = ' + ph.toFixed(2) + '</code>):</b> Độ dốc Pourbaix của đường cân bằng này bằng <code>−' + slopePh.toFixed(5) + ' V/pH</code>:</p>' +
          '<div class="math-block"><code>E = ' + cp.e0.toFixed(3) + ' + (' + concTerm.toFixed(5) + ') − (' + slopePh.toFixed(5) + ' × ' + ph.toFixed(2) + ') = ' + eVal.toFixed(4) + ' V</code> ≈ <b>' + ans3 + ' V</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng chiều dịch chuyển nhiệt động &amp; Cảnh báo bẫy):</b> Khi <code>pH</code> tăng từ <code>0</code> lên <code>' + ph.toFixed(2) + '</code> (nồng độ <code>H⁺</code> giảm <code>10<sup>' + ph.toFixed(0) + '</sup></code> lần), thế oxi hóa giảm mạnh <code>' + (slopePh * ph).toFixed(3) + ' V</code> đúng nguyên lý Le Chatelier! <i>Bẫy kinh điển:</i> Dùng mặc định độ dốc <code>−0.0592 · pH</code> mà quên nhân tỉ số hợp thức <code>m ÷ n = ' + cp.mH + ' ÷ ' + cp.nE + '</code> (hoặc với cặp <code>Cr₂O₇²⁻ / 2Cr³⁺</code> quên bình phương <code>[Cr³⁺]²</code> dưới mẫu số)!</p>'
      });
    },

    // 411: Chiến lược che phức bằng KCN và giải che chọn lọc bằng HCHO trong chuẩn độ EDTA
    411: function (rng) {
      rng = ensureRng(rng);
      const vSample = rng.pick([25.0, 50.0]);
      const cEdta = rng.pick([0.0150, 0.0200, 0.0250, 0.0400]);
      const vMg = rng.pick([8.0, 10.0, 12.0, 15.0]);
      const vZn = rng.pick([12.0, 14.0, 16.0, 18.0]);
      const vNi = rng.pick([8.0, 10.0, 12.0, 15.0]);
      const vTot = +(vMg + vZn + vNi).toFixed(2);
      const cNi_mM = +((cEdta * vNi / vSample) * 1000).toFixed(2);
      const ansStr = Number.isInteger(cNi_mM) ? cNi_mM.toFixed(1) : Number(cNi_mM.toFixed(2)).toString();
      const acc = Array.from(new Set([ansStr, String(cNi_mM), cNi_mM.toFixed(2), ansStr.replace('.', ','), cNi_mM.toFixed(2).replace('.', ',')]));

      return buildDrill({
        title: 'Chiến Lược Che Phức KCN & Giải Che Chọn Lọc HCHO Trong Chuẩn Độ EDTA (Ni²⁺–Zn²⁺–Mg²⁺)',
        statementHtml: 'Để phân tích dung dịch mẫu hợp kim chứa đồng thời ba cation <code>Ni²⁺</code>, <code>Zn²⁺</code> và <code>Mg²⁺</code> bằng dung dịch chuẩn <code>EDTA ' + cEdta.toFixed(4) + ' M</code>, nhà hóa phân tích thực hiện quy trình trên các phần mẫu thể tích đúng <code>' + vSample.toFixed(2) + ' mL</code> như sau:<br/>• <b>Thí nghiệm 1:</b> Chuẩn độ trực tiếp tổng cả ba ion ở đệm amoni <code>pH = 10.0</code> tiêu tốn hết <code>V₁ = ' + vTot.toFixed(2) + ' mL</code> <code>EDTA</code>.<br/>• <b>Thí nghiệm 2:</b> Thêm lượng dư <code>KCN</code> vào phần mẫu <code>' + vSample.toFixed(2) + ' mL</code> thứ hai để che cả <code>Ni²⁺</code> và <code>Zn²⁺</code>, chuẩn độ riêng lượng ion không bị che tiêu tốn hết <code>V₂ = ' + vMg.toFixed(2) + ' mL</code> <code>EDTA</code>.<br/>• <b>Thí nghiệm 3:</b> Thêm tiếp anđehit fomic <code>HCHO</code> ngay vào bình sau Thí nghiệm 2 để giải che chọn lọc phức xianua của kẽm (phức xianua của niken vẫn bền không bị giải che), rồi chuẩn độ tiếp tiêu tốn thêm <code>V₃ = ' + vZn.toFixed(2) + ' mL</code> <code>EDTA</code>.<br/>Tính nồng độ mol của ion <code>Ni²⁺</code> trong dung dịch mẫu ban đầu (theo đơn vị <code>mM</code>, tức <code>mmol/L</code>).',
        unit: 'mM',
        answerPlaceholder: 'Nhập nồng độ Ni²⁺ (mM)...',
        acceptedAnswers: acc,
        tolerance: { value: cNi_mM, relTol: 0.005, absTol: 0.05 },
        answerDisplay: ansStr,
        hints: [
          'Mọi cation kim loại (dù điện tích bao nhiêu) đều tạo phức hợp thức <b><code>1 : 1</code></b> với <code>EDTA</code> (<code>M²⁺ + Y⁴⁻ ⟶ [MY]²⁻</code>).',
          '<code>Mg²⁺</code> (vỏ khí hiếm) không tạo phức với <code>CN⁻</code> nên <code>V₂ = ' + vMg.toFixed(2) + ' mL</code> ứng với riêng <code>Mg²⁺</code>; <code>HCHO</code> phá riêng <code>[Zn(CN)₄]²⁻</code> thành xianohiđrin <code>HOCH₂CN</code> giải phóng <code>Zn²⁺</code> nên <code>V₃ = ' + vZn.toFixed(2) + ' mL</code> ứng với riêng <code>Zn²⁺</code>.',
          'Thể tích <code>EDTA</code> tương đương với riêng <code>Ni²⁺</code> là <code>V(Ni²⁺) = V₁ − V₂ − V₃ = ' + vNi.toFixed(2) + ' mL</code> ⇒ <code>C(Ni²⁺) [mM] = (C<sub>EDTA</sub> × V<sub>Ni</sub> ÷ V<sub>mẫu</sub>) × 1000</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Giải mã cơ chế che phức xianua &amp; giải che chọn lọc bằng anđehit fomic):</b> Ion <code>CN⁻</code> tạo phức vuông phẳng / tứ diện cực bền với các kim loại chuyển tiếp <code>d⁸, d¹⁰</code> (<code>[Ni(CN)₄]²⁻</code> có <code>log β₄ ≈ 30.2</code>; <code>[Zn(CN)₄]²⁻</code> có <code>log β₄ ≈ 19.6</code>), trong khi <code>Mg²⁺</code> hoàn toàn không tạo phức xianua nên chuẩn độ tự do ở <code>V₂</code>. Khi thêm <code>HCHO</code>, chỉ có phức kẽm kém bền hơn và linh động bị cộng nucleophin mở phức: <code>[Zn(CN)₄]²⁻ + 4HCHO + 4H₂O ⟶ Zn²⁺ + 4HOCH₂CN + 4OH⁻</code>, còn <code>[Ni(CN)₄]²⁻</code> trơ động học vẫn bị khóa chặt.</p>' +
          '<p><b>Bước 2 (Tách thể tích <code>EDTA</code> tương đương cho từng cation theo tỉ lệ phức <code>1 : 1</code>):</b></p>' +
          '<div class="math-block"><code>V<sub>EDTA</sub>(tổng 3 ion) = V₁ = ' + vTot.toFixed(2) + ' mL</code> &nbsp;;&nbsp; <code>V<sub>EDTA</sub>(Mg²⁺) = V₂ = ' + vMg.toFixed(2) + ' mL</code> &nbsp;;&nbsp; <code>V<sub>EDTA</sub>(Zn²⁺) = V₃ = ' + vZn.toFixed(2) + ' mL</code><br/>⇒&nbsp; <code>V<sub>EDTA</sub>(Ni²⁺) = V₁ − V₂ − V₃ = ' + vTot.toFixed(2) + ' − ' + vMg.toFixed(2) + ' − ' + vZn.toFixed(2) + ' = ' + vNi.toFixed(2) + ' mL</code></div>' +
          '<p><b>Bước 3 (Tính nồng độ mol của <code>Ni²⁺</code> theo đơn vị <code>mM = mmol/L</code>):</b></p>' +
          '<div class="math-block"><code>n(Ni²⁺) = C<sub>EDTA</sub> · V<sub>Ni</sub> = ' + cEdta.toFixed(4) + ' × ' + vNi.toFixed(2) + ' = ' + (cEdta * vNi).toFixed(4) + ' mmol</code><br/><code>C(Ni²⁺)</code> = ' + frac((cEdta * vNi).toFixed(4) + ' mmol', (vSample / 1000).toFixed(4) + ' L') + ' = <b>' + ansStr + ' mM</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng bảng cân đối cả 3 kim loại &amp; Cảnh báo bẫy):</b> Nồng độ <code>Mg²⁺</code> là <code>' + ((cEdta * vMg / vSample) * 1000).toFixed(1) + ' mM</code> và <code>Zn²⁺</code> là <code>' + ((cEdta * vZn / vSample) * 1000).toFixed(1) + ' mM</code>; cộng với <code>' + ansStr + ' mM Ni²⁺</code> cho tổng <code>' + ((cEdta * vTot / vSample) * 1000).toFixed(1) + ' mM</code> khớp hoàn toàn với <code>V₁ = ' + vTot.toFixed(2) + ' mL</code>! <i>Bẫy thường gặp:</i> Tưởng <code>HCHO</code> giải che luôn cả <code>Ni²⁺</code> hoặc quên đổi <code>M</code> sang <code>mM</code> (nhân <code>1000</code>)!</p>'
      });
    },

    // 412: Chọn lọc dịch chuyển trong oxi hóa Baeyer-Villiger xeton vòng & thủy phân mở vòng lacton
    412: function (rng) {
      rng = ensureRng(rng);
      const ketones = [
        {
          ketName: '2-metylxiclohexanon', ketFormula: 'C₇H₁₂O',
          migGroup: 'cacbon bậc hai –CH(CH₃)– ưu tiên dịch chuyển hơn –CH₂–',
          saltName: 'natri 6-hiđroxiheptanoat', saltFormula: 'C₇H₁₃O₃Na', mwLac: 128.0, mwSalt: 168.0,
          pMajList: [85.0, 88.0, 90.0]
        },
        {
          ketName: '2-etylxiclohexanon', ketFormula: 'C₈H₁₄O',
          migGroup: 'cacbon bậc hai –CH(C₂H₅)– ưu tiên dịch chuyển hơn –CH₂–',
          saltName: 'natri 6-hiđroxioctanoat', saltFormula: 'C₈H₁₅O₃Na', mwLac: 142.0, mwSalt: 182.0,
          pMajList: [88.0, 90.0, 92.0]
        },
        {
          ketName: '2,2-đimetylxiclohexanon', ketFormula: 'C₈H₁₄O',
          migGroup: 'cacbon bậc ba –C(CH₃)₂– ưu tiên dịch chuyển vượt trội so với –CH₂–',
          saltName: 'natri 6-hiđroxi-6-metylheptanoat', saltFormula: 'C₈H₁₅O₃Na', mwLac: 142.0, mwSalt: 182.0,
          pMajList: [94.0, 95.0, 96.0]
        },
        {
          ketName: '2-phenylxiclohexanon', ketFormula: 'C₁₂H₁₄O',
          migGroup: 'cacbon bậc hai benzylic –CH(C₆H₅)– ưu tiên dịch chuyển vượt trội so với –CH₂–',
          saltName: 'natri 6-hiđroxi-6-phenylhexanoat', saltFormula: 'C₁₂H₁₅O₃Na', mwLac: 190.0, mwSalt: 230.0,
          pMajList: [92.0, 95.0]
        }
      ];
      const kt = rng.pick(ketones);
      const nKet = rng.pick([0.100, 0.150, 0.200, 0.250]);
      const pMaj = rng.pick(kt.pMajList);
      const nMaj = +(nKet * (pMaj / 100)).toFixed(5);
      const mSalt = +(nMaj * kt.mwSalt).toFixed(2);
      const ansStr = mSalt.toFixed(2);
      const acc = Array.from(new Set([ansStr, String(mSalt), ansStr.replace('.', ','), String(mSalt).replace('.', ',')]));

      return buildDrill({
        title: 'Oxi Hóa Baeyer–Villiger ' + kt.ketName + ' Bằng m-CPBA & Mở Vòng ε-Lacton',
        statementHtml: 'Oxi hóa hoàn toàn <code>' + nKet.toFixed(3) + ' mol</code> <b>' + kt.ketName + ' (<code>' + kt.ketFormula + '</code>)</b> bằng peraxit <code>m-CPBA</code> trong <code>CH₂Cl₂</code> thu được hỗn hợp hai ε-lacton vòng 7 cạnh đồng phân, trong đó sản phẩm chính (do ' + kt.migGroup + ') chiếm <code>' + pMaj.toFixed(1) + '%</code> tổng số mol lacton. Đem thủy phân hoàn toàn hỗn hợp lacton bằng dung dịch <code>NaOH</code> dư rồi tách riêng muối khan của <b>sản phẩm chính</b> là <b>' + kt.saltName + ' (<code>' + kt.saltFormula + '</code>)</b>. Cho <code>C = 12.0, H = 1.0, O = 16.0, Na = 23.0</code>. Tính khối lượng muối ' + kt.saltName + ' thu được (theo đơn vị <code>g</code>, lấy 2 chữ số thập phân).',
        unit: 'g',
        answerPlaceholder: 'Nhập khối lượng muối sản phẩm chính (g)...',
        acceptedAnswers: acc,
        tolerance: { value: mSalt, relTol: 0.004, absTol: 0.06 },
        answerDisplay: ansStr,
        hints: [
          'Trong chuyển vị Baeyer–Villiger qua trung gian Criegee, nguyên tử oxy của peraxit chèn ưu tiên vào giữa nhóm <code>C=O</code> và cacbon giàu mật độ electron hơn (<code>bậc 3 &gt; bậc 2 &gt; bậc 1</code>), cho <code>n<sub>lacton chính</sub> = ' + nKet.toFixed(3) + ' × ' + pMaj.toFixed(1) + '% = ' + nMaj + ' mol</code>.',
          'Lưu ý bẫy mở vòng este nội phân tử (lacton): <code>Lacton (M = ' + kt.mwLac.toFixed(1) + ') + NaOH (M = 40.0) ⟶ HO–R–COONa</code> (không tách phân tử ancol hay nước ra ngoài!), nên <code>M(' + kt.saltFormula + ') = ' + kt.mwLac.toFixed(1) + ' + 40.0 = ' + kt.mwSalt.toFixed(1) + ' g/mol</code>.',
          'Nhân số mol sản phẩm chính với khối lượng mol muối: <code>m = ' + nMaj + ' × ' + kt.mwSalt.toFixed(1) + '</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Phân tích chọn lọc vị trí chèn oxy Baeyer–Villiger qua trung gian Criegee):</b> Ở bước quyết định tốc độ tách <code>m-ClC₆H₄COO⁻</code> khỏi trung gian cộng Criegee, nhóm thế có khả năng ổn định điện tích dương một phần tốt hơn (' + kt.migGroup + ') sẽ dịch chuyển sang nguyên tử oxy. Vì phản ứng oxi hóa hoàn toàn, số mol ε-lacton chính (vòng 7 cạnh) bằng:</p>' +
          '<div class="math-block"><code>n<sub>lacton chính</sub> = ' + nKet.toFixed(3) + ' mol ×</code> ' + frac(pMaj.toFixed(1), '100') + ' = <code>' + nMaj + ' mol</code></div>' +
          '<p><b>Bước 2 (Bảo toàn nguyên tử khi xà phòng hóa mở vòng lacton bằng <code>NaOH</code>):</b> Khác với este mạch hở (tách rời ancol riêng và muối riêng), ε-lacton là este vòng nội phân tử nên khi thủy phân trong <code>NaOH</code> cả nhóm <code>–OH</code> lẫn nhóm <code>–COONa</code> vẫn nằm trên <b>cùng một mạch cacbon duy nhất</b>:</p>' +
          '<div class="math-block"><code>ε-Lacton (M = ' + kt.mwLac.toFixed(1) + ') + NaOH (40.0)</code> ' + rxn('t°') + ' <code>' + kt.saltFormula + '</code> &nbsp;⇒&nbsp; <code>M<sub>muối</sub> = ' + kt.mwLac.toFixed(1) + ' + 40.0 = ' + kt.mwSalt.toFixed(1) + ' g/mol</code></div>' +
          '<p><b>Bước 3 (Tính khối lượng muối khan của sản phẩm chính):</b></p>' +
          '<div class="math-block"><code>m(' + kt.saltFormula + ') = ' + nMaj + ' mol × ' + kt.mwSalt.toFixed(1) + ' g/mol</code> = <b>' + ansStr + ' g</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng công thức phân tử muối &amp; Cảnh báo bẫy):</b> Cộng trực tiếp nguyên tử khối trong <code>' + kt.saltFormula + '</code> cũng cho đúng <code>M = ' + kt.mwSalt.toFixed(1) + ' g/mol</code> (tăng thêm đúng <code>1 O = 16.0</code> từ bước Baeyer–Villiger cộng <code>1 NaOH = 40.0</code> từ bước mở vòng, tức <code>M<sub>xeton</sub> + 56.0</code>!). <i>Bẫy kinh điển:</i> Trừ nhầm <code>18.0 (H₂O)</code> khi tính phân tử khối muối mở vòng lacton hoặc chọn nhầm nhóm <code>–CH₂–</code> dịch chuyển làm sản phẩm chính!</p>'
      });
    }
  };

  window.PARAMETRIC_DRILL_GENERATORS = Object.assign(
    window.PARAMETRIC_DRILL_GENERATORS || {},
    V60_DRILL_GENERATORS
  );

  /* ========================================================================
     PHẦN 2: 4 BỘ ĐỀ THI OLYMPIAD MỚI (2 ĐỀ CẤP 3 + 2 ĐỀ CẤP 4 = 32 CÂU HỎI)
     Cấu trúc chuẩn mỗi đề (10.0 điểm):
       • Câu 1 – Câu 3: Trắc nghiệm 4 phương án (mcq — 3 × 1.0 = 3.0 điểm)
       • Câu 4 – Câu 5: Đúng / Sai 4 mệnh đề a–b–c–d (tf4 — 2 × 2.0 = 4.0 điểm)
       • Câu 6 – Câu 8: Tính toán định lượng trả lời ngắn (short — 3 × 1.0 = 3.0 điểm)
     ======================================================================== */
  const EXT_MARKER = 'chem_v60_complete_ext';

  const setL3A = {
    _extTag: EXT_MARKER,
    id: 'chem_exam_v60_3a',
    level: 3,
    sourceBadge: 'Olympic 30/4 • Duyên Hải • USNCO',
    title: 'Đề Thi Số 14 (Cấp 3): Chuyên Đề Vô Cơ & Hóa Lý Chuyên THPT: Nhóm Halogen, Bom Nhiệt Lượng Kế ΔU↔ΔH, Kirchhoff & Phân Số Nồng Độ α(pH) (Olympic 30/4 – Duyên Hải – USNCO)',
    subtitle: 'Thủy phân dị ly nước clo, tự oxi hóa–khử Cl₂/KOH, tăng giảm khối lượng hai nấc halogenua, bom nhiệt lượng kế ΔU↔ΔH, định luật Kirchhoff, muối lưỡng tính đa nấc và tách sunfua theo pH.',
    description: 'Bộ đề chuẩn Lớp 10–11 Chuyên Hóa theo cấu trúc Olympic Truyền thống 30/4, Duyên Hải Bắc Bộ và USNCO National Exam: kết nối sâu hóa vô cơ nhóm VIIA với nhiệt hóa học thực nghiệm và cân bằng phân li axit đa nấc trong dung dịch.',
    durationMinutes: 75,
    questions: [
      /* PHẦN I (Trắc nghiệm) — Câu 1 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'inorg',
        topicId: 309,
        subExam: 4,
        sourceTag: 'USNCO & Olympic 30/4 — Cân Bằng Nước Clo',
        promptHtml: 'Trong dung dịch nước clo mới pha ở <code>25 °C</code> tồn tại cân bằng thủy phân dị ly thuận nghịch: <code>Cl₂(aq) + H₂O(l) ⇌ H⁺(aq) + Cl⁻(aq) + HClO(aq)</code> (<code>K<sub>h</sub> = 4.0 × 10⁻⁴</code>; biết <code>HClO</code> là axit rất yếu có <code>pK<sub>a</sub> = 7.53</code>, còn <code>H₂CO₃</code> có <code>pK<sub>a1</sub> = 6.35</code> và <code>pK<sub>a2</sub> = 10.33</code>). Để <b>làm tăng nồng độ phân tử <code>HClO</code> tự do</b> (tác nhân diệt khuẩn và tẩy màu chính) trong dung dịch mà không biến đổi <code>HClO</code> thành muối hipoclorit, người ta thực hiện thao tác nào sau đây?',
        options: [
          { key: 'A', html: 'Nhỏ thêm dung dịch axit clohiđric <code>HCl</code> đặc vào bình nước clo.' },
          { key: 'B', html: 'Đem bình nước clo phơi trực tiếp ngoài ánh nắng mặt trời gay gắt trong nhiều giờ.' },
          { key: 'C', html: 'Khuấy vào bình nước clo một lượng bột đá vôi <code>CaCO₃</code> rắn vừa đủ trong bóng râm mát.' },
          { key: 'D', html: 'Đổ lượng dư dung dịch kiềm mạnh <code>NaOH</code> đặc vào bình nước clo.' }
        ],
        correctOption: 'C',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích bậc thang hằng số axit <code>pK<sub>a</sub></code> &amp; Chuyển dịch cân bằng Le Chatelier):</b> Trong cân bằng <code>Cl₂(aq) + H₂O(l)</code> ' + eqRxn('') + ' <code>H⁺(aq) + Cl⁻(aq) + HClO(aq)</code>, vế phải sinh ra đồng thời một <b>axit mạnh</b> (<code>H⁺ + Cl⁻</code>) và một <b>axit rất yếu</b> là <code>HClO</code> (<code>pK<sub>a</sub> = 7.53 &gt; pK<sub>a1</sub>(H₂CO₃) = 6.35</code>). Muốn kéo cân bằng sang phải để tăng <code>[HClO]</code> mà vẫn giữ nguyên dạng phân tử <code>HClO</code>, cần một chất chỉ trung hòa chọn lọc <code>H⁺</code> của <code>HCl</code> mà không đủ mạnh để lấy proton của <code>HClO</code>:</p>' +
          '<div class="math-block"><code>2Cl₂(aq) + CaCO₃(r) + H₂O(l)</code> ' + rxn('') + ' <code>Ca²⁺(aq) + 2Cl⁻(aq) + CO₂(k)↑ + 2HClO(aq)</code></div>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Thêm <code>HCl</code> đặc làm tăng đồng thời cả <code>[H⁺]</code> lẫn <code>[Cl⁻]</code> ở vế phải, đẩy mạnh cân bằng lùi sang trái giải phóng khí <code>Cl₂↑</code> bay ra ngoài nên nồng độ <code>[HClO]</code> giảm sút nghiêm trọng.</li>' +
          '<li><b>Phương án B (SAI):</b> Dưới bức xạ tử ngoại của ánh sáng mặt trời (<code>hν</code>), <code>HClO</code> kém bền quang hóa bị phân hủy nhanh theo phản ứng một chiều <code>2HClO</code> ' + rxn('ánh sáng') + ' <code>2HCl + O₂↑</code> làm nước clo mất hoàn toàn tính tẩy màu và biến thành dung dịch <code>HCl</code> loãng.</li>' +
          '<li><b>Phương án C (ĐÚNG):</b> Đá vôi <code>CaCO₃</code> tiêu thụ hết ion <code>H⁺</code> tự do giải phóng khí <code>CO₂↑</code> thoát khỏi hệ, nhưng vì <code>HClO</code> (<code>pK<sub>a</sub> = 7.53</code>) yếu hơn nấc 1 của axit cacbonic (<code>pK<sub>a1</sub> = 6.35</code>) nên <code>HClO</code> không phản ứng giải phóng <code>CO₂</code> với <code>CaCO₃</code>, giúp nồng độ phân tử <code>HClO</code> tăng vọt.</li>' +
          '<li><b>Phương án D (SAI):</b> Dùng dư kiềm mạnh <code>NaOH</code> đặc tuy kéo hết <code>Cl₂</code> sang phải nhưng trung hòa luôn toàn bộ phân tử <code>HClO</code> thành anion muối <code>ClO⁻</code> (<code>HClO + OH⁻ ⟶ ClO⁻ + H₂O</code>, tạo nước Javel có <code>pH &gt; 12</code>), làm nồng độ phân tử <code>[HClO]</code> tự do tiến về <code>0</code>!</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 2 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'phys',
        topicId: 310,
        subExam: 1,
        sourceTag: 'USNCO National — Nhiệt Lượng Kế Đẳng Tích vs Đẳng Áp',
        promptHtml: 'Thực hiện đốt cháy hoàn toàn từng chất hữu cơ dưới đây bằng khí <code>O₂(k)</code> ở nhiệt độ chuẩn <code>T = 298.15 K</code> để tạo toàn bộ sản phẩm bền là khí <code>CO₂(k)</code> và nước lỏng <code>H₂O(l)</code> (coi các chất khí tuân theo phương trình khí lí tưởng). Ở phản ứng đốt cháy nào sau đây, <b>độ lớn nhiệt lượng tỏa ra ở áp suất không đổi <code>|Δ<sub>c</sub>H°<sub>298</sub>|</code> lớn hơn độ lớn nhiệt lượng tỏa ra ở thể tích không đổi <code>|Δ<sub>c</sub>U°<sub>298</sub>|</code></b> đúng một lượng bằng <code>2RT ≈ 4.96 kJ/mol</code>?',
        options: [
          { key: 'A', html: '<code>C(graphit, r) + O₂(k) ⟶ CO₂(k)</code>' },
          { key: 'B', html: '<code>C₆H₁₂O₆(r, α-D-glucozơ) + 6O₂(k) ⟶ 6CO₂(k) + 6H₂O(l)</code>' },
          { key: 'C', html: '<code>2HCOOH(l, axit fomic) + O₂(k) ⟶ 2CO₂(k) + 2H₂O(l)</code>' },
          { key: 'D', html: '<code>C₁₀H₈(r, naphtalen) + 12O₂(k) ⟶ 10CO₂(k) + 4H₂O(l)</code>' }
        ],
        correctOption: 'D',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích dấu của <code>Δ<sub>c</sub>H°</code>, <code>Δ<sub>c</sub>U°</code> và công giãn nở khí <code>Δn<sub>khí</sub>RT</code>):</b> Mọi phản ứng đốt cháy đều tỏa nhiệt mạnh nên cả <code>Δ<sub>c</sub>H° &lt; 0</code> và <code>Δ<sub>c</sub>U° &lt; 0</code> (với <code>|Δ<sub>c</sub>H°| = −Δ<sub>c</sub>H°</code> và <code>|Δ<sub>c</sub>U°| = −Δ<sub>c</sub>U°</code>). Từ hệ thức liên hệ ở <code>T = 298.15 K</code> (chỉ đếm hệ số các chất ở trạng thái khí <code>(k)</code>):</p>' +
          '<div class="math-block"><code>Δ<sub>c</sub>H° = Δ<sub>c</sub>U° + Δn<sub>khí</sub> · R · T</code> &nbsp;⇒&nbsp; <code>|Δ<sub>c</sub>H°| − |Δ<sub>c</sub>U°| = −Δn<sub>khí</sub> · R · T</code></div>' +
          '<p>Để <code>|Δ<sub>c</sub>H°| − |Δ<sub>c</sub>U°| = +2RT</code> thì bắt buộc biến thiên số mol khí của phương trình phải bằng <b><code>Δn<sub>khí</sub> = −2</code></b> (số mol khí giảm đi <code>2</code> mol, khí quyển nén vào hệ truyền thêm năng lượng giúp hệ tỏa ra môi trường nhiều nhiệt hơn).</p>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Than chì <code>C(r)</code> là chất rắn; chỉ có <code>1 mol O₂(k)</code> tạo <code>1 mol CO₂(k)</code> nên <code>Δn<sub>khí</sub> = 1 − 1 = 0 ⇒ |Δ<sub>c</sub>H°| = |Δ<sub>c</sub>U°|</code>.</li>' +
          '<li><b>Phương án B (SAI):</b> Ở <code>298.15 K</code>, cả <code>C₆H₁₂O₆(r)</code> và <code>H₂O(l)</code> đều ở pha ngưng tụ; pha khí có <code>Δn<sub>khí</sub> = 6(CO₂) − 6(O₂) = 0 ⇒ |Δ<sub>c</sub>H°| = |Δ<sub>c</sub>U°|</code> (bẫy đếm nhầm <code>6H₂O(l)</code> thành hơi nước!).</li>' +
          '<li><b>Phương án C (SAI):</b> Phản ứng này có <code>Δn<sub>khí</sub> = 2(CO₂) − 1(O₂) = +1 &gt; 0</code>; hệ phải tốn bớt <code>1RT</code> năng lượng sinh công đẩy khí quyển giãn nở nên <code>|Δ<sub>c</sub>H°|</code> <b>nhỏ hơn</b> <code>|Δ<sub>c</sub>U°|</code> một lượng <code>RT ≈ 2.48 kJ</code>!</li>' +
          '<li><b>Phương án D (ĐÚNG):</b> Naphtalen <code>C₁₀H₈(r)</code> là chất rắn và <code>4H₂O(l)</code> là chất lỏng, nên <code>Δn<sub>khí</sub> = 10(CO₂) − 12(O₂) = −2</code>, dẫn tới <code>Δ<sub>c</sub>H° = Δ<sub>c</sub>U° − 2RT</code> hay <code>|Δ<sub>c</sub>H°| = |Δ<sub>c</sub>U°| + 2RT</code> (lớn hơn đúng <code>2 × 8.314 × 298.15 ≈ 4.96 kJ/mol</code>).</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 3 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'analyt',
        topicId: 311,
        subExam: 1,
        sourceTag: 'Duyên Hải Bắc Bộ — Dung Dịch Muối Lưỡng Tính Axit Đa Nấc',
        promptHtml: 'Ở <code>25 °C</code>, biết axit photphoric <code>H₃PO₄</code> có ba hằng số phân li <code>pK<sub>a1</sub> = 2.15</code>, <code>pK<sub>a2</sub> = 7.20</code>, <code>pK<sub>a3</sub> = 12.35</code>; còn axit cacbonic <code>H₂CO₃</code> có <code>pK<sub>a1</sub> = 6.35</code> và <code>pK<sub>a2</sub> = 10.33</code>. Khi đo <code>pH</code> của bốn dung dịch muối có cùng nồng độ <code>0.10 M</code> dưới đây ở <code>25 °C</code>, dung dịch nào có môi trường <b>axit</b> (<code>pH &lt; 7.00</code>)?',
        options: [
          { key: 'A', html: 'Dung dịch <code>NaHCO₃ 0.10 M</code>' },
          { key: 'B', html: 'Dung dịch <code>NaH₂PO₄ 0.10 M</code>' },
          { key: 'C', html: 'Dung dịch <code>Na₂HPO₄ 0.10 M</code>' },
          { key: 'D', html: 'Dung dịch <code>Na₂CO₃ 0.10 M</code>' }
        ],
        correctOption: 'B',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích cạnh tranh cho proton – nhận proton của anion lưỡng tính):</b> Với một anion trung gian <code>HA⁻</code> nằm giữa hai nấc phân li liên tiếp <code>pK<sub>a(k)</sub></code> và <code>pK<sub>a(k+1)</sub></code> (ở nồng độ đủ lớn như <code>0.10 M</code> thỏa mãn <code>C · K<sub>a(k+1)</sub> ≫ K<sub>w</sub></code>), sự cân bằng proton <code>2HA⁻ ⇌ H₂A + A²⁻</code> quyết định giá trị <code>pH</code> nằm ở trung bình cộng của hai <code>pK<sub>a</sub></code> kề sát nó:</p>' +
          '<div class="math-block"><code>pH(muối lưỡng tính) ≈</code> ' + frac('pK<sub>a(trước)</sub> + pK<sub>a(sau)</sub>', '2') + '</div>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Ion <code>HCO₃⁻</code> nằm giữa <code>pK<sub>a1</sub> = 6.35</code> và <code>pK<sub>a2</sub> = 10.33</code> nên dung dịch <code>NaHCO₃ 0.10 M</code> có <code>pH ≈ ½(6.35 + 10.33) = 8.34 &gt; 7.00</code> (môi trường kiềm yếu do khả năng nhận proton <code>K<sub>b</sub> = 10⁻⁷·⁶⁵</code> mạnh hơn phân li <code>K<sub>a2</sub> = 10⁻¹⁰·³³</code>).</li>' +
          '<li><b>Phương án B (ĐÚNG):</b> Ion <code>H₂PO₄⁻</code> nằm giữa nấc 1 (<code>pK<sub>a1</sub> = 2.15</code>) và nấc 2 (<code>pK<sub>a2</sub> = 7.20</code>): hằng số phân li axit <code>K<sub>a2</sub> = 10⁻⁷·²⁰</code> lớn hơn vạn lần hằng số thủy phân bazơ <code>K<sub>b3</sub> = K<sub>w</sub> ÷ K<sub>a1</sub> = 10⁻¹¹·⁸⁵</code>, cho <code>pH ≈ ½(2.15 + 7.20) = 4.68 &lt; 7.00</code> (môi trường <b>axit</b> rõ rệt!).</li>' +
          '<li><b>Phương án C (SAI):</b> Ion <code>HPO₄²⁻</code> nằm giữa nấc 2 (<code>pK<sub>a2</sub> = 7.20</code>) và nấc 3 (<code>pK<sub>a3</sub> = 12.35</code>) nên dung dịch <code>Na₂HPO₄ 0.10 M</code> có <code>pH ≈ ½(7.20 + 12.35) = 9.78 &gt; 7.00</code> (môi trường kiềm).</li>' +
          '<li><b>Phương án D (SAI):</b> Ion <code>CO₃²⁻</code> là bazơ hai nấc không còn proton axit (<code>pK<sub>b1</sub> = 14.00 − 10.33 = 3.67</code>), thủy phân mạnh trong nước cho môi trường kiềm rõ rệt (<code>pH ≈ 11.66 &gt; 7.00</code>).</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'inorg',
        topicId: 309,
        subExam: 3,
        sourceTag: 'Olympic 30/4 — Hóa Học Chuyên Sâu Nhóm Halogen VIIA',
        promptHtml: 'Khảo sát tính chất hóa học, cấu tạo hợp chất và phương pháp điều chế các đơn chất – hợp chất nhóm Halogen (<code>F, Cl, Br, I</code>) trong phòng thí nghiệm. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Khi sục khí <code>Cl₂</code> vào dung dịch <code>KOH</code> loãng ở nhiệt độ phòng tạo hỗn hợp muối <code>KCl + KClO</code>; nhưng khi sục <code>Cl₂</code> vào dung dịch <code>KOH</code> đặc đun nóng ở <code>75–80 °C</code>, ion <code>ClO⁻</code> tự oxi hóa – khử nhanh chuyển thành <code>KClO₃</code> theo tỉ lệ mol tổng cộng <code>n(KCl) : n(KClO₃) = 5 : 1</code>.', isTrue: true },
          { html: 'Bột tẩy trắng clorua vôi <code>CaOCl₂</code> (điều chế khi cho khí <code>Cl₂</code> tác dụng với vôi tôi <code>Ca(OH)₂</code> ẩm ở <code>30 °C</code>) là một <b>muối hỗn tạp</b> của cation <code>Ca²⁺</code> liên kết đồng thời với một anion clorua <code>Cl⁻</code> (số oxi hóa <code>−1</code>) và một anion hipoclorit <code>ClO⁻</code> (số oxi hóa <code>+1</code>).', isTrue: true },
          { html: 'Tương tự phương pháp sunfat điều chế khí <code>HCl</code> từ <code>NaCl(r) + H₂SO₄(đặc, t°)</code>, trong phòng thí nghiệm người ta điều chế khí hiđro iotua <code>HI</code> tinh khiết bằng cách đun nóng tinh thể <code>NaI</code> rắn với dung dịch <code>H₂SO₄ 98%</code>.', isTrue: false },
          { html: 'Trong dung dịch nước loãng ở <code>25 °C</code>, lực axit tăng dần đều theo chiều <code>HF &lt; HCl &lt; HBr &lt; HI</code> chủ yếu do bán kính nguyên tử halogen tăng làm năng lượng liên kết <code>H–X</code> giảm mạnh từ <code>H–F</code> (<code>567 kJ/mol</code>) xuống <code>H–I</code> (<code>298 kJ/mol</code>).', isTrue: true }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Phân tích phản ứng nhiệt động &amp; Quy luật thế oxi hóa – khử dãy Halogen):</b> Trong dãy <code>F₂ → Cl₂ → Br₂ → I₂</code>, khả năng oxi hóa của đơn chất giảm dần kéo theo tính khử của các ion halogenua tăng vọt từ <code>F⁻</code> (hầu như không có tính khử hóa học) đến <code>Cl⁻ &lt; Br⁻ &lt; I⁻</code> (chất khử mạnh):</p>' +
          '<div class="math-block"><code>3Cl₂ + 6KOH<sub>đặc</sub></code> ' + rxn('75–80 °C') + ' <code>5KCl + KClO₃ + 3H₂O</code><br/><code>8NaI(r) + 5H₂SO₄(đặc, t°)</code> ' + rxn('') + ' <code>4I₂(tím) + H₂S(k)↑ + 4Na₂SO₄ + 4H₂O</code></div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Ở nhiệt độ cao <code>75–80 °C</code>, quá trình <code>3ClO⁻ ⟶ 2Cl⁻ + ClO₃⁻</code> đạt tốc độ lớn nên phản ứng tổng quát có <code>5</code> nguyên tử <code>Cl⁰</code> nhận <code>5e</code> xuống <code>5 KCl</code> cân bằng với <code>1</code> nguyên tử <code>Cl⁰</code> nhường <code>5e</code> lên <code>1 KClO₃</code> (tỉ lệ <code>5 : 1</code>).</li>' +
          '<li><b>b) [ĐÚNG]:</b> Cấu trúc <code>Cl⁻–Ca²⁺–OCl⁻</code> giải thích vì sao trong <code>CaOCl₂</code> hai nguyên tử clo không có số oxi hóa <code>0</code> như đơn chất mà mang hai mức oxi hóa riêng biệt <code>−1</code> và <code>+1</code>; khi gặp <code>HCl</code> xảy ra phản ứng hợp nhất số oxi hóa <code>Cl⁻¹ + Cl⁺¹ + 2H⁺ ⟶ Cl₂⁰↑ + H₂O</code> giải phóng clo hoạt động.</li>' +
          '<li><b>c) [SAI]:</b> Đây là bẫy thực nghiệm kinh điển! Ion <code>I⁻</code> (và cả <code>Br⁻</code>) có tính khử mạnh nên bị <code>H₂SO₄</code> đặc nóng oxi hóa ngay lập tức thành hơi <code>I₂</code> màu tím kèm khí mùi trứng thối <code>H₂S</code> (hoặc <code>SO₂, S</code>) làm bẩn và mất hoàn toàn <code>HI</code>! Muốn điều chế <code>HBr, HI</code> tinh khiết phải dùng axit không có tính oxi hóa như <code>H₃PO₄</code> đặc hoặc thủy phân <code>PI₃ + 3H₂O ⟶ H₃PO₃ + 3HI↑</code>.</li>' +
          '<li><b>d) [ĐÚNG]:</b> Tuy Flo có độ âm điện lớn nhất nhưng do liên kết <code>H–F</code> quá ngắn và bền (kèm cặp ion liên kết hiđro chặt <code>F⁻···H₃O⁺</code>) nên <code>HF</code> là axit yếu (<code>pK<sub>a</sub> ≈ 3.17</code>), trong khi <code>HCl, HBr, HI</code> có liên kết dài, yếu dần nên phân li hoàn toàn với lực axit tăng dần <code>HCl &lt; HBr &lt; HI</code>.</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'phys',
        topicId: 310,
        subExam: 2,
        sourceTag: 'USNCO & Duyên Hải — Định Luật Kirchhoff & Năng Lượng Cộng Hưởng',
        promptHtml: 'Xét hai hệ nhiệt động học thực nghiệm:<br/>• <b>Hệ (I):</b> Phản ứng tổng hợp amoniac <code>N₂(k) + 3H₂(k) ⇌ 2NH₃(k)</code> ở <code>300 K</code> có biến thiên enthalpy chuẩn <code>Δ<sub>r</sub>H°<sub>300</sub> = −92.0 kJ/mol</code>; nhiệt dung mol đẳng áp trung bình không đổi trong miền <code>300–500 K</code> là <code>C<sub>p</sub>°(N₂) = 29.1</code>, <code>C<sub>p</sub>°(H₂) = 28.8</code> và <code>C<sub>p</sub>°(NH₃) = 37.0 J/(mol·K)</code>.<br/>• <b>Hệ (II):</b> Ở <code>298 K</code>, hiđro hóa <code>1 mol</code> xiclohexen (<code>1</code> nối đôi <code>C=C</code> cô lập) thành xiclohexan tỏa nhiệt <code>ΔH₁ = −120.0 kJ/mol</code>, trong khi hiđro hóa hoàn toàn <code>1 mol</code> benzen (<code>C₆H₆ + 3H₂ ⟶ C₆H₁₂</code>) thực tế chỉ tỏa nhiệt <code>ΔH<sub>thực</sub> = −208.0 kJ/mol</code>.<br/>Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Hiệu nhiệt dung mol đẳng áp chuẩn của phản ứng tổng hợp <code>NH₃</code> ở Hệ (I) bằng <code>Δ<sub>r</sub>C<sub>p</sub>° = −41.5 J/(mol·K)</code>.', isTrue: true },
          { html: 'Theo định luật Kirchhoff, khi nâng nhiệt độ từ <code>300 K</code> lên <code>500 K</code>, biến thiên enthalpy chuẩn của phản ứng Hệ (I) trở thành <code>Δ<sub>r</sub>H°<sub>500</sub> = −100.3 kJ/mol</code>.', isTrue: true },
          { html: 'Vì ở <code>500 K</code> phản ứng Hệ (I) tỏa ra lượng nhiệt lớn hơn ở <code>300 K</code> (<code>|Δ<sub>r</sub>H°<sub>500</sub>| &gt; |Δ<sub>r</sub>H°<sub>300</sub>|</code>), nên khi nâng nhiệt độ từ <code>300 K</code> lên <code>500 K</code> hằng số cân bằng nhiệt động <code>K<sub>p</sub></code> của phản ứng tổng hợp <code>NH₃</code> tăng lên.', isTrue: false },
          { html: 'Từ chu trình Hess ở Hệ (II), vòng thơm benzen có mức năng lượng thấp hơn (bền hóa hơn) mô hình giả định <i>xiclohexa-1,3,5-trien</i> có ba nối đôi không liên hợp một đại lượng năng lượng cộng hưởng bằng <code>152.0 kJ/mol</code>.', isTrue: true }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Thiết lập Định luật Kirchhoff, Phương trình đẳng áp Van \'t Hoff &amp; Giản đồ mức enthalpy):</b></p>' +
          '<div class="math-block"><code>Δ<sub>r</sub>C<sub>p</sub>° = 2C<sub>p</sub>°(NH₃) − [C<sub>p</sub>°(N₂) + 3C<sub>p</sub>°(H₂)]</code> &nbsp;;&nbsp; <code>Δ<sub>r</sub>H°(T₂) = Δ<sub>r</sub>H°(T₁) + Δ<sub>r</sub>C<sub>p</sub>° · (T₂ − T₁)</code><br/>' + frac('d(ln K<sub>p</sub>)', 'dT') + ' = ' + frac('Δ<sub>r</sub>H°', 'R · T²') + ' &nbsp;;&nbsp; <code>E<sub>cộng hưởng</sub> = |3 · ΔH₁| − |ΔH<sub>thực</sub>|</code></div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Thay số đúng hệ số hợp thức: <code>Δ<sub>r</sub>C<sub>p</sub>° = 2 × 37.0 − (29.1 + 3 × 28.8) = 74.0 − (29.1 + 86.4) = 74.0 − 115.5 = −41.5 J/(mol·K)</code>.</li>' +
          '<li><b>b) [ĐÚNG]:</b> Đổi <code>Δ<sub>r</sub>C<sub>p</sub>° = −0.0415 kJ/(mol·K)</code> với <code>ΔT = 500 − 300 = 200 K</code>: <code>Δ<sub>r</sub>H°<sub>500</sub> = −92.0 + (−0.0415) × 200 = −92.0 − 8.3 = −100.3 kJ/mol</code>.</li>' +
          '<li><b>c) [SAI]:</b> Theo phương trình đẳng áp Van \'t Hoff <code>d(ln K<sub>p</sub>)/dT = Δ<sub>r</sub>H° ÷ (RT²)</code>, chiều biến thiên của <code>K<sub>p</sub></code> theo nhiệt độ phụ thuộc vào <b>dấu của <code>Δ<sub>r</sub>H°</code></b>! Vì trong toàn miền <code>300–500 K</code> phản ứng luôn tỏa nhiệt (<code>Δ<sub>r</sub>H° &lt; 0</code>), đạo hàm <code>d(ln K<sub>p</sub>)/dT &lt; 0</code> nên khi tăng nhiệt độ từ <code>300 K</code> lên <code>500 K</code> hằng số cân bằng <code>K<sub>p</sub></code> <b>giảm đi hàng nghìn lần</b> (việc nhà máy Haber vận hành ở <code>450 °C</code> là để <i>tăng tốc độ động học</i> phá vỡ liên kết <code>N≡N</code> chứ không phải để tăng <code>K<sub>p</sub></code>!).</li>' +
          '<li><b>d) [ĐÚNG]:</b> Nếu benzen chứa ba nối đôi cô lập không giải tỏa electron <code>π</code>, nhiệt tỏa ra khi hiđro hóa về cùng mức đích xiclohexan phải là <code>3 × (−120.0) = −360.0 kJ/mol</code>; thực tế chỉ tỏa <code>−208.0 kJ/mol</code> chứng tỏ trạng thái đầu của benzen thực đã nằm thấp hơn mô hình ba nối đôi cô lập đúng <code>360.0 − 208.0 = 152.0 kJ/mol</code>.</li>' +
          '</ul>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 6 */
      {
        type: 'short',
        points: 1.0,
        domain: 'inorg',
        topicId: 309,
        subExam: 2,
        sourceTag: 'Olympic 30/4 — Tăng Giảm Khối Lượng Hai Nấc Halogenua',
        unit: 'g',
        acceptedAnswers: ['18.54', '18,54', '18.5'],
        tolerance: { value: 18.54, relTol: 0.004, absTol: 0.06 },
        placeholder: 'Nhập khối lượng NaBr ban đầu (g)...',
        promptHtml: 'Hòa tan hoàn toàn <code>48.24 g</code> hỗn hợp muối rắn <code>X</code> gồm <code>NaCl</code>, <code>NaBr</code> và <code>NaI</code> vào nước cất, thêm lượng dư nước brom (<code>Br₂</code>) khuấy kỹ rồi cô cạn hoàn toàn dung dịch (đuổi sạch hơi <code>Br₂</code> dư và <code>I₂</code> thăng hoa) thu được <code>42.60 g</code> hỗn hợp muối khan <code>Y</code>. Hòa tan toàn bộ <code>Y</code> vào nước, sục tiếp khí clo (<code>Cl₂</code>) dư đến phản ứng hoàn toàn rồi cô cạn thu được <code>29.25 g</code> một muối khan duy nhất. Cho <code>Na = 23.0, Cl = 35.5, Br = 80.0, I = 127.0</code>. Tính khối lượng <code>NaBr</code> có sẵn trong <code>48.24 g</code> hỗn hợp <code>X</code> ban đầu (theo đơn vị <code>g</code>, lấy 2 chữ số thập phân).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Phân tích chọn lọc oxi hóa theo dãy thế khử <code>Cl₂ &gt; Br₂ &gt; I₂</code>:</b> Ở Giai đoạn 1 (<code>+ Br₂ dư</code>), chỉ có riêng <code>NaI</code> bị đẩy thành <code>NaBr</code> (<code>2NaI + Br₂ ⟶ 2NaBr + I₂↑</code>), cứ <code>1 mol I⁻ (127.0)</code> thay bằng <code>1 mol Br⁻ (80.0)</code> làm khối lượng muối khan giảm <code>ΔM₁ = 127.0 − 80.0 = 47.0 g/mol</code>. Ở Giai đoạn 2 (<code>+ Cl₂ dư</code>), <b>toàn bộ <code>NaBr</code> trong <code>Y</code></b> (gồm cả <code>NaBr</code> có sẵn ban đầu lẫn <code>NaBr</code> mới sinh ra ở Giai đoạn 1!) bị chuyển thành <code>NaCl</code>, mỗi mol giảm <code>ΔM₂ = 80.0 − 35.5 = 44.5 g/mol</code>.</p>' +
          '<p><b>Bước 2: Thiết lập hệ thức tăng giảm khối lượng cho từng nấc cô cạn:</b></p>' +
          '<div class="math-block"><code>n(NaI)<sub>đầu</sub></code> = ' + frac('m<sub>X</sub> − m<sub>Y</sub>', '47.0') + ' &nbsp;;&nbsp; <code>n(NaBr)<sub>tổng ở Y</sub></code> = ' + frac('m<sub>Y</sub> − m<sub>cuối</sub>', '44.5') + '<br/><code>n(NaBr)<sub>đầu</sub> = n(NaBr)<sub>tổng ở Y</sub> − n(NaI)<sub>đầu</sub></code></div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số chi tiết (với <code>M(NaBr) = 23.0 + 80.0 = 103.0 g/mol</code>):</b></p>' +
          '<div class="math-block"><code>n(NaI)<sub>đầu</sub></code> = ' + frac('48.24 − 42.60', '47.0') + ' = ' + frac('5.64', '47.0') + ' = <code>0.120 mol</code><br/><code>n(NaBr)<sub>tổng ở Y</sub></code> = ' + frac('42.60 − 29.25', '44.5') + ' = ' + frac('13.35', '44.5') + ' = <code>0.300 mol</code><br/><code>n(NaBr)<sub>đầu</sub> = 0.300 − 0.120 = 0.180 mol</code> &nbsp;⇒&nbsp; <code>m(NaBr)<sub>đầu</sub> = 0.180 × 103.0</code> = <b>18.54 g</b></div>' +
          '<p><b>Bước 4: Kiểm chứng Bảo toàn Nguyên tố Natri toàn trình &amp; Cảnh báo bẫy:</b> Muối cuối cùng là <code>NaCl</code> duy nhất (<code>M = 58.5 g/mol</code>) có <code>n(NaCl)<sub>cuối</sub> = 29.25 ÷ 58.5 = 0.500 mol</code>, suy ra <code>n(NaCl)<sub>đầu</sub> = 0.500 − 0.180 − 0.120 = 0.200 mol</code> (<code>11.70 g</code>); thử tổng khối lượng đầu: <code>11.70 + 18.54 + 0.120 × 150.0 = 11.70 + 18.54 + 18.00 = 48.24 g</code> (khớp tuyệt đối 100%!). <i>Bẫy chết người:</i> Quên trừ <code>0.120 mol NaBr</code> mới sinh từ <code>NaI</code> ở Giai đoạn 1 (nhân nhầm <code>0.300 × 103.0 = 30.90 g</code>)!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 7 */
      {
        type: 'short',
        points: 1.0,
        domain: 'analyt',
        topicId: 311,
        subExam: 4,
        sourceTag: 'Duyên Hải & USNCO — Cửa Sổ pH Tách Kết Tủa Phân Đoạn Sunfua',
        unit: '',
        acceptedAnswers: ['4.5', '4.50', '4,5', '4,50'],
        tolerance: { value: 4.5, relTol: 0.004, absTol: 0.02 },
        placeholder: 'Nhập giá trị pH cực đại...',
        promptHtml: 'Ở <code>25 °C</code>, sục liên tục khí <code>H₂S</code> đến bão hòa (duy trì nồng độ phân tử <code>[H₂S] = 0.100 M</code>) vào dung dịch chứa đồng thời hai cation <code>Cd²⁺ 0.050 M</code> và <code>Mn²⁺ 0.050 M</code>. Biết axit <code>H₂S</code> có tích hai hằng số phân li <code>K<sub>a1</sub> · K<sub>a2</sub> = 1.0 × 10⁻²⁰</code>, tích số tan của hai muối sunfua là <code>K<sub>sp</sub>(CdS) = 1.0 × 10⁻²⁷</code> và <code>K<sub>sp</sub>(MnS) = 5.0 × 10⁻¹⁴</code>. Tính giá trị <code>pH</code> lớn nhất của dung dịch để kết tủa màu hồng nhạt <code>MnS</code> vẫn <b>chưa bắt đầu xuất hiện</b> (nhờ đó tách chọn lọc hoàn toàn kết tủa vàng <code>CdS↓</code>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Thiết lập cân bằng gộp điều khiển <code>[S²⁻]</code> bằng <code>pH</code>:</b> Nhân hai nấc phân li của <code>H₂S</code> trong dung dịch bão hòa <code>[H₂S] = 0.100 M</code>:</p>' +
          '<div class="math-block"><code>H₂S(aq)</code> ' + eqRxn('K<sub>a1</sub>·K<sub>a2</sub> = 10⁻²⁰') + ' <code>2H⁺(aq) + S²⁻(aq)</code> &nbsp;⇒&nbsp; <code>[H⁺]² · [S²⁻] = (1.0 × 10⁻²⁰) × 0.100 = 1.0 × 10⁻²¹</code></div>' +
          '<p><b>Bước 2: Xác định ngưỡng nồng độ <code>[S²⁻]<sub>max</sub></code> để <code>MnS</code> chưa kết tủa:</b> Điều kiện giới hạn sát điểm bắt đầu xuất hiện <code>MnS↓</code> ứng với tích ion chạm đúng <code>K<sub>sp</sub>(MnS)</code>:</p>' +
          '<div class="math-block"><code>[Mn²⁺]₀ · [S²⁻]<sub>max</sub> = K<sub>sp</sub>(MnS)</code> &nbsp;⇒&nbsp; <code>[S²⁻]<sub>max</sub></code> = ' + frac('5.0 × 10⁻¹⁴', '0.050') + ' = <code>1.0 × 10⁻¹² M</code></div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số tìm ngưỡng <code>[H⁺]<sub>min</sub></code> và <code>pH<sub>max</sub></code>:</b> Khi <code>pH</code> càng lớn thì <code>[H⁺]</code> càng nhỏ và <code>[S²⁻]</code> càng lớn, nên <code>pH<sub>max</sub></code> ứng với <code>[S²⁻]<sub>max</sub> = 1.0 × 10⁻¹² M</code>:</p>' +
          '<div class="math-block"><code>[H⁺]<sub>min</sub>²</code> = ' + frac('1.0 × 10⁻²¹', '1.0 × 10⁻¹²') + ' = <code>1.0 × 10⁻⁹</code> &nbsp;⇒&nbsp; <code>[H⁺]<sub>min</sub> = 10<sup>−4.50</sup> M</code> &nbsp;⇒&nbsp; <code>pH<sub>max</sub></code> = <b>4.50</b></div>' +
          '<p><b>Bước 4: Kiểm chứng mức độ kết tủa hoàn toàn của <code>CdS↓</code> tại <code>pH = 4.50</code> &amp; Cảnh báo bẫy:</b> Tại <code>[S²⁻] = 1.0 × 10⁻¹² M</code>, nồng độ <code>Cd²⁺</code> còn sót lại trong dung dịch chỉ là <code>[Cd²⁺]<sub>còn</sub> = K<sub>sp</sub>(CdS) ÷ [S²⁻] = 1.0 × 10⁻²⁷ ÷ 1.0 × 10⁻¹² = 1.0 × 10⁻¹⁵ M ≪ 10⁻⁶ M</code> (đã tách <code>&gt; 99.999999% Cd²⁺</code>!). <i>Bẫy thường gặp:</i> Quên nhân nồng độ <code>[H₂S] = 0.100 M</code> (lấy nhầm <code>[H⁺]²[S²⁻] = 10⁻²⁰</code> ra <code>pH = 4.0</code>) hoặc quên khai căn bậc hai của <code>[H⁺]²</code>!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 8 */
      {
        type: 'short',
        points: 1.0,
        domain: 'phys',
        topicId: 310,
        subExam: 1,
        sourceTag: 'USNCO — Bom Nhiệt Lượng Kế Đẳng Tích Toluen C₇H₈(l)',
        unit: 'kJ/mol',
        acceptedAnswers: ['-3909.0', '−3909.0', '-3909', '−3909', '-3909,0', '−3909,0'],
        tolerance: { value: -3908.96, relTol: 0.002, absTol: 0.25 },
        placeholder: 'Nhập ΔcH°298 (kJ/mol, giữ dấu âm)...',
        promptHtml: 'Đốt cháy hoàn toàn <code>0.460 g</code> toluen lỏng tinh khiết <code>C₇H₈(l)</code> (<code>M = 92.0 g/mol</code>) bằng khí oxy dư trong bom nhiệt lượng kế thể tích không đổi ở <code>T = 298.15 K</code> tạo thành khí <code>CO₂(k)</code> và nước lỏng <code>H₂O(l)</code>. Nhiệt tỏa ra làm toàn bộ hệ nhiệt lượng kế (có nhiệt dung tổng cộng <code>C<sub>cal</sub> = 9.760 kJ/K</code>) tăng nhiệt độ thêm <code>ΔT = 2.000 K</code>. Cho <code>R = 8.314 J/(mol·K)</code>. Tính biến thiên enthalpy đốt cháy chuẩn <code>Δ<sub>c</sub>H°<sub>298</sub></code> của <code>C₇H₈(l)</code> (theo đơn vị <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân, <b>giữ dấu âm</b>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Tính biến thiên nội năng mol chuẩn <code>Δ<sub>c</sub>U°<sub>298</sub></code>:</b> Số mol toluen lỏng đem đốt là <code>n = 0.460 g ÷ 92.0 g/mol = 0.00500 mol</code>. Nhiệt lượng tỏa ra ở điều kiện đẳng tích mà nhiệt lượng kế thu vào là <code>q<sub>V</sub> = C<sub>cal</sub> · ΔT = 9.760 × 2.000 = 19.520 kJ</code>, suy ra <code>Δ<sub>c</sub>U°<sub>298</sub> = −19.520 ÷ 0.00500 = −3904.0 kJ/mol</code>.</p>' +
          '<p><b>Bước 2: Viết phương trình đốt cháy chuẩn ở <code>298.15 K</code> &amp; Tính <code>Δn<sub>khí</sub></code>:</b></p>' +
          '<div class="math-block"><code>C₇H₈(l) + 9 O₂(k)</code> ' + rxn('298.15 K') + ' <code>7 CO₂(k) + 4 H₂O(l)</code> &nbsp;⇒&nbsp; <code>Δn<sub>khí</sub> = 7 − 9 = −2.0</code></div>' +
          '<p><b>Bước 3: Chuyển đổi sang enthalpy đốt cháy chuẩn <code>Δ<sub>c</sub>H°<sub>298</sub> = Δ<sub>c</sub>U°<sub>298</sub> + Δn<sub>khí</sub>RT</code>:</b></p>' +
          '<div class="math-block"><code>Δn<sub>khí</sub> · R · T</code> = ' + frac('(−2.0) × 8.314 J/(mol·K) × 298.15 K', '1000 J/kJ') + ' = <code>−4.958 kJ/mol</code><br/><code>Δ<sub>c</sub>H°<sub>298</sub> = −3904.0 + (−4.958) = −3908.958 kJ/mol</code> ≈ <b>−3909.0 kJ/mol</b></div>' +
          '<p><b>Bước 4: Kiểm chứng quy mô nhiệt cháy dãy đồng đẳng Aren &amp; Cảnh báo bẫy:</b> So với benzen lỏng (<code>Δ<sub>c</sub>H° ≈ −3268 kJ/mol</code>), thêm một nhóm <code>–CH₂–</code> ở toluen làm nhiệt cháy tăng thêm khoảng <code>−641 kJ/mol</code> lên <code>−3909.0 kJ/mol</code> (khớp giá trị thực nghiệm NIST <code>−3909.9 kJ/mol</code>!). <i>Bẫy thường gặp:</i> Cộng nhầm <code>+4.96 kJ/mol</code> thành <code>−3899.0 kJ/mol</code> hoặc quên dấu âm của quá trình tỏa nhiệt!</p>'
      }
    ]
  };

  const setL3B = {
    _extTag: EXT_MARKER,
    id: 'chem_exam_v60_3b',
    level: 3,
    sourceBadge: 'UKChO • Cambridge C3L6 • CChO',
    title: 'Đề Thi Số 15 (Cấp 3): Chuyên Đề Hữu Cơ & Phân Tích Lớp 11: Thế Thơm SE_Ar (Hệ Số f_p), Ngưng Tụ Aldol, Haloform CHI₃, Chiết pKa & Tách Sunfua (UKChO – C3L6 – CChO)',
    subtitle: 'Phức σ Wheland & hệ số tốc độ riêng phần f_p, cơ chế E1cb ngưng tụ Aldol – Claisen–Schmidt, bẫy phản ứng Haloform CHI₃, chiết tách phân đoạn theo pKa và định luật pha loãng Ostwald.',
    description: 'Tái hiện trọn vẹn tư duy cơ chế hữu cơ và hóa phân tích dung dịch Lớp 11 Chuyên theo chuẩn UK Chemistry Olympiad (UKChO), Cambridge Chemistry Challenge (C3L6) và Chinese Chemistry Olympiad (CChO).',
    durationMinutes: 75,
    questions: [
      /* PHẦN I (Trắc nghiệm) — Câu 1 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'org',
        topicId: 312,
        subExam: 1,
        sourceTag: 'UKChO & Cambridge C3L6 — Cơ Chế Phức σ Wheland SE_Ar',
        promptHtml: 'Khi tiến hành nitro hóa bằng hỗn hợp <code>HNO₃ / H₂SO₄</code> ở cùng điều kiện, tốc độ phản ứng của <b>clobenzen (<code>C₆H₅Cl</code>)</b> chậm hơn benzen khoảng <code>30</code> lần (<code>k<sub>rel</sub> ≈ 0.033 &lt; 1</code> — nhóm phản hoạt hóa), nhưng sản phẩm thu được lại chủ yếu là đồng phân <b><i>ortho</i>- và <i>para</i>-clonitrobenzen</b> (chiếm tới <code>~99%</code>). Giải thích cơ chế điện tử nào sau đây là <b>đúng nhất</b>?',
        options: [
          { key: 'A', html: 'Nguyên tử <code>Cl</code> có hiệu ứng cảm ứng đẩy electron <code>+I</code> mạnh hơn hiệu ứng liên hợp hút electron <code>−M</code>.' },
          { key: 'B', html: 'Hiệu ứng cảm ứng hút electron <code>−I</code> của <code>Cl</code> thắng thế <code>+M</code> làm nghèo mật độ electron toàn vòng (giảm tốc độ chung), nhưng khi tấn công vào <i>ortho/para</i> thì cặp electron <code>3p</code> tự do của <code>Cl</code> liên hợp <code>+M</code> tạo thêm công thức cộng hưởng bát tử làm bền hóa chọn lọc phức <code>σ</code> arenium hơn so với vị trí <i>meta</i>.' },
          { key: 'C', html: 'Nguyên tử <code>Cl</code> án ngữ không gian hoàn toàn hai vị trí <i>meta</i> nên tác nhân <code>NO₂⁺</code> chỉ có thể va chạm vào vị trí <i>ortho</i> và <i>para</i>.' },
          { key: 'D', html: 'Phản ứng nitro hóa clobenzen diễn ra theo cơ chế gốc tự do dây chuyền chứ không đi qua trung gian cation phức <code>σ</code> Wheland.' }
        ],
        correctOption: 'B',
        explanationHtml:
          '<p><b>Bước 1 (Phân tách kiểm soát tốc độ tổng quát và kiểm soát chọn lọc vị trí qua năng lượng trạng thái chuyển tiếp phức <code>σ</code>):</b> Trong thế thơm ái điện tử <code>S<sub>E</sub>Ar</code>, bước quyết định tốc độ là sự tấn công của <code>NO₂⁺</code> vào vòng thơm tạo trung gian <b>ion arenium (phức <code>σ</code> Wheland)</b> mang điện tích dương. Đối với halogen <code>–Cl</code>, sự xen phủ lệch kích thước giữa orbital <code>3p(Cl)</code> và <code>2p(C)</code> kém hiệu quả nên hiệu ứng cảm ứng hút electron <code>−I</code> mạnh hơn hiệu ứng liên hợp đẩy <code>+M</code>, khiến <b>cả ba trạng thái chuyển tiếp <i>o, m, p</i> của clobenzen đều có năng lượng cao hơn benzen</b> (<code>k<sub>rel</sub> ≈ 0.033 &lt; 1</code>):</p>' +
          '<div class="math-block"><code>ΔG‡(benzen) &lt; ΔG‡(o, p - C₆H₅Cl) &lt; ΔG‡(m - C₆H₅Cl)</code></div>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Viết ngược hoàn toàn bản chất hiệu ứng điện tử của halogen! Clo có độ âm điện lớn hơn cacbon nên gây hiệu ứng cảm ứng <b>hút electron <code>−I</code></b>, còn cặp electron không liên kết gây hiệu ứng liên hợp <b>đẩy electron <code>+M</code></b> (chứ không phải <code>+I</code> và <code>−M</code>).</li>' +
          '<li><b>Phương án B (ĐÚNG):</b> Giải thích chuẩn xác nghịch lý halogen: hiệu ứng <code>−I &gt; +M</code> làm tăng hàng rào hoạt hóa chung so với benzen; nhưng riêng hướng tấn công <i>ortho</i> và <i>para</i> đặt điện tích dương của phức <code>σ</code> ngay trên cacbon gắn với <code>–Cl</code>, cho phép cặp electron <code>3p</code> của <code>Cl</code> đẩy xuống tạo liên kết đôi <code>C=Cl⁺</code> (công thức cộng hưởng thứ 4 mà mọi nguyên tử đều đủ bát tử!), hạ thấp <code>ΔG‡(o, p)</code> so với <code>ΔG‡(m)</code>.</li>' +
          '<li><b>Phương án C (SAI):</b> Về mặt hình học, vị trí <i>ortho</i> nằm sát cạnh nguyên tử <code>Cl</code> mới chịu lực đẩy không gian lớn nhất, còn vị trí <i>meta</i> ở xa hơn hoàn toàn không bị che chắn không gian.</li>' +
          '<li><b>Phương án D (SAI):</b> Phản ứng nitro hóa bằng <code>HNO₃ / H₂SO₄</code> tạo electrophin mạnh <code>NO₂⁺</code> là phản ứng phân cực ion qua phức <code>π → phức σ → tách H⁺</code> điển hình, hoàn toàn không phải cơ chế gốc tự do.</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 2 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'org',
        topicId: 312,
        subExam: 2,
        sourceTag: 'Cambridge C3L6 — Điều Kiện Cấu Trúc Phản Ứng Haloform CHI₃',
        promptHtml: 'Đun nóng nhẹ từng chất hữu cơ dưới đây với lượng dư dung dịch <code>I₂</code> trong <code>NaOH</code> loãng. Hợp chất nào tạo ra kết tủa tinh thể màu vàng nhạt có mùi sát trùng đặc trưng của <b>iodoform (<code>CHI₃↓</code>)</b>?',
        options: [
          { key: 'A', html: '<code>Pentan-3-on</code> (<code>CH₃CH₂–CO–CH₂CH₃</code>)' },
          { key: 'B', html: '<code>Axit axetic</code> (<code>CH₃–COOH</code>)' },
          { key: 'C', html: '<code>Pentan-2-ol</code> (<code>CH₃–CH(OH)–CH₂CH₂CH₃</code>)' },
          { key: 'D', html: '<code>2-Metylpropan-1-ol</code> (<code>(CH₃)₂CH–CH₂OH</code>)' }
        ],
        correctOption: 'C',
        explanationHtml:
          '<p><b>Bước 1 (Quy tắc cấu trúc cần &amp; đủ của phản ứng Haloform <code>I₂ / OH⁻</code>):</b> Phản ứng iodoform chỉ dương tính với hai nhóm cấu trúc: (1) hợp chất cacbonyl mang trực tiếp nhóm metyl xeton <b><code>CH₃–CO–R</code></b> (với <code>R = H, ankyl, aryl</code> — <b>không</b> áp dụng khi <code>R = –OH, –OR′, –NH₂</code>!); hoặc (2) ancol bậc hai metyl cacbinol <b><code>CH₃–CH(OH)–R</code></b> (hoặc etanol <code>CH₃CH₂OH</code>) vì trong môi trường <code>I₂ + 2OH⁻ ⇌ IO⁻ + I⁻ + H₂O</code>, ion hipoiotit <code>IO⁻</code> oxi hóa ngay ancol đó thành <code>CH₃–CO–R</code> rồi thế tiếp <code>3</code> nguyên tử <code>I</code> và cắt liên kết <code>C–C</code>:</p>' +
          '<div class="math-block"><code>CH₃–CH(OH)–C₃H₇ + 4I₂ + 6NaOH</code> ' + rxn('t° nhẹ') + ' <code>CHI₃↓ (vàng) + C₃H₇COONa + 5NaI + 5H₂O</code></div>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> <i>Pentan-3-on</i> có hai nhóm etyl <code>–CH₂CH₃</code> đối xứng gắn vào <code>C=O</code>, không có nhóm metyl đầu mạch <code>CH₃–CO–</code> để có thể halogen hóa ba lần trên cùng một cacbon thành nhóm tách tốt <code>–CI₃</code>.</li>' +
          '<li><b>Phương án B (SAI):</b> Bẫy cực kỳ phổ biến! Dù công thức <code>CH₃–COOH</code> nhìn qua có mảnh <code>CH₃–CO–</code>, nhưng trong dung dịch <code>NaOH</code> nó chuyển ngay thành anion axetat <code>CH₃–COO⁻</code>; điện tích âm giải tỏa trên nhóm cacboxylat triệt tiêu tính hút electron của <code>C=O</code> làm proton của nhóm <code>–CH₃</code> không thể tách tạo enolat để thế <code>I₂</code>!</li>' +
          '<li><b>Phương án C (ĐÚNG):</b> <i>Pentan-2-ol</i> mang đúng mảnh metyl cacbinol bậc hai <code>CH₃–CH(OH)–</code>, bị <code>IO⁻</code> oxi hóa tại chỗ thành <i>pentan-2-on</i> <code>CH₃–CO–C₃H₇</code> rồi chuyển hóa định lượng thành kết tủa vàng <code>CHI₃↓</code> và natri butirat.</li>' +
          '<li><b>Phương án D (SAI):</b> <i>2-Metylpropan-1-ol</i> là ancol bậc một đầu mạch <code>–CH₂OH</code> (nếu bị oxi hóa cũng chỉ tạo <code>(CH₃)₂CH–CHO</code> không có nhóm <code>CH₃–CO–</code>), nên hoàn toàn âm tính với thuốc thử iodoform.</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 3 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'analyt',
        topicId: 312,
        subExam: 4,
        sourceTag: 'UKChO Practical — Quy Trình Chiết Tách Phân Đoạn Theo Bậc Thang pKa',
        promptHtml: 'Một dung dịch đietyl ete chứa hỗn hợp ba hợp chất thơm hòa tan: <b>naphtalen</b> (<code>C₁₀H₈</code>, trung tính), <b>phenol</b> (<code>C₆H₅OH</code>, <code>pK<sub>a</sub> = 10.0</code>) và <b>axit benzoic</b> (<code>C₆H₅COOH</code>, <code>pK<sub>a</sub> = 4.20</code>). Biết axit cacbonic <code>H₂CO₃</code> có <code>pK<sub>a1</sub> = 6.35</code> và <code>pK<sub>a2</sub> = 10.33</code>. Thứ tự dùng các dung dịch nước trong phễu chiết nào sau đây cho phép <b>tách riêng biệt từng chất một</b> vào ba bình thu khác nhau?',
        options: [
          { key: 'A', html: 'Bước 1 chiết pha ete bằng dung dịch <code>NaHCO₃ 5%</code> (tách riêng axit benzoic); Bước 2 chiết tiếp pha ete còn lại bằng dung dịch <code>NaOH 5%</code> (tách riêng phenol); naphtalen còn lại nguyên chất trong lớp ete.' },
          { key: 'B', html: 'Bước 1 chiết pha ete bằng dung dịch <code>NaOH 5%</code> trước; Bước 2 chiết tiếp pha ete bằng dung dịch <code>NaHCO₃ 5%</code>.' },
          { key: 'C', html: 'Bước 1 chiết pha ete bằng dung dịch <code>HCl 5%</code> để kéo phenol sang lớp nước; Bước 2 chiết bằng <code>NaOH 5%</code> để kéo axit benzoic.' },
          { key: 'D', html: 'Chỉ cần lắc pha ete với nước cất tinh khiết hai lần liên tiếp để tách lần lượt axit benzoic rồi đến phenol.' }
        ],
        correctOption: 'A',
        explanationHtml:
          '<p><b>Bước 1 (Thiết lập điều kiện nhiệt động học <code>K<sub>eq</sub> = 10<sup>ΔpKa</sup></code> của chiết phản ứng axit–bazơ):</b> Hợp chất hữu cơ trung tính phân cực yếu ở lại pha ete, chỉ khi chuyển hóa thành <b>muối ion</b> (<code>ArCOO⁻Na⁺</code> hoặc <code>ArO⁻Na⁺</code>) mới tan định lượng sang pha nước dưới đáy phễu chiết. Với bazơ yếu <code>HCO₃⁻</code> (axit liên hợp <code>H₂CO₃</code> có <code>pK<sub>a1</sub> = 6.35</code>):</p>' +
          '<div class="math-block">• Axit benzoic (<code>pK<sub>a</sub> = 4.20</code>) + <code>HCO₃⁻</code>: &nbsp; <code>K = 10<sup>6.35 − 4.20</sup> = 10<sup>+2.15</sup> ≈ 141 ≫ 1</code> (kéo hết sang nước + sủi <code>CO₂↑</code>)<br/>• Phenol (<code>pK<sub>a</sub> = 10.0</code>) + <code>HCO₃⁻</code>: &nbsp; <code>K = 10<sup>6.35 − 10.0</sup> = 10<sup>−3.65</sup> ≪ 1</code> (không phản ứng, ở lại pha ete!)</div>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (ĐÚNG):</b> Áp dụng nguyên tắc vàng "dùng thuốc thử chọn lọc yếu trước, mạnh sau": Bước 1 dùng <code>NaHCO₃</code> chỉ kéo riêng axit benzoic thành <code>C₆H₅COONa(aq)</code>; Bước 2 dùng kiềm mạnh <code>NaOH</code> (<code>pK<sub>a</sub>(H₂O) ≈ 15.7</code>) kéo nốt phenol thành <code>C₆H₅ONa(aq)</code> (<code>K = 10<sup>5.7</sup></code>); riêng naphtalen không mang nhóm axit nằm lại hoàn toàn trong lớp ete.</li>' +
          '<li><b>Phương án B (SAI):</b> Nếu dùng kiềm mạnh <code>NaOH 5%</code> ngay ở Bước 1, cả axit benzoic (<code>pK<sub>a</sub> = 4.20</code>) lẫn phenol (<code>pK<sub>a</sub> = 10.0</code>) đều bị trung hòa kéo chung vào cùng một lớp nước đầu tiên nên không tách riêng được hai chất này khỏi nhau!</li>' +
          '<li><b>Phương án C (SAI):</b> Cả phenol, axit benzoic và naphtalen đều không có tính bazơ nên hoàn toàn không tạo muối tan trong dung dịch axit <code>HCl 5%</code>.</li>' +
          '<li><b>Phương án D (SAI):</b> Axit benzoic lạnh và phenol có hệ số phân bố ưu tiên mạnh vào dung môi hữu cơ đietyl ete hơn nước thuần túy nên lắc với nước cất không thể tách sạch và chọn lọc từng chất.</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'org',
        topicId: 312,
        subExam: 3,
        sourceTag: 'CChO & UKChO — Ngưng Tụ Aldol, Cơ Chế E1cb & Claisen–Schmidt',
        promptHtml: 'Khảo sát các phản ứng ngưng tụ nhóm cacbonyl có mặt xúc tác bazơ:<br/>• <b>Hệ (1):</b> Tự ngưng tụ aldol của <i>axetanđehit</i> (<code>CH₃CHO</code>) trong <code>NaOH</code> loãng ở <code>5–10 °C</code> tạo <i>3-hiđroxibutanal</i>, sau đó đun nóng tách nước croton hóa tạo <i>but-2-enal</i>.<br/>• <b>Hệ (2):</b> Ngưng tụ chéo Claisen–Schmidt giữa <i>benzanđehit</i> (<code>C₆H₅CHO</code>) và <i>axeton</i> (<code>CH₃COCH₃</code>) theo tỉ lệ mol <code>2 : 1</code> trong <code>NaOH / C₂H₅OH</code> ở nhiệt độ phòng.<br/>Xét tính Đúng/Sai của các nhận định cơ chế và lập thể sau:',
        statements: [
          { html: 'Ở Hệ (1), nguyên tử hiđro vị trí <code>α</code> của <code>CH₃CHO</code> có tính axit vượt trội so với ankan (<code>pK<sub>a</sub> ≈ 17</code> so với <code>~50</code>) nhờ điện tích âm của bazơ liên hợp được giải tỏa cộng hưởng lên nguyên tử oxy có độ âm điện lớn trong ion enolat <code>[⁻CH₂–CH=O ↔ CH₂=CH–O⁻]</code>.', isTrue: true },
          { html: 'Giai đoạn tách nước từ <code>CH₃–CH(OH)–CH₂–CHO</code> thành <code>CH₃–CH=CH–CHO</code> trong môi trường kiềm đi theo cơ chế <b>tách bazơ liên hợp <code>E1cb</code></b> (tách <code>H<sub>α</sub></code> tạo carbanion enolat trước rồi mới đẩy nhóm <code>OH⁻</code> ra tạo hệ liên hợp <code>C=C–C=O</code>), ưu tiên tạo đồng phân hình học <code>(E)-but-2-enal</code> bền hơn.', isTrue: true },
          { html: 'Nếu đun nóng riêng hợp chất <i>2,2-đimetylpropanal</i> (pivalanđehit, <code>(CH₃)₃C–CHO</code>) với dung dịch <code>NaOH 50%</code> đặc, nó vẫn thực hiện phản ứng tự ngưng tụ aldol bình thường để sinh ra anđehit không no <code>α,β</code> mạch nhánh.', isTrue: false },
          { html: 'Ở Hệ (2), vì <code>C₆H₅CHO</code> không có <code>H<sub>α</sub></code> nên chỉ đóng vai trò chất nhận ái điện tử; với tỉ lệ mol <code>C₆H₅CHO : CH₃COCH₃ = 2 : 1</code>, cả hai phía của axeton đều ngưng tụ tách nước tạo kết tủa vàng sáng <i>đibenzyliđenaxeton</i> <code>(1E,4E)-C₆H₅–CH=CH–CO–CH=CH–C₆H₅</code> (<code>M = 234.0 g/mol</code>).', isTrue: true }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Phân tích điều kiện <code>H<sub>α</sub></code> của enolat hóa &amp; Động lực nhiệt động tách nước liên hợp):</b></p>' +
          '<div class="math-block"><code>2 C₆H₅CHO + CH₃–CO–CH₃</code> ' + rxn('NaOH / EtOH, −2 H₂O') + ' <code>C₆H₅–CH=CH–CO–CH=CH–C₆H₅↓</code><br/><code>2 (CH₃)₃C–CHO (0 H<sub>α</sub>!) + NaOH<sub>đặc</sub></code> ' + rxn('Cannizzaro') + ' <code>(CH₃)₃C–CH₂OH + (CH₃)₃C–COONa</code></div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Cấu trúc cộng hưởng chính của enolat đặt điện tích âm trực tiếp trên nguyên tử oxy cacbonyl (<code>CH₂=CH–O⁻</code>) làm bền hóa mạnh bazơ liên hợp, hạ <code>pK<sub>a</sub></code> của <code>H<sub>α</sub></code> xuống khoảng <code>16.7–17</code>.</li>' +
          '<li><b>b) [ĐÚNG]:</b> Trong môi trường kiềm thông thường, nhóm <code>–OH</code> ancol là nhóm đi ra rất kém trong cơ chế <code>E2</code> một bước; chỉ ở dẫn xuất β-hiđroxicacbonyl, việc tạo trung gian enolat <code>CH₃–CH(OH)–⁻CH–CHO</code> bền trước rồi đẩy <code>OH⁻</code> ra theo cơ chế <b><code>E1cb</code></b> mới khả thi nhờ năng lượng bù trừ của hệ liên hợp <code>π(C=C)–π(C=O)</code>, ưu tiên hướng nhóm <code>–CH₃</code> và <code>–CHO</code> ở vị trí <i>trans</i> <code>(E)</code>.</li>' +
          '<li><b>c) [SAI]:</b> Trong phân tử <code>(CH₃)₃C–CHO</code>, cacbon vị trí <code>α</code> đã gắn đủ <code>3</code> nhóm metyl (<b><code>0</code> nguyên tử <code>H<sub>α</sub></code></b>) nên tuyệt đối không thể tạo ion enolat để ngưng tụ aldol! Khi gặp kiềm <code>NaOH 50%</code> đặc, nó chuyển sang phản ứng tự oxi hóa – khử <b>Cannizzaro</b> (chuyển hiđrua <code>H⁻</code> liên phân tử) tạo ancol neopentylic và natri pivalat.</li>' +
          '<li><b>d) [ĐÚNG]:</b> Phản ứng Claisen–Schmidt tự động tách nước ngay ở nhiệt độ phòng vì liên kết đôi mới tạo thành liên hợp xuyên suốt từ vòng benzen qua <code>C=C</code> tới <code>C=O</code> và sang vòng benzen thứ hai (hệ liên hợp kéo dài hấp thụ ánh sáng vùng tím–lam cho tinh thể màu vàng sáng <code>C₁₇H₁₄O</code>, <code>M = 17×12 + 14×1 + 16 = 234.0 g/mol</code>).</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'analyt',
        topicId: 311,
        subExam: 3,
        sourceTag: 'CChO — Định Luật Pha Loãng Ostwald, Giản Đồ α(pH) & Tách Sunfua',
        promptHtml: 'Xét dung dịch nước ở <code>25 °C</code> của một axit yếu đơn chức <code>HA</code> có hằng số phân li <code>K<sub>a</sub> = 4.00 × 10⁻⁵</code>, cùng hệ phân số nồng độ <code>α(pH)</code> của axit hai nấc <code>H₂S</code> (<code>pK<sub>a1</sub> = 7.00, pK<sub>a2</sub> = 13.00</code>). Bỏ qua sự tự phân li của nước khi <code>[H⁺] ≫ 10⁻⁷ M</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Tại nồng độ gốc <code>C₀ = 0.0240 M</code>, giải phương trình bậc hai chính xác theo Định luật pha loãng Ostwald <code>C₀ · α² ÷ (1 − α) = K<sub>a</sub></code> cho độ điện ly của axit <code>HA</code> bằng <code>α = 4.00%</code>.', isTrue: true },
          { html: 'Khi pha loãng dung dịch axit yếu <code>HA</code> bằng nước cất cho nồng độ giảm đi <code>100</code> lần (xuống <code>C′ = 2.40 × 10⁻⁴ M</code>), cả nồng độ ion <code>[H⁺]</code> lẫn độ điện ly <code>α</code> của axit <code>HA</code> đều giảm đi.', isTrue: false },
          { html: 'Trên giản đồ phân bố <code>α(pH)</code> của axit đơn chức <code>HA</code>, hai đường cong <code>α₀(HA)</code> và <code>α₁(A⁻)</code> luôn giao nhau tại điểm có hoành độ <code>pH = pK<sub>a</sub></code> và tung độ <code>α₀ = α₁ = 0.50</code>.', isTrue: true },
          { html: 'Trong quá trình tách kết tủa các muối sunfua kim loại nặng bằng khí <code>H₂S</code> bão hòa trong vùng môi trường axit mạnh (<code>pH</code> từ <code>1.0</code> đến <code>3.0</code>, nơi <code>α₀(H₂S) ≈ 1</code>), mỗi khi tăng <code>pH</code> của dung dịch thêm <code>1.00</code> đơn vị thì phân số nồng độ <code>α₂</code> của ion <code>S²⁻</code> tự do tăng lên gấp khoảng <b><code>100</code> lần</b>.', isTrue: true }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Phương trình bậc hai Ostwald &amp; Quy luật lũy thừa bậc hai theo <code>[H⁺]</code> của <code>α₂(S²⁻)</code>):</b></p>' +
          '<div class="math-block"><code>C · α² + K<sub>a</sub> · α − K<sub>a</sub> = 0</code> &nbsp;⇒&nbsp; <code>α</code> = ' + frac('−K<sub>a</sub> + √(K<sub>a</sub>² + 4 · C · K<sub>a</sub>)', '2 · C') + '<br/>Vùng axit (<code>pH ≤ 3 ≪ pK<sub>a1</sub></code>): &nbsp; <code>α₂(S²⁻) ≈</code> ' + frac('K<sub>a1</sub> · K<sub>a2</sub>', '[H⁺]²') + ' = <code>10<sup>2·pH − 20.00</sup></code></div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Thay <code>α = 0.0400</code> và <code>C₀ = 0.0240 M</code> vào vế trái Ostwald: <code>0.0240 × (0.0400)² ÷ (1 − 0.0400) = (0.0240 × 0.00160) ÷ 0.960 = 4.00 × 10⁻⁵ = K<sub>a</sub></code> (nghiệm dương chính xác tuyệt đối, trong khi công thức gần đúng thô <code>√(K<sub>a</sub>/C₀) = 4.08%</code> bị sai số <code>+2%</code>!).</li>' +
          '<li><b>b) [SAI]:</b> Đây là nội dung cốt lõi của <b>Định luật pha loãng Ostwald</b>: khi pha loãng dung dịch chất điện ly yếu, nồng độ <code>[H⁺]</code> giảm nhưng cân bằng <code>HA ⇌ H⁺ + A⁻</code> dịch chuyển sang phía nhiều tiểu phân hơn làm <b>độ điện ly <code>α</code> TĂNG mạnh</b>! Cụ thể ở <code>C′ = 2.40 × 10⁻⁴ M</code>, giải phương trình bậc hai cho <code>α′ = 0.3333 = 33.3%</code> (tăng gấp hơn <code>8.3</code> lần so với <code>4.00%</code>!).</li>' +
          '<li><b>c) [ĐÚNG]:</b> Tại <code>pH = pK<sub>a</sub> ⇔ [H⁺] = K<sub>a</sub></code>, ta có <code>[A⁻] = [HA]</code> nên <code>α₀ = K<sub>a</sub> ÷ (K<sub>a</sub> + K<sub>a</sub>) = 0.50</code> và <code>α₁ = 0.50</code>.</li>' +
          '<li><b>d) [ĐÚNG]:</b> Ở <code>pH ∈ [1.0, 3.0]</code>, mẫu số <code>[H⁺]² + [H⁺]K<sub>a1</sub> + K<sub>a1</sub>K<sub>a2</sub> ≈ [H⁺]²</code> nên <code>α₂(S²⁻) ≈ K<sub>a1</sub>K<sub>a2</sub> · 10<sup>2·pH</sup></code>; khi <code>ΔpH = +1.00</code> thì thừa số <code>10<sup>2·ΔpH</sup> = 10² = 100</code> lần — chính độ nhạy bậc hai này giúp tách sắc nét các nhóm cation sunfua chỉ bằng cách chỉnh <code>pH</code>!</li>' +
          '</ul>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 6 */
      {
        type: 'short',
        points: 1.0,
        domain: 'org',
        topicId: 312,
        subExam: 1,
        sourceTag: 'UKChO — Hệ Số Tốc Độ Riêng Phần f_p Của tert-Butylbenzen',
        unit: '',
        acceptedAnswers: ['74.4', '74,4', '74.40'],
        tolerance: { value: 74.4, relTol: 0.003, absTol: 0.1 },
        placeholder: 'Nhập hệ số tốc độ riêng phần f_p...',
        promptHtml: 'Trong thí nghiệm nitro hóa cạnh tranh ở <code>25 °C</code>, tốc độ phản ứng tổng cộng của một phân tử <i>tert</i>-butylbenzen <code>C₆H₅–C(CH₃)₃</code> nhanh gấp <code>15.5</code> lần tốc độ của một phân tử benzen <code>C₆H₆</code> (có <code>6</code> vị trí <code>C–H</code> tương đương). Do nhóm <code>–C(CH₃)₃</code> cồng kềnh cản trở không gian vị trí <i>ortho</i>, sản phẩm mononitro thu được gồm <code>11.5%</code> đồng phân <i>ortho</i>, <code>8.5%</code> đồng phân <i>meta</i> và <code>80.0%</code> đồng phân <i>para</i>. Tính hệ số tốc độ riêng phần <code>f<sub>p</sub></code> tại vị trí <i>para</i> của <i>tert</i>-butylbenzen.',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Đối chiếu số vị trí phản ứng tương đương:</b> Tốc độ tổng tương đối của cả phân tử <i>tert</i>-butylbenzen so với cả phân tử benzen là <code>k<sub>rel</sub> = 15.5</code>. Phân tử benzen chuẩn có <code>6</code> đỉnh <code>C–H</code> giống hệt nhau, trong khi trên vòng <i>tert</i>-butylbenzen chỉ có <b>đúng <code>1</code> đỉnh <i>para</i></b> duy nhất đối diện nhóm <code>–C(CH₃)₃</code> chiếm <code>%para = 80.0%</code> lượng sản phẩm.</p>' +
          '<p><b>Bước 2: Thiết lập biểu thức định nghĩa hệ số tốc độ riêng phần <code>f<sub>p</sub></code>:</b> Gọi <code>k₀</code> là hằng số tốc độ tại <code>1</code> đỉnh của benzen (<code>k<sub>benzen</sub> = 6 · k₀</code>):</p>' +
          '<div class="math-block"><code>1 · (f<sub>p</sub> · k₀) = (%para ÷ 100) · (k<sub>rel</sub> · 6 k₀)</code> &nbsp;⇒&nbsp; <code>f<sub>p</sub></code> = ' + frac('6', '1') + ' × <code>k<sub>rel</sub></code> × ' + frac('%para', '100') + '</div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b></p>' +
          '<div class="math-block"><code>f<sub>p</sub> = 6 × 15.5 ×</code> ' + frac('80.0', '100') + ' = <code>93.0 × 0.800</code> = <b>74.4</b></div>' +
          '<p><b>Bước 4: Kiểm chứng đối chiếu hiệu ứng không gian tại <i>ortho</i> &amp; Cảnh báo bẫy:</b> Tính tương tự cho <code>2</code> vị trí <i>ortho</i> và <code>2</code> vị trí <i>meta</i>: <code>f<sub>o</sub> = 3 × 15.5 × 0.115 = 5.3475</code> và <code>f<sub>m</sub> = 3 × 15.5 × 0.085 = 3.9525</code>; kiểm tra tổng <code>2f<sub>o</sub> + 2f<sub>m</sub> + f<sub>p</sub> = 10.695 + 7.905 + 74.400 = 93.0 = 6 × 15.5</code> (khớp tuyệt đối, đồng thời thấy rõ <code>f<sub>p</sub> = 74.4 ≫ f<sub>o</sub> = 5.35</code> do án ngữ không gian của nhóm <i>tert</i>-butyl!). <i>Bẫy thường gặp:</i> Quên nhân hệ số thống kê <code>6</code> của benzen (ra sai <code>12.4</code>)!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 7 */
      {
        type: 'short',
        points: 1.0,
        domain: 'org',
        topicId: 312,
        subExam: 2,
        sourceTag: 'Cambridge C3L6 — Định Lượng Đồng Phân Xeton Qua Kết Tủa CHI₃',
        unit: '%',
        acceptedAnswers: ['30', '30.0', '30,0'],
        tolerance: { value: 30.0, relTol: 0.004, absTol: 0.15 },
        placeholder: 'Nhập % khối lượng pentan-3-on...',
        promptHtml: 'Cho <code>25.80 g</code> hỗn hợp lỏng <code>X</code> chỉ gồm hai xeton đồng phân là <i>pentan-2-on</i> (<code>CH₃–CO–CH₂CH₂CH₃</code>) và <i>pentan-3-on</i> (<code>CH₃CH₂–CO–CH₂CH₃</code>) tác dụng hoàn toàn với lượng dư dung dịch <code>I₂ / NaOH</code> đun nhẹ. Sau khi phản ứng kết thúc, lọc lấy toàn bộ kết tủa vàng <code>CHI₃</code> đem rửa sạch và làm khô cân được <code>82.74 g</code>. Cho <code>C = 12.0, H = 1.0, O = 16.0, I = 127.0</code>. Tính phần trăm khối lượng của <b><i>pentan-3-on</i></b> trong hỗn hợp <code>X</code> ban đầu (theo đơn vị <code>%</code>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Tính khối lượng mol các chất:</b> Cả hai xeton đồng phân trong <code>X</code> đều có công thức phân tử <code>C₅H₁₀O</code> với <code>M<sub>xeton</sub> = 5×12.0 + 10×1.0 + 16.0 = 86.0 g/mol</code>, nên tổng số mol hỗn hợp <code>X</code> là <code>n<sub>X</sub> = 25.80 ÷ 86.0 = 0.300 mol</code>. Kết tủa vàng iodoform <code>CHI₃</code> có <code>M(CHI₃) = 12.0 + 1.0 + 3×127.0 = 394.0 g/mol</code>.</p>' +
          '<p><b>Bước 2: Phân biệt chọn lọc Haloform giữa hai đồng phân vị trí nhóm cacbonyl:</b> Chỉ có <i>pentan-2-on</i> mang cấu trúc metyl xeton <code>CH₃–CO–</code> phản ứng tỉ lệ mol <code>1 : 1</code> sinh ra <code>CHI₃↓</code>, còn <i>pentan-3-on</i> không phản ứng:</p>' +
          '<div class="math-block"><code>CH₃–CO–C₃H₇ + 3I₂ + 4NaOH</code> ' + rxn('') + ' <code>CHI₃↓ + C₃H₇COONa + 3NaI + 3H₂O</code><br/><code>n(pentan-2-on) = n(CHI₃)</code> = ' + frac('82.74 g', '394.0 g/mol') + ' = <code>0.210 mol</code></div>' +
          '<p><b>Bước 3: Biến đổi &amp; Tính phần trăm khối lượng của <i>pentan-3-on</i> còn lại:</b></p>' +
          '<div class="math-block"><code>n(pentan-3-on) = 0.300 − 0.210 = 0.090 mol</code> &nbsp;⇒&nbsp; <code>m(pentan-3-on) = 0.090 × 86.0 = 7.74 g</code><br/><code>%m(pentan-3-on)</code> = ' + frac('7.74 g', '25.80 g') + ' × 100% = <b>30.0%</b></div>' +
          '<p><b>Bước 4: Kiểm chứng tổng khối lượng &amp; Cảnh báo bẫy đọc đề:</b> Khối lượng <i>pentan-2-on</i> là <code>0.210 × 86.0 = 18.06 g</code> (<code>70.0%</code>); tổng <code>18.06 + 7.74 = 25.80 g</code> (khớp 100%!). <i>Bẫy chết người:</i> Dừng lại ngay ở con số của chất phản ứng <i>pentan-2-on</i> (<code>70.0%</code>) mà quên đề bài hỏi phần trăm khối lượng của <b><i>pentan-3-on</i></b> (<code>30.0%</code>)!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 8 */
      {
        type: 'short',
        points: 1.0,
        domain: 'lab',
        topicId: 312,
        subExam: 4,
        sourceTag: 'UKChO — Hiệu Suất Thu Hồi Chiết Tách Chọn Lọc NaHCO₃',
        unit: 'g',
        acceptedAnswers: ['18.36', '18,36', '18.4'],
        tolerance: { value: 18.36, relTol: 0.004, absTol: 0.06 },
        placeholder: 'Nhập khối lượng tinh thể thu được (g)...',
        promptHtml: 'Hòa tan hoàn toàn hỗn hợp gồm <code>20.40 g</code> axit <i>p</i>-toluic (<code>p-CH₃C₆H₄COOH</code>, <code>M = 136.0 g/mol</code>, <code>pK<sub>a</sub> = 4.36</code>) và <code>16.20 g</code> <i>p</i>-cresol (<code>p-CH₃C₆H₄OH</code>, <code>M = 108.0 g/mol</code>, <code>pK<sub>a</sub> = 10.26</code>) vào đietyl ete, rồi chiết kỹ bằng dung dịch <code>NaHCO₃</code> lấy dư (biết <code>H₂CO₃</code> có <code>pK<sub>a1</sub> = 6.35</code>, <code>pK<sub>a2</sub> = 10.33</code>). Xả tách riêng toàn bộ lớp nước bên dưới, axit hóa hoàn toàn bằng dung dịch <code>HCl</code> dư ở <code>5 °C</code> để kết tinh lại chất hữu cơ với hiệu suất thu hồi kết tinh đạt <code>90.0%</code>. Tính khối lượng tinh thể hữu cơ khô thu được từ lớp nước (theo đơn vị <code>g</code>, lấy 2 chữ số thập phân).',
        explanationHtml:
          '<p><b>Bước 1: Phân tích cân bằng chọn lọc <code>pK<sub>a</sub></code> khi chiết bằng dung dịch <code>NaHCO₃</code>:</b> Đối chiếu <code>pK<sub>a</sub></code> của hai chất hữu cơ với <code>pK<sub>a1</sub>(H₂CO₃) = 6.35</code>: chỉ có <b>axit <i>p</i>-toluic</b> (<code>pK<sub>a</sub> = 4.36 &lt; 6.35</code>, <code>K<sub>eq</sub> = 10<sup>6.35 − 4.36</sup> ≈ 98</code>, kèm khí <code>CO₂↑</code> thoát ra kéo phản ứng hoàn toàn) mới chuyển thành muối <code>p-CH₃C₆H₄COONa</code> đi sang lớp nước. Ngược lại, <b><i>p</i>-cresol</b> là một phenol rất yếu (<code>pK<sub>a</sub> = 10.26 ≫ 6.35</code>, <code>K<sub>eq</sub> = 10<sup>−3.91</sup></code>) hoàn toàn không phản ứng với <code>NaHCO₃</code> và nằm lại <code>100%</code> trong lớp ete.</p>' +
          '<p><b>Bước 2: Thiết lập chu trình tái sinh axit từ lớp nước khi thêm <code>HCl</code> dư:</b></p>' +
          '<div class="math-block">Lớp nước: <code>p-CH₃C₆H₄COONa(aq) + HCl(aq)</code> ' + rxn('5 °C') + ' <code>p-CH₃C₆H₄COOH(r)↓ + NaCl(aq)</code><br/>Lượng lí thuyết tối đa trong lớp nước đúng bằng <code>m₀(axit p-toluic) = 20.40 g</code> (<code>0.150 mol</code>)</div>' +
          '<p><b>Bước 3: Nhân hiệu suất thu hồi kết tinh <code>H = 90.0%</code>:</b></p>' +
          '<div class="math-block"><code>m<sub>tinh thể thu hồi</sub> = 20.40 g ×</code> ' + frac('90.0', '100') + ' = <b>18.36 g</b></div>' +
          '<p><b>Bước 4: Kiểm chứng độ tinh khiết tách pha &amp; Cảnh báo bẫy:</b> Phần lớp đietyl ete phía trên sau khi làm khô bằng <code>Na₂SO₄</code> khan và chưng thu hồi dung môi sẽ trả lại riêng <code>16.20 g</code> <i>p</i>-cresol! <i>Bẫy chết người:</i> Cộng gộp cả khối lượng <i>p</i>-cresol vào lớp nước <code>(20.40 + 16.20) × 0.90 = 32.94 g</code> do tưởng nhầm phenol phản ứng được với muối hiđrocacbonat <code>NaHCO₃</code>!</p>'
      }
    ]
  };

  const setL4A = {
    _extTag: EXT_MARKER,
    id: 'chem_exam_v60_4a',
    level: 4,
    sourceBadge: 'VChO Ngày 1 • IMChO • IChO',
    title: 'Đề Thi Số 19 (Cấp 4): Đỉnh Cao Cấu Tạo & Hóa Lý Quốc Gia: Nhiễu Xạ Tia X Bragg, Mạng Ion – Wüstite Fe₁₋ₓO, Giản Đồ Frost – Pourbaix & Pin Nhiên Liệu (VChO Ngày 1 – IMChO – IChO)',
    subtitle: 'Quy tắc tắt nhiễu xạ tia X bột, mạng Perovskite – Sphalerit, sai hỏng nút trống Wüstite Fe₁₋ₓO, hình học giản đồ Frost, biên bền nước Pourbaix, Gibbs–Helmholtz và hiệu suất PEMFC.',
    description: 'Bộ đề chuẩn Ngày thi thứ nhất Kỳ thi Chọn Học sinh Giỏi Quốc gia (VChO), Mendeleev IMChO và IChO: tích hợp tinh thể học tia X chất rắn với điện hóa học nhiệt động đa chiều Frost – Pourbaix – Gibbs–Helmholtz.',
    durationMinutes: 90,
    questions: [
      /* PHẦN I (Trắc nghiệm) — Câu 1 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'atom',
        topicId: 409,
        subExam: 1,
        sourceTag: 'VChO Ngày 1 & IChO — Quy Tắc Tắt Hệ Thống Nhiễu Xạ Bột XRD',
        promptHtml: 'Trên giản đồ nhiễu xạ tia X bột (<code>PXRD</code>) dùng bức xạ đơn sắc của một đơn chất kim loại kết tinh ở hệ lập phương, quy tắc thừa số cấu trúc chỉ cho phép xuất hiện các vạch phản xạ Bragg có ba chỉ số Miller <code>(hkl)</code> <b>cùng chẵn hoặc cùng lẻ</b>, dẫn tới tỉ số <code>sin²θ₁ : sin²θ₂ : sin²θ₃ : sin²θ₄</code> của bốn đỉnh nhiễu xạ ở góc nhỏ nhất bằng <b><code>3 : 4 : 8 : 11</code></b>. Kiểu ô mạng lập phương và số nguyên tử <code>Z</code> thuộc riêng một ô mạng cơ sở của kim loại này là:',
        options: [
          { key: 'A', html: 'Lập phương nguyên thủy (<code>SC</code>), <code>Z = 1</code>' },
          { key: 'B', html: 'Lập phương tâm khối (<code>BCC</code>), <code>Z = 2</code>' },
          { key: 'C', html: 'Lập phương tâm diện (<code>FCC</code>), <code>Z = 4</code>' },
          { key: 'D', html: 'Lập phương kiểu kim cương (<code>Fd3̅m</code>), <code>Z = 8</code>' }
        ],
        correctOption: 'C',
        explanationHtml:
          '<p><b>Bước 1 (Thiết lập hệ thức Bragg bình phương &amp; Quy tắc dập tắt giao thoa của thừa số cấu trúc <code>F<sub>hkl</sub></code>):</b> Kết hợp <code>λ = 2 · d<sub>hkl</sub> · sin θ</code> với <code>d<sub>hkl</sub> = a ÷ √(h² + k² + l²)</code> cho hệ lập phương:</p>' +
          '<div class="math-block"><code>sin²θ</code> = ' + frac('λ²', '4a²') + ' · <code>(h² + k² + l²)</code> &nbsp;⇒&nbsp; Tỉ số các đỉnh <code>sin²θ<sub>i</sub></code> tỉ lệ thuận với dãy số nguyên <code>N = h² + k² + l²</code> được phép xuất hiện!</div>' +
          '<p>Với ô mạng <b>lập phương tâm diện (<code>FCC</code>)</b> có 4 tọa độ cơ sở <code>(0,0,0), (½,½,0), (½,0,½), (0,½,½)</code>, tổng biên độ tán xạ <code>F<sub>hkl</sub> = f · [1 + (−1)<sup>h+k</sup> + (−1)<sup>h+l</sup> + (−1)<sup>k+l</sup>]</code> chỉ khác <code>0</code> (bằng <code>4f</code>) khi <code>h, k, l</code> <b>cùng chẵn hoặc cùng lẻ</b>: các họ mặt đầu tiên là <code>(111) → N = 3</code>; <code>(200) → N = 4</code>; <code>(220) → N = 8</code>; <code>(311) → N = 11</code>!</p>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Mạng nguyên thủy <code>SC (Z = 1)</code> không có dập tắt hệ thống nên mọi tổ hợp <code>(100), (110), (111), (200)</code> đều xuất hiện, cho tỉ số <code>1 : 2 : 3 : 4</code>.</li>' +
          '<li><b>Phương án B (SAI):</b> Mạng tâm khối <code>BCC (Z = 2)</code> có điều kiện xuất hiện <code>h + k + l = 2n</code> (tổng chẵn: <code>(110), (200), (211), (220)</code>), cho dãy <code>N = 2, 4, 6, 8</code> rút gọn thành tỉ số đều đặn <code>1 : 2 : 3 : 4</code>.</li>' +
          '<li><b>Phương án C (ĐÚNG):</b> Dãy tỉ số <code>3 : 4 : 8 : 11</code> có dấu vân tay đặc trưng không thể nhầm lẫn là hai vạch đầu sát nhau (<code>3 : 4</code> từ <code>(111)</code> và <code>(200)</code>) của mạng <code>FCC</code> với <code>Z = 8×(1/8) + 6×(1/2) = 4</code> nguyên tử/ô mạng.</li>' +
          '<li><b>Phương án D (SAI):</b> Cấu trúc kim cương (<code>Z = 8</code>) có thêm điều kiện cấm các mặt toàn chẵn mà <code>h + k + l = 4n + 2</code>, nên vạch <code>(200)</code> (<code>N = 4</code>) bị triệt tiêu hoàn toàn, cho tỉ số bốn vạch đầu là <code>3 : 8 : 11 : 16</code>!</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 2 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'phys',
        topicId: 410,
        subExam: 1,
        sourceTag: 'IChO & UKChO — Giải Mã Hình Học Nhiệt Động Giản Đồ Frost',
        promptHtml: 'Trên <b>giản đồ Frost</b> của một nguyên tố ở <code>pH</code> xác định (biểu diễn tung độ volt-đương lượng <code>N · E°(X<sup>N</sup> / X⁰) = ΔG° ÷ F</code> theo hoành độ là số oxi hóa <code>N</code> tăng dần từ trái sang phải), xét ba tiểu phân có số oxi hóa liên tiếp <code>A (N₁) — B (N₂) — C (N₃)</code> với <code>N₁ &lt; N₂ &lt; N₃</code>. Phát biểu nào sau đây là <b>đúng</b>?',
        options: [
          { key: 'A', html: 'Nếu điểm <code>B</code> nằm <b>phía dưới</b> đoạn thẳng nối hai điểm <code>A</code> và <code>C</code> (đỉnh lõm), tiểu phân <code>B</code> kém bền và tự oxi hóa – khử thành <code>A</code> và <code>C</code>.' },
          { key: 'B', html: 'Nếu điểm <code>B</code> nằm <b>phía trên</b> đoạn thẳng nối hai điểm <code>A</code> và <code>C</code> (đỉnh lồi hướng lên), tiểu phân <code>B</code> tự oxi hóa – khử thành <code>A</code> và <code>C</code>; đồng thời tiểu phân nằm ở cực tiểu thấp nhất của giản đồ là dạng bền nhiệt động nhất.' },
          { key: 'C', html: 'Thế khử chuẩn <code>E°(C / B)</code> của cặp oxi hóa – khử bằng trung bình cộng tung độ của hai điểm <code>B</code> và <code>C</code> trên giản đồ Frost.' },
          { key: 'D', html: 'Hai cặp oxi hóa – khử bất kỳ có đoạn nối dốc xuống từ trái sang phải (hệ số góc âm) thì dạng số oxi hóa cao hơn là chất oxi hóa rất mạnh.' }
        ],
        correctOption: 'B',
        explanationHtml:
          '<p><b>Bước 1 (Chứng minh ý nghĩa vật lí của tung độ &amp; độ dốc dây cung trên giản đồ Frost):</b> Vì đối với quá trình khử <code>X(N) + N e⁻ ⟶ X(0)</code> ta có <code>ΔG° = −N · F · E°</code>, nên tung độ Frost <b><code>y(N) = N · E°(N/0) = −ΔG°<sub>khử</sub> ÷ F = +Δ<sub>f</sub>G°(X<sup>N</sup>) ÷ F</code></b> tỉ lệ thuận trực tiếp với năng lượng tự do Gibbs tạo thành chuẩn của tiểu phân <code>X<sup>N</sup></code>! Hơn nữa, độ dốc (hệ số góc) của đoạn thẳng nối hai trạng thái <code>N<sub>a</sub> &lt; N<sub>b</sub></code> chính là thế khử chuẩn của cặp đó:</p>' +
          '<div class="math-block">Hệ số góc <code>k<sub>ab</sub></code> = ' + frac('y(N<sub>b</sub>) − y(N<sub>a</sub>)', 'N<sub>b</sub> − N<sub>a</sub>') + ' = <code>E°(X<sup>N<sub>b</sub></sup> / X<sup>N<sub>a</sub></sup>)</code></div>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Khi điểm <code>B</code> nằm <i>phía dưới</i> dây cung <code>AC</code> (hõm lõm), năng lượng tự do Gibbs của <code>B</code> thấp hơn tổ hợp tuyến tính của <code>A + C</code>, nên ngược lại <code>A</code> và <code>C</code> gặp nhau sẽ tự xảy ra phản ứng <b>hợp nhất số oxi hóa</b> (<i>comproportionation</i>: <code>A + C ⟶ B</code>), còn <code>B</code> rất bền chống tự phân hủy!</li>' +
          '<li><b>Phương án B (ĐÚNG):</b> Khi điểm <code>B</code> nhô cao <i>phía trên</i> dây cung <code>AC</code>, độ dốc bên trái lớn hơn bên phải (<code>E°(B/A) &gt; E°(C/B)</code>) và <code>G°(B)</code> cao hơn trung bình gia quyền của <code>A</code> và <code>C</code>, nên <code>B</code> tự phát phân hủy thành <code>A + C</code> (<i>disproportionation</i>); trạng thái cực tiểu toàn cục có <code>Δ<sub>f</sub>G°</code> âm nhất là hố thế bền nhiệt động nhất.</li>' +
          '<li><b>Phương án C (SAI):</b> Thế khử chuẩn <code>E°(C / B)</code> bằng <b>hệ số góc (độ dốc)</b> <code>[y(C) − y(B)] ÷ (N₃ − N₂)</code> của đoạn nối <code>BC</code> chứ không phải trung bình cộng hai tung độ!</li>' +
          '<li><b>Phương án D (SAI):</b> Khi <code>N</code> tăng từ trái sang phải mà đoạn nối dốc xuống thì hệ số góc <b>âm</b> (<code>E° &lt; 0</code>), nghĩa là dạng số oxi hóa thấp hơn mới là <b>chất khử mạnh</b> (như <code>Zn → Zn²⁺</code> có độ dốc <code>−0.76 V</code>), còn chất oxi hóa mạnh phải ứng với đoạn nối dốc đứng đi lên rất dương (<code>E° ≫ 0</code>)!</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 3 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'inorg',
        topicId: 409,
        subExam: 4,
        sourceTag: 'IMChO Mendeleev — Hình Học Tinh Thể Perovskite ABO₃',
        promptHtml: 'Trong ô mạng cơ sở lập phương lý tưởng của tinh thể <b>Perovskite <code>ABO₃</code></b> (như <code>SrTiO₃</code> ở nhiệt độ phòng, hệ số dung sai Goldschmidt <code>t ≈ 1.00</code>), nếu chọn gốc tọa độ đặt các cation kích thước lớn <code>A</code> tại <code>8</code> đỉnh của hình lập phương, cation nhỏ điện tích cao <code>B</code> tại tâm khối <code>(½, ½, ½)</code> và các anion <code>O²⁻</code> tại tâm của <code>6</code> mặt hình lập phương, thì số phối trí đối với oxy của <code>(A, B)</code> và số đơn vị công thức <code>Z</code> trong một ô mạng cơ sở lần lượt là:',
        options: [
          { key: 'A', html: '<code>CN(A) = 6, CN(B) = 6</code> và <code>Z = 4</code>' },
          { key: 'B', html: '<code>CN(A) = 8, CN(B) = 4</code> và <code>Z = 1</code>' },
          { key: 'C', html: '<code>CN(A) = 12, CN(B) = 6</code> và <code>Z = 1</code>' },
          { key: 'D', html: '<code>CN(A) = 12, CN(B) = 8</code> và <code>Z = 2</code>' }
        ],
        correctOption: 'C',
        explanationHtml:
          '<p><b>Bước 1 (Đếm phần đóng góp hạt trong ô mạng &amp; Phân tích khoảng cách lân cận gần nhất):</b> Trong ô mạng lập phương cạnh <code>a</code> của Perovskite <code>ABO₃</code>:</p>' +
          '<div class="math-block">• Số hạt trong 1 ô mạng: &nbsp; <code>N(A) = 8 ×</code> ' + frac('1', '8') + ' = <code>1</code> ; &nbsp; <code>N(B) = 1 × 1 = 1</code> ; &nbsp; <code>N(O) = 6 ×</code> ' + frac('1', '2') + ' = <code>3</code> &nbsp;⇒&nbsp; <code>Z = 1 ABO₃</code><br/>• Khoảng cách từ tâm khối <code>B(½,½,½)</code> tới 6 tâm mặt <code>O(½,½,0)...</code> là <code>d(B–O) = a ÷ 2</code> (bát diện đều <code>BO₆</code>)<br/>• Khoảng cách từ đỉnh <code>A(0,0,0)</code> tới các tâm mặt của 8 ô mạng chung đỉnh đó là <code>d(A–O) = a ÷ √2</code> (<code>12</code> ion <code>O²⁻</code> tạo đa diện 12 đỉnh <i>cuboctahedron</i> <code>AO₁₂</code>!)</div>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Nhầm với mạng tinh thể kiểu muối mỏ <code>NaCl</code> (<code>CN = 6 : 6, Z = 4</code>).</li>' +
          '<li><b>Phương án B (SAI):</b> Cation <code>B</code> (như <code>Ti⁴⁺</code>) nằm ở hốc bát diện tạo bởi 6 tâm mặt nên có <code>CN(B) = 6</code> chứ không phải hốc tứ diện <code>4</code>; và đỉnh <code>A</code> tiếp xúc tới <code>3 × 4 = 12</code> tâm mặt xung quanh chứ không phải <code>8</code>.</li>' +
          '<li><b>Phương án C (ĐÚNG):</b> Cation <code>A</code> cùng các anion <code>O²⁻</code> thực chất cùng nhau tạo nên một bộ khung xếp khít lập phương <code>FCC</code> hỗn hợp <code>AO₃</code> (trong đó mỗi hạt có <code>12</code> lân cận cách <code>a/√2</code>), còn cation nhỏ <code>B</code> chiếm <code>1/4</code> số hốc bát diện (hốc bát diện duy nhất chỉ được bao quanh bởi toàn <code>O²⁻</code> mà không chạm <code>A</code>), cho <code>CN(A) = 12, CN(B) = 6</code> và <code>Z = 1</code>.</li>' +
          '<li><b>Phương án D (SAI):</b> Đếm sai cả số phối trí của tâm khối <code>B</code> đối với tâm mặt lẫn số đơn vị công thức <code>Z</code>.</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'atom',
        topicId: 409,
        subExam: 3,
        sourceTag: 'VChO Ngày 1 & IMChO — Tinh Thể Sphalerit ZnS & Wüstite Phi Hợp Thức Fe₀.₉₂O',
        promptHtml: 'Khảo sát cấu trúc hóa học chất rắn của hai khoáng vật quan trọng: <b>Sphalerit (<code>ZnS</code></b> lập phương kiểu kẽm blen) và oxit sắt phi hợp thức <b>Wüstite có thành phần thực nghiệm <code>Fe₀.₉₂O</code></b>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Trong một ô mạng cơ sở lập phương cạnh <code>a</code> của sphalerit <code>ZnS</code> (<code>Z = 4</code>), các anion <code>S²⁻</code> sắp xếp theo mạng lập phương tâm diện (<code>FCC</code>), còn các cation <code>Zn²⁺</code> chiếm một nửa số hốc tứ diện luân phiên với độ dài liên kết ngắn nhất <code>d(Zn²⁺–S²⁻) = (√3 ÷ 4) · a</code>.', isTrue: true },
          { html: 'Trong mẫu khoáng vật wüstite phi hợp thức <code>Fe₀.₉₂O</code>, điều kiện trung hòa điện tích mạng tinh thể đòi hỏi sắt tồn tại đồng thời ở hai mức oxi hóa <code>Fe²⁺</code> và <code>Fe³⁺</code> theo tỉ số mol <code>n(Fe²⁺) ÷ n(Fe³⁺) = 4.75</code>.', isTrue: true },
          { html: 'Bản chất sai hỏng điểm làm xuất hiện công thức <code>Fe₀.₉₂O</code> là do các anion oxy dư thừa chui thêm vào các hốc tứ diện xen kẽ của mạng tinh thể <code>FeO</code> hoàn chỉnh, khiến khối lượng riêng của tinh thể tăng lên khi hàm lượng oxy tăng.', isTrue: false },
          { html: 'Sự cùng tồn tại của các tâm hóa trị hỗn hợp <code>Fe²⁺</code> và <code>Fe³⁺</code> trên phân mạng bát diện cho phép lỗ trống điện tử di chuyển qua cơ chế nhảy bậc (<i>polaron hopping</i>), làm cho <code>Fe₀.₉₂O</code> có tính chất của một chất <b>bán dẫn loại <code>p</code></b>.', isTrue: true }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Phân tích hình học hốc tứ diện <code>ZnS</code> &amp; Hệ bảo toàn điện tích mạng <code>Fe₀.₉₂O</code>):</b> Xét trên cơ sở <code>1.00 mol O²⁻</code> (tổng điện tích âm bằng <code>−2.00</code>), gọi <code>x₂ = n(Fe²⁺)</code> và <code>x₃ = n(Fe³⁺)</code>:</p>' +
          '<div class="math-block"><code>x₂ + x₃ = 0.92</code> &nbsp;và&nbsp; <code>2x₂ + 3x₃ = 2.00</code> &nbsp;⇒&nbsp; <code>x₃ = 2.00 − 2 × 0.92 = 0.16 mol Fe³⁺</code><br/><code>x₂ = 0.92 − 0.16 = 0.76 mol Fe²⁺</code> &nbsp;⇒&nbsp; ' + frac('n(Fe²⁺)', 'n(Fe³⁺)') + ' = ' + frac('0.76', '0.16') + ' = ' + frac('19', '4') + ' = <code>4.75</code></div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Ô mạng <code>FCC</code> của <code>S²⁻</code> (<code>4</code> ion) chia thành <code>8</code> hình lập phương con cạnh <code>a/2</code>; <code>4</code> ion <code>Zn²⁺</code> nằm tại tâm của <code>4</code> hình lập phương con xen kẽ cách đỉnh một đoạn bằng nửa đường chéo con: <code>d = ½ × √3 × (a/2) = (√3 ÷ 4)a</code>.</li>' +
          '<li><b>b) [ĐÚNG]:</b> Giải hệ bảo toàn số nguyên tử sắt và bảo toàn điện tích trên <code>1 mol O²⁻</code> cho chính xác <code>0.76 mol Fe²⁺</code> và <code>0.16 mol Fe³⁺</code>, tỉ số <code>0.76 ÷ 0.16 = 4.75</code>.</li>' +
          '<li><b>c) [SAI]:</b> Anion <code>O²⁻</code> có bán kính quá lớn (<code>~140 pm</code>) nên không thể chui lọt vào các hốc tứ diện xen kẽ chật hẹp của mạng kiểu <code>NaCl</code>! Thực nghiệm nhiễu xạ tia X kết hợp đo khối lượng riêng chứng minh phân mạng <code>FCC</code> của <code>O²⁻</code> giữ nguyên vẹn, còn sai hỏng thực sự là <b>nút trống cation sắt</b> (ký hiệu Kröger–Vink: cứ tạo <code>1</code> nút trống <code>V<sub>Fe</sub>″</code> mất <code>1 Fe²⁺</code> thì <code>2 Fe²⁺</code> lân cận bị oxi hóa lên <code>2 Fe<sub>Fe</sub><sup>•</sup> (Fe³⁺)</code>), làm khối lượng riêng tinh thể <b>giảm</b> khi độ thiếu hụt sắt tăng!</li>' +
          '<li><b>d) [ĐÚNG]:</b> Mỗi ion <code>Fe³⁺</code> đặt tại nút mạng <code>Fe²⁺</code> tương đương một <b>lỗ trống mang điện dương hiệu dụng</b> (<i>electron hole</i> <code>h<sup>•</sup></code>); sự truyền điện tích diễn ra nhờ các lỗ trống dương nhảy từ tâm sắt này sang tâm sắt khác nên hạt tải điện đa số mang điện dương (bán dẫn loại <code>p</code>).</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'phys',
        topicId: 410,
        subExam: 4,
        sourceTag: 'IChO — Giản Đồ Pourbaix Của Nước & Nhiệt Động Pin Nhiên Liệu PEMFC',
        promptHtml: 'Xét sự bền nhiệt động của nước trên giản đồ Thế – pH (<b>Pourbaix</b>) và hiệu suất chuyển hóa năng lượng của <b>pin nhiên liệu màng trao đổi proton Hiđro – Oxy (<code>PEMFC</code>)</b> dựa trên phản ứng tổng cộng <code>H₂(k) + ½O₂(k) ⟶ H₂O(l)</code> ở <code>T = 298.15 K</code>, áp suất chuẩn <code>1.00 bar</code>. Cho <code>Δ<sub>f</sub>H°(H₂O, l) = −285.8 kJ/mol</code>, <code>Δ<sub>f</sub>G°(H₂O, l) = −237.1 kJ/mol</code>, <code>F = 96485 C/mol</code> và <code>(RT ln 10) ÷ F = 0.0592 V</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Trên giản đồ Pourbaix ở <code>298.15 K</code> (với <code>P(O₂) = P(H₂) = 1.00 bar</code>), đường giới hạn oxi hóa nước tạo <code>O₂</code> (<code>E<sub>a</sub> = 1.229 − 0.0592 · pH</code>) và đường giới hạn khử nước tạo <code>H₂</code> (<code>E<sub>b</sub> = 0.000 − 0.0592 · pH</code>) là hai đường thẳng song song cách nhau một khoảng thế cố định <code>1.229 V</code> ở mọi giá trị <code>pH</code>.', isTrue: true },
          { html: 'Ở <code>298.15 K</code>, sức điện động chuẩn thuận nghịch của pin nhiên liệu <code>H₂–O₂</code> tạo nước lỏng bằng <code>E° = +1.229 V</code> và hiệu suất nhiệt động cực đại lý thuyết đạt <code>η<sub>max</sub> = (|Δ<sub>r</sub>G°| ÷ |Δ<sub>r</sub>H°|) × 100% ≈ 83.0%</code>.', isTrue: true },
          { html: 'Vì pin nhiên liệu <code>PEMFC</code> vận hành đẳng nhiệt ở một nhiệt độ duy nhất <code>T = 298.15 K</code> (không có chênh lệch nhiệt độ giữa nguồn nóng và nguồn lạnh), nên theo Định luật II Nhiệt động lực học, hiệu suất sinh công điện cực đại của pin bị giới hạn bởi hiệu suất chu trình Carnot <code>η<sub>Carnot</sub> = 1 − T<sub>lạnh</sub>/T<sub>nóng</sub> = 0%</code>.', isTrue: false },
          { html: 'Do phản ứng tạo nước lỏng làm giảm mạnh số mol pha khí (<code>Δ<sub>r</sub>S° ≈ −163.3 J·mol⁻¹·K⁻¹ &lt; 0</code>), hệ số nhiệt độ của sức điện động chuẩn theo phương trình Gibbs–Helmholtz mang dấu âm <code>(∂E°/∂T)<sub>P</sub> = Δ<sub>r</sub>S° ÷ (2F) ≈ −8.46 × 10⁻⁴ V/K</code> (tăng nhiệt độ làm giảm nhẹ <code>E°</code>).', isTrue: true }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Thiết lập các phương trình nhiệt động điện hóa nền tảng của nước &amp; Pin nhiên liệu):</b> Phản ứng tổng cộng <code>H₂(k) + ½O₂(k) ⟶ H₂O(l)</code> trao đổi <code>n = 2</code> electron cho mỗi phân tử <code>H₂O</code>:</p>' +
          '<div class="math-block"><code>E° = −</code>' + frac('Δ<sub>f</sub>G°', '2 · F') + ' = ' + frac('237 100 J/mol', '2 × 96485 C/mol') + ' = <code>+1.2287 V ≈ +1.229 V</code><br/><code>η<sub>max</sub></code> = ' + frac('W′<sub>điện, max</sub>', '|Δ<sub>r</sub>H°|') + ' = ' + frac('|Δ<sub>r</sub>G°|', '|Δ<sub>r</sub>H°|') + ' = ' + frac('237.1', '285.8') + ' × 100% = <code>82.96% ≈ 83.0%</code></div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Cả hai bán phản ứng <code>O₂ + 4H⁺ + 4e⁻ ⇌ 2H₂O</code> (<code>m/n = 4/4 = 1</code>) và <code>2H⁺ + 2e⁻ ⇌ H₂</code> (<code>m/n = 2/2 = 1</code>) đều có tỉ số proton/electron bằng <code>1</code>, nên cùng có hệ số góc <code>−0.0592 V/pH</code>; hiệu thế phân hủy nước nhiệt động không đổi <code>E<sub>a</sub> − E<sub>b</sub> = 1.229 V</code> tại mọi <code>pH</code>.</li>' +
          '<li><b>b) [ĐÚNG]:</b> Công phi giãn nở (công điện) cực đại của một quá trình đẳng nhiệt – đẳng áp thuận nghịch bằng <code>−Δ<sub>r</sub>G° = 237.1 kJ/mol</code> trên tổng enthalpy hóa học đầu vào <code>285.8 kJ/mol</code>, cho <code>η<sub>max</sub> = 82.96% ≈ 83.0%</code> (phần <code>−TΔS° = 48.7 kJ/mol</code> buộc phải tỏa ra dưới dạng nhiệt thuận nghịch để bảo toàn entropy vũ trụ).</li>' +
          '<li><b>c) [SAI]:</b> Bẫy nhận thức sâu sắc nhất của Nhiệt động học Hóa lý! Giới hạn Carnot <code>1 − T<sub>C</sub>/T<sub>H</sub></code> <b>chỉ áp dụng cho động cơ nhiệt</b> (biến nhiệt năng hỗn loạn thành công cơ học qua chu trình hai nguồn nhiệt). Pin nhiên liệu là thiết bị điện hóa chuyển hóa <b>trực tiếp thế năng hóa học Gibbs thành công điện có hướng</b> mà không đi qua bước đốt cháy tạo nhiệt trước, nên hoàn toàn không chịu giới hạn Carnot!</li>' +
          '<li><b>d) [ĐÚNG]:</b> Từ <code>Δ<sub>r</sub>S° = (Δ<sub>r</sub>H° − Δ<sub>r</sub>G°) ÷ T = (−285 800 + 237 100) ÷ 298.15 = −163.34 J/(mol·K)</code> và liên hệ <code>(∂E°/∂T)<sub>P</sub> = −(1/nF)(∂ΔG°/∂T)<sub>P</sub> = Δ<sub>r</sub>S° ÷ (2F) = −163.34 ÷ (2 × 96485) = −8.46 × 10⁻⁴ V/K &lt; 0</code>.</li>' +
          '</ul>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 6 */
      {
        type: 'short',
        points: 1.0,
        domain: 'atom',
        topicId: 409,
        subExam: 1,
        sourceTag: 'VChO Ngày 1 — Xác Định Khối Lượng Riêng Tinh Thể AgCl Qua Nhiễu Xạ Bragg',
        unit: 'g/cm³',
        acceptedAnswers: ['5.57', '5,57', '5.572'],
        tolerance: { value: 5.5717, relTol: 0.004, absTol: 0.02 },
        placeholder: 'Nhập khối lượng riêng ρ (g/cm³)...',
        promptHtml: 'Tinh thể bạc clorua <code>AgCl</code> (<code>M = 143.4 g/mol</code>) kết tinh theo kiểu mạng lập phương <code>NaCl</code> (số đơn vị công thức trong một ô mạng cơ sở là <code>Z = 4</code>). Khi chiếu chùm tia X đơn sắc bước sóng <code>λ = 166.5 pm</code> vào tinh thể, đỉnh nhiễu xạ bậc nhất (<code>n = 1</code>) từ họ mặt mạng <code>(200)</code> được ghi nhận tại góc trượt Bragg <code>θ</code> thỏa mãn <code>sin θ = 0.3000</code>. Cho <code>N<sub>A</sub> = 6.022 × 10²³ mol⁻¹</code> và <code>1 pm = 10⁻¹⁰ cm</code>. Tính khối lượng riêng <code>ρ</code> của tinh thể <code>AgCl</code> (theo <code>g/cm³</code>, làm tròn đến 2 chữ số thập phân).',
        explanationHtml:
          '<p><b>Bước 1: Tính khoảng cách mặt mạng <code>d<sub>200</sub></code> và hằng số mạng <code>a</code> từ Định luật Bragg:</b> Với bậc phản xạ <code>n = 1</code> trên họ mặt <code>(200)</code> (<code>h² + k² + l² = 4 ⇒ √4 = 2</code>):</p>' +
          '<div class="math-block"><code>d<sub>200</sub></code> = ' + frac('λ', '2 · sin θ') + ' = ' + frac('166.5 pm', '2 × 0.3000') + ' = <code>277.5 pm</code><br/><code>a = d<sub>200</sub> · √(2² + 0² + 0²) = 2 × 277.5 = 555.0 pm = 5.550 × 10<sup>−8</sup> cm</code></div>' +
          '<p><b>Bước 2: Thiết lập công thức khối lượng riêng ô mạng cơ sở <code>Z = 4</code>:</b></p>' +
          '<div class="math-block"><code>ρ</code> = ' + frac('Z · M(AgCl)', 'N<sub>A</sub> · a³') + ' &nbsp;với&nbsp; <code>a³ = (5.550 × 10<sup>−8</sup> cm)³ = 170.954 × 10<sup>−24</sup> cm³</code></div>' +
          '<p><b>Bước 3: Thay số chi tiết &amp; Làm tròn chuẩn 2 chữ số thập phân:</b></p>' +
          '<div class="math-block"><code>ρ</code> = ' + frac('4 × 143.4 g/mol', '(6.022 × 10²³ mol⁻¹) × (170.954 × 10⁻²⁴ cm³)') + ' = ' + frac('573.6', '102.948') + ' = <code>5.5717 g/cm³</code> ≈ <b>5.57 g/cm³</b></div>' +
          '<p><b>Bước 4: Kiểm chứng thực nghiệm &amp; Cảnh báo bẫy:</b> Giá trị tính được khớp hoàn hảo với khối lượng riêng thực nghiệm của <code>AgCl</code> (<code>5.56–5.57 g/cm³</code>) và bán kính cộng tổng <code>r(Ag⁺) + r(Cl⁻) = a ÷ 2 = 277.5 pm</code>! <i>Bẫy chết người:</i> Quên nhân <code>2</code> khi chuyển từ <code>d<sub>200</sub></code> sang cạnh ô mạng <code>a</code> (làm thể tích bị nhỏ đi <code>8</code> lần, ra kết quả phi vật lí <code>44.6 g/cm³</code>)!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 7 */
      {
        type: 'short',
        points: 1.0,
        domain: 'phys',
        topicId: 410,
        subExam: 1,
        sourceTag: 'IChO & UKChO — Xây Dựng Tung Độ Giản Đồ Frost Của ClO₄⁻ Ở pH = 0',
        unit: 'V',
        acceptedAnswers: ['9.73', '+9.73', '9,73', '+9,73'],
        tolerance: { value: 9.73, relTol: 0.003, absTol: 0.02 },
        placeholder: 'Nhập tung độ Frost N·E° (V)...',
        promptHtml: 'Trên giản đồ thế khử chuẩn Latimer của các hợp chất chứa oxy của Clo trong môi trường axit chuẩn (<code>pH = 0</code>, <code>298 K</code>), biết thế khử chuẩn của từng chặng liên tiếp là: <code>E°(HClO / ½Cl₂) = +1.63 V</code>, <code>E°(HClO₂ / HClO) = +1.67 V</code>, <code>E°(ClO₃⁻ / HClO₂) = +1.18 V</code> và <code>E°(ClO₄⁻ / ClO₃⁻) = +1.20 V</code> (quy ước đơn chất <code>½Cl₂</code> ở <code>N = 0</code> có tung độ Frost <code>N · E° = 0.00 V</code>). Tính giá trị tung độ Frost <code>N · E°</code> (volt-đương lượng) của ion peclorat <code>ClO₄⁻</code> (<code>N = +7</code>) ở <code>pH = 0</code> (theo đơn vị <code>V</code>, lấy 2 chữ số thập phân).',
        explanationHtml:
          '<p><b>Bước 1: Xác định số oxi hóa <code>N</code> và số electron trao đổi <code>ΔN<sub>i</sub></code> của cả 4 chặng nối tiếp từ <code>0</code> lên <code>+7</code>:</b> Dãy tiểu phân theo chiều tăng số oxi hóa là <code>½Cl₂ (0) → HClO (+1) → HClO₂ (+3) → ClO₃⁻ (+5) → ClO₄⁻ (+7)</code>, có số electron trao đổi từng chặng lần lượt là <code>ΔN₁ = 1</code>, <code>ΔN₂ = 2</code>, <code>ΔN₃ = 2</code> và <code>ΔN₄ = 2</code> (tổng <code>1 + 2 + 2 + 2 = 7</code> electron).</p>' +
          '<p><b>Bước 2: Áp dụng tính cộng tính của năng lượng tự do Gibbs (volt-đương lượng <code>N · E°</code>):</b></p>' +
          '<div class="math-block"><code>(N · E°)(ClO₄⁻, +7) = 0.00 + 1 · E°(+1/0) + 2 · E°(+3/+1) + 2 · E°(+5/+3) + 2 · E°(+7/+5)</code></div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b></p>' +
          '<div class="math-block"><code>(N · E°)(+7) = 1 × (+1.63) + 2 × (+1.67) + 2 × (+1.18) + 2 × (+1.20)</code><br/><code>(N · E°)(+7) = 1.63 + 3.34 + 2.36 + 2.40</code> = <b>+9.73 V</b></div>' +
          '<p><b>Bước 4: Kiểm chứng thế khử trung bình toàn chặng &amp; Cảnh báo bẫy:</b> Từ tung độ Frost <code>+9.73 V</code> suy ra thế khử chuẩn trực tiếp của bán phản ứng <code>ClO₄⁻ + 8H⁺ + 7e⁻ ⇌ ½Cl₂ + 4H₂O</code> là <code>E°(+7/0) = 9.73 ÷ 7 = +1.390 V</code> (khớp tuyệt đối bảng chuẩn nhiệt động Atkins!). <i>Bẫy thường gặp:</i> Cộng thẳng 4 con số thế khử mà quên nhân trọng số <code>ΔN = 2</code> cho ba chặng sau, hoặc chia <code>7</code> ở bước cuối khi đề bài hỏi chính <b>tung độ Frost <code>N · E°</code></b>!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 8 */
      {
        type: 'short',
        points: 1.0,
        domain: 'phys',
        topicId: 410,
        subExam: 3,
        sourceTag: 'IMChO & VChO — Phương Trình Gibbs–Helmholtz Điện Hóa',
        unit: 'kJ/mol',
        acceptedAnswers: ['-219.0', '−219.0', '-219', '−219', '-219,0', '−219,0'],
        tolerance: { value: -218.994, relTol: 0.002, absTol: 0.25 },
        placeholder: 'Nhập ΔrH° (kJ/mol, giữ dấu âm)...',
        promptHtml: 'Một pin điện hóa chuẩn thuận nghịch trao đổi <code>n = 2</code> electron dựa trên phản ứng <code>Zn(r) + 2AgCl(r) ⟶ ZnCl₂(aq, a = 1) + 2Ag(r)</code> ở nhiệt độ <code>T = 298.15 K</code> đo được sức điện động chuẩn <code>E° = 1.0150 V</code> và hệ số nhiệt độ đẳng áp <code>(∂E°/∂T)<sub>P</sub> = −4.02 × 10⁻⁴ V/K</code>. Cho hằng số Faraday <code>F = 96485 C/mol</code>. Tính biến thiên enthalpy chuẩn <code>Δ<sub>r</sub>H°</code> của phản ứng xảy ra trong pin ở <code>298.15 K</code> (theo đơn vị <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân, <b>giữ dấu âm</b>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Tính biến thiên năng lượng tự do Gibbs chuẩn <code>Δ<sub>r</sub>G°</code> và entropy chuẩn <code>Δ<sub>r</sub>S°</code>:</b> Với <code>n = 2</code>, <code>F = 96485 C/mol</code> và <code>T = 298.15 K</code>:</p>' +
          '<div class="math-block"><code>Δ<sub>r</sub>G° = −n · F · E° = −2 × 96485 × 1.0150 = −195 864.6 J/mol = −195.865 kJ/mol</code><br/><code>Δ<sub>r</sub>S° = n · F ·</code> ' + frac('∂E°', '∂T') + '<sub>P</sub> = <code>2 × 96485 × (−4.02 × 10<sup>−4</sup>) = −77.574 J/(mol·K)</code></div>' +
          '<p><b>Bước 2: Thiết lập Phương trình Gibbs–Helmholtz điện hóa:</b></p>' +
          '<div class="math-block"><code>Δ<sub>r</sub>H° = Δ<sub>r</sub>G° + T · Δ<sub>r</sub>S° = −n · F ·</code> [<code>E° − T ·</code> (' + frac('∂E°', '∂T') + ')<sub>P</sub>]</div>' +
          '<p><b>Bước 3: Thay số chi tiết &amp; Đổi sang <code>kJ/mol</code>:</b></p>' +
          '<div class="math-block"><code>T · Δ<sub>r</sub>S° = 298.15 K × (−77.574 J·mol⁻¹·K⁻¹) = −23 128.7 J/mol = −23.129 kJ/mol</code><br/><code>Δ<sub>r</sub>H° = −195.865 + (−23.129) = −218.994 kJ/mol</code> ≈ <b>−219.0 kJ/mol</b></div>' +
          '<p><b>Bước 4: Kiểm chứng cân bằng năng lượng của pin &amp; Cảnh báo bẫy dấu:</b> Vì <code>|Δ<sub>r</sub>H°| = 219.0 kJ/mol &gt; |Δ<sub>r</sub>G°| = 195.9 kJ/mol</code>, ngay cả khi pin phóng điện thuận nghịch lý tưởng, ngoài <code>195.9 kJ</code> công điện pin vẫn tỏa thêm <code>23.1 kJ</code> nhiệt thuận nghịch ra bình điều nhiệt! <i>Bẫy chết người:</i> Nhầm dấu trừ trong <code>E° − T(∂E°/∂T)<sub>P</sub></code> khi đạo hàm <code>∂E°/∂T</code> bản thân đã mang dấu âm (lấy nhầm <code>−195.9 + 23.1 = −172.7 kJ/mol</code>)!</p>'
      }
    ]
  };

  const setL4B = {
    _extTag: EXT_MARKER,
    id: 'chem_exam_v60_4b',
    level: 4,
    sourceBadge: 'VChO Ngày 2 • Olimpiada Chemiczna • IChO',
    title: 'Đề Thi Số 20 (Cấp 4): Đỉnh Cao Phân Tích & Tổng Hợp Hữu Cơ Quốc Tế: Chuẩn Độ Che Phức EDTA, Cột Trao Đổi Ion, Điểm Đẳng Điện pI, Cơ Kim Grignard, Ozon Phân & Baeyer–Villiger (VChO Ngày 2 – Olimpiada Chemiczna – IChO)',
    subtitle: 'Hằng số bền điều kiện Ringbom hai nhiễu phụ, cột trao đổi cation R–SO₃H, điện di amino axit theo pI, cơ kim Grignard – Zerewitinoff, ozon phân terpen và lập thể Baeyer–Villiger.',
    description: 'Bộ đề chuẩn Ngày thi thứ hai VChO, Olimpiada Chemiczna (Ba Lan) và IChO: kết hợp hóa phân tích tạo phức đa cân bằng – sắc ký trao đổi ion với hóa sinh học amino axit và tổng hợp hữu cơ chọn lọc lập thể.',
    durationMinutes: 90,
    questions: [
      /* PHẦN I (Trắc nghiệm) — Câu 1 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'analyt',
        topicId: 411,
        subExam: 1,
        sourceTag: 'VChO & IChO — Hằng Số Bền Điều Kiện Ringbom K\' Hai Nhiễu Phụ',
        promptHtml: 'Ở <code>25 °C</code>, phức chất <code>[ZnY]²⁻</code> giữa ion <code>Zn²⁺</code> và <code>EDTA</code> có hằng số bền nhiệt động <code>log₁₀ K<sub>ZnY</sub> = 16.50</code>. Khi chuẩn độ <code>Zn²⁺</code> trong hệ đệm amoni ở <code>pH = 10.0</code> có nồng độ amoniac tự do <code>[NH₃] = 0.10 M</code>, xảy ra <b>đồng thời hai quá trình phụ</b>: (1) sự proton hóa phối tử <code>EDTA</code> cho hệ số phân số nồng độ <code>log₁₀ α<sub>Y⁴⁻</sub> = −0.45</code>; và (2) sự tạo phức ammin <code>[Zn(NH₃)<sub>i</sub>]²⁺</code> (<code>i = 1..4</code>) làm phân số nồng độ ion <code>Zn²⁺</code> tự do giảm còn <code>log₁₀ α<sub>Zn</sub> = −5.15</code>. Giá trị hằng số bền điều kiện <code>log₁₀ K′<sub>ZnY</sub></code> thực tế trong dung dịch đệm này bằng:',
        options: [
          { key: 'A', html: '<code>16.05</code>' },
          { key: 'B', html: '<code>10.90</code>' },
          { key: 'C', html: '<code>21.20</code>' },
          { key: 'D', html: '<code>11.35</code>' }
        ],
        correctOption: 'B',
        explanationHtml:
          '<p><b>Bước 1 (Thiết lập biểu thức hằng số bền điều kiện tổng quát Ringbom):</b> Khi cả kim loại <code>M</code> (tham gia tạo phức phụ với <code>NH₃</code> và <code>OH⁻</code>: <code>[Zn²⁺] = α<sub>Zn</sub> · C′<sub>Zn</sub></code>) lẫn phối tử <code>EDTA</code> (tham gia proton hóa: <code>[Y⁴⁻] = α<sub>Y⁴⁻</sub> · C′<sub>Y</sub></code>) đều bị phân tán sang các dạng phụ, hằng số bền điều kiện <code>K′<sub>ZnY</sub></code> được định nghĩa theo nồng độ tổng các dạng chưa vào phức chính:</p>' +
          '<div class="math-block"><code>K′<sub>ZnY</sub></code> = ' + frac('[[ZnY]²⁻]', 'C′<sub>Zn</sub> · C′<sub>Y</sub>') + ' = ' + frac('[[ZnY]²⁻]', '([Zn²⁺] / α<sub>Zn</sub>) · ([Y⁴⁻] / α<sub>Y⁴⁻</sub>)') + ' = <code>K<sub>ZnY</sub> · α<sub>Zn</sub> · α<sub>Y⁴⁻</sub></code><br/>⇒&nbsp; <code>log₁₀ K′<sub>ZnY</sub> = log₁₀ K<sub>ZnY</sub> + log₁₀ α<sub>Y⁴⁻</sub> + log₁₀ α<sub>Zn</sub> = 16.50 − 0.45 − 5.15</code> = <b>10.90</b></div>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Giá trị <code>16.05 = 16.50 − 0.45</code> mắc bẫy kinh điển chỉ tính phản ứng phụ của riêng <code>EDTA</code> (đúng cho <code>Ca²⁺, Mg²⁺</code> vốn không tạo phức ammin!) mà bỏ quên sự cạnh tranh tạo phức <code>[Zn(NH₃)₄]²⁺</code> rất mạnh của đệm <code>NH₃ 0.10 M</code> với <code>Zn²⁺</code>.</li>' +
          '<li><b>Phương án B (ĐÚNG):</b> Trừ đầy đủ cả hai hiệu ứng cạnh tranh của proton lên <code>Y⁴⁻</code> (<code>−0.45</code>) và của <code>NH₃</code> lên <code>Zn²⁺</code> (<code>−5.15</code>), cho <code>log₁₀ K′<sub>ZnY</sub> = 10.90 &gt; 8.0</code> (vẫn đủ lớn để chuẩn độ định lượng chính xác <code>Zn²⁺</code> trong đệm <code>NH₃</code>!).</li>' +
          '<li><b>Phương án C (SAI):</b> Đảo dấu sai bản chất vật lí (lấy <code>16.50 − 0.45 + 5.15 = 21.20</code>): mọi phản ứng cạnh tranh kéo chất tham gia khỏi cân bằng chính đều chỉ có thể làm <b>giảm</b> <code>K′</code> chứ không bao giờ làm tăng <code>K′</code> vượt quá <code>K</code>!</li>' +
          '<li><b>Phương án D (SAI):</b> Giá trị <code>11.35 = 16.50 − 5.15</code> bỏ sót hệ số proton hóa <code>log₁₀ α<sub>Y⁴⁻</sub> = −0.45</code> của <code>EDTA</code> tại <code>pH = 10.0</code>.</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 2 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'org',
        topicId: 412,
        subExam: 1,
        sourceTag: 'IChO — Điểm Đẳng Điện pI & Điện Di Ba Amino Axit',
        promptHtml: 'Tiến hành điện di trên bản gel ở dung dịch đệm <code>pH = 6.00</code> (<code>25 °C</code>) một hỗn hợp gồm ba α-amino axit: <b>axit L-aspartic</b> (<code>Asp</code>: <code>pK<sub>a1</sub> = 1.99, pK<sub>a2(β-COOH)</sub> = 3.90, pK<sub>a3(α-NH₃⁺)</sub> = 9.90</code>), <b>L-alanine</b> (<code>Ala</code>: <code>pK<sub>a1</sub> = 2.34, pK<sub>a2</sub> = 9.69</code>) và <b>L-arginine</b> (<code>Arg</code>: <code>pK<sub>a1</sub> = 2.01, pK<sub>a2(α-NH₃⁺)</sub> = 9.04, pK<sub>a3(guanidinium)</sub> = 12.48</code>). Điểm đẳng điện <code>pI</code> của <code>(Asp ; Ala ; Arg)</code> và hướng dịch chuyển tương ứng của chúng ở <code>pH = 6.00</code> là:',
        options: [
          { key: 'A', html: '<code>pI = (5.95 ; 6.02 ; 7.25)</code> — cả ba cùng đứng yên gần vạch xuất phát.' },
          { key: 'B', html: '<code>pI = (2.95 ; 6.02 ; 10.76)</code> — <code>Asp</code> chạy về cực âm (catot), <code>Ala</code> đứng yên, <code>Arg</code> chạy về cực dương (anot).' },
          { key: 'C', html: '<code>pI = (6.90 ; 6.02 ; 5.53)</code> — <code>Asp</code> chạy về cực âm, <code>Ala</code> đứng yên, <code>Arg</code> chạy về cực dương.' },
          { key: 'D', html: '<code>pI = (2.95 ; 6.02 ; 10.76)</code> — <code>Asp</code> chạy về cực dương (anot), <code>Ala</code> hầu như đứng yên tại vạch xuất phát, <code>Arg</code> chạy về cực âm (catot).' }
        ],
        correctOption: 'D',
        explanationHtml:
          '<p><b>Bước 1 (Xác định chính xác hai <code>pK<sub>a</sub></code> kẹp quanh dạng trung hòa điện <code>z = 0</code> để tính <code>pI</code>):</b></p>' +
          '<div class="math-block">• <b><code>Asp</code> (2 nhóm axit):</b> <code>H₃Asp⁺ (+1)</code> ' + eqRxn('pKa1=1.99') + ' <b><code>H₂Asp⁰ (0)</code></b> ' + eqRxn('pKa2=3.90') + ' <code>HAsp⁻ (−1)</code> &nbsp;⇒&nbsp; <code>pI = ½(1.99 + 3.90) = 2.95</code><br/>• <b><code>Ala</code> (trung tính):</b> <code>pI = ½(2.34 + 9.69) = 6.015 ≈ 6.02</code><br/>• <b><code>Arg</code> (2 nhóm bazơ):</b> <code>H₃Arg²⁺ (+2)</code> ' + eqRxn('2.01') + ' <code>H₂Arg⁺ (+1)</code> ' + eqRxn('pKa2=9.04') + ' <b><code>HArg⁰ (0)</code></b> ' + eqRxn('pKa3=12.48') + ' <code>Arg⁻ (−1)</code> &nbsp;⇒&nbsp; <code>pI = ½(9.04 + 12.48) = 10.76</code></div>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D ở <code>pH = 6.00</code>):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Mắc bẫy máy móc lấy trung bình cộng <code>pK<sub>a1</sub></code> và <code>pK<sub>a3</sub></code> cho mọi amino axit có 3 hằng số <code>pK<sub>a</sub></code> (<code>½(1.99+9.90) = 5.95</code> và <code>½(2.01+12.48) = 7.25</code>) mà không kiểm tra điện tích của từng dạng!</li>' +
          '<li><b>Phương án B (SAI):</b> Tính đúng bộ ba <code>pI</code> nhưng nhầm ngược dấu điện cực trong bình điện di! Ở <code>pH = 6.00 &gt; pI(Asp) = 2.95</code>, <code>Asp</code> mất proton mang điện tích âm ròng (<code>−1</code>) nên phải bị hút về <b>cực dương (anot)</b> chứ không phải catot.</li>' +
          '<li><b>Phương án C (SAI):</b> Ghép sai cặp <code>pK<sub>a</sub></code> khi tính <code>pI</code> của cả <code>Asp</code> lẫn <code>Arg</code>.</li>' +
          '<li><b>Phương án D (ĐÚNG):</b> Tại <code>pH = 6.00</code>: <code>Asp</code> (<code>pH &gt; pI = 2.95</code>) tồn tại ở dạng anion <code>HAsp⁻</code> di chuyển về cực dương (anot); <code>Ala</code> (<code>pH ≈ pI = 6.02</code>) ở dạng lưỡng cực <code>±0</code> đứng yên tại gốc; <code>Arg</code> (<code>pH &lt; pI = 10.76</code>) tồn tại ở dạng cation <code>H₂Arg⁺</code> di chuyển về cực âm (catot).</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 3 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'org',
        topicId: 412,
        subExam: 4,
        sourceTag: 'Olimpiada Chemiczna & VChO Ngày 2 — Lập Thể Chuyển Vị Baeyer–Villiger',
        promptHtml: 'Cho xeton quang hoạt tinh khiết đối quang <b><i>(S)</i>-3-phenylbutan-2-on</b> (<code>CH₃–CO–C*H(CH₃)(C₆H₅)</code>) phản ứng với axit <i>meta</i>-cloperbenzoic (<code>m-CPBA</code>) trong dung môi <code>CH₂Cl₂</code> ở nhiệt độ phòng. Sản phẩm este chính thu được và quy luật hóa lập thể tại tâm cacbon bất đối <code>C*</code> là:',
        options: [
          { key: 'A', html: '<i>(S)</i>-1-Phenyletyl axetat (<code>CH₃–COO–C*H(CH₃)(C₆H₅)</code>) với sự <b>bảo toàn nguyên vẹn cấu hình tuyệt đối</b> (<i>retention</i>) tại tâm <code>C*</code>.' },
          { key: 'B', html: '<i>(R)</i>-1-Phenyletyl axetat với sự <b>nghịch đảo cấu hình Walden</b> hoàn toàn tại tâm <code>C*</code>.' },
          { key: 'C', html: 'Hỗn hợp biến thể <i>racemic</i> <code>(±)-1-phenyletyl axetat</code> không còn tính quang hoạt do đi qua carbocation phẳng tự do.' },
          { key: 'D', html: 'Metyl <i>(S)</i>-2-phenylpropanoat (<code>CH₃O–CO–C*H(CH₃)(C₆H₅)</code>) do nhóm <code>–CH₃</code> nhỏ gọn dịch chuyển nhanh hơn.' }
        ],
        correctOption: 'A',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích năng lực dịch chuyển <i>migratory aptitude</i> &amp; Trạng thái chuyển tiếp đồng bộ Criegee):</b> Sau khi <code>m-CPBA</code> cộng nucleophin vào nhóm <code>C=O</code> tạo trung gian tứ diện <b>Criegee</b>, liên kết <code>O–O</code> yếu bị phân cắt đồng bộ với bước chuyển vị <code>[1,2]</code> của một nhóm thế sang nguyên tử oxy thiếu hụt electron (cần sắp xếp ở vị trí <i>anti-periplanar</i> so với liên kết <code>O–O</code>):</p>' +
          '<div class="math-block">Năng lực dịch chuyển: &nbsp; <code>–H &gt; bậc 3 &gt; bậc 2 benzylic –CH(CH₃)(C₆H₅) ≫ –C₆H₅ &gt; bậc 1 &gt; –CH₃</code><br/><code>CH₃–CO–C*H(CH₃)Ph + m-CPBA</code> ' + rxn('chuyển vị [1,2] đồng bộ') + ' <code>CH₃–COO–C*H(CH₃)Ph</code> (100% bảo toàn cấu hình!)</div>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (ĐÚNG):</b> Nhóm bậc hai benzylic <code>–CH(CH₃)(C₆H₅)</code> giàu mật độ electron hơn hẳn nhóm <code>–CH₃</code> nên dịch chuyển chọn lọc sang oxy. Vì sự dịch chuyển <code>[1,2]</code> xảy ra đồng bộ qua thùy mặt trước của orbital <code>σ(C*–C=O)</code> mà không tạo carbocation tự do (và thứ tự ưu tiên Cahn–Ingold–Prelog tại <code>C*</code>: <code>–OAc &gt; –Ph &gt; –CH₃ &gt; –H</code> giữ đúng thứ tự thay thế cho <code>–COCH₃</code>: <code>–Ph</code> và <code>–COCH₃</code> đổi ngôi ưu tiên với <code>–OAc &gt; –Ph</code>? Kiểm tra CIP chặt chẽ: ở chất đầu <code>C*</code> gắn <code>1: –C₆H₅ (C gắn C,C,C)</code> và <code>2: –COCH₃ (C gắn O,O,C)</code> — <b>khoan: <code>O</code> có <code>Z = 8 &gt; C (Z = 6)</code></b> nên <code>–COCH₃</code> đã là nhóm ưu tiên số <code>1</code>, còn <code>–C₆H₅</code> là số <code>2</code>, <code>–CH₃</code> là số <code>3</code>, <code>–H</code> là số <code>4</code>! Sang sản phẩm, <code>–OAc</code> gắn trực tiếp nguyên tử <code>O (Z = 8)</code> cũng là nhóm ưu tiên số <code>1</code>, <code>–C₆H₅</code> vẫn là số <code>2</code>, <code>–CH₃</code> số <code>3</code>, <code>–H</code> số <code>4</code>! Do đó bảo toàn không gian đồng nghĩa <b>giữ nguyên ký hiệu cấu hình <i>(S)</i> → <i>(S)</i></b> 100%!).</li>' +
          '<li><b>Phương án B (SAI):</b> Chuyển vị <code>[1,2]</code> thân điện tử không phải thế <code>S<sub>N</sub>2</code> tấn công từ phía sau lên tâm <code>C*</code> nên không xảy ra nghịch đảo Walden.</li>' +
          '<li><b>Phương án C (SAI):</b> Nhóm dịch chuyển không bao giờ tách rời thành carbocation tự do nên không bị racemic hóa (đây là bằng chứng lịch sử kinh điển khẳng định cơ chế đồng bộ của Baeyer–Villiger!).</li>' +
          '<li><b>Phương án D (SAI):</b> Nhóm metyl <code>–CH₃</code> có năng lực dịch chuyển thấp nhất trong tất cả các gốc ankyl do không có khả năng ổn định điện tích dương ở trạng thái chuyển tiếp.</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'analyt',
        topicId: 411,
        subExam: 2,
        sourceTag: 'VChO & IChO — Cột Nhựa Trao Đổi Cation R–SO₃H & Kỹ Thuật Chuẩn Độ EDTA',
        promptHtml: 'Khảo sát các phương pháp phân tích định lượng ion kim loại trong dung dịch bằng <b>cột nhựa trao đổi cation axit mạnh <code>R–SO₃H</code></b> và <b>chuẩn độ tạo phức complexon <code>EDTA</code></b> với chỉ thị kim loại. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Khi cho một thể tích xác định dung dịch chứa hỗn hợp muối <code>Na₂SO₄</code> và <code>MgCl₂</code> đi qua cột nhựa trao đổi cation mạnh dạng axit <code>R–SO₃H</code> (lấy dư) rồi rửa sạch bằng nước cất, tổng số mol ion <code>H⁺</code> trong dịch rửa giải luôn bằng tổng số mol điện tích dương của các cation kim loại ban đầu: <code>n(H⁺) = 2 · n(Na₂SO₄) + 2 · n(MgCl₂)</code>.', isTrue: true },
          { html: 'Trong phép chuẩn độ trực tiếp <code>Mg²⁺</code> bằng <code>EDTA</code> ở <code>pH = 10.0</code> dùng chỉ thị Eriochrome Black T (<code>EBT</code>, tại <code>pH = 10</code> dạng tự do <code>HIn²⁻</code> có màu xanh lam còn phức <code>MgIn⁻</code> có màu đỏ rượu vang), để đổi màu sắc nét tại điểm tương đương thì phức <code>MgIn⁻</code> phải kém bền hơn phức <code>[MgY]²⁻</code> ít nhất <code>10²–10⁴</code> lần.', isTrue: true },
          { html: 'Hoàn toàn có thể định lượng nhanh ion nhôm <code>Al³⁺</code> bằng cách chuẩn độ trực tiếp dung dịch muối nhôm ở nhiệt độ phòng tại <code>pH = 10.0</code> với dung dịch <code>EDTA</code> chuẩn và chỉ thị <code>EBT</code> giống hệt quy trình chuẩn độ <code>Mg²⁺</code>.', isTrue: false },
          { html: 'Để xác định riêng hàm lượng <code>Ca²⁺</code> trong mẫu nước cứng chứa đồng thời <code>Ca²⁺</code> và <code>Mg²⁺</code>, người ta nâng <code>pH</code> mẫu lên <code>12.5</code> bằng <code>NaOH</code> để kết tủa hoàn toàn <code>Mg²⁺</code> dưới dạng <code>Mg(OH)₂↓</code> rồi chuẩn độ trực tiếp <code>Ca²⁺</code> bằng <code>EDTA</code> với chỉ thị Murexit.', isTrue: true }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Nguyên lý bảo toàn đương lượng trao đổi ion &amp; Điều kiện động học – nhiệt động chuẩn độ Complexon):</b></p>' +
          '<div class="math-block">Cột trao đổi cation: &nbsp; <code>z R–SO₃H(nhựa) + M<sup>z+</sup>(aq)</code> ' + rxn('dư nhựa') + ' <code>(R–SO₃)<sub>z</sub>M(nhựa) + z H⁺(aq)</code><br/>Phản ứng thế chỉ thị tại điểm cuối: &nbsp; <code>MgIn⁻ (đỏ vang) + HY³⁻</code> ' + rxn('pH = 10') + ' <code>[MgY]²⁻ (không màu) + HIn²⁻ (xanh lam)</code></div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Mỗi ion <code>Na⁺</code> trao đổi giải phóng <code>1 H⁺</code> (<code>1 mol Na₂SO₄</code> có <code>2 mol Na⁺ ⟶ 2 mol H⁺</code>) và mỗi ion <code>Mg²⁺</code> giải phóng <code>2 H⁺</code>, tuân theo nghiêm ngặt định luật bảo toàn điện tích giữa hai pha nhựa – dung dịch.</li>' +
          '<li><b>b) [ĐÚNG]:</b> Chỉ thị kim loại chỉ hoạt động thuận nghịch khi <code>K′<sub>MgIn</sub></code> đủ lớn để tạo màu đỏ vang trước điểm tương đương, nhưng phải nhỏ hơn nhiều so với <code>K′<sub>MgY</sub></code> để giọt <code>EDTA</code> sát điểm tương đương giật hoàn toàn <code>Mg²⁺</code> ra khỏi <code>MgIn⁻</code> trả lại màu xanh lam của <code>HIn²⁻</code> tự do.</li>' +
          '<li><b>c) [SAI]:</b> Ba rào cản hóa học cấm tuyệt đối chuẩn độ trực tiếp <code>Al³⁺</code> bằng <code>EDTA / EBT</code> ở nhiệt độ phòng và <code>pH = 10</code>: (1) phức aqua <code>[Al(H₂O)₆]³⁺</code> trao đổi phối tử với <code>EDTA</code> cực kỳ chậm ở nhiệt độ phòng (trơ động học, phải đun sôi!); (2) ở <code>pH = 10</code> nhôm bị thủy phân tạo <code>Al(OH)₃↓</code> / <code>[Al(OH)₄]⁻</code>; (3) <code>Al³⁺</code> tạo phức cực bền không thuận nghịch với <code>EBT</code> gây hiện tượng <b>"khóa chỉ thị"</b> (<i>indicator blocking</i>)! Định lượng <code>Al³⁺</code> bắt buộc phải dùng <b>chuẩn độ ngược</b> (thêm <code>EDTA</code> dư chuẩn ở <code>pH ≈ 4.5</code>, đun sôi hoàn tất tạo phức rồi chuẩn phần <code>EDTA</code> dư bằng dung dịch <code>Zn²⁺</code> chuẩn).</li>' +
          '<li><b>d) [ĐÚNG]:</b> Với <code>K<sub>sp</sub>(Mg(OH)₂) ≈ 1.8 × 10⁻¹¹</code>, tại <code>pH = 12.5</code> (<code>[OH⁻] = 0.0316 M</code>) nồng độ <code>[Mg²⁺]</code> tự do tụt xuống <code>~1.8 × 10⁻⁸ M</code> (kết tủa hết sạch) trong khi <code>Ca(OH)₂</code> vẫn tan ở nồng độ nước khoáng và không dùng <code>EBT</code> (vì không còn <code>Mg²⁺</code>) mà chuyển sang chỉ thị Murexit đặc hiệu cho <code>Ca²⁺</code>.</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'org',
        topicId: 412,
        subExam: 3,
        sourceTag: 'Olimpiada Chemiczna & IChO — Cơ Kim Grignard, Zerewitinoff & Ozon Phân Terpen',
        promptHtml: 'Khảo sát khả năng phản ứng của thuốc thử cơ kim <b>Grignard (<code>CH₃MgI</code>)</b> và phản ứng <b>ozon phân cắt mạch</b> các monoterpen thiên nhiên (<code>C₁₀H₁₆</code>). Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Quá trình điều chế và thực hiện phản ứng của thuốc thử Grignard <code>R–MgX</code> bắt buộc phải dùng dung môi ete khan tuyệt đối (như đietyl ete hoặc <code>THF</code>): các cặp electron không liên kết trên oxy của ete phối trí vào orbital trống của <code>Mg</code> làm bền hóa <code>RMgX</code> trong dung dịch, trong khi chỉ một lượng nhỏ hơi ẩm <code>H₂O</code> cũng phá hủy ngay <code>RMgX</code> thành hiđrocacbon <code>R–H</code>.', isTrue: true },
          { html: 'Một phân tử este <i>metyl benzoat</i> (<code>C₆H₅COOCH₃</code>) không chứa nguyên tử hiđro linh động nên giải phóng <code>0 mol</code> khí <code>CH₄</code> trong phép đo Zerewitinoff, nhưng lại phản ứng cộng – tách nucleophin tiêu thụ tối đa <code>2 mol CH₃MgI</code> để sau khi thủy phân axit thu được ancol bậc ba <code>C₆H₅C(OH)(CH₃)₂</code>.', isTrue: true },
          { html: 'Khi tiến hành ozon phân khử (<code>1. O₃ ; 2. (CH₃)₂S</code>) hoàn toàn <code>1 mol</code> monoterpen hai vòng <i>α-pinene</i> (<code>C₁₀H₁₆</code>, phân tử chỉ chứa duy nhất <code>1</code> liên kết đôi nội vòng ba lần thế <code>–CH=C(CH₃)–</code> nằm trong hệ hai vòng cầu), bộ khung phân tử bị cắt rời thành hai mảnh độc lập gồm <code>1 mol</code> xeton <code>C₉</code> và <code>1 mol</code> fomanđehit <code>HCHO</code>.', isTrue: false },
          { html: 'Khi thay bước xử lý khử bằng tác nhân <b>ozon phân oxi hóa</b> (<code>1. O₃ ; 2. H₂O₂</code>) đối với một anken ba lần thế <code>R₁CH=C(R₂)R₃</code>, mảnh anđehit trung gian <code>R₁CHO</code> bị oxi hóa tiếp thành axit cacboxylic <code>R₁COOH</code>, còn mảnh xeton <code>R₂–CO–R₃</code> vẫn giữ nguyên là xeton.', isTrue: true }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Phân biệt phản ứng axit–bazơ Zerewitinoff với cộng nucleophin Grignard &amp; Topo học ozon phân vòng):</b></p>' +
          '<div class="math-block"><code>C₆H₅COOCH₃ + 2 CH₃MgI</code> ' + rxn('1) Et₂O khan ; 2) H₃O⁺') + ' <code>C₆H₅–C(OH)(CH₃)₂ + CH₃OH</code> (<code>0 mol CH₄↑</code>!)<br/>Nối đôi <b>nội vòng</b> (<i>α-pinene</i>): <code>C₁₀H₁₆</code> ' + rxn('1) O₃ ; 2) Me₂S') + ' <code>C₁₀H₁₆O₂</code> (<b><code>1</code> phân tử duy nhất</b> giữ đủ <code>10C</code>!)</div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Liên kết <code>C<sup>δ−</sup>–Mg<sup>δ+</sup></code> phân cực mạnh biến gốc <code>R<sup>δ−</sup></code> vừa thành nucleophin vừa thành bazơ Brønsted cực mạnh (<code>pK<sub>a</sub>(CH₄) ≈ 50</code>); phối tử bazơ Lewis như <code>Et₂O / THF</code> solvát hóa tứ diện tâm <code>Mg</code> giúp hòa tan cơ kim mà không có proton axit để phá hủy nó.</li>' +
          '<li><b>b) [ĐÚNG]:</b> <code>C₆H₅COOCH₃</code> chỉ có các liên kết <code>C–H</code> thơm và metyl không linh động nên không sinh khí <code>CH₄</code>; thay vào đó phân tử <code>CH₃MgI</code> thứ nhất cộng–tách đẩy <code>CH₃OMgI</code> tạo axetophenon <code>C₆H₅COCH₃</code> (phản ứng nhanh hơn cả este đầu!), rồi phân tử <code>CH₃MgI</code> thứ hai cộng tiếp tạo muối ankoxit của <i>2-phenylpropan-2-ol</i>.</li>' +
          '<li><b>c) [SAI]:</b> Đây là nguyên lý topo cốt lõi khi biện luận cấu trúc terpen bằng ozon phân! Vì nối đôi duy nhất của <i>α-pinene</i> nằm <b>nội vòng</b> (<i>endocyclic</i>), việc cắt nối đôi chỉ mở một vòng để tạo thành <b>một phân tử keto-anđehit duy nhất giữ nguyên vẹn cả <code>10</code> nguyên tử cacbon</b> (<i>pinonaldehyde</i> <code>C₁₀H₁₆O₂</code>), hoàn toàn không sinh <code>HCHO</code>! (Chỉ có đồng phân <i>β-pinene</i> mang nối đôi ngoại vòng <code>&gt;C=CH₂</code> mới tách thành <i>nopinone</i> <code>C₉H₁₄O + HCHO</code>!).</li>' +
          '<li><b>d) [ĐÚNG]:</b> Dưới tác dụng của <code>H₂O₂</code>, ozonit phân hủy kèm oxi hóa liên kết <code>C–H</code> của nhóm fomal/anđehit thành <code>–COOH</code>, trong khi xeton không có liên kết <code>C–H</code> gắn trên cacbonyl nên bền với <code>H₂O₂</code> loãng.</li>' +
          '</ul>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 6 */
      {
        type: 'short',
        points: 1.0,
        domain: 'analyt',
        topicId: 411,
        subExam: 3,
        sourceTag: 'VChO Ngày 2 & IChO — Phối Hợp Cột Trao Đổi Cation R–SO₃H Và Chuẩn Độ EDTA',
        unit: 'M',
        acceptedAnswers: ['0.06', '0.060', '0.0600', '0,06', '0,060'],
        tolerance: { value: 0.060, relTol: 0.004, absTol: 0.0005 },
        placeholder: 'Nhập nồng độ mol KCl (M)...',
        promptHtml: 'Một dung dịch mẫu <code>X</code> chỉ chứa hai muối tan là <code>KCl</code> và <code>MgCl₂</code>. Lấy chính xác <code>50.00 mL</code> dung dịch <code>X</code> cho chảy chậm qua cột sắc ký nhồi dư nhựa trao đổi cation axit mạnh <code>R–SO₃H</code> rồi rửa sạch cột bằng nước cất; toàn bộ lượng axit trong nước rửa giải được trung hòa vừa đủ bởi <code>35.00 mL</code> dung dịch <code>NaOH 0.200 M</code>. Mặt khác, lấy <code>50.00 mL</code> dung dịch <code>X</code> khác đem chuẩn độ trực tiếp ở đệm <code>pH = 10.0</code> với chỉ thị <code>EBT</code> thì tiêu tốn vừa hết <code>20.00 mL</code> dung dịch <code>EDTA 0.100 M</code>. Tính nồng độ mol <code>C<sub>M</sub></code> của muối <code>KCl</code> trong dung dịch <code>X</code> ban đầu (theo đơn vị <code>M</code>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Tính riêng lượng <code>MgCl₂</code> trong <code>50.00 mL</code> mẫu từ phép chuẩn độ <code>EDTA</code>:</b> Ion kim loại kiềm <code>K⁺</code> hầu như không tạo phức với <code>EDTA</code> ở <code>pH = 10.0</code>, chỉ có <code>Mg²⁺</code> phản ứng hợp thức <code>1 : 1</code> với <code>EDTA</code>:</p>' +
          '<div class="math-block"><code>n(MgCl₂) = n(Mg²⁺) = V<sub>EDTA</sub> · C<sub>EDTA</sub> = 20.00 mL × 0.100 mmol/mL = 2.00 mmol</code></div>' +
          '<p><b>Bước 2: Thiết lập phương trình bảo toàn điện tích trao đổi trên cột cationit <code>R–SO₃H</code>:</b> Khi đi qua cột nhựa <code>R–SO₃H</code> dư, mỗi <code>K⁺</code> đổi chỗ <code>1 H⁺</code> còn mỗi <code>Mg²⁺</code> đổi chỗ <b><code>2 H⁺</code></b> xuống nước rửa giải:</p>' +
          '<div class="math-block"><code>n(H⁺)<sub>tổng</sub> = n(NaOH) = 35.00 mL × 0.200 mmol/mL = 7.00 mmol</code><br/><code>1 · n(KCl) + 2 · n(MgCl₂) = n(H⁺)<sub>tổng</sub></code></div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số tìm <code>C<sub>M</sub>(KCl)</code> trong <code>50.00 mL</code> mẫu:</b></p>' +
          '<div class="math-block"><code>n(KCl) = 7.00 − 2 × 2.00 = 3.00 mmol</code> &nbsp;⇒&nbsp; <code>C<sub>M</sub>(KCl)</code> = ' + frac('3.00 mmol', '50.00 mL') + ' = <b>0.060 M</b></div>' +
          '<p><b>Bước 4: Kiểm chứng tổng nồng độ anion <code>Cl⁻</code> &amp; Cảnh báo bẫy:</b> Trong <code>50.00 mL</code> mẫu có <code>3.00 mmol KCl + 2.00 mmol MgCl₂</code> chứa tổng cộng <code>3.00 + 2 × 2.00 = 7.00 mmol Cl⁻</code>; sau khi qua cột toàn bộ cation kim loại bị giữ lại biến dung dịch thành <code>7.00 mmol HCl</code> tinh khiết, trung hòa vừa khít <code>7.00 mmol NaOH</code>! <i>Bẫy chết người:</i> Quên hệ số điện tích <code>2</code> của <code>Mg²⁺</code> trên cột trao đổi ion (lấy sai <code>7.00 − 2.00 = 5.00 mmol ⇒ 0.10 M</code>)!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 7 */
      {
        type: 'short',
        points: 1.0,
        domain: 'org',
        topicId: 412,
        subExam: 3,
        sourceTag: 'Olimpiada Chemiczna & VChO — Ozon Phân Khử Kết Hợp Bẫy Tráng Bạc HCHO (4Ag)',
        unit: 'g',
        acceptedAnswers: ['64.8', '64.80', '64,8', '64,80'],
        tolerance: { value: 64.8, relTol: 0.004, absTol: 0.15 },
        placeholder: 'Nhập tổng khối lượng kết tủa bạc (g)...',
        promptHtml: 'Tiến hành ozon phân khử hoàn toàn (<code>1. O₃ ; 2. (CH₃)₂S</code>) <code>0.0750 mol</code> hiđrocacbon không no mạch hở <i>2,6-đimetylocta-2,7-đien</i> có công thức cấu tạo <code>(CH₃)₂C=CH–CH₂–CH₂–CH(CH₃)–CH=CH₂</code> (<code>C₁₀H₁₈</code>). Toàn bộ hỗn hợp sản phẩm hữu cơ thu được đem đun nóng nhẹ với lượng dư dung dịch thuốc thử Tollens <code>[Ag(NH₃)₂]OH</code> đến khi phản ứng tráng bạc xảy ra hoàn toàn. Cho <code>Ag = 108.0</code>. Tính khối lượng bạc kim loại <code>Ag↓</code> kết tủa thu được (theo đơn vị <code>g</code>, làm tròn đến 1 chữ số thập phân).',
        explanationHtml:
          '<p><b>Bước 1: Xác định đầy đủ ba mảnh cacbonyl sinh ra khi cắt đứt cả <code>2</code> liên kết đôi <code>C=C</code>:</b> Cắt liên kết đôi thứ nhất ở <code>C2=C3</code> và liên kết đôi đầu mạch vinyl ở <code>C7=C8</code> của <code>(CH₃)₂C=CH–CH₂–CH₂–CH(CH₃)–CH=CH₂</code>:</p>' +
          '<div class="math-block"><code>1 mol C₁₀H₁₈</code> ' + rxn('1) O₃ ; 2) (CH₃)₂S') + ' <code>1 mol (CH₃)₂C=O</code> (axeton) + <code>1 mol OHC–CH₂–CH₂–CH(CH₃)–CHO</code> (<i>2-metylpentanđial</i>) + <code>1 mol HCHO</code></div>' +
          '<p>(Kiểm tra bảo toàn cacbon: <code>3C + 6C + 1C = 10C</code>; bảo toàn hiđro: <code>6H + 10H + 2H = 18H</code> — khớp tuyệt đối 100%!).</p>' +
          '<p><b>Bước 2: Đếm chính xác hệ số bạc kết tủa của từng sản phẩm với thuốc thử Tollens dư:</b></p>' +
          '<div class="math-block">• Axeton <code>(CH₃)₂C=O</code> (xeton): &nbsp; không tráng bạc (<code>0 mol Ag</code>)<br/>• Đianđehit <code>OHC–CH₂–CH₂–CH(CH₃)–CHO</code> (mang <b><code>2</code> nhóm <code>–CHO</code></b>): &nbsp; <code>1</code> phân tử sinh <b><code>4 Ag↓</code></b><br/>• Fomanđehit <code>HCHO</code> (oxi hóa đến tận <code>(NH₄)₂CO₃</code>): &nbsp; <code>1</code> phân tử sinh <b><code>4 Ag↓</code></b><br/>⇒&nbsp; Tổng cộng cứ <code>1 mol</code> đien ban đầu sinh ra <code>0 + 4 + 4 = 8 mol Ag↓</code>!</div>' +
          '<p><b>Bước 3: Thay số tính tổng số mol và khối lượng bạc kết tủa từ <code>0.0750 mol</code> đien:</b></p>' +
          '<div class="math-block"><code>n(Ag↓) = 8 × 0.0750 = 0.600 mol</code> &nbsp;⇒&nbsp; <code>m(Ag↓) = 0.600 mol × 108.0 g/mol</code> = <b>64.8 g</b></div>' +
          '<p><b>Bước 4: Kiểm chứng bảo toàn electron tráng bạc &amp; Cảnh báo bẫy kép:</b> Mỗi nhóm <code>–CHO</code> thông thường nhường <code>2e</code> (<code>2 nhóm → 4e</code>) và một phân tử <code>HCHO</code> (<code>C⁰ → C⁺⁴</code>) nhường <code>4e</code>, tổng cộng <code>8 mol e</code> mỗi mol đien khử đúng <code>8 mol Ag⁺</code>! <i>Hai bẫy chết người:</i> (1) Quên rằng <code>HCHO</code> cho <code>4 Ag</code> thay vì <code>2 Ag</code> (ra sai <code>48.6 g</code>); (2) Nhìn sót một đầu <code>–CHO</code> của mảnh đianđehit ở giữa!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 8 */
      {
        type: 'short',
        points: 1.0,
        domain: 'org',
        topicId: 412,
        subExam: 4,
        sourceTag: 'IChO & VChO Ngày 2 — Hiệu Suất & Chọn Lọc Baeyer–Villiger Mở Vòng Lacton',
        unit: 'g',
        acceptedAnswers: ['34.58', '34,58', '34.6'],
        tolerance: { value: 34.58, relTol: 0.004, absTol: 0.08 },
        placeholder: 'Nhập khối lượng muối sản phẩm chính (g)...',
        promptHtml: 'Oxi hóa <code>31.50 g</code> <i>2,2-đimetylxiclohexanon</i> (<code>C₈H₁₄O</code>, <code>M = 126.0 g/mol</code>) bằng lượng dư <code>m-CPBA</code> trong <code>CH₂Cl₂</code> với hiệu suất chuyển hóa phản ứng oxi hóa đạt <code>80.0%</code>, thu được hỗn hợp hai ε-lacton vòng 7 cạnh đồng phân (<code>C₈H₁₄O₂</code>), trong đó sản phẩm chính (do cacbon bậc ba <code>–C(CH₃)₂–</code> ưu tiên dịch chuyển hơn cacbon bậc hai <code>–CH₂–</code>) chiếm <code>95.0%</code> tổng số mol lacton tạo thành. Thủy phân hoàn toàn lượng lacton trên bằng dung dịch <code>NaOH</code> dư (hiệu suất mở vòng <code>100%</code>) rồi tách riêng muối khan của <b>sản phẩm chính</b> là <i>natri 6-hiđroxi-6-metylheptanoat</i> (<code>C₈H₁₅O₃Na</code>). Cho <code>C = 12.0, H = 1.0, O = 16.0, Na = 23.0</code>. Tính khối lượng muối <i>natri 6-hiđroxi-6-metylheptanoat</i> thu được (theo đơn vị <code>g</code>, lấy 2 chữ số thập phân).',
        explanationHtml:
          '<p><b>Bước 1: Tính số mol xeton đầu &amp; Số mol ε-lacton sản phẩm chính sau bước Baeyer–Villiger:</b> Số mol <i>2,2-đimetylxiclohexanon</i> ban đầu là <code>n₀ = 31.50 g ÷ 126.0 g/mol = 0.250 mol</code>. Với hiệu suất oxi hóa <code>H = 80.0%</code> và độ chọn lọc vị trí chèn oxy cạnh cacbon bậc ba đạt <code>95.0%</code>:</p>' +
          '<div class="math-block"><code>n(lacton tổng) = 0.250 × 0.800 = 0.200 mol</code> &nbsp;⇒&nbsp; <code>n(lacton chính) = 0.200 × 0.950 = 0.190 mol</code></div>' +
          '<p><b>Bước 2: Thiết lập phản ứng mở vòng ε-lacton bằng <code>NaOH</code> &amp; Tính khối lượng mol muối <code>C₈H₁₅O₃Na</code>:</b> Chèn <code>1 O</code> vào <code>C₈H₁₄O (126.0)</code> tạo lacton <code>C₈H₁₄O₂ (142.0 g/mol)</code>; xà phòng hóa mở vòng lacton cộng trọn phân tử <code>NaOH (40.0 g/mol)</code> mà không tách nước:</p>' +
          '<div class="math-block"><code>C₈H₁₄O₂ (ε-lacton) + NaOH</code> ' + rxn('t°, 100%') + ' <code>(CH₃)₂C(OH)–(CH₂)₄–COONa</code> (<code>C₈H₁₅O₃Na</code>)<br/><code>M(C₈H₁₅O₃Na) = 8×12.0 + 15×1.0 + 3×16.0 + 23.0 = 96.0 + 15.0 + 48.0 + 23.0 = 182.0 g/mol</code></div>' +
          '<p><b>Bước 3: Thay số tính khối lượng muối khan của sản phẩm chính:</b></p>' +
          '<div class="math-block"><code>m(C₈H₁₅O₃Na) = 0.190 mol × 182.0 g/mol</code> = <b>34.58 g</b></div>' +
          '<p><b>Bước 4: Kiểm chứng kiểm toán khối lượng &amp; Cảnh báo bẫy:</b> Thử lại <code>M(muối) = M(xeton 126.0) + M(O 16.0) + M(NaOH 40.0) = 182.0 g/mol</code> và <code>0.250 × 0.800 × 0.950 × 182.0 = 34.58 g</code> (chính xác tuyệt đối không sai một chữ số nào!). <i>Bẫy thường gặp:</i> (1) Trừ nhầm <code>18.0 (H₂O)</code> khi tính phân tử khối muối mở vòng lacton (tính sai <code>M = 164.0</code>); (2) Quên nhân một trong hai thừa số hiệu suất <code>80.0%</code> hoặc độ chọn lọc <code>95.0%</code>!</p>'
      }
    ]
  };

  /* ========================================================================
     PHẦN 3: CHÈN CÂN BẰNG 4 CẤP ĐỘ (5 + 5 + 5 + 5 = 20 ĐỀ) & ĐÁNH SỐ 1 .. 20
     ======================================================================== */
  if (Array.isArray(window.EXAM_SETS_DATA)) {
    const sets = window.EXAM_SETS_DATA;
    const alreadyAdded = sets.some(function (s) {
      return Boolean(s && s._extTag === EXT_MARKER);
    });
    if (!alreadyAdded) {
      let lastLv3 = -1;
      for (let i = 0; i < sets.length; i++) {
        if (sets[i] && sets[i].level === 3) lastLv3 = i;
      }
      if (lastLv3 === -1) {
        sets.push(setL3A, setL3B);
      } else {
        sets.splice(lastLv3 + 1, 0, setL3A, setL3B);
      }

      let lastLv4 = -1;
      for (let j = 0; j < sets.length; j++) {
        if (sets[j] && sets[j].level === 4) lastLv4 = j;
      }
      if (lastLv4 === -1) {
        sets.push(setL4A, setL4B);
      } else {
        sets.splice(lastLv4 + 1, 0, setL4A, setL4B);
      }

      sets.sort(function (a, b) {
        return ((a && a.level) || 0) - ((b && b.level) || 0);
      });

      for (let k = 0; k < sets.length; k++) {
        const seq = k + 1;
        const pad = seq < 10 ? '0' + String(seq) : String(seq);
        sets[k].id = 'chem_exam_' + pad;
        if (typeof sets[k].title === 'string') {
          sets[k].title = sets[k].title.replace(/^Đề Thi Số \d+/, 'Đề Thi Số ' + String(seq));
        }
        if (Array.isArray(sets[k].questions)) {
          for (let qIdx = 0; qIdx < sets[k].questions.length; qIdx++) {
            const qItem = sets[k].questions[qIdx];
            if (qItem && qItem.type === 'short' && !qItem.tolerance && Array.isArray(qItem.acceptedAnswers) && qItem.acceptedAnswers.length > 0) {
              const numVal = Number(String(qItem.acceptedAnswers[0]).replace('−', '-').replace(',', '.'));
              if (!isNaN(numVal)) {
                qItem.tolerance = { value: numVal, relTol: 0, absTol: 0 };
              }
            }
          }
        }
      }
    }
  }
})();
