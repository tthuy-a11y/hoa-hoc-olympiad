/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — CẤP ĐỘ 3 (LỚP 10–11 CHUYÊN THPT & OLYMPIC KHU VỰC)
   6 Chuyên đề (301..306) × 4 Bài thực chiến = 24 Bài toán hoàn chỉnh
   Nguồn chuẩn: Olympic 30/4 • Duyên hải Bắc Bộ • USNCO • UKChO • Cambridge C3L6
   ========================================================================== */

(function () {
  const frac = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const rxn = (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⟶</span></span>`;
  const eqRxn = (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⇌</span></span>`;

  window.COMPILED_LEVEL_3 = [
    /* ======================================================================
       301: HÌNH HỌC PHÂN TỬ VSEPR, LAI HÓA & Ô MẠNG TINH THỂ LẬP PHƯƠNG
       ====================================================================== */
    {
      id: 301,
      grade: 3,
      domain: 'atom',
      curriculumRank: 1,
      traditions: ['us', 'uk_eu', 'vn'],
      topic: 'Dạng 1: Hình Học Phân Tử VSEPR, Lai Hóa Obitan & Ô Mạng Tinh Thể Lập Phương',
      shortTitle: 'Hình Học Phân Tử VSEPR, Lai Hóa & Ô Mạng Tinh Thể Lập Phương',
      title: 'Khối Lượng Riêng Tinh Thể Đồng (Cu) Mạng Lập Phương Tâm Diện (FCC)',
      exam: 'Olympic 30/4 & USNCO National Exam',
      stars: 4,
      vizId: 'chem_301_vsepr',
      vizTitle: 'Mô Hình 2.5D Ô Mạng Tinh Thể Lập Phương FCC – BCC & Hình Học Phân Tử VSEPR',
      vizGuideHtml: 'Kéo thanh trượt bán kính nguyên tử <code>r</code> hoặc chuyển chế độ mạng <b>FCC / BCC / VSEPR</b> để quan sát lát cắt đường chéo mặt <code>a√2 = 4r</code>.',
      answerUnit: 'g/cm³',
      answerTolerance: { value: 8.96, relTol: 0.008, absTol: 0.03 },
      answerPlaceholder: 'Nhập khối lượng riêng ρ (VD: 8.96)...',
      acceptedAnswers: ['8.96', '8,96'],
      statementHtml: `
        <p>Ở nhiệt độ phòng, đồng kim loại tinh khiết (<code>Cu</code>, khối lượng mol nguyên tử <code>M = 64.0 g/mol</code>) kết tinh theo kiểu mạng <b>lập phương tâm diện (FCC)</b>. Trong một ô mạng cơ sở hình lập phương cạnh <code>a</code>, các tâm nguyên tử <code>Cu</code> nằm tại <code>8</code> đỉnh và tâm của <code>6</code> mặt hình lập phương. Xem các nguyên tử như những quả cầu cứng đồng nhất có bán kính hiệu dụng <code>r = 128 pm</code> (<code>1 pm = 10⁻¹⁰ cm</code>) tiếp xúc khít với nhau dọc theo đường chéo của mỗi mặt bên. Cho hằng số Avogadro <code>Nₐ = 6.022 × 10²³ mol⁻¹</code>.</p>
        <p>Tính khối lượng riêng <code>ρ</code> của tinh thể đồng <code>Cu</code> (theo đơn vị <code>g/cm³</code>, làm tròn đến 2 chữ số thập phân).</p>
      `,
      hints: [
        'Đếm số nguyên tử <code>Z</code> thuộc riêng về một ô mạng cơ sở FCC: mỗi nguyên tử ở đỉnh chung cho 8 ô mạng, mỗi nguyên tử ở tâm mặt chung cho 2 ô mạng.',
        'Xét một mặt vuông cạnh <code>a</code> của ô lập phương FCC: đường chéo mặt dài <code>a√2</code> đi qua 1 quả cầu tâm mặt (<code>2r</code>) và 2 nửa quả cầu ở hai đỉnh đối diện (<code>r + r</code>), suy ra hệ thức tiếp xúc <code>a√2 = 4r</code>.',
        'Đổi <code>a</code> ra đơn vị <code>cm</code> rồi thay vào công thức khối lượng riêng ô mạng cơ sở: <code>ρ = (Z × M) ÷ (Nₐ × a³)</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Tinh thể là sự lặp lại tuần hoàn trong không gian 3 chiều của một <i>ô mạng cơ sở</i> nhỏ nhất. Vì vậy, khối lượng riêng vĩ mô của cả thanh đồng đúng bằng khối lượng riêng vi mô của một ô mạng lập phương cạnh <code>a</code>.</p>
        <ol>
          <li><b>Bước mở khóa 1 (Đếm đóng góp hình học Z):</b> Tách phần thể tích nằm trọn bên trong 6 mặt biên của ô lập phương: <code>8</code> đỉnh đóng góp <code>8 × (1/8) = 1</code> nguyên tử; <code>6</code> tâm mặt đóng góp <code>6 × (1/2) = 3</code> nguyên tử ⇒ <code>Z = 4</code> nguyên tử/ô.</li>
          <li><b>Bước mở khóa 2 (Định vị trục tiếp xúc):</b> Trong mạng FCC, hai đỉnh kề nhau <i>không</i> chạm nhau (<code>a &gt; 2r</code>); hướng đặc khít nhất là đường chéo mặt <code>d = a√2 = 4r</code> ⇒ <code>a = 2√2 · r</code>.</li>
          <li><b>Bước mở khóa 3 (Đồng bộ thứ nguyên):</b> Đổi <code>128 pm = 1.28 × 10⁻⁸ cm</code> trước khi lập phương <code>a³</code> để ra thẳng đơn vị chuẩn <code>g/cm³</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Thông số ô mạng a ★',
          title: 'Phương pháp chuẩn từ cạnh ô mạng cơ sở FCC',
          bodyHtml: `
            <p><b>Bước 1 (Xác định số nguyên tử Z trong 1 ô cơ sở FCC):</b></p>
            <div class="math-block"><code>Z</code> = 8 × ${frac('1', '8')} + 6 × ${frac('1', '2')} = 1 + 3 = 4 (nguyên tử/ô mạng)</div>
            <p><b>Bước 2 (Tính hằng số mạng a từ điều kiện tiếp xúc trên đường chéo mặt):</b> Dọc theo đường chéo mặt hình vuông cạnh <code>a</code>, ba quả cầu tiếp xúc liên tiếp nên:</p>
            <div class="math-block"><code>a√2 = 4r</code> ⇒ <code>a</code> = 2√2 · <code>r</code> = 2√2 × 128 pm ≈ 362.039 pm = 3.62039 × 10⁻⁸ cm</div>
            <p><b>Bước 3 (Tính thể tích ô cơ sở và khối lượng riêng ρ):</b> Thể tích một ô mạng là <code>V<sub>ô</sub> = a³ ≈ (3.62039 × 10⁻⁸)³ ≈ 4.7453 × 10⁻²³ cm³</code>. Khối lượng riêng của tinh thể đồng là:</p>
            <div class="math-block"><code>ρ</code> = ${frac('Z × M', 'Nₐ × a³')} = ${frac('4 × 64.0', '6.022 × 10²³ × 4.7453 × 10⁻²³')} ≈ 8.9585 g/cm³ ≈ <b>8.96 g/cm³</b></div>
            <p><b>Bước 4 (Kiểm chứng thực nghiệm):</b> Giá trị <code>8.96 g/cm³</code> trùng khớp tuyệt đối với khối lượng riêng chuẩn của đồng tinh khiết ở <code>20–25 °C</code> trong sổ tay CRC.</p>
          `
        },
        {
          tab: 'Cách 2: Qua độ đặc khít P',
          title: 'Tính từ độ đặc khít không gian 74.05% của mạng FCC',
          bodyHtml: `
            <p><b>Bước 1 (Độ đặc khít bất biến của mọi mạng FCC):</b> Với <code>Z = 4</code> quả cầu bán kính <code>r</code> trong ô lập phương cạnh <code>a = 2√2 · r</code> (<code>a³ = 16√2 · r³</code>), phần thể tích bị chiếm bởi nguyên tử luôn là hằng số hình học:</p>
            <div class="math-block"><code>P<sub>FCC</sub></code> = ${frac('4 × (4/3)πr³', '16√2 · r³')} = ${frac('π√2', '6')} ≈ 0.74048 (tức 74.05%)</div>
            <p><b>Bước 2 (Khối lượng riêng của riêng một quả cầu nguyên tử Cu):</b> Thể tích 1 quả cầu <code>Cu</code> là <code>V₁ = (4/3)πr³ = (4/3)π(1.28 × 10⁻⁸)³ ≈ 8.7845 × 10⁻²⁴ cm³</code>, còn khối lượng 1 nguyên tử là <code>m₁ = 64.0 ÷ (6.022 × 10²³) ≈ 1.06277 × 10⁻²² g</code>.</p>
            <p><b>Bước 3 (Nhân với hệ số lấp đầy không gian P):</b></p>
            <div class="math-block"><code>ρ</code> = ${frac('m₁', 'V₁')} × <code>P<sub>FCC</sub></code> = 12.098 × 0.74048 ≈ <b>8.96 g/cm³</b></div>
          `
        },
        {
          tab: 'Cách 3: Rút gọn đại số trực tiếp',
          title: 'Khử trung gian làm tròn bằng biểu thức giải tích đóng',
          bodyHtml: `
            <p><b>Bước 1 (Thay trực tiếp a³ = 16√2 · r³ vào công thức ρ):</b> Với <code>Z = 4</code>, hệ số <code>4 ÷ (16√2)</code> rút gọn thành <code>1 ÷ (4√2)</code>:</p>
            <div class="math-block"><code>ρ</code> = ${frac('M', '4√2 · Nₐ · r³')}</div>
            <p><b>Bước 2 (Thay số một bước duy nhất tránh sai số làm tròn lũy tích):</b></p>
            <div class="math-block"><code>ρ</code> = ${frac('64.0', '4√2 × 6.022 × 10²³ × (1.28 × 10⁻⁸)³')} = 8.9585 g/cm³ ≈ <b>8.96 g/cm³</b></div>
          `
        }
      ],
      finalAnswerHtml: 'Khối lượng riêng của tinh thể đồng FCC là <code>ρ = 8.96 g/cm³</code>.',
      answerCalcHtml: '<code>Z = 4</code>; <code>a = 2√2 × 1.28 × 10⁻⁸ cm = 3.6204 × 10⁻⁸ cm</code> ⇒ <code>ρ = (4 × 64.0) ÷ [6.022 × 10²³ × (3.6204 × 10⁻⁸)³] = 8.96 g/cm³</code>.',
      answerVerifyHtml: 'Kiểm tra ngược bán kính từ <code>ρ = 8.96 g/cm³</code>: <code>a = ∛(256 ÷ (8.96 × 6.022 × 10²³)) = 362.0 pm ⇒ r = a√2 ÷ 4 = 128.0 pm</code> (khớp 100% giả thiết).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p><b>1. Nhầm đường tiếp xúc sang cạnh ô mạng (<code>a = 2r</code>) hoặc đường chéo chính (<code>a√3 = 4r</code>):</b> Công thức <code>a = 2r</code> chỉ đúng cho lập phương đơn giản (SC, <code>Z = 1</code>), còn <code>a√3 = 4r</code> chỉ đúng cho lập phương tâm khối (BCC, <code>Z = 2</code>). Với FCC bắt buộc phải dùng đường chéo mặt <code>a√2 = 4r</code>.</p>
        <p><b>2. Bẫy đổi đơn vị picomet sang xentimet:</b> <code>1 pm = 10⁻¹² m = 10⁻¹⁰ cm</code> (rất nhiều học sinh đổi nhầm thành <code>10⁻¹² cm</code> khiến <code>a³</code> lệch tới <code>10⁶</code> lần!).</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Mọi mạng đóng gói cầu đặc khít nhất trong tự nhiên — cả <b>lập phương tâm diện (FCC, thứ tự lớp ABCABC...)</b> lẫn <b>lục phương đặc khít (HCP, thứ tự lớp ABAB...)</b> — đều có số phối trí bằng <code>12</code> và cùng đạt độ đặc khít cực đại theo định lý Kepler–Hales là <code>π√2 / 6 ≈ 74.05%</code>.</p>
      `,

      exam2: {
        title: 'Giải Mã Cặp Electron Tự Do VSEPR Trong Dãy Hợp Chất Khí Hiếm Xenon',
        exam: 'USNCO Local & UKChO Round 1',
        twistSummary: 'Chuyển từ hình học mạng tinh thể sang mô hình lực đẩy cặp electron vỏ hóa trị VSEPR AXₙEₘ của nguyên tố chu kỳ 5 mở rộng bát tử.',
        answerUnit: '',
        answerPlaceholder: 'Nhập mã 3 chữ số 100·E₁ + 10·E₂ + E₃...',
        acceptedAnswers: ['321'],
        statementHtml: `
          <p>Khí hiếm Xenon (<code>Xe</code>, nhóm VIIIA, có <code>8</code> electron ở lớp vỏ hóa trị ngoài cùng) có khả năng mở rộng vỏ hóa trị để tạo thành các phân tử cộng hóa trị bền với nguyên tố độ âm điện cao như Flo (<code>F</code>, có <code>7</code> electron hóa trị, tạo 1 liên kết đơn) và Oxy (<code>O</code>, có <code>6</code> electron hóa trị, tạo liên kết đôi <code>Xe:O</code> bốn electron dùng chung). Xét ba phân tử ở pha khí: <code>XeF₂</code>, <code>XeF₄</code> và <code>XeO₃</code>. Theo thuyết <b>VSEPR</b>, gọi <code>E₁</code>, <code>E₂</code>, <code>E₃</code> lần lượt là số <b>cặp electron không liên kết</b> (<i>lone pairs</i>) định xứ riêng trên nguyên tử trung tâm <code>Xe</code> trong một phân tử <code>XeF₂</code>, <code>XeF₄</code> và <code>XeO₃</code>.</p>
          <p>Tính giá trị biểu thức mã cấu trúc <code>S = 100·E₁ + 10·E₂ + E₃</code>.</p>
        `,
        hints: [
          'Nguyên tử trung tâm <code>Xe</code> có 8 electron hóa trị. Mỗi liên kết đơn <code>Xe–F</code> tiêu tốn 1 electron của <code>Xe</code>, còn mỗi liên kết đôi với <code>O</code> tiêu tốn 2 electron của <code>Xe</code>.',
          'Số cặp electron tự do trên <code>Xe</code> được tính nhanh bằng: <code>E = (8 − số electron Xe góp liên kết) ÷ 2</code>.',
          'Sau khi tìm được <code>E₁, E₂, E₃</code>, ghép thành số tự nhiên 3 chữ số <code>S = 100·E₁ + 10·E₂ + E₃</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Trong mô hình <code>AXₙEₘ</code> của Gillespie–Nyholm, hình dạng thực của phân tử được quyết định bởi tổng số miền mật độ electron <code>SN = n + m</code> quanh nguyên tử trung tâm, trong đó các cặp tự do <code>E</code> chiếm khoảng không gian góc rộng hơn cặp liên kết.</p>
          <ol>
            <li><b>Với <code>XeF₂</code>:</b> <code>Xe</code> dùng <code>2 e</code> tạo 2 liên kết đơn với 2 nguyên tử <code>F</code>, còn dư <code>6 e = 3</code> cặp tự do (<code>AX₂E₃</code>, lai hóa <code>sp³d</code>, ba cặp tự do nằm ở mặt phẳng xích đạo nên phân tử thẳng hàng <code>180°</code>).</li>
            <li><b>Với <code>XeF₄</code>:</b> <code>Xe</code> dùng <code>4 e</code> tạo 4 liên kết đơn, còn dư <code>4 e = 2</code> cặp tự do đối xứng ở hai trục đỉnh bát diện (<code>AX₄E₂</code>, lai hóa <code>sp³d²</code>, hình vuông phẳng).</li>
            <li><b>Với <code>XeO₃</code>:</b> <code>Xe</code> dùng <code>6 e</code> tạo 3 liên kết đôi với <code>3 O</code>, còn dư <code>2 e = 1</code> cặp tự do (<code>AX₃E₁</code>, lai hóa <code>sp³</code>, hình chóp tam giác).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích cấu hình VSEPR của XeF₂):</b> <code>Xe</code> có 8 electron hóa trị, góp 2 electron cho 2 liên kết <code>Xe–F</code> ⇒ còn lại <code>8 − 2 = 6</code> electron chưa tham gia liên kết, tương ứng <code>E₁ = 6 ÷ 2 = 3</code> cặp tự do (công thức <code>AX₂E₃</code>, phân tử thẳng).</p>
          <p><b>Bước 2 (Phân tích cấu hình VSEPR của XeF₄):</b> <code>Xe</code> góp 4 electron cho 4 liên kết <code>Xe–F</code> ⇒ còn lại <code>8 − 4 = 4</code> electron, tương ứng <code>E₂ = 4 ÷ 2 = 2</code> cặp tự do ở vị trí <i>trans</i> (công thức <code>AX₄E₂</code>, vuông phẳng).</p>
          <p><b>Bước 3 (Phân tích cấu hình VSEPR của XeO₃ và tính S):</b> Mỗi nguyên tử <code>O</code> cần 2 electron để tạo nối đôi nên 3 nguyên tử <code>O</code> lấy <code>6</code> electron của <code>Xe</code> ⇒ còn lại <code>8 − 6 = 2</code> electron, tức <code>E₃ = 1</code> cặp tự do (công thức <code>AX₃E₁</code>, chóp tam giác). Thay vào biểu thức:</p>
          <div class="math-block"><code>S</code> = 100 × 3 + 10 × 2 + 1 = <b>321</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức tổng electron hóa trị toàn phân tử):</b> Tổng electron hóa trị của <code>XeF₂</code> là <code>8 + 2×7 = 22 e</code>; trừ đi <code>2 × 8 = 16 e</code> quanh 2 phối tử <code>F</code> (kể cả cặp liên kết) còn dư <code>22 − 16 = 6 e = 3</code> cặp trên <code>Xe</code>. Tương tự: <code>XeF₄</code> có <code>8 + 28 − 32 = 4 e = 2</code> cặp; <code>XeO₃</code> có <code>8 + 18 − 24 = 2 e = 1</code> cặp ⇒ <code>S = 321</code>.</p>
        `,
        finalAnswerHtml: '<code>E₁ = 3, E₂ = 2, E₃ = 1</code> ⇒ Mã cấu trúc <code>S = 321</code>.',
        answerCalcHtml: '<code>E₁(XeF₂) = (8−2)/2 = 3</code>; <code>E₂(XeF₄) = (8−4)/2 = 2</code>; <code>E₃(XeO₃) = (8−6)/2 = 1</code> ⇒ <code>S = 321</code>.',
        answerVerifyHtml: 'Kiểm tra điện tích hình thức trên <code>Xe</code>: ở cả ba công thức Lewis chuẩn với <code>E = 3, 2, 1</code>, điện tích hình thức của <code>Xe</code> đều bằng <code>0</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Đếm nhầm liên kết đôi Xe–O thành 2 miền VSEPR</div>
          <p>Trong VSEPR, một liên kết đôi giữa <code>Xe</code> và <code>O</code> (gồm 1 liên kết <code>σ</code> + 1 liên kết <code>π</code>) chỉ được tính là <b>1 miền không gian electron</b> khi xét lai hóa (nên <code>XeO₃</code> thuộc kiểu <code>AX₃E₁</code> lai hóa <code>sp³</code>), nhưng khi đếm số electron hóa trị đã dùng của <code>Xe</code> thì mỗi nối đôi tiêu tốn <b>2 electron</b> chứ không phải 1!</p>
        `
      },

      exam3: {
        title: 'Bán Kính Nguyên Tử Sắt α-Fe Từ Hằng Số Mạng Lập Phương Tâm Khối (BCC)',
        exam: 'Đề Duyên Hải Bắc Bộ & Cambridge Chemistry Challenge',
        twistSummary: 'Chuyển từ mạng FCC (tiếp xúc theo đường chéo mặt) sang mạng lập phương tâm khối BCC (tiếp xúc theo đường chéo chính không gian 3D).',
        answerUnit: 'pm',
        answerTolerance: { value: 124.1, relTol: 0.005, absTol: 0.2 },
        answerPlaceholder: 'Nhập bán kính r theo pm (VD: 124.1)...',
        acceptedAnswers: ['124.1', '124,1'],
        statementHtml: `
          <p>Ở điều kiện thường, sắt tồn tại ở dạng thù hình <code>α-Fe</code> kết tinh theo mạng <b>lập phương tâm khối (BCC)</b>: các nguyên tử sắt nằm ở <code>8</code> đỉnh và <code>1</code> nguyên tử nằm chính giữa tâm khối lập phương. Trong mạng BCC, quả cầu ở tâm khối tiếp xúc đồng thời với cả <code>8</code> quả cầu ở đỉnh dọc theo đường chéo chính của hình lập phương. Phép đo nhiễu xạ tia X đơn sắc cho biết hằng số mạng của <code>α-Fe</code> là <code>a = 286.6 pm</code> (<code>1 pm = 10⁻¹² m</code>).</p>
          <p>Tính bán kính nguyên tử hiệu dụng <code>r</code> của sắt trong tinh thể <code>α-Fe</code> (theo đơn vị <code>pm</code>, làm tròn đến 1 chữ số thập phân).</p>
        `,
        hints: [
          'Áp dụng định lý Pythagore hai lần trong không gian 3 chiều cho hình lập phương cạnh <code>a</code>: đường chéo đáy là <code>a√2</code>, nên đường chéo chính nối hai đỉnh đối diện qua tâm khối có độ dài <code>D = √(a² + 2a²) = a√3</code>.',
          'Trên đường chéo chính <code>D</code> có 1 quả cầu tâm khối (đường kính <code>2r</code>) tiếp xúc với 2 quả cầu ở hai đỉnh đầu mút (mỗi quả đóng góp bán kính <code>r</code>), nghĩa là <code>D = 4r</code>.',
          'Giải phương trình <code>4r = a√3</code> với <code>a = 286.6 pm</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Vì quả cầu đặt ở tâm khối đẩy nhẹ 8 quả cầu ở đỉnh ra xa nhau, các quả cầu ở đỉnh của mạng BCC <i>không</i> chạm nhau dọc theo cạnh (<code>a &gt; 2r</code>) và cũng <i>không</i> chạm nhau dọc đường chéo mặt (<code>a√2 &gt; 2r</code> nhưng không có cầu tâm mặt).</p>
          <ol>
            <li><b>Trục tiếp xúc duy nhất của BCC:</b> Đường chéo chính không gian đi xuyên tâm ô lập phương có độ dài <code>D = a√3</code> chứa trọn <code>r + 2r + r = 4r</code>.</li>
            <li><b>Độ đặc khít hệ quả:</b> Với <code>Z = 8×(1/8) + 1 = 2</code> nguyên tử/ô, độ đặc khít của BCC là <code>P = π√3 / 8 ≈ 68.02%</code> (thưa hơn FCC 74.05%).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập hệ thức hình học 3D của ô mạng BCC):</b> Xét tam giác vuông tạo bởi một cạnh đứng <code>a</code>, một đường chéo mặt đáy <code>a√2</code> và đường chéo chính <code>D</code> đi qua tâm khối:</p>
          <div class="math-block"><code>D</code> = √(<code>a² + (a√2)²</code>) = <code>a√3</code></div>
          <p><b>Bước 2 (Áp dụng điều kiện tiếp xúc cầu cứng dọc theo đường chéo chính):</b> Quả cầu tâm khối chạm hai quả cầu ở hai đỉnh đối diện nên <code>D = r + 2r + r = 4r</code>.</p>
          <p><b>Bước 3 (Thay số tính bán kính nguyên tử r):</b></p>
          <div class="math-block"><code>r</code> = ${frac('a√3', '4')} = ${frac('286.6 × 1.73205', '4')} = 124.101 pm ≈ <b>124.1 pm</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tọa độ Descartes 3D):</b> Chọn gốc tọa độ tại một đỉnh <code>O(0, 0, 0)</code> của ô mạng, khi đó nguyên tử tâm khối nằm tại <code>I(a/2, a/2, a/2)</code>. Khoảng cách giữa hai tâm nguyên tử tiếp xúc gần nhất là <code>OI = 2r = √[(a/2)² + (a/2)² + (a/2)²] = a√3 / 2 ⇒ r = a√3 / 4 = 124.1 pm</code>.</p>
        `,
        finalAnswerHtml: 'Bán kính nguyên tử sắt trong mạng BCC là <code>r = 124.1 pm</code>.',
        answerCalcHtml: '<code>r = (286.6 × √3) ÷ 4 = 124.101 pm ≈ 124.1 pm</code>.',
        answerVerifyHtml: 'Kiểm tra không chồng lấn trên cạnh: <code>2r = 248.2 pm &lt; a = 286.6 pm</code> (hợp lý tuyệt đối vì hai quả cầu trên cạnh không chạm nhau).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Áp nhầm công thức FCC cho sắt α-Fe</div>
          <p>Sắt có tính đa hình thù hình theo nhiệt độ: ở nhiệt độ thường <code>α-Fe</code> là mạng <b>BCC</b> (<code>4r = a√3</code>), chỉ khi nung trên <code>912 °C</code> mới chuyển pha sang <code>γ-Fe</code> mạng <b>FCC</b> (<code>4r = a√2</code>). Dùng nhầm <code>a√2 / 4</code> sẽ ra kết quả sai <code>101.3 pm</code>!</p>
        `
      },

      exam4: {
        title: 'Độ Đặc Khít Không Gian Của Tinh Thể Bán Dẫn Silic (Si) Kiểu Mạng Kim Cương',
        exam: 'UKChO & Đề Dự Tuyển VChO',
        twistSummary: 'Nâng cấp lên mạng lập phương kiểu kim cương (FCC lồng thêm 4/8 hốc tứ diện, số phối trí 4 lai hóa sp³) — cấu trúc nền tảng của vi mạch bán dẫn.',
        answerUnit: '%',
        answerTolerance: { value: 34.0, relTol: 0.01, absTol: 0.2 },
        answerPlaceholder: 'Nhập độ đặc khít P theo % (VD: 34.0)...',
        acceptedAnswers: ['34', '34.0', '34,0'],
        statementHtml: `
          <p>Tinh thể Silic bán dẫn siêu tinh khiết (<code>Si</code>) kết tinh theo cấu trúc <b>lập phương kiểu kim cương</b>: các nguyên tử <code>Si</code> chiếm toàn bộ các nút của một mạng lập phương tâm diện (<b>FCC</b>) đồng thời chiếm thêm đúng <b>4 trong tổng số 8 hốc tứ diện</b> (tâm của 4 khối lập phương con xen kẽ cạnh <code>a/2</code>) bên trong ô mạng cơ sở cạnh <code>a</code>. Nhờ lai hóa tứ diện đều <code>sp³</code>, mỗi nguyên tử ở hốc tứ diện tiếp xúc khít với 4 nguyên tử bao quanh nó ở khoảng cách bằng <code>1/4</code> đường chéo chính của ô mạng lớn (<code>2r = a√3 / 4</code>). Lấy <code>π = 3.14159</code>.</p>
          <p>Tính độ đặc khít <code>P</code> (phần trăm thể tích ô mạng cơ sở bị chiếm bởi các quả cầu nguyên tử <code>Si</code>, theo đơn vị <code>%</code>, làm tròn đến 1 chữ số thập phân).</p>
        `,
        hints: [
          'Đếm tổng số nguyên tử <code>Z</code> trong 1 ô cơ sở kiểu kim cương: cộng phần đóng góp của khung FCC (<code>4</code> nguyên tử) với <code>4</code> nguyên tử nằm trọn hoàn toàn ở 4 hốc tứ diện bên trong ô.',
          'Từ khoảng cách tiếp xúc <code>2r = a√3 / 4</code>, rút ra bán kính nguyên tử theo cạnh ô mạng: <code>r = a√3 / 8</code>.',
          'Lập tỉ số <code>P = [Z × (4/3)πr³] ÷ a³ × 100%</code>; chú ý <code>a³</code> ở tử và mẫu sẽ tự triệt tiêu hoàn toàn.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Vì sao nước đá và Silic nóng chảy lại co thể tích (chất rắn nhẹ hơn chất lỏng ở lân cận điểm nóng chảy)? Chính vì liên kết cộng hóa trị định hướng tứ diện <code>sp³</code> (số phối trí chỉ bằng <code>4</code> thay vì <code>12</code> như kim loại FCC) tạo ra khung không gian cực kỳ rỗng!</p>
          <ol>
            <li><b>Số nguyên tử/ô:</b> <code>Z = 4 (FCC) + 4 (nội khối) = 8</code> nguyên tử/ô mạng.</li>
            <li><b>Tâm hốc tứ diện:</b> Tọa độ <code>(a/4, a/4, a/4)</code> cách đỉnh <code>(0, 0, 0)</code> một đoạn <code>√[3 × (a/4)²] = a√3 / 4 = 2r ⇒ r = a√3 / 8</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính tổng số nguyên tử Si trong một ô cơ sở kiểu kim cương):</b></p>
          <div class="math-block"><code>Z</code> = 8 × ${frac('1', '8')} + 6 × ${frac('1', '2')} + 4 × 1 = 8 (nguyên tử/ô mạng)</div>
          <p><b>Bước 2 (Biểu diễn thể tích 8 quả cầu theo a³):</b> Từ <code>2r = a√3 ÷ 4</code> suy ra <code>r = a√3 ÷ 8</code>, do đó <code>r³ = (3√3 ÷ 512) · a³</code>. Tổng thể tích 8 quả cầu nguyên tử là:</p>
          <div class="math-block"><code>V<sub>cầu</sub></code> = 8 × ${frac('4', '3')}π<code>r³</code> = ${frac('32π', '3')} × ${frac('3√3', '512')}<code>a³</code> = ${frac('π√3', '16')}<code>a³</code></div>
          <p><b>Bước 3 (Tính độ đặc khít P):</b></p>
          <div class="math-block"><code>P</code> = ${frac('V<sub>cầu</sub>', 'a³')} × 100% = ${frac('π√3', '16')} × 100% ≈ 34.009% ≈ <b>34.0%</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Quy về 1 khối lập phương con cạnh a/2):</b> Chia ô mạng lớn thành 8 khối lập phương con cạnh <code>b = a/2</code>: trung bình có <code>8 ÷ 8 = 1</code> nguyên tử trên mỗi ô con thể tích <code>b³</code>, với đường chéo chính ô con là <code>b√3 = a√3 / 2 = 4r ⇒ r = b√3 / 4</code>. Khi đó <code>P = [(4/3)π(b√3 / 4)³] ÷ b³ = π√3 / 16 ≈ 34.0%</code> (chỉ bằng đúng một nửa độ đặc khít <code>68.0%</code> của BCC!).</p>
        `,
        finalAnswerHtml: 'Độ đặc khít của mạng tinh thể Silic kiểu kim cương là <code>P = 34.0%</code>.',
        answerCalcHtml: '<code>Z = 8</code>; <code>r = a√3 / 8</code> ⇒ <code>P = (π√3 ÷ 16) × 100% = 34.01% ≈ 34.0%</code>.',
        answerVerifyHtml: 'So sánh chuỗi độ đặc khít giảm dần hợp quy luật số phối trí (CN): FCC (<code>CN: 12 → 74.0%</code>) &gt; BCC (<code>CN: 8 → 68.0%</code>) &gt; Lập phương đơn giản (<code>CN: 6 → 52.4%</code>) &gt; Kim cương (<code>CN: 4 → 34.0%</code>).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Tưởng cả 8 hốc tứ diện đều chứa Si</div>
          <p>Một ô mạng FCC có <code>8</code> hốc tứ diện, nhưng trong cấu trúc kim cương (và sphalerit <code>ZnS</code>) chỉ có <b>4 hốc xen kẽ</b> được điền đầy (tạo nên tứ diện chứ không phải lập phương tâm khối quanh mỗi đỉnh). Nếu đếm nhầm <code>Z = 4 + 8 = 12</code> sẽ ra sai <code>51.0%</code>!</p>
        `
      }
    },

    /* ======================================================================
       302: BẢO TOÀN ELECTRON HỖN HỢP QUY ĐỔI Fe–Cu–O–S VỚI HNO₃ / H₂SO₄ ĐẶC
       ====================================================================== */
    {
      id: 302,
      grade: 3,
      domain: 'inorg',
      curriculumRank: 2,
      traditions: ['vn', 'ru_eu'],
      topic: 'Dạng 2: Bảo Toàn Electron & Quy Đổi Nguyên Tử Hỗn Hợp Fe–Cu–O–S Với Axit Oxi Hóa',
      shortTitle: 'Bảo Toàn Electron Hỗn Hợp Quy Đổi Fe–Cu–O–S Với HNO₃',
      title: 'Quy Đổi Nguyên Tử Hỗn Hợp Sắt Và Bốn Oxit Sắt Tác Dụng Với HNO₃ Dư',
      exam: 'Olympic 30/4 & Tuyển Tập Chuyên Hóa ĐHQGHN',
      stars: 4,
      vizId: 'chem_302_redox',
      vizTitle: 'Cân Điện Tử Bảo Toàn Electron & Sơ Đồ Quy Đổi Nguyên Tử Fe – Cu – O – S',
      vizGuideHtml: 'Điều chỉnh lượng oxy hấp thụ hoặc lượng khí khử trên thanh trượt để thấy cán cân <code>∑n<sub>e</sub>(nhường) = ∑n<sub>e</sub>(nhận)</code> luôn thăng bằng bất chấp số giai đoạn trung gian.',
      answerUnit: 'g',
      answerTolerance: { value: 21.6, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập khối lượng hỗn hợp X (VD: 21.6)...',
      acceptedAnswers: ['21.6', '21,6'],
      statementHtml: `
        <p>Đốt nóng <code>16.8 gam</code> bột sắt nguyên chất (<code>Fe = 56</code>) trong không khí khô một thời gian, thu được <code>m gam</code> hỗn hợp rắn <code>X</code> gồm <code>4</code> chất: <code>Fe</code> dư, <code>FeO</code>, <code>Fe₃O₄</code> và <code>Fe₂O₃</code>. Hòa tan hoàn toàn hỗn hợp <code>X</code> vào lượng dư dung dịch <code>HNO₃</code> loãng đun nóng, sau phản ứng thu được dung dịch chỉ chứa muối <code>Fe(NO₃)₃</code> và <code>2.479 L</code> khí <code>NO</code> duy nhất (sản phẩm khử duy nhất của <code>N⁺⁵</code>, đo ở điều kiện chuẩn <code>25 °C, 1 bar</code> với thể tích mol khí <code>24.79 L/mol</code>). Cho <code>O = 16</code>.</p>
        <p>Tính khối lượng <code>m</code> của hỗn hợp rắn <code>X</code> (theo đơn vị <code>g</code>).</p>
      `,
      hints: [
        'Đừng viết phương trình cho từng oxit <code>FeO, Fe₃O₄, Fe₂O₃</code>! Hãy nhìn trạng thái đầu và trạng thái cuối của cả chuỗi 2 thí nghiệm: ban đầu chỉ có đơn chất <code>Fe⁰</code> và <code>O₂⁰</code>; cuối cùng sắt lên hết <code>Fe⁺³</code>, oxy xuống hết <code>O⁻²</code> và nitơ từ <code>N⁺⁵</code> xuống <code>N⁺²</code> (<code>NO</code>).',
        'Quy đổi hỗn hợp <code>X</code> thành hai thành phần nguyên tử: <code>0.30 mol Fe</code> và <code>x mol O</code> (với <code>m = 16.8 + 16x</code>).',
        'Viết phương trình bảo toàn electron toàn trình: <code>3 · n(Fe) = 2 · n(O) + 3 · n(NO)</code> để giải ra ngay <code>x = n(O)</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Số electron trao đổi chỉ phụ thuộc vào trạng thái số oxi hóa đầu và cuối (giống hàm trạng thái trong nhiệt động học), hoàn toàn không phụ thuộc vào việc oxy phân bố thành bao nhiêu loại oxit sắt trung gian trong <code>X</code>!</p>
        <ol>
          <li><b>Điểm mở khóa 1 (Quy đổi nguyên tử):</b> Cắt toàn bộ liên kết trong <code>X</code> thành <code>Fe⁰</code> (<code>16.8 ÷ 56 = 0.30 mol</code>) và nguyên tử <code>O⁰</code> (<code>x mol</code>).</li>
          <li><b>Điểm mở khóa 2 (Cân bằng thu – phát electron toàn trình):</b> Nguồn phát electron duy nhất từ đầu đến cuối là <code>Fe⁰ → Fe⁺³ + 3e</code> (<code>0.90 mol e</code>). Hai nơi nhận số electron đó là oxy không khí (<code>O⁰ + 2e → O⁻²</code>) và axit nitric (<code>N⁺⁵ + 3e → N⁺²</code> trong <code>0.10 mol NO</code>).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy đổi (Fe, O) + BTe ★',
          title: 'Phương pháp quy đổi nguyên tử và bảo toàn electron toàn trình',
          bodyHtml: `
            <p><b>Bước 1 (Tính số mol các chất đã biết):</b></p>
            <div class="math-block"><code>n(Fe)</code> = ${frac('16.8', '56')} = 0.30 mol; &nbsp;&nbsp; <code>n(NO)</code> = ${frac('2.479', '24.79')} = 0.10 mol</div>
            <p><b>Bước 2 (Quy đổi hỗn hợp X và xét các quá trình thay đổi số oxi hóa từ đầu đến cuối):</b> Quy đổi <code>X</code> thành <code>0.30 mol Fe</code> và <code>x mol O</code>:</p>
            <div class="math-block">Nhường e: &nbsp; <code>Fe⁰</code> ${rxn('')} <code>Fe⁺³ + 3e</code> &nbsp; (0.30 → 0.90 mol e)<br/>Nhận e: &nbsp; <code>O⁰ + 2e</code> ${rxn('')} <code>O⁻²</code> &nbsp; (x → 2x mol e) &nbsp; và &nbsp; <code>N⁺⁵ + 3e</code> ${rxn('')} <code>N⁺² (NO)</code> &nbsp; (0.10 → 0.30 mol e)</div>
            <p><b>Bước 3 (Bảo toàn electron và tính khối lượng m):</b></p>
            <div class="math-block">0.90 = 2<code>x</code> + 0.30 ⇒ <code>x</code> = 0.30 mol ⇒ <code>m</code> = 16.8 + 0.30 × 16 = <b>21.6 g</b></div>
          `
        },
        {
          tab: 'Cách 2: Ghép hợp thức tương đương',
          title: 'Nhận diện tỉ lệ mol Fe : O = 1 : 1 tương đương FeO',
          bodyHtml: `
            <p><b>Bước 1 (Tìm hiệu số electron mà X nhường cho HNO₃):</b> Bản thân hỗn hợp <code>X</code> khi gặp <code>HNO₃</code> chỉ nhường đúng lượng electron bằng lượng <code>NO</code> nhận: <code>n<sub>e</sub>(X → HNO₃) = 3 × 0.10 = 0.30 mol</code>.</p>
            <p><b>Bước 2 (So với tổng khả năng nhường của Fe ban đầu):</b> Vì <code>0.30 mol Fe</code> có tổng vốn <code>0.90 mol e</code> nhưng khi ở trong <code>X</code> chỉ còn nhường tiếp <code>0.30 mol e</code> để lên <code>Fe⁺³</code>, nên số oxi hóa trung bình của sắt trong <code>X</code> đúng bằng <code>+3 − (0.30 ÷ 0.30) = +2</code>!</p>
            <p><b>Bước 3 (Tính trực tiếp khối lượng):</b> Toàn bộ hỗn hợp <code>X</code> tương đương về mặt thành phần nguyên tố với đúng <code>0.30 mol FeO</code> (<code>M = 72 g/mol</code>) ⇒ <code>m = 0.30 × 72 = <b>21.6 g</b></code>.</p>
          `
        },
        {
          tab: 'Cách 3: Bảo toàn H⁺ và nguyên tố',
          title: 'Kiểm chứng qua phương trình ion thu gọn với H⁺ và NO₃⁻',
          bodyHtml: `
            <p><b>Bước 1 (Liên hệ số mol HNO₃ phản ứng):</b> Muối cuối là <code>0.30 mol Fe(NO₃)₃</code> (chứa <code>0.90 mol N</code>) + <code>0.10 mol NO</code> ⇒ tổng <code>n(HNO₃ phản ứng) = n(H⁺) = 1.00 mol</code>.</p>
            <p><b>Bước 2 (Phân bổ H⁺ tạo nước):</b> Công thức phân bổ proton kinh điển cho phản ứng với <code>HNO₃</code> tạo khí <code>NO</code> là <code>n(H⁺) = 4·n(NO) + 2·n(O trong oxit)</code>:</p>
            <div class="math-block">1.00 = 4 × 0.10 + 2 · <code>n(O)</code> ⇒ <code>n(O)</code> = 0.30 mol ⇒ <code>m</code> = 16.8 + 4.8 = <b>21.6 g</b></div>
          `
        }
      ],
      finalAnswerHtml: 'Khối lượng hỗn hợp oxit và sắt <code>X</code> là <code>m = 21.6 g</code>.',
      answerCalcHtml: '<code>2·n(O) = 3·n(Fe) − 3·n(NO) = 3(0.30) − 3(0.10) = 0.60 ⇒ n(O) = 0.30 mol ⇒ m = 16.8 + 0.30×16 = 21.6 g</code>.',
      answerVerifyHtml: 'Thử với một tổ hợp cụ thể của <code>X</code>: <code>0.10 mol Fe</code> + <code>0.10 mol Fe₂O₃</code> có <code>m = 5.6 + 16.0 = 21.6 g</code>; khi gặp <code>HNO₃</code> dư chỉ có <code>0.10 mol Fe</code> khử <code>HNO₃</code> tạo đúng <code>0.10 mol NO</code> (khớp 100%).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p><b>1. Quên thể tích mol khí ở điều kiện chuẩn mới (GDPT 2018 / IUPAC):</b> Ở <code>25 °C (298.15 K)</code> và <code>1 bar (100 kPa)</code>, 1 mol khí lý tưởng chiếm <code>24.79 L</code> chứ không phải <code>22.4 L</code> (đktc cũ ở <code>0 °C, 1 atm</code>).</p>
        <p><b>2. Viết thiếu trạng thái cuối của Sắt:</b> Đề cho <code>HNO₃</code> <i>dư</i> nên toàn bộ sắt bắt buộc lên <code>Fe³⁺</code>; nếu <code>Fe</code> dư sau phản ứng (axit thiếu) thì muối thu được phải là <code>Fe²⁺</code>!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Kỹ thuật quy đổi <code>m = m<sub>Fe</sub> + m<sub>O</sub></code> dẫn tới công thức tổng quát nổi tiếng cho mọi bài toán sắt – oxit sắt tan hết trong <code>HNO₃</code> dư: <code>m<sub>Fe</sub> = 0.7 · m<sub>X</sub> + 5.6 · n<sub>e</sub>(khí)</code>. Kiểm tra: <code>0.7 × 21.6 + 5.6 × 0.30 = 15.12 + 1.68 = 16.80 g</code>!</p>
      `,

      exam2: {
        title: 'Quy Đổi Hỗn Hợp Sunfua Fe – Cu – S Trong Dung Dịch H₂SO₄ Đặc Nóng Dư',
        exam: 'Trại Hè Hùng Vương & Mendeleev IMChO Vòng 1',
        twistSummary: 'Mở rộng hệ quy đổi lên 3 nguyên tố (Fe, Cu, S), trong đó lưu huỳnh trong hỗn hợp rắn bị oxi hóa lên mức +6 còn lưu huỳnh của axit bị khử về +4 (SO₂).',
        answerUnit: 'mol',
        answerTolerance: { value: 1.15, relTol: 0.005, absTol: 0.01 },
        answerPlaceholder: 'Nhập số mol khí SO₂ (VD: 1.15)...',
        acceptedAnswers: ['1.15', '1,15'],
        statementHtml: `
          <p>Hòa tan hoàn toàn <code>25.6 gam</code> hỗn hợp khoáng vật sunfua <code>Y</code> gồm <code>FeS</code>, <code>FeS₂</code>, <code>CuS</code>, <code>Cu₂S</code> và <code>S</code> tự do (biết trong <code>25.6 gam Y</code> có chứa đúng <code>0.20 mol</code> nguyên tử <code>Fe</code> và <code>0.10 mol</code> nguyên tử <code>Cu</code>) vào dung dịch <code>H₂SO₄</code> đặc, nóng, lấy dư. Sau khi phản ứng kết thúc hoàn toàn, dung dịch chỉ chứa các muối sunfat <code>Fe₂(SO₄)₃</code>, <code>CuSO₄</code> và <code>H₂SO₄</code> dư, đồng thời thoát ra duy nhất khí <code>SO₂</code>. Cho nguyên tử khối: <code>Fe = 56, Cu = 64, S = 32</code>.</p>
          <p>Tính tổng số mol khí <code>SO₂</code> thoát ra khỏi dung dịch (theo đơn vị <code>mol</code>).</p>
        `,
        hints: [
          'Quy đổi <code>25.6 gam Y</code> về ba đơn chất nguyên tử <code>Fe (0.20 mol)</code>, <code>Cu (0.10 mol)</code> và <code>S (z mol)</code>. Dùng bảo toàn khối lượng tìm ngay <code>z</code>.',
          'Chọn quy chiếu số oxi hóa thống nhất: coi toàn bộ <code>S⁰</code> trong <code>Y</code> nhường <code>6e</code> lên <code>S⁺⁶</code> (nằm trong <code>SO₄²⁻</code>), và mọi phân tử <code>SO₂</code> bay ra đều do <code>S⁺⁶</code> nhận <code>2e</code> tạo thành.',
          'Thiết lập <code>2 · n(SO₂) = 3·n(Fe) + 2·n(Cu) + 6·n(S)</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Nhiều học sinh băn khoăn: <i>"Lưu huỳnh từ <code>Y</code> thực tế dừng ở <code>SO₂ (+4)</code> hay lên tận <code>SO₄²⁻ (+6)</code>?"</i>. Sự thật kỳ diệu của bảo toàn electron là: dù bạn giả sử <code>S⁰ → S⁺⁶ + 6e</code> hay <code>S⁰ → S⁺⁴ + 4e</code> thì tổng số mol khí <code>SO₂</code> thu được vẫn <b>bất biến tuyệt đối</b>!</p>
          <ol>
            <li><b>Tìm <code>n(S)</code> trong Y:</b> <code>m(S) = 25.6 − (0.20×56 + 0.10×64) = 25.6 − 17.6 = 8.0 g ⇒ n(S) = 0.25 mol</code>.</li>
            <li><b>Tổng electron nhường lên mức cực đại:</b> <code>0.20×3 + 0.10×2 + 0.25×6 = 2.30 mol e</code> ⇒ <code>n(SO₂) = 2.30 ÷ 2 = 1.15 mol</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Quy đổi hỗn hợp Y và bảo toàn khối lượng tìm số mol S):</b></p>
          <div class="math-block"><code>m(S)</code> = 25.6 − (0.20 × 56 + 0.10 × 64) = 25.6 − 17.6 = 8.0 g ⇒ <code>n(S)</code> = ${frac('8.0', '32')} = 0.25 mol</div>
          <p><b>Bước 2 (Thiết lập bảo toàn electron với mốc cuối S⁺⁶ và sản phẩm khử duy nhất S⁺⁴):</b></p>
          <div class="math-block">∑<code>n<sub>e</sub>(nhường)</code> = 3·<code>n(Fe)</code> + 2·<code>n(Cu)</code> + 6·<code>n(S)</code> = 3(0.20) + 2(0.10) + 6(0.25) = 2.30 mol</div>
          <p><b>Bước 3 (Tính số mol khí SO₂):</b> Quá trình khử <code>S⁺⁶ + 2e ⟶ S⁺⁴ (SO₂)</code> cho ta:</p>
          <div class="math-block"><code>n(SO₂)</code> = ${frac('2.30', '2')} = <b>1.15 mol</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Coi S⁰ trong Y chỉ lên thẳng SO₂):</b> Nếu coi <code>0.25 mol S⁰</code> trong <code>Y</code> chuyển thành <code>0.25 mol SO₂</code> và nhường <code>4 × 0.25 = 1.00 mol e</code>, thì tổng electron nhường cho axit <code>H₂SO₄</code> là <code>0.60 + 0.20 + 1.00 = 1.80 mol e</code>, khử <code>H₂SO₄</code> sinh ra <code>1.80 ÷ 2 = 0.90 mol SO₂</code>. Cộng hai nguồn <code>SO₂</code> lại: <code>0.25 + 0.90 = <b>1.15 mol</b></code> (khớp tuyệt đối!).</p>
        `,
        finalAnswerHtml: 'Số mol khí <code>SO₂</code> thoát ra là <code>1.15 mol</code>.',
        answerCalcHtml: '<code>n(S) = (25.6 − 17.6)/32 = 0.25 mol</code> ⇒ <code>n(SO₂) = (0.20×3 + 0.10×2 + 0.25×6) ÷ 2 = 1.15 mol</code>.',
        answerVerifyHtml: 'Thử tổ hợp cụ thể: <code>0.10 mol FeS₂</code> + <code>0.10 mol Fe</code> + <code>0.05 mol CuS</code> + <code>0.05 mol Cu</code> có đúng <code>0.20 Fe, 0.10 Cu, 0.25 S</code> (<code>25.6 g</code>), viết từng phương trình cộng lại ra đúng <code>1.15 mol SO₂</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Trộn lẫn hai quy ước số oxi hóa của Lưu huỳnh</div>
          <p>Nếu đã cho <code>S⁰ → S⁺⁴ + 4e</code> thì <b>phải cộng thêm</b> <code>0.25 mol SO₂</code> sinh ra từ chính nguyên tử <code>S</code> đó! Sai lầm phổ biến nhất là viết <code>S⁰ → S⁺⁴ + 4e</code> nhưng lại quên cộng <code>0.25 mol</code> này (chỉ lấy <code>1.80 ÷ 2 = 0.90 mol</code>). Quy ước đưa toàn bộ lên <code>S⁺⁶ + 6e</code> ở Cách 1 an toàn tuyệt đối vì tự động gộp mọi <code>SO₂</code> về một mối!</p>
        `
      },

      exam3: {
        title: 'Phát Hiện Muối Amoni NH₄NO₃ Ẩn Khi Kim Loại Mạnh Khử HNO₃ Loãng',
        exam: 'Đề Duyên Hải Bắc Bộ & HSG Cấp Tỉnh',
        twistSummary: 'Khi kim loại hoạt động mạnh (Mg, Zn, Al) gặp HNO₃ loãng, độ hụt electron giữa kim loại nhường và khí nhận tố cáo sự hiện diện âm thầm của muối NH₄NO₃ trong dung dịch.',
        answerUnit: 'g',
        answerTolerance: { value: 50.1, relTol: 0.005, absTol: 0.08 },
        answerPlaceholder: 'Nhập khối lượng muối khan m (VD: 50.1)...',
        acceptedAnswers: ['50.1', '50,1'],
        statementHtml: `
          <p>Hòa tan hoàn toàn <code>11.3 gam</code> hỗn hợp hai kim loại gồm <code>0.20 mol Mg</code> (<code>Mg = 24</code>) và một lượng bột kẽm <code>Zn</code> (<code>Zn = 65</code>) vào dung dịch <code>HNO₃</code> loãng lấy vừa đủ. Sau khi kim loại tan hết, thu được dung dịch <code>Z</code> (không còn <code>HNO₃</code> dư) và hỗn hợp khí gồm <code>0.04 mol NO</code> cùng <code>0.04 mol N₂O</code> (không còn chất khí nào khác thoát ra). Cô cạn cẩn thận dung dịch <code>Z</code> ở áp suất thấp để muối không bị nhiệt phân, thu được <code>m gam</code> hỗn hợp muối khan. Cho <code>H = 1, N = 14, O = 16</code>.</p>
          <p>Tính tổng khối lượng muối khan <code>m</code> có trong dung dịch <code>Z</code> (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Tính khối lượng và số mol của <code>Zn</code> từ tổng khối lượng <code>11.3 gam</code>, sau đó tính tổng số mol electron mà <code>Mg</code> và <code>Zn</code> đã nhường.',
          'Tính tổng số mol electron mà hai khí <code>NO</code> (nhận <code>3e</code>) và <code>N₂O</code> (nhận <code>8e</code> cho mỗi phân tử <code>N₂O</code>) đã nhận, rồi so sánh với số mol electron kim loại nhường!',
          'Phần electron chênh lệch chính là electron khử <code>N⁺⁵</code> xuống <code>N⁻³</code> tạo muối <code>NH₄NO₃</code> (<code>N⁺⁵ + 8e → N⁻³</code>). Đừng quên cộng khối lượng của cả <code>NH₄NO₃</code> (<code>M = 80</code>) vào muối khan!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Đề bài chỉ nói <i>"không còn chất khí nào khác thoát ra"</i> chứ <b>không hề nói</b> <i>"NO và N₂O là các sản phẩm khử duy nhất"</i>! Với <code>Mg, Al, Zn</code>, phản ứng khử sâu <code>N⁺⁵ + 8e → NH₄⁺</code> nằm lại trong dung dịch là bẫy kinh điển bậc nhất của Hóa vô cơ Việt Nam.</p>
          <ol>
            <li><b>Kiểm toán electron ngay lập tức:</b> <code>n(Zn) = (11.3 − 4.8) ÷ 65 = 0.10 mol</code> ⇒ <code>n<sub>e</sub>(KL) = 2×0.20 + 2×0.10 = 0.60 mol</code>.</li>
            <li><b>Đối chiếu phần khí:</b> <code>n<sub>e</sub>(khí) = 3×0.04 + 8×0.04 = 0.44 mol &lt; 0.60 mol</code> ⇒ Thiếu hụt <code>0.16 mol e</code> ⇒ Bắt buộc có <code>n(NH₄NO₃) = 0.16 ÷ 8 = 0.02 mol</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tìm số mol Zn và tổng số mol electron kim loại nhường):</b></p>
          <div class="math-block"><code>m(Zn)</code> = 11.3 − 0.20 × 24 = 6.5 g ⇒ <code>n(Zn)</code> = ${frac('6.5', '65')} = 0.10 mol<br/>∑<code>n<sub>e</sub>(nhường)</code> = 2·<code>n(Mg)</code> + 2·<code>n(Zn)</code> = 2(0.20) + 2(0.10) = 0.60 mol</div>
          <p><b>Bước 2 (Chứng minh sự tạo thành NH₄NO₃ và tính số mol của nó):</b> Tổng electron hai khí nhận là <code>3·n(NO) + 8·n(N₂O) = 3(0.04) + 8(0.04) = 0.44 mol &lt; 0.60 mol</code>. Vậy có muối <code>NH₄NO₃</code> tạo thành (<code>N⁺⁵ + 8e ⟶ N⁻³</code>):</p>
          <div class="math-block"><code>n(NH₄NO₃)</code> = ${frac('0.60 − 0.44', '8')} = 0.02 mol</div>
          <p><b>Bước 3 (Tính tổng khối lượng muối khan trong Z):</b> Gồm muối nitrat kim loại (<code>m<sub>KL</sub> + 62 · n<sub>e</sub>(KL)</code>) và muối <code>NH₄NO₃</code> (<code>M = 80</code>):</p>
          <div class="math-block"><code>m</code> = (11.3 + 62 × 0.60) + 80 × 0.02 = 48.5 + 1.6 = <b>50.1 g</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Cộng trực tiếp khối lượng từng muối riêng biệt):</b> Dung dịch <code>Z</code> chứa đúng ba muối: <code>0.20 mol Mg(NO₃)₂</code> (<code>M = 148</code>), <code>0.10 mol Zn(NO₃)₂</code> (<code>M = 189</code>) và <code>0.02 mol NH₄NO₃</code> (<code>M = 80</code>). Tổng khối lượng: <code>0.20 × 148 + 0.10 × 189 + 0.02 × 80 = 29.6 + 18.9 + 1.6 = <b>50.1 g</b></code>.</p>
        `,
        finalAnswerHtml: 'Tổng khối lượng muối khan thu được là <code>m = 50.1 g</code>.',
        answerCalcHtml: '<code>n(NH₄NO₃) = (0.60 − 0.44)/8 = 0.02 mol</code> ⇒ <code>m = 11.3 + 62×0.60 + 80×0.02 = 50.1 g</code>.',
        answerVerifyHtml: 'Kiểm tra tổng số mol <code>HNO₃</code> đã phản ứng: <code>n(HNO₃) = 4n(NO) + 10n(N₂O) + 10n(NH₄NO₃) = 0.16 + 0.40 + 0.20 = 0.76 mol</code>; bảo toàn nguyên tố Nitơ trong muối + khí: <code>(0.60 + 2×0.02) + (0.04 + 2×0.04) = 0.64 + 0.12 = 0.76 mol</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Áp công thức nhanh m<sub>muối</sub> = m<sub>KL</sub> + 62·n<sub>e</sub>(khí) một cách máy móc</div>
          <p>Nếu không kiểm tra bảo toàn electron của kim loại mà áp thẳng <code>m = 11.3 + 62 × 0.44 = 38.58 g</code> thì bạn vừa đánh rơi phần gốc <code>NO₃⁻</code> gắn với <code>0.16 mol e</code> còn lại, vừa đánh rơi hoàn toàn <code>1.6 g NH₄NO₃</code>! Ngoài ra nhớ rằng 1 phân tử <code>N₂O</code> có <b>2 nguyên tử Nitơ</b> từ <code>+5</code> xuống <code>+1</code> nên nhận <code>2 × 4 = 8e</code> (không phải <code>4e</code>).</p>
        `
      },

      exam4: {
        title: 'Hỗn Hợp Fe₃O₄ – Cu – Fe(NO₃)₂ Trong HCl Tiếp Nối Bởi AgNO₃ Dư (Bẫy Tái Sinh H⁺ + NO₃⁻)',
        exam: 'Đề Olympic 30/4 Huy Chương Vàng & Dự Tuyển VChO',
        twistSummary: 'Đỉnh cao tư duy ion thu gọn: H⁺ còn dư nhẹ sau giai đoạn 1 sẽ phối hợp với ion NO₃⁻ mới đưa vào từ AgNO₃ ở giai đoạn 2 để tiếp tục oxi hóa Fe²⁺ trước khi Ag⁺ kịp kết tủa Ag!',
        answerUnit: 'g',
        answerTolerance: { value: 216.02, relTol: 0.004, absTol: 0.15 },
        answerPlaceholder: 'Nhập tổng khối lượng kết tủa (VD: 216.02)...',
        acceptedAnswers: ['216.02', '216,02'],
        statementHtml: `
          <p>Hòa tan hoàn toàn hỗn hợp rắn gồm <code>0.12 mol Fe₃O₄</code>, <code>0.15 mol Cu</code> và <code>0.05 mol Fe(NO₃)₂</code> vào dung dịch chứa đúng <code>1.40 mol HCl</code>, đun nhẹ đến khi phản ứng kết thúc thu được dung dịch <code>X</code> (không còn chất rắn không tan) và chỉ thoát ra một khí <code>NO</code> duy nhất (sản phẩm khử duy nhất của <code>NO₃⁻</code>). Nhỏ tiếp lượng dư dung dịch <code>AgNO₃</code> vào dung dịch <code>X</code>, khuấy đều cho tới khi mọi phản ứng xảy ra hoàn toàn (sản phẩm khử của <code>NO₃⁻</code> nếu có tiếp tục thoát ra vẫn chỉ là khí <code>NO</code>), thu được <code>m gam</code> kết tủa gồm <code>AgCl</code> và bạc kim loại <code>Ag</code>. Cho nguyên tử khối: <code>Ag = 108, Cl = 35.5</code>.</p>
          <p>Tính tổng khối lượng kết tủa <code>m</code> thu được ở cuối thí nghiệm (theo đơn vị <code>g</code>, lấy đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Tính lượng <code>H⁺</code> đã tiêu thụ ở giai đoạn 1 để hòa tan hết oxy trong <code>Fe₃O₄</code> (<code>2H⁺ + O²⁻ → H₂O</code>) và khử hết <code>0.10 mol NO₃⁻</code> ban đầu (<code>4H⁺ + NO₃⁻ + 3e → NO + 2H₂O</code>). Kiểm tra xem trong dung dịch <code>X</code> còn dư <code>H⁺</code> hay không!',
          'Trong dung dịch <code>X</code> còn dư <code>0.04 mol H⁺</code>! Khi đổ <code>AgNO₃</code> dư vào <code>X</code>, chính <code>AgNO₃</code> cung cấp lại ion <code>NO₃⁻</code> dư để kết hợp với <code>0.04 mol H⁺</code> sinh thêm một đợt khí <code>NO</code> thứ hai trước khi <code>Ag⁺</code> khử phần <code>Fe²⁺</code> còn lại!',
          'Dùng bảo toàn electron toàn trình cho cả 2 giai đoạn (cuối cùng toàn bộ sắt đều lên <code>Fe³⁺</code>, đồng lên <code>Cu²⁺</code>): <code>n<sub>e</sub>(hỗn hợp nhường lên max) = 3·n(NO tổng cả 2 đợt) + n(Ag)</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Đây là bài toán phân hóa số 1 trong các kỳ thi Chuyên &amp; Quốc gia vì người giải rất dễ quên rằng <code>AgNO₃</code> không chỉ mang đến <code>Ag⁺</code> mà còn mang đến <b><code>NO₃⁻</code> dư</b>! Hễ trong dung dịch <code>X</code> còn cả <code>Fe²⁺</code> và <code>H⁺ dư</code>, cặp oxi hóa mạnh <code>H⁺ + NO₃⁻</code> (<code>E° = +0.96 V</code>) sẽ ưu tiên oxi hóa <code>Fe²⁺</code> mạnh hơn <code>Ag⁺</code> (<code>E° = +0.80 V</code>) và dù thứ tự thế nào thì cuối cùng mọi <code>Fe²⁺</code> và <code>H⁺</code> đều hết sạch!</p>
          <ol>
            <li><b>Tổng lượng NO của cả hai giai đoạn:</b> Giai đoạn 1 hết <code>0.10 mol NO₃⁻</code> (tốn <code>0.40 mol H⁺</code>) + hòa tan <code>0.48 mol O</code> (tốn <code>0.96 mol H⁺</code>) ⇒ còn dư <code>1.40 − 1.36 = 0.04 mol H⁺</code>. Sang giai đoạn 2, <code>0.04 mol H⁺</code> gặp <code>NO₃⁻</code> mới sinh thêm <code>0.04 ÷ 4 = 0.01 mol NO</code> ⇒ Tổng <code>n(NO) = 0.11 mol</code>!</li>
            <li><b>Bảo toàn electron một dòng duy nhất:</b> Toàn bộ hỗn hợp đầu lên <code>Fe³⁺, Cu²⁺</code> nhường <code>0.12×1 + 0.15×2 + 0.05×1 = 0.47 mol e</code>. Trừ đi <code>3 × 0.11 = 0.33 mol e</code> cho <code>NO</code>, còn đúng <code>n(Ag) = 0.14 mol</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Kiểm toán H⁺ qua hai giai đoạn để tìm tổng số mol khí NO):</b> Trong hỗn hợp đầu có <code>n(O) = 4 × 0.12 = 0.48 mol</code> và <code>n(NO₃⁻)₁ = 2 × 0.05 = 0.10 mol</code>. Ở giai đoạn 1, lượng <code>H⁺</code> đã dùng là:</p>
          <div class="math-block"><code>n(H⁺)<sub>dùng</sub></code> = 2·<code>n(O)</code> + 4·<code>n(NO₃⁻)₁</code> = 2(0.48) + 4(0.10) = 1.36 mol &lt; 1.40 mol</div>
          <p>Vậy dung dịch <code>X</code> còn dư <code>n(H⁺)<sub>dư</sub> = 1.40 − 1.36 = 0.04 mol</code>. Khi thêm <code>AgNO₃</code> dư vào <code>X</code>, <code>0.04 mol H⁺</code> kết hợp với <code>NO₃⁻</code> mới tạo thêm <code>n(NO)₂ = 0.04 ÷ 4 = 0.01 mol</code> ⇒ Tổng <code>n(NO)<sub>tổng</sub> = 0.10 + 0.01 = 0.11 mol</code>.</p>
          <p><b>Bước 2 (Bảo toàn electron toàn trình tìm số mol Ag kết tủa):</b> Ở cuối thí nghiệm (<code>AgNO₃</code> dư), toàn bộ <code>Fe</code> đều ở mức <code>Fe³⁺</code> và toàn bộ <code>Cu</code> ở mức <code>Cu²⁺</code>. Tổng số mol electron hỗn hợp ban đầu nhường để lên mức tối đa là:</p>
          <div class="math-block">∑<code>n<sub>e</sub>(nhường)</code> = 1·<code>n(Fe₃O₄)</code> + 2·<code>n(Cu)</code> + 1·<code>n(Fe(NO₃)₂)</code> = 0.12 + 0.30 + 0.05 = 0.47 mol</div>
          <div class="math-block"><code>n(Ag)</code> = ∑<code>n<sub>e</sub>(nhường)</code> − 3·<code>n(NO)<sub>tổng</sub></code> = 0.47 − 3 × 0.11 = 0.14 mol</div>
          <p><b>Bước 3 (Tính tổng khối lượng kết tủa AgCl và Ag):</b> Bảo toàn nguyên tố Clo cho <code>n(AgCl) = n(HCl) = 1.40 mol</code> (<code>M<sub>AgCl</sub> = 143.5</code>):</p>
          <div class="math-block"><code>m</code> = 1.40 × 143.5 + 0.14 × 108 = 200.90 + 15.12 = <b>216.02 g</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Giải chi tiết từng ion trong dung dịch X):</b> Tổng <code>n(Fe) = 3(0.12) + 0.05 = 0.41 mol</code>. Trong <code>X</code> có <code>x mol Fe²⁺</code>, <code>y mol Fe³⁺</code>, <code>0.15 mol Cu²⁺</code>, <code>0.04 mol H⁺</code> và <code>1.40 mol Cl⁻</code>. Giải hệ <code>x + y = 0.41</code> và bảo toàn điện tích <code>2x + 3y + 0.30 + 0.04 = 1.40</code> được <code>x = 0.17 mol Fe²⁺</code>, <code>y = 0.24 mol Fe³⁺</code>. Khi thêm <code>AgNO₃</code> dư: <code>3Fe²⁺ + 4H⁺ + NO₃⁻ → 3Fe³⁺ + NO + 2H₂O</code> tiêu thụ mất <code>(3/4)×0.04 = 0.03 mol Fe²⁺</code>; còn lại <code>0.17 − 0.03 = 0.14 mol Fe²⁺</code> khử <code>Ag⁺</code> tạo <code>0.14 mol Ag</code> ⇒ <code>m = 216.02 g</code>!</p>
        `,
        finalAnswerHtml: 'Tổng khối lượng kết tủa <code>AgCl</code> và <code>Ag</code> là <code>m = 216.02 g</code>.',
        answerCalcHtml: '<code>n(AgCl) = 1.40 mol</code>; <code>n(NO)<sub>tổng</sub> = 0.10 + 0.04/4 = 0.11 mol</code> ⇒ <code>n(Ag) = 0.47 − 0.33 = 0.14 mol</code> ⇒ <code>m = 200.90 + 15.12 = 216.02 g</code>.',
        answerVerifyHtml: 'Kiểm tra hai cách độc lập (Bảo toàn electron toàn trình và Bảo toàn điện tích từng giai đoạn) đều hội tụ chính xác tuyệt đối tại <code>n(Ag) = 0.14 mol</code> và <code>m = 216.02 g</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy tử huyệt của Bài 4: Quên 0.04 mol H⁺ dư tái kích hoạt phản ứng với NO₃⁻ của AgNO₃</div>
          <p>90% học sinh tìm được <code>n(Fe²⁺ trong X) = 0.17 mol</code> rồi kết luận vội vàng <code>n(Ag) = 0.17 mol</code> (ra kết quả bẫy <code>219.26 g</code>)! Hãy khắc cốt ghi tâm: trước khi cho <code>AgNO₃</code> vào bất kỳ dung dịch muối clorua/sunfat nào chứa <code>Fe²⁺</code>, <b>luôn phải kiểm tra xem <code>H⁺</code> còn dư không</b>!</p>
        `
      }
    },

    /* ======================================================================
       303: DUNG DỊCH ĐỆM HENDERSON–HASSELBALCH & ĐƯỜNG CONG CHUẨN ĐỘ pH
       ====================================================================== */
    {
      id: 303,
      grade: 3,
      domain: 'analyt',
      curriculumRank: 3,
      traditions: ['us', 'vn', 'asia'],
      topic: 'Dạng 3: Dung Dịch Đệm Henderson–Hasselbalch, Thủy Phân Muối & Đường Cong Chuẩn Độ pH',
      shortTitle: 'Dung Dịch Đệm Henderson–Hasselbalch & Đường Cong Chuẩn Độ pH',
      title: 'Độ Chống Sốc pH Của Hệ Đệm Axetat Khi Thêm Kiềm Mạnh NaOH',
      exam: 'USNCO National & Olympic 30/4',
      stars: 4,
      vizId: 'chem_303_titrat',
      vizTitle: 'Buret Chuẩn Độ Tương Tác, Đổi Màu Chỉ Thị & Đường Cong pH Theo Thể Tích Kiềm',
      vizGuideHtml: 'Kéo thanh trượt thể tích kiềm <code>V(NaOH)</code> nhỏ từ buret để quan sát đồng thời vùng đệm phẳng Henderson–Hasselbalch, bước nhảy pH dựng đứng và màu dung dịch trong bình nón.',
      answerUnit: '',
      answerTolerance: { value: 4.98, relTol: 0.005, absTol: 0.02 },
      answerPlaceholder: 'Nhập giá trị pH sau khi thêm NaOH (VD: 4.98)...',
      acceptedAnswers: ['4.98', '4,98'],
      statementHtml: `
        <p>Ở <code>25 °C</code>, một bình dung dịch đệm sinh hóa thể tích <code>1.00 L</code> được pha từ <code>0.200 mol</code> axit axetic <code>CH₃COOH</code> (có <code>pKₐ = 4.76</code>) và <code>0.200 mol</code> muối natri axetat <code>CH₃COONa</code>. Người ta hòa tan thêm <code>0.050 mol NaOH</code> rắn nguyên chất vào bình dung dịch đệm trên và khuấy đều (coi thể tích dung dịch vẫn giữ nguyên bằng <code>1.00 L</code>).</p>
        <p>Tính giá trị <code>pH</code> của dung dịch thu được sau khi thêm <code>NaOH</code> (làm tròn đến 2 chữ số thập phân).</p>
      `,
      hints: [
        'Tách bài toán làm 2 bước bắt buộc của Hóa phân tích: <b>Bước 1 (Phản ứng hoàn toàn)</b> rồi mới tới <b>Bước 2 (Cân bằng phân li)</b>!',
        'Ion <code>OH⁻</code> từ <code>0.050 mol NaOH</code> phản ứng một chiều gần như hoàn toàn với thành phần axit của hệ đệm: <code>CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O</code>, làm giảm <code>CH₃COOH</code> và tăng tương ứng <code>CH₃COO⁻</code>.',
        'Thay nồng độ mới của cặp liên hợp vào phương trình Henderson–Hasselbalch: <code>pH = pKₐ + log₁₀([CH₃COO⁻] ÷ [CH₃COOH])</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao dung dịch đệm giữ <code>pH</code> gần như không đổi? Vì nó dự trữ sẵn đồng thời cả "lá chắn axit" (<code>HA</code> để nuốt gọn kiềm lạ <code>OH⁻</code>) lẫn "lá chắn bazơ" (<code>A⁻</code> để nuốt gọn axit lạ <code>H⁺</code>). Khi thêm <code>0.050 mol NaOH</code> vào <code>1.00 L</code> nước tinh khiết, <code>pH</code> nhảy vọt từ <code>7.00</code> lên <code>12.70</code> (<code>+5.70</code> đơn vị); còn trong hệ đệm axetat này, tỉ số <code>[A⁻]/[HA]</code> chỉ dịch nhẹ từ <code>1 : 1</code> sang <code>5 : 3</code> dưới hàm logarit!</p>
        <ol>
          <li><b>Bước 1 (Phản ứng trung hòa định lượng):</b> <code>n(HA)</code> giảm từ <code>0.200</code> xuống <code>0.150 mol</code>; <code>n(A⁻)</code> tăng từ <code>0.200</code> lên <code>0.250 mol</code>.</li>
          <li><b>Bước 2 (Kiểm tra điều kiện Henderson–Hasselbalch):</b> Cả <code>[HA] = 0.150 M</code> và <code>[A⁻] = 0.250 M</code> đều lớn hơn <code>Kₐ ≈ 1.74 × 10⁻⁵</code> trên <code>8000</code> lần nên phương trình Henderson–Hasselbalch chính xác tuyệt đối tới 4 chữ số có nghĩa.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Henderson–Hasselbalch ★',
          title: 'Quy trình 2 bước chuẩn (Phản ứng giới hạn → Cân bằng đệm)',
          bodyHtml: `
            <p><b>Bước 1 (Tính thành phần giới hạn sau phản ứng trung hòa một chiều):</b> Phản ứng <code>CH₃COOH + OH⁻ ⟶ CH₃COO⁻ + H₂O</code> (<code>K = 1/(K<sub>b</sub>) ≈ 1.74 × 10⁹ ≫ 1</code>) xảy ra hoàn toàn:</p>
            <div class="math-block"><code>[CH₃COOH]</code> sau pư = 0.200 − 0.050 = 0.150 M; &nbsp;&nbsp; <code>[CH₃COO⁻]</code> sau pư = 0.200 + 0.050 = 0.250 M</div>
            <p><b>Bước 2 (Áp dụng phương trình đệm Henderson–Hasselbalch):</b> Vì <code>[H⁺] ≈ 10⁻⁵ M ≪ 0.150 M</code> nên nồng độ cân bằng trùng khít với nồng độ sau phản ứng:</p>
            <div class="math-block"><code>pH</code> = <code>pKₐ</code> + log₁₀${frac('[CH₃COO⁻]', '[CH₃COOH]')} = 4.76 + log₁₀${frac('0.250', '0.150')} = 4.76 + log₁₀${frac('5', '3')}</div>
            <p><b>Bước 3 (Thay số kết luận):</b> Với <code>log₁₀(5/3) ≈ +0.22185</code>:</p>
            <div class="math-block"><code>pH</code> = 4.76 + 0.22185 = 4.98185 ≈ <b>4.98</b></div>
          `
        },
        {
          tab: 'Cách 2: Bảng cân bằng ICE trực tiếp',
          title: 'Giải trực tiếp từ biểu thức hằng số phân li axit Kₐ',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập cân bằng phân li từ trạng thái 0.150 M HA và 0.250 M A⁻):</b> Từ <code>pKₐ = 4.76 ⇒ Kₐ = 10⁻⁴·⁷⁶ = 1.7378 × 10⁻⁵</code>. Gọi <code>x = [H⁺]</code>:</p>
            <div class="math-block"><code>Kₐ</code> = ${frac('x · (0.250 + x)', '0.150 − x')} ≈ ${frac('0.250 · x', '0.150')} = 1.7378 × 10⁻⁵</div>
            <p><b>Bước 2 (Tính [H⁺] và suy ra pH):</b></p>
            <div class="math-block"><code>[H⁺]</code> = 1.7378 × 10⁻⁵ × ${frac('3', '5')} = 1.0427 × 10⁻⁵ M ⇒ <code>pH</code> = −log₁₀(1.0427 × 10⁻⁵) = <b>4.98</b></div>
          `
        },
        {
          tab: 'Cách 3: Quan điểm điểm chuẩn độ tương đương',
          title: 'Định vị trên đường cong chuẩn độ 0.400 mol CH₃COOH bằng NaOH',
          bodyHtml: `
            <p><b>Bước 1 (Quy về một phép chuẩn độ duy nhất):</b> Dung dịch ban đầu (<code>0.200 mol HA + 0.200 mol A⁻</code>) chính là điểm <b>nửa tương đương</b> (<code>f = 50%</code>) khi chuẩn độ <code>0.400 mol CH₃COOH</code> bằng <code>0.200 mol NaOH</code> (<code>pH = pKₐ = 4.76</code>).</p>
            <p><b>Bước 2 (Dịch chuyển tỉ phần chuẩn độ f):</b> Thêm tiếp <code>0.050 mol NaOH</code> nâng tổng kiềm lên <code>0.250 mol</code>, tức tỉ phần đã trung hòa là <code>f = 0.250 ÷ 0.400 = 5/8</code>. Trên vùng đệm của mọi axit đơn chức yếu: <code>pH = pKₐ + log₁₀[f ÷ (1 − f)] = 4.76 + log₁₀[(5/8) ÷ (3/8)] = 4.76 + log₁₀(5/3) = <b>4.98</b></code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Giá trị <code>pH</code> của dung dịch đệm sau khi thêm <code>NaOH</code> là <code>pH = 4.98</code>.',
      answerCalcHtml: '<code>pH = 4.76 + log₁₀(0.250 / 0.150) = 4.76 + 0.2218 = 4.98</code>.',
      answerVerifyHtml: 'Kiểm tra sai số xấp xỉ: <code>[H⁺] = 1.04 × 10⁻⁵ M</code> chỉ bằng <code>0.007%</code> của <code>0.150 M</code> (nhỏ hơn ngưỡng 5% tới 700 lần!).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p><b>1. Viết ngược tỉ số logarit trong phương trình Henderson–Hasselbalch:</b> Luôn nhớ quy tắc dấu vật lý: càng nhiều <b>Bazơ</b> <code>[A⁻]</code> thì <code>pH</code> càng <b>cao</b>, nên <code>[Bazơ liên hợp]</code> bắt buộc phải nằm trên <b>tử số</b>: <code>pH = pKₐ + log₁₀([Bazơ] / [Axit])</code>!</p>
        <p><b>2. Quên tăng nồng độ bazơ liên hợp:</b> Một số bạn chỉ trừ <code>0.200 − 0.050 = 0.150</code> cho axit mà quên cộng <code>0.200 + 0.050 = 0.250</code> cho muối axetat mới sinh ra.</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Đệm năng (<i>buffer capacity</i> <code>β = dn<sub>OH</sub> / dpH</code>) đạt cực đại đúng tại <code>pH = pKₐ</code> (khi <code>[A⁻] = [HA]</code>) và hoạt động hiệu quả nhất trong dải <code>pH = pKₐ ± 1</code> (tỉ lệ nồng độ từ <code>1:10</code> đến <code>10:1</code>).</p>
      `,

      exam2: {
        title: 'Tính pH Tại Điểm Tương Đương Khi Chuẩn Độ Axit Fomic Bằng NaOH',
        exam: 'USNCO Local & IJSO Quốc Tế',
        twistSummary: 'Tại điểm tương đương của phép chuẩn độ axit yếu bằng bazơ mạnh, pH KHÔNG bằng 7.00 mà lớn hơn 7 do sự thủy phân của bazơ liên hợp kèm hiệu ứng pha loãng đôi thể tích!',
        answerUnit: '',
        answerTolerance: { value: 8.22, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập pH tại điểm tương đương (VD: 8.22)...',
        acceptedAnswers: ['8.22', '8,22'],
        statementHtml: `
          <p>Trong phòng thí nghiệm ở <code>25 °C</code> (tích số ion của nước <code>K<sub>w</sub> = 1.00 × 10⁻¹⁴</code>), học sinh dùng buret nhỏ dung dịch chuẩn <code>NaOH 0.100 M</code> vào bình tam giác chứa <code>25.0 mL</code> dung dịch axit fomic <code>HCOOH 0.100 M</code> (hằng số phân li axit <code>Kₐ = 1.80 × 10⁻⁴</code>). Coi thể tích dung dịch sau khi trộn bằng tổng thể tích các dung dịch đem trộn.</p>
          <p>Tính giá trị <code>pH</code> của dung dịch trong bình tam giác ngay tại <b>điểm tương đương</b> (làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Tại điểm tương đương, số mol <code>NaOH</code> nhỏ vào vừa đúng bằng số mol <code>HCOOH</code> ban đầu ⇒ Cần dùng bao nhiêu mL <code>NaOH 0.100 M</code> và tổng thể tích dung dịch lúc đó là bao nhiêu mL?',
          'Đừng quên pha loãng: toàn bộ <code>HCOOH</code> đã chuyển thành muối <code>HCOONa</code> có nồng độ mới <code>C = 0.0500 M</code> (giảm đi một nửa vì thể tích tăng gấp đôi lên <code>50.0 mL</code>)!',
          'Tính hằng số bazơ <code>K<sub>b</sub> = K<sub>w</sub> ÷ Kₐ</code> của ion <code>HCOO⁻</code>, từ đó tính <code>[OH⁻] = √(C · K<sub>b</sub>)</code> và suy ra <code>pH = 14.00 + log₁₀[OH⁻]</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Ở điểm tương đương, phương trình Henderson–Hasselbalch <b>không còn dùng được</b> vì mẫu số <code>[HCOOH]</code> ban đầu sau phản ứng bằng <code>0</code>! Thành phần chính của dung dịch lúc này là dung dịch muối thuần túy <code>HCOO⁻</code> đóng vai trò một bazơ yếu nhận proton của nước.</p>
          <ol>
            <li><b>Nồng độ muối tại điểm tương đương:</b> <code>V<sub>td</sub> = 25.0 mL ⇒ V<sub>tổng</sub> = 50.0 mL ⇒ C(HCOO⁻) = 0.100 ÷ 2 = 0.0500 M</code>.</li>
            <li><b>Chọn chỉ thị phù hợp:</b> Vì <code>pH<sub>td</sub> ≈ 8.22 &gt; 7</code>, phải chọn <b>phenolphtalein</b> (<code>pH 8.0–9.8</code>) chứ tuyệt đối không chọn metyl da cam (<code>pH 3.1–4.4</code>)!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định nồng độ bazơ liên hợp HCOO⁻ tại điểm tương đương):</b> Thể tích <code>NaOH 0.100 M</code> cần để trung hòa vừa đủ <code>25.0 mL HCOOH 0.100 M</code> là <code>V(NaOH) = 25.0 mL</code>. Tổng thể tích dung dịch là <code>25.0 + 25.0 = 50.0 mL</code>, nên nồng độ ion <code>HCOO⁻</code> thu được là:</p>
          <div class="math-block"><code>C</code> = ${frac('25.0 × 0.100', '25.0 + 25.0')} = 0.0500 M</div>
          <p><b>Bước 2 (Thiết lập cân bằng thủy phân của HCOO⁻):</b> <code>HCOO⁻ + H₂O</code> ${eqRxn('')} <code>HCOOH + OH⁻</code> có hằng số bazơ:</p>
          <div class="math-block"><code>K<sub>b</sub></code> = ${frac('K<sub>w</sub>', 'Kₐ')} = ${frac('1.00 × 10⁻¹⁴', '1.80 × 10⁻⁴')} = 5.556 × 10⁻¹¹</div>
          <p><b>Bước 3 (Tính [OH⁻] và pH tại điểm tương đương):</b> Vì <code>K<sub>b</sub> ≪ C</code> và <code>C · K<sub>b</sub> ≫ K<sub>w</sub></code>:</p>
          <div class="math-block"><code>[OH⁻]</code> = √(<code>C · K<sub>b</sub></code>) = √(0.0500 × 5.556 × 10⁻¹¹) = 1.667 × 10⁻⁶ M<br/><code>pH</code> = 14.00 + log₁₀(1.667 × 10⁻⁶) = 14.00 − 5.778 = <b>8.22</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức logarit nhanh cho dung dịch bazơ yếu):</b> <code>pH = 7 + ½(pKₐ + log₁₀ C)</code>. Với <code>pKₐ = −log₁₀(1.80 × 10⁻⁴) = 3.7447</code> và <code>log₁₀(0.0500) = −1.3010</code>: <code>pH = 7.00 + 0.5 × (3.7447 − 1.3010) = 7.00 + 1.2218 = <b>8.22</b></code>.</p>
        `,
        finalAnswerHtml: 'Tại điểm tương đương, dung dịch có môi trường kiềm yếu với <code>pH = 8.22</code>.',
        answerCalcHtml: '<code>C(HCOO⁻) = 0.0500 M</code>; <code>[OH⁻] = √(0.0500 × 10⁻¹⁴ / 1.80×10⁻⁴) = 1.667×10⁻⁶ M ⇒ pH = 8.22</code>.',
        answerVerifyHtml: 'Kiểm tra hai điều kiện xấp xỉ: <code>[OH⁻] = 1.67×10⁻⁶ M ≫ 10⁻⁷ M</code> (bỏ qua phân li nước hợp lệ) và <code>[OH⁻] ≪ 0.0500 M</code> (bỏ qua độ hụt <code>C − x</code> hợp lệ).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên chia đôi nồng độ khi hai dung dịch trộn vào nhau!</div>
          <p>Nếu lấy nguyên <code>C = 0.100 M</code> thay vì <code>0.0500 M</code>, bạn sẽ tính ra <code>pH = 8.37</code> (lệch <code>+0.15</code> đơn vị pH — vượt quá sai số cho phép của đề thi Olympiad!). Luôn nhớ cộng thể tích <code>V<sub>axit</sub> + V<sub>bazơ</sub></code> tại điểm tương đương.</p>
        `
      },

      exam3: {
        title: 'Thiết Kế Hệ Đệm Photphat Sinh Lý pH 7.40 Từ Cặp Muối NaH₂PO₄ / Na₂HPO₄',
        exam: 'UKChO & Đề Chuyên Sinh – Hóa Y Sinh',
        twistSummary: 'Vận dụng hệ axit đa chức 3 nấc H₃PO₄: tự chọn đúng cặp liên hợp có pKₐ gần 7.40 nhất để tính khối lượng cân pha chế thực tế trong phòng lab.',
        answerUnit: 'g',
        answerTolerance: { value: 8.71, relTol: 0.008, absTol: 0.04 },
        answerPlaceholder: 'Nhập khối lượng Na₂HPO₄ theo gam (VD: 8.71)...',
        acceptedAnswers: ['8.71', '8,71'],
        statementHtml: `
          <p>Hệ đệm photphat giữ vai trò cốt yếu duy trì độ axit nội bào ở mức sinh lý <code>pH = 7.40</code> (ở <code>25 °C</code>). Biết axit photphoric <code>H₃PO₄</code> có ba hằng số phân li liên tiếp: <code>pKₐ₁ = 2.15</code>, <code>pKₐ₂ = 7.20</code> và <code>pKₐ₃ = 12.35</code>. Một kỹ thuật viên cần pha đúng <code>500.0 mL</code> dung dịch đệm photphat có <code>pH = 7.40</code> và tổng nồng độ mol photphat <code>C<sub>tổng</sub> = [H₂PO₄⁻] + [HPO₄²⁻] = 0.200 M</code> bằng cách cân hai muối rắn khan tinh khiết <code>NaH₂PO₄</code> (<code>M = 120.0 g/mol</code>) và <code>Na₂HPO₄</code> (<code>M = 142.0 g/mol</code>) hòa tan vào nước cất rồi định mức đến <code>500.0 mL</code>.</p>
          <p>Tính khối lượng muối <code>Na₂HPO₄</code> khan cần cân để pha chế dung dịch đệm trên (theo đơn vị <code>g</code>, làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Trong ba giá trị <code>pKₐ₁ = 2.15</code>, <code>pKₐ₂ = 7.20</code>, <code>pKₐ₃ = 12.35</code>, nấc phân li thứ 2 (<code>H₂PO₄⁻ ⇌ H⁺ + HPO₄²⁻</code>) có <code>pKₐ₂ = 7.20</code> sát với <code>pH = 7.40</code> nhất (cách nhau hơn 5 bậc logarit so với hai nấc kia nên <code>[H₃PO₄]</code> và <code>[PO₄³⁻]</code> bằng 0).',
          'Từ <code>7.40 = 7.20 + log₁₀([HPO₄²⁻] ÷ [H₂PO₄⁻])</code>, tính tỉ số mol <code>r = [HPO₄²⁻] ÷ [H₂PO₄⁻] = 10⁰·²⁰</code>.',
          'Tổng số mol hai muối trong <code>0.500 L</code> dung dịch là <code>n<sub>tổng</sub> = 0.500 × 0.200 = 0.100 mol</code>. Dùng <code>n(Na₂HPO₄) = n<sub>tổng</sub> × r ÷ (1 + r)</code> rồi nhân với <code>M = 142.0 g/mol</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Khi các hằng số <code>pKₐ</code> của axit đa chức cách xa nhau trên <code>4</code> đơn vị (ở đây cách hơn <code>5</code> đơn vị!), mỗi vùng <code>pH</code> chỉ có tối đa <b>hai dạng liên hợp kế tiếp nhau</b> cùng tồn tại đáng kể — ta được phép xử lý hệ đệm đa chức nhẹ nhàng hệt như một hệ đệm đơn chức quanh <code>pKₐ₂ = 7.20</code>!</p>
          <ol>
            <li><b>Tỉ lệ vàng của máu &amp; nội bào ở pH 7.40:</b> <code>[HPO₄²⁻] / [H₂PO₄⁻] = 10<sup>7.40 − 7.20</sup> = 10⁰·²⁰ ≈ 1.5849</code> (dạng bazơ <code>Na₂HPO₄</code> chiếm khoảng <code>61.3%</code> tổng số mol).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tìm tỉ số nồng độ cặp liên hợp nấc 2 ở pH = 7.40):</b> Cân bằng quyết định pH là <code>H₂PO₄⁻</code> ${eqRxn('')} <code>H⁺ + HPO₄²⁻</code> (<code>pKₐ₂ = 7.20</code>):</p>
          <div class="math-block">7.40 = 7.20 + log₁₀${frac('[HPO₄²⁻]', '[H₂PO₄⁻]')} ⇒ ${frac('[HPO₄²⁻]', '[H₂PO₄⁻]')} = 10⁰·²⁰ ≈ 1.58489</div>
          <p><b>Bước 2 (Tính số mol Na₂HPO₄ trong 500.0 mL dung dịch 0.200 M):</b> Tổng số mol photphat là <code>n<sub>tổng</sub> = 0.5000 L × 0.200 M = 0.1000 mol</code>. Do đó:</p>
          <div class="math-block"><code>n(Na₂HPO₄)</code> = 0.1000 × ${frac('1.58489', '1 + 1.58489')} = 0.061314 mol</div>
          <p><b>Bước 3 (Tính khối lượng muối khan Na₂HPO₄ cần cân):</b></p>
          <div class="math-block"><code>m(Na₂HPO₄)</code> = 0.061314 × 142.0 = 8.7065 g ≈ <b>8.71 g</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Giải hệ phương trình hai ẩn số mol x, y):</b> Gọi <code>x = n(NaH₂PO₄)</code>, <code>y = n(Na₂HPO₄)</code>. Ta có hệ <code>x + y = 0.1000</code> và <code>y = 1.58489·x</code> ⇒ <code>x = 0.038686 mol</code> (tức <code>4.64 g NaH₂PO₄</code>) và <code>y = 0.061314 mol</code> ⇒ <code>m(Na₂HPO₄) = 142.0 × 0.061314 = <b>8.71 g</b></code>.</p>
        `,
        finalAnswerHtml: 'Khối lượng <code>Na₂HPO₄</code> khan cần cân là <code>8.71 g</code> (cùng với <code>4.64 g NaH₂PO₄</code>).',
        answerCalcHtml: '<code>r = 10⁰·²⁰ = 1.5849</code>; <code>n(Na₂HPO₄) = 0.100 × 1.5849 / 2.5849 = 0.06131 mol ⇒ m = 0.06131 × 142 = 8.71 g</code>.',
        answerVerifyHtml: 'Thay ngược lại kiểm tra: <code>7.20 + log₁₀[(8.71/142) ÷ (4.64/120)] = 7.20 + log₁₀(0.06134 / 0.03867) = 7.20 + 0.200 = 7.40</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhân nhầm phân tử khối NaH₂PO₄ (120) thay vì Na₂HPO₄ (142) hoặc quên đổi 500 mL ra 0.500 L</div>
          <p>Trong cặp <code>H₂PO₄⁻ / HPO₄²⁻</code>, muối ít hiđro hơn là <code>Na₂HPO₄</code> (<code>M = 142</code>) đóng vai trò <b>bazơ liên hợp</b> (trên tử số), còn <code>NaH₂PO₄</code> (<code>M = 120</code>) mới là <b>axit liên hợp</b> (dưới mẫu số)!</p>
        `
      },

      exam4: {
        title: 'Chuẩn Độ Kép Phương Pháp Warder Phân Tích Hỗn Hợp Kiềm NaOH + Na₂CO₃',
        exam: 'Đề Duyên Hải Bắc Bộ & Mendeleev IMChO',
        twistSummary: 'Sử dụng nối tiếp 2 chất chỉ thị (phenolphtalein tại pH ≈ 8.3 và metyl da cam tại pH ≈ 3.8) trên cùng một bình tam giác để bóc tách định lượng hai bazơ mà không cần kết tủa!',
        answerUnit: 'M',
        answerTolerance: { value: 0.072, relTol: 0.005, absTol: 0.001 },
        answerPlaceholder: 'Nhập nồng độ mol NaOH (VD: 0.072)...',
        acceptedAnswers: ['0.072', '0,072'],
        statementHtml: `
          <p>Một dung dịch xút kỹ thuật <code>A</code> để lâu ngoài không khí bị hấp thụ một phần <code>CO₂</code> nên chứa đồng thời <code>NaOH</code> và <code>Na₂CO₃</code>. Để xác định chính xác nồng độ từng chất theo phương pháp <b>chuẩn độ hai chỉ thị Warder</b>, người ta lấy <code>25.0 mL</code> dung dịch <code>A</code> cho vào bình nón và chuẩn độ bằng dung dịch chuẩn <code>HCl 0.100 M</code> qua hai giai đoạn liên tiếp trên cùng bình nón đó:</p>
          <p>• <b>Giai đoạn 1:</b> Nhỏ vài giọt <b>phenolphtalein</b>, chuẩn độ đến khi dung dịch vừa mất màu hồng (tại <code>pH ≈ 8.3</code>, toàn bộ <code>OH⁻</code> đã bị trung hòa và toàn bộ <code>CO₃²⁻</code> vừa chuyển hết thành <code>HCO₃⁻</code>) thì tiêu tốn hết <code>V₁ = 30.0 mL</code> dung dịch <code>HCl</code>.<br/>• <b>Giai đoạn 2:</b> Thêm ngay vài giọt <b>metyl da cam</b> vào bình rồi chuẩn độ tiếp đến khi dung dịch đổi sang màu đỏ cam (tại <code>pH ≈ 3.8</code>, toàn bộ <code>HCO₃⁻</code> chuyển hết thành <code>CO₂</code> và <code>H₂O</code>) thì phải nhỏ <b>thêm</b> <code>V₂ = 12.0 mL</code> dung dịch <code>HCl</code> nữa.</p>
          <p>Tính nồng độ mol ban đầu của <code>NaOH</code> trong dung dịch <code>A</code> (theo đơn vị <code>M</code>, lấy đến 3 chữ số thập phân).</p>
        `,
        hints: [
          'Viết đúng các phản ứng theo thứ tự bậc thang tính bazơ giảm dần (<code>OH⁻ &gt; CO₃²⁻ &gt; HCO₃⁻</code>)!',
          'Ở Giai đoạn 1 (tới <code>pH ≈ 8.3</code>): <code>OH⁻ + H⁺ → H₂O</code> và <code>CO₃²⁻ + H⁺ → HCO₃⁻</code> (chú ý <code>CO₃²⁻</code> mới chỉ nhận 1 proton!). Ở Giai đoạn 2 (từ <code>pH ≈ 8.3</code> xuống <code>3.8</code>): <code>HCO₃⁻ + H⁺ → CO₂↑ + H₂O</code>.',
          'Như vậy lượng <code>HCl</code> thêm ở Giai đoạn 2 (<code>V₂ = 12.0 mL</code>) đúng bằng lượng <code>HCl</code> mà <code>CO₃²⁻</code> đã tiêu tốn ở Giai đoạn 1! Suy ra thể tích <code>HCl</code> dùng riêng cho <code>NaOH</code> là <code>V₁ − V₂</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Axit cacbonic có <code>pKₐ₁ = 6.35</code> và <code>pKₐ₂ = 10.33</code>. Điểm tương đương nấc 1 (tạo dung dịch <code>NaHCO₃</code> lưỡng tính) có <code>pH = ½(pKₐ₁ + pKₐ₂) = ½(6.35 + 10.33) = 8.34</code> — rơi trúng phóc tâm vùng đổi màu của <b>phenolphtalein</b>! Nhờ đó hai bước nhảy pH tách rời nhau tuyệt đẹp.</p>
          <ol>
            <li><b>Đọc thẳng từ hai thể tích buret:</b> <code>V(HCl cho Na₂CO₃ ở nấc 2) = V₂ = 12.0 mL</code> ⇒ ở nấc 1 <code>Na₂CO₃</code> cũng đã ăn đúng <code>12.0 mL HCl</code>!</li>
            <li><b>Phần HCl của riêng NaOH:</b> <code>V(HCl cho NaOH) = V₁ − V₂ = 30.0 − 12.0 = 18.0 mL</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích hợp thức phản ứng ở từng điểm đổi màu chỉ thị):</b> Gọi <code>n₁ = n(NaOH)</code> và <code>n₂ = n(Na₂CO₃)</code> trong <code>25.0 mL</code> mẫu <code>A</code>:</p>
          <div class="math-block">• Tới mất màu phenolphtalein (<code>pH ≈ 8.3</code>): <code>OH⁻ + H⁺ ⟶ H₂O</code> và <code>CO₃²⁻ + H⁺ ⟶ HCO₃⁻</code><br/>⇒ <code>n₁ + n₂</code> = <code>V₁ · C<sub>HCl</sub></code> = 30.0 × 0.100 = 3.00 mmol</div>
          <div class="math-block">• Tiếp tục tới đỏ cam metyl da cam (<code>pH ≈ 3.8</code>): <code>HCO₃⁻ + H⁺ ⟶ CO₂↑ + H₂O</code><br/>⇒ <code>n₂</code> = <code>V₂ · C<sub>HCl</sub></code> = 12.0 × 0.100 = 1.20 mmol</div>
          <p><b>Bước 2 (Tính số mol và nồng độ NaOH trong mẫu A):</b></p>
          <div class="math-block"><code>n(NaOH)</code> = 3.00 − 1.20 = 1.80 mmol ⇒ <code>[NaOH]</code> = ${frac('1.80 mmol', '25.0 mL')} = <b>0.072 M</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức thể tích hiệu số Warder):</b> Với cùng một dung dịch chuẩn <code>HCl</code>, thể tích dùng trung hòa <code>NaOH</code> luôn là <code>V<sub>NaOH</sub> = V₁ − V₂ = 30.0 − 12.0 = 18.0 mL</code> (trong đó <code>V₂</code> là thể tích nhỏ <i>thêm</i> sau điểm phenolphtalein). Suy ra ngay <code>[NaOH] = 0.100 × (18.0 ÷ 25.0) = <b>0.072 M</b></code> (và <code>[Na₂CO₃] = 0.100 × 12.0 ÷ 25.0 = 0.048 M</code>).</p>
        `,
        finalAnswerHtml: 'Nồng độ ban đầu của <code>NaOH</code> trong dung dịch <code>A</code> là <code>0.072 M</code>.',
        answerCalcHtml: '<code>n(NaOH) = (30.0 − 12.0) × 0.100 = 1.80 mmol ⇒ [NaOH] = 1.80 ÷ 25.0 = 0.072 M</code>.',
        answerVerifyHtml: 'Kiểm tra tổng kiềm toàn phần tại <code>pH = 3.8</code>: tổng <code>HCl</code> đã nhỏ là <code>30.0 + 12.0 = 42.0 mL</code> (<code>4.20 mmol H⁺</code>), khớp hoàn toàn với <code>n(NaOH) + 2·n(Na₂CO₃) = 1.80 + 2(1.20) = 4.20 mmol</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Đọc kỹ V₂ là thể tích "nhỏ thêm" hay "tổng thể tích đọc từ vạch 0 buret"!</div>
          <p>Trong đề bài này <code>V₂ = 12.0 mL</code> là thể tích nhỏ <b>thêm</b> ở giai đoạn 2 nên <code>V<sub>NaOH</sub> = V₁ − V₂</code>. Nếu một đề khác ghi vạch buret đọc từ mốc 0 ở cuối giai đoạn 2 là <code>V<sub>tổng</sub> = 42.0 mL</code> thì lúc đó <code>V₂ = V<sub>tổng</sub> − V₁ = 12.0 mL</code> (hay <code>V<sub>NaOH</sub> = 2V₁ − V<sub>tổng</sub></code>)!</p>
        `
      }
    },

    /* ======================================================================
       304: CHU TRÌNH HESS, NĂNG LƯỢNG TỰ DO GIBBS ΔG° & CÂN BẰNG Kp / Kc
       ====================================================================== */
    {
      id: 304,
      grade: 3,
      domain: 'phys',
      curriculumRank: 4,
      traditions: ['us', 'uk_eu', 'vn'],
      topic: 'Dạng 4: Chu Trình Nhiệt Hóa Học Hess, Năng Lượng Tự Do Gibbs ΔG° & Cân Bằng Kp – Kc',
      shortTitle: 'Chu Trình Hess, Năng Lượng Tự Do Gibbs ΔG° & Cân Bằng Kp / Kc',
      title: 'Nhiệt Độ Tối Thiểu Nung Vôi Tự Diễn Biến Theo Phương Trình Gibbs – Helmholtz',
      exam: 'USNCO National & Olympic 30/4',
      stars: 4,
      vizId: 'chem_304_thermo',
      vizTitle: 'Giản Đồ Chu Trình Enthalpy Hess & Đường Thẳng Tự Diễn Biến ΔG°(T) = ΔH° − TΔS°',
      vizGuideHtml: 'Kéo thanh trượt nhiệt độ tuyệt đối <code>T (K)</code> để quan sát điểm giao cắt <code>ΔG°(T) = 0</code> nơi phản ứng thu nhiệt đảo chiều từ không tự diễn biến sang tự diễn biến.',
      answerUnit: 'K',
      answerTolerance: { value: 1111, relTol: 0.003, absTol: 1.5 },
      answerPlaceholder: 'Nhập nhiệt độ T theo Kelvin (VD: 1111)...',
      acceptedAnswers: ['1111'],
      statementHtml: `
        <p>Trong lò nung vôi công nghiệp, canxi cacbonat bị phân hủy nhiệt theo cân bằng dị thể: <code>CaCO₃(r)</code> ${eqRxn('t°')} <code>CaO(r) + CO₂(k)</code>. Tại <code>298 K</code> và áp suất chuẩn <code>1 bar</code>, phản ứng có biến thiên enthalpy chuẩn <code>ΔH° = +178.3 kJ/mol</code> và biến thiên entropy chuẩn <code>ΔS° = +160.5 J/(mol·K)</code>. Xem <code>ΔH°</code> và <code>ΔS°</code> phụ thuộc không đáng kể vào nhiệt độ.</p>
        <p>Tính nhiệt độ tuyệt đối tối thiểu <code>T</code> (theo đơn vị <code>K</code>, làm tròn đến hàng đơn vị) để phản ứng nung vôi bắt đầu tự diễn biến ở áp suất chuẩn <code>P(CO₂) = 1 bar</code> (tức <code>ΔG°(T) ≤ 0</code>).</p>
      `,
      hints: [
        'Điều kiện nhiệt động để một quá trình tự diễn biến ở nhiệt độ <code>T</code> và áp suất chuẩn là năng lượng tự do Gibbs chuẩn thỏa mãn <code>ΔG°(T) = ΔH° − T·ΔS° ≤ 0</code>.',
        'Kiểm tra đơn vị trước khi chia! <code>ΔH°</code> đang tính bằng <b>kilojun</b> (<code>kJ/mol</code>), trong khi <code>ΔS°</code> đang tính bằng <b>jun</b> (<code>J/(mol·K)</code>). Hãy đổi <code>+178.3 kJ/mol = +178300 J/mol</code>!',
        'Giải ngưỡng cân bằng <code>T<sub>min</sub> = ΔH° ÷ ΔS°</code> và làm tròn đến hàng đơn vị Kelvin.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Phản ứng phân hủy <code>CaCO₃(r)</code> vừa <b>thu nhiệt mạnh</b> (<code>ΔH° &gt; 0</code> — bất lợi về mặt năng lượng liên kết), vừa <b>tăng độ hỗn loạn mạnh</b> do giải phóng 1 mol chất khí <code>CO₂(k)</code> từ chất rắn (<code>ΔS° &gt; 0</code> — thuận lợi về mặt entropy). Ở nhiệt độ phòng, số hạng <code>ΔH°</code> thắng thế nên đá vôi bền vững hàng triệu năm; nhưng khi tăng nhiệt độ <code>T</code>, nhân tử <code>−TΔS°</code> được khuếch đại tuyến tính cho tới khi vượt qua rào <code>ΔH°</code> tại đúng ngưỡng <code>T = ΔH° / ΔS°</code>!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Phương trình Gibbs ΔG° ≤ 0 ★',
          title: 'Xác định nhiệt độ đảo chiều tự diễn biến chuẩn',
          bodyHtml: `
            <p><b>Bước 1 (Đồng nhất đơn vị hệ SI cho ΔH° và ΔS°):</b></p>
            <div class="math-block"><code>ΔH°</code> = +178.3 kJ/mol = +178300 J/mol; &nbsp;&nbsp; <code>ΔS°</code> = +160.5 J/(mol·K)</div>
            <p><b>Bước 2 (Thiết lập điều kiện tự diễn biến chuẩn):</b></p>
            <div class="math-block"><code>ΔG°(T)</code> = <code>ΔH° − T · ΔS°</code> ≤ 0 &nbsp; ⇔ &nbsp; <code>T · ΔS°</code> ≥ <code>ΔH°</code></div>
            <p><b>Bước 3 (Tính nhiệt độ ngưỡng T<sub>min</sub> — vì ΔS° &gt; 0 nên bất đẳng thức giữ nguyên chiều):</b></p>
            <div class="math-block"><code>T<sub>min</sub></code> = ${frac('ΔH°', 'ΔS°')} = ${frac('178300 J/mol', '160.5 J/(mol·K)')} = 1110.903 K ≈ <b>1111 K</b> (tức ≈ 838 °C)</div>
          `
        },
        {
          tab: 'Cách 2: Qua áp suất phân li Kp = 1 bar',
          title: 'Góc nhìn cân bằng dị thể Kp = P(CO₂) = 1 bar',
          bodyHtml: `
            <p><b>Bước 1 (Biểu thức hằng số cân bằng dị thể):</b> Vì <code>CaCO₃(r)</code> và <code>CaO(r)</code> là hai pha rắn nguyên chất riêng biệt có hoạt độ bằng <code>1</code>, hằng số cân bằng áp suất chỉ là <code>K<sub>p</sub> = P(CO₂) / p°</code>.</p>
            <p><b>Bước 2 (Điều kiện áp suất phân li CO₂ đạt 1 bar):</b> Để khí <code>CO₂</code> thoát ra tự do thắng được áp suất chuẩn <code>1 bar</code> thì <code>K<sub>p</sub> ≥ 1 ⇔ ln K<sub>p</sub> ≥ 0</code>. Từ <code>ln K<sub>p</sub> = −ΔH°/(RT) + ΔS°/R ≥ 0</code> suy ra ngay <code>T ≥ ΔH° / ΔS° = 178300 ÷ 160.5 = <b>1111 K</b></code>.</p>
          `
        },
        {
          tab: 'Cách 3: Entropy tổng cộng Vũ trụ',
          title: 'Nguyên lý II Nhiệt động lực học ΔS(vũ trụ) ≥ 0',
          bodyHtml: `
            <p><b>Bước 1 (Tính biến thiên entropy của môi trường lò nung):</b> Ở nhiệt độ <code>T</code>, lò cấp lượng nhiệt đẳng áp <code>q<sub>hệ</sub> = ΔH°</code> cho đá vôi nên entropy môi trường giảm <code>ΔS<sub>mt</sub> = −ΔH° / T</code>.</p>
            <p><b>Bước 2 (Áp dụng Nguyên lý II):</b> Quá trình tự diễn biến khi <code>ΔS<sub>vũ trụ</sub> = ΔS<sub>hệ</sub> + ΔS<sub>mt</sub> = ΔS° − ΔH°/T ≥ 0 ⇒ T ≥ 178300 / 160.5 = <b>1111 K</b></code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Nhiệt độ tối thiểu để phản ứng tự diễn biến ở <code>1 bar</code> là <code>T = 1111 K</code> (<code>≈ 838 °C</code>).',
      answerCalcHtml: '<code>T = 178300 ÷ 160.5 = 1110.90 K ≈ 1111 K</code>.',
      answerVerifyHtml: 'Thử lại ở <code>T = 1111 K</code>: <code>ΔG° = 178.3 − 1111 × 0.1605 = 178.3 − 178.3155 = −0.016 kJ/mol ≤ 0</code> (vừa chạm miền tự diễn biến!).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p><b>1. Bẫy lệch bậc đơn vị 1000 lần (kJ vs J):</b> Trong 99% bảng số liệu hóa lý quốc tế, <code>ΔH°</code> ghi theo <code>kJ/mol</code> còn <code>ΔS°</code> ghi theo <code>J/(mol·K)</code>. Lấy thẳng <code>178.3 ÷ 160.5 = 1.11 K</code> là lỗi mất trắng điểm phổ biến nhất!</p>
        <p><b>2. Nhầm giữa điều kiện chuẩn 1 bar và không khí mở:</b> Trong không khí mở có <code>P(CO₂) ≈ 4 × 10⁻⁴ bar ≪ 1 bar</code>, đá vôi thực tế đã có thể bắt đầu phân hủy chậm ngay từ khoảng <code>550 °C</code> nếu khí <code>CO₂</code> được quạt thổi đi liên tục!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Bảng 4 dấu của <code>(ΔH°, ΔS°)</code> quyết định số phận mọi phản ứng hóa học: <code>(−, +)</code> luôn tự diễn biến ở mọi <code>T</code>; <code>(+, −)</code> không bao giờ tự diễn biến; <code>(−, −)</code> chỉ tự diễn biến ở <code>T</code> thấp; và <code>(+, +)</code> chỉ tự diễn biến ở <code>T</code> cao (như nung vôi, luyện kim nhiệt cacbon).</p>
      `,

      exam2: {
        title: 'Chu Trình Định Luật Hess Xác Định Enthalpy Tạo Thành Chuẩn Của Khí CO',
        exam: 'USNCO Local & UKChO',
        twistSummary: 'Dùng tính chất hàm trạng thái của Enthalpy để đo gián tiếp nhiệt tạo thành của chất trung gian không thể điều chế tinh khiết bằng đốt cháy trực tiếp.',
        answerUnit: 'kJ/mol',
        answerTolerance: { value: -110.5, relTol: 0.003, absTol: 0.2 },
        answerPlaceholder: 'Nhập ΔfH° của CO kèm dấu (VD: -110.5)...',
        acceptedAnswers: ['-110.5', '-110,5'],
        statementHtml: `
          <p>Trong thực nghiệm nhiệt hóa học, không thể đo trực tiếp enthalpy tạo thành chuẩn của khí cacbon monoxit <code>CO(k)</code> bằng cách đốt than <code>C(graphit)</code> trong lượng thiếu oxy vì sản phẩm luôn bị lẫn cả <code>CO₂(k)</code> và than dư. Thay vào đó, người ta dùng nhiệt lượng kế đo chính xác biến thiên enthalpy chuẩn ở <code>298 K</code> của hai phản ứng đốt cháy hoàn toàn trong oxy dư:</p>
          <p>(1) <code>C(graphit) + O₂(k)</code> ${rxn('')} <code>CO₂(k)</code> &nbsp;&nbsp; có <code>ΔH°₁ = −393.5 kJ/mol</code>;<br/>(2) <code>CO(k) + ½ O₂(k)</code> ${rxn('')} <code>CO₂(k)</code> &nbsp;&nbsp; có <code>ΔH°₂ = −283.0 kJ/mol</code>.</p>
          <p>Tính enthalpy tạo thành chuẩn <code>Δ<sub>f</sub> H°₂₉₈</code> của khí <code>CO(k)</code> (theo đơn vị <code>kJ/mol</code>, ghi rõ dấu âm nếu là quá trình tỏa nhiệt).</p>
        `,
        hints: [
          'Viết phương trình mục tiêu định nghĩa enthalpy tạo thành chuẩn của 1 mol <code>CO(k)</code> từ các đơn chất bền nhất: <code>C(graphit) + ½ O₂(k) ⟶ CO(k)</code>.',
          'Trong phương trình mục tiêu, <code>C(graphit)</code> nằm ở vế trái (giữ nguyên chiều phản ứng 1), còn <code>CO(k)</code> nằm ở vế phải (đảo ngược chiều phản ứng 2 và đổi dấu <code>ΔH°₂</code>!).',
          'Cộng hai phương trình lại để khử hoàn toàn <code>CO₂(k)</code> và tính <code>Δ<sub>f</sub> H°(CO) = ΔH°₁ − ΔH°₂</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Theo Định luật Hess (1840), đi thẳng từ bậc thang cao <code>[C + O₂]</code> xuống đáy <code>[CO₂]</code> tỏa ra <code>393.5 kJ</code> phải bằng tổng nhiệt tỏa ra khi bước qua bậc trung gian <code>[CO + ½ O₂]</code> rồi mới bước xuống đáy <code>[CO₂]</code> (<code>283.0 kJ</code>). Khoảng chênh độ cao giữa bậc đầu và bậc trung gian chính là <code>−110.5 kJ/mol</code>!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tổ hợp tuyến tính các phương trình nhiệt hóa học):</b> Giữ nguyên phương trình (1) và đảo chiều phương trình (2):</p>
          <div class="math-block">(1) &nbsp; <code>C(graphit) + O₂(k)</code> ${rxn('')} <code>CO₂(k)</code> &nbsp;&nbsp; (<code>ΔH°₁ = −393.5 kJ/mol</code>)<br/>(−2) &nbsp; <code>CO₂(k)</code> ${rxn('')} <code>CO(k) + ½ O₂(k)</code> &nbsp;&nbsp; (<code>−ΔH°₂ = +283.0 kJ/mol</code>)</div>
          <p><b>Bước 2 (Cộng đại số hai phương trình và triệt tiêu CO₂ cùng ½ O₂):</b></p>
          <div class="math-block"><code>C(graphit) + ½ O₂(k)</code> ${rxn('')} <code>CO(k)</code></div>
          <p><b>Bước 3 (Áp dụng Định luật Hess):</b></p>
          <div class="math-block"><code>Δ<sub>f</sub> H°₂₉₈(CO, k)</code> = <code>ΔH°₁ − ΔH°₂</code> = −393.5 − (−283.0) = <b>−110.5 kJ/mol</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Dùng công thức Δ<sub>r</sub> H° = ∑Δ<sub>f</sub> H°(sp) − ∑Δ<sub>f</sub> H°(cđ) cho phản ứng 2):</b> Vì <code>Δ<sub>f</sub> H°(O₂, k) = 0</code> và từ phản ứng (1) ta có ngay <code>Δ<sub>f</sub> H°(CO₂, k) = −393.5 kJ/mol</code>, thay vào phản ứng (2): <code>−283.0 = −393.5 − Δ<sub>f</sub> H°(CO) ⇒ Δ<sub>f</sub> H°(CO) = −393.5 + 283.0 = <b>−110.5 kJ/mol</b></code>.</p>
        `,
        finalAnswerHtml: 'Enthalpy tạo thành chuẩn của <code>CO(k)</code> là <code>Δ<sub>f</sub> H°₂₉₈ = −110.5 kJ/mol</code>.',
        answerCalcHtml: '<code>Δ<sub>f</sub> H°(CO) = −393.5 − (−283.0) = −110.5 kJ/mol</code>.',
        answerVerifyHtml: 'Kiểm tra khép kín chu trình: <code>(−110.5) + (−283.0) = −393.5 kJ/mol</code> (tổng quanh chu trình kín bằng <code>0</code>).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Sai dấu âm (−) và bẫy quy ước "1 mol sản phẩm"</div>
          <p>1) Quên dấu trừ của quá trình tỏa nhiệt (nhập <code>+110.5</code> thay vì <code>−110.5</code>) là sai ngược hoàn toàn bản chất nhiệt động! 2) Nếu đề cho phản ứng (2) dưới dạng <code>2CO + O₂ → 2CO₂</code> (<code>ΔH° = −566.0 kJ</code>) thì bắt buộc phải <b>chia đôi</b> hệ số trước khi trừ để tạo đúng <b>1 mol</b> <code>CO(k)</code>!</p>
        `
      },

      exam3: {
        title: 'Liên Hệ ΔG° = −RT ln Kp Và Độ Phân Li Cân Bằng α Của Khí N₂O₄ ⇌ 2NO₂',
        exam: 'Cambridge C3L6 & Đề Duyên Hải Bắc Bộ',
        twistSummary: 'Kết nối cầu nối quan trọng nhất của Hóa lý (ΔG° ↔ Kp) với bài toán phân áp suất Dalton khi tổng số mol khí tăng theo độ phân li α (1 + α).',
        answerUnit: '%',
        answerTolerance: { value: 18.9, relTol: 0.008, absTol: 0.2 },
        answerPlaceholder: 'Nhập độ phân li α theo % (VD: 18.9)...',
        acceptedAnswers: ['18.9', '18,9'],
        statementHtml: `
          <p>Ở <code>T = 298 K</code>, cân bằng phân li đinitơ tetroxit (không màu) thành nitơ đioxit (nâu đỏ) ở pha khí: <code>N₂O₄(k)</code> ${eqRxn('')} <code>2NO₂(k)</code> có biến thiên năng lượng tự do Gibbs chuẩn <code>Δ<sub>r</sub> G°₂₉₈ = +4.73 kJ/mol</code> (ứng với áp suất chuẩn <code>p° = 1.00 bar</code>; cho hằng số khí <code>R = 8.314 J/(mol·K)</code>). Nạp <code>N₂O₄</code> tinh khiết vào bình xi-lanh có piston di động sao cho khi hệ đạt cân bằng ở <code>298 K</code>, áp suất tổng cộng của hỗn hợp khí được duy trì đúng bằng <code>P = 1.00 bar</code>.</p>
          <p>Tính độ phân li cân bằng <code>α</code> của <code>N₂O₄</code> trong điều kiện trên (theo đơn vị <code>%</code>, làm tròn đến 1 chữ số thập phân).</p>
        `,
        hints: [
          'Dùng hệ thức đẳng nhiệt Van\'t Hoff <code>Δ<sub>r</sub> G° = −R·T·ln K<sub>p</sub></code> (nhớ đổi <code>+4.73 kJ/mol = +4730 J/mol</code>!) để tính giá trị không thứ nguyên của <code>K<sub>p</sub></code>.',
          'Xét <code>1 mol N₂O₄</code> ban đầu phân li một phần <code>α</code>: lúc cân bằng có <code>(1 − α) mol N₂O₄</code> và <code>2α mol NO₂</code>, do đó tổng số mol khí lúc cân bằng là <code>n<sub>tổng</sub> = (1 − α) + 2α = 1 + α</code>!',
          'Biểu diễn các áp suất riêng phần theo phần mol: <code>P(NO₂) = [2α / (1+α)]·P</code> và <code>P(N₂O₄) = [(1−α) / (1+α)]·P</code>, suy ra <code>K<sub>p</sub> = 4α²·P ÷ (1 − α²)</code> rồi giải tìm <code>α</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Nhiều bạn thắc mắc: <i>"Sao <code>Δ<sub>r</sub> G° = +4.73 kJ/mol &gt; 0</code> mà <code>N₂O₄</code> vẫn tự phân li được gần 19%?"</i>. Lý do sâu sắc là <code>Δ<sub>r</sub> G°</code> chỉ là độ dốc tại trạng thái chuẩn (khi cả <code>P<sub>N₂O₄</sub> = 1 bar</code> lẫn <code>P<sub>NO₂</sub> = 1 bar</code>, tức <code>Q = 1</code>)! Còn khi xuất phát từ <code>N₂O₄</code> tinh khiết thì <code>P<sub>NO₂</sub> = 0 ⇒ Q = 0 &lt; K<sub>p</sub></code>, nên <code>Δ<sub>r</sub> G = Δ<sub>r</sub> G° + RT ln Q = −∞ &lt; 0</code> — phản ứng luôn tiến thuận cho tới khi <code>Q</code> chạm <code>K<sub>p</sub> ≈ 0.148</code>!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính hằng số cân bằng áp suất Kp ở 298 K):</b></p>
          <div class="math-block">ln <code>K<sub>p</sub></code> = −${frac('Δ<sub>r</sub> G°', 'R · T')} = −${frac('4730', '8.314 × 298')} = −1.90913 ⇒ <code>K<sub>p</sub></code> = e⁻¹·⁹⁰⁹¹³ = 0.14821</div>
          <p><b>Bước 2 (Thiết lập biểu thức Kp theo độ phân li α và áp suất tổng P):</b> Xét <code>1 mol N₂O₄</code> ban đầu: tại cân bằng có <code>n(N₂O₄) = 1 − α</code>, <code>n(NO₂) = 2α</code>, tổng số mol khí <code>n<sub>tổng</sub> = 1 + α</code>:</p>
          <div class="math-block"><code>K<sub>p</sub></code> = ${frac('[P(NO₂)]²', 'P(N₂O₄)')} = ${frac('[(2α ÷ (1 + α)) · P]²', '[(1 − α) ÷ (1 + α)] · P')} = ${frac('4α²', '1 − α²')} · ${frac('P', 'p°')}</div>
          <p><b>Bước 3 (Giải tìm độ phân li α tại P = 1.00 bar):</b></p>
          <div class="math-block">${frac('4α²', '1 − α²')} = 0.14821 ⇒ <code>α²</code> = ${frac('0.14821', '4 + 0.14821')} = 0.035729 ⇒ <code>α</code> = 0.18902 = <b>18.9%</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Giải trực tiếp theo áp suất riêng phần x = P<sub>NO₂</sub>):</b> Vì tổng áp suất giữ cố định <code>P = P<sub>N₂O₄</sub> + P<sub>NO₂</sub> = 1.00 bar</code>, gọi <code>x = P<sub>NO₂</sub></code> thì <code>P<sub>N₂O₄</sub> = 1 − x</code>. Phương trình <code>x² / (1 − x) = 0.14821 ⇔ x² + 0.14821x − 0.14821 = 0</code> có nghiệm dương <code>x = 0.31794 bar</code>, còn <code>P<sub>N₂O₄</sub> = 0.68206 bar</code>. Suy ra tỉ lệ phân li <code>α = (0.5 · x) ÷ (0.68206 + 0.5 · x) = 0.15897 ÷ 0.84103 = <b>18.9%</b></code>!</p>
        `,
        finalAnswerHtml: 'Độ phân li cân bằng của <code>N₂O₄</code> ở <code>298 K, 1.00 bar</code> là <code>α = 18.9%</code>.',
        answerCalcHtml: '<code>K<sub>p</sub> = exp(−4730 / 2477.57) = 0.1482</code> ⇒ <code>α = √[0.1482 ÷ (4 + 0.1482)] = 18.9%</code>.',
        answerVerifyHtml: 'Dự đoán Le Chatelier từ công thức <code>α = √[K<sub>p</sub> / (4P + K<sub>p</sub>)]</code>: khi nén tăng áp suất tổng <code>P</code>, mẫu số tăng làm <code>α</code> giảm (cân bằng dịch sang phía ít mol khí <code>N₂O₄</code>, màu nâu đỏ nhạt đi).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên tổng số mol khí tăng lên (1 + α) chứ không phải 1!</div>
          <p>Sai lầm kinh điển là viết <code>P(NO₂) = 2α·P</code> và <code>P(N₂O₄) = (1−α)·P</code> (quên chia cho tổng số mol khí <code>1 + α</code>), dẫn đến phương trình sai <code>4α² / (1 − α) = K<sub>p</sub></code>!</p>
        `
      },

      exam4: {
        title: 'Chuyển Đổi Kp ↔ Kc Cho Cân Bằng Tổng Hợp Amoniac Haber–Bosch Ở 500 °C',
        exam: 'Olympic 30/4 & Mendeleev IMChO',
        twistSummary: 'Làm chủ công thức chuyển đổi Kp ↔ Kc theo số mũ Δn < 0 và quy chuẩn hằng số khí R = 0.08314 L·bar/(mol·K).',
        answerUnit: '',
        answerTolerance: { value: 1.45, relTol: 0.008, absTol: 0.02 },
        answerPlaceholder: 'Nhập hệ số a của Kp = a × 10⁻⁵ (VD: 1.45)...',
        acceptedAnswers: ['1.45', '1,45'],
        statementHtml: `
          <p>Trong tháp tổng hợp amoniac công nghiệp theo quy trình <b>Haber–Bosch</b> ở nhiệt độ <code>t = 500 °C</code> (<code>T = 773 K</code>), phản ứng thuận nghịch diễn ra theo phương trình hợp thức: <code>N₂(k) + 3H₂(k)</code> ${eqRxn('Fe, 500 °C')} <code>2NH₃(k)</code>. Tại <code>773 K</code>, hằng số cân bằng nồng độ đo được là <code>K<sub>c</sub> = 6.00 × 10⁻² (L/mol)²</code>. Cho hằng số khí lý tưởng <code>R = 0.08314 L·bar/(mol·K)</code> và biểu diễn hằng số cân bằng áp suất của phản ứng trên theo chuẩn <code>bar</code> dưới dạng <code>K<sub>p</sub> = a × 10⁻⁵ bar⁻²</code>.</p>
          <p>Tính giá trị của hệ số <code>a</code> (làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Từ phương trình khí lý tưởng <code>P<sub>i</sub> = (n<sub>i</sub> / V)·R·T = C<sub>i</sub> · R · T</code>, thế vào định nghĩa <code>K<sub>p</sub></code> ta chứng minh được <code>K<sub>p</sub> = K<sub>c</sub> · (R · T)<sup>Δn</sup></code>.',
          'Tính biến thiên số mol khí của phương trình viết sẵn: <code>Δn = ∑n<sub>khí</sub>(sản phẩm) − ∑n<sub>khí</sub>(chất đầu) = 2 − (1 + 3) = −2</code> (chú ý dấu âm!).',
          'Tính <code>R · T = 0.08314 × 773</code> rồi lấy <code>K<sub>p</sub> = 0.0600 ÷ (R · T)²</code> và nhân với <code>10⁵</code> để đọc ra hệ số <code>a</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Vì sao <code>K<sub>p</sub></code> ở <code>500 °C</code> lại nhỏ tới cỡ <code>10⁻⁵ bar⁻²</code> mà nhà máy Haber–Bosch vẫn sản xuất hàng trăm triệu tấn phân đạm mỗi năm? Chính vì <code>Δn = −2</code>: khi nén hỗn hợp lên áp suất cao <code>200–300 bar</code>, thương số nồng độ sản phẩm tăng mạnh nhờ bậc 4 ở mẫu số (<code>P<sub>N₂</sub> · P<sub>H₂³</sub></code>), đẩy hiệu suất chuyển hóa mỗi vòng lên <code>15–20%</code> kết hợp ngưng tụ lỏng <code>NH₃</code> tuần hoàn!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định độ biến thiên số mol khí Δn của phương trình hợp thức):</b></p>
          <div class="math-block"><code>Δn</code> = 2 − (1 + 3) = −2</div>
          <p><b>Bước 2 (Tính tích số R · T theo đơn vị L·bar/mol ở T = 773 K):</b></p>
          <div class="math-block"><code>R · T</code> = 0.08314 × 773 = 64.2672 L·bar/mol</div>
          <p><b>Bước 3 (Áp dụng hệ thức Kp = Kc · (RT)<sup>Δn</sup> và rút ra a):</b></p>
          <div class="math-block"><code>K<sub>p</sub></code> = <code>K<sub>c</sub></code> · (<code>R · T</code>)⁻² = ${frac('0.0600', '(64.2672)²')} = ${frac('0.0600', '4130.28')} = 1.4527 × 10⁻⁵ bar⁻² ⇒ <code>a</code> ≈ <b>1.45</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kiểm chứng thứ nguyên trực tiếp từ định nghĩa):</b> <code>K<sub>p</sub> = P<sub>NH₃²</sub> / (P<sub>N₂</sub> · P<sub>H₂³</sub>) = ([NH₃]·RT)² / [([N₂]·RT)([H₂]·RT)³] = {[NH₃]² / ([N₂][H₂]³)} · (RT)<sup>2 − 4</sup> = K<sub>c</sub> / (RT)²</code>. Thứ nguyên <code>(L/mol)² ÷ (L·bar/mol)² = bar⁻²</code> tự khớp hoàn hảo, cho <code>K<sub>p</sub> = 1.45 × 10⁻⁵ bar⁻²</code>.</p>
        `,
        finalAnswerHtml: '<code>K<sub>p</sub> = 1.45 × 10⁻⁵ bar⁻²</code> (hệ số <code>a = 1.45</code>).',
        answerCalcHtml: '<code>K<sub>p</sub> = 0.0600 ÷ (0.08314 × 773)² = 1.4527 × 10⁻⁵ ⇒ a = 1.45</code>.',
        answerVerifyHtml: 'Đổi ngược lại: <code>K<sub>c</sub> = K<sub>p</sub> × (RT)² = 1.4527 × 10⁻⁵ × 4130.28 = 0.0600 (L/mol)²</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Thay R = 8.314 J/(mol·K) hoặc T = 500 °C vào Kp = Kc(RT)<sup>Δn</sup></div>
          <p>Khi <code>K<sub>c</sub></code> tính theo <code>mol/L</code> và <code>K<sub>p</sub></code> tính theo <code>bar</code>, hằng số <code>R</code> bắt buộc phải mang đơn vị <code>L·bar/(mol·K)</code> (<code>R = 0.08314</code>, hoặc <code>0.08206</code> nếu tính theo <code>atm</code>), tuyệt đối không dùng <code>8.314</code> (đơn vị <code>m³·Pa = J</code>) và luôn đổi <code>500 °C + 273 = 773 K</code>!</p>
        `
      }
    },

    /* ======================================================================
       305: ĐỒNG PHÂN LẬP THỂ (E/Z, R/S) & CƠ CHẾ PHẢN ỨNG SN1 – SN2 – AE
       ====================================================================== */
    {
      id: 305,
      grade: 3,
      domain: 'org',
      curriculumRank: 5,
      traditions: ['uk_eu', 'vn', 'intl'],
      topic: 'Dạng 5: Hóa Lập Thể (Danh Pháp E/Z, R/S, Đồng Phân Meso) & Cơ Chế SN1 – SN2 – AE',
      shortTitle: 'Đồng Phân Lập Thể (E/Z, R/S) & Cơ Chế Phản Ứng SN1 – SN2 – AE',
      title: 'Đếm Tổng Số Đồng Phân Lập Thể Tổ Hợp Quang Học (R/S) Và Hình Học (E/Z)',
      exam: 'UKChO & Olympic 30/4',
      stars: 4,
      vizId: 'chem_305_stereo',
      vizTitle: 'Mô Hình Tâm Bất Đối C* (Quy Tắc CIP R/S) & Giản Đồ Năng Lượng Nghịch Đảo Walden SN2',
      vizGuideHtml: 'Kéo thanh trượt tiến trình phản ứng <code>ξ</code> để quan sát trạng thái chuyển tiếp lưỡng tháp tam giác 5 phối trí và chiếc ô lật ngược cấu hình từ <code>(R)</code> sang <code>(S)</code>.',
      answerUnit: 'đồng phân',
      answerPlaceholder: 'Nhập tổng số đồng phân lập thể...',
      acceptedAnswers: ['8'],
      statementHtml: `
        <p>Xét hợp chất hữu cơ mạch hở <code>X</code> có tên thay thế <i>6-clohept-3-en-2-ol</i> và công thức cấu tạo thu gọn: <code>CH₃–CH(OH)–CH=CH–CH₂–CH(Cl)–CH₃</code>. Cả hai đầu mạch của phân tử <code>X</code> hoàn toàn bất đối xứng về mặt cấu tạo.</p>
        <p>Xác định tổng số đồng phân lập thể tối đa (tính gộp cả đồng phân hình học <code>E/Z</code> và đồng phân quang học <code>R/S</code>) ứng với công thức cấu tạo của <code>X</code>.</p>
      `,
      hints: [
        'Quét dọc mạch 7 nguyên tử cacbon từ <code>C1</code> đến <code>C7</code> để đánh dấu tất cả các <b>đơn vị lập thể</b> (<i>stereogenic units</i>): gồm các nguyên tử cacbon bất đối <code>C*</code> (<code>sp³</code> liên kết với 4 nhóm thế hoàn toàn khác nhau) và các liên kết đôi <code>C=C</code> có đồng phân hình học.',
        'Kiểm tra xem phân tử có tính đối xứng hai đầu mạch hay không: ở đây một đầu mang nhóm <code>–OH</code> ở <code>C2</code>, đầu kia mang <code>–CH₂–CH(Cl)CH₃</code> nên không thể có mặt phẳng đối xứng nội phân tử (không có đồng phân <i>meso</i> trùng lặp).',
        'Áp dụng quy tắc tổ hợp nhị phân độc lập <code>N = 2ⁿ</code> với <code>n</code> là tổng số trung tâm lập thể.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Mỗi đơn vị lập thể độc lập trên một khung phân tử bất đối xứng hoạt động như một công tắc nhị phân 2 trạng thái: mỗi tâm <code>C*</code> chọn <code>R</code> hoặc <code>S</code>; mỗi nối đôi đủ điều kiện chọn <code>E</code> hoặc <code>Z</code>.</p>
        <ol>
          <li><b>Tâm số 1 tại <code>C2</code>:</b> <code>–CH(OH)–</code> nối với 4 nhóm khác hẳn nhau: <code>–OH</code>, <code>–CH=CH–R'</code>, <code>–CH₃</code>, <code>–H</code> ⇒ 2 cấu hình <code>(2R / 2S)</code>.</li>
          <li><b>Tâm số 2 tại nối đôi <code>C3=C4</code>:</b> <code>C3</code> nối với <code>–H</code> và <code>–CH(OH)CH₃</code> (khác nhau); <code>C4</code> nối với <code>–H</code> và <code>–CH₂CH(Cl)CH₃</code> (khác nhau) ⇒ 2 cấu hình <code>(3E / 3Z)</code>.</li>
          <li><b>Tâm số 3 tại <code>C6</code>:</b> <code>–CH(Cl)–</code> nối với 4 nhóm khác nhau: <code>–Cl</code>, <code>–CH₂–CH=CH–R''</code>, <code>–CH₃</code>, <code>–H</code> ⇒ 2 cấu hình <code>(6R / 6S)</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy tắc 2ⁿ tâm bất đối xứng ★',
          title: 'Xác định các đơn vị lập thể độc lập trên mạch bất đối xứng',
          bodyHtml: `
            <p><b>Bước 1 (Định vị đầy đủ các đơn vị lập thể dọc mạch C1–C7):</b> Đánh số mạch chính từ đầu gần nhóm <code>–OH</code> hơn: <code>C¹H₃–C²H(OH)–C³H=C⁴H–C⁵H₂–C⁶H(Cl)–C⁷H₃</code>:</p>
            <ul>
              <li><code>C2</code> là cacbon bất đối <code>C*</code> (4 nhóm thế: <code>–OH, –C₃H₂..., –CH₃, –H</code>).</li>
              <li>Liên kết đôi <code>C3=C4</code> thỏa điều kiện đồng phân hình học <code>a ≠ b</code> ở cả hai đầu nối đôi.</li>
              <li><code>C6</code> là cacbon bất đối <code>C*</code> (4 nhóm thế: <code>–Cl, –CH₂..., –CH₃, –H</code>).</li>
            </ul>
            <p>Các nguyên tử còn lại (<code>C1, C5, C7</code>) có ít nhất 2 nguyên tử <code>H</code> giống nhau nên không phải tâm lập thể.</p>
            <p><b>Bước 2 (Kiểm tra tính suy biến đối xứng):</b> Hai nửa phân tử hoàn toàn khác nhau về cấu tạo (một bên chứa <code>O</code>, một bên chứa <code>Cl</code> và thêm nhóm <code>–CH₂–</code>) nên không tồn tại đồng phân <i>meso</i>.</p>
            <p><b>Bước 3 (Tính tổng số đồng phân lập thể):</b> Với <code>n = 3</code> đơn vị lập thể độc lập:</p>
            <div class="math-block"><code>N</code> = 2³ = <b>8 đồng phân lập thể</b> (gồm 4 cặp đối quang)</div>
          `
        },
        {
          tab: 'Cách 2: Liệt kê tường minh 4 cặp đối quang',
          title: 'Phân nhóm theo cấu hình nối đôi 3E và 3Z',
          bodyHtml: `
            <p><b>Bước 1 (Nhánh cấu hình nối đôi 3E):</b> Tổ hợp hai tâm quang học <code>(C2, C6)</code> cho 4 đồng phân chia thành 2 cặp đối quang: <code>[(2R,3E,6R) &amp; (2S,3E,6S)]</code> và <code>[(2R,3E,6S) &amp; (2S,3E,6R)]</code>.</p>
            <p><b>Bước 2 (Nhánh cấu hình nối đôi 3Z):</b> Tương tự cho 4 đồng phân chia thành 2 cặp đối quang: <code>[(2R,3Z,6R) &amp; (2S,3Z,6S)]</code> và <code>[(2R,3Z,6S) &amp; (2S,3Z,6R)]</code>.</p>
            <p><b>Bước 3 (Đối chiếu tính khác biệt đôi một):</b> Ảnh qua gương của một đồng phân <code>E</code> vẫn là một đồng phân <code>E</code> (phép phản xạ gương đổi <code>R ↔ S</code> nhưng bảo toàn quan hệ <i>trans/cis</i> của nối đôi!), do đó cả <code>4 + 4 = <b>8</b></code> cấu trúc hoàn toàn phân biệt nhau.</p>
          `
        },
        {
          tab: 'Cách 3: Sơ đồ cây phân nhánh cấu hình',
          title: 'Kiểm tra bằng cây quyết định Cahn–Ingold–Prelog (CIP)',
          bodyHtml: `
            <p><b>Bước 1 (Xếp hạng CIP tại từng nút):</b> Tại <code>C2</code>: <code>–OH (1) &gt; –CH=CH... (2) &gt; –CH₃ (3) &gt; –H (4)</code>; tại <code>C3=C4</code>: <code>–CH(OH)CH₃ &gt; –H</code> và <code>–CH₂CHClCH₃ &gt; –H</code>; tại <code>C6</code>: <code>–Cl (1) &gt; –CH₂... (2) &gt; –CH₃ (3) &gt; –H (4)</code>.</p>
            <p><b>Bước 2 (Nhân số nhánh độc lập):</b> Cây 3 tầng có <code>2 × 2 × 2 = <b>8</b></code> lá đầu cuối, mỗi lá ứng với một tên IUPAC duy nhất không trùng lặp.</p>
          `
        }
      ],
      finalAnswerHtml: 'Hợp chất <code>X</code> có tất cả <code>8 đồng phân lập thể</code> (gồm 4 cặp đối quang).',
      answerCalcHtml: '<code>n = 2 (tâm C*) + 1 (nối đôi E/Z) = 3</code> (mạch bất đối xứng) ⇒ <code>N = 2³ = 8</code>.',
      answerVerifyHtml: 'Mọi đồng phân trong 8 đồng phân đều quang hoạt vì không có cấu trúc nào sở hữu mặt phẳng đối xứng <code>σ</code> hay tâm đối xứng <code>i</code>.',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p><b>1. Bỏ sót nối đôi C3=C4 hoặc đếm nhầm C5 (–CH₂–) là tâm bất đối:</b> Rất nhiều học sinh chỉ đếm hai cacbon bất đối <code>C2, C6</code> ra <code>2² = 4</code> mà quên mất nối đôi <code>–CH=CH–</code> ở giữa cũng nhân đôi số đồng phân lên thành <code>8</code>!</p>
        <p><b>2. Tưởng phản xạ qua gương biến E thành Z:</b> Gương phẳng đảo ngược cấu hình tứ diện <code>(R ↔ S)</code> nhưng <b>giữ nguyên</b> cấu hình phẳng <code>E</code> thành <code>E</code>, <code>Z</code> thành <code>Z</code>!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong nghiên cứu dược phẩm hiện đại (tiêu chuẩn FDA), mỗi một đồng phân trong <code>8</code> đồng phân lập thể phải được thử nghiệm hoạt tính sinh học riêng biệt vì thụ thể enzyme trong cơ thể người có tính nhận diện bất đối xứng 3 chiều như bàn tay phải với chiếc găng tay phải!</p>
      `,

      exam2: {
        title: 'Nghịch Đảo Cấu Hình Walden Trong Cơ Chế SN2 & Góc Quay Cực Riêng Của Sản Phẩm',
        exam: 'USNCO National & Cambridge C3L6',
        twistSummary: 'Kết nối cơ chế tấn công từ phía sau (backside attack) của SN2 với thứ tự ưu tiên CIP R/S, độ dư đối quang (ee) và góc quay cực quan sát được.',
        answerUnit: '°',
        answerTolerance: { value: 23.0, relTol: 0.005, absTol: 0.15 },
        answerPlaceholder: 'Nhập góc quay cực riêng [α] của sản phẩm (VD: 23)...',
        acceptedAnswers: ['23', '23.0', '+23', '+23.0', '23,0', '+23,0'],
        statementHtml: `
          <p>Cho <code>(R)-2-bromobutan</code> quang hoạt tinh khiết (độ tinh khiết quang học <code>100%</code>) phản ứng với <code>NaCN</code> trong dung môi phân cực không cho proton <code>DMSO</code> khô ở <code>40 °C</code> tạo thành sản phẩm thế <i>2-metylbutanenitril</i> (<code>CH₃–CH(CN)–CH₂CH₃</code>). Khảo sát lập thể cho thấy <code>92.0%</code> lượng chất đầu phản ứng theo cơ chế lưỡng phân tử <b>S<sub>N</sub>2</b> thuần túy (nghịch đảo cấu hình hoàn toàn từ <code>(R)</code> sang <code>(S)</code>), còn <code>8.0%</code> lượng chất đầu đi theo đường racemic hóa tạo hỗn hợp tiêu triền (<code>50% (S) : 50% (R)</code>). Biết đồng phân <code>(S)-2-metylbutanenitril</code> tinh khiết <code>100%</code> có góc quay cực riêng chuẩn <code>[α]₀ = +25.0°</code>.</p>
          <p>Tính góc quay cực riêng <code>[α]</code> của hỗn hợp sản phẩm <i>2-metylbutanenitril</i> thu được sau phản ứng (theo đơn vị <code>°</code>).</p>
        `,
        hints: [
          'Kiểm tra thứ tự ưu tiên CIP tại tâm bất đối trước và sau phản ứng: ở chất đầu <code>–Br (1) &gt; –C₂H₅ (2) &gt; –CH₃ (3) &gt; –H (4)</code>; ở sản phẩm, nhóm <code>–C≡N</code> có <code>C</code> nối ba với <code>N (Z=7)</code> nên vẫn giữ hạng ưu tiên số 1 so với <code>–CH₂CH₃</code>! Do đó nghịch đảo Walden biến <code>(R)</code> thành <code>(S)</code>.',
          'Phần <code>8.0%</code> bị racemic hóa không đóng góp bất kỳ góc quay cực ròng nào (vì <code>4.0% (S)</code> và <code>4.0% (R)</code> tự triệt tiêu góc quay cực của nhau!).',
          'Như vậy độ dư đối quang của sản phẩm là <code>ee = 92.0%</code> nghiêng về đồng phân <code>(S)</code>. Áp dụng <code>[α] = [α]₀ × ee</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Trong cơ chế <b>S<sub>N</sub>2</b>, tác nhân nucleophin <code>CN⁻</code> tấn công vào thùy sau của obitan phản liên kết <code>σ*(C–Br)</code> (góc <code>180°</code> đối diện nhóm đi ra <code>Br⁻</code>), đẩy ba nhóm <code>–H, –CH₃, –C₂H₅</code> bật lật sang phía bên kia qua trạng thái chuyển tiếp phẳng giống chiếc ô gặp gió mạnh!</p>
          <ol>
            <li><b>Tỉ lệ đồng phân thực tế:</b> <code>%(S) = 92.0% + ½(8.0%) = 96.0%</code>; <code>%(R) = ½(8.0%) = 4.0%</code>.</li>
            <li><b>Độ dư đối quang (Enantiomeric Excess):</b> <code>ee = %(S) − %(R) = 96.0% − 4.0% = 92.0%</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác nhận cấu hình CIP sau nghịch đảo Walden):</b> Trong <code>CH₃–CH(CN)–CH₂CH₃</code>, cacbon của nhóm <code>–C≡N</code> tương đương liên kết với <code>(N, N, N)</code> còn cacbon của <code>–CH₂CH₃</code> liên kết với <code>(C, H, H)</code>. Vì <code>Z(N) = 7 &gt; Z(C) = 6</code>, nhóm <code>–CN</code> vẫn xếp hạng <code>#1</code> giống như <code>–Br</code> ban đầu ⇒ Nghịch đảo không gian Walden biến <code>(R)</code> thành <code>(S)</code>.</p>
          <p><b>Bước 2 (Tính thành phần đối quang và độ dư đối quang ee):</b></p>
          <div class="math-block"><code>%(S)</code> = 92.0% + ${frac('8.0%', '2')} = 96.0%; &nbsp;&nbsp; <code>%(R)</code> = ${frac('8.0%', '2')} = 4.0%<br/><code>ee</code> = <code>%(S) − %(R)</code> = 96.0% − 4.0% = 92.0% = 0.920</div>
          <p><b>Bước 3 (Tính góc quay cực riêng của hỗn hợp sản phẩm):</b></p>
          <div class="math-block"><code>[α]</code> = <code>[α]₀ × ee</code> = (+25.0°) × 0.920 = <b>+23.0°</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Cộng tuyến tính góc quay của hai đối quang):</b> Vì hai đối quang có góc quay cực riêng bằng nhau về độ lớn và trái dấu (<code>[α]<sub>S</sub> = +25.0°</code>, <code>[α]<sub>R</sub> = −25.0°</code>): <code>[α] = 0.960 × (+25.0°) + 0.040 × (−25.0°) = 24.0° − 1.0° = <b>+23.0°</b></code>.</p>
        `,
        finalAnswerHtml: 'Góc quay cực riêng của sản phẩm là <code>[α] = +23.0°</code> (hỗn hợp gồm <code>96% (S)</code> và <code>4% (R)</code>).',
        answerCalcHtml: '<code>ee = 92.0% = 0.920 ⇒ [α] = +25.0° × 0.920 = +23.0°</code>.',
        answerVerifyHtml: 'Nếu phản ứng đi 100% theo S<sub>N</sub>1 qua carbocation phẳng lý tưởng (<code>ee = 0%</code>) thì <code>[α] = 0°</code>; nếu 100% S<sub>N</sub>2 thì <code>[α] = +25.0°</code>; giá trị <code>+23.0°</code> nằm sát biên S<sub>N</sub>2 đúng bản chất dung môi không cho proton <code>DMSO</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm %(S) = 92% với độ dư đối quang ee = 92%!</div>
          <p>Khi đề cho <i>"92% đi theo S<sub>N</sub>2 và 8% bị racemic hóa"</i>, tỉ lệ phần trăm mol đồng phân <code>(S)</code> thực tế trong lọ sản phẩm là <b>96%</b> (chứ không phải 92%!), còn chính <code>ee = 96% − 4%</code> mới bằng <code>92%</code>. Nếu một đề khác cho sẵn <i>"sản phẩm chứa 92% (S) và 8% (R)"</i> thì lúc đó <code>ee</code> chỉ bằng <code>92% − 8% = 84%</code>! Phải phân biệt cực rõ hai cách phát biểu này!</p>
        `
      },

      exam3: {
        title: 'Tâm Giả Bất Đối (r/s) Và Đồng Phân Meso Trong Phân Tử Đối Xứng Hai Đầu',
        exam: 'UKChO & Đề Chuyên Quốc Gia VChO',
        twistSummary: 'Khi hai đầu mạch hoàn toàn đối xứng (OHC–CHOH–CHOH–CHOH–CHO), sự xuất hiện của mặt phẳng đối xứng nội phân tử triệt tiêu một nửa số đồng phân lý thuyết 2³!',
        answerUnit: 'đồng phân',
        answerPlaceholder: 'Nhập tổng số đồng phân lập thể thực tế...',
        acceptedAnswers: ['4'],
        statementHtml: `
          <p>Oxi hóa nhẹ hai nhóm chức đầu mạch của các đường anđopentozơ tạo ra hợp chất đối xứng hai đầu <i>2,3,4-trihiđroxipentanđial</i> có công thức cấu tạo: <code>OHC–C²H(OH)–C³H(OH)–C⁴H(OH)–CHO</code>. Lưu ý rằng hai nửa trái và phải tính từ nguyên tử cacbon chính giữa <code>C3</code> có công thức cấu tạo hoàn toàn giống hệt nhau.</p>
          <p>Xác định tổng số đồng phân lập thể khác nhau thực sự tồn tại của hợp chất <code>OHC–CH(OH)–CH(OH)–CH(OH)–CHO</code>.</p>
        `,
        hints: [
          'Không được áp dụng máy móc <code>2³ = 8</code> vì phân tử có hai đầu <code>–CHO</code> giống hệt nhau! Hãy xét cấu hình tuyệt đối của cặp tâm hai bên <code>(C2, C4)</code> trước.',
          'Trường hợp 1: Hai tâm hai bên có <b>cùng cấu hình</b> — tức <code>(2R, 4R)</code> hoặc <code>(2S, 4S)</code>. Khi đó hai nhánh gắn vào <code>C3</code> giống hệt nhau cả về cấu tạo lẫn cấu hình không gian ⇒ <code>C3</code> KHÔNG phải tâm bất đối! Ta thu được 1 cặp đối quang quang hoạt.',
          'Trường hợp 2: Hai tâm hai bên có <b>cấu hình trái ngược</b> — tức một đầu <code>R</code>, một đầu <code>S</code>. Lúc này <code>C3</code> gắn với nhánh <code>(R)</code> và nhánh <code>(S)</code> khác nhau (tâm giả bất đối <code>3r</code> và <code>3s</code>), tạo ra bao nhiêu đồng phân <i>meso</i>?'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Đây là bài toán kinh điển từng khiến Emil Fischer giành giải Nobel Hóa học 1902 khi giải mã họ đường Pentozơ (Ribozơ, Arabinozơ, Xilozơ, Lixozơ)! Bốn đường D-anđopentozơ khi oxi hóa hai đầu chỉ cho ra <b>4</b> đồng phân lập thể (2 quang hoạt + 2 meso):</p>
          <ol>
            <li><b>Khi <code>C2 = R</code> và <code>C4 = R</code>:</b> Quay phân tử <code>180°</code> trong mặt phẳng giấy giữ nguyên <code>(2R, 4R)</code>; không có mặt phẳng đối xứng ⇒ <b>1 đồng phân quang hoạt</b>. Đối quang của nó là <code>(2S, 4S)</code> ⇒ thêm <b>1 đồng phân quang hoạt</b>.</li>
            <li><b>Khi một đầu <code>R</code> và một đầu <code>S</code>:</b> Nhóm <code>–OH</code> ở <code>C3</code> có thể nằm cùng phía (<i>syn/erythro</i>, cấu hình <code>(2R, 3r, 4S)</code> — chính là dẫn xuất của Ribozơ!) hoặc ngược phía (<i>anti/threo</i>, cấu hình <code>(2R, 3s, 4S)</code> — dẫn xuất của Xilozơ!). Cả hai đều có mặt phẳng đối xứng đi qua <code>C3</code> nên là <b>2 đồng phân meso</b> không quang hoạt!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích trường hợp hai tâm C2, C4 cùng cấu hình):</b></p>
          <ul>
            <li>Với <code>(2R, 4R)</code>: hai nhóm thế lớn gắn vào <code>C3</code> đều là <code>–(R)-CH(OH)CHO</code> hoàn toàn đồng nhất ⇒ <code>C3</code> không bất đối, cho <b>1 đồng phân</b> quang hoạt <code>(2R, 4R)</code>.</li>
            <li>Với <code>(2S, 4S)</code>: là ảnh gương không chồng khít của <code>(2R, 4R)</code>, cho <b>1 đồng phân</b> quang hoạt thứ hai.</li>
          </ul>
          <p><b>Bước 2 (Phân tích trường hợp hai tâm C2, C4 khác cấu hình — tâm giả bất đối C3):</b> Khi một nhánh là <code>(R)-CH(OH)CHO</code> và nhánh kia là <code>(S)-CH(OH)CHO</code> (chú ý quay phân tử <code>180°</code> biến <code>(2S, 4R)</code> trùng khít vào <code>(2R, 4S)</code>!), theo quy tắc CIP mở rộng <code>(R)</code> có độ ưu tiên cao hơn <code>(S)</code> nên <code>C3</code> trở thành <b>tâm giả bất đối</b> có 2 cấu hình riêng biệt:</p>
          <ul>
            <li>Đồng phân <i>meso-1</i>: <code>(2R, 3r, 4S)</code> (ba nhóm <code>–OH</code> cùng phía trên công thức chiếu Fischer).</li>
            <li>Đồng phân <i>meso-2</i>: <code>(2R, 3s, 4S)</code> (nhóm <code>–OH</code> ở <code>C3</code> ngược phía với hai nhóm <code>–OH</code> ở <code>C2, C4</code>).</li>
          </ul>
          <p><b>Bước 3 (Tổng hợp):</b> Tổng số đồng phân lập thể là <code>2 (quang hoạt) + 2 (meso) = <b>4 đồng phân</b></code>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức tổng quát cho mạch đối xứng có n tâm lẻ):</b> Với phân tử đối xứng hai đầu chứa số lẻ <code>n</code> trung tâm tứ diện dọc trục chính (ở đây <code>n = 3</code>): số đồng phân quang hoạt là <code>2<sup>n−2</sup> = 2¹ = 2</code>, số đồng phân <i>meso</i> là <code>2<sup>(n−1)/2</sup> = 2¹ = 2</code> ⇒ Tổng số đồng phân lập thể <code>N = 2<sup>n−1</sup> = 2² = <b>4</b></code>.</p>
        `,
        finalAnswerHtml: 'Có đúng <code>4 đồng phân lập thể</code> (gồm 1 cặp đối quang và 2 đồng phân <i>meso</i>).',
        answerCalcHtml: '<code>N = 2<sup>3−1</sup> = 4</code> đồng phân: <code>(2R,4R)</code>, <code>(2S,4S)</code>, <code>meso-(2R,3r,4S)</code> và <code>meso-(2R,3s,4S)</code>.',
        answerVerifyHtml: 'Kiểm chứng trên công thức chiếu Fischer: vẽ đủ 8 tổ hợp hướng Trái/Phải của 3 nhóm <code>–OH</code> rồi gộp các cặp trùng nhau khi xoay phẳng <code>180°</code> còn lại chính xác 4 công thức duy nhất!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm với Axit Tartaric (n = 2 → 3 đồng phân) hoặc tưởng C3 luôn vô hiệu</div>
          <p>Với axit tartaric (<code>n = 2</code> tâm chẵn): <code>N = 2<sup>2−1</sup> + 2<sup>2/2 − 1</sup> = 2 + 1 = 3</code> đồng phân. Nhưng với <code>n = 3</code> tâm lẻ, khi hai đầu là <code>(R)</code> và <code>(S)</code> thì tâm giữa <code>C3</code> bật dậy tạo <b>2 đồng phân meso khác nhau</b> chứ không phải 1! Đếm ra 3 hoặc 8 đều sập bẫy!</p>
        `
      },

      exam4: {
        title: 'Chuyển Vị Carbocation 1,2-Hiđrua Trong Cơ Chế Cộng Electrophin AE Vào 3-Metylbut-1-en',
        exam: 'IChO Preparatory & Đề VChO Ngày 2',
        twistSummary: 'Khảo sát động học cạnh tranh tại nút trung gian carbocation bậc 2: tốc độ chuyển vị nội phân tử 1,2-H⁻ lên carbocation bậc 3 so với tốc độ bắt giữ nucleophin Cl⁻.',
        answerUnit: 'g',
        answerTolerance: { value: 31.95, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập khối lượng 2-clo-2-metylbutan (VD: 31.95)...',
        acceptedAnswers: ['31.95', '31,95'],
        statementHtml: `
          <p>Cho <code>0.400 mol</code> anken <i>3-metylbut-1-en</i> (<code>(CH₃)₂CH–CH=CH₂</code>) phản ứng hoàn toàn với <code>0.400 mol HCl</code> khan trong dung môi phân cực ở <code>25 °C</code> theo cơ chế cộng electrophin <b>A<sub>E</sub></b>. Ở bước đầu tiên tuân theo quy tắc Markovnikov, proton <code>H⁺</code> cộng vào <code>C1</code> tạo ra trung gian carbocation bậc hai <code>(CH₃)₂CH–C⁺H–CH₃</code>. Ngay sau đó, carbocation bậc hai này tham gia hai con đường cạnh tranh song song: (i) kết hợp trực tiếp với ion <code>Cl⁻</code> tạo <i>2-clo-3-metylbutan</i>; hoặc (ii) chuyển vị <code>1,2-hiđrua</code> (<code>1,2-H⁻ shift</code>) sang carbocation bậc ba bền hơn <code>(CH₃)₂C⁺–CH₂CH₃</code> rồi mới kết hợp với <code>Cl⁻</code> tạo sản phẩm chuyển vị <i>2-clo-2-metylbutan</i>. Biết trong điều kiện thí nghiệm, tốc độ chuyển vị <code>1,2-hiđrua</code> lớn gấp <code>3.00 lần</code> tốc độ kết hợp trực tiếp của carbocation bậc hai với <code>Cl⁻</code>. Cho <code>C = 12.0, H = 1.0, Cl = 35.5</code>.</p>
          <p>Tính khối lượng sản phẩm chuyển vị <i>2-clo-2-metylbutan</i> thu được sau phản ứng (theo đơn vị <code>g</code>, lấy đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Tại nút phân nhánh từ cùng một chất trung gian carbocation bậc hai <code>I₂⁺</code>, tỉ lệ số mol giữa hai sản phẩm đúng bằng tỉ số tốc độ của hai bước cạnh tranh: <code>n(chuyển vị) ÷ n(không chuyển vị) = 3.00 : 1.00</code>.',
          'Từ tổng số mol hỗn hợp hai đồng phân <code>C₅H₁₁Cl</code> bằng <code>0.400 mol</code>, suy ra phần mol sản phẩm chuyển vị chiếm <code>3 ÷ (3 + 1) = 75%</code>.',
          'Tính khối lượng mol phân tử <code>M(C₅H₁₁Cl) = 5×12 + 11×1 + 35.5 = 106.5 g/mol</code> rồi nhân với số mol sản phẩm chuyển vị.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Vì sao cộng <code>HCl</code> vào <code>(CH₃)₂CH–CH=CH₂</code> lại thu được sản phẩm chính có clo gắn ở cacbon số 3 (đọc từ đầu kia là <code>2-clo-2-metylbutan</code>) — một vị trí vốn <i>không hề nằm trên nối đôi ban đầu</i>? Hiệu ứng siêu liên hợp (<i>hyperconjugation</i>) từ <code>8</code> liên kết <code>C–H</code> kề bên làm carbocation bậc ba bền hơn carbocation bậc hai khoảng <code>60 kJ/mol</code>, khiến sự dịch chuyển nguyên tử <code>H</code> mang theo cặp electron (<code>H:⁻</code>) từ cacbon kề bên sang xảy ra gần như tức thời (cỡ picogiây)!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích tỉ lệ động học cạnh tranh tại trung gian carbocation bậc 2):</b> Gọi <code>v<sub>shift</sub></code> là tốc độ chuyển vị <code>1,2-H⁻</code> sang carbocation bậc ba và <code>v<sub>trực tiếp</sub></code> là tốc độ bắt giữ <code>Cl⁻</code> của carbocation bậc hai. Theo giả thiết:</p>
          <div class="math-block">${frac('n(2-clo-2-metylbutan)', 'n(2-clo-3-metylbutan)')} = ${frac('v<sub>shift</sub>', 'v<sub>trực tiếp</sub>')} = ${frac('3.00', '1.00')}</div>
          <p><b>Bước 2 (Tính số mol sản phẩm chuyển vị 2-clo-2-metylbutan):</b> Toàn bộ <code>0.400 mol</code> anken chuyển thành <code>0.400 mol</code> hỗn hợp hai dẫn xuất monoclo đồng phân <code>C₅H₁₁Cl</code>:</p>
          <div class="math-block"><code>n(2-clo-2-metylbutan)</code> = 0.400 × ${frac('3.00', '3.00 + 1.00')} = 0.300 mol</div>
          <p><b>Bước 3 (Tính khối lượng sản phẩm chuyển vị):</b> Với <code>M(C₅H₁₁Cl) = 12.0×5 + 1.0×11 + 35.5 = 106.5 g/mol</code>:</p>
          <div class="math-block"><code>m</code> = 0.300 × 106.5 = <b>31.95 g</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính qua tổng khối lượng bảo toàn):</b> Tổng khối lượng sản phẩm <code>m<sub>tổng</sub> = m(C₅H₁₀) + m(HCl) = 0.400 × 70.0 + 0.400 × 36.5 = 28.00 + 14.60 = 42.60 g</code>. Sản phẩm chuyển vị chiếm <code>75%</code> khối lượng (vì hai sản phẩm là đồng phân có cùng <code>M = 106.5</code>): <code>m = 0.75 × 42.60 = <b>31.95 g</b></code>.</p>
        `,
        finalAnswerHtml: 'Khối lượng sản phẩm chuyển vị <i>2-clo-2-metylbutan</i> là <code>31.95 g</code>.',
        answerCalcHtml: '<code>n<sub>sp</sub> = 0.400 × (3/4) = 0.300 mol</code>; <code>M(C₅H₁₁Cl) = 106.5 g/mol ⇒ m = 0.300 × 106.5 = 31.95 g</code>.',
        answerVerifyHtml: 'Sản phẩm phụ không chuyển vị <i>2-clo-3-metylbutan</i> có khối lượng <code>0.100 × 106.5 = 10.65 g</code>; cộng lại <code>31.95 + 10.65 = 42.60 g</code> khớp hoàn toàn bảo toàn khối lượng!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Tưởng mọi phản ứng cộng vào 3-metylbut-1-en đều bị chuyển vị!</div>
          <p>Chuyển vị <code>1,2-hiđrua</code> hay <code>1,2-metyl</code> chỉ xảy ra khi cơ chế đi qua <b>carbocation tự do</b> (như cộng <code>HX</code>, hiđrat hóa <code>H₃O⁺</code>)! Nếu dùng phương pháp <b>oxy thủy ngân hóa – khử</b> (<code>Hg(OAc)₂, H₂O</code> rồi <code>NaBH₄</code>) hoặc cộng <code>Br₂</code> (qua ion bromoni vòng 3 cạnh), trung gian không phải carbocation tự do nên <b>0% chuyển vị</b>!</p>
        `
      }
    },

    /* ======================================================================
       306: CHUẨN ĐỘ KMnO₄ & ĐO OXY HÒA TAN WINKLER (IOT – THIOSUNFAT)
       ====================================================================== */
    {
      id: 306,
      grade: 3,
      domain: 'lab',
      curriculumRank: 6,
      traditions: ['asia', 'us', 'intl'],
      topic: 'Dạng 6: Chuẩn Độ Oxi Hóa – Khử Permanganat & Đo Oxy Hòa Tan Winkler (Iot – Thiosunfat)',
      shortTitle: 'Chuẩn Độ KMnO₄ & Đo Oxy Hòa Tan Winkler (Iot – Thiosunfat)',
      title: 'Xác Định Hàm Lượng Oxy Hòa Tan (DO) Trong Nước Hồ Bằng Phương Pháp Winkler',
      exam: 'IJSO Quốc Tế & ANCQ Senior (Hoàng Gia Úc)',
      stars: 4,
      vizId: 'chem_306_redoxtit',
      vizTitle: 'Quy Trình 3 Bước Cố Định Oxy Winkler & Chuẩn Độ Iot – Thiosunfat Với Hồ Tinh Bột',
      vizGuideHtml: 'Chuyển qua các bước hoặc kéo thanh trượt thể tích <code>Na₂S₂O₃</code> để quan sát kết tủa nâu <code>MnO(OH)₂</code>, màu nâu vàng của <code>I₃⁻</code>, màu xanh tím hồ tinh bột và điểm cuối không màu.',
      answerUnit: 'mg/L',
      answerTolerance: { value: 8.40, relTol: 0.005, absTol: 0.04 },
      answerPlaceholder: 'Nhập nồng độ oxy hòa tan DO (VD: 8.40)...',
      acceptedAnswers: ['8.4', '8.40', '8,4', '8,40'],
      statementHtml: `
        <p>Để đánh giá chất lượng sinh thái của một hồ nước ngọt bằng phương pháp <b>chuẩn độ Winkler</b>, người ta lấy đầy bình chuyên dụng thể tích <code>V<sub>mẫu</sub> = 100.0 mL</code> nước hồ (đậy nút nhám kín không có bọt khí) rồi tiến hành chuỗi 3 phản ứng định lượng hoàn toàn:</p>
        <p>1) <i>Cố định oxy trong môi trường kiềm:</i> Thêm dư <code>MnSO₄</code> và hỗn hợp <code>NaOH + KI</code>, toàn bộ oxy hòa tan <code>O₂</code> oxi hóa kết tủa trắng <code>Mn(OH)₂</code> thành kết tủa nâu <code>MnO(OH)₂</code>: <code>2Mn(OH)₂ + O₂</code> ${rxn('')} <code>2MnO(OH)₂↓</code>.<br/>2) <i>Giải phóng iot trong môi trường axit:</i> Axit hóa bình bằng <code>H₂SO₄</code> loãng, kết tủa nâu tan hết và oxi hóa <code>I⁻</code> tạo <code>I₂</code> tương đương: <code>MnO(OH)₂ + 2I⁻ + 4H⁺</code> ${rxn('')} <code>Mn²⁺ + I₂ + 3H₂O</code>.<br/>3) <i>Chuẩn độ bằng thiosunfat:</i> Toàn bộ lượng <code>I₂</code> sinh ra trong bình <code>100.0 mL</code> được chuẩn độ bằng dung dịch chuẩn <code>Na₂S₂O₃ 0.0100 M</code> với chỉ thị hồ tinh bột theo phản ứng: <code>I₂ + 2S₂O₃²⁻</code> ${rxn('')} <code>2I⁻ + S₄O₆²⁻</code>, thấy tiêu tốn vừa đúng <code>10.50 mL</code> dung dịch <code>Na₂S₂O₃</code>.</p>
        <p>Bỏ qua thể tích rất nhỏ của các thuốc thử đậm đặc ban đầu và cho nguyên tử khối <code>O = 16.00 g/mol</code>.</p>
        <p>Tính hàm lượng oxy hòa tan <code>DO</code> của mẫu nước hồ (theo đơn vị <code>mg/L</code>).</p>
      `,
      hints: [
        'Kết nối tỉ lệ mol bắc cầu qua 3 phương trình (hoặc dùng ngay bảo toàn electron trực tiếp từ <code>O₂</code> đầu tiên tới <code>S₂O₃²⁻</code> cuối cùng!).',
        'Một phân tử <code>O₂</code> nhận <code>4 electron</code> (<code>O₂ + 4e → 2O⁻²</code>), còn mỗi ion <code>S₂O₃²⁻</code> nhường đúng <code>1 electron</code> (<code>2S₂O₃²⁻ → S₄O₆²⁻ + 2e</code>, lưu huỳnh tăng từ <code>+2</code> lên <code>+2.5</code>). Vậy <code>n(O₂) = ¼ · n(Na₂S₂O₃)</code>!',
        'Tính số mol <code>O₂</code> trong <code>0.1000 L</code> mẫu nước, nhân với <code>32000 mg/mol</code> để đổi ra miligam rồi chia cho <code>0.1000 L</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao không thể mang bình nước về phòng thí nghiệm rồi chuẩn độ trực tiếp <code>O₂</code>? Vì <code>O₂</code> vừa bay hơi/xâm nhập từ không khí khi mở nắp, vừa phản ứng rất chậm ở nhiệt độ thường! Phát minh thiên tài của Lajos Winkler (1888) là dùng <code>Mn(OH)₂</code> ở hiện trường "khóa cứng" tức thì <code>O₂</code> thành kết tủa rắn <code>Mn(IV)</code> không bay hơi, rồi chuyển hóa lượng đương lượng electron đó sang <code>I₂</code> để chuẩn độ cực nhạy với hồ tinh bột (<code>1 mol O₂</code> được khuếch đại thành <code>4 mol Na₂S₂O₃</code>)!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Bắc cầu hợp thức 1 : 4 ★',
          title: 'Phương pháp chuẩn nối chuỗi 3 phương trình Winkler',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập tỉ lệ hợp thức xuyên suốt 3 giai đoạn):</b> Từ các phương trình đề cho:</p>
            <div class="math-block">1 mol <code>O₂</code> ${rxn('(1)')} 2 mol <code>MnO(OH)₂</code> ${rxn('(2)')} 2 mol <code>I₂</code> ${rxn('(3)')} 4 mol <code>S₂O₃²⁻</code></div>
            <p>Suy ra hệ thức vàng của chuẩn độ Winkler: <code>n(O₂) = ¼ · n(Na₂S₂O₃)</code>.</p>
            <p><b>Bước 2 (Tính số mol và khối lượng O₂ trong 100.0 mL nước mẫu):</b></p>
            <div class="math-block"><code>n(Na₂S₂O₃)</code> = 0.01050 L × 0.0100 mol/L = 1.050 × 10⁻⁴ mol<br/><code>n(O₂)</code> = ${frac('1.050 × 10⁻⁴', '4')} = 2.625 × 10⁻⁵ mol ⇒ <code>m(O₂)</code> = 2.625 × 10⁻⁵ × 32.00 g = 8.40 × 10⁻⁴ g = 0.840 mg</div>
            <p><b>Bước 3 (Quy đổi nồng độ oxy hòa tan DO theo mg/L):</b></p>
            <div class="math-block"><code>DO</code> = ${frac('0.840 mg', '0.1000 L')} = <b>8.40 mg/L</b></div>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn electron xuyên trung gian',
          title: 'Bỏ qua Mn và I trung gian bằng bảo toàn electron đầu – cuối',
          bodyHtml: `
            <p><b>Bước 1 (Nhận diện chất đầu và cuối thật sự thay đổi số oxi hóa):</b> Cả <code>Mn²⁺</code> và <code>I⁻</code> vào đầu chu trình ở dạng <code>Mn²⁺, I⁻</code> và kết thúc chu trình cũng quay về đúng <code>Mn²⁺, I⁻</code>! Chúng chỉ là chất trung chuyển electron giữa <code>O₂</code> (chất nhận cuối) và <code>S₂O₃²⁻</code> (chất nhường cuối).</p>
            <p><b>Bước 2 (Cân bằng electron):</b> <code>O₂⁰ + 4e → 2O⁻²</code> và <code>2S⁺² → 2S⁺²·⁵ + 2e</code> (<code>1 e / 1 S₂O₃²⁻</code>) ⇒ <code>4 · n(O₂) = 1 · n(S₂O₃²⁻)</code> ⇒ <code>DO = (10.50 × 0.0100 ÷ 4) × 32 ÷ 0.1000 = <b>8.40 mg/L</b></code>.</p>
          `
        },
        {
          tab: 'Cách 3: Theo Đương lượng gam (Normality)',
          title: 'Công thức nhanh thực hành quan trắc môi trường hiện trường',
          bodyHtml: `
            <p><b>Bước 1 (Đương lượng gam của O₂):</b> Vì <code>O₂</code> trao đổi <code>Z = 4 e</code> nên khối lượng đương lượng của oxy là <code>E(O₂) = 32.00 ÷ 4 = 8.00 g/đlg = 8000 mg/đlg</code>, còn <code>Na₂S₂O₃ 0.0100 M</code> có nồng độ đương lượng <code>N = 0.0100 N</code>.</p>
            <p><b>Bước 2 (Định luật đương lượng):</b> <code>DO (mg/L) = (V<sub>thio</sub> × N<sub>thio</sub> × 8000) ÷ V<sub>mẫu</sub>(mL) = (10.50 × 0.0100 × 8000) ÷ 100.0 = <b>8.40 mg/L</b></code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Hàm lượng oxy hòa tan của mẫu nước hồ là <code>DO = 8.40 mg/L</code> (đạt chuẩn nước mặt loại A tốt cho thủy sinh).',
      answerCalcHtml: '<code>n(O₂) = (0.01050 × 0.0100) ÷ 4 = 2.625 × 10⁻⁵ mol ⇒ DO = (2.625 × 10⁻⁵ × 32000 mg) ÷ 0.1000 L = 8.40 mg/L</code>.',
      answerVerifyHtml: 'Đối chiếu thực tế: ở <code>20–25 °C, 1 atm</code>, độ bão hòa oxy của nước ngọt sạch ngoài tự nhiên nằm trong khoảng <code>8.2 – 9.1 mg/L</code> (nếu tính nhầm hệ số <code>1:2</code> ra <code>16.8 mg/L</code> sẽ vượt gấp đôi giới hạn bão hòa vật lý!).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p><b>1. Nhầm tỉ lệ n(O₂) : n(S₂O₃²⁻) là 1 : 2 thay vì 1 : 4:</b> Rất dễ quên hệ số <code>2</code> ở phương trình đầu (<code>1 O₂</code> tạo <b>2</b> <code>MnO(OH)₂</code> rồi tạo <b>2</b> <code>I₂</code>, cần <b>4</b> <code>S₂O₃²⁻</code>).</p>
        <p><b>2. Bẫy thao tác phòng lab với hồ tinh bột:</b> Trong chuẩn độ iot, <b>không bao giờ cho hồ tinh bột ngay từ đầu</b> khi nồng độ <code>I₂</code> còn đặc (vì phức hấp phụ <code>I₂–amilozơ</code> bền quá mức sẽ giải hấp chậm làm sai điểm cuối); phải chuẩn độ đến khi dung dịch nhạt sang <i>vàng rơm</i> rồi mới nhỏ hồ tinh bột!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Từ phép đo <code>DO₀</code> ngày đầu và <code>DO₅</code> sau 5 ngày ủ tối ở <code>20 °C</code>, các kỹ sư môi trường xác định chỉ số nhu cầu oxy sinh hóa <code>BOD₅ = DO₀ − DO₅</code> — thước đo vàng đánh giá mức độ ô nhiễm hữu cơ của sông hồ trên toàn thế giới.</p>
      `,

      exam2: {
        title: 'Chuẩn Độ Permanganat Xác Định Độ Tinh Khiết Muối Mohr FeSO₄·(NH₄)₂SO₄·6H₂O',
        exam: 'USNCO Lab & Olympic 30/4',
        twistSummary: 'Phép chuẩn độ tự chỉ thị KMnO₄ trong môi trường H₂SO₄ loãng kết hợp bài toán định mức bình 100 mL và trích pipet 20 mL (hệ số pha loãng 5 lần).',
        answerUnit: '%',
        answerTolerance: { value: 94.0, relTol: 0.005, absTol: 0.2 },
        answerPlaceholder: 'Nhập độ tinh khiết theo % (VD: 94)...',
        acceptedAnswers: ['94', '94.0', '94,0'],
        statementHtml: `
          <p>Muối Mohr (<code>FeSO₄·(NH₄)₂SO₄·6H₂O</code>, khối lượng mol phân tử <code>M = 392.0 g/mol</code>) bền với oxy không khí hơn rất nhiều so với <code>FeSO₄·7H₂O</code> nên thường dùng làm chất chuẩn sắt(II) trong Hóa phân tích. Để kiểm tra độ tinh khiết của một lọ muối Mohr thương mại (chỉ lẫn tạp chất trơ không tác dụng với <code>KMnO₄</code>), học sinh cân <code>1.960 gam</code> mẫu rắn hòa tan vào dung dịch <code>H₂SO₄</code> loãng dư rồi chuyển vào bình định mức pha thành <code>100.0 mL</code> dung dịch <code>X</code>. Dùng pipet bầu hút chính xác <code>20.00 mL</code> dung dịch <code>X</code> cho vào bình nón và chuẩn độ bằng dung dịch <code>KMnO₄ 0.00800 M</code> đến khi xuất hiện màu hồng nhạt bền trong <code>30 giây</code> thì tiêu tốn đúng <code>23.50 mL</code> dung dịch <code>KMnO₄</code>.</p>
          <p>Tính độ tinh khiết (phần trăm khối lượng muối Mohr nguyên chất) của mẫu muối thương mại trên (theo đơn vị <code>%</code>).</p>
        `,
        hints: [
          'Viết phương trình ion thu gọn trong môi trường <code>H₂SO₄</code> loãng: <code>5Fe²⁺ + MnO₄⁻ + 8H⁺ ⟶ 5Fe³⁺ + Mn²⁺ + 4H₂O</code> ⇒ <code>n(Fe²⁺) = 5 · n(KMnO₄)</code>.',
          'Chú ý hệ số trích mẫu: <code>23.50 mL KMnO₄</code> chỉ mới phản ứng với <code>20.00 mL</code> dung dịch <code>X</code>, còn toàn bộ mẫu <code>1.960 gam</code> nằm trong bình định mức <code>100.0 mL</code> (gấp <code>100.0 ÷ 20.00 = 5</code> lần)!',
          'Nhân tổng số mol muối Mohr trong <code>100.0 mL</code> với <code>M = 392.0 g/mol</code> rồi chia cho <code>1.960 g</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Phép chuẩn độ Permanganat không cần dùng chất chỉ thị ngoài vì bản thân ion <code>MnO₄⁻</code> có màu tím hồng cực đậm còn sản phẩm <code>Mn²⁺</code> gần như không màu (và thêm <code>H₃PO₄</code> nếu muốn khóa <code>Fe³⁺</code> vàng nhạt thành phức <code>[Fe(HPO₄)]⁺</code> không màu để điểm cuối càng sắc nét!). Lưu ý tuyệt đối chỉ axit hóa bằng <b><code>H₂SO₄</code> loãng</b> — không dùng <code>HCl</code> (vì <code>MnO₄⁻</code> oxi hóa <code>Cl⁻ → Cl₂</code> làm tốn thừa <code>KMnO₄</code>) và không dùng <code>HNO₃</code> (vì <code>HNO₃</code> tự oxi hóa mất <code>Fe²⁺</code>)!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính số mol Fe²⁺ trong 20.00 mL phần trích):</b> Theo phương trình <code>5Fe²⁺ + MnO₄⁻ + 8H⁺ ⟶ 5Fe³⁺ + Mn²⁺ + 4H₂O</code>:</p>
          <div class="math-block"><code>n(Fe²⁺)<sub>20mL</sub></code> = 5 · <code>n(KMnO₄)</code> = 5 × (0.02350 L × 0.00800 M) = 9.40 × 10⁻⁴ mol</div>
          <p><b>Bước 2 (Quy lên toàn bộ bình định mức 100.0 mL):</b> Hệ số trích mẫu là <code>100.0 ÷ 20.00 = 5</code>:</p>
          <div class="math-block"><code>n(muối Mohr)<sub>100mL</sub></code> = 5 × 9.40 × 10⁻⁴ = 4.700 × 10⁻³ mol</div>
          <p><b>Bước 3 (Tính khối lượng muối Mohr nguyên chất và độ tinh khiết):</b></p>
          <div class="math-block"><code>m<sub>nguyên chất</sub></code> = 4.700 × 10⁻³ × 392.0 = 1.8424 g ⇒ Độ tinh khiết = ${frac('1.8424', '1.960')} × 100% = <b>94.0%</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (So sánh trực tiếp số mol lý thuyết và thực tế):</b> Nếu <code>1.960 g</code> mẫu tinh khiết <code>100%</code> thì tổng số mol muối Mohr phải là <code>n<sub>LT</sub> = 1.960 ÷ 392.0 = 5.000 × 10⁻³ mol</code> (tức trong <code>20.00 mL</code> phải có <code>1.000 × 10⁻³ mol Fe²⁺</code>, tiêu tốn <code>25.00 mL KMnO₄ 0.00800 M</code>). Thực tế chỉ tốn <code>23.50 mL</code> nên độ tinh khiết bằng <code>(23.50 ÷ 25.00) × 100% = <b>94.0%</b></code>!</p>
        `,
        finalAnswerHtml: 'Độ tinh khiết của mẫu muối Mohr là <code>94.0%</code>.',
        answerCalcHtml: '<code>n(Mohr) = 5 × [5 × 0.02350 × 0.00800] = 4.70×10⁻³ mol ⇒ % = (4.70×10⁻³ × 392 ÷ 1.960) × 100% = 94.0%</code>.',
        answerVerifyHtml: 'Tỉ số thể tích thực tế / lý thuyết ở Cách 2: <code>23.50 / 25.00 = 0.940 = 94.0%</code> kiểm chứng chéo trong 5 giây!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên nhân hệ số bình định mức / pipet (100 / 20 = 5)</div>
          <p>Trong mọi bài thực hành phân tích thể tích, quên nhân hệ số <code>V<sub>định mức</sub> ÷ V<sub>pipet</sub></code> sẽ ra kết quả phi lý <code>18.8%</code>! Cách 2 (tính thể tích lý thuyết cho mẫu 100%) là mẹo kiểm tra nhẩm cực tốt để phát hiện ngay lỗi quên hệ số pha loãng.</p>
        `
      },

      exam3: {
        title: 'Chuẩn Độ Ngược KMnO₄ – H₂C₂O₄ Xác Định Hàm Lượng MnO₂ Trong Quặng Pyrolusit',
        exam: 'Mendeleev IMChO & Đề Chuyên THPT',
        twistSummary: 'Kỹ thuật chuẩn độ ngược (back-titration) cho chất rắn không tan trong nước: hòa tan quặng bằng lượng dư chính xác axit oxalic H₂C₂O₄ rồi chuẩn độ lượng H₂C₂O₄ còn thừa bằng KMnO₄.',
        answerUnit: '%',
        answerTolerance: { value: 87.0, relTol: 0.005, absTol: 0.2 },
        answerPlaceholder: 'Nhập % khối lượng MnO₂ trong quặng (VD: 87)...',
        acceptedAnswers: ['87', '87.0', '87,0'],
        statementHtml: `
          <p>Vì mangan đioxit <code>MnO₂</code> (<code>M = 87.0 g/mol</code>) là chất rắn không tan trong nước nên không thể chuẩn độ trực tiếp. Để phân tích một mẫu quặng pyrolusit khô, người ta cân <code>0.500 gam</code> quặng (tạp chất trơ) cho vào bình nón chứa chính xác <code>50.00 mL</code> dung dịch axit oxalic <code>H₂C₂O₄ 0.120 M</code> đã axit hóa bằng <code>H₂SO₄</code> loãng dư, đun nóng nhẹ cho tới khi mẫu quặng tan hết hoàn toàn theo phản ứng:</p>
          <div class="math-block"><code>MnO₂ + H₂C₂O₄ + H₂SO₄</code> ${rxn('t°')} <code>MnSO₄ + 2CO₂↑ + 2H₂O</code></div>
          <p>Giữ dung dịch ở <code>60–70 °C</code> rồi chuẩn độ toàn bộ lượng <code>H₂C₂O₄</code> còn dư trong bình bằng dung dịch chuẩn <code>KMnO₄ 0.0200 M</code> thì tiêu tốn vừa hết <code>20.00 mL</code> dung dịch <code>KMnO₄</code>.</p>
          <p>Tính phần trăm khối lượng của <code>MnO₂</code> trong mẫu quặng pyrolusit trên (theo đơn vị <code>%</code>).</p>
        `,
        hints: [
          'Đây là phép <b>chuẩn độ ngược</b>: một lượng tổng <code>H₂C₂O₄</code> ban đầu đã biết được chia cho hai chất oxi hóa cùng "ăn" là <code>MnO₂</code> trong quặng và <code>KMnO₄</code> nhỏ từ buret!',
          'Viết phương trình chuẩn độ lượng dư: <code>5H₂C₂O₄ + 2MnO₄⁻ + 6H⁺ ⟶ 10CO₂↑ + 2Mn²⁺ + 8H₂O</code> ⇒ <code>n(H₂C₂O₄ dư) = (5/2) · n(KMnO₄)</code>.',
          'Lấy <code>n(H₂C₂O₄ ban đầu) − n(H₂C₂O₄ dư)</code> sẽ ra đúng <code>n(MnO₂)</code> (tỉ lệ <code>1 : 1</code>), sau đó tính <code>%m(MnO₂)</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Chuẩn độ ngược dùng khi chất cần phân tích là chất rắn không tan (<code>MnO₂</code>, <code>CaCO₃</code>) hoặc phản ứng quá chậm ở nhiệt độ thường. Dưới góc nhìn bảo toàn electron toàn cục, <code>H₂C₂O₄</code> (mỗi phân tử nhường <code>2e</code> lên <code>2CO₂</code>) đã nhường electron cho hai chất nhận là <code>MnO₂</code> (nhận <code>2e</code> về <code>Mn²⁺</code>) và <code>KMnO₄</code> (nhận <code>5e</code> về <code>Mn²⁺</code>): <code>2·n(H₂C₂O₄ tổng) = 2·n(MnO₂) + 5·n(KMnO₄)</code>!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính tổng số mol H₂C₂O₄ ban đầu cho vào bình):</b></p>
          <div class="math-block"><code>n(H₂C₂O₄)<sub>đầu</sub></code> = 0.05000 L × 0.120 M = 6.00 × 10⁻³ mol</div>
          <p><b>Bước 2 (Tính số mol H₂C₂O₄ còn dư từ thể tích KMnO₄ chuẩn độ):</b> Theo phản ứng <code>5H₂C₂O₄ + 2MnO₄⁻ + 6H⁺ ⟶ 10CO₂↑ + 2Mn²⁺ + 8H₂O</code>:</p>
          <div class="math-block"><code>n(H₂C₂O₄)<sub>dư</sub></code> = ${frac('5', '2')} × (0.02000 L × 0.0200 M) = 2.5 × 4.00 × 10⁻⁴ = 1.00 × 10⁻³ mol</div>
          <p><b>Bước 3 (Tính số mol và phần trăm khối lượng MnO₂ trong quặng):</b> Vì <code>1 mol MnO₂</code> phản ứng vừa đủ với <code>1 mol H₂C₂O₄</code>:</p>
          <div class="math-block"><code>n(MnO₂)</code> = 6.00 × 10⁻³ − 1.00 × 10⁻³ = 5.00 × 10⁻³ mol<br/><code>%m(MnO₂)</code> = ${frac('5.00 × 10⁻³ × 87.0', '0.500')} × 100% = ${frac('0.435', '0.500')} × 100% = <b>87.0%</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Bảo toàn electron gộp một dòng):</b> <code>2·n(H₂C₂O₄)<sub>đầu</sub> = 2·n(MnO₂) + 5·n(KMnO₄) ⇒ 2 × 6.00 = 2·n(MnO₂) + 5 × 0.400 (mmol) ⇒ n(MnO₂) = (12.00 − 2.00) ÷ 2 = 5.00 mmol ⇒ %m = (0.005 × 87 ÷ 0.500) × 100% = <b>87.0%</b></code>.</p>
        `,
        finalAnswerHtml: 'Hàm lượng <code>MnO₂</code> trong mẫu quặng pyrolusit là <code>87.0%</code>.',
        answerCalcHtml: '<code>n(MnO₂) = 0.050×0.120 − 2.5×(0.020×0.020) = 5.00×10⁻³ mol ⇒ %m = (5.00×10⁻³ × 87.0 ÷ 0.500) × 100% = 87.0%</code>.',
        answerVerifyHtml: 'Kiểm tra giới hạn vật lý: <code>0.435 g MnO₂ &lt; 0.500 g</code> mẫu quặng (hợp lý với quặng pyrolusit giàu mangan tự nhiên <code>80–90%</code>).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Vì sao phải đun 60–70 °C nhưng không được đun sôi mạnh &gt; 90 °C?</div>
          <p>Ở nhiệt độ phòng, phản ứng giữa <code>KMnO₄</code> và <code>H₂C₂O₄</code> xảy ra rất chậm ở những giọt đầu tiên (trước khi sinh ra đủ <code>Mn²⁺</code> làm <b>tự xúc tác</b>!), nên phải giữ ấm <code>60–70 °C</code>. Nhưng nếu đun sôi mạnh trên <code>90 °C</code>, chính <code>H₂C₂O₄</code> dư sẽ bị phân hủy nhiệt (<code>H₂C₂O₄ → CO↑ + CO₂↑ + H₂O</code>) làm tốn ít <code>KMnO₄</code> hơn và cho kết quả <code>%MnO₂</code> cao giả tạo!</p>
        `
      },

      exam4: {
        title: 'Định Lượng Vitamin C (Axit Ascorbic) Trong Viên Sủi Bằng Hệ Chuẩn Độ KIO₃ – KI',
        exam: 'IChO Preparatory & UKChO',
        twistSummary: 'Sinh iot chuẩn in-situ ngay trong bình chuẩn độ từ chất gốc sơ cấp KIO₃ + KI dư để oxi hóa chọn lọc nhóm enediol của Vitamin C (tỉ lệ bắc cầu 1 KIO₃ : 3 Vitamin C).',
        answerUnit: 'mg',
        answerTolerance: { value: 1003.2, relTol: 0.004, absTol: 1.0 },
        answerPlaceholder: 'Nhập hàm lượng Vitamin C theo mg (VD: 1003.2)...',
        acceptedAnswers: ['1003.2', '1003,2'],
        statementHtml: `
          <p>Vitamin C (axit L-ascorbic, <code>C₆H₈O₆</code>, khối lượng mol <code>M = 176.0 g/mol</code>) là một chất chống oxi hóa sinh học khử nhanh iot theo tỉ lệ <code>1 : 1</code> để tạo thành axit đehiđroascorbic (<code>C₆H₆O₆</code>). Vì dung dịch <code>I₂</code> dễ thăng hoa làm sai lệch nồng độ theo thời gian, các phòng kiểm nghiệm dược phẩm dùng dung dịch chuẩn sơ cấp cực bền <code>KIO₃</code> nhỏ vào bình mẫu đã có sẵn <code>KI</code> dư và môi trường axit nhẹ để sinh <code>I₂</code> tức thời tại chỗ:</p>
          <div class="math-block">(1) <code>IO₃⁻ + 5I⁻ + 6H⁺</code> ${rxn('')} <code>3I₂ + 3H₂O</code><br/>(2) <code>C₆H₈O₆ + I₂</code> ${rxn('')} <code>C₆H₆O₆ + 2I⁻ + 2H⁺</code></div>
          <p>Hòa tan hoàn toàn <b>1 viên sủi</b> Vitamin C vào nước cất đã đun sôi để nguội rồi định mức thành <code>250.0 mL</code> dung dịch. Hút chính xác <code>25.00 mL</code> dung dịch này, thêm <code>KI</code> dư, axit loãng và vài giọt hồ tinh bột rồi chuẩn độ bằng dung dịch <code>KIO₃ 0.0100 M</code>. Ngay khi toàn bộ Vitamin C vừa phản ứng hết, giọt <code>KIO₃</code> dư đầu tiên tạo lượng vết <code>I₂</code> làm hồ tinh bột bật màu xanh tím sắc nét tại đúng thể tích <code>V(KIO₃) = 19.00 mL</code>.</p>
          <p>Tính tổng khối lượng Vitamin C có trong một viên sủi ban đầu (theo đơn vị <code>mg</code>, lấy đến 1 chữ số thập phân).</p>
        `,
        hints: [
          'Nhìn vào hai phương trình liên tiếp: <code>1 mol IO₃⁻</code> sinh ra <code>3 mol I₂</code>, và mỗi <code>1 mol I₂</code> oxi hóa đúng <code>1 mol C₆H₈O₆</code> ⇒ <code>n(Vitamin C) = 3 · n(KIO₃)</code>!',
          'Đừng quên hệ số trích mẫu từ bình định mức: <code>250.0 mL ÷ 25.00 mL = 10</code> lần!',
          'Đổi khối lượng gam ra <b>miligam</b> (<code>× 1000</code>) theo đúng yêu cầu đơn vị <code>mg</code> của dược điển.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Ở bài chuẩn độ tạo <code>I₂</code> (khác với bài chuẩn độ tiêu thụ <code>I₂</code> bằng thiosunfat ở Bài 1!), chừng nào trong bình còn Vitamin C thì mọi phân tử <code>I₂</code> vừa sinh ra từ phản ứng (1) đều bị Vitamin C khử sạch về <code>I⁻</code> ngay lập tức nên dung dịch hoàn toàn <b>không màu</b> — vì thế trong phép chuẩn độ <i>trực tiếp</i> này, ta cho sẵn hồ tinh bột ngay từ đầu để bắt khoảnh khắc màu xanh xuất hiện đầu tiên!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác lập tỉ lệ mol Vitamin C và KIO₃ trong 25.00 mL phần trích):</b> Nhân phương trình (2) với <code>3</code> rồi cộng với (1), khử trung gian <code>3I₂</code> được tỉ lệ hợp thức <code>n(C₆H₈O₆) = 3 · n(KIO₃)</code>:</p>
          <div class="math-block"><code>n(C₆H₈O₆)<sub>25mL</sub></code> = 3 × (0.01900 L × 0.0100 M) = 5.700 × 10⁻⁴ mol</div>
          <p><b>Bước 2 (Quy lên toàn bộ 1 viên sủi trong bình định mức 250.0 mL):</b> Hệ số pha loãng <code>250.0 ÷ 25.00 = 10</code>:</p>
          <div class="math-block"><code>n(C₆H₈O₆)<sub>viên</sub></code> = 10 × 5.700 × 10⁻⁴ = 5.700 × 10⁻³ mol</div>
          <p><b>Bước 3 (Tính hàm lượng Vitamin C theo miligam):</b></p>
          <div class="math-block"><code>m</code> = 5.700 × 10⁻³ mol × 176.0 g/mol = 1.0032 g = <b>1003.2 mg</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Bảo toàn electron trực tiếp):</b> Trong môi trường có <code>I⁻</code> dư, cuối cùng mọi <code>IO₃⁻</code> (<code>I⁺⁵</code>) và <code>I⁻</code> (<code>I⁻¹</code>) tại điểm tương đương đều dừng ở dạng <code>I⁻</code>! Như vậy xét toàn cục, chính <code>I⁺⁵</code> trong <code>KIO₃</code> nhận <code>6e</code> về <code>I⁻¹</code> (<code>I⁺⁵ + 6e → I⁻¹</code>), còn mỗi phân tử Vitamin C nhường <code>2e</code> (<code>C₆H₈O₆ → C₆H₆O₆ + 2H⁺ + 2e</code>) ⇒ <code>2·n(Vit C) = 6·n(KIO₃) ⇒ n(Vit C) = 3·n(KIO₃)</code> ⇒ <code>m = <b>1003.2 mg</b></code>!</p>
        `,
        finalAnswerHtml: 'Hàm lượng Vitamin C trong viên sủi là <code>1003.2 mg</code> (đạt chuẩn viên sủi liều cao <code>1000 mg</code>).',
        answerCalcHtml: '<code>n(Vit C) = 10 × [3 × 0.01900 × 0.0100] = 5.70×10⁻³ mol ⇒ m = 5.70×10⁻³ × 176000 mg/mol = 1003.2 mg</code>.',
        answerVerifyHtml: 'Viên sủi Vitamin C thương mại nhãn <code>1000 mg</code> có giới hạn Dược điển cho phép từ <code>950 – 1050 mg</code> (<code>±5%</code>); kết quả <code>1003.2 mg</code> (<code>100.32%</code>) phản ánh chính xác số liệu kiểm nghiệm thực tế!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Nhầm số electron trao đổi của KIO₃ là 5e thay vì 6e!</div>
          <p>Trong phản ứng <code>IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O</code>, có đúng <code>5 mol e</code> chuyển từ <code>5I⁻</code> sang <code>IO₃⁻</code> để sinh ra <code>3I₂</code>; nhưng ngay sau đó <b>cả 3 phân tử <code>I₂</code></b> (gồm cả nguyên tử I vốn từ <code>IO₃⁻</code>!) lại nhận tiếp <code>6e</code> từ Vitamin C để về toàn bộ <code>6I⁻</code>! Nếu viết nhầm <code>n<sub>e</sub> = 5·n(KIO₃)</code> thay vì <code>6·n(KIO₃)</code> sẽ mất điểm đáng tiếc!</p>
        `
      }
    }
  ];

  /* ========================================================================
     BÁCH KHOA LÝ THUYẾT & CÔNG THỨC CẤP ĐỘ 3 (301..306)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_3 = {
    301: {
      name: 'Mô Hình VSEPR AXₙEₘ & Hệ Thức Ô Mạng Tinh Thể Lập Phương (SC – BCC – FCC – Kim Cương)',
      formulaHtml: `
        <code>SN = n + m</code>; &nbsp;&nbsp; <code>ρ</code> = ${frac('Z · M', 'Nₐ · a³')}; &nbsp;&nbsp;
        <b>FCC:</b> <code>Z = 4, a√2 = 4r</code> (${frac('π√2', '6')} ≈ 74.0%); &nbsp;&nbsp;
        <b>BCC:</b> <code>Z = 2, a√3 = 4r</code> (${frac('π√3', '8')} ≈ 68.0%)
      `,
      symbolsHtml: '<code>SN</code>: tổng số miền electron (liên kết σ + cặp tự do <code>E</code>); <code>Z</code>: số đơn vị cấu trúc thuộc riêng 1 ô cơ sở; <code>a</code>: hằng số mạng (cm); <code>r</code>: bán kính nguyên tử (cm); <code>M</code>: khối lượng mol (g/mol); <code>Nₐ = 6.022 × 10²³ mol⁻¹</code>.',
      operationHtml: 'Cặp electron hóa trị đẩy nhau đến khoảng cách góc xa nhất (lực đẩy <code>E–E &gt; E–X &gt; X–X</code>), quyết định trạng thái lai hóa và góc liên kết phân tử. Trong chất rắn kết tinh, các nguyên tử/ion xếp tuần hoàn theo ô mạng Tịnh tiến Bravais sao cho năng lượng mạng lưới cực tiểu và độ đặc khít không gian phù hợp với bản chất liên kết.',
      applicationsHtml: 'Giải nhiễu xạ tia X tinh thể học (phương trình Bragg <code>2d sinθ = nλ</code>) để xác định hằng số mạng hợp kim hàng không, chip bán dẫn Silic đơn tinh thể và cấu trúc không gian của hoạt chất thuốc.',
      examFormulas: {
        1: '<b>Bài 1 (Đồng FCC):</b> Đếm đóng góp đỉnh + tâm mặt được <code>Z = 4</code>; dùng tiếp xúc đường chéo mặt <code>a = 2√2 · r</code> để tính <code>ρ = (Z·M)/(Nₐ·a³)</code>.',
        2: '<b>Bài 2 (Xenon VSEPR):</b> Tính cặp tự do trên nguyên tử trung tâm bằng <code>E = (8 − ∑e<sub>góp liên kết</sub>) ÷ 2</code> cho cả liên kết đơn <code>Xe–F</code> và liên kết đôi với <code>O</code>.',
        3: '<b>Bài 3 (Sắt α-Fe BCC):</b> Trong mạng lập phương tâm khối, các quả cầu chỉ chạm nhau dọc theo đường chéo chính không gian <code>D = a√3 = 4r</code>.',
        4: '<b>Bài 4 (Silic kiểu kim cương):</b> Cộng khung FCC (<code>4</code>) với <code>4</code> hốc tứ diện xen kẽ được <code>Z = 8</code>; khoảng cách liên kết ngắn nhất là <code>1/4</code> đường chéo chính (<code>2r = a√3 / 4</code>).'
      }
    },
    302: {
      name: 'Định Luật Bảo Toàn Electron Toàn Trình & Phương Pháp Quy Đổi Nguyên Tử',
      formulaHtml: `
        ∑<code>n<sub>e</sub>(nhường)</code> = ∑<code>n<sub>e</sub>(nhận)</code>; &nbsp;&nbsp;
        <code>n(H⁺)<sub>phản ứng</sub></code> = 2·<code>n(O<sub>oxit</sub>)</code> + 4·<code>n(NO)</code> + 2·<code>n(NO₂)</code> + 10·<code>n(N₂O)</code> + 10·<code>n(NH₄⁺)</code>
      `,
      symbolsHtml: '<code>n<sub>e</sub></code>: số mol electron trao đổi tính từ trạng thái đầu đến trạng thái cuối của cả chuỗi thí nghiệm; <code>n(O<sub>oxit</sub>)</code>: tổng số mol nguyên tử O trong các oxit kim loại; hệ số của <code>H⁺</code> suy trực tiếp từ bán phản ứng khử <code>NO₃⁻</code> trong môi trường axit.',
      operationHtml: 'Bất kỳ hỗn hợp phức tạp gồm bao nhiêu oxit hay sunfua trung gian (<code>FeO, Fe₃O₄, Fe₂O₃, FeS, FeS₂, Cu₂S...</code>) đều có thể quy đổi tương đương về các nguyên tử đơn chất (<code>Fe, Cu, O, S</code>) miễn là bảo toàn đúng số mol từng nguyên tố và tổng khối lượng. Tổng số electron mà các nguyên tố khử nhường từ trạng thái đầu đến trạng thái cuối luôn bằng tổng số electron các chất oxi hóa đã nhận.',
      applicationsHtml: 'Tính toán phối liệu thủy luyện quặng sunfua đồng – sắt, xử lý khí thải <code>NOₓ / SO₂</code> trong tháp hấp thụ axit nitric – sunfuric công nghiệp và kiểm soát thế oxi hóa khử nước ngầm.',
      examFormulas: {
        1: '<b>Bài 1 (Fe + O₂ → X + HNO₃):</b> Quy đổi <code>X</code> thành <code>(Fe, O)</code> và cân bằng toàn trình: <code>3·n(Fe) = 2·n(O) + 3·n(NO)</code>.',
        2: '<b>Bài 2 (Hỗn hợp Fe–Cu–S + H₂SO₄ đặc):</b> Quy về <code>(Fe, Cu, S)</code>, đưa toàn bộ <code>S⁰</code> lên mức chuẩn <code>S⁺⁶ (+6e)</code> để quy hết mọi phân tử <code>SO₂</code> về một bán phản ứng <code>S⁺⁶ + 2e → SO₂</code>.',
        3: '<b>Bài 3 (Mg, Zn + HNO₃ loãng):</b> Luôn kiểm tra hiệu số <code>Δn<sub>e</sub> = ∑n<sub>e</sub>(KL) − ∑n<sub>e</sub>(khí)</code>; nếu <code>Δn<sub>e</sub> &gt; 0</code> thì lượng muối <code>NH₄NO₃</code> ẩn trong dung dịch là <code>Δn<sub>e</sub> ÷ 8</code>.',
        4: '<b>Bài 4 (Nối tiếp HCl rồi AgNO₃ dư):</b> Kiểm toán <code>n(H⁺)<sub>dư</sub></code> sau giai đoạn 1 vì khi thêm <code>AgNO₃</code>, ion <code>NO₃⁻</code> mới sẽ kết hợp với <code>H⁺<sub>dư</sub></code> tạo thêm khí <code>NO</code> đợt 2!'
      }
    },
    303: {
      name: 'Phương Trình Dung Dịch Đệm Henderson–Hasselbalch & Cân Bằng Điểm Tương Đương Chuẩn Độ',
      formulaHtml: `
        <b>Vùng đệm:</b> <code>pH = pKₐ + log₁₀</code>${frac('[A⁻]', '[HA]')}; &nbsp;&nbsp;
        <b>Điểm tương đương (HA + OH⁻):</b> <code>[OH⁻]</code> = √(<code>C<sub>muối</sub> ·</code> ${frac('K<sub>w</sub>', 'Kₐ')}); &nbsp;&nbsp;
        <b>Muối lưỡng tính HA⁻:</b> <code>pH ≈</code> ${frac('pKₐ₁ + pKₐ₂', '2')}
      `,
      symbolsHtml: '<code>pKₐ = −log₁₀ Kₐ</code>; <code>[HA], [A⁻]</code>: nồng độ cân bằng của axit yếu và bazơ liên hợp (mol/L); <code>C<sub>muối</sub></code>: nồng độ muối tạo thành tại điểm tương đương (đã tính gộp tổng thể tích pha loãng!); <code>K<sub>w</sub> = 1.00 × 10⁻¹⁴</code> ở <code>25 °C</code>.',
      operationHtml: 'Trong vùng đệm có mặt đồng thời lượng đáng kể cả <code>HA</code> và <code>A⁻</code>, cân bằng <code>Kₐ = [H⁺][A⁻]/[HA]</code> ghim chặt nồng độ <code>[H⁺]</code> quanh mức <code>Kₐ</code>. Ngược lại, tại điểm tương đương, một trong hai dạng tiêu biến về gốc không nên <code>pH</code> chuyển sang chế độ thủy phân muối và tạo ra bước nhảy pH dựng đứng giúp chất chỉ thị đổi màu sắc nét.',
      applicationsHtml: 'Duy trì <code>pH = 7.35–7.45</code> của máu người (hệ đệm bicacbonat <code>H₂CO₃/HCO₃⁻</code> và photphat), pha đệm Tris/PBS bảo quản vắc-xin – enzyme PCR và kiểm định chất lượng kiềm công nghiệp.',
      examFormulas: {
        1: '<b>Bài 1 (Thêm NaOH vào hệ đệm):</b> Giải phản ứng một chiều <code>HA + OH⁻ → A⁻ + H₂O</code> trước để cập nhật số mol mới rồi mới thế vào phương trình Henderson–Hasselbalch.',
        2: '<b>Bài 2 (Điểm tương đương HCOOH + NaOH):</b> Tính lại nồng độ muối sau khi cộng tổng thể tích hai dung dịch, sau đó giải cân bằng thủy phân bazơ liên hợp <code>K<sub>b</sub> = K<sub>w</sub> / Kₐ</code>.',
        3: '<b>Bài 3 (Pha đệm photphat đa chức):</b> Chọn nấc có <code>pKₐ</code> sát <code>pH</code> mục tiêu nhất (<code>pKₐ₂ = 7.20</code> cho <code>pH 7.40</code>) để lập tỉ số mol hai muối.',
        4: '<b>Bài 4 (Chuẩn độ 2 chỉ thị Warder):</b> Tới phenolphtalein (<code>pH 8.3</code>) phản ứng được <code>NaOH + Na₂CO₃</code> (nấc 1 tạo <code>HCO₃⁻</code>); từ <code>pH 8.3</code> xuống metyl da cam (<code>pH 3.8</code>) phản ứng riêng <code>HCO₃⁻</code> (nấc 2).'
      }
    },
    304: {
      name: 'Định Luật Hess, Năng Lượng Tự Do Gibbs ΔG° = ΔH° − TΔS° & Đẳng Nhiệt Van\'t Hoff',
      formulaHtml: `
        <code>Δ<sub>r</sub> G° = Δ<sub>r</sub> H° − T · Δ<sub>r</sub> S° = −R · T · ln K<sub>p</sub></code>; &nbsp;&nbsp;
        <code>Δ<sub>r</sub> G = Δ<sub>r</sub> G° + R · T · ln Q</code>; &nbsp;&nbsp;
        <code>K<sub>p</sub> = K<sub>c</sub> · (R · T)<sup>Δn</sup></code>
      `,
      symbolsHtml: '<code>ΔH°</code>: biến thiên enthalpy chuẩn (J/mol hoặc kJ/mol); <code>ΔS°</code>: biến thiên entropy chuẩn (J/(mol·K)); <code>ΔG°</code>: năng lượng tự do Gibbs chuẩn; <code>K<sub>p</sub></code>: hằng số cân bằng áp suất (chuẩn 1 bar); <code>Δn</code>: hiệu số hệ số mol các chất <b>khí</b> (sản phẩm trừ chất đầu).',
      operationHtml: 'Enthalpy <code>H</code>, Entropy <code>S</code> và thế nhiệt động Gibbs <code>G</code> đều là các hàm trạng thái (Định luật Hess). Ở nhiệt độ và áp suất không đổi, chiều tự diễn biến của mọi phản ứng hóa học luôn hướng về cực tiểu của năng lượng tự do Gibbs (<code>Δ<sub>r</sub> G &lt; 0</code>) và dừng lại tại trạng thái cân bằng động khi <code>Δ<sub>r</sub> G = 0</code> (tức <code>Q = K</code>).',
      applicationsHtml: 'Tối ưu nhiệt độ – áp suất lò tổng hợp Amoniac Haber–Bosch, lò luyện gang thép, sản xuất xi măng clinker và đánh giá hiệu suất pin nhiên liệu Hydro.',
      examFormulas: {
        1: '<b>Bài 1 (Ngưỡng nhiệt độ nung vôi):</b> Đồng nhất <code>ΔH°</code> và <code>ΔS°</code> về cùng đơn vị <code>J/mol</code> rồi giải ngưỡng đảo chiều <code>T = ΔH° ÷ ΔS°</code>.',
        2: '<b>Bài 2 (Chu trình Hess):</b> Tổ hợp tuyến tính (giữ chiều / đảo dấu) các phương trình đốt cháy đo được để khử chất trung gian <code>CO₂</code>.',
        3: '<b>Bài 3 (Từ ΔG° sang độ phân li α):</b> Tính <code>K<sub>p</sub> = exp(−ΔG°/RT)</code> rồi lập phân áp suất theo tổng mol khí lúc cân bằng <code>n<sub>tổng</sub> = 1 + α</code>.',
        4: '<b>Bài 4 (Đổi Kc sang Kp):</b> Xác định đúng dấu của <code>Δn</code> (chỉ tính pha khí) và dùng hằng số <code>R = 0.08314 L·bar/(mol·K)</code>.'
      }
    },
    305: {
      name: 'Quy Tắc Cahn–Ingold–Prelog (R/S, E/Z), Tổ Hợp Đồng Phân Lập Thể & Cơ Chế SN1/SN2/AE',
      formulaHtml: `
        <b>Mạch bất đối xứng:</b> <code>N = 2ⁿ</code>; &nbsp;&nbsp;
        <b>Độ dư đối quang:</b> <code>ee = |%(R) − %(S)| =</code> ${frac('|[α]<sub>mẫu</sub>|', '|[α]₀|')} × 100%; &nbsp;&nbsp;
        <b>Tốc độ S<sub>N</sub>2:</b> <code>v = k[R–X][Nu⁻]</code>
      `,
      symbolsHtml: '<code>n</code>: tổng số đơn vị lập thể (tâm <code>C*</code> + nối đôi <code>E/Z</code>); <code>ee</code>: độ tinh khiết quang học (%); <code>[α]₀</code>: góc quay cực riêng của một đối quang tinh khiết 100% ở vạch D đèn Natri (<code>589 nm</code>).',
      operationHtml: 'Quy tắc CIP xếp hạng nhóm thế theo số hiệu nguyên tử <code>Z</code> giảm dần ở lớp liên kết đầu tiên (nếu hòa thì xét tiếp lớp kế tiếp; liên kết bội nhân bản nguyên tử ảo). Trong cơ chế lưỡng phân tử <code>S<sub>N2</sub></code>, sự tấn công một bước từ phía đối diện nhóm xuất làm nghịch đảo hoàn toàn cấu hình Walden; còn cơ chế <code>S<sub>N1</sub></code> và cộng <code>A<sub>E</sub></code> đi qua carbocation phẳng <code>sp²</code> nên dễ racemic hóa và dễ chuyển vị <code>1,2-hiđrua / ankyl</code> lên carbocation bậc cao hơn.',
      applicationsHtml: 'Tổng hợp bất đối xứng thuốc tim mạch, kháng sinh β-lactam, thuốc giảm đau S-naproxen và giải thích tính đặc hiệu lập thể của enzyme sinh học.',
      examFormulas: {
        1: '<b>Bài 1 (Tổ hợp E/Z và R/S):</b> Trên khung phân tử bất đối xứng hai đầu, cộng toàn bộ tâm <code>C*</code> và nối đôi đủ điều kiện hình học để tính <code>N = 2ⁿ</code>.',
        2: '<b>Bài 2 (Nghịch đảo Walden &amp; Quay cực):</b> Kiểm tra hạng CIP của nhóm vào so với nhóm ra; tính <code>ee</code> bằng hiệu phần trăm hai đối quang rồi nhân với <code>[α]₀</code>.',
        3: '<b>Bài 3 (Phân tử đối xứng có tâm giả bất đối):</b> Tách riêng trường hợp hai đầu cùng cấu hình <code>(R,R)/(S,S)</code> và trường hợp hai đầu ngược cấu hình <code>(R,S)</code> làm xuất hiện 2 đồng phân <i>meso</i> <code>(3r, 3s)</code>.',
        4: '<b>Bài 4 (Chuyển vị carbocation trong AE):</b> Tỉ lệ mol giữa sản phẩm chuyển vị và không chuyển vị bằng đúng tỉ số tốc độ hai bước cạnh tranh từ trung gian carbocation bậc 2.'
      }
    },
    306: {
      name: 'Chuẩn Độ Oxi Hóa – Khử Permanganat, Chuẩn Độ Ngược & Phương Pháp Đo DO Winkler',
      formulaHtml: `
        <b>Winkler:</b> <code>n(O₂) =</code> ${frac('1', '4')}<code>n(S₂O₃²⁻)</code>; &nbsp;&nbsp;
        <b>Permanganat (H⁺):</b> <code>5Fe²⁺ + MnO₄⁻ + 8H⁺ ⟶ 5Fe³⁺ + Mn²⁺ + 4H₂O</code>
      `,
      symbolsHtml: '<code>DO</code>: nồng độ oxy hòa tan (<i>Dissolved Oxygen</i>, mg/L); <code>S₂O₃²⁻</code>: ion thiosunfat (bị <code>I₂</code> oxi hóa đặc hiệu thành tetrathionat <code>S₄O₆²⁻</code> ở <code>pH ≤ 8</code>); hệ số trích mẫu <code>k = V<sub>định mức</sub> ÷ V<sub>pipet</sub></code>.',
      operationHtml: 'Trong chuẩn độ thể tích oxi hóa – khử, tại điểm tương đương tổng số mol đương lượng (số mol electron trao đổi) của chất chuẩn nhỏ từ buret đúng bằng tổng số mol electron của chất phân tích (hoặc cộng với chất chuẩn thứ hai trong chuẩn độ ngược). Việc chọn đúng môi trường axit (<code>H₂SO₄</code> loãng cho <code>KMnO₄</code>) và thời điểm cho chất chỉ thị hồ tinh bột quyết định độ chính xác dưới <code>0.1%</code>.',
      applicationsHtml: 'Quan trắc oxy hòa tan <code>DO / BOD₅</code> sông hồ, kiểm định hàm lượng hoạt chất Vitamin C dược điển, đánh giá trữ lượng quặng mangan và độ tinh khiết hóa chất chuẩn.',
      examFormulas: {
        1: '<b>Bài 1 (Chuẩn độ Winkler):</b> Áp dụng tỉ lệ bảo toàn electron xuyên 3 phản ứng <code>n(O₂) = ¼ n(Na₂S₂O₃)</code> và quy đổi ra <code>mg/L</code>.',
        2: '<b>Bài 2 (Muối Mohr + KMnO₄):</b> Áp dụng tỉ lệ <code>n(Fe²⁺) = 5·n(KMnO₄)</code> trên phần trích rồi nhân với hệ số bình định mức <code>100 ÷ 20 = 5</code>.',
        3: '<b>Bài 3 (Chuẩn độ ngược quặng MnO₂):</b> Lấy tổng <code>H₂C₂O₄</code> ban đầu trừ phần <code>H₂C₂O₄</code> dư (bằng <code>2.5 · n<sub>KMnO₄</sub></code>) để ra số mol <code>MnO₂</code>.',
        4: '<b>Bài 4 (Vitamin C với KIO₃ + KI):</b> Mỗi phân tử <code>KIO₃</code> sinh <code>3 I₂</code> tại chỗ (nhận <code>6e</code>) oxi hóa vừa đúng <code>3</code> phân tử Vitamin C (mỗi phân tử nhường <code>2e</code>).'
      }
    }
  };

  /* ========================================================================
     HỒ SƠ SƯ PHẠM SÂU 6 TRỤ CỘT CẤP ĐỘ 3 (301..306)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_3 = {
    301: {
      theoryConditionsHtml: 'Công thức cầu cứng tiếp xúc chỉ áp dụng dọc theo <b>hướng có mật độ nguyên tử dày đặc nhất</b> của từng kiểu mạng (cạnh <code>a</code> cho SC; đường chéo chính <code>a√3</code> cho BCC; đường chéo mặt <code>a√2</code> cho FCC; <code>¼</code> đường chéo chính cho mạng kim cương). Với tinh thể ion (<code>NaCl, CsCl, ZnS</code>), phải kiểm tra tỉ số bán kính <code>r₊ / r₋</code> để đảm bảo các anion không chạm nhau trước khi chạm cation!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Khi nung thép qua <code>912 °C</code>, mạng sắt chuyển từ <code>α-Fe</code> (BCC, đặc khít 68%) sang <code>γ-Fe</code> (FCC, đặc khít 74%) nhưng hốc bát diện trong FCC lại to hơn hốc tứ diện trong BCC, giúp hòa tan tới <code>2.14%</code> khối lượng Cacbon để tôi thép Martensite siêu cứng!',
      problems: {
        1: {
          howToThinkHtml: 'Thấy từ khóa <i>"lập phương tâm diện (FCC)"</i> và <i>"bán kính r → tìm khối lượng riêng ρ"</i>: vẽ nhanh một mặt hình vuông của ô lập phương với 1 vòng tròn ở tâm mặt và 4 góc tư vòng tròn ở 4 đỉnh để nhìn thấy ngay tam giác vuông cân <code>a√2 = 4r</code> mà không bao giờ phải học vẹt!',
          theoryApplyHtml: 'Kết hợp <code>Z = 4</code> và <code>a = 2√2 × 1.28 × 10⁻⁸ cm</code> vào định nghĩa khối lượng riêng <code>ρ = m<sub>ô</sub> / V<sub>ô</sub></code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Hãy chứng minh rằng nếu chèn thêm nguyên tử nhỏ (như Cacbon) vừa khít vào tâm <b>hốc bát diện</b> của mạng đồng FCC mà không làm giãn mạng, bán kính tối đa của nguyên tử chèn là <code>r<sub>hốc</sub> = (√2 − 1)r ≈ 0.414r</code>.'
        },
        2: {
          howToThinkHtml: 'Với hợp chất khí hiếm hoặc nguyên tố chu kỳ ≥ 3 (<code>P, S, Cl, Br, I, Xe</code>), tuyệt đối không ép quy tắc bát tử 8 electron lên nguyên tử trung tâm! Hãy đếm electron hóa trị gốc của nguyên tử trung tâm rồi trừ đi số electron cần cấp để bão hòa bát tử cho các nguyên tử biên (<code>1e</code> cho mỗi <code>F/Cl</code>, <code>2e</code> cho mỗi nối đôi oxy).',
          theoryApplyHtml: 'Từ công thức <code>AXₙEₘ</code> suy ra luôn hình học phân tử: <code>AX₂E₃</code> (thẳng), <code>AX₄E₂</code> (vuông phẳng, mô-men lưỡng cực <code>μ = 0</code>), <code>AX₃E₁</code> (chóp tam giác, phân cực mạnh).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Xác định số cặp tự do và hình dạng phân tử của <code>XeOF₄</code> (Đáp số: <code>AX₅E₁</code>, hình chóp đáy vuông, <code>E = 1</code>).'
        },
        3: {
          howToThinkHtml: 'Thấy mạng <i>lập phương tâm khối (BCC)</i>: tưởng tượng quả cầu nằm lơ lửng ở chính tâm căn phòng hình lập phương chạm vào 8 góc phòng ⇒ trục nối thẳng tâm là đường chéo xuyên không gian <code>a√3 = 4r</code>.',
          theoryApplyHtml: 'Biết <code>a = 286.6 pm</code> suy trực tiếp <code>r = a√3 / 4 = 124.1 pm</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Từ <code>a = 286.6 pm</code> và <code>M(Fe) = 55.85 g/mol</code>, hãy tính khối lượng riêng lý thuyết của <code>α-Fe</code> (Đáp số: <code>ρ = 7.87 g/cm³</code>).'
        },
        4: {
          howToThinkHtml: 'Chia ô lập phương cạnh <code>a</code> thành <code>8</code> ô lập phương nhỏ cạnh <code>a/2</code> (giống 8 khối Rubik 2×2×2): trong mạng kim cương, cứ 2 ô nhỏ kề mặt thì 1 ô có nguyên tử ở tâm và 1 ô để trống (4 ô đầy, 4 ô trống). Cách nhìn 8 ô nhỏ này giúp thấy ngay cả <code>Z = 8</code> lẫn <code>2r = ½(a/2)√3 = a√3 / 4</code>!',
          theoryApplyHtml: 'Khi tính độ đặc khít phần trăm <code>P</code>, <code>a³</code> triệt tiêu hoàn toàn nên kết quả <code>34.0%</code> đúng cho mọi tinh thể cùng kiểu kim cương (C-kim cương, Si, Ge, α-Sn).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Biết hằng số mạng của Silic là <code>a = 543.1 pm</code> và <code>M = 28.09 g/mol</code>, hãy tính khối lượng riêng của tấm wafer Silic (Đáp số: <code>2.33 g/cm³</code>).'
        }
      }
    },
    302: {
      theoryConditionsHtml: 'Quy đổi nguyên tử chỉ hợp lệ khi bảo toàn đồng thời <b>số mol từng nguyên tố</b> và <b>trạng thái số oxi hóa cuối cùng đã xác định rõ</b>. Khi axit thiếu hoặc còn kim loại dư sau phản ứng (ví dụ còn bột <code>Cu</code> hoặc <code>Fe</code> không tan), muối sắt trong dung dịch bắt buộc là <code>Fe²⁺</code> chứ không phải <code>Fe³⁺</code>!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Quy trình luyện đồng flash-smelting hiện đại tận dụng chính nhiệt tỏa ra khi oxi hóa phần <code>Fe</code> và <code>S</code> trong quặng cancopirit (<code>CuFeS₂</code>) để tự nấu chảy mẻ quặng mà gần như không tốn nhiên liệu hóa thạch bên ngoài.',
      problems: {
        1: {
          howToThinkHtml: 'Gặp bài toán hỗn hợp 3–4 oxit sắt mà đề không hỏi riêng từng oxit: hãy gom cả cụm oxit thành hai kho nguyên tử <code>{Fe, O}</code>. Đừng đặt 4 ẩn <code>x, y, z, t</code> cho 4 chất rắn vì bạn chỉ có 2 dữ kiện độc lập!',
          theoryApplyHtml: 'Cân bằng <code>3·n(Fe) = 2·n(O) + 3·n(NO)</code> khép kín từ đơn chất <code>Fe, O₂</code> ban đầu tới sản phẩm cuối <code>Fe(NO₃)₃, NO, H₂O</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay dung dịch <code>HNO₃</code> loãng dư bằng <code>H₂SO₄</code> đặc nóng dư cho cùng hỗn hợp <code>X</code> trên thì thu được bao nhiêu mol khí <code>SO₂</code>? (Đáp số: <code>2·n(SO₂) = 3·n(NO) = 0.30 ⇒ n(SO₂) = 0.15 mol</code>).'
        },
        2: {
          howToThinkHtml: 'Nhiều hợp chất sunfua (<code>FeS, FeS₂, CuS, Cu₂S, S</code>) chỉ khác nhau ở tỉ lệ phối trộn 3 nguyên tử <code>Fe, Cu, S</code>. Dùng bảo toàn khối lượng tìm nốt nguyên tố thứ 3 rồi đưa tất cả lên đỉnh số oxi hóa cao nhất (<code>Fe⁺³, Cu⁺², S⁺⁶</code>).',
          theoryApplyHtml: 'Thống nhất quy ước mọi <code>SO₂</code> thoát ra đều từ <code>S⁺⁶ + 2e → S⁺⁴</code> giúp loại bỏ 100% nhầm lẫn đếm sót lưu huỳnh.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính số mol <code>H₂SO₄</code> đã tham gia phản ứng trong Bài 2 (Đáp số: bảo toàn nguyên tố S: <code>n(H₂SO₄) = n(S trong muối) + n(SO₂) − n(S trong Y) = [1.5(0.20) + 0.10] + 1.15 − 0.25 = 1.30 mol</code>).'
        },
        3: {
          howToThinkHtml: 'Hễ thấy <code>Mg, Al, Zn</code> tác dụng với <code>HNO₃</code> mà đề cho biết được cả số mol kim loại lẫn số mol khí: phản xạ đầu tiên trong 3 giây phải là tính nhẩm xem <code>∑n<sub>e</sub>(KL)</code> có bằng <code>∑n<sub>e</sub>(khí)</code> hay không!',
          theoryApplyHtml: 'Chênh lệch <code>0.60 − 0.44 = 0.16 mol e</code> chia cho <code>8</code> cho ngay <code>0.02 mol NH₄NO₃</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu nhỏ dung dịch <code>KOH</code> dư vào dung dịch <code>Z</code> của Bài 3 và đun nóng (biết <code>Zn(OH)₂</code> tan trong kiềm dư tạo <code>ZnO₂²⁻</code>), khối lượng kết tủa thu được và số mol khí <code>NH₃</code> bay ra là bao nhiêu? (Đáp số: <code>0.20 mol Mg(OH)₂ = 11.6 g</code> và <code>0.02 mol NH₃</code>).'
        },
        4: {
          howToThinkHtml: 'Khi bài toán có 2 giai đoạn nối tiếp (Hòa tan trong <code>HCl/H₂SO₄</code> → Thêm <code>AgNO₃</code> dư), luôn kiểm tra bộ ba <code>{Fe²⁺, H⁺ dư, NO₃⁻ mới}</code> ở ranh giới chuyển tiếp!',
          theoryApplyHtml: 'Thay vì tách 2 giai đoạn dài dòng, tính tổng <code>n(NO) = 0.10 + 0.01 = 0.11 mol</code> rồi dùng bảo toàn electron toàn trình 1 dòng ra ngay <code>n(Ag) = 0.14 mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu ở giai đoạn 1 ta dùng <code>1.36 mol HCl</code> (vừa khít không dư <code>H⁺</code>) thì khối lượng kết tủa khi thêm <code>AgNO₃</code> dư sẽ là bao nhiêu? (Đáp số: <code>1.36 × 143.5 + 0.17 × 108 = 213.52 g</code>).'
        }
      }
    },
    303: {
      theoryConditionsHtml: 'Phương trình Henderson–Hasselbalch <code>pH = pKₐ + log₁₀([A⁻]₀/[HA]₀)</code> chỉ chính xác khi đồng thời thỏa 2 điều kiện: (1) nồng độ cả hai dạng đủ lớn so với <code>[H⁺]</code> và <code>[OH⁻]</code> (thường <code>C &gt; 100·Kₐ</code> và <code>4 ≤ pH ≤ 10</code>); (2) tỉ số <code>[A⁻]/[HA]</code> nằm trong vùng đệm <code>[0.05 .. 20]</code>. Tại điểm đầu (<code>0%</code>) và điểm tương đương (<code>100%</code>), bắt buộc phải chuyển sang công thức axit yếu hoặc bazơ yếu!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong lâm sàng hồi sức cấp cứu, phương trình Henderson–Hasselbalch dạng khí máu động mạch <code>pH = 6.10 + log₁₀([HCO₃⁻] ÷ (0.03 × P<sub>CO₂</sub>))</code> được máy phân tích khí máu tính tự động từng phút để chẩn đoán nhiễm toan chuyển hóa hay nhiễm toan hô hấp.',
      problems: {
        1: {
          howToThinkHtml: 'Đừng bao giờ trộn lẫn phản ứng một chiều (<code>K ≫ 1</code>) với cân bằng thuận nghịch (<code>K ≪ 1</code>) trong cùng một bước! Luôn lập dòng "Sau phản ứng trung hòa" theo số mol trước, rồi mới lấy tỉ số logarit.',
          theoryApplyHtml: 'Trong cùng một bình dung dịch, thể tích <code>V</code> ở tử và mẫu của <code>[A⁻]/[HA]</code> tự rút gọn nên có thể thay trực tiếp bằng tỉ số số mol <code>n(A⁻)/n(HA)</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Cần thêm tổng cộng bao nhiêu mol <code>HCl</code> khí vào dung dịch đệm ban đầu (<code>0.20 mol HA + 0.20 mol A⁻</code>) để <code>pH</code> giảm xuống đúng bằng <code>4.00</code>? (Đáp số: <code>(0.20 − x)/(0.20 + x) = 10⁻⁰·⁷⁶ ⇒ x ≈ 0.141 mol</code>).'
        },
        2: {
          howToThinkHtml: 'Nghe tới cụm từ <i>"tại điểm tương đương"</i>: tự nhắc mình 2 chữ vàng <b>"Muối + Pha loãng"</b>! Chất đầu đã hết sạch, chỉ còn sản phẩm muối nằm trong tổng thể tích <code>V₁ + V₂</code>.',
          theoryApplyHtml: 'Muối của bazơ mạnh (<code>Na⁺</code>) và axit yếu (<code>HCOO⁻</code>) luôn cho <code>pH &gt; 7</code> tại điểm tương đương.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính <code>pH</code> của bình chuẩn độ ở Bài 2 khi mới nhỏ được <code>12.5 mL NaOH 0.100 M</code> (điểm nửa tương đương) và khi nhỏ quá dư tới <code>26.0 mL NaOH 0.100 M</code> (Đáp số: <code>pH₁/₂ = pKₐ = 3.74</code>; <code>pH<sub>dư</sub> = 14 + log₁₀(0.10/51.0) = 11.29</code>).'
        },
        3: {
          howToThinkHtml: 'Với axit 3 nấc <code>H₃PO₄</code>, nhìn giá trị <code>pH = 7.40</code> đặt cạnh thước <code>[2.15 — 7.20 — 12.35]</code> thấy ngay chỉ có cặp biên giới quanh mốc <code>7.20</code> hoạt động.',
          theoryApplyHtml: 'Xác định đúng vai trò trong cặp <code>(H₂PO₄⁻ / HPO₄²⁻)</code>: chất ít <code>H⁺</code> hơn là bazơ liên hợp <code>HPO₄²⁻</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu pha loãng dung dịch đệm <code>0.200 M</code> vừa pha ở Bài 3 bằng nước cất gấp <code>5 lần</code> (bỏ qua hiệu ứng lực ion Debye–Hückel), <code>pH</code> lý thuyết và đệm năng thay đổi thế nào? (Đáp số: <code>pH</code> giữ nguyên <code>7.40</code>, nhưng đệm năng giảm đi 5 lần!).'
        },
        4: {
          howToThinkHtml: 'Vẽ trục bậc thang proton từ trên xuống: đỉnh cao nhất là <code>OH⁻</code>, bậc giữa là <code>CO₃²⁻ → HCO₃⁻</code> (chốt phenolphtalein), bậc thấp là <code>HCO₃⁻ → H₂CO₃</code> (chốt metyl da cam).',
          theoryApplyHtml: 'Hiệu số <code>V₁ − V₂</code> tách sạch phần của <code>NaOH</code> khỏi phần của <code>Na₂CO₃</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu một mẫu kiềm khác chứa <code>Na₂CO₃</code> và <code>NaHCO₃</code> (không có <code>NaOH</code>), khi chuẩn độ Warder thì quan hệ giữa <code>V₁</code> và <code>V₂</code> (thể tích thêm ở nấc 2) sẽ như thế nào? (Đáp số: <code>V₁ &lt; V₂</code>, trong đó <code>V₁</code> ứng với <code>Na₂CO₃</code> và <code>V₂ − V₁</code> ứng với <code>NaHCO₃</code> ban đầu!).'
        }
      }
    },
    304: {
      theoryConditionsHtml: 'Hệ thức gần đúng <code>ΔG°(T) ≈ ΔH°₂₉₈ − T·ΔS°₂₉₈</code> (xấp xỉ Ellingham) rất tốt khi không có sự chuyển pha (nóng chảy/sôi) của các chất tham gia trong khoảng nhiệt độ khảo sát. Mọi đại lượng dưới dấu logarit <code>ln K<sub>p</sub></code> bắt buộc phải không có thứ nguyên (chia mỗi áp suất riêng phần cho áp suất chuẩn <code>p° = 1 bar</code>).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Giản đồ Ellingham (vẽ các đường thẳng <code>ΔG°(T) = ΔH° − TΔS°</code> của các oxit kim loại theo nhiệt độ) là tấm bản đồ tối thượng của ngành luyện kim giúp kỹ sư biết chính xác ở nhiệt độ nào Cacbon, <code>CO</code>, Nhôm hay Magie khử được quặng Titan, Sắt, Silic.',
      problems: {
        1: {
          howToThinkHtml: 'Trước khi bấm máy tính bất kỳ bài toán Gibbs nào, hãy viết dòng đổi đơn vị <code>ΔH° (J/mol) = 1000 × ΔH° (kJ/mol)</code> ngay đầu trang nháp!',
          theoryApplyHtml: 'Vì <code>ΔS° = +160.5 &gt; 0</code>, khi chia bất đẳng thức <code>T·ΔS° ≥ ΔH°</code> cho <code>ΔS°</code> ta thu được cận dưới <code>T ≥ 1111 K</code> (nếu gặp bài <code>ΔS° &lt; 0</code> và <code>ΔH° &lt; 0</code>, phép chia cho số âm sẽ đảo chiều thành cận trên <code>T ≤ T<sub>max</sub></code>!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính áp suất cân bằng của khí <code>CO₂</code> (theo <code>bar</code>) phía trên <code>CaCO₃</code> nóng ở <code>T = 900 K</code> (Đáp số: <code>ΔG°₉₀₀ = +33.85 kJ/mol ⇒ P<sub>CO₂</sub> = exp(−33850 / (8.314×900)) = 0.0108 bar</code>).'
        },
        2: {
          howToThinkHtml: 'Coi các phương trình phản ứng hóa học như các phương trình đại số tuyến tính: nhân hệ số mấy vào phương trình thì nhân đúng hệ số đó vào <code>ΔH°</code>; đảo vế trái – phải thì đổi dấu <code>ΔH°</code>!',
          theoryApplyHtml: 'Định nghĩa chuẩn <code>Δ<sub>f</sub> H°</code> yêu cầu tạo thành đúng <b>1 mol</b> hợp chất từ các đơn chất ở dạng thù hình bền nhất tại <code>1 bar</code> (với Cacbon là <b>graphit</b> chứ không phải kim cương!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Biết <code>C(kim cương) + O₂ → CO₂</code> có <code>ΔH° = −395.4 kJ/mol</code>, hãy tính biến thiên enthalpy của quá trình chuyển than chì thành kim cương (Đáp số: <code>+1.9 kJ/mol</code>).'
        },
        3: {
          howToThinkHtml: 'Đừng nhầm dấu của <code>ΔG°</code> (cho biết <code>K &gt; 1</code> hay <code>K &lt; 1</code>) với dấu của <code>ΔG</code> tức thời (cho biết chiều dịch chuyển thực tế từ trạng thái đầu)! Ngay cả khi <code>ΔG° &gt; 0</code>, xuất phát từ chất đầu nguyên chất vẫn luôn tạo ra một lượng sản phẩm cân bằng <code>α &gt; 0</code>.',
          theoryApplyHtml: 'Với phản ứng dạng <code>A(k) ⇌ 2B(k)</code>, công thức tổng quát <code>K<sub>p</sub> = 4α²P / (1 − α²)</code> là vũ khí giải nhanh cực mạnh đáng tự chứng minh thành thạo.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu giảm áp suất tổng của bình xuống còn <code>P = 0.100 bar</code> ở cùng nhiệt độ <code>298 K</code> thì độ phân li <code>α</code> của <code>N₂O₄</code> tăng lên bao nhiêu phần trăm? (Đáp số: <code>α = √[0.1482 / (0.4 + 0.1482)] = 52.0%</code>!).'
        },
        4: {
          howToThinkHtml: 'Kiểm tra dấu của <code>Δn</code> bằng trực giác vật lý: ở nhiệt độ cao <code>RT ≈ 64.3 &gt; 1</code>, phản ứng giảm số mol khí (<code>Δn = −2 &lt; 0</code>) phải có <code>K<sub>p</sub></code> nhỏ hơn <code>K<sub>c</sub></code> hàng nghìn lần!',
          theoryApplyHtml: 'Thay <code>R = 0.08314 L·bar/(mol·K)</code> và <code>T = 773 K</code> vào <code>K<sub>p</sub> = K<sub>c</sub> · (RT)⁻²</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính biến thiên năng lượng tự do Gibbs chuẩn <code>Δ<sub>r</sub> G°₇₇₃</code> của phản ứng tổng hợp amoniac ở <code>773 K</code> từ kết quả <code>K<sub>p</sub></code> vừa tìm được (Đáp số: <code>ΔG° = −8.314 × 773 × ln(1.4527×10⁻⁵) = +71.6 kJ/mol</code>).'
        }
      }
    },
    305: {
      theoryConditionsHtml: 'Điều kiện cần và đủ để một phân tử có tính quang hoạt (chiral) là phân tử đó <b>không trùng khít với ảnh của nó qua gương phẳng</b> (tương đương không có trục đối xứng quay-phản xạ <code>Sₙ</code>, đặc biệt là không có mặt phẳng đối xứng <code>σ = S₁</code> và tâm đối xứng <code>i = S₂</code>). Sự có mặt của cacbon bất đối <code>C*</code> chưa chắc làm phân tử quang hoạt (như đồng phân <i>meso</i>), và ngược lại một số phân tử không có <code>C*</code> vẫn quang hoạt (như allene <code>R₁R₂C=C=CR₃R₄</code> hay biphenyl cản trở quay)!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Giải Nobel Hóa học năm 2001 (Knowles, Noyori, Sharpless) và năm 2021 (List, MacMillan — xúc tác hữu cơ bất đối xứng) cho phép tổng hợp chọn lọc chỉ một đối quang <code>(R)</code> hoặc <code>(S)</code> với độ dư đối quang <code>ee &gt; 99%</code> để loại bỏ tác dụng phụ nguy hiểm của đối quang kia.',
      problems: {
        1: {
          howToThinkHtml: 'Điểm danh tuần tự từng nguyên tử dọc xương sống cacbon: gặp <code>CH(X)</code> kiểm tra 4 nhánh; gặp <code>CH=CH</code> kiểm tra 2 nhánh ở mỗi đầu; cuối cùng nhìn tổng thể hai đầu phân tử xem có đối xứng gương không.',
          theoryApplyHtml: 'Mạch bất đối xứng có <code>2</code> tâm <code>C*</code> + <code>1</code> tâm <code>E/Z</code> ⇒ <code>2³ = 8</code> đồng phân.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay nhóm <code>–Cl</code> ở <code>C6</code> của chất <code>X</code> bằng nhóm <code>–OH</code> và bỏ nhóm <code>–CH₂–</code> ở <code>C5</code> để được phân tử đối xứng <code>CH₃–CH(OH)–CH=CH–CH(OH)–CH₃</code> (<i>hex-3-en-2,5-điol</i>), tổng số đồng phân lập thể còn lại bao nhiêu? (Đáp số: <code>6</code> đồng phân, gồm 2 cặp đối quang và 2 đồng phân <i>meso</i> của cả dạng <i>E</i> và <i>Z</i>!).'
        },
        2: {
          howToThinkHtml: 'Đừng bao giờ mặc định "nghịch đảo Walden luôn biến <code>R</code> thành <code>S</code>"! Phải kiểm tra lại thứ tự ưu tiên CIP của nhóm mới gắn vào (ví dụ nếu thế <code>–Br</code> bằng <code>–SH</code> hay <code>–OCH₃</code> hoặc có nhóm <code>–CF₃</code> kề bên có thể làm đổi thứ tự hạng #1/#2!). Ở đây <code>–CN</code> vẫn đứng hạng #1 nên <code>(R) → (S)</code> là chắc chắn.',
          theoryApplyHtml: 'Dùng <code>ee = %(đồng phân trội) − %(đồng phân lặn)</code> để quy thẳng ra góc quay cực.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thực hiện phản ứng thế tiếp theo một lần S<sub>N</sub>2 thuần túy 100% nữa trên sản phẩm <code>(S)</code> bằng một tác nhân khác vẫn giữ hạng CIP #1, cấu hình thu được quay về dạng nào? (Đáp số: Nghịch đảo kép 2 lần trả lại cấu hình gốc <code>(R)</code> — thủ thuật kinh điển của hóa tổng hợp!).'
        },
        3: {
          howToThinkHtml: 'Vẽ công thức chiếu Fischer thẳng đứng với hai nhóm <code>–CHO</code> ở đỉnh trên và đáy dưới: mặt phẳng đối xứng ngang đi cắt ngang qua nguyên tử chính giữa <code>C3</code> sẽ hiện ra rõ mồn một trước mắt!',
          theoryApplyHtml: 'Phân biệt rạch ròi tâm bất đối thực sự (khi hai nửa khác cấu hình) và tâm giả bất đối <code>r/s</code> (khi hai nửa là đối quang của nhau).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Bốn đường D-anđopentozơ (D-ribozơ, D-arabinozơ, D-xilozơ, D-lixozơ) đường nào khi khử bằng <code>NaBH₄</code> cho sản phẩm anđitol không làm quay mặt phẳng ánh sáng phân cực? (Đáp số: D-ribozơ và D-xilozơ cho hai đồng phân <i>meso</i>; còn D-arabinozơ và D-lixozơ cùng cho một anđitol quang hoạt duy nhất!).'
        },
        4: {
          howToThinkHtml: 'Khi cộng <code>HX</code> vào anken có nhánh <code>–CH(CH₃)₂</code> hoặc <code>–C(CH₃)₃</code> đứng ngay sát nối đôi, còi báo động <b>"Chuyển vị 1,2!"</b> phải lập tức vang lên!',
          theoryApplyHtml: 'Áp dụng nguyên lý Curtin–Hammett / kiểm soát động học song song từ chung một trung gian: tỉ lệ sản phẩm bằng tỉ số hằng số tốc độ hiệu dụng.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Dự đoán sản phẩm chính khi đun ancol <i>3,3-đimetylbutan-2-ol</i> với <code>H₂SO₄</code> đặc ở <code>170 °C</code> (tách nước E1 có chuyển vị <code>1,2-metyl</code>): (Đáp số: <i>2,3-đimetylbut-2-en</i> tetrasubstituted siêu bền!).'
        }
      }
    },
    306: {
      theoryConditionsHtml: 'Trong phương pháp Winkler, mẫu nước chứa nhiều ion nitrit <code>NO₂⁻</code> (từ nước thải nông nghiệp) sẽ gây sai số dương vì <code>NO₂⁻</code> cũng oxi hóa <code>I⁻ → I₂</code> trong môi trường axit; để khử nhiễu, quy chuẩn Winkler cải tiến (Azide modification) thêm một lượng nhỏ <code>NaN₃</code> để phá hủy sạch <code>NO₂⁻</code> thành khí <code>N₂</code> trơ trước khi chuẩn độ!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Dù ngày nay có đầu dò quang học phát quang và điện cực màng Clark đo nhanh DO ngoài hiện trường, phương pháp chuẩn độ hóa học Winkler vẫn là <b>tiêu chuẩn gốc quốc tế ISO 5813</b> dùng để hiệu chuẩn (<i>calibrate</i>) mọi cảm biến điện tử đo oxy hòa tan trên thế giới!',
      problems: {
        1: {
          howToThinkHtml: 'Khi gặp chuỗi 3–4 phản ứng nối tiếp trong hóa phân tích (như Winkler), chỉ cần theo dõi chất đầu tiên (<code>O₂</code>) và chất chuẩn cuối cùng trên buret (<code>Na₂S₂O₃</code>), kiểm tra xem các chất trung gian (<code>Mn, I</code>) có quay về đúng mức số oxi hóa ban đầu không — nếu có thì bảo toàn electron đầu – cuối chốt tỉ lệ trong 5 giây!',
          theoryApplyHtml: 'Tỉ lệ <code>1 O₂ : 4 Na₂S₂O₃</code> tương đương <code>1 mol S₂O₃²⁻ ↔ 8.00 g O₂</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu bình Winkler dung tích <code>100.0 mL</code> phải bỏ đi <code>2.0 mL</code> nước mẫu ở cổ bình do thể tích của <code>1.0 mL MnSO₄</code> và <code>1.0 mL</code> kiềm iotua chiếm chỗ, thể tích mẫu nước thực sự cần chia ở mẫu số là bao nhiêu? (Đáp số: <code>98.0 mL = 0.0980 L ⇒ DO = 8.57 mg/L</code> — hiệu chỉnh thể tích chuẩn của đề thi Thực hành IChO!).'
        },
        2: {
          howToThinkHtml: 'Vẽ sơ đồ dòng mẫu: <code>[Cân rắn m₀] → [Bình định mức 100 mL] → [Hút pipet 20 mL] → [Chuẩn độ buret]</code>. Viết hệ số <code>× (100/20)</code> đỏ chót ngay trên mũi tên trước khi bắt đầu tính!',
          theoryApplyHtml: 'Tỉ lệ <code>5 Fe²⁺ : 1 MnO₄⁻</code> bắt nguồn từ <code>Fe⁺² → Fe⁺³ + 1e</code> và <code>Mn⁺⁷ + 5e → Mn⁺²</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thực hiện phản ứng giữa <code>KMnO₄</code> và chất khử trong môi trường <b>trung tính hoặc kiềm yếu</b> (tạo kết tủa <code>MnO₂</code> thay vì <code>Mn²⁺</code>), số electron trao đổi của mỗi <code>MnO₄⁻</code> còn lại bao nhiêu? (Đáp số: chỉ còn <code>3e</code> thay vì <code>5e</code>!).'
        },
        3: {
          howToThinkHtml: 'Trong mọi bài chuẩn độ ngược, vẽ một thanh thẳng tổng lượng thuốc thử dư ban đầu (<code>H₂C₂O₄</code>) chia làm 2 đoạn: <code>[Đoạn ăn bởi mẫu quặng] + [Đoạn dư ăn bởi buret KMnO₄]</code>.',
          theoryApplyHtml: 'Bảo toàn electron tổng: <code>2·n(H₂C₂O₄)<sub>tổng</sub> = 2·n(MnO₂) + 5·n(KMnO₄)</code> giúp tránh nhầm hệ số chéo <code>5/2</code> và <code>2/5</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Thay <code>H₂C₂O₄</code> bằng lượng dư <code>KI</code> trong môi trường axit để hòa tan <code>0.500 g</code> quặng pyrolusit trên thì lượng <code>I₂</code> sinh ra sẽ tiêu tốn bao nhiêu mL dung dịch <code>Na₂S₂O₃ 0.250 M</code>? (Đáp số: <code>n(S₂O₃²⁻) = 2·n(MnO₂) = 0.0100 mol ⇒ V = 40.0 mL</code>).'
        },
        4: {
          howToThinkHtml: 'Phân biệt hai họ chuẩn độ iot trong tiếng Anh học thuật: <b>Iodimetry</b> (chuẩn độ trực tiếp chất khử mạnh như Vitamin C bằng <code>I₂</code> / <code>KIO₃+KI</code>, cho hồ tinh bột từ đầu, không màu → xanh tím) và <b>Iodometry</b> (cho <code>KI</code> dư gặp chất oxi hóa giải phóng <code>I₂</code> rồi chuẩn độ bằng <code>Na₂S₂O₃</code>, cho hồ tinh bột lúc sắp hết màu vàng rơm, xanh tím → không màu)!',
          theoryApplyHtml: 'Trong hệ <code>KIO₃ + 5KI</code> dư, mỗi <code>1 mol KIO₃</code> cung cấp <code>3 mol I₂</code> tương đương <code>6 mol electron</code> oxi hóa được <code>3 mol</code> Vitamin C.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Vì sao khi pha mẫu viên sủi Vitamin C phải dùng <b>nước cất vừa đun sôi để nguội</b> và chuẩn độ ngay lập tức? (Đáp số: Đun sôi để đuổi sạch oxy hòa tan <code>O₂</code>, tránh cho Vitamin C bị oxy không khí oxi hóa chậm trước khi kịp chuẩn độ!).'
        }
      }
    }
  };
})();
