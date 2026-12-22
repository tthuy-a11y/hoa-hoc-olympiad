/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — CẤP ĐỘ 1 (LỚP 6–7: KHTN NÂNG CAO, ANCQ JR & VANDA)
   6 Chuyên Đề Cốt Lõi (101..106) × 4 Bài Phân Bậc = 24 Bài Toán Thực Nghiệm
   ========================================================================== */

(function () {
  const H = window.SCIENCE_HELPERS || {
    frac: (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`,
    rxn: (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⟶</span></span>`,
    eqRxn: (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⇌</span></span>`,
    nuclide: (a, z, sym) => `<span class="m-nuclide"><span class="az"><span>${a}</span><span>${z}</span></span><span>${sym}</span></span>`
  };

  window.COMPILED_LEVEL_1 = [
    /* ======================================================================
       CHUYÊN ĐỀ 101: HẠT CƠ BẢN (p, n, e), ĐỒNG VỊ & NGUYÊN TỬ KHỐI TRUNG BÌNH
       ====================================================================== */
    {
      id: 101,
      grade: 1,
      domain: 'atom',
      curriculumRank: 1,
      traditions: ['vn', 'asia'],
      topic: 'Dạng 1: Hạt Cơ Bản (p, n, e), Đồng Vị & Nguyên Tử Khối Trung Bình',
      shortTitle: 'Hạt Cơ Bản (p, n, e), Đồng Vị & Nguyên Tử Khối Trung Bình',
      title: 'Giải Mã Tỉ Lệ Đồng Vị Clo Tự Nhiên Từ Phổ Khối Lượng',
      exam: 'ANCQ Hoàng Gia Úc (Junior) & KHTN Lớp 7 Nâng Cao',
      stars: 2,
      vizId: 'chem_101_atom',
      vizTitle: 'Mô Hình Hạt Nhân – Vỏ Electron & Cân Đòn Bẩy Phổ Đồng Vị',
      vizGuideHtml: 'Kéo thanh trượt tỉ lệ đồng vị nhẹ để quan sát sự dịch chuyển của nguyên tử khối trung bình trên trục khối phổ.',
      answerUnit: '%',
      answerTolerance: { value: 75, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập % số nguyên tử đồng vị nhẹ...',
      acceptedAnswers: ['75'],
      statementHtml: `
        <p>Trong tự nhiên, nguyên tố clo (<code>Cl</code>, số hiệu nguyên tử <code>Z = 17</code>) tồn tại chủ yếu dưới dạng hai đồng vị bền là <code>³⁵Cl</code> (có số khối <code>A₁ = 35</code>) và <code>³⁷Cl</code> (có số khối <code>A₂ = 37</code>). Phân tích mẫu muối biển tinh khiết bằng phương pháp phổ khối lượng cho thấy nguyên tử khối trung bình của clo là <code>M̄ = 35.5</code> (coi nguyên tử khối của mỗi đồng vị xấp xỉ bằng số khối của nó).</p>
        <p>Tính phần trăm số nguyên tử (theo đơn vị <code>%</code>) của đồng vị nhẹ <code>³⁵Cl</code> trong tự nhiên.</p>
      `,
      hints: [
        'Hai đồng vị của cùng nguyên tố <code>Cl</code> có cùng số proton <code>p = 17</code> nhưng khác số neutron (<code>18</code> và <code>20</code>); tổng phần trăm số nguyên tử của hai đồng vị luôn bằng <code>100%</code>.',
        'Gọi <code>x</code> là phần trăm số nguyên tử của <code>³⁵Cl</code> thì phần trăm của <code>³⁷Cl</code> là <code>100 − x</code>. Viết biểu thức trung bình cộng có trọng số cho <code>M̄ = 35.5</code>.',
        'So sánh khoảng cách từ <code>35.5</code> tới hai mốc <code>35</code> và <code>37</code>: điểm cân bằng <code>35.5</code> nằm gần <code>35</code> gấp mấy lần so với <code>37</code>?'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Nguyên tử khối trung bình <code>M̄ = 35.5</code> không có nghĩa là một nguyên tử clo có "nửa hạt neutron", mà là giá trị trung bình có trọng số theo độ phổ biến của hai loại nguyên tử <code>³⁵Cl</code> và <code>³⁷Cl</code>.</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> Đặt ẩn phần trăm (hoặc phần mol) <code>x</code> cho đồng vị nhẹ <code>³⁵Cl</code>, suy ra đồng vị nặng <code>³⁷Cl</code> chiếm phần bù <code>100% − x</code>.</li>
          <li><b>Bước mở khóa 2:</b> Thiết lập phương trình trung bình cộng trọng số (hoặc quy tắc đòn bẩy khối lượng quanh điểm tựa <code>35.5</code>) để tìm trực tiếp <code>x</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Trung bình trọng số ★',
          title: 'Lập phương trình nguyên tử khối trung bình theo phần trăm đồng vị',
          bodyHtml: `
            <p><b>Bước 1 (Gọi ẩn và đặt điều kiện):</b> Gọi <code>x</code> (<code>%</code>, với <code>0 &lt; x &lt; 100</code>) là phần trăm số nguyên tử của đồng vị nhẹ <code>³⁵Cl</code>. Vì clo tự nhiên chỉ gồm hai đồng vị bền nên phần trăm số nguyên tử của <code>³⁷Cl</code> là <code>100 − x</code> (<code>%</code>).</p>
            <p><b>Bước 2 (Thiết lập công thức nguyên tử khối trung bình):</b></p>
            <div class="math-block">M̄ = ${H.frac('A₁ × x + A₂ × (100 − x)', '100')} = 35.5</div>
            <p><b>Bước 3 (Thay số và biến đổi đại số):</b> Thay <code>A₁ = 35</code> và <code>A₂ = 37</code> vào phương trình:</p>
            <div class="math-block">35x + 37(100 − x) = 3550 ⟹ 3700 − 2x = 3550 ⟹ 2x = 150 ⟹ x = 75</div>
            <p><b>Bước 4 (Kiểm chứng cấu tạo hạt &amp; kết luận):</b> Đồng vị <code>³⁵Cl</code> (<code>17p, 18n, 17e</code>) chiếm <code>75%</code>, còn đồng vị <code>³⁷Cl</code> (<code>17p, 20n, 17e</code>) chiếm <code>25%</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Đòn bẩy đường chéo',
          title: 'Cân bằng mô-men khối lượng quanh điểm tựa M̄ = 35.5',
          bodyHtml: `
            <p><b>Bước 1 (Góc nhìn đòn bẩy khối lượng):</b> Xem <code>M̄ = 35.5</code> là điểm tựa thăng bằng giữa hai đầu mút số khối <code>A₁ = 35</code> và <code>A₂ = 37</code>. Độ dài hai cánh tay đòn lần lượt là:</p>
            <div class="math-block">Δ₁ = |35.5 − 35| = 0.5 &nbsp;&nbsp;và&nbsp;&nbsp; Δ₂ = |37 − 35.5| = 1.5</div>
            <p><b>Bước 2 (Suy ra tỉ lệ số nguyên tử):</b> Tỉ lệ số nguyên tử tỉ lệ nghịch với cánh tay đòn: <code>n(³⁵Cl) : n(³⁷Cl) = Δ₂ : Δ₁ = 1.5 : 0.5 = 3 : 1</code>. Do đó <code>³⁵Cl</code> chiếm <code>3 ÷ (3 + 1) × 100% = 75%</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Đồng vị nhẹ <code>³⁵Cl</code> chiếm chính xác <code>75%</code> tổng số nguyên tử clo tự nhiên.',
      answerCalcHtml: '<code>(37 − 35.5) ÷ (37 − 35) × 100% = 1.5 ÷ 2 × 100% = 75%</code>.',
      answerVerifyHtml: 'Thử lại: <code>0.75 × 35 + 0.25 × 37 = 26.25 + 9.25 = 35.50</code> (khớp 100% giả thiết).',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Học sinh rất dễ đảo ngược tỉ lệ đòn bẩy, gán phần lớn hơn (<code>75%</code>) cho đồng vị nặng <code>³⁷Cl</code>. Hãy luôn kiểm tra cảm nhận vật lý: <code>35.5</code> nằm sát mốc <code>35</code> hơn hẳn mốc <code>37</code> nên đồng vị <code>³⁵Cl</code> bắt buộc phải chiếm đa số (<code>&gt; 50%</code>)!</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Với mọi nguyên tố gồm hai đồng vị có số khối <code>A₁ &lt; A₂</code> và nguyên tử khối trung bình <code>M̄</code>, phần trăm đồng vị nhẹ luôn tính nhanh trong 3 giây bằng công thức <code>%(A₁) = (A₂ − M̄) ÷ (A₂ − A₁) × 100%</code>.</p>`,

      exam2: {
        title: 'Giải Phương Trình Tổng Hạt Cơ Bản (p, n, e) Của Kim Loại Nhẹ',
        exam: 'Đề Khảo Sát HSG KHTN 7 & Vanda Science Quốc Tế',
        twistSummary: 'Kết hợp điều kiện trung hòa điện (p = e) với độ chênh lệch hạt không mang điện và mang điện trong hạt nhân.',
        answerUnit: '',
        answerPlaceholder: 'Nhập số khối A của nguyên tử X...',
        acceptedAnswers: ['27'],
        statementHtml: `
          <p>Nguyên tử của một nguyên tố kim loại nhẹ <code>X</code> ở trạng thái trung hòa điện có tổng số hạt cơ bản gồm proton (<code>p</code>), neutron (<code>n</code>) và electron (<code>e</code>) bằng <code>40</code>. Trong hạt nhân của nguyên tử <code>X</code>, số hạt không mang điện nhiều hơn số hạt mang điện là <code>1</code> hạt. Biết số khối của hạt nhân được tính bằng <code>A = p + n</code>.</p>
          <p>Xác định số khối <code>A</code> của hạt nhân nguyên tử <code>X</code>.</p>
        `,
        hints: [
          'Nguyên tử trung hòa điện nên số electron ở vỏ bằng số proton trong hạt nhân: <code>e = p</code>. Vậy tổng số hạt của cả nguyên tử viết gọn theo <code>p</code> và <code>n</code> như thế nào?',
          'Cẩn thận đọc kỹ phạm vi so sánh: "Trong <b>hạt nhân</b>", hạt không mang điện là <code>n</code> còn hạt mang điện chỉ có <code>p</code> (không tính electron ở lớp vỏ!).',
          'Giải hệ hai phương trình bậc nhất hai ẩn <code>2p + n = 40</code> và <code>n − p = 1</code> để tìm <code>p, n</code> rồi cộng lại ra <code>A = p + n</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Chìa khóa phân loại bài toán tổng hạt nằm ở ranh giới không gian: xét <i>toàn nguyên tử</i> (hạt mang điện là <code>p + e = 2p</code>) hay chỉ xét <i>trong hạt nhân</i> (hạt mang điện chỉ là <code>p</code>).</p>
          <ol>
            <li><b>Phương trình tổng hạt toàn nguyên tử:</b> Vì <code>p = e</code> nên <code>p + n + e = 2p + n = 40</code>.</li>
            <li><b>Phương trình hiệu hạt trong hạt nhân:</b> Hạt nhân chỉ chứa proton và neutron nên <code>n − p = 1</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập hệ phương trình hạt cơ bản):</b> Trong nguyên tử trung hòa luôn có <code>p = e</code>. Theo giả thiết tổng hạt bằng <code>40</code> và trong hạt nhân neutron nhiều hơn proton <code>1</code> hạt, ta có hệ:</p>
          <div class="math-block">2p + n = 40 &nbsp;&nbsp;(1) &nbsp;&nbsp;&nbsp;và&nbsp;&nbsp;&nbsp; n − p = 1 &nbsp;&nbsp;(2)</div>
          <p><b>Bước 2 (Giải tìm p và n):</b> Từ (2) thế <code>n = p + 1</code> vào (1):</p>
          <div class="math-block">2p + (p + 1) = 40 ⟹ 3p = 39 ⟹ p = 13 &nbsp;(electron e = 13)</div>
          <p>Suy ra số hạt neutron là <code>n = 13 + 1 = 14</code> (nguyên tố Nhôm <code>Al</code>, <code>Z = 13</code>).</p>
          <p><b>Bước 3 (Tính số khối hạt nhân A):</b> Số khối <code>A = p + n = 13 + 14 = 27</code> (đồng vị bền ${H.nuclide(27, 13, 'Al')}).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Dùng bất đẳng thức bền hạt nhân cho nguyên tố nhẹ Z ≤ 82):</b> Với các đồng vị bền nhẹ luôn có <code>1 ≤ n ÷ p ≤ 1.5</code>. Thay <code>n = 40 − 2p</code> được <code>p ≤ 40 − 2p ≤ 1.5p ⟹ 11.43 ≤ p ≤ 13.33</code>. Vì <code>p</code> nguyên dương nên chỉ có <code>p ∈ {12, 13}</code>: nếu <code>p = 12</code> thì <code>n = 16</code> (<code>n − p = 4 ≠ 1</code>, loại); nếu <code>p = 13</code> thì <code>n = 14</code> (<code>n − p = 1</code>, thỏa mãn <code>A = 27</code>).</p>
        `,
        finalAnswerHtml: `Số khối của hạt nhân nguyên tử <code>X</code> là <code>A = 27</code> (nhôm ${H.nuclide(27, 13, 'Al')}).`,
        answerCalcHtml: '<code>p = (40 − 1) ÷ 3 = 13; n = 14 ⟹ A = 13 + 14 = 27</code>.',
        answerVerifyHtml: 'Kiểm tra: tổng hạt <code>13 + 14 + 13 = 40</code>; hiệu hạt trong nhân <code>14 − 13 = 1</code> (khớp tuyệt đối).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm "hạt mang điện trong hạt nhân" với "hạt mang điện của nguyên tử"</div><p>Nếu đọc lướt và viết nhầm thành <code>n − 2p = 1</code> (hoặc <code>2p − n = 1</code>), bạn sẽ giải ra nghiệm lẻ không nguyên! Hãy luôn gạch chân cụm từ <b>"trong hạt nhân"</b> (chỉ có <code>p</code> mang điện) hay <b>"trong nguyên tử"</b> (cả <code>p + e = 2p</code> mang điện).</p>`
      },

      exam3: {
        title: 'Tính Khối Lượng Riêng Đồng Vị ⁶⁵Cu Trong Tinh Thể Muối Đồng Sunfat',
        exam: 'ANCQ Junior High Distinction & Olympic KHTN 7',
        twistSummary: 'Nối chuỗi hai tầng: từ nguyên tử khối trung bình tìm phần trăm đồng vị rồi quy ra khối lượng đồng vị cụ thể trong hợp chất.',
        answerUnit: 'g',
        answerTolerance: { value: 35.1, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng của riêng ⁶⁵Cu (g)...',
        acceptedAnswers: ['35.1', '35.10', '351/10'],
        statementHtml: `
          <p>Đồng tự nhiên (<code>Cu</code>, <code>Z = 29</code>) gồm hai đồng vị bền là <code>⁶³Cu</code> (số khối <code>63</code>) và <code>⁶⁵Cu</code> (số khối <code>65</code>), có nguyên tử khối trung bình chính xác là <code>M̄(Cu) = 63.54</code>. Hòa tan hoàn toàn <code>319.08 g</code> muối đồng(II) sunfat khan <code>CuSO₄</code> tinh khiết vào nước cất. Cho nguyên tử khối của lưu huỳnh và oxi là <code>S = 32, O = 16</code> (lấy nguyên tử khối từng đồng vị đồng bằng số khối tương ứng).</p>
          <p>Tính khối lượng (theo đơn vị <code>g</code>) của riêng các nguyên tử đồng vị <code>⁶⁵Cu</code> có mặt trong <code>319.08 g</code> muối <code>CuSO₄</code> trên.</p>
        `,
        hints: [
          'Trước hết tính phân tử khối trung bình của <code>CuSO₄</code> từ <code>M̄(Cu) = 63.54</code> để suy ra tổng số mol phân tử <code>CuSO₄</code> (cũng chính là tổng số mol nguyên tử <code>Cu</code>).',
          'Áp dụng công thức đòn bẩy đồng vị tìm tỉ lệ phần trăm số nguyên tử của đồng vị nặng <code>⁶⁵Cu</code> từ <code>63.54</code>, <code>63</code> và <code>65</code>.',
          'Khi tính khối lượng riêng của đồng vị <code>⁶⁵Cu</code>, nhớ nhân số mol <code>⁶⁵Cu</code> với số khối <code>65</code> của chính đồng vị đó (không nhân với <code>63.54</code>!).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Trong 1 mol phân tử <code>CuSO₄</code> có đúng 1 mol nguyên tử <code>Cu</code> hỗn hợp tự nhiên. Khi tách riêng một đồng vị cụ thể, ta phải dùng <i>phần mol đồng vị đó</i> nhân với <i>khối lượng mol riêng của đồng vị đó</i>.</p>
          <ol>
            <li><b>Tìm tổng số mol nguyên tử Cu:</b> <code>M(CuSO₄) = 63.54 + 32 + 64 = 159.54 g/mol ⟹ n(Cu) = 2.00 mol</code>.</li>
            <li><b>Tách phần mol và nhân số khối riêng:</b> Tính phần mol <code>y</code> của <code>⁶⁵Cu</code>, từ đó <code>m(⁶⁵Cu) = n(Cu) × y × 65</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính tổng số mol nguyên tử Cu trong mẫu muối):</b> Phân tử khối trung bình của <code>CuSO₄</code> là <code>M = 63.54 + 32 + 4 × 16 = 159.54 g/mol</code>. Số mol <code>CuSO₄</code> (bằng tổng số mol nguyên tử <code>Cu</code>) là:</p>
          <div class="math-block">n(Cu) = n(CuSO₄) = ${H.frac('319.08', '159.54')} = 2.00 mol</div>
          <p><b>Bước 2 (Tìm phần mol đồng vị ⁶⁵Cu):</b> Gọi <code>y</code> là phần mol của <code>⁶⁵Cu</code> (<code>0 &lt; y &lt; 1</code>), ta có:</p>
          <div class="math-block">63(1 − y) + 65y = 63.54 ⟹ 63 + 2y = 63.54 ⟹ y = 0.27 &nbsp;(tức 27%)</div>
          <p><b>Bước 3 (Tính khối lượng nguyên tử đồng vị ⁶⁵Cu):</b> Số mol nguyên tử <code>⁶⁵Cu</code> là <code>2.00 × 0.27 = 0.54 mol</code>. Nhân với khối lượng mol riêng <code>65 g/mol</code> của <code>⁶⁵Cu</code>:</p>
          <div class="math-block">m(⁶⁵Cu) = 0.54 × 65 = 35.1 g</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính qua phần trăm khối lượng trong phân tử):</b> Trong <code>1 mol</code> <code>CuSO₄</code> (nặng <code>159.54 g</code>) luôn chứa <code>0.27 mol</code> <code>⁶⁵Cu</code> nặng <code>0.27 × 65 = 17.55 g</code>. Vì mẫu muối nặng gấp đôi <code>1 mol</code> (<code>319.08 ÷ 159.54 = 2</code>) nên khối lượng <code>⁶⁵Cu</code> bằng <code>2 × 17.55 = 35.1 g</code>.</p>
        `,
        finalAnswerHtml: 'Khối lượng của riêng các nguyên tử đồng vị <code>⁶⁵Cu</code> trong mẫu muối là <code>35.1 g</code>.',
        answerCalcHtml: '<code>n(Cu) = 319.08 ÷ 159.54 = 2.00 mol; %(⁶⁵Cu) = 27% ⟹ m(⁶⁵Cu) = 2.00 × 0.27 × 65 = 35.1 g</code>.',
        answerVerifyHtml: 'Kiểm tra tổng khối lượng đồng: <code>m(⁶³Cu) = 2.00 × 0.73 × 63 = 91.98 g</code>; cộng lại <code>91.98 + 35.10 = 127.08 g = 2.00 × 63.54 g</code> (khớp 100%!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhân nhầm số mol đồng vị riêng với nguyên tử khối trung bình</div><p>Rất nhiều thí sinh sau khi tìm đúng <code>n(⁶⁵Cu) = 0.54 mol</code> lại theo thói quen nhân với <code>63.54</code> ra <code>34.31 g</code>! Đã tách riêng đồng vị <code>⁶⁵Cu</code> thì mỗi mol của nó nặng đúng <code>65 g</code> chứ không còn là hỗn hợp trung bình <code>63.54 g</code> nữa.</p>`
      },

      exam4: {
        title: 'Tổ Hợp Xác Suất Ba Vạch Phổ Phân Tử Khí Cl₂ Tự Nhiên',
        exam: 'IJSO Junior Selection & Vanda Science Gold Medal',
        twistSummary: 'Ứng dụng xác suất ghép cặp độc lập hai nguyên tử để giải thích tỉ lệ cường độ 9 : 6 : 1 của 3 đỉnh khối phổ Cl₂.',
        answerUnit: '%',
        answerTolerance: { value: 37.5, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập % số phân tử Cl₂ có M = 72...',
        acceptedAnswers: ['37.5', '75/2'],
        statementHtml: `
          <p>Khí clo tự nhiên gồm các phân tử hai nguyên tử <code>Cl₂</code> được hình thành do sự ghép đôi ngẫu nhiên, độc lập từ hai đồng vị bền <code>³⁵Cl</code> (chiếm <code>75%</code> tổng số nguyên tử) và <code>³⁷Cl</code> (chiếm <code>25%</code> tổng số nguyên tử). Khi đưa mẫu khí <code>Cl₂</code> vào buồng đo phổ khối lượng, máy ghi nhận ba vạch phân tử ứng với các phân tử khối <code>70</code>, <code>72</code> và <code>74</code>.</p>
          <p>Tính phần trăm số phân tử (theo đơn vị <code>%</code>) của loại phân tử <code>Cl₂</code> có phân tử khối bằng <code>72</code> trong mẫu khí tự nhiên trên.</p>
        `,
        hints: [
          'Phân tử <code>Cl₂</code> có phân tử khối bằng <code>72</code> phải được ghép từ những đồng vị nào trong hai đồng vị <code>³⁵Cl</code> và <code>³⁷Cl</code>?',
          'Hình dung chọn lần lượt Nguyên tử thứ 1 và Nguyên tử thứ 2 để ghép thành một phân tử <code>Cl₂</code>: để có 1 nguyên tử <code>³⁵Cl</code> và 1 nguyên tử <code>³⁷Cl</code>, có mấy thứ tự ghép khác nhau?',
          'Cộng xác suất của cả hai trường hợp <code>(³⁵Cl – ³⁷Cl)</code> và <code>(³⁷Cl – ³⁵Cl)</code>, rồi kiểm tra xem tổng xác suất của cả 3 vạch <code>M = 70, 72, 74</code> đã đúng bằng <code>100%</code> chưa.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Mỗi phân tử <code>Cl₂</code> là kết quả của hai phép chọn độc lập với xác suất <code>p = 0.75</code> (<code>³⁵Cl</code>) và <code>q = 0.25</code> (<code>³⁷Cl</code>), tuân theo khai triển nhị thức <code>(p + q)² = p² + 2pq + q² = 1</code>.</p>
          <ol>
            <li><b>Nhận diện cấu tạo M = 72:</b> <code>35 + 37 = 72</code>, tức phân tử hỗn tạp <code>³⁵Cl³⁷Cl</code>.</li>
            <li><b>Đếm đủ 2 hoán vị vị trí:</b> Vị trí (1) là <code>³⁵Cl</code>, vị trí (2) là <code>³⁷Cl</code> hoặc ngược lại ⇒ Hệ số nhân đôi <code>2pq</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân loại tổ hợp phân tử khối):</b> Gọi xác suất gặp nguyên tử <code>³⁵Cl</code> là <code>p = 0.75</code> (<code>3/4</code>) và gặp nguyên tử <code>³⁷Cl</code> là <code>q = 0.25</code> (<code>1/4</code>). Ghép độc lập 2 nguyên tử tạo ra 3 loại phân tử:</p>
          <ul>
            <li><b>Vạch M = 70 (<code>³⁵Cl–³⁵Cl</code>):</b> Xác suất <code>p² = (3/4)² = 9/16 = 56.25%</code>.</li>
            <li><b>Vạch M = 74 (<code>³⁷Cl–³⁷Cl</code>):</b> Xác suất <code>q² = (1/4)² = 1/16 = 6.25%</code>.</li>
          </ul>
          <p><b>Bước 2 (Tính phần trăm vạch phân tử hỗn tạp M = 72):</b> Phân tử có <code>M = 72</code> xuất hiện theo hai cách ghép đồng khả năng là <code>(³⁵Cl, ³⁷Cl)</code> hoặc <code>(³⁷Cl, ³⁵Cl)</code>:</p>
          <div class="math-block">%(M = 72) = 2 × p × q = 2 × 0.75 × 0.25 = 0.375 = 37.5%</div>
          <p><b>Bước 3 (Đối chiếu tỉ lệ cường độ phổ 9 : 6 : 1):</b> Ba vạch khối phổ <code>70 : 72 : 74</code> có tỉ lệ số phân tử chuẩn xác là <code>9 : 6 : 1</code> (tổng <code>16</code> phần, trong đó vạch <code>72</code> chiếm <code>6/16 = 37.5%</code>).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Lấy phần bù từ tổng 100%):</b> Chỉ có một cách tạo phân tử <code>M = 70</code> (<code>0.75² = 56.25%</code>) và một cách tạo phân tử <code>M = 74</code> (<code>0.25² = 6.25%</code>). Toàn bộ phần còn lại bắt buộc là phân tử <code>M = 72</code>: <code>100% − 56.25% − 6.25% = 37.5%</code>.</p>
        `,
        finalAnswerHtml: 'Phân tử có phân tử khối <code>72</code> (<code>³⁵Cl³⁷Cl</code>) chiếm chính xác <code>37.5%</code> tổng số phân tử khí <code>Cl₂</code>.',
        answerCalcHtml: '<code>2 × 75% × 25% = 2 × (3/4) × (1/4) = 6/16 = 37.5%</code>.',
        answerVerifyHtml: 'Kiểm tra khối lượng mol trung bình của <code>Cl₂</code>: <code>0.5625 × 70 + 0.375 × 72 + 0.0625 × 74 = 39.375 + 27.0 + 4.625 = 71.0 = 2 × 35.5</code> (khớp tuyệt đối!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên hệ số hoán vị 2 khi ghép hai đồng vị khác nhau</div><p>Sai lầm phổ biến nhất trong phòng thi IJSO/USNCO là lấy thẳng <code>0.75 × 0.25 = 18.75%</code> (quên nhân 2), dẫn tới tổng phần trăm cả 3 loại chỉ mới đạt <code>56.25 + 18.75 + 6.25 = 81.25% ≠ 100%</code>! Mẹo tự kiểm tra bằng tổng <code>100%</code> sẽ cứu bạn ngay lập tức.</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 102: BẢO TOÀN KHỐI LƯỢNG, MOL & TỈ KHỐI HỖN HỢP KHÍ
       ====================================================================== */
    {
      id: 102,
      grade: 1,
      domain: 'inorg',
      curriculumRank: 2,
      traditions: ['vn', 'asia'],
      topic: 'Dạng 2: Bảo Toàn Khối Lượng, Mol & Tỉ Khối Hỗn Hợp Khí',
      shortTitle: 'Bảo Toàn Khối Lượng, Mol & Tỉ Khối Hỗn Hợp Khí',
      title: 'Nung Đá Vôi Có Lẫn Tạp Chất Trơ & Định Luật Lomonosov – Lavoisier',
      exam: 'KHTN Lớp 7–8 Trọng Tâm & ANCQ Junior',
      stars: 2,
      vizId: 'chem_102_masslaw',
      vizTitle: 'Cân Hai Đĩa Bảo Toàn Khối Lượng & Bình Đo Tỉ Khối Khí',
      vizGuideHtml: 'Kéo thanh trượt tiến độ nung hoặc tỉ lệ mol khí để quan sát khí CO₂ thoát ra làm giảm khối lượng rắn trên đĩa cân nhưng tổng khối lượng toàn hệ luôn bất biến.',
      answerUnit: '%',
      answerTolerance: { value: 75, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập % khối lượng CaCO₃ trong mẫu đá vôi...',
      acceptedAnswers: ['75'],
      statementHtml: `
        <p>Nung nóng một mẫu đá vôi tự nhiên (gồm <code>CaCO₃</code> và tạp chất trơ bền nhiệt không bị phân hủy) trong chén sứ mở ở nhiệt độ cao cho tới khi phản ứng nhiệt phân tạo vôi sống <code>CaO</code> và khí <code>CO₂</code> xảy ra hoàn toàn. Sau khi để nguội, cân thấy khối lượng chất rắn còn lại trong chén là <code>26.8 g</code>, đồng thời khối lượng rắn đã giảm đi đúng <code>13.2 g</code> so với mẫu đá vôi ban đầu. Cho nguyên tử khối: <code>C = 12, O = 16, Ca = 40</code>.</p>
        <p>Tính phần trăm khối lượng (theo đơn vị <code>%</code>) của <code>CaCO₃</code> nguyên chất có trong mẫu đá vôi ban đầu.</p>
      `,
      hints: [
        'Vì chén sứ để mở nên phần khối lượng rắn bị hụt đi (<code>13.2 g</code>) chính là khối lượng của chất nào bay ra khỏi chén?',
        'Áp dụng Định luật Bảo toàn Khối lượng để tìm tổng khối lượng mẫu đá vôi ban đầu từ khối lượng bã rắn còn lại (<code>26.8 g</code>) và độ giảm khối lượng (<code>13.2 g</code>).',
        'Từ số mol khí <code>CO₂</code> bay ra, suy ngược lại số mol và khối lượng <code>CaCO₃</code> đã bị nhiệt phân.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong hệ mở, chất rắn nhẹ đi không phải vì vật chất "biến mất", mà vì khí <code>CO₂</code> thoát vào không khí. Độ hụt khối lượng của pha rắn bằng chính khối lượng khí bay đi: <code>Δm<sub>rắn giảm</sub> = m(CO₂)</code>.</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> Phục hồi khối lượng mẫu đá vôi ban đầu: <code>m<sub>mẫu</sub> = m<sub>rắn sau</sub> + m(CO₂)</code>.</li>
          <li><b>Bước mở khóa 2:</b> Đổi <code>m(CO₂)</code> sang số mol để tìm trực tiếp <code>n(CaCO₃)</code> mà không cần tách riêng tạp chất ngay từ đầu.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Độ hụt khối lượng ★',
          title: 'Xác định khối lượng CO₂ thoát ra từ độ giảm khối lượng pha rắn',
          bodyHtml: `
            <p><b>Bước 1 (Viết phương trình nhiệt phân và áp dụng Bảo toàn Khối lượng):</b> Chỉ có <code>CaCO₃</code> bị nhiệt phân, tạp chất trơ nằm nguyên trong bã rắn sau nung:</p>
            <div class="math-block">CaCO₃(r) ${H.rxn('t°')} CaO(r) + CO₂(k)↑</div>
            <p>Khối lượng khí <code>CO₂</code> thoát ra bằng đúng độ giảm khối lượng chất rắn: <code>m(CO₂) = 13.2 g</code>. Tổng khối lượng mẫu đá vôi ban đầu là:</p>
            <div class="math-block">m<sub>đá vôi</sub> = m<sub>rắn sau</sub> + m(CO₂) = 26.8 + 13.2 = 40.0 g</div>
            <p><b>Bước 2 (Tính số mol và khối lượng CaCO₃):</b> Ta có <code>M(CO₂) = 44 g/mol</code> và <code>M(CaCO₃) = 100 g/mol</code>:</p>
            <div class="math-block">n(CaCO₃) = n(CO₂) = ${H.frac('13.2', '44')} = 0.30 mol ⟹ m(CaCO₃) = 0.30 × 100 = 30.0 g</div>
            <p><b>Bước 3 (Tính độ tinh khiết phần trăm):</b></p>
            <div class="math-block">%m(CaCO₃) = ${H.frac('30.0', '40.0')} × 100% = 75%</div>
          `
        },
        {
          tab: 'Cách 2: Phân tách bã rắn',
          title: 'Kiểm chứng độc lập qua thành phần CaO và tạp chất trơ',
          bodyHtml: `
            <p><b>Bước 1 (Tính lượng CaO sinh ra):</b> Với <code>n(CO₂) = 0.30 mol</code>, lượng vôi sống sinh ra là <code>m(CaO) = 0.30 × 56 = 16.8 g</code>.</p>
            <p><b>Bước 2 (Tách khối lượng tạp chất trơ):</b> Bã rắn <code>26.8 g</code> gồm <code>CaO</code> và tạp chất trơ ⇒ <code>m<sub>tạp chất</sub> = 26.8 − 16.8 = 10.0 g</code>. Mẫu ban đầu gồm <code>30.0 g CaCO₃</code> và <code>10.0 g</code> tạp chất (tổng <code>40.0 g</code>), suy ra <code>%m(CaCO₃) = 30 ÷ 40 × 100% = 75%</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Phần trăm khối lượng của <code>CaCO₃</code> nguyên chất trong mẫu đá vôi là <code>75%</code>.',
      answerCalcHtml: '<code>m<sub>đầu</sub> = 26.8 + 13.2 = 40.0 g; m(CaCO₃) = (13.2 ÷ 44) × 100 = 30.0 g ⟹ 30.0 ÷ 40.0 = 75%</code>.',
      answerVerifyHtml: 'Sau nung còn <code>0.30 × 56 = 16.8 g CaO</code> cộng <code>10.0 g</code> tạp chất = <code>26.8 g</code> rắn (khớp hoàn toàn đề bài).',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hai lỗi hay gặp nhất là: (1) Chia <code>30.0 g</code> cho khối lượng rắn sau nung <code>26.8 g</code> (ra <code>111.9% &gt; 100%</code> — vô lý vật lý ngay!), và (2) Quên sự có mặt của tạp chất trơ nên ép toàn bộ <code>26.8 g</code> bã rắn là <code>CaO</code>.</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong mọi bài toán nung chất rắn giải phóng chất khí (như nhiệt phân <code>CaCO₃</code>, <code>KMnO₄</code>, <code>KClO₃</code>, <code>NaHCO₃</code>), luôn nhớ đẳng thức vàng: <code>m<sub>rắn đầu</sub> − m<sub>rắn sau</sub> = m<sub>khí thoát ra</sub></code>.</p>`,

      exam2: {
        title: 'Hòa Tan Hỗn Hợp Kim Loại Vào Axit HCl & Công Thức Nhanh Muối Khan',
        exam: 'Đề HSG KHTN 7–8 & Tuyển Tập Phương Pháp Bảo Toàn Đào Hữu Vinh',
        twistSummary: 'Dùng bảo toàn nguyên tố hiđro n(HCl) = 2 × n(H₂) kết hợp bảo toàn khối lượng để tính tổng khối lượng muối mà không cần giải từng kim loại.',
        answerUnit: 'g',
        answerTolerance: { value: 31.7, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập tổng khối lượng muối clorua khan (g)...',
        acceptedAnswers: ['31.7', '31.70', '317/10'],
        statementHtml: `
          <p>Hòa tan hoàn toàn <code>10.4 g</code> hỗn hợp bột gồm <code>Mg</code> và <code>Fe</code> vào dung dịch axit <code>HCl</code> lấy dư. Sau khi phản ứng kết thúc, thu được dung dịch muối clorua <code>X</code> (chứa <code>MgCl₂</code> và <code>FeCl₂</code>) cùng <code>0.30 mol</code> khí <code>H₂</code> thoát ra. Cô cạn cẩn thận dung dịch <code>X</code> trong môi trường khí trơ để đuổi hết nước và lượng <code>HCl</code> dư bay hơi, thu được <code>m</code> gam hỗn hợp muối clorua khan. Cho nguyên tử khối: <code>H = 1, Mg = 24, Cl = 35.5, Fe = 56</code>.</p>
          <p>Tính tổng khối lượng muối clorua khan <code>m</code> (theo đơn vị <code>g</code>) thu được.</p>
        `,
        hints: [
          'Toàn bộ nguyên tử <code>H</code> trong khí <code>H₂</code> thoát ra đều bắt nguồn từ lượng <code>HCl</code> đã tham gia phản ứng tạo muối. Từ <code>0.30 mol H₂</code>, có bao nhiêu mol <code>HCl</code> đã phản ứng?',
          'Mỗi phân tử <code>HCl</code> phản ứng cung cấp đúng <code>1</code> gốc clorua (<code>Cl⁻</code>) gắn vào kim loại tạo muối khan.',
          'Áp dụng <code>m<sub>muối</sub> = m<sub>kim loại</sub> + m(Cl⁻)</code> (hoặc <code>m<sub>kim loại</sub> + m<sub>HCl pư</sub> − m<sub>H₂</sub></code>).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Muối khan thực chất là sự ghép giữa phần cation kim loại (<code>10.4 g</code>) với phần gốc axit clorua <code>Cl⁻</code> thay thế chỗ của hiđro trong axit <code>HCl</code>.</p>
          <ol>
            <li><b>Bảo toàn nguyên tố H:</b> <code>2HCl ⟶ H₂↑</code> nên <code>n(HCl phản ứng) = 2 × n(H₂) = 0.60 mol</code>.</li>
            <li><b>Bảo toàn khối lượng:</b> <code>m<sub>muối</sub> = m<sub>KL</sub> + m(Cl⁻) = 10.4 + 0.60 × 35.5</code> (áp dụng đúng cho cả hỗn hợp 2 hay 10 kim loại!).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Bảo toàn nguyên tố H cho lượng axit phản ứng):</b> Các phản ứng hòa tan đều theo sơ đồ <code>M + 2HCl ⟶ MCl₂ + H₂↑</code>. Bảo toàn nguyên tố hiđro:</p>
          <div class="math-block">n(HCl<sub>phản ứng</sub>) = 2 × n(H₂) = 2 × 0.30 = 0.60 mol</div>
          <p><b>Bước 2 (Bảo toàn khối lượng tìm khối lượng muối khan):</b> Xét riêng lượng <code>HCl</code> vừa đủ tạo muối:</p>
          <div class="math-block">m<sub>KL</sub> + m(HCl<sub>phản ứng</sub>) = m<sub>muối khan</sub> + m(H₂)</div>
          <p>Thay số với <code>M(HCl) = 36.5 g/mol</code> và <code>M(H₂) = 2 g/mol</code>:</p>
          <div class="math-block">m<sub>muối khan</sub> = 10.4 + 0.60 × 36.5 − 0.30 × 2 = 10.4 + 21.9 − 0.6 = 31.7 g</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Giải trực tiếp số mol từng kim loại để kiểm chứng):</b> Gọi <code>n(Mg) = x, n(Fe) = y</code>, ta có hệ <code>x + y = 0.30</code> và <code>24x + 56y = 10.4</code>, giải ra <code>x = 0.20 mol Mg</code> và <code>y = 0.10 mol Fe</code>. Khối lượng muối gồm <code>0.20 mol MgCl₂</code> (<code>0.20 × 95 = 19.0 g</code>) cộng <code>0.10 mol FeCl₂</code> (<code>0.10 × 127 = 12.7 g</code>) = <code>31.7 g</code>!</p>
        `,
        finalAnswerHtml: 'Tổng khối lượng muối clorua khan thu được là <code>31.7 g</code>.',
        answerCalcHtml: '<code>m<sub>muối</sub> = m<sub>KL</sub> + 71 × n(H₂) = 10.4 + 71 × 0.30 = 10.4 + 21.3 = 31.7 g</code>.',
        answerVerifyHtml: 'Đối chiếu hai cách độc lập: <code>0.20 × 95 + 0.10 × 127 = 19.0 + 12.7 = 31.7 g</code> (khớp 100%).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm sắt tác dụng với HCl tạo muối sắt(III) FeCl₃</div><p>Axit <code>HCl</code> chỉ có tính oxi hóa của ion <code>H⁺</code> nên chỉ oxi hóa sắt lên mức sắt(II) <code>FeCl₂</code> (chỉ khi tác dụng với khí <code>Cl₂</code> hoặc <code>HNO₃ / H₂SO₄</code> đặc nóng mới lên sắt(III)). Ngoài ra đừng quên hệ số <code>2</code> trong <code>n(Cl⁻) = 2 × n(H₂)</code>!</p>`
      },

      exam3: {
        title: 'Tỉ Khối Hỗn Hợp Khí CO – CO₂ Đối Với Khí Hiđro',
        exam: 'ANCQ Junior & Vanda Science Silver/Gold',
        twistSummary: 'Kết hợp công thức tỉ khối chất khí d(X/H₂) = M̄(X)/2 với bảo toàn tổng số mol hỗn hợp khí.',
        answerUnit: 'g',
        answerTolerance: { value: 26.4, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng khí CO₂ trong hỗn hợp (g)...',
        acceptedAnswers: ['26.4', '26.40', '132/5'],
        statementHtml: `
          <p>Một bình kín chứa <code>0.80 mol</code> hỗn hợp khí <code>X</code> gồm cacbon monoxit (<code>CO</code>) và cacbon đioxit (<code>CO₂</code>). Đo tỉ khối của hỗn hợp khí <code>X</code> đối với khí hiđro (<code>H₂</code>) ở cùng điều kiện nhiệt độ và áp suất thu được giá trị <code>d<sub>X/H₂</sub> = 20</code>. Cho nguyên tử khối: <code>H = 1, C = 12, O = 16</code>.</p>
          <p>Tính khối lượng của riêng khí <code>CO₂</code> (theo đơn vị <code>g</code>) có mặt trong <code>0.80 mol</code> hỗn hợp khí <code>X</code>.</p>
        `,
        hints: [
          'Từ tỉ khối <code>d<sub>X/H₂</sub> = M̄<sub>X</sub> ÷ M(H₂) = 20</code>, hãy tính khối lượng mol trung bình <code>M̄<sub>X</sub></code> và tổng khối lượng của cả <code>0.80 mol</code> hỗn hợp <code>X</code>.',
          'Phân tử khối của hai khí thành phần lần lượt là <code>M(CO) = 28 g/mol</code> và <code>M(CO₂) = 44 g/mol</code>.',
          'Giải hệ hai phương trình theo số mol <code>n(CO)</code> và <code>n(CO₂)</code> (hoặc dùng quy tắc đường chéo quanh <code>M̄<sub>X</sub> = 40</code>), sau đó nhân <code>n(CO₂)</code> với <code>44</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Ở cùng nhiệt độ và áp suất, tỉ lệ thể tích các khí bằng đúng tỉ lệ số mol. Tỉ khối <code>d<sub>X/H₂</sub></code> cho biết <code>1 mol</code> hỗn hợp khí <code>X</code> nặng gấp bao nhiêu lần <code>1 mol</code> khí <code>H₂</code> (<code>2 g/mol</code>).</p>
          <ol>
            <li><b>Đổi tỉ khối ra khối lượng mol trung bình:</b> <code>M̄<sub>X</sub> = 20 × 2 = 40 g/mol ⟹ m<sub>X</sub> = 0.80 × 40 = 32.0 g</code>.</li>
            <li><b>Tách số mol từng khí:</b> Lập hệ phương trình tổng số mol và tổng khối lượng (hoặc sơ đồ đường chéo giữa <code>28</code> và <code>44</code>).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tìm khối lượng mol trung bình và tổng khối lượng hỗn hợp X):</b></p>
          <div class="math-block">M̄<sub>X</sub> = d<sub>X/H₂</sub> × M(H₂) = 20 × 2 = 40 g/mol ⟹ m<sub>X</sub> = 0.80 × 40 = 32.0 g</div>
          <p><b>Bước 2 (Giải hệ tìm số mol CO và CO₂):</b> Gọi <code>a = n(CO)</code> (<code>M = 28</code>) và <code>b = n(CO₂)</code> (<code>M = 44</code>), ta có:</p>
          <div class="math-block">a + b = 0.80 &nbsp;&nbsp;và&nbsp;&nbsp; 28a + 44b = 32.0</div>
          <p>Lấy phương trình dưới trừ <code>28 × (a + b)</code> được <code>16b = 32.0 − 22.4 = 9.6 ⟹ b = 0.60 mol</code> (và <code>a = 0.20 mol</code>).</p>
          <p><b>Bước 3 (Tính khối lượng khí CO₂):</b></p>
          <div class="math-block">m(CO₂) = 0.60 × 44 = 26.4 g</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Quy tắc đường chéo cho khối lượng mol khí):</b> So sánh khoảng cách tới <code>M̄<sub>X</sub> = 40</code>: <code>n(CO) : n(CO₂) = |44 − 40| : |40 − 28| = 4 : 12 = 1 : 3</code>. Trên tổng <code>0.80 mol</code> chia làm <code>4</code> phần thì <code>CO₂</code> chiếm <code>3</code> phần: <code>n(CO₂) = 0.60 mol ⟹ m(CO₂) = 0.60 × 44 = 26.4 g</code>.</p>
        `,
        finalAnswerHtml: 'Khối lượng của riêng khí <code>CO₂</code> trong hỗn hợp <code>X</code> là <code>26.4 g</code>.',
        answerCalcHtml: '<code>M̄ = 40 g/mol ⟹ n(CO₂) = 0.80 × (40 − 28) ÷ (44 − 28) = 0.60 mol ⟹ m(CO₂) = 0.60 × 44 = 26.4 g</code>.',
        answerVerifyHtml: 'Kiểm tra: <code>m(CO) = 0.20 × 28 = 5.6 g</code>; tổng khối lượng <code>5.6 + 26.4 = 32.0 g</code>; <code>M̄ = 32.0 ÷ 0.80 = 40 = 20 × 2</code> (khớp 100%).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên nhân phân tử khối của khí chuẩn H₂ (M = 2)</div><p>Nhiều bạn nhìn thấy <code>d<sub>X/H₂</sub> = 20</code> liền lấy nhầm <code>M̄<sub>X</sub> = 20</code> (nhầm nguyên tử khối <code>H = 1</code> với phân tử khối khí <code>H₂ = 2</code>), dẫn tới <code>20 &lt; 28</code> không giải được! Khí hiđro luôn tồn tại dạng phân tử hai nguyên tử <code>H₂</code> có <code>M = 2 g/mol</code>.</p>`
      },

      exam4: {
        title: 'Oxi Hóa Sắt Thành Hỗn Hợp Ba Oxit & Bảo Toàn Nguyên Tố Oxi Khi Hòa Tan Axit',
        exam: 'IJSO Junior & Bồi Dưỡng HSG Hóa Học THCS',
        twistSummary: 'Quy đổi bản chất hòa tan hỗn hợp nhiều oxit sắt trong axit HCl thành phản ứng ghép ion 2H⁺ + O(oxit) → H₂O.',
        answerUnit: 'mL',
        answerTolerance: { value: 350, relTol: 0.005, absTol: 0.5 },
        answerPlaceholder: 'Nhập thể tích dung dịch HCl 2.0 M (mL)...',
        acceptedAnswers: ['350'],
        statementHtml: `
          <p>Đốt nóng <code>16.8 g</code> bột sắt (<code>Fe</code>) trong bình chứa khí oxi một thời gian, thu được <code>22.4 g</code> hỗn hợp rắn <code>Y</code> chỉ gồm ba oxit sắt (<code>FeO</code>, <code>Fe₃O₄</code> và <code>Fe₂O₃</code>). Hòa tan vừa hết toàn bộ <code>22.4 g</code> hỗn hợp <code>Y</code> bằng dung dịch axit <code>HCl</code> nồng độ <code>2.0 M</code>, thu được dung dịch chỉ chứa các muối sắt clorua và nước. Cho nguyên tử khối: <code>H = 1, O = 16, Cl = 35.5, Fe = 56</code>.</p>
          <p>Tính thể tích dung dịch <code>HCl</code> <code>2.0 M</code> tối thiểu cần dùng (theo đơn vị <code>mL</code>) để hòa tan vừa hết hỗn hợp oxit <code>Y</code>.</p>
        `,
        hints: [
          'Đừng cố tìm số mol riêng của từng oxit <code>FeO</code>, <code>Fe₃O₄</code>, <code>Fe₂O₃</code> (có 3 ẩn mà chỉ có 2 số liệu khối lượng!). Hãy tính khối lượng và số mol <b>nguyên tử oxi</b> nằm trong <code>22.4 g</code> hỗn hợp <code>Y</code>.',
          'Khi bất kỳ oxit kim loại nào tan vừa đủ trong axit <code>HCl</code> tạo muối và nước, toàn bộ nguyên tử <code>O</code> trong oxit đi vào đâu?',
          'Mỗi phân tử <code>H₂O</code> cần <code>1</code> nguyên tử <code>O</code> của oxit và <code>2</code> nguyên tử <code>H</code> từ <code>2</code> phân tử <code>HCl</code>. Đổi số mol <code>HCl</code> sang thể tích theo đơn vị <code>mL</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Đây là bài toán mở cửa tư duy <i>Quy đổi nguyên tố</i> của Hóa học Olympiad: dù sắt phân bố thành <code>FeO</code>, <code>Fe₃O₄</code> hay <code>Fe₂O₃</code> với tỉ lệ nào đi nữa, bản chất hòa tan oxit bằng axit luôn chỉ là sự kết hợp giữa <code>2H⁺</code> với <code>1</code> nguyên tử <code>O</code> trong oxit để tạo thành <code>H₂O</code>!</p>
          <ol>
            <li><b>Bảo toàn khối lượng tìm n(O):</b> <code>m(O) = m(Y) − m(Fe) = 22.4 − 16.8 = 5.6 g ⟹ n(O) = 0.35 mol</code>.</li>
            <li><b>Bảo toàn nguyên tố O &amp; H:</b> <code>n(H₂O) = n(O) = 0.35 mol ⟹ n(HCl) = 2 × n(H₂O) = 0.70 mol</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính lượng nguyên tử oxi đã hóa hợp với sắt):</b> Áp dụng Định luật Bảo toàn Khối lượng cho quá trình oxi hóa sắt:</p>
          <div class="math-block">m(O<sub>trong oxit</sub>) = m(Y) − m(Fe) = 22.4 − 16.8 = 5.6 g ⟹ n(O) = ${H.frac('5.6', '16')} = 0.35 mol</div>
          <p>(Kiểm tra tính khả thi: <code>n(Fe) = 16.8 ÷ 56 = 0.30 mol</code>, tỉ số <code>n(O) ÷ n(Fe) = 7/6 ≈ 1.17</code> nằm đúng giữa <code>1.0</code> của <code>FeO</code> và <code>1.5</code> của <code>Fe₂O₃</code>).</p>
          <p><b>Bước 2 (Bảo toàn nguyên tố O và H khi hòa tan oxit vào HCl):</b> Toàn bộ oxi trong các oxit chuyển hết thành nước theo bản chất <code>O<sub>(oxit)</sub> + 2HCl ⟶ H₂O + 2Cl⁻</code>:</p>
          <div class="math-block">n(HCl) = 2 × n(H₂O) = 2 × n(O) = 2 × 0.35 = 0.70 mol</div>
          <p><b>Bước 3 (Tính thể tích dung dịch HCl 2.0 M):</b></p>
          <div class="math-block">V<sub>dd HCl</sub> = ${H.frac('0.70', '2.0')} = 0.35 L = 350 mL</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Chọn một tổ hợp oxit cụ thể tương đương để kiểm chứng bất biến):</b> Quy hỗn hợp <code>0.30 mol Fe</code> và <code>0.35 mol O</code> về hai oxit <code>FeO</code> (<code>a</code> mol) và <code>Fe₂O₃</code> (<code>b</code> mol): <code>a + 2b = 0.30</code> và <code>a + 3b = 0.35</code> ⇒ <code>b = 0.05 mol Fe₂O₃</code>, <code>a = 0.20 mol FeO</code>. Viết phương trình: <code>FeO + 2HCl</code> (<code>0.40 mol</code>) và <code>Fe₂O₃ + 6HCl</code> (<code>0.30 mol</code>), tổng <code>n(HCl) = 0.70 mol ⟹ V = 350 mL</code>!</p>
        `,
        finalAnswerHtml: 'Thể tích dung dịch <code>HCl</code> <code>2.0 M</code> tối thiểu cần dùng là <code>350 mL</code>.',
        answerCalcHtml: '<code>n(O) = (22.4 − 16.8) ÷ 16 = 0.35 mol ⟹ n(HCl) = 0.70 mol ⟹ V = (0.70 ÷ 2.0) × 1000 = 350 mL</code>.',
        answerVerifyHtml: 'Bảo toàn khối lượng cả quá trình hòa tan: <code>m<sub>muối</sub> = 16.8 + 0.70 × 35.5 = 41.65 g</code>; <code>m<sub>muối</sub> + m(H₂O) = 41.65 + 0.35 × 18 = 47.95 g = 22.4 + 0.70 × 36.5</code> (khớp tuyệt đối!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên đổi đơn vị Lít sang mL hoặc chia nhầm cho phân tử khối O₂ (32) thay vì nguyên tử khối O (16)</div><p>Nếu chia <code>5.6 ÷ 32 = 0.175 mol O₂</code> rồi quên nhân 2 để ra số nguyên tử <code>O</code> (<code>0.35 mol</code>), kết quả sẽ bị hụt mất một nửa! Ngoài ra đề yêu cầu đơn vị <code>mL</code> nên phải đổi <code>0.35 L = 350 mL</code>.</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 103: PHA TRỘN DUNG DỊCH ĐƯỜNG CHÉO & ĐỘ TAN KẾT TINH MUỐI
       ====================================================================== */
    {
      id: 103,
      grade: 1,
      domain: 'analyt',
      curriculumRank: 3,
      traditions: ['vn', 'ru_eu'],
      topic: 'Dạng 3: Pha Trộn Dung Dịch Đường Chéo & Độ Tan Kết Tinh Muối',
      shortTitle: 'Pha Trộn Dung Dịch Đường Chéo & Độ Tan Kết Tinh Muối',
      title: 'Pha Chế Nước Muối Sinh Học Bằng Quy Tắc Đường Chéo Khối Lượng',
      exam: 'KHTN Lớp 8 & Tuyển Tập Bồi Dưỡng HSG Hóa THCS',
      stars: 2,
      vizId: 'chem_103_solub',
      vizTitle: 'Đòn Bẩy Pha Trộn Đường Chéo & Cốc Kết Tinh Theo Đường Cong Độ Tan S(T)',
      vizGuideHtml: 'Kéo thanh trượt khối lượng dung dịch hoặc hạ nhiệt độ cốc dung dịch bão hòa để quan sát lớp tinh thể muối kết tinh dưới đáy cốc.',
      answerUnit: 'g',
      answerTolerance: { value: 400, relTol: 0.005, absTol: 0.5 },
      answerPlaceholder: 'Nhập khối lượng dung dịch NaCl 10% cần lấy (g)...',
      acceptedAnswers: ['400'],
      statementHtml: `
        <p>Trong phòng thí nghiệm có sẵn hai bình chứa dung dịch muối ăn cùng chất tan: bình <code>A</code> đựng dung dịch <code>NaCl</code> nồng độ <code>10%</code> và bình <code>B</code> đựng dung dịch <code>NaCl</code> nồng độ <code>25%</code>. Để chuẩn bị thí nghiệm ngâm mẫu thực vật, học sinh cần pha chế chính xác <code>600 g</code> dung dịch <code>NaCl</code> có nồng độ <code>15%</code> bằng cách trộn một lượng dung dịch <code>A</code> với một lượng dung dịch <code>B</code>.</p>
        <p>Tính khối lượng dung dịch <code>A</code> (<code>NaCl 10%</code>, theo đơn vị <code>g</code>) cần lấy để pha chế.</p>
      `,
      hints: [
        'Khi trộn hai dung dịch cùng chất tan không có phản ứng hóa học, cả tổng khối lượng dung dịch và tổng khối lượng chất tan <code>NaCl</code> đều được bảo toàn.',
        'Tổng khối lượng chất tan <code>NaCl</code> cần có trong <code>600 g</code> dung dịch <code>15%</code> là <code>600 × 15% = 90 g</code>.',
        'Áp dụng sơ đồ đường chéo quanh nồng độ đích <code>15%</code>: tỉ số <code>m<sub>A</sub> ÷ m<sub>B</sub> = (25 − 15) ÷ (15 − 10)</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Quy tắc đường chéo không phải mẹo học vẹt mà chính là phương trình bảo toàn chất tan viết dưới dạng "phần thừa chất tan của bình đặc bù khít cho phần thiếu chất tan của bình loãng": <code>m<sub>A</sub>(15 − 10) = m<sub>B</sub>(25 − 15)</code>.</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> Tính hiệu nồng độ trên hai đường chéo: <code>25 − 15 = 10</code> và <code>15 − 10 = 5</code> ⇒ Tỉ lệ khối lượng hai dung dịch là <code>2 : 1</code>.</li>
          <li><b>Bước mở khóa 2:</b> Chia tổng <code>600 g</code> theo tỉ lệ <code>2 : 1</code> để tìm ngay <code>m<sub>A</sub></code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy tắc đường chéo ★',
          title: 'Cân bằng phần bù nồng độ quanh mốc mục tiêu 15%',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập tỉ số khối lượng hai dung dịch):</b> Gọi <code>m<sub>A</sub></code> và <code>m<sub>B</sub></code> (<code>g</code>) lần lượt là khối lượng dung dịch <code>NaCl 10%</code> và <code>NaCl 25%</code> cần trộn. Áp dụng quy tắc đường chéo cho nồng độ phần trăm khối lượng:</p>
            <div class="math-block">${H.frac('m<sub>A</sub>', 'm<sub>B</sub>')} = ${H.frac('C<sub>B</sub> − C<sub>đích</sub>', 'C<sub>đích</sub> − C<sub>A</sub>')} = ${H.frac('25 − 15', '15 − 10')} = ${H.frac('10', '5')} = ${H.frac('2', '1')}</div>
            <p><b>Bước 2 (Tính khối lượng dung dịch A trên tổng 600 g):</b> Vì <code>m<sub>A</sub> + m<sub>B</sub> = 600 g</code> và <code>m<sub>A</sub></code> chiếm <code>2</code> phần trên tổng <code>2 + 1 = 3</code> phần:</p>
            <div class="math-block">m<sub>A</sub> = ${H.frac('2', '3')} × 600 = 400 g &nbsp;&nbsp;(và m<sub>B</sub> = 200 g)</div>
          `
        },
        {
          tab: 'Cách 2: Hệ phương trình bảo toàn',
          title: 'Bảo toàn khối lượng dung dịch và bảo toàn khối lượng chất tan NaCl',
          bodyHtml: `
            <p><b>Bước 1 (Lập hệ hai phương trình bảo toàn):</b> Khối lượng <code>NaCl</code> trong dung dịch sau pha là <code>600 × 0.15 = 90 g</code>. Ta có hệ:</p>
            <div class="math-block">m<sub>A</sub> + m<sub>B</sub> = 600 &nbsp;&nbsp;và&nbsp;&nbsp; 0.10m<sub>A</sub> + 0.25m<sub>B</sub> = 90</div>
            <p><b>Bước 2 (Khử m<sub>B</sub> tìm m<sub>A</sub>):</b> Thế <code>m<sub>B</sub> = 600 − m<sub>A</sub></code> vào phương trình sau: <code>0.10m<sub>A</sub> + 150 − 0.25m<sub>A</sub> = 90 ⟹ 0.15m<sub>A</sub> = 60 ⟹ m<sub>A</sub> = 400 g</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Cần lấy chính xác <code>400 g</code> dung dịch <code>A</code> (<code>NaCl 10%</code>) trộn với <code>200 g</code> dung dịch <code>B</code>.',
      answerCalcHtml: '<code>m<sub>A</sub> = 600 × (25 − 15) ÷ (25 − 10) = 600 × 10 ÷ 15 = 400 g</code>.',
      answerVerifyHtml: 'Kiểm tra nồng độ sau trộn: <code>(400 × 10% + 200 × 25%) ÷ 600 = (40 + 50) ÷ 600 = 90 ÷ 600 = 15%</code> (khớp 100%).',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Không được áp dụng trực tiếp sơ đồ đường chéo nồng độ phần trăm <code>C%</code> cho <b>thể tích</b> <code>V<sub>A</sub> ÷ V<sub>B</sub></code>! Nồng độ <code>C%</code> gắn với khối lượng dung dịch <code>m<sub>dd</sub></code>; còn nếu dùng đường chéo cho nồng độ mol <code>C<sub>M</sub></code> thì mới ra tỉ lệ thể tích (khi bỏ qua độ co thể tích).</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Quy tắc đường chéo mở rộng được cho cả <i>nước nguyên chất</i> (coi như dung dịch có <code>C% = 0%</code>) và <i>muối khan nguyên chất</i> (coi như dung dịch có <code>C% = 100%</code>)!</p>`,

      exam2: {
        title: 'Hòa Tan Thêm Muối Khan Tinh Khiết Để Nâng Nồng Độ Dung Dịch',
        exam: 'ANCQ Junior & Đề HSG Hóa THCS',
        twistSummary: 'Xem muối khan thêm vào là nguồn có nồng độ C% = 100% (hoặc dùng bất biến khối lượng dung môi nước).',
        answerUnit: 'g',
        answerTolerance: { value: 20, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập khối lượng KNO₃ khan cần hòa tan thêm (g)...',
        acceptedAnswers: ['20', '20.0'],
        statementHtml: `
          <p>Một cốc thủy tinh đang chứa <code>320 g</code> dung dịch kali nitrat (<code>KNO₃</code>) nồng độ <code>15%</code>. Học sinh muốn nâng nồng độ dung dịch trong cốc lên đúng <code>20%</code> bằng cách cân thêm <code>m</code> gam tinh thể <code>KNO₃</code> khan tinh khiết cho vào cốc và khuấy đều cho tan hết (biết ở nhiệt độ phòng lượng muối này vẫn chưa vượt quá giới hạn bão hòa và không có nước bay hơi).</p>
          <p>Tính khối lượng muối <code>KNO₃</code> khan <code>m</code> (theo đơn vị <code>g</code>) cần hòa tan thêm.</p>
        `,
        hints: [
          'Khi thêm <code>m</code> gam muối <code>KNO₃</code> khan vào <code>320 g</code> dung dịch, không chỉ khối lượng chất tan tăng thêm <code>m</code> gam mà <b>tổng khối lượng dung dịch</b> cũng tăng lên thành <code>320 + m</code> gam!',
          'Khối lượng của thành phần nào trong cốc giữ nguyên không đổi trước và sau khi thêm muối khan? Đó chính là khối lượng <b>nước</b>!',
          'Trong <code>320 g</code> dung dịch <code>15%</code> có <code>85%</code> là nước; còn trong dung dịch mới <code>20%</code> thì phần nước đó chiếm <code>80%</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Khi thêm chất tan khan vào dung dịch, đại lượng bất biến đẹp nhất chính là <b>khối lượng dung môi nước</b> <code>m(H₂O)</code>!</p>
          <ol>
            <li><b>Bảo toàn nước:</b> <code>m(H₂O) = 320 × (100% − 15%) = 272 g</code>.</li>
            <li><b>Suy ra khối lượng dung dịch mới:</b> Trong dung dịch <code>20%</code>, nước chiếm <code>80%</code> nên <code>m<sub>dd sau</sub> = 272 ÷ 0.80 = 340 g ⟹ m = 340 − 320 = 20 g</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tìm khối lượng chất tan ban đầu):</b> Trong <code>320 g</code> dung dịch <code>KNO₃ 15%</code> có khối lượng chất tan là:</p>
          <div class="math-block">m<sub>ct đầu</sub> = 320 × 0.15 = 48 g</div>
          <p><b>Bước 2 (Lập phương trình nồng độ sau khi thêm m gam KNO₃ khan):</b> Khối lượng chất tan mới là <code>48 + m</code>, khối lượng dung dịch mới là <code>320 + m</code>:</p>
          <div class="math-block">${H.frac('48 + m', '320 + m')} = 0.20 ⟹ 48 + m = 64 + 0.20m ⟹ 0.80m = 16 ⟹ m = 20 g</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Bất biến dung môi nước &amp; Đường chéo C = 100%):</b><br>
          • <i>Theo bất biến nước:</i> <code>m(H₂O) = 320 × 0.85 = 272 g</code> không đổi; sau khi pha, nước chiếm <code>80%</code> nên <code>m<sub>dd sau</sub> = 272 ÷ 0.80 = 340 g ⟹ m = 340 − 320 = 20 g</code>.<br>
          • <i>Theo đường chéo (coi muối khan là <code>100%</code>):</i> <code>m ÷ 320 = (20 − 15) ÷ (100 − 20) = 5 ÷ 80 = 1 ÷ 16 ⟹ m = 20 g</code>.</p>
        `,
        finalAnswerHtml: 'Cần hòa tan thêm chính xác <code>20 g</code> muối <code>KNO₃</code> khan.',
        answerCalcHtml: '<code>m(H₂O) = 320 × 0.85 = 272 g ⟹ m<sub>dd mới</sub> = 272 ÷ 0.80 = 340 g ⟹ m = 340 − 320 = 20 g</code>.',
        answerVerifyHtml: 'Kiểm tra lại: <code>(48 + 20) ÷ (320 + 20) = 68 ÷ 340 = 0.20 = 20%</code> (khớp tuyệt đối!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên cộng m vào mẫu số khối lượng dung dịch</div><p>Sai lầm kinh điển nhất là viết <code>(48 + m) ÷ 320 = 0.20 ⟹ m = 16 g</code>! Khi bỏ <code>16 g</code> muối vào <code>320 g</code> dung dịch thì tổng khối lượng dung dịch đã tăng lên <code>336 g</code>, lúc đó nồng độ thực chỉ mới đạt <code>64 ÷ 336 ≈ 19.05% &lt; 20%</code>.</p>`
      },

      exam3: {
        title: 'Đường Cong Độ Tan KNO₃ & Lượng Muối Khan Kết Tinh Khi Làm Lạnh',
        exam: 'ANCQ Hoàng Gia Úc & Olympic Lomonosov Junior',
        twistSummary: 'Khảo sát sự thay đổi độ tan S(T) trên 100 g nước cố định để tính lượng muối khan tách ra khi hạ nhiệt độ.',
        answerUnit: 'g',
        answerTolerance: { value: 276, relTol: 0.005, absTol: 0.2 },
        answerPlaceholder: 'Nhập khối lượng KNO₃ kết tinh tách ra (g)...',
        acceptedAnswers: ['276'],
        statementHtml: `
          <p>Độ tan của muối kali nitrat (<code>KNO₃</code>, số gam chất tan tối đa hòa tan trong <code>100 g</code> nước để tạo dung dịch bão hòa) phụ thuộc rất mạnh vào nhiệt độ: ở <code>80 °C</code> là <code>S₈₀ = 170 g</code>, còn ở <code>20 °C</code> giảm xuống chỉ còn <code>S₂₀ = 32 g</code>. Người ta làm lạnh chậm <code>540 g</code> dung dịch <code>KNO₃</code> bão hòa từ <code>80 °C</code> xuống <code>20 °C</code>. Biết tinh thể tách ra ở dạng muối khan <code>KNO₃</code> (không ngậm nước) và không có hơi nước bay đi.</p>
          <p>Tính khối lượng tinh thể <code>KNO₃</code> khan (theo đơn vị <code>g</code>) kết tinh tách ra khỏi dung dịch ở <code>20 °C</code>.</p>
        `,
        hints: [
          'Ở <code>80 °C</code>, cứ <code>100 g</code> nước hòa tan tối đa <code>170 g</code> <code>KNO₃</code> tạo thành <code>100 + 170 = 270 g</code> dung dịch bão hòa! Vậy trong <code>540 g</code> dung dịch bão hòa ở <code>80 °C</code> có bao nhiêu gam nước và bao nhiêu gam <code>KNO₃</code>?',
          'Vì tinh thể tách ra là muối khan <code>KNO₃</code> và không bay hơi nước nên toàn bộ lượng <b>nước</b> ban đầu vẫn nằm nguyên trong dung dịch bão hòa ở <code>20 °C</code>!',
          'Tính lượng <code>KNO₃</code> tối đa mà lượng nước đó còn giữ lại được ở <code>20 °C</code> (<code>S₂₀ = 32 g</code> trên <code>100 g</code> nước), phần chênh lệch chính là lượng kết tinh.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Độ tan <code>S</code> luôn được quy chiếu trên <code>100 g</code> nước, nên cứ <code>100 + S</code> gam dung dịch bão hòa sẽ chứa <code>100 g</code> nước và <code>S</code> gam chất tan. Khi muối khan kết tinh, lượng nước đóng vai trò "mỏ neo bất biến" nối hai nhiệt độ <code>80 °C</code> và <code>20 °C</code>.</p>
          <ol>
            <li><b>Tách nước và muối ở 80 °C:</b> <code>540 ÷ (100 + 170) = 2</code> lần chuẩn ⇒ Có <code>200 g</code> nước và <code>340 g</code> <code>KNO₃</code>.</li>
            <li><b>Đối chiếu sức chứa ở 20 °C:</b> <code>200 g</code> nước ở <code>20 °C</code> chỉ giữ được <code>2 × 32 = 64 g</code> <code>KNO₃</code> ⇒ Phần dư <code>340 − 64</code> bắt buộc kết tinh!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích thành phần 540 g dung dịch bão hòa ở 80 °C):</b> Với <code>S₈₀ = 170 g</code>, cứ <code>100 + 170 = 270 g</code> dung dịch bão hòa chứa <code>100 g</code> <code>H₂O</code> và <code>170 g</code> <code>KNO₃</code>. Do <code>540 ÷ 270 = 2.0</code>, trong cốc ban đầu có:</p>
          <div class="math-block">m(H₂O) = 2 × 100 = 200 g &nbsp;&nbsp;và&nbsp;&nbsp; m(KNO₃<sub>đầu</sub>) = 2 × 170 = 340 g</div>
          <p><b>Bước 2 (Tính lượng KNO₃ còn tan được ở 20 °C):</b> Khi hạ xuống <code>20 °C</code> (<code>S₂₀ = 32 g</code>), khối lượng nước <code>200 g</code> không đổi nên chỉ hòa tan tối đa:</p>
          <div class="math-block">m(KNO₃<sub>còn tan</sub>) = ${H.frac('200', '100')} × 32 = 64 g</div>
          <p><b>Bước 3 (Tính khối lượng tinh thể KNO₃ tách ra):</b></p>
          <div class="math-block">m(KNO₃<sub>kết tinh</sub>) = 340 − 64 = 276 g</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức tỉ lệ trực tiếp cho muối kết tinh khan):</b> Trên mỗi <code>100 + S₈₀ = 270 g</code> dung dịch bão hòa ở <code>80 °C</code> làm lạnh về <code>20 °C</code> sẽ tách ra <code>S₈₀ − S₂₀ = 170 − 32 = 138 g</code> muối khan. Vậy với <code>540 g</code> dung dịch, lượng kết tinh bằng <code>540 × 138 ÷ 270 = 276 g</code>.</p>
        `,
        finalAnswerHtml: 'Khối lượng tinh thể <code>KNO₃</code> khan kết tinh tách ra là <code>276 g</code>.',
        answerCalcHtml: '<code>m<sub>kt</sub> = 540 × (170 − 32) ÷ (100 + 170) = 2 × 138 = 276 g</code>.',
        answerVerifyHtml: 'Dung dịch bão hòa còn lại ở <code>20 °C</code> nặng <code>540 − 276 = 264 g</code> (gồm <code>200 g H₂O</code> và <code>64 g KNO₃</code>), tỉ số độ tan <code>64 ÷ 200 × 100 = 32 g</code> (khớp chuẩn <code>S₂₀</code>!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm độ tan S = 170 g trong 100 g nước thành nồng độ 170 g trong 100 g dung dịch</div><p>Độ tan <code>S</code> luôn tính trên <code>100 g</code> <b>dung môi nước</b> (nên khối lượng dung dịch mẫu là <code>100 + S = 270 g</code>), tuyệt đối không phải trên <code>100 g</code> dung dịch! Nồng độ phần trăm tương ứng chỉ là <code>C% = S ÷ (100 + S) × 100%</code>.</p>`
      },

      exam4: {
        title: 'Kết Tinh Muối Ngậm Nước Phèn Xanh CuSO₄·5H₂O Khi Hạ Nhiệt Độ',
        exam: 'Trường Phái Nga Kuzmenko & Tuyển Sinh Chuyên Hóa',
        twistSummary: 'Khi tinh thể ngậm nước tách ra, cả khối lượng chất tan CuSO₄ lẫn khối lượng dung môi H₂O trong dung dịch đều giảm đồng thời!',
        answerUnit: 'g',
        answerTolerance: { value: 120, relTol: 0.005, absTol: 0.2 },
        answerPlaceholder: 'Nhập khối lượng tinh thể CuSO₄·5H₂O tách ra (g)...',
        acceptedAnswers: ['120'],
        statementHtml: `
          <p>Độ tan của muối <code>CuSO₄</code> khan trong <code>100 g</code> nước ở <code>85 °C</code> là <code>S₈₅ = 58 g</code> và ở <code>30 °C</code> là <code>S₃₀ = 25 g</code>. Làm lạnh <code>316 g</code> dung dịch <code>CuSO₄</code> bão hòa từ <code>85 °C</code> xuống <code>30 °C</code> thì thu được <code>m</code> gam tinh thể muối ngậm nước <code>CuSO₄·5H₂O</code> kết tinh lắng xuống đáy cốc (không có sự bay hơi nước ra ngoài). Cho nguyên tử khối: <code>H = 1, O = 16, S = 32, Cu = 64</code>.</p>
          <p>Tính khối lượng <code>m</code> (theo đơn vị <code>g</code>) của tinh thể <code>CuSO₄·5H₂O</code> tách ra ở <code>30 °C</code>.</p>
        `,
        hints: [
          'Trước hết tách <code>316 g</code> dung dịch bão hòa ở <code>85 °C</code> (<code>100 + 58 = 158 g</code> mẫu chuẩn) thành khối lượng <code>CuSO₄</code> ban đầu và khối lượng <code>H₂O</code> ban đầu.',
          'Gọi <code>x</code> (<code>mol</code>) là số mol tinh thể <code>CuSO₄·5H₂O</code> (<code>M = 250 g/mol</code>) kết tinh. Mỗi mol tinh thể này kéo ra khỏi dung dịch <code>160 g CuSO₄</code> <b>và</b> <code>5 × 18 = 90 g H₂O</code>!',
          'Lập tỉ số giữa lượng <code>CuSO₄</code> còn lại và lượng <code>H₂O</code> còn lại trong dung dịch ở <code>30 °C</code> bằng đúng <code>S₃₀ ÷ 100 = 25 ÷ 100 = 1 ÷ 4</code> để giải <code>x</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Khác hẳn muối khan <code>KNO₃</code> ở Bài 3, tinh thể <code>CuSO₄·5H₂O</code> khi kết tinh sẽ "bắt cóc" một phần dung môi nước đi theo tinh thể rắn! Đặt ẩn số mol tinh thể <code>x</code> là cách đặt ẩn sạch và ít nhầm phân số nhất.</p>
          <ol>
            <li><b>Phân tích ở 85 °C:</b> <code>316 ÷ 158 = 2</code> ⇒ Có <code>116 g CuSO₄</code> và <code>200 g H₂O</code>.</li>
            <li><b>Trừ đồng thời muối và nước theo số mol x:</b> Dung dịch ở <code>30 °C</code> còn <code>116 − 160x</code> gam <code>CuSO₄</code> và <code>200 − 90x</code> gam <code>H₂O</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính khối lượng CuSO₄ và H₂O trong 316 g dung dịch ở 85 °C):</b> Với <code>S₈₅ = 58 g</code>, cứ <code>158 g</code> dung dịch bão hòa có <code>58 g CuSO₄</code> và <code>100 g H₂O</code>. Do <code>316 ÷ 158 = 2</code>:</p>
          <div class="math-block">m(CuSO₄<sub>đầu</sub>) = 2 × 58 = 116 g &nbsp;&nbsp;và&nbsp;&nbsp; m(H₂O<sub>đầu</sub>) = 2 × 100 = 200 g</div>
          <p><b>Bước 2 (Biểu diễn dung dịch bão hòa ở 30 °C theo số mol tinh thể x):</b> Ta có <code>M(CuSO₄) = 160 g/mol</code>, <code>M(5H₂O) = 90 g/mol</code> và <code>M(CuSO₄·5H₂O) = 250 g/mol</code>. Gọi <code>x</code> (<code>mol</code>) là số mol <code>CuSO₄·5H₂O</code> tách ra, áp dụng điều kiện bão hòa ở <code>30 °C</code> (<code>S₃₀ = 25 g</code>):</p>
          <div class="math-block">${H.frac('116 − 160x', '200 − 90x')} = ${H.frac('25', '100')} = ${H.frac('1', '4')}</div>
          <p><b>Bước 3 (Giải tìm x và khối lượng tinh thể m):</b> Nhân chéo phương trình:</p>
          <div class="math-block">4(116 − 160x) = 200 − 90x ⟹ 464 − 640x = 200 − 90x ⟹ 550x = 264 ⟹ x = 0.48 mol</div>
          <p>Khối lượng tinh thể <code>CuSO₄·5H₂O</code> thu được là <code>m = 250 × 0.48 = 120 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Quy tắc đường chéo trên nồng độ phần trăm C% theo chất tan khan CuSO₄):</b><br>
          • Dung dịch ở <code>85 °C</code> có <code>C₁ = 58 ÷ 158 × 100%</code>.<br>
          • Dung dịch ở <code>30 °C</code> có <code>C₂ = 25 ÷ 125 × 100% = 20%</code>.<br>
          • Tinh thể <code>CuSO₄·5H₂O</code> coi như "pha đặc" có hàm lượng <code>CuSO₄</code> là <code>C<sub>tt</sub> = 160 ÷ 250 × 100% = 64%</code>.<br>
          Bảo toàn <code>CuSO₄</code> khi tách <code>316 g</code> thành <code>m</code> gam tinh thể (<code>64%</code>) và <code>(316 − m)</code> gam dung dịch (<code>20%</code>): <code>116 = 0.64m + 0.20(316 − m) ⟹ 0.44m = 52.8 ⟹ m = 120 g</code>!</p>
        `,
        finalAnswerHtml: 'Khối lượng tinh thể <code>CuSO₄·5H₂O</code> kết tinh tách ra là <code>120 g</code>.',
        answerCalcHtml: '<code>x = (4 × 116 − 200) ÷ (4 × 160 − 90) = 264 ÷ 550 = 0.48 mol ⟹ m = 0.48 × 250 = 120 g</code>.',
        answerVerifyHtml: 'Sau kết tinh, dung dịch còn <code>116 − 76.8 = 39.2 g CuSO₄</code> và <code>200 − 43.2 = 156.8 g H₂O</code>; tỉ số <code>39.2 ÷ 156.8 × 100 = 25.0 g = S₃₀</code> (khớp tuyệt đối!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên trừ lượng nước 90x bị tinh thể CuSO₄·5H₂O kéo theo</div><p>Nếu bạn giữ nguyên mẫu số là <code>200 g</code> nước (như bài muối khan) để tính lượng <code>CuSO₄</code> tách ra là <code>116 − 50 = 66 g</code> rồi nhân <code>250 ÷ 160</code> ra <code>103.125 g</code> thì sẽ sai hoàn toàn! Việc tinh thể lấy mất nước làm dung dịch cạn bớt dung môi, ép thêm muối phải kết tinh tiếp lên tới <code>120 g</code>.</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 104: PHẢN ỨNG TỎA NHIỆT – THU NHIỆT & CÁC YẾU TỐ TỐC ĐỘ
       ====================================================================== */
    {
      id: 104,
      grade: 1,
      domain: 'phys',
      curriculumRank: 4,
      traditions: ['asia', 'us'],
      topic: 'Dạng 4: Phản Ứng Tỏa Nhiệt – Thu Nhiệt & Các Yếu Tố Tốc Độ',
      shortTitle: 'Phản Ứng Tỏa Nhiệt – Thu Nhiệt & Các Yếu Tố Tốc Độ',
      title: 'Nhiệt Lượng Kế Cốc Xốp & Độ Tăng Nhiệt Độ Khi Tôi Vôi CaO',
      exam: 'USNCO Local Intro & ANCQ Hoàng Gia Úc Junior',
      stars: 2,
      vizId: 'chem_104_exoendo',
      vizTitle: 'Giản Đồ Enthalpy Phản Ứng (ΔH, Năng Lượng Hoạt Hóa) & Nhiệt Lượng Kế',
      vizGuideHtml: 'Kéo thanh trượt lượng chất phản ứng hoặc bật/tắt chất xúc tác để quan sát đỉnh năng lượng hoạt hóa và sự thay đổi nhiệt độ trên nhiệt kế.',
      answerUnit: '°C',
      answerTolerance: { value: 13, relTol: 0.01, absTol: 0.1 },
      answerPlaceholder: 'Nhập độ tăng nhiệt độ ΔT (°C)...',
      acceptedAnswers: ['13', '13.0'],
      statementHtml: `
        <p>Cho <code>5.6 g</code> vôi sống (<code>CaO</code>) tinh khiết vào một nhiệt lượng kế cốc xốp cách nhiệt chứa sẵn nước dư. Phản ứng tôi vôi xảy ra hoàn toàn theo phương trình nhiệt hóa học:</p>
        <div class="math-block">CaO(r) + H₂O(l) ${H.rxn('')} Ca(OH)₂(dd) &nbsp;&nbsp;&nbsp; (ΔH = −65 kJ/mol)</div>
        <p>Giá trị <code>ΔH = −65 kJ/mol</code> cho biết cứ <code>1 mol</code> <code>CaO</code> phản ứng hết sẽ tỏa ra <code>65 kJ</code> nhiệt lượng. Giả sử toàn bộ nhiệt lượng này truyền hết cho hệ trong cốc có tổng nhiệt dung <code>C = 0.50 kJ/°C</code> (tức cứ nhận <code>0.50 kJ</code> thì nhiệt độ của cốc tăng thêm <code>1 °C</code>). Cho nguyên tử khối: <code>O = 16, Ca = 40</code>.</p>
        <p>Tính độ tăng nhiệt độ <code>ΔT</code> (theo đơn vị <code>°C</code>) của hệ trong nhiệt lượng kế sau khi phản ứng kết thúc.</p>
      `,
      hints: [
        'Dấu âm trong <code>ΔH = −65 kJ/mol</code> khẳng định đây là phản ứng <b>tỏa nhiệt</b> (năng lượng hóa học của chất đầu cao hơn sản phẩm và giải phóng ra môi trường làm nước nóng lên).',
        'Tính số mol <code>CaO</code> trong <code>5.6 g</code> mẫu đem thí nghiệm, từ đó suy ra nhiệt lượng <code>Q</code> (<code>kJ</code>) tỏa ra.',
        'Chia nhiệt lượng <code>Q</code> tỏa ra cho nhiệt dung <code>C = 0.50 kJ/°C</code> để tìm độ tăng nhiệt độ <code>ΔT</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Quy ước dấu nhiệt động học nhìn từ "tài khoản năng lượng của hệ chất hóa học": khi hệ <i>chi trả</i> nhiệt ra ngoài cho nước nóng lên thì enthalpy của hệ giảm (<code>ΔH &lt; 0</code> — tỏa nhiệt), còn nhiệt lượng nước nhận được là <code>Q<sub>nước nhận</sub> = −n × ΔH &gt; 0</code>.</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> Đổi <code>5.6 g CaO</code> sang số mol (<code>0.10 mol</code>) để tính nhiệt lượng tỏa ra <code>Q = 6.5 kJ</code>.</li>
          <li><b>Bước mở khóa 2:</b> Liên hệ nhiệt lượng với nhiệt dung: <code>ΔT = Q ÷ C</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Cân bằng nhiệt lượng ★',
          title: 'Tính nhiệt lượng tỏa ra theo số mol và chia cho nhiệt dung hệ',
          bodyHtml: `
            <p><b>Bước 1 (Tính số mol CaO phản ứng):</b> Phân tử khối <code>M(CaO) = 40 + 16 = 56 g/mol</code>:</p>
            <div class="math-block">n(CaO) = ${H.frac('5.6', '56')} = 0.10 mol</div>
            <p><b>Bước 2 (Tính nhiệt lượng Q giải phóng ra dung dịch):</b> Vì phản ứng có <code>ΔH = −65 kJ/mol</code> (tỏa nhiệt) nên lượng nhiệt truyền cho cốc là:</p>
            <div class="math-block">Q = n(CaO) × |ΔH| = 0.10 × 65 = 6.5 kJ</div>
            <p><b>Bước 3 (Tính độ tăng nhiệt độ ΔT của nhiệt lượng kế):</b></p>
            <div class="math-block">ΔT = ${H.frac('Q', 'C')} = ${H.frac('6.5 kJ', '0.50 kJ/°C')} = 13 °C</div>
          `
        },
        {
          tab: 'Cách 2: Tỉ lệ thứ nguyên trực tiếp',
          title: 'Khử đơn vị chuỗi kJ và mol trên một dòng thứ nguyên',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập tích phân tích thứ nguyên):</b> Nhân chuỗi các đại lượng sao cho đơn vị <code>g</code>, <code>mol</code> và <code>kJ</code> tự triệt tiêu chỉ còn lại <code>°C</code>:</p>
            <div class="math-block">ΔT = 5.6 g × ${H.frac('1 mol', '56 g')} × ${H.frac('65 kJ', '1 mol')} × ${H.frac('1 °C', '0.50 kJ')} = 13 °C</div>
          `
        }
      ],
      finalAnswerHtml: 'Nhiệt độ của hệ trong nhiệt lượng kế tăng thêm <code>ΔT = 13 °C</code>.',
      answerCalcHtml: '<code>n(CaO) = 5.6 ÷ 56 = 0.10 mol ⟹ Q = 6.5 kJ ⟹ ΔT = 6.5 ÷ 0.50 = 13 °C</code>.',
      answerVerifyHtml: 'Kiểm tra ngược: để tăng <code>13 °C</code> với nhiệt dung <code>0.50 kJ/°C</code> cần <code>6.5 kJ</code>, ứng với <code>6.5 ÷ 65 = 0.10 mol = 5.6 g CaO</code> (khớp 100%).',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Nhiều bạn thấy dấu trừ trong <code>ΔH = −65 kJ/mol</code> liền kết luận nhiệt độ của nước bị giảm đi! Hãy nhớ: <code>ΔH &lt; 0</code> là nội năng hóa học giảm để biến thành nhiệt năng phóng ra môi trường, nên nhiệt kế cắm trong nước phải <b>tăng nhiệt độ</b>!</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Cơ chế tỏa nhiệt của <code>CaO + H₂O</code> (hoặc <code>Mg + H₂O</code> có xúc tác muối sắt) chính là nguyên lý chế tạo <i>hộp cơm tự sôi</i> không cần lửa cho thám hiểm và cứu hộ!</p>`,

      exam2: {
        title: 'Túi Chườm Lạnh Khẩn Cấp NH₄NO₃ Hòa Tan Thu Nhiệt',
        exam: 'ANCQ Junior & Vanda Science',
        twistSummary: 'Quá trình thu nhiệt (ΔH > 0) lấy nhiệt từ chính dung dịch làm nhiệt độ hạ xuống, đồng thời đòi hỏi đồng bộ đơn vị kJ ↔ J.',
        answerUnit: '°C',
        answerTolerance: { value: 19, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập nhiệt độ cuối cùng của túi chườm (°C)...',
        acceptedAnswers: ['19', '19.0'],
        statementHtml: `
          <p>Một túi chườm lạnh thể thao gồm một ngăn nhỏ chứa <code>16.0 g</code> muối amoni nitrat khan (<code>NH₄NO₃</code>) đặt bên trong ngăn nước. Khi bóp vỡ vách ngăn, toàn bộ muối tan nhanh vào nước tạo thành <code>250 g</code> dung dịch; quá trình hòa tan này thu nhiệt mạnh với <code>ΔH = +25.0 kJ/mol</code> (hấp thụ <code>25.0 kJ</code> nhiệt lượng cho mỗi mol <code>NH₄NO₃</code> tan). Biết dung dịch có nhiệt dung riêng <code>c = 4.0 J/(g·°C)</code>, nhiệt độ ban đầu của túi trước khi bóp là <code>24.0 °C</code> và bỏ qua trao đổi nhiệt với bên ngoài. Cho nguyên tử khối: <code>H = 1, N = 14, O = 16</code>.</p>
          <p>Tính nhiệt độ cuối cùng (theo đơn vị <code>°C</code>) của túi chườm lạnh ngay sau khi muối tan hết.</p>
        `,
        hints: [
          'Tính phân tử khối của <code>NH₄NO₃</code> (chú ý có <b>2</b> nguyên tử nitơ trong phân tử!) để tìm số mol muối hòa tan và nhiệt lượng bị thu vào theo đơn vị <code>J</code>.',
          'Đổi <code>Q</code> từ <code>kJ</code> sang <code>J</code> (<code>1 kJ = 1000 J</code>) cho khớp với đơn vị nhiệt dung riêng <code>c = 4.0 J/(g·°C)</code>!',
          'Vì quá trình có <code>ΔH &gt; 0</code> (thu nhiệt), dung dịch bị mất nhiệt nên nhiệt độ cuối cùng phải bằng <code>24.0 °C − ΔT</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Khi mạng tinh thể ion <code>NH₄NO₃</code> phá vỡ cần nhiều năng lượng hơn năng lượng tỏa ra khi hidrat hóa các ion, quá trình hòa tan có <code>ΔH &gt; 0</code> (thu nhiệt) và hút nhiệt trực tiếp từ nước làm túi lạnh đi tức thì.</p>
          <ol>
            <li><b>Đồng bộ đơn vị năng lượng:</b> <code>Q<sub>thu</sub> = n × 25.0 kJ = 5.0 kJ = 5000 J</code>.</li>
            <li><b>Tính độ hạ nhiệt độ:</b> <code>ΔT = Q<sub>thu</sub> ÷ (m<sub>dd</sub> × c) = 5000 ÷ (250 × 4.0) = 5.0 °C ⟹ T<sub>cuối</sub> = 24.0 − 5.0 = 19.0 °C</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính số mol NH₄NO₃ và nhiệt lượng thu vào):</b> Ta có <code>M(NH₄NO₃) = 14 + 4 × 1 + 14 + 3 × 16 = 80 g/mol</code>:</p>
          <div class="math-block">n(NH₄NO₃) = ${H.frac('16.0', '80')} = 0.20 mol ⟹ Q<sub>thu</sub> = 0.20 × 25.0 = 5.0 kJ = 5000 J</div>
          <p><b>Bước 2 (Tính độ giảm nhiệt độ của 250 g dung dịch):</b> Tổng nhiệt dung của dung dịch là <code>m<sub>dd</sub> × c = 250 × 4.0 = 1000 J/°C</code>:</p>
          <div class="math-block">ΔT<sub>giảm</sub> = ${H.frac('5000 J', '1000 J/°C')} = 5.0 °C</div>
          <p><b>Bước 3 (Xác định nhiệt độ cuối cùng của túi chườm):</b></p>
          <div class="math-block">T<sub>cuối</sub> = T<sub>đầu</sub> − ΔT<sub>giảm</sub> = 24.0 − 5.0 = 19 °C</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phương trình bảo toàn enthalpy toàn hệ cô lập):</b> Tổng biến thiên enthalpy của quá trình hòa tan và biến thiên nhiệt của dung dịch bằng <code>0</code>: <code>n × ΔH + m<sub>dd</sub> × c × (T<sub>cuối</sub> − T<sub>đầu</sub>) = 0 ⟹ 5000 + 1000 × (T<sub>cuối</sub> − 24.0) = 0 ⟹ T<sub>cuối</sub> = 19 °C</code> (tự động xử lý chuẩn dấu âm/dương mà không sợ nhầm!).</p>
        `,
        finalAnswerHtml: 'Nhiệt độ cuối cùng của túi chườm lạnh là <code>19 °C</code>.',
        answerCalcHtml: '<code>n = 16.0 ÷ 80 = 0.20 mol; Q<sub>thu</sub> = 5000 J; ΔT = 5000 ÷ (250 × 4.0) = 5 °C ⟹ T<sub>cuối</sub> = 24 − 5 = 19 °C</code>.',
        answerVerifyHtml: 'Kiểm tra cân bằng nhiệt: dung dịch hạ <code>5 °C</code> nhường ra <code>250 × 4.0 × 5 = 5000 J = 5.0 kJ = 0.20 × 25.0 kJ</code> (khớp 100%).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Ba cái bẫy liên hoàn (cộng nhầm +5 °C, quên đổi kJ → J và tính sai M = 80)</div><p>(1) Nhìn dấu cộng <code>+25.0 kJ/mol</code> tưởng nhiệt độ tăng lên <code>24 + 5 = 29 °C</code> (túi chườm lạnh mà nóng lên thì nguy to!); (2) Quên đổi <code>5.0 kJ = 5000 J</code>; (3) Đếm sót nitơ thứ hai trong <code>NH₄NO₃</code> tính nhầm <code>M = 66</code> thay vì <code>80</code>.</p>`
      },

      exam3: {
        title: 'Tốc Độ Trung Bình Phân Hủy H₂O₂ Có Xúc Tác MnO₂ Qua Lượng Khí O₂',
        exam: 'ANCQ Junior & KHTN Lớp 8 Nâng Cao',
        twistSummary: 'Liên hệ tốc độ tiêu thụ chất đầu H₂O₂ với lượng sản phẩm khí O₂ thoát ra qua hệ số tỉ lượng 2 : 1 và thể tích dung dịch.',
        answerUnit: 'mol/(L·s)',
        answerTolerance: { value: 0.015, relTol: 0.01, absTol: 0.0002 },
        answerPlaceholder: 'Nhập tốc độ trung bình theo H₂O₂ (mol/(L·s))...',
        acceptedAnswers: ['0.015', '3/200'],
        statementHtml: `
          <p>Khi thêm một lượng nhỏ bột xúc tác <code>MnO₂</code> vào bình chứa <code>100 mL</code> (<code>0.10 L</code>) dung dịch hiđro peoxit <code>H₂O₂</code> (coi thể tích dung dịch không đổi trong suốt thí nghiệm), phản ứng phân hủy xảy ra nhanh theo phương trình:</p>
          <div class="math-block">2H₂O₂(dd) ${H.rxn('MnO₂')} 2H₂O(l) + O₂(k)↑</div>
          <p>Đo thể tích khí thoát ra trong <code>40 giây</code> đầu tiên thấy thu được đúng <code>0.030 mol</code> khí <code>O₂</code>.</p>
          <p>Tính tốc độ trung bình của sự tiêu thụ <code>H₂O₂</code> theo nồng độ mol (tức đại lượng <code>v̄(H₂O₂) = −ΔC(H₂O₂) ÷ Δt</code>, theo đơn vị <code>mol/(L·s)</code>).</p>
        `,
        hints: [
          'Nhìn kỹ hệ số phương trình hóa học: cứ tạo ra <code>1 mol</code> khí <code>O₂</code> thì đã có <b><code>2 mol</code></b> <code>H₂O₂</code> bị phân hủy!',
          'Chia số mol <code>H₂O₂</code> đã phản ứng cho thể tích dung dịch <code>V = 0.10 L</code> để tìm độ giảm nồng độ <code>|ΔC(H₂O₂)|</code> (<code>mol/L</code>).',
          'Chia độ giảm nồng độ <code>|ΔC(H₂O₂)|</code> cho khoảng thời gian <code>Δt = 40 s</code> để được tốc độ trung bình.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Trong phòng thí nghiệm, rất khó đo trực tiếp nồng độ <code>H₂O₂</code> từng giây, nên người ta đo thể tích bọt khí <code>O₂</code> đẩy vào ống đong khí rồi quy đổi ngược về lượng <code>H₂O₂</code> đã tiêu hao theo hệ số cân bằng <code>2 : 1</code>.</p>
          <ol>
            <li><b>Quy đổi tỉ lượng mol:</b> <code>n(H₂O₂ phản ứng) = 2 × n(O₂) = 0.060 mol</code>.</li>
            <li><b>Tính độ biến thiên nồng độ trên thời gian:</b> <code>|ΔC(H₂O₂)| = 0.060 ÷ 0.10 = 0.60 M ⟹ v̄(H₂O₂) = 0.60 ÷ 40 = 0.015 mol/(L·s)</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính số mol H₂O₂ đã phân hủy sau 40 giây):</b> Theo phương trình <code>2H₂O₂ ⟶ 2H₂O + O₂↑</code>:</p>
          <div class="math-block">n(H₂O₂<sub>phản ứng</sub>) = 2 × n(O₂) = 2 × 0.030 = 0.060 mol</div>
          <p><b>Bước 2 (Tính độ giảm nồng độ mol của H₂O₂ trong 0.10 L dung dịch):</b></p>
          <div class="math-block">|ΔC(H₂O₂)| = ${H.frac('0.060 mol', '0.10 L')} = 0.60 mol/L</div>
          <p><b>Bước 3 (Tính tốc độ trung bình tiêu thụ H₂O₂):</b></p>
          <div class="math-block">v̄(H₂O₂) = ${H.frac('|ΔC(H₂O₂)|', 'Δt')} = ${H.frac('0.60', '40')} = 0.015 mol/(L·s)</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Qua tốc độ chuẩn hóa của phản ứng v̄):</b> Tốc độ trung bình chuẩn hóa của phản ứng tính từ <code>O₂</code> là <code>v̄ = n(O₂) ÷ (V × Δt) = 0.030 ÷ (0.10 × 40) = 0.0075 mol/(L·s)</code>. Vì hệ số của <code>H₂O₂</code> là <code>2</code> nên tốc độ tiêu thụ riêng của <code>H₂O₂</code> bằng <code>2 × v̄ = 2 × 0.0075 = 0.015 mol/(L·s)</code>.</p>
        `,
        finalAnswerHtml: 'Tốc độ trung bình tiêu thụ <code>H₂O₂</code> trong <code>40 giây</code> đầu là <code>0.015 mol/(L·s)</code>.',
        answerCalcHtml: '<code>v̄(H₂O₂) = (2 × 0.030) ÷ (0.10 × 40) = 0.060 ÷ 4.0 = 0.015 mol/(L·s)</code>.',
        answerVerifyHtml: 'Kiểm chứng ngược: với tốc độ <code>0.015 mol/(L·s)</code> trong <code>40 s</code> trên <code>0.10 L</code>, lượng <code>H₂O₂</code> giảm <code>0.015 × 40 × 0.10 = 0.060 mol</code>, sinh đúng <code>0.030 mol O₂</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên nhân hệ số tỉ lượng 2 hoặc quên chia thể tích dung dịch 0.10 L</div><p>Nếu quên hệ số <code>2</code> của <code>H₂O₂</code> sẽ ra <code>0.0075</code>; còn nếu lấy luôn số mol <code>0.060</code> chia cho <code>40 s</code> mà quên chia thể tích <code>0.10 L</code> sẽ ra <code>0.0015 mol/s</code> (sai cả giá trị lẫn thứ nguyên <code>mol/(L·s)</code>!).</p>`
      },

      exam4: {
        title: 'Giản Đồ Rào Thế Năng Lượng Hoạt Hóa Khi Có Mặt Chất Xúc Tác',
        exam: 'IJSO Junior & USNCO / ANCQ Physical Chemistry',
        twistSummary: 'Chất xúc tác hạ thấp đỉnh trạng thái chuyển tiếp một lượng như nhau cho cả chiều thuận và chiều nghịch nhưng giữ nguyên biến thiên enthalpy ΔH.',
        answerUnit: 'kJ/mol',
        answerTolerance: { value: 95, relTol: 0.005, absTol: 0.2 },
        answerPlaceholder: 'Nhập năng lượng hoạt hóa nghịch khi có xúc tác (kJ/mol)...',
        acceptedAnswers: ['95', '95.0'],
        statementHtml: `
          <p>Xét phản ứng thuận nghịch tổng hợp khí <code>A + B ⇌ C</code>. Khi <b>chưa có chất xúc tác</b>, năng lượng hoạt hóa của phản ứng thuận (chiều cao rào thế từ mức chất đầu <code>A + B</code> lên đỉnh trạng thái chuyển tiếp) là <code>E<sub>a,thuận</sub> = 85 kJ/mol</code>, và biến thiên enthalpy của phản ứng thuận là <code>ΔH = −40 kJ/mol</code> (mức năng lượng của sản phẩm <code>C</code> nằm thấp hơn mức chất đầu <code>40 kJ/mol</code>). Khi đưa chất xúc tác kim loại <code>Pt</code> vào hệ, đỉnh rào thế năng lượng hoạt hóa của phản ứng thuận được hạ thấp xuống một đoạn <code>30 kJ/mol</code>.</p>
          <p>Tính năng lượng hoạt hóa của phản ứng <b>nghịch</b> khi có mặt chất xúc tác <code>Pt</code> (<code>E'<sub>a,nghịch</sub></code>, theo đơn vị <code>kJ/mol</code>).</p>
        `,
        hints: [
          'Trên giản đồ năng lượng, sản phẩm <code>C</code> nằm thấp hơn chất đầu <code>A + B</code> một bậc là <code>40 kJ/mol</code> (vì <code>ΔH = −40 kJ/mol</code>). Vậy để đi ngược từ <code>C</code> lên đỉnh rào thế ban đầu, phân tử phải leo cao hơn chiều thuận bao nhiêu <code>kJ/mol</code>?',
          'Chất xúc tác chỉ mở con đường mới có đỉnh rào thế thấp hơn <code>30 kJ/mol</code>, hoàn toàn <b>không làm thay đổi</b> vị trí mức năng lượng của chất đầu <code>A + B</code> cũng như sản phẩm <code>C</code> (tức <code>ΔH = −40 kJ/mol</code> giữ nguyên bất biến!).',
          'Áp dụng hệ thức bất biến trên giản đồ thế năng: <code>ΔH = E′<sub>a,thuận</sub> − E′<sub>a,nghịch</sub></code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Hãy hình dung phản ứng như việc leo qua một đỉnh đèo nối Thung lũng Chất đầu (cao hơn) xuống Thung lũng Sản phẩm (thấp hơn <code>40 kJ/mol</code>). Xúc tác giống như đào một đường hầm xuyên đèo thấp hơn đỉnh cũ <code>30 kJ/mol</code>: cả người đi xuôi lẫn người đi ngược đều được giảm đúng <code>30 kJ/mol</code> chiều cao phải leo!</p>
          <ol>
            <li><b>Tính rào thế thuận mới khi có xúc tác:</b> <code>E'<sub>a,thuận</sub> = 85 − 30 = 55 kJ/mol</code>.</li>
            <li><b>Cộng thêm độ chênh lệch thung lũng |ΔH|:</b> Đi ngược từ sản phẩm (thấp hơn <code>40 kJ/mol</code>) lên đỉnh hầm mới phải leo <code>55 + 40 = 95 kJ/mol</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính năng lượng hoạt hóa thuận khi có xúc tác Pt):</b> Chất xúc tác hạ đỉnh rào thế xuống <code>30 kJ/mol</code> mà không làm đổi mức năng lượng chất đầu:</p>
          <div class="math-block">E'<sub>a,thuận</sub> = E<sub>a,thuận</sub> − 30 = 85 − 30 = 55 kJ/mol</div>
          <p><b>Bước 2 (Áp dụng hệ thức liên hệ với ΔH bất biến):</b> Chất xúc tác không làm thay đổi biến thiên enthalpy của phản ứng (<code>ΔH = −40 kJ/mol</code>). Với mọi phản ứng sơ cấp luôn có:</p>
          <div class="math-block">ΔH = E'<sub>a,thuận</sub> − E'<sub>a,nghịch</sub> ⟹ −40 = 55 − E'<sub>a,nghịch</sub></div>
          <p><b>Bước 3 (Suy ra năng lượng hoạt hóa nghịch khi có xúc tác):</b></p>
          <div class="math-block">E'<sub>a,nghịch</sub> = 55 − (−40) = 95 kJ/mol</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính rào thế nghịch ban đầu trước rồi trừ độ hạ đỉnh 30 kJ/mol):</b> Khi chưa có xúc tác, <code>E<sub>a,nghịch</sub> = E<sub>a,thuận</sub> − ΔH = 85 − (−40) = 125 kJ/mol</code>. Khi có xúc tác, đỉnh chung hạ xuống <code>30 kJ/mol</code> còn đáy sản phẩm đứng yên nên rào thế nghịch cũng giảm đúng <code>30 kJ/mol</code>: <code>E'<sub>a,nghịch</sub> = 125 − 30 = 95 kJ/mol</code>!</p>
        `,
        finalAnswerHtml: 'Năng lượng hoạt hóa của phản ứng nghịch khi có chất xúc tác là <code>95 kJ/mol</code>.',
        answerCalcHtml: '<code>E\'<sub>a,thuận</sub> = 85 − 30 = 55 kJ/mol ⟹ E\'<sub>a,nghịch</sub> = 55 − (−40) = 95 kJ/mol</code>.',
        answerVerifyHtml: 'Kiểm tra hiệu số khi có xúc tác: <code>E\'<sub>a,thuận</sub> − E\'<sub>a,nghịch</sub> = 55 − 95 = −40 kJ/mol = ΔH</code> (bất biến nhiệt động học được bảo toàn!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Sai dấu trừ thành 55 − 40 = 15 kJ/mol hoặc ngộ nhận xúc tác làm giảm chiều thuận thì làm tăng chiều nghịch</div><p>Hai bẫy lớn nhất là: (1) Quên dấu âm của <code>ΔH = −40</code> nên lấy <code>55 − 40 = 15 kJ/mol</code>; (2) Tưởng xúc tác thiên vị chiều thuận nên cộng <code>125 + 30 = 155 kJ/mol</code> cho chiều nghịch! Thực tế chất xúc tác làm tăng tốc cả phản ứng thuận lẫn phản ứng nghịch cùng một bội số nên không làm dịch chuyển vị trí cân bằng hóa học.</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 105: ĐỐT CHÁY HIĐROCACBON CƠ BẢN & LẬP CÔNG THỨC THỰC NGHIỆM
       ====================================================================== */
    {
      id: 105,
      grade: 1,
      domain: 'org',
      curriculumRank: 5,
      traditions: ['asia', 'uk_eu'],
      topic: 'Dạng 5: Đốt Cháy Hiđrocacbon Cơ Bản & Lập Công Thức Thực Nghiệm',
      shortTitle: 'Đốt Cháy Hiđrocacbon Cơ Bản & Lập Công Thức Thực Nghiệm',
      title: 'Dây Chuyền Bình Hấp Thụ H₂O – CO₂ & Bảo Toàn Nguyên Tố C, H',
      exam: 'ANCQ Junior & UK RSC Introductory Organic Analysis',
      stars: 2,
      vizId: 'chem_105_fuel',
      vizTitle: 'Buồng Đốt Phân Tích Nguyên Tố Liebig: Ống Hấp Thụ H₂O & Bình Kiềm Hấp Thụ CO₂',
      vizGuideHtml: 'Kéo thanh trượt chọn công thức phân tử hoặc tiến độ đốt cháy để quan sát độ tăng khối lượng riêng biệt tại bình H₂SO₄ đặc (giữ H₂O) và bình KOH (giữ CO₂).',
      answerUnit: 'g',
      answerTolerance: { value: 4.4, relTol: 0.005, absTol: 0.02 },
      answerPlaceholder: 'Nhập khối lượng mẫu hiđrocacbon X đã đốt (g)...',
      acceptedAnswers: ['4.4', '4.40', '22/5'],
      statementHtml: `
        <p>Đốt cháy hoàn toàn <code>m</code> gam một hiđrocacbon tinh khiết <code>X</code> (hợp chất chỉ chứa hai nguyên tố cacbon <code>C</code> và hiđro <code>H</code>) trong luồng khí oxi dư. Dẫn toàn bộ hỗn hợp sản phẩm cháy đi chậm lần lượt qua bình (1) đựng axit <code>H₂SO₄</code> đặc dư (hấp thụ hoàn toàn hơi nước <code>H₂O</code>), sau đó qua bình (2) đựng dung dịch <code>KOH</code> đặc dư (hấp thụ hoàn toàn khí <code>CO₂</code>). Kết thúc thí nghiệm, cân lại thấy khối lượng bình (1) tăng thêm <code>7.2 g</code> và khối lượng bình (2) tăng thêm <code>13.2 g</code>. Cho nguyên tử khối: <code>H = 1, C = 12, O = 16</code>.</p>
        <p>Tính khối lượng <code>m</code> (theo đơn vị <code>g</code>) của mẫu hiđrocacbon <code>X</code> đã đem đốt cháy.</p>
      `,
      hints: [
        'Độ tăng khối lượng của bình (1) đựng <code>H₂SO₄</code> đặc chính là khối lượng của <code>H₂O</code> (<code>7.2 g</code>); độ tăng khối lượng của bình (2) đựng <code>KOH</code> chính là khối lượng của <code>CO₂</code> (<code>13.2 g</code>).',
        'Toàn bộ nguyên tố <code>C</code> trong <code>CO₂</code> và toàn bộ nguyên tố <code>H</code> trong <code>H₂O</code> đều bắt nguồn 100% từ hiđrocacbon <code>X</code>! Hãy tính số mol nguyên tử <code>C</code> và số mol nguyên tử <code>H</code>.',
        'Vì <code>X</code> là hiđrocacbon (chỉ gồm <code>C</code> và <code>H</code>, không có oxi), tổng khối lượng <code>m = m(C) + m(H)</code>! (Chú ý mỗi phân tử <code>H₂O</code> có <b>2</b> nguyên tử <code>H</code>).'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Phép phân tích đốt cháy Liebig biến một phân tử hữu cơ chưa biết thành hai oxit quen thuộc là <code>H₂O</code> và <code>CO₂</code> để "cân gián tiếp" từng nguyên tố nhờ Bảo toàn Nguyên tố.</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> Từ <code>m(H₂O) = 7.2 g</code> suy ra <code>n(H) = 2 × (7.2 ÷ 18) = 0.80 mol</code>; từ <code>m(CO₂) = 13.2 g</code> suy ra <code>n(C) = 13.2 ÷ 44 = 0.30 mol</code>.</li>
          <li><b>Bước mở khóa 2:</b> Cộng khối lượng hai nguyên tố thành phần: <code>m(X) = 12 × n(C) + 1 × n(H)</code> (đồng thời nhận diện luôn tỉ lệ <code>C : H = 3 : 8 ⟹ C₃H₈</code>!).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Bảo toàn nguyên tố C, H ★',
          title: 'Tách trực tiếp khối lượng C từ CO₂ và khối lượng H từ H₂O',
          bodyHtml: `
            <p><b>Bước 1 (Xác định số mol H₂O và CO₂ từ hai bình hấp thụ):</b></p>
            <div class="math-block">n(H₂O) = ${H.frac('Δm<sub>bình 1</sub>', '18')} = ${H.frac('7.2', '18')} = 0.40 mol &nbsp;&nbsp;;&nbsp;&nbsp; n(CO₂) = ${H.frac('Δm<sub>bình 2</sub>', '44')} = ${H.frac('13.2', '44')} = 0.30 mol</div>
            <p><b>Bước 2 (Bảo toàn nguyên tố C và H):</b> Mỗi phân tử <code>CO₂</code> chứa <code>1</code> nguyên tử <code>C</code>; mỗi phân tử <code>H₂O</code> chứa <code>2</code> nguyên tử <code>H</code>:</p>
            <div class="math-block">m(C) = 0.30 × 12 = 3.60 g &nbsp;&nbsp;;&nbsp;&nbsp; m(H) = (2 × 0.40) × 1 = 0.80 g</div>
            <p><b>Bước 3 (Tính khối lượng hiđrocacbon X):</b> Vì <code>X</code> chỉ chứa <code>C</code> và <code>H</code>:</p>
            <div class="math-block">m = m(C) + m(H) = 3.60 + 0.80 = 4.4 g</div>
            <p>(Tỉ lệ <code>n(C) : n(H) = 0.30 : 0.80 = 3 : 8</code> ⇒ <code>X</code> là khí propan <code>C₃H₈</code>).</p>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn Oxi & Khối lượng',
          title: 'Tính lượng O₂ phản ứng rồi áp dụng Định luật Bảo toàn Khối lượng',
          bodyHtml: `
            <p><b>Bước 1 (Bảo toàn nguyên tố O):</b> Toàn bộ oxi trong <code>CO₂</code> và <code>H₂O</code> đến từ khí <code>O₂</code> đem đốt: <code>n(O₂) = n(CO₂) + 0.5 × n(H₂O) = 0.30 + 0.20 = 0.50 mol ⟹ m(O₂) = 0.50 × 32 = 16.0 g</code>.</p>
            <p><b>Bước 2 (Bảo toàn khối lượng):</b> <code>m(X) = m(H₂O) + m(CO₂) − m(O₂) = 7.2 + 13.2 − 16.0 = 4.4 g</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Khối lượng mẫu hiđrocacbon <code>X</code> đã đem đốt cháy là <code>4.4 g</code> (<code>0.10 mol C₃H₈</code>).',
      answerCalcHtml: '<code>m = 12 × (13.2 ÷ 44) + 2 × (7.2 ÷ 18) = 3.6 + 0.8 = 4.4 g</code>.',
      answerVerifyHtml: 'Đốt <code>0.10 mol C₃H₈</code> (<code>4.4 g</code>) cần <code>0.50 mol O₂</code> (<code>16.0 g</code>) sinh <code>0.30 mol CO₂</code> (<code>13.2 g</code>) và <code>0.40 mol H₂O</code> (<code>7.2 g</code>): <code>4.4 + 16.0 = 13.2 + 7.2 = 20.4 g</code>!',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>(1) <b>Bẫy thứ tự lắp bình trong phòng thí nghiệm:</b> Bắt buộc phải dẫn khí qua bình hút nước (<code>H₂SO₄</code> đặc) <b>trước</b> bình dung dịch kiềm (<code>KOH</code>)! Nếu đảo bình <code>KOH</code> lên trước, dung dịch <code>KOH</code> sẽ giữ lại <i>cả</i> <code>CO₂</code> lẫn hơi <code>H₂O</code> làm hỏng phép đo.<br>(2) <b>Bẫy tính toán:</b> Quên nhân <code>2</code> khi tính <code>n(H) = 2 × n(H₂O)</code>!</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu đề bài chưa khẳng định chất đem đốt là <i>hiđrocacbon</i> mà nói là "hợp chất hữu cơ <code>Z</code>", bạn bắt buộc phải so sánh <code>m(C) + m(H)</code> với <code>m(Z)</code> để kiểm tra xem trong <code>Z</code> có chứa nguyên tố oxi (<code>O</code>) hay không!</p>`,

      exam2: {
        title: 'Tìm Công Thức Phân Tử Hiđrocacbon Khí Từ Sản Phẩm Cháy & Tỉ Khối',
        exam: 'Vanda Science & Đề HSG KHTN 8–9',
        twistSummary: 'Từ tỉ lệ n(C) : n(H) lập công thức thực nghiệm (CH₂)ₙ rồi khóa giá trị n nhờ tỉ khối hơi so với khí metan CH₄.',
        answerUnit: 'nguyên tử',
        answerPlaceholder: 'Nhập tổng số nguyên tử (C + H) trong 1 phân tử Y...',
        acceptedAnswers: ['12'],
        statementHtml: `
          <p>Đốt cháy hoàn toàn một mẫu hiđrocacbon <code>Y</code> (ở thể khí ở điều kiện thường) thu được <code>17.6 g</code> khí <code>CO₂</code> và <code>7.2 g</code> hơi nước <code>H₂O</code>. Mặt khác, khi đo ở cùng điều kiện nhiệt độ và áp suất, tỉ khối hơi của khí <code>Y</code> đối với khí metan (<code>CH₄</code>) bằng <code>3.5</code>. Cho nguyên tử khối: <code>H = 1, C = 12, O = 16</code>.</p>
          <p>Tính tổng số nguyên tử (gồm cả nguyên tử <code>C</code> và nguyên tử <code>H</code>) có trong một phân tử hiđrocacbon <code>Y</code>.</p>
        `,
        hints: [
          'Đổi <code>17.6 g CO₂</code> và <code>7.2 g H₂O</code> sang số mol nguyên tử <code>C</code> và số mol nguyên tử <code>H</code> để rút gọn tỉ lệ nguyên tối giản <code>C : H</code> (công thức thực nghiệm).',
          'Phân tử khối của metan <code>CH₄</code> là <code>12 + 4 = 16 g/mol</code>. Từ tỉ khối <code>d<sub>Y/CH₄</sub> = 3.5</code>, hãy tính phân tử khối thực <code>M(Y)</code>.',
          'Tìm hệ số nguyên <code>n</code> trong công thức phân tử <code>(CH₂)<sub>n</sub></code> rồi cộng số nguyên tử cacbon với số nguyên tử hiđro!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Sản phẩm cháy chỉ cho biết <i>tỉ lệ</i> nguyên tử <code>C : H</code> (công thức đơn giản nhất / thực nghiệm), vì đốt <code>0.2 mol C₂H₄</code> hay đốt <code>0.1 mol C₄H₈</code> đều cho ra lượng <code>CO₂</code> và <code>H₂O</code> y hệt nhau! Phải kết hợp thêm phân tử khối <code>M(Y)</code> từ tỉ khối mới chốt được công thức phân tử duy nhất.</p>
          <ol>
            <li><b>Lập công thức thực nghiệm:</b> <code>n(CO₂) = n(H₂O) = 0.40 mol ⟹ n(C) : n(H) = 1 : 2 ⟹ (CH₂)<sub>n</sub></code>.</li>
            <li><b>Chốt phân tử khối:</b> <code>M(Y) = 3.5 × 16 = 56 ⟹ 14n = 56 ⟹ n = 4</code> (<code>C₄H₈</code>).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tìm tỉ lệ mol nguyên tử C : H và công thức thực nghiệm):</b></p>
          <div class="math-block">n(C) = n(CO₂) = ${H.frac('17.6', '44')} = 0.40 mol &nbsp;&nbsp;;&nbsp;&nbsp; n(H) = 2 × n(H₂O) = 2 × ${H.frac('7.2', '18')} = 0.80 mol</div>
          <p>Suy ra <code>n(C) : n(H) = 0.40 : 0.80 = 1 : 2</code> ⇒ Công thức thực nghiệm của <code>Y</code> có dạng <code>(CH₂)<sub>n</sub></code> (<code>n</code> nguyên dương).</p>
          <p><b>Bước 2 (Tìm phân tử khối từ tỉ khối với CH₄):</b> Với <code>M(CH₄) = 16 g/mol</code>:</p>
          <div class="math-block">M(Y) = 3.5 × 16 = 56 g/mol ⟹ 14n = 56 ⟹ n = 4</div>
          <p><b>Bước 3 (Kết luận công thức phân tử và tổng số nguyên tử):</b> Công thức phân tử của <code>Y</code> là <code>C₄H₈</code>, có tổng số nguyên tử trong 1 phân tử là <code>4 + 8 = 12</code> nguyên tử.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính trực tiếp số mol mẫu Y đã đốt):</b> Khối lượng mẫu <code>Y</code> đã đốt là <code>m(Y) = m(C) + m(H) = 0.40 × 12 + 0.80 × 1 = 5.6 g</code>. Biết <code>M(Y) = 56 g/mol</code> ⇒ Số mol <code>Y</code> đem đốt là <code>n(Y) = 5.6 ÷ 56 = 0.10 mol</code>. Suy ra trực tiếp số C = <code>0.40 ÷ 0.10 = 4</code> và số H = <code>0.80 ÷ 0.10 = 8</code> ⇒ <code>4 + 8 = 12</code> nguyên tử!</p>
        `,
        finalAnswerHtml: 'Một phân tử hiđrocacbon <code>Y</code> (<code>C₄H₈</code>) chứa tổng cộng <code>12</code> nguyên tử.',
        answerCalcHtml: '<code>M(Y) = 3.5 × 16 = 56; (CH₂)<sub>n</sub> = 14n = 56 ⟹ n = 4 (C₄H₈) ⟹ 4 + 8 = 12</code> nguyên tử.',
        answerVerifyHtml: 'Đốt <code>0.10 mol C₄H₈</code> sinh <code>0.40 mol CO₂</code> (<code>17.6 g</code>) và <code>0.40 mol H₂O</code> (<code>7.2 g</code>), tỉ khối <code>56 ÷ 16 = 3.5</code> (khớp 100%).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Dừng sớm ở công thức thực nghiệm CH₂ hoặc nhập nhầm giá trị n = 4</div><p>Nếu dừng ở <code>CH₂</code> (<code>1 + 2 = 3</code>) hoặc nhập nhầm chỉ số <code>n = 4</code> (số nguyên tử cacbon) thay vì <b>tổng số nguyên tử cả C và H</b> (<code>4 + 8 = 12</code>) thì rất đáng tiếc! Hãy đọc thật kỹ câu hỏi cuối của đề.</p>`
      },

      exam3: {
        title: 'Đốt Cháy Hỗn Hợp Khí Nhiên Liệu CH₄ – C₃H₈ & Đẳng Thức Chênh Lệch Mol Ankan',
        exam: 'ANCQ Junior & UK Chemistry Challenge Intro',
        twistSummary: 'Ứng dụng hằng đẳng thức đốt cháy ankan n(H₂O) − n(CO₂) = n(ankan) kết hợp bảo toàn nguyên tố O để tìm nhanh n(O₂).',
        answerUnit: 'mol',
        answerTolerance: { value: 0.9, relTol: 0.005, absTol: 0.005 },
        answerPlaceholder: 'Nhập số mol khí O₂ cần đốt cháy hết G (mol)...',
        acceptedAnswers: ['0.9', '0.90', '9/10'],
        statementHtml: `
          <p>Một mẫu khí nhiên liệu sạch <code>G</code> có tổng số mol <code>0.30 mol</code> gồm hai hiđrocacbon no mạch hở là metan (<code>CH₄</code>) và propan (<code>C₃H₈</code>). Đốt cháy hoàn toàn <code>0.30 mol</code> hỗn hợp <code>G</code> bằng một lượng khí oxi (<code>O₂</code>) vừa đủ, sau phản ứng thu được <code>22.0 g</code> khí <code>CO₂</code> và hơi nước <code>H₂O</code>. Cho nguyên tử khối: <code>H = 1, C = 12, O = 16</code>.</p>
          <p>Tính số mol khí <code>O₂</code> (theo đơn vị <code>mol</code>) đã tham gia phản ứng đốt cháy trên.</p>
        `,
        hints: [
          'Từ <code>22.0 g CO₂</code>, bạn tính được ngay tổng số mol <code>CO₂</code> sinh ra là <code>22.0 ÷ 44 = 0.50 mol</code>.',
          'Bạn có thể lập hệ hai phương trình tìm số mol <code>CH₄</code> và <code>C₃H₈</code>; <b>hoặc</b> nhận xét cả hai khí đều có dạng <code>C<sub>n</sub>H<sub>2n+2</sub></code> nên luôn thỏa mãn <code>n(H₂O) − n(CO₂) = n<sub>hỗn hợp</sub></code>!',
          'Sau khi có cả <code>n(CO₂)</code> và <code>n(H₂O)</code>, dùng Bảo toàn Nguyên tố Oxi: <code>n(O₂) = n(CO₂) + 0.5 × n(H₂O)</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Khi đốt cháy bất kỳ ankan nào <code>C<sub>n</sub>H<sub>2n+2</sub></code>, cứ <code>1 mol</code> chất cháy tạo ra <code>n mol CO₂</code> và <code>(n + 1) mol H₂O</code>. Hiệu số <code>(n + 1) − n = 1</code> không hề phụ thuộc vào <code>n</code>! Nhờ đó ta tìm được ngay <code>n(H₂O)</code> mà không cần giải hệ phương trình!</p>
          <ol>
            <li><b>Đẳng thức ankan:</b> <code>n(H₂O) = n(CO₂) + n(G) = 0.50 + 0.30 = 0.80 mol</code>.</li>
            <li><b>Bảo toàn nguyên tố O:</b> <code>n(O₂) = 0.50 + 0.80 ÷ 2 = 0.90 mol</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính số mol CO₂ thu được):</b></p>
          <div class="math-block">n(CO₂) = ${H.frac('22.0', '44')} = 0.50 mol</div>
          <p><b>Bước 2 (Áp dụng hằng đẳng thức chênh lệch mol sản phẩm cháy cho ankan):</b> Cả <code>CH₄</code> và <code>C₃H₈</code> đều thuộc dãy <code>C<sub>n</sub>H<sub>2n+2</sub></code> nên với mọi tỉ lệ trộn luôn có <code>n(H₂O) − n(CO₂) = n(G)</code>:</p>
          <div class="math-block">n(H₂O) = n(CO₂) + n(G) = 0.50 + 0.30 = 0.80 mol</div>
          <p><b>Bước 3 (Bảo toàn nguyên tố O tìm số mol O₂):</b></p>
          <div class="math-block">2 × n(O₂) = 2 × n(CO₂) + 1 × n(H₂O) ⟹ n(O₂) = 0.50 + ${H.frac('0.80', '2')} = 0.90 mol</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Giải trực tiếp số mol từng khí để kiểm chứng):</b> Gọi <code>x = n(CH₄)</code>, <code>y = n(C₃H₈)</code>. Giải hệ <code>x + y = 0.30</code> và <code>x + 3y = 0.50</code> được <code>x = 0.20 mol CH₄</code> và <code>y = 0.10 mol C₃H₈</code>. Viết hai phương trình cháy: <code>CH₄ + 2O₂</code> (<code>0.40 mol O₂</code>) và <code>C₃H₈ + 5O₂</code> (<code>0.50 mol O₂</code>) ⇒ Tổng <code>n(O₂) = 0.40 + 0.50 = 0.90 mol</code>!</p>
        `,
        finalAnswerHtml: 'Số mol khí <code>O₂</code> đã phản ứng vừa đủ là <code>0.9 mol</code> (<code>0.90 mol</code>).',
        answerCalcHtml: '<code>n(CO₂) = 0.50 mol; n(H₂O) = 0.50 + 0.30 = 0.80 mol ⟹ n(O₂) = 0.50 + 0.40 = 0.90 mol</code>.',
        answerVerifyHtml: 'Kiểm chứng từng chất: <code>0.20 mol CH₄ × 2 + 0.10 mol C₃H₈ × 5 = 0.40 + 0.50 = 0.90 mol O₂</code> (khớp 100%).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm dấu thành n(CO₂) − n(H₂O) hoặc quên chia 2 cho số nguyên tử O trong O₂</div><p>Với ankan <code>C<sub>n</sub>H<sub>2n+2</sub></code>, số mol <code>H₂O</code> luôn <b>lớn hơn</b> số mol <code>CO₂</code> (<code>n + 1 &gt; n</code>). Nếu trừ ngược <code>n(H₂O) = 0.50 − 0.30 = 0.20</code> sẽ sai hoàn toàn!</p>`
      },

      exam4: {
        title: 'Phân Tích Đốt Cháy Hợp Chất Hữu Cơ Chứa Oxi (C, H, O) & Cân Bằng Tối Giản',
        exam: 'Cambridge / RSC Organic Analysis & IJSO',
        twistSummary: 'Kiểm tra sự có mặt của nguyên tố oxi ẩn bên trong mẫu chất hữu cơ qua hiệu số m(O) = m(Z) − m(C) − m(H).',
        answerUnit: '',
        answerPlaceholder: 'Nhập tổng các hệ số cân bằng tối giản (a + b + c + d)...',
        acceptedAnswers: ['14'],
        statementHtml: `
          <p>Đốt cháy hoàn toàn <code>4.40 g</code> một hợp chất hữu cơ tinh khiết <code>Z</code> (tạo hương thơm trái cây chín, chứa các nguyên tố <code>C, H, O</code>) bằng khí <code>O₂</code> vừa đủ, dẫn toàn bộ sản phẩm qua hệ phân tích thu được <code>8.80 g</code> <code>CO₂</code> và <code>3.60 g</code> <code>H₂O</code>. Kết quả đo tỉ khối hơi cho biết phân tử khối của <code>Z</code> bằng <code>88 g/mol</code>. Viết phương trình hóa học đốt cháy hoàn toàn <code>Z</code> với các hệ số nguyên dương tối giản:</p>
          <div class="math-block">a Z + b O₂ ${H.rxn('t°')} c CO₂ + d H₂O</div>
          <p>Cho nguyên tử khối: <code>H = 1, C = 12, O = 16</code>.</p>
          <p>Tính tổng các hệ số cân bằng nguyên dương tối giản <code>a + b + c + d</code> của phương trình đốt cháy trên.</p>
        `,
        hints: [
          'Tính khối lượng <code>m(C)</code> từ <code>8.80 g CO₂</code> và khối lượng <code>m(H)</code> từ <code>3.60 g H₂O</code>. Cộng <code>m(C) + m(H)</code> lại rồi so sánh với <code>4.40 g</code> mẫu <code>Z</code> để tìm khối lượng oxi nằm sẵn trong <code>Z</code>!',
          'Lập tỉ lệ số mol <code>n(C) : n(H) : n(O)</code> và kết hợp với phân tử khối <code>M(Z) = 88 g/mol</code> để tìm công thức phân tử chính xác của <code>Z</code>.',
          'Khi cân bằng phương trình cháy của <code>Z</code>, nhớ trừ đi số nguyên tử oxi đã có sẵn trong phân tử <code>Z</code> trước khi chia 2 để tìm hệ số <code>b</code> của <code>O₂</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Đây là bài toán tổng hợp kinh điển của phân tích hữu cơ: oxi trong sản phẩm cháy đến từ <b>hai nguồn</b> (khí <code>O₂</code> bên ngoài <i>và</i> nguyên tử <code>O</code> có sẵn trong <code>Z</code>), nên không thể tính trực tiếp <code>n(O trong Z)</code> từ sản phẩm cháy mà phải lấy <code>m(Z) − m(C) − m(H)</code>!</p>
          <ol>
            <li><b>Tìm công thức phân tử:</b> <code>n(C) = 0.20, n(H) = 0.40, m(O) = 4.40 − 2.40 − 0.40 = 1.60 g ⟹ n(O) = 0.10 mol</code>; kết hợp <code>M = 88 ⟹ C₄H₈O₂</code>.</li>
            <li><b>Đối chiếu nhanh theo tỉ lệ mol thực nghiệm:</b> <code>n(Z) = 0.05 mol</code>, <code>n(O₂) = (8.80 + 3.60 − 4.40) ÷ 32 = 0.25 mol</code> ⇒ Tỉ lệ <code>0.05 : 0.25 : 0.20 : 0.20 = 1 : 5 : 4 : 4</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tìm số mol C, H và O có trong 4.40 g hợp chất Z):</b></p>
          <div class="math-block">n(C) = ${H.frac('8.80', '44')} = 0.20 mol &nbsp;(2.40 g) &nbsp;&nbsp;;&nbsp;&nbsp; n(H) = 2 × ${H.frac('3.60', '18')} = 0.40 mol &nbsp;(0.40 g)</div>
          <p>Khối lượng nguyên tố oxi có sẵn trong <code>4.40 g</code> <code>Z</code> là:</p>
          <div class="math-block">m(O<sub>trong Z</sub>) = 4.40 − (2.40 + 0.40) = 1.60 g ⟹ n(O<sub>trong Z</sub>) = ${H.frac('1.60', '16')} = 0.10 mol</div>
          <p><b>Bước 2 (Xác định công thức phân tử từ M = 88 g/mol):</b> Tỉ lệ <code>C : H : O = 0.20 : 0.40 : 0.10 = 2 : 4 : 1</code> ⇒ Công thức thực nghiệm <code>(C₂H₄O)<sub>n</sub></code>. Do <code>44n = 88 ⟹ n = 2</code> nên công thức phân tử của <code>Z</code> là <code>C₄H₈O₂</code>.</p>
          <p><b>Bước 3 (Cân bằng phương trình đốt cháy với hệ số nguyên tối giản):</b> Vế phải có <code>4 × 2 + 4 × 1 = 12</code> nguyên tử <code>O</code>; bản thân <code>C₄H₈O₂</code> đã có <code>2</code> nguyên tử <code>O</code> nên cần <code>(12 − 2) ÷ 2 = 5</code> phân tử <code>O₂</code>:</p>
          <div class="math-block">1 C₄H₈O₂ + 5 O₂ ${H.rxn('t°')} 4 CO₂ + 4 H₂O</div>
          <p>Bộ hệ số nguyên dương tối giản là <code>(a, b, c, d) = (1, 5, 4, 4)</code> ⇒ Tổng <code>a + b + c + d = 1 + 5 + 4 + 4 = 14</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Lập tỉ lệ số mol thực nghiệm của cả 4 chất không cần đi qua công thức thực nghiệm):</b> Ta có <code>n(Z) = 4.40 ÷ 88 = 0.05 mol</code>. Bảo toàn khối lượng tìm lượng <code>O₂</code> đã đốt: <code>m(O₂) = 8.80 + 3.60 − 4.40 = 8.00 g ⟹ n(O₂) = 8.00 ÷ 32 = 0.25 mol</code>. Lập tỉ lệ mol 4 chất trong phản ứng: <code>n(Z) : n(O₂) : n(CO₂) : n(H₂O) = 0.05 : 0.25 : 0.20 : 0.20 = 1 : 5 : 4 : 4</code> (đã tối giản vì <code>a = 1</code>) ⇒ Tổng hệ số = <code>1 + 5 + 4 + 4 = 14</code>!</p>
        `,
        finalAnswerHtml: 'Tổng các hệ số nguyên dương tối giản của phương trình đốt cháy <code>C₄H₈O₂</code> là <code>14</code>.',
        answerCalcHtml: '<code>C₄H₈O₂ + 5O₂ ⟶ 4CO₂ + 4H₂O ⟹ 1 + 5 + 4 + 4 = 14</code>.',
        answerVerifyHtml: 'Kiểm tra nguyên tử hai vế: C (<code>4 = 4</code>), H (<code>8 = 8</code>), O (<code>2 + 10 = 8 + 4 = 12</code>); ước chung lớn nhất <code>ƯCLN(1, 5, 4, 4) = 1</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên trừ 2 nguyên tử O có sẵn trong C₄H₈O₂ khi cân bằng hệ số O₂</div><p>Rất nhiều học sinh nhẩm vế phải có <code>12</code> nguyên tử O liền viết luôn hệ số <code>6 O₂</code> (quên mất <code>C₄H₈O₂</code> đã đóng góp <code>2</code> nguyên tử O ở vế trái!), dẫn tới tổng sai là <code>15</code> thay vì <code>14</code>!</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 106: CHIẾT, CHƯNG CẤT, KẾT TINH & HỆ SỐ Rf SẮC KÝ GIẤY
       ====================================================================== */
    {
      id: 106,
      grade: 1,
      domain: 'lab',
      curriculumRank: 6,
      traditions: ['asia', 'uk_eu'],
      topic: 'Dạng 6: Chiết, Chưng Cất, Kết Tinh & Hệ Số Rf Sắc Ký Giấy',
      shortTitle: 'Chiết, Chưng Cất, Kết Tinh & Hệ Số Rf Sắc Ký Giấy',
      title: 'Đo Hệ Số Lưu Giữ Rf Trong Sắc Ký Giấy Tách Sắc Tố Diệp Lục',
      exam: 'ANCQ Hoàng Gia Úc Junior & RSC Practical Chemistry',
      stars: 2,
      vizId: 'chem_106_separ',
      vizTitle: 'Bình Triển Khai Sắc Ký Giấy, Hệ Số Lưu Giữ Rf & Phễu Chiết Tách Pha',
      vizGuideHtml: 'Kéo thanh trượt thời gian chạy dung môi trên bản sắc ký giấy để quan sát các vết sắc tố tách rời theo hệ số Rf bất biến.',
      answerUnit: '',
      answerTolerance: { value: 0.45, relTol: 0.005, absTol: 0.005 },
      answerPlaceholder: 'Nhập giá trị hệ số Rf (số thập phân)...',
      acceptedAnswers: ['0.45', '9/20'],
      statementHtml: `
        <p>Để tách các sắc tố quang hợp chiết từ lá rau bina bằng kỹ thuật sắc ký giấy, học sinh dùng bút chì kẻ một vạch xuất phát nằm ngang cách mép dưới cùng của tờ giấy sắc ký <code>1.5 cm</code> rồi chấm giọt dịch chiết lên vạch đó. Sau khi đặt giấy vào bình triển khai dung môi và lấy ra trước khi dung môi chạm mép trên, học sinh đo từ <b>mép dưới cùng của tờ giấy</b> thấy: vạch tiền tuyến dung môi (<code>solvent front</code>) nằm ở độ cao <code>9.5 cm</code>, còn tâm vết màu xanh lục của <i>diệp lục a</i> nằm ở độ cao <code>5.1 cm</code>.</p>
        <p>Tính hệ số lưu giữ <code>R<sub>f</sub></code> của vết <i>diệp lục a</i> trong hệ dung môi trên (nhập dưới dạng số thập phân).</p>
      `,
      hints: [
        'Định nghĩa chuẩn của hệ số lưu giữ <code>R<sub>f</sub></code> là tỉ số giữa quãng đường chất tan thực sự di chuyển được chia cho quãng đường tiền tuyến dung môi di chuyển được — cả hai đều phải <b>tính từ vạch xuất phát bút chì</b>!',
        'Đề bài cho các tọa độ đo từ <b>mép dưới cùng của tờ giấy</b>, trong khi vạch xuất phát nằm cao hơn mép dưới <code>1.5 cm</code>. Hãy trừ đi <code>1.5 cm</code> cho cả hai độ cao!',
        'Tính tỉ số <code>d<sub>chất</sub> ÷ d<sub>dung môi</sub></code> và kiểm tra xem <code>0 &lt; R<sub>f</sub> &lt; 1</code> đã hợp lý chưa.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Sắc ký tách được các chất nhờ sự cạnh tranh giữa lực giữ của pha tĩnh (xenlulozơ ẩm của giấy) và lực kéo của pha động (dung môi đi lên do mao dẫn). Gốc tọa độ vật lý của cuộc đua luôn là <b>vạch xuất phát</b> nơi vết mẫu được chấm ban đầu, không phải mép giấy!</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> Quy đổi tọa độ về gốc vạch bút chì (<code>y₀ = 1.5 cm</code>): <code>d<sub>chất</sub> = 5.1 − 1.5 = 3.6 cm</code> và <code>d<sub>dm</sub> = 9.5 − 1.5 = 8.0 cm</code>.</li>
          <li><b>Bước mở khóa 2:</b> Lấy thương số không thứ nguyên <code>R<sub>f</sub> = 3.6 ÷ 8.0 = 0.45</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy chiếu vạch xuất phát ★',
          title: 'Trừ độ cao gốc xuất phát 1.5 cm cho cả vết chất và tiền tuyến dung môi',
          bodyHtml: `
            <p><b>Bước 1 (Tính quãng đường di chuyển thực tế tính từ vạch bút chì):</b></p>
            <div class="math-block">d<sub>chất</sub> = 5.1 − 1.5 = 3.6 cm &nbsp;&nbsp;;&nbsp;&nbsp; d<sub>dung môi</sub> = 9.5 − 1.5 = 8.0 cm</div>
            <p><b>Bước 2 (Tính hệ số lưu giữ R<sub>f</sub>):</b></p>
            <div class="math-block">R<sub>f</sub> = ${H.frac('d<sub>chất</sub>', 'd<sub>dung môi</sub>')} = ${H.frac('3.6 cm', '8.0 cm')} = 0.45</div>
            <p>(Hệ số <code>R<sub>f</sub></code> là đại lượng không có đơn vị và luôn nằm trong đoạn <code>[0, 1]</code>).</p>
          `
        },
        {
          tab: 'Cách 2: Tỉ lệ nội suy tọa độ',
          title: 'Xem vị trí vết sắc tố như phép chia đoạn thẳng từ gốc xuất phát đến tiền tuyến',
          bodyHtml: `
            <p><b>Bước 1 (Công thức tọa độ tổng quát trên thước đo bất kỳ):</b> Gọi <code>y₀ = 1.5</code>, <code>y<sub>vết</sub> = 5.1</code>, <code>y<sub>dm</sub> = 9.5</code>. Hệ số <code>R<sub>f</sub></code> bất biến với vị trí đặt vạch số 0 của thước kẻ nhờ công thức hiệu tọa độ:</p>
            <div class="math-block">R<sub>f</sub> = ${H.frac('y<sub>vết</sub> − y₀', 'y<sub>dm</sub> − y₀')} = ${H.frac('5.1 − 1.5', '9.5 − 1.5')} = ${H.frac('3.6', '8.0')} = 0.45</div>
          `
        }
      ],
      finalAnswerHtml: 'Hệ số lưu giữ của vết <i>diệp lục a</i> là <code>R<sub>f</sub> = 0.45</code>.',
      answerCalcHtml: '<code>R<sub>f</sub> = (5.1 − 1.5) ÷ (9.5 − 1.5) = 3.6 ÷ 8.0 = 0.45</code>.',
      answerVerifyHtml: 'Kiểm tra ngược: từ vạch xuất phát <code>1.5 cm</code> đi lên thêm <code>0.45 × 8.0 = 3.6 cm</code> sẽ tới đúng độ cao <code>1.5 + 3.6 = 5.1 cm</code> so với mép dưới giấy.',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>(1) <b>Bẫy đo từ mép giấy:</b> Lấy thẳng <code>5.1 ÷ 9.5 ≈ 0.54</code> mà quên trừ đi <code>1.5 cm</code> khoảng cách từ mép giấy tới vạch xuất phát!<br>(2) <b>Hai quy tắc sống còn trong phòng lab sắc ký:</b> Vạch xuất phát phải kẻ bằng <b>bút chì than</b> (nếu kẻ bằng bút mực, mực sẽ bị dung môi hòa tan chạy loang khắp giấy!) và mực dung môi trong cốc phải <b>thấp hơn vạch xuất phát</b>.</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong cùng một loại giấy sắc ký, cùng hệ dung môi và cùng nhiệt độ, hệ số <code>R<sub>f</sub></code> là "dấu vân tay" đặc trưng của từng chất dù bạn cho dung môi chạy ngắn <code>6 cm</code> hay chạy dài <code>12 cm</code>!</p>`,

      exam2: {
        title: 'Độ Phân Giải Hai Vết Hoạt Chất Trên Bản Sắc Ký Khổ Lớn',
        exam: 'UK RSC Olympiad Practical & Vanda Science',
        twistSummary: 'Từ hai hệ số Rf đã biết và quãng đường dung môi chạy, suy ra khoảng cách tách rời Δd giữa hai tâm vết trên bản sắc ký.',
        answerUnit: 'cm',
        answerTolerance: { value: 4.8, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập khoảng cách giữa tâm vết A và tâm vết B (cm)...',
        acceptedAnswers: ['4.8', '4.80', '24/5'],
        statementHtml: `
          <p>Một hỗn hợp dược liệu <code>M</code> chứa hai hoạt chất <code>A</code> và <code>B</code> được chấm lên vạch xuất phát của bản sắc ký lớp mỏng. Trong hệ dung môi etyl axetat – hexan chuẩn, hoạt chất <code>A</code> (phân cực hơn, bám chặt pha tĩnh hơn) có hệ số lưu giữ <code>R<sub>f</sub>(A) = 0.35</code>, còn hoạt chất <code>B</code> (ít phân cực hơn) có hệ số lưu giữ <code>R<sub>f</sub>(B) = 0.75</code>. Người ta triển khai sắc ký cho tới khi tiền tuyến dung môi đi được quãng đường đúng <code>12.0 cm</code> tính từ vạch xuất phát.</p>
          <p>Tính khoảng cách giữa tâm vết <code>A</code> và tâm vết <code>B</code> (theo đơn vị <code>cm</code>) dọc theo hướng chạy dung môi sau khi kết thúc thí nghiệm.</p>
        `,
        hints: [
          'Quãng đường dung môi đi được <code>d<sub>dm</sub> = 12.0 cm</code> ở đây đã được đo trực tiếp từ vạch xuất phát.',
          'Dùng công thức <code>d<sub>chất</sub> = R<sub>f</sub> × d<sub>dm</sub></code> để tính vị trí của tâm vết <code>A</code> và tâm vết <code>B</code> so với vạch xuất phát.',
          'Khoảng cách tách rời giữa hai vết cùng xuất phát trên một đường chạy thẳng chính là hiệu <code>d<sub>B</sub> − d<sub>A</sub></code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Bản sắc ký càng dài (<code>d<sub>dm</sub></code> càng lớn) thì hai chất có <code>R<sub>f</sub></code> khác nhau càng tách xa nhau theo quy luật tỉ lệ thuận: <code>Δd = |R<sub>f</sub>(B) − R<sub>f</sub>(A)| × d<sub>dm</sub></code>.</p>
          <ol>
            <li><b>Độ chênh lệch hệ số lưu giữ:</b> <code>ΔR<sub>f</sub> = 0.75 − 0.35 = 0.40</code>.</li>
            <li><b>Nhân với quãng đường dung môi:</b> <code>Δd = 0.40 × 12.0 = 4.8 cm</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính vị trí từng vết tính từ vạch xuất phát):</b></p>
          <div class="math-block">d<sub>A</sub> = R<sub>f</sub>(A) × d<sub>dm</sub> = 0.35 × 12.0 = 4.2 cm</div>
          <div class="math-block">d<sub>B</sub> = R<sub>f</sub>(B) × d<sub>dm</sub> = 0.75 × 12.0 = 9.0 cm</div>
          <p><b>Bước 2 (Tính khoảng cách giữa hai tâm vết trên đường chạy sắc ký):</b></p>
          <div class="math-block">Δd = d<sub>B</sub> − d<sub>A</sub> = 9.0 − 4.2 = 4.8 cm</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính gộp qua hiệu hệ số ΔR<sub>f</sub>):</b> <code>Δd = (R<sub>f</sub>(B) − R<sub>f</sub>(A)) × d<sub>dm</sub> = (0.75 − 0.35) × 12.0 = 0.40 × 12.0 = 4.8 cm</code>.</p>
        `,
        finalAnswerHtml: 'Khoảng cách giữa tâm vết <code>A</code> và tâm vết <code>B</code> là <code>4.8 cm</code>.',
        answerCalcHtml: '<code>(0.75 − 0.35) × 12.0 = 0.40 × 12.0 = 4.8 cm</code>.',
        answerVerifyHtml: 'Kiểm tra tỉ số ngược: <code>4.2 ÷ 12.0 = 0.35</code>; <code>9.0 ÷ 12.0 = 0.75</code>; hiệu số <code>9.0 − 4.2 = 4.8 cm</code> (khớp 100%).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm lẫn độ phân cực giữa pha tĩnh và pha động</div><p>Trên giấy sắc ký hoặc bản mỏng silica gel (pha tĩnh rất phân cực do giàu nhóm <code>−OH</code>), chất <b>càng phân cực</b> với pha tĩnh sẽ bị giữ lại càng mạnh nên có <code>R<sub>f</sub></code> <b>nhỏ hơn</b> (vết <code>A</code> nằm thấp ở <code>4.2 cm</code>, vết <code>B</code> ít phân cực đi cao tới <code>9.0 cm</code>).</p>`
      },

      exam3: {
        title: 'Chiết Lỏng – Lỏng Nhiều Lần Trong Phễu Chiết & Hệ Số Phân Bố KD',
        exam: 'IJSO Practical & Hóa Phân Tích Thực Nghiệm Âu – Mỹ',
        twistSummary: 'Chứng minh định lượng vì sao chia nhỏ dung môi để chiết 2 lần liên tiếp (2 × 50 mL) hiệu quả vượt trội so với chiết 1 lần (1 × 100 mL).',
        answerUnit: 'g',
        answerTolerance: { value: 0.024, relTol: 0.005, absTol: 0.0005 },
        answerPlaceholder: 'Nhập khối lượng I₂ còn sót lại trong lớp nước (g)...',
        acceptedAnswers: ['0.024', '3/125'],
        statementHtml: `
          <p>Để tách iot (<code>I₂</code>) hòa tan trong <code>100 mL</code> nước (ban đầu chứa <code>0.60 g</code> <code>I₂</code>), học sinh dùng phễu chiết và một dung môi hữu cơ không tan trong nước có hệ số phân bố nồng độ <code>K<sub>D</sub> = C<sub>hữu cơ</sub> ÷ C<sub>nước</sub> = 8.0</code> ở nhiệt độ phòng (nghĩa là sau mỗi lần lắc đạt cân bằng, nồng độ <code>I₂</code> tính theo <code>g/mL</code> trong lớp hữu cơ luôn gấp <code>8.0</code> lần nồng độ <code>I₂</code> còn lại trong lớp nước). Học sinh chia <code>100 mL</code> dung môi hữu cơ sạch thành <b>2 lần chiết liên tiếp</b>, mỗi lần dùng <code>50 mL</code> dung môi mới.</p>
          <p>Tính khối lượng <code>I₂</code> (theo đơn vị <code>g</code>) còn sót lại trong <code>100 mL</code> lớp nước sau khi hoàn tất cả 2 lần chiết.</p>
        `,
        hints: [
          'Xét Lần chiết 1 (<code>100 mL</code> nước + <code>50 mL</code> dung môi hữu cơ): gọi <code>m₁</code> là khối lượng <code>I₂</code> còn lại trong nước thì khối lượng <code>I₂</code> đã sang lớp hữu cơ là <code>0.60 − m₁</code>.',
          'Thay nồng độ <code>C<sub>hữu cơ</sub> = (0.60 − m₁) ÷ 50</code> và <code>C<sub>nước</sub> = m₁ ÷ 100</code> vào biểu thức <code>K<sub>D</sub> = 8.0</code> để tìm tỉ lệ <code>m₁ ÷ 0.60</code>.',
          'Lần chiết 2 lặp lại y hệt với cùng thể tích <code>100 mL</code> nước và <code>50 mL</code> dung môi mới nên tỉ lệ phần sót lại ở lần 2 cũng bằng đúng tỉ lệ phần sót lại ở lần 1!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Đây là nguyên lý vàng của mọi phòng thí nghiệm Hóa Hữu cơ &amp; Phân tích: "Chiết nhiều lần với thể tích nhỏ tốt hơn hẳn chiết một lần với thể tích lớn"! Với thể tích nước <code>V<sub>aq</sub></code> và mỗi lần chiết dùng <code>V<sub>hc</sub></code>, phần chất tan còn sót lại sau mỗi lần chiết là hằng số <code>q = V<sub>aq</sub> ÷ (V<sub>aq</sub> + K<sub>D</sub> × V<sub>hc</sub>)</code>.</p>
          <ol>
            <li><b>Tính tỉ số sót lại sau 1 lần chiết:</b> <code>q = 100 ÷ (100 + 8.0 × 50) = 100 ÷ 500 = 0.20</code> (chỉ còn <code>20%</code> ở lại nước!).</li>
            <li><b>Sau 2 lần chiết liên tiếp:</b> <code>m₂ = m₀ × q² = 0.60 × (0.20)² = 0.024 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập cân bằng phân bố cho Lần chiết thứ nhất):</b> Gọi <code>m₁</code> (<code>g</code>) là lượng <code>I₂</code> còn trong <code>100 mL</code> nước sau lần chiết 1; lượng <code>I₂</code> vào <code>50 mL</code> pha hữu cơ là <code>0.60 − m₁</code>. Theo định nghĩa hệ số phân bố <code>K<sub>D</sub> = 8.0</code>:</p>
          <div class="math-block">K<sub>D</sub> = ${H.frac('(0.60 − m₁) ÷ 50', 'm₁ ÷ 100')} = 8.0 ⟹ ${H.frac('2 × (0.60 − m₁)', 'm₁')} = 8.0 ⟹ 1.20 − 2m₁ = 8m₁ ⟹ m₁ = 0.12 g</div>
          <p>(Như vậy mỗi lần chiết bằng <code>50 mL</code> dung môi làm lượng <code>I₂</code> trong nước giảm còn đúng <code>q = 0.12 ÷ 0.60 = 1/5 = 0.20</code> lần trước đó).</p>
          <p><b>Bước 2 (Tính lượng I₂ còn sót lại sau Lần chiết thứ hai):</b> Tháo lớp nước chứa <code>0.12 g I₂</code> chiết tiếp lần 2 với <code>50 mL</code> dung môi mới, tỉ lệ giảm lặp lại y hệt:</p>
          <div class="math-block">m₂ = m₁ × 0.20 = 0.12 × 0.20 = 0.024 g</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Áp dụng công thức chiết lặp n bậc Nernst):</b> Sau <code>n = 2</code> lần chiết độc lập với <code>V<sub>aq</sub> = 100 mL</code>, <code>V<sub>hc</sub> = 50 mL</code>, khối lượng còn lại trong nước là:</p>
          <div class="math-block">m<sub>n</sub> = m₀ × (${H.frac('V<sub>aq</sub>', 'V<sub>aq</sub> + K<sub>D</sub> × V<sub>hc</sub>')})<sup>n</sup> = 0.60 × (${H.frac('100', '100 + 8 × 50')})² = 0.60 × (0.20)² = 0.024 g</div>
          <p>(So sánh: nếu đổ gộp cả <code>100 mL</code> dung môi chiết 1 lần duy nhất thì còn sót tới <code>0.60 × 100 ÷ 900 ≈ 0.067 g</code> — thất thoát nhiều gấp gần 3 lần!).</p>
        `,
        finalAnswerHtml: 'Khối lượng <code>I₂</code> còn sót lại trong <code>100 mL</code> lớp nước sau 2 lần chiết là <code>0.024 g</code> (đã chiết tách được <code>96%</code> lượng iot).',
        answerCalcHtml: '<code>q = 100 ÷ (100 + 8 × 50) = 0.20 ⟹ m₂ = 0.60 × 0.20² = 0.024 g</code>.',
        answerVerifyHtml: 'Kiểm tra cân bằng lần 2: nước còn <code>0.024 g</code> (<code>0.00024 g/mL</code>), dung môi nhận <code>0.12 − 0.024 = 0.096 g</code> (<code>0.096 ÷ 50 = 0.00192 g/mL</code>); tỉ số <code>0.00192 ÷ 0.00024 = 8.0 = K<sub>D</sub></code>!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên quy đổi thể tích (lấy tỉ số khối lượng thay vì tỉ số nồng độ)</div><p>Hệ số phân bố <code>K<sub>D</sub> = 8.0</code> là tỉ số <b>nồng độ</b> chứ không phải tỉ số khối lượng! Vì thể tích dung môi hữu cơ mỗi lần chỉ bằng một nửa thể tích nước (<code>50 mL</code> so với <code>100 mL</code>) nên tỉ số khối lượng <code>m<sub>hc</sub> ÷ m<sub>nước</sub></code> mỗi lần là <code>8.0 × (50 ÷ 100) = 4.0</code> (tức chia <code>4 : 1</code>), không phải <code>8 : 1</code>!</p>`
      },

      exam4: {
        title: 'Chưng Cất Phân Đoạn Hỗn Hợp Etanol – Nước – Glixerol & Cân Bằng Vật Chất',
        exam: 'UK RSC / Cambridge Challenge Intro & ANCQ',
        twistSummary: 'Phân biệt chất dễ bay hơi (đi sang bình hứng phân đoạn đẳng phí) và chất sôi rất cao (nằm lại toàn bộ trong bình cầu chưng cất).',
        answerUnit: '%',
        answerTolerance: { value: 6, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập % khối lượng glixerol trong mẫu rượu thô ban đầu...',
        acceptedAnswers: ['6', '6.0'],
        statementHtml: `
          <p>Một mẫu dung dịch rượu thô nặng <code>250 g</code> gồm ba chất lỏng tan lẫn vào nhau nhưng có nhiệt độ sôi chênh lệch lớn: etanol (nhiệt độ sôi <code>78.3 °C</code>), nước (nhiệt độ sôi <code>100.0 °C</code>) và glixerol (nhiệt độ sôi <code>290.0 °C</code>). Đem chưng cất phân đoạn mẫu này và khống chế nhiệt kế ở đỉnh cột cất không vượt quá <code>80 °C</code>, người ta hứng được <code>100 g</code> dịch cất (chứa <code>95.0%</code> etanol và <code>5.0%</code> nước theo khối lượng; không có glixerol bay sang). Phân tích phần chất lỏng còn lại trong bình cầu đun thấy vẫn còn sót <code>5.0 g</code> etanol và chứa <code>130.0 g</code> nước (không có thất thoát hơi ra ngoài hệ).</p>
          <p>Tính phần trăm khối lượng (theo đơn vị <code>%</code>) của glixerol có trong <code>250 g</code> mẫu rượu thô ban đầu.</p>
        `,
        hints: [
          'Tổng khối lượng mẫu ban đầu là <code>250 g</code>, sau khi tách <code>100 g</code> dịch cất sang bình hứng thì tổng khối lượng chất lỏng còn nằm lại trong bình cầu đun là bao nhiêu gam?',
          'Vì glixerol có nhiệt độ sôi rất cao (<code>290 °C</code>) nên toàn bộ glixerol ban đầu nằm nguyên trong phần chất lỏng còn lại ở bình cầu đun!',
          'Trừ đi phần etanol còn sót (<code>5.0 g</code>) và nước còn lại (<code>130.0 g</code>) trong bình cầu để tìm khối lượng glixerol, sau đó chia cho <code>250 g</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Chưng cất phân đoạn tách các chất lỏng dựa trên sự khác biệt nhiệt độ sôi (độ bay hơi). Ở <code>78–80 °C</code>, etanol và nước tạo hỗn hợp đẳng phí (<code>~95%</code> etanol) bay sang ống sinh hàn, còn toàn bộ chất khó bay hơi như glixerol (<code>290 °C</code>) được giữ lại 100% ở đáy bình cầu đun.</p>
          <ol>
            <li><b>Bảo toàn khối lượng ở bình cầu đun:</b> <code>m<sub>còn lại</sub> = 250 − 100 = 150 g</code>.</li>
            <li><b>Tách riêng glixerol trong bã cất:</b> <code>m(glixerol) = 150 − (5.0 + 130.0) = 15.0 g ⟹ %m = 15 ÷ 250 = 6%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính khối lượng hỗn hợp còn lại trong bình cầu đun):</b> Theo Định luật Bảo toàn Khối lượng cho hệ chưng cất kín:</p>
          <div class="math-block">m<sub>bình cầu còn</sub> = m<sub>mẫu đầu</sub> − m<sub>dịch cất</sub> = 250 − 100 = 150 g</div>
          <p><b>Bước 2 (Tìm khối lượng glixerol nằm trong bình cầu):</b> Ở nhiệt độ đỉnh cột <code>≤ 80 °C</code>, glixerol (<code>t<sub>s</sub> = 290 °C</code>) không bay hơi sang bình hứng nên nằm toàn bộ trong <code>150 g</code> này cùng với <code>5.0 g</code> etanol sót và <code>130.0 g</code> nước:</p>
          <div class="math-block">m(glixerol) = 150 − (5.0 + 130.0) = 15.0 g</div>
          <p><b>Bước 3 (Tính phần trăm khối lượng glixerol trong mẫu ban đầu):</b></p>
          <div class="math-block">%m(glixerol) = ${H.frac('15.0', '250')} × 100% = 6%</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kiểm toán tổng từng cấu tử trên toàn hệ 250 g):</b><br>
          • Tổng etanol trong mẫu gốc = <code>100 × 95% (ở dịch cất) + 5.0 (sót ở bình cầu) = 95.0 + 5.0 = 100.0 g</code> (<code>40%</code>).<br>
          • Tổng nước trong mẫu gốc = <code>100 × 5% (ở dịch cất) + 130.0 (ở bình cầu) = 5.0 + 130.0 = 135.0 g</code> (<code>54%</code>).<br>
          • Phần còn lại là glixerol: <code>100% − 40% − 54% = 6%</code> (tức <code>15.0 g</code>)!</p>
        `,
        finalAnswerHtml: 'Phần trăm khối lượng của glixerol trong mẫu rượu thô ban đầu là <code>6%</code>.',
        answerCalcHtml: '<code>m(glixerol) = (250 − 100) − (5.0 + 130.0) = 15.0 g ⟹ 15.0 ÷ 250 × 100% = 6%</code>.',
        answerVerifyHtml: 'Cộng 3 thành phần gốc: <code>100.0 g</code> etanol (<code>40%</code>) + <code>135.0 g</code> nước (<code>54%</code>) + <code>15.0 g</code> glixerol (<code>6%</code>) = <code>250.0 g</code> (<code>100%</code>).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Chia nhầm 15.0 g cho khối lượng cặn trong bình cầu (150 g) thay vì khối lượng mẫu ban đầu (250 g)</div><p>Nếu chia <code>15.0 ÷ 150 = 10%</code> thì đó là nồng độ glixerol trong <i>phần bã sau chưng cất</i>, còn đề hỏi phần trăm trong <i>mẫu rượu thô ban đầu</i> (<code>250 g</code>) nên phải chia cho <code>250</code> ra <code>6%</code>! Ngoài ra bài toán còn minh họa thực tế hóa lý thú vị: chưng cất thường ở áp suất khí quyển không bao giờ tách được cồn <code>100°</code> khỏi nước vì điểm đẳng phí ở <code>78.15 °C</code> (<code>~95.6%</code> etanol).</p>`
      }
    }
  ];

  /* ========================================================================
     BÁCH KHOA CÔNG THỨC & ĐỊNH LUẬT HÓA HỌC CẤP ĐỘ 1 (101..106)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_1 = {
    101: {
      name: 'Cấu Tạo Hạt Cơ Bản Của Nguyên Tử & Định Luật Trung Bình Khối Phổ Đồng Vị',
      formulaHtml: `
        <div class="math-block">Z = p = e &nbsp;&nbsp;;&nbsp;&nbsp; A = p + n &nbsp;&nbsp;;&nbsp;&nbsp; M̄ = ${H.frac('A₁x₁ + A₂x₂ + ··· + Aₖxₖ', 'x₁ + x₂ + ··· + xₖ')}</div>
      `,
      symbolsHtml: `
        <code>Z</code>: số hiệu nguyên tử (điện tích hạt nhân); <code>p, n, e</code>: số hạt proton, neutron, electron trong nguyên tử trung hòa; <code>A</code>: số khối hạt nhân; <code>xᵢ</code>: phần trăm số nguyên tử (hoặc phần mol) của đồng vị thứ <code>i</code> có số khối <code>Aᵢ</code>; <code>M̄</code>: nguyên tử khối trung bình (<code>g/mol</code> hay <code>amu</code>).
      `,
      operationHtml: `
        Số proton <code>p = Z</code> quyết định hoàn toàn bản chất hóa học của nguyên tố, trong khi số neutron <code>n</code> có thể thay đổi tạo ra các <b>đồng vị</b> có cùng tính chất hóa học nhưng khác khối lượng. Vì một mẫu vật chất vĩ mô chứa hàng tỉ tỉ nguyên tử trộn đều theo tỉ lệ tự nhiên không đổi, phép cân hóa học luôn đo được giá trị trung bình có trọng số <code>M̄</code> của tập hợp các đồng vị.
      `,
      applicationsHtml: `
        Giải mã phổ khối lượng (MS) xác định nguồn gốc địa chất của khoáng vật, định tuổi khảo cổ bằng đồng vị cacbon <code>¹⁴C</code>, làm giàu đồng vị nhiên liệu hạt nhân <code>²³⁵U</code>, và đánh dấu đồng vị bền (<code>¹³C</code>, <code>¹⁵N</code>, <code>¹⁸O</code>) truy vết cơ chế phản ứng sinh hóa – y học.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Với nguyên tố gồm 2 đồng vị <code>A₁ &lt; A₂</code>, dùng cân bằng đòn bẩy <code>x₁ : x₂ = (A₂ − M̄) : (M̄ − A₁)</code>.',
        2: '<b>Bài 2:</b> Phân biệt rõ tổng hạt toàn nguyên tử (<code>2p + n</code>) với hiệu hạt xét riêng trong hạt nhân (<code>n − p</code>).',
        3: '<b>Bài 3:</b> Dùng <code>M̄</code> để tính tổng số mol hợp chất, nhưng khi tính khối lượng riêng của một đồng vị phải nhân với số khối <code>Aᵢ</code> của chính đồng vị đó.',
        4: '<b>Bài 4:</b> Khai triển nhị thức xác suất <code>(p + q)² = p² + 2pq + q²</code> cho phân tử hai nguyên tử tạo bởi 2 đồng vị.'
      }
    },

    102: {
      name: 'Định Luật Bảo Toàn Khối Lượng Lomonosov – Lavoisier & Tỉ Khối Hỗn Hợp Khí',
      formulaHtml: `
        <div class="math-block">∑m<sub>chất tham gia</sub> = ∑m<sub>sản phẩm</sub> &nbsp;&nbsp;;&nbsp;&nbsp; M̄<sub>khí</sub> = ${H.frac('m₁ + m₂', 'n₁ + n₂')} = d<sub>X/B</sub> × M<sub>B</sub></div>
      `,
      symbolsHtml: `
        <code>m</code>: khối lượng (<code>g</code>); <code>n = m ÷ M</code>: lượng chất (<code>mol</code>); <code>M̄<sub>khí</sub></code>: khối lượng mol trung bình của hỗn hợp khí (<code>g/mol</code>); <code>d<sub>X/B</sub></code>: tỉ khối không thứ nguyên của khí <code>X</code> đối với khí chuẩn <code>B</code> ở cùng nhiệt độ và áp suất.
      `,
      operationHtml: `
        Trong mọi phản ứng hóa học thông thường, các nguyên tử chỉ tái sắp xếp liên kết chứ không tự sinh ra hay mất đi, do đó tổng số nguyên tử mỗi nguyên tố (Bảo toàn Nguyên tố) và tổng khối lượng toàn hệ (Bảo toàn Khối lượng) là hai bất biến tuyệt đối. Với chất khí lý tưởng (Định luật Avogadro), cùng thể tích ở cùng <code>(T, P)</code> luôn chứa cùng số phân tử nên tỉ số khối lượng bằng đúng tỉ số khối lượng mol trung bình.
      `,
      applicationsHtml: `
        Tính cân bằng vật chất cho lò nung vôi – xi măng công nghiệp, giám sát khí thải lò cao luyện gang (<code>CO / CO₂</code>), thiết kế bình khí lặn sâu (<code>He – O₂</code>) và phát hiện rò rỉ khí độc dựa vào tỉ khối so với không khí (<code>M̄<sub>kk</sub> ≈ 29</code>).
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Khi nung chất rắn trong hệ mở sinh khí: <code>m<sub>khí bay ra</sub> = m<sub>rắn đầu</sub> − m<sub>rắn sau</sub></code>.',
        2: '<b>Bài 2:</b> Kim loại tan trong <code>HCl</code>: bảo toàn nguyên tố H cho <code>n(HCl pư) = 2 × n(H₂)</code> và <code>m<sub>muối</sub> = m<sub>KL</sub> + m(Cl⁻)</code>.',
        3: '<b>Bài 3:</b> Từ tỉ khối với <code>H₂</code> suy ra <code>M̄ = 2 × d<sub>X/H₂</sub></code> rồi dùng sơ đồ đường chéo theo số mol.',
        4: '<b>Bài 4:</b> Hòa tan hỗn hợp oxit kim loại bằng axit <code>HCl</code> không có khí: quy về <code>O<sub>(oxit)</sub> + 2H⁺ ⟶ H₂O</code>.'
      }
    },

    103: {
      name: 'Quy Tắc Đường Chéo Pha Trộn Dung Dịch & Cân Bằng Kết Tinh Theo Độ Tan S(T)',
      formulaHtml: `
        <div class="math-block">${H.frac('m₁', 'm₂')} = ${H.frac('|C₂ − C|', '|C − C₁|')} &nbsp;&nbsp;;&nbsp;&nbsp; S(T) = ${H.frac('m<sub>ct bão hòa</sub>', 'm<sub>H₂O</sub>')} × 100 &nbsp;&nbsp;;&nbsp;&nbsp; C%<sub>bh</sub> = ${H.frac('S', '100 + S')} × 100%</div>
      `,
      symbolsHtml: `
        <code>m₁, m₂</code>: khối lượng hai dung dịch đem trộn (<code>g</code>); <code>C₁, C₂, C</code>: nồng độ phần trăm khối lượng của dung dịch 1, dung dịch 2 và dung dịch sau trộn (<code>%</code>); <code>S(T)</code>: độ tan ở nhiệt độ <code>T</code> (số gam chất tan khan tối đa trong <code>100 g</code> nước).
      `,
      operationHtml: `
        Quy tắc đường chéo là hệ quả đại số trực tiếp của bảo toàn khối lượng chất tan <code>m₁C₁ + m₂C₂ = (m₁ + m₂)C</code>. Khi hạ nhiệt độ dung dịch bão hòa của chất rắn có độ tan tăng theo nhiệt độ, dung dịch rơi vào trạng thái quá bão hòa không bền và tách bớt tinh thể rắn cho tới khi tỉ lệ chất tan còn lại trên lượng nước còn lại quay về đúng mốc cân bằng <code>S(T<sub>thấp</sub>) ÷ 100</code>.
      `,
      applicationsHtml: `
        Pha chế dung dịch truyền tĩnh mạch chuẩn y khoa (<code>NaCl 0.9%</code>, <code>Glucose 5%</code>), tinh chế muối biển, sản xuất đường kính trắng từ mật mía và nuôi đơn tinh thể bán dẫn – dược phẩm độ tinh khiết siêu cao bằng phương pháp hạ nhiệt kết tinh phân đoạn.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Trộn hai dung dịch cùng chất tan: tỉ lệ khối lượng tỉ lệ nghịch với khoảng cách nồng độ tới mốc đích.',
        2: '<b>Bài 2:</b> Thêm chất tan khan tinh khiết vào dung dịch: coi chất tan khan có <code>C% = 100%</code> hoặc bảo toàn khối lượng nước.',
        3: '<b>Bài 3:</b> Kết tinh muối khan không ngậm nước: khối lượng dung môi nước giữ nguyên bất biến giữa hai nhiệt độ.',
        4: '<b>Bài 4:</b> Kết tinh muối ngậm nước <code>M·kH₂O</code>: đặt số mol tinh thể là <code>x</code> để trừ đồng thời cả muối lẫn <code>18kx</code> gam nước.'
      }
    },

    104: {
      name: 'Nhiệt Hóa Học Sơ Cấp (Enthalpy ΔH), Giản Đồ Rào Thế Ea & Tốc Độ Trung Bình',
      formulaHtml: `
        <div class="math-block">Q<sub>trao đổi</sub> = n × |ΔH| = C<sub>hệ</sub> × |ΔT| &nbsp;&nbsp;;&nbsp;&nbsp; ΔH = E<sub>a,thuận</sub> − E<sub>a,nghịch</sub> &nbsp;&nbsp;;&nbsp;&nbsp; v̄ = ${H.frac('|ΔC|', 'Δt')}</div>
      `,
      symbolsHtml: `
        <code>ΔH</code>: biến thiên enthalpy mol của phản ứng (<code>kJ/mol</code>; <code>ΔH &lt; 0</code> tỏa nhiệt, <code>ΔH &gt; 0</code> thu nhiệt); <code>C<sub>hệ</sub> = m·c</code>: nhiệt dung của nhiệt lượng kế (<code>J/°C</code> hoặc <code>kJ/°C</code>); <code>E<sub>a</sub></code>: năng lượng hoạt hóa (<code>kJ/mol</code>); <code>v̄</code>: tốc độ trung bình theo nồng độ (<code>mol/(L·s)</code>).
      `,
      operationHtml: `
        Mọi phản ứng hóa học gồm hai chặng năng lượng: bẻ gãy liên kết cũ (cần thu năng lượng để vượt đỉnh rào thế <code>E<sub>a</sub></code>) và hình thành liên kết mới (giải phóng năng lượng). Nếu năng lượng giải phóng lớn hơn năng lượng bẻ gãy thì <code>ΔH &lt; 0</code> (tỏa nhiệt làm môi trường nóng lên); ngược lại <code>ΔH &gt; 0</code> (thu nhiệt làm môi trường lạnh đi). Chất xúc tác mở cơ chế trung gian có đỉnh <code>E<sub>a</sub></code> thấp hơn giúp tăng vọt tốc độ nhưng giữ nguyên <code>ΔH</code>.
      `,
      applicationsHtml: `
        Thiết kế túi sưởi ấm / hộp tự sôi quân sự, túi chườm lạnh cấp cứu chấn thương thể thao, bộ xúc tác ba chiều <code>Pt–Pd–Rh</code> xử lý khí thải ô tô và bảo quản vắc-xin / thực phẩm bằng hạ nhiệt độ giảm tốc độ phân hủy.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Phản ứng có <code>ΔH &lt; 0</code> truyền nhiệt cho nhiệt lượng kế làm nhiệt độ tăng thêm <code>ΔT = (n × |ΔH|) ÷ C</code>.',
        2: '<b>Bài 2:</b> Quá trình có <code>ΔH &gt; 0</code> rút nhiệt từ chính dung dịch làm nhiệt độ hạ <code>T<sub>cuối</sub> = T<sub>đầu</sub> − Q ÷ (m<sub>dd</sub> × c)</code>.',
        3: '<b>Bài 3:</b> Quy đổi số mol sản phẩm khí về số mol chất tham gia theo đúng hệ số phương trình trước khi chia cho <code>V × Δt</code>.',
        4: '<b>Bài 4:</b> Xúc tác hạ thấp cả <code>E<sub>a,thuận</sub></code> lẫn <code>E<sub>a,nghịch</sub></code> cùng một lượng <code>ΔE<sub>a</sub></code> và bảo toàn <code>ΔH</code>.'
      }
    },

    105: {
      name: 'Phân Tích Nguyên Tố Đốt Cháy Hữu Cơ Liebig & Lập Công Thức Thực Nghiệm',
      formulaHtml: `
        <div class="math-block">C<sub>x</sub>H<sub>y</sub>O<sub>z</sub> + (x + ${H.frac('y', '4')} − ${H.frac('z', '2')}) O₂ ${H.rxn('t°')} x CO₂ + ${H.frac('y', '2')} H₂O &nbsp;&nbsp;;&nbsp;&nbsp; x : y : z = n<sub>C</sub> : n<sub>H</sub> : n<sub>O</sub></div>
      `,
      symbolsHtml: `
        <code>n<sub>C</sub> = n(CO₂)</code>: số mol nguyên tử cacbon; <code>n<sub>H</sub> = 2 × n(H₂O)</code>: số mol nguyên tử hiđro; <code>m<sub>O(trong chất)</sub> = m<sub>mẫu</sub> − 12n<sub>C</sub> − n<sub>H</sub></code>: khối lượng nguyên tố oxi nằm sẵn trong hợp chất hữu cơ.
      `,
      operationHtml: `
        Khi đốt cháy hoàn toàn trong oxi dư, toàn bộ cacbon của chất hữu cơ chuyển định lượng thành <code>CO₂</code> (giữ lại ở bình kiềm) và toàn bộ hiđro chuyển thành <code>H₂O</code> (giữ lại ở bình chất hút ẩm đặt phía trước). Rút gọn tỉ lệ <code>n<sub>C</sub> : n<sub>H</sub> : n<sub>O</sub></code> về bộ số nguyên tối giản cho ta <i>công thức thực nghiệm</i>; đối chiếu thêm phân tử khối <code>M</code> sẽ xác định duy nhất <i>công thức phân tử</i>.
      `,
      applicationsHtml: `
        Máy phân tích nguyên tố tự động CHNS-O kiểm định độ tinh khiết dược phẩm mới tổng hợp, tính toán hệ số dư không khí cho động cơ đốt trong / tua-bin khí thiên nhiên hóa lỏng (LNG/LPG) nhằm triệt tiêu khí độc <code>CO</code>.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Với hiđrocacbon chỉ chứa C và H: <code>m<sub>mẫu</sub> = m<sub>C</sub> + m<sub>H</sub> = 12 × n(CO₂) + 2 × n(H₂O)</code>.',
        2: '<b>Bài 2:</b> Lập tỉ lệ <code>n<sub>C</sub> : n<sub>H</sub></code> tìm công thức thực nghiệm rồi dùng tỉ khối hơi tìm bội số nguyên <code>n</code>.',
        3: '<b>Bài 3:</b> Với mọi hỗn hợp ankan <code>C<sub>n</sub>H<sub>2n+2</sub></code> luôn có <code>n(H₂O) − n(CO₂) = n<sub>hỗn hợp ankan</sub></code>.',
        4: '<b>Bài 4:</b> Với hợp chất chứa C, H, O: kiểm tra <code>m<sub>O</sub> = m<sub>mẫu</sub> − m<sub>C</sub> − m<sub>H</sub></code> và nhớ trừ oxi nội phân tử khi cân bằng <code>O₂</code>.'
      }
    },

    106: {
      name: 'Các Phương Pháp Tách Chất Thực Nghiệm: Sắc Ký Rf, Chiết Lặp KD & Chưng Cất',
      formulaHtml: `
        <div class="math-block">R<sub>f</sub> = ${H.frac('d<sub>chất</sub>', 'd<sub>dung môi</sub>')} &nbsp;&nbsp;;&nbsp;&nbsp; K<sub>D</sub> = ${H.frac('C<sub>hc</sub>', 'C<sub>nước</sub>')} &nbsp;&nbsp;;&nbsp;&nbsp; m<sub>còn(n)</sub> = m₀ × (${H.frac('V<sub>nước</sub>', 'V<sub>nước</sub> + K<sub>D</sub>V<sub>hc</sub>')})<sup>n</sup></div>
      `,
      symbolsHtml: `
        <code>R<sub>f</sub></code>: hệ số lưu giữ sắc ký (<code>0 ≤ R<sub>f</sub> ≤ 1</code>, không đơn vị); <code>d<sub>chất</sub>, d<sub>dung môi</sub></code>: quãng đường tính từ vạch xuất phát (<code>cm</code>); <code>K<sub>D</sub></code>: hệ số phân bố Nernst giữa hai pha lỏng không trộn lẫn; <code>n</code>: số lần chiết lặp với thể tích dung môi mới <code>V<sub>hc</sub></code> mỗi lần.
      `,
      operationHtml: `
        Tách chất dựa trên sự phân bố chênh lệch của các cấu tử giữa hai pha vật lý: (1) <b>Sắc ký</b> lặp lại hàng nghìn cân bằng hấp phụ – hòa tan dọc theo dòng mao dẫn của pha động, biến chênh lệch ái lực thành chênh lệch vận tốc di chuyển <code>R<sub>f</sub></code>; (2) <b>Chiết lỏng – lỏng</b> dựa trên độ tan ưu tiên trong hai dung môi không tan vào nhau; (3) <b>Chưng cất phân đoạn</b> dựa trên độ chênh lệch áp suất hơi và nhiệt độ sôi.
      `,
      applicationsHtml: `
        Kiểm nghiệm dư lượng thuốc bảo vệ thực vật và pháp y (TLC/HPLC), chiết xuất tinh dầu và hoạt chất kháng sốt rét Artemisinin từ cây thanh hao hoa vàng, chưng cất dầu mỏ thành xăng – dầu hỏa – diesel tại các nhà máy lọc hóa dầu.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Mọi quãng đường trong công thức <code>R<sub>f</sub></code> đều phải trừ đi tọa độ vạch xuất phát bút chì so với mép giấy.',
        2: '<b>Bài 2:</b> Khoảng cách tách rời giữa hai vết trên cùng bản sắc ký bằng <code>|R<sub>f,2</sub> − R<sub>f,1</sub>| × d<sub>dung môi</sub></code>.',
        3: '<b>Bài 3:</b> Lập tỉ số nồng độ (chia đúng cho thể tích từng pha) trong mỗi bậc chiết để chứng minh hiệu quả hàm mũ của chiết nhiều lần.',
        4: '<b>Bài 4:</b> Cân bằng vật chất tổng thể và từng cấu tử giữa bình cầu đun (chứa chất sôi cao) và bình hứng dịch cất (chứa phân đoạn sôi thấp).'
      }
    }
  };

  /* ========================================================================
     SƯ PHẠM SÂU 6 TRỤC & MỞ RỘNG NGHIÊN CỨU CẤP ĐỘ 1 (101..106)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_1 = {
    101: {
      theoryConditionsHtml: 'Khi tính nguyên tử khối trung bình từ số khối <code>Aᵢ</code>, ta dùng phép xấp xỉ <code>Mᵢ ≈ Aᵢ</code> (sai lệch thực tế do độ hụt khối hạt nhân thường nhỏ hơn <code>0.1%</code>, chỉ cần dùng khối lượng nuclide chính xác đến 4 chữ số thập phân ở các bài thi IChO bậc cao). Bất đẳng thức bền hạt nhân <code>1 ≤ n ÷ p ≤ 1.52</code> chỉ áp dụng cho các đồng vị bền có <code>2 ≤ Z ≤ 82</code> (trừ <code>¹H</code> và <code>³He</code> có <code>n &lt; p</code>).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Phổ khối lượng tỷ số đồng vị (IRMS) hiện nay phân biệt được mật ong hoa tự nhiên với xi-rô đường pha giả chỉ nhờ sai khác vài phần nghìn tỷ lệ đồng vị bền <code>¹³C / ¹²C</code> do hai cơ chế quang hợp thực vật C3 và C4 tạo ra!',
      problems: {
        1: {
          howToThinkHtml: 'Nhìn thấy nguyên tử khối lẻ <code>35.5</code> nằm giữa hai số nguyên <code>35</code> và <code>37</code> là dấu hiệu đặc trưng của bài toán trung bình trọng số hai đồng vị.',
          theoryApplyHtml: 'Đặt tổng phần trăm bằng <code>100%</code> giúp giảm từ 2 ẩn về 1 ẩn duy nhất, hoặc nhẩm ngay tỉ lệ khoảng cách <code>1.5 : 0.5 = 3 : 1</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Brom tự nhiên có hai đồng vị bền <code>⁷⁹Br</code> và <code>⁸¹Br</code> với <code>M̄(Br) = 79.91</code>. Hãy nhẩm nhanh xem hai đồng vị này có tỉ lệ xấp xỉ bằng nhau (<code>~50% : 50%</code>) hay lệch hẳn như clo?'
        },
        2: {
          howToThinkHtml: 'Tách bạch ba hạt <code>(p, n, e)</code> về hai ẩn <code>(p, n)</code> ngay dòng đầu tiên nhờ tính trung hòa điện <code>e = p</code> của nguyên tử.',
          theoryApplyHtml: 'Đọc thật kỹ phạm vi không gian "trong hạt nhân" để thiết lập <code>n − p = 1</code> thay vì <code>n − 2p</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Nếu đề không cho hiệu số <code>n − p = 1</code> mà chỉ cho tổng số hạt của nguyên tử kim loại hóa trị III bằng <code>40</code>, hãy dùng bất đẳng thức <code>1 ≤ n ÷ p ≤ 1.5</code> để chứng minh vẫn tìm ra duy nhất Nhôm (<code>Z = 13</code>)!'
        },
        3: {
          howToThinkHtml: 'Khi bài toán vừa cho khối lượng hợp chất tự nhiên vừa hỏi khối lượng riêng một đồng vị, hãy tách bài toán thành hai pha: pha vĩ mô (dùng <code>M̄</code> tìm tổng số mol) và pha đồng vị (nhân phần mol với số khối riêng).',
          theoryApplyHtml: 'Tổng số mol nguyên tử <code>Cu</code> bằng số mol phân tử <code>CuSO₄</code>; sau đó tách <code>27%</code> số mol đó nhân với <code>65 g/mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Tính phần trăm khối lượng của đồng vị <code>³⁷Cl</code> trong hợp chất <code>KClO₃</code> tự nhiên (cho <code>K = 39, O = 16, M̄(Cl) = 35.5</code>).'
        },
        4: {
          howToThinkHtml: 'Một phân tử <code>Cl₂</code> giống như việc tung đồng xu không cân đối (<code>75% : 25%</code>) hai lần độc lập — luôn liệt kê đủ không gian mẫu 4 kết quả <code>(35,35), (35,37), (37,35), (37,37)</code>.',
          theoryApplyHtml: 'Hai trạng thái <code>(35,37)</code> và <code>(37,35)</code> cho cùng một khối lượng phân tử <code>M = 72</code> nên xác suất cộng gộp thành <code>2pq</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Phân tử brom <code>Br₂</code> tạo từ hai đồng vị <code>⁷⁹Br (50%)</code> và <code>⁸¹Br (50%)</code> sẽ cho 3 đỉnh phổ khối lượng có tỉ lệ chiều cao như thế nào? (Gợi ý: tỉ lệ tam giác Pascal <code>1 : 2 : 1</code>!).'
        }
      }
    },

    102: {
      theoryConditionsHtml: 'Định luật Bảo toàn Khối lượng chỉ viết dưới dạng đẳng thức trực tiếp khi tính đủ <b>tất cả các pha</b> (rắn, lỏng, khí) vào phương trình cân bằng. Công thức tỉ khối khí <code>d<sub>A/B</sub> = M̄<sub>A</sub> ÷ M̄<sub>B</sub></code> đòi hỏi hai mẫu khí được so sánh ở cùng điều kiện nhiệt độ và áp suất (nơi thể tích mol là như nhau).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Phương pháp Phân tích Nhiệt Trọng lượng (TGA — Thermogravimetric Analysis) đặt mẫu vật liệu lên vi cân điện tử độ nhạy microgam bên trong lò nung lập trình nhiệt độ, ghi liên tục đường cong hụt khối lượng để giải mã chính xác từng nấc tách nước và tách khí <code>CO₂</code>!',
      problems: {
        1: {
          howToThinkHtml: 'Đề cho "khối lượng rắn giảm <code>13.2 g</code>" chính là cách cho trực tiếp khối lượng khí <code>CO₂</code> thoát ra mà không cần biết khối lượng tạp chất trơ trước.',
          theoryApplyHtml: 'Cộng ngược <code>m<sub>rắn còn</sub> + Δm<sub>giảm</sub></code> để khôi phục mẫu số khối lượng đá vôi ban đầu khi tính độ tinh khiết <code>%</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu nung mẫu đá vôi trên một thời gian thấy khối lượng chỉ mới giảm <code>9.9 g</code> rồi dừng nung, hiệu suất nhiệt phân <code>CaCO₃</code> đạt bao nhiêu phần trăm?'
        },
        2: {
          howToThinkHtml: 'Hai kim loại chưa biết tỉ lệ nhưng cùng tác dụng với một axit giải phóng <code>H₂</code>: hãy bỏ qua từng kim loại riêng lẻ để nhìn vào luồng dịch chuyển của nguyên tử <code>H</code> và ion <code>Cl⁻</code>!',
          theoryApplyHtml: 'Mỗi phân tử <code>H₂</code> thoát ra để lại đúng <code>2</code> ion <code>Cl⁻</code> gắn vào kim loại tạo muối khan: <code>m<sub>muối</sub> = m<sub>KL</sub> + 71 × n(H₂)</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Viết công thức tổng quát tính nhanh khối lượng muối sunfat khan khi hòa tan <code>m</code> gam hỗn hợp <code>Mg, Al, Zn, Fe</code> trong dung dịch <code>H₂SO₄</code> loãng dư thu được <code>a</code> mol khí <code>H₂</code>!'
        },
        3: {
          howToThinkHtml: 'Biết tổng số mol và tỉ khối của hỗn hợp 2 khí chính là biết tổng số hạt và khối lượng trung bình mỗi hạt.',
          theoryApplyHtml: 'Đổi <code>d<sub>X/H₂</sub> = 20</code> thành <code>M̄ = 40</code> rồi giải hệ hai phương trình bậc nhất theo số mol hai khí.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Cần trộn thêm bao nhiêu mol khí <code>CO</code> vào <code>0.80 mol</code> hỗn hợp <code>X</code> ở Bài 3 để tỉ khối đối với <code>H₂</code> giảm từ <code>20</code> xuống <code>18</code>?'
        },
        4: {
          howToThinkHtml: 'Khi gặp hỗn hợp 3–4 oxit của cùng một kim loại mà chỉ có 2 dữ kiện khối lượng, chắc chắn kết quả không phụ thuộc vào tỉ lệ từng oxit — hãy quy đổi hỗn hợp về hai nguyên tố gốc <code>(Fe, O)</code>!',
          theoryApplyHtml: 'Lấy <code>22.4 − 16.8 = 5.6 g</code> tìm số mol nguyên tử <code>O</code>, rồi dùng bản chất trung hòa oxit <code>n(H⁺) = 2 × n(O)</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Cũng từ dung dịch thu được sau khi hòa tan vừa đủ ở Bài 4, nếu cô cạn không có không khí thì thu được bao nhiêu gam hỗn hợp muối sắt(II) và sắt(III) clorua khan?'
        }
      }
    },

    103: {
      theoryConditionsHtml: 'Sơ đồ đường chéo cho nồng độ phần trăm <code>C%</code> luôn cho ra <b>tỉ số khối lượng</b> của hai pha trộn (<code>m₁ ÷ m₂</code>), và chỉ áp dụng trực tiếp khi hai dung dịch chứa <b>cùng một chất tan</b> (hoặc sau phản ứng quy đổi được về cùng một chất tan biểu kiến). Với bài toán độ tan <code>S(T)</code>, luôn kiểm tra xem tinh thể tách ra ở nhiệt độ thấp là muối khan hay muối hidrat ngậm nước!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong công nghiệp khai thác lithium cho pin xe điện từ hồ muối Nam Mỹ, các kỹ sư điều khiển chuỗi bể bay hơi và làm lạnh phân đoạn dựa trên giản đồ độ tan đa cấu tử để tách sạch <code>NaCl, KCl, MgCl₂</code> trước khi thu hồi <code>Li₂CO₃</code> độ tinh khiết <code>99.5%</code>!',
      problems: {
        1: {
          howToThinkHtml: 'Hai nồng độ nguồn (<code>10%</code>, <code>25%</code>) kẹp hai bên nồng độ đích (<code>15%</code>) là mô hình chuẩn mực nhất của quy tắc đòn bẩy đường chéo.',
          theoryApplyHtml: 'Dung dịch đích <code>15%</code> gần <code>10%</code> gấp đôi khoảng cách tới <code>25%</code> nên khối lượng dung dịch <code>10%</code> phải gấp đôi khối lượng dung dịch <code>25%</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu có sẵn <code>300 g</code> dung dịch <code>NaCl 25%</code>, cần pha thêm bao nhiêu gam <b>nước cất</b> (<code>0%</code>) để hạ nồng độ về đúng nước muối sinh lý <code>0.9%</code>?'
        },
        2: {
          howToThinkHtml: 'Khi chỉ thêm chất tan rắn vào dung dịch, hãy tìm ngay "mỏ neo không đổi" của quá trình — đó là khối lượng dung môi nước!',
          theoryApplyHtml: 'Khối lượng nước <code>272 g</code> ban đầu chiếm <code>85%</code> nhưng lúc sau chỉ còn chiếm <code>80%</code>, chia <code>272 ÷ 0.80</code> ra ngay khối lượng dung dịch mới.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Ngược lại, muốn cô đặc <code>320 g</code> dung dịch <code>KNO₃ 15%</code> lên <code>20%</code> bằng cách đun bay hơi bớt nước (không thêm muối) thì phải làm bay hơi bao nhiêu gam nước?'
        },
        3: {
          howToThinkHtml: 'Đừng nhầm mẫu chuẩn của độ tan với <code>100 g</code> dung dịch: luôn mở đầu bằng câu "Ở <code>80 °C</code>, <code>100 + S₈₀</code> gam dung dịch bão hòa chứa <code>100 g</code> nước và <code>S₈₀</code> gam muối".',
          theoryApplyHtml: 'Tính lượng nước trong <code>540 g</code> dung dịch rồi nhân với độ tan mới ở <code>20 °C</code> để tìm lượng muối còn ở lại pha lỏng.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Tính nồng độ phần trăm <code>C%</code> của dung dịch <code>KNO₃</code> bão hòa ở <code>80 °C</code> và ở <code>20 °C</code>.'
        },
        4: {
          howToThinkHtml: 'Thấy công thức tinh thể tách ra có đuôi <code>·5H₂O</code> là phải bật đèn cảnh báo đỏ: cả tử số (chất tan) lẫn mẫu số (nước) trong biểu thức độ tan ở nhiệt độ thấp đều bị giảm đi!',
          theoryApplyHtml: 'Đặt ẩn <code>x</code> là số mol tinh thể hidrat giúp biểu diễn gọn cả hai lượng giảm: <code>−160x</code> gam muối khan và <code>−90x</code> gam nước.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Hòa tan thêm <code>25 g</code> tinh thể <code>CuSO₄·5H₂O</code> vào <code>175 g</code> nước ở <code>30 °C</code> thì dung dịch thu được đã bão hòa chưa (biết <code>S₃₀ = 25 g</code>), và có nồng độ <code>C%</code> bằng bao nhiêu?'
        }
      }
    },

    104: {
      theoryConditionsHtml: 'Công thức nhiệt lượng kế <code>Q = m·c·ΔT</code> giả thiết hệ cách nhiệt hoàn toàn với môi trường ngoài (đoạn nhiệt) và dung dịch được khuấy đều để đạt cân bằng nhiệt tức thời. Công thức tốc độ <code>v̄ = |ΔC| ÷ Δt</code> cho giá trị <i>tốc độ trung bình</i> trên khoảng thời gian <code>Δt</code> (thực tế tốc độ tức thời giảm dần theo thời gian khi nồng độ chất tham gia vơi đi).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Các enzyme sinh học trong cơ thể người là những chất xúc tác siêu việt nhất tự nhiên: enzyme <i>catalase</i> trong gan và hồng cầu hạ thấp năng lượng hoạt hóa phân hủy <code>H₂O₂</code> độc hại mạnh đến mức một phân tử enzyme xử lý tới <code>40 triệu</code> phân tử <code>H₂O₂</code> mỗi giây ở thân nhiệt <code>37 °C</code>!',
      problems: {
        1: {
          howToThinkHtml: 'Xác định chiều dòng chảy nhiệt năng đầu tiên: <code>ΔH &lt; 0</code> nghĩa là hóa năng biến thành nhiệt năng đẩy vào nước trong cốc xốp.',
          theoryApplyHtml: 'Nhân số mol chất phản ứng hết với <code>|ΔH|</code> ra tổng <code>kJ</code> tỏa ra, rồi chia cho nhiệt dung <code>C</code> của nhiệt lượng kế.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu dùng <code>5.6 g</code> bột <code>Ca(OH)₂</code> đã tôi sẵn thay cho <code>CaO</code> bỏ vào cốc nước thì nhiệt độ có tăng thêm <code>13 °C</code> như trên không? Vì sao?'
        },
        2: {
          howToThinkHtml: 'Kiểm tra sự tương thích đơn vị giữa <code>ΔH</code> (thường cho theo <code>kJ/mol</code>) và nhiệt dung riêng <code>c</code> (thường cho theo <code>J/(g·°C)</code>) ngay trước khi đặt bút chia!',
          theoryApplyHtml: 'Đổi <code>5.0 kJ = 5000 J</code> rồi trừ độ giảm nhiệt độ <code>5.0 °C</code> khỏi nhiệt độ phòng <code>24.0 °C</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Muốn túi chườm chứa <code>250 g</code> dung dịch hạ nhiệt độ từ <code>24 °C</code> xuống sâu tới <code>9 °C</code> thì cần thiết kế ngăn muối chứa bao nhiêu gam <code>NH₄NO₃</code>?'
        },
        3: {
          howToThinkHtml: 'Khi đo tốc độ qua một chất nhưng đề hỏi tốc độ theo một chất khác, cầu nối duy nhất là tỉ số hệ số tỉ lượng trên phương trình đã cân bằng.',
          theoryApplyHtml: 'Nhân đôi số mol <code>O₂</code> để ra số mol <code>H₂O₂</code> tiêu thụ, sau đó chia cho tích thể tích <code>0.10 L</code> và thời gian <code>40 s</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu theo dõi tiếp khoảng <code>40 giây</code> tiếp theo (từ giây 40 đến giây 80), lượng khí <code>O₂</code> thoát thêm sẽ lớn hơn, bằng hay nhỏ hơn <code>0.030 mol</code>? Giải thích theo sự biến thiên nồng độ!'
        },
        4: {
          howToThinkHtml: 'Vẽ nhanh 3 vạch ngang trên giấy nháp (mức Chất đầu, mức Sản phẩm thấp hơn <code>40</code>, và mức Đỉnh đèo cao hơn chất đầu <code>85</code>) — mọi mối quan hệ cộng trừ chiều cao sẽ hiện ra trực quan không thể nhầm dấu!',
          theoryApplyHtml: 'Hạ đỉnh đèo xuống <code>30</code> đơn vị rồi đo khoảng cách thẳng đứng từ đáy Sản phẩm lên đỉnh đèo mới: <code>40 + (85 − 30) = 95 kJ/mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Nếu xét một phản ứng <b>thu nhiệt</b> có <code>ΔH = +40 kJ/mol</code> và <code>E<sub>a,thuận</sub> = 85 kJ/mol</code>, khi xúc tác hạ đỉnh rào thế <code>30 kJ/mol</code> thì <code>E\'<sub>a,nghịch</sub></code> bằng bao nhiêu?'
        }
      }
    },

    105: {
      theoryConditionsHtml: 'Phép phân tích đốt cháy đòi hỏi quá trình cháy phải <b>hoàn toàn</b> (dư <code>O₂</code>, không tạo muội than <code>C</code> hay khí <code>CO</code>) và các bình hấp thụ phải đặt đúng thứ tự: <b>hấp thụ <code>H₂O</code> trước</b> (bằng <code>H₂SO₄</code> đặc, <code>P₂O₅</code> hoặc <code>CaCl₂</code> khan), <b>hấp thụ <code>CO₂</code> sau</b> (bằng dung dịch <code>KOH, NaOH, Ca(OH)₂</code> đặc dư).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Chính bộ thiết bị đốt cháy 5 bóng thủy tinh <i>Kaliapparat</i> do nhà hóa học Đức Justus von Liebig phát minh năm 1831 đã khai sinh ra ngành Hóa học Hữu cơ định lượng hiện đại, cho phép nhân loại lần đầu tiên xác định chính xác công thức của đường, axit amin, cafein và các dược chất tự nhiên!',
      problems: {
        1: {
          howToThinkHtml: 'Ghép cặp chính xác từng bình với sản phẩm bị giữ lại: axit sunfuric đặc háo nước giữ <code>H₂O</code>, kiềm mạnh giữ oxit axit <code>CO₂</code>.',
          theoryApplyHtml: 'Vì chất đốt chỉ gồm C và H nên không cần tính qua <code>O₂</code> mà cộng thẳng <code>m<sub>C</sub> + m<sub>H</sub> = 12n(CO₂) + 2n(H₂O)</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu dẫn toàn bộ sản phẩm cháy của Bài 1 vào một bình duy nhất đựng dung dịch <code>Ca(OH)₂</code> dư thì khối lượng dung dịch trong bình tăng hay giảm bao nhiêu gam? (Gợi ý: so sánh tổng <code>m(CO₂) + m(H₂O)</code> đi vào với <code>m(CaCO₃↓)</code> tách ra!).'
        },
        2: {
          howToThinkHtml: 'Thấy <code>n(CO₂) = n(H₂O)</code> ở một hiđrocacbon là biết ngay tỉ lệ <code>C : H = 1 : 2</code> (công thức chung <code>C<sub>n</sub>H<sub>2n</sub></code> — anken hoặc xicloankan đơn vòng).',
          theoryApplyHtml: 'Giải <code>14n = M(Y) = 56</code> tìm <code>n = 4</code> rồi cộng cả số nguyên tử C và H trong <code>C₄H₈</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Viết các công thức cấu tạo mạch hở và mạch vòng khác nhau có cùng công thức phân tử <code>C₄H₈</code>!'
        },
        3: {
          howToThinkHtml: 'Trước khi đặt ẩn giải hệ cho hỗn hợp hữu cơ, hãy luôn nhìn xem các chất trong hỗn hợp có thuộc <b>cùng một dãy đồng đẳng</b> hay không!',
          theoryApplyHtml: 'Vì <code>CH₄</code> và <code>C₃H₈</code> đều là ankan <code>C<sub>n</sub>H<sub>2n+2</sub></code> nên <code>n(H₂O) = n(CO₂) + n<sub>ankan</sub></code> giúp rút ngắn một nửa lời giải.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Tính chỉ số cacbon trung bình <code>n̄ = n(CO₂) ÷ n(G)</code> của hỗn hợp khí ở Bài 3 và suy ra phần trăm thể tích từng khí trong hỗn hợp!'
        },
        4: {
          howToThinkHtml: 'Với hợp chất hữu cơ tổng quát, bước kiểm tra bắt buộc đầu tiên luôn là phép trừ kiểm toán oxi: <code>m<sub>O</sub> = m<sub>mẫu</sub> − (m<sub>C</sub> + m<sub>H</sub>)</code>.',
          theoryApplyHtml: 'Tìm ra <code>C₄H₈O₂</code> (hoặc lập tỉ lệ mol trực tiếp <code>n<sub>Z</sub> : n<sub>O₂</sub> : n<sub>CO₂</sub> : n<sub>H₂O</sub></code>) để cân bằng hệ số nguyên tối giản.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Nếu đốt cháy một hợp chất <code>C<sub>x</sub>H<sub>y</sub>O<sub>z</sub></code> mà thấy khối lượng <code>O₂</code> phản ứng bằng đúng tổng khối lượng <code>CO₂</code> sinh ra, hãy tìm mối liên hệ giữa <code>y</code> và <code>z</code>!'
        }
      }
    },

    106: {
      theoryConditionsHtml: 'Hệ số lưu giữ sắc ký <code>R<sub>f</sub></code> chỉ hằng định khi giữ nguyên đồng thời 3 điều kiện: bản chất pha tĩnh (loại giấy/silica), thành phần pha động (hệ dung môi bão hòa hơi trong bình đậy kín) và nhiệt độ. Định luật phân bố chiết Nernst <code>K<sub>D</sub> = C<sub>hc</sub> ÷ C<sub>nước</sub></code> áp dụng chính xác khi chất tan không bị phân ly ion hay trùng hợp khác nhau giữa hai pha ở nồng độ loãng.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Giải Nobel Hóa học năm 1952 trao cho Archer Martin và Richard Synge nhờ phát minh sắc ký phân bố — nền tảng dẫn tới sắc ký lỏng hiệu năng cao (HPLC) và sắc ký khí ghép khối phổ (GC-MS) dùng trong mọi xét nghiệm doping Olympic và kiểm nghiệm an toàn thực phẩm ngày nay!',
      problems: {
        1: {
          howToThinkHtml: 'Vẽ sơ đồ tờ giấy thẳng đứng với 3 vạch ngang (mép giấy <code>0</code>, vạch chì <code>1.5</code>, vết chất <code>5.1</code>, mức dung môi <code>9.5</code>) để không bao giờ quên trừ gốc <code>1.5 cm</code>.',
          theoryApplyHtml: 'Lấy hiệu số <code>(5.1 − 1.5) ÷ (9.5 − 1.5) = 0.45</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Trên cùng tờ giấy sắc ký ở Bài 1, vết sắc tố vàng cam <i>β-caroten</i> ít phân cực chạy rất sát tiền tuyến dung môi với <code>R<sub>f</sub> = 0.95</code>. Hỏi tâm vết <i>β-caroten</i> cách <b>mép dưới tờ giấy</b> bao nhiêu xentimét?'
        },
        2: {
          howToThinkHtml: 'Kiểm tra kỹ xem quãng đường <code>12.0 cm</code> đề cho đã tính từ vạch xuất phát hay tính từ mép giấy; ở đây đề nêu rõ "tính từ vạch xuất phát" nên nhân trực tiếp với <code>R<sub>f</sub></code>.',
          theoryApplyHtml: 'Khoảng cách giữa hai vết tỉ lệ thuận với hiệu số <code>ΔR<sub>f</sub></code> và chiều dài đường chạy dung môi.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Nếu mỗi vết sắc tố loang tròn có đường kính <code>0.8 cm</code>, cần cho tiền tuyến dung môi chạy tối thiểu bao nhiêu <code>cm</code> để hai vết <code>A (0.35)</code> và <code>B (0.75)</code> tách rời hẳn nhau không còn chồng lấn mép?'
        },
        3: {
          howToThinkHtml: 'Ở mỗi bước chiết trong phễu chiết, luôn đổi khối lượng trong từng lớp ra <b>nồng độ</b> (<code>m ÷ V</code>) trước khi đặt vào tỉ số <code>K<sub>D</sub></code>!',
          theoryApplyHtml: 'Xác định tỉ số hao giảm cố định <code>q = 0.20</code> sau một lần chiết <code>50 mL</code>, rồi bình phương <code>q² = 0.04</code> cho hai lần chiết.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu chia <code>100 mL</code> dung môi thành <b>4 lần chiết</b> (mỗi lần <code>25 mL</code>), lượng <code>I₂</code> còn sót lại trong <code>100 mL</code> nước giảm xuống chỉ còn bao nhiêu miligam?'
        },
        4: {
          howToThinkHtml: 'Lập bảng cân bằng khối lượng 2 dòng (Dịch cất bay sang bình hứng vs Phần bã nằm lại bình cầu) × 3 cột (Etanol, Nước, Glixerol) giúp bài toán chưng cất nhiều thành phần trở nên trong suốt.',
          theoryApplyHtml: 'Chất có nhiệt độ sôi <code>290 °C</code> không bay hơi ở <code>80 °C</code> nên toàn bộ khối lượng của nó bằng tổng bã cất trừ đi phần etanol và nước còn sót.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Trong phòng thí nghiệm, làm thế nào để thu được cồn tuyệt đối (<code>etanol 99.8%</code>) từ hỗn hợp đẳng phí <code>95%</code> etanol – <code>5%</code> nước mà chưng cất thường không tách tiếp được? (Gợi ý: chưng cất với vôi sống <code>CaO</code> mới nung hoặc rây phân tử 3Å hút nước chọn lọc!).'
        }
      }
    }
  };
})();
