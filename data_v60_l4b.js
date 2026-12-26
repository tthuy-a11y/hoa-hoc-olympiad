/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO v6.0 — CẤP ĐỘ 4 PHẦN B (LỚP 11–12 VChO, MENDELEEV IMChO & IChO)
   3 Chuyên Đề Mở Rộng Đỉnh Cao (410, 411, 412) × 4 Bài Phân Bậc = 12 Bài Toán Quốc Tế
     • 410: Giản Đồ Frost (N·E°), Giản Đồ Thế–pH Pourbaix & Nhiệt Động Pin Nhiên Liệu
     • 411: Chuẩn Độ Complexon EDTA (Hằng Số Điều Kiện K', Che Phức) & Sắc Ký Trao Đổi Ion
     • 412: Điểm Đẳng Điện pI, Cơ Kim Grignard Zerewitinoff, Ozon Phân & Baeyer–Villiger
   ========================================================================== */

(function () {
  const H = window.SCIENCE_HELPERS || {
    frac: function (n, d) {
      return '<span class="m-frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
    },
    rxn: function (cond) {
      return '<span class="chem-arrow">' + (cond ? '<span class="cond">' + cond + '</span>' : '') + '<span class="arr">⟶</span></span>';
    },
    eqRxn: function (cond) {
      return '<span class="chem-arrow">' + (cond ? '<span class="cond">' + cond + '</span>' : '') + '<span class="arr">⇌</span></span>';
    },
    nuclide: function (a, z, sym) {
      return '<span class="m-nuclide"><span class="az"><span>' + a + '</span><span>' + z + '</span></span><span>' + sym + '</span></span>';
    }
  };

  window.COMPILED_LEVEL_4 = (window.COMPILED_LEVEL_4 || []).concat([
    /* ======================================================================
       CHUYÊN ĐỀ 410: GIẢN ĐỒ FROST (N·E°), THẾ ĐIỆN CỰC PHỤ THUỘC pH (POURBAIX) & NHIỆT ĐỘNG HỌC PIN NHIÊN LIỆU
       ====================================================================== */
    {
      id: 410,
      grade: 4,
      domain: 'phys',
      curriculumRank: 3.5,
      traditions: ['uk_eu', 'us', 'vn', 'intl'],
      topic: 'Chuyên đề 10: Giản Đồ Frost (N·E°), Thế Điện Cực Phụ Thuộc pH (Pourbaix) & Nhiệt Động Học Pin Nhiên Liệu',
      shortTitle: 'Giản Đồ Frost (N·E°), Giản Đồ Thế–pH Pourbaix & Nhiệt Động Pin Nhiên Liệu',
      title: 'Xây Dựng Tung Độ Giản Đồ Frost N·E° Của Ion Pemanganat MnO₄⁻ Ở pH = 0',
      exam: 'IChO Preparatory, UKChO Round 2 & Đề HSG Quốc Gia VChO',
      stars: 5,
      vizId: 'chem_410_frost_pourbaix',
      vizTitle: 'Giản Đồ Frost – Ebsworth (N·E°), Mặt Phẳng Thế – pH Pourbaix & Nhiệt Động Pin Nhiên Liệu PEMFC',
      vizGuideHtml: 'Trượt qua các trạng thái oxi hóa từ <code>Mn(0)</code> đến <code>Mn(+7)</code> và thay đổi <code>pH</code> dung dịch để quan sát độ dốc đoạn nối Frost (= thế khử chuẩn <code>E°</code>), hố thế bền <code>Mn²⁺</code> và đường biên Pourbaix <code>MnO₄⁻/MnO₂</code>.',
      answerUnit: 'V',
      answerTolerance: { value: 5.18, relTol: 0.004, absTol: 0.02 },
      answerPlaceholder: 'Nhập giá trị tung độ Frost N·E° của MnO₄⁻ (V)...',
      acceptedAnswers: ['5.18', '+5.18', '5,18', '+5,18'],
      statementHtml: `
        <p>Trên giản đồ Frost – Ebsworth ở <code>pH = 0</code> (<code>25 °C</code>), trục hoành biểu diễn số oxi hóa <code>N</code> của nguyên tố và trục tung biểu diễn đại lượng volt-đương lượng <code>N·E°(X(N)/X(0))</code> (tính theo đơn vị <code>V</code>, với quy ước đơn chất <code>Mn(0)</code> làm gốc có <code>N·E° = 0.00 V</code>). Cho các thế khử chuẩn nối tiếp của mangan ở <code>pH = 0</code>: <code>E°(Mn²⁺/Mn) = −1.18 V</code>, <code>E°(MnO₂/Mn²⁺) = +1.23 V</code>, <code>E°(MnO₄²⁻/MnO₂) = +2.26 V</code> và <code>E°(MnO₄⁻/MnO₄²⁻) = +0.56 V</code>.</p>
        <p>Tính giá trị tung độ Frost <code>N·E°</code> (volt-đương lượng) của ion pemanganat <code>MnO₄⁻</code> (<code>N = +7</code>) trên giản đồ Frost ở <code>pH = 0</code> (theo đơn vị <code>V</code>).</p>
      `,
      hints: [
        'Trên giản đồ Frost, thế điện cực chuẩn <code>E°</code> không có tính cộng tuyến trực tiếp nhưng tích số volt-đương lượng <code>N·E° = ΔG°(0 → N) ÷ F</code> là hàm trạng thái có tính cộng dồn hoàn hảo!',
        'Mỗi bước nhảy từ số oxi hóa <code>N₁</code> lên <code>N₂</code> làm tung độ Frost thay đổi một lượng <code>Δ(N·E°) = (N₂ − N₁) × E°(N₂/N₁)</code> (hệ số góc của đoạn thẳng nối hai điểm trên giản đồ Frost bằng đúng <code>E°(N₂/N₁)</code>!).',
        'Cộng tuần tự 4 bước nhảy từ <code>Mn(0) → Mn²⁺(+2) → MnO₂(+4) → MnO₄²⁻(+6) → MnO₄⁻(+7)</code> với đúng số electron <code>ΔN</code> của từng chặng: <code>2(−1.18) + 2(+1.23) + 2(+2.26) + 1(+0.56)</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao các nhà hóa học vô cơ Oxford – Cambridge (Arthur Frost &amp; Evelyn Ebsworth) lại sáng tạo ra đồ thị vẽ <code>N·E°</code> theo số oxi hóa <code>N</code> thay vì chỉ đọc chuỗi số Latimer? Bởi vì thế điện cực <code>E°</code> là đại lượng cường độ nên không thể cộng trừ trực tiếp khi khác số electron trao đổi, trong khi năng lượng tự do Gibbs chuẩn của quá trình oxi hóa một mol đơn chất <code>X(0)</code> lên trạng thái <code>X(N)</code> (tương ứng đảo dấu bán phản ứng khử <code>X(N) + N e⁻ ⟶ X(0)</code>, nơi <code>ΔG°<sub>khử</sub> = −N·F·E°(N/0)</code>) cho ta đại lượng <b>volt-đương lượng</b> <code>N·E° = ΔG°(0 → N) ÷ F</code> tỷ lệ thuận trực tiếp với năng lượng tự do Gibbs! Nhờ đó trên giản đồ Frost: (1) tiểu phân nằm ở <b>đáy thấp nhất</b> (<code>Mn²⁺</code> tại <code>−2.36 V</code>) bền nhiệt động nhất ở <code>pH = 0</code>; (2) <b>độ dốc</b> dây cung nối hai điểm <code>(N₁, y₁)</code> và <code>(N₂, y₂)</code> bất kỳ bằng đúng thế khử chuẩn <code>E°(N₂/N₁) = (y₂ − y₁) ÷ (N₂ − N₁)</code>; và (3) điểm nằm <b>lồi lên phía trên</b> dây cung nối hai lân cận (như <code>MnO₄²⁻</code>) sẽ tự phân hủy dị ly!</p>
        <ol>
          <li><b>Mở khóa 1 (Thiết lập quy tắc bước nhảy volt-đương lượng Luther – Frost):</b> Giữa hai bậc oxi hóa <code>N<sub>k−1</sub></code> và <code>N<sub>k</sub></code> trao đổi <code>ΔN<sub>k</sub> = N<sub>k</sub> − N<sub>k−1</sub></code> electron, biến thiên tung độ Frost là <code>y(N<sub>k</sub>) − y(N<sub>k−1</sub>) = ΔN<sub>k</sub> · E°(N<sub>k</sub>/N<sub>k−1</sub>)</code>.</li>
          <li><b>Mở khóa 2 (Leo thang tuần tự qua 4 bậc oxi hóa của Mangan):</b> Xuất phát từ <code>y(0) = 0.00 V</code>, tính lần lượt <code>y(+2) = −2.36 V</code>, <code>y(+4) = +0.10 V</code>, <code>y(+6) = +4.62 V</code> và chốt đỉnh <code>y(+7) = +5.18 V</code>.</li>
          <li><b>Mở khóa 3 (Kiểm chứng chéo bằng thế khử kinh điển MnO₄⁻/Mn²⁺):</b> Độ dốc dây cung nối <code>Mn²⁺(+2; −2.36 V)</code> tới <code>MnO₄⁻(+7; +5.18 V)</code> cho <code>(5.18 − (−2.36)) ÷ 5 = +1.508 V ≈ +1.51 V</code> khớp tuyệt đối sổ tay điện hóa quốc tế!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Cộng dồn bậc thang volt-đương lượng Δ(N·E°) ★',
          title: 'Xây dựng tọa độ từng đỉnh trên giản đồ Frost từ Mn(0) đến Mn(+7) theo quy tắc độ dốc dây cung',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Xác định số oxi hóa N &amp; Công thức bước nhảy tung độ Frost):</b></p>
            <ul>
              <li>Xác định số oxi hóa <code>N</code> của mangan trong dãy tiểu phân ở <code>pH = 0</code>: <code>Mn(r)</code> có <code>N₀ = 0</code>; <code>Mn²⁺</code> có <code>N₁ = +2</code>; <code>MnO₂</code> có <code>N₂ = +4</code>; <code>MnO₄²⁻</code> có <code>N₃ = +6</code>; và <code>MnO₄⁻</code> có <code>N₄ = +7</code>.</li>
              <li>Gọi <code>y(N) = N · E°(Mn(N)/Mn(0))</code> là tung độ trên giản đồ Frost (với gốc <code>y(0) = 0.00 V</code>). Theo định luật bảo toàn năng lượng tự do Gibbs (quy tắc cộng điện lượng Luther), hiệu hai tung độ liên tiếp bằng tích số electron trao đổi nhân với thế khử chuẩn của cặp đó:</li>
            </ul>
            <div class="math-block">y(N<sub>k</sub>) = y(N<sub>k−1</sub>) + (N<sub>k</sub> − N<sub>k−1</sub>) · E°(N<sub>k</sub> / N<sub>k−1</sub>)</div>
            <p>✅ <b>Chốt Bước 1:</b> Tung độ <code>y(+7)</code> là tổng đại số của 4 gia số volt-đương lượng dọc theo chuỗi <code>0 → +2 → +4 → +6 → +7</code>.</p>

            <p><b>Bước 2 (Tính tuần tự tung độ Frost của các trạng thái trung gian Mn²⁺, MnO₂ và MnO₄²⁻):</b></p>
            <p>Thay lần lượt từng cặp thế khử chuẩn ở <code>pH = 0</code> và số electron trao đổi <code>ΔN</code> tương ứng:</p>
            <div class="math-block">• Tại N = +2 (Mn²⁺, ΔN = 2): &nbsp; y(+2) = 0.00 + 2 × (−1.18) = −2.36 V</div>
            <div class="math-block">• Tại N = +4 (MnO₂, ΔN = 2): &nbsp; y(+4) = −2.36 + 2 × (+1.23) = −2.36 + 2.46 = +0.10 V</div>
            <div class="math-block">• Tại N = +6 (MnO₄²⁻, ΔN = 2): &nbsp; y(+6) = +0.10 + 2 × (+2.26) = +0.10 + 4.52 = +4.62 V</div>
            <p>✅ <b>Chốt Bước 2:</b> Ba mốc trung gian trên giản đồ Frost là <code>Mn²⁺ (−2.36 V, cực tiểu bền nhất)</code>, <code>MnO₂ (+0.10 V)</code> và <code>MnO₄²⁻ (+4.62 V)</code>.</p>

            <p><b>Bước 3 (Xác định tung độ Frost N·E° của ion pemanganat MnO₄⁻ tại N = +7):</b></p>
            <p>Bán phản ứng chuyển từ manganat <code>MnO₄²⁻ (+6)</code> lên pemanganat <code>MnO₄⁻ (+7)</code> chỉ trao đổi <code>ΔN = 7 − 6 = 1</code> electron với <code>E°(MnO₄⁻/MnO₄²⁻) = +0.56 V</code>:</p>
            <div class="math-block">y(+7) = N · E°(MnO₄⁻ / Mn) = y(+6) + (7 − 6) × (+0.56) = +4.62 + 0.56 = +5.18 V</div>
            <p>✅ <b>Chốt Bước 3:</b> Tung độ Frost của ion <code>MnO₄⁻</code> (<code>N = +7</code>) ở <code>pH = 0</code> bằng <code>+5.18 V</code> (<code>5.18 V</code>).</p>

            <p><b>Bước 4 (Kiểm chứng ý nghĩa hình học Frost: Tự phân hủy của MnO₄²⁻ &amp; Thế chuẩn MnO₄⁻/Mn²⁺):</b></p>
            <ul>
              <li>Dây cung nối <code>MnO₂ (+4; +0.10 V)</code> với <code>MnO₄⁻ (+7; +5.18 V)</code> đi qua hoành độ <code>N = +6</code> tại tung độ <code>0.10 + (2/3)(5.08) = +3.487 V &lt; +4.62 V</code> ⇒ Điểm <code>MnO₄²⁻ (+4.62 V)</code> nằm lồi hẳn phía trên dây cung nên trong axit <code>MnO₄²⁻</code> tự phân hủy tức thì thành <code>MnO₄⁻ + MnO₂↓</code>!</li>
              <li>Độ dốc dây cung nối <code>Mn²⁺ (+2; −2.36 V)</code> và <code>MnO₄⁻ (+7; +5.18 V)</code> bằng <code>(5.18 − (−2.36)) ÷ (7 − 2) = 7.54 ÷ 5 = +1.508 V ≈ +1.51 V</code>, trùng khít thế chuẩn <code>E°(MnO₄⁻/Mn²⁺)</code>!</li>
            </ul>
            <p>✅ <b>Chốt Bước 4:</b> Giá trị tung độ Frost <code>N·E°</code> của <code>MnO₄⁻</code> là <code>5.18 V</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Tổ hợp Định luật Hess qua năng lượng tự do Gibbs ΔG°',
          title: 'Cộng 4 bán phản ứng khử theo hàm trạng thái ΔG° = −nFE° để khử mọi tiểu phân trung gian',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập hệ 4 bán phản ứng khử chuẩn kèm biến thiên năng lượng tự do Gibbs ΔG°<sub>i</sub>):</b></p>
            <p>Để tránh mọi nghi ngờ về dấu quy ước của giản đồ Frost, ta viết tường minh 4 bán phản ứng khử ở <code>pH = 0</code> (mỗi phương trình có <code>ΔG°<sub>i</sub> = −n<sub>i</sub> · F · E°<sub>i</sub></code>):</p>
            <div class="math-block">(1) &nbsp; MnO₄⁻ + e⁻ ` + H.eqRxn('') + ` MnO₄²⁻ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ΔG°₁ = −1 · F · (+0.56) = −0.56 F</div>
            <div class="math-block">(2) &nbsp; MnO₄²⁻ + 4H⁺ + 2e⁻ ` + H.eqRxn('') + ` MnO₂ + 2H₂O &nbsp;&nbsp; ΔG°₂ = −2 · F · (+2.26) = −4.52 F</div>
            <div class="math-block">(3) &nbsp; MnO₂ + 4H⁺ + 2e⁻ ` + H.eqRxn('') + ` Mn²⁺ + 2H₂O &nbsp;&nbsp;&nbsp;&nbsp; ΔG°₃ = −2 · F · (+1.23) = −2.46 F</div>
            <div class="math-block">(4) &nbsp; Mn²⁺ + 2e⁻ ` + H.eqRxn('') + ` Mn(r) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ΔG°₄ = −2 · F · (−1.18) = +2.36 F</div>
            <p>✅ <b>Chốt Bước 1:</b> Bốn phương trình tạo thành chuỗi khử khép kín liên hoàn từ <code>MnO₄⁻ (+7)</code> về kim loại <code>Mn(0)</code>.</p>

            <p><b>Bước 2 (Áp dụng Định luật Hess cộng vế theo vế 4 bán phản ứng khử):</b></p>
            <p>Cộng <code>(1) + (2) + (3) + (4)</code>, các tiểu phân trung gian <code>MnO₄²⁻, MnO₂, Mn²⁺</code> tự động triệt tiêu ở hai vế, thu được bán phản ứng tổng cộng trao đổi <code>N = 7</code> electron:</p>
            <div class="math-block">MnO₄⁻ + 8H⁺ + 7e⁻ ` + H.eqRxn('') + ` Mn(r) + 4H₂O &nbsp;;&nbsp; ΔG°<sub>tổng</sub> = (−0.56 − 4.52 − 2.46 + 2.36) F = −5.18 F</div>
            <p>✅ <b>Chốt Bước 2:</b> Năng lượng tự do Gibbs chuẩn của quá trình khử <code>7e⁻</code> từ <code>MnO₄⁻</code> về <code>Mn(0)</code> là <code>ΔG°<sub>tổng</sub> = −5.18 F</code> (tức <code>−499.8 kJ/mol</code>).</p>

            <p><b>Bước 3 (Rút trực tiếp đại lượng volt-đương lượng Frost N·E° từ ΔG°<sub>tổng</sub>):</b></p>
            <p>Mặt khác, đối với bán phản ứng tổng <code>MnO₄⁻ + 8H⁺ + 7e⁻ ⇌ Mn(r) + 4H₂O</code>, ta có <code>ΔG°<sub>tổng</sub> = −7 · F · E°(MnO₄⁻/Mn) = −(N · E°) · F</code>. Chia hai vế cho <code>(−F)</code>:</p>
            <div class="math-block">N · E° = 7 · E°(MnO₄⁻ / Mn) = ` + H.frac('−ΔG°<sub>tổng</sub>', 'F') + ` = +5.18 V</div>
            <p>✅ <b>Chốt Bước 3:</b> Đại lượng volt-đương lượng <code>N·E°</code> của <code>MnO₄⁻</code> bằng <code>+5.18 V</code> (ứng với thế chuẩn gộp <code>E°(MnO₄⁻/Mn) = +5.18 ÷ 7 = +0.740 V</code>).</p>

            <p><b>Bước 4 (Tổng kết bản chất nhiệt động học của trục tung Frost):</b></p>
            <p>Cách 2 chứng minh chặt chẽ vì sao tung độ Frost được viết là <code>N·E° = ΔG°(Mn(0) → Mn(N)) ÷ F</code>: dấu dương lớn <code>+5.18 V</code> phản ánh <code>MnO₄⁻</code> nằm ở mức thế năng tự do Gibbs rất cao so với <code>Mn(0)</code> và càng cao hơn nữa so với hố thế <code>Mn²⁺ (−2.36 V)</code>, giải thích sức oxi hóa mãnh liệt của thuốc tím trong môi trường axit!</p>
            <p>✅ <b>Chốt Bước 4:</b> Tung độ Frost <code>N·E°(MnO₄⁻) = 5.18 V</code>.</p>
          `
        },
        {
          tab: 'Cách 3: Thu gọn sơ đồ Latimer 2 chặng qua cặp chuẩn MnO₄⁻/Mn²⁺',
          title: 'Gộp trước 3 chặng đầu thành thế chuẩn quen thuộc E°(MnO₄⁻/Mn²⁺) = +1.508 V rồi ghép với Mn²⁺/Mn',
          bodyHtml: `
            <p><b>Bước 1 (Gộp cụm 3 cặp trạng thái oxi hóa cao +7 → +6 → +4 → +2 trên giản đồ Latimer):</b></p>
            <p>Trong hóa phân tích định lượng pemanganat, cụm ba chặng từ <code>MnO₄⁻ (+7)</code> xuống <code>Mn²⁺ (+2)</code> (tổng cộng <code>n₁ = 1 + 2 + 2 = 5</code> electron) luôn đi chung thành bán phản ứng chuẩn độ kinh điển. Áp dụng công thức Luther cho 3 chặng này:</p>
            <div class="math-block">E°(MnO₄⁻ / Mn²⁺) = ` + H.frac('1 × (+0.56) + 2 × (+2.26) + 2 × (+1.23)', '1 + 2 + 2') + ` = ` + H.frac('0.56 + 4.52 + 2.46', '5') + ` = ` + H.frac('7.54', '5') + ` = +1.508 V</div>
            <p>✅ <b>Chốt Bước 1:</b> Thế khử chuẩn của cặp <code>MnO₄⁻/Mn²⁺</code> tính từ bộ dữ kiện bằng <code>+1.508 V</code> (con số <code>+1.51 V</code> quen thuộc giúp kiểm soát ngay không có lỗi bấm máy!).</p>

            <p><b>Bước 2 (Ghép sơ đồ Latimer 2 chặng rút gọn Mn(+7) → Mn(+2) → Mn(0)):</b></p>
            <p>Bây giờ toàn bộ chuỗi 4 bước chỉ còn lại đúng 2 mũi tên nối tiếp: chặng <code>5e⁻</code> từ <code>MnO₄⁻</code> về <code>Mn²⁺</code> (<code>+1.508 V</code>) và chặng <code>2e⁻</code> từ <code>Mn²⁺</code> về <code>Mn(0)</code> (<code>−1.18 V</code>):</p>
            <div class="math-block">7 · E°(MnO₄⁻ / Mn) = 5 · E°(MnO₄⁻ / Mn²⁺) + 2 · E°(Mn²⁺ / Mn) = 5 × (+1.508) + 2 × (−1.18)</div>
            <p>✅ <b>Chốt Bước 2:</b> Phương trình cân bằng điện lượng rút gọn về tổng của hai tích số <code>5 × 1.508</code> và <code>2 × (−1.18)</code>.</p>

            <p><b>Bước 3 (Thực hiện phép tính đại số chốt tung độ Frost):</b></p>
            <div class="math-block">N · E° = 7.54 − 2.36 = +5.18 V</div>
            <p>✅ <b>Chốt Bước 3:</b> Tung độ Frost tại <code>N = +7</code> của <code>MnO₄⁻</code> là <code>+5.18 V</code>.</p>

            <p><b>Bước 4 (Mở rộng tính nhanh thế chuẩn cặp MnO₄⁻/MnO₂ ở môi trường trung tính):</b></p>
            <p>Cũng bằng kỹ thuật gộp nhánh Latimer <code>3e⁻</code> từ <code>+7</code> về <code>+4</code>, ta rút ngay được <code>E°(MnO₄⁻/MnO₂) = (1 × 0.56 + 2 × 2.26) ÷ 3 = 5.08 ÷ 3 = +1.693 V ≈ +1.70 V</code> — chính là thông số đầu vào trực tiếp của Bài 2 ngay sau đây!</p>
            <p>✅ <b>Chốt Bước 4:</b> Cả ba phương pháp độc lập đều hội tụ tuyệt đối tại <code>5.18 V</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Tung độ Frost (volt-đương lượng) <code>N·E°</code> của ion <code>MnO₄⁻</code> (<code>N = +7</code>) ở <code>pH = 0</code> là <code>5.18 V</code> (<code>+5.18 V</code>).',
      answerCalcHtml: '<code>N·E°(MnO₄⁻) = 2(−1.18) + 2(+1.23) + 2(+2.26) + 1(+0.56) = −2.36 + 2.46 + 4.52 + 0.56 = +5.18 V</code>.',
      answerVerifyHtml: 'Kiểm chứng dây cung <code>MnO₄⁻(+7) → Mn²⁺(+2)</code>: <code>E°(MnO₄⁻/Mn²⁺) = [5.18 − (−2.36)] ÷ (7 − 2) = 7.54 ÷ 5 = +1.508 V ≈ +1.51 V</code> khớp sổ tay điện hóa chuẩn.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy chí mạng khi đọc và dựng Giản đồ Frost (VChO / IChO)</div><ul><li><b>Bẫy 1 (Nhân nhầm số oxi hóa tuyệt đối N thay vì độ biến thiên ΔN ở từng bước nhảy!):</b> Nhiều thí sinh lấy <code>2(−1.18) + 4(+1.23) + 6(+2.26) + 7(+0.56) = +20.04 V</code> — quên mất rằng mỗi cặp thế khử chỉ trao đổi <code>ΔN = N<sub>k</sub> − N<sub>k−1</sub></code> electron (<code>2, 2, 2, 1</code>) chứ không phải khử thẳng về <code>0</code>!</li><li><b>Bẫy 2 (Cộng trực tiếp 4 thế điện cực chuẩn E° không nhân trọng số electron):</b> Lấy <code>−1.18 + 1.23 + 2.26 + 0.56 = +2.87 V</code> (vi phạm nguyên lý <code>E°</code> không phải hàm trạng thái cộng tính!).</li><li><b>Bẫy 3 (Quên chia cho 7 nếu đề hỏi E°(MnO₄⁻/Mn), hoặc ngược lại chia thừa cho 7 khi đề hỏi tung độ Frost N·E°!):</b> Đọc thật kỹ yêu cầu đề: tung độ Frost là tích volt-đương lượng <code>N·E° = +5.18 V</code>, còn thế khử về kim loại mới là <code>E° = +5.18 ÷ 7 = +0.74 V</code>!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Khi chuyển giản đồ Frost từ <code>pH = 0</code> sang môi trường kiềm <code>pH = 14</code> (giản đồ Frost cơ bản <code>N·E°<sub>B</sub></code>), các đỉnh oxyanion ở bậc cao hạ thấp mạnh khiến điểm <code>MnO₄²⁻ (+6)</code> từ lồi chuyển sang <b>lõm bền vững</b> — giải thích vì sao đun <code>KMnO₄</code> trong kiềm đặc hoặc nấu chảy kiềm tạo muối manganat xanh lục <code>K₂MnO₄</code> cực bền mà vừa axit hóa là chuyển ngay sang màu tím + kết tủa nâu đen <code>MnO₂</code>!</p>',
      exam2: {
        title: 'Sự Phụ Thuộc pH Trên Giản Đồ Pourbaix Của Cặp MnO₄⁻ / MnO₂(r) Ở 25 °C',
        exam: 'IChO Competition, USNCO National Part II & Đề HSG Quốc Gia VChO',
        twistSummary: 'Phương trình Nernst cho đường biên dị thể lỏng – rắn trên giản đồ Pourbaix với tỉ số proton/electron 4H⁺ : 3e⁻ tạo hệ số góc −(4/3) × 0.0592 V/pH và hoạt độ a(MnO₂, r) = 1.',
        answerUnit: 'V',
        answerTolerance: { value: 1.1672, relTol: 0.003, absTol: 0.003 },
        answerPlaceholder: 'Nhập thế điện cực E của cặp MnO₄⁻/MnO₂ (V)...',
        acceptedAnswers: ['1.167', '1.1672', '1,167', '1.17'],
        statementHtml: `
          <p>Trên giản đồ thế – pH (giản đồ Pourbaix) của mangan ở <code>25 °C</code>, đường ranh giới giữa vùng bền của ion pemanganat <code>MnO₄⁻(aq)</code> và pha rắn mangan(IV) đioxit <code>MnO₂(r)</code> ứng với bán phản ứng thuận nghịch: <code>MnO₄⁻(aq) + 4H⁺(aq) + 3e⁻ ⇌ MnO₂(r) + 2H₂O(l)</code> có thế khử chuẩn <code>E° = +1.700 V</code> (lấy hằng số Nernst <code>(R·T·ln 10) ÷ F = 0.0592 V</code>). Xét một dung dịch xử lý nước có nồng độ <code>[MnO₄⁻] = 1.00 × 10⁻³ M</code> được đệm ổn định tại <code>pH = 6.00</code>.</p>
          <p>Tính thế điện cực <code>E</code> của cặp <code>MnO₄⁻ / MnO₂(r)</code> trong dung dịch trên (theo đơn vị <code>V</code>, làm tròn đến 3 chữ số thập phân).</p>
        `,
        hints: [
          'Viết phương trình Nernst ở <code>25 °C</code> cho bán phản ứng trao đổi <code>n = 3</code> electron; nhớ gán hoạt độ bằng <code>1</code> cho cả chất rắn nguyên chất <code>MnO₂(r)</code> lẫn dung môi <code>H₂O(l)</code>!',
          'Biểu thức dưới dấu logarit là tích <code>[MnO₄⁻] · [H⁺]⁴</code> (chú ý lũy thừa bậc <code>4</code> của nồng độ ion <code>H⁺ = 10⁻⁶ M</code>!).',
          'Tính <code>log₁₀(10⁻³ × 10⁻²⁴) = −27.00</code> rồi chia gọn cho <code>n = 3</code> được đúng <code>−9</code> trước khi nhân với <code>0.0592 V</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Giản đồ Pourbaix (Marcel Pourbaix) là bản đồ pha nhiệt động 2 chiều kết hợp phương trình Nernst (theo trục tung <code>E</code>) với cân bằng axit – bazơ / kết tủa (theo trục hoành <code>pH</code>). Mọi đường biên trên giản đồ Pourbaix đều rơi vào 1 trong 3 họ hình học: <i>(1) Đường nằm ngang</i> (chỉ trao đổi electron, không có <code>H⁺</code> nên độc lập với <code>pH</code>); <i>(2) Đường thẳng đứng</i> (chỉ trao đổi <code>H⁺/OH⁻</code> không đổi số oxi hóa nên độc lập với <code>E</code>); và <i>(3) Đường xiên góc âm</i> khi bán phản ứng tiêu thụ cả <code>m</code> proton lẫn <code>n</code> electron với độ dốc <code>dE/dpH = −(m/n) × 0.0592 V</code>! Đối với cặp <code>MnO₄⁻ / MnO₂(r)</code> có <code>m = 4, n = 3</code>, độ dốc lên tới <code>−78.9 mV</code> cho mỗi đơn vị <code>pH</code> — nghĩa là khi nâng từ axit mạnh <code>pH = 0</code> lên nước gần trung tính <code>pH = 6.00</code>, chỉ riêng hiệu ứng giảm nồng độ <code>H⁺</code> kèm pha loãng <code>MnO₄⁻ (10⁻³ M)</code> đã kéo tụt thế oxi hóa của thuốc tím xuống hơn <code>0.53 V</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Thiết lập thương số hoạt độ bán phản ứng dị thể):</b> Với pha rắn <code>a(MnO₂) = 1</code> và nước lỏng <code>a(H₂O) = 1</code>, phương trình Nernst là <code>E = E° + (0.0592 ÷ 3) · log₁₀([MnO₄⁻] · [H⁺]⁴)</code>.</li>
            <li><b>Mở khóa 2 (Khai thác lũy thừa cơ số 10 triệt tiêu sai số làm tròn):</b> Tại <code>[MnO₄⁻] = 10⁻³ M</code> và <code>[H⁺] = 10⁻⁶ M</code>, tích dưới logarit bằng <code>10⁻³ × (10⁻⁶)⁴ = 10⁻²⁷</code> cho <code>log₁₀ = −27</code> chia hết cho <code>3</code>!</li>
            <li><b>Mở khóa 3 (Kiểm tra biên ổn định nước Pourbaix):</b> Thế <code>1.167 V</code> tại <code>pH = 6.00</code> cao hơn đường oxy của nước <code>E(O₂/H₂O, pH=6) = 1.229 − 6 × 0.0592 = 0.874 V</code>, chứng tỏ <code>MnO₄⁻</code> vẫn oxi hóa mạnh các tạp chất hữu cơ/sắt(II) để kết tủa thành <code>MnO₂</code> lọc nước!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện nhiệt động ở 25 °C &amp; Quy đổi pH sang nồng độ mol [H⁺]):</b></p>
          <ul>
            <li>Bán phản ứng khử dị thể: <code>MnO₄⁻(aq) + 4H⁺(aq) + 3e⁻ ⇌ MnO₂(r) + 2H₂O(l)</code> trao đổi <code>n = 3</code> electron, có <code>E° = +1.700 V</code> và hệ số Nernst <code>0.0592 V</code>.</li>
            <li>Nồng độ các cấu tử tan trong dung dịch đệm: <code>[MnO₄⁻] = 1.00 × 10⁻³ M = 10⁻³ M</code>; tại <code>pH = 6.00</code> có <code>[H⁺] = 10<sup>−pH</sup> = 1.00 × 10⁻⁶ M</code>.</li>
            <li>Hoạt độ pha ngưng tụ tinh khiết theo quy ước chuẩn IUPAC: <code>a(MnO₂, r) = 1</code> và <code>a(H₂O, l) = 1</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Toàn bộ thông số đầu vào đã đồng bộ về trạng thái chuẩn nồng độ mol ở <code>25 °C</code> với <code>n = 3</code> và <code>m = 4</code>.</p>

          <p><b>Bước 2 (Thiết lập phương trình Nernst chính xác cho cặp MnO₄⁻ / MnO₂(r)):</b></p>
          <p>Viết phương trình Nernst theo chiều bán phản ứng khử (dạng oxi hóa trên tử số, dạng khử dưới mẫu số):</p>
          <div class="math-block">E = E° + ` + H.frac('0.0592', '3') + ` · log₁₀(` + H.frac('[MnO₄⁻] · [H⁺]⁴', 'a(MnO₂) · a(H₂O)²') + `) = E° + ` + H.frac('0.0592', '3') + ` · log₁₀([MnO₄⁻] · [H⁺]⁴)</div>
          <p>✅ <b>Chốt Bước 2:</b> Phương trình Nernst thu gọn không chứa lượng kết tủa rắn <code>MnO₂</code> miễn là pha rắn <code>MnO₂</code> hiện diện cân bằng với dung dịch.</p>

          <p><b>Bước 3 (Thay số lũy thừa cơ số 10 &amp; Tính giá trị thế điện cực E):</b></p>
          <p>Tính tích số nồng độ dưới dấu logarit thập phân để rút gọn phân số chính xác trước khi nhân:</p>
          <div class="math-block">[MnO₄⁻] · [H⁺]⁴ = 10⁻³ × (10⁻⁶)⁴ = 10⁻³ × 10⁻²⁴ = 10⁻²⁷ &nbsp;⟹&nbsp; log₁₀([MnO₄⁻] · [H⁺]⁴) = −27.00</div>
          <div class="math-block">E = 1.700 + ` + H.frac('0.0592', '3') + ` × (−27.00) = 1.700 − 9 × 0.0592 = 1.700 − 0.5328 = 1.1672 V ≈ 1.167 V</div>
          <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 3 chữ số thập phân, thế điện cực của cặp bằng <code>E = 1.167 V</code>.</p>

          <p><b>Bước 4 (Kiểm chứng độ giảm thế từng thành phần &amp; Kết luận):</b></p>
          <ul>
            <li>Sự pha loãng <code>MnO₄⁻</code> từ <code>1 M</code> xuống <code>10⁻³ M</code> làm thế giảm <code>(0.0592 ÷ 3) × 3 = 0.0592 V</code>; việc nâng <code>pH</code> từ <code>0</code> lên <code>6.00</code> làm thế giảm thêm <code>6 × (4/3) × 0.0592 = 0.4736 V</code>. Tổng độ sụt thế <code>0.0592 + 0.4736 = 0.5328 V</code> cho <code>1.700 − 0.5328 = 1.1672 V</code> khớp tuyệt đối!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Thế điện cực <code>E</code> của cặp <code>MnO₄⁻ / MnO₂(r)</code> bằng <code>1.167 V</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Phương trình Đường thẳng Tuyến tính Pourbaix E = E°′ − k · pH):</b></p>
          <p>Trên giản đồ Pourbaix vẽ cho đường đồng nồng độ chất tan <code>C = 1.00 × 10⁻³ M</code> (tiêu chuẩn địa hóa và ăn mòn quốc tế!), ta tách riêng tung độ gốc tại <code>pH = 0</code> và hệ số góc theo <code>pH</code>:</p>
          <div class="math-block">E(pH) = [E° + ` + H.frac('0.0592', '3') + ` · log₁₀[MnO₄⁻]] − (` + H.frac('4', '3') + ` × 0.0592) · pH</div>

          <p><b>Bước 2 (Thay tung độ gốc tại pH = 0 và độ dốc đường biên −0.07893 V/pH):</b></p>
          <div class="math-block">E(pH = 6.00) = (1.700 − 0.0592) − 8 × 0.0592 = 1.6408 − 0.4736 = 1.1672 V ≈ 1.167 V</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Ưu thế khi vẽ nguyên họ giản đồ Pourbaix):</b></p>
          <p>Cách 2 cho phép đọc ngay phương trình đường thẳng <code>E = 1.6408 − 0.07893 · pH</code> để tìm giao điểm ba pha (<i>triple point</i>) với các đường biên khác trên giản đồ Pourbaix (ví dụ tìm chính xác <code>pH</code> tại đó đường <code>MnO₄⁻/MnO₂</code> cắt đường oxy hóa nước <code>E = 1.229 − 0.0592 · pH</code>) chỉ bằng một phép giải hệ bậc nhất!</p>
        `,
        finalAnswerHtml: 'Thế điện cực của cặp <code>MnO₄⁻ / MnO₂(r)</code> tại <code>[MnO₄⁻] = 1.00 × 10⁻³ M</code> và <code>pH = 6.00</code> là <code>1.167 V</code>.',
        answerCalcHtml: '<code>E = 1.700 + (0.0592 ÷ 3) × log₁₀[10⁻³ × (10⁻⁶)⁴] = 1.700 + (0.0592 ÷ 3) × (−27) = 1.700 − 0.5328 = 1.1672 V ≈ 1.167 V</code>.',
        answerVerifyHtml: 'Kiểm chứng tách 2 hiệu ứng: <code>ΔE<sub>nồng độ</sub> = −0.0592 V</code> và <code>ΔE<sub>pH</sub> = −(4/3) × 0.0592 × 6.00 = −0.4736 V ⟹ E = 1.700 − 0.0592 − 0.4736 = 1.1672 V</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy phương trình Nernst phụ thuộc pH trên giản đồ Pourbaix</div><ul><li><b>Bẫy 1 (Quên số mũ 4 của [H⁺]⁴ nên lấy hệ số góc −0.0592 V/pH thay vì −(4/3) × 0.0592 V/pH!):</b> Nhiều thí sinh máy móc áp dụng quy tắc "cứ 1 đơn vị pH giảm 59.2 mV" (chỉ đúng khi <code>m = n</code> như <code>O₂/H₂O</code> hay <code>Quinon/Hiđroquinon</code>!), dẫn tới đáp số sai <code>1.286 V</code> hoặc <code>1.522 V</code>!</li><li><b>Bẫy 2 (Quên chia cho số electron trao đổi n = 3 ở số hạng nồng độ [MnO₄⁻]):</b> Trừ nhầm <code>3 × 0.0592 = 0.1776 V</code> thay vì <code>(3 ÷ 3) × 0.0592 = 0.0592 V</code> cho <code>[MnO₄⁻] = 10⁻³ M</code>, ra đáp số sai <code>1.049 V</code>!</li><li><b>Bẫy 3 (Ngược dấu cộng/trừ trước logarit Nernst làm thế tăng khi pH tăng!):</b> Cộng nhầm <code>1.700 + 0.5328 = +2.233 V</code>; luôn kiểm tra Le Chatelier: <code>H⁺</code> nằm ở vế chất đầu bán phản ứng khử, nên khi <code>pH</code> tăng (<code>[H⁺]</code> giảm), chiều khử yếu đi và <code>E</code> bắt buộc phải <b>giảm</b>!</li></ul>'
      },
      exam3: {
        title: 'Phương Trình Gibbs–Helmholtz Điện Hóa Xác Định ΔrH° Từ Hệ Số Nhiệt Độ (∂E°/∂T)_P',
        exam: 'IChO Competition, Mendeleev IMChO & Đề Chọn Đội Tuyển Quốc Tế TST',
        twistSummary: 'Đo sức điện động chuẩn E° và độ dốc theo nhiệt độ (∂E°/∂T)_P của pin chuẩn Weston cho phép xác định chính xác tuyệt đối cả ΔrG°, ΔrS° lẫn ΔrH° mà không cần nhiệt lượng kế!',
        answerUnit: 'kJ/mol',
        answerTolerance: { value: -219.46, relTol: 0.002, absTol: 0.2 },
        answerPlaceholder: 'Nhập biến thiên enthalpy chuẩn ΔrH° (kJ/mol, giữ dấu âm)...',
        acceptedAnswers: ['-219.5', '−219.5', '-219,5', '−219,5', '-219.46', '−219.46'],
        statementHtml: `
          <p>Một pin điện hóa chuẩn thuận nghịch (kiểu pin chuẩn Weston) vận hành với phản ứng trao đổi <code>n = 2</code> electron ở áp suất chuẩn. Tại <code>T = 298.15 K</code>, các phép đo vôn kế chính xác cao xác định được sức điện động chuẩn của pin là <code>E° = 1.0180 V</code> và hệ số nhiệt độ đẳng áp của sức điện động chuẩn là <code>(∂E°/∂T)<sub>P</sub> = −4.00 × 10⁻⁴ V/K</code> (cho hằng số Faraday <code>F = 96 485 C/mol</code>).</p>
          <p>Tính biến thiên enthalpy chuẩn <code>Δ<sub>r</sub>H°</code> của phản ứng xảy ra trong pin ở <code>298.15 K</code> (theo đơn vị <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân, giữ nguyên dấu âm).</p>
        `,
        hints: [
          'Tính biến thiên năng lượng tự do Gibbs chuẩn từ sức điện động: <code>Δ<sub>r</sub>G° = −n · F · E°</code> (chú ý đổi từ <code>J/mol</code> sang <code>kJ/mol</code> bằng cách chia cho <code>1000</code>!).',
          'Từ hệ thức nhiệt động cơ bản <code>(∂Δ<sub>r</sub>G°/∂T)<sub>P</sub> = −Δ<sub>r</sub>S°</code> và <code>Δ<sub>r</sub>G° = −nFE°</code>, rút ra công thức vàng cho entropy điện hóa: <code>Δ<sub>r</sub>S° = +n · F · (∂E°/∂T)<sub>P</sub></code> (chú ý dấu CỘNG!).',
          'Kết hợp <code>Δ<sub>r</sub>H° = Δ<sub>r</sub>G° + T · Δ<sub>r</sub>S°</code>; vì cả <code>Δ<sub>r</sub>G°</code> lẫn <code>Δ<sub>r</sub>S°</code> đều âm nên <code>Δ<sub>r</sub>H°</code> âm sâu hơn <code>Δ<sub>r</sub>G°</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong thực nghiệm hóa lý, việc đo <code>Δ<sub>r</sub>H°</code> và <code>Δ<sub>r</sub>S°</code> bằng nhiệt lượng kế thường gặp sai số thất thoát nhiệt tới vài phần trăm, trong khi phép đo điện thế bằng cầu xung đối hoặc vôn kế số dễ dàng đạt độ chính xác tới <code>10⁻⁵ V</code>! Phương trình <b>Gibbs – Helmholtz điện hóa</b> bắc cây cầu tuyệt mỹ nối vi phân nhiệt độ của sức điện động với entropy phản ứng: từ <code>dG = VdP − SdT</code> suy ra <code>Δ<sub>r</sub>S° = −(∂Δ<sub>r</sub>G°/∂T)<sub>P</sub> = −∂(−nFE°)/∂T = +nF(∂E°/∂T)<sub>P</sub></code>. Khi hệ số nhiệt độ <code>(∂E°/∂T)<sub>P</sub> &lt; 0</code>, entropy của phản ứng pin là âm (<code>Δ<sub>r</sub>S° &lt; 0</code>): điều đó có nghĩa ngoài công điện cực đại <code>|Δ<sub>r</sub>G°| = nFE°</code> cấp cho mạch ngoài, khi pin phóng điện thuận nghịch đẳng nhiệt nó còn <b>tỏa thêm một lượng nhiệt thuận nghịch</b> <code>q<sub>rev</sub> = T · Δ<sub>r</sub>S° &lt; 0</code> ra môi trường, khiến tổng nhiệt phản ứng đẳng áp <code>Δ<sub>r</sub>H° = Δ<sub>r</sub>G° + TΔ<sub>r</sub>S°</code> tỏa nhiệt mạnh hơn cả công điện!</p>
          <ol>
            <li><b>Mở khóa 1 (Định lượng công điện thuận nghịch chuẩn Δ<sub>r</sub>G°):</b> Thay <code>n = 2, F = 96 485 C/mol, E° = 1.0180 V</code> thu được <code>Δ<sub>r</sub>G° = −196.4435 kJ/mol</code>.</li>
            <li><b>Mở khóa 2 (Định lượng biến thiên entropy chuẩn Δ<sub>r</sub>S° từ đạo hàm nhiệt độ):</b> <code>Δ<sub>r</sub>S° = +2 × 96 485 × (−4.00 × 10⁻⁴) = −77.188 J/(mol·K)</code> ⇒ <code>TΔ<sub>r</sub>S° = −23.0136 kJ/mol</code>.</li>
            <li><b>Mở khóa 3 (Tổng hợp enthalpy Gibbs–Helmholtz):</b> Cộng hai số hạng cùng dấu âm <code>−196.4435 + (−23.0136) = −219.457 kJ/mol ≈ −219.5 kJ/mol</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện pin chuẩn thuận nghịch ở 298.15 K &amp; Tính Δ<sub>r</sub>G°):</b></p>
          <ul>
            <li>Thông số thực nghiệm tại <code>T = 298.15 K</code>: số electron trao đổi <code>n = 2</code>, hằng số Faraday <code>F = 96 485 C/mol</code> (nhớ thứ nguyên <code>1 C · V = 1 J</code>), sức điện động chuẩn <code>E° = 1.0180 V</code> và <code>(∂E°/∂T)<sub>P</sub> = −4.00 × 10⁻⁴ V/K</code>.</li>
            <li>Tính biến thiên năng lượng tự do Gibbs chuẩn của phản ứng pin:</li>
          </ul>
          <div class="math-block">Δ<sub>r</sub>G° = −n · F · E° = −2 × 96 485 × 1.0180 = −196 443.46 J/mol = −196.4435 kJ/mol</div>
          <p>✅ <b>Chốt Bước 1:</b> Ở <code>298.15 K</code>, biến thiên năng lượng tự do Gibbs chuẩn là <code>Δ<sub>r</sub>G° = −196.4435 kJ/mol</code>.</p>

          <p><b>Bước 2 (Thiết lập hệ thức đạo hàm entropy điện hóa &amp; Tính Δ<sub>r</sub>S° cùng T·Δ<sub>r</sub>S°):</b></p>
          <p>Lấy đạo hàm riêng theo nhiệt độ ở áp suất không đổi hai vế của biểu thức <code>Δ<sub>r</sub>G° = −n · F · E°</code> kết hợp định luật nhiệt động thứ hai <code>(∂Δ<sub>r</sub>G°/∂T)<sub>P</sub> = −Δ<sub>r</sub>S°</code>:</p>
          <div class="math-block">Δ<sub>r</sub>S° = +n · F · (` + H.frac('∂E°', '∂T') + `)<sub>P</sub> = 2 × 96 485 × (−4.00 × 10⁻⁴) = −77.188 J/(mol·K)</div>
          <p>Nhân với nhiệt độ tuyệt đối <code>T = 298.15 K</code> và đổi đồng bộ sang đơn vị <code>kJ/mol</code>:</p>
          <div class="math-block">T · Δ<sub>r</sub>S° = 298.15 K × (−77.188 J·mol⁻¹·K⁻¹) = −23 013.60 J/mol = −23.0136 kJ/mol</div>
          <p>✅ <b>Chốt Bước 2:</b> Nhiệt thuận nghịch trao đổi với bình điều nhiệt khi pin hoạt động là <code>q<sub>rev</sub> = TΔ<sub>r</sub>S° = −23.0136 kJ/mol</code> (pin tỏa nhiệt nhẹ khi phóng điện thuận nghịch!).</p>

          <p><b>Bước 3 (Áp dụng định nghĩa hàm Gibbs tính biến thiên enthalpy chuẩn Δ<sub>r</sub>H°):</b></p>
          <p>Từ hệ thức cơ bản <code>Δ<sub>r</sub>G° = Δ<sub>r</sub>H° − T · Δ<sub>r</sub>S°</code> suy ra:</p>
          <div class="math-block">Δ<sub>r</sub>H° = Δ<sub>r</sub>G° + T · Δ<sub>r</sub>S° = −196.4435 + (−23.0136) = −219.4571 kJ/mol ≈ −219.5 kJ/mol</div>
          <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 1 chữ số thập phân, biến thiên enthalpy chuẩn là <code>Δ<sub>r</sub>H° = −219.5 kJ/mol</code>.</p>

          <p><b>Bước 4 (Kiểm chứng thứ nguyên, Chiều biến thiên Le Chatelier – van’t Hoff &amp; Kết luận):</b></p>
          <ul>
            <li>Vì phản ứng pin tỏa nhiệt mạnh (<code>Δ<sub>r</sub>H° = −219.5 kJ/mol &lt; 0</code>) và giảm entropy (<code>Δ<sub>r</sub>S° &lt; 0</code>), khi tăng nhiệt độ cân bằng dịch chuyển theo chiều nghịch (giảm <code>K</code> và giảm <code>E°</code>), phù hợp hoàn toàn với dấu âm của hệ số nhiệt độ <code>(∂E°/∂T)<sub>P</sub> = −4.00 × 10⁻⁴ V/K</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Biến thiên enthalpy chuẩn của phản ứng trong pin ở <code>298.15 K</code> là <code>−219.5 kJ/mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Gộp trực tiếp Phương trình Gibbs–Helmholtz dạng Thế Enthalpy):</b></p>
          <p>Thay vì tính rời <code>Δ<sub>r</sub>G°</code> và <code>Δ<sub>r</sub>S°</code>, ta thế thẳng <code>Δ<sub>r</sub>G° = −nFE°</code> vào dạng cổ điển của phương trình Gibbs–Helmholtz <code>[∂(ΔG°/T)/∂T]<sub>P</sub> = −ΔH°/T²</code> (tức <code>Δ<sub>r</sub>H° = Δ<sub>r</sub>G° − T(∂Δ<sub>r</sub>G°/∂T)<sub>P</sub></code>) để rút nhân tử chung <code>(−nF)</code>:</p>
          <div class="math-block">Δ<sub>r</sub>H° = −n · F · [E° − T · (` + H.frac('∂E°', '∂T') + `)<sub>P</sub>]</div>

          <p><b>Bước 2 (Thay số 1 dòng qua Thế nhiệt trung hòa E<sub>tn</sub> = 1.13726 V):</b></p>
          <div class="math-block">Δ<sub>r</sub>H° = −2 × 96.485 kJ/(mol·V) × [1.0180 − 298.15 × (−4.00 × 10⁻⁴)] = −192.97 × 1.13726 = −219.457 kJ/mol ≈ −219.5 kJ/mol</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Ý nghĩa của Thế nhiệt trung hòa):</b></p>
          <p>Đại lượng trong ngoặc vuông <code>1.13726 V</code> chính là <i>thế nhiệt trung hòa</i> của pin: vì <code>1.0180 V &lt; 1.13726 V</code>, phần chênh <code>0.11926 V</code> thoát ra dưới dạng nhiệt thuận nghịch. Công thức gộp ở Cách 2 giúp giảm một nửa phép nhân với hằng số Faraday <code>F</code> trong phòng thi IChO!</p>
        `,
        finalAnswerHtml: 'Biến thiên enthalpy chuẩn của phản ứng trong pin ở <code>298.15 K</code> là <code>Δ<sub>r</sub>H° = −219.5 kJ/mol</code>.',
        answerCalcHtml: '<code>Δ<sub>r</sub>G° = −2 × 96.485 × 1.0180 = −196.4435 kJ/mol; Δ<sub>r</sub>S° = 2 × 96485 × (−4.00×10⁻⁴) = −77.188 J/(mol·K) ⟹ Δ<sub>r</sub>H° = −196.4435 − 23.0136 = −219.457 ≈ −219.5 kJ/mol</code>.',
        answerVerifyHtml: 'Kiểm chứng công thức Gibbs–Helmholtz gộp: <code>−2 × 96.485 × [1.0180 − 298.15 × (−0.0004)] = −192.97 × 1.13726 = −219.457 kJ/mol</code> khớp 100%.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy dấu và đơn vị kinh điển ở bài toán Gibbs–Helmholtz Điện hóa</div><ul><li><b>Bẫy 1 (Nhầm dấu trừ thành dấu cộng trong Δ<sub>r</sub>S° = +nF(∂E°/∂T)<sub>P</sub>!):</b> Quên rằng hai dấu trừ trong <code>ΔS° = −∂(−nFE°)/∂T</code> khử nhau thành dấu cộng! Nếu đặt nhầm dấu trừ sẽ ra <code>Δ<sub>r</sub>S° = +77.19 J/(mol·K)</code> và dẫn tới đáp số sai hoàn toàn <code>Δ<sub>r</sub>H° = −173.4 kJ/mol</code>!</li><li><b>Bẫy 2 (Cộng trực tiếp J/mol với kJ/mol không đổi đơn vị!):</b> Lấy <code>−196.44 kJ/mol + (−23 013.6 J/mol)</code> ra con số phi lý <code>−23 210 kJ/mol</code>!</li><li><b>Bẫy 3 (Ghi thiếu dấu âm của phản ứng tỏa nhiệt Δ<sub>r</sub>H°):</b> Phản ứng tự diễn biến trong pin có cả <code>E° &gt; 0</code> và <code>(∂E°/∂T)<sub>P</sub> &lt; 0</code> bắt buộc là phản ứng tỏa nhiệt mang dấu âm <code>−219.5 kJ/mol</code>!</li></ul>'
      },
      exam4: {
        title: 'Hiệu Suất Nhiệt Động Cực Đại Lý Thuyết η_max Của Pin Nhiên Liệu Hiđro – Oxy PEMFC',
        exam: 'IChO Competition, UKChO & Đề HSG Quốc Gia VChO — Hóa Lý Năng Lượng Xanh',
        twistSummary: 'Pin nhiên liệu chuyển hóa trực tiếp hóa năng thành điện năng không qua chu trình nhiệt Carnot nên bị giới hạn bởi tỉ số |ΔrG°| / |ΔrH°| = 83.0% ở 298.15 K do hao phí entropy ngưng tụ 1.5 mol khí thành nước lỏng.',
        answerUnit: '%',
        answerTolerance: { value: 82.96, relTol: 0.003, absTol: 0.15 },
        answerPlaceholder: 'Nhập hiệu suất nhiệt động cực đại η_max (%)...',
        acceptedAnswers: ['83.0', '83', '82.96', '83,0', '82,96'],
        statementHtml: `
          <p>Pin nhiên liệu màng trao đổi proton (PEMFC) sản xuất điện năng sạch trực tiếp từ phản ứng oxi hóa hiđro bằng oxy tạo nước lỏng ở <code>T = 298.15 K</code> và áp suất chuẩn <code>1 bar</code>: <code>H₂(k) + ½O₂(k) ⟶ H₂O(l)</code>. Cho các đại lượng nhiệt động tạo thành chuẩn ở <code>298.15 K</code> của nước lỏng là <code>Δ<sub>f</sub>H°(H₂O, l) = −285.8 kJ/mol</code> và <code>Δ<sub>f</sub>G°(H₂O, l) = −237.1 kJ/mol</code>.</p>
          <p>Tính hiệu suất nhiệt động cực đại lý thuyết <code>η<sub>max</sub> = (|Δ<sub>r</sub>G°| ÷ |Δ<sub>r</sub>H°|) × 100%</code> của pin nhiên liệu này ở <code>298.15 K</code> (theo đơn vị <code>%</code>, làm tròn đến 1 chữ số thập phân).</p>
        `,
        hints: [
          'Vì <code>H₂(k)</code> và <code>O₂(k)</code> đều là đơn chất bền ở trạng thái chuẩn (<code>Δ<sub>f</sub>H° = 0</code>, <code>Δ<sub>f</sub>G° = 0</code>), biến thiên <code>Δ<sub>r</sub>H°</code> và <code>Δ<sub>r</sub>G°</code> của phản ứng bằng đúng giá trị tạo thành chuẩn của <code>1 mol H₂O(l)</code>!',
          'Công điện thuận nghịch cực đại (công phi giãn nở <code>|w′<sub>max</sub>|</code>) thu được từ <code>1 mol H₂</code> bằng <code>|Δ<sub>r</sub>G°| = 237.1 kJ/mol</code>, còn tổng nhiệt trị cao (HHV) của nhiên liệu bằng <code>|Δ<sub>r</sub>H°| = 285.8 kJ/mol</code>.',
          'Tính tỉ số <code>(237.1 ÷ 285.8) × 100%</code> và làm tròn đến 1 chữ số thập phân!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao xe điện chạy pin nhiên liệu hiđro (PEMFC) lại đạt hiệu suất thực tế cao gấp đôi động cơ đốt trong chạy xăng hay tuabin nhiệt điện ở cùng nhiệt độ vận hành thấp (<code>25–80 °C</code>)? Bởi vì động cơ nhiệt đốt cháy nhiên liệu thành nhiệt hỗn loạn trước rồi mới biến nhiệt thành công cơ học nên bị khóa cứng bởi hiệu suất chu trình Carnot <code>η<sub>Carnot</sub> = 1 − T<sub>lạnh</sub>/T<sub>nóng</sub></code> (ở <code>80 °C → 25 °C</code> chỉ đạt vỏn vẹn <code>15.6%</code>!). Ngược lại, pin nhiên liệu là một thiết bị <b>điện hóa đẳng nhiệt</b> chuyển thẳng năng lượng liên kết hóa học thành dòng electron có trật tự mà không đi qua trung gian nhiệt hỗn loạn, nên công điện cực đại của nó được quyết định bởi định luật nhiệt động thứ hai cho công phi thể tích: <code>|w<sub>điện, max</sub>| = |Δ<sub>r</sub>G°|</code>! Tuy nhiên, hiệu suất ở đây vẫn không đạt <code>100%</code> mà dừng ở <code>83.0%</code> vì phản ứng biến <code>1.5 mol</code> khí tự do (<code>1 mol H₂ + 0.5 mol O₂</code>) thành <code>1 mol</code> nước lỏng trật tự làm entropy giảm mạnh (<code>Δ<sub>r</sub>S° ≈ −163.3 J·mol⁻¹·K⁻¹ &lt; 0</code>), buộc hệ phải nhả ra môi trường một nhiệt lượng thuận nghịch không thể tránh khỏi <code>T|Δ<sub>r</sub>S°| = 48.7 kJ/mol</code> (<code>17.0%</code>)!</p>
          <ol>
            <li><b>Mở khóa 1 (Đồng nhất Δ<sub>r</sub>H° và Δ<sub>r</sub>G° của phản ứng pin với enthalpy/Gibbs tạo thành H₂O(l)):</b> <code>Δ<sub>r</sub>H° = −285.8 kJ/mol</code> và <code>Δ<sub>r</sub>G° = −237.1 kJ/mol</code>.</li>
            <li><b>Mở khóa 2 (Thiết lập tỉ số công điện cực đại trên tổng nhiệt trị cao HHV):</b> <code>η<sub>max</sub> = (237.1 ÷ 285.8) × 100% = 82.960% ≈ 83.0%</code>.</li>
            <li><b>Mở khóa 3 (Kiểm chứng phần bù hao phí entropy thuận nghịch):</b> Phần thất thoát nhiệt bắt buộc <code>48.7 ÷ 285.8 = 17.04%</code> cộng với <code>82.96%</code> khớp đúng <code>100.00%</code> bảo toàn năng lượng!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện nhiệt động chuẩn ở 298.15 K &amp; Xác định Δ<sub>r</sub>H°, Δ<sub>r</sub>G° của phản ứng pin):</b></p>
          <ul>
            <li>Phương trình tổng cộng trong pin nhiên liệu PEMFC ứng với <code>1 mol H₂</code> tiêu thụ (trao đổi <code>n = 2</code> electron qua mạch ngoài): <code>H₂(k) + ½O₂(k) ⟶ H₂O(l)</code>.</li>
            <li>Do các đơn chất <code>H₂(k)</code> và <code>O₂(k)</code> ở trạng thái tham chiếu chuẩn có <code>Δ<sub>f</sub>H° = 0</code> và <code>Δ<sub>f</sub>G° = 0</code>, ta có ngay:</li>
          </ul>
          <div class="math-block">Δ<sub>r</sub>H° = Δ<sub>f</sub>H°(H₂O, l) = −285.8 kJ/mol &nbsp;;&nbsp; Δ<sub>r</sub>G° = Δ<sub>f</sub>G°(H₂O, l) = −237.1 kJ/mol</div>
          <p>✅ <b>Chốt Bước 1:</b> Mỗi mol khí <code>H₂</code> phản ứng có tổng biến thiên enthalpy <code>|Δ<sub>r</sub>H°| = 285.8 kJ/mol</code> và công điện thuận nghịch cực đại <code>|Δ<sub>r</sub>G°| = 237.1 kJ/mol</code>.</p>

          <p><b>Bước 2 (Tính hiệu suất nhiệt động cực đại lý thuyết η<sub>max</sub> ở 298.15 K):</b></p>
          <p>Ở áp suất và nhiệt độ không đổi, công phi giãn nở (công điện) cực đại mà hệ sinh ra bằng <code>w′<sub>max</sub> = −Δ<sub>r</sub>G° = 237.1 kJ/mol</code>, trong khi năng lượng hóa học toàn phần giải phóng nếu đốt cháy đẳng áp hoàn toàn thành nước lỏng là <code>|Δ<sub>r</sub>H°| = 285.8 kJ/mol</code>:</p>
          <div class="math-block">η<sub>max</sub> = ` + H.frac('|Δ<sub>r</sub>G°|', '|Δ<sub>r</sub>H°|') + ` × 100% = ` + H.frac('237.1', '285.8') + ` × 100% = 82.9601% ≈ 83.0%</div>
          <p>✅ <b>Chốt Bước 2:</b> Hiệu suất nhiệt động cực đại lý thuyết của pin nhiên liệu PEMFC ở <code>298.15 K</code> đạt <code>83.0%</code> (chính xác 2 chữ số thập phân là <code>82.96%</code>).</p>

          <p><b>Bước 3 (Phân tích cân bằng năng lượng và phần nhiệt tỏa thuận nghịch T·Δ<sub>r</sub>S°):</b></p>
          <p>Phần chênh lệch giữa biến thiên enthalpy và biến thiên năng lượng tự do Gibbs chính là lượng nhiệt thuận nghịch mà pin bắt buộc phải tỏa ra để bù đắp độ giảm entropy khi <code>1.5 mol</code> khí ngưng tụ thành <code>1 mol</code> chất lỏng:</p>
          <div class="math-block">T · Δ<sub>r</sub>S° = Δ<sub>r</sub>H° − Δ<sub>r</sub>G° = −285.8 − (−237.1) = −48.7 kJ/mol &nbsp;(chiếm ` + H.frac('48.7', '285.8') + ` × 100% = 17.04%)</div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng công điện cực đại (<code>82.96%</code>) và phần nhiệt entropy bắt buộc (<code>17.04%</code>) bảo toàn đúng <code>100.00%</code> enthalpy phản ứng.</p>

          <p><b>Bước 4 (Đối chiếu với sức điện động chuẩn E° = 1.229 V của pin nhiên liệu &amp; Kết luận):</b></p>
          <ul>
            <li>Từ <code>Δ<sub>r</sub>G° = −237 100 J/mol</code> với <code>n = 2, F = 96 485 C/mol</code> suy ra sức điện động chuẩn không tải của pin nhiên liệu là <code>E° = 237 100 ÷ (2 × 96 485) = 1.2287 V ≈ 1.23 V</code> (trùng khít hiệu thế chuẩn <code>E°(O₂/H₂O) − E°(H⁺/H₂) = 1.23 − 0.00 = 1.23 V</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Hiệu suất nhiệt động cực đại lý thuyết của pin nhiên liệu ở <code>298.15 K</code> là <code>83.0%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Tỉ số Sức điện động thuận nghịch E° trên Thế nhiệt trung hòa E<sub>tn</sub>):</b></p>
          <p>Các kỹ sư thiết kế stack pin nhiên liệu PEMFC định nghĩa <b>thế nhiệt trung hòa</b> (<i>thermoneutral voltage</i>) <code>E<sub>tn</sub> = |Δ<sub>r</sub>H°| ÷ (nF)</code> là điện áp giả định nếu toàn bộ <code>100%</code> enthalpy chuyển thành điện năng, song hành với sức điện động thuận nghịch chuẩn <code>E° = |Δ<sub>r</sub>G°| ÷ (nF)</code>:</p>
          <div class="math-block">E° = ` + H.frac('237 100', '2 × 96 485') + ` = 1.22869 V &nbsp;;&nbsp; E<sub>tn</sub> = ` + H.frac('285 800', '2 × 96 485') + ` = 1.48106 V</div>

          <p><b>Bước 2 (Tính hiệu suất qua tỉ số điện áp tế bào đơn E° / E<sub>tn</sub>):</b></p>
          <div class="math-block">η<sub>max</sub> = ` + H.frac('E°', 'E<sub>tn</sub>') + ` × 100% = ` + H.frac('1.22869 V', '1.48106 V') + ` × 100% = 82.96% ≈ 83.0%</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Ứng dụng đo hiệu suất thực tế trực tiếp bằng Vôn kế):</b></p>
          <p>Nhờ Cách 2, trên băng thử nghiệm công nghiệp người ta không cần đo nhiệt lượng mà chỉ cần đọc điện áp vận hành thực tế <code>U<sub>vận hành</sub></code> (ví dụ <code>0.74 V</code> ở mật độ dòng cao) rồi chia thẳng cho hằng số <code>E<sub>tn</sub> = 1.481 V</code> là biết ngay hiệu suất năng lượng thực của pin bằng <code>0.74 ÷ 1.481 = 50.0%</code>!</p>
        `,
        finalAnswerHtml: 'Hiệu suất nhiệt động cực đại lý thuyết của pin nhiên liệu <code>H₂ – O₂</code> ở <code>298.15 K</code> là <code>83.0%</code> (<code>82.96%</code>).',
        answerCalcHtml: '<code>η<sub>max</sub> = (|Δ<sub>r</sub>G°| ÷ |Δ<sub>r</sub>H°|) × 100% = (237.1 ÷ 285.8) × 100% = 82.960% ≈ 83.0%</code>.',
        answerVerifyHtml: 'Kiểm chứng qua tỉ số điện áp chuẩn <code>E° ÷ E<sub>tn</sub> = 1.2287 V ÷ 1.4811 V = 0.8296 (82.96% ≈ 83.0%)</code>; phần bù entropy <code>(285.8 − 237.1) ÷ 285.8 = 17.04%</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy nhiệt động học Pin Nhiên Liệu thường gặp trong đề IChO &amp; VChO</div><ul><li><b>Bẫy 1 (Áp dụng nhầm công thức hiệu suất động cơ nhiệt Carnot η = 1 − T₁/T₂!):</b> Pin nhiên liệu hoạt động đẳng nhiệt ở <code>298.15 K</code> (không phải máy nhiệt hai nguồn nóng – lạnh!) nên hoàn toàn không chịu giới hạn Carnot.</li><li><b>Bẫy 2 (Đảo ngược tử số và mẫu số lấy |ΔH°| ÷ |ΔG°| ra 120.5% &gt; 100%!):</b> Với phản ứng có <code>Δ<sub>r</sub>S° &lt; 0</code> như đốt hiđro, <code>|Δ<sub>r</sub>G°| &lt; |Δ<sub>r</sub>H°|</code> nên <code>η<sub>max</sub> = 83.0% &lt; 100%</code> (lưu ý thú vị: chỉ với những phản ứng tăng số mol khí có <code>Δ<sub>r</sub>S° &gt; 0</code> như <code>C(r) + ½O₂(k) ⟶ CO(k)</code> mới có <code>|ΔG°| &gt; |ΔH°|</code> vì pin hấp thụ thêm nhiệt từ môi trường!).</li><li><b>Bẫy 3 (Quên nhân 100% hoặc nhầm trạng thái H₂O(k) với H₂O(l)):</b> Đề yêu cầu đơn vị <code>%</code> nên phải điền <code>83.0</code> chứ không phải <code>0.83</code>; và nếu đề cho nhiệt trị thấp tạo hơi nước <code>H₂O(k)</code> (<code>−241.8 kJ/mol</code>, <code>−228.6 kJ/mol</code>) thì <code>η<sub>max, LHV</sub> = 94.5%</code> khác với chuẩn nước lỏng <code>83.0%</code>!</li></ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 411: CHUẨN ĐỘ TẠO PHỨC COMPLEXON EDTA (HẰNG SỐ BỀN ĐIỀU KIỆN K', CHE PHỨC CN⁻) & CỘT NHỰA TRAO ĐỔI ION
       ====================================================================== */
    {
      id: 411,
      grade: 4,
      domain: 'analyt',
      curriculumRank: 4.5,
      traditions: ['eu_cont', 'us', 'vn', 'intl'],
      topic: 'Chuyên đề 11: Chuẩn Độ Tạo Phức Complexon EDTA (Hằng Số Bền Điều Kiện K′, Che Phức CN⁻) & Cột Nhựa Trao Đổi Ion',
      shortTitle: 'Chuẩn Độ Complexon EDTA (Hằng Số Điều Kiện K\', Che Phức) & Sắc Ký Trao Đổi Ion',
      title: 'Tính Hằng Số Bền Điều Kiện log K′_{CaY} Của Phức Ca²⁺–EDTA Tại pH = 10.0',
      exam: 'IChO Competition, USNCO National & Đề HSG Quốc Gia VChO — Hóa Phân Tích Định Lượng',
      stars: 4,
      vizId: 'chem_411_edta_ionex',
      vizTitle: 'Đường Cong Phân Số α(Y⁴⁻) – Hằng Số Bền Điều Kiện EDTA, Giải Che KCN/HCHO & Cột Nhựa R–SO₃H',
      vizGuideHtml: 'Điều chỉnh <code>pH</code> dung dịch đệm từ axit sang kiềm để quan sát sự tăng vọt của phân số phối tử tự do <code>α(Y⁴⁻)</code>, bước nhảy <code>pCa</code> quanh điểm tương đương và cân bằng trao đổi đương lượng điện tích trên nhựa cationit <code>R–SO₃H</code>.',
      answerUnit: '',
      answerTolerance: { value: 10.24, relTol: 0.003, absTol: 0.02 },
      answerPlaceholder: 'Nhập giá trị log₁₀ K′_{CaY} tại pH = 10.0...',
      acceptedAnswers: ['10.24', '10,24'],
      statementHtml: `
        <p>Trong hóa phân tích định lượng bằng complexon III (muối đinatri của axit etylenđiamintetraaxetic, viết tắt <code>Na₂H₂Y</code>), phức chất tạo bởi ion <code>Ca²⁺</code> với dạng bazơ liên hợp hoàn toàn <code>Y⁴⁻</code> (<code>Ca²⁺ + Y⁴⁻ ⇌ [CaY]²⁻</code>) có hằng số bền nhiệt động ở <code>25 °C</code> là <code>log₁₀ K<sub>CaY</sub> = 10.69</code>. Khi tiến hành chuẩn độ trong dung dịch đệm amoni ở <code>pH = 10.0</code>, phân số nồng độ mol của dạng <code>Y⁴⁻</code> so với tổng nồng độ EDTA chưa tạo phức với kim loại là <code>α<sub>Y⁴⁻</sub> = 0.355</code> (ứng với <code>log₁₀ α<sub>Y⁴⁻</sub> = −0.45</code>; bỏ qua các phản ứng tạo phức phụ của <code>Ca²⁺</code>).</p>
        <p>Tính giá trị <code>log₁₀ K′<sub>CaY</sub></code> của hằng số bền điều kiện tại <code>pH = 10.0</code>.</p>
      `,
      hints: [
        'Hằng số bền nhiệt động <code>K<sub>CaY</sub></code> chỉ tính theo nồng độ dạng khử proton hoàn toàn <code>[Y⁴⁻]</code>, nhưng trong dung dịch thực ở <code>pH = 10.0</code> phần EDTA chưa tạo phức phân bố ở nhiều dạng proton hóa (chủ yếu <code>HY³⁻</code> và <code>Y⁴⁻</code>) có tổng nồng độ <code>C′<sub>Y</sub></code> với <code>[Y⁴⁻] = α<sub>Y⁴⁻</sub> · C′<sub>Y</sub></code>!',
        'Thế <code>[Y⁴⁻] = α<sub>Y⁴⁻</sub> · C′<sub>Y</sub></code> vào biểu thức <code>K<sub>CaY</sub> = [[CaY]²⁻] ÷ ([Ca²⁺] · [Y⁴⁻])</code> để rút ra hằng số bền điều kiện <code>K′<sub>CaY</sub> = K<sub>CaY</sub> · α<sub>Y⁴⁻</sub></code>.',
        'Lấy logarit thập phân hai vế: <code>log₁₀ K′<sub>CaY</sub> = log₁₀ K<sub>CaY</sub> + log₁₀ α<sub>Y⁴⁻</sub> = 10.69 + (−0.45)</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao chúng ta không bao giờ chuẩn độ độ cứng canxi – magie của nước ở môi trường axit <code>pH = 4</code> dù hằng số bền nhiệt động <code>K<sub>CaY</sub> = 10<sup>10.69</sup></code> nhìn có vẻ cực kỳ lớn? Bởi vì phối tử sáu càng EDTA (<code>H₄Y</code>, hoặc <code>H₆Y²⁺</code> khi proton hóa cả hai nguyên tử nitơ) là một axit đa nấc mà chỉ dạng giải phóng sạch proton <b><code>Y⁴⁻</code></b> mới phơi bày trọn vẹn 6 tâm cho cặp electron (<code>2</code> nguyên tử <code>N</code> amin bậc ba + <code>4</code> nhóm cacboxylat <code>−COO⁻</code>) để ôm kín ion kim loại tạo lồng chelat bát diện bền vững! Ở <code>pH = 4.0</code>, proton <code>H⁺</code> cạnh tranh dữ dội khóa EDTA thành <code>H₂Y²⁻</code> khiến <code>α<sub>Y⁴⁻</sub> ≈ 3 × 10⁻⁹</code>, kéo hằng số bền thực tế xuống chỉ còn <code>K′ ≈ 150</code> — phản ứng hoàn toàn không định lượng! Khi nâng lên đệm <code>NH₃/NH₄⁺</code> ở <code>pH = 10.0</code> (ngay sát <code>pK<sub>a4</sub> ≈ 10.26</code> của cân bằng <code>HY³⁻ ⇌ H⁺ + Y⁴⁻</code>), tới <code>35.5%</code> lượng EDTA tự do tồn tại ở dạng sẵn sàng <code>Y⁴⁻</code>, giữ <code>log₁₀ K′<sub>CaY</sub> = 10.24 &gt; 8.0</code> đảm bảo bước nhảy chuẩn độ sắc nét tuyệt đối!</p>
        <ol>
          <li><b>Mở khóa 1 (Định nghĩa tổng EDTA tự do chưa tạo phức C′<sub>Y</sub>):</b> Trong dung dịch đệm <code>pH = 10.0</code>, <code>C′<sub>Y</sub> = [Y⁴⁻] + [HY³⁻] + [H₂Y²⁻] + ...</code> nên <code>[Y⁴⁻] = α<sub>Y⁴⁻</sub> · C′<sub>Y</sub></code>.</li>
          <li><b>Mở khóa 2 (Chuyển đổi từ K<sub>CaY</sub> sang K′<sub>CaY</sub>):</b> <code>K′<sub>CaY</sub> = [[CaY]²⁻] ÷ ([Ca²⁺] · C′<sub>Y</sub>) = K<sub>CaY</sub> · α<sub>Y⁴⁻</sub></code>.</li>
          <li><b>Mở khóa 3 (Cộng đại số trên thang logarit cơ số 10):</b> <code>log₁₀ K′<sub>CaY</sub> = 10.69 + (−0.45) = 10.24</code> (vượt xa ngưỡng định lượng chuẩn độ <code>log₁₀ K′ ≥ 8.0</code>!).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Công thức logarit hằng số bền điều kiện Schwarzkopf ★',
          title: 'Biến đổi trực tiếp từ định nghĩa phân số nồng độ α_{Y⁴⁻} trên thang logarit thập phân',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện cân bằng tạo phức chelat 1 : 1 ở 25 °C &amp; Định nghĩa K<sub>CaY</sub>):</b></p>
            <ul>
              <li>Mọi cation kim loại (dù mang điện tích <code>+2, +3</code> hay <code>+4</code>) đều tạo phức chelat theo tỉ lệ hợp thức duy nhất <b><code>1 : 1</code></b> với phối tử sáu càng <code>Y⁴⁻</code> của EDTA:</li>
            </ul>
            <div class="math-block">Ca²⁺ + Y⁴⁻ ` + H.eqRxn('') + ` [CaY]²⁻ &nbsp;;&nbsp; K<sub>CaY</sub> = ` + H.frac('[[CaY]²⁻]', '[Ca²⁺] · [Y⁴⁻]') + ` &nbsp;(log₁₀ K<sub>CaY</sub> = 10.69)</div>
            <p>✅ <b>Chốt Bước 1:</b> Biểu thức nhiệt động gốc phụ thuộc vào nồng độ tự do <code>[Y⁴⁻]</code>, trong khi thực nghiệm chuẩn độ kiểm soát tổng nồng độ EDTA chưa gắn với canxi là <code>C′<sub>Y</sub></code>.</p>

            <p><b>Bước 2 (Liên hệ [Y⁴⁻] với tổng nồng độ EDTA tự do C′<sub>Y</sub> tại pH = 10.0 cố định):</b></p>
            <p>Tại <code>pH = 10.0</code> được giữ không đổi nhờ hệ đệm, phân số nồng độ của dạng <code>Y⁴⁻</code> là <code>α<sub>Y⁴⁻</sub> = [Y⁴⁻] ÷ C′<sub>Y</sub> = 0.355</code> (<code>log₁₀ α<sub>Y⁴⁻</sub> = −0.45</code>), đồng thời <code>Ca²⁺</code> không tạo phức hiđroxo hay phức amoniac phụ đáng kể (<code>α<sub>Ca</sub> = 1</code>). Thế <code>[Y⁴⁻] = α<sub>Y⁴⁻</sub> · C′<sub>Y</sub></code> vào biểu thức <code>K<sub>CaY</sub></code>:</p>
            <div class="math-block">K′<sub>CaY</sub> = ` + H.frac('[[CaY]²⁻]', '[Ca²⁺] · C′<sub>Y</sub>') + ` = ` + H.frac('[[CaY]²⁻]', '[Ca²⁺] · ([Y⁴⁻] ÷ α<sub>Y⁴⁻</sub>)') + ` = K<sub>CaY</sub> · α<sub>Y⁴⁻</sub></div>
            <p>✅ <b>Chốt Bước 2:</b> Hằng số bền điều kiện tại <code>pH</code> cố định bằng tích hằng số bền nhiệt động với phân số mol <code>α<sub>Y⁴⁻</sub></code>.</p>

            <p><b>Bước 3 (Lấy logarit cơ số 10 hai vế &amp; Thay số xác định log₁₀ K′<sub>CaY</sub>):</b></p>
            <div class="math-block">log₁₀ K′<sub>CaY</sub> = log₁₀ K<sub>CaY</sub> + log₁₀ α<sub>Y⁴⁻</sub> = 10.69 + (−0.45) = 10.24</div>
            <p>✅ <b>Chốt Bước 3:</b> Giá trị logarit hằng số bền điều kiện của phức <code>[CaY]²⁻</code> tại <code>pH = 10.0</code> là <code>log₁₀ K′<sub>CaY</sub> = 10.24</code>.</p>

            <p><b>Bước 4 (Kiểm định tiêu chuẩn sai số chuẩn độ phân tích &lt; 0.1% &amp; Kết luận):</b></p>
            <ul>
              <li>Trong hóa phân tích thể tích, để phép chuẩn độ <code>C ≈ 0.01 M</code> đạt sai số điểm cuối <code>≤ 0.1%</code> (bước nhảy rõ với chỉ thị kim loại), điều kiện cần và đủ là <code>C · K′ ≥ 10⁶</code> tức <code>log₁₀ K′ ≥ 8.0</code>. Giá trị <code>10.24 &gt; 8.0</code> khẳng định ở <code>pH = 10.0</code> phản ứng <code>Ca²⁺ + EDTA</code> diễn ra hoàn toàn định lượng (<code>&gt; 99.99%</code>)!</li>
            </ul>
            <p>✅ <b>Chốt Bước 4:</b> Tại <code>pH = 10.0</code>, hằng số bền điều kiện đạt <code>log₁₀ K′<sub>CaY</sub> = 10.24</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Tính trực tiếp hằng số tuyệt đối K′_{CaY} rồi lấy logarit',
          title: 'Giải tường minh giá trị số mũ cơ số 10 của K_{CaY} và K′_{CaY} kiểm tra độ khớp chữ số có nghĩa',
          bodyHtml: `
            <p><b>Bước 1 (Đổi log₁₀ K<sub>CaY</sub> = 10.69 sang hằng số cân bằng nhiệt động tuyệt đối):</b></p>
            <p>Từ giá trị bảng hằng số bền <code>log₁₀ K<sub>CaY</sub> = 10.69</code> ở <code>25 °C</code>, ta khôi phục giá trị thực của hằng số cân bằng nhiệt động:</p>
            <div class="math-block">K<sub>CaY</sub> = 10<sup>10.69</sup> = 10<sup>0.69</sup> × 10¹⁰ ≈ 4.8978 × 10¹⁰</div>
            <p>✅ <b>Chốt Bước 1:</b> Ở điều kiện lý tưởng khi <code>100%</code> EDTA chưa tạo phức đều ở dạng <code>Y⁴⁻</code>, hằng số bền là <code>4.898 × 10¹⁰</code>.</p>

            <p><b>Bước 2 (Nhân trực tiếp với tỉ lệ phần mol hoạt động α<sub>Y⁴⁻</sub> = 0.355 ở pH = 10.0):</b></p>
            <p>Vì tại <code>pH = 10.0</code> chỉ có <code>35.5%</code> tổng lượng EDTA tự do tồn tại ở dạng <code>Y⁴⁻</code> (<code>64.5%</code> còn lại chủ yếu nằm ở dạng monoproton hóa <code>HY³⁻</code>), hằng số bền hiệu dụng <code>K′<sub>CaY</sub></code> giảm tương ứng còn <code>0.355</code> lần:</p>
            <div class="math-block">K′<sub>CaY</sub> = K<sub>CaY</sub> × α<sub>Y⁴⁻</sub> = (4.8978 × 10¹⁰) × 0.355 = 1.7387 × 10¹⁰</div>
            <p>✅ <b>Chốt Bước 2:</b> Hằng số bền điều kiện tuyệt đối tại <code>pH = 10.0</code> bằng <code>K′<sub>CaY</sub> = 1.739 × 10¹⁰</code>.</p>

            <p><b>Bước 3 (Lấy logarit thập phân trực tiếp của K′<sub>CaY</sub>):</b></p>
            <div class="math-block">log₁₀ K′<sub>CaY</sub> = log₁₀(1.7387 × 10¹⁰) = 10 + log₁₀(1.7387) = 10 + 0.2402 = 10.2402 ≈ 10.24</div>
            <p>✅ <b>Chốt Bước 3:</b> Cả hai dữ kiện <code>α<sub>Y⁴⁻</sub> = 0.355</code> và <code>log₁₀ α<sub>Y⁴⁻</sub> = −0.45</code> tự nhất quán đến chữ số thập phân thứ tư (<code>log₁₀ 0.355 = −0.4498 ≈ −0.45</code>), cho <code>10.24</code>!</p>

            <p><b>Bước 4 (Ứng dụng tính nồng độ vết [Ca²⁺] tự do ngay tại Điểm tương đương):</b></p>
            <p>Có trong tay <code>K′<sub>CaY</sub> = 1.74 × 10¹⁰</code>, nếu dung dịch tại điểm tương đương có <code>[[CaY]²⁻] = 5.0 × 10⁻³ M</code> thì tại đó <code>[Ca²⁺] = C′<sub>Y</sub> = √(5.0 × 10⁻³ ÷ 1.74 × 10¹⁰) = 5.36 × 10⁻⁷ M</code> (<code>pCa<sub>TĐ</sub> = 6.27</code>), giúp chọn chính xác chỉ thị đổi màu đúng vùng <code>pCa ≈ 6</code>!</p>
            <p>✅ <b>Chốt Bước 4:</b> <code>log₁₀ K′<sub>CaY</sub> = 10.24</code>.</p>
          `
        },
        {
          tab: 'Cách 3: Hệ số phản ứng phụ Ringbom α_{Y(H)} & Giải thích từ pKa₄',
          title: 'Dùng nghịch đảo hệ số cản trở proton Ringbom α_{Y(H)} = 1 / α_{Y⁴⁻} chuẩn trường phái Bắc Âu – IChO',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập Hệ số Phản ứng phụ Anders Ringbom α<sub>Y(H)</sub> ≥ 1):</b></p>
            <p>Trong hệ thống ký hiệu Ringbom dùng chính thức tại các kỳ thi IChO Bắc Âu và châu Âu lục địa, thay vì dùng phân số <code>α<sub>Y⁴⁻</sub> &lt; 1</code>, người ta định nghĩa <b>hệ số cản trở proton hóa</b> <code>α<sub>Y(H)</sub> = C′<sub>Y</sub> ÷ [Y⁴⁻] ≥ 1</code> đo mức độ phối tử bị "kéo lùi" bởi <code>H⁺</code>:</p>
            <div class="math-block">α<sub>Y(H)</sub> = ` + H.frac('1', 'α<sub>Y⁴⁻</sub>') + ` = ` + H.frac('1', '0.355') + ` ≈ 2.8169 &nbsp;⟹&nbsp; log₁₀ α<sub>Y(H)</sub> = −log₁₀ α<sub>Y⁴⁻</sub> = +0.45</div>
            <p>✅ <b>Chốt Bước 1:</b> Tại <code>pH = 10.0</code>, sự proton hóa làm giảm nồng độ tự do <code>Y⁴⁻</code> đi <code>2.82</code> lần (<code>log₁₀ α<sub>Y(H)</sub> = +0.45</code>).</p>

            <p><b>Bước 2 (Kiểm chứng nguồn gốc vật lý của con số 2.82 từ hằng số phân li nấc cuối pK<sub>a4</sub> ≈ 10.26 của EDTA):</b></p>
            <p>Ở <code>pH = 10.0</code> (rất xa <code>pK<sub>a1</sub> = 2.0, pK<sub>a2</sub> = 2.67, pK<sub>a3</sub> = 6.16</code>), chỉ còn duy nhất nấc cuối <code>HY³⁻ ⇌ H⁺ + Y⁴⁻</code> (<code>pK<sub>a4</sub> ≈ 10.26</code>) cạnh tranh đáng kể, nên <code>α<sub>Y(H)</sub> ≈ 1 + [H⁺]/K<sub>a4</sub> = 1 + 10<sup>10.26 − 10.00</sup> = 1 + 1.82 = 2.82</code> — khớp hoàn hảo với dữ kiện đề bài!</p>
            <p>✅ <b>Chốt Bước 2:</b> Bản chất hóa học của <code>α<sub>Y⁴⁻</sub> = 0.355</code> là tỉ lệ cân bằng <code>1 : 1.82</code> giữa hai dạng <code>Y⁴⁻</code> và <code>HY³⁻</code> tại <code>pH = 10.0</code>.</p>

            <p><b>Bước 3 (Trừ hệ số cản trở trên thang logarit Ringbom):</b></p>
            <p>Công thức tổng quát Ringbom khi cả kim loại và phối tử đều có thể chịu phản ứng phụ là <code>K′<sub>MY</sub> = K<sub>MY</sub> ÷ (α<sub>M</sub> · α<sub>Y(H)</sub>)</code> (ở đây <code>log₁₀ α<sub>Ca</sub> = 0</code>):</p>
            <div class="math-block">log₁₀ K′<sub>CaY</sub> = log₁₀ K<sub>CaY</sub> − log₁₀ α<sub>Y(H)</sub> = 10.69 − 0.45 = 10.24</div>
            <p>✅ <b>Chốt Bước 3:</b> Trừ đi độ suy giảm <code>0.45</code> đơn vị logarit thu được <code>log₁₀ K′<sub>CaY</sub> = 10.24</code>.</p>

            <p><b>Bước 4 (Sức mạnh mở rộng khi có thêm chất tạo phức phụ với kim loại):</b></p>
            <p>Với ion như <code>Zn²⁺</code> hay <code>Cu²⁺</code> trong đệm <code>NH₃</code> (nơi kim loại cũng tạo phức amoniac có <code>log₁₀ α<sub>M(NH₃)</sub> &gt; 0</code>), Cách 3 mở rộng tức thì thành <code>log₁₀ K′ = log₁₀ K − log₁₀ α<sub>M(NH₃)</sub> − log₁₀ α<sub>Y(H)</sub></code> không bao giờ nhầm dấu!</p>
            <p>✅ <b>Chốt Bước 4:</b> Cả ba cách giải đều cho kết quả chính xác <code>10.24</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Giá trị logarit hằng số bền điều kiện của phức <code>[CaY]²⁻</code> tại <code>pH = 10.0</code> là <code>log₁₀ K′<sub>CaY</sub> = 10.24</code>.',
      answerCalcHtml: '<code>K′<sub>CaY</sub> = K<sub>CaY</sub> · α<sub>Y⁴⁻</sub> ⟹ log₁₀ K′<sub>CaY</sub> = log₁₀ K<sub>CaY</sub> + log₁₀ α<sub>Y⁴⁻</sub> = 10.69 + (−0.45) = 10.24</code>.',
      answerVerifyHtml: 'Kiểm chứng giá trị thực: <code>10<sup>10.69</sup> × 0.355 = 4.8978 × 10¹⁰ × 0.355 = 1.7387 × 10¹⁰ ⟹ log₁₀(1.7387 × 10¹⁰) = 10.2402 ≈ 10.24</code>.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy kinh điển khi tính Hằng số bền điều kiện Complexon EDTA</div><ul><li><b>Bẫy 1 (Trừ nhầm số âm log₁₀ α<sub>Y⁴⁻</sub> = −0.45 thành 10.69 − (−0.45) = 11.14!):</b> Quên rằng sự proton hóa phối tử cạnh tranh cản trở tạo phức nên hằng số bền điều kiện <b>luôn nhỏ hơn hoặc bằng</b> hằng số bền nhiệt động (<code>K′ ≤ K</code>)! Nếu tính ra <code>11.14 &gt; 10.69</code> là vi phạm vật lý ngay lập tức!</li><li><b>Bẫy 2 (Cộng nhầm giá trị thập phân 0.355 vào log₁₀ K = 10.69!):</b> Lấy <code>10.69 + 0.355</code> hoặc <code>10.69 − 0.355 = 10.335</code> (trộn lẫn đại lượng tuyến tính <code>α</code> với đại lượng logarit <code>log₁₀ K</code>!).</li><li><b>Bẫy 3 (Tưởng tỉ lệ tạo phức Ca²⁺ : Y⁴⁻ là 2 : 1 hoặc 1 : 2 do điện tích +2 và −4):</b> Mọi phức kim loại – EDTA trong hóa phân tích đều có tỉ lệ hợp thức <b><code>1 : 1</code></b> bất chấp hóa trị ion kim loại!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong khi <code>Ca²⁺</code> và <code>Mg²⁺</code> có <code>log₁₀ K</code> vừa phải (<code>10.69</code> và <code>8.69</code>) nên bắt buộc phải chuẩn độ ở <code>pH ≥ 10</code>, các cation hóa trị ba như <code>Fe³⁺ (log₁₀ K = 25.1)</code> và <code>Bi³⁺ (log₁₀ K = 27.9)</code> lại có hằng số bền khủng khiếp đến mức có thể chuẩn độ chọn lọc ngay ở môi trường rất axit <code>pH = 1.5 – 2.0</code> (nơi <code>Ca²⁺, Mg²⁺, Zn²⁺</code> hoàn toàn không phản ứng một chút nào)!</p>',
      exam2: {
        title: 'Chuẩn Độ Complexon Kép Ở pH = 10 Và pH = 12.5 Xác Định Riêng Nồng Độ Mg²⁺ (mg/L)',
        exam: 'IChO Practical & Theory, Olympic Hóa Học Châu Âu & Đề HSG Quốc Gia VChO',
        twistSummary: 'Ở pH = 10.0 (đệm NH₃/NH₄Cl, chỉ thị EBT) EDTA chuẩn độ tổng (Ca²⁺ + Mg²⁺); nâng lên pH = 12.5 (NaOH, chỉ thị Murexit) kết tủa sạch Mg(OH)₂↓ nên EDTA chỉ chuẩn độ riêng Ca²⁺!',
        answerUnit: 'mg/L',
        answerTolerance: { value: 21.6, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập hàm lượng ion Mg²⁺ trong nước khoáng (mg/L)...',
        acceptedAnswers: ['21.6', '21,6', '21.60'],
        statementHtml: `
          <p>Để phân tích độ cứng canxi và magie của một nguồn nước khoáng thiên nhiên bằng dung dịch chuẩn <code>EDTA 0.0100 M</code>, kỹ thuật viên tiến hành hai phép chuẩn độ song song trên hai phần mẫu thể tích bằng nhau: (1) Lấy <code>100.0 mL</code> nước khoáng, thêm đệm amoni <code>pH = 10.0</code> và chỉ thị Eriochrom Đen T (EBT), chuẩn độ đến khi dung dịch chuyển từ đỏ nho sang xanh chàm thuần khiết hết <code>24.00 mL EDTA 0.0100 M</code>; (2) Lấy một mẫu <code>100.0 mL</code> nước khoáng khác, thêm <code>NaOH</code> đưa lên <code>pH = 12.5</code> để kết tủa hoàn toàn <code>Mg²⁺</code> dưới dạng <code>Mg(OH)₂↓</code> rồi dùng chỉ thị Murexit chuẩn độ ngay thì hết <code>15.00 mL EDTA 0.0100 M</code> (lấy <code>M(Mg) = 24.0 g/mol</code>).</p>
          <p>Tính hàm lượng ion <code>Mg²⁺</code> trong nước khoáng theo đơn vị <code>mg/L</code>.</p>
        `,
        hints: [
          'Cả <code>Ca²⁺</code> lẫn <code>Mg²⁺</code> đều phản ứng với <code>EDTA</code> theo tỉ lệ mol <b><code>1 : 1</code></b>!',
          'Thể tích <code>V₁ = 24.00 mL</code> ở <code>pH = 10.0</code> ứng với tổng số mol <code>n(Ca²⁺) + n(Mg²⁺)</code> trong <code>100.0 mL</code> mẫu; còn thể tích <code>V₂ = 15.00 mL</code> ở <code>pH = 12.5</code> (khi <code>Mg²⁺</code> đã bị khóa trong kết tủa <code>Mg(OH)₂↓</code>) ứng với riêng số mol <code>n(Ca²⁺)</code>!',
          'Lấy hiệu <code>ΔV = 24.00 − 15.00 = 9.00 mL</code> nhân với <code>0.0100 M</code> để tìm số <code>mmol Mg²⁺</code> trong <code>100.0 mL</code> (<code>0.1000 L</code>) nước khoáng, rồi quy ra <code>mg/L</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây chính là quy trình tiêu chuẩn quốc tế ISO / TCVN để kiểm nghiệm nước uống đóng chai và nước cấp lò hơi công nghiệp! Vì hằng số bền của <code>[CaY]²⁻ (10<sup>10.69</sup>)</code> và <code>[MgY]²⁻ (10<sup>8.69</sup>)</code> chỉ chênh nhau <code>100</code> lần (nhỏ hơn ngưỡng <code>10⁴</code> lần cần thiết để có hai bước nhảy riêng trên cùng một đường chuẩn độ!), ta không thể chuẩn độ nối tiếp <code>Ca²⁺</code> rồi <code>Mg²⁺</code> trong cùng một bình ở <code>pH = 10.0</code>. Bí quyết "chia để trị" của hóa phân tích là dùng <b>bộ chọn lọc kết tủa hiđroxit theo pH</b>: tại <code>pH = 10.0</code>, cả hai ion đều tan và cùng bị <code>EDTA</code> bắt giữ (chỉ thị EBT tạo phức màu đỏ nho bền vừa phải với <code>Mg²⁺</code> nên chỉ đổi sang màu xanh tự do <code>HIn²⁻</code> khi giọt EDTA cuối cùng vừa giật nốt <code>Mg²⁺</code> ra khỏi EBT!). Sang mẫu thứ hai ở <code>pH = 12.5</code> (<code>[OH⁻] ≈ 0.032 M</code>), <code>Mg(OH)₂</code> (<code>K<sub>sp</sub> = 10⁻¹¹</code>) kết tủa sạch sẽ xuống đáy bình trong khi <code>Ca(OH)₂</code> (<code>K<sub>sp</sub> ≈ 5 × 10⁻⁶</code>) vẫn tan hoàn toàn để chuẩn độ riêng bằng chỉ thị Murexit!</p>
          <ol>
            <li><b>Mở khóa 1 (Định lượng tổng Ca²⁺ + Mg²⁺ tại pH = 10.0):</b> Trong <code>100.0 mL</code> mẫu có <code>n(Ca²⁺) + n(Mg²⁺) = 24.00 × 0.0100 = 0.2400 mmol</code>.</li>
            <li><b>Mở khóa 2 (Định lượng riêng Ca²⁺ tại pH = 12.5 và trừ tìm Mg²⁺):</b> <code>n(Ca²⁺) = 15.00 × 0.0100 = 0.1500 mmol ⟹ n(Mg²⁺) = 0.2400 − 0.1500 = 0.0900 mmol</code>.</li>
            <li><b>Mở khóa 3 (Quy đổi chuẩn xác từ mmol / 100 mL sang mg/L):</b> Nồng độ mol <code>[Mg²⁺] = 0.0900 mmol ÷ 0.1000 L = 0.900 mmol/L</code>, nhân <code>24.0 mg/mmol</code> được đúng <code>21.6 mg/L</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện hai phép chuẩn độ song song trên mẫu V<sub>mẫu</sub> = 100.0 mL = 0.1000 L):</b></p>
          <ul>
            <li>Nồng độ dung dịch chuẩn complexon III: <code>C<sub>EDTA</sub> = 0.0100 M = 0.0100 mmol/mL</code>.</li>
            <li><b>Phép chuẩn độ 1 tại <code>pH = 10.0</code> (chỉ thị EBT):</b> Cả hai cation kiềm thổ đều tạo phức <code>1 : 1</code> định lượng (<code>Ca²⁺ + HY³⁻ ⟶ [CaY]²⁻ + H⁺</code> và <code>Mg²⁺ + HY³⁻ ⟶ [MgY]²⁻ + H⁺</code>), tiêu tốn <code>V₁ = 24.00 mL</code>:</li>
          </ul>
          <div class="math-block">n(Ca²⁺) + n(Mg²⁺) = C<sub>EDTA</sub> × V₁ = 0.0100 × 24.00 = 0.2400 mmol &nbsp;(trong 100.0 mL mẫu)</div>
          <p>✅ <b>Chốt Bước 1:</b> Tổng lượng hai ion gây độ cứng trong <code>100.0 mL</code> nước khoáng là <code>0.2400 mmol</code> (độ cứng tổng <code>2.40 mmol/L</code>).</p>

          <p><b>Bước 2 (Phân tích phép chuẩn độ 2 tại pH = 12.5 với chỉ thị Murexit &amp; Tách số mol Mg²⁺):</b></p>
          <p>Ở <code>pH = 12.5</code>, toàn bộ <code>Mg²⁺</code> đã bị che kết tủa dưới dạng rắn <code>Mg(OH)₂↓</code> không phản ứng với EDTA khi chuẩn độ nhanh, chỉ còn riêng <code>Ca²⁺</code> tự do phản ứng hết <code>V₂ = 15.00 mL</code>:</p>
          <div class="math-block">n(Ca²⁺) = C<sub>EDTA</sub> × V₂ = 0.0100 × 15.00 = 0.1500 mmol &nbsp;(trong 100.0 mL mẫu)</div>
          <div class="math-block">n(Mg²⁺) = [n(Ca²⁺) + n(Mg²⁺)] − n(Ca²⁺) = 0.2400 − 0.1500 = 0.0900 mmol &nbsp;(trong 100.0 mL mẫu)</div>
          <p>✅ <b>Chốt Bước 2:</b> Trong mỗi <code>100.0 mL</code> nước khoáng chứa <code>0.1500 mmol Ca²⁺</code> và <code>0.0900 mmol Mg²⁺</code>.</p>

          <p><b>Bước 3 (Quy đổi số mol Mg²⁺ trong 100.0 mL sang hàm lượng khối lượng theo mg/L):</b></p>
          <p>Chia số <code>mmol Mg²⁺</code> cho thể tích mẫu tính theo lít (<code>V<sub>mẫu</sub> = 100.0 mL = 0.1000 L</code>) để tìm nồng độ <code>mmol/L</code>, rồi nhân với khối lượng mol <code>M(Mg) = 24.0 mg/mmol</code>:</p>
          <div class="math-block">[Mg²⁺] = ` + H.frac('0.0900 mmol', '0.1000 L') + ` = 0.900 mmol/L &nbsp;⟹&nbsp; γ(Mg²⁺) = 0.900 mmol/L × 24.0 mg/mmol = 21.6 mg/L</div>
          <p>✅ <b>Chốt Bước 3:</b> Hàm lượng ion <code>Mg²⁺</code> trong mẫu nước khoáng là <code>21.6 mg/L</code> (tức <code>21.6 ppm</code>).</p>

          <p><b>Bước 4 (Kiểm chứng hàm lượng Ca²⁺ đi kèm và cân bằng thể tích chuẩn độ &amp; Kết luận):</b></p>
          <ul>
            <li>Song song đó, hàm lượng <code>Ca²⁺ (M = 40.0)</code> là <code>(0.1500 ÷ 0.1000) × 40.0 = 60.0 mg/L</code>; kiểm tra ngược thể tích EDTA tổng cho <code>100.0 mL</code> mẫu: <code>(60.0÷40.0 + 21.6÷24.0) × 0.1000 ÷ 0.0100 = (1.50 + 0.90) × 10 = 24.00 mL</code> khớp <code>100%</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Hàm lượng ion <code>Mg²⁺</code> trong nước khoáng bằng <code>21.6 mg/L</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Hiệu thể tích chuẩn độ trực tiếp ΔV<sub>EDTA</sub> = V₁ − V₂):</b></p>
          <p>Vì cả hai mẫu nước khoáng đều lấy cùng thể tích <code>V<sub>mẫu</sub> = 100.0 mL</code> và chuẩn độ bằng cùng một buret <code>EDTA 0.0100 M</code>, phần thể tích EDTA chênh lệch giữa hai phép chuẩn độ chính là thể tích tiêu tốn riêng cho <code>Mg²⁺</code>:</p>
          <div class="math-block">ΔV<sub>EDTA</sub>(Mg²⁺) = V₁ − V₂ = 24.00 − 15.00 = 9.00 mL</div>

          <p><b>Bước 2 (Công thức 1 dòng chuẩn phòng kiểm nghiệm nước ISO sang mg/L):</b></p>
          <div class="math-block">γ(Mg²⁺) = ` + H.frac('ΔV<sub>EDTA</sub> × C<sub>EDTA</sub> × M(Mg) × 1000', 'V<sub>mẫu</sub> (mL)') + ` = ` + H.frac('9.00 × 0.0100 × 24.0 × 1000', '100.0') + ` = 21.6 mg/L</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Lưu ý thực nghiệm bài thi Thực hành IChO):</b></p>
          <p>Tại bài thi Thực hành IChO, ở phép chuẩn độ thứ hai (<code>pH = 12.5</code>), phải chuẩn độ <b>ngay lập tức</b> sau khi vừa nhỏ <code>NaOH</code> kết tủa <code>Mg(OH)₂↓</code> và khuấy đều, bởi nếu để lâu hoặc thêm EDTA trước khi nâng <code>pH</code> thì <code>Ca²⁺</code> dễ bị cộng kết theo bùn <code>Mg(OH)₂</code> hoặc kết tủa <code>Mg(OH)₂</code> kịp hòa tan ngược vào EDTA dư gây sai số dương!</p>
        `,
        finalAnswerHtml: 'Hàm lượng ion <code>Mg²⁺</code> trong nguồn nước khoáng là <code>21.6 mg/L</code>.',
        answerCalcHtml: '<code>ΔV = 24.00 − 15.00 = 9.00 mL ⟹ n(Mg²⁺) = 9.00 × 0.0100 = 0.0900 mmol / 0.1000 L = 0.900 mmol/L ⟹ 0.900 × 24.0 = 21.6 mg/L</code>.',
        answerVerifyHtml: 'Kiểm chứng khối lượng trong <code>100.0 mL</code> mẫu: <code>m(Mg²⁺) = 0.0900 mmol × 24.0 mg/mmol = 2.16 mg</code>; nhân <code>10</code> lần lên <code>1.000 L</code> được đúng <code>21.6 mg/L</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy mất điểm kinh điển ở bài toán Chuẩn độ Độ cứng Nước Ca²⁺ – Mg²⁺</div><ul><li><b>Bẫy 1 (Quên nhân 10 để quy từ mẫu 100.0 mL lên 1 L = 1000 mL!):</b> Tính đúng trong cốc mẫu có <code>2.16 mg Mg²⁺</code> rồi điền thẳng <code>2.16</code> vào ô đáp số yêu cầu đơn vị <code>mg/L</code> (sai lệch đúng 10 lần!).</li><li><b>Bẫy 2 (Nhầm tưởng ở pH = 12.5 kết tủa Ca(OH)₂ còn Mg²⁺ ở lại dung dịch!):</b> Độ tan của <code>Mg(OH)₂ (K<sub>sp</sub> = 10⁻¹¹)</code> nhỏ hơn hàng trăm nghìn lần so với <code>Ca(OH)₂ (K<sub>sp</sub> ≈ 5 × 10⁻⁶)</code>, nên ở <code>pH = 12.5</code> kết tủa là <code>Mg(OH)₂↓</code> còn <code>15.00 mL</code> là của <code>Ca²⁺</code> (nếu lấy nhầm <code>15.00 mL</code> cho <code>Mg²⁺</code> sẽ ra sai <code>36.0 mg/L</code>!).</li><li><b>Bẫy 3 (Quy đổi sang CaCO₃ đương lượng M = 100 thay vì khối lượng riêng của ion Mg²⁺ M = 24.0):</b> Đề hỏi hàm lượng ion <code>Mg²⁺ (mg/L)</code> chứ không hỏi "độ cứng quy về <code>mg CaCO₃/L</code>" (nếu nhân nhầm <code>100</code> sẽ ra <code>90.0 mg/L</code>!).</li></ul>'
      },
      exam3: {
        title: 'Phân Tích Hỗn Hợp Muối NaCl + CaCl₂ Qua Cột Nhựa Trao Đổi Cation Mạnh R–SO₃H',
        exam: 'IChO Competition, Mendeleev IMChO & Đề HSG Quốc Gia VChO — Sắc Ký Trao Đổi Ion',
        twistSummary: 'Nhựa trao đổi cation axit mạnh R–SO₃H bắt giữ mọi cation kim loại theo bảo toàn đương lượng điện tích (1 Na⁺ giải phóng 1 H⁺, 1 Ca²⁺ giải phóng 2 H⁺), biến hỗn hợp muối trung tính thành axit HCl chuẩn độ được bằng NaOH!',
        answerUnit: 'M',
        answerTolerance: { value: 0.030, relTol: 0.005, absTol: 0.0005 },
        answerPlaceholder: 'Nhập nồng độ mol C_M của CaCl₂ ban đầu (M)...',
        acceptedAnswers: ['0.03', '0.030', '0,03', '0,030'],
        statementHtml: `
          <p>Nạp đầy cột sắc ký bằng hạt nhựa trao đổi cation axit mạnh dạng hiđro <code>R–SO₃H</code> lấy dư (đã rửa sạch axit tự do đến trung tính). Cho từ từ <code>50.00 mL</code> dung dịch mẫu chứa đồng thời <code>NaCl 0.080 M</code> và <code>CaCl₂</code> (chưa biết nồng độ) chảy qua cột rồi rửa giải hoàn toàn bằng nước cất. Toàn bộ lượng dung dịch axit thu được ở đầu ra của cột được chuẩn độ vừa đủ tới điểm tương đương bởi <code>28.00 mL</code> dung dịch <code>NaOH 0.250 M</code>.</p>
          <p>Tính nồng độ mol <code>C<sub>M</sub></code> của <code>CaCl₂</code> trong dung dịch mẫu ban đầu (theo đơn vị <code>M</code>).</p>
        `,
        hints: [
          'Khi đi qua nhựa trao đổi cation <code>R–SO₃H</code> dư, mọi cation kim loại bị giữ lại trên hạt nhựa và nhả ra số mol <code>H⁺</code> đúng bằng <b>tổng điện tích dương</b> của chúng: <code>1 mol Na⁺ ⟶ 1 mol H⁺</code>, nhưng <b><code>1 mol Ca²⁺ ⟶ 2 mol H⁺</code></b>!',
          'Tính tổng số <code>mmol H⁺</code> thoát ra khỏi cột bằng số <code>mmol NaOH</code> chuẩn độ: <code>n(H⁺) = 28.00 × 0.250 = 7.00 mmol</code>.',
          'Trừ đi phần <code>H⁺</code> do <code>NaCl</code> sinh ra (<code>50.00 × 0.080 = 4.00 mmol</code>), nhớ chia đôi hiệu số còn lại để tìm <code>n(Ca²⁺)</code> rồi chia cho <code>50.00 mL</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Làm thế nào để định lượng nhanh một dung dịch chứa ion kim loại kiềm <code>Na⁺</code> vốn hầu như không tạo kết tủa cũng chẳng tạo phức với EDTA? Kiệt tác của sắc ký trao đổi ion (<i>Ion-Exchange Chromatography</i>, Olof Samuelson) dùng hạt polistiren khâu mạch đivinylbenzen gắn nhóm sunfonic <code>R–SO₃⁻H⁺</code> đóng vai trò một "pha rắn siêu axit không tan": khi dung dịch hỗn hợp muối <code>NaCl + CaCl₂</code> chảy qua cột nhựa lấy dư, ái lực tĩnh điện và lượng dư pha tĩnh kéo cân bằng trao đổi dịch chuyển định lượng <code>100%</code> sang phải, giam giữ toàn bộ <code>Na⁺</code> và <code>Ca²⁺</code> lên khung polime đồng thời đẩy ra dung dịch rửa giải số mol proton <code>H⁺</code> bảo toàn tuyệt đối điện tích dương! Toàn bộ nước chảy ra khỏi đáy cột lúc này thực chất chỉ là dung dịch axit mạnh <code>HCl</code> tinh khiết có thể chuẩn độ axit – bazơ cực kỳ chính xác với sai số dưới <code>0.1%</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Định lượng tổng quỹ proton H⁺ giải phóng bằng phép chuẩn độ NaOH):</b> <code>n(H⁺) = n(NaOH) = 28.00 mL × 0.250 mmol/mL = 7.00 mmol</code>.</li>
            <li><b>Mở khóa 2 (Áp dụng định luật bảo toàn đương lượng điện tích trao đổi trên cột):</b> <code>n(H⁺) = 1 · n(Na⁺) + 2 · n(Ca²⁺)</code> với <code>n(Na⁺) = 50.00 × 0.080 = 4.00 mmol</code>, giải ra <code>n(Ca²⁺) = (7.00 − 4.00) ÷ 2 = 1.50 mmol</code>.</li>
            <li><b>Mở khóa 3 (Quy về nồng độ mol ban đầu trong 50.00 mL mẫu):</b> <code>C<sub>M</sub>(CaCl₂) = 1.50 mmol ÷ 50.00 mL = 0.030 M</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện cột trao đổi cation R–SO₃H &amp; Viết hai phương trình trao đổi hợp thức):</b></p>
          <ul>
            <li>Thể tích mẫu ban đầu nạp vào cột: <code>V<sub>mẫu</sub> = 50.00 mL</code> chứa <code>NaCl 0.080 M</code> (ứng với <code>n(Na⁺) = 50.00 × 0.080 = 4.00 mmol</code>) và <code>CaCl₂</code> nồng độ <code>C</code> (<code>M</code>, ứng với <code>n(Ca²⁺) = 50.00 · C mmol</code>).</li>
            <li>Trên cột nhựa cationit axit mạnh <code>R–SO₃H</code> lấy dư, quá trình trao đổi ion diễn ra hoàn toàn theo bảo toàn điện tích:</li>
          </ul>
          <div class="math-block">(1) &nbsp; R–SO₃H + Na⁺ ` + H.rxn('') + ` R–SO₃Na + H⁺ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(4.00 mmol Na⁺ ⟶ 4.00 mmol H⁺)</div>
          <div class="math-block">(2) &nbsp; 2 R–SO₃H + Ca²⁺ ` + H.rxn('') + ` (R–SO₃)₂Ca + 2H⁺ &nbsp;&nbsp;(n<sub>Ca²⁺</sub> mmol Ca²⁺ ⟶ 2 n<sub>Ca²⁺</sub> mmol H⁺)</div>
          <p>✅ <b>Chốt Bước 1:</b> Tổng số mol proton <code>H⁺</code> đi xuống bình hứng rửa giải là <code>n(H⁺) = n(Na⁺) + 2 · n(Ca²⁺)</code>.</p>

          <p><b>Bước 2 (Tính tổng lượng H⁺ từ phép chuẩn độ trung hòa với NaOH 0.250 M):</b></p>
          <p>Phản ứng chuẩn độ toàn bộ dịch rửa giải bằng <code>V<sub>NaOH</sub> = 28.00 mL</code> dung dịch <code>NaOH 0.250 M</code>:</p>
          <div class="math-block">H⁺ + OH⁻ ` + H.rxn('') + ` H₂O &nbsp;⟹&nbsp; n(H⁺) = n(NaOH) = 28.00 mL × 0.250 mmol/mL = 7.00 mmol</div>
          <p>✅ <b>Chốt Bước 2:</b> Toàn bộ cột nhựa đã giải phóng chính xác <code>7.00 mmol H⁺</code>.</p>

          <p><b>Bước 3 (Giải phương trình bảo toàn đương lượng điện tích tìm n(Ca²⁺) và nồng độ CaCl₂):</b></p>
          <p>Thay <code>n(H⁺) = 7.00 mmol</code> và <code>n(Na⁺) = 4.00 mmol</code> vào phương trình bảo toàn điện tích:</p>
          <div class="math-block">4.00 + 2 · n(Ca²⁺) = 7.00 &nbsp;⟹&nbsp; 2 · n(Ca²⁺) = 3.00 mmol &nbsp;⟹&nbsp; n(Ca²⁺) = 1.50 mmol</div>
          <div class="math-block">C<sub>M</sub>(CaCl₂) = ` + H.frac('n(Ca²⁺)', 'V<sub>mẫu</sub>') + ` = ` + H.frac('1.50 mmol', '50.00 mL') + ` = 0.0300 M = 0.03 M</div>
          <p>✅ <b>Chốt Bước 3:</b> Nồng độ mol của <code>CaCl₂</code> trong dung dịch mẫu ban đầu bằng <code>0.030 M</code> (<code>0.03 M</code>).</p>

          <p><b>Bước 4 (Kiểm chứng trung hòa điện toàn cục của dịch rửa giải HCl &amp; Kết luận):</b></p>
          <ul>
            <li>Trong <code>50.00 mL</code> mẫu gốc, tổng số mol ion <code>Cl⁻</code> đi xuyên thẳng qua cột cationit mà không bị giữ lại là <code>n(Cl⁻) = 4.00 + 2 × 1.50 = 7.00 mmol</code>. Do dịch rửa giải chỉ chứa cation duy nhất <code>H⁺</code> đi kèm <code>7.00 mmol Cl⁻</code>, bảo toàn điện tích bắt buộc <code>n(H⁺) = n(Cl⁻) = 7.00 mmol</code> khớp tuyệt đối!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Nồng độ mol của <code>CaCl₂</code> trong dung dịch ban đầu là <code>0.03 M</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Bảo toàn Nồng độ Anion Clorua Đi Xuyên Qua Cột):</b></p>
          <p>Nhìn xuyên qua cột nhựa cationit <code>R–SO₃H</code>: toàn bộ anion <code>Cl⁻</code> của cả hai muối hoàn toàn không tương tác với nhóm <code>−SO₃⁻</code> tích điện cùng dấu nên trôi thẳng <code>100%</code> xuống bình hứng tạo thành axit <code>HCl</code>! Do đó tổng số mol <code>NaOH</code> chuẩn độ chính bằng tổng số mol <code>Cl⁻</code> trong <code>50.00 mL</code> mẫu gốc:</p>
          <div class="math-block">[Cl⁻]<sub>mẫu</sub> = ` + H.frac('n(NaOH)', 'V<sub>mẫu</sub>') + ` = ` + H.frac('28.00 × 0.250', '50.00') + ` = 0.140 M</div>

          <p><b>Bước 2 (Trừ trực tiếp trên thang nồng độ mol không cần tính số mol trung gian):</b></p>
          <div class="math-block">[Cl⁻]<sub>mẫu</sub> = C(NaCl) + 2 · C(CaCl₂) &nbsp;⟹&nbsp; 0.140 = 0.080 + 2 · C(CaCl₂) &nbsp;⟹&nbsp; C(CaCl₂) = ` + H.frac('0.060', '2') + ` = 0.030 M</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khả năng ghép nối Chuẩn độ EDTA + Cột Cationit):</b></p>
          <p>Trong đề thi IChO, nếu chưa biết cả <code>C(NaCl)</code> lẫn <code>C(CaCl₂)</code>, người ta lấy phần mẫu 1 đem chuẩn độ EDTA tìm ngay <code>C(CaCl₂) = 0.030 M</code>, rồi cho phần mẫu 2 qua cột <code>R–SO₃H</code> chuẩn độ bằng <code>NaOH</code> tìm tổng <code>C(NaCl) + 2C(CaCl₂) = 0.140 M</code> để suy ngược ra <code>C(NaCl) = 0.080 M</code>!</p>
        `,
        finalAnswerHtml: 'Nồng độ mol của <code>CaCl₂</code> trong dung dịch mẫu ban đầu là <code>0.03 M</code> (<code>0.030 M</code>).',
        answerCalcHtml: '<code>n(H⁺) = 28.00 × 0.250 = 7.00 mmol; n(Na⁺) = 50.00 × 0.080 = 4.00 mmol ⟹ n(Ca²⁺) = (7.00 − 4.00) ÷ 2 = 1.50 mmol ⟹ C<sub>M</sub>(CaCl₂) = 1.50 ÷ 50.00 = 0.030 M</code>.',
        answerVerifyHtml: 'Kiểm chứng nồng độ tổng đương lượng điện tích dương: <code>0.080 M + 2 × 0.030 M = 0.140 eq/L = (28.00 × 0.250) ÷ 50.00</code> khớp 100%.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy sắc ký trao đổi ion R–SO₃H hay gặp nhất trong đề VChO &amp; IMChO</div><ul><li><b>Bẫy 1 (Quên hệ số điện tích 2 của Ca²⁺ nên viết 1 Ca²⁺ ⟶ 1 H⁺!):</b> Giải nhầm <code>n(Ca²⁺) = 7.00 − 4.00 = 3.00 mmol</code> dẫn tới đáp số sai gấp đôi <code>0.060 M</code>! Trên nhựa trao đổi ion, mọi quá trình trao đổi đều tuân theo <b>đương lượng điện tích</b> <code>z · n</code> chứ không phải tỉ lệ mol <code>1 : 1</code> như EDTA!</li><li><b>Bẫy 2 (Chia nhầm cho tổng thể tích 50.00 + 28.00 = 78.00 mL hoặc chia cho 28.00 mL thay vì thể tích mẫu gốc 50.00 mL!):</b> Nước cất rửa cột thêm vào bao nhiêu cũng không làm thay đổi số mol <code>H⁺</code>, và nồng độ ban đầu <code>C<sub>M</sub>(CaCl₂)</code> phải chia cho đúng thể tích mẫu ban đầu <code>50.00 mL</code>!</li><li><b>Bẫy 3 (Tưởng cột nhựa phải chưa rửa sạch hoặc nước cất rửa cột làm loãng mất axit không chuẩn độ hết):</b> Phép chuẩn độ đo <b>tổng số mol <code>H⁺</code></b> trong toàn bộ bình hứng chứ không phụ thuộc thể tích nước cất tráng rửa cột!</li></ul>'
      },
      exam4: {
        title: 'Chiến Lược Che Phức Bằng KCN Và Giải Che Chọn Lọc Bằng HCHO Trong Chuẩn Độ Ba Ion Ni²⁺–Zn²⁺–Mg²⁺',
        exam: 'IChO Competition, UKChO Round 2 & Đề Chọn Đội Tuyển Quốc Tế TST — Đỉnh Cao Hóa Phân Tích',
        twistSummary: 'Phân giải hỗn hợp 3 cation cùng ở pH = 10 trên một buret EDTA duy nhất nhờ: (1) chuẩn độ tổng; (2) KCN che chọn lọc khối d (Ni²⁺, Zn²⁺) để đo riêng Mg²⁺; (3) HCHO tạo xianohiđrin giải che riêng [Zn(CN)₄]²⁻ để lại [Ni(CN)₄]²⁻ siêu bền!',
        answerUnit: 'M',
        answerTolerance: { value: 0.0080, relTol: 0.005, absTol: 0.0001 },
        answerPlaceholder: 'Nhập nồng độ mol C_M của ion Ni²⁺ ban đầu (M)...',
        acceptedAnswers: ['0.008', '0.0080', '0,008', '0,0080', '8e-3'],
        statementHtml: `
          <p>Để xác định nồng độ từng cấu tử trong dung dịch phân tích hợp kim chứa đồng thời ba cation <code>Ni²⁺</code>, <code>Zn²⁺</code> và <code>Mg²⁺</code> bằng dung dịch chuẩn <code>EDTA 0.0200 M</code> ở <code>pH = 10.0</code>, nhà phân tích thực hiện quy trình che – giải che trên các phần mẫu có thể tích đúng <code>25.00 mL</code> mỗi mẫu: (1) Trên mẫu thứ nhất (<code>25.00 mL</code>), chuẩn độ trực tiếp tổng ba ion ở <code>pH = 10.0</code> tiêu tốn hết <code>40.00 mL EDTA</code>; (2) Trên mẫu thứ hai (<code>25.00 mL</code>) ở <code>pH = 10.0</code>, thêm <code>KCN</code> dư để che hoàn toàn cả <code>Ni²⁺</code> lẫn <code>Zn²⁺</code> thành phức xianua bền, rồi chuẩn độ riêng <code>Mg²⁺</code> tiêu tốn hết <code>12.00 mL EDTA</code>; (3) Ngay trong bình vừa chuẩn độ xong bước (2), thêm lượng dư dung dịch anđehit fomic <code>HCHO</code> để <b>giải che chọn lọc</b> riêng phức <code>[Zn(CN)₄]²⁻</code> giải phóng <code>Zn²⁺</code> tự do (trong khi phức vuông phẳng <code>[Ni(CN)₄]²⁻</code> quá bền vẫn bị che kín), chuẩn độ tiếp bằng <code>EDTA 0.0200 M</code> tiêu tốn thêm <code>18.00 mL</code> nữa.</p>
          <p>Tính nồng độ mol <code>C<sub>M</sub></code> của ion <code>Ni²⁺</code> trong dung dịch mẫu ban đầu (theo đơn vị <code>M</code>).</p>
        `,
        hints: [
          'Lập bản đồ quy thuộc thể tích <code>EDTA 0.0200 M</code> cho một phần mẫu <code>25.00 mL</code>: <code>V₁ = 40.00 mL</code> là tổng của cả ba ion <code>(Ni²⁺ + Zn²⁺ + Mg²⁺)</code>!',
          'Ở bước (2), <code>KCN</code> khóa chặt <code>Ni²⁺</code> và <code>Zn²⁺</code> nên <code>V₂ = 12.00 mL</code> là thể tích EDTA phản ứng với riêng <code>Mg²⁺</code>; sang bước (3) trong cùng bình đó, <code>HCHO</code> chỉ phá phức của kẽm giải phóng <code>Zn²⁺</code> nên <code>V₃ = 18.00 mL</code> tiêu tốn thêm là của riêng <code>Zn²⁺</code>!',
          'Suy ra thể tích EDTA ứng với riêng <code>Ni²⁺</code> là <code>V(Ni²⁺) = 40.00 − 12.00 − 18.00 = 10.00 mL</code>; nhân với <code>0.0200 M</code> rồi chia cho thể tích mẫu <code>25.00 mL</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Tại sao cùng ở <code>pH = 10.0</code> mà tổ hợp thuốc thử <code>KCN + HCHO</code> lại bóc tách thần kỳ được ba cation <code>Mg²⁺, Zn²⁺, Ni²⁺</code> vốn đều tạo phức rất bền với EDTA? Câu trả lời là sự giao thoa tuyệt đẹp giữa <b>Thuyết Trường Tinh Thể, Thuyết Axit – Bazơ Cứng Mềm (HSAB) và Hóa Hữu Cơ Cacbonyl</b>! Thứ nhất, <code>Mg²⁺</code> là axit cứng cấu hình khí hiếm <code>2p⁶</code> không có obitan <code>d</code> nên hoàn toàn không tạo phức với <code>CN⁻</code>, trong khi hai ion chuyển tiếp <code>Zn²⁺ (3d¹⁰)</code> và <code>Ni²⁺ (3d⁸)</code> tạo phức xianua <code>[Zn(CN)₄]²⁻</code> (tứ diện, <code>log β₄ = 19.6</code>) và <code>[Ni(CN)₄]²⁻</code> (vuông phẳng spin thấp <code>dsp²</code>, <code>log β₄ = 30.2</code>!) bền vượt trội so với phức EDTA của chúng nên EDTA không đụng tới được ở bước (2)! Thứ hai, khi nhỏ <code>HCHO</code> vào bước (3), nhóm cacbonyl cộng ái nhân với <code>CN⁻</code> tự do cân bằng tạo glicolonitril (xianohiđrin <code>HO−CH₂−CN</code>): vì <code>[Zn(CN)₄]²⁻</code> là phức <code>d¹⁰</code> linh động động học (<i>labile</i>) và bền vừa phải nên bị <code>HCHO</code> kéo tuột hết <code>4 CN⁻</code> nhả <code>Zn²⁺</code> ra cho EDTA chuẩn độ ngay, trái lại <code>[Ni(CN)₄]²⁻</code> vừa bền hơn <code>10¹⁰</code> lần vừa trơ động học (<i>inert</i>) do năng lượng bền hóa trường tinh thể vuông phẳng cực lớn nên vẫn nằm bất động tuyệt đối!</p>
          <ol>
            <li><b>Mở khóa 1 (Ánh xạ 3 thể tích chuẩn độ vào 3 ẩn số thể tích tương đương trên 25.00 mL mẫu):</b> <code>V<sub>tổng</sub> = V<sub>Ni</sub> + V<sub>Zn</sub> + V<sub>Mg</sub> = 40.00 mL</code>; <code>V<sub>Mg</sub> = 12.00 mL</code>; <code>V<sub>Zn</sub> = 18.00 mL</code>.</li>
            <li><b>Mở khóa 2 (Trừ đại số tìm thể tích tương đương của riêng Ni²⁺):</b> <code>V<sub>Ni</sub> = 40.00 − 12.00 − 18.00 = 10.00 mL</code>.</li>
            <li><b>Mở khóa 3 (Tính số mol và nồng độ mol Ni²⁺ trong 25.00 mL mẫu):</b> <code>C<sub>M</sub>(Ni²⁺) = (10.00 × 0.0200) ÷ 25.00 = 0.00800 M</code> (<code>0.008 M</code>).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt quy trình che – giải che trên mỗi phần mẫu V<sub>mẫu</sub> = 25.00 mL với C<sub>EDTA</sub> = 0.0200 M):</b></p>
          <ul>
            <li><b>Thí nghiệm (1) — Chuẩn độ tổng không có chất che:</b> Cả ba cation đều tạo phức chelat <code>1 : 1</code> với EDTA ở <code>pH = 10.0</code> hết <code>V₁ = 40.00 mL</code>:</li>
          </ul>
          <div class="math-block">n(Ni²⁺) + n(Zn²⁺) + n(Mg²⁺) = C<sub>EDTA</sub> × V₁ = 0.0200 × 40.00 = 0.800 mmol</div>
          <ul>
            <li><b>Thí nghiệm (2) — Che bằng <code>KCN</code> dư:</b> <code>Ni²⁺</code> và <code>Zn²⁺</code> bị khóa chặt thành <code>[Ni(CN)₄]²⁻</code> và <code>[Zn(CN)₄]²⁻</code>, chỉ còn riêng <code>Mg²⁺</code> tự do phản ứng với <code>V₂ = 12.00 mL EDTA</code>:</li>
          </ul>
          <div class="math-block">n(Mg²⁺) = C<sub>EDTA</sub> × V₂ = 0.0200 × 12.00 = 0.240 mmol</div>
          <p>✅ <b>Chốt Bước 1:</b> Trong <code>25.00 mL</code> mẫu có tổng <code>0.800 mmol</code> ba kim loại, riêng <code>Mg²⁺</code> chiếm <code>0.240 mmol</code> (con lại <code>Ni²⁺ + Zn²⁺ = 0.560 mmol</code>).</p>

          <p><b>Bước 2 (Phân tích phản ứng giải che chọn lọc bằng HCHO ở bước (3) &amp; Định lượng Zn²⁺):</b></p>
          <p>Khi thêm anđehit fomic <code>HCHO</code> vào dung dịch sau bước (2), phản ứng tạo xianohiđrin phá hủy riêng phức tứ diện linh động của kẽm còn phức vuông phẳng <code>[Ni(CN)₄]²⁻</code> không bị ảnh hưởng:</p>
          <div class="math-block">[Zn(CN)₄]²⁻ + 4HCHO + 4H₂O ` + H.rxn('') + ` Zn²⁺ + 4 HO–CH₂–CN + 4OH⁻</div>
          <p>Toàn bộ lượng <code>Zn²⁺</code> vừa được giải phóng tiêu tốn thêm đúng <code>V₃ = 18.00 mL EDTA 0.0200 M</code>:</p>
          <div class="math-block">n(Zn²⁺) = C<sub>EDTA</sub> × V₃ = 0.0200 × 18.00 = 0.360 mmol</div>
          <p>✅ <b>Chốt Bước 2:</b> Lượng kẽm trong <code>25.00 mL</code> mẫu bằng <code>n(Zn²⁺) = 0.360 mmol</code>.</p>

          <p><b>Bước 3 (Tính số mol Ni²⁺ bằng phép trừ bảo toàn &amp; Xác định nồng độ mol C<sub>M</sub>(Ni²⁺)):</b></p>
          <div class="math-block">n(Ni²⁺) = 0.800 − n(Mg²⁺) − n(Zn²⁺) = 0.800 − 0.240 − 0.360 = 0.200 mmol</div>
          <div class="math-block">C<sub>M</sub>(Ni²⁺) = ` + H.frac('n(Ni²⁺)', 'V<sub>mẫu</sub>') + ` = ` + H.frac('0.200 mmol', '25.00 mL') + ` = 0.00800 M = 0.008 M</div>
          <p>✅ <b>Chốt Bước 3:</b> Nồng độ mol của ion <code>Ni²⁺</code> trong dung dịch mẫu hợp kim là <code>0.0080 M</code> (<code>0.008 M</code>).</p>

          <p><b>Bước 4 (Kiểm chứng toàn bộ bộ ba nồng độ của dung dịch hợp kim &amp; Kết luận):</b></p>
          <ul>
            <li>Nồng độ 3 ion lần lượt là: <code>C(Ni²⁺) = 0.0080 M</code>, <code>C(Mg²⁺) = 0.240 ÷ 25.00 = 0.0096 M</code> và <code>C(Zn²⁺) = 0.360 ÷ 25.00 = 0.0144 M</code>. Cộng tổng nồng độ: <code>0.0080 + 0.0096 + 0.0144 = 0.0320 M</code>; nhân <code>25.00 mL ÷ 0.0200 M = 40.00 mL EDTA</code> khớp tuyệt đối <code>100%</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Nồng độ mol <code>C<sub>M</sub></code> của <code>Ni²⁺</code> trong mẫu ban đầu bằng <code>0.008 M</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Trừ Thể tích Tương đương Trực tiếp trên thang mL Buret):</b></p>
          <p>Vì cả ba phép đo đều quy chiếu về cùng thể tích mẫu <code>V<sub>mẫu</sub> = 25.00 mL</code>, cùng nồng độ chất chuẩn <code>C<sub>EDTA</sub> = 0.0200 M</code> và cùng tỉ lệ phức <code>1 : 1</code>, thể tích EDTA đóng vai trò một đại lượng cộng tính tuyến tính đại diện trực tiếp cho từng kim loại:</p>
          <div class="math-block">V<sub>EDTA</sub>(Ni²⁺) = V₁ − V₂ − V₃ = 40.00 − 12.00 − 18.00 = 10.00 mL</div>

          <p><b>Bước 2 (Quy đổi tỉ lệ thể tích 1 dòng sang nồng độ mol Ni²⁺):</b></p>
          <div class="math-block">C<sub>M</sub>(Ni²⁺) = C<sub>EDTA</sub> × ` + H.frac('V<sub>EDTA</sub>(Ni²⁺)', 'V<sub>mẫu</sub>') + ` = 0.0200 × ` + H.frac('10.00', '25.00') + ` = 0.0200 × 0.400 = 0.0080 M</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Cảnh báo an toàn phòng thí nghiệm xanh hiện đại):</b></p>
          <p>Lưu ý an toàn sống còn trong bài thi Thực hành: tuyệt đối chỉ được dùng <code>KCN</code> khi dung dịch đã được đệm kiềm chắc chắn ở <code>pH ≥ 10</code> (nếu lỡ nhỏ <code>KCN</code> vào dung dịch axit sẽ sinh khí <code>HCN↑</code> kịch độc!). Cách 2 cho kết quả <code>0.0080 M</code> trong 5 giây mà tránh hoàn toàn sai số nhân chia lặp lại!</p>
        `,
        finalAnswerHtml: 'Nồng độ mol của ion <code>Ni²⁺</code> trong dung dịch mẫu ban đầu là <code>0.008 M</code> (<code>0.0080 M</code>).',
        answerCalcHtml: '<code>V<sub>EDTA</sub>(Ni²⁺) = 40.00 − 12.00 − 18.00 = 10.00 mL ⟹ n(Ni²⁺) = 10.00 × 0.0200 = 0.200 mmol ⟹ C<sub>M</sub>(Ni²⁺) = 0.200 ÷ 25.00 = 0.0080 M</code>.',
        answerVerifyHtml: 'Kiểm chứng tổng thể tích chuẩn độ: <code>V(Ni²⁺) + V(Mg²⁺) + V(Zn²⁺) = 10.00 + 12.00 + 18.00 = 40.00 mL</code> khớp tuyệt đối phép chuẩn độ tổng (1).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy cơ chế Che – Giải che Complexon làm thí sinh mất điểm đáng tiếc</div><ul><li><b>Bẫy 1 (Hiểu nhầm 18.00 mL ở bước (3) là tổng của Mg²⁺ + Zn²⁺ thay vì lượng tiêu tốn THÊM của riêng Zn²⁺!):</b> Đọc không kỹ từ khóa <i>"chuẩn độ tiếp hết 18.00 mL"</i> trong cùng bình đã chuẩn độ xong <code>Mg²⁺</code>, nên lấy <code>40.00 − 18.00 = 22.00 mL</code> ra đáp số sai <code>0.0176 M</code>!</li><li><b>Bẫy 2 (Đảo lộn vai trò giải che giữa Zn²⁺ và Ni²⁺ — tưởng HCHO giải che Ni²⁺!):</b> Quên mất <code>[Ni(CN)₄]²⁻</code> là phức vuông phẳng <code>d⁸</code> spin thấp siêu bền (<code>log β₄ = 30.2</code>) không bị <code>HCHO</code> phá vỡ, dẫn tới gán nhầm <code>18.00 mL</code> cho <code>Ni²⁺</code> và ra đáp số sai <code>0.0144 M</code>!</li><li><b>Bẫy 3 (Nhầm số chữ số 0 sau dấu phẩy thập phân khi chia 0.200 ÷ 25.00):</b> Bấm hoặc nhẩm vội <code>0.200 ÷ 25 = 0.08 M</code> thay vì kết quả đúng <code>0.008 M</code> (<code>8.0 × 10⁻³ M</code>)!</li></ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 412: ĐIỂM ĐẲNG ĐIỆN pI AMINO AXIT, ĐO KHÍ GRIGNARD ZEREWITINOFF, OZON PHÂN TERPEN & OXI HÓA BAEYER–VILLIGER
       ====================================================================== */
    {
      id: 412,
      grade: 4,
      domain: 'org',
      curriculumRank: 6.5,
      traditions: ['intl', 'uk_eu', 'us', 'vn'],
      topic: 'Chuyên đề 12: Điểm Đẳng Điện pI Amino Axit, Đo Khí Grignard Zerewitinoff, Ozon Phân Terpen & Oxi Hóa Baeyer–Villiger',
      shortTitle: 'Điểm Đẳng Điện pI, Cơ Kim Grignard Zerewitinoff, Ozon Phân & Baeyer–Villiger',
      title: 'Tính Điểm Đẳng Điện pI Của Amino Axit Kiềm L-Lysine Có Ba Hằng Số pKa',
      exam: 'IChO Competition, UKChO & Đề HSG Quốc Gia VChO Ngày 2 — Hóa Hữu Cơ Sinh Học',
      stars: 4,
      vizId: 'chem_412_amino_pI_organomet',
      vizTitle: 'Phổ Điện Tích Amino Axit Đa Nhóm Chức (pI), Phép Đo Khí Zerewitinoff, Ozon Phân & Mở Vòng Baeyer–Villiger',
      vizGuideHtml: 'Quét <code>pH</code> từ <code>1</code> đến <code>13</code> để theo dõi điện tích ròng trung bình của <code>L-Lysine</code> cắt qua vạch <code>0</code> tại <code>pI = 9.74</code>, và chuyển sang chế độ cơ chế hữu cơ để quan sát đo khí <code>CH₄</code> Zerewitinoff, cắt nối đôi <code>O₃</code> và chèn oxy Baeyer–Villiger.',
      answerUnit: '',
      answerTolerance: { value: 9.74, relTol: 0.003, absTol: 0.02 },
      answerPlaceholder: 'Nhập giá trị điểm đẳng điện pI của L-Lysine...',
      acceptedAnswers: ['9.74', '9,74'],
      statementHtml: `
        <p>Amino axit thiết yếu mang mạch nhánh kiềm <i>L-Lysine</i> (axit <i>(2S)-2,6-điaminohexanoic</i>) khi được proton hóa tối đa trong môi trường axit mạnh tồn tại dưới dạng đication <code>H₃Lys²⁺</code> mang ba nhóm phân li proton có các hằng số ở <code>25 °C</code> lần lượt là: <code>pK<sub>a1</sub>(–COOH) = 2.18</code>, <code>pK<sub>a2</sub>(α-NH₃⁺) = 8.95</code> và <code>pK<sub>a3</sub>(ε-NH₃⁺) = 10.53</code>.</p>
        <p>Tính giá trị điểm đẳng điện <code>pI</code> của <i>L-Lysine</i> ở <code>25 °C</code> (làm tròn đến 2 chữ số thập phân).</p>
      `,
      hints: [
        'Không bao giờ lấy trung bình cộng cả 3 giá trị <code>pK<sub>a</sub></code>! Hãy viết chuỗi tách proton lần lượt giảm điện tích từ <code>+2 → +1 → 0 → −1</code> để xác định chính xác dạng ion lưỡng cực trung hòa điện <code>HLys⁰</code> (<code>q = 0</code>) nằm ở đâu!',
        'Dạng trung hòa điện <code>HLys⁰</code> (<code>q = 0</code>) được kẹp trực tiếp giữa cân bằng thứ hai (<code>pK<sub>a2</sub> = 8.95</code>, từ <code>+1</code> sang <code>0</code>) và cân bằng thứ ba (<code>pK<sub>a3</sub> = 10.53</code>, từ <code>0</code> sang <code>−1</code>)!',
        'Tại điểm đẳng điện <code>pI</code>, nồng độ cation <code>[H₂Lys⁺] (+1)</code> bằng nồng độ anion <code>[Lys⁻] (−1)</code> (còn <code>[H₃Lys²⁺]</code> nhỏ hơn hàng chục triệu lần nên bỏ qua hoàn toàn), dẫn tới <code>pI = ½(pK<sub>a2</sub> + pK<sub>a3</sub>)</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Sai lầm phổ biến nhất của thí sinh khi tính điểm đẳng điện <code>pI</code> của amino axit có 3 hằng số <code>pK<sub>a</sub></code> (như <code>Lys, Arg, His, Glu, Asp, Cys, Tyr</code>) là cộng cả ba hằng số chia ba hoặc lấy trung bình của <code>pK<sub>a1</sub></code> và <code>pK<sub>a3</sub></code>! Điểm đẳng điện <code>pI</code> là giá trị <code>pH</code> mà tại đó <b>tổng điện tích trung bình của các tiểu phân amino axit bằng <code>0</code></b> (khi đặt vào điện trường điện di gel, vết <i>L-Lysine</i> đứng yên hoàn toàn, không di chuyển về cực âm cũng không di chuyển về cực dương!). Ở <code>H₃Lys²⁺</code>, phân tử mang <code>1</code> nhóm <code>−COOH (0)</code> và <code>2</code> nhóm amoni <code>−NH₃⁺ (+1, +1)</code> nên tổng điện tích là <code>+2</code>! Mất proton đầu tiên ở <code>pK<sub>a1</sub> = 2.18</code> (nhóm <code>−COOH → −COO⁻</code>) mới chỉ hạ điện tích từ <code>+2</code> xuống <b><code>+1</code></b> (<code>H₂Lys⁺</code> vẫn là cation chứ chưa hề trung hòa!). Phải mất thêm proton thứ hai ở <code>pK<sub>a2</sub> = 8.95</code> (nhóm <code>α-NH₃⁺ → α-NH₂</code>, phân li trước <code>ε-NH₃⁺</code> nhờ hiệu ứng cảm ứng hút electron <code>−I</code> của nhóm <code>−COO⁻</code> ở gần!) thì phân tử mới đạt trạng thái lưỡng cực trung hòa điện <b><code>HLys⁰</code> (<code>q = 0</code>)</b>, trước khi mất nốt proton thứ ba ở <code>pK<sub>a3</sub> = 10.53</code> thành <code>Lys⁻ (−1)</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Dựng thang bậc điện tích +2 → +1 → 0 → −1):</b> Xác định rõ tiểu phân trung hòa điện tích <code>HLys⁰ (q = 0)</code> nằm ngay giữa hai nấc <code>pK<sub>a2</sub> = 8.95</code> và <code>pK<sub>a3</sub> = 10.53</code>.</li>
          <li><b>Mở khóa 2 (Thiết lập điều kiện triệt tiêu điện tích ròng):</b> <code>2[H₃Lys²⁺] + [H₂Lys⁺] = [Lys⁻]</code>; do <code>pK<sub>a1</sub> = 2.18 ≪ 9.74</code> nên <code>[H₃Lys²⁺] ≈ 0</code>, rút gọn thành <code>[H₂Lys⁺] = [Lys⁻]</code>.</li>
          <li><b>Mở khóa 3 (Giải trung bình cộng hai hằng số kẹp sát dạng q = 0):</b> <code>pI = ½(8.95 + 10.53) = 9.74</code> (môi trường kiềm rõ rệt, đúng bản chất amino axit kiềm!).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Thang bậc điện tích 4 trạng thái & Quy tắc hai pKa kẹp dạng q = 0 ★',
          title: 'Xác định vị trí ion lưỡng cực trung hòa HLys⁰ trên sơ đồ tách proton tuần tự',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt cấu tạo nhóm chức của L-Lysine &amp; Thiết lập chuỗi cân bằng tách proton 4 bậc):</b></p>
            <ul>
              <li>Phân tử <i>L-Lysine</i> ở trạng thái axit mạnh nhất là đication <code>H₃Lys²⁺</code>: <code>H₃N⁺–(CH₂)₄–CH(NH₃⁺)–COOH</code> (tổng điện tích <code>q = +2</code>).</li>
              <li>Khi tăng dần <code>pH</code>, ba nhóm axit yếu lần lượt nhường proton theo thứ tự tăng dần của <code>pK<sub>a</sub></code> (<code>2.18 &lt; 8.95 &lt; 10.53</code>):</li>
            </ul>
            <div class="math-block">H₃Lys²⁺ (+2) ` + H.eqRxn('pKa₁ = 2.18') + ` H₂Lys⁺ (+1) ` + H.eqRxn('pKa₂ = 8.95') + ` HLys⁰ (0) ` + H.eqRxn('pKa₃ = 10.53') + ` Lys⁻ (−1)</div>
            <p>✅ <b>Chốt Bước 1:</b> Tiểu phân trung hòa điện duy nhất <code>HLys⁰ (q = 0)</code> được kẹp trực tiếp bởi hai hằng số <code>pK<sub>a2</sub> = 8.95</code> và <code>pK<sub>a3</sub> = 10.53</code>.</p>

            <p><b>Bước 2 (Phân tích điều kiện cân bằng điện tích tại điểm đẳng điện pI):</b></p>
            <p>Tại điểm đẳng điện <code>pH = pI</code>, tổng điện tích dương của các cation lysine phải cân bằng chính xác với tổng điện tích âm của anion lysine: <code>2[H₃Lys²⁺] + [H₂Lys⁺] = [Lys⁻]</code>. Vì vùng <code>pH</code> quanh <code>HLys⁰</code> nằm ở môi trường kiềm (<code>pH ≈ 9–10 ≫ pK<sub>a1</sub> = 2.18</code>), tỉ số <code>[H₃Lys²⁺] ÷ [H₂Lys⁺] = 10<sup>2.18 − pH</sup> &lt; 10⁻⁷</code> nên nồng độ <code>[H₃Lys²⁺]</code> hoàn toàn không đáng kể, phương trình đẳng điện thu gọn về:</p>
            <div class="math-block">[H₂Lys⁺] = [Lys⁻]</div>
            <p>✅ <b>Chốt Bước 2:</b> Điểm đẳng điện là điểm đối xứng nồng độ giữa hai dạng mang điện <code>+1</code> và <code>−1</code> liền kề <code>HLys⁰</code>.</p>

            <p><b>Bước 3 (Rút biểu thức pI theo pK<sub>a2</sub>, pK<sub>a3</sub> &amp; Thay số tính chính xác):</b></p>
            <p>Từ <code>K<sub>a2</sub> = ([HLys⁰][H⁺]) ÷ [H₂Lys⁺]</code> và <code>K<sub>a3</sub> = ([Lys⁻][H⁺]) ÷ [HLys⁰]</code>, thế điều kiện <code>[H₂Lys⁺] = [Lys⁻]</code> cho ta <code>([HLys⁰][H⁺]) ÷ K<sub>a2</sub> = ([HLys⁰] · K<sub>a3</sub>) ÷ [H⁺]</code>, tức <code>[H⁺]² = K<sub>a2</sub> · K<sub>a3</sub></code>:</p>
            <div class="math-block">pI = ` + H.frac('pK<sub>a2</sub> + pK<sub>a3</sub>', '2') + ` = ` + H.frac('8.95 + 10.53', '2') + ` = ` + H.frac('19.48', '2') + ` = 9.74</div>
            <p>✅ <b>Chốt Bước 3:</b> Điểm đẳng điện của <i>L-Lysine</i> ở <code>25 °C</code> bằng <code>pI = 9.74</code>.</p>

            <p><b>Bước 4 (Kiểm chứng ý nghĩa hóa sinh trên phép điện di protein – amino axit &amp; Kết luận):</b></p>
            <ul>
              <li>Ở <code>pH</code> sinh lý của máu và tế bào (<code>pH ≈ 7.40 &lt; pI = 9.74</code>), gốc <i>L-Lysine</i> nằm chủ yếu ở vùng mang điện tích dương <code>+1</code> (nhóm <code>ε-NH₃⁺</code> mạch nhánh bị proton hóa bền vững giúp protein histone bám chặt vào khung photphat tích điện âm của ADN!).</li>
            </ul>
            <p>✅ <b>Chốt Bước 4:</b> Giá trị điểm đẳng điện của <i>L-Lysine</i> là <code>9.74</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Chứng minh phương trình trung hòa điện tích chính xác 3 nấc',
          title: 'Giải phương trình điện tích đầy đủ có cả số hạng 2[H₃Lys²⁺] và định lượng sai số xấp xỉ < 10⁻⁷',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập biểu thức tổng quát của tất cả các dạng tồn tại theo nồng độ [HLys⁰]):</b></p>
            <p>Biểu diễn nồng độ của cả ba dạng mang điện <code>H₃Lys²⁺ (+2), H₂Lys⁺ (+1), Lys⁻ (−1)</code> theo dạng lưỡng cực tham chiếu <code>[HLys⁰]</code> và <code>[H⁺]</code>:</p>
            <div class="math-block">[H₂Lys⁺] = ` + H.frac('[H⁺]', 'K<sub>a2</sub>') + ` [HLys⁰] &nbsp;;&nbsp; [H₃Lys²⁺] = ` + H.frac('[H⁺]²', 'K<sub>a1</sub> · K<sub>a2</sub>') + ` [HLys⁰] &nbsp;;&nbsp; [Lys⁻] = ` + H.frac('K<sub>a3</sub>', '[H⁺]') + ` [HLys⁰]</div>
            <p>✅ <b>Chốt Bước 1:</b> Mọi nồng độ đều tỉ lệ tuyến tính với <code>[HLys⁰] ≠ 0</code> nên <code>[HLys⁰]</code> tự động giản ước khỏi phương trình đẳng điện.</p>

            <p><b>Bước 2 (Thế vào định nghĩa nghiêm ngặt của điểm đẳng điện ∑(q<sub>i</sub> · [X<sub>i</sub>]) = 0):</b></p>
            <p>Chia hai vế của <code>2[H₃Lys²⁺] + 1[H₂Lys⁺] + 0[HLys⁰] − 1[Lys⁻] = 0</code> cho <code>[HLys⁰]</code> rồi nhân với <code>[H⁺] · K<sub>a2</sub></code>:</p>
            <div class="math-block">2 · ` + H.frac('[H⁺]²', 'K<sub>a1</sub> · K<sub>a2</sub>') + ` + ` + H.frac('[H⁺]', 'K<sub>a2</sub>') + ` = ` + H.frac('K<sub>a3</sub>', '[H⁺]') + ` &nbsp;⟹&nbsp; [H⁺]² · (1 + ` + H.frac('2[H⁺]', 'K<sub>a1</sub>') + `) = K<sub>a2</sub> · K<sub>a3</sub></div>
            <p>✅ <b>Chốt Bước 2:</b> Phương trình chính xác tuyệt đối cho <code>[H⁺]</code> tại điểm đẳng điện là <code>[H⁺] = √[K<sub>a2</sub>K<sub>a3</sub> ÷ (1 + 2[H⁺]/K<sub>a1</sub>)]</code>.</p>

            <p><b>Bước 3 (Đánh giá định lượng thừa số hiệu chỉnh (1 + 2[H⁺]/K<sub>a1</sub>) tại vùng pH ≈ 9.74):</b></p>
            <p>Thay thử nghiệm xấp xỉ bậc không <code>[H⁺]₀ = 10<sup>−9.74</sup> M</code> với <code>K<sub>a1</sub> = 10<sup>−2.18</sup></code> vào số hạng hiệu chỉnh:</p>
            <div class="math-block">` + H.frac('2[H⁺]₀', 'K<sub>a1</sub>') + ` = 2 × 10<sup>2.18 − 9.74</sup> = 2 × 10<sup>−7.56</sup> ≈ 5.5 × 10⁻⁸ ≪ 1</div>
            <div class="math-block">pI = ` + H.frac('1', '2') + `(pK<sub>a2</sub> + pK<sub>a3</sub>) + ` + H.frac('1', '2') + ` log₁₀(1 + 5.5 × 10⁻⁸) = 9.74 + 1.2 × 10⁻⁸ ≈ 9.74</div>
            <p>✅ <b>Chốt Bước 3:</b> Sai số của công thức trung bình cộng 2 hằng số chỉ ở bậc <code>10⁻⁸</code> đơn vị pH — chính xác tuyệt đối đến 7 chữ số thập phân!</p>

            <p><b>Bước 4 (Khi nào số hạng hiệu chỉnh trở nên quan trọng trong đề IChO?):</b></p>
            <p>Cách 2 trang bị vũ khí tối thượng cho thí sinh đội tuyển Quốc gia: nếu gặp một poliaxit giả định có hai nấc đầu gần nhau (ví dụ <code>pK<sub>a1</sub></code> và <code>pK<sub>a2</sub></code> chỉ cách nhau <code>1</code> đơn vị), chính phương trình <code>[H⁺]²(1 + 2[H⁺]/K<sub>a1</sub>) = K<sub>a2</sub>K<sub>a3</sub></code> là công cụ lặp duy nhất giải ra nghiệm chính xác!</p>
            <p>✅ <b>Chốt Bước 4:</b> <code>pI = 9.74</code> được chứng minh chặt chẽ từ phương trình trung hòa điện toàn phần.</p>
          `
        },
        {
          tab: 'Cách 3: Cực đại hóa hàm phân bố dạng lưỡng cực α(HLys⁰) bằng giải tích',
          title: 'Tìm điểm pH cực đại hóa tỉ lệ phần mol ion lưỡng cực trung hòa (cực tiểu độ tan kết tinh)',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập nghịch đảo hàm phân số nồng độ 1 / α<sub>HLys⁰</sub> theo [H⁺]):</b></p>
            <p>Trong công nghệ tách chiết kết tinh amino axit, điểm đẳng điện <code>pI</code> cũng chính là điểm <code>pH</code> mà tại đó phân số nồng độ của dạng lưỡng cực trung hòa <code>α₂ = [HLys⁰] ÷ C<sub>Lys</sub></code> đạt <b>giá trị cực đại</b> (làm độ tan trong nước đạt cực tiểu!). Với <code>[H₃Lys²⁺] ≈ 0</code> ở miền kiềm:</p>
            <div class="math-block">` + H.frac('1', 'α₂') + ` = ` + H.frac('[H₂Lys⁺] + [HLys⁰] + [Lys⁻]', '[HLys⁰]') + ` = ` + H.frac('[H⁺]', 'K<sub>a2</sub>') + ` + 1 + ` + H.frac('K<sub>a3</sub>', '[H⁺]') + `</div>
            <p>✅ <b>Chốt Bước 1:</b> Tối đa hóa <code>α₂</code> tương đương tối thiểu hóa tổng hai số hạng dương <code>f([H⁺]) = [H⁺]/K<sub>a2</sub> + K<sub>a3</sub>/[H⁺]</code>.</p>

            <p><b>Bước 2 (Áp dụng Bất đẳng thức Cauchy AM–GM hoặc Đạo hàm bậc nhất f′([H⁺]) = 0):</b></p>
            <p>Theo bất đẳng thức trung bình cộng – trung bình nhân (hoặc lấy đạo hàm <code>df/d[H⁺] = 1/K<sub>a2</sub> − K<sub>a3</sub>/[H⁺]² = 0</code>), tổng <code>[H⁺]/K<sub>a2</sub> + K<sub>a3</sub>/[H⁺]</code> đạt giá trị nhỏ nhất khi và chỉ khi hai số hạng bằng nhau:</p>
            <div class="math-block">` + H.frac('[H⁺]', 'K<sub>a2</sub>') + ` = ` + H.frac('K<sub>a3</sub>', '[H⁺]') + ` &nbsp;⟹&nbsp; [H⁺]² = K<sub>a2</sub> · K<sub>a3</sub> &nbsp;⟹&nbsp; pH<sub>max(HLys⁰)</sub> = pI = ` + H.frac('pK<sub>a2</sub> + pK<sub>a3</sub>', '2') + `</div>
            <p>✅ <b>Chốt Bước 2:</b> Cực trị giải tích trùng khít <code>100%</code> với điều kiện đẳng điện <code>pI = ½(pK<sub>a2</sub> + pK<sub>a3</sub>)</code>.</p>

            <p><b>Bước 3 (Thay số tìm pI và tính luôn phần trăm cực đại của dạng HLys⁰ tại pI):</b></p>
            <div class="math-block">pI = ` + H.frac('8.95 + 10.53', '2') + ` = 9.74 &nbsp;;&nbsp; α₂,max = ` + H.frac('1', '1 + 2 × 10<sup>(8.95 − 10.53)/2</sup>') + ` = ` + H.frac('1', '1 + 2 × 10<sup>−0.79</sup>') + ` ≈ 75.5%</div>
            <p>✅ <b>Chốt Bước 3:</b> Tại <code>pI = 9.74</code>, dạng lưỡng cực <code>HLys⁰</code> chiếm cực đại <code>75.5%</code>, kèm hai cánh đối xứng <code>12.25% H₂Lys⁺</code> và <code>12.25% Lys⁻</code>.</p>

            <p><b>Bước 4 (Tổng quát quy tắc đối xứng cho mọi nhóm Amino Axit Axit và Kiềm):</b></p>
            <p>Đối xứng hoàn hảo: với <b>amino axit axit</b> (như <code>Asp, Glu</code> có điện tích <code>+1 → 0 → −1 → −2</code>), dạng <code>q = 0</code> nằm giữa nấc 1 và nấc 2 nên <code>pI = ½(pK<sub>a1</sub> + pK<sub>a2</sub>)</code>; còn với <b>amino axit kiềm</b> (như <code>Lys, Arg, His</code> có điện tích <code>+2 → +1 → 0 → −1</code>), dạng <code>q = 0</code> nằm giữa nấc 2 và nấc 3 nên <code>pI = ½(pK<sub>a2</sub> + pK<sub>a3</sub>)</code>!</p>
            <p>✅ <b>Chốt Bước 4:</b> Cả ba con đường đều khẳng định <code>pI(L-Lysine) = 9.74</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Điểm đẳng điện của amino axit kiềm <i>L-Lysine</i> ở <code>25 °C</code> là <code>pI = 9.74</code>.',
      answerCalcHtml: '<code>H₃Lys²⁺ (+2) ⇌ [pKa₁=2.18] H₂Lys⁺ (+1) ⇌ [pKa₂=8.95] HLys⁰ (0) ⇌ [pKa₃=10.53] Lys⁻ (−1) ⟹ pI = ½(8.95 + 10.53) = 9.74</code>.',
      answerVerifyHtml: 'Kiểm chứng tại <code>pH = 9.74</code>: <code>[H₂Lys⁺]/[HLys⁰] = 10<sup>8.95 − 9.74</sup> = 10<sup>−0.79</sup></code> bằng đúng <code>[Lys⁻]/[HLys⁰] = 10<sup>9.74 − 10.53</sup> = 10<sup>−0.79</sup></code>, điện tích ròng triệt tiêu bằng <code>0</code>.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy kinh điển khi tính Điểm đẳng điện pI của Amino Axit 3 nấc pKa</div><ul><li><b>Bẫy 1 (Lấy trung bình cộng của cả 3 hằng số (pKa₁ + pKa₂ + pKa₃) ÷ 3!):</b> Bấm máy <code>(2.18 + 8.95 + 10.53) ÷ 3 = 7.22</code> — sai hoàn toàn bản chất cân bằng điện tích!</li><li><b>Bẫy 2 (Áp nhầm công thức của Glutamic/Aspartic lấy ½(pKa₁ + pKa₂) cho Lysine!):</b> Lấy <code>(2.18 + 8.95) ÷ 2 = 5.57</code> (tại <code>pH = 5.57</code>, <i>L-Lysine</i> đang tồn tại gần như <code>100%</code> ở dạng cation <code>H₂Lys⁺</code> mang điện tích <code>+1</code> chứ hoàn toàn chưa trung hòa!).</li><li><b>Bẫy 3 (Lấy trung bình hai biên ngoài cùng ½(pKa₁ + pKa₃)):</b> Lấy <code>(2.18 + 10.53) ÷ 2 = 6.36</code> — quên quy tắc bất di bất dịch: luôn chọn <b>hai hằng số pKa kẹp trực tiếp hai bên tiểu phân mang điện tích bằng 0</b>!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Hãy thử tự kiểm tra với <i>L-Cysteine</i> (<code>pK<sub>a1</sub>(–COOH) = 1.96</code>, <code>pK<sub>a2</sub>(–SH) = 8.18</code>, <code>pK<sub>a3</sub>(–NH₃⁺) = 10.28</code>): dù nhóm <code>–SH</code> phân li trước <code>–NH₃⁺</code>, ở trạng thái proton hóa tối đa <code>H₃Cys⁺</code> điện tích chỉ là <b><code>+1</code></b> (vì <code>–SH</code> trung hòa điện!), nên chuỗi điện tích là <code>+1 → 0 → −1 → −2</code> và <code>pI(Cys) = ½(1.96 + 8.18) = 5.07</code>! Luôn đếm điện tích dạng proton hóa tối đa trước tiên thì không một đề IChO nào bẫy được bạn!</p>',
      exam2: {
        title: 'Phép Đo Khí Cơ Kim Grignard Zerewitinoff (CH₃MgI) Đếm Số Nhóm –OH Của Vòng D-Glucopyranose',
        exam: 'IChO Preparatory, Mendeleev IMChO & Đề HSG Quốc Gia VChO — Cơ Kim & Cacbohiđrat',
        twistSummary: 'Thuốc thử Grignard metyl magie iotua CH₃MgI trong ete khan là siêu bazơ định lượng mọi nguyên tử H linh động theo tỉ lệ 1 H linh động ⟶ 1 CH₄↑; tinh thể D-glucopyranose đóng vòng bán axetal 6 cạnh nên có đúng 5 nhóm –OH và không còn C=O tự do!',
        answerUnit: '',
        answerTolerance: { value: 5, relTol: 0, absTol: 0 },
        answerPlaceholder: 'Nhập số nguyên tử hiđro linh động trong 1 phân tử...',
        acceptedAnswers: ['5'],
        statementHtml: `
          <p>Trong phương pháp phân tích nhóm chức Zerewitinoff, hợp chất cơ kim metyl magie iotua <code>CH₃MgI</code> (thuốc thử Grignard hòa tan trong dung môi ete khan không bay hơi) phản ứng định lượng tức thì với mọi nguyên tử hiđro linh động (gắn trên dị tố <code>O, N, S</code> hoặc cacbon đầu mạch ankin) để giải phóng khí metan theo sơ đồ: <code>R–OH + CH₃MgI ⟶ R–OMgI + CH₄↑</code>. Khi cho <code>1.80 g</code> tinh thể <i>D-glucopyranose</i> khan (<code>C₆H₁₂O₆</code>, <code>M = 180.0 g/mol</code>, tồn tại ở dạng vòng bán axetal 6 cạnh) phản ứng hoàn toàn với lượng dư <code>CH₃MgI</code> trong ete khan, người ta thu được chính xác <code>1.2395 L</code> khí <code>CH₄</code> đo ở điều kiện chuẩn (<code>25 °C, 1 bar</code>, thể tích mol khí <code>V<sub>m</sub> = 24.79 L/mol</code>).</p>
          <p>Xác định số nguyên tử hiđro linh động có trong một phân tử <i>D-glucopyranose</i> vòng khan.</p>
        `,
        hints: [
          'Tính số mol <i>D-glucopyranose</i> khan đem phản ứng: <code>n(C₆H₁₂O₆) = 1.80 ÷ 180.0 = 0.0100 mol</code>.',
          'Tính số mol khí metan <code>CH₄</code> thoát ra ở điều kiện chuẩn (<code>25 °C, 1 bar</code>): <code>n(CH₄) = 1.2395 ÷ 24.79</code>!',
          'Lập tỉ số <code>k = n(CH₄) ÷ n(C₆H₁₂O₆)</code> để tìm số nguyên tử <code>H</code> linh động và đối chiếu với cấu trúc vòng Haworth 6 cạnh của <i>D-glucopyranose</i> (<code>1</code> oxy nằm trong cầu nối vòng ete bán axetal <code>C₁–O–C₅</code>, còn lại <code>5</code> nhóm <code>–OH</code>)!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Liên kết phân cực <code>H₃C<sup>δ−</sup>—Mg<sup>δ+</sup>I</code> biến gốc metyl trong thuốc thử Grignard thành một carbanion tương đương có bazơ liên hợp cực mạnh (axit liên hợp là <code>CH₄</code> có <code>pK<sub>a</sub> ≈ 50</code>!). Do đó, khi gặp bất kỳ nhóm hiđroxyl <code>R–OH</code> nào (<code>pK<sub>a</sub> ≈ 12–16</code>), phản ứng axit – bazơ Brønsted kéo proton diễn ra không thể đảo ngược tạo khí <code>CH₄↑</code>. Thí nghiệm lịch sử của Theodor Zerewitinoff trên tinh thể <i>D-glucozơ</i> khan vừa là bài toán định lượng khí vừa là <b>bằng chứng cấu trúc kinh điển</b>: trong <code>12</code> nguyên tử <code>H</code> và <code>6</code> nguyên tử <code>O</code> của <code>C₆H₁₂O₆</code>, có đúng <code>5</code> nguyên tử <code>H</code> bị bứt ra tạo <code>5</code> phân tử <code>CH₄</code>! Vì sao không phải <code>4</code>, cũng không phải <code>6</code>? Bởi vì nhóm anđehit <code>C₁=O</code> ở mạch hở đã cộng nội phân tử với nhóm <code>C₅–OH</code> khép vòng 6 cạnh <i>pyranose</i>, biến oxy số 5 thành cầu nối vòng <code>C₁–O–C₅</code> (không mang <code>H</code>) đồng thời sinh thêm <code>1</code> nhóm <code>–OH</code> hemiaxetal mới ở <code>C₁</code>, tạo thành tổng cộng đúng <b><code>5</code> nhóm <code>–OH</code></b> (ở <code>C₁, C₂, C₃, C₄, C₆</code>) và <code>7</code> liên kết <code>C–H</code> trơ hoàn toàn với Grignard!</p>
          <ol>
            <li><b>Mở khóa 1 (Định lượng số mol cơ chất đường khan):</b> <code>n(D-glucopyranose) = 1.80 g ÷ 180.0 g/mol = 0.0100 mol</code>.</li>
            <li><b>Mở khóa 2 (Định lượng số mol khí CH₄ ở chuẩn IUPAC 25 °C, 1 bar):</b> <code>n(CH₄) = 1.2395 L ÷ 24.79 L/mol = 0.0500 mol</code>.</li>
            <li><b>Mở khóa 3 (Xác lập số nguyên tử H linh động trên một phân tử):</b> <code>k = 0.0500 ÷ 0.0100 = 5</code> (khớp tuyệt đối 5 nhóm <code>–OH</code> của vòng pyranose!).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện phép đo khí Zerewitinoff trong ete khan &amp; Tính số mol cơ chất và khí CH₄):</b></p>
          <ul>
            <li>Số mol tinh thể <i>D-glucopyranose</i> khan (<code>C₆H₁₂O₆</code>, <code>M = 180.0 g/mol</code>) đem phân tích:</li>
          </ul>
          <div class="math-block">n(C₆H₁₂O₆) = ` + H.frac('1.80 g', '180.0 g/mol') + ` = 0.0100 mol</div>
          <ul>
            <li>Số mol khí metan <code>CH₄</code> thu được ở điều kiện chuẩn (<code>25 °C, 1 bar</code> với <code>V<sub>m</sub> = 24.79 L/mol</code>):</li>
          </ul>
          <div class="math-block">n(CH₄) = ` + H.frac('1.2395 L', '24.79 L/mol') + ` = 0.0500 mol</div>
          <p>✅ <b>Chốt Bước 1:</b> Từ <code>0.0100 mol</code> <i>D-glucopyranose</i> khan giải phóng chính xác <code>0.0500 mol</code> khí <code>CH₄</code>.</p>

          <p><b>Bước 2 (Thiết lập phương trình tổng quát với k nguyên tử hiđro linh động &amp; Tìm k):</b></p>
          <p>Gọi <code>k</code> là số nguyên tử hiđro linh động trong một phân tử <i>D-glucopyranose</i> (biểu diễn dưới dạng <code>C₆H<sub>12−k</sub>O<sub>6−k</sub>(OH)<sub>k</sub></code>). Với lượng dư <code>CH₃MgI</code> trong ete khan:</p>
          <div class="math-block">R(OH)<sub>k</sub> + k CH₃MgI ` + H.rxn('ete khan') + ` R(OMgI)<sub>k</sub> + k CH₄↑</div>
          <div class="math-block">k = ` + H.frac('n(CH₄)', 'n(C₆H₁₂O₆)') + ` = ` + H.frac('0.0500 mol', '0.0100 mol') + ` = 5</div>
          <p>✅ <b>Chốt Bước 2:</b> Mỗi phân tử <i>D-glucopyranose</i> vòng khan chứa chính xác <code>5</code> nguyên tử hiđro linh động.</p>

          <p><b>Bước 3 (Giải thích sự tương thích tuyệt đối với cấu trúc vòng bán axetal Haworth 6 cạnh):</b></p>
          <ul>
            <li>Trong cấu trúc vòng <i>D-glucopyranose</i>, nguyên tử oxy của <code>C₅</code> tham gia khép vòng bán axetal nội phân tử <code>C₁–O–C₅</code> (không mang nguyên tử <code>H</code>), còn lại đúng <b><code>5</code> nhóm hiđroxyl <code>–OH</code></b> gắn tại <code>C₁</code> (nhóm <code>–OH</code> anome), <code>C₂, C₃, C₄</code> và <code>C₆</code> (nhóm <code>–CH₂OH</code>).</li>
            <li>Bảy nguyên tử hiđro còn lại đều gắn trực tiếp vào cacbon lai hóa <code>sp³</code> (<code>C–H</code>, <code>pK<sub>a</sub> &gt; 40</code>) nên hoàn toàn không phản ứng với <code>CH₃MgI</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Con số <code>k = 5</code> khớp hoàn toàn với <code>5</code> nhóm <code>–OH</code> trên vòng pyranose (cũng phù hợp với phản ứng tạo pentaaxetat glucozơ khi tác dụng với <code>(CH₃CO)₂O</code> dư!).</p>

          <p><b>Bước 4 (Tại sao bắt buộc phải dùng dung môi ete TUYỆT ĐỐI KHAN &amp; Kết luận):</b></p>
          <ul>
            <li>Nếu dung môi ete hoặc tinh thể đường còn lẫn chỉ <code>0.0100 mol</code> (<code>0.18 g</code>!) vết ẩm <code>H₂O</code>, chính nước cũng phản ứng mãnh liệt theo <code>H₂O + CH₃MgI ⟶ HOMgI + CH₄↑</code> làm sai lệch hoàn toàn số đếm nhóm <code>–OH</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Số nguyên tử hiđro linh động trong một phân tử <i>D-glucopyranose</i> vòng khan là <code>5</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Phân tích Cấu trúc Lý thuyết Vòng Haworth đối chiếu Thể tích Khí):</b></p>
          <p>Ngay từ danh pháp IUPAC đề cho <i>"D-glucopyranose dạng vòng bán axetal"</i>: hậu tố <i>-pyranose</i> chỉ định vòng dị tố 6 cạnh chứa <code>5</code> nguyên tử cacbon (<code>C₁..C₅</code>) + <code>1</code> nguyên tử oxy cầu nối. Lấy tổng <code>6</code> nguyên tử oxy của <code>C₆H₁₂O₆</code> trừ đi <code>1</code> oxy cầu vòng không mang <code>H</code>, ta suy ra trực tiếp số nhóm <code>–OH</code> bằng <code>6 − 1 = 5</code>!</p>

          <p><b>Bước 2 (Kiểm nghiệm thể tích khí CH₄ lý thuyết từ k = 5):</b></p>
          <div class="math-block">V<sub>lý thuyết</sub>(CH₄) = 5 × ` + H.frac('1.80', '180.0') + ` × 24.79 = 0.0500 × 24.79 = 1.2395 L &nbsp;(khớp 100.00% số đo!)</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Mở rộng cho câu hỏi nhận biết cấu trúc đồng phân):</b></p>
          <p>Trong đề thi IChO, phép đo Zerewitinoff thường đi cặp với bài toán phân biệt đồng phân: ví dụ phân biệt <i>D-glucopyranose</i> tự do (<code>5 –OH ⟶ 5 CH₄</code>) với <i>metyl α-D-glucopyranosit</i> (nhóm <code>C₁–OH</code> đã khóa thành axetal <code>C₁–OCH₃</code> nên chỉ còn <code>4 –OH ⟶ 4 CH₄</code>)!</p>
        `,
        finalAnswerHtml: 'Một phân tử <i>D-glucopyranose</i> vòng khan chứa đúng <code>5</code> nguyên tử hiđro linh động (ứng với <code>5</code> nhóm <code>–OH</code>).',
        answerCalcHtml: '<code>n(C₆H₁₂O₆) = 1.80 ÷ 180.0 = 0.0100 mol; n(CH₄) = 1.2395 ÷ 24.79 = 0.0500 mol ⟹ k = 0.0500 ÷ 0.0100 = 5</code>.',
        answerVerifyHtml: 'Kiểm chứng cấu tạo <code>C₆H₇O(OH)₅</code>: <code>5</code> nhóm <code>–OH</code> (<code>C₁, C₂, C₃, C₄, C₆</code>) + <code>1</code> oxy cầu vòng bán axetal <code>C₁–O–C₅</code> + <code>7</code> liên kết <code>C–H</code> không linh động = <code>C₆H₁₂O₆</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy cơ kim Grignard – Zerewitinoff kinh điển trong đề VChO &amp; IMChO</div><ul><li><b>Bẫy 1 (Chia nhầm cho 22.4 L/mol của đktc cũ 0 °C, 1 atm thay vì 24.79 L/mol ở đkc 25 °C, 1 bar!):</b> Nếu lấy <code>1.2395 ÷ 22.4 = 0.0553 mol</code> sẽ ra con số lẻ <code>5.53</code> và lúng túng làm tròn sai thành <code>6</code>!</li><li><b>Bẫy 2 (Vẽ công thức mạch hở HOCH₂[CHOH]₄CHO rồi đếm chỉ có 5 –OH nhưng tưởng CH₃MgI cộng vào –CHO không sinh thêm CH₄ hoặc tưởng có 6 nhóm –OH):</b> Ở mạch hở vẫn chỉ có <code>5</code> nhóm <code>–OH</code> (tốn <code>6</code> phân tử <code>CH₃MgI</code> nhưng chỉ <code>5</code> phân tử tạo <code>CH₄↑</code> còn <code>1</code> phân tử cộng nucleophin vào <code>–CHO</code> không sinh khí!), tuy nhiên ở trạng thái tinh thể rắn glucozơ tồn tại <code>100%</code> ở dạng vòng <code>5 –OH</code> không có <code>–CHO</code> tự do!</li><li><b>Bẫy 3 (Tưởng nhầm cả 12 nguyên tử H trong C₆H₁₂O₆ đều phản ứng hoặc nhóm –CHO cũng có H linh động):</b> Nguyên tử <code>H</code> gắn vào cacbon của nhóm anđehit <code>–CH=O</code> hay mạch <code>C–H</code> hoàn toàn KHÔNG phải hiđro linh động!</li></ul>'
      },
      exam3: {
        title: 'Ozon Phân Khử Monoterpen Limonene (C₁₀H₁₆) Kết Hợp Định Lượng Tráng Bạc Bẫy HCHO (4Ag)',
        exam: 'IChO Competition, Olympic Hóa Học Nga (Vseros) & Đề HSG Quốc Gia VChO',
        twistSummary: 'Ozon phân khử cắt cả nối đôi nội vòng (mở vòng không giảm C, sinh 1 nhóm –CHO + 1 nhóm xeton) lẫn nối đôi ngoại vòng =CH₂ của limonene (sinh thêm 1 nhóm xeton + 1 phân tử HCHO tráng gương đặc biệt tạo 4Ag↓), tổng cộng 6 mol Ag trên 1 mol limonene!',
        answerUnit: 'mol',
        answerTolerance: { value: 0.60, relTol: 0.004, absTol: 0.005 },
        answerPlaceholder: 'Nhập tổng số mol bạc kim loại Ag↓ thu được (mol)...',
        acceptedAnswers: ['0.6', '0.60', '0,6', '0,60'],
        statementHtml: `
          <p>Tiến hành ozon phân khử hoàn toàn (<code>1. O₃, −78 °C; 2. (CH₃)₂S</code>) <code>0.100 mol</code> tinh dầu vỏ cam <i>(R)-limonene</i> (<i>4-isopropenyl-1-metylxiclohexen</i>, <code>C₁₀H₁₆</code>) thu được hỗn hợp sản phẩm hữu cơ gồm <code>0.100 mol</code> hợp chất mạch hở đa chức <i>3-axetyl-6-oxoheptanal</i> (<code>CH₃CO–CH₂–CH₂–CH(COCH₃)–CH₂–CHO</code>, <code>C₉H₁₄O₃</code>, phân tử mang đúng <code>1</code> nhóm anđehit <code>–CHO</code> và <code>2</code> nhóm xeton) cùng <code>0.100 mol</code> anđehit fomic <code>HCHO</code>. Cho toàn bộ hỗn hợp sản phẩm này tác dụng hoàn toàn với lượng dư thuốc thử Tollens <code>[Ag(NH₃)₂]OH</code> đun nóng nhẹ.</p>
          <p>Tính tổng số mol bạc kim loại <code>Ag↓</code> kết tủa thu được (theo đơn vị <code>mol</code>).</p>
        `,
        hints: [
          'Kiểm tra từng nhóm cacbonyl trong hỗn hợp sản phẩm sau ozon phân khử: hai nhóm xeton <code>–COCH₃</code> trong phân tử <code>C₉H₁₄O₃</code> <b>không phản ứng</b> với thuốc thử Tollens!',
          'Nhóm anđehit thông thường <code>R–CHO</code> trong <code>0.100 mol</code> <i>3-axetyl-6-oxoheptanal</i> tráng bạc theo tỉ lệ chuẩn <code>1 R–CHO ⟶ 2 Ag↓</code>.',
          'ĐẶC BIỆT CẢNH GIÁC BẪY KINH ĐIỂN: Anđehit fomic <code>HCHO</code> (<code>H–CH=O</code> có 2 nguyên tử H gắn vào C=O!) bị thuốc thử Tollens dư oxi hóa tới tận muối amoni cacbonat <code>(NH₄)₂CO₃</code> nên tráng bạc theo tỉ lệ <b><code>1 HCHO ⟶ 4 Ag↓</code></b>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Phản ứng ozon phân khử (<code>O₃</code> rồi xử lý bằng chất khử êm dịu đimetyl sunfua <code>Me₂S</code> hoặc <code>Zn/AcOH</code> để giữ nguyên nhóm anđehit không bị oxi hóa tiếp thành axit!) là "máy chụp cắt lớp cấu trúc" của các hợp chất thiên nhiên terpenoid: cứ mỗi liên kết đôi <code>C=C</code> bị cắt đôi hoàn toàn và đính hai nguyên tử oxy vào hai đầu thành hai nhóm <code>C=O</code>! Phân tử <i>(R)-limonene</i> (<code>C₁₀H₁₆</code>, độ bất bão hòa <code>Δ = 3</code> gồm <code>1</code> vòng 6 cạnh + <code>2</code> nối đôi) có hai nối đôi rất khác nhau: (1) nối đôi <b>nội vòng</b> <code>–C(CH₃)=CH–</code> khi bị cắt chỉ mở vòng ra thành mạch hở (tạo <code>1</code> đầu xeton <code>CH₃CO–</code> và <code>1</code> đầu anđehit <code>–CHO</code>); và (2) nối đôi <b>đầu mạch ngoại vòng</b> isopropenyl <code>–C(CH₃)=CH₂</code> khi bị cắt tách rời mẩu <code>(H₂C=)</code> thành anđehit fomic <b><code>HCHO</code></b>! Chính phân tử <code>HCHO</code> nhỏ bé này là "cái bẫy 4 bạc" hạ gục vô số thí sinh: sau bước oxi hóa đầu tiên biến <code>HCHO</code> thành <code>HCOONH₄ (2Ag)</code>, gốc fomiat <code>H–COO⁻</code> vẫn còn mang liên kết <code>H–C=O</code> kiểu anđehit nên bị <code>[Ag(NH₃)₂]OH</code> dư oxi hóa tiếp chặng thứ hai lên <code>(NH₄)₂CO₃</code> sinh thêm <code>2Ag</code> nữa — tổng cộng <b><code>4 mol Ag</code></b> cho mỗi mol <code>HCHO</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm toán bảo toàn cacbon của phản ứng ozon phân khử):</b> <code>0.100 mol C₁₀H₁₆</code> tạo <code>0.100 mol C₉H₁₄O₃ (9C) + 0.100 mol HCHO (1C)</code> (bảo toàn đủ <code>10C</code> và <code>16H</code>!).</li>
            <li><b>Mở khóa 2 (Phân loại hoạt tính với thuốc thử Tollens):</b> <code>2</code> nhóm xeton cho <code>0 Ag</code>; <code>1</code> nhóm <code>–CHO</code> của <code>C₉H₁₄O₃</code> cho <code>2 × 0.100 = 0.200 mol Ag</code>; và <code>0.100 mol HCHO</code> cho <code>4 × 0.100 = 0.400 mol Ag</code>.</li>
            <li><b>Mở khóa 3 (Cộng gộp kết tủa bạc toàn hệ):</b> <code>n(Ag) = 0.200 + 0.400 = 0.600 mol</code> (<code>0.6 mol</code>).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt phương trình ozon phân khử (R)-limonene &amp; Kiểm kê các nhóm chức cacbonyl):</b></p>
          <ul>
            <li>Dưới tác dụng của <code>O₃</code> theo sau bởi chất khử chọn lọc <code>(CH₃)₂S</code> (chuyển thành <code>(CH₃)₂SO</code> DMSO), cả hai liên kết đôi <code>C=C</code> trong <code>0.100 mol</code> <i>(R)-limonene</i> bị cắt đứt hoàn toàn mà các nhóm anđehit sinh ra không bị oxi hóa thành axit:</li>
          </ul>
          <div class="math-block">C₁₀H₁₆ (0.100 mol) ` + H.rxn('1. O₃ ; 2. (CH₃)₂S') + ` C₉H₁₄O₃ (0.100 mol) + HCHO (0.100 mol)</div>
          <ul>
            <li>Phân tử <i>3-axetyl-6-oxoheptanal</i> (<code>C₉H₁₄O₃</code>) có <code>2</code> nhóm xeton <code>CH₃CO–</code> (trơ với thuốc thử Tollens) và đúng <code>1</code> nhóm anđehit đơn chức <code>–CHO</code>; sản phẩm thứ hai là anđehit fomic <code>HCHO</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Hỗn hợp đem tráng bạc chứa <code>0.100 mol</code> anđehit đơn chức <code>R–CHO</code> và <code>0.100 mol</code> <code>HCHO</code>.</p>

          <p><b>Bước 2 (Viết hai phương trình tráng bạc định lượng với lượng dư thuốc thử Tollens):</b></p>
          <p>Khi đun nóng nhẹ với lượng dư <code>[Ag(NH₃)₂]OH</code>, nhóm <code>–CHO</code> của <code>C₉H₁₄O₃</code> (ký hiệu <code>R–CHO</code>) nhường <code>2e⁻</code> tạo muối amoni cacboxylat, trong khi <code>HCHO</code> nhường tới <code>4e⁻</code> (số oxi hóa của <code>C</code> tăng từ <code>0</code> lên <code>+4</code> trong <code>(NH₄)₂CO₃</code>):</p>
          <div class="math-block">(1) &nbsp; R–CHO + 2[Ag(NH₃)₂]OH ` + H.rxn('t°') + ` R–COONH₄ + 2Ag↓ + 3NH₃ + H₂O &nbsp;&nbsp;(0.100 mol ⟶ 0.200 mol Ag)</div>
          <div class="math-block">(2) &nbsp; HCHO + 4[Ag(NH₃)₂]OH ` + H.rxn('t°') + ` (NH₄)₂CO₃ + 4Ag↓ + 6NH₃ + 2H₂O &nbsp;&nbsp;(0.100 mol ⟶ 0.400 mol Ag)</div>
          <p>✅ <b>Chốt Bước 2:</b> Hai nguồn khử đóng góp lần lượt <code>0.200 mol Ag</code> và <code>0.400 mol Ag</code>.</p>

          <p><b>Bước 3 (Cộng tổng số mol bạc kim loại Ag↓ thu được):</b></p>
          <div class="math-block">n(Ag) = 2 · n(C₉H₁₄O₃) + 4 · n(HCHO) = 2 × 0.100 + 4 × 0.100 = 0.200 + 0.400 = 0.600 mol = 0.6 mol</div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng số mol bạc kết tủa thu được bằng <code>0.60 mol</code> (<code>0.6 mol</code>, tương ứng <code>64.8 g Ag</code>).</p>

          <p><b>Bước 4 (Kiểm chứng bằng Định luật Bảo toàn Electron trên từng đầu nối đôi bị cắt &amp; Kết luận):</b></p>
          <ul>
            <li>Nhìn trực tiếp lên khung <i>limonene</i>: đầu <code>(–CH=)</code> nội vòng sinh <code>R–CHO</code> nhường <code>2e⁻</code>; đầu <code>(H₂C=)</code> ngoại vòng sinh <code>HCHO</code> nhường <code>4e⁻</code>; hai đầu <code>(–C(CH₃)=)</code> bậc ba sinh xeton nhường <code>0e⁻</code>. Tổng số mol electron nhường cho <code>Ag⁺ + 1e⁻ ⟶ Ag↓</code> là <code>(2 + 4) × 0.100 = 0.600 mol</code> khớp <code>100%</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Tổng số mol bạc kim loại <code>Ag↓</code> thu được là <code>0.6 mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Quy tắc Bảo toàn Electron Trực tiếp từ Bậc của Cacbon Olefin trước khi Ozon phân!):</b></p>
          <p>Một quy tắc giải siêu tốc dành riêng cho đề thi Olympic Hữu cơ khi ghép nối <i>"Ozon phân khử polien + Tráng bạc Tollens dư"</i> mà không cần viết công thức sản phẩm trung gian: nhìn vào mọi đầu cacbon mang nối đôi <code>C=C</code> của hiđrocacbon ban đầu:</p>
          <ul>
            <li>Mỗi đầu nhị thế <b><code>(R₁R₂C=)</code></b> (không mang <code>H</code>) ⟶ biến thành xeton ⟶ cho <b><code>0 Ag</code></b>.</li>
            <li>Mỗi đầu đơn thế <b><code>(RCH=)</code></b> (mang <code>1 H</code>) ⟶ biến thành <code>R–CHO</code> ⟶ cho <b><code>2 Ag</code></b>.</li>
            <li>Mỗi đầu metylen cuối mạch <b><code>(H₂C=)</code></b> (mang <code>2 H</code>) ⟶ biến thành <code>HCHO</code> ⟶ cho <b><code>4 Ag</code></b>!</li>
          </ul>

          <p><b>Bước 2 (Đếm nguyên tử H gắn trực tiếp trên các cacbon sp² của Limonene nhân hệ số 2Ag):</b></p>
          <p>Trong phân tử <i>limonene</i> có <code>1</code> đầu <code>(–CH=)</code> nội vòng (<code>1 H</code>) và <code>1</code> đầu <code>(H₂C=)</code> ngoại vòng (<code>2 H</code>), tổng cộng có đúng <b><code>3</code> nguyên tử <code>H</code> vinylic</b>; mỗi nguyên tử <code>H</code> vinylic sau ozon phân khử sẽ trở thành một liên kết <code>H–C=O</code> nhường đúng <code>2e⁻</code> (sinh <code>2 Ag</code>)!</p>
          <div class="math-block">n(Ag) = 2 × (Số nguyên tử H vinylic) × n(limonene) = 2 × (1 + 2) × 0.100 = 0.60 mol</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Sức mạnh vạn năng của định lý "2Ag trên mỗi H vinylic"):</b></p>
          <p>Định lý <code>n(Ag) = 2 · ∑(#H<sub>vinylic</sub>) · n<sub>anken</sub></code> đúng cho MỌI anken, xicloanken và terpenoid không liên hợp dị tố (trừ etilen <code>CH₂=CH₂</code> sinh <code>2 HCHO</code> cũng có <code>4 H<sub>vinylic</sub> × 2 = 8 Ag</code> đúng tuyệt đối!), giúp kiểm tra đáp số trong 3 giây!</p>
        `,
        finalAnswerHtml: 'Tổng số mol bạc kim loại <code>Ag↓</code> thu được sau phản ứng với thuốc thử Tollens dư là <code>0.6 mol</code> (<code>0.60 mol</code>).',
        answerCalcHtml: '<code>n(Ag) = 2 × n(C₉H₁₄O₃) + 4 × n(HCHO) = 2 × 0.100 + 4 × 0.100 = 0.200 + 0.400 = 0.60 mol</code>.',
        answerVerifyHtml: 'Kiểm chứng định lý H vinylic: <i>limonene</i> có <code>1</code> đầu <code>(–CH=)</code> + <code>1</code> đầu <code>(H₂C=)</code> = <code>3 H</code> vinylic <code>⟹ n(Ag) = 2 × 3 × 0.100 = 0.60 mol</code> khớp 100%.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy sát thủ của bài toán Ozon phân Terpen – Tráng bạc Tollens</div><ul><li><b>Bẫy 1 (Quên hệ số 4Ag đặc biệt của HCHO — chỉ nhân 2Ag như anđehit thường!):</b> Tính nhầm <code>0.100 × 2 + 0.100 × 2 = 0.40 mol Ag</code>! Luôn nhớ <code>HCHO</code> có 2 liên kết <code>H–C(=O)</code> nên với Tollens dư luôn cho <code>4Ag</code>!</li><li><b>Bẫy 2 (Bỏ sót hẳn mẩu HCHO tách ra từ nhánh isopropenyl =CH₂ ngoại vòng!):</b> Chỉ nhìn vào phân tử mạch chính <code>C₉H₁₄O₃</code> có 1 nhóm <code>–CHO</code> mà quên mất mảnh <code>1C</code> thứ hai là <code>HCHO</code>, dẫn tới đáp số sai chỉ còn <code>0.20 mol Ag</code>!</li><li><b>Bẫy 3 (Tưởng nhầm 2 nhóm xeton CH₃CO– trong sản phẩm cũng tráng bạc hoặc nhầm ozon phân khử với ozon phân oxi hóa!):</b> Xeton không tráng bạc (<code>0 Ag</code>); và nếu đề dùng tác nhân hậu xử lý oxi hóa <code>H₂O₂</code> thay vì <code>(CH₃)₂S</code> thì <code>R–CHO</code> biến thành <code>R–COOH</code> và <code>HCHO</code> biến thành <code>HCOOH / CO₂</code> làm thay đổi hoàn toàn bài toán!</li></ul>'
      },
      exam4: {
        title: 'Chọn Lọc Dịch Chuyển Trong Oxi Hóa Baeyer–Villiger 2-Metylxiclohexanon & Thủy Phân Mở Vòng Lacton',
        exam: 'IChO Competition, UKChO Round 2 & Đề Chọn Đội Tuyển Quốc Tế TST — Cơ Chế Hữu Cơ Chuyên Sâu',
        twistSummary: 'Trong trung gian Criegee của phản ứng Baeyer–Villiger với m-CPBA, gốc ankyl bậc hai –CH(CH₃)– giàu mật độ electron hơn nên ưu tiên dịch chuyển sang oxy hơn gốc –CH₂– (90% : 10%), chèn –O– mở rộng vòng 6 thành ε-lacton vòng 7 rồi xà phòng hóa ra muối natri 6-hiđroxiheptanoat!',
        answerUnit: 'g',
        answerTolerance: { value: 22.68, relTol: 0.004, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng muối natri 6-hiđroxiheptanoat (g)...',
        acceptedAnswers: ['22.68', '22,68'],
        statementHtml: `
          <p>Oxi hóa hoàn toàn <code>0.150 mol</code> <i>2-metylxiclohexanon</i> (<code>C₇H₁₂O</code>) bằng axit <i>meta</i>-cloperoxybenzoic (<code>m-CPBA</code>) theo phản ứng Baeyer–Villiger thu được hỗn hợp hai este nội phân tử (lacton vòng 7 cạnh đồng phân, <code>C₇H₁₂O₂</code>), trong đó sản phẩm chính (hình thành do cacbon bậc hai <code>–CH(CH₃)–</code> có khả năng dịch chuyển cao hơn cacbon bậc một/metylen <code>–CH₂–</code>) chiếm <code>90.0%</code> tổng số mol hỗn hợp lacton. Thủy phân hoàn toàn hỗn hợp hai lacton này bằng dung dịch <code>NaOH</code> dư rồi kết tinh tách riêng muối khan của <b>sản phẩm chính</b> là <i>natri 6-hiđroxiheptanoat</i> (<code>CH₃–CH(OH)–(CH₂)₄–COONa</code>, công thức phân tử <code>C₇H₁₃O₃Na</code>, <code>M = 168.0 g/mol</code>).</p>
          <p>Tính khối lượng muối <i>natri 6-hiđroxiheptanoat</i> thu được (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Kiểm tra trật tự ưu tiên dịch chuyển (<i>migratory aptitude</i>) trong chuyển vị Baeyer–Villiger: <code>ankyl bậc 3 &gt; ankyl bậc 2 &gt; phenyl &gt; ankyl bậc 1 &gt; metyl</code> ⇒ oxy được chèn vào giữa nhóm <code>C=O</code> và cacbon bậc hai <code>C₂–CH(CH₃)</code> tạo sản phẩm chính <i>6-metyloxepan-2-on</i> chiếm <code>90.0%</code>!',
          'Khi thủy phân mở vòng lacton chính bằng <code>NaOH</code> dư, liên kết este nội vòng <code>–CO–O–CH(CH₃)–</code> đứt ra tạo muối <i>natri 6-hiđroxiheptanoat</i> theo đúng tỉ lệ mol <code>1 : 1</code>!',
          'Tính số mol muối của sản phẩm chính <code>n = 0.150 × 0.900 = 0.135 mol</code> rồi nhân với khối lượng mol <code>M = 168.0 g/mol</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Phản ứng oxi hóa Baeyer–Villiger (Adolf von Baeyer &amp; Victor Villiger, 1899) là con đường thanh lịch bậc nhất để biến xeton vòng <code>n</code> cạnh thành lacton vòng <code>(n + 1)</code> cạnh! Cơ chế diễn ra qua 2 giai đoạn: đầu tiên peroxyaxit <code>m-CPBA</code> cộng nucleophin vào nhóm <code>C=O</code> tạo <b>trung gian tứ diện Criegee</b>; tiếp theo là bước quyết định tốc độ và chọn lọc vùng — một trong hai gốc cacbon gắn với <code>C=O</code> mang theo cặp electron liên kết <code>σ</code> dịch chuyển sang nguyên tử oxy của cầu <code>–O–O–</code> đồng thời đẩy anion <i>m</i>-clobenzoat ra ngoài (cấu dạng <i>antiperiplanar</i> và <b>bảo toàn cấu hình tuyệt đối</b> tại tâm bất đối dịch chuyển!). Vì trạng thái chuyển tiếp của bước dịch chuyển tích điện dương một phần (<code>δ+</code>) trên gốc đang di cư, nhóm nào <b>giải tỏa điện tích dương tốt hơn</b> sẽ di cư nhanh hơn: gốc bậc hai <code>–CH(CH₃)–</code> thắng áp đảo gốc metylen <code>–CH₂–</code> (<code>90.0% : 10.0%</code>), chèn nguyên tử oxy vào sát nhánh metyl để khi cắt vòng bằng <code>NaOH</code> nhóm <code>–OH</code> nằm ở vị trí số 6 (<i>natri 6-hiđroxiheptanoat</i>), còn <code>10.0%</code> sản phẩm phụ chèn oxy sang phía bên kia cho đồng phân <i>natri 6-hiđroxi-2-metylhexanoat</i>!</p>
          <ol>
            <li><b>Mở khóa 1 (Định vị sản phẩm chính 90.0% theo quy tắc khả năng dịch chuyển bậc 2 &gt; bậc 1):</b> Từ <code>0.150 mol</code> <i>2-metylxiclohexanon</i> tạo <code>0.150 × 0.900 = 0.135 mol</code> lacton chính <i>6-metyloxepan-2-on</i> (và <code>0.015 mol</code> lacton phụ <i>3-metyloxepan-2-on</i>).</li>
            <li><b>Mở khóa 2 (Bảo toàn số mol qua bước xà phòng hóa mở vòng lacton 1 : 1):</b> <code>0.135 mol</code> lacton chính + <code>NaOH</code> ⟶ <code>0.135 mol</code> <i>natri 6-hiđroxiheptanoat</i> (<code>C₇H₁₃O₃Na</code>, <code>M = 168.0 g/mol</code>, chú ý nhóm <code>–OH</code> ancol không tác dụng với <code>NaOH</code>!).</li>
            <li><b>Mở khóa 3 (Tính khối lượng muối khan thu được):</b> <code>m = 0.135 × 168.0 = 22.68 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt cơ chế chọn lọc vùng Baeyer–Villiger của 2-metylxiclohexanon với m-CPBA):</b></p>
          <ul>
            <li>Số mol chất đầu <i>2-metylxiclohexanon</i> (<code>C₇H₁₂O</code>): <code>n₀ = 0.150 mol</code>. Hai cacbon kề nhóm <code>C₁=O</code> không tương đương gồm: <code>C₂</code> là cacbon bậc hai <code>–CH(CH₃)–</code> và <code>C₆</code> là nhóm metylen <code>–CH₂–</code>.</li>
            <li>Theo quy tắc năng lực dịch chuyển trong trung gian Criegee (<code>bậc 3 &gt; bậc 2 &gt; bậc 1</code>), gốc bậc hai <code>–CH(CH₃)–</code> ưu tiên dịch chuyển sang oxy, chèn <code>–O–</code> vào liên kết <code>C₁–C₂</code> tạo <b>lacton chính</b> <i>6-metyloxepan-2-on</i> chiếm <code>90.0%</code> (<code>10.0%</code> còn lại chèn vào <code>C₁–C₆</code> tạo lacton phụ <i>3-metyloxepan-2-on</i>):</li>
          </ul>
          <div class="math-block">n<sub>lacton chính</sub> = 0.150 × ` + H.frac('90.0', '100') + ` = 0.135 mol &nbsp;(kèm 0.015 mol lacton phụ)</div>
          <p>✅ <b>Chốt Bước 1:</b> Phản ứng oxi hóa Baeyer–Villiger hoàn toàn sinh ra đúng <code>0.135 mol</code> lacton chính <i>6-metyloxepan-2-on</i>.</p>

          <p><b>Bước 2 (Viết phương trình thủy phân mở vòng ε-lacton trong NaOH dư):</b></p>
          <p>Lacton là một este vòng nội phân tử nên khi đun với dung dịch <code>NaOH</code> dư, liên kết axyl – oxy bị cắt hoàn toàn theo tỉ lệ <code>1 : 1</code> tạo muối cacboxylat mang nhóm <code>–OH</code> ancol ở đầu mạch kia (nhóm <code>–OH</code> ancol bậc hai không phản ứng với <code>NaOH</code>):</p>
          <div class="math-block">C₇H₁₂O₂ (6-metyloxepan-2-on) + NaOH ` + H.rxn('t°') + ` CH₃–CH(OH)–(CH₂)₄–COONa &nbsp;(C₇H₁₃O₃Na)</div>
          <div class="math-block">n(C₇H₁₃O₃Na) = n<sub>lacton chính</sub> = 0.135 mol</div>
          <p>✅ <b>Chốt Bước 2:</b> Số mol muối <i>natri 6-hiđroxiheptanoat</i> thu được bằng <code>0.135 mol</code>.</p>

          <p><b>Bước 3 (Kiểm tra khối lượng mol M = 168.0 g/mol &amp; Tính khối lượng muối sản phẩm chính):</b></p>
          <p>Kiểm tra phân tử khối <code>C₇H₁₃O₃Na</code>: <code>7 × 12.0 + 13 × 1.0 + 3 × 16.0 + 23.0 = 84.0 + 13.0 + 48.0 + 23.0 = 168.0 g/mol</code>:</p>
          <div class="math-block">m(natri 6-hiđroxiheptanoat) = 0.135 mol × 168.0 g/mol = 22.68 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng muối <i>natri 6-hiđroxiheptanoat</i> tách riêng được là <code>22.68 g</code>.</p>

          <p><b>Bước 4 (Kiểm chứng tổng cân bằng khối lượng cả hai muối đồng phân &amp; Kết luận):</b></p>
          <ul>
            <li>Tổng khối lượng hai muối đồng phân (chính + phụ, cùng có <code>M = 168.0 g/mol</code>) nếu không tách riêng là <code>0.150 × 168.0 = 25.20 g</code>; sản phẩm chính chiếm đúng <code>90.0% × 25.20 g = 22.68 g</code> (còn <code>2.52 g</code> là đồng phân phụ <i>natri 6-hiđroxi-2-metylhexanoat</i>)!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Khối lượng muối <i>natri 6-hiđroxiheptanoat</i> thu được bằng <code>22.68 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Tăng giảm Phân tử khối Chuỗi Chuyển hóa Cộng Gộp Trực tiếp):</b></p>
          <p>Theo dõi sự biến đổi công thức phân tử của khung 7 cacbon đi thẳng từ chất đầu đến muối cuối mà không cần viết công thức trung gian lacton: từ <i>2-metylxiclohexanon</i> (<code>C₇H₁₂O</code>, <code>M₀ = 112.0 g/mol</code>), bước 1 (<code>m-CPBA</code>) cộng thêm đúng <code>1</code> nguyên tử <code>O (+16.0)</code> tạo <code>C₇H₁₂O₂ (128.0)</code>; bước 2 (<code>+NaOH</code> mở vòng không tách nước!) cộng nguyên vẹn phân tử <code>NaOH (+40.0)</code> tạo thẳng <code>C₇H₁₃O₃Na</code> (<code>M = 112.0 + 16.0 + 40.0 = 168.0 g/mol</code>)!</p>

          <p><b>Bước 2 (Nhân hiệu suất chọn lọc vùng 90.0% trong 1 dòng duy nhất):</b></p>
          <div class="math-block">m<sub>chính</sub> = n₀ × η<sub>chọn lọc</sub> × (M<sub>xeton</sub> + 16.0 + 40.0) = 0.150 × 0.900 × 168.0 = 22.68 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Dấu hiệu bảo toàn cấu hình lập thể trong đề IChO):</b></p>
          <p>Cách 2 cho thấy một đặc điểm vàng của phản ứng thủy phân <b>lacton</b> bằng <code>NaOH</code>: khác với este mạch hở (tách ra rượu riêng + muối riêng), khi xà phòng hóa este vòng <b>lacton</b> thì cả phần rượu lẫn phần muối vẫn nằm chung trên một phân tử duy nhất nên <code>M<sub>muối</sub> = M<sub>lacton</sub> + 40.0</code>! Ngoài ra nếu đi từ <i>(2R)-2-metylxiclohexanon</i> quang hoạt, tâm bất đối <code>C₂</code> di cư với sự <b>bảo toàn nguyên vẹn cấu hình <code>(6R)</code></b>!</p>
        `,
        finalAnswerHtml: 'Khối lượng muối khan của sản phẩm chính <i>natri 6-hiđroxiheptanoat</i> thu được là <code>22.68 g</code>.',
        answerCalcHtml: '<code>n<sub>chính</sub> = 0.150 × 90.0% = 0.135 mol ⟹ m(C₇H₁₃O₃Na) = 0.135 × 168.0 = 22.68 g</code>.',
        answerVerifyHtml: 'Kiểm chứng tăng giảm khối lượng mol: <code>M(C₇H₁₂O) + M(O) + M(NaOH) = 112.0 + 16.0 + 40.0 = 168.0 g/mol</code>; <code>0.150 × 168.0 × 0.900 = 22.68 g</code> khớp 100%.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy cơ chế Baeyer–Villiger &amp; Thủy phân Lacton trong đề thi Quốc gia – Quốc tế</div><ul><li><b>Bẫy 1 (Quên nhân độ chọn lọc vùng 90.0% — tính luôn cả đồng phân phụ vào khối lượng!):</b> Lấy toàn bộ <code>0.150 × 168.0 = 25.20 g</code> trong khi hai lacton thủy phân ra hai muối đồng phân cấu tạo hoàn toàn khác nhau và đề chỉ hỏi riêng muối của sản phẩm chính!</li><li><b>Bẫy 2 (Tưởng nhóm –OH ancol sinh ra cũng phản ứng với NaOH tạo muối đinatri –ONa M = 190!):</b> Nhóm <code>–OH</code> trong <i>6-hiđroxiheptanoat</i> là ancol bậc hai thông thường (không phải phenol!) nên hoàn toàn không tác dụng với dung dịch <code>NaOH</code> (nếu nhân nhầm <code>M = 190.0</code> sẽ ra sai <code>25.65 g</code>!).</li><li><b>Bẫy 3 (Trừ nhầm 18 g/mol của H₂O khi cộng NaOH vào lacton giống như phản ứng trung hòa axit!):</b> Mở vòng lacton là phản ứng cộng mở vòng <code>C₇H₁₂O₂ + NaOH ⟶ C₇H₁₃O₃Na</code> (không hề sinh thêm phân tử <code>H₂O</code> tự do nào!).</li></ul>'
      }
    }
  ]);

  /* ========================================================================
     BÁCH KHOA CÔNG THỨC & ĐỊNH LUẬT HÓA HỌC CẤP ĐỘ 4 — MỞ RỘNG (410, 411, 412)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_4 = Object.assign(window.ENCYCLOPEDIA_LEVEL_4 || {}, {
    410: {
      name: 'Giản Đồ Frost – Ebsworth (N·E°), Mặt Phẳng Thế – pH Pourbaix & Nhiệt Động Học Pin Nhiên Liệu',
      formulaHtml:
        '<div class="math-block">y(N) = N·E°(N/0) = ' + H.frac('ΔG°(0 → N)', 'F') + ' &nbsp;;&nbsp; (' + H.frac('∂E', '∂pH') + ')<sub>T</sub> = −' + H.frac('m', 'n') + ' × 0.0592 V &nbsp;;&nbsp; Δ<sub>r</sub>H° = −nF[E° − T(' + H.frac('∂E°', '∂T') + ')<sub>P</sub>] &nbsp;;&nbsp; η<sub>max</sub> = ' + H.frac('|Δ<sub>r</sub>G°|', '|Δ<sub>r</sub>H°|') + '</div>',
      symbolsHtml:
        '<code>N</code>: số oxi hóa của nguyên tố; <code>N·E°</code> (<code>V</code>): volt-đương lượng trên giản đồ Frost (đơn chất <code>N = 0</code> có <code>N·E° = 0</code>); <code>m, n</code>: số proton <code>H⁺</code> và số electron <code>e⁻</code> trong bán phản ứng khử; <code>(∂E°/∂T)<sub>P</sub></code> (<code>V/K</code>): hệ số nhiệt độ của sức điện động chuẩn (<code>Δ<sub>r</sub>S° = +nF(∂E°/∂T)<sub>P</sub></code>); <code>η<sub>max</sub></code>: hiệu suất nhiệt động cực đại lý thuyết của pin nhiên liệu.',
      operationHtml:
        'Giản đồ Frost biến đổi các thế khử không cộng tính thành hàm trạng thái cộng tính <code>N·E°</code>: cực tiểu toàn cục là trạng thái oxi hóa bền nhất, độ dốc đoạn nối hai điểm bất kỳ bằng thế khử chuẩn <code>E°(N₂/N₁)</code>, đỉnh lồi phía trên dây cung tự phân hủy dị ly, còn đỉnh lõm phía dưới dây cung hình thành từ phản ứng hợp ly. Khi mở rộng sang trục <code>pH</code> trên giản đồ Pourbaix, mọi cặp oxi hóa – khử kèm trao đổi proton dịch chuyển tuyến tính với độ dốc <code>−0.0592(m/n) V/pH</code>. Trong nhiệt động học pin thuận nghịch, phương trình Gibbs–Helmholtz cho phép trích xuất cả <code>Δ<sub>r</sub>G°, Δ<sub>r</sub>S°</code> và <code>Δ<sub>r</sub>H°</code> hoàn toàn từ phép đo điện thế, đồng thời giải thích vì sao pin nhiên liệu chuyển hóa trực tiếp <code>|Δ<sub>r</sub>G°|</code> vượt xa giới hạn máy nhiệt Carnot.',
      applicationsHtml:
        'Dự đoán độ bền oxi hóa – khử của kim loại chuyển tiếp đa hóa trị (<code>Mn, Cr, V, Cl</code>), thiết kế cửa sổ bảo vệ catot chống ăn mòn và thủy luyện khoáng sản trên giản đồ Pourbaix, chuẩn hóa điện áp bằng pin chuẩn Weston và tối ưu hóa tổ hợp pin nhiên liệu <code>H₂ – O₂</code> PEMFC / SOFC.',
      examFormulas: {
        1: '<b>Bài 1 (Giản đồ Frost):</b> Cộng dồn từng bước nhảy <code>y(N<sub>k</sub>) = y(N<sub>k−1</sub>) + (N<sub>k</sub> − N<sub>k−1</sub>) · E°(N<sub>k</sub>/N<sub>k−1</sub>)</code> từ mốc đơn chất <code>y(0) = 0</code>.',
        2: '<b>Bài 2 (Đường biên Pourbaix):</b> Bán phản ứng <code>Ox + mH⁺ + ne⁻ ⇌ Red</code> (rắn có <code>a = 1</code>) cho <code>E = E° + (0.0592/n) log₁₀[Ox] − (m/n) × 0.0592 · pH</code>.',
        3: '<b>Bài 3 (Gibbs–Helmholtz điện hóa):</b> <code>Δ<sub>r</sub>G° = −nFE°</code> và <code>Δ<sub>r</sub>S° = +nF(∂E°/∂T)<sub>P</sub></code> (nhớ dấu cộng!) <code>⟹ Δ<sub>r</sub>H° = Δ<sub>r</sub>G° + TΔ<sub>r</sub>S°</code>.',
        4: '<b>Bài 4 (Hiệu suất pin nhiên liệu):</b> Pin nhiên liệu hoạt động đẳng nhiệt có <code>η<sub>max</sub> = (|Δ<sub>r</sub>G°| ÷ |Δ<sub>r</sub>H°|) × 100% = (E° ÷ E<sub>tn</sub>) × 100%</code>.'
      }
    },

    411: {
      name: 'Chuẩn Độ Tạo Phức Complexon EDTA (Hằng Số Bền Điều Kiện K′, Che – Giải Che) & Sắc Ký Trao Đổi Ion',
      formulaHtml:
        '<div class="math-block">K′<sub>MY</sub> = K<sub>MY</sub> · ' + H.frac('α<sub>Y⁴⁻</sub>', 'α<sub>M</sub>') + ' &nbsp;;&nbsp; log₁₀ K′<sub>MY</sub> = log₁₀ K<sub>MY</sub> + log₁₀ α<sub>Y⁴⁻</sub> − log₁₀ α<sub>M</sub> &nbsp;;&nbsp; n(H⁺)<sub>cột</sub> = ∑(z<sub>i</sub> · n<sub>M<sub>i</sub><sup>z+</sup></sub>)</div>',
      symbolsHtml:
        '<code>K<sub>MY</sub></code>: hằng số bền nhiệt động của phức chelat <code>1 : 1</code> giữa <code>M<sup>n+</sup></code> và <code>Y⁴⁻</code>; <code>α<sub>Y⁴⁻</sub> = [Y⁴⁻] ÷ C′<sub>Y</sub> = 1 ÷ α<sub>Y(H)</sub></code>: phân số nồng độ dạng <code>Y⁴⁻</code> theo <code>pH</code>; <code>α<sub>M</sub> ≥ 1</code>: hệ số phản ứng tạo phức phụ Ringbom của ion kim loại; <code>z<sub>i</sub></code>: điện tích của cation trao đổi trên nhựa <code>R–SO₃H</code>.',
      operationHtml:
        'Phối tử sáu càng EDTA luôn tạo phức nội phân tử tỉ lệ mol <code>1 : 1</code> với mọi cation kim loại đa hóa trị, nhưng hằng số bền hiệu dụng <code>K′<sub>MY</sub></code> bị chi phối chặt chẽ bởi <code>pH</code> thông qua sự cạnh tranh proton hóa <code>Y⁴⁻</code> (tiêu chuẩn chuẩn độ định lượng đòi hỏi <code>log₁₀ K′ ≥ 8.0</code> tại nồng độ <code>~0.01 M</code>). Để phân giải hỗn hợp nhiều cation mà không cần tách vật lý, hóa phân tích kết hợp ba chiến lược: (1) điều khiển <code>pH</code> và che kết tủa (như kết tủa <code>Mg(OH)₂</code> ở <code>pH = 12.5</code> để chuẩn độ riêng <code>Ca²⁺</code>); (2) che phức chọn lọc bằng <code>KCN</code> và giải che chọn lọc bằng anđehit <code>HCHO</code> (tạo xianohiđrin phá riêng <code>[Zn(CN)₄]²⁻</code> mà giữ nguyên <code>[Ni(CN)₄]²⁻</code>); và (3) sắc ký trao đổi cation axit mạnh <code>R–SO₃H</code> chuyển hóa toàn bộ tổng đương lượng điện tích dương thành axit <code>H⁺</code> tự do.',
      applicationsHtml:
        'Kiểm nghiệm độ cứng canxi – magie của nước khoáng và nước lò hơi theo chuẩn ISO, phân tích nhanh hợp kim đồng – kẽm – niken – magie trong luyện kim, khử khoáng sản xuất nước siêu tinh khiết <code>18.2 MΩ·cm</code> bằng cột nhựa trao đổi ion hỗn hợp và giải độc kim loại nặng (<code>Pb²⁺, Hg²⁺</code>) bằng dược phẩm chelat hóa.',
      examFormulas: {
        1: '<b>Bài 1 (Hằng số bền điều kiện):</b> Khi kim loại không có phức phụ (<code>α<sub>M</sub> = 1</code>), <code>log₁₀ K′<sub>MY</sub> = log₁₀ K<sub>MY</sub> + log₁₀ α<sub>Y⁴⁻</sub> ≤ log₁₀ K<sub>MY</sub></code>.',
        2: '<b>Bài 2 (Độ cứng kép pH 10 &amp; 12.5):</b> <code>V₁ (pH 10)</code> đo <code>Ca²⁺ + Mg²⁺</code>; <code>V₂ (pH 12.5)</code> đo riêng <code>Ca²⁺</code> <code>⟹ γ(Mg²⁺, mg/L) = (V₁ − V₂) · C<sub>EDTA</sub> · 24.0 × 1000 ÷ V<sub>mẫu</sub></code>.',
        3: '<b>Bài 3 (Cột cationit R–SO₃H):</b> Bảo toàn đương lượng điện tích trao đổi <code>n(NaOH) = n(H⁺) = 1 · n(Na⁺) + 2 · n(Ca²⁺)</code>, chia cho đúng <code>V<sub>mẫu</sub></code> ban đầu.',
        4: '<b>Bài 4 (Che KCN &amp; Giải che HCHO):</b> <code>V₁</code> đo <code>Ni + Zn + Mg</code>; <code>V₂ (+KCN)</code> đo <code>Mg</code>; <code>V₃ (+HCHO tiếp)</code> đo <code>Zn</code> <code>⟹ V(Ni²⁺) = V₁ − V₂ − V₃</code>.'
      }
    },

    412: {
      name: 'Điểm Đẳng Điện pI Đa Nhóm Chức, Phép Đo Khí Cơ Kim Zerewitinoff, Ozon Phân Khử & Chuyển Vị Baeyer–Villiger',
      formulaHtml:
        '<div class="math-block">pI = ' + H.frac('pK<sub>a,trái(0)</sub> + pK<sub>a,phải(0)</sub>', '2') + ' &nbsp;;&nbsp; R(OH)<sub>k</sub> + k CH₃MgI ' + H.rxn('ete khan') + ' R(OMgI)<sub>k</sub> + k CH₄↑ &nbsp;;&nbsp; R₁–CO–R₂ ' + H.rxn('m-CPBA') + ' R₁–CO–O–R₂</div>',
      symbolsHtml:
        '<code>pK<sub>a,trái(0)</sub>, pK<sub>a,phải(0)</sub></code>: hai hằng số phân li kẹp sát hai bên tiểu phân lưỡng cực có tổng điện tích <code>q = 0</code>; <code>k = n(CH₄) ÷ n<sub>chất</sub></code>: số nguyên tử hiđro linh động (<code>–OH, –NH, –SH, –COOH, –C≡CH</code>); <code>V<sub>m</sub> = 24.79 L/mol</code> (đkc <code>25 °C, 1 bar</code>); <code>R₂</code>: gốc có khả năng dịch chuyển cao hơn trong trung gian Criegee.',
      operationHtml:
        'Đối với amino axit mang mạch nhánh ion hóa được, việc xác định <code>pI</code> bắt buộc bắt đầu từ dạng proton hóa tối đa để lập dãy giảm điện tích từng đơn vị (<code>+2 → +1 → 0 → −1</code> với amino axit kiềm như <code>Lys</code>, hoặc <code>+1 → 0 → −1 → −2</code> với amino axit axit như <code>Glu</code>) rồi lấy trung bình cộng hai <code>pK<sub>a</sub></code> bao quanh dạng <code>q = 0</code>. Trong xác định cấu trúc hữu cơ định lượng: phép đo Zerewitinoff dùng siêu bazơ cơ kim <code>CH₃MgI</code> đếm chính xác số nhóm chứa <code>H</code> linh động qua thể tích khí <code>CH₄</code>; ozon phân khử (<code>O₃ / Me₂S</code>) cắt chọn lọc nối đôi <code>C=C</code> thành anđehit/xeton (với đầu <code>(H₂C=)</code> luôn sinh <code>HCHO</code> tráng gương cho <code>4Ag</code>); còn oxi hóa Baeyer–Villiger bằng peroxyaxit <code>m-CPBA</code> chèn nguyên tử oxy vào phía gốc cacbon giải tỏa điện tích dương tốt hơn (<code>3° &gt; 2° &gt; Ar &gt; 1° &gt; Me</code>) với sự bảo toàn cấu hình lập thể.',
      applicationsHtml:
        'Tách phân giải hỗn hợp protein – peptit bằng hội tụ đẳng điện 2 chiều (2D-IEF), kiểm định nhóm hiđroxyl tự do của dẫn xuất đường và polime dược dụng, xác định cấu trúc terpenoid tinh dầu thiên nhiên và tổng hợp bất đối xứng các vòng lacton kháng sinh macrolit / monome polime phân hủy sinh học polycaprolacton.',
      examFormulas: {
        1: '<b>Bài 1 (Điểm đẳng điện pI):</b> Với amino axit kiềm (<code>Lys, Arg, His</code>, đầu dãy <code>+2</code>): <code>pI = ½(pK<sub>a2</sub> + pK<sub>a3</sub>)</code>; với amino axit axit (<code>Asp, Glu</code>, đầu dãy <code>+1</code>): <code>pI = ½(pK<sub>a1</sub> + pK<sub>a2</sub>)</code>.',
        2: '<b>Bài 2 (Đo khí Zerewitinoff):</b> Mọi nhóm <code>–OH</code> tự do trên vòng bán axetal <i>D-glucopyranose</i> (<code>5</code> nhóm) đều sinh <code>1 CH₄</code> với <code>CH₃MgI</code> trong ete tuyệt đối khan.',
        3: '<b>Bài 3 (Ozon phân khử + Tollens):</b> Nhóm xeton cho <code>0 Ag</code>, nhóm <code>R–CHO</code> cho <code>2 Ag</code>, riêng <code>HCHO</code> (từ nhánh <code>(H₂C=)</code>) cho <b><code>4 Ag</code></b> (tổng quát <code>n<sub>Ag</sub> = 2 × #H<sub>vinylic</sub> × n<sub>anken</sub></code>).',
        4: '<b>Bài 4 (Baeyer–Villiger xeton vòng):</b> <code>m-CPBA</code> chèn <code>–O–</code> vào cạnh cacbon bậc cao hơn tạo lacton <code>(n+1)</code> cạnh; thủy phân bằng <code>NaOH</code> mở vòng <code>1 : 1</code> có <code>M<sub>muối</sub> = M<sub>xeton</sub> + 56.0</code>.'
      }
    }
  });

  /* ========================================================================
     HỒ SƠ SƯ PHẠM SÂU 6 TRỤ CỘT CẤP ĐỘ 4 — MỞ RỘNG (410, 411, 412)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_4 = Object.assign(window.DEEP_PEDAGOGY_LEVEL_4 || {}, {
    410: {
      theoryConditionsHtml:
        'Giản đồ Frost tiêu chuẩn chỉ so sánh trực tiếp được các tiểu phân ở <b>cùng một giá trị pH cố định</b> (thường là <code>pH = 0</code> hoặc <code>pH = 14</code>) và hoạt độ đơn vị <code>a = 1 M</code>; khi nồng độ thực tế khác <code>1 M</code> hoặc <code>pH</code> biến thiên liên tục, bắt buộc phải chuyển sang giản đồ Pourbaix 2 chiều. Với hiệu suất nhiệt động pin nhiên liệu <code>η<sub>max</sub> = |Δ<sub>r</sub>G°| ÷ |Δ<sub>r</sub>H°|</code>, cần chỉ rõ trạng thái tập hợp của sản phẩm nước là <code>H₂O(l)</code> (nhiệt trị cao HHV) hay hơi nước <code>H₂O(k)</code> (nhiệt trị thấp LHV)!',
      applicationsBoostHtml:
        '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong công nghệ điện phân nước màng PEM sản xuất "Hiđro Xanh" lưu trữ năng lượng tái tạo (chiều nghịch của pin nhiên liệu Bài 4!), mặc dù điện áp phân hủy nhiệt động tối thiểu ở <code>25 °C</code> là <code>E° = 1.229 V</code>, các bình điện phân công nghiệp luôn phải cấp điện áp lớn hơn hoặc bằng <b>thế nhiệt trung hòa <code>E<sub>tn</sub> = 1.481 V</code></b> vì ở khoảng giữa <code>1.229 V – 1.481 V</code> phản ứng điện phân nước thu nhiệt từ môi trường sẽ làm nguội lạnh buồng điện cực nếu không cấp bù nhiệt!',
      problems: {
        1: {
          howToThinkHtml:
            'Khi dựng hoặc đọc giản đồ Frost từ chuỗi thế Latimer, hãy viết ngay các bậc số oxi hóa tăng dần <code>0 → N₁ → N₂ → ...</code>, ghi hiệu số electron <code>ΔN</code> lên từng khoảng trống giữa hai bậc, rồi cộng tích <code>ΔN × E°</code> tuần tự — tuyệt đối không nhân thẳng <code>N × E°</code> của cặp trung gian!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa hàm trạng thái volt-đương lượng:</b> Tại <code>pH = 0</code> và <code>25 °C</code>, bốn bước nhảy từ <code>Mn(0)</code> qua <code>Mn²⁺ (+2), MnO₂ (+4), MnO₄²⁻ (+6)</code> tới <code>MnO₄⁻ (+7)</code> có các gia số <code>ΔN</code> lần lượt là <code>2, 2, 2, 1</code>, cho tổng cộng tính chính xác <code>y(+7) = 2(−1.18) + 2(+1.23) + 2(+2.26) + 1(+0.56) = +5.18 V</code>. <b>Kiểm tra hình học:</b> Điểm <code>Mn²⁺ (−2.36 V)</code> là cực tiểu tuyệt đối còn <code>MnO₄²⁻ (+4.62 V)</code> lồi hẳn trên dây cung <code>(+4 ↔ +7)</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 1:</b> Sử dụng các thế khử chuẩn ở <code>pH = 0</code> (<code>25 °C</code>, lấy <code>(RT ln 10)/F = 0.0592 V</code>) trong Bài 1, hãy chứng minh định lượng sự không bền của ion manganat <code>MnO₄²⁻</code> trong axit bằng cách tính giá trị <code>log₁₀ K</code> của phản ứng tự oxi hóa – khử: <code>3MnO₄²⁻ + 4H⁺ ⇌ 2MnO₄⁻ + MnO₂(r) + 2H₂O</code>!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tách hai bán phản ứng và xác định số electron trao đổi nội bộ n<sub>pư</sub>:</b> Quá trình khử <code>1</code> ion <code>MnO₄²⁻ (+6) + 4H⁺ + 2e⁻ ⇌ MnO₂(r) (+4) + 2H₂O</code> có <code>E°<sub>khử</sub> = +2.26 V</code>; quá trình oxi hóa <code>2</code> ion <code>MnO₄²⁻ (+6) ⇌ 2MnO₄⁻ (+7) + 2e⁻</code> có thế khử cặp tương ứng <code>E°<sub>ox</sub> = +0.56 V</code>. Bội số electron trao đổi của phương trình cân bằng <code>3MnO₄²⁻</code> là <b><code>n<sub>pư</sub> = 2</code></b>!</li><li><b>Tính ΔE° và log₁₀ K ở 25 °C:</b> <code>ΔE° = E°(MnO₄²⁻/MnO₂) − E°(MnO₄⁻/MnO₄²⁻) = +2.26 − (+0.56) = +1.70 V &gt; 0</code>.</li></ul><div class="math-block">log₁₀ K = ' + H.frac('n<sub>pư</sub> · ΔE°', '0.0592') + ' = ' + H.frac('2 × 1.70 V', '0.0592 V') + ' = <b>57.43</b> &nbsp;(tức K ≈ <b>2.7 × 10⁵⁷</b>!)</div><p><b>Kiểm chứng hóa học:</b> Hằng số cân bằng khổng lồ bậc <code>10⁵⁷</code> giải thích vì sao chỉ cần nhỏ vài giọt axit hay sục khí <code>CO₂</code> vào dung dịch <code>K₂MnO₄</code> màu xanh lục là dung dịch đổi tức thì sang màu tím <code>MnO₄⁻</code> kèm vẩn đục nâu đen <code>MnO₂↓</code>!</p>'
        },
        2: {
          howToThinkHtml:
            'Gặp bất kỳ bán phản ứng nào có mặt <code>H⁺</code> hoặc <code>OH⁻</code> trên giản đồ Pourbaix, hãy đếm thật kỹ tỉ số <code>m / n</code> (số proton chia cho số electron) trước khi đặt bút: hệ số góc theo <code>pH</code> luôn là <code>−(m/n) × 0.0592 V</code> chứ không phải mặc định <code>−0.0592 V</code>!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa phương trình Nernst dị thể:</b> Với cặp <code>MnO₄⁻(aq) + 4H⁺ + 3e⁻ ⇌ MnO₂(r) + 2H₂O(l)</code> ở <code>25 °C</code>, hoạt độ pha rắn tinh khiết <code>MnO₂(r)</code> và nước lỏng bằng <code>1</code>; tại <code>[MnO₄⁻] = 10⁻³ M</code> và <code>pH = 6.00 ([H⁺] = 10⁻⁶ M)</code>, tích dưới logarit bằng <code>10⁻²⁷</code> chia hết cho <code>n = 3</code> cho kết quả chính xác <code>E = 1.700 − 9 × 0.0592 = 1.1672 V ≈ 1.167 V</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 2:</b> Trên giản đồ Pourbaix ở <code>25 °C</code>, đường biên giới hạn trên của vùng bền nhiệt động của nước là cặp <code>O₂(k, 1 bar) + 4H⁺ + 4e⁻ ⇌ 2H₂O(l)</code> có <code>E°(O₂/H₂O) = +1.229 V</code>. Hãy so sánh thế của cặp <code>MnO₄⁻ (1.00 × 10⁻³ M) / MnO₂(r)</code> với thế của cặp <code>O₂ (1 bar) / H₂O</code> ở cả <code>pH = 6.00</code> lẫn <code>pH = 14.00</code> và rút ra kết luận về độ bền nhiệt động của dung dịch chuẩn <code>KMnO₄</code> trong phòng thí nghiệm!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phương trình đường biên oxy hóa nước (m = 4, n = 4 ⟹ m/n = 1):</b> <code>E(O₂/H₂O) = 1.229 − 0.0592 · pH</code>. Tại <code>pH = 6.00</code>: <code>E(O₂/H₂O) = 1.229 − 0.3552 = +0.874 V &lt; 1.167 V</code>.</li><li><b>Kiểm tra tại biên kiềm mạnh pH = 14.00:</b> Đường <code>MnO₄⁻(10⁻³ M)/MnO₂</code> có <code>E(14) = 1.6408 − (4/3) × 0.0592 × 14.00 = +0.536 V</code>, trong khi <code>E(O₂/H₂O, pH=14) = 1.229 − 0.0592 × 14.00 = +0.400 V</code>!</li></ul><div class="math-block">∀ pH ∈ [0 ; 14] : &nbsp; E(MnO₄⁻ / MnO₂) − E(O₂ / H₂O) ≥ <b>+0.136 V &gt; 0</b></div><p><b>Kiểm chứng hóa học:</b> Trên toàn bộ miền <code>pH = 0..14</code>, đường <code>MnO₄⁻/MnO₂</code> luôn nằm cao hơn đường bền trên của nước, nghĩa là dung dịch <code>KMnO₄</code> <b>không bền nhiệt động</b> với nước (tự oxi hóa nước chậm giải phóng <code>O₂</code> và cặn <code>MnO₂</code> dưới xúc tác ánh sáng — lý do bắt buộc phải bảo quản <code>KMnO₄</code> trong chai thủy tinh nâu và lọc qua phễu xốp trước khi chuẩn hóa bằng <code>H₂C₂O₄</code>!).</p>'
        },
        3: {
          howToThinkHtml:
            'Bí quyết không bao giờ nhầm dấu trong bài toán Gibbs–Helmholtz điện hóa là nhớ cặp đạo hàm song đôi: <code>Δ<sub>r</sub>G° = −nFE°</code> (dấu TRỪ) nhưng vì <code>S = −(∂G/∂T)<sub>P</sub></code> có thêm một dấu trừ nữa nên <code>Δ<sub>r</sub>S° = +nF(∂E°/∂T)<sub>P</sub></code> (dấu CỘNG!), sau đó ghép <code>Δ<sub>r</sub>H° = Δ<sub>r</sub>G° + TΔ<sub>r</sub>S°</code> và chia <code>1000</code> đồng bộ sang <code>kJ/mol</code>!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa pin thuận nghịch đẳng nhiệt – đẳng áp:</b> Hệ thức chỉ nghiệm đúng khi pin vận hành <b>thuận nghịch nhiệt động</b> (đo bằng phương pháp xung đối ở cường độ dòng tiến tới <code>0</code> để không sinh nhiệt bất thuận nghịch Joule <code>I²R</code>!). Với <code>n = 2, E° = 1.0180 V</code> và <code>(∂E°/∂T)<sub>P</sub> = −4.00 × 10⁻⁴ V/K</code> tại <code>298.15 K</code>, ta thu được <code>Δ<sub>r</sub>G° = −196.44 kJ/mol</code>, <code>TΔ<sub>r</sub>S° = −23.01 kJ/mol</code> và <code>Δ<sub>r</sub>H° = −219.5 kJ/mol</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 3:</b> Với chiếc pin chuẩn ở Bài 3 (<code>n = 2</code>, <code>E°₂₉₈.₁₅ = 1.0180 V</code>, <code>(∂E°/∂T)<sub>P</sub> = −4.00 × 10⁻⁴ V/K</code> coi như không đổi trong dải nhiệt độ hẹp), hãy tính sức điện động chuẩn <code>E°</code> ở <code>45.00 °C</code> (<code>318.15 K</code>) và tính lượng nhiệt thuận nghịch <code>q<sub>rev</sub></code> mà pin trao đổi với bể điều nhiệt <code>298.15 K</code> khi pin phóng qua mạch ngoài <code>0.500 mol</code> electron!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Sức điện động chuẩn tại T₂ = 318.15 K (ΔT = +20.00 K):</b> Khai triển tuyến tính <code>E°(T₂) = E°(T₁) + (∂E°/∂T)<sub>P</sub> · ΔT = 1.0180 + (−4.00 × 10⁻⁴) × 20.00 = 1.0100 V</code>.</li><li><b>Nhiệt lượng thuận nghịch q<sub>rev</sub> khi phóng n<sub>e</sub> = 0.500 mol electron ở 298.15 K:</b> Vì mỗi mol phản ứng trao đổi <code>n = 2 mol</code> electron nên mức độ tiến triển phản ứng là <code>ξ = 0.500 ÷ 2 = 0.250 mol</code>; nhiệt thuận nghịch là <code>q<sub>rev</sub> = ξ · T · Δ<sub>r</sub>S°</code> với <code>TΔ<sub>r</sub>S° = −23.0136 kJ/mol</code>.</li></ul><div class="math-block">E°(318.15 K) = <b>1.0100 V</b> &nbsp;;&nbsp; q<sub>rev</sub> = 0.250 mol × (−23.0136 kJ/mol) = <b>−5.75 kJ</b> &nbsp;(pin tỏa ra 5.75 kJ nhiệt)</div><p><b>Kiểm chứng hóa học:</b> Hệ số nhiệt độ cực nhỏ (chỉ giảm <code>8.0 mV</code> khi tăng <code>20 °C</code>) chính là lý do pin Weston <code>Cd(Hg) | CdSO₄ | Hg₂SO₄ | Hg</code> được chọn làm chuẩn sơ cấp của đơn vị Volt quốc tế suốt gần một thế kỷ!</p>'
        },
        4: {
          howToThinkHtml:
            'Khi gặp câu hỏi về hiệu suất lý thuyết cực đại của pin nhiên liệu, hãy gạt bỏ ngay công thức Carnot <code>1 − T₁/T₂</code> của động cơ nhiệt, xác định rõ công điện cực đại <code>|w<sub>e,max</sub>| = |Δ<sub>r</sub>G°|</code> rồi chia cho tổng biến thiên enthalpy đốt cháy <code>|Δ<sub>r</sub>H°|</code> của cùng phương trình phản ứng!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa công phi thể tích đẳng nhiệt – đẳng áp:</b> Với phản ứng tạo nước lỏng <code>H₂(k) + ½O₂(k) ⟶ H₂O(l)</code> ở <code>298.15 K, 1 bar</code>, độ giảm số mol khí <code>Δn<sub>khí</sub> = −1.5</code> làm <code>Δ<sub>r</sub>S° &lt; 0</code> nên <code>|Δ<sub>r</sub>G°| (237.1 kJ/mol) &lt; |Δ<sub>r</sub>H°| (285.8 kJ/mol)</code>, khóa hiệu suất cực đại theo nhiệt trị cao (HHV) ở <code>82.96% ≈ 83.0%</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 4:</b> Nếu xét phản ứng pin nhiên liệu tạo sản phẩm ở trạng thái <b>hơi nước</b> <code>H₂(k) + ½O₂(k) ⟶ H₂O(k)</code> (chuẩn nhiệt trị thấp LHV cho pin nhiên liệu oxit rắn SOFC/PEM không ngưng tụ nước, biết ở <code>298.15 K</code> có <code>Δ<sub>f</sub>H°(H₂O, k) = −241.8 kJ/mol</code> và <code>Δ<sub>f</sub>G°(H₂O, k) = −228.6 kJ/mol</code>), hiệu suất nhiệt động cực đại <code>η<sub>max, LHV</sub></code> bằng bao nhiêu phần trăm và vì sao lại cao hơn đáng kể so với <code>83.0%</code>?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính hiệu suất nhiệt động cực đại theo nhiệt trị thấp (LHV, sản phẩm H₂O khí):</b> Thay <code>|Δ<sub>r</sub>G°| = 228.6 kJ/mol</code> và <code>|Δ<sub>r</sub>H°| = 241.8 kJ/mol</code> vào định nghĩa <code>η<sub>max, LHV</sub> = (|Δ<sub>r</sub>G°| ÷ |Δ<sub>r</sub>H°|) × 100%</code>.</li><li><b>Giải thích nguyên nhân vật lý từ biến thiên entropy Δ<sub>r</sub>S°:</b> Khi tạo hơi nước <code>H₂O(k)</code>, phản ứng chỉ giảm <code>0.5 mol</code> khí (<code>1.5 mol khí → 1.0 mol khí</code>) thay vì mất sạch <code>1.5 mol</code> khí thành pha lỏng, nên <code>|TΔ<sub>r</sub>S°|</code> giảm mạnh từ <code>48.7 kJ/mol</code> xuống chỉ còn <code>241.8 − 228.6 = 13.2 kJ/mol</code>!</li></ul><div class="math-block">η<sub>max, LHV</sub> = ' + H.frac('228.6 kJ/mol', '241.8 kJ/mol') + ' × 100% = <b>94.54%</b> ≈ <b>94.5%</b> &nbsp;(&gt; 83.0% của HHV)</div><p><b>Kiểm chứng hóa học:</b> Dù tỉ số phần trăm LHV cao hơn (<code>94.5%</code>), công điện tuyệt đối thu được từ <code>1 mol H₂</code> tạo hơi nước (<code>228.6 kJ</code>) thực ra nhỏ hơn nhẹ so với tạo nước lỏng (<code>237.1 kJ</code>) do mẫu số LHV đã bỏ qua ẩn nhiệt hóa hơi <code>44.0 kJ/mol</code> của nước!</p>'
        }
      }
    },

    411: {
      theoryConditionsHtml:
        'Công thức rút gọn <code>K′<sub>MY</sub> = K<sub>MY</sub> · α<sub>Y⁴⁻</sub></code> chỉ áp dụng khi cation kim loại <code>M<sup>n+</sup></code> không tạo phức phụ đáng kể với thành phần dung dịch đệm (như <code>Ca²⁺, Mg²⁺</code> trong đệm <code>NH₃/NH₄⁺ pH = 10</code> có <code>α<sub>M</sub> ≈ 1</code>). Ngược lại, nếu chuẩn độ <code>Zn²⁺, Cu²⁺, Ni²⁺, Cd²⁺</code> trong đệm amoniac <code>NH₃</code>, bắt buộc phải chia thêm cho hệ số tạo phức amoniac của kim loại: <code>K′<sub>MY</sub> = (K<sub>MY</sub> · α<sub>Y⁴⁻</sub>) ÷ α<sub>M(NH₃)</sub></code> với <code>α<sub>M(NH₃)</sub> = 1 + β₁[NH₃] + β₂[NH₃]² + ...</code>!',
      applicationsBoostHtml:
        '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong y học hạt nhân chẩn đoán hình ảnh cộng hưởng từ <b>MRI</b>, ion thuận từ mạnh <code>Gd³⁺</code> (<code>4f⁷</code> có tới <code>7</code> electron độc thân!) cực độc ở dạng tự do nhưng khi khóa vào phối tử đa càng tương tự EDTA là <b>DTPA / DOTA</b> (<code>log₁₀ K &gt; 22–25</code>) lại tạo phức thuốc cản quang siêu bền đi qua mạch máu và đào thải nguyên vẹn <code>100%</code> qua thận mà không rò rỉ <code>Gd³⁺</code> vào cơ thể!',
      problems: {
        1: {
          howToThinkHtml:
            'Trước và sau khi tính <code>log₁₀ K′<sub>MY</sub></code>, hãy luôn dùng bất đẳng thức kiểm tra vật lý 2 giây: mọi phản ứng phụ của phối tử (proton hóa) hoặc của kim loại (tạo phức phụ) đều làm <b>suy yếu</b> phức chính, nên bắt buộc <code>log₁₀ K′<sub>MY</sub> ≤ log₁₀ K<sub>MY</sub></code>!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng điều kiện Schwarzkopf – Ringbom:</b> Tại <code>pH = 10.0</code> được ghim cứng bởi dung dịch đệm (giữ <code>[H⁺]</code> và do đó giữ <code>α<sub>Y⁴⁻</sub> = 0.355</code> là hằng số suốt quá trình chuẩn độ!) và bỏ qua phản ứng phụ của <code>Ca²⁺</code> (<code>α<sub>Ca</sub> = 1</code>), hằng số bền điều kiện đạt <code>log₁₀ K′<sub>CaY</sub> = 10.69 − 0.45 = 10.24</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 1:</b> Áp dụng kết quả <code>log₁₀ K′<sub>CaY</sub> = 10.24</code> (<code>K′<sub>CaY</sub> = 1.738 × 10¹⁰</code>) vừa tìm được ở Bài 1: khi chuẩn độ <code>50.00 mL</code> dung dịch <code>Ca²⁺ 0.0100 M</code> bằng dung dịch chuẩn <code>EDTA 0.0100 M</code> (coi thể tích chất đệm không đáng kể và giữ <code>pH = 10.0</code> cố định), hãy tính giá trị <code>pCa = −log₁₀[Ca²⁺]</code> của dung dịch ngay tại <b>điểm tương đương</b>!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xác định nồng độ phức [CaY]²⁻ ngay tại điểm tương đương (V<sub>EDTA</sub> = 50.00 mL):</b> Tổng thể tích dung dịch tăng gấp đôi lên <code>50.00 + 50.00 = 100.0 mL</code> nên nồng độ phức là <code>[[CaY]²⁻] ≈ 0.0100 ÷ 2 = 5.00 × 10⁻³ M</code>.</li><li><b>Giải cân bằng phân li vết của phức tại điểm tương đương ([Ca²⁺] = C′<sub>Y</sub>):</b> Từ <code>K′<sub>CaY</sub> = [[CaY]²⁻] ÷ ([Ca²⁺] · C′<sub>Y</sub>) = 5.00 × 10⁻³ ÷ [Ca²⁺]² = 1.738 × 10¹⁰</code>.</li></ul><div class="math-block">[Ca²⁺]<sub>TĐ</sub> = √(' + H.frac('5.00 × 10⁻³', '1.738 × 10¹⁰') + ') = 5.36 × 10⁻⁷ M &nbsp;⟹&nbsp; pCa<sub>TĐ</sub> = −log₁₀(5.36 × 10⁻⁷) = <b>6.27</b></div><p><b>Kiểm chứng hóa học:</b> Chỉ còn <code>(5.36 × 10⁻⁷ ÷ 5.00 × 10⁻³) × 100% = 0.0107%</code> lượng <code>Ca²⁺</code> chưa tạo phức tại điểm tương đương — sai số dưới <code>0.02%</code> chứng minh phép chuẩn độ đạt độ chính xác tuyệt hảo!</p>'
        },
        2: {
          howToThinkHtml:
            'Trong bài toán chuẩn độ độ cứng nước bằng EDTA ở hai mốc <code>pH = 10.0</code> và <code>pH = 12.5</code>, hãy nhớ khẩu quyết: <i>"pH 10 bắt cả đôi (Ca + Mg), pH 12.5 magie rơi xuống đáy chỉ còn canxi"</i>, và kiểm tra thật kỹ thể tích mẫu (<code>100 mL = 0.100 L</code>) khi đổi sang <code>mg/L</code>!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa che kết tủa theo pH:</b> Sự tách định lượng dựa trên chênh lệch 5 bậc độ lớn tích số tan giữa <code>Mg(OH)₂ (K<sub>sp</sub> = 10⁻¹¹)</code> và <code>Ca(OH)₂ (K<sub>sp</sub> ≈ 5 × 10⁻⁶)</code>: tại <code>pH = 12.5 ([OH⁻] = 0.0316 M)</code>, nồng độ <code>[Mg²⁺]</code> tự do bị ép xuống <code>10⁻⁸ M</code> (kết tủa hoàn toàn), để lại <code>0.150 mmol Ca²⁺</code> (<code>15.00 mL EDTA</code>) và tách riêng <code>0.0900 mmol Mg²⁺</code> trong <code>0.100 L</code> mẫu (<code>21.6 mg/L</code>).',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 2:</b> Từ bộ số liệu thực nghiệm của mẫu nước khoáng ở Bài 2 (<code>100.0 mL</code> mẫu tốn <code>24.00 mL EDTA 0.0100 M</code> ở <code>pH = 10.0</code> và tốn <code>15.00 mL EDTA 0.0100 M</code> ở <code>pH = 12.5</code>), hãy tính hàm lượng riêng của ion <code>Ca²⁺</code> (<code>M = 40.0 g/mol</code>, theo <code>mg/L</code>) và <b>độ cứng tổng cộng</b> của mẫu nước quy đổi về đơn vị chuẩn quốc tế <code>mg CaCO₃ / L</code> (<code>M(CaCO₃) = 100.0 g/mol</code>)!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Hàm lượng riêng của ion Ca²⁺ trong 1 L nước khoáng:</b> Từ <code>V₂ = 15.00 mL EDTA 0.0100 M</code> cho <code>0.1000 L</code> mẫu, nồng độ mol của <code>Ca²⁺</code> là <code>(15.00 × 0.0100) ÷ 0.1000 = 1.50 mmol/L</code>, ứng với <code>γ(Ca²⁺) = 1.50 × 40.0 = 60.0 mg/L</code>.</li><li><b>Tổng độ cứng quy đổi về CaCO₃ (1 mmol (Ca²⁺ + Mg²⁺) ⟺ 1 mmol CaCO₃ = 100.0 mg):</b> Tổng nồng độ mol <code>[Ca²⁺] + [Mg²⁺] = (24.00 × 0.0100) ÷ 0.1000 = 2.40 mmol/L</code>.</li></ul><div class="math-block">γ(Ca²⁺) = <b>60.0 mg/L</b> &nbsp;;&nbsp; Độ cứng tổng = 2.40 mmol/L × 100.0 mg/mmol = <b>240.0 mg CaCO₃/L</b></div><p><b>Kiểm chứng hóa học:</b> Theo thang phân loại WHO, mức <code>240 mg CaCO₃/L</code> thuộc nhóm nước khoáng cứng giàu canxi – magie tự nhiên rất tốt cho bổ sung khoáng chất uống hàng ngày nhưng nếu dùng cho nồi hơi áp suất cao thì bắt buộc phải làm mềm qua cột nhựa trao đổi ion!</p>'
        },
        3: {
          howToThinkHtml:
            'Khi gặp cột nhựa trao đổi cation <code>R–SO₃H</code> (hoặc nhựa trao đổi anion <code>R–NR₃OH</code>), đừng viết phương trình dài dòng cho rối: hãy áp dụng thẳng <b>Định luật Bảo toàn Điện tích</b> <code>n(H⁺ giải phóng) = ∑(z<sub>i</sub> · n<sub>i</sub>)</code> — cation hóa trị mấy thì nhả ra bấy nhiêu proton <code>H⁺</code>!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng trao đổi ion trên cột sắc ký:</b> Để sự chuyển hóa <code>Na⁺, Ca²⁺ → H⁺</code> đạt hiệu suất định lượng <code>100.0%</code>, dung lượng trao đổi tổng của lớp hạt nhựa <code>R–SO₃H</code> nạp trong cột phải lấy dư nhiều lần tổng đương lượng cation trong mẫu (<code>7.00 meq</code>) và phải rửa bằng nước cất khử ion cho tới khi nước chảy ra hết tính axit, thu trọn <code>7.00 mmol H⁺ = 4.00 + 2 × 1.50</code> (<code>C<sub>CaCl₂</sub> = 0.030 M</code>).',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 3 (Ghép nối EDTA + Cột nhựa R–SO₃H giải hệ 2 muối ẩn):</b> Một dung dịch mẫu chứa đồng thời hai muối <code>KNO₃</code> và <code>Mg(NO₃)₂</code> chưa biết cả hai nồng độ. Lấy <code>50.00 mL</code> mẫu chuẩn độ ở <code>pH = 10.0</code> bằng chỉ thị EBT hết đúng <code>20.00 mL EDTA 0.0500 M</code>. Lấy một phần <code>50.00 mL</code> mẫu khác cho chảy qua cột nhựa <code>R–SO₃H</code> dư, rửa sạch bằng nước cất thì toàn bộ dịch rửa giải trung hòa vừa hết <code>35.00 mL NaOH 0.100 M</code>. Tính nồng độ mol của <code>KNO₃</code> và <code>Mg(NO₃)₂</code> trong dung dịch đầu!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xác định Mg(NO₃)₂ từ phép chuẩn độ EDTA chọn lọc ion đa hóa trị (K⁺ không tạo phức với EDTA!):</b> Trong <code>50.00 mL</code> mẫu, <code>n(Mg²⁺) = 20.00 × 0.0500 = 1.00 mmol ⟹ C<sub>M</sub>(Mg(NO₃)₂) = 1.00 ÷ 50.00 = 0.0200 M</code>.</li><li><b>Xác định KNO₃ từ tổng đương lượng axit qua cột R–SO₃H:</b> Tổng <code>n(H⁺) = n(NaOH) = 35.00 × 0.100 = 3.50 mmol = 1 · n(K⁺) + 2 · n(Mg²⁺)</code>, suy ra <code>n(K⁺) = 3.50 − 2 × 1.00 = 1.50 mmol</code>.</li></ul><div class="math-block">C<sub>M</sub>(Mg(NO₃)₂) = <b>0.0200 M</b> &nbsp;;&nbsp; C<sub>M</sub>(KNO₃) = ' + H.frac('1.50 mmol', '50.00 mL') + ' = <b>0.0300 M</b></div><p><b>Kiểm chứng hóa học:</b> Sự kết hợp thông minh giữa chuẩn độ complexon (chỉ nhạy với cation hóa trị <code>≥ 2</code>) và cột cationit <code>R–SO₃H</code> (đếm tổng điện tích cả kim loại kiềm hóa trị <code>+1</code>) là phương pháp chuẩn kinh điển trong đề Thực hành – Lý thuyết IChO!</p>'
        },
        4: {
          howToThinkHtml:
            'Trong các sơ đồ chuẩn độ đa cấu tử có che và giải che liên hoàn trên nhiều phần mẫu, hãy vẽ ngay sơ đồ thanh ngang chia đoạn thể tích <code>V<sub>tổng</sub></code> thành từng ngăn riêng cho từng ion (<code>V<sub>tổng</sub> = V<sub>Mg</sub> + V<sub>Zn</sub> + V<sub>Ni</sub></code>) và đọc thật kỹ xem bước giải che thực hiện <b>tiếp nối trong cùng bình nón</b> hay trên một bình mẫu mới!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa chọn lọc động học – nhiệt động của cặp KCN / HCHO:</b> Ở <code>pH = 10.0</code>, <code>CN⁻</code> dư không tương tác với <code>Mg²⁺</code> (cấu hình khí hiếm cứng) nên <code>V₂ = 12.00 mL</code> đo riêng <code>Mg²⁺</code>; <code>HCHO</code> dư phản ứng cộng ái nhân với <code>CN⁻</code> phá vỡ chọn lọc phức <code>d¹⁰</code> tứ diện linh động <code>[Zn(CN)₄]²⁻ (log β₄ = 19.6)</code> giải phóng <code>Zn²⁺</code> tốn thêm <code>V₃ = 18.00 mL</code>, còn phức <code>d⁸</code> vuông phẳng spin thấp <code>[Ni(CN)₄]²⁻ (log β₄ = 30.2)</code> trơ tuyệt đối nên <code>V(Ni²⁺) = 40.00 − 12.00 − 18.00 = 10.00 mL</code> (<code>0.0080 M</code>).',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 4:</b> Biết dung dịch phân tích ở Bài 4 được chế tạo bằng cách hòa tan hoàn toàn một mẫu hợp kim chỉ gồm ba kim loại <code>Ni, Zn</code> và <code>Mg</code> (<code>Ni = 58.7, Zn = 65.4, Mg = 24.3 g/mol</code>) vào axit rồi định mức. Từ các thể tích chuẩn độ ở Bài 4 (<code>V₁ = 40.00 mL, V₂ = 12.00 mL, V₃ = 18.00 mL EDTA 0.0200 M</code> cho mỗi <code>25.00 mL</code> dung dịch), hãy tính phần trăm khối lượng <code>%m(Ni)</code> của niken trong hợp kim ban đầu!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính khối lượng từng kim loại trong một phần mẫu 25.00 mL:</b> Số mol lần lượt là <code>n(Ni) = 0.200 mmol</code>, <code>n(Mg) = 0.240 mmol</code>, <code>n(Zn) = 0.360 mmol</code>. Nhân với khối lượng mol nguyên tử tương ứng: <code>m(Ni) = 0.200 × 58.7 = 11.740 mg</code>; <code>m(Mg) = 0.240 × 24.3 = 5.832 mg</code>; <code>m(Zn) = 0.360 × 65.4 = 23.544 mg</code>.</li><li><b>Tính tổng khối lượng mẫu hợp kim trong 25.00 mL và phần trăm khối lượng Ni:</b> <code>m<sub>tổng</sub> = 11.740 + 5.832 + 23.544 = 41.116 mg</code>.</li></ul><div class="math-block">%m(Ni) = ' + H.frac('11.740 mg', '41.116 mg') + ' × 100% = <b>28.55%</b> &nbsp;(≈ <b>28.6%</b>; kèm 57.26% Zn và 14.18% Mg)</div><p><b>Kiểm chứng hóa học:</b> Thậm chí không cần biết nồng độ tuyệt đối <code>0.0200 M</code> của EDTA hay thể tích <code>25.00 mL</code>, tỉ lệ phần trăm khối lượng hợp kim hoàn toàn được quyết định chỉ bởi tỉ số thể tích đọc trên buret <code>10 : 12 : 18 = 5 : 6 : 9</code>!</p>'
        }
      }
    },

    412: {
      theoryConditionsHtml:
        'Công thức điểm đẳng điện hai hằng số <code>pI = ½(pK<sub>a,i</sub> + pK<sub>a,i+1</sub>)</code> đạt độ chính xác tuyệt đối (sai số <code>&lt; 0.001</code> đơn vị pH) khi hằng số thứ ba nằm cách xa ít nhất <code>2.5–3.0</code> đơn vị pH so với hai hằng số kẹp dạng trung hòa điện <code>q = 0</code> (thỏa mãn cho toàn bộ 20 α-amino axit chuẩn của protein!). Đối với phép đo khí Zerewitinoff bằng <code>CH₃MgI</code>, mọi dụng cụ thủy tinh và dung môi ete (như đibutyl ete hoặc anisol áp suất hơi thấp) bắt buộc phải sấy khô tuyệt đối trong khí quyển trơ <code>N₂ / Ar</code> vì cả <code>H₂O</code> lẫn <code>O₂</code> khí quyển đều phá hủy thuốc thử Grignard!',
      applicationsBoostHtml:
        '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Phản ứng oxi hóa Baeyer–Villiger trong công nghiệp dược phẩm xanh thế kỷ 21 đã tiến một bước nhảy vọt từ việc dùng <code>m-CPBA</code> (tạo chất thải axit <i>m</i>-clobenzoic) sang sử dụng các enzyme <b>Baeyer–Villiger Monooxygenase (BVMO)</b> dùng trực tiếp oxy không khí <code>O₂</code> và cofactor <code>NADPH</code> trong nước ở nhiệt độ phòng, đạt độ chọn lọc đối quang <code>&gt; 99% ee</code> để tổng hợp tiền chất thuốc tim mạch và kháng sinh!',
      problems: {
        1: {
          howToThinkHtml:
            'Quy trình 3 bước bất khả chiến bại cho mọi bài toán tính <code>pI</code> (kể cả tripeptit hay amino axit lạ trong đề IChO!): (1) Proton hóa tối đa tất cả các nhóm <code>–COO⁻ → –COOH (0)</code> và <code>–NH₂ → –NH₃⁺ (+1)</code> để đếm điện tích đầu dãy <code>q<sub>max</sub></code>; (2) Xếp các <code>pK<sub>a</sub></code> tăng dần từ trái qua phải, cứ qua 1 mốc <code>pK<sub>a</sub></code> thì trừ điện tích đi <code>1</code>; (3) Khoanh tròn tiểu phân có <code>q = 0</code> rồi lấy trung bình cộng hai <code>pK<sub>a</sub></code> đứng ngay sát trái và sát phải nó!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng đa điện ly của L-Lysine:</b> Khởi đầu từ <code>H₃Lys²⁺ (+2)</code> đi qua <code>pK<sub>a1</sub> = 2.18</code> còn <code>+1</code>, qua <code>pK<sub>a2</sub> = 8.95</code> về <code>0 (HLys⁰)</code> và qua <code>pK<sub>a3</sub> = 10.53</code> xuống <code>−1</code>; hai hằng số bao quanh dạng <code>q = 0</code> cho <code>pI = ½(8.95 + 10.53) = 9.74</code> (sai số từ nấc 1 chỉ là <code>1.2 × 10⁻⁸</code>).',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 1:</b> Đối chứng trực tiếp với <i>L-Lysine</i>: Amino axit mang mạch nhánh axit là <i>L-Glutamic</i> ở dạng proton hóa tối đa <code>H₃Glu⁺</code> có ba hằng số <code>pK<sub>a1</sub>(α-COOH) = 2.19</code>, <code>pK<sub>a2</sub>(γ-COOH) = 4.25</code> và <code>pK<sub>a3</sub>(α-NH₃⁺) = 9.67</code>. Hãy tính điểm đẳng điện <code>pI</code> của <i>L-Glutamic</i> và xác định chiều di chuyển điện di của hỗn hợp <i>(L-Lysine + L-Glutamic)</i> trên bản thạch đệm ở <code>pH = 6.00</code>!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Dựng thang điện tích cho L-Glutamic:</b> Ở trạng thái proton hóa tối đa <code>HOOC–(CH₂)₂–CH(NH₃⁺)–COOH</code> (<code>H₃Glu⁺</code>), hai nhóm <code>–COOH</code> đều trung hòa nên tổng điện tích đầu dãy chỉ là <b><code>+1</code></b>: <code>H₃Glu⁺ (+1) ⇌ [2.19] H₂Glu⁰ (0) ⇌ [4.25] HGlu⁻ (−1) ⇌ [9.67] Glu²⁻ (−2)</code>. Dạng <code>q = 0</code> kẹp giữa <code>pK<sub>a1</sub></code> và <code>pK<sub>a2</sub></code>!</li><li><b>Dự đoán chiều điện di tại pH = 6.00:</b> Tại <code>pH = 6.00</code>, ta có <code>pI(Glu) = 3.22 &lt; 6.00 &lt; pI(Lys) = 9.74</code>: <i>L-Glutamic</i> đã mất proton mang điện âm <code>−1</code> chạy về <b>Anot (+)</b>, còn <i>L-Lysine</i> mang điện dương <code>+1</code> chạy ngược về <b>Catot (−)</b>!</li></ul><div class="math-block">pI(L-Glutamic) = ' + H.frac('2.19 + 4.25', '2') + ' = <b>3.22</b> &nbsp;(Tại pH = 6.00: <b>Glu⁻ → Cực (+)</b> ; <b>H₂Lys⁺ → Cực (−)</b>)</div><p><b>Kiểm chứng hóa học:</b> Sự di chuyển về hai cực trái dấu ở <code>pH = 6.00</code> giúp tách rời hoàn toàn 100% hai amino axit trên băng giấy điện di!</p>'
        },
        2: {
          howToThinkHtml:
            'Khi gặp thuốc thử cơ kim Grignard <code>CH₃MgI</code> (phép đo Zerewitinoff) hoặc <code>LiAlH₄ / Na</code> giải phóng khí từ chất hữu cơ, hãy phân biệt thật sắc nét hai vai trò của <code>RMgX</code>: (1) gặp <b>H linh động</b> (<code>–OH, –COOH, –NH₂, –NH–, –SH, –C≡CH</code>) là phản ứng <b>axit – bazơ sinh khí <code>CH₄↑</code></b>; còn (2) gặp nhóm <b>cacbonyl/este/nitril không có H linh động</b> là phản ứng <b>cộng nucleophin tốn <code>CH₃MgI</code> nhưng KHÔNG sinh khí <code>CH₄</code></b>!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa cấu trúc bán axetal vòng pyranose khan:</b> Với <code>0.0100 mol</code> tinh thể <i>D-glucopyranose</i> khan (<code>1.80 g</code>), sự đóng vòng bán axetal nội phân tử <code>C₁–O–C₅</code> triệt tiêu nhóm <code>–CHO</code> tự do và để lại chính xác <code>5</code> nhóm <code>–OH</code> linh động, giải phóng <code>0.0500 mol CH₄</code> (<code>1.2395 L</code> ở <code>25 °C, 1 bar</code>, <code>k = 5</code>).',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 2:</b> Khi đun <i>D-glucopyranose</i> với metanol khan có mặt khí <code>HCl</code> xúc tác theo phản ứng Fischer, chỉ riêng nhóm <code>–OH</code> bán axetal tại cacbon anome <code>C₁</code> bị metyl hóa tạo thành tinh thể <i>metyl α-D-glucopyranosit</i> khan (<code>C₇H₁₄O₆</code>, <code>M = 194.0 g/mol</code>). Nếu cho <code>1.94 g</code> tinh thể <i>metyl α-D-glucopyranosit</i> khan này tác dụng hoàn toàn với lượng dư <code>CH₃MgI</code> trong ete khan, thể tích khí <code>CH₄</code> thu được ở đkc (<code>25 °C, 1 bar</code>, <code>24.79 L/mol</code>) bằng bao nhiêu lít?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Biến đổi số nhóm –OH linh động sau khi tạo liên kết glicozit (axetal):</b> Trong phân tử <i>metyl α-D-glucopyranosit</i> (<code>n = 1.94 ÷ 194.0 = 0.0100 mol</code>), nhóm <code>C₁–OH</code> bán axetal đã chuyển thành nhóm metoxi axetal <code>C₁–OCH₃</code> (liên kết ete/axetal không có <code>H</code> linh động và bền hoàn toàn trước thuốc thử Grignard!), nên phân tử chỉ còn lại đúng <b><code>4</code> nhóm <code>–OH</code> tự do</b> tại <code>C₂, C₃, C₄</code> và <code>C₆</code>!</li><li><b>Tính số mol và thể tích khí metan CH₄ ở 25 °C, 1 bar:</b> <code>n(CH₄) = 4 × 0.0100 = 0.0400 mol</code>.</li></ul><div class="math-block">V(CH₄, đkc) = 0.0400 mol × 24.79 L/mol = <b>0.9916 L</b> &nbsp;(giảm đúng 1/5 so với 1.2395 L của glucozơ tự do!)</div><p><b>Kiểm chứng hóa học:</b> Sự sụt giảm bậc thang từ <code>5</code> xuống <code>4</code> đương lượng <code>CH₄</code> (và không tráng bạc Tollens!) chính là bằng chứng thực nghiệm lịch sử xác nhận sự tồn tại của tâm anome <code>C₁</code> đặc biệt trên vòng glucozơ!</p>'
        },
        3: {
          howToThinkHtml:
            'Bất cứ khi nào đề bài kết hợp <b>Ozon phân khử</b> (<code>O₃ / Me₂S</code> hoặc <code>O₃ / Zn, H⁺</code>) với <b>Tráng bạc Tollens</b>, hãy kiểm tra ngay xem cấu trúc chất đầu có nhóm metylen đầu mạch <b><code>(H₂C=)</code></b> hay không: mỗi nhóm <code>(H₂C=)</code> chắc chắn đẻ ra <code>1</code> phân tử <code>HCHO</code> mang hệ số nhân <b><code>4 Ag</code></b> (hoặc dùng ngay định lý bảo toàn <code>2 Ag</code> cho mỗi nguyên tử <code>H</code> vinylic gắn trên <code>C=C</code>)!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa hậu xử lý khử (CH₃)₂S và oxi hóa chọn lọc Tollens:</b> Chất khử êm dịu <code>(CH₃)₂S</code> khử ozonit mà bảo toàn nguyên vẹn nhóm anđehit; từ <code>0.100 mol</code> <i>(R)-limonene</i> sinh ra <code>0.100 mol C₉H₁₄O₃</code> (<code>2</code> xeton không phản ứng + <code>1 –CHO</code> sinh <code>0.200 mol Ag</code>) và <code>0.100 mol HCHO</code> (sinh <code>0.400 mol Ag</code>), tổng cộng <code>0.60 mol Ag↓</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 3:</b> Tinh dầu nhựa thông chứa monoterpen hai vòng <i>α-pinene</i> (<code>C₁₀H₁₆</code>, đồng phân cấu tạo với <i>limonene</i>; phân tử gồm hệ hai vòng cầu nối <code>[3.1.1]</code> chỉ chứa duy nhất <code>1</code> liên kết đôi nội vòng tam thế <code>–C(CH₃)=CH–</code> và không có nối đôi ngoại vòng). Nếu đem <code>0.100 mol</code> <i>α-pinene</i> thực hiện ozon phân khử hoàn toàn (<code>1. O₃; 2. (CH₃)₂S</code>) rồi cho toàn bộ sản phẩm tác dụng với lượng dư thuốc thử Tollens đun nhẹ, số mol kết tủa <code>Ag↓</code> thu được bằng bao nhiêu mol?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phân tích cấu trúc sản phẩm ozon phân khử của α-pinene (C₁₀H₁₆, Δ = 3 gồm 2 vòng + 1 nối đôi):</b> Khác với <i>limonene</i> (<code>1</code> vòng + <code>2</code> nối đôi), <i>α-pinene</i> chỉ có <code>1</code> liên kết đôi nội vòng <code>–C(CH₃)=CH–</code> nên khi bị cắt bởi <code>O₃ / Me₂S</code> chỉ mở một vòng tạo một hợp chất <code>10C</code> duy nhất (<i>pinononic aldehyde</i>, <code>C₁₀H₁₆O₂</code>) chứa <code>1</code> nhóm xeton <code>CH₃CO–</code> và <code>1</code> nhóm anđehit <code>–CHO</code>, hoàn toàn <b>không sinh ra <code>HCHO</code></b>!</li><li><b>Định lượng kết tủa bạc (kiểm tra nhanh: chỉ có 1 nguyên tử H vinylic!):</b></li></ul><div class="math-block">n(Ag) = 2 × n(C₁₀H₁₆O₂) = 2 × 0.100 mol = <b>0.20 mol Ag↓</b> &nbsp;(bằng đúng 1/3 lượng bạc của limonene!)</div><p><b>Kiểm chứng hóa học:</b> Nhờ độ chênh lệch gấp 3 lần lượng bạc kết tủa (<code>0.60 mol</code> so với <code>0.20 mol</code>), phép ozon phân khử – tráng bạc phân biệt tức thì hai đồng phân tinh dầu tự nhiên cùng công thức phân tử <code>C₁₀H₁₆</code>!</p>'
        },
        4: {
          howToThinkHtml:
            'Khi gặp tác nhân peroxyaxit (<code>m-CPBA, CF₃CO₃H, CH₃CO₃H</code>): nếu cơ chất là <b>anken</b> thì xảy ra phản ứng <b>epoxi hóa Prilezhaev</b> tạo vòng oxiran 3 cạnh; nhưng nếu cơ chất là <b>xeton</b> thì xảy ra chuyển vị <b>Baeyer–Villiger</b> chèn <code>–O–</code> vào phía gốc cacbon bậc cao hơn (<code>3° &gt; 2° &gt; Ph &gt; 1° &gt; CH₃</code>) biến xeton thành este/lacton!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa chọn lọc di cư Criegee và xà phòng hóa mở vòng lacton:</b> Với <code>0.150 mol</code> <i>2-metylxiclohexanon</i>, sự di cư ưu tiên (<code>90.0%</code>) của cacbon bậc hai <code>–CH(CH₃)–</code> tạo <code>0.135 mol</code> <i>6-metyloxepan-2-on</i>; xà phòng hóa bằng <code>NaOH</code> dư cắt liên kết axyl – oxy mở vòng <code>1 : 1</code> không mất nước (giữ nguyên nhóm <code>–OH</code> ancol không tạo muối!) thu được <code>0.135 × 168.0 = 22.68 g</code> <i>natri 6-hiđroxiheptanoat</i>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 4:</b> Trong cùng thí nghiệm ở Bài 4 (oxi hóa <code>0.150 mol</code> <i>(2R)-2-metylxiclohexanon</i> quang hoạt tinh khiết đối quang bằng <code>m-CPBA</code> rồi thủy phân hoàn toàn bằng <code>NaOH</code> dư), hãy xác định công thức cấu tạo, tên IUPAC và khối lượng của <b>muối sản phẩm phụ</b> (<code>10.0%</code> còn lại), đồng thời cho biết cấu hình tuyệt đối <code>(R/S)</code> tại cacbon số 6 của muối sản phẩm chính <i>natri 6-hiđroxiheptanoat</i>!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Cấu tạo và khối lượng muối sản phẩm phụ (10.0% do nhóm metylen –CH₂– ở C₆ dịch chuyển):</b> Oxy chèn vào giữa <code>C₁=O</code> và <code>C₆H₂</code> tạo lacton phụ <i>3-metyloxepan-2-on</i> (<code>0.150 × 10.0% = 0.0150 mol</code>); thủy phân bằng <code>NaOH</code> mở vòng thu được đồng phân <b><i>natri 6-hiđroxi-2-metylhexanoat</i></b> (<code>HO–CH₂–(CH₂)₃–CH(CH₃)–COONa</code>, <code>C₇H₁₃O₃Na, M = 168.0 g/mol</code>).</li><li><b>Hóa lập thể tại tâm di cư C₂ → C₆ của sản phẩm chính:</b> Chuyển vị 1,2 trong trung gian Criegee là quá trình đồng bộ <b>bảo toàn 100% cấu hình lập thể</b>; kiểm tra độ ưu tiên Cahn–Ingold–Prelog từ <code>(2R)</code> (<code>–C(=O)R &gt; –CH₂R &gt; –CH₃ &gt; –H</code>) sang <code>C₆</code> mang <code>–OH</code> (<code>–OH &gt; –CH₂R &gt; –CH₃ &gt; –H</code>) thứ tự <code>1 → 2 → 3</code> giữ nguyên nên sản phẩm chính là <b><code>(6R)</code></b>!</li></ul><div class="math-block">m<sub>muối phụ</sub> = 0.0150 mol × 168.0 g/mol = <b>2.52 g</b> &nbsp;(Cấu hình sản phẩm chính: <b>natri (6R)-6-hiđroxiheptanoat</b>)</div><p><b>Kiểm chứng hóa học:</b> Tổng khối lượng hai muối đồng phân <code>22.68 g + 2.52 g = 25.20 g = 0.150 × 168.0 g</code> bảo toàn vật chất tuyệt đối 100%!</p>'
        }
      }
    }
  });
})();
