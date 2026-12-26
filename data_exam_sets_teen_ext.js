/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO v5.0 — TEENAGER & JUNIOR OLYMPIAD EXPANSION
   • 10 Bộ Sinh Bài Tập Biến Số Động Mới (109–112 & 209–214)
   • 4 Bộ Đề Thi Thiếu Niên Mới (2 Đề Cấp 1 + 2 Đề Cấp 2 = 32 Câu Hỏi Olympiad)
   • Chuẩn Hóa Đánh Số Tuần Tự 16 Bộ Đề (chem_exam_01 .. chem_exam_16)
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
     PHẦN 1: 10 BỘ SINH BÀI TẬP BIẾN SỐ ĐỘNG MỚI (109–112 & 209–214)
     ======================================================================== */
  const TEEN_DRILL_GENERATORS = {
    // 109: Phối trộn phân bón hỗn hợp NPK thương phẩm từ DAP, Urê và Kali
    109: function (rng) {
      rng = ensureRng(rng);
      const recipes = [
        { grade: '16–16–8', pN: 16, pP: 16, pK: 8, dapN: 18, dapP: 40, ureaN: 44, kaliK: 50, batches: [250, 500, 750, 1000] },
        { grade: '18–12–10', pN: 18, pP: 12, pK: 10, dapN: 18, dapP: 40, ureaN: 42, kaliK: 50, batches: [200, 400, 600, 800, 1000] },
        { grade: '20–16–8', pN: 20, pP: 16, pK: 8, dapN: 18, dapP: 40, ureaN: 40, kaliK: 50, batches: [250, 500, 750, 1000] },
        { grade: '15–10–15', pN: 15, pP: 10, pK: 15, dapN: 18, dapP: 40, ureaN: 42, kaliK: 50, batches: [200, 400, 600, 800, 1000] }
      ];
      const rc = rng.pick(recipes);
      const mBatch = rng.pick(rc.batches);
      const mNeedN = +(mBatch * rc.pN / 100).toFixed(2);
      const mNeedP = +(mBatch * rc.pP / 100).toFixed(2);
      const mNeedK = +(mBatch * rc.pK / 100).toFixed(2);
      const mDap = +(mNeedP / (rc.dapP / 100)).toFixed(2);
      const mNFromDap = +(mDap * rc.dapN / 100).toFixed(2);
      const mNFromUrea = +(mNeedN - mNFromDap).toFixed(2);
      const mUrea = Math.round(mNFromUrea / (rc.ureaN / 100));
      const mKali = +(mNeedK / (rc.kaliK / 100)).toFixed(2);
      const mFiller = +(mBatch - mDap - mUrea - mKali).toFixed(2);
      const ansStr = String(mUrea);

      return buildDrill({
        title: 'Phối Trộn Mẻ Phân Hỗn Hợp NPK ' + rc.grade + ' Từ Phân DAP, Urê & Kali',
        statementHtml: 'Để sản xuất một mẻ <code>' + mBatch + ' kg</code> phân bón hỗn hợp thương phẩm <b><code>NPK ' + rc.grade + '</code></b> (chứa <code>' + rc.pN + '.0% N</code>, <code>' + rc.pP + '.0% P₂O₅</code> và <code>' + rc.pK + '.0% K₂O</code> theo khối lượng), kỹ sư nông hóa phối trộn ba nguồn nguyên liệu: phân <code>DAP</code> (chứa đồng thời <code>' + rc.dapN + '.0% N</code> và <code>' + rc.dapP + '.0% P₂O₅</code>), phân đạm urê (chứa <code>' + rc.ureaN + '.0% N</code>, không chứa <code>P, K</code>), phân kali (chứa <code>' + rc.kaliK + '.0% K₂O</code>, không chứa <code>N, P</code>) cùng bột phụ gia khoáng trơ. Tính khối lượng phân đạm urê (<code>' + rc.ureaN + '.0% N</code>) cần dùng cho mẻ trộn trên (theo đơn vị <code>kg</code>).',
        unit: 'kg',
        answerPlaceholder: 'Nhập khối lượng phân đạm urê (kg)...',
        acceptedAnswers: [ansStr, mUrea.toFixed(1), mUrea.toFixed(1).replace('.', ',')],
        tolerance: { value: mUrea, relTol: 0.004, absTol: 0.2 },
        answerDisplay: ansStr,
        hints: [
          'Tính khối lượng chất dinh dưỡng mục tiêu trong mẻ <code>' + mBatch + ' kg</code>: <code>m(N) = ' + mNeedN + ' kg</code> và <code>m(P₂O₅) = ' + mNeedP + ' kg</code>.',
          'Vì chỉ có phân <code>DAP</code> cung cấp <code>P₂O₅</code> nên khóa cứng <code>m(DAP) = ' + mNeedP + ' ÷ ' + (rc.dapP / 100).toFixed(2) + ' = ' + mDap + ' kg</code>, kéo theo một lượng đạm đi kèm <code>m(N trong DAP) = ' + mNFromDap + ' kg</code>.',
          'Lấy tổng đạm trừ phần đạm đã có từ <code>DAP</code> rồi chia cho hàm lượng <code>' + rc.ureaN + '.0%</code> của urê: <code>m(urê) = (' + mNeedN + ' − ' + mNFromDap + ') ÷ ' + (rc.ureaN / 100).toFixed(2) + '</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Tính tổng khối lượng dinh dưỡng mục tiêu trong mẻ <code>' + mBatch + ' kg</code>):</b> Theo quy ước quốc tế về nhãn phân bón <code>NPK ' + rc.grade + '</code>, ba chỉ số lần lượt là <code>%m(N)</code>, <code>%m(P₂O₅)</code> và <code>%m(K₂O)</code>. Trong mẻ <code>' + mBatch + ' kg</code> cần có: <code>m(N)<sub>tổng</sub> = ' + mBatch + ' × ' + rc.pN + '% = ' + mNeedN + ' kg</code>; <code>m(P₂O₅)<sub>tổng</sub> = ' + mBatch + ' × ' + rc.pP + '% = ' + mNeedP + ' kg</code>; và <code>m(K₂O)<sub>tổng</sub> = ' + mBatch + ' × ' + rc.pK + '% = ' + mNeedK + ' kg</code>.</p>' +
          '<p><b>Bước 2 (Khóa lượng phân <code>DAP</code> từ bảo toàn dinh dưỡng lân <code>P₂O₅</code>):</b> Do cả đạm urê lẫn phân kali đều không chứa photpho, toàn bộ <code>' + mNeedP + ' kg P₂O₅</code> bắt buộc đến từ phân <code>DAP</code> (<code>' + rc.dapN + '% N, ' + rc.dapP + '% P₂O₅</code>):</p>' +
          '<div class="math-block"><code>m(DAP)</code> = ' + frac(mNeedP + ' kg', rc.dapP + '.0%') + ' = <code>' + mDap + ' kg</code> &nbsp;⇒&nbsp; <code>m(N từ DAP) = ' + mDap + ' × ' + rc.dapN + '.0% = ' + mNFromDap + ' kg</code></div>' +
          '<p><b>Bước 3 (Tính lượng đạm cần bù thêm từ phân urê <code>' + rc.ureaN + '.0% N</code>):</b> Lượng nitơ còn thiếu mà phân đạm urê phải cung cấp bổ sung là <code>m(N từ urê) = m(N)<sub>tổng</sub> − m(N từ DAP)</code>:</p>' +
          '<div class="math-block"><code>m(N từ urê) = ' + mNeedN + ' − ' + mNFromDap + ' = ' + mNFromUrea + ' kg</code> &nbsp;⇒&nbsp; <code>m(urê)</code> = ' + frac(mNFromUrea + ' kg', rc.ureaN + '.0%') + ' = <b>' + ansStr + ' kg</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng bảng cân đối toàn mẻ &amp; Cảnh báo bẫy):</b> Khối lượng phân kali cần phối trộn là <code>' + mNeedK + ' ÷ ' + rc.kaliK + '% = ' + mKali + ' kg</code> và bột phụ gia khoáng trơ là <code>' + mBatch + ' − (' + mDap + ' + ' + ansStr + ' + ' + mKali + ') = ' + mFiller + ' kg &gt; 0</code> (hợp lí thực tế 100%). <i>Bẫy kinh điển:</i> Quên trừ lượng đạm <code>' + mNFromDap + ' kg N</code> đi kèm sẵn trong <code>DAP</code> mà lấy thẳng <code>' + mNeedN + ' ÷ ' + rc.ureaN + '%</code> làm thừa đạm nghiêm trọng!</p>'
      });
    },

    // 110: Dây chuyền 3 công đoạn sản xuất dung dịch H2SO4 98% từ quặng pirit sắt FeS2
    110: function (rng) {
      rng = ensureRng(rng);
      const ores = [
        { mOre: 150, purity: 80, kKmol: 1.0 },
        { mOre: 180, purity: 80, kKmol: 1.2 },
        { mOre: 200, purity: 90, kKmol: 1.5 },
        { mOre: 240, purity: 75, kKmol: 1.5 },
        { mOre: 300, purity: 80, kKmol: 2.0 },
        { mOre: 400, purity: 75, kKmol: 2.5 }
      ];
      const effSets = [
        { h1: 80, h2: 75, h3: 95 },
        { h1: 80, h2: 75, h3: 90 },
        { h1: 75, h2: 80, h3: 90 },
        { h1: 90, h2: 80, h3: 95 },
        { h1: 85, h2: 80, h3: 95 }
      ];
      const ore = rng.pick(ores);
      const ef = rng.pick(effSets);
      const mPure = +(ore.mOre * ore.purity / 100).toFixed(2);
      const nFeS2 = ore.kKmol;
      const hTot = (ef.h1 / 100) * (ef.h2 / 100) * (ef.h3 / 100);
      const nAcid = +(2 * nFeS2 * hTot).toFixed(4);
      const mAcidPure = +(nAcid * 98.0).toFixed(3);
      const mSol = +(200 * nFeS2 * hTot).toFixed(2);
      const ansStr = Number.isInteger(mSol) ? String(mSol) : Number(mSol.toFixed(2)).toString();
      const valNum = Number(ansStr);
      const acc = Array.from(new Set([ansStr, mSol.toFixed(1), mSol.toFixed(2), ansStr.replace('.', ','), mSol.toFixed(1).replace('.', ',')]));

      return buildDrill({
        title: 'Dây Chuyền Ba Công Đoạn Sản Xuất Dung Dịch H₂SO₄ 98% Từ Quặng Pirit',
        statementHtml: 'Từ <code>' + ore.mOre + ' kg</code> quặng pirit sắt chứa <code>' + ore.purity + '.0% FeS₂</code> nguyên chất (<code>Fe = 56.0, S = 32.0 ⇒ M = 120.0 g/mol</code>, phần còn lại là tạp chất trơ không chứa lưu huỳnh), nhà máy hóa chất sản xuất axit sunfuric qua 3 công đoạn nối tiếp (<code>FeS₂ ⟶ 2SO₂ ⟶ 2SO₃ ⟶ 2H₂SO₄</code>) với hiệu suất từng công đoạn lần lượt là <code>H₁ = ' + ef.h1 + '.0%</code>, <code>H₂ = ' + ef.h2 + '.0%</code> và <code>H₃ = ' + ef.h3 + '.0%</code>. Cho <code>H = 1.0, O = 16.0</code>. Tính khối lượng dung dịch <code>H₂SO₄ 98.0%</code> tối đa điều chế được (theo đơn vị <code>kg</code>).',
        unit: 'kg',
        answerPlaceholder: 'Nhập khối lượng dd H₂SO₄ 98% (kg)...',
        acceptedAnswers: acc,
        tolerance: { value: valNum, relTol: 0.004, absTol: 0.25 },
        answerDisplay: ansStr,
        hints: [
          'Tính khối lượng <code>FeS₂</code> nguyên chất: <code>m(FeS₂) = ' + ore.mOre + ' × ' + ore.purity + '% = ' + mPure + ' kg</code>, tương ứng <code>n(FeS₂) = ' + mPure + ' ÷ 120.0 = ' + nFeS2 + ' kmol</code>.',
          'Bảo toàn nguyên tố Lưu huỳnh: <code>1 kmol FeS₂</code> có <code>2 kmol S</code> nên theo lý thuyết tạo tối đa <code>2 kmol H₂SO₄</code>; hiệu suất toàn dây chuyền nối tiếp là <code>H = H₁ · H₂ · H₃ = ' + (hTot * 100).toFixed(2) + '%</code>.',
          'Nhân số kmol <code>H₂SO₄</code> thực tế với <code>98.0 kg/kmol</code> ra khối lượng axit nguyên chất, rồi chia cho <code>0.98</code> để quy ra khối lượng dung dịch <code>98.0%</code> (chú ý <code>98.0 ÷ 0.98 = 100</code> triệt tiêu rất gọn!).'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Tách độ tinh khiết quặng &amp; Quy đổi số kmol <code>FeS₂</code> nguyên chất):</b> Khối lượng <code>FeS₂</code> tinh khiết trong <code>' + ore.mOre + ' kg</code> quặng là <code>m(FeS₂) = ' + ore.mOre + ' × ' + ore.purity + '.0% = ' + mPure + ' kg</code>. Với <code>M(FeS₂) = 56.0 + 2 × 32.0 = 120.0 kg/kmol</code>, ta có <code>n(FeS₂) = ' + mPure + ' ÷ 120.0 = ' + nFeS2 + ' kmol</code>.</p>' +
          '<p><b>Bước 2 (Bảo toàn nguyên tố Lưu huỳnh &amp; Nhân hiệu suất dây chuyền nối tiếp):</b> Mỗi phân tử <code>FeS₂</code> chứa <code>2</code> nguyên tử <code>S</code> chuyển hóa qua 3 công đoạn nối tiếp có hiệu suất tổng cộng <code>H<sub>tổng</sub> = ' + (ef.h1 / 100).toFixed(2) + ' × ' + (ef.h2 / 100).toFixed(2) + ' × ' + (ef.h3 / 100).toFixed(2) + ' = ' + hTot.toFixed(4) + '</code> (<code>' + (hTot * 100).toFixed(2) + '%</code>):</p>' +
          '<div class="math-block"><code>FeS₂</code> ' + rxn('H₁ = ' + ef.h1 + '%') + ' <code>2SO₂</code> ' + rxn('H₂ = ' + ef.h2 + '%') + ' <code>2SO₃</code> ' + rxn('H₃ = ' + ef.h3 + '%') + ' <code>2H₂SO₄</code><br/><code>n(H₂SO₄) = 2 · n(FeS₂) · H<sub>tổng</sub> = 2 × ' + nFeS2 + ' × ' + hTot.toFixed(4) + ' = ' + nAcid + ' kmol</code></div>' +
          '<p><b>Bước 3 (Tính khối lượng dung dịch <code>H₂SO₄ 98.0%</code> thu được):</b> Với <code>M(H₂SO₄) = 2 × 1.0 + 32.0 + 4 × 16.0 = 98.0 kg/kmol</code>, thừa số <code>98.0</code> ở tử số và nồng độ <code>98.0%</code> ở mẫu số triệt tiêu hoàn toàn:</p>' +
          '<div class="math-block"><code>m<sub>dd H₂SO₄ 98%</sub></code> = ' + frac(nAcid + ' × 98.0 kg', '98.0%') + ' = ' + frac(mAcidPure + ' kg', '0.98') + ' = <code>100 × ' + nAcid + '</code> = <b>' + ansStr + ' kg</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng tỉ lệ khối lượng &amp; Cảnh báo bẫy):</b> Kiểm tra nhanh theo sơ đồ hợp thức <code>120 kg FeS₂ ⟶ 200 kg dd H₂SO₄ 98%</code>: <code>(' + mPure + ' ÷ 120) × 200 × ' + hTot.toFixed(4) + ' = ' + ansStr + ' kg</code> (khớp tuyệt đối!). <i>Bẫy cần tránh:</i> Quên hệ số <code>2</code> lưu huỳnh trong <code>FeS₂</code>, hoặc nhân nhầm thay vì chia cho <code>0.98</code> ở bước quy đổi ra khối lượng dung dịch.</p>'
      });
    },

    // 111: Định luật khuếch tán Graham — vị trí vòng khói trắng trong ống thủy tinh
    111: function (rng) {
      rng = ensureRng(rng);
      const gasPairs = [
        { g1: 'NH₃', name1: 'amoniac', mw1: 17.0, g2: 'HCl', name2: 'hiđro clorua', mw2: 36.5, ring: 'NH₄Cl' },
        { g1: 'NH₃', name1: 'amoniac', mw1: 17.0, g2: 'HBr', name2: 'hiđro bromua', mw2: 81.0, ring: 'NH₄Br' },
        { g1: 'NH₃', name1: 'amoniac', mw1: 17.0, g2: 'HNO₃', name2: 'hơi axit nitric khan', mw2: 63.0, ring: 'NH₄NO₃' },
        { g1: 'CH₃NH₂', name1: 'metylamin', mw1: 31.0, g2: 'HCl', name2: 'hiđro clorua', mw2: 36.5, ring: 'CH₃NH₃Cl' },
        { g1: 'CH₃NH₂', name1: 'metylamin', mw1: 31.0, g2: 'HBr', name2: 'hiđro bromua', mw2: 81.0, ring: 'CH₃NH₃Br' }
      ];
      const gp = rng.pick(gasPairs);
      const L = rng.pick([80.0, 90.0, 100.0, 120.0, 150.0]);
      const ratio = Math.pow(gp.mw2 / gp.mw1, 0.5);
      const xA = (L * ratio) / (ratio + 1.0);
      const ansStr = xA.toFixed(1);
      const valNum = Number(ansStr);
      const xB = +(L - valNum).toFixed(1);
      const acc = Array.from(new Set([ansStr, ansStr.replace('.', ','), xA.toFixed(2), xA.toFixed(2).replace('.', ',')]));

      return buildDrill({
        title: 'Định Luật Khuếch Tán Graham: Vị Trí Vành Khói Trắng ' + gp.ring,
        statementHtml: 'Đặt đồng thời hai bấc bông tẩm dung dịch đặc phát hơi khí <b>' + gp.name1 + ' (<code>' + gp.g1 + '</code>, <code>M₁ = ' + gp.mw1.toFixed(1) + ' g/mol</code>)</b> tại đầu trái <code>A</code> và khí <b>' + gp.name2 + ' (<code>' + gp.g2 + '</code>, <code>M₂ = ' + gp.mw2.toFixed(1) + ' g/mol</code>)</b> tại đầu phải <code>B</code> của một ống thủy tinh nằm ngang dài <code>L = ' + L.toFixed(1) + ' cm</code> ở cùng nhiệt độ và áp suất. Hai khí khuếch tán ngược chiều gặp nhau tạo vành khói trắng mịn <code>' + gp.ring + '(r)</code>. Tính khoảng cách <code>x<sub>A</sub></code> từ đầu <code>A</code> (phía <code>' + gp.g1 + '</code>) đến vị trí xuất hiện vòng khói trắng (theo đơn vị <code>cm</code>, làm tròn đến 1 chữ số thập phân).',
        unit: 'cm',
        answerPlaceholder: 'Nhập khoảng cách từ đầu A (cm)...',
        acceptedAnswers: acc,
        tolerance: { value: valNum, relTol: 0.005, absTol: 0.16 },
        answerDisplay: ansStr,
        hints: [
          'Theo Định luật khuếch tán Graham ở cùng nhiệt độ: tỉ số tốc độ khuếch tán tỉ lệ nghịch với căn bậc hai khối lượng mol <code>v₁ ÷ v₂ = √(M₂ ÷ M₁)</code>.',
          'Vì hai bấc bông đặt vào cùng một thời điểm nên tại lúc gặp nhau thời gian khuếch tán bằng nhau: <code>x<sub>A</sub> ÷ x<sub>B</sub> = v₁ ÷ v₂ = √(' + gp.mw2.toFixed(1) + ' ÷ ' + gp.mw1.toFixed(1) + ') = ' + ratio.toFixed(4) + '</code>.',
          'Kết hợp với tổng chiều dài ống <code>x<sub>A</sub> + x<sub>B</sub> = ' + L.toFixed(1) + ' cm</code> suy ra <code>x<sub>A</sub> = ' + L.toFixed(1) + ' × ' + ratio.toFixed(4) + ' ÷ (' + ratio.toFixed(4) + ' + 1)</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Phân tích động học phân tử &amp; Thiết lập tỉ số tốc độ Graham):</b> Ở cùng nhiệt độ tuyệt đối <code>T</code>, động năng tịnh tiến trung bình của hai loại phân tử khí bằng nhau (<code>½M₁v₁² = ½M₂v₂²</code>), nên phân tử nhẹ hơn <code>' + gp.g1 + '</code> (<code>M₁ = ' + gp.mw1.toFixed(1) + ' g/mol</code>) chuyển động nhanh hơn phân tử nặng <code>' + gp.g2 + '</code> (<code>M₂ = ' + gp.mw2.toFixed(1) + ' g/mol</code>):</p>' +
          '<div class="math-block"><code>r</code> = ' + frac('v(' + gp.g1 + ')', 'v(' + gp.g2 + ')') + ' = √' + frac('M(' + gp.g2 + ')', 'M(' + gp.g1 + ')') + ' = √' + frac(gp.mw2.toFixed(1), gp.mw1.toFixed(1)) + ' = <code>' + ratio.toFixed(4) + '</code></div>' +
          '<p><b>Bước 2 (Lập hệ phương trình quãng đường khuếch tán trong cùng thời gian <code>t</code>):</b> Gọi <code>x<sub>A</sub></code> và <code>x<sub>B</sub></code> (<code>cm</code>) lần lượt là quãng đường <code>' + gp.g1 + '</code> và <code>' + gp.g2 + '</code> đi được cho tới điểm gặp nhau tạo khói rắn <code>' + gp.g1 + '(k) + ' + gp.g2 + '(k) ⟶ ' + gp.ring + '(r)</code>:</p>' +
          '<div class="math-block">' + frac('x<sub>A</sub>', 'x<sub>B</sub>') + ' = <code>r = ' + ratio.toFixed(4) + '</code> &nbsp; và &nbsp; <code>x<sub>A</sub> + x<sub>B</sub> = L = ' + L.toFixed(1) + ' cm</code> &nbsp;⇒&nbsp; <code>x<sub>A</sub> = L ·</code> ' + frac('r', 'r + 1') + '</div>' +
          '<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Thay <code>L = ' + L.toFixed(1) + ' cm</code> và <code>r = ' + ratio.toFixed(4) + '</code> vào biểu thức:</p>' +
          '<div class="math-block"><code>x<sub>A</sub> = ' + L.toFixed(1) + ' ×</code> ' + frac(ratio.toFixed(4), (ratio + 1).toFixed(4)) + ' = <code>' + xA.toFixed(2) + ' cm</code> ≈ <b>' + ansStr + ' cm</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng vật lí &amp; Cảnh báo bẫy):</b> Quãng đường khí nặng <code>' + gp.g2 + '</code> đi từ đầu <code>B</code> là <code>x<sub>B</sub> ≈ ' + xB.toFixed(1) + ' cm</code>; vì <code>M₁ &lt; M₂</code> nên vòng khói trắng bắt buộc lệch sang gần đầu <code>B</code> (<code>x<sub>A</sub> = ' + ansStr + ' cm &gt; ½L = ' + (L / 2).toFixed(1) + ' cm</code>). <i>Bẫy kinh điển:</i> Quên lấy căn bậc hai (chia thẳng <code>M₂ ÷ M₁</code>) hoặc viết thuận <code>x<sub>A</sub> ÷ x<sub>B</sub> = √(M₁ ÷ M₂)</code> làm vòng khói lệch sai sang đầu khí nhẹ!</p>'
      });
    },

    // 112: Kiểm định độ tinh khiết bột nở baking soda NaHCO3 lẫn Na2CO3 qua độ giảm khối lượng nung
    112: function (rng) {
      rng = ensureRng(rng);
      const cases = [
        { m0: 20.0, pct: 84 },
        { m0: 20.0, pct: 63 },
        { m0: 40.0, pct: 84 },
        { m0: 21.0, pct: 80 },
        { m0: 21.0, pct: 90 },
        { m0: 28.0, pct: 75 },
        { m0: 35.0, pct: 84 },
        { m0: 42.0, pct: 75 },
        { m0: 42.0, pct: 80 },
        { m0: 42.0, pct: 90 }
      ];
      const cs = rng.pick(cases);
      const mPure = +(cs.m0 * cs.pct / 100).toFixed(3);
      const nPure = +(mPure / 84.0).toFixed(4);
      const nGasPair = +(nPure / 2).toFixed(4);
      const dm = +(nGasPair * 62.0).toFixed(3);
      const m1 = +(cs.m0 - dm).toFixed(3);
      const m1Disp = Number(m1.toFixed(3)).toString();
      const dmDisp = Number(dm.toFixed(3)).toString();
      const ansStr = String(cs.pct);

      return buildDrill({
        title: 'Kiểm Định Độ Tinh Khiết Bột Nở Làm Bánh NaHCO₃ Lẫn Na₂CO₃',
        statementHtml: 'Một mẫu bột nở làm bánh (baking soda) nặng <code>' + cs.m0.toFixed(1) + ' g</code> gồm <code>NaHCO₃</code> (<code>M = 84.0 g/mol</code>) có lẫn tạp chất <code>Na₂CO₃</code> khan (bền nhiệt, không bị phân hủy ở <code>200 °C</code>). Nung mẫu bột ở <code>200 °C</code> đến khối lượng không đổi theo phản ứng <code>2NaHCO₃(r) ⟶ Na₂CO₃(r) + CO₂↑ + H₂O↑</code> thì thu được <code>' + m1Disp + ' g</code> chất rắn khan. Cho <code>Na = 23.0, H = 1.0, C = 12.0, O = 16.0</code>. Tính phần trăm khối lượng <code>NaHCO₃</code> nguyên chất trong mẫu bột nở ban đầu (theo đơn vị <code>%</code>).',
        unit: '%',
        answerPlaceholder: 'Nhập % khối lượng NaHCO₃...',
        acceptedAnswers: [ansStr, cs.pct.toFixed(1), cs.pct.toFixed(1).replace('.', ',')],
        tolerance: { value: cs.pct, relTol: 0.004, absTol: 0.15 },
        answerDisplay: ansStr,
        hints: [
          'Ở <code>200 °C</code>, toàn bộ độ giảm khối lượng chất rắn <code>Δm = ' + cs.m0.toFixed(1) + ' − ' + m1Disp + ' = ' + dmDisp + ' g</code> chính là tổng khối lượng khí <code>CO₂</code> và hơi <code>H₂O</code> thoát ra từ <code>NaHCO₃</code>.',
          'Theo phương trình <code>2NaHCO₃(r) ⟶ Na₂CO₃(r) + CO₂↑ + H₂O↑</code>, cứ <code>2 mol NaHCO₃</code> (<code>168.0 g</code>) nhiệt phân thì chất rắn giảm <code>44.0 + 18.0 = 62.0 g</code>.',
          'Tính <code>n(NaHCO₃) = 2 × (' + dmDisp + ' ÷ 62.0) = ' + Number(nPure.toFixed(4)) + ' mol</code>, nhân với <code>84.0 g/mol</code> rồi chia cho <code>' + cs.m0.toFixed(1) + ' g</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Xác định độ hụt khối lượng chất rắn <code>Δm</code> sau khi nung ở <code>200 °C</code>):</b> Tạp chất <code>Na₂CO₃</code> khan bền nhiệt hoàn toàn tới trên <code>850 °C</code>, nên ở <code>200 °C</code> chỉ có duy nhất <code>NaHCO₃</code> bị nhiệt phân. Độ giảm khối lượng rắn bằng tổng khối lượng hỗn hợp khí và hơi bay đi:</p>' +
          '<div class="math-block"><code>Δm = m<sub>trước</sub> − m<sub>sau</sub> = ' + cs.m0.toFixed(1) + ' − ' + m1Disp + ' = ' + dmDisp + ' g = m(CO₂) + m(H₂O)</code></div>' +
          '<p><b>Bước 2 (Thiết lập phương pháp tăng giảm khối lượng từ phương trình nhiệt phân):</b> Cứ <code>2 mol NaHCO₃</code> (<code>2 × 84.0 = 168.0 g</code>) chuyển thành <code>1 mol Na₂CO₃</code> (<code>106.0 g</code>) sẽ giải phóng <code>1 mol CO₂</code> (<code>44.0 g</code>) và <code>1 mol H₂O</code> (<code>18.0 g</code>), làm khối lượng rắn giảm đúng <code>168.0 − 106.0 = 62.0 g</code> (tức <code>31.0 g</code> cho mỗi mol <code>NaHCO₃</code>):</p>' +
          '<div class="math-block"><code>2NaHCO₃(r)</code> ' + rxn('200 °C') + ' <code>Na₂CO₃(r) + CO₂(k)↑ + H₂O(h)↑</code> &nbsp;⇒&nbsp; <code>n(NaHCO₃) = 2 ·</code> ' + frac('Δm', '62.0') + ' = ' + frac('Δm', '31.0') + '</div>' +
          '<p><b>Bước 3 (Tính khối lượng và phần trăm <code>NaHCO₃</code> nguyên chất):</b> Thay <code>Δm = ' + dmDisp + ' g</code> vào hệ thức trên:</p>' +
          '<div class="math-block"><code>n(NaHCO₃)</code> = ' + frac(dmDisp, '31.0') + ' = <code>' + Number(nPure.toFixed(4)) + ' mol</code> &nbsp;⇒&nbsp; <code>m(NaHCO₃) = ' + Number(nPure.toFixed(4)) + ' × 84.0 = ' + Number(mPure.toFixed(3)) + ' g</code><br/><code>%m(NaHCO₃)</code> = ' + frac(Number(mPure.toFixed(3)), cs.m0.toFixed(1)) + ' × 100% = <b>' + ansStr + '%</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng thành phần rắn sau nung &amp; Cảnh báo bẫy):</b> Khối lượng <code>Na₂CO₃</code> ban đầu là <code>' + Number((cs.m0 - mPure).toFixed(3)) + ' g</code>, cộng thêm <code>' + Number((nGasPair * 106.0).toFixed(3)) + ' g Na₂CO₃</code> mới sinh ra bằng đúng <code>' + m1Disp + ' g</code> rắn khan sau nung! <i>Bẫy kinh điển:</i> Quên trừ hơi nước <code>18.0 g/mol</code> (chia nhầm <code>Δm</code> cho <code>44.0</code> của riêng <code>CO₂</code>) hoặc quên hệ số <code>2</code> trước <code>NaHCO₃</code>!</p>'
      });
    },

    // 209: Tăng giảm khối lượng thanh kim loại nhúng trong dung dịch muối (cả trường hợp tăng và giảm!)
    209: function (rng) {
      rng = ensureRng(rng);
      const systems = [
        { barSym: 'Fe', barName: 'sắt', mwBar: 56.0, salt: 'CuSO₄', prodSym: 'Cu', mwProd: 64.0, ratioSalt: 1, deltaPerSalt: 8.0, verb: 'tăng thêm', eq: '<code>Fe(r) + CuSO₄(dd)</code> ' + rxn('') + ' <code>FeSO₄(dd) + Cu(r)↓</code>' },
        { barSym: 'Zn', barName: 'kẽm', mwBar: 65.0, salt: 'AgNO₃', prodSym: 'Ag', mwProd: 108.0, ratioSalt: 2, deltaPerSalt: 75.5, verb: 'tăng thêm', eq: '<code>Zn(r) + 2AgNO₃(dd)</code> ' + rxn('') + ' <code>Zn(NO₃)₂(dd) + 2Ag(r)↓</code>' },
        { barSym: 'Cd', barName: 'cađimi', mwBar: 112.0, salt: 'CuSO₄', prodSym: 'Cu', mwProd: 64.0, ratioSalt: 1, deltaPerSalt: -48.0, verb: 'giảm đi', eq: '<code>Cd(r) + CuSO₄(dd)</code> ' + rxn('') + ' <code>CdSO₄(dd) + Cu(r)↓</code>' }
      ];
      const sys = rng.pick(systems);
      const vMl = rng.pick([200, 250, 400, 500]);
      const vL = vMl / 1000;
      const cRem = rng.pick([0.15, 0.20, 0.25, 0.30, 0.40]);
      const dC = rng.pick([0.20, 0.30, 0.40, 0.50, 0.60]);
      const c0 = +(cRem + dC).toFixed(2);
      const nInit = +(vL * c0).toFixed(4);
      const nReactSalt = +(vL * dC).toFixed(4);
      const nRem = +(vL * cRem).toFixed(4);
      const mBar0 = rng.pick([40.0, 50.0]);
      const dmRaw = +(nReactSalt * sys.deltaPerSalt).toFixed(3);
      const mBar1 = +(mBar0 + dmRaw).toFixed(3);
      const ansStr = cRem.toFixed(2);

      return buildDrill({
        title: 'Phương Pháp Tăng Giảm Khối Lượng Thanh ' + sys.barSym + ' Trong Dung Dịch ' + sys.salt,
        statementHtml: 'Nhúng một thanh kim loại <b>' + sys.barName + ' (<code>' + sys.barSym + ' = ' + sys.mwBar.toFixed(1) + '</code>)</b> sạch nặng <code>' + mBar0.toFixed(2) + ' g</code> vào <code>' + vMl + ' mL</code> dung dịch <code>' + sys.salt + ' ' + c0.toFixed(2) + ' M</code> (<code>' + sys.prodSym + ' = ' + sys.mwProd.toFixed(1) + '</code>). Sau một thời gian lấy thanh kim loại ra, rửa nhẹ, sấy khô và cân lại thấy nặng <code>' + Number(mBar1.toFixed(3)) + ' g</code> (giả thiết toàn bộ kim loại <code>' + sys.prodSym + '</code> sinh ra bám hết lên thanh <code>' + sys.barSym + '</code> và thể tích dung dịch giữ nguyên <code>' + vMl + ' mL</code>). Tính nồng độ mol <code>C<sub>M</sub></code> của <code>' + sys.salt + '</code> còn lại trong dung dịch sau thí nghiệm (đơn vị <code>M</code>).',
        unit: 'M',
        answerPlaceholder: 'Nhập nồng độ mol còn lại (M)...',
        acceptedAnswers: Array.from(new Set([ansStr, String(cRem), ansStr.replace('.', ','), String(cRem).replace('.', ',')])),
        tolerance: { value: cRem, relTol: 0.005, absTol: 0.005 },
        answerDisplay: ansStr,
        hints: [
          'Tính độ biến thiên khối lượng thực tế của thanh kim loại: <code>Δm<sub>thanh</sub> = ' + Number(mBar1.toFixed(3)) + ' − ' + mBar0.toFixed(2) + ' = ' + (dmRaw > 0 ? '+' : '') + Number(dmRaw.toFixed(3)) + ' g</code> (thanh ' + sys.verb + ' <code>' + Number(Math.abs(dmRaw).toFixed(3)) + ' g</code>).',
          'Theo phương trình đẩy muối, cứ <code>' + sys.ratioSalt + ' mol ' + sys.salt + '</code> phản ứng thì <code>1 mol ' + sys.barSym + ' (' + sys.mwBar.toFixed(1) + ' g)</code> tan ra và <code>' + sys.ratioSalt + ' mol ' + sys.prodSym + ' (' + (sys.ratioSalt * sys.mwProd).toFixed(1) + ' g)</code> bám vào, tức mỗi mol <code>' + sys.salt + '</code> phản ứng làm thanh biến thiên <code>' + (sys.deltaPerSalt > 0 ? '+' : '') + sys.deltaPerSalt.toFixed(1) + ' g</code>.',
          'Tính <code>n(' + sys.salt + ' pư) = Δm<sub>thanh</sub> ÷ (' + sys.deltaPerSalt.toFixed(1) + ') = ' + Number(nReactSalt.toFixed(4)) + ' mol</code>, trừ khỏi số mol ban đầu <code>' + Number(nInit.toFixed(4)) + ' mol</code> rồi chia cho <code>' + vL.toFixed(2) + ' L</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Tính độ biến thiên khối lượng thanh kim loại):</b> Thể tích dung dịch <code>V = ' + vMl + ' mL = ' + vL.toFixed(2) + ' L</code> chứa số mol muối ban đầu <code>n(' + sys.salt + ')<sub>đầu</sub> = ' + vL.toFixed(2) + ' × ' + c0.toFixed(2) + ' = ' + Number(nInit.toFixed(4)) + ' mol</code>. Độ biến thiên khối lượng thanh kim loại là <code>Δm<sub>thanh</sub> = m<sub>sau</sub> − m<sub>đầu</sub> = ' + Number(mBar1.toFixed(3)) + ' − ' + mBar0.toFixed(2) + ' = ' + (dmRaw > 0 ? '+' : '') + Number(dmRaw.toFixed(3)) + ' g</code>.</p>' +
          '<p><b>Bước 2 (Thiết lập hệ số tăng giảm khối lượng <code>ΔM</code> theo <code>1 mol ' + sys.salt + '</code>):</b> Xét phương trình phản ứng thế kim loại trên bề mặt thanh:</p>' +
          '<div class="math-block">' + sys.eq + '<br/><code>ΔM<sub>1 mol ' + sys.salt + '</sub></code> = ' + frac(sys.ratioSalt + ' × ' + sys.mwProd.toFixed(1) + ' − ' + sys.mwBar.toFixed(1), String(sys.ratioSalt)) + ' = <code>' + (sys.deltaPerSalt > 0 ? '+' : '') + sys.deltaPerSalt.toFixed(1) + ' g/mol</code></div>' +
          '<p><b>Bước 3 (Tính số mol muối phản ứng &amp; Nồng độ <code>' + sys.salt + '</code> còn lại):</b> Chia độ biến thiên khối lượng thực tế cho hệ số biến thiên mol rồi suy ra nồng độ dư:</p>' +
          '<div class="math-block"><code>n(' + sys.salt + ')<sub>pư</sub></code> = ' + frac(Number(dmRaw.toFixed(3)), sys.deltaPerSalt.toFixed(1)) + ' = <code>' + Number(nReactSalt.toFixed(4)) + ' mol</code> &nbsp;⇒&nbsp; <code>n(' + sys.salt + ')<sub>dư</sub> = ' + Number(nInit.toFixed(4)) + ' − ' + Number(nReactSalt.toFixed(4)) + ' = ' + Number(nRem.toFixed(4)) + ' mol</code><br/><code>C<sub>M</sub>(' + sys.salt + ' dư)</code> = ' + frac(Number(nRem.toFixed(4)) + ' mol', vL.toFixed(2) + ' L') + ' = <b>' + ansStr + ' M</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng bảo toàn khối lượng thanh &amp; Cảnh báo bẫy):</b> Gọi <code>x = ' + Number((nReactSalt / sys.ratioSalt).toFixed(4)) + ' mol ' + sys.barSym + '</code> tan ra: <code>m<sub>sau</sub> = ' + mBar0.toFixed(2) + ' − ' + sys.mwBar.toFixed(1) + 'x + ' + (sys.ratioSalt * sys.mwProd).toFixed(1) + 'x = ' + Number(mBar1.toFixed(3)) + ' g</code> (khớp tuyệt đối 100%). <i>Bẫy kinh điển:</i> Lấy nhầm cả khối lượng thanh <code>' + mBar0.toFixed(2) + ' g</code> chia cho <code>' + sys.mwBar.toFixed(1) + '</code> (tưởng thanh tan hết!) hoặc quên hệ số tỉ lệ <code>1 : ' + sys.ratioSalt + '</code> khi muối là nitrat bạc!</p>'
      });
    },

    // 210: Quy tắc nồng độ ảo > 100% khi pha chế oleum H2SO4.nSO3 vào dung dịch H2SO4 loãng
    210: function (rng) {
      rng = ensureRng(rng);
      const tuples = [
        { n: 1, c1: 16, c2: 40, mDd: 260, mOl: 89 },
        { n: 1, c1: 8, c2: 40, mDd: 390, mOl: 178 },
        { n: 1, c1: 35, c2: 70, mDd: 204, mOl: 178 },
        { n: 2, c1: 17, c2: 50, mDd: 250, mOl: 129 },
        { n: 2, c1: 20, c2: 50, mDd: 275, mOl: 129 },
        { n: 2, c1: 25, c2: 50, mDd: 330, mOl: 129 },
        { n: 2, c1: 20, c2: 60, mDd: 174, mOl: 129 },
        { n: 3, c1: 25, c2: 50, mDd: 446, mOl: 169 },
        { n: 3, c1: 16, c2: 60, mDd: 215, mOl: 169 },
        { n: 4, c1: 35, c2: 70, mDd: 282, mOl: 209 }
      ];
      const tp = rng.pick(tuples);
      const mwOl = 98 + 80 * tp.n;
      const mAcidPerMolOl = 98 * (tp.n + 1);
      const cVirt = (mAcidPerMolOl / mwOl) * 100;
      const ansStr = String(tp.mOl);
      const mAcidInit = +(tp.mDd * tp.c1 / 100).toFixed(2);
      const nOl = +(tp.mOl / mwOl).toFixed(3);
      const mAcidFromOl = +(nOl * mAcidPerMolOl).toFixed(2);
      const mAcidTot = +(mAcidInit + mAcidFromOl).toFixed(2);
      const mSolTot = tp.mDd + tp.mOl;
      const olFormula = tp.n === 1 ? 'H₂SO₄·SO₃' : 'H₂SO₄·' + tp.n + 'SO₃';

      return buildDrill({
        title: 'Pha Chế Oleum ' + olFormula + ' Theo Quy Tắc Đường Chéo Nồng Độ Ảo',
        statementHtml: 'Trong phòng thí nghiệm có sẵn bình đựng <code>' + tp.mDd + ' g</code> dung dịch <code>H₂SO₄ ' + tp.c1 + '.0%</code> và bình oleum tinh khiết <code>' + olFormula + '</code> (<code>H = 1.0, S = 32.0, O = 16.0 ⇒ M = ' + mwOl + '.0 g/mol</code>). Cần hòa tan chính xác bao nhiêu gam oleum <code>' + olFormula + '</code> vào <code>' + tp.mDd + ' g</code> dung dịch <code>H₂SO₄ ' + tp.c1 + '.0%</code> để thu được dung dịch <code>H₂SO₄</code> mới có nồng độ đúng bằng <code>' + tp.c2 + '.0%</code> (theo đơn vị <code>g</code>)?',
        unit: 'g',
        answerPlaceholder: 'Nhập khối lượng oleum cần dùng (g)...',
        acceptedAnswers: [ansStr, tp.mOl.toFixed(1), tp.mOl.toFixed(1).replace('.', ',')],
        tolerance: { value: tp.mOl, relTol: 0.004, absTol: 0.2 },
        answerDisplay: ansStr,
        hints: [
          'Khi hòa vào nước của dung dịch loãng: <code>' + olFormula + ' + ' + tp.n + 'H₂O ⟶ ' + (tp.n + 1) + 'H₂SO₄</code>, nên cứ <code>' + mwOl + ' g</code> oleum sinh ra <code>' + (tp.n + 1) + ' × 98 = ' + mAcidPerMolOl + ' g H₂SO₄</code>!',
          'Quy đổi oleum thành "dung dịch <code>H₂SO₄</code> nồng độ ảo trên <code>100%</code>": <code>C<sub>ảo</sub>% = (' + mAcidPerMolOl + ' ÷ ' + mwOl + ') × 100% ≈ ' + cVirt.toFixed(2) + '%</code>.',
          'Gọi <code>m (g)</code> là khối lượng oleum cần thêm và lập phương trình bảo toàn chất tan <code>H₂SO₄</code>: <code>' + mAcidInit + ' + m × (' + mAcidPerMolOl + ' ÷ ' + mwOl + ') = (' + tp.mDd + ' + m) × ' + (tp.c2 / 100).toFixed(2) + '</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Phân tích phản ứng hiđrat hóa <code>SO₃</code> &amp; Thiết lập nồng độ ảo của oleum):</b> Khi cho oleum <code>' + olFormula + '</code> (<code>M = 98.0 + ' + tp.n + ' × 80.0 = ' + mwOl + '.0 g/mol</code>) vào dung dịch <code>H₂SO₄</code> loãng, gốc <code>SO₃</code> lấy nước ngay trong dung dịch tạo thêm <code>H₂SO₄</code>: <code>' + olFormula + ' + ' + tp.n + 'H₂O ' + rxn('') + ' ' + (tp.n + 1) + 'H₂SO₄</code>. Như vậy, cứ <code>1 mol</code> (<code>' + mwOl + '.0 g</code>) oleum đóng góp tới <code>' + (tp.n + 1) + ' × 98.0 = ' + mAcidPerMolOl + '.0 g H₂SO₄</code> (ứng với nồng độ phần trăm ảo <code>C<sub>ảo</sub> = ' + mAcidPerMolOl + '00 ÷ ' + mwOl + ' ≈ ' + cVirt.toFixed(2) + '% &gt; 100%</code>).</p>' +
          '<p><b>Bước 2 (Thiết lập phương trình bảo toàn khối lượng <code>H₂SO₄</code> sau hiđrat hóa):</b> Gọi <code>m (g)</code> là khối lượng oleum cần hòa tan. Tổng khối lượng dung dịch thu được là <code>m<sub>dd sau</sub> = ' + tp.mDd + ' + m (g)</code> (không có khí thoát ra), còn khối lượng <code>H₂SO₄</code> sẵn có ban đầu là <code>' + tp.mDd + ' × ' + tp.c1 + '.0% = ' + mAcidInit + ' g</code>:</p>' +
          '<div class="math-block"><code>' + mAcidInit + ' + m ·</code> ' + frac(String(mAcidPerMolOl), String(mwOl)) + ' = <code>(' + tp.mDd + ' + m) ·</code> ' + frac(String(tp.c2), '100') + '</div>' +
          '<p><b>Bước 3 (Biến đổi rút ẩn <code>m</code> &amp; Thay số chính xác):</b> Chuyển các hạng tử chứa <code>m</code> sang vế trái (quy đồng mẫu số không làm tròn trung gian):</p>' +
          '<div class="math-block"><code>m ·</code> ' + frac(String(100 * mAcidPerMolOl - tp.c2 * mwOl), String(100 * mwOl)) + ' = <code>' + tp.mDd + ' ·</code> ' + frac(String(tp.c2 - tp.c1), '100') + ' &nbsp;⇒&nbsp; <code>m</code> = ' + frac(tp.mDd + ' × ' + (tp.c2 - tp.c1) + ' × ' + mwOl, String(100 * mAcidPerMolOl - tp.c2 * mwOl)) + ' = <b>' + ansStr + ' g</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng tỉ số khối lượng cuối &amp; Cảnh báo bẫy):</b> Với <code>m = ' + ansStr + ' g</code> (<code>' + nOl + ' mol</code> oleum), lượng <code>H₂SO₄</code> sinh thêm là <code>' + mAcidFromOl + ' g</code>; tổng <code>m(H₂SO₄) = ' + mAcidInit + ' + ' + mAcidFromOl + ' = ' + mAcidTot + ' g</code> trên tổng khối lượng dung dịch <code>' + tp.mDd + ' + ' + ansStr + ' = ' + mSolTot + ' g</code>, cho nồng độ <code>(' + mAcidTot + ' ÷ ' + mSolTot + ') × 100% = ' + tp.c2 + '.0%</code> (khớp 100%!). <i>Bẫy kinh điển:</i> Coi oleum chỉ có nồng độ <code>100%</code> như <code>H₂SO₄</code> khan nguyên chất mà quên lượng nước trong dung dịch bị kéo vào tạo thêm <code>H₂SO₄</code>!</p>'
      });
    },

    // 211: Bảo toàn liên kết pi & bảo toàn khối lượng khí hiđrocacbon qua xúc tác Ni, t°
    211: function (rng) {
      rng = ensureRng(rng);
      const alkynes = [
        { f: 'C₂H₂', name: 'axetilen', mw: 26.0 },
        { f: 'C₃H₄', name: 'propin', mw: 40.0 }
      ];
      const alkenes = [
        { f: 'C₂H₄', name: 'etilen', mw: 28.0 },
        { f: 'C₃H₆', name: 'propilen', mw: 42.0 }
      ];
      const ky = rng.pick(alkynes);
      const ke = rng.pick(alkenes);
      const nAlkyne = rng.pick([0.10, 0.15]);
      const nAlkene = rng.pick([0.15, 0.20]);
      const nY = rng.pick([0.50, 0.80]);
      const nH2React = rng.pick([0.15, 0.20, 0.25, 0.30]);
      const nX = +(nY + nH2React).toFixed(2);
      const nH2Init = +(nX - nAlkyne - nAlkene).toFixed(2);
      const mX = +(nAlkyne * ky.mw + nAlkene * ke.mw + nH2Init * 2.0).toFixed(2);
      const mwY = +(mX / nY).toFixed(3);
      const dYH2 = +(mwY / 2.0).toFixed(4);
      const dDisp = Number(dYH2.toFixed(4)).toString();
      const nPi0 = +(2 * nAlkyne + nAlkene).toFixed(2);
      const nBr2 = +(nPi0 - nH2React).toFixed(2);
      const ansStr = nBr2.toFixed(2);

      return buildDrill({
        title: 'Bảo Toàn Liên Kết π & Khối Lượng Hỗn Hợp (' + ky.f + ', ' + ke.f + ', H₂) Qua Xúc Tác Ni',
        statementHtml: 'Nung nóng hỗn hợp khí <code>X</code> gồm <code>' + nAlkyne.toFixed(2) + ' mol</code> ' + ky.name + ' (<code>' + ky.f + '</code>, <code>M = ' + ky.mw.toFixed(1) + '</code>), <code>' + nAlkene.toFixed(2) + ' mol</code> ' + ke.name + ' (<code>' + ke.f + '</code>, <code>M = ' + ke.mw.toFixed(1) + '</code>) và <code>' + nH2Init.toFixed(2) + ' mol H₂</code> (<code>M = 2.0</code>) trong bình kín có bột <code>Ni</code> xúc tác một thời gian, thu được hỗn hợp khí <code>Y</code> có tỉ khối đối với <code>H₂</code> bằng <code>' + dDisp + '</code>. Dẫn toàn bộ hỗn hợp <code>Y</code> sục chậm qua bình đựng dung dịch <code>Br₂</code> dư (các phản ứng cộng brom xảy ra hoàn toàn). Tính số mol <code>Br₂</code> tối đa đã tham gia phản ứng (theo đơn vị <code>mol</code>).',
        unit: 'mol',
        answerPlaceholder: 'Nhập số mol Br₂ phản ứng (mol)...',
        acceptedAnswers: Array.from(new Set([ansStr, String(nBr2), ansStr.replace('.', ','), String(nBr2).replace('.', ',')])),
        tolerance: { value: nBr2, relTol: 0.004, absTol: 0.004 },
        answerDisplay: ansStr,
        hints: [
          'Áp dụng Định luật Bảo toàn Khối lượng cho hệ khí kín trước và sau xúc tác <code>Ni</code>: <code>m<sub>Y</sub> = m<sub>X</sub> = ' + nAlkyne.toFixed(2) + '×' + ky.mw.toFixed(0) + ' + ' + nAlkene.toFixed(2) + '×' + ke.mw.toFixed(0) + ' + ' + nH2Init.toFixed(2) + '×2 = ' + mX.toFixed(2) + ' g</code>.',
          'Từ <code>M̄<sub>Y</sub> = 2 × ' + dDisp + ' = ' + Number(mwY.toFixed(3)) + ' g/mol</code> suy ra <code>n<sub>Y</sub> = m<sub>Y</sub> ÷ M̄<sub>Y</sub> = ' + nY.toFixed(2) + ' mol</code>; độ giảm số mol khí chính là số mol <code>H₂</code> đã cộng vào liên kết <code>π</code>: <code>n(H₂ pư) = n<sub>X</sub> − n<sub>Y</sub> = ' + nH2React.toFixed(2) + ' mol</code>!',
          'Bảo toàn số mol liên kết <code>π</code> mạch cacbon: <code>n<sub>π(đầu)</sub> = 2·n(' + ky.f + ') + 1·n(' + ke.f + ') = n(H₂ pư) + n(Br₂ pư)</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Bảo toàn khối lượng hệ khí &amp; Tìm tổng số mol hỗn hợp <code>Y</code>):</b> Tổng số mol hỗn hợp đầu là <code>n<sub>X</sub> = ' + nAlkyne.toFixed(2) + ' + ' + nAlkene.toFixed(2) + ' + ' + nH2Init.toFixed(2) + ' = ' + nX.toFixed(2) + ' mol</code>. Vì không có chất rắn hay lỏng tách ra trên xúc tác <code>Ni</code>, khối lượng khí bảo toàn tuyệt đối:</p>' +
          '<div class="math-block"><code>m<sub>Y</sub> = m<sub>X</sub> = ' + nAlkyne.toFixed(2) + '×' + ky.mw.toFixed(1) + ' + ' + nAlkene.toFixed(2) + '×' + ke.mw.toFixed(1) + ' + ' + nH2Init.toFixed(2) + '×2.0 = ' + mX.toFixed(2) + ' g</code><br/><code>M̄<sub>Y</sub> = 2.0 × ' + dDisp + ' = ' + Number(mwY.toFixed(3)) + ' g/mol</code> &nbsp;⇒&nbsp; <code>n<sub>Y</sub></code> = ' + frac(mX.toFixed(2), Number(mwY.toFixed(3))) + ' = <code>' + nY.toFixed(2) + ' mol</code></div>' +
          '<p><b>Bước 2 (Tính số mol <code>H₂</code> đã phản ứng từ độ giảm số mol khí):</b> Trong mọi phản ứng cộng <code>H₂</code> vào nối đôi hoặc nối ba (<code>−CH=CH− + H₂ ⟶ −CH₂−CH₂−</code>), cứ <code>1 mol H₂</code> cộng hợp làm tổng số mol khí của hệ giảm đi đúng <code>1 mol</code>:</p>' +
          '<div class="math-block"><code>n(H₂ phản ứng) = n<sub>X</sub> − n<sub>Y</sub> = ' + nX.toFixed(2) + ' − ' + nY.toFixed(2) + ' = ' + nH2React.toFixed(2) + ' mol</code></div>' +
          '<p><b>Bước 3 (Áp dụng Định luật Bảo toàn Liên kết <code>π</code>):</b> Mỗi phân tử ankin <code>' + ky.f + '</code> có <code>2</code> liên kết <code>π</code>, mỗi phân tử anken <code>' + ke.f + '</code> có <code>1</code> liên kết <code>π</code>. Toàn bộ liên kết <code>π</code> ban đầu lần lượt bị bão hòa bởi <code>H₂</code> (trên xúc tác <code>Ni</code>) và bởi <code>Br₂</code> dư (trong bình dung dịch):</p>' +
          '<div class="math-block"><code>n<sub>π(ban đầu)</sub> = 2 × ' + nAlkyne.toFixed(2) + ' + 1 × ' + nAlkene.toFixed(2) + ' = ' + nPi0.toFixed(2) + ' mol = n(H₂ pư) + n(Br₂ pư)</code><br/><code>n(Br₂ phản ứng) = ' + nPi0.toFixed(2) + ' − ' + nH2React.toFixed(2) + '</code> = <b>' + ansStr + ' mol</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng điều kiện giới hạn &amp; Cảnh báo bẫy):</b> Kiểm tra <code>n(H₂ pư) = ' + nH2React.toFixed(2) + ' mol &lt; n(H₂ đầu) = ' + nH2Init.toFixed(2) + ' mol</code> và <code>n(H₂ pư) &lt; n<sub>π(đầu)</sub> = ' + nPi0.toFixed(2) + ' mol</code> (phản ứng không hoàn toàn đặc trưng của xúc tác <code>Ni</code> khi dừng sớm, không cần chia trường hợp thành phần từng chất trong <code>Y</code>!). <i>Bẫy kinh điển:</i> Đếm thiếu hệ số <code>2</code> liên kết <code>π</code> của ankin <code>' + ky.f + '</code> hoặc nhầm <code>H₂</code> dư trong <code>Y</code> cũng phản ứng được với nước brom ở nhiệt độ phòng!</p>'
      });
    },

    // 212: Bẫy nước đi kèm khi cho dung dịch rượu etylic D° tác dụng với kim loại Na dư
    212: function (rng) {
      rng = ensureRng(rng);
      const presets = [
        { vDd: 50, deg: 46 },
        { vDd: 100, deg: 46 },
        { vDd: 150, deg: 46 },
        { vDd: 200, deg: 46 },
        { vDd: 90, deg: 23 },
        { vDd: 90, deg: 46 },
        { vDd: 90, deg: 69 },
        { vDd: 90, deg: 92 },
        { vDd: 180, deg: 23 },
        { vDd: 180, deg: 69 }
      ];
      const ps = rng.pick(presets);
      const vEt = +(ps.vDd * ps.deg / 100).toFixed(2);
      const vW = +(ps.vDd - vEt).toFixed(2);
      const mEt = +(vEt * 0.80).toFixed(2);
      const mW = +(vW * 1.00).toFixed(2);
      const nEt = +(mEt / 46.0).toFixed(3);
      const nW = +(mW / 18.0).toFixed(3);
      const nH2 = +((nEt + nW) / 2).toFixed(4);
      const ansStr = Number(nH2.toFixed(4)).toString();
      const valNum = Number(ansStr);
      const acc = Array.from(new Set([ansStr, nH2.toFixed(2), nH2.toFixed(3), ansStr.replace('.', ','), nH2.toFixed(2).replace('.', ',')]));

      return buildDrill({
        title: 'Độ Rượu ' + ps.deg + '° & Bẫy Nước Đi Kèm Khi Tác Dụng Với Natri Dư',
        statementHtml: 'Cho <code>' + ps.vDd + '.0 mL</code> dung dịch rượu etylic <code>' + ps.deg + '°</code> (biết khối lượng riêng của <code>C₂H₅OH</code> nguyên chất là <code>D<sub>r</sub> = 0.80 g/mL</code>, của nước là <code>D<sub>n</sub> = 1.00 g/mL</code>, bỏ qua độ co thể tích khi pha trộn; <code>C = 12.0, H = 1.0, O = 16.0</code>) tác dụng hoàn toàn với lượng dư kim loại <code>Na</code>. Tính tổng số mol khí <code>H₂</code> thoát ra sau khi các phản ứng kết thúc (theo đơn vị <code>mol</code>).',
        unit: 'mol',
        answerPlaceholder: 'Nhập tổng số mol khí H₂ (mol)...',
        acceptedAnswers: acc,
        tolerance: { value: valNum, relTol: 0.004, absTol: 0.005 },
        answerDisplay: ansStr,
        hints: [
          'Theo định nghĩa độ rượu: trong <code>' + ps.vDd + '.0 mL</code> rượu <code>' + ps.deg + '°</code> có <code>V(C₂H₅OH) = ' + ps.vDd + '.0 × (' + ps.deg + ' ÷ 100) = ' + Number(vEt) + ' mL</code> và <b>phần còn lại là nước</b> <code>V(H₂O) = ' + ps.vDd + '.0 − ' + Number(vEt) + ' = ' + Number(vW) + ' mL</code>!',
          'Nhân mỗi thể tích với khối lượng riêng riêng biệt của nó: <code>m(C₂H₅OH) = ' + Number(vEt) + ' × 0.80 = ' + Number(mEt) + ' g</code> (<code>' + Number(nEt) + ' mol</code>) và <code>m(H₂O) = ' + Number(vW) + ' × 1.00 = ' + Number(mW) + ' g</code> (<code>' + Number(nW) + ' mol</code>).',
          'Cả <code>C₂H₅OH</code> và <code>H₂O</code> đều có <code>1</code> hiđro linh động trong nhóm <code>–OH</code> tác dụng với <code>Na</code> dư, nên <code>n(H₂) = ½ · [n(C₂H₅OH) + n(H₂O)]</code>.'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Tách thể tích &amp; Khối lượng của <code>C₂H₅OH</code> nguyên chất và <code>H₂O</code> từ độ rượu):</b> Độ rượu <code>Đ<sub>r</sub> = ' + ps.deg + '°</code> là số <code>mL</code> rượu etylic nguyên chất có trong <code>100 mL</code> dung dịch rượu – nước. Do đó trong <code>' + ps.vDd + '.0 mL</code> dung dịch có:</p>' +
          '<div class="math-block"><code>V(C₂H₅OH) = ' + ps.vDd + '.0 ×</code> ' + frac(String(ps.deg), '100') + ' = <code>' + Number(vEt) + ' mL</code> &nbsp;⇒&nbsp; <code>m(C₂H₅OH) = ' + Number(vEt) + ' × 0.80 = ' + Number(mEt) + ' g</code><br/><code>V(H₂O) = ' + ps.vDd + '.0 − ' + Number(vEt) + ' = ' + Number(vW) + ' mL</code> &nbsp;⇒&nbsp; <code>m(H₂O) = ' + Number(vW) + ' × 1.00 = ' + Number(mW) + ' g</code></div>' +
          '<p><b>Bước 2 (Quy đổi số mol hai chất chứa nhóm <code>–OH</code> linh động):</b> Với <code>M(C₂H₅OH) = 46.0 g/mol</code> và <code>M(H₂O) = 18.0 g/mol</code>, ta tính được <code>n(C₂H₅OH) = ' + Number(mEt) + ' ÷ 46.0 = ' + Number(nEt) + ' mol</code> và <code>n(H₂O) = ' + Number(mW) + ' ÷ 18.0 = ' + Number(nW) + ' mol</code>.</p>' +
          '<p><b>Bước 3 (Viết hai phương trình thế <code>Na</code> song song &amp; Cộng tổng khí <code>H₂</code>):</b> Kim loại <code>Na</code> dư phản ứng hoàn toàn với <b>cả nước lẫn ancol etylic</b>, mỗi nhóm <code>–OH</code> giải phóng đúng <code>½</code> phân tử <code>H₂</code>:</p>' +
          '<div class="math-block"><code>2H₂O + 2Na</code> ' + rxn('') + ' <code>2NaOH + H₂↑</code> &nbsp;;&nbsp; <code>2C₂H₅OH + 2Na</code> ' + rxn('') + ' <code>2C₂H₅ONa + H₂↑</code><br/><code>n(H₂) =</code> ' + frac('1', '2') + ' <code>· [n(C₂H₅OH) + n(H₂O)] = 0.5 × (' + Number(nEt) + ' + ' + Number(nW) + ')</code> = <b>' + ansStr + ' mol</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng đóng góp của nước &amp; Cảnh báo bẫy):</b> Riêng phần nước đã sinh ra <code>' + Number((nW / 2).toFixed(4)) + ' mol H₂</code>, còn rượu chỉ sinh <code>' + Number((nEt / 2).toFixed(4)) + ' mol H₂</code>! <i>Hai bẫy chết người trong đề thi Chuyên Hóa:</i> (1) Quên mất phản ứng của <code>H₂O</code> trong dung dịch rượu với <code>Na</code>; (2) Nhầm độ rượu <code>' + ps.deg + '°</code> là nồng độ phần trăm theo khối lượng <code>C% = ' + ps.deg + '%</code> hoặc nhân nhầm thể tích nước với <code>0.80 g/mL</code>!</p>'
      });
    },

    // 213: Tinh chế nước muối thô NaCl và bẫy thứ tự bắt buộc nhỏ BaCl2 trước Na2CO3
    213: function (rng) {
      rng = ensureRng(rng);
      const nMg = rng.pick([0.020, 0.025, 0.030, 0.040]);
      const nCa = rng.pick([0.025, 0.030, 0.040, 0.050]);
      const nSO4 = rng.pick([0.020, 0.030, 0.040]);
      const nBaEx = rng.pick([0.010, 0.020]);
      const nBa = +(nSO4 + nBaEx).toFixed(3);
      const mMgOH2 = +(nMg * 58.0).toFixed(2);
      const mBaSO4 = +(nSO4 * 233.0).toFixed(2);
      const mCaCO3 = +(nCa * 100.0).toFixed(2);
      const mBaCO3 = +(nBaEx * 197.0).toFixed(2);
      const mTot = +(mMgOH2 + mBaSO4 + mCaCO3 + mBaCO3).toFixed(2);
      const ansStr = mTot.toFixed(2);

      return buildDrill({
        title: 'Tinh Chế Nước Muối Thô NaCl & Bẫy Kết Tủa BaCO₃ Từ Lượng BaCl₂ Dư',
        statementHtml: 'Một mẫu dung dịch nước muối thô chứa <code>NaCl</code> cùng ba tạp chất hòa tan: <code>' + nMg.toFixed(3) + ' mol MgCl₂</code>, <code>' + nCa.toFixed(3) + ' mol CaCl₂</code> và <code>' + nSO4.toFixed(3) + ' mol Na₂SO₄</code>. Để loại bỏ hoàn toàn các ion tạp chất, người ta thêm lần lượt theo đúng thứ tự: (1) dung dịch <code>NaOH</code> dư; (2) đúng <code>' + nBa.toFixed(3) + ' mol</code> dung dịch <code>BaCl₂</code>; (3) dung dịch <code>Na₂CO₃</code> dư nhẹ, khuấy kỹ rồi lọc thu toàn bộ kết tủa đem rửa sạch và sấy khô ở <code>105 °C</code>. Cho <code>Mg = 24.0, Ca = 40.0, Ba = 137.0, S = 32.0, C = 12.0, O = 16.0, H = 1.0</code>. Tính tổng khối lượng hỗn hợp kết tủa khô lọc ra được (theo đơn vị <code>g</code>).',
        unit: 'g',
        answerPlaceholder: 'Nhập tổng khối lượng kết tủa khô (g)...',
        acceptedAnswers: Array.from(new Set([ansStr, String(mTot), ansStr.replace('.', ','), String(mTot).replace('.', ',')])),
        tolerance: { value: mTot, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hints: [
          'Ở bước (1), <code>NaOH</code> dư kết tủa hoàn toàn <code>Mg²⁺</code> thành <code>' + nMg.toFixed(3) + ' mol Mg(OH)₂↓</code> (<code>M = 58.0 g/mol</code>).',
          'Ở bước (2), <code>' + nBa.toFixed(3) + ' mol Ba²⁺</code> gặp <code>' + nSO4.toFixed(3) + ' mol SO₄²⁻</code> tạo <code>' + nSO4.toFixed(3) + ' mol BaSO₄↓</code> (<code>M = 233.0 g/mol</code>) và để lại trong dung dịch <code>' + nBaEx.toFixed(3) + ' mol Ba²⁺</code> còn dư!',
          'Ở bước (3), <code>Na₂CO₃</code> dư kết tủa đồng thời <b>cả hai cation</b>: <code>' + nCa.toFixed(3) + ' mol CaCO₃↓</code> (<code>M = 100.0</code>) VÀ <code>' + nBaEx.toFixed(3) + ' mol BaCO₃↓</code> (<code>M = 197.0</code>)!'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Phân tích nguyên tắc thứ tự thêm thuốc thử tinh chế muối ăn):</b> Trong công nghệ tinh chế nước muối <code>NaCl</code>, bắt buộc phải cho <code>BaCl₂</code> <b>trước</b> <code>Na₂CO₃</code> để lượng ion độc <code>Ba²⁺</code> lấy dư ở bước tách <code>SO₄²⁻</code> được chính ion <code>CO₃²⁻</code> ở bước kế tiếp dọn sạch hoàn toàn dưới dạng kết tủa <code>BaCO₃↓</code> (sau khi lọc bỏ toàn bộ tủa, chỉ cần thêm <code>HCl</code> vừa đủ vào nước lọc là khử sạch <code>OH⁻, CO₃²⁻</code> dư về <code>NaCl</code> tinh khiết).</p>' +
          '<p><b>Bước 2 (Xác định số mol của cả 4 kết tủa không tan qua 3 giai đoạn):</b></p>' +
          '<div class="math-block"><code>(1) Mg²⁺ + 2OH⁻ ⟶ Mg(OH)₂↓</code> : <code>n = ' + nMg.toFixed(3) + ' mol</code> (<code>M = 58.0 g/mol</code>)<br/><code>(2) Ba²⁺ + SO₄²⁻ ⟶ BaSO₄↓</code> : <code>n = ' + nSO4.toFixed(3) + ' mol</code> (<code>M = 233.0 g/mol</code>; dư <code>' + nBaEx.toFixed(3) + ' mol Ba²⁺</code>)<br/><code>(3) Ca²⁺ + CO₃²⁻ ⟶ CaCO₃↓</code> (<code>' + nCa.toFixed(3) + ' mol</code>, <code>M = 100.0</code>) &amp; <code>Ba²⁺<sub>dư</sub> + CO₃²⁻ ⟶ BaCO₃↓</code> (<code>' + nBaEx.toFixed(3) + ' mol</code>, <code>M = 197.0</code>)</div>' +
          '<p><b>Bước 3 (Cộng tổng khối lượng 4 kết tủa khô):</b> Tính riêng khối lượng từng chất rắn không tan ở <code>105 °C</code>:</p>' +
          '<div class="math-block"><code>m<sub>tủa</sub> = ' + mMgOH2.toFixed(2) + ' (Mg(OH)₂) + ' + mBaSO4.toFixed(2) + ' (BaSO₄) + ' + mCaCO3.toFixed(2) + ' (CaCO₃) + ' + mBaCO3.toFixed(2) + ' (BaCO₃)</code> = <b>' + ansStr + ' g</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng bảo toàn nguyên tố Bari &amp; Cảnh báo bẫy):</b> Tổng số mol Bari nằm trong hai kết tủa là <code>n(BaSO₄) + n(BaCO₃) = ' + nSO4.toFixed(3) + ' + ' + nBaEx.toFixed(3) + ' = ' + nBa.toFixed(3) + ' mol</code> bằng đúng tổng <code>BaCl₂</code> đã rót vào (không còn vết <code>Ba²⁺</code> nào nhiễm lại trong nước muối!). <i>Bẫy kinh điển:</i> Chỉ cộng 3 kết tủa <code>Mg(OH)₂ + BaSO₄ + CaCO₃ = ' + (mTot - mBaCO3).toFixed(2) + ' g</code> mà bỏ sót <code>' + mBaCO3.toFixed(2) + ' g BaCO₃↓</code> từ lượng <code>BaCl₂</code> dư!</p>'
      });
    },

    // 214: Thang ba mốc tỉ số T = n(OH-)/n(H3PO4) khi trung hòa axit photphoric bằng dung dịch NaOH
    214: function (rng) {
      rng = ensureRng(rng);
      const nP = rng.pick([0.12, 0.16, 0.20, 0.24, 0.28, 0.32]);
      const tVal = rng.pick([1.25, 1.50, 1.75, 2.25, 2.50, 2.75, 3.25, 3.50]);
      const nNaOH = +(nP * tVal).toFixed(3);
      const vP_mL = 200;
      const cP = +(nP / 0.20).toFixed(2);
      const vNa_mL = 500;
      const cNa = +(nNaOH / 0.50).toFixed(2);
      const nH2O = tVal > 3.0 ? +(3 * nP).toFixed(3) : nNaOH;
      const mSolid = +(98.0 * nP + 40.0 * nNaOH - 18.0 * nH2O).toFixed(2);
      const ansStr = Number.isInteger(mSolid) ? mSolid.toFixed(1) : Number(mSolid.toFixed(2)).toString();
      const valNum = Number(ansStr);
      const acc = Array.from(new Set([ansStr, mSolid.toFixed(2), ansStr.replace('.', ','), mSolid.toFixed(2).replace('.', ',')]));

      let zoneDesc = '';
      let checkHtml = '';
      if (tVal < 2.0) {
        const n2 = +(nNaOH - nP).toFixed(3);
        const n1 = +(nP - n2).toFixed(3);
        zoneDesc = '1 &lt; T = ' + tVal.toFixed(2) + ' &lt; 2 ⇒ Tạo hỗn hợp hai muối axit <code>NaH₂PO₄</code> (<code>M = 120.0</code>) và <code>Na₂HPO₄</code> (<code>M = 142.0</code>), toàn bộ <code>OH⁻</code> chuyển hết thành <code>H₂O</code> (<code>n(H₂O) = n(NaOH) = ' + nH2O + ' mol</code>)';
        checkHtml = 'Giải hệ 2 muối: <code>n(NaH₂PO₄) = ' + n1 + ' mol</code> và <code>n(Na₂HPO₄) = ' + n2 + ' mol</code> ⇒ <code>' + n1 + '×120.0 + ' + n2 + '×142.0 = ' + mSolid.toFixed(2) + ' g</code>';
      } else if (tVal < 3.0) {
        const n3 = +(nNaOH - 2 * nP).toFixed(3);
        const n2 = +(nP - n3).toFixed(3);
        zoneDesc = '2 &lt; T = ' + tVal.toFixed(2) + ' &lt; 3 ⇒ Tạo hỗn hợp hai muối <code>Na₂HPO₄</code> (<code>M = 142.0</code>) và <code>Na₃PO₄</code> (<code>M = 164.0</code>), toàn bộ <code>OH⁻</code> chuyển hết thành <code>H₂O</code> (<code>n(H₂O) = n(NaOH) = ' + nH2O + ' mol</code>)';
        checkHtml = 'Giải hệ 2 muối: <code>n(Na₂HPO₄) = ' + n2 + ' mol</code> và <code>n(Na₃PO₄) = ' + n3 + ' mol</code> ⇒ <code>' + n2 + '×142.0 + ' + n3 + '×164.0 = ' + mSolid.toFixed(2) + ' g</code>';
      } else {
        const nEx = +(nNaOH - 3 * nP).toFixed(3);
        zoneDesc = 'T = ' + tVal.toFixed(2) + ' &gt; 3 ⇒ Tạo muối trung hòa <code>Na₃PO₄</code> (<code>M = 164.0</code>) và còn <code>NaOH</code> dư! Lúc này <code>H₃PO₄</code> hết cả 3 nấc <code>H⁺</code> nên <code>n(H₂O) = 3·n(H₃PO₄) = ' + nH2O + ' mol</code>';
        checkHtml = 'Cộng trực tiếp rắn khan: <code>' + nP.toFixed(2) + ' mol Na₃PO₄ × 164.0 + ' + nEx + ' mol NaOH dư × 40.0 = ' + mSolid.toFixed(2) + ' g</code>';
      }

      return buildDrill({
        title: 'Thang Ba Nấc Tỉ Số T = n(OH⁻)/n(H₃PO₄) Khi Trung Hòa Axit Photphoric',
        statementHtml: 'Rót từ từ <code>' + vNa_mL + ' mL</code> dung dịch <code>NaOH ' + cNa.toFixed(2) + ' M</code> vào <code>' + vP_mL + ' mL</code> dung dịch <code>H₃PO₄ ' + cP.toFixed(2) + ' M</code> và khuấy đều cho các phản ứng trung hòa xảy ra hoàn toàn. Cô cạn cẩn thận dung dịch sau phản ứng ở nhiệt độ thấp (không làm nhiệt phân muối photphat axit) đến khô kiệt. Cho <code>Na = 23.0, P = 31.0, O = 16.0, H = 1.0</code>. Tính tổng khối lượng chất rắn khan thu được (theo đơn vị <code>g</code>).',
        unit: 'g',
        answerPlaceholder: 'Nhập khối lượng chất rắn khan (g)...',
        acceptedAnswers: acc,
        tolerance: { value: valNum, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hints: [
          'Quy đổi số mol: <code>n(NaOH) = 0.50 × ' + cNa.toFixed(2) + ' = ' + nNaOH + ' mol</code> và <code>n(H₃PO₄) = 0.20 × ' + cP.toFixed(2) + ' = ' + nP.toFixed(2) + ' mol</code>.',
          'Lập tỉ số định vùng <code>T = n(OH⁻) ÷ n(H₃PO₄) = ' + nNaOH + ' ÷ ' + nP.toFixed(2) + ' = ' + tVal.toFixed(2) + '</code> đối chiếu với 3 mốc chuẩn <code>1 — 2 — 3</code>.',
          'Áp dụng Định luật Bảo toàn Khối lượng <code>m<sub>rắn</sub> = m(H₃PO₄) + m(NaOH) − 18.0 · n(H₂O sinh ra)</code> (chú ý nếu <code>T ≤ 3</code> thì <code>n(H₂O) = n(NaOH)</code>, còn nếu <code>T &gt; 3</code> thì <code>n(H₂O) = 3·n(H₃PO₄)</code>!).'
        ],
        solutionHtml:
          '<p><b>Bước 1 (Quy đổi số mol &amp; Định vị trên thang 3 mốc <code>T = 1, 2, 3</code>):</b> Ta có <code>n(NaOH) = 0.500 L × ' + cNa.toFixed(2) + ' M = ' + nNaOH + ' mol</code> (<code>M = 40.0 g/mol</code>) và <code>n(H₃PO₄) = 0.200 L × ' + cP.toFixed(2) + ' M = ' + nP.toFixed(2) + ' mol</code> (<code>M = 98.0 g/mol</code>). Xét tỉ số mol kiềm trên axit ba nấc:</p>' +
          '<div class="math-block"><code>T</code> = ' + frac('n(OH⁻)', 'n(H₃PO₄)') + ' = ' + frac(String(nNaOH), nP.toFixed(2)) + ' = <code>' + tVal.toFixed(2) + '</code> &nbsp;⇒&nbsp; ' + zoneDesc + '</div>' +
          '<p><b>Bước 2 (Thiết lập Định luật Bảo toàn Khối lượng trung hòa <code>H⁺ + OH⁻ ⟶ H₂O</code>):</b> Số mol nước sinh ra từ phản ứng trung hòa luôn bằng giá trị nhỏ hơn giữa tổng <code>n(OH⁻) = ' + nNaOH + ' mol</code> và tổng <code>n(H⁺ axit) = 3·n(H₃PO₄) = ' + (3 * nP).toFixed(2) + ' mol</code>, tức <code>n(H₂O) = ' + nH2O + ' mol</code>:</p>' +
          '<div class="math-block"><code>m<sub>rắn khan</sub> = m(H₃PO₄) + m(NaOH) − m(H₂O trung hòa)</code></div>' +
          '<p><b>Bước 3 (Thay số chi tiết từng hạng tử):</b> Thế số mol từng chất vào phương trình bảo toàn khối lượng:</p>' +
          '<div class="math-block"><code>m<sub>rắn khan</sub> = (' + nP.toFixed(2) + ' × 98.0) + (' + nNaOH + ' × 40.0) − (' + nH2O + ' × 18.0) = ' + (nP * 98).toFixed(2) + ' + ' + (nNaOH * 40).toFixed(2) + ' − ' + (nH2O * 18).toFixed(2) + '</code> = <b>' + ansStr + ' g</b></div>' +
          '<p><b>Bước 4 (Kiểm chứng độc lập bằng hệ phương trình muối &amp; Cảnh báo bẫy):</b> ' + checkHtml + ' (khớp tuyệt đối 100%!). <i>Bẫy kinh điển:</i> Khi <code>T &gt; 3</code> vẫn dùng máy móc <code>n(H₂O) = n(NaOH)</code> hoặc quên cộng khối lượng <code>NaOH</code> còn dư trong chất rắn khan sau cô cạn!</p>'
      });
    }
  };

  window.PARAMETRIC_DRILL_GENERATORS = Object.assign(
    window.PARAMETRIC_DRILL_GENERATORS || {},
    TEEN_DRILL_GENERATORS
  );

  /* ========================================================================
     PHẦN 2: 4 BỘ ĐỀ THI THIẾU NIÊN MỚI (2 ĐỀ CẤP 1 + 2 ĐỀ CẤP 2 = 32 CÂU HỎI)
     Cấu trúc chuẩn mỗi đề (10.0 điểm):
       • Câu 1 – Câu 3: Trắc nghiệm 4 phương án (mcq — 3 × 1.0 = 3.0 điểm)
       • Câu 4 – Câu 5: Đúng / Sai 4 mệnh đề a–b–c–d (tf4 — 2 × 2.0 = 4.0 điểm)
       • Câu 6 – Câu 8: Tính toán định lượng trả lời ngắn (short — 3 × 1.0 = 3.0 điểm)
     ======================================================================== */
  const EXT_MARKER = 'chem_v50_teen_ext';

  const setA = {
    _extTag: EXT_MARKER,
    id: 'chem_exam_teen_1a',
    level: 1,
    sourceBadge: 'KHTN 7–8 & CEF You Be The Chemist',
    title: 'Đề Thi Số 4 (Cấp 1): Khám Phá Hóa Trị, Phân Bón NPK, Chất Dư – Hiệu Suất & Định Luật Khuếch Tán Graham (KHTN 7–8 & CEF You Be The Chemist)',
    subtitle: 'Quy tắc hóa trị khoáng vật, chỉ số dinh dưỡng phân bón NPK, chất giới hạn – hiệu suất phản ứng, đường cong chuyển thể, định luật khuếch tán Graham và thang pH chỉ thị tự nhiên.',
    description: 'Mở rộng tư duy Hóa học thiếu niên Lớp 6–8 theo chuẩn KHTN nâng cao và đấu trường CEF You Be The Chemist (Hoa Kỳ): từ công thức hóa trị, nhãn phân bón NPK nông nghiệp đến bài toán chất dư – hiệu suất và động học phân tử khí.',
    durationMinutes: 45,
    questions: [
      /* PHẦN I (Trắc nghiệm) — Câu 1 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'atom',
        topicId: 109,
        subExam: 1,
        sourceTag: 'KHTN 7 Nâng Cao',
        promptHtml: 'Trong khoáng vật cromit tự nhiên, nguyên tố crom tạo thành oxit bền có công thức <code>Cr₂O₃</code> (biết oxi luôn có hóa trị <code>II</code>), còn trong axit sunfuric <code>H₂SO₄</code> thì nhóm nguyên tử sunfat <code>(=SO₄)</code> có hóa trị <code>II</code>. Theo quy tắc tích số hóa trị <code>a · x = b · y</code>, hóa trị của crom trong <code>Cr₂O₃</code> và công thức hóa học đúng của muối crom sunfat tương ứng lần lượt là:',
        options: [
          { key: 'A', html: 'Hóa trị <code>II</code> và <code>CrSO₄</code>' },
          { key: 'B', html: 'Hóa trị <code>III</code> và <code>Cr₂(SO₄)₃</code>' },
          { key: 'C', html: 'Hóa trị <code>III</code> và <code>Cr₃(SO₄)₂</code>' },
          { key: 'D', html: 'Hóa trị <code>VI</code> và <code>Cr(SO₄)₃</code>' }
        ],
        correctOption: 'B',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích bản chất &amp; Áp dụng quy tắc tích số hóa trị):</b> Gọi hóa trị của nguyên tố crom (<code>Cr</code>) trong phân tử oxit <code>Cr₂O₃</code> là <code>a</code>. Theo quy tắc hóa trị cho hợp chất hai thành phần <code>A<sub>x</sub>B<sub>y</sub></code> (<code>a · x = b · y</code>), với chỉ số <code>x = 2</code>, <code>y = 3</code> và hóa trị của oxi <code>b = II</code>, ta xác định được ngay <code>a · 2 = II · 3 = 6 ⇒ a = III</code> (crom mang hóa trị <code>III</code>). Tiếp theo, ghép nguyên tử <code>Cr</code> (hóa trị <code>III</code>) với nhóm nguyên tử sunfat <code>(SO₄)</code> (hóa trị <code>II</code>) trong công thức muối <code>Cr<sub>u</sub>(SO₄)<sub>v</sub></code>:</p>' +
          '<div class="math-block"><code>III · u = II · v</code> &nbsp;⇒&nbsp; ' + frac('u', 'v') + ' = ' + frac('II', 'III') + ' = ' + frac('2', '3') + ' &nbsp;⇒&nbsp; Công thức muối chuẩn: <b><code>Cr₂(SO₄)₃</code></b></div>' +
          '<p>Lưu ý bắt buộc đặt nhóm đa nguyên tử <code>SO₄</code> trong dấu ngoặc đơn <code>(SO₄)₃</code> vì chỉ số <code>3</code> áp dụng cho toàn bộ nhóm gốc axit.</p>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Gán nhầm chỉ số chân <code>2</code> của chính nguyên tử <code>Cr</code> trong <code>Cr₂O₃</code> thành hóa trị <code>II</code> của crom (quên quy tắc chéo chỉ số), dẫn tới lập sai công thức thành muối crom(II) sunfat <code>CrSO₄</code>.</li>' +
          '<li><b>Phương án B (ĐÚNG):</b> Giải đúng hóa trị <code>III</code> của crom từ <code>Cr₂O₃</code> và rút gọn chéo tỉ lệ tối giản <code>u : v = 2 : 3</code> cho công thức chuẩn xác <code>Cr₂(SO₄)₃</code> (kiểm tra tổng hóa trị: <code>2 × III = 3 × II = 6</code>).</li>' +
          '<li><b>Phương án C (SAI):</b> Tuy tìm đúng hóa trị <code>III</code> của crom nhưng khi lập công thức muối lại <b>quên đảo chéo hóa trị</b>, viết thuận <code>Cr₃(SO₄)₂</code> khiến tổng hóa trị hai phần lệch nhau (<code>3 × III = 9 ≠ 2 × II = 4</code>).</li>' +
          '<li><b>Phương án D (SAI):</b> Lấy nhầm tích số hóa trị <code>2 × III = 6</code> thành hóa trị <code>VI</code> của một nguyên tử <code>Cr</code> (hóa trị <code>VI</code> chỉ xuất hiện trong trioxit <code>CrO₃</code> chứ không phải <code>Cr₂O₃</code>).</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 2 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'inorg',
        topicId: 110,
        subExam: 1,
        sourceTag: 'CEF You Be The Chemist',
        promptHtml: 'Đốt cháy hoàn toàn <code>5.40 g</code> bột nhôm mịn (<code>Al = 27.0</code>) trong một bình thạch anh kín chứa <code>6.40 g</code> khí oxi (<code>O₂ = 32.0</code>) theo phản ứng <code>4Al(r) + 3O₂(k) ⟶ 2Al₂O₃(r)</code>. Sau khi phản ứng kết thúc hoàn toàn và đưa bình về nhiệt độ phòng, các chất có mặt bên trong bình kín gồm:',
        options: [
          { key: 'A', html: 'Chỉ có duy nhất <code>11.80 g</code> chất rắn <code>Al₂O₃</code> tinh khiết.' },
          { key: 'B', html: '<code>10.20 g</code> chất rắn <code>Al₂O₃</code> và <code>1.60 g</code> khí <code>O₂</code> còn dư.' },
          { key: 'C', html: '<code>10.20 g</code> chất rắn <code>Al₂O₃</code> và <code>1.60 g</code> bột <code>Al</code> còn dư.' },
          { key: 'D', html: '<code>13.60 g</code> chất rắn <code>Al₂O₃</code> duy nhất.' }
        ],
        correctOption: 'B',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích chất giới hạn – chất dư &amp; Kiểm chứng bảo toàn khối lượng):</b> Quy đổi lượng chất đầu sang số mol: <code>n(Al) = 5.40 ÷ 27.0 = 0.200 mol</code> và <code>n(O₂) = 6.40 ÷ 32.0 = 0.200 mol</code> (khối lượng mol sản phẩm <code>M(Al₂O₃) = 2 × 27.0 + 3 × 16.0 = 102.0 g/mol</code>). Lập tỉ số mol trên hệ số cân bằng của phương trình <code>4Al(r) + 3O₂(k)</code> ' + rxn('t°') + ' <code>2Al₂O₃(r)</code>:</p>' +
          '<div class="math-block">' + frac('n(Al)', '4') + ' = ' + frac('0.200', '4') + ' = <code>0.050</code> &nbsp; &lt; &nbsp; ' + frac('n(O₂)', '3') + ' = ' + frac('0.200', '3') + ' ≈ <code>0.0667</code> &nbsp;⇒&nbsp; <b><code>Al</code> hết (chất giới hạn), <code>O₂</code> còn dư!</b></div>' +
          '<p>Tính toàn bộ sản phẩm và lượng phản ứng theo chất hết <code>Al</code>: số mol oxit tạo thành là <code>n(Al₂O₃) = ½ · n(Al) = 0.100 mol ⇒ m(Al₂O₃) = 0.100 × 102.0 = 10.20 g</code>; số mol khí oxi đã phản ứng là <code>n(O₂ pư) = ¾ · n(Al) = 0.150 mol</code>, nên lượng oxi còn dư trong bình là <code>n(O₂ dư) = 0.200 − 0.150 = 0.050 mol ⇒ m(O₂ dư) = 0.050 × 32.0 = 1.60 g</code> (tổng khối lượng trong bình kín <code>10.20 + 1.60 = 11.80 g = 5.40 + 6.40 g</code>).</p>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Mắc bẫy áp dụng mù quáng Định luật Bảo toàn Khối lượng dạng cộng gộp <code>m(Al₂O₃) = 5.40 + 6.40 = 11.80 g</code> mà không xét tỉ lệ mol hợp thức <code>4 : 3</code>, vô tình cộng luôn cả <code>1.60 g</code> khí <code>O₂</code> chưa phản ứng vào khối lượng chất rắn!</li>' +
          '<li><b>Phương án B (ĐÚNG):</b> Xác định chính xác <code>Al</code> phản ứng hết tạo <code>10.20 g Al₂O₃</code> rắn, đồng thời còn dư <code>0.050 mol = 1.60 g</code> khí <code>O₂</code> trong không gian bình kín.</li>' +
          '<li><b>Phương án C (SAI):</b> Nhầm lẫn giữa hai đại lượng có số mol ban đầu bằng nhau (<code>0.200 mol</code>): vì hệ số của <code>Al</code> lớn hơn hệ số của <code>O₂</code> (<code>4 &gt; 3</code>) nên <code>Al</code> phải hết trước chứ không thể còn dư <code>Al</code>.</li>' +
          '<li><b>Phương án D (SAI):</b> Giá trị <code>13.60 g</code> sinh ra do tính sản phẩm <code>Al₂O₃</code> theo chất lấy dư <code>O₂</code>: <code>(2 ÷ 3) × 0.200 × 102.0 = 13.60 g</code> (lớn hơn cả tổng khối lượng hai chất đầu <code>11.80 g</code> — vi phạm bảo toàn khối lượng!).</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 3 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'phys',
        topicId: 111,
        subExam: 2,
        sourceTag: 'CEF National Challenge',
        promptHtml: 'Đun nóng đều đặn một mẫu nước đá tinh khiết từ <code>−15 °C</code> lên <code>110 °C</code> ở áp suất chuẩn <code>1 atm</code> và vẽ đồ thị nhiệt độ theo thời gian. Tại đoạn thềm nằm ngang đầu tiên ứng với mốc <code>0 °C</code>, bản chất vi mô nào sau đây đang diễn ra?',
        options: [
          { key: 'A', html: 'Hệ ngừng hấp thụ nhiệt từ nguồn đun nên nhiệt độ dừng lại ở <code>0 °C</code>.' },
          { key: 'B', html: 'Nhiệt lượng cung cấp được dùng làm ẩn nhiệt phá vỡ mạng liên kết hiđro của tinh thể nước đá chuyển thành nước lỏng ở cùng <code>0 °C</code>.' },
          { key: 'C', html: 'Toàn bộ nước lỏng đang sôi mạnh chuyển thành hơi nước khô bay ra khỏi cốc.' },
          { key: 'D', html: 'Động năng tịnh tiến trung bình của các phân tử <code>H₂O</code> tăng vọt liên tục trong suốt đoạn thềm phẳng.' }
        ],
        correctOption: 'B',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích nhiệt động học &amp; Cấu trúc phân tử trên đường cong chuyển thể):</b> Trên đồ thị gia nhiệt của <code>H₂O</code> tinh khiết tại áp suất <code>1 atm</code> xuất hiện hai bậc thềm đẳng nhiệt nằm ngang tại <code>0 °C</code> (nóng chảy: rắn ⟶ lỏng, nhiệt nóng chảy riêng <code>λ = 334 J/g</code>) và tại <code>100 °C</code> (sôi/hóa hơi: lỏng ⟶ khí, nhiệt hóa hơi riêng <code>L = 2260 J/g</code>). Tại thềm <code>0 °C</code>, hai pha <code>H₂O(r)</code> và <code>H₂O(l)</code> cùng tồn tại cân bằng:</p>' +
          '<div class="math-block"><code>H₂O(rắn, 0 °C) + Q<sub>ẩn nóng chảy</sub></code> ' + rxn('p = 1 atm, t = 0 °C = const') + ' <code>H₂O(lỏng, 0 °C)</code> &nbsp; (<code>Q = m · λ</code>)</div>' +
          '<p>Toàn bộ năng lượng nhiệt mà bếp truyền vào trong giai đoạn này chuyển hóa thành <b>thế năng tương tác phân tử</b> để bẻ gãy trật tự mạng lưới tinh thể tứ diện liên kết hiđro của nước đá, chứ không làm tăng động năng nhiệt trung bình nên nhiệt kế giữ cố định tại <code>0 °C</code> cho đến khi giọt băng cuối cùng tan hết.</p>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Nguồn đun vẫn truyền nhiệt đều đặn liên tục vào hệ (<code>Q = P · Δt &gt; 0</code>); nếu hệ ngừng nhận nhiệt thì nước đá ở <code>0 °C</code> không bao giờ tự nóng chảy hoàn toàn thành nước lỏng được.</li>' +
          '<li><b>Phương án B (ĐÚNG):</b> Giải thích chính xác bản chất ẩn nhiệt nóng chảy (<i>latent heat of fusion</i>): nhiệt lượng đi vào làm tăng thế năng cấu trúc phá vỡ khung tinh thể băng khi hai pha rắn – lỏng đồng tồn tại ở <code>0 °C</code>.</li>' +
          '<li><b>Phương án C (SAI):</b> Hiện tượng sôi chuyển toàn bộ nước lỏng thành hơi ở <code>1 atm</code> ứng với bậc thềm phẳng thứ hai tại <b><code>100 °C</code></b> chứ không phải bậc thềm đầu tiên tại <code>0 °C</code>.</li>' +
          '<li><b>Phương án D (SAI):</b> Nhiệt độ tuyệt đối <code>T (K)</code> là thước đo trực tiếp của động năng chuyển động nhiệt trung bình của phân tử; vì nhiệt độ suốt đoạn thềm giữ không đổi ở <code>0 °C</code> (<code>273.15 K</code>) nên động năng trung bình không tăng mà chỉ có thế năng liên kết phân tử tăng lên.</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'atom',
        topicId: 109,
        subExam: 4,
        sourceTag: 'Hóa Học Nông Nghiệp NPK',
        promptHtml: 'Trên bao bì một loại phân bón phức hợp dùng chăm sóc cây ăn quả có ghi chỉ số tiêu chuẩn <b><code>NPK 20–20–15</code></b>, khối lượng tịnh mỗi bao là <code>50.0 kg</code> (cho <code>N = 14.0, P = 31.0, K = 39.0, O = 16.0</code>). Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Ba chỉ số <code>20–20–15</code> lần lượt cho biết độ dinh dưỡng tính theo phần trăm khối lượng của nguyên tố <code>N</code>, oxit quy đổi <code>P₂O₅</code> và oxit quy đổi <code>K₂O</code> trong phân bón.', isTrue: true },
          { html: 'Mỗi bao phân bón <code>50.0 kg</code> loại này cung cấp độ dinh dưỡng tương đương <code>10.0 kg N</code>, <code>10.0 kg P₂O₅</code> và <code>7.50 kg K₂O</code>.', isTrue: true },
          { html: 'Vì tổng ba chỉ số <code>20% + 20% + 15% = 55% &lt; 100%</code> nên có thể kết luận ngay bao phân bón này đã bị pha trộn mất <code>45%</code> cát bẩn làm giả.', isTrue: false },
          { html: 'Khối lượng nguyên tố photpho (<code>P</code>) thực tế nằm trong một bao phân <code>50.0 kg</code> trên bằng đúng <code>10.0 kg</code>.', isTrue: false }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Phân tích chuẩn quy đổi độ dinh dưỡng phân bón quốc tế):</b> Theo tiêu chuẩn nông hóa học Việt Nam và quốc tế, độ dinh dưỡng của phân đạm được tính bằng <code>%m(N)</code>, phân lân tính quy đổi theo <code>%m(P₂O₅)</code> (<code>M = 2 × 31.0 + 5 × 16.0 = 142.0 g/mol</code>, trong đó <code>2P</code> chiếm <code>62.0 g/mol</code>) và phân kali tính quy đổi theo <code>%m(K₂O)</code> (<code>M = 2 × 39.0 + 16.0 = 94.0 g/mol</code>, trong đó <code>2K</code> chiếm <code>78.0 g/mol</code>):</p>' +
          '<div class="math-block"><code>m(N) = 50.0 × 20% = 10.0 kg</code> &nbsp;;&nbsp; <code>m(P₂O₅) = 50.0 × 20% = 10.0 kg</code> &nbsp;;&nbsp; <code>m(K₂O) = 50.0 × 15% = 7.50 kg</code></div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Ký hiệu chuẩn <code>NPK x–y–z</code> luôn tuân thủ đúng thứ tự 3 chỉ tiêu dinh dưỡng đa lượng: Đạm (<code>%N</code>) – Lân (<code>%P₂O₅</code> quy đổi) – Kali (<code>%K₂O</code> quy đổi).</li>' +
          '<li><b>b) [ĐÚNG]:</b> Nhân khối lượng tịnh <code>50.0 kg</code> với từng phần trăm dinh dưỡng thu được chính xác: <code>50.0 × 0.20 = 10.0 kg N</code>, <code>50.0 × 0.20 = 10.0 kg P₂O₅</code> và <code>50.0 × 0.15 = 7.50 kg K₂O</code>.</li>' +
          '<li><b>c) [SAI]:</b> Trong phân bón thật, các nguyên tố <code>N, P, K</code> không thể tồn tại ở dạng đơn chất hay oxit tự do (<code>P₂O₅, K₂O</code> hút ẩm tỏa nhiệt cực mạnh làm cháy rễ cây!) mà phải nằm trong các muối bền như <code>(NH₂)₂CO</code> (tối đa <code>46.7% N</code>), <code>NH₄H₂PO₄</code>, <code>KCl</code>. Phần <code>45%</code> khối lượng còn lại chủ yếu là khối lượng của các nguyên tố cấu tạo bắt buộc như <code>H, O, C, Cl, S</code> trong phân tử muối cùng một lượng nhỏ chất chống vón cục!</li>' +
          '<li><b>d) [SAI]:</b> Con số <code>10.0 kg</code> là khối lượng quy đổi ra <code>P₂O₅</code> chứ không phải nguyên tố <code>P</code> đơn chất! Theo bảo toàn nguyên tố photpho (<code>1 mol P₂O₅</code> chứa <code>2 mol P</code>), khối lượng nguyên tố <code>P</code> thực tế chỉ bằng <code>m(P) = 10.0 × (62.0 ÷ 142.0) ≈ 4.37 kg</code>.</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'analyt',
        topicId: 107,
        subExam: 2,
        sourceTag: 'Thang pH & Chỉ Thị Bắp Cải Tím',
        promptHtml: 'Một học sinh chiết dịch nước bắp cải tím (chứa sắc tố anthocyanin tự nhiên: màu đỏ hồng ở môi trường axit mạnh, màu tím ở trung tính <code>pH = 7</code>, màu xanh lam – lục ở bazơ yếu đến vừa và xanh lục – vàng ở kiềm mạnh) để thử 4 cốc dung dịch ở <code>25 °C</code>: Cốc (1) giấm ăn (<code>pH = 3.0</code>); Cốc (2) nước muối sinh lí <code>NaCl</code> (<code>pH = 7.0</code>); Cốc (3) dung dịch <code>NaHCO₃</code> (<code>pH = 8.4</code>); Cốc (4) nước vôi trong <code>Ca(OH)₂ 0.010 M</code> (<code>pH = 12.3</code>). Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Khi nhỏ vài giọt dịch chiết bắp cải tím vào Cốc (1) chứa giấm ăn, dung dịch chuyển sang sắc đỏ hồng đặc trưng của môi trường axit.', isTrue: true },
          { html: 'Ở Cốc (2) có <code>pH = 7.0</code>, dung dịch trung tính nên nồng độ ion <code>H⁺</code> lớn gấp <code>7</code> lần nồng độ ion <code>OH⁻</code>.', isTrue: false },
          { html: 'Khi rót từ từ giấm ăn ở Cốc (1) vào Cốc (3) chứa <code>NaHCO₃</code>, xuất hiện bọt khí <code>CO₂</code> không màu sủi lên và giá trị <code>pH</code> trong Cốc (3) giảm xuống.', isTrue: true },
          { html: 'Để trung hòa vừa đủ toàn bộ lượng bazơ trong <code>100 mL</code> dung dịch <code>Ca(OH)₂ 0.010 M</code> ở Cốc (4) cần dùng đúng <code>0.020 mol</code> ion <code>H⁺</code>.', isTrue: false }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Phân tích thang <code>pH</code>, trạng thái sắc tố anthocyanin &amp; Phản ứng trung hòa):</b> Ở <code>25 °C</code>, tích số ion của nước là <code>[H⁺] · [OH⁻] = 1.0 × 10⁻¹⁴</code> và <code>pH = −log₁₀[H⁺]</code>. Môi trường axit có <code>pH &lt; 7</code> (<code>[H⁺] &gt; [OH⁻]</code>), trung tính có <code>pH = 7</code> (<code>[H⁺] = [OH⁻] = 1.0 × 10⁻⁷ M</code>), và bazơ có <code>pH &gt; 7</code> (<code>[H⁺] &lt; [OH⁻]</code>). Phản ứng trung hòa luôn tuân theo hợp thức ion rút gọn <code>H⁺ + OH⁻</code> ' + rxn('') + ' <code>H₂O</code>.</p>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Giấm ăn chứa axit axetic <code>CH₃COOH</code> có <code>pH = 3.0 &lt; 7.0</code> (môi trường axit), proton hóa phân tử anthocyanin thành dạng cation flavylium có màu đỏ hồng rõ rệt.</li>' +
          '<li><b>b) [SAI]:</b> Tại điểm trung tính <code>pH = 7.0</code> ở <code>25 °C</code>, nồng độ hai ion quyết định môi trường hoàn toàn <b>bằng nhau</b>: <code>[H⁺] = [OH⁻] = 1.0 × 10⁻⁷ M</code> (tỉ số <code>[H⁺] ÷ [OH⁻] = 1 : 1</code>; con số <code>7</code> là số mũ âm cơ số 10 chứ hoàn toàn không phải tỉ số gấp 7 lần!).</li>' +
          '<li><b>c) [ĐÚNG]:</b> Axit axetic mạnh hơn nấc một của axit cacbonic nên đẩy khí cacbonic ra khỏi muối hiđrocacbonat: <code>CH₃COOH + NaHCO₃</code> ' + rxn('') + ' <code>CH₃COONa + CO₂↑ + H₂O</code>; sự tiêu thụ bazơ yếu <code>HCO₃⁻</code> và tăng nồng độ axit làm <code>pH</code> hạ thấp dần từ <code>8.4</code> xuống vùng axit nhẹ.</li>' +
          '<li><b>d) [SAI]:</b> Trong <code>100 mL = 0.100 L</code> dung dịch <code>Ca(OH)₂ 0.010 M</code>, số mol bazơ là <code>n(Ca(OH)₂) = 0.100 × 0.010 = 0.0010 mol</code>. Do mỗi phân tử <code>Ca(OH)₂</code> phân li ra <code>2</code> nhóm <code>OH⁻</code> nên <code>n(OH⁻) = 2 × 0.0010 = 0.0020 mol</code> — chỉ cần đúng <b><code>0.0020 mol H⁺</code></b> (mệnh đề ghi <code>0.020 mol</code> bị sai lệch dấu phẩy thập phân gấp <code>10</code> lần do quên đổi <code>100 mL = 0.100 L</code>!).</li>' +
          '</ul>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 6 */
      {
        type: 'short',
        points: 1.0,
        domain: 'atom',
        topicId: 109,
        subExam: 3,
        sourceTag: 'HSG KHTN Nông Hóa',
        unit: '%',
        acceptedAnswers: ['49.7', '49,7', '49.70'],
        tolerance: { value: 49.7, relTol: 0.004, absTol: 0.1 },
        placeholder: 'Nhập độ dinh dưỡng %P₂O₅...',
        promptHtml: 'Một mẫu phân lân supephotphat kép thương phẩm chứa <code>81.9%</code> khối lượng muối canxi đihiđrophotphat <code>Ca(H₂PO₄)₂</code> nguyên chất, còn lại <code>18.1%</code> là tạp chất khoáng trơ không chứa nguyên tố photpho. Cho <code>Ca = 40.0, P = 31.0, O = 16.0, H = 1.0</code>. Tính độ dinh dưỡng (<code>%P₂O₅</code>, theo đơn vị <code>%</code>) của mẫu phân lân trên.',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Tính khối lượng mol phân tử chính xác:</b> Xét trên <code>100.0 g</code> mẫu phân supephotphat kép thương phẩm sẽ có đúng <code>m(Ca(H₂PO₄)₂) = 81.9 g</code> muối nguyên chất. Tính khối lượng mol hai hợp chất chứa photpho: <code>M(Ca(H₂PO₄)₂) = 40.0 + 2 × (2 × 1.0 + 31.0 + 4 × 16.0) = 40.0 + 2 × 97.0 = 234.0 g/mol</code>; và oxit quy đổi <code>M(P₂O₅) = 2 × 31.0 + 5 × 16.0 = 142.0 g/mol</code>.</p>' +
          '<p><b>Bước 2: Phương trình bảo toàn nguyên tố Photpho (<code>P</code>):</b> Mỗi phân tử muối <code>Ca(H₂PO₄)₂</code> chứa đúng <code>2</code> nguyên tử <code>P</code>, tương đương về mặt nguyên tố photpho với đúng <code>1</code> phân tử <code>P₂O₅</code>:</p>' +
          '<div class="math-block"><code>1 mol Ca(H₂PO₄)₂ (234.0 g)</code> &nbsp;⟷&nbsp; <code>2 mol P</code> &nbsp;⟷&nbsp; <code>1 mol P₂O₅ (142.0 g)</code> &nbsp;⇒&nbsp; <code>n(P₂O₅ quy đổi) = n(Ca(H₂PO₄)₂)</code></div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Tính số mol muối trong <code>100.0 g</code> phân thương phẩm rồi suy ra khối lượng <code>P₂O₅</code> tương ứng:</p>' +
          '<div class="math-block"><code>n(Ca(H₂PO₄)₂)</code> = ' + frac('81.9 g', '234.0 g/mol') + ' = <code>0.350 mol</code> &nbsp;⇒&nbsp; <code>m(P₂O₅) = 0.350 × 142.0 = 49.70 g</code><br/>Độ dinh dưỡng của mẫu phân lân = ' + frac('49.70 g', '100.0 g') + ' × 100% = <b>49.7%</b></div>' +
          '<p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm tra trực tiếp qua khối lượng nguyên tố <code>P</code>: <code>m(P) = 0.350 × 2 × 31.0 = 21.70 g</code>; quy ngược ra <code>P₂O₅</code>: <code>21.70 × (142.0 ÷ 62.0) = 0.350 × 142.0 = 49.70 g</code> (khớp tuyệt đối 100%!). <i>Bẫy thường gặp:</i> (1) Tính nhầm độ dinh dưỡng phân lân là <code>%P = 21.7%</code> thay vì chuẩn quốc tế <code>%P₂O₅</code>; (2) Quên chỉ số <code>2</code> ngoài ngoặc của nhóm <code>(H₂PO₄)₂</code> khiến tính sai <code>M = 137.0 g/mol</code> và chia thiếu hệ số <code>2</code> nguyên tử photpho.</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 7 */
      {
        type: 'short',
        points: 1.0,
        domain: 'inorg',
        topicId: 110,
        subExam: 2,
        sourceTag: 'CEF & HSG Hóa 8',
        unit: '%',
        acceptedAnswers: ['75', '75.0', '75,0'],
        tolerance: { value: 75, relTol: 0.004, absTol: 0.1 },
        placeholder: 'Nhập hiệu suất phản ứng H%...',
        promptHtml: 'Nạp <code>1.50 mol</code> khí <code>N₂</code> và <code>3.60 mol</code> khí <code>H₂</code> vào bình phản ứng kín có xúc tác sắt hoạt hóa, đun nóng để thực hiện tổng hợp amoniac <code>N₂(k) + 3H₂(k) ⇌ 2NH₃(k)</code>. Khi dừng phản ứng thu được đúng <code>1.80 mol</code> khí <code>NH₃</code>. Tính hiệu suất <code>H%</code> của phản ứng tổng hợp <code>NH₃</code> (theo đơn vị <code>%</code>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Xác định chất giới hạn (chất thiếu) dùng làm chuẩn tính hiệu suất:</b> Số mol hai khí nạp vào ban đầu là <code>n(N₂)<sub>đầu</sub> = 1.50 mol</code> và <code>n(H₂)<sub>đầu</sub> = 3.60 mol</code> (phối trộn lệch tỉ lệ hợp thức <code>1 : 3</code>!). Lập tỉ số mol ban đầu chia cho hệ số cân bằng để tìm chất quyết định hiệu suất tối đa:</p>' +
          '<div class="math-block">' + frac('n(N₂)<sub>đầu</sub>', '1') + ' = ' + frac('1.50', '1') + ' = <code>1.50</code> &nbsp; &gt; &nbsp; ' + frac('n(H₂)<sub>đầu</sub>', '3') + ' = ' + frac('3.60', '3') + ' = <code>1.20</code> &nbsp;⇒&nbsp; <b><code>H₂</code> là chất giới hạn (bắt buộc tính <code>H%</code> theo <code>H₂</code>)!</b></div>' +
          '<p><b>Bước 2: Phương trình hóa học &amp; Liên hệ hợp thức từ sản phẩm <code>NH₃</code>:</b> Theo phương trình thuận nghịch <code>N₂(k) + 3H₂(k)</code> ' + eqRxn('Fe, t°, p') + ' <code>2NH₃(k)</code>, để sinh ra <code>1.80 mol NH₃</code> thì lượng hiđro và nitơ thực tế đã chuyển hóa là:</p>' +
          '<div class="math-block"><code>n(H₂)<sub>phản ứng</sub> =</code> ' + frac('3', '2') + ' <code>· n(NH₃) = 1.5 × 1.80 = 2.70 mol</code> &nbsp;;&nbsp; <code>n(N₂)<sub>phản ứng</sub> = 0.90 mol</code></div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số tính hiệu suất <code>H%</code>:</b> Chia lượng <code>H₂</code> đã phản ứng cho tổng lượng <code>H₂</code> ban đầu:</p>' +
          '<div class="math-block"><code>H%</code> = ' + frac('n(H₂)<sub>phản ứng</sub>', 'n(H₂)<sub>ban đầu</sub>') + ' × 100% = ' + frac('2.70 mol', '3.60 mol') + ' × 100% = <b>75.0%</b></div>' +
          '<p><b>Bước 4: Kiểm chứng qua lượng sản phẩm cực đại lý thuyết &amp; Bẫy cần tránh:</b> Nếu hiệu suất đạt <code>100%</code> thì toàn bộ <code>3.60 mol H₂</code> hết sạch tạo tối đa <code>n(NH₃)<sub>max</sub> = (2 ÷ 3) × 3.60 = 2.40 mol</code>; đối chiếu thực tế <code>H% = (1.80 ÷ 2.40) × 100% = 75.0%</code> (khớp tuyệt đối 100%!). <i>Bẫy chết người:</i> Tính nhầm hiệu suất theo chất lấy dư <code>N₂</code>: <code>(0.90 ÷ 1.50) × 100% = 60.0%</code> (sai bản chất vì ngay cả khi <code>H₂</code> phản ứng hết sạch <code>100%</code> thì <code>N₂</code> cũng chỉ mới phản ứng được <code>1.20 ÷ 1.50 = 80%</code>!).</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 8 */
      {
        type: 'short',
        points: 1.0,
        domain: 'phys',
        topicId: 111,
        subExam: 1,
        sourceTag: 'Định Luật Graham',
        unit: 'cm',
        acceptedAnswers: ['82.3', '82,3', '82.30', '82,30'],
        tolerance: { value: 82.3, relTol: 0.005, absTol: 0.15 },
        placeholder: 'Nhập khoảng cách từ đầu A (cm)...',
        promptHtml: 'Đặt đồng thời hai bấc bông tẩm dung dịch <code>NH₃</code> đặc (phát hơi khí <code>NH₃</code> có <code>M₁ = 17.0 g/mol</code>) ở đầu trái <code>A</code> và dung dịch axit <code>HBr</code> đặc (phát hơi khí <code>HBr</code> có <code>M₂ = 81.0 g/mol</code>) ở đầu phải <code>B</code> của một ống thủy tinh nằm ngang dài <code>120.0 cm</code> ở cùng nhiệt độ. Hai khí khuếch tán ngược chiều gặp nhau tạo vành khói trắng <code>NH₄Br(r)</code>. Tính khoảng cách từ đầu <code>A</code> (phía <code>NH₃</code>) đến vị trí xuất hiện vòng khói trắng (theo <code>cm</code>, làm tròn đến 1 chữ số thập phân).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy luật động học phân tử:</b> Ống khuếch tán có tổng chiều dài <code>L = x<sub>A</sub> + x<sub>B</sub> = 120.0 cm</code>. Khí nhẹ ở đầu <code>A</code> là <code>NH₃</code> (<code>M₁ = 14.0 + 3 × 1.0 = 17.0 g/mol</code>) và khí nặng ở đầu <code>B</code> là <code>HBr</code> (<code>M₂ = 1.0 + 80.0 = 81.0 g/mol</code>). Hai bấc bông được đặt đồng thời ở cùng nhiệt độ nên thời gian khuếch tán cho tới lúc hai tiền tuyến khí chạm nhau tạo khói rắn <code>NH₃(k) + HBr(k) ⟶ NH₄Br(r)</code> là hoàn toàn như nhau.</p>' +
          '<p><b>Bước 2: Phương trình Định luật Khuếch tán Graham:</b> Ở cùng nhiệt độ và áp suất, tỉ số tốc độ khuếch tán (cũng bằng tỉ số quãng đường đi được trong cùng khoảng thời gian <code>Δt</code>) tỉ lệ nghịch với căn bậc hai khối lượng mol phân tử:</p>' +
          '<div class="math-block">' + frac('x<sub>A</sub>', 'x<sub>B</sub>') + ' = ' + frac('v(NH₃)', 'v(HBr)') + ' = √' + frac('M(HBr)', 'M(NH₃)') + ' = √' + frac('81.0', '17.0') + ' ≈ <code>2.18282</code></div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Kết hợp tỉ số <code>x<sub>A</sub> = 2.18282 · x<sub>B</sub></code> với phương trình tổng chiều dài <code>x<sub>A</sub> + x<sub>B</sub> = 120.0 cm</code>:</p>' +
          '<div class="math-block"><code>x<sub>A</sub> = 120.0 ×</code> ' + frac('2.18282', '2.18282 + 1.00000') + ' = <code>120.0 ×</code> ' + frac('2.18282', '3.18282') + ' = <code>82.2976 cm</code> ≈ <b>82.3 cm</b></div>' +
          '<p><b>Bước 4: Kiểm chứng giới hạn vật lí &amp; Bẫy cần tránh:</b> Khí nặng <code>HBr</code> chỉ đi được đoạn <code>x<sub>B</sub> = 120.0 − 82.30 = 37.70 cm</code>; kiểm tra tỉ số <code>(82.298 ÷ 37.702)² = 4.7647 = 81.0 ÷ 17.0</code> (khớp tuyệt đối!) và vòng khói nằm lệch hẳn về phía đầu <code>B</code> vì <code>NH₃</code> nhẹ gấp gần 5 lần <code>HBr</code>. <i>Bẫy thường gặp:</i> (1) Quên khai căn bậc hai lấy thẳng <code>120 × 81 ÷ (81 + 17) = 99.2 cm</code>; (2) Đảo ngược tỉ số khối lượng mol làm ra đáp án bổ sung <code>37.7 cm</code> (đó là khoảng cách tới đầu <code>B</code> chứ không phải đầu <code>A</code>!).</p>'
      }
    ]
  };

  const setB = {
    _extTag: EXT_MARKER,
    id: 'chem_exam_teen_1b',
    level: 1,
    sourceBadge: "RSC Top of the Bench & Salters' Festival",
    title: "Đề Thi Số 5 (Cấp 1): Thực Nghiệm Oxy Không Khí, Ăn Mòn Gỉ Sắt, Nước Cứng, Bột Nở & Chuyển Thể Vật Chất (RSC Top of the Bench & Salters' Festival)",
    subtitle: 'Đo hàm lượng oxy khí quyển bằng xi-lanh đồng nung đỏ, cơ chế gỉ sắt điện hóa, làm mềm nước cứng tạm thời, kiểm định bột nở NaHCO₃, độ tan kết tinh muối và nhiệt ẩn 4 giai đoạn.',
    description: "Tái hiện phong cách thi thực nghiệm đồng đội nổi tiếng của Vương quốc Anh (RSC Top of the Bench & Salters' Festival of Chemistry) dành cho học sinh 12–14 tuổi: kết nối hóa học phòng thí nghiệm với khí quyển, nguồn nước và đời sống.",
    durationMinutes: 45,
    questions: [
      /* PHẦN I (Trắc nghiệm) — Câu 1 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'lab',
        topicId: 112,
        subExam: 1,
        sourceTag: 'RSC Top of the Bench',
        promptHtml: 'Trong thí nghiệm dùng hệ hai xi-lanh thủy tinh kín bơm <code>100.0 mL</code> không khí khô qua lại ống thạch anh nhồi phoi đồng (<code>Cu</code>) dư nung nóng đỏ (<code>2Cu(r) + O₂(k) ⟶ 2CuO(r)</code>) để xác định phần trăm thể tích khí <code>O₂</code> trong không khí, thao tác nào sau đây là <b>bắt buộc</b> để không gặp sai số hệ thống?',
        options: [
          { key: 'A', html: 'Đọc ngay vạch thể tích trên xi-lanh lúc đèn cồn vẫn đang đốt nóng đỏ ống thạch anh.' },
          { key: 'B', html: 'Tắt đèn, chờ toàn bộ hệ nguội hẳn về đúng nhiệt độ phòng ban đầu và cân bằng áp suất trước khi đọc thể tích.' },
          { key: 'C', html: 'Thay phoi đồng <code>Cu</code> bằng bột than gỗ <code>C</code> dư để đốt cháy hết oxy nhanh hơn.' },
          { key: 'D', html: 'Mở hở nút cao su nối ống thạch anh trong lúc bơm khí để hơi nóng thoát bớt ra ngoài.' }
        ],
        correctOption: 'B',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích nguyên lí đo thể tích khí đẳng nhiệt – đẳng áp):</b> Phép đo phần trăm thể tích khí <code>O₂</code> dựa trên việc chuyển toàn bộ <code>O₂(k)</code> thành chất rắn <code>CuO(r)</code> có thể tích không đáng kể so với pha khí, nhờ đó độ hụt thể tích khí <code>ΔV = V<sub>đầu</sub> − V<sub>sau</sub></code> bằng đúng <code>V(O₂)</code>. Tuy nhiên, theo phương trình trạng thái khí lí tưởng (Định luật Charles <code>V ∝ T</code> khi <code>p = const</code>), phép trừ hai thể tích chỉ hợp lệ khi cả <code>V<sub>đầu</sub></code> và <code>V<sub>sau</sub></code> được đo ở <b>cùng một nhiệt độ <code>T</code> và cùng áp suất <code>p</code></b>:</p>' +
          '<div class="math-block"><code>2Cu(r, đỏ) + O₂(k)</code> ' + rxn('t° cao') + ' <code>2CuO(r, đen)</code> &nbsp;⇒&nbsp; <code>%V(O₂)</code> = ' + frac('V<sub>đầu(25 °C)</sub> − V<sub>sau(25 °C)</sub>', 'V<sub>đầu(25 °C)</sub>') + ' × 100% ≈ <code>21.0%</code></div>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Khi ống thạch anh còn nóng đỏ (<code>500–600 °C</code>), phần khí <code>N₂</code> bên trong giãn nở nhiệt mạnh khiến thể tích đọc được trên xi-lanh phồng lớn giả tạo (thậm chí vượt quá <code>100 mL</code>!), làm kết quả tính <code>%O₂</code> bị thấp sai lệch nghiêm trọng.</li>' +
          '<li><b>Phương án B (ĐÚNG):</b> Chờ hệ nguội hoàn toàn về đúng nhiệt độ phòng ban đầu (<code>25 °C</code>) và để pít-tông tự cân bằng với áp suất khí quyển đảm bảo điều kiện đẳng nhiệt – đẳng áp nghiêm ngặt, cho kết quả chuẩn xác <code>V<sub>sau</sub> ≈ 79.0 mL ⇒ %O₂ ≈ 21.0%</code>.</li>' +
          '<li><b>Phương án C (SAI):</b> Đây là bẫy thực nghiệm kinh điển! Nếu thay <code>Cu</code> bằng than <code>C</code> dư, phản ứng <code>C(r) + O₂(k) ⟶ CO₂(k)</code> (và một phần <code>2C + O₂ ⟶ 2CO(k)</code>) lại sinh ra chất khí mới chiếm chỗ đúng bằng (hoặc lớn hơn) thể tích <code>O₂</code> mất đi, nên thể tích xi-lanh không giảm theo lượng oxy!</li>' +
          '<li><b>Phương án D (SAI):</b> Hệ bắt buộc phải kín tuyệt đối trong suốt quá trình nung và làm nguội; mở hở nút cao su sẽ làm thất thoát khí hoặc hút ngược không khí bên ngoài tràn vào làm hỏng hoàn toàn phép đo.</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 2 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'lab',
        topicId: 112,
        subExam: 4,
        sourceTag: "Salters' Festival",
        promptHtml: 'Bốn chiếc đinh sắt sạch giống hệt nhau được đặt vào 4 ống nghiệm ở nhiệt độ phòng: <b>Ống (1)</b> chứa không khí khô và hạt <code>CaCl₂</code> khan hút ẩm đậy nút kín; <b>Ống (2)</b> ngập hoàn toàn trong nước cất đã đun sôi kỹ đuổi sạch khí hòa tan và phủ lớp dầu parafin kín mặt thoáng; <b>Ống (3)</b> ngâm một nửa trong nước máy để hở ngoài không khí; <b>Ống (4)</b> ngâm một nửa trong dung dịch muối ăn <code>NaCl 3.5%</code> để hở ngoài không khí. Sau 72 giờ, chiếc đinh sắt ở ống nghiệm nào bị gỉ nâu đỏ nặng nhất?',
        options: [
          { key: 'A', html: 'Ống nghiệm (1) — không khí khô có <code>CaCl₂</code> khan' },
          { key: 'B', html: 'Ống nghiệm (2) — nước cất đun sôi phủ dầu parafin' },
          { key: 'C', html: 'Ống nghiệm (3) — nước máy tiếp xúc không khí' },
          { key: 'D', html: 'Ống nghiệm (4) — dung dịch <code>NaCl 3.5%</code> tiếp xúc không khí' }
        ],
        correctOption: 'D',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích điều kiện cần &amp; đủ của quá trình ăn mòn gỉ sắt):</b> Sự tạo gỉ sắt hiđrat (<code>Fe₂O₃·nH₂O</code> màu nâu đỏ xốp) thực chất là quá trình oxi hóa điện hóa đòi hỏi sự có mặt <b>đồng thời</b> của cả hai tác nhân phản ứng là khí oxy (<code>O₂</code>) và nước/hơi ẩm (<code>H₂O</code>):</p>' +
          '<div class="math-block"><code>4Fe(r) + 3O₂(k) + 2nH₂O(l)</code> ' + rxn('chất điện li tăng tốc') + ' <code>2(Fe₂O₃·nH₂O)(r, gỉ nâu đỏ)</code></div>' +
          '<p>Khi trong màng nước trên bề mặt đinh sắt (vốn là hợp kim <code>Fe – C</code>) có hòa tan thêm chất điện li mạnh như muối ăn <code>NaCl</code>, các ion tự do <code>Na⁺</code> và <code>Cl⁻</code> làm tăng mạnh độ dẫn điện của dung dịch giữa cực âm (<code>Fe ⟶ Fe²⁺ + 2e</code>) và cực dương (<code>O₂ + 2H₂O + 4e ⟶ 4OH⁻</code>), đồng thời ion <code>Cl⁻</code> phá vỡ màng oxit thụ động khiến tốc độ ăn mòn điện hóa tăng vọt gấp nhiều lần nước ngọt.</p>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Ống (1) có khí <code>O₂</code> nhưng hạt <code>CaCl₂</code> khan đã hút kiệt hơi nước (thiếu <code>H₂O</code>), nên sau 72 giờ đinh sắt vẫn sáng bóng không bị gỉ.</li>' +
          '<li><b>Phương án B (SAI):</b> Ống (2) có dư <code>H₂O</code> nhưng việc đun sôi đã đuổi hết <code>O₂</code> hòa tan và lớp dầu parafin ngăn không cho <code>O₂</code> khí quyển khuếch tán xuống (thiếu <code>O₂</code>), nên đinh sắt cũng không bị gỉ.</li>' +
          '<li><b>Phương án C (SAI):</b> Ống (3) hội đủ cả <code>H₂O</code> và <code>O₂</code> nên đinh sắt bị gỉ rõ rệt (đặc biệt tại vạch tiếp giáp mặt thoáng nước – không khí), nhưng tốc độ gỉ vẫn <b>chậm hơn</b> Ống (4) do nước máy có nồng độ ion điện li thấp.</li>' +
          '<li><b>Phương án D (ĐÚNG):</b> Ống (4) vừa tiếp xúc đồng thời <code>O₂</code> và <code>H₂O</code>, vừa có chất điện li mạnh <code>NaCl 3.5%</code> (tương đương độ mặn nước biển) thúc đẩy dòng vi pin điện hóa cực mạnh, làm đinh sắt hóa gỉ nâu đỏ dày và nhanh nhất.</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 3 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'phys',
        topicId: 108,
        subExam: 3,
        sourceTag: 'RSC Junior Practical',
        promptHtml: 'Trong phòng thí nghiệm hóa học, kỹ thuật thu khí bằng phương pháp <b>đẩy nước</b> (dẫn ống thoát khí luồn vào miệng bình thu chứa đầy nước úp ngược trong chậu thủy tinh) chỉ áp dụng hiệu quả cho chất khí nào dưới đây ở điều kiện thường?',
        options: [
          { key: 'A', html: 'Khí amoniac (<code>NH₃</code>)' },
          { key: 'B', html: 'Khí hiđro clorua (<code>HCl</code>)' },
          { key: 'C', html: 'Khí oxi (<code>O₂</code>)' },
          { key: 'D', html: 'Khí nitơ đioxit (<code>NO₂</code>)' }
        ],
        correctOption: 'C',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích điều kiện vật lí &amp; hóa học của phép thu khí đẩy nước):</b> Muốn thu được một chất khí bằng phương pháp đẩy chỗ của nước trong chậu thủy tinh, chất khí đó bắt buộc phải thỏa mãn <b>đồng thời hai tiêu chuẩn</b>: (1) <b>Rất ít tan</b> trong nước ở nhiệt độ phòng; và (2) <b>Không phản ứng hóa học</b> với nước. Các khí tiêu biểu thu tốt bằng phương pháp đẩy nước gồm <code>O₂, H₂, N₂, CH₄, CO, C₂H₄, C₂H₂</code>.</p>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Khí amoniac <code>NH₃</code> tạo liên kết hiđro cực mạnh với nước nên tan kỷ lục (<code>1</code> thể tích nước ở <code>20 °C</code> hòa tan tới khoảng <code>700</code> thể tích khí <code>NH₃</code> và có cân bằng <code>NH₃ + H₂O</code> ' + eqRxn('') + ' <code>NH₄⁺ + OH⁻</code>); dẫn vào nước sẽ bị nước hút hết, thậm chí gây hiện tượng hút ngược nước vào ống đun!</li>' +
          '<li><b>Phương án B (SAI):</b> Khí hiđro clorua <code>HCl</code> phân cực mạnh và điện li hoàn toàn trong nước thành axit clohiđric (<code>1</code> thể tích nước hòa tan khoảng <code>500</code> thể tích <code>HCl</code>), không thể nổi bọt lên bình thu.</li>' +
          '<li><b>Phương án C (ĐÚNG):</b> Phân tử <code>O₂</code> không phân cực, hoàn toàn không phản ứng với nước và có độ tan rất nhỏ (ở <code>25 °C, 1 atm</code> chỉ khoảng <code>3.1 mL O₂</code> tan trong <code>100 mL H₂O</code>), nên bọt khí <code>O₂</code> dễ dàng nổi lên chiếm chỗ đẩy nước ra khỏi bình úp ngược.</li>' +
          '<li><b>Phương án D (SAI):</b> Khí màu nâu đỏ <code>NO₂</code> phản ứng hóa học ngay lập tức với nước theo phương trình <code>2NO₂ + H₂O</code> ' + rxn('') + ' <code>HNO₃ + HNO₂</code> (hoặc <code>3NO₂ + H₂O ⟶ 2HNO₃ + NO↑</code>), vừa làm mất khí <code>NO₂</code> vừa biến đổi thành khí không màu <code>NO</code>!</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'lab',
        topicId: 112,
        subExam: 3,
        sourceTag: 'Hóa Học Nước Cứng Tạm Thời',
        promptHtml: 'Một mẫu nước ngầm ở vùng núi đá vôi chứa các cation <code>Ca²⁺</code>, <code>Mg²⁺</code> đi kèm duy nhất một loại anion là <code>HCO₃⁻</code> (gọi là <b>nước cứng tạm thời</b>). Xét tính Đúng/Sai của các nhận định thực nghiệm sau:',
        statements: [
          { html: 'Khi giặt quần áo bằng xà phòng tự nhiên (chứa muối natri stearat <code>C₁₇H₃₅COONa</code>) trong mẫu nước ngầm này, ion <code>Ca²⁺</code> và <code>Mg²⁺</code> tạo kết tủa bết dính trên sợi vải làm giảm bọt và hao tốn xà phòng.', isTrue: true },
          { html: 'Đun sôi kỹ mẫu nước ngầm trên trước khi sử dụng sẽ làm muối hiđrocacbonat nhiệt phân tạo kết tủa <code>CaCO₃↓</code>, <code>MgCO₃↓</code> lắng xuống, giúp loại bỏ tính cứng tạm thời của nước.', isTrue: true },
          { html: 'Lớp cặn trắng bám dày dưới đáy ấm đun nước lâu ngày hoàn toàn trơ với axit nên không thể tẩy sạch bằng dung dịch giấm ăn (<code>CH₃COOH</code>) ấm.', isTrue: false },
          { html: 'Hòa tan trực tiếp một thìa muối ăn tinh khiết (<code>NaCl</code>) vào cốc nước cứng tạm thời sẽ kết tủa hết <code>Ca²⁺</code> và <code>Mg²⁺</code> để làm mềm nước trong cốc.', isTrue: false }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Phân tích bản chất hóa học của nước cứng tạm thời &amp; Các phản ứng khử cứng):</b> Nước cứng tạm thời chứa các muối tan <code>Ca(HCO₃)₂</code> và <code>Mg(HCO₃)₂</code>. Các phản ứng đặc trưng gồm tạo cặn xà phòng, nhiệt phân khi đun sôi và hòa tan cặn cacbonat bằng axit yếu:</p>' +
          '<div class="math-block"><code>Ca(HCO₃)₂(dd)</code> ' + rxn('t° sôi') + ' <code>CaCO₃(r)↓ + CO₂(k)↑ + H₂O(l)</code><br/><code>CaCO₃(r) + 2CH₃COOH(dd)</code> ' + rxn('') + ' <code>(CH₃COO)₂Ca(dd) + CO₂(k)↑ + H₂O(l)</code></div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Ion <code>Ca²⁺</code> và <code>Mg²⁺</code> trao đổi với gốc stearat của xà phòng tạo kết tủa trắng xám không tan <code>(C₁₇H₃₅COO)₂Ca↓</code> và <code>(C₁₇H₃₅COO)₂Mg↓</code> bám chặt vào thớ vải làm vải mục nhanh và mất khả năng tạo bọt giặt rửa.</li>' +
          '<li><b>b) [ĐÚNG]:</b> Gốc <code>HCO₃⁻</code> kém bền nhiệt, khi đun sôi sẽ phân hủy theo <code>2HCO₃⁻</code> ' + rxn('t°') + ' <code>CO₃²⁻ + CO₂↑ + H₂O</code>; ion <code>CO₃²⁻</code> lập tức kết hợp với <code>Ca²⁺, Mg²⁺</code> tách ra khỏi pha lỏng dưới dạng cặn rắn <code>CaCO₃↓, MgCO₃↓</code> làm nước trở thành nước mềm.</li>' +
          '<li><b>c) [SAI]:</b> Cặn đáy ấm có thành phần chính là <code>CaCO₃</code> và <code>MgCO₃</code> (muối của axit rất yếu <code>H₂CO₃</code>), nên khi ngâm với giấm ăn ấm (<code>CH₃COOH 5%</code>) hoặc dung dịch axit xitric (chanh) sẽ sủi bọt khí <code>CO₂</code> và tan hoàn toàn thành muối axetat/xitrat dễ rửa trôi — đây là phương pháp tẩy cặn ấm an toàn chuẩn mực trong đời sống!</li>' +
          '<li><b>d) [SAI]:</b> Nếu cho trực tiếp muối <code>NaCl</code> vào cốc nước, không xảy ra bất kỳ phản ứng kết tủa nào vì <code>CaCl₂</code> và <code>MgCl₂</code> đều tan rất tốt, nồng độ <code>Ca²⁺</code> và <code>Mg²⁺</code> tự do trong cốc giữ nguyên không đổi! (Lưu ý phân biệt: dung dịch <code>NaCl</code> đặc chỉ dùng để <i>rửa hoàn nguyên cột nhựa trao đổi cation</i> trong máy lọc nước chứ không phải thuốc thử kết tủa trực tiếp!).</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'analyt',
        topicId: 103,
        subExam: 2,
        sourceTag: 'Độ Tan & Kết Tinh Muối KNO₃',
        promptHtml: 'Biết độ tan của muối kali nitrat (<code>KNO₃</code>) trong nước ở <code>80 °C</code> là <code>S₈₀ = 169.0 g / 100 g H₂O</code> và ở <code>20 °C</code> giảm mạnh xuống còn <code>S₂₀ = 31.6 g / 100 g H₂O</code>. Trong phòng thí nghiệm, học sinh pha chế đúng <code>538.0 g</code> dung dịch <code>KNO₃</code> bão hòa ở <code>80 °C</code> rồi làm lạnh chậm xuống <code>20 °C</code> (giả sử nước không bay hơi và muối tách ra ở dạng tinh thể khan <code>KNO₃</code>). Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Trong <code>538.0 g</code> dung dịch <code>KNO₃</code> bão hòa ở <code>80 °C</code> ban đầu có chứa đúng <code>200.0 g</code> nước và <code>338.0 g</code> muối <code>KNO₃</code>.', isTrue: true },
          { html: 'Khi dung dịch đạt cân bằng bão hòa ở <code>20 °C</code>, khối lượng muối <code>KNO₃</code> tối đa còn lại trong pha dung dịch là <code>63.2 g</code>.', isTrue: true },
          { html: 'Khối lượng tinh thể <code>KNO₃</code> khan kết tinh tách ra dưới đáy cốc khi hạ từ <code>80 °C</code> xuống <code>20 °C</code> bằng <code>274.8 g</code>.', isTrue: true },
          { html: 'Nồng độ phần trăm <code>C%</code> của dung dịch nước cái bão hòa ở <code>20 °C</code> bằng đúng <code>31.6%</code>.', isTrue: false }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Phân tích tỉ lệ dung dịch bão hòa &amp; Bảo toàn dung môi nước khi kết tinh):</b> Theo định nghĩa độ tan ở <code>80 °C</code> (<code>S₈₀ = 169.0 g / 100 g H₂O</code>), cứ <code>100.0 g H₂O</code> hòa tan tối đa <code>169.0 g KNO₃</code> tạo thành <code>100.0 + 169.0 = 269.0 g</code> dung dịch bão hòa. Đối chiếu với khối lượng dung dịch đề cho <code>538.0 g = 2.00 × 269.0 g</code>:</p>' +
          '<div class="math-block"><code>m(H₂O) = 2.00 × 100.0 = 200.0 g</code> (bất biến!) &nbsp;;&nbsp; <code>m(KNO₃ ban đầu ở 80 °C) = 2.00 × 169.0 = 338.0 g</code></div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Từ hệ số tỉ lệ <code>538.0 ÷ 269.0 = 2.00</code>, lượng dung môi nước là <code>200.0 g</code> và lượng chất tan <code>KNO₃</code> ban đầu là <code>338.0 g</code> (tổng <code>200.0 + 338.0 = 538.0 g</code>).</li>' +
          '<li><b>b) [ĐÚNG]:</b> Do muối <code>KNO₃</code> kết tinh ở dạng khan (không ngậm nước) và không có hơi nước bay đi, lượng nước tự do ở <code>20 °C</code> vẫn giữ nguyên <code>200.0 g</code>, nên lượng <code>KNO₃</code> tối đa còn tan được ở <code>20 °C</code> là <code>m(KNO₃ tan ở 20 °C) = (200.0 ÷ 100.0) × 31.6 = 63.2 g</code>.</li>' +
          '<li><b>c) [ĐÚNG]:</b> Bảo toàn khối lượng muối <code>KNO₃</code> trước và sau làm lạnh cho khối lượng tinh thể tách ra: <code>m(KNO₃ kết tinh) = 338.0 − 63.2 = 274.8 g</code> (hiệu suất thu hồi kết tinh đạt tới <code>274.8 ÷ 338.0 ≈ 81.3%</code>!).</li>' +
          '<li><b>d) [SAI]:</b> Đây là bẫy nhầm lẫn khái niệm phổ biến nhất ở Cấp 1! Đại lượng <code>31.6</code> là <b>độ tan <code>S</code></b> (tính trên <code>100 g</code> nước), còn <b>nồng độ phần trăm <code>C%</code></b> phải chia cho tổng khối lượng dung dịch bão hòa: <code>C%<sub>bão hòa(20 °C)</sub> = [S₂₀ ÷ (100 + S₂₀)] × 100% = (31.6 ÷ 131.6) × 100% ≈ 24.01% ≠ 31.6%</code>!</li>' +
          '</ul>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 6 */
      {
        type: 'short',
        points: 1.0,
        domain: 'lab',
        topicId: 112,
        subExam: 1,
        sourceTag: 'RSC Top of the Bench',
        unit: 'mL',
        acceptedAnswers: ['118.5', '118,5', '118.50'],
        tolerance: { value: 118.5, relTol: 0.004, absTol: 0.15 },
        placeholder: 'Nhập thể tích khí còn lại (mL)...',
        promptHtml: 'Một hệ kín gồm hai xi-lanh thủy tinh nối qua ống thạch anh chứa lượng dư phoi đồng (<code>Cu</code>) sạch. Ở <code>25 °C, 1 atm</code>, hệ chứa đúng <code>150.0 mL</code> mẫu không khí khô (biết khí <code>O₂</code> chiếm đúng <code>21.0%</code> theo thể tích, phần còn lại là <code>N₂</code> và khí hiếm hoàn toàn trơ với đồng). Sau khi nung đỏ phoi đồng, bơm khí qua lại nhiều lần cho tới khi oxy phản ứng hết (<code>2Cu + O₂ ⟶ 2CuO</code>) rồi để hệ nguội hoàn toàn về <code>25 °C, 1 atm</code>, vạch chia trên xi-lanh chỉ thể tích khí còn lại bằng bao nhiêu <code>mL</code>?',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Phân tích thành phần thể tích pha khí:</b> Tổng thể tích mẫu không khí khô ban đầu đo ở điều kiện chuẩn thực nghiệm (<code>25 °C, 1 atm</code>) là <code>V<sub>đầu</sub> = 150.0 mL</code>, trong đó khí oxi hoạt động chiếm tỉ lệ thể tích <code>%V(O₂) = 21.0%</code>, còn hỗn hợp khí trơ đối với đồng nung nóng (<code>N₂</code>, <code>Ar</code>...) chiếm <code>100.0% − 21.0% = 79.0%</code>.</p>' +
          '<p><b>Bước 2: Phương trình hóa học &amp; Bảo toàn thể tích phần khí không phản ứng:</b> Do phoi đồng <code>Cu</code> lấy dư và bơm tuần hoàn đủ lâu, toàn bộ khí <code>O₂</code> chuyển hết sang pha rắn <code>CuO(r)</code> có thể tích không đáng kể:</p>' +
          '<div class="math-block"><code>2Cu(r) + O₂(k)</code> ' + rxn('t°') + ' <code>2CuO(r)</code> &nbsp;⇒&nbsp; <code>V(O₂ đã bị hấp thụ) = V<sub>đầu</sub> × 21.0%</code></div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số chi tiết ở cùng điều kiện <code>25 °C, 1 atm</code>:</b></p>' +
          '<div class="math-block"><code>V(O₂ phản ứng) = 150.0 mL ×</code> ' + frac('21.0', '100') + ' = <code>31.5 mL</code><br/><code>V<sub>khí còn lại</sub> = V<sub>đầu</sub> − V(O₂ phản ứng) = 150.0 − 31.5</code> = <b>118.5 mL</b></div>' +
          '<p><b>Bước 4: Kiểm chứng chéo &amp; Bẫy cần tránh:</b> Kiểm tra trực tiếp từ phần trăm khí trơ còn lại: <code>V<sub>sau</sub> = 150.0 × 79.0% = 150.0 × 0.79 = 118.5 mL</code>, và thử ngược <code>(150.0 − 118.5) ÷ 150.0 × 100% = 21.0%</code> (khớp 100%). <i>Bẫy thường gặp:</i> Điền nhầm chính thể tích oxy đã mất đi (<code>31.5 mL</code>) thay vì thể tích khí còn lại trên xi-lanh (<code>118.5 mL</code>)!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 7 */
      {
        type: 'short',
        points: 1.0,
        domain: 'lab',
        topicId: 112,
        subExam: 2,
        sourceTag: "Salters' Baking Lab",
        unit: '%',
        acceptedAnswers: ['75', '75.0', '75,0'],
        tolerance: { value: 75, relTol: 0.004, absTol: 0.15 },
        placeholder: 'Nhập % khối lượng NaHCO₃...',
        promptHtml: 'Một hộp bột nở làm bánh (baking soda <code>NaHCO₃</code>) mở nắp để lâu ngày bị chuyển hóa một phần thành sôđa khan <code>Na₂CO₃</code>. Để kiểm định chất lượng, học sinh cân chính xác <code>28.00 g</code> mẫu bột này đem nung ở <code>200 °C</code> đến khối lượng không đổi (<code>2NaHCO₃(r) ⟶ Na₂CO₃(r) + CO₂↑ + H₂O↑</code>; <code>Na₂CO₃</code> bền ở <code>200 °C</code>) thì thu được <code>20.25 g</code> chất rắn khan. Cho <code>Na = 23.0, H = 1.0, C = 12.0, O = 16.0</code>. Tính phần trăm khối lượng <code>NaHCO₃</code> còn lại trong mẫu bột trước khi đem nung (đơn vị <code>%</code>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Xác định độ giảm khối lượng chất rắn <code>Δm</code>:</b> Khối lượng mẫu hỗn hợp (<code>NaHCO₃ + Na₂CO₃</code>) trước khi nung là <code>m<sub>0</sub> = 28.00 g</code>, sau khi nung kiệt ở <code>200 °C</code> còn <code>m<sub>1</sub> = 20.25 g</code> (toàn bộ là <code>Na₂CO₃</code> khan). Với <code>M(NaHCO₃) = 23.0 + 1.0 + 12.0 + 48.0 = 84.0 g/mol</code>, <code>M(CO₂) = 44.0 g/mol</code> và <code>M(H₂O) = 18.0 g/mol</code>, độ giảm khối lượng chất rắn là <code>Δm = 28.00 − 20.25 = 7.75 g</code>.</p>' +
          '<p><b>Bước 2: Phương trình nhiệt phân &amp; Hệ thức tăng giảm khối lượng:</b> Ở <code>200 °C</code>, cả <code>CO₂</code> lẫn <code>H₂O</code> đều ở trạng thái khí/hơi bay hoàn toàn khỏi chén nung:</p>' +
          '<div class="math-block"><code>2NaHCO₃(r)</code> ' + rxn('200 °C') + ' <code>Na₂CO₃(r) + CO₂(k)↑ + H₂O(h)↑</code><br/>Cứ <code>2 mol NaHCO₃ (168.0 g)</code> phân hủy ⟶ rắn giảm <code>44.0 + 18.0 = 62.0 g</code> (tức <code>31.0 g</code> mỗi mol <code>NaHCO₃</code>)</div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Tìm số mol và khối lượng <code>NaHCO₃</code> nguyên chất trong mẫu <code>28.00 g</code>:</p>' +
          '<div class="math-block"><code>n(NaHCO₃)</code> = ' + frac('7.75 g', '31.0 g/mol') + ' = <code>0.250 mol</code> &nbsp;⇒&nbsp; <code>m(NaHCO₃) = 0.250 × 84.0 = 21.00 g</code><br/><code>%m(NaHCO₃)</code> = ' + frac('21.00 g', '28.00 g') + ' × 100% = <b>75.0%</b></div>' +
          '<p><b>Bước 4: Kiểm chứng bảo toàn nguyên tố Natri &amp; Bẫy cần tránh:</b> Trong mẫu đầu có <code>21.00 g NaHCO₃</code> (<code>0.250 mol</code>) và <code>28.00 − 21.00 = 7.00 g Na₂CO₃</code> có sẵn; sau khi nung, <code>0.250 mol NaHCO₃</code> tạo thêm <code>0.125 × 106.0 = 13.25 g Na₂CO₃</code>, nâng tổng rắn khan lên đúng <code>7.00 + 13.25 = 20.25 g</code> (khớp 100%!). <i>Bẫy thường gặp:</i> Quên rằng ở <code>200 °C</code> nước cũng bay hơi hết (chia nhầm <code>7.75 ÷ 44.0</code>) hoặc quên nhân hệ số <code>2</code> của <code>NaHCO₃</code>!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 8 */
      {
        type: 'short',
        points: 1.0,
        domain: 'phys',
        topicId: 111,
        subExam: 4,
        sourceTag: 'Nhiệt Ẩn Chuyển Thể 4 Giai Đoạn',
        unit: 'kJ',
        acceptedAnswers: ['303.3', '303,3', '303.30'],
        tolerance: { value: 303.3, relTol: 0.004, absTol: 0.2 },
        placeholder: 'Nhập tổng nhiệt lượng (kJ)...',
        promptHtml: 'Đun nóng <code>100.0 g</code> nước đá tinh khiết từ <code>−10.0 °C</code> ở áp suất chuẩn <code>1 atm</code> cho tới khi hóa hơi hoàn toàn thành hơi nước khô ở <code>100.0 °C</code>. Biết nhiệt dung riêng của nước đá <code>c<sub>đá</sub> = 2.10 J/(g·°C)</code>, nhiệt nóng chảy riêng ở <code>0 °C</code> là <code>λ = 334 J/g</code>, nhiệt dung riêng của nước lỏng <code>c<sub>nước</sub> = 4.18 J/(g·°C)</code> và nhiệt hóa hơi riêng ở <code>100 °C</code> là <code>L = 2260 J/g</code>. Tính tổng nhiệt lượng tối thiểu cần cung cấp cho toàn bộ quá trình (theo đơn vị <code>kJ</code>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Tách chuỗi chuyển thể thành 4 giai đoạn nhiệt động nối tiếp:</b> Khối lượng mẫu không đổi <code>m = 100.0 g</code> đi từ trạng thái rắn <code>−10.0 °C</code> sang hơi bão hòa khô <code>100.0 °C</code> bắt buộc phải trải qua 2 giai đoạn tăng nhiệt hiện (dùng <code>m · c · Δt</code>) xen kẽ 2 giai đoạn chuyển pha đẳng nhiệt (dùng ẩn nhiệt <code>m · λ</code> và <code>m · L</code>).</p>' +
          '<p><b>Bước 2: Phương trình tổng nhiệt lượng 4 giai đoạn:</b></p>' +
          '<div class="math-block"><code>Q<sub>tổng</sub> = Q₁(đá −10→0 °C) + Q₂(nóng chảy 0 °C) + Q₃(nước 0→100 °C) + Q₄(hóa hơi 100 °C)</code><br/><code>Q<sub>tổng</sub> = m · [c<sub>đá</sub> · 10.0 + λ + c<sub>nước</sub> · 100.0 + L]</code></div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số chi tiết (tính theo <code>J</code> rồi đổi sang <code>kJ</code>):</b></p>' +
          '<div class="math-block"><code>Q₁ = 100.0 × 2.10 × [0 − (−10.0)] = 2 100 J = 2.10 kJ</code><br/><code>Q₂ = 100.0 × 334 = 33 400 J = 33.40 kJ</code><br/><code>Q₃ = 100.0 × 4.18 × (100.0 − 0) = 41 800 J = 41.80 kJ</code><br/><code>Q₄ = 100.0 × 2260 = 226 000 J = 226.00 kJ</code><br/><code>Q<sub>tổng</sub> = 2.10 + 33.40 + 41.80 + 226.00</code> = <b>303.3 kJ</b></div>' +
          '<p><b>Bước 4: Kiểm chứng quy mô năng lượng &amp; Bẫy cần tránh:</b> Riêng giai đoạn hóa hơi <code>Q₄ = 226.00 kJ</code> chiếm tới <code>74.5%</code> tổng năng lượng vì phải tách hẳn các phân tử <code>H₂O</code> ra khỏi mọi liên kết hiđro của pha lỏng! <i>Bẫy chết người:</i> (1) Gộp tắt một công thức sai lầm <code>m · c<sub>nước</sub> · [100 − (−10)]</code> bỏ quên hai thềm ẩn nhiệt <code>Q₂, Q₄</code>; (2) Quên chia <code>1000</code> để đổi từ <code>J</code> (<code>303 300 J</code>) sang đơn vị <code>kJ</code> đề yêu cầu.</p>'
      }
    ]
  };

  const setC = {
    _extTag: EXT_MARKER,
    id: 'chem_exam_teen_2a',
    level: 2,
    sourceBadge: 'Vào 10 Chuyên Hóa & Vseros 8–9',
    title: 'Đề Thi Số 9 (Cấp 2): Chuyên Đề Vô Cơ Thiếu Niên: Thanh Kim Loại Δm, Pha Chế Oleum, Thang Tỉ Số H₃PO₄, Muối Nitrat & Tinh Chế Khí (Vào 10 Chuyên Hóa & Vseros 8–9)',
    subtitle: 'Oxi hóa hai nấc Fe + AgNO₃, thứ tự khử hỗn hợp kim loại – muối, chọn chất làm khô khí kỵ nhau, thang 3 mốc P₂O₅/H₃PO₄ + kiềm, quy đổi oxit trong H₂SO₄ đặc, muối axit và nhiệt phân nitrat.',
    description: 'Bộ đề chuyên sâu Hóa Vô cơ & Thực nghiệm phân tích theo chuẩn Tuyển sinh vào Lớp 10 Chuyên Hóa (KHTN, ĐHSP, PTNK, Ams) và All-Russian Olympiad (Vseros Khối 8–9): tập trung hóa giải các bẫy oxi hóa – khử nhiều nấc, oleum – axit đặc, muối photphat và tinh chế khí.',
    durationMinutes: 60,
    questions: [
      /* PHẦN I (Trắc nghiệm) — Câu 1 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'inorg',
        topicId: 209,
        subExam: 4,
        sourceTag: 'Vào 10 Chuyên KHTN',
        promptHtml: 'Cho từ từ đến hết <code>0.10 mol</code> bột sắt (<code>Fe</code>) vào cốc chứa dung dịch có <code>0.26 mol AgNO₃</code>, khuấy kỹ cho tới khi các phản ứng xảy ra hoàn toàn rồi lọc bỏ kết tủa bạc kim loại. Thành phần các muối tan có mặt trong dung dịch nước lọc là:',
        options: [
          { key: 'A', html: 'Chỉ có một muối <code>Fe(NO₃)₂</code> (<code>0.10 mol</code>).' },
          { key: 'B', html: 'Hai muối <code>Fe(NO₃)₂</code> (<code>0.04 mol</code>) và <code>Fe(NO₃)₃</code> (<code>0.06 mol</code>).' },
          { key: 'C', html: 'Hai muối <code>Fe(NO₃)₃</code> (<code>0.10 mol</code>) và <code>AgNO₃</code> dư.' },
          { key: 'D', html: 'Hai muối <code>Fe(NO₃)₂</code> (<code>0.10 mol</code>) và <code>AgNO₃</code> dư (<code>0.06 mol</code>).' }
        ],
        correctOption: 'B',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích thang tỉ số mol <code>T = n(Ag⁺) ÷ n(Fe)</code> trên dãy điện hóa hai cặp <code>Fe²⁺/Fe</code> và <code>Fe³⁺/Fe²⁺</code>):</b> Trong dãy điện hóa, cặp <code>Ag⁺/Ag</code> (<code>+0.80 V</code>) đứng sau cả <code>Fe²⁺/Fe</code> (<code>−0.44 V</code>) lẫn <code>Fe³⁺/Fe²⁺</code> (<code>+0.77 V</code>), nên phản ứng diễn ra nghiêm ngặt qua <b>hai nấc nối tiếp</b> ứng với hai mốc tỉ số <code>2</code> và <code>3</code>. Ta có <code>T = 0.26 ÷ 0.10 = 2.60</code> nằm giữa khoảng <code>(2, 3)</code>:</p>' +
          '<div class="math-block">Nấc 1: <code>Fe + 2AgNO₃</code> ' + rxn('') + ' <code>Fe(NO₃)₂ + 2Ag↓</code> &nbsp; (<code>0.10 mol Fe</code> tiêu thụ <code>0.20 mol Ag⁺</code> ⟶ <code>0.10 mol Fe²⁺</code>)<br/>Nấc 2: <code>Fe(NO₃)₂ + AgNO₃<sub>dư</sub></code> ' + rxn('') + ' <code>Fe(NO₃)₃ + Ag↓</code> &nbsp; (<code>0.06 mol Ag⁺</code> dư oxi hóa tiếp <code>0.06 mol Fe²⁺</code>)</div>' +
          '<p>Sau Nấc 2, toàn bộ <code>0.26 mol AgNO₃</code> phản ứng hết sạch, tạo <code>0.06 mol Fe(NO₃)₃</code> và lượng muối sắt(II) còn lại trong dung dịch là <code>0.10 − 0.06 = 0.04 mol Fe(NO₃)₂</code>.</p>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Chỉ đúng khi <code>n(AgNO₃) = 0.20 mol</code> (tỉ lệ <code>2 : 1</code>); ở đây còn dư <code>0.06 mol Ag⁺</code> sẽ không dừng lại ở sắt(II).</li>' +
          '<li><b>Phương án B (ĐÚNG):</b> Bảo toàn nguyên tố sắt (<code>0.04 + 0.06 = 0.10 mol</code>) và bảo toàn gốc nitrat / electron (<code>0.04 × 2 + 0.06 × 3 = 0.08 + 0.18 = 0.26 mol = n(Ag↓)</code>) khớp tuyệt đối 100%.</li>' +
          '<li><b>Phương án C (SAI):</b> Muốn chuyển hết <code>0.10 mol Fe</code> lên <code>Fe(NO₃)₃</code> và còn dư <code>AgNO₃</code> thì lượng <code>AgNO₃</code> ban đầu phải lớn hơn <code>3 × 0.10 = 0.30 mol</code> (trong khi đề chỉ cho <code>0.26 mol</code>).</li>' +
          '<li><b>Phương án D (SAI):</b> Đây là bẫy chết người nhất của học sinh lớp 9! Hai muối <code>Fe(NO₃)₂</code> và <code>AgNO₃</code> <b>không bao giờ cùng tồn tại</b> trong một dung dịch vì chúng tự phản ứng oxi hóa – khử ngay với nhau theo Nấc 2 tạo <code>Fe(NO₃)₃ + Ag↓</code>!</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 2 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'lab',
        topicId: 213,
        subExam: 2,
        sourceTag: 'Vseros Lớp 8–9',
        promptHtml: 'Trong thực nghiệm điều chế khí amoniac (<code>NH₃</code>) từ muối amoni và kiềm đun nóng, luồng khí <code>NH₃</code> thoát ra thường bị lẫn hơi nước. Hóa chất rắn nào dưới đây được phép nhồi vào ống chữ U để <b>làm khô</b> khí <code>NH₃</code> mà không giữ mất khí cần thu?',
        options: [
          { key: 'A', html: 'Điphotpho pentaoxit khan (<code>P₂O₅</code>)' },
          { key: 'B', html: 'Vôi sống mới nung (<code>CaO</code>) hoặc <code>KOH</code> rắn' },
          { key: 'C', html: 'Đồng(II) sunfat khan (<code>CuSO₄</code>)' },
          { key: 'D', html: 'Canxi clorua khan (<code>CaCl₂</code>)' }
        ],
        correctOption: 'B',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích quy tắc tương thích hóa học của chất làm khô khí):</b> Chất dùng để làm khô một khí bắt buộc phải: (i) háo nước mạnh; và (ii) <b>tuyệt đối không phản ứng</b> (trung hòa axit–bazơ hoặc tạo phức phối trí) với chính khí cần làm khô. Vì <code>NH₃</code> là một khí có tính <b>bazơ</b> và có cặp electron tự do trên nguyên tử nitơ rất dễ tạo phức ammin với các cation kim loại (<code>Ca²⁺, Cu²⁺, Zn²⁺, Ag⁺</code>), nên chỉ được dùng chất làm khô mang bản chất <b>kiềm/oxit bazơ của kim loại kiềm – kiềm thổ</b> (như <code>CaO, KOH, NaOH</code> rắn hoặc vôi tôi – xút).</p>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> <code>P₂O₅</code> gặp hơi ẩm tạo màng axit photphoric <code>H₃PO₄</code> lập tức trung hòa giữ chặt toàn bộ khí bazơ <code>NH₃</code> thành muối amoni photphat rắn (<code>(NH₄)₂HPO₄, NH₄H₂PO₄</code>).</li>' +
          '<li><b>Phương án B (ĐÚNG):</b> Vôi sống <code>CaO</code> (cũng như <code>KOH</code> rắn) hút sạch hơi nước theo phản ứng <code>CaO(r) + H₂O(h)</code> ' + rxn('') + ' <code>Ca(OH)₂(r)</code>; môi trường bazơ mạnh đẩy cân bằng giải phóng hoàn toàn khí <code>NH₃</code> khô tinh khiết đi ra ngoài.</li>' +
          '<li><b>Phương án C (SAI):</b> Bột <code>CuSO₄</code> khan màu trắng không chỉ hút nước mà còn phối trí mạnh với <code>NH₃</code> tạo phức chất rắn màu xanh thẫm đặc trưng <code>[Cu(NH₃)₄]SO₄</code> giữ mất khí amoniac.</li>' +
          '<li><b>Phương án D (SAI):</b> Bẫy kinh điển nhất trong các đề Vseros và Chuyên Hóa! Tuy <code>CaCl₂</code> khan là muối trung tính dùng làm khô được hầu hết các khí thông thường, nhưng riêng với <code>NH₃</code>, nó phản ứng tạo tinh thể phức cộng rắn bền <code>CaCl₂ + 8NH₃(k)</code> ' + rxn('') + ' <code>CaCl₂·8NH₃(r)</code> nên bị cấm tuyệt đối khi làm khô <code>NH₃</code>!</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 3 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'inorg',
        topicId: 214,
        subExam: 2,
        sourceTag: 'Chuyên ĐHSP Hà Nội',
        promptHtml: 'Hòa tan hoàn toàn <code>0.15 mol</code> điphotpho pentaoxit (<code>P₂O₅</code>) vào cốc dung dịch chứa <code>0.70 mol KOH</code>, khuấy đều đến khi phản ứng kết thúc hoàn toàn thu được dung dịch trong suốt <code>X</code>. Thành phần các chất tan có trong dung dịch <code>X</code> là:',
        options: [
          { key: 'A', html: '<code>K₃PO₄</code> (<code>0.15 mol</code>) và <code>KOH</code> dư (<code>0.25 mol</code>)' },
          { key: 'B', html: '<code>KH₂PO₄</code> (<code>0.20 mol</code>) và <code>K₂HPO₄</code> (<code>0.10 mol</code>)' },
          { key: 'C', html: '<code>K₂HPO₄</code> (<code>0.20 mol</code>) và <code>K₃PO₄</code> (<code>0.10 mol</code>)' },
          { key: 'D', html: 'Chỉ có một muối duy nhất <code>K₂HPO₄</code> (<code>0.30 mol</code>)' }
        ],
        correctOption: 'C',
        explanationHtml:
          '<p><b>Bước 1 (Quy đổi <code>P₂O₅</code> về <code>H₃PO₄</code> theo bảo toàn Photpho &amp; Lập tỉ số <code>T</code>):</b> Khi cho <code>P₂O₅</code> vào dung dịch kiềm nước, mỗi phân tử <code>P₂O₅</code> chứa <code>2</code> nguyên tử <code>P</code> nên hiđrat hóa sinh ra <b><code>2</code> phân tử <code>H₃PO₄</code></b>: <code>P₂O₅ + 3H₂O</code> ' + rxn('') + ' <code>2H₃PO₄</code>. Do đó <code>n(H₃PO₄) = 2 · n(P₂O₅) = 2 × 0.15 = 0.30 mol</code>! Lập tỉ số định vùng trên thang ba nấc <code>1 — 2 — 3</code>:</p>' +
          '<div class="math-block"><code>T</code> = ' + frac('n(KOH)', 'n(H₃PO₄)') + ' = ' + frac('0.70', '0.30') + ' = ' + frac('7', '3') + ' ≈ <code>2.33</code> &nbsp; (<code>2 &lt; T &lt; 3</code>) &nbsp;⇒&nbsp; Tạo <code>K₂HPO₄ (a mol)</code> và <code>K₃PO₄ (b mol)</code></div>' +
          '<p>Giải hệ phương trình bảo toàn Photpho và bảo toàn Kali: <code>a + b = 0.30</code> và <code>2a + 3b = 0.70</code> suy ra ngay <code>b = 0.70 − 2 × 0.30 = 0.10 mol K₃PO₄</code> và <code>a = 0.30 − 0.10 = 0.20 mol K₂HPO₄</code>.</p>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Mắc đúng bẫy quên nhân hệ số <code>2</code> của <code>P₂O₅</code>! Học sinh tưởng <code>0.15 mol P₂O₅</code> chỉ tương đương <code>0.15 mol H₃PO₄</code> nên tính sai <code>T = 0.70 ÷ 0.15 = 4.67 &gt; 3</code> và kết luận nhầm còn dư <code>0.70 − 0.45 = 0.25 mol KOH</code>.</li>' +
          '<li><b>Phương án B (SAI):</b> Cặp muối <code>KH₂PO₄</code> và <code>K₂HPO₄</code> chỉ hình thành khi <code>1 &lt; T &lt; 2</code> (ứng với tổng số mol <code>KOH</code> chỉ nằm trong khoảng từ <code>0.30 mol</code> đến <code>0.60 mol</code>).</li>' +
          '<li><b>Phương án C (ĐÚNG):</b> Thỏa mãn đồng thời cả bảo toàn nguyên tố <code>P</code> (<code>0.20 + 0.10 = 0.30 = 2 × 0.15 mol</code>) và bảo toàn nguyên tố <code>K</code> (<code>2 × 0.20 + 3 × 0.10 = 0.70 mol</code>).</li>' +
          '<li><b>Phương án D (SAI):</b> Để tạo duy nhất <code>0.30 mol K₂HPO₄</code> thì tỉ số <code>T</code> phải bằng đúng mốc nguyên <code>2.00</code>, tức lượng <code>KOH</code> chỉ là <code>0.60 mol</code> chứ không phải <code>0.70 mol</code>.</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'lab',
        topicId: 213,
        subExam: 1,
        sourceTag: 'Dây Chuyền Điều Chế & Tinh Chế Khí Clo',
        promptHtml: 'Trong phòng thí nghiệm, học sinh điều chế khí clo khô tinh khiết bằng cách đun nóng nhẹ <code>MnO₂</code> với dung dịch <code>HCl</code> đặc (<code>MnO₂ + 4HCl ⟶ MnCl₂ + Cl₂↑ + 2H₂O</code>). Luồng khí thoát ra khỏi bình cầu (chứa <code>Cl₂</code> lẫn khí <code>HCl</code> bay hơi và hơi nước) được dẫn tuần tự qua <b>Bình (1)</b> đựng dung dịch <code>NaCl</code> bão hòa, sang <b>Bình (2)</b> đựng <code>H₂SO₄</code> đặc, rồi thu vào <b>Bình (3)</b> đặt đứng có nút bông tẩm dung dịch <code>NaOH</code> ở miệng bình. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Bình (1) chứa dung dịch <code>NaCl</code> bão hòa giúp hấp thụ sạch khí <code>HCl</code> bay hơi theo, đồng thời hạn chế sự hòa tan của khí <code>Cl₂</code> nhờ nồng độ ion <code>Cl⁻</code> cao đẩy cân bằng <code>Cl₂ + H₂O ⇌ H⁺ + Cl⁻ + HClO</code> sang chiều nghịch.', isTrue: true },
          { html: 'Nếu đổi chỗ lắp Bình (2) (<code>H₂SO₄</code> đặc) lên trước Bình (1) (dung dịch <code>NaCl</code> bão hòa) thì khí <code>Cl₂</code> thu được trong Bình (3) vẫn khô hoàn toàn.', isTrue: false },
          { html: 'Ở Bình (3), khí <code>Cl₂</code> được thu bằng phương pháp đẩy không khí với bình đặt đứng và ống dẫn khí cắm sâu sát đáy bình vì <code>Cl₂</code> nặng gấp khoảng <code>2.45</code> lần không khí.', isTrue: true },
          { html: 'Nút bông tẩm dung dịch <code>NaOH</code> ở miệng Bình (3) có tác dụng khóa độc, ngăn khí <code>Cl₂</code> dư phát tán ra phòng thí nghiệm thông qua phản ứng <code>Cl₂ + 2NaOH ⟶ NaCl + NaClO + H₂O</code>.', isTrue: true }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Phân tích nguyên tắc thiết kế dây chuyền tinh chế khí 3 công đoạn Rửa tạp chất ⟶ Làm khô ⟶ Thu &amp; Khóa độc):</b> Trong mọi hệ điều chế khí từ dung dịch nước đun nóng, nguyên tắc bất di bất dịch là phải <b>rửa tạp chất khí bằng dung dịch nước trước, làm khô bằng chất hút ẩm khan ở bước cuối cùng</b> trước khi đưa vào bình thu. Khí <code>Cl₂</code> có <code>M = 71.0 g/mol</code> (tỉ khối so với không khí <code>71.0 ÷ 29.0 ≈ 2.45 &gt; 1</code>) và là khí độc đường hô hấp.</p>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Khí <code>HCl</code> phân cực rất mạnh nên vẫn tan hoàn toàn trong phần nước của dung dịch <code>NaCl</code> bão hòa; trái lại, nồng độ <code>Cl⁻</code> bão hòa (<code>≈ 5.4 M</code>) theo nguyên lí chuyển dịch cân bằng Le Chatelier đã ức chế phản ứng thuận nghịch <code>Cl₂ + H₂O</code> ' + eqRxn('') + ' <code>H⁺ + Cl⁻ + HClO</code>, giúp thu hồi tối đa khí <code>Cl₂</code>.</li>' +
          '<li><b>b) [SAI]:</b> Nếu đảo <code>H₂SO₄</code> đặc lên trước, khí tuy được làm khô tạm thời nhưng ngay sau đó lại sục qua dung dịch nước <code>NaCl</code> ở Bình (1) nên luồng khí <code>Cl₂</code> thoát ra sẽ mang theo hơi nước bão hòa trở nên <b>ẩm ướt trở lại</b>! Nguyên tắc bắt buộc: <b>Rửa khí trước – Làm khô sau</b>.</li>' +
          '<li><b>c) [ĐÚNG]:</b> Vì <code>d(Cl₂/kk) ≈ 2.45 &gt; 1</code>, khí <code>Cl₂</code> nặng hơn hẳn không khí nên phải đặt đứng bình thu, đưa ống dẫn chạm sát đáy để lớp khí vàng lục <code>Cl₂</code> dâng từ đáy lên đẩy dần không khí nhẹ hơn thoát ra phía miệng bình.</li>' +
          '<li><b>d) [ĐÚNG]:</b> Khi bình (3) đã đầy, khí <code>Cl₂</code> tràn lên miệng bình gặp ngay bông tẩm kiềm bị chuyển hóa tức thời thành hỗn hợp muối không bay hơi (nước Javen <code>NaCl + NaClO</code>), đảm bảo an toàn tuyệt đối cho phòng thí nghiệm.</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'inorg',
        topicId: 214,
        subExam: 4,
        sourceTag: 'Ba Phân Vùng Nhiệt Phân Muối Nitrat',
        promptHtml: 'Thực hiện nung phân hủy hoàn toàn <code>0.10 mol</code> mỗi muối nitrat khan riêng biệt trong ống thạch anh: <b>Mẫu (1)</b> là <code>KNO₃</code>; <b>Mẫu (2)</b> là <code>Mg(NO₃)₂</code>; và <b>Mẫu (3)</b> là <code>AgNO₃</code> (cho <code>K = 39.0, Mg = 24.0, Ag = 108.0, N = 14.0, O = 16.0</code>). Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Cả ba muối <code>KNO₃</code>, <code>Mg(NO₃)₂</code> và <code>AgNO₃</code> khi nhiệt phân hoàn toàn đều để lại chất rắn là oxit kim loại tương ứng (<code>K₂O</code>, <code>MgO</code> và <code>Ag₂O</code>).', isTrue: false },
          { html: 'Hỗn hợp khí thoát ra từ Mẫu (2) <code>Mg(NO₃)₂</code> có tỉ lệ số mol <code>n(NO₂) : n(O₂) = 4 : 1</code>; nếu dẫn toàn bộ hỗn hợp khí này sục chậm vào nước cất thì phản ứng vừa hết tạo dung dịch <code>HNO₃</code> không còn khí dư.', isTrue: true },
          { html: 'Nếu dẫn toàn bộ hỗn hợp khí thoát ra từ Mẫu (3) <code>AgNO₃</code> vào nước cất lấy dư cho phản ứng hoàn toàn thì sau cùng vẫn còn dư <code>0.025 mol</code> khí <code>O₂</code> không bị hấp thụ.', isTrue: true },
          { html: 'Khối lượng chất rắn khan thu được sau khi nung hoàn toàn <code>0.10 mol Mg(NO₃)₂</code> ở Mẫu (2) bằng <code>4.00 g</code>.', isTrue: true }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Phân tích quy luật 3 phân vùng nhiệt phân muối nitrat theo dãy hoạt động hóa học):</b> Sản phẩm rắn của phản ứng nhiệt phân muối nitrat phụ thuộc chặt chẽ vào vị trí của cation kim loại trong dãy hoạt động:</p>' +
          '<div class="math-block">Vùng 1 (trước <code>Mg</code>): <code>2KNO₃</code> ' + rxn('t°') + ' <code>2KNO₂(r) + O₂↑</code><br/>Vùng 2 (từ <code>Mg</code> đến <code>Cu</code>): <code>2Mg(NO₃)₂</code> ' + rxn('t°') + ' <code>2MgO(r) + 4NO₂↑ + O₂↑</code><br/>Vùng 3 (sau <code>Cu</code>): <code>2AgNO₃</code> ' + rxn('t°') + ' <code>2Ag(r) + 2NO₂↑ + O₂↑</code></div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [SAI]:</b> Ba muối đại diện cho 3 vùng khác hẳn nhau: <code>KNO₃</code> dừng ở muối nitrit <code>KNO₂</code>; chỉ <code>Mg(NO₃)₂</code> tạo oxit <code>MgO</code>; còn <code>AgNO₃</code> tạo kim loại bạc tự do <code>Ag</code> (vì <code>Ag₂O</code> bị phân hủy ngay ở trên <code>200 °C</code>!).</li>' +
          '<li><b>b) [ĐÚNG]:</b> Từ phương trình nhiệt phân <code>Mg(NO₃)₂</code>, tỉ lệ khí sinh ra là <code>n(NO₂) : n(O₂) = 4 : 1</code> (cụ thể <code>0.20 mol NO₂</code> và <code>0.050 mol O₂</code>), khớp chính xác tỉ lệ vàng của phản ứng tái tạo axit <code>4NO₂ + O₂ + 2H₂O</code> ' + rxn('') + ' <code>4HNO₃</code> nên toàn bộ khí bị nước hấp thụ hết sạch!</li>' +
          '<li><b>c) [ĐÚNG]:</b> Nhiệt phân <code>0.10 mol AgNO₃</code> sinh ra <code>0.10 mol NO₂</code> và <code>0.050 mol O₂</code> (tỉ lệ <code>2 : 1</code>). Khi sục vào nước theo <code>4NO₂ + O₂ + 2H₂O ⟶ 4HNO₃</code>, <code>0.10 mol NO₂</code> chỉ tiêu thụ hết <code>0.10 ÷ 4 = 0.025 mol O₂</code>, do đó còn dư lại đúng <code>0.050 − 0.025 = 0.025 mol O₂</code> thoát ra ngoài!</li>' +
          '<li><b>d) [ĐÚNG]:</b> Bảo toàn nguyên tố Magie: <code>n(MgO) = n(Mg(NO₃)₂) = 0.10 mol</code>, với <code>M(MgO) = 24.0 + 16.0 = 40.0 g/mol ⇒ m(MgO) = 0.10 × 40.0 = 4.00 g</code>.</li>' +
          '</ul>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 6 */
      {
        type: 'short',
        points: 1.0,
        domain: 'inorg',
        topicId: 209,
        subExam: 3,
        sourceTag: 'Vào 10 Chuyên Hóa',
        unit: 'g',
        acceptedAnswers: ['15.2', '15.20', '15,2', '15,20'],
        tolerance: { value: 15.2, relTol: 0.004, absTol: 0.05 },
        placeholder: 'Nhập khối lượng chất rắn X (g)...',
        promptHtml: 'Cho hỗn hợp bột kim loại gồm <code>1.44 g Mg</code> (<code>Mg = 24.0</code>) và <code>3.36 g Fe</code> (<code>Fe = 56.0</code>) vào <code>200 mL</code> dung dịch chứa đồng thời <code>AgNO₃ 0.50 M</code> và <code>Cu(NO₃)₂ 0.30 M</code>. Khuấy đều cho tới khi các phản ứng xảy ra hoàn toàn, lọc tách phần không tan, rửa sạch và sấy khô thu được <code>m</code> gam chất rắn <code>X</code>. Cho <code>Ag = 108.0, Cu = 64.0</code>. Tính giá trị của <code>m</code> (theo đơn vị <code>g</code>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol các chất khử – chất oxi hóa:</b> Phía hỗn hợp kim loại (chất khử, ưu tiên <code>Mg</code> mạnh hơn phản ứng trước <code>Fe</code>): <code>n(Mg) = 1.44 ÷ 24.0 = 0.060 mol</code> và <code>n(Fe) = 3.36 ÷ 56.0 = 0.060 mol</code>. Phía cation trong <code>0.200 L</code> dung dịch (chất oxi hóa, ưu tiên <code>Ag⁺</code> mạnh hơn phản ứng trước <code>Cu²⁺</code>): <code>n(Ag⁺) = 0.200 × 0.50 = 0.100 mol</code> và <code>n(Cu²⁺) = 0.200 × 0.30 = 0.060 mol</code>.</p>' +
          '<p><b>Bước 2: Bảo toàn electron &amp; Xác định điểm dừng trên dãy điện hóa:</b> Tổng số mol electron tối đa để khử sạch toàn bộ <code>Ag⁺</code> và <code>Cu²⁺</code> về kim loại tự do là <code>n<sub>e(nhận max)</sub> = 1 · n(Ag⁺) + 2 · n(Cu²⁺) = 0.100 + 2 × 0.060 = 0.220 mol</code>. Đối chiếu khả năng nhường electron của kim loại:</p>' +
          '<div class="math-block"><code>Mg ⟶ Mg²⁺ + 2e</code> : <code>0.060 mol Mg</code> nhường <code>0.120 mol e</code> (<code>Mg</code> tan hết sạch)<br/>Phần electron còn lại do <code>Fe ⟶ Fe²⁺ + 2e</code> đảm nhận: <code>n<sub>e(Fe nhường)</sub> = 0.220 − 0.120 = 0.100 mol</code><br/>⇒ <code>n(Fe phản ứng) = 0.100 ÷ 2 = 0.050 mol &lt; 0.060 mol</code> &nbsp;⇒&nbsp; <b><code>Fe</code> còn dư <code>0.010 mol</code>!</b></div>' +
          '<p>(Lưu ý: vì còn kim loại <code>Fe</code> dư nên không thể có muối <code>Fe³⁺</code> trong dung dịch sau cùng!).</p>' +
          '<p><b>Bước 3: Biến đổi &amp; Cộng khối lượng 3 kim loại trong chất rắn <code>X</code>:</b> Chất rắn <code>X</code> gồm toàn bộ <code>Ag</code>, toàn bộ <code>Cu</code> vừa bị đẩy ra và phần <code>Fe</code> chưa phản ứng:</p>' +
          '<div class="math-block"><code>m(X) = m(Ag) + m(Cu) + m(Fe dư) = 0.100×108.0 + 0.060×64.0 + 0.010×56.0 = 10.80 + 3.84 + 0.56</code> = <b>15.20 g</b></div>' +
          '<p><b>Bước 4: Kiểm chứng bảo toàn khối lượng kim loại – cation &amp; Bẫy cần tránh:</b> Tổng khối lượng phần kim loại đầu + ion kim loại đầu là <code>(1.44 + 3.36) + (10.80 + 3.84) = 19.44 g</code>; trừ phần cation đi vào dung dịch cuối (<code>0.060 mol Mg²⁺ + 0.050 mol Fe²⁺ = 1.44 + 2.80 = 4.24 g</code>) được <code>19.44 − 4.24 = 15.20 g</code> (khớp 100%). <i>Bẫy thường gặp:</i> Quên cộng <code>0.56 g Fe</code> còn dư vào chất rắn <code>X</code> (chỉ tính <code>Ag + Cu = 14.64 g</code>) hoặc cho <code>Fe</code> lên nhầm <code>Fe³⁺</code> khi vẫn còn <code>Fe</code> dư!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 7 */
      {
        type: 'short',
        points: 1.0,
        domain: 'analyt',
        topicId: 210,
        subExam: 3,
        sourceTag: 'Quy Đổi Oxit & Bảo Toàn Gốc Sunfat',
        unit: 'g',
        acceptedAnswers: ['52.8', '52.80', '52,8', '52,80'],
        tolerance: { value: 52.8, relTol: 0.004, absTol: 0.08 },
        placeholder: 'Nhập khối lượng muối sunfat khan (g)...',
        promptHtml: 'Hòa tan hoàn toàn <code>19.20 g</code> hỗn hợp rắn gồm <code>Fe</code>, <code>Fe₃O₄</code> và <code>CuO</code> (trong đó nguyên tố oxi chiếm đúng <code>2.40 g</code>) bằng dung dịch <code>H₂SO₄</code> đặc, nóng (lấy dư), thu được <code>0.225 mol</code> khí <code>SO₂</code> (sản phẩm khử duy nhất của <code>S⁺⁶</code>) và dung dịch chỉ chứa các muối sunfat trung hòa. Cô cạn phần muối sunfat trung hòa thu được bao nhiêu gam muối khan (cho <code>S = 32.0, O = 16.0</code>)?',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi hỗn hợp rắn về nguyên tử <code>(Kim loại + O)</code>:</b> Trong <code>19.20 g</code> hỗn hợp đầu có <code>m(O) = 2.40 g ⇒ n(O) = 2.40 ÷ 16.0 = 0.150 mol</code>, suy ra tổng khối lượng phần kim loại nguyên chất (<code>Fe, Cu</code>) là <code>m<sub>KL</sub> = 19.20 − 2.40 = 16.80 g</code>. Khí thoát ra là <code>n(SO₂) = 0.225 mol</code>; gốc sunfat có <code>M(SO₄²⁻) = 32.0 + 4 × 16.0 = 96.0 g/mol</code>.</p>' +
          '<p><b>Bước 2: Thiết lập hệ thức Bảo toàn Electron &amp; Bảo toàn Điện tích tạo muối:</b> Quy đổi quá trình oxi hóa – khử: toàn bộ electron kim loại nhường (để biến thành cation <code>Fe³⁺, Cu²⁺</code> trong muối) được nhận bởi nguyên tử <code>O</code> trong oxit (<code>O + 2e ⟶ O²⁻</code>) và lưu huỳnh <code>S⁺⁶</code> (<code>S⁺⁶ + 2e ⟶ S⁺⁴</code>). Trong muối sunfat trung hòa, tổng điện tích dương của cation kim loại bằng tổng điện tích âm của <code>SO₄²⁻</code>:</p>' +
          '<div class="math-block"><code>n<sub>e(KL nhường)</sub> = 2 · n(O) + 2 · n(SO₂) = 2 · n(SO₄²⁻<sub>trong muối</sub>)</code><br/>⇒ <code>n(SO₄²⁻<sub>trong muối</sub>) = n(O) + n(SO₂) = 0.150 + 0.225 = 0.375 mol</code></div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số tính khối lượng muối sunfat khan:</b></p>' +
          '<div class="math-block"><code>m<sub>muối sunfat</sub> = m<sub>KL</sub> + 96.0 · n(SO₄²⁻<sub>trong muối</sub>) = 16.80 + 96.0 × 0.375 = 16.80 + 36.00</code> = <b>52.80 g</b></div>' +
          '<p><b>Bước 4: Kiểm chứng độc lập bằng Bảo toàn Nguyên tố Lưu huỳnh &amp; Khối lượng:</b> Tổng axit đã phản ứng là <code>n(H₂SO₄ pư) = n(SO₄²⁻ muối) + n(SO₂) = 0.375 + 0.225 = 0.600 mol ⇒ n(H₂O) = 0.600 mol</code>. Bảo toàn khối lượng toàn phương trình: <code>19.20 + 0.600×98.0 − 0.225×64.0 − 0.600×18.0 = 19.20 + 58.80 − 14.40 − 10.80 = 52.80 g</code> (khớp tuyệt đối 100%!). <i>Bẫy cần tránh:</i> Dùng công thức của kim loại đơn chất <code>m<sub>KL</sub> + 96 · n(SO₂)</code> mà bỏ quên lượng gốc sunfat trung hòa oxit <code>96 · n(O)</code>!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 8 */
      {
        type: 'short',
        points: 1.0,
        domain: 'inorg',
        topicId: 214,
        subExam: 3,
        sourceTag: 'Vseros & Muối Axit Trao Đổi Kép',
        unit: 'g',
        acceptedAnswers: ['264.12', '264,12'],
        tolerance: { value: 264.12, relTol: 0.003, absTol: 0.08 },
        placeholder: 'Nhập khối lượng dd nước lọc (g)...',
        promptHtml: 'Trộn lẫn <code>150.0 g</code> dung dịch chứa <code>0.12 mol Ba(HCO₃)₂</code> với <code>150.0 g</code> dung dịch chứa <code>0.18 mol NaHSO₄</code> ở nhiệt độ thường, khuấy kỹ cho bọt khí <code>CO₂</code> thoát hết hoàn toàn khỏi dung dịch (bỏ qua lượng hơi nước bay theo khí) rồi lọc bỏ toàn bộ kết tủa trắng <code>BaSO₄↓</code>. Cho <code>Ba = 137.0, S = 32.0, C = 12.0, O = 16.0, Na = 23.0, H = 1.0</code>. Tính khối lượng phần dung dịch nước lọc thu được sau phản ứng (theo đơn vị <code>g</code>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Phân li hoàn toàn thành các ion phản ứng độc lập:</b> Tổng khối lượng hai dung dịch đem trộn là <code>m<sub>dd đầu</sub> = 150.0 + 150.0 = 300.0 g</code>. Trong nước, muối <code>Ba(HCO₃)₂</code> cung cấp <code>n(Ba²⁺) = 0.12 mol</code> và <code>n(HCO₃⁻) = 2 × 0.12 = 0.24 mol</code>; muối axit mạnh <code>NaHSO₄</code> phân li hoàn toàn cung cấp <code>n(Na⁺) = 0.18 mol</code>, <code>n(H⁺) = 0.18 mol</code> và <code>n(SO₄²⁻) = 0.18 mol</code>.</p>' +
          '<p><b>Bước 2: Xét riêng chất giới hạn cho hai cặp phản ứng tạo tủa và tạo khí:</b> Hai quá trình tách pha diễn ra đồng thời và độc lập theo từng cặp ion:</p>' +
          '<div class="math-block">Cặp kết tủa: <code>Ba²⁺ (0.12) + SO₄²⁻ (0.18)</code> ' + rxn('') + ' <code>BaSO₄↓</code> &nbsp;⇒&nbsp; <code>n(BaSO₄↓) = 0.12 mol</code> (<code>Ba²⁺</code> hết)<br/>Cặp sinh khí: <code>HCO₃⁻ (0.24) + H⁺ (0.18)</code> ' + rxn('') + ' <code>CO₂↑ + H₂O</code> &nbsp;⇒&nbsp; <code>n(CO₂↑) = 0.18 mol</code> (<code>H⁺</code> hết!)</div>' +
          '<p><b>Bước 3: Biến đổi &amp; Trừ khối lượng chất tách khỏi pha dung dịch:</b> Với <code>M(BaSO₄) = 137.0 + 32.0 + 64.0 = 233.0 g/mol</code> và <code>M(CO₂) = 44.0 g/mol</code>:</p>' +
          '<div class="math-block"><code>m(BaSO₄↓) = 0.12 × 233.0 = 27.96 g</code> &nbsp;;&nbsp; <code>m(CO₂↑) = 0.18 × 44.0 = 7.92 g</code><br/><code>m<sub>dd nước lọc</sub> = 300.0 − 27.96 − 7.92</code> = <b>264.12 g</b></div>' +
          '<p><b>Bước 4: Kiểm chứng thành phần chất tan còn lại trong nước lọc &amp; Bẫy cần tránh:</b> Trong nước lọc còn <code>0.18 mol Na⁺</code>, <code>0.06 mol SO₄²⁻</code> dư và <code>0.06 mol HCO₃⁻</code> dư (tương đương <code>0.06 mol Na₂SO₄ + 0.06 mol NaHCO₃ = 13.56 g</code> chất tan hòa trong <code>250.56 g H₂O</code>, tổng đúng <code>264.12 g</code>!). <i>Bẫy kinh điển:</i> Viết phương trình phân tử tỉ lệ <code>1 : 1</code> hoặc <code>1 : 2</code> máy móc khiến lấy nhầm <code>n(CO₂) = 0.12 mol</code> hoặc <code>0.24 mol</code> thay vì tính theo ion giới hạn <code>n(H⁺) = 0.18 mol</code>!</p>'
      }
    ]
  };

  const setD = {
    _extTag: EXT_MARKER,
    id: 'chem_exam_teen_2b',
    level: 2,
    sourceBadge: 'Chuyên KHTN – ĐHSP – IJSO & SJChO',
    title: 'Đề Thi Số 10 (Cấp 2): Chuyên Đề Hữu Cơ & Thực Nghiệm Lớp 9: Crăckinh, Bảo Toàn Liên Kết π, Độ Rượu – Lên Men – Tráng Bạc & Tách Quặng (Chuyên KHTN – ĐHSP – IJSO & SJChO)',
    subtitle: 'Tách tinh khiết ankan khỏi anken–ankin, crăckinh nhiệt, đime hóa axetilen thế bạc, chuỗi thủy phân – lên men – pha cồn y tế, tráng bạc saccarozơ, cân bằng este hóa Kc và tách quặng.',
    description: 'Tổng hợp tinh hoa Hóa Hữu cơ Lớp 9 Chuyên và Hóa Thực nghiệm Quốc tế Thiếu niên (IJSO & Singapore Junior Chemistry Olympiad SJChO): kết hợp nhuần nhuyễn bất biến liên kết π, chuyển hóa gluxit – ancol – este và quy trình tinh chế muối – quặng.',
    durationMinutes: 60,
    questions: [
      /* PHẦN I (Trắc nghiệm) — Câu 1 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'org',
        topicId: 211,
        subExam: 1,
        sourceTag: 'Vào 10 Chuyên Hóa',
        promptHtml: 'Một luồng khí metan (<code>CH₄</code>) bị lẫn ba tạp chất là khí etilen (<code>C₂H₄</code>), khí axetilen (<code>C₂H₂</code>) và hơi nước. Để thu được khí <code>CH₄</code> tinh khiết và khô ở đầu ra, cần dẫn rất chậm hỗn hợp khí qua hai bình hấp thụ lấy dư mắc nối tiếp theo thứ tự nào sau đây?',
        options: [
          { key: 'A', html: 'Bình (1) đựng dung dịch <code>Br₂</code> dư ⟶ Bình (2) đựng dung dịch <code>H₂SO₄</code> đặc.' },
          { key: 'B', html: 'Bình (1) đựng dung dịch <code>H₂SO₄</code> đặc ⟶ Bình (2) đựng dung dịch <code>Br₂</code> dư.' },
          { key: 'C', html: 'Bình (1) đựng dung dịch <code>AgNO₃/NH₃</code> dư ⟶ Bình (2) đựng vôi sống <code>CaO</code> khan.' },
          { key: 'D', html: 'Bình (1) đựng dung dịch <code>KMnO₄</code> trong <code>H₂SO₄</code> loãng đun nóng ⟶ Bình (2) đựng <code>P₂O₅</code> khan.' }
        ],
        correctOption: 'A',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích nguyên tắc tinh chế hiđrocacbon no khỏi hiđrocacbon không no &amp; hơi ẩm):</b> Metan <code>CH₄</code> chỉ chứa liên kết đơn <code>σ</code> bền vững nên hoàn toàn trơ với dung dịch nước brom cũng như với <code>H₂SO₄</code> đặc ở nhiệt độ thường. Ngược lại, cả anken <code>C₂H₄</code> (<code>1π</code>) lẫn ankin <code>C₂H₂</code> (<code>2π</code>) đều tham gia phản ứng cộng brom tạo dẫn xuất đibrom/tetrabrom lỏng không bay hơi nằm lại trong bình:</p>' +
          '<div class="math-block"><code>C₂H₄(k) + Br₂(dd)</code> ' + rxn('') + ' <code>CH₂Br–CH₂Br(l)</code> &nbsp;;&nbsp; <code>C₂H₂(k) + 2Br₂(dd)</code> ' + rxn('') + ' <code>CHBr₂–CHBr₂(l)</code></div>' +
          '<p>Sau khi loại sạch cả hai hiđrocacbon không no ở Bình (1), dòng khí <code>CH₄</code> đi ra mang theo hơi nước sẽ được Bình (2) chứa <code>H₂SO₄</code> đặc hút sạch ẩm để thu <code>CH₄</code> khô tinh khiết.</p>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (ĐÚNG):</b> Tuân thủ nghiêm ngặt quy trình <i>Loại tạp chất hữu cơ bằng dung dịch nước trước ⟶ Làm khô hơi nước sau cùng</i>, giữ lại 100% <code>C₂H₄, C₂H₂, H₂O</code> mà không sinh thêm bất kỳ tạp chất khí mới nào.</li>' +
          '<li><b>Phương án B (SAI):</b> Làm khô bằng <code>H₂SO₄</code> đặc trước rồi mới sục qua dung dịch nước brom khiến khí <code>CH₄</code> thoát ra ở cuối bị bão hòa hơi nước trở lại (không còn khô!).</li>' +
          '<li><b>Phương án C (SAI):</b> Dung dịch <code>AgNO₃/NH₃</code> chỉ kết tủa giữ lại được ankin đầu mạch <code>C₂H₂</code> (<code>C₂Ag₂↓</code>), còn toàn bộ anken <code>C₂H₄</code> không phản ứng vẫn đi xuyên qua cả hai bình làm bẩn khí <code>CH₄</code>.</li>' +
          '<li><b>Phương án D (SAI):</b> Bẫy oxi hóa cắt mạch cực hay! Dung dịch <code>KMnO₄</code> trong môi trường axit đun nóng oxi hóa mãnh liệt <code>C₂H₄</code> và <code>C₂H₂</code> sinh ra <b>khí <code>CO₂↑</code></b> mới thoát vào luồng <code>CH₄</code>, làm khí thu được bị nhiễm tạp chất <code>CO₂</code>!</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 2 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'org',
        topicId: 212,
        subExam: 3,
        sourceTag: 'SJChO Singapore',
        promptHtml: 'Đun nóng <code>0.050 mol</code> đường saccarozơ (<code>C₁₂H₂₂O₁₁</code>) trong dung dịch axit vô cơ loãng cho tới khi phản ứng thủy phân xảy ra <b>hoàn toàn</b>. Sau khi trung hòa hết axit bằng kiềm, cho toàn bộ dung dịch thu được tác dụng với lượng dư dung dịch <code>AgNO₃/NH₃</code> đun nóng nhẹ. Số mol kết tủa bạc (<code>Ag</code>) tối đa thu được là:',
        options: [
          { key: 'A', html: '<code>0.050 mol</code>' },
          { key: 'B', html: '<code>0.10 mol</code>' },
          { key: 'C', html: '<code>0.20 mol</code>' },
          { key: 'D', html: '<code>0.40 mol</code>' }
        ],
        correctOption: 'C',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích phản ứng thủy phân đisaccarit &amp; Cơ chế đồng phân hóa tráng bạc hệ số <code>4Ag</code>):</b> Bản thân phân tử saccarozơ không còn nhóm <code>–CHO</code> mở vòng nên không tráng bạc, nhưng khi thủy phân hoàn toàn trong môi trường axit loãng, <code>1 mol</code> saccarozơ cắt thành <code>1 mol</code> glucozơ và <code>1 mol</code> fructozơ. Trong môi trường kiềm của dung dịch <code>AgNO₃/NH₃</code>, fructozơ chuyển hóa thuận nghịch thành glucozơ qua trung gian <i>enđiol</i>, nên <b>cả hai monosaccarit đều tráng bạc theo tỉ lệ <code>1 : 2Ag</code></b>:</p>' +
          '<div class="math-block"><code>C₁₂H₂₂O₁₁ + H₂O</code> ' + rxn('H⁺, t°') + ' <code>C₆H₁₂O₆ (glucozơ) + C₆H₁₂O₆ (fructozơ)</code><br/><code>0.050 mol saccarozơ</code> &nbsp;⟶&nbsp; <code>0.050 mol glucozơ + 0.050 mol fructozơ</code> ' + rxn('+ AgNO₃/NH₃, t°') + ' <code>4 × 0.050 =</code> <b><code>0.20 mol Ag↓</code></b></div>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Giá trị <code>0.050 mol</code> sai cả hệ số monosaccarit lẫn hệ số <code>2Ag</code> của phản ứng oxi hóa nhóm anđehit (<code>–CHO ⟶ –COONH₄ + 2Ag</code>).</li>' +
          '<li><b>Phương án B (SAI):</b> Giá trị <code>0.10 mol</code> là bẫy kinh điển nhất! Học sinh thấy fructozơ có nhóm xeton <code>C=O</code> nên tưởng fructozơ không tráng bạc, chỉ tính riêng phần glucozơ (<code>2 × 0.050 = 0.10 mol</code>) mà quên cân bằng chuyển hóa <code>Fructozơ ⇌ Glucozơ</code> trong môi trường bazơ <code>NH₃</code>!</li>' +
          '<li><b>Phương án C (ĐÚNG):</b> Tổng số mol hai monosaccarit là <code>0.050 + 0.050 = 0.100 mol</code>, mỗi mol sinh <code>2 mol Ag</code> nên tổng kết tủa bạc thu được là <code>2 × 0.100 = 0.20 mol</code> (quy tắc vàng: <code>1 saccarozơ thủy phân hoàn toàn ⟶ 4Ag</code>).</li>' +
          '<li><b>Phương án D (SAI):</b> Giá trị <code>0.40 mol</code> do nhân đôi thừa hệ số <code>4</code> lên một lần nữa (<code>8 × 0.050</code>).</li>' +
          '</ul>'
      },

      /* PHẦN I (Trắc nghiệm) — Câu 3 */
      {
        type: 'mcq',
        points: 1.0,
        domain: 'lab',
        topicId: 213,
        subExam: 3,
        sourceTag: 'IJSO Experimental',
        promptHtml: 'Trong quy trình tách thu hồi nhôm oxit tinh khiết từ hỗn hợp ba oxit rắn <code>Fe₂O₃, Al₂O₃, SiO₂</code>: sau khi tách bỏ <code>SiO₂</code> (không tan trong dung dịch <code>HCl</code>) và lọc bỏ kết tủa nâu đỏ <code>Fe(OH)₃</code> (khi cho dung dịch muối tác dụng với <code>NaOH</code> đặc dư), người ta thu được nước lọc kiềm chứa <code>NaOH</code> dư và natri aluminat <code>Na[Al(OH)₄]</code>. Để kết tủa thu hồi <b>toàn bộ</b> lượng nhôm dưới dạng <code>Al(OH)₃↓</code> mà không lo kết tủa bị hòa tan trở lại khi dùng dư thuốc thử, cần chọn hóa chất nào sau đây?',
        options: [
          { key: 'A', html: 'Nhỏ dư dung dịch <code>HCl</code> đặc vào nước lọc.' },
          { key: 'B', html: 'Nhỏ dư dung dịch <code>H₂SO₄</code> loãng vào nước lọc.' },
          { key: 'C', html: 'Sục dư khí cacbon đioxit (<code>CO₂</code>) vào nước lọc.' },
          { key: 'D', html: 'Rót thêm dung dịch <code>KOH</code> đặc dư vào nước lọc.' }
        ],
        correctOption: 'C',
        explanationHtml:
          '<p><b>Bước 1 (Phân tích tính chất lưỡng tính của <code>Al(OH)₃</code> &amp; Lựa chọn axit yếu tự khống chế pH):</b> Kết tủa keo trắng <code>Al(OH)₃</code> là hiđroxit lưỡng tính điển hình, tan dễ dàng cả trong axit mạnh dư (<code>HCl, H₂SO₄, HNO₃</code> tạo <code>Al³⁺</code>) lẫn trong kiềm mạnh dư (<code>NaOH, KOH</code> tạo <code>[Al(OH)₄]⁻</code>). Để tái kết tủa định lượng <code>100%</code> nhôm từ dung dịch aluminat mà không cần căn chỉnh từng giọt thể tích, ta phải dùng một <b>axit rất yếu là khí <code>CO₂</code> dư</b>:</p>' +
          '<div class="math-block"><code>CO₂ + NaOH<sub>dư</sub></code> ' + rxn('') + ' <code>NaHCO₃</code><br/><code>Na[Al(OH)₄] + CO₂(k, dư)</code> ' + rxn('') + ' <code>Al(OH)₃(r)↓ + NaHCO₃(dd)</code></div>' +
          '<p>Vì axit cacbonic <code>H₂CO₃</code> quá yếu (chỉ hạ <code>pH</code> dung dịch về vùng trung tính – kiềm rất nhẹ của <code>NaHCO₃</code>, <code>pH ≈ 8</code>) nên hoàn toàn <b>không thể hòa tan</b> được kết tủa <code>Al(OH)₃</code> dù sục <code>CO₂</code> dư bao nhiêu đi nữa!</p>' +
          '<p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p>' +
          '<ul>' +
          '<li><b>Phương án A (SAI):</b> Khi nhỏ <code>HCl</code> đặc tới dư, kết tủa <code>Al(OH)₃</code> vừa tạo thành lập tức bị axit mạnh hòa tan hết sạch theo <code>Al(OH)₃ + 3HCl ⟶ AlCl₃ + 3H₂O</code> làm mất trắng lượng nhôm cần thu!</li>' +
          '<li><b>Phương án B (SAI):</b> Hoàn toàn tương tự <code>HCl</code>, dung dịch <code>H₂SO₄</code> loãng lấy dư hòa tan toàn bộ kết tủa thành muối tan <code>Al₂(SO₄)₃</code>.</li>' +
          '<li><b>Phương án C (ĐÚNG):</b> Đây chính là bước kết tủa chuẩn trong công nghệ Bayer/tinh chế bôxit và đề thi thực nghiệm IJSO: sục <code>CO₂</code> dư thu hồi trọn vẹn <code>100% Al(OH)₃↓</code> bền vững.</li>' +
          '<li><b>Phương án D (SAI):</b> Nước lọc vốn đang có môi trường kiềm mạnh, thêm <code>KOH</code> đặc chỉ giữ nhôm tiếp tục tồn tại ở dạng phức tan <code>[Al(OH)₄]⁻</code> chứ không tạo bất kỳ kết tủa nào.</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'org',
        topicId: 211,
        subExam: 3,
        sourceTag: 'Crăckinh Nhiệt & Bất Biến Hiđrocacbon',
        promptHtml: 'Thực hiện crăckinh nhiệt <code>0.50 mol</code> khí propan (<code>C₃H₈</code>, <code>M = 44.0 g/mol</code>) trong bình kín không có không khí một thời gian, thu được hỗn hợp khí <code>Y</code> gồm <code>CH₄, C₂H₄, C₃H₆, H₂</code> và <code>C₃H₈</code> còn dư (chỉ xảy ra hai hướng tách phân tử <code>C₃H₈ ⟶ CH₄ + C₂H₄</code> và <code>C₃H₈ ⟶ C₃H₆ + H₂</code>). Đo khối lượng mol trung bình của hỗn hợp <code>Y</code> được giá trị <code>M̄<sub>Y</sub> = 27.5 g/mol</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Tổng khối lượng của hỗn hợp khí <code>Y</code> bằng <code>22.0 g</code> và tổng số mol các khí trong <code>Y</code> bằng <code>0.80 mol</code>.', isTrue: true },
          { html: 'Hiệu suất của quá trình crăckinh nhiệt propan đạt <code>60.0%</code>.', isTrue: true },
          { html: 'Nếu dẫn toàn bộ hỗn hợp khí <code>Y</code> sục chậm qua bình đựng dung dịch <code>Br₂</code> dư thì có tối đa <code>0.80 mol Br₂</code> tham gia phản ứng cộng.', isTrue: false },
          { html: 'Đốt cháy hoàn toàn toàn bộ hỗn hợp khí <code>Y</code> cần dùng đúng <code>2.50 mol</code> khí <code>O₂</code>, thu được <code>1.50 mol CO₂</code> và <code>2.00 mol H₂O</code>.', isTrue: true }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Thiết lập 3 bất biến nền tảng của bài toán crăckinh ankan trong bình kín):</b> Từ <code>0.50 mol C₃H₈</code> ban đầu (<code>m<sub>0</sub> = 0.50 × 44.0 = 22.0 g</code>), cả hai phản ứng tách (<code>C₃H₈</code> ' + rxn('t°, xt') + ' <code>CH₄ + C₂H₄</code> và <code>C₃H₈</code> ' + rxn('t°, xt') + ' <code>C₃H₆ + H₂</code>) đều có chung cấu trúc động học <b><code>1 phân tử khí ⟶ 2 phân tử khí</code></b> (trong đó có đúng <code>1</code> phân tử anken mang <code>1</code> liên kết <code>π</code>). Do đó: (1) <code>m<sub>Y</sub> = m<sub>0</sub> = 22.0 g</code>; (2) Độ tăng số mol khí <code>Δn = n<sub>Y</sub> − n<sub>0</sub> = n(C₃H₈ đã phản ứng) = n(anken sinh ra)</code>; (3) Tổng số mol nguyên tử <code>C</code> và <code>H</code> trong <code>Y</code> giữ nguyên y hệt trong <code>0.50 mol C₃H₈</code> ban đầu!</p>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Bảo toàn khối lượng cho <code>m<sub>Y</sub> = 22.0 g</code>, suy ra tổng số mol khí sau crăckinh là <code>n<sub>Y</sub> = m<sub>Y</sub> ÷ M̄<sub>Y</sub> = 22.0 ÷ 27.5 = 0.80 mol</code>.</li>' +
          '<li><b>b) [ĐÚNG]:</b> Số mol propan đã bị crăckinh bằng đúng độ tăng số mol khí: <code>n(C₃H₈ pư) = n<sub>Y</sub> − n<sub>0</sub> = 0.80 − 0.50 = 0.30 mol</code>. Vậy hiệu suất crăckinh là <code>H% = (0.30 ÷ 0.50) × 100% = 60.0%</code>.</li>' +
          '<li><b>c) [SAI]:</b> Trong <code>0.80 mol</code> hỗn hợp <code>Y</code>, các khí no <code>CH₄</code>, <code>H₂</code> và <code>C₃H₈</code> dư hoàn toàn không phản ứng với dung dịch nước <code>Br₂</code>! Chỉ có phần anken sinh ra (<code>C₂H₄</code> và <code>C₃H₆</code>) có tổng số mol bằng đúng <code>Δn = 0.30 mol</code> (mỗi phân tử chứa <code>1π</code>) nên chỉ làm mất màu tối đa <b><code>0.30 mol Br₂</code></b> chứ không phải <code>0.80 mol</code>!</li>' +
          '<li><b>d) [ĐÚNG]:</b> Nhờ bảo toàn nguyên tố <code>C</code> và <code>H</code>, đốt cháy toàn bộ <code>Y</code> tương đương hệt đốt cháy <code>0.50 mol C₃H₈</code> gốc theo <code>C₃H₈ + 5O₂</code> ' + rxn('t°') + ' <code>3CO₂ + 4H₂O</code>: cần <code>0.50 × 5 = 2.50 mol O₂</code>, sinh ra <code>0.50 × 3 = 1.50 mol CO₂</code> và <code>0.50 × 4 = 2.00 mol H₂O</code>.</li>' +
          '</ul>'
      },

      /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
      {
        type: 'tf4',
        points: 2.0,
        domain: 'org',
        topicId: 212,
        subExam: 4,
        sourceTag: 'Hằng Số Cân Bằng Kc Phản Ứng Este Hóa',
        promptHtml: 'Đun hồi lưu hỗn hợp gồm <code>2.00 mol</code> axit axetic (<code>CH₃COOH</code>) và <code>3.20 mol</code> ancol etylic (<code>C₂H₅OH</code>) có mặt một lượng nhỏ <code>H₂SO₄</code> đặc ở nhiệt độ không đổi cho đến khi hệ đạt trạng thái cân bằng hóa học <code>CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</code>. Biết tại nhiệt độ thí nghiệm, hằng số cân bằng của phản ứng bằng <code>K<sub>c</sub> = 4.00</code>. Xét tính Đúng/Sai của các nhận định sau:',
        statements: [
          { html: 'Axit <code>H₂SO₄</code> đặc trong thí nghiệm đóng hai vai trò: vừa làm chất xúc tác tăng tốc độ đạt tới cân bằng, vừa hút nước giúp chuyển dịch cân bằng theo chiều thuận tạo este.', isTrue: true },
          { html: 'Tại trạng thái cân bằng hóa học trên, số mol este etyl axetat <code>CH₃COOC₂H₅</code> thu được bằng <code>1.60 mol</code>.', isTrue: true },
          { html: 'Hiệu suất của phản ứng este hóa tại trạng thái cân bằng bằng <code>50.0%</code> (lấy <code>1.60 mol</code> este chia cho <code>3.20 mol</code> ancol etylic ban đầu).', isTrue: false },
          { html: 'Theo cơ chế phản ứng este hóa đã kiểm chứng bằng đồng vị <code>¹⁸O</code>, nhóm <code>–OH</code> tách ra từ phân tử ancol <code>C₂H₅OH</code> còn nguyên tử <code>–H</code> tách ra từ nhóm <code>–COOH</code> của axit.', isTrue: false }
        ],
        explanationHtml:
          '<p><b>Bước 1 (Thiết lập biểu thức hằng số cân bằng <code>K<sub>c</sub></code> đồng thể tích &amp; Giải nghiệm hợp lí):</b> Gọi <code>x (mol)</code> là số mol este <code>CH₃COOC₂H₅</code> tạo thành tại cân bằng (điều kiện vật lí: <code>0 &lt; x &lt; 2.00</code>). Vì cả 4 chất cùng nằm trong một thể tích chất lỏng đồng nhất <code>V</code> và tổng hệ số hai vế bằng nhau (<code>1 + 1 = 1 + 1</code>), thể tích <code>V</code> tự triệt tiêu hoàn toàn khỏi biểu thức <code>K<sub>c</sub></code>:</p>' +
          '<div class="math-block"><code>K<sub>c</sub></code> = ' + frac('n(este) · n(H₂O)', 'n(axit dư) · n(ancol dư)') + ' = ' + frac('x · x', '(2.00 − x)(3.20 − x)') + ' = <code>4.00</code><br/>⇔ <code>3x² − 20.80x + 25.60 = 0</code> ⇔ <code>(x − 1.60)(3x − 16.0) = 0</code> &nbsp;⇒&nbsp; <code>x = 1.60 mol</code> (vì <code>x &lt; 2.00</code>)</div>' +
          '<p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p>' +
          '<ul>' +
          '<li><b>a) [ĐÚNG]:</b> Ion <code>H⁺</code> từ <code>H₂SO₄</code> đặc hoạt hóa nhóm cacbonyl <code>C=O</code> của axit axetic tăng tốc cả chiều thuận lẫn chiều nghịch, đồng thời tính háo nước của <code>H₂SO₄</code> đặc làm giảm hoạt độ <code>H₂O</code> tự do thúc đẩy cân bằng sang chiều thuận.</li>' +
          '<li><b>b) [ĐÚNG]:</b> Thay ngược <code>x = 1.60 mol</code> vào vế trái: <code>(1.60 × 1.60) ÷ [(2.00 − 1.60) × (3.20 − 1.60)] = 2.56 ÷ (0.40 × 1.60) = 2.56 ÷ 0.64 = 4.00 = K<sub>c</sub></code> (khớp chính xác 100%).</li>' +
          '<li><b>c) [SAI]:</b> Hỗn hợp đầu lấy <code>2.00 mol CH₃COOH</code> và <code>3.20 mol C₂H₅OH</code> (tỉ lệ <code>1 : 1.6 ≠ 1 : 1</code>), nên <code>CH₃COOH</code> là <b>chất thiếu (chất giới hạn)</b>! Hiệu suất bắt buộc phải tính theo <code>CH₃COOH</code>: <code>H% = (1.60 ÷ 2.00) × 100% = 80.0%</code> (việc dùng dư ancol chính là để nâng hiệu suất chuyển hóa axit từ <code>66.7%</code> lên <code>80.0%</code>!).</li>' +
          '<li><b>d) [SAI]:</b> Thí nghiệm đánh dấu đồng vị <code>C₂H₅¹⁸OH</code> chứng minh nguyên tử <code>¹⁸O</code> đi hoàn toàn vào phân tử este <code>CH₃CO¹⁸OC₂H₅</code> (chứ không vào <code>H₂O</code>), khẳng định quy tắc cắt liên kết ngược lại: <b>axit tách nhóm <code>–OH</code></b> (từ <code>CH₃CO–OH</code>), còn <b>ancol chỉ tách nguyên tử <code>–H</code></b> (từ <code>C₂H₅O–H</code>)!</li>' +
          '</ul>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 6 */
      {
        type: 'short',
        points: 1.0,
        domain: 'org',
        topicId: 211,
        subExam: 4,
        sourceTag: 'Chuyên KHTN — Bẫy Hệ Số Thế Bạc',
        unit: 'g',
        acceptedAnswers: ['55.8', '55.80', '55,8', '55,80'],
        tolerance: { value: 55.8, relTol: 0.004, absTol: 0.08 },
        placeholder: 'Nhập tổng khối lượng kết tủa (g)...',
        promptHtml: 'Dẫn <code>0.50 mol</code> khí axetilen (<code>C₂H₂</code>) qua xúc tác <code>CuCl / NH₄Cl</code> đun nóng để thực hiện phản ứng đime hóa tạo vinylaxetilen (<code>2CH≡CH ⟶ CH≡C−CH=CH₂</code>) với hiệu suất <code>H = 80.0%</code> (giả sử không xảy ra phản ứng phụ nào khác). Dẫn toàn bộ hỗn hợp khí thu được sau phản ứng sục chậm vào lượng dư dung dịch <code>AgNO₃/NH₃</code> thu được <code>m</code> gam kết tủa màu vàng. Cho <code>Ag = 108.0, C = 12.0, H = 1.0</code>. Tính giá trị của <code>m</code> (theo đơn vị <code>g</code>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Xác định thành phần mol hỗn hợp khí sau phản ứng đime hóa:</b> Từ <code>0.50 mol C₂H₂</code> ban đầu với hiệu suất <code>H = 80.0%</code>, lượng axetilen đã tham gia đime hóa là <code>n(C₂H₂ pư) = 0.50 × 0.80 = 0.40 mol</code>, còn lại <code>n(C₂H₂ dư) = 0.50 − 0.40 = 0.10 mol</code>. Theo phương trình <code>2C₂H₂</code> ' + rxn('CuCl, NH₄Cl, t°') + ' <code>CH≡C−CH=CH₂</code>, số mol vinylaxetilen sinh ra là <code>n(C₄H₄) = ½ × 0.40 = 0.20 mol</code>.</p>' +
          '<p><b>Bước 2: Phân tích số nguyên tử <code>H</code> gắn trực tiếp với cacbon nối ba (<code>≡C−H</code>) khi thế ion <code>Ag⁺</code>:</b> Chỉ có nguyên tử hiđro liên kết với cacbon lai hóa <code>sp</code> đầu mạch nối ba mới linh động và bị thế bởi bạc. Do đó <code>CH≡CH</code> thế được <b><code>2</code> nguyên tử <code>Ag</code></b>, trong khi vinylaxetilen <code>HC≡C−CH=CH₂</code> chỉ còn <b>đúng <code>1</code> nguyên tử <code>H</code> đầu nối ba</b> nên chỉ thế được <b><code>1</code> nguyên tử <code>Ag</code></b>:</p>' +
          '<div class="math-block"><code>HC≡CH + 2[Ag(NH₃)₂]OH</code> ' + rxn('') + ' <code>AgC≡CAg↓ (M = 240.0) + 4NH₃ + 2H₂O</code><br/><code>HC≡C−CH=CH₂ + [Ag(NH₃)₂]OH</code> ' + rxn('') + ' <code>AgC≡C−CH=CH₂↓ (M = 159.0) + 2NH₃ + H₂O</code></div>' +
          '<p><b>Bước 3: Biến đổi &amp; Thay số tính tổng khối lượng hai kết tủa bạc:</b> Với <code>M(C₂Ag₂) = 2×12.0 + 2×108.0 = 240.0 g/mol</code> và <code>M(C₄H₃Ag) = 4×12.0 + 3×1.0 + 108.0 = 159.0 g/mol</code>:</p>' +
          '<div class="math-block"><code>m = 0.10 × 240.0 + 0.20 × 159.0 = 24.00 + 31.80</code> = <b>55.80 g</b></div>' +
          '<p><b>Bước 4: Kiểm chứng độ tăng khối lượng thế <code>H (+1) ⟶ Ag (+108)</code> &amp; Bẫy cần tránh:</b> Khối lượng hiđrocacbon đem kết tủa là <code>0.50 × 26.0 = 13.00 g</code>; tổng số mol liên kết <code>≡C−H</code> bị thế là <code>2×0.10 + 1×0.20 = 0.40 mol</code>, mỗi mol thế tăng <code>108.0 − 1.0 = 107.0 g</code>, nên <code>m = 13.00 + 0.40 × 107.0 = 13.00 + 42.80 = 55.80 g</code> (khớp tuyệt đối!). <i>Bẫy kinh điển:</i> Tưởng vinylaxetilen không tạo kết tủa (chỉ ra <code>24.0 g</code>) hoặc cho thế nhầm <code>2</code> nguyên tử bạc như axetilen!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 7 */
      {
        type: 'short',
        points: 1.0,
        domain: 'org',
        topicId: 212,
        subExam: 2,
        sourceTag: 'Chuỗi Thủy Phân – Lên Men Tinh Bột',
        unit: 'L',
        acceptedAnswers: ['12', '12.0', '12,0', '12.00'],
        tolerance: { value: 12, relTol: 0.004, absTol: 0.05 },
        placeholder: 'Nhập thể tích cồn 69° (L)...',
        promptHtml: 'Từ <code>27.0 kg</code> ngô hạt khô chứa <code>72.0%</code> khối lượng tinh bột <code>(C₆H₁₀O₅)ₙ</code>, người ta thực hiện thủy phân tinh bột thành glucozơ với hiệu suất <code>H₁ = 75.0%</code>, sau đó lên men glucozơ thành rượu etylic <code>C₂H₅OH</code> (khối lượng riêng <code>D = 0.80 g/mL = 0.80 kg/L</code>) với hiệu suất <code>H₂ = 80.0%</code>. Toàn bộ lượng rượu etylic nguyên chất thu được đem pha với nước cất thành cồn sát khuẩn <code>69°</code> (bỏ qua độ co thể tích). Cho <code>C = 12.0, H = 1.0, O = 16.0</code>. Tính thể tích cồn <code>69°</code> sản xuất được (theo đơn vị <code>L</code>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Tính số kmol mắt xích tinh bột nguyên chất:</b> Khối lượng tinh bột nguyên chất trong <code>27.0 kg</code> ngô khô là <code>m<sub>tinh bột</sub> = 27.0 × 72.0% = 19.44 kg</code>. Mỗi mắt xích <code>−C₆H₁₀O₅−</code> có khối lượng mol <code>M = 6×12.0 + 10×1.0 + 5×16.0 = 162.0 kg/kmol</code>, nên số kmol mắt xích tinh bột là <code>n(C₆H₁₀O₅) = 19.44 ÷ 162.0 = 0.120 kmol</code>.</p>' +
          '<p><b>Bước 2: Thiết lập sơ đồ hợp thức hai giai đoạn &amp; Nhân hiệu suất nối tiếp:</b> Cứ <code>1</code> mắt xích tinh bột thủy phân cho <code>1</code> phân tử glucozơ, lên men tiếp cho <b><code>2</code> phân tử <code>C₂H₅OH</code></b> (<code>M = 46.0 kg/kmol</code>):</p>' +
          '<div class="math-block"><code>(C₆H₁₀O₅)ₙ</code> ' + rxn('+ nH₂O, H₁ = 75%') + ' <code>n C₆H₁₂O₆</code> ' + rxn('men rượu, H₂ = 80%') + ' <code>2n C₂H₅OH + 2n CO₂↑</code><br/><code>n(C₂H₅OH thực tế) = 2 × 0.120 × 0.75 × 0.80 = 0.144 kmol</code></div>' +
          '<p><b>Bước 3: Quy đổi sang thể tích <code>C₂H₅OH</code> nguyên chất &amp; Thể tích cồn <code>69°</code>:</b></p>' +
          '<div class="math-block"><code>m(C₂H₅OH) = 0.144 × 46.0 = 6.624 kg</code> &nbsp;⇒&nbsp; <code>V(C₂H₅OH nguyên chất)</code> = ' + frac('6.624 kg', '0.80 kg/L') + ' = <code>8.28 L</code><br/><code>V<sub>cồn 69°</sub> = V(C₂H₅OH) ×</code> ' + frac('100', '69') + ' = <code>8.28 ×</code> ' + frac('100', '69') + ' = ' + frac('828', '69') + ' = <b>12.0 L</b></div>' +
          '<p><b>Bước 4: Kiểm chứng ngược từ định nghĩa độ rượu &amp; Bẫy cần tránh:</b> Trong <code>12.0 L</code> cồn <code>69°</code> có <code>12.0 × 0.69 = 8.28 L</code> ancol nguyên chất, nặng <code>8.28 × 0.80 = 6.624 kg</code> (<code>0.144 kmol</code>), ứng với <code>0.072 ÷ (0.75 × 0.80) = 0.120 kmol</code> mắt xích tinh bột (<code>19.44 kg</code>, khớp 100%!). <i>Bẫy thường gặp:</i> (1) Quên hệ số <code>2</code> của <code>C₂H₅OH</code> trong phương trình lên men glucozơ; (2) Nhân thay vì chia cho khối lượng riêng <code>0.80 kg/L</code>!</p>'
      },

      /* PHẦN III (Trả lời ngắn) — Câu 8 */
      {
        type: 'short',
        points: 1.0,
        domain: 'lab',
        topicId: 213,
        subExam: 4,
        sourceTag: 'IJSO — Tinh Chế Nước Muối Thô',
        unit: 'g',
        acceptedAnswers: ['19.5', '19.50', '19,5', '19,50'],
        tolerance: { value: 19.5, relTol: 0.004, absTol: 0.06 },
        placeholder: 'Nhập tổng khối lượng kết tủa (g)...',
        promptHtml: 'Một mẫu dung dịch nước muối thô chứa <code>NaCl</code> cùng ba muối tạp chất hòa tan: <code>0.030 mol MgCl₂</code>, <code>0.045 mol CaCl₂</code> và <code>0.040 mol Na₂SO₄</code>. Để tinh chế dung dịch, người ta cho lần lượt: (1) dung dịch <code>NaOH</code> dư; (2) đúng <code>0.060 mol</code> dung dịch <code>BaCl₂</code>; (3) dung dịch <code>Na₂CO₃</code> dư nhẹ, khuấy kỹ cho các kết tủa hoàn toàn rồi lọc gộp toàn bộ phần chất rắn đem rửa sạch và sấy khô ở <code>105 °C</code>. Cho <code>Mg = 24.0, Ca = 40.0, Ba = 137.0, S = 32.0, C = 12.0, O = 16.0, H = 1.0</code>. Tính tổng khối lượng hỗn hợp kết tủa khô thu được (theo đơn vị <code>g</code>).',
        explanationHtml:
          '<p><b>Bước 1: Tóm tắt dữ kiện &amp; Theo dõi sự chuyển hóa ion qua từng bước thêm thuốc thử:</b> Các ion tạp chất ban đầu gồm <code>0.030 mol Mg²⁺</code>, <code>0.045 mol Ca²⁺</code> và <code>0.040 mol SO₄²⁻</code>, trong khi lượng <code>BaCl₂</code> thêm vào ở bước (2) là <code>0.060 mol Ba²⁺</code> (lấy dư so với <code>SO₄²⁻</code>).</p>' +
          '<p><b>Bước 2: Thiết lập đủ 4 phản ứng kết tủa (bao gồm phần <code>Ba²⁺</code> dư bị kết tủa bởi <code>Na₂CO₃</code>):</b></p>' +
          '<div class="math-block">Bước (1): <code>Mg²⁺ + 2OH⁻ ⟶ Mg(OH)₂↓</code> &nbsp; (<code>0.030 mol</code>, <code>M = 58.0 g/mol</code>)<br/>Bước (2): <code>Ba²⁺ (0.060) + SO₄²⁻ (0.040) ⟶ BaSO₄↓</code> &nbsp; (<code>0.040 mol</code>, <code>M = 233.0 g/mol</code>; còn dư <code>0.020 mol Ba²⁺</code>)<br/>Bước (3a): <code>Ca²⁺ + CO₃²⁻ ⟶ CaCO₃↓</code> &nbsp; (<code>0.045 mol</code>, <code>M = 100.0 g/mol</code>)<br/>Bước (3b): <code>Ba²⁺<sub>dư</sub> + CO₃²⁻ ⟶ BaCO₃↓</code> &nbsp; (<code>0.020 mol</code>, <code>M = 197.0 g/mol</code>)</div>' +
          '<p><b>Bước 3: Biến đổi &amp; Cộng tổng khối lượng 4 chất kết tủa khô:</b></p>' +
          '<div class="math-block"><code>m<sub>kết tủa</sub> = 0.030×58.0 + 0.040×233.0 + 0.045×100.0 + 0.020×197.0</code><br/><code>m<sub>kết tủa</sub> = 1.74 + 9.32 + 4.50 + 3.94</code> = <b>19.50 g</b></div>' +
          '<p><b>Bước 4: Kiểm chứng bảo toàn nguyên tố Bari &amp; Bẫy cần tránh:</b> Tổng số mol Bari thu hồi trong phễu lọc là <code>n(BaSO₄) + n(BaCO₃) = 0.040 + 0.020 = 0.060 mol</code> bằng đúng lượng <code>BaCl₂</code> đã rót vào, giải thích vì sao quy trình công nghiệp bắt buộc nhỏ <code>BaCl₂</code> <b>trước</b> <code>Na₂CO₃</code>! <i>Bẫy chết người:</i> Quên mất phản ứng (3b) nên bỏ sót <code>3.94 g BaCO₃</code> (tính thiếu ra <code>15.56 g</code>) hoặc tính nhầm <code>n(BaSO₄) = 0.060 mol</code> theo chất dư!</p>'
      }
    ]
  };

  /* ========================================================================
     PHẦN 3: CHÈN ĐÚNG THỨ TỰ CẤP ĐỘ (1 → 2 → 3 → 4) & ĐÁNH SỐ LẠI 1 .. 16
     ======================================================================== */
  if (Array.isArray(window.EXAM_SETS_DATA)) {
    const sets = window.EXAM_SETS_DATA;
    const alreadyAdded = sets.some(function (s) {
      return Boolean(s && s._extTag === EXT_MARKER);
    });
    if (!alreadyAdded) {
      let lastLv1 = -1;
      for (let i = 0; i < sets.length; i++) {
        if (sets[i] && sets[i].level === 1) lastLv1 = i;
      }
      if (lastLv1 === -1) {
        sets.unshift(setA, setB);
      } else {
        sets.splice(lastLv1 + 1, 0, setA, setB);
      }

      let lastLv2 = -1;
      for (let j = 0; j < sets.length; j++) {
        if (sets[j] && sets[j].level === 2) lastLv2 = j;
      }
      if (lastLv2 === -1) {
        sets.push(setC, setD);
      } else {
        sets.splice(lastLv2 + 1, 0, setC, setD);
      }

      for (let k = 0; k < sets.length; k++) {
        const seq = k + 1;
        const pad = seq < 10 ? '0' + String(seq) : String(seq);
        sets[k].id = 'chem_exam_' + pad;
        if (typeof sets[k].title === 'string') {
          sets[k].title = sets[k].title.replace(/^Đề Thi Số \d+/, 'Đề Thi Số ' + String(seq));
        }
      }
    }
  }
})();
