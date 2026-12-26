/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — CẤP ĐỘ 1 (LỚP 6–7: KHTN NÂNG CAO, ANCQ JR & VANDA)
   8 Chuyên Đề Cốt Lõi (101, 102, 108, 104, 103, 107, 105, 106) × 4 Bài Phân Bậc = 32 Bài Toán Thực Nghiệm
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
      topic: 'Chuyên đề 01: Hạt Cơ Bản (p, n, e), Đồng Vị & Nguyên Tử Khối Trung Bình',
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Giá trị nguyên tử khối trung bình <code>M̄ = 35.5</code> ghi trên Bảng tuần hoàn hoàn toàn không có nghĩa là một nguyên tử clo chứa "<code>18.5</code> hạt neutron" (vì hạt cơ bản trong hạt nhân là các lượng tử nguyên vẹn, không thể chẻ đôi!). Thực chất, bất kỳ mẫu muối biển vĩ mô nào cũng chứa hàng tỉ tỉ nguyên tử của hai đồng vị bền <code>³⁵Cl</code> (<code>17p, 18n</code>) và <code>³⁷Cl</code> (<code>17p, 20n</code>) trộn lẫn đồng nhất. Phép cộng trung bình cộng ngây thơ <code>(35 + 37) ÷ 2 = 36</code> thất bại vì hai đồng vị không xuất hiện với xác suất <code>50% : 50%</code> như nhau, mà phải tính theo <b>trung bình cộng có trọng số</b> dựa trên phần trăm số nguyên tử của từng đồng vị.</p>
        <ol>
          <li><b>Mở khóa 1 (Chuẩn hóa tổng số hạt về mẫu 100 nguyên tử):</b> Vì tổng phần trăm số nguyên tử của hai đồng vị bền trong tự nhiên luôn bằng <code>100%</code>, nếu đặt <code>x</code> (<code>%</code>) cho đồng vị nhẹ <code>³⁵Cl</code> thì đồng vị nặng <code>³⁷Cl</code> tự động bị khóa ở phần bù <code>100 − x</code> (<code>%</code>), giúp rút gọn từ 2 ẩn về 1 ẩn duy nhất.</li>
          <li><b>Mở khóa 2 (Thiết lập cân bằng khối lượng trên 100 nguyên tử):</b> Cân trọn gói <code>100</code> nguyên tử clo tự nhiên sẽ có tổng khối lượng đúng bằng <code>100 × M̄ = 3550 amu</code>, mặt khác lại bằng tổng khối lượng của <code>x</code> nguyên tử <code>³⁵Cl</code> cộng với <code>(100 − x)</code> nguyên tử <code>³⁷Cl</code>.</li>
          <li><b>Mở khóa 3 (Dự đoán ngưỡng vật lí chống nhầm dấu):</b> Quan sát trên trục số khối, mốc <code>35.5</code> nằm gần <code>35</code> (cách <code>0.5</code> đơn vị) gấp <code>3</code> lần so với khoảng cách tới <code>37</code> (cách <code>1.5</code> đơn vị), nên đồng vị nhẹ <code>³⁵Cl</code> bắt buộc phải chiếm đa số áp đảo (<code>x &gt; 50%</code>).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Trung bình trọng số ★',
          title: 'Lập phương trình nguyên tử khối trung bình trên mẫu chuẩn 100 nguyên tử',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện cấu tạo hạt, Đổi quy chiếu chuẩn &amp; Đặt ẩn số):</b></p>
            <ul>
              <li>Nguyên tố clo có số hiệu nguyên tử <code>Z = 17</code>, nên mọi nguyên tử clo trung hòa đều có <code>p = e = 17</code> hạt, chỉ khác nhau ở số hạt neutron <code>n = A − Z</code>:</li>
              <li>Đồng vị nhẹ <code>³⁵Cl</code>: số khối <code>A₁ = 35</code> (gồm <code>17p, 18n, 17e</code>), nguyên tử khối xấp xỉ <code>M₁ ≈ 35 amu</code> (<code>35 g/mol</code>).</li>
              <li>Đồng vị nặng <code>³⁷Cl</code>: số khối <code>A₂ = 37</code> (gồm <code>17p, 20n, 17e</code>), nguyên tử khối xấp xỉ <code>M₂ ≈ 37 amu</code> (<code>37 g/mol</code>).</li>
              <li>Nguyên tử khối trung bình đo từ phổ khối lượng: <code>M̄ = 35.5 amu</code> (<code>35.5 g/mol</code>).</li>
              <li>Gọi <code>x</code> (đơn vị: <code>%</code>, điều kiện vật lí: <code>0 &lt; x &lt; 100</code>) là phần trăm số nguyên tử của đồng vị nhẹ <code>³⁵Cl</code>; suy ra phần trăm số nguyên tử của đồng vị nặng <code>³⁷Cl</code> là <code>100 − x</code> (<code>%</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Quy bài toán hai đồng vị về một ẩn duy nhất <code>x</code> (<code>%</code> của <code>³⁵Cl</code>) với phần bù <code>100 − x</code> (<code>%</code> của <code>³⁷Cl</code>) và điều kiện nghiệm <code>0 &lt; x &lt; 100</code>.</p>

            <p><b>Bước 2 (Áp dụng công thức nguyên tử khối trung bình &amp; Kiểm tra điều kiện áp dụng):</b> Vì đề bài xác nhận clo tự nhiên tồn tại chủ yếu ở đúng hai đồng vị bền này (bỏ qua vết đồng vị phóng xạ cực nhỏ và coi nguyên tử khối mỗi đồng vị xấp xỉ số khối <code>Mᵢ ≈ Aᵢ</code>), tổng phần trăm hai đồng vị bằng đúng <code>100%</code>. Xét một tập hợp chuẩn gồm <code>100</code> nguyên tử clo bất kỳ, công thức trung bình cộng có trọng số được viết tường minh là:</p>
            <div class="math-block">M̄ = ${H.frac('A₁ × x + A₂ × (100 − x)', '100')}</div>
            <ul>
              <li>Tử số <code>A₁ × x + A₂ × (100 − x)</code>: tổng khối lượng (tính theo <code>amu</code>) của <code>x</code> nguyên tử <code>³⁵Cl</code> và <code>(100 − x)</code> nguyên tử <code>³⁷Cl</code>.</li>
              <li>Mẫu số <code>100</code>: tổng số nguyên tử trong mẫu chuẩn (tương ứng <code>100%</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập được phương trình cân bằng khối lượng trung bình <code>[A₁x + A₂(100 − x)] ÷ 100 = M̄</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Thay các giá trị <code>A₁ = 35</code>, <code>A₂ = 37</code> và <code>M̄ = 35.5</code> vào phương trình ở Bước 2 rồi khử mẫu số từng bước:</p>
            <div class="math-block">${H.frac('35 × x + 37 × (100 − x)', '100')} = 35.5 ⟹ 35x + 37(100 − x) = 35.5 × 100</div>
            <p>Khai triển ngoặc đơn ở vế trái và thu gọn các hạng tử chứa <code>x</code>:</p>
            <div class="math-block">35x + 3700 − 37x = 3550 ⟹ 3700 − 2x = 3550 ⟹ 2x = 3700 − 3550 = 150 ⟹ x = ${H.frac('150', '2')} = 75 (%)</div>
            <p>Giá trị <code>x = 75%</code> thỏa mãn chặt chẽ điều kiện <code>0 &lt; x &lt; 100</code>; từ đó phần trăm số nguyên tử của đồng vị còn lại <code>³⁷Cl</code> là <code>100% − 75% = 25%</code>.</p>
            <p>✅ <b>Chốt Bước 3:</b> Giải phương trình bậc nhất thu được phần trăm số nguyên tử đồng vị nhẹ <code>³⁵Cl</code> là <code>x = 75%</code> (và <code>³⁷Cl</code> chiếm <code>25%</code>).</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra giới hạn vật lí &amp; Kết luận):</b></p>
            <ul>
              <li><b>Thử lại trực tiếp vào biểu thức gốc:</b> Với <code>75%</code> đồng vị <code>³⁵Cl</code> và <code>25%</code> đồng vị <code>³⁷Cl</code>, nguyên tử khối trung bình tính lại bằng <code>(35 × 75 + 37 × 25) ÷ 100 = (2625 + 925) ÷ 100 = 3550 ÷ 100 = 35.50 amu</code> (khớp 100% với phổ khối lượng).</li>
              <li><b>Kiểm tra cảm nhận vật lí:</b> Vì <code>35.5</code> nằm gần <code>35</code> hơn hẳn <code>37</code> nên đồng vị <code>³⁵Cl</code> phải chiếm trên <code>50%</code> — giá trị <code>75% &gt; 50%</code> hoàn toàn hợp lí.</li>
              <li><b>Kết luận:</b> Phần trăm số nguyên tử của đồng vị nhẹ <code>³⁵Cl</code> trong tự nhiên bằng <code>75%</code>.</li>
            </ul>
      `
        },
        {
          tab: 'Cách 2: Đòn bẩy đường chéo',
          title: 'Cân bằng mô-men khối lượng quanh điểm tựa M̄ = 35.5 (Quy tắc đường chéo đồng vị)',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập mô hình đòn bẩy khối lượng trên trục số khối):</b> Đặt hai đồng vị <code>A₁ = 35</code> và <code>A₂ = 37</code> tại hai đầu một thanh đòn bẩy không trọng lượng nhận giá trị trung bình <code>M̄ = 35.5</code> làm điểm tựa thăng bằng. Độ dài hai cánh tay đòn (khoảng cách số khối tới điểm tựa) lần lượt là:</p>
            <ul>
              <li>Cánh tay đòn phía đồng vị nhẹ <code>³⁵Cl</code>: <code>Δ₁ = M̄ − A₁ = 35.5 − 35 = 0.5</code> (<code>amu</code>).</li>
              <li>Cánh tay đòn phía đồng vị nặng <code>³⁷Cl</code>: <code>Δ₂ = A₂ − M̄ = 37 − 35.5 = 1.5</code> (<code>amu</code>).</li>
            </ul>
            <p><b>Bước 2 (Áp dụng điều kiện cân bằng mô-men tìm tỉ lệ số nguyên tử):</b> Để thanh đòn nằm ngang tại <code>35.5</code>, tích của số lượng nguyên tử với cánh tay đòn ở hai bên điểm tựa phải bằng nhau (<code>N₁ × Δ₁ = N₂ × Δ₂</code>), nghĩa là tỉ lệ số nguyên tử tỉ lệ nghịch với độ dài cánh tay đòn:</p>
            <div class="math-block">${H.frac('N(³⁵Cl)', 'N(³⁷Cl)')} = ${H.frac('Δ₂', 'Δ₁')} = ${H.frac('37 − 35.5', '35.5 − 35')} = ${H.frac('1.5', '0.5')} = ${H.frac('3', '1')} ⟹ %(³⁵Cl) = ${H.frac('3', '3 + 1')} × 100% = 75%</div>
            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai cách đều hội tụ chính xác về <code>75%</code> vì đẳng thức mô-men <code>x(M̄ − A₁) = (100 − x)(A₂ − M̄)</code> chính là dạng thu gọn của phương trình trung bình trọng số ở Cách 1. Trong phòng thi trắc nghiệm tốc độ ANCQ / Vanda / IJSO, <b>Cách 2</b> giúp nhẩm ra ngay tỉ lệ nguyên <code>3 : 1</code> chỉ trong 5 giây mà không cần nhân bung số lớn <code>37 × 100 = 3700</code>; ngược lại khi trình bày tự luận hoặc gặp nguyên tố có từ 3 đồng vị trở lên (như <code>Mg, Si, Fe</code>) thì <b>Cách 1</b> là phương pháp tổng quát bắt buộc.</p>
      `
        }
      ],
      finalAnswerHtml: 'Đồng vị nhẹ <code>³⁵Cl</code> chiếm chính xác <code>75%</code> tổng số nguyên tử clo tự nhiên.',
      answerCalcHtml: `<code>x = (37 − 35.5) ÷ (37 − 35) × 100% = 1.5 ÷ 2.0 × 100% = 0.75 × 100% = 75%</code> (đồng vị <code>³⁵Cl</code> chiếm <code>3/4</code> tổng số nguyên tử, đồng vị <code>³⁷Cl</code> chiếm <code>1/4 = 25%</code>).`,
      answerVerifyHtml: `Thay ngược cặp nghiệm <code>(75%, 25%)</code> vào biểu thức trung bình trọng số: <code>M̄ = 0.75 × 35 + 0.25 × 37 = 26.25 + 9.25 = 35.50 amu</code> (khớp tuyệt đối dữ kiện phổ khối lượng; đồng thời tổng phần trăm <code>75% + 25% = 100%</code>).`,
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Đảo ngược tỉ lệ cánh tay đòn đường chéo):</b> Rất nhiều thí sinh lấy <code>Δ₁ ÷ (Δ₁ + Δ₂) = 0.5 ÷ 2.0 × 100%</code>, gán nhầm phần nhỏ cho <code>³⁵Cl</code> (dẫn tới đáp số sai <code>25%</code>). Luôn kiểm tra trực giác: điểm tựa <code>35.5</code> sát mốc <code>35</code> hơn nên <code>³⁵Cl</code> bắt buộc phải lớn hơn <code>50%</code>!</li><li><b>Bẫy 2 (Nhầm phần trăm số nguyên tử với phần trăm khối lượng đồng vị):</b> Nếu đề hỏi phần trăm số nguyên tử mà bạn lại nhân thêm số khối rồi chia cho <code>35.5</code> theo công thức <code>(0.75 × 35) ÷ 35.5 × 100%</code> sẽ trượt sang phần trăm khối lượng (dẫn tới đáp số sai <code>73.94%</code>).</li><li><b>Bẫy 3 (Cào bằng trung bình cộng không trọng số):</b> Ngộ nhận hai đồng vị luôn chia đôi tỉ lệ <code>1 : 1</code> (dẫn tới đáp số sai <code>50%</code> và <code>M̄ = 36 ≠ 35.5</code>).</li></ul>`,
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Một nguyên tử ở trạng thái cơ bản gồm hai vùng không gian tách biệt hoàn toàn: <b>hạt nhân</b> siêu đặc ở tâm chứa proton (<code>p</code>, mang điện <code>+1</code>) cùng neutron (<code>n</code>, không mang điện <code>0</code>), và <b>lớp vỏ</b> rộng lớn bên ngoài chứa các electron (<code>e</code>, mang điện <code>−1</code>). Mọi phép gán công thức máy móc sẽ sập bẫy ngay nếu không phân biệt rõ ranh giới câu chữ giữa <i>"hạt mang điện của toàn nguyên tử"</i> (gồm cả <code>p + e = 2p</code>) với <i>"hạt mang điện nằm trong hạt nhân"</i> (chỉ có duy nhất <code>p</code>, tuyệt đối không có electron nào sống trong hạt nhân!).</p>
        <ol>
          <li><b>Mở khóa 1 (Khử ẩn electron nhờ định luật trung hòa điện):</b> Vì nguyên tử kim loại <code>X</code> trung hòa về điện nên tổng điện tích dương của proton cân bằng tuyệt đối với tổng điện tích âm của electron (<code>e = p</code>), biến tổng ba loại hạt <code>p + n + e = 40</code> thành phương trình hai ẩn <code>2p + n = 40</code>.</li>
          <li><b>Mở khóa 2 (Khoanh vùng đúng không gian hạt nhân):</b> Xét riêng bên trong hạt nhân, hạt không mang điện là <code>n</code> và hạt mang điện chỉ là <code>p</code>, do đó dữ kiện chênh lệch <code>1</code> hạt dịch chính xác thành phương trình thứ hai <code>n − p = 1</code>.</li>
          <li><b>Mở khóa 3 (Tổng hợp số khối nucleon):</b> Sau khi giải hệ tìm cặp số nguyên dương <code>(p, n)</code>, nhớ cộng tổng hai loại hạt nhân tử để kết luận số khối <code>A = p + n</code> thay vì dừng sớm ở số hiệu nguyên tử <code>Z = p</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện hạt cơ bản, Quy ước điện tích &amp; Đặt ẩn số):</b></p>
          <ul>
            <li>Gọi <code>p</code>, <code>n</code>, <code>e</code> lần lượt là số hạt proton (điện tích quy ước <code>+1</code>), neutron (điện tích <code>0</code>) và electron (điện tích <code>−1</code>) trong một nguyên tử <code>X</code> (điều kiện: <code>p, n, e ∈ ℕ*</code>).</li>
            <li>Tổng số hạt cơ bản trong toàn bộ nguyên tử <code>X</code>: <code>S = p + n + e = 40</code> (hạt).</li>
            <li>Xét riêng <b>trong hạt nhân</b> của <code>X</code> (chỉ chứa <code>p</code> và <code>n</code>): số hạt không mang điện (<code>n</code>) nhiều hơn số hạt mang điện trong nhân (<code>p</code>) là <code>1</code> hạt.</li>
            <li>Đại lượng cần tìm: số khối của hạt nhân <code>A = p + n</code> (tổng số hạt nucleon trong hạt nhân).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Xác định rõ ba ẩn nguyên dương <code>(p, n, e)</code>, biên không gian xét hạt mang điện là riêng vùng hạt nhân và mục tiêu tính <code>A = p + n</code>.</p>

          <p><b>Bước 2 (Áp dụng điều kiện trung hòa điện của nguyên tử &amp; Thiết lập hệ phương trình):</b> Vì đề bài cho nguyên tử <code>X</code> ở trạng thái trung hòa điện (không phải ion dương hay ion âm), tổng điện tích hạt nhân và lớp vỏ triệt tiêu nhau nên ta luôn có đẳng thức nền tảng <code>e = p</code>. Thay <code>e = p</code> vào biểu thức tổng hạt và kết hợp dữ kiện chênh lệch hạt trong nhân, ta thu được hệ hai phương trình bậc nhất hai ẩn:</p>
          <div class="math-block">${H.frac('p + n + e = 40  (với e = p)', 'n − p = 1  (xét riêng trong hạt nhân)')} ⟺ 2p + n = 40 &nbsp;(1) &nbsp;&nbsp;và&nbsp;&nbsp; n − p = 1 &nbsp;(2)</div>
          <ul>
            <li>Trong phương trình <code>(1)</code>: hạng tử <code>2p = p + e</code> là tổng số hạt mang điện của <i>cả nguyên tử</i>, còn <code>n</code> là số hạt không mang điện.</li>
            <li>Trong phương trình <code>(2)</code>: <code>n</code> là hạt không mang điện trong nhân, <code>p</code> là hạt mang điện duy nhất trong nhân.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Thu gọn bài toán về hệ hai phương trình tuyến tính độc lập <code>2p + n = 40</code> và <code>n − p = 1</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Tính số khối A):</b> Từ phương trình <code>(2)</code>, rút tường minh <code>n</code> theo <code>p</code> được <code>n = p + 1</code>. Đem thế biểu thức này vào phương trình <code>(1)</code>:</p>
          <div class="math-block">2p + (p + 1) = 40 ⟹ 3p + 1 = 40 ⟹ 3p = 40 − 1 = 39 ⟹ p = ${H.frac('39', '3')} = 13</div>
          <p>Từ <code>p = 13</code> (cũng suy ra số electron lớp vỏ <code>e = 13</code>, số hiệu nguyên tử <code>Z = 13</code> ứng với kim loại nhẹ Nhôm <code>Al</code>), thay ngược vào <code>n = p + 1</code> để tính số neutron và số khối <code>A</code>:</p>
          <div class="math-block">n = 13 + 1 = 14 &nbsp;(hạt) ⟹ A = p + n = 13 + 14 = 27</div>
          <p>✅ <b>Chốt Bước 3:</b> Giải hệ tìm được bộ hạt <code>(p, n, e) = (13, 14, 13)</code> và số khối hạt nhân <code>A = 27</code> (nuclide bền ${H.nuclide(27, 13, 'Al')}).</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra dải bền hạt nhân &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại tổng hạt toàn nguyên tử:</b> <code>p + n + e = 13 + 14 + 13 = 40</code> hạt (khớp chính xác giả thiết <code>40</code>).</li>
            <li><b>Thử lại hiệu số trong hạt nhân:</b> <code>n − p = 14 − 13 = 1</code> hạt; đồng thời tỉ số <code>n ÷ p = 14 ÷ 13 ≈ 1.077</code> nằm chuẩn xác trong vùng bền vững hạt nhân của nguyên tố nhẹ (<code>1 ≤ n ÷ p ≤ 1.5</code>), và Nhôm (<code>Al</code>, khối lượng riêng <code>2.70 g/cm³</code>) đúng là một kim loại nhẹ điển hình.</li>
            <li><b>Kết luận:</b> Số khối của hạt nhân nguyên tử <code>X</code> là <code>A = 27</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập bất đẳng thức vùng bền hạt nhân cho nguyên tố nhẹ Z ≤ 82):</b> Với mọi đồng vị bền của nguyên tố nhẹ và trung bình (<code>2 ≤ Z ≤ 82</code>), tỉ số neutron trên proton luôn bị kẹp chặt trong dải <code>1 ≤ n ÷ p ≤ 1.5</code> (tức <code>p ≤ n ≤ 1.5p</code>). Thay <code>n = 40 − 2p</code> từ phương trình tổng hạt vào dải bất đẳng thức này:</p>
          <div class="math-block">p ≤ 40 − 2p ≤ 1.5p ⟺ 3p ≤ 40 &nbsp;và&nbsp; 40 ≤ 3.5p ⟺ ${H.frac('40', '3.5')} ≤ p ≤ ${H.frac('40', '3')} ⟺ 11.43 ≤ p ≤ 13.33</div>
          <p><b>Bước 2 (Sàng lọc nghiệm nguyên dương p và đối chiếu điều kiện hạt nhân):</b> Vì số proton <code>p</code> bắt buộc là số nguyên dương nên toàn bộ không gian nghiệm chỉ còn đúng 2 ứng viên <code>p ∈ {12; 13}</code>:</p>
          <ul>
            <li>Nếu <code>p = 12</code> (<code>Mg</code>): <code>n = 40 − 2 × 12 = 16</code> ⇒ hiệu số trong nhân <code>n − p = 16 − 12 = 4 ≠ 1</code> (loại; thực tế <code>²⁸Mg</code> là đồng vị phóng xạ không bền).</li>
            <li>Nếu <code>p = 13</code> (<code>Al</code>): <code>n = 40 − 2 × 13 = 14</code> ⇒ hiệu số trong nhân <code>n − p = 14 − 13 = 1</code> (thỏa mãn tuyệt đối!), suy ra <code>A = 13 + 14 = 27</code>.</li>
          </ul>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Khi đề cho đủ 2 phương trình như bài này, <b>Cách 1</b> giải đại số trực tiếp là nhanh nhất. Tuy nhiên, kỹ thuật chặn kẹp <code>S ÷ 3.5 ≤ p ≤ S ÷ 3</code> ở <b>Cách 2</b> là "vũ khí bí mật" của các đề HSG Hóa THCS &amp; Olympic Vanda khi đề bài cố tình <i>giấu bớt phương trình thứ hai</i> (chỉ cho duy nhất tổng hạt <code>S = 40</code> của một kim loại hóa trị III)! Nắm vững cả hai cách giúp bạn vừa giải nhanh vừa không bao giờ bó tay trước bài toán thiếu phương trình.</p>
      `,
        finalAnswerHtml: `Số khối của hạt nhân nguyên tử <code>X</code> là <code>A = 27</code> (nhôm ${H.nuclide(27, 13, 'Al')}).`,
        answerCalcHtml: `<code>2p + n = 40</code> và <code>n = p + 1 ⟹ 3p = 39 ⟹ p = 13, e = 13, n = 14 ⟹ A = p + n = 13 + 14 = 27</code> (nguyên tử Nhôm bền ${H.nuclide(27, 13, 'Al')}).`,
        answerVerifyHtml: `Thay bộ nghiệm <code>(p = 13, n = 14, e = 13)</code> vào hai điều kiện gốc: tổng hạt <code>13 + 14 + 13 = 40</code>; hiệu hạt không mang điện và mang điện trong nhân <code>14 − 13 = 1</code>; tỉ số bền <code>n ÷ p = 14 ÷ 13 ≈ 1.08 ∈ [1, 1.5]</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy kinh điển của Bài 2 trong đề thi HSG</div><ul><li><b>Bẫy 1 (Đánh đồng "hạt mang điện trong hạt nhân" với "hạt mang điện của toàn nguyên tử"):</b> Nếu đọc lướt và viết phương trình thứ hai thành <code>2p − n = 1</code> hoặc <code>n − 2p = 1</code>, bạn sẽ giải ra nghiệm lẻ phi vật lí (dẫn tới đáp số sai <code>p = 10.25</code> hoặc <code>p = 9.75</code>). Luôn gạch chân phạm vi <b>trong hạt nhân</b> (chỉ có <code>p</code> mang điện) hay <b>trong nguyên tử</b> (cả <code>p + e = 2p</code> mang điện)!</li><li><b>Bẫy 2 (Trả lời nhầm số hiệu nguyên tử Z hoặc số neutron n thay vì số khối A):</b> Giải đúng <code>p = 13, n = 14</code> nhưng vội vàng điền luôn <code>13</code> hoặc <code>14</code> vào ô đáp số mà quên cộng <code>A = p + n = 27</code> (dẫn tới đáp số sai <code>13</code> hoặc <code>14</code>).</li><li><b>Bẫy 3 (Cộng cả electron vào số khối A):</b> Nhầm lẫn định nghĩa số khối thành tổng tất cả các hạt <code>p + n + e</code> (dẫn tới đáp số sai <code>40</code>; thực tế khối lượng electron chỉ bằng <code>≈ 0.00055 amu</code> nên số khối chỉ đếm <code>p + n</code>).</li></ul>`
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Bài toán nối liền hai thang đo khác biệt của Hóa học Lượng tử và Hóa học Phân tích: ở <b>thang vĩ mô</b> khi cân <code>319.08 g</code> tinh thể <code>CuSO₄</code> tự nhiên, hàng tỉ tỉ nguyên tử <code>⁶³Cu</code> và <code>⁶⁵Cu</code> phân bố đều đặn theo tỉ lệ tự nhiên nên bắt buộc phải dùng <i>phân tử khối trung bình</i> <code>M̄(CuSO₄) = 159.54 g/mol</code> để quy ra tổng số mol đồng. Thế nhưng ở bước cuối khi tách riêng các nguyên tử <b>đồng vị thuần chủng <code>⁶⁵Cu</code></b> ra cân, mỗi mol của riêng đồng vị này lại nặng đúng <code>65 g/mol</code> chứ tuyệt đối không còn nặng <code>63.54 g/mol</code> nữa! Áp dụng một giá trị khối lượng mol duy nhất cho cả hai chặng chắc chắn sẽ làm lệch kết quả.</p>
        <ol>
          <li><b>Mở khóa 1 (Chuyển mẫu muối vĩ mô sang tổng số mol nguyên tử Cu):</b> Cộng chính xác phân tử khối trung bình <code>M̄(CuSO₄) = 63.54 + 32 + 64 = 159.54 g/mol</code> để tìm số mol <code>CuSO₄</code>, và dùng bảo toàn nguyên tố suy ra tổng số mol nguyên tử <code>Cu</code> hỗn hợp.</li>
          <li><b>Mở khóa 2 (Giải mã phần mol đồng vị ⁶⁵Cu từ M̄ = 63.54):</b> Đặt phần mol của <code>⁶⁵Cu</code> là <code>y</code> (<code>0 &lt; y &lt; 1</code>), thiết lập phương trình trung bình trọng số giữa hai mốc <code>63</code> và <code>65</code> để tách số mol của riêng <code>⁶⁵Cu</code>.</li>
          <li><b>Mở khóa 3 (Nhân đúng số khối riêng A₂ = 65 ở bước chốt khối lượng):</b> Lấy số mol nguyên tử <code>⁶⁵Cu</code> nhân với khối lượng mol riêng <code>65 g/mol</code> của chính đồng vị nặng này.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện đồng vị, Tính phân tử khối trung bình &amp; Đặt ẩn phần mol):</b></p>
          <ul>
            <li>Hai đồng vị bền của đồng (<code>Z = 29</code>): đồng vị nhẹ <code>⁶³Cu</code> có <code>A₁ = 63</code> (<code>M₁ = 63 g/mol</code>) và đồng vị nặng <code>⁶⁵Cu</code> có <code>A₂ = 65</code> (<code>M₂ = 65 g/mol</code>).</li>
            <li>Nguyên tử khối trung bình của đồng tự nhiên: <code>M̄(Cu) = 63.54 g/mol</code>; nguyên tử khối các nguyên tố đi kèm: <code>M(S) = 32 g/mol</code>, <code>M(O) = 16 g/mol</code>.</li>
            <li>Khối lượng mẫu muối đồng(II) sunfat khan tinh khiết đem hòa tan: <code>m(CuSO₄) = 319.08 g</code>.</li>
            <li>Phân tử khối trung bình của muối <code>CuSO₄</code> tự nhiên: <code>M̄(CuSO₄) = 63.54 + 32 + 4 × 16 = 63.54 + 32 + 64 = 159.54 g/mol</code>.</li>
            <li>Gọi <code>y</code> (không đơn vị, <code>0 &lt; y &lt; 1</code>) là phần mol (tỉ lệ số nguyên tử) của đồng vị <code>⁶⁵Cu</code> trong tổng số nguyên tử đồng tự nhiên; phần mol của <code>⁶³Cu</code> là <code>1 − y</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Xác lập được phân tử khối trung bình <code>M̄(CuSO₄) = 159.54 g/mol</code> và biến phần mol <code>y</code> của đồng vị <code>⁶⁵Cu</code>.</p>

          <p><b>Bước 2 (Áp dụng bảo toàn nguyên tố Cu &amp; Phương trình trung bình đồng vị):</b> Trong mỗi phân tử <code>CuSO₄</code> chỉ chứa đúng <code>1</code> nguyên tử <code>Cu</code>, và quá trình hòa tan vật lí vào nước cất bảo toàn nguyên vẹn mọi hạt nhân đồng vị. Do đó ta có hệ ba liên hệ định lượng nối tiếp nhau:</p>
          <div class="math-block">n(Cu<sub>tổng</sub>) = n(CuSO₄) = ${H.frac('m(CuSO₄)', 'M̄(CuSO₄)')} &nbsp;&nbsp;;&nbsp;&nbsp; 63(1 − y) + 65y = M̄(Cu)</div>
          <div class="math-block">m(⁶⁵Cu) = n(⁶⁵Cu) × M(⁶⁵Cu) = [n(Cu<sub>tổng</sub>) × y] × 65</div>
          <ul>
            <li>Ở phương trình đầu: phải chia cho <code>M̄(CuSO₄) = 159.54 g/mol</code> vì mẫu muối ban đầu là hỗn hợp đồng vị tự nhiên.</li>
            <li>Ở phương trình cuối: phải nhân với <code>M(⁶⁵Cu) = 65 g/mol</code> vì ta đang cân riêng tập hợp nguyên tử thuần chủng <code>⁶⁵Cu</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Phân tách rạch ròi vai trò của <code>M̄ = 63.54</code> (khi tìm tổng số mol) và <code>A₂ = 65</code> (khi tính khối lượng riêng của đồng vị <code>⁶⁵Cu</code>).</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Trước hết tính tổng số mol nguyên tử <code>Cu</code> có trong <code>319.08 g</code> muối <code>CuSO₄</code>:</p>
          <div class="math-block">n(Cu<sub>tổng</sub>) = ${H.frac('319.08 g', '159.54 g/mol')} = 2.00 mol</div>
          <p>Tiếp theo giải phương trình trung bình đồng vị để tìm chính xác phần mol <code>y</code> của <code>⁶⁵Cu</code>:</p>
          <div class="math-block">63(1 − y) + 65y = 63.54 ⟹ 63 − 63y + 65y = 63.54 ⟹ 2y = 63.54 − 63 = 0.54 ⟹ y = ${H.frac('0.54', '2')} = 0.27 &nbsp;(tức 27%)</div>
          <p>Suy ra số mol nguyên tử <code>⁶⁵Cu</code> và khối lượng riêng của các nguyên tử <code>⁶⁵Cu</code> trong mẫu muối:</p>
          <div class="math-block">n(⁶⁵Cu) = 2.00 mol × 0.27 = 0.54 mol ⟹ m(⁶⁵Cu) = 0.54 mol × 65 g/mol = 35.1 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Trong mẫu muối có <code>0.54 mol</code> nguyên tử <code>⁶⁵Cu</code>, ứng với khối lượng chính xác <code>m(⁶⁵Cu) = 35.1 g</code>.</p>

          <p><b>Bước 4 (Thử lại bằng cân bằng tổng khối lượng hai đồng vị &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm toán đồng vị còn lại <code>⁶³Cu</code>:</b> Phần mol của <code>⁶³Cu</code> là <code>1 − 0.27 = 0.73</code>, nên <code>n(⁶³Cu) = 2.00 × 0.73 = 1.46 mol</code> và khối lượng của riêng <code>⁶³Cu</code> là <code>m(⁶³Cu) = 1.46 × 63 = 91.98 g</code>.</li>
            <li><b>Đối chiếu tổng khối lượng nguyên tố đồng:</b> Cộng hai phần đồng vị <code>m(⁶³Cu) + m(⁶⁵Cu) = 91.98 + 35.10 = 127.08 g</code>, bằng khít 100% với <code>n(Cu<sub>tổng</sub>) × M̄(Cu) = 2.00 × 63.54 = 127.08 g</code>!</li>
            <li><b>Kết luận:</b> Khối lượng của riêng đồng vị <code>⁶⁵Cu</code> trong <code>319.08 g</code> muối <code>CuSO₄</code> là <code>35.1 g</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Tính khối lượng ⁶⁵Cu bất biến trong 1 mol chuẩn CuSO₄):</b> Theo quy tắc đòn bẩy đồng vị, phần mol của <code>⁶⁵Cu</code> là <code>y = (63.54 − 63) ÷ (65 − 63) = 0.54 ÷ 2 = 0.27</code>. Do đó cứ xét chuẩn <code>1 mol</code> phân tử <code>CuSO₄</code> tự nhiên (có khối lượng đúng bằng <code>159.54 g</code>) thì bên trong nó luôn chứa cố định <code>0.27 mol</code> nguyên tử <code>⁶⁵Cu</code>, nặng <code>0.27 × 65 = 17.55 g</code>.</p>
          <p><b>Bước 2 (Thiết lập tỉ lệ hàm lượng phần trăm khối lượng không đổi cho mọi cỡ mẫu):</b> Tỉ số khối lượng của đồng vị <code>⁶⁵Cu</code> trên tổng khối lượng muối <code>CuSO₄</code> là một hằng số vật chất không phụ thuộc lượng cân. Áp dụng quy tắc tam suất trực tiếp lên mẫu <code>319.08 g</code>:</p>
          <div class="math-block">m(⁶⁵Cu) = m(CuSO₄) × ${H.frac('17.55 g', '159.54 g')} = 319.08 × ${H.frac('17.55', '159.54')} = 2.00 × 17.55 = 35.1 g</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 đi theo lộ trình số mol từng nấc rất trực quan cho người mới học, còn <b>Cách 2</b> đóng gói toàn bộ cấu tạo phân tử thành hệ số hàm lượng khối lượng <code>17.55 ÷ 159.54</code> (<code>≈ 11.0004%</code>). Trong các bài thi thực hành phân tích khoáng vật ANCQ / IChO khi cần tính nhanh lượng đồng vị đánh dấu trên nhiều mẫu cân khác nhau của cùng một hợp chất (hoặc cả muối ngậm nước <code>CuSO₄·5H₂O</code>), Cách 2 chỉ cần một phép nhân duy nhất và triệt tiêu hoàn toàn sai số làm tròn trung gian.</p>
      `,
        finalAnswerHtml: 'Khối lượng của riêng các nguyên tử đồng vị <code>⁶⁵Cu</code> trong mẫu muối là <code>35.1 g</code>.',
        answerCalcHtml: `<code>M̄(CuSO₄) = 63.54 + 32 + 64 = 159.54 g/mol ⟹ n(Cu) = 319.08 ÷ 159.54 = 2.00 mol; y(⁶⁵Cu) = (63.54 − 63) ÷ 2 = 0.27 ⟹ m(⁶⁵Cu) = 2.00 × 0.27 × 65 = 35.1 g</code>.`,
        answerVerifyHtml: `Kiểm chứng độc lập qua đồng vị nhẹ: <code>m(⁶³Cu) = 2.00 × (1 − 0.27) × 63 = 91.98 g</code>; cộng với <code>m(⁶⁵Cu) = 35.10 g</code> được <code>127.08 g</code>, cộng tiếp <code>m(SO₄²⁻) = 2.00 × 96 = 192.00 g</code> ra đúng <code>319.08 g</code> mẫu muối ban đầu!`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy sai số chết người của Bài 3</div><ul><li><b>Bẫy 1 (Nhân nhầm số mol đồng vị riêng với nguyên tử khối trung bình 63.54):</b> Tìm rất đúng <code>n(⁶⁵Cu) = 0.54 mol</code> nhưng theo quán tính lại lấy <code>0.54 × 63.54</code> thay vì nhân với số khối riêng <code>65</code> (dẫn tới đáp số sai <code>34.31 g</code>).</li><li><b>Bẫy 2 (Dùng thói quen làm tròn Cu = 64 để tính M(CuSO₄) = 160):</b> Ở phổ thông hay lấy gần đúng <code>Cu = 64</code>, nhưng trong bài toán đồng vị đề đã cho chính xác <code>M̄(Cu) = 63.54</code>; nếu chia <code>319.08 ÷ 160 = 1.99425 mol</code> sẽ làm lệch toàn bộ dây chuyền (dẫn tới đáp số sai <code>35.00 g</code>).</li><li><b>Bẫy 3 (Gán nhầm phần mol 73% của ⁶³Cu cho ⁶⁵Cu):</b> Đảo ngược đòn bẩy lấy <code>y = 0.73</code> rồi tính <code>2.00 × 0.73 × 65</code> (dẫn tới đáp số sai <code>94.9 g</code>).</li></ul>`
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi hai nguyên tử clo kết hợp ngẫu nhiên thành một phân tử hai nguyên tử <code>Cl₂</code>, hãy tưởng tượng phân tử có hai "ghế ngồi" có thứ tự là <code>Vị trí 1</code> và <code>Vị trí 2</code>: <code>Cl⁽¹⁾—Cl⁽²⁾</code>. Nếu nhìn lướt ba giá trị phân tử khối <code>70, 72, 74</code> mà chia đều mỗi loại <code>33.3%</code>, hoặc tính xác suất vạch <code>M = 72</code> chỉ bằng <code>0.75 × 0.25 = 18.75%</code>, bạn đã bỏ sót mất một nửa số trạng thái vi mô! Lý do là phân tử hỗn tạp <code>M = 72</code> được sinh ra từ <b>hai kịch bản xung đột độc lập</b>: hoặc <code>(³⁵Cl ở ghế 1, ³⁷Cl ở ghế 2)</code>, hoặc ngược lại <code>(³⁷Cl ở ghế 1, ³⁵Cl ở ghế 2)</code>, tuân theo đúng hằng đẳng thức nhị thức Newton <code>(p + q)² = p² + 2pq + q² = 1</code>.</p>
        <ol>
          <li><b>Mở khóa 1 (Chuyển phần trăm đồng vị sang xác suất chọn đơn nguyên tử):</b> Gọi xác suất bốc ngẫu nhiên được 1 nguyên tử <code>³⁵Cl</code> là <code>p = 0.75 = 3/4</code> và xác suất bốc được 1 nguyên tử <code>³⁷Cl</code> là <code>q = 0.25 = 1/4</code> (<code>p + q = 1</code>).</li>
          <li><b>Mở khóa 2 (Giải mã tổ hợp tạo nên vạch phổ M = 72):</b> Tổng hai số khối từ tập <code>{35, 37}</code> bằng <code>72</code> khi và chỉ khi ghép đúng 1 nguyên tử <code>³⁵Cl</code> với 1 nguyên tử <code>³⁷Cl</code> (<code>35 + 37 = 37 + 35 = 72</code>).</li>
          <li><b>Mở khóa 3 (Đếm đủ 2 hoán vị ghép cặp độc lập):</b> Cộng xác suất của hai thứ tự <code>p × q + q × p = 2pq</code> để tìm chính xác phần trăm phân tử <code>M = 72</code>, rồi kiểm tra bảo toàn tổng xác suất cả 3 vạch phổ bằng <code>100%</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện phổ đồng vị, Đổi sang xác suất phân số &amp; Phân loại phân tử):</b></p>
          <ul>
            <li>Đồng vị nhẹ <code>³⁵Cl</code> (số khối <code>35</code>): chiếm <code>75%</code> tổng số nguyên tử ⇒ xác suất chọn ngẫu nhiên 1 nguyên tử là <code>p = 0.75 = 3/4</code>.</li>
            <li>Đồng vị nặng <code>³⁷Cl</code> (số khối <code>37</code>): chiếm <code>25%</code> tổng số nguyên tử ⇒ xác suất chọn ngẫu nhiên 1 nguyên tử là <code>q = 0.25 = 1/4</code>.</li>
            <li>Ghép đôi ngẫu nhiên, độc lập 2 nguyên tử tạo thành phân tử <code>Cl⁽¹⁾—Cl⁽²⁾</code> cho ra 3 mức phân tử khối <code>M = A⁽¹⁾ + A⁽²⁾</code>:
              <code>M₁ = 35 + 35 = 70</code> (<code>³⁵Cl₂</code>); <code>M₂ = 35 + 37 = 72</code> (<code>³⁵Cl³⁷Cl</code>); và <code>M₃ = 37 + 37 = 74</code> (<code>³⁷Cl₂</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Xác định xác suất chọn từng nguyên tử <code>p = 3/4</code>, <code>q = 1/4</code> và nhận diện vạch <code>M = 72</code> ứng với phân tử đồng vị hỗn tạp <code>³⁵Cl³⁷Cl</code>.</p>

          <p><b>Bước 2 (Áp dụng quy tắc nhân và cộng xác suất độc lập cho 4 kết cục sơ cấp):</b> Vì kho nguyên tử trong mẫu khí vĩ mô vô cùng lớn và sự ghép đôi hoàn toàn ngẫu nhiên, việc chọn nguyên tử thứ nhất và nguyên tử thứ hai là <b>hai biến cố độc lập</b>. Không gian mẫu đầy đủ gồm 4 cặp có thứ tự đôi một xung khắc:</p>
          <ul>
            <li>Cặp <code>(³⁵Cl, ³⁵Cl)</code> có <code>M = 70</code>: xác suất <code>P₁ = p × p = p<sup>2</sup></code>.</li>
            <li>Cặp <code>(³⁵Cl, ³⁷Cl)</code> có <code>M = 72</code>: xác suất <code>P₂a = p × q</code>.</li>
            <li>Cặp <code>(³⁷Cl, ³⁵Cl)</code> có <code>M = 72</code>: xác suất <code>P₂b = q × p</code>.</li>
            <li>Cặp <code>(³⁷Cl, ³⁷Cl)</code> có <code>M = 74</code>: xác suất <code>P₃ = q × q = q<sup>2</sup></code>.</li>
          </ul>
          <p>Áp dụng quy tắc cộng xác suất cho hai trường hợp cùng cho phân tử khối <code>M = 72</code>:</p>
          <div class="math-block">P(M = 72) = P₂a + P₂b = (p × q) + (q × p) = 2 × p × q</div>
          <p>✅ <b>Chốt Bước 2:</b> Chứng minh chặt chẽ sự xuất hiện của hệ số hoán vị <code>2</code> trong công thức <code>P(M = 72) = 2pq</code>.</p>

          <p><b>Bước 3 (Thay số tính toán tường minh &amp; Lập tỉ lệ cường độ 3 đỉnh phổ):</b> Thay <code>p = 0.75 = 3/4</code> và <code>q = 0.25 = 1/4</code> vào công thức vừa thiết lập:</p>
          <div class="math-block">P(M = 72) = 2 × ${H.frac('3', '4')} × ${H.frac('1', '4')} = ${H.frac('6', '16')} = ${H.frac('3', '8')} = 0.375 ⟹ %(M = 72) = 0.375 × 100% = 37.5%</div>
          <p>Tính luôn hai vạch biên để thấy trọn vẹn bức tranh phổ khối lượng của khí <code>Cl₂</code>:</p>
          <div class="math-block">%(M = 70) = (${H.frac('3', '4')})<sup>2</sup> × 100% = ${H.frac('9', '16')} × 100% = 56.25% &nbsp;&nbsp;;&nbsp;&nbsp; %(M = 74) = (${H.frac('1', '4')})<sup>2</sup> × 100% = ${H.frac('1', '16')} × 100% = 6.25%</div>
          <p>(Ba đỉnh khối phổ tại <code>m/z = 70, 72, 74</code> có tỉ lệ chiều cao chuẩn xác là <code>9/16 : 6/16 : 1/16 = 9 : 6 : 1</code>).</p>
          <p>✅ <b>Chốt Bước 3:</b> Phần trăm số phân tử <code>Cl₂</code> có phân tử khối bằng <code>72</code> đạt chính xác <code>37.5%</code>.</p>

          <p><b>Bước 4 (Thử lại bằng chuẩn hóa tổng 100% và Bảo toàn phân tử khối trung bình):</b></p>
          <ul>
            <li><b>Kiểm tra tổng xác suất toàn phần:</b> <code>56.25% + 37.50% + 6.25% = 100.00%</code> (không bị hụt hay thừa bất kỳ phân tử nào!).</li>
            <li><b>Kiểm tra phân tử khối trung bình của khí <code>Cl₂</code>:</b> <code>M̄(Cl₂) = 0.5625 × 70 + 0.3750 × 72 + 0.0625 × 74 = 39.375 + 27.000 + 4.625 = 71.000 g/mol = 2 × 35.5 g/mol</code> (khớp tuyệt đối với hai lần nguyên tử khối trung bình của clo!).</li>
            <li><b>Kết luận:</b> Loại phân tử <code>Cl₂</code> có <code>M = 72</code> chiếm <code>37.5%</code> tổng số phân tử.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Mô hình hóa bằng bảng tổ hợp rời rạc 4 × 4 = 16 ô đồng khả năng):</b> Vì tỉ lệ số nguyên tử <code>³⁵Cl : ³⁷Cl = 75% : 25% = 3 : 1</code>, ta có thể đại diện nguồn nguyên tử bằng một hộp chuẩn gồm <code>4</code> quả cầu đánh số thứ tự riêng biệt: <code>3</code> quả loại <code>35</code> và <code>1</code> quả loại <code>37</code>. Chọn độc lập 1 quả cho vị trí đầu và 1 quả cho vị trí hai (có hoàn lại) tạo ra đúng <code>4 × 4 = 16</code> cặp đồng khả năng.</p>
          <p><b>Bước 2 (Tính gián tiếp bằng phần bù từ các tổ hợp thuần chủng đồng nhất):</b> Rất dễ đếm số cặp thuần chủng không cần lo hoán vị: có <code>3 × 3 = 9</code> cặp cùng là <code>³⁵Cl</code> (<code>M = 70</code>) và <code>1 × 1 = 1</code> cặp cùng là <code>³⁷Cl</code> (<code>M = 74</code>). Toàn bộ số cặp còn lại bắt buộc phải là cặp lệch <code>M = 72</code>:</p>
          <div class="math-block">N(M = 72) = 16 − 9 − 1 = 6 &nbsp;(cặp) ⟹ %(M = 72) = ${H.frac('6', '16')} × 100% = 37.5% &nbsp;(hay 100% − 56.25% − 6.25% = 37.5%)</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 dùng công thức giải tích nhị thức <code>2pq</code> trực tiếp, còn <b>Cách 2</b> dùng tư duy <i>phần bù tổ hợp</i> (lấy tổng <code>100%</code> trừ đi các đỉnh đồng nhất ở hai đầu mút). Trong các đề thi IJSO / IChO nâng cao khi xét phân tử có 3 hoặc 4 nguyên tử halogen (như <code>CHCl₃</code> hoặc <code>CCl₄</code>, hoặc nước <code>H₂O</code> từ 6 đồng vị của H và O), phép lấy phần bù <code>1 − ∑P(thuần chủng)</code> ở Cách 2 giúp tránh hoàn toàn nguy cơ đếm thiếu các hệ số hoán vị phức tạp!</p>
      `,
        finalAnswerHtml: 'Phân tử có phân tử khối <code>72</code> (<code>³⁵Cl³⁷Cl</code>) chiếm chính xác <code>37.5%</code> tổng số phân tử khí <code>Cl₂</code>.',
        answerCalcHtml: `<code>%(M = 72) = 2 × 75% × 25% = 2 × (3 ÷ 4) × (1 ÷ 4) × 100% = (6 ÷ 16) × 100% = 37.5%</code> (nằm trong bộ tỉ lệ 3 vạch phổ <code>70 : 72 : 74 = 9 : 6 : 1</code>).`,
        answerVerifyHtml: `Kiểm tra đồng thời 2 bất biến: (1) Tổng 3 vạch phổ <code>56.25% + 37.50% + 6.25% = 100.00%</code>; (2) Khối lượng mol trung bình <code>(9 × 70 + 6 × 72 + 1 × 74) ÷ 16 = (630 + 432 + 74) ÷ 16 = 1136 ÷ 16 = 71.0 g/mol = 2 × 35.5 g/mol</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy xác suất phổ khối lượng của Bài 4</div><ul><li><b>Bẫy 1 (Quên nhân hệ số hoán vị 2 khi ghép hai đồng vị khác nhau):</b> Lấy thẳng <code>0.75 × 0.25 × 100%</code> mà quên trường hợp đảo vị trí hai nguyên tử (dẫn tới đáp số sai <code>18.75%</code>; khi đó tổng 3 đỉnh chỉ mới đạt <code>56.25% + 18.75% + 6.25% = 81.25% ≠ 100%</code>!).</li><li><b>Bẫy 2 (Ngộ nhận 3 đỉnh phổ có xác suất bằng nhau hoặc tỉ lệ 1 : 2 : 1):</b> Áp máy móc tam giác Pascal <code>1 : 2 : 1</code> của brom <code>Br₂</code> (<code>50% : 50%</code>) sang clo <code>Cl₂</code> (<code>75% : 25%</code>) (dẫn tới đáp số sai <code>50%</code> hoặc <code>33.3%</code>).</li></ul>`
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
      topic: 'Chuyên đề 02: Bảo Toàn Khối Lượng, Mol & Tỉ Khối Hỗn Hợp Khí',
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi nung đá vôi trong chén sứ <b>để mở</b>, học sinh mới học rất dễ bối rối thấy chất rắn trên cân nhẹ đi <code>13.2 g</code> rồi tưởng Định luật Bảo toàn Khối lượng không còn đúng! Thực chất, không một nguyên tử nào biến mất cả: dưới nhiệt độ cao, chỉ có <code>CaCO₃</code> tách thành vôi sống <code>CaO</code> (ở lại pha rắn) và khí <code>CO₂</code> (thoát khỏi miệng chén hòa vào không khí), còn tạp chất trơ bền nhiệt nằm im từ đầu đến cuối. Vì vậy, <b>độ hụt khối lượng của pha rắn trong chén mở chính là khối lượng khí <code>CO₂</code> đã bay đi</b>, trong khi con số <code>26.8 g</code> cân được lúc sau là tổng gộp của cả <code>CaO</code> mới sinh lẫn tạp chất trơ.</p>
        <ol>
          <li><b>Mở khóa 1 (Nhận diện bản chất độ giảm khối lượng pha rắn):</b> Trong hệ mở chỉ có duy nhất khí <code>CO₂</code> rời khỏi chén sứ, nên <code>m(CO₂) = Δm<sub>rắn giảm</sub> = 13.2 g</code>, đồng thời khôi phục được ngay khối lượng mẫu đá vôi ban đầu <code>m<sub>đá vôi</sub> = 26.8 + 13.2 = 40.0 g</code>.</li>
          <li><b>Mở khóa 2 (Truy ngược số mol CaCO₃ từ lượng khí CO₂):</b> Tạp chất trơ không hề sinh ra <code>CO₂</code>, nên toàn bộ số mol <code>CO₂</code> (<code>13.2 ÷ 44 = 0.30 mol</code>) ánh xạ tỉ lệ <code>1 : 1</code> về đúng số mol <code>CaCO₃</code> nguyên chất đã có trong mẫu.</li>
          <li><b>Mở khóa 3 (Quy chiếu đúng mẫu số ban đầu khi tính độ tinh khiết):</b> Chia khối lượng <code>CaCO₃</code> nguyên chất (<code>30.0 g</code>) cho tổng khối lượng đá vôi <i>trước khi nung</i> (<code>40.0 g</code>) để ra phần trăm tinh khiết.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Độ hụt khối lượng ★',
          title: 'Xác định lượng CO₂ thoát ra và mẫu đá vôi ban đầu từ Định luật Lomonosov – Lavoisier',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện thực nghiệm, Khối lượng mol &amp; Phân tích thành phần các pha):</b></p>
            <ul>
              <li>Mẫu đá vôi ban đầu (rắn): gồm hai phần là <code>CaCO₃</code> nguyên chất (bị nhiệt phân hoàn toàn) và <code>Tạp chất trơ</code> (bền nhiệt, không phản ứng, giữ nguyên khối lượng <code>m<sub>tạp</sub></code>).</li>
              <li>Bã rắn còn lại trong chén sứ sau khi nung hoàn toàn và để nguội: <code>m<sub>rắn sau</sub> = 26.8 g</code> (gồm <code>CaO</code> sinh ra và toàn bộ <code>m<sub>tạp</sub></code>).</li>
              <li>Độ giảm khối lượng chất rắn so với trước khi nung: <code>Δm<sub>rắn giảm</sub> = m<sub>đá vôi</sub> − m<sub>rắn sau</sub> = 13.2 g</code>.</li>
              <li>Khối lượng mol các chất từ nguyên tử khối (<code>Ca = 40, C = 12, O = 16</code>): <code>M(CaCO₃) = 40 + 12 + 3 × 16 = 100 g/mol</code>; <code>M(CaO) = 40 + 16 = 56 g/mol</code>; <code>M(CO₂) = 12 + 2 × 16 = 44 g/mol</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Tách bạch rõ thành phần rắn trước nung (<code>CaCO₃ + tạp</code>), rắn sau nung (<code>CaO + tạp</code>) và pha khí duy nhất thoát ra khỏi chén mở (<code>CO₂</code>).</p>

            <p><b>Bước 2 (Viết phương trình nhiệt phân &amp; Áp dụng Định luật Bảo toàn Khối lượng toàn hệ):</b> Phản ứng nhiệt phân xảy ra hoàn toàn đối với riêng thành phần canxi cacbonat theo phương trình hóa học đã cân bằng:</p>
            <div class="math-block">CaCO₃(r) ${H.rxn('t°')} CaO(r) + CO₂(k)↑</div>
            <p>Áp dụng Định luật Bảo toàn Khối lượng Lomonosov – Lavoisier cho toàn bộ mẫu đá vôi (cộng cả phần tạp chất trơ không đổi <code>m<sub>tạp</sub></code> ở hai vế):</p>
            <div class="math-block">${H.frac('m(CaCO₃) + m<sub>tạp</sub>', '(tức m<sub>đá vôi đầu</sub>)')} = ${H.frac('m(CaO) + m<sub>tạp</sub>', '(tức m<sub>rắn sau</sub>)')} + m(CO₂) ⟹ m<sub>đá vôi đầu</sub> = m<sub>rắn sau</sub> + m(CO₂)</div>
            <ul>
              <li>Chuyển vế suy ra ngay: <code>m(CO₂) = m<sub>đá vôi đầu</sub> − m<sub>rắn sau</sub> = Δm<sub>rắn giảm</sub></code> (chứng minh chặt chẽ độ hụt khối lượng chất rắn bằng đúng khối lượng khí <code>CO₂</code> thoát ra!).</li>
              <li>Theo tỉ lệ phương trình <code>1 : 1 : 1</code> và giả thiết phản ứng xảy ra hoàn toàn: <code>n(CaCO₃) = n(CO₂)</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Chứng minh được hai đẳng thức then chốt <code>m(CO₂) = Δm<sub>rắn giảm</sub></code> và <code>m<sub>đá vôi đầu</sub> = m<sub>rắn sau</sub> + m(CO₂)</code>.</p>

            <p><b>Bước 3 (Biến đổi tính toán tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính khối lượng khí <code>CO₂</code> bay đi và tổng khối lượng mẫu đá vôi đem nung ban đầu:</p>
            <div class="math-block">m(CO₂) = 13.2 g &nbsp;&nbsp;;&nbsp;&nbsp; m<sub>đá vôi đầu</sub> = 26.8 g + 13.2 g = 40.0 g</div>
            <p>Đổi khối lượng khí <code>CO₂</code> sang số mol, từ đó suy ra số mol và khối lượng <code>CaCO₃</code> nguyên chất:</p>
            <div class="math-block">n(CaCO₃) = n(CO₂) = ${H.frac('13.2 g', '44 g/mol')} = 0.30 mol ⟹ m(CaCO₃) = 0.30 mol × 100 g/mol = 30.0 g</div>
            <p>Tính phần trăm khối lượng của <code>CaCO₃</code> nguyên chất có trong mẫu đá vôi ban đầu:</p>
            <div class="math-block">%m(CaCO₃) = ${H.frac('m(CaCO₃)', 'm<sub>đá vôi đầu</sub>')} × 100% = ${H.frac('30.0 g', '40.0 g')} × 100% = 0.75 × 100% = 75%</div>
            <p>✅ <b>Chốt Bước 3:</b> Mẫu đá vôi nặng <code>40.0 g</code> chứa <code>30.0 g</code> <code>CaCO₃</code> nguyên chất, tương ứng độ tinh khiết <code>75%</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc bằng kiểm toán từng chất trong bã rắn &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm toán bã rắn sau nung:</b> Mẫu <code>40.0 g</code> có <code>30.0 g CaCO₃</code> nên chứa <code>40.0 − 30.0 = 10.0 g</code> tạp chất trơ. Khi <code>0.30 mol CaCO₃</code> phân hủy hết, nó tạo ra <code>0.30 × 56 = 16.8 g CaO</code>. Tổng khối lượng chất rắn nằm lại trong chén là <code>16.8 g (CaO) + 10.0 g (tạp) = 26.8 g</code>, và độ giảm là <code>40.0 − 26.8 = 13.2 g</code> (khớp 100% từng con số của đề!).</li>
              <li><b>Kiểm tra giới hạn vật lí:</b> <code>0% &lt; 75% &lt; 100%</code> (đúng thực tế quặng đá vôi tự nhiên có lẫn đất sét/cát).</li>
              <li><b>Kết luận:</b> Phần trăm khối lượng của <code>CaCO₃</code> trong mẫu đá vôi ban đầu bằng <code>75%</code>.</li>
            </ul>
      `
        },
        {
          tab: 'Cách 2: Tăng giảm khối lượng mol',
          title: 'Phương pháp tăng giảm khối lượng pha rắn (ΔM = 44 g/mol) và bóc tách trực tiếp bã rắn',
          bodyHtml: `
            <p><b>Bước 1 (Áp dụng phương pháp tăng giảm khối lượng mol trên pha rắn):</b> Nhìn vào sơ đồ chuyển hóa pha rắn <code>1 mol CaCO₃ (100 g rắn) ⟶ 1 mol CaO (56 g rắn)</code>, ta thấy cứ <code>1 mol</code> <code>CaCO₃</code> bị nhiệt phân thì khối lượng pha rắn hụt đi đúng một lượng <code>ΔM<sub>rắn</sub> = 100 − 56 = 44 g/mol</code>. Thực tế pha rắn hụt đi <code>13.2 g</code>, nên số mol <code>CaCO₃</code> phản ứng là <code>n = 13.2 ÷ 44 = 0.30 mol</code> (tức <code>m(CaCO₃) = 30.0 g</code>).</p>
            <p><b>Bước 2 (Bóc tách trực tiếp khối lượng tạp chất trơ từ 26.8 g bã rắn):</b> Lượng vôi sống <code>CaO</code> nằm trong bã rắn là <code>m(CaO) = 0.30 × 56 = 16.8 g</code>. Lấy tổng khối lượng bã rắn trừ đi lượng <code>CaO</code> tìm được ngay lượng tạp chất trơ không đổi để khép kín thành phần mẫu đầu:</p>
            <div class="math-block">m<sub>tạp</sub> = 26.8 − 16.8 = 10.0 g ⟹ %m(CaCO₃) = ${H.frac('m(CaCO₃)', 'm(CaCO₃) + m<sub>tạp</sub>')} × 100% = ${H.frac('30.0', '30.0 + 10.0')} × 100% = 75%</div>
            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 dùng Bảo toàn Khối lượng tổng thể rất ngắn gọn khi chỉ có 1 khí bay ra; trong khi tư duy <b>Tăng giảm khối lượng mol pha rắn (<code>ΔM</code>)</b> ở Cách 2 phát huy uy lực tuyệt đối ở các bài toán nung hỗn hợp phức tạp mà chất rắn vừa hấp thụ thêm oxi vừa nhả khí khác (ví dụ nung quặng pirit <code>4FeS₂ + 11O₂ ⟶ 2Fe₂O₃ + 8SO₂</code>, nơi <code>ΔM</code> tính trực tiếp từ hiệu số khối lượng mol hai chất rắn mà không cần cộng trừ qua nhiều khí!).</p>
      `
        }
      ],
      finalAnswerHtml: 'Phần trăm khối lượng của <code>CaCO₃</code> nguyên chất trong mẫu đá vôi là <code>75%</code>.',
      answerCalcHtml: `<code>m<sub>đá vôi</sub> = 26.8 + 13.2 = 40.0 g; n(CaCO₃) = n(CO₂) = 13.2 ÷ 44 = 0.30 mol ⟹ m(CaCO₃) = 30.0 g ⟹ %m(CaCO₃) = (30.0 ÷ 40.0) × 100% = 75%</code>.`,
      answerVerifyHtml: `Kiểm toán cân bằng vật chất hai chiều: trước nung có <code>30.0 g CaCO₃ + 10.0 g tạp = 40.0 g</code>; sau nung có <code>(0.30 × 56 = 16.8 g CaO) + 10.0 g tạp = 26.8 g rắn</code> và <code>0.30 × 44 = 13.2 g CO₂</code> bay hơi; tổng sau phản ứng <code>26.8 + 13.2 = 40.0 g</code> (khớp 100%).`,
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Chia nhầm cho khối lượng rắn sau nung 26.8 g thay vì khối lượng mẫu đầu 40.0 g):</b> Tính đúng <code>m(CaCO₃) = 30.0 g</code> nhưng vội vàng lấy <code>30.0 ÷ 26.8 × 100%</code> (dẫn tới đáp số sai phi vật lí <code>111.94% &gt; 100%</code>!).</li><li><b>Bẫy 2 (Trừ ngược khi tìm khối lượng mẫu ban đầu):</b> Thấy chữ "giảm <code>13.2 g</code>" liền lấy <code>26.8 − 13.2 = 13.6 g</code> làm khối lượng ban đầu thay vì phải cộng hoàn trả lượng khí đã mất <code>26.8 + 13.2 = 40.0 g</code>.</li><li><b>Bẫy 3 (Quên sự tồn tại của tạp chất trơ, gán toàn bộ 26.8 g bã rắn là CaO):</b> Lấy <code>26.8 ÷ 56 = 0.4786 mol</code> để suy ra <code>47.86 g CaCO₃</code> (dẫn tới mâu thuẫn hoàn toàn với lượng <code>CO₂</code> thực tế thoát ra!).</li></ul>`,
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi hòa tan hỗn hợp hai kim loại <code>Mg</code> và <code>Fe</code> vào dung dịch axit <code>HCl</code> dư rồi cô cạn trong khí trơ, nếu loay hoay lập hệ phương trình giải số mol từng kim loại thì mới chỉ là tư duy đại số thông thường (và sẽ bế tắc ngay nếu hỗn hợp có 3–4 kim loại!). Nhìn sâu vào bản chất cấu tạo chất: <b>muối clorua khan</b> thu được ở đáy chén cô cạn đơn giản là phần <i>khung kim loại ban đầu</i> (<code>10.4 g</code>) gắn thêm các <i>gốc clorua <code>Cl⁻</code></i> lấy từ phần <code>HCl</code> đã tham gia phản ứng (còn nước và lượng <code>HCl</code> dư dễ bay hơi đã bị đuổi sạch khi cô cạn, môi trường khí trơ giữ cho muối sắt(II) <code>FeCl₂</code> không bị oxi hóa bởi không khí).</p>
        <ol>
          <li><b>Mở khóa 1 (Truy vết dòng đi của nguyên tử Hiđro):</b> Toàn bộ nguyên tử <code>H</code> trong phần axit <code>HCl</code> đã phản ứng đều gom hết vào bọt khí <code>H₂</code> thoát ra (<code>2HCl ⟶ H₂↑</code>), nên lượng axit thực sự tham gia tạo muối luôn khóa chặt theo <code>n(HCl<sub>pư</sub>) = 2 × n(H₂)</code>.</li>
          <li><b>Mở khóa 2 (Áp dụng Bảo toàn nguyên tố Clo hoặc Bảo toàn khối lượng):</b> Mỗi phân tử <code>HCl</code> phản ứng để lại đúng <code>1</code> gốc <code>Cl⁻</code> trong muối khan, do đó <code>n(Cl⁻<sub>trong muối</sub>) = n(HCl<sub>pư</sub>) = 2 × n(H₂)</code>.</li>
          <li><b>Mở khóa 3 (Cộng gộp trực tiếp khối lượng muối khan):</b> Lấy tổng khối lượng hỗn hợp kim loại cộng với tổng khối lượng gốc <code>Cl⁻</code> (hoặc <code>m<sub>KL</sub> + m(HCl<sub>pư</sub>) − m(H₂)</code>) để ra ngay đáp số bất chấp tỉ lệ trộn hai kim loại.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện hòa tan – cô cạn, Khối lượng mol &amp; Vai trò điều kiện thực nghiệm):</b></p>
          <ul>
            <li>Tổng khối lượng hỗn hợp bột hai kim loại ban đầu: <code>m<sub>KL</sub> = m(Mg) + m(Fe) = 10.4 g</code>.</li>
            <li>Lượng khí hiđro thoát ra sau khi kim loại tan hoàn toàn trong <code>HCl</code> dư: <code>n(H₂) = 0.30 mol</code>.</li>
            <li>Khối lượng mol các chất/gốc từ nguyên tử khối (<code>H = 1, Mg = 24, Cl = 35.5, Fe = 56</code>): <code>M(H₂) = 2 × 1 = 2 g/mol</code>; <code>M(Cl) = 35.5 g/mol</code>; <code>M(HCl) = 1 + 35.5 = 36.5 g/mol</code>; <code>M(MgCl₂) = 24 + 2 × 35.5 = 95 g/mol</code>; <code>M(FeCl₂) = 56 + 2 × 35.5 = 127 g/mol</code>.</li>
            <li>Ý nghĩa điều kiện cô cạn trong khí trơ: axit <code>HCl</code> là chất khí hòa tan nên phần <code>HCl</code> lấy dư bay hơi hết cùng hơi nước khi đun khô; khí trơ ngăn không cho <code>O₂</code> không khí oxi hóa <code>FeCl₂</code>, đảm bảo chất rắn khan cuối cùng chỉ gồm đúng <code>MgCl₂</code> và <code>FeCl₂</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Xác định rõ hệ phản ứng sạch tạo muối clorua khan (<code>MgCl₂, FeCl₂</code>) từ <code>10.4 g</code> kim loại và giải phóng <code>0.30 mol H₂</code>.</p>

          <p><b>Bước 2 (Viết phương trình hóa học, Bảo toàn nguyên tố Hiđro &amp; Bảo toàn khối lượng):</b> Với dung dịch <code>HCl</code>, cả magie và sắt đều thể hiện hóa trị II theo hai phương trình hóa học hoàn toàn:</p>
          <div class="math-block">Mg(r) + 2HCl(dd) ${H.rxn('')} MgCl₂(dd) + H₂(k)↑ &nbsp;&nbsp;;&nbsp;&nbsp; Fe(r) + 2HCl(dd) ${H.rxn('')} FeCl₂(dd) + H₂(k)↑</div>
          <p>Xét riêng phần lượng chất <code>HCl<sub>phản ứng</sub></code> vừa đủ đã tác dụng với hai kim loại (không tính phần <code>HCl</code> dư vì phần dư không đổi và bay hơi hết lúc cô cạn):</p>
          <ul>
            <li><b>Định luật Bảo toàn Nguyên tố Hiđro:</b> Toàn bộ nguyên tử <code>H</code> trong <code>HCl<sub>phản ứng</sub></code> chuyển 100% thành khí <code>H₂</code>, nên <code>n(HCl<sub>phản ứng</sub>) = 2 × n(H₂)</code>.</li>
            <li><b>Định luật Bảo toàn Khối lượng cho lượng chất phản ứng:</b> Tổng khối lượng kim loại và axit đã phản ứng bằng tổng khối lượng muối clorua khan và khí hiđro sinh ra:</li>
          </ul>
          <div class="math-block">m<sub>KL</sub> + m(HCl<sub>phản ứng</sub>) = m<sub>muối khan</sub> + m(H₂) ⟺ m<sub>muối khan</sub> = m<sub>KL</sub> + m(HCl<sub>phản ứng</sub>) − m(H₂)</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập được hệ thức bảo toàn tổng quát tính trực tiếp <code>m<sub>muối khan</sub></code> mà không phụ thuộc tỉ lệ từng kim loại.</p>

          <p><b>Bước 3 (Biến đổi tính toán tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính số mol và khối lượng <code>HCl</code> đã thực sự tham gia phản ứng tạo muối, cùng khối lượng khí <code>H₂</code> bay ra:</p>
          <div class="math-block">n(HCl<sub>phản ứng</sub>) = 2 × 0.30 mol = 0.60 mol ⟹ m(HCl<sub>phản ứng</sub>) = 0.60 mol × 36.5 g/mol = 21.90 g</div>
          <div class="math-block">m(H₂) = 0.30 mol × 2 g/mol = 0.60 g</div>
          <p>Thay các giá trị khối lượng vừa tìm được vào phương trình Bảo toàn Khối lượng ở Bước 2:</p>
          <div class="math-block">m<sub>muối khan</sub> = 10.4 g + 21.90 g − 0.60 g = 32.30 g − 0.60 g = 31.7 g</div>
          <p>(Cũng có thể nhìn gọn theo cấu tạo ion của muối: <code>m<sub>muối khan</sub> = m<sub>KL</sub> + m(Cl⁻) = 10.4 + 0.60 × 35.5 = 10.4 + 21.3 = 31.7 g</code>).</p>
          <p>✅ <b>Chốt Bước 3:</b> Tổng khối lượng hỗn hợp muối clorua khan thu được bằng chính xác <code>m = 31.7 g</code>.</p>

          <p><b>Bước 4 (Kiểm tra tính khả thi vật lí của hỗn hợp kim loại gốc &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra khối lượng mol trung bình của hai kim loại:</b> Vì cả <code>Mg</code> và <code>Fe</code> đều hóa trị II nên tổng số mol hai kim loại bằng <code>n<sub>KL</sub> = n(H₂) = 0.30 mol</code>. Khối lượng mol trung bình <code>M̄<sub>KL</sub> = 10.4 ÷ 0.30 ≈ 34.67 g/mol</code> nằm hoàn toàn bên trong khoảng <code>(24; 56)</code>, chứng tỏ hỗn hợp <code>Mg – Fe</code> tồn tại thực với số mol dương hợp lệ!</li>
            <li><b>Kiểm tra cân bằng hai vế phản ứng:</b> Vế trái <code>10.4 + 21.90 = 32.30 g</code>; vế phải <code>31.70 + 0.60 = 32.30 g</code> (khớp tuyệt đối).</li>
            <li><b>Kết luận:</b> Tổng khối lượng muối clorua khan thu được là <code>31.7 g</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập hệ phương trình đại số giải trực tiếp số mol từng kim loại):</b> Gọi <code>x = n(Mg)</code> và <code>y = n(Fe)</code> (đơn vị: <code>mol</code>; <code>x, y &gt; 0</code>) có trong <code>10.4 g</code> hỗn hợp. Theo tỉ lệ <code>1 : 1</code> của hai phương trình sinh khí <code>H₂</code> và tổng khối lượng kim loại, ta có hệ hai phương trình hai ẩn:</p>
          <div class="math-block">x + y = 0.30 &nbsp;(1) &nbsp;&nbsp;và&nbsp;&nbsp; 24x + 56y = 10.4 &nbsp;(2)</div>
          <p><b>Bước 2 (Giải hệ tìm x, y và cộng khối lượng từng muối riêng biệt):</b> Nhân phương trình <code>(1)</code> với <code>24</code> được <code>24x + 24y = 7.2</code>, lấy phương trình <code>(2)</code> trừ đi vế theo vế: <code>32y = 10.4 − 7.2 = 3.2 ⟹ y = 0.10 mol Fe</code>, suy ra <code>x = 0.30 − 0.10 = 0.20 mol Mg</code>. Tính tổng khối lượng hai muối clorua khan:</p>
          <div class="math-block">m = m(MgCl₂) + m(FeCl₂) = 0.20 × (24 + 71) + 0.10 × (56 + 71) = 0.20 × 95 + 0.10 × 127 = 19.0 + 12.7 = 31.7 g</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai lộ trình độc lập cho kết quả trùng khít <code>31.7 g</code>! Trong phòng thi Olympiad, <b>Cách 1</b> (Bảo toàn nguyên tố + Bảo toàn khối lượng) nhanh gấp ba lần và giải được cả bài toán nâng cao cho hỗn hợp <i>4–5 kim loại</i> (<code>Mg, Al, Zn, Fe, Ni</code>) nơi hệ phương trình đại số bị thiếu dữ kiện không giải riêng từng kim loại được; còn <b>Cách 2</b> rất hữu ích khi đề hỏi thêm phần trăm khối lượng của riêng <code>FeCl₂</code> trong hỗn hợp muối.</p>
      `,
        finalAnswerHtml: 'Tổng khối lượng muối clorua khan thu được là <code>31.7 g</code>.',
        answerCalcHtml: `<code>n(Cl⁻) = n(HCl<sub>pư</sub>) = 2 × n(H₂) = 2 × 0.30 = 0.60 mol ⟹ m<sub>muối khan</sub> = m<sub>KL</sub> + m(Cl⁻) = 10.4 + 0.60 × 35.5 = 10.4 + 21.3 = 31.7 g</code>.`,
        answerVerifyHtml: `Giải riêng từng kim loại được <code>0.20 mol Mg</code> (<code>4.8 g</code>) và <code>0.10 mol Fe</code> (<code>5.6 g</code>, tổng <code>10.4 g</code>); tạo thành <code>0.20 × 95 = 19.0 g MgCl₂</code> và <code>0.10 × 127 = 12.7 g FeCl₂</code>; cộng lại <code>19.0 + 12.7 = 31.7 g</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy phản ứng vô cơ &amp; bảo toàn của Bài 2</div><ul><li><b>Bẫy 1 (Quên hệ số tỉ lượng 2 khi đổi từ số mol khí H₂ sang số mol gốc Cl⁻):</b> Viết nhầm <code>n(Cl⁻) = n(H₂) = 0.30 mol</code> rồi tính <code>10.4 + 0.30 × 35.5</code> (dẫn tới đáp số sai <code>21.05 g</code>). Hãy nhớ <code>1</code> phân tử <code>H₂</code> chứa <code>2</code> nguyên tử <code>H</code> nên phải tương ứng với <code>2</code> gốc <code>Cl⁻</code>!</li><li><b>Bẫy 2 (Ngộ nhận Fe tác dụng với dung dịch HCl tạo muối sắt(III) FeCl₃):</b> Ion <code>H⁺</code> trong <code>HCl</code> chỉ oxi hóa được sắt lên mức sắt(II) <code>FeCl₂</code>; nếu giải ra <code>0.10 mol Fe</code> rồi nhân nhầm với <code>M(FeCl₃) = 162.5 g/mol</code> sẽ bị dư khối lượng clo (dẫn tới đáp số sai <code>35.25 g</code>).</li><li><b>Bẫy 3 (Cộng nhầm khối lượng khí H₂ thay vì trừ đi trong Bảo toàn Khối lượng):</b> Viết <code>10.4 + 21.9 + 0.6</code> thay vì trừ lượng khí thoát khỏi dung dịch (dẫn tới đáp số sai <code>32.9 g</code>).</li></ul>`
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Theo Định luật Avogadro, ở cùng điều kiện nhiệt độ và áp suất, các thể tích khí bằng nhau luôn chứa cùng một số lượng phân tử, bất kể phân tử đó nhỏ hay lớn. Nhờ vậy, <b>tỉ khối</b> <code>d<sub>X/H₂</sub> = 20</code> chính là phép cân so sánh trực tiếp cho biết <code>1 mol</code> hỗn hợp khí <code>X</code> nặng gấp <code>20</code> lần <code>1 mol</code> phân tử khí hiđro <code>H₂</code> (<code>2 g/mol</code>). Sai lầm chí mạng của thí sinh mới học là nhầm "khí hiđro" (phân tử hai nguyên tử <code>H₂</code>, <code>M = 2</code>) với "nguyên tử hiđro" (<code>H = 1</code>), hoặc tìm đúng số mol khí <code>CO₂</code> nhưng quên nhân phân tử khối <code>44 g/mol</code> ở bước kết luận cuối.</p>
        <ol>
          <li><b>Mở khóa 1 (Chuyển tỉ khối thành khối lượng mol trung bình và tổng khối lượng):</b> Nhân tỉ khối <code>20</code> với phân tử khối khí chuẩn <code>M(H₂) = 2 g/mol</code> được <code>M̄<sub>X</sub> = 40 g/mol</code>, từ đó khóa ngay tổng khối lượng cả bình khí <code>m<sub>X</sub> = 0.80 × 40 = 32.0 g</code>.</li>
          <li><b>Mở khóa 2 (Thiết lập hệ hai phương trình bảo toàn số mol và khối lượng):</b> Đặt ẩn số mol <code>a = n(CO)</code> (<code>28 g/mol</code>) và <code>b = n(CO₂)</code> (<code>44 g/mol</code>) để giải chính xác lượng từng khí trong hỗn hợp.</li>
          <li><b>Mở khóa 3 (Quy đổi riêng thành phần mục tiêu ra gam):</b> Nhân số mol <code>b = n(CO₂)</code> với <code>44 g/mol</code> và kiểm tra tổng khối lượng hai khí khớp <code>32.0 g</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện bình khí, Khối lượng mol phân tử &amp; Đặt ẩn số mol):</b></p>
          <ul>
            <li>Tổng lượng chất của hỗn hợp khí <code>X</code> trong bình kín: <code>n<sub>X</sub> = 0.80 mol</code>.</li>
            <li>Tỉ khối của hỗn hợp khí <code>X</code> đối với khí hiđro (<code>H₂</code>) ở cùng điều kiện <code>(T, P)</code>: <code>d<sub>X/H₂</sub> = 20</code> (đại lượng không đơn vị).</li>
            <li>Khối lượng mol phân tử từ nguyên tử khối (<code>H = 1, C = 12, O = 16</code>): khí chuẩn hiđro tồn tại dạng phân tử hai nguyên tử <code>M(H₂) = 2 × 1 = 2 g/mol</code>; cacbon monoxit <code>M(CO) = 12 + 16 = 28 g/mol</code>; cacbon đioxit <code>M(CO₂) = 12 + 2 × 16 = 44 g/mol</code>.</li>
            <li>Gọi <code>a</code> và <code>b</code> (đơn vị: <code>mol</code>; điều kiện: <code>0 &lt; a, b &lt; 0.80</code>) lần lượt là số mol của khí <code>CO</code> và khí <code>CO₂</code> trong bình.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Xác lập chuẩn phân tử khối ba khí <code>M(H₂) = 2 g/mol</code>, <code>M(CO) = 28 g/mol</code>, <code>M(CO₂) = 44 g/mol</code> và hai ẩn số mol dương <code>a, b</code>.</p>

          <p><b>Bước 2 (Áp dụng công thức tỉ khối chất khí Avogadro &amp; Hệ bảo toàn số mol – khối lượng):</b> Vì tỉ khối được đo ở cùng điều kiện nhiệt độ và áp suất (nơi hai khí không phản ứng hóa học với nhau ở nhiệt độ thường), công thức tỉ khối liên hệ trực tiếp khối lượng mol trung bình <code>M̄<sub>X</sub></code> với tổng khối lượng <code>m<sub>X</sub></code> của hỗn hợp hai khí:</p>
          <div class="math-block">d<sub>X/H₂</sub> = ${H.frac('M̄<sub>X</sub>', 'M(H₂)')} ⟹ M̄<sub>X</sub> = d<sub>X/H₂</sub> × M(H₂) &nbsp;&nbsp;;&nbsp;&nbsp; m<sub>X</sub> = n<sub>X</sub> × M̄<sub>X</sub></div>
          <p>Kết hợp bảo toàn tổng số mol phân tử khí và bảo toàn tổng khối lượng của hai khí thành phần, ta lập được hệ phương trình tường minh:</p>
          <div class="math-block">a + b = n<sub>X</sub> &nbsp;(1) &nbsp;&nbsp;&nbsp;và&nbsp;&nbsp;&nbsp; 28a + 44b = m<sub>X</sub> &nbsp;(2)</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập đầy đủ cầu nối từ tỉ khối <code>d<sub>X/H₂</sub></code> sang hệ hai phương trình tuyến tính theo <code>a = n(CO)</code> và <code>b = n(CO₂)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính khối lượng mol trung bình <code>M̄<sub>X</sub></code> và tổng khối lượng <code>m<sub>X</sub></code> của <code>0.80 mol</code> hỗn hợp:</p>
          <div class="math-block">M̄<sub>X</sub> = 20 × 2 g/mol = 40 g/mol &nbsp;(thỏa mãn 28 &lt; 40 &lt; 44) ⟹ m<sub>X</sub> = 0.80 mol × 40 g/mol = 32.0 g</div>
          <p>Từ phương trình <code>(1)</code> rút <code>a = 0.80 − b</code> rồi thế vào phương trình <code>(2)</code> để giải tìm trực tiếp <code>b = n(CO₂)</code>:</p>
          <div class="math-block">28(0.80 − b) + 44b = 32.0 ⟹ 22.4 − 28b + 44b = 32.0 ⟹ 16b = 32.0 − 22.4 = 9.6 ⟹ b = ${H.frac('9.6', '16')} = 0.60 mol</div>
          <p>(Suy ra số mol khí <code>CO</code> là <code>a = 0.80 − 0.60 = 0.20 mol</code>). Nhân <code>b = 0.60 mol</code> với phân tử khối <code>M(CO₂) = 44 g/mol</code> để tìm khối lượng riêng của khí <code>CO₂</code>:</p>
          <div class="math-block">m(CO₂) = 0.60 mol × 44 g/mol = 26.4 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Hỗn hợp chứa <code>0.60 mol</code> khí <code>CO₂</code>, ứng với khối lượng chính xác <code>m(CO₂) = 26.4 g</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra tỉ khối hỗn hợp &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại tổng khối lượng và tỉ khối:</b> Khối lượng của <code>0.20 mol CO</code> là <code>0.20 × 28 = 5.6 g</code>. Cộng với <code>26.4 g CO₂</code> được tổng khối lượng <code>5.6 + 26.4 = 32.0 g</code> trên tổng số mol <code>0.20 + 0.60 = 0.80 mol</code> ⇒ <code>M̄<sub>X</sub> = 32.0 ÷ 0.80 = 40.0 g/mol</code> ⇒ <code>d<sub>X/H₂</sub> = 40.0 ÷ 2 = 20</code> (khớp 100% giả thiết!).</li>
            <li><b>Kiểm tra tính hợp lí của tỉ lệ:</b> Vì <code>M̄<sub>X</sub> = 40</code> nằm sát mốc <code>44</code> (<code>CO₂</code>) hơn hẳn mốc <code>28</code> (<code>CO</code>), lượng <code>CO₂</code> phải áp đảo lượng <code>CO</code> — kết quả <code>0.60 mol &gt; 0.20 mol</code> hoàn toàn chính xác.</li>
            <li><b>Kết luận:</b> Khối lượng của riêng khí <code>CO₂</code> trong hỗn hợp <code>X</code> là <code>26.4 g</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Góc nhìn quy tắc đường chéo mol khí &amp; Chênh lệch nguyên tử Oxi):</b> Ta có thể nhẩm tỉ lệ mol hai khí không cần giải hệ bằng quy tắc đòn bẩy quanh <code>M̄<sub>X</sub> = 40 g/mol</code>: khoảng cách tới <code>CO (28)</code> là <code>40 − 28 = 12</code>, khoảng cách tới <code>CO₂ (44)</code> là <code>44 − 40 = 4</code>. Độc đáo hơn nữa dưới góc nhìn cấu tạo phân tử: cả <code>CO</code> và <code>CO₂</code> đều có mặt nạ nền là <code>1</code> nhóm <code>CO (28 g/mol)</code>, riêng mỗi phân tử <code>CO₂</code> "cõng" thêm đúng <code>1</code> nguyên tử <code>O (16 g/mol)</code>!</p>
          <p><b>Bước 2 (Tính trực tiếp số mol CO₂ qua phần khối lượng Oxi dôi ra):</b> Nếu cả <code>0.80 mol</code> hỗn hợp chỉ toàn là <code>CO</code> thì bình khí chỉ nặng <code>0.80 × 28 = 22.4 g</code>. Phần khối lượng thực tế dôi ra (<code>32.0 − 22.4 = 9.6 g</code>) chính là khối lượng của các nguyên tử <code>O</code> phụ thêm nằm trong <code>CO₂</code>:</p>
          <div class="math-block">n(CO₂) = ${H.frac('m<sub>X</sub> − 28 × n<sub>X</sub>', '44 − 28')} = ${H.frac('32.0 − 22.4', '16')} = ${H.frac('9.6', '16')} = 0.60 mol ⟹ m(CO₂) = 0.60 × 44 = 26.4 g</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Phép thế đại số ở Cách 1 thực chất dẫn tới đúng phép chia <code>9.6 ÷ 16</code> của Cách 2, nhưng tư duy <b>"tách phần nền chung <code>CO (28)</code> + phần dôi nguyên tử <code>O (16)</code>"</b> ở Cách 2 cực kỳ lợi hại trong đề thi Olympiad khi hỗn hợp mở rộng lên <b>3 khí</b> gồm <code>N₂, CO và CO₂</code>! Vì <code>M(N₂) = M(CO) = 28 g/mol</code>, hệ 3 ẩn thông thường không giải được từng khí <code>N₂, CO</code> nhưng Cách 2 vẫn bóc tách ra <code>m(CO₂) = 26.4 g</code> trong một dòng duy nhất!</p>
      `,
        finalAnswerHtml: 'Khối lượng của riêng khí <code>CO₂</code> trong hỗn hợp <code>X</code> là <code>26.4 g</code>.',
        answerCalcHtml: `<code>M̄<sub>X</sub> = 20 × 2 = 40 g/mol ⟹ n(CO₂) = 0.80 × (40 − 28) ÷ (44 − 28) = 0.80 × 12 ÷ 16 = 0.60 mol ⟹ m(CO₂) = 0.60 × 44 = 26.4 g</code>.`,
        answerVerifyHtml: `Kiểm chứng toàn phần: <code>n(CO) = 0.80 − 0.60 = 0.20 mol</code> (<code>5.6 g</code>) và <code>n(CO₂) = 0.60 mol</code> (<code>26.4 g</code>); tổng khối lượng <code>5.6 + 26.4 = 32.0 g</code>; tỉ khối <code>(32.0 ÷ 0.80) ÷ 2 = 40 ÷ 2 = 20</code> (khớp tuyệt đối).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy tỉ khối chất khí thường gặp ở Bài 3</div><ul><li><b>Bẫy 1 (Quên nhân phân tử khối khí chuẩn H₂ = 2 g/mol):</b> Nhầm khí hiđro <code>H₂</code> với nguyên tử <code>H = 1</code> nên gán luôn <code>M̄<sub>X</sub> = 20 g/mol</code>, nhỏ hơn cả phân tử khối nhỏ nhất của hỗn hợp là <code>M(CO) = 28 g/mol</code> khiến hệ phương trình ra số mol âm vô nghiệm!</li><li><b>Bẫy 2 (Đảo ngược tỉ lệ đường chéo số mol):</b> Chia tỉ lệ <code>n(CO) : n(CO₂) = 3 : 1</code> thay vì <code>1 : 3</code>, tính ra <code>n(CO₂) = 0.20 mol</code> rồi nhân <code>44</code> (dẫn tới đáp số sai <code>8.8 g</code>).</li><li><b>Bẫy 3 (Trả lời nhầm khối lượng CO hoặc dừng ở số mol CO₂):</b> Giải xong <code>b = 0.60 mol</code> liền điền luôn <code>0.6</code>, hoặc nhân nhầm sang <code>m(CO) = 0.20 × 28</code> (dẫn tới đáp số sai <code>0.6</code> hoặc <code>5.6 g</code>).</li></ul>`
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán mở cánh cửa bước vào tư duy <b>Quy đổi nguyên tố</b> trứ danh của Hóa học Olympiad Việt Nam &amp; Quốc tế! Một học sinh giải theo lối mòn sẽ đặt 3 ẩn <code>x, y, z</code> cho số mol của 3 oxit <code>FeO, Fe₃O₄, Fe₂O₃</code> rồi lập tức hoảng hốt vì đề chỉ cho 2 con số khối lượng (<code>16.8 g Fe</code> và <code>22.4 g</code> hỗn hợp <code>Y</code>) — hệ 2 phương trình 3 ẩn có vô số nghiệm! Thế nhưng thể tích axit <code>HCl</code> cần dùng lại là một con số <i>duy nhất bất biến</i>, bởi vì dù sắt và oxi sắp xếp thành <code>FeO, Fe₃O₄</code> hay <code>Fe₂O₃</code> theo bất kỳ tỉ lệ nào, khi tan vừa đủ trong <code>HCl</code> không sinh khí, bản chất duy nhất diễn ra đối với nguyên tố oxi chỉ là <b>mỗi nguyên tử <code>O</code> trong oxit bắt đúng <code>2</code> nguyên tử <code>H</code> của <code>2</code> phân tử <code>HCl</code> để tạo thành <code>1</code> phân tử nước <code>H₂O</code></b>!</p>
        <ol>
          <li><b>Mở khóa 1 (Bóc tách riêng lượng nguyên tử Oxi nằm trong hỗn hợp oxit Y):</b> Dùng Định luật Bảo toàn Khối lượng cho chặng đốt sắt (<code>m<sub>Y</sub> = m<sub>Fe</sub> + m<sub>O</sub></code>) để tìm ngay khối lượng và số mol nguyên tử <code>O</code> đã hóa hợp với sắt, hoàn toàn bỏ qua công thức riêng của từng oxit.</li>
          <li><b>Mở khóa 2 (Khóa tỉ lệ bất biến giữa HCl và nguyên tử O của oxit):</b> Bảo toàn nguyên tố Oxi và Hiđro trong phản ứng trung hòa oxit kim loại tạo muối và nước cho ta cầu nối vàng: <code>n(H₂O) = n(O<sub>oxit</sub>)</code> và <code>n(HCl) = 2 × n(H₂O) = 2 × n(O<sub>oxit</sub>)</code>.</li>
          <li><b>Mở khóa 3 (Quy đổi nồng độ mol sang thể tích chuẩn mL):</b> Chia số mol <code>HCl</code> cho nồng độ <code>2.0 M</code> để ra thể tích theo <code>L</code>, rồi nhân hệ số <code>1000 mL/L</code> sang đúng đơn vị đề yêu cầu.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện hai giai đoạn, Đổi đơn vị chuẩn &amp; Kiểm tra số mol sắt):</b></p>
          <ul>
            <li>Giai đoạn 1 (Oxi hóa sắt): Đốt <code>m(Fe) = 16.8 g</code> bột sắt (<code>M(Fe) = 56 g/mol ⟹ n(Fe) = 16.8 ÷ 56 = 0.30 mol</code>) thu được <code>m(Y) = 22.4 g</code> hỗn hợp rắn <code>Y</code> chỉ gồm 3 oxit <code>FeO, Fe₃O₄, Fe₂O₃</code> (tức trong <code>Y</code> chỉ chứa hai nguyên tố duy nhất là <code>Fe</code> và <code>O</code>).</li>
            <li>Giai đoạn 2 (Hòa tan bằng axit): Dùng vừa đủ dung dịch <code>HCl</code> có nồng độ mol <code>C<sub>M</sub> = 2.0 M = 2.0 mol/L</code> tạo dung dịch chỉ chứa các muối sắt clorua (<code>FeCl₂, FeCl₃</code>) và nước <code>H₂O</code> (không có khí thoát ra).</li>
            <li>Nguyên tử khối, khối lượng mol và hệ số đổi đơn vị thể tích: <code>M(O) = 16 g/mol</code>, <code>M(H) = 1 g/mol</code>, <code>M(Cl) = 35.5 g/mol</code>, <code>M(HCl) = 1 + 35.5 = 36.5 g/mol</code>, <code>M(H₂O) = 2 × 1 + 16 = 18 g/mol</code>; <code>1 L = 1000 mL</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Quy hỗn hợp 3 oxit <code>Y</code> (<code>22.4 g</code>) về hai thành phần nguyên tố cấu tạo là <code>Fe</code> (<code>16.8 g</code>, tức <code>0.30 mol</code>) và <code>O</code> chưa biết.</p>

          <p><b>Bước 2 (Áp dụng Bảo toàn Khối lượng &amp; Bảo toàn Nguyên tố O, H cho phản ứng hòa tan oxit):</b> Quan sát cả ba phương trình hóa học hòa tan từng oxit sắt trong dung dịch <code>HCl</code> vừa đủ:</p>
          <div class="math-block">FeO + 2HCl ${H.rxn('')} FeCl₂ + H₂O &nbsp;;&nbsp; Fe₂O₃ + 6HCl ${H.rxn('')} 2FeCl₃ + 3H₂O &nbsp;;&nbsp; Fe₃O₄ + 8HCl ${H.rxn('')} FeCl₂ + 2FeCl₃ + 4H₂O</div>
          <ul>
            <li><b>Điều kiện áp dụng bất biến tỉ lượng:</b> Vì hỗn hợp <code>Y</code> chỉ gồm các oxit (không còn <code>Fe</code> kim loại dư nên không sinh khí <code>H₂</code>!) và <code>HCl</code> không có phản ứng oxi hóa – khử sinh khí với các oxit sắt này, nên 100% nguyên tử <code>O</code> trong <code>Y</code> chuyển hết vào <code>H₂O</code>, và 100% nguyên tử <code>H</code> trong <code>HCl</code> phản ứng cũng chuyển hết vào <code>H₂O</code>.</li>
            <li>Do mỗi phân tử <code>H₂O</code> chứa <code>1</code> nguyên tử <code>O</code> và <code>2</code> nguyên tử <code>H</code> (lấy từ <code>2</code> phân tử <code>HCl</code>), ta luôn có chuỗi bảo toàn tuyệt đối:</li>
          </ul>
          <div class="math-block">m(O<sub>trong Y</sub>) = m(Y) − m(Fe) &nbsp;&nbsp;⟹&nbsp;&nbsp; n(H₂O) = n(O<sub>trong Y</sub>) &nbsp;&nbsp;⟹&nbsp;&nbsp; n(HCl) = 2 × n(H₂O) = 2 × n(O<sub>trong Y</sub>)</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập được đẳng thức bản chất <code>n(HCl) = 2 × n(O<sub>trong Y</sub>)</code> đúng cho mọi tỉ lệ trộn của ba oxit sắt.</p>

          <p><b>Bước 3 (Biến đổi tính toán tuần tự không nhảy bước &amp; Đổi đơn vị sang mL):</b> Tính khối lượng và số mol nguyên tử oxi nằm trong <code>22.4 g</code> hỗn hợp oxit <code>Y</code>:</p>
          <div class="math-block">m(O<sub>trong Y</sub>) = 22.4 g − 16.8 g = 5.6 g ⟹ n(O<sub>trong Y</sub>) = ${H.frac('5.6 g', '16 g/mol')} = 0.35 mol</div>
          <p>(Kiểm tra nhanh ngưỡng hóa trị của hỗn hợp oxit: tỉ số <code>n(O) ÷ n(Fe) = 0.35 ÷ 0.30 = 7 ÷ 6 ≈ 1.17</code> nằm lọt giữa <code>1.0</code> của <code>FeO</code> và <code>1.5</code> của <code>Fe₂O₃</code>, hoàn toàn khả thi về mặt hóa học!). Suy ra số mol <code>HCl</code> tối thiểu cần dùng và đổi thể tích dung dịch sang đơn vị <code>mL</code>:</p>
          <div class="math-block">n(HCl) = 2 × 0.35 mol = 0.70 mol ⟹ V<sub>dd HCl</sub> = ${H.frac('n(HCl)', 'C<sub>M</sub>')} = ${H.frac('0.70 mol', '2.0 mol/L')} = 0.35 L = 0.35 × 1000 mL = 350 mL</div>
          <p>✅ <b>Chốt Bước 3:</b> Thể tích dung dịch <code>HCl 2.0 M</code> tối thiểu cần dùng để hòa tan vừa hết hỗn hợp <code>Y</code> là <code>350 mL</code>.</p>

          <p><b>Bước 4 (Thử lại bằng Bảo toàn Khối lượng toàn trình hòa tan &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm toán khối lượng vế trái (Oxit + Axit):</b> <code>m(Y) + m(HCl) = 22.4 g + 0.70 mol × 36.5 g/mol = 22.4 + 25.55 = 47.95 g</code>.</li>
            <li><b>Kiểm toán khối lượng vế phải (Muối sắt clorua + Nước):</b> Muối gồm toàn bộ sắt (<code>16.8 g</code>) ghép với toàn bộ gốc <code>Cl⁻</code> (<code>0.70 × 35.5 = 24.85 g</code>) nên <code>m<sub>muối</sub> = 41.65 g</code>; nước sinh ra nặng <code>m(H₂O) = 0.35 × 18 = 6.30 g</code>. Cộng lại <code>41.65 + 6.30 = 47.95 g</code> (khớp tuyệt đối từng phần trăm gam!).</li>
            <li><b>Kết luận:</b> Thể tích dung dịch <code>HCl 2.0 M</code> tối thiểu cần dùng là <code>350 mL</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp quy đổi tương đương 3 oxit về 2 oxit biên FeO và Fe₂O₃):</b> Về mặt thành phần hợp thức, oxit sắt từ <code>Fe₃O₄</code> thực chất là hợp chất kép <code>FeO·Fe₂O₃</code> (<code>1 mol Fe₃O₄</code> tiêu tốn <code>8 mol HCl</code>, bằng đúng <code>1 mol FeO (2 HCl) + 1 mol Fe₂O₃ (6 HCl)</code>). Vì vậy, mọi hỗn hợp <code>Y</code> gồm <code>(FeO, Fe₃O₄, Fe₂O₃)</code> chứa <code>0.30 mol Fe</code> và <code>0.35 mol O</code> đều tương đương tỉ lượng tuyệt đối với hỗn hợp quy đổi chỉ gồm <code>a</code> mol <code>FeO</code> và <code>b</code> mol <code>Fe₂O₃</code>.</p>
          <p><b>Bước 2 (Giải hệ bảo toàn Fe – O tìm a, b và tính lượng HCl theo phương trình):</b> Lập hệ bảo toàn nguyên tố <code>Fe</code> và <code>O</code> cho hỗn hợp quy đổi:</p>
          <div class="math-block">a + 2b = 0.30 &nbsp;và&nbsp; a + 3b = 0.35 ⟹ b = 0.05 mol Fe₂O₃ &nbsp;;&nbsp; a = 0.20 mol FeO</div>
          <p>Tính tổng lượng axit theo hai phương trình <code>FeO + 2HCl</code> và <code>Fe₂O₃ + 6HCl</code>: <code>n(HCl) = 2a + 6b = 2(0.20) + 6(0.05) = 0.40 + 0.30 = 0.70 mol ⟹ V = (0.70 ÷ 2.0) × 1000 = 350 mL</code>.</p>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 (Quy đổi thẳng về hai nguyên tố <code>Fe + O</code>) giải bài toán thể tích axit nhanh như chớp trong 15 giây. Tuy nhiên, <b>Cách 2</b> (Quy đổi về hai oxit hóa trị rạch ròi <code>FeO + Fe₂O₃</code>) có giá trị cực lớn ở các câu phân loại HSG Cấp Tỉnh / Chuyên Hóa khi đề hỏi nối tiếp: <i>"Dung dịch sau hòa tan chứa bao nhiêu mol <code>FeCl₂</code> và bao nhiêu mol <code>FeCl₃</code>?"</i> — nhìn vào Cách 2 đọc ra ngay <code>n(FeCl₂) = a = 0.20 mol</code> và <code>n(FeCl₃) = 2b = 0.10 mol</code> mà không tốn thêm một phép tính nào!</p>
      `,
        finalAnswerHtml: 'Thể tích dung dịch <code>HCl</code> <code>2.0 M</code> tối thiểu cần dùng là <code>350 mL</code>.',
        answerCalcHtml: `<code>m(O) = 22.4 − 16.8 = 5.6 g ⟹ n(O) = 5.6 ÷ 16 = 0.35 mol ⟹ n(HCl) = 2 × n(O) = 0.70 mol ⟹ V<sub>dd HCl</sub> = (0.70 ÷ 2.0) × 1000 = 350 mL</code>.`,
        answerVerifyHtml: `Quy đổi tương đương về <code>0.20 mol FeO</code> (<code>14.4 g</code>) và <code>0.05 mol Fe₂O₃</code> (<code>8.0 g</code>, tổng đúng <code>22.4 g</code>): lượng <code>HCl</code> cần dùng là <code>0.20 × 2 + 0.05 × 6 = 0.70 mol</code>, ứng với <code>0.70 ÷ 2.0 = 0.35 L = 350 mL</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy quy đổi &amp; đơn vị thường gặp ở Bài 4</div><ul><li><b>Bẫy 1 (Chia nhầm khối lượng oxi 5.6 g cho phân tử khối O₂ = 32 mà quên nhân đôi ra số nguyên tử O):</b> Tính <code>n(O₂) = 5.6 ÷ 32 = 0.175 mol</code> rồi lấy luôn <code>n(HCl) = 2 × 0.175 = 0.35 mol</code>, làm hụt đúng một nửa lượng axit (dẫn tới đáp số sai <code>175 mL</code>).</li><li><b>Bẫy 2 (Quên đổi đơn vị thể tích từ Lít sang Mililít):</b> Tính đúng <code>V = 0.70 ÷ 2.0 = 0.35 L</code> nhưng nhập thẳng con số <code>0.35</code> vào ô trả lời có đơn vị <code>mL</code> (dẫn tới đáp số sai lệch 1000 lần: <code>0.35</code>).</li><li><b>Bẫy 3 (Gán bừa tỉ lệ n(HCl) = 2 × n(Fe) như khi sắt tạo toàn muối hóa trị II):</b> Lấy <code>n(Fe) = 0.30 mol ⟹ n(HCl) = 0.60 mol</code> mà bỏ qua phần sắt đã lên hóa trị III cần tới <code>3 Cl⁻</code> (dẫn tới đáp số sai <code>300 mL</code>).</li></ul>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 108: ĐỊNH LUẬT KHÍ BOYLE–CHARLES, TÚI KHÍ NaN₃ & THU KHÍ ĐẨY NƯỚC
       ====================================================================== */
    {
      id: 108,
      grade: 1,
      domain: 'phys',
      curriculumRank: 3,
      traditions: ['eu_cont', 'us', 'asia'],
      topic: 'Chuyên đề 03: Định Luật Khí Boyle–Charles, Túi Khí NaN₃ & Thu Khí Đẩy Nước',
      shortTitle: 'Định Luật Khí Boyle–Charles, Túi Khí NaN₃ & Thu Khí Đẩy Nước',
      title: 'Hiệu Chỉnh Áp Suất Hơi Nước Bão Hòa Khi Thu Khí O₂ Bằng Ống Đo Khí Eudiometer',
      exam: 'Chemie – die stimmt! (Đức) & Waterloo Avogadro Prep (Canada)',
      stars: 2,
      vizId: 'chem_108_gaslaw',
      vizTitle: 'Ống Đo Khí Eudiometer Đẩy Nước, Định Luật Boyle–Charles & Túi Khí NaN₃',
      vizGuideHtml: 'Điều chỉnh áp suất, nhiệt độ tuyệt đối Kelvin và độ bão hòa hơi nước để quan sát thể tích thực của chất khí lý tưởng.',
      answerUnit: 'mmol',
      answerTolerance: { value: 25, relTol: 0.008, absTol: 0.15 },
      answerPlaceholder: 'Nhập số mmol khí O₂ khô thu được...',
      acceptedAnswers: ['25', '25.0'],
      statementHtml: `
        <p>Trong thí nghiệm thu khí oxi <code>O₂</code> bằng phương pháp đẩy nước bên trong ống đo khí chia vạch (<i>Eudiometer</i>) ở nhiệt độ phòng <code>27 °C</code> (<code>T = 300 K</code>), học sinh nâng hạ ống sao cho mực nước bên trong ống ngang bằng với mực nước ngoài chậu; khi đó tổng áp suất hỗn hợp khí ẩm trong ống đúng bằng áp suất khí quyển bên ngoài <code>P<sub>tổng</sub> = 786.7 mmHg</code> và thể tích khí đọc được trên ống là <code>V = 615 mL</code> (<code>0.615 L</code>). Biết áp suất hơi nước bão hòa ở <code>27 °C</code> là <code>P(H₂O) = 26.7 mmHg</code>, quy đổi <code>1.000 atm = 760.0 mmHg</code> và hằng số khí lý tưởng <code>R = 0.0820 L·atm/(mol·K)</code>.</p>
        <p>Tính số milimol (theo đơn vị <code>mmol</code>) khí <code>O₂</code> khô thực tế thu được trong ống đo khí.</p>
      `,
      hints: [
        'Khí thu được phía trên mặt nước luôn là <b>hỗn hợp khí ẩm</b> gồm <code>O₂</code> và hơi nước bão hòa! Theo Định luật Dalton, hãy lấy <code>P<sub>tổng</sub> − P(H₂O)</code> để tìm áp suất riêng phần của riêng khí <code>O₂</code> khô.',
        'Đổi áp suất riêng phần của <code>O₂</code> khô từ <code>mmHg</code> sang <code>atm</code> (chia cho <code>760.0</code>), dùng thể tích <code>V = 0.615 L</code> và nhiệt độ tuyệt đối <code>T = 300 K</code>.',
        'Áp dụng phương trình trạng thái khí lý tưởng <code>P × V = n × R × T</code> để tìm số <code>mol</code> khí <code>O₂</code>, sau đó nhân <code>1000</code> để đổi ra <code>mmol</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Phương pháp thu khí đẩy nước vào ống úp ngược <i>Eudiometer</i> là kỹ thuật cổ điển nhất để đo thể tích các khí ít tan trong nước như <code>O₂, H₂, N₂</code>. Thế nhưng không gian khí phía trên mặt nước trong ống hoàn toàn không phải là <code>O₂</code> tinh khiết 100%! Ngay khi bọt khí sục qua cột nước ở <code>27 °C</code>, các phân tử nước lỏng lập tức bay hơi trộn lẫn vào khoảng không đó cho đến khi đạt trạng thái cân bằng bão hòa hơi nước với áp suất riêng phần <code>P(H₂O) = 26.7 mmHg</code>. Thao tác thực hành "chỉnh mực nước trong ống ngang bằng mực nước ngoài chậu" giúp triệt tiêu áp suất cột nước thủy tĩnh để đảm bảo <code>P<sub>khí trong ống</sub> = P<sub>khí quyển</sub> = 786.7 mmHg</code>; nhưng nếu bạn đem thẳng con số <code>786.7 mmHg</code> lắp vào phương trình <code>PV = nRT</code>, bạn đã đếm gộp cả số mol hơi nước thành số mol <code>O₂</code>! Bắt buộc phải dùng <b>Định luật áp suất riêng phần Dalton</b> trừ bỏ phần áp suất hơi nước trước tiên.</p>
        <ol>
          <li><b>Mở khóa 1 (Tách áp suất riêng phần của O₂ khô khỏi hơi nước bão hòa):</b> Theo Định luật Dalton, <code>P(O₂) = P<sub>tổng</sub> − P(H₂O) = 786.7 − 26.7 = 760.0 mmHg</code>, đổi sang đơn vị chuẩn khí quyển vừa đẹp tròn <code>1.000 atm</code>.</li>
          <li><b>Mở khóa 2 (Đồng bộ hóa tứ giác đơn vị P – V – T – R):</b> Để khớp với hằng số <code>R = 0.0820 L·atm/(mol·K)</code>, các đại lượng phải ở đúng hệ <code>P (atm)</code>, <code>V = 0.615 L</code> và nhiệt độ tuyệt đối <code>T = 27 + 273 = 300 K</code>.</li>
          <li><b>Mở khóa 3 (Giải phương trình trạng thái và quy đổi sang milimol):</b> Tính <code>n(O₂) = (P × V) ÷ (R × T)</code> ra đơn vị <code>mol</code> rồi nhân <code>1000</code> về đúng đơn vị <code>mmol</code> đề yêu cầu.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Định luật Dalton & PV = nRT ★',
          title: 'Trừ áp suất hơi nước bão hòa và giải phương trình trạng thái khí lý tưởng',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện ống đo khí Eudiometer &amp; Đồng bộ hóa hệ đơn vị chuẩn với hằng số R):</b></p>
            <ul>
              <li>Điều kiện cân bằng thủy tĩnh (hai mặt thoáng trong và ngoài ống ngang nhau): tổng áp suất khí ẩm trong ống bằng áp suất khí quyển <code>P<sub>tổng</sub> = 786.7 mmHg</code>.</li>
              <li>Áp suất hơi nước bão hòa ở <code>t = 27 °C</code>: <code>P(H₂O) = 26.7 mmHg</code>; hệ số đổi đơn vị: <code>1.000 atm = 760.0 mmHg</code>.</li>
              <li>Thể tích toàn phần của vùng khí trong ống (cũng là thể tích mà riêng <code>O₂</code> chiếm chỗ): <code>V = 615 mL = 0.615 L</code>.</li>
              <li>Nhiệt độ tuyệt đối Kelvin: <code>T = 27 + 273 = 300 K</code>; hằng số khí lý tưởng: <code>R = 0.0820 L·atm/(mol·K)</code>.</li>
              <li>Đại lượng cần tìm: lượng chất <code>n(O₂)</code> của riêng khí oxi khô thu được (đơn vị: <code>mmol</code>, với <code>1 mol = 1000 mmol</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Khớp hoàn toàn bốn đơn vị <code>(atm, L, K, mol)</code> với thứ nguyên của hằng số khí <code>R = 0.0820 L·atm/(mol·K)</code>.</p>

            <p><b>Bước 2 (Áp dụng Định luật Áp suất riêng phần Dalton &amp; Phương trình trạng thái khí lý tưởng):</b> Vì khí oxi và hơi nước không phản ứng hóa học với nhau và ở áp suất gần <code>1 atm</code> cư xử như hỗn hợp khí lý tưởng, theo Định luật Dalton tổng áp suất trong ống bằng tổng áp suất riêng phần của khí <code>O₂</code> khô và áp suất hơi nước bão hòa:</p>
            <div class="math-block">P<sub>tổng</sub> = P(O₂) + P(H₂O) &nbsp;&nbsp;⟹&nbsp;&nbsp; P(O₂) = P<sub>tổng</sub> − P(H₂O)</div>
            <p>Áp dụng phương trình trạng thái Clapeyron – Mendeleev riêng cho thành phần khí <code>O₂</code> trong thể tích bình chứa <code>V</code> ở nhiệt độ tuyệt đối <code>T</code>:</p>
            <div class="math-block">P(O₂) × V = n(O₂) × R × T &nbsp;&nbsp;⟹&nbsp;&nbsp; n(O₂) = ${H.frac('P(O₂) × V', 'R × T')}</div>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập chuỗi hai công thức khép kín tách bỏ hoàn toàn sai số do hơi nước gây ra.</p>

            <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước &amp; Đổi sang milimol):</b> Tính áp suất riêng phần của khí <code>O₂</code> khô theo <code>mmHg</code> rồi quy đổi sang <code>atm</code>:</p>
            <div class="math-block">P(O₂) = 786.7 mmHg − 26.7 mmHg = 760.0 mmHg = ${H.frac('760.0 mmHg', '760.0 mmHg/atm')} = 1.000 atm</div>
            <p>Thay <code>P(O₂) = 1.000 atm</code>, <code>V = 0.615 L</code>, <code>R = 0.0820 L·atm/(mol·K)</code> và <code>T = 300 K</code> vào biểu thức số mol:</p>
            <div class="math-block">n(O₂) = ${H.frac('1.000 atm × 0.615 L', '0.0820 L·atm/(mol·K) × 300 K')} = ${H.frac('0.615', '24.6')} mol = 0.0250 mol</div>
            <p>Quy đổi từ đơn vị <code>mol</code> sang đơn vị <code>mmol</code> (<code>× 1000</code>):</p>
            <div class="math-block">n(O₂) = 0.0250 mol × 1000 mmol/mol = 25.0 mmol = 25 mmol</div>
            <p>✅ <b>Chốt Bước 3:</b> Số milimol khí <code>O₂</code> khô thực tế thu được trong ống Eudiometer bằng chính xác <code>25 mmol</code> (<code>25.0 mmol</code>).</p>

            <p><b>Bước 4 (Thử lại bằng kiểm toán cả số mol hơi nước trong ống &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm toán số mol hơi nước đi kèm:</b> Trong cùng ống <code>615 mL</code> ở <code>300 K</code>, số mol hơi nước bão hòa là <code>n(H₂O) = [(26.7 ÷ 760.0) × 0.615] ÷ 24.6 = 0.878 mmol</code>, nên tổng số mol hỗn hợp khí ẩm là <code>25.0 + 0.878 = 25.878 mmol</code>.</li>
              <li><b>Thử lại tổng áp suất:</b> <code>P<sub>tổng</sub> = (0.025878 × 24.6 ÷ 0.615) × 760.0 = 1.03513 × 760.0 = 786.7 mmHg</code> (khớp 100% số đo khí áp kế!).</li>
              <li><b>Kết luận:</b> Số milimol khí <code>O₂</code> khô thu được bằng <code>25 mmol</code>.</li>
            </ul>
      `
        },
        {
          tab: 'Cách 2: Thể tích mol mL/mmol trực tiếp',
          title: 'Dùng thể tích mol chuẩn Vm(300 K, 1 atm) = 24.6 mL/mmol không cần đổi mL sang L',
          bodyHtml: `
            <p><b>Bước 1 (Tính thể tích mol V<sub>m</sub> của khí lý tưởng tại điều kiện chuẩn thực tế 1.000 atm và 300 K):</b> Vì áp suất riêng phần của <code>O₂</code> khô là <code>P(O₂) = 786.7 − 26.7 = 760.0 mmHg = 1.000 atm</code>, ta tính ngay thể tích mà <code>1 mol</code> khí chiếm chỗ tại <code>(1.000 atm, 300 K)</code> — lưu ý thứ nguyên <code>L/mol</code> đồng nhất tuyệt đối với <code>mL/mmol</code>:</p>
            <div class="math-block">V<sub>m</sub>(300 K, 1 atm) = ${H.frac('R × T', 'P')} = ${H.frac('0.0820 × 300', '1.000')} = 24.6 L/mol = 24.6 mL/mmol</div>
            <p><b>Bước 2 (Chia trực tiếp thể tích đọc trên vạch chia mL cho V<sub>m</sub> để ra thẳng mmol):</b> Không cần đổi <code>615 mL</code> sang lít và cũng không cần đổi <code>mol</code> sang <code>mmol</code>:</p>
            <div class="math-block">n(O₂) = ${H.frac('V', 'V<sub>m</sub>')} = ${H.frac('615 mL', '24.6 mL/mmol')} = 25.0 mmol</div>
            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Con số <code>V<sub>m</sub>(300 K, 1 atm) = 24.6 mL/mmol</code> (cùng với <code>V<sub>m</sub>(298 K, 1 atm) ≈ 24.5 mL/mmol</code> và <code>V<sub>m</sub>(273.15 K, 1 atm) = 22.4 mL/mmol</code>) ở <b>Cách 2</b> là ba mốc "thể tích mol bỏ túi" lợi hại nhất trong các đề thi Waterloo Avogadro / Chemie – die stimmt! Khi thể tích ống buret khí luôn đo bằng <code>mL</code> và lượng chất phản ứng tính bằng <code>mmol</code>, phép chia trực tiếp <code>mL ÷ (mL/mmol)</code> rút ngắn một nửa bước đổi đơn vị và chặn đứng lỗi trượt hệ số <code>1000</code>.</p>
      `
        }
      ],
      finalAnswerHtml: 'Số milimol khí <code>O₂</code> khô thu được trong ống đo khí là <code>25 mmol</code>.',
      answerCalcHtml: `<code>P(O₂) = 786.7 − 26.7 = 760.0 mmHg = 1.000 atm ⟹ n(O₂) = (1.000 × 0.615) ÷ (0.0820 × 300) = 0.615 ÷ 24.6 = 0.0250 mol = 25 mmol</code>.`,
      answerVerifyHtml: `Kiểm chứng ngược: <code>25.0 mmol = 0.0250 mol O₂</code> ở <code>300 K</code> và <code>0.615 L</code> gây ra áp suất <code>P(O₂) = 0.0250 × 24.6 ÷ 0.615 = 1.000 atm = 760.0 mmHg</code>; cộng <code>P(H₂O) = 26.7 mmHg</code> ra đúng <code>P<sub>tổng</sub> = 786.7 mmHg</code>.`,
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên trừ áp suất hơi nước bão hòa 26.7 mmHg khi thu khí qua nước):</b> Đưa thẳng <code>P<sub>tổng</sub> = 786.7 mmHg</code> vào công thức tính số mol <code>O₂</code> (dẫn tới đáp số sai <code>25.88 mmol</code>, thừa khoảng <code>3.5%</code> do đếm nhầm cả hơi nước!).</li><li><b>Bẫy 2 (Thay nhiệt độ bách phân t = 27 °C thay vì nhiệt độ tuyệt đối T = 300 K):</b> Tính <code>0.615 ÷ (0.0820 × 27)</code> làm kết quả phình gấp hơn 11 lần (dẫn tới đáp số sai <code>277.8 mmol</code>).</li><li><b>Bẫy 3 (Quên đổi 0.025 mol sang mmol hoặc quên đổi 615 mL sang 0.615 L):</b> Điền <code>0.025</code> hoặc <code>25000</code> vào ô kết quả.</li></ul>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong bài toán nâng cao hơn của IChO, nếu mực nước bên trong ống Eudiometer còn nằm <b>cao hơn</b> mặt nước ngoài chậu một đoạn <code>h (mm)</code> (chưa kịp san bằng mực nước), bạn chỉ cần trừ thêm cột áp thủy tĩnh quy đổi ra thủy ngân <code>h ÷ 13.6 (mmHg)</code>: <code>P(khí khô) = P<sub>khí quyển</sub> − (h ÷ 13.6) − P(H₂O)</code>!</p>`,

      exam2: {
        title: 'Hóa Học Túi Khí An Toàn Ô Tô: Chuỗi Phân Hủy Kép Natri Azit NaN₃',
        exam: 'ACS ChemClub / CEF You Be The Chemist Challenge (Mỹ)',
        twistSummary: 'Không chỉ phản ứng nổ sơ cấp của NaN₃ sinh khí N₂, mà toàn bộ kim loại Na độc hại sinh ra tiếp tục khử KNO₃ giải phóng thêm một lượng khí N₂ thứ cấp!',
        answerUnit: 'L',
        answerTolerance: { value: 78.4, relTol: 0.005, absTol: 0.2 },
        answerPlaceholder: 'Nhập tổng thể tích khí N₂ sinh ra (L)...',
        acceptedAnswers: ['78.4'],
        statementHtml: `
          <p>Khi cảm biến gia tốc phát hiện va chạm mạnh, túi khí an toàn trên ô tô bung căng chỉ trong vòng <code>30 – 40 mili-giây</code> nhờ kích nổ điện hỗn hợp rắn chứa natri azit <code>NaN₃</code> (<code>M = 65.0 g/mol</code>) trộn sẵn với kali nitrat <code>KNO₃</code> dư (nhằm khử ngay lập tức kim loại natri <code>Na</code> nóng chảy dễ gây bỏng nổ thành oxit bền, sau đó các oxit kiềm được <code>SiO₂</code> khóa thành thủy tinh silicat trơ). Quá trình sinh khí diễn ra hoàn toàn qua chuỗi hai phản ứng nối tiếp:</p>
          <p><code>(1) 2NaN₃(r) ⟶ 2Na(r) + 3N₂(k)</code> &nbsp;&nbsp;và&nbsp;&nbsp; <code>(2) 10Na(r) + 2KNO₃(r) ⟶ K₂O(r) + 5Na₂O(r) + N₂(k)</code>.</p>
          <p>Nếu bộ tạo khí nạp <code>130 g NaN₃</code> tinh khiết cùng lượng dư <code>KNO₃</code> (lấy thể tích mol của khí lý tưởng ở <code>25 °C, 1 atm</code> bằng <code>24.5 L/mol</code>).</p>
          <p>Tính tổng thể tích khí <code>N₂</code> sinh ra (theo đơn vị <code>L</code>) ở điều kiện <code>25 °C, 1 atm</code> sau khi chuỗi hai phản ứng kết thúc hoàn toàn.</p>
        `,
        hints: [
          'Tính số mol <code>NaN₃</code> ban đầu từ <code>130 g</code> và <code>M = 65.0 g/mol</code>. Từ phương trình <code>(1)</code>, tìm được bao nhiêu mol khí <code>N₂</code> đợt một và bao nhiêu mol kim loại trung gian <code>Na</code>?',
          'Đừng dừng lại ở phản ứng <code>(1)</code>! Đem toàn bộ số mol <code>Na</code> vừa sinh ra thế tiếp vào phương trình <code>(2)</code> (vì <code>KNO₃</code> lấy dư nên <code>Na</code> phản ứng hết 100%) để tính lượng khí <code>N₂</code> đợt hai!',
          'Cộng tổng số mol <code>N₂</code> của cả hai phản ứng rồi nhân với thể tích mol <code>24.5 L/mol</code> đề bài đã cho.'
        ],
        thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Thiết kế túi khí ô tô là một kiệt tác của Hóa học Kỹ thuật an toàn: hợp chất ion <code>NaN₃</code> (chứa anion azit mạch thẳng <code>N₃⁻</code> giàu năng lượng) bền ở nhiệt độ thường nhưng khi nhận xung nhiệt <code>300 °C</code> từ kíp nổ điện sẽ sập gãy giải phóng khí <code>N₂</code> trơ cực nhanh làm phồng túi đỡ đầu tài xế. Tuy nhiên, sản phẩm phụ của bước <code>(1)</code> lại là <b>kim loại kiềm <code>Na</code> nguyên chất</b> cực kỳ nguy hiểm (bốc cháy dữ dội nếu gặp hơi ẩm hoặc mồ hôi!). Vì vậy các kỹ sư Mỹ bắt buộc trộn thêm chất oxi hóa <code>KNO₃</code> ở bước <code>(2)</code> để "dọn sạch" 100% <code>Na</code> thành oxit rắn, đồng thời tận thu thêm <code>1</code> phân tử <code>N₂</code> quý giá trên mỗi <code>10</code> nguyên tử <code>Na</code>! Thí sinh vội vàng chỉ tính khí <code>N₂</code> ở phương trình <code>(1)</code> mà quên cộng phần <code>N₂</code> phụ trội từ <code>KNO₃</code> ở phương trình <code>(2)</code> sẽ làm hụt mất hơn <code>6%</code> thể tích túi khí!</p>
        <ol>
          <li><b>Mở khóa 1 (Theo dõi đồng thời hai sản phẩm của phản ứng sơ cấp 1):</b> Từ <code>n(NaN₃) = 130 ÷ 65.0 = 2.00 mol</code>, xác định đồng thời cả lượng khí chính <code>n₁(N₂)</code> lẫn lượng chất trung gian chuyển tiếp <code>n(Na)</code>.</li>
          <li><b>Mở khóa 2 (Nối cầu chất trung gian Na sang phản ứng thứ cấp 2):</b> Vì <code>KNO₃</code> dùng dư nên toàn bộ <code>n(Na)</code> là chất hết quyết định số mol khí bổ sung <code>n₂(N₂) = n(Na) ÷ 10</code>.</li>
          <li><b>Mở khóa 3 (Gom tổng số mol N₂ và nhân đúng thể tích mol 24.5 L/mol ở 25 °C):</b> Cộng <code>n₁(N₂) + n₂(N₂)</code> rồi nhân <code>24.5 L/mol</code> (tuyệt đối không bấm theo quán tính <code>22.4 L/mol</code>!).</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện bộ tạo khí túi khí ô tô &amp; Tính số mol nguyên liệu đầu NaN₃):</b></p>
          <ul>
            <li>Khối lượng natri azit nạp vào bộ tạo khí: <code>m(NaN₃) = 130 g</code>; phân tử khối <code>M(NaN₃) = 23.0 + 3 × 14.0 = 65.0 g/mol</code>.</li>
            <li>Số mol <code>NaN₃</code> ban đầu: <code>n(NaN₃) = 130 g ÷ 65.0 g/mol = 2.00 mol</code>.</li>
            <li>Chất oxi hóa phụ trợ <code>KNO₃</code>: lấy dư, đảm bảo tiêu thụ hoàn toàn 100% kim loại <code>Na</code> sinh ra từ phản ứng <code>(1)</code>.</li>
            <li>Thể tích mol khí ở điều kiện đo (<code>25 °C, 1 atm</code>): <code>V<sub>m</sub> = 24.5 L/mol</code>.</li>
            <li>Đại lượng cần tìm: tổng thể tích khí nitơ <code>V<sub>tổng</sub>(N₂)</code> (đơn vị: <code>L</code>) thu được từ cả hai phản ứng.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Khóa số mol chất nguồn duy nhất quyết định toàn chuỗi là <code>n(NaN₃) = 2.00 mol</code>.</p>

          <p><b>Bước 2 (Thiết lập tỉ lượng nối tiếp qua chất trung gian Na trên hai phương trình phản ứng):</b> Vì cả hai phản ứng xảy ra hoàn toàn và <code>KNO₃</code> dư, lượng kim loại <code>Na</code> sinh ra ở phản ứng <code>(1)</code> bằng đúng lượng <code>Na</code> tham gia phản ứng <code>(2)</code>:</p>
          <div class="math-block">(1) &nbsp; 2NaN₃(r) ${H.rxn('t°')} 2Na(r) + 3N₂(k)↑ &nbsp;&nbsp;⟹&nbsp;&nbsp; n₁(N₂) = ${H.frac('3', '2')} n(NaN₃) &nbsp;;&nbsp; n(Na) = n(NaN₃)</div>
          <div class="math-block">(2) &nbsp; 10Na(r) + 2KNO₃(r) ${H.rxn('t°')} K₂O(r) + 5Na₂O(r) + N₂(k)↑ &nbsp;&nbsp;⟹&nbsp;&nbsp; n₂(N₂) = ${H.frac('1', '10')} n(Na)</div>
          <p>Cộng hai nguồn khí nitơ và nhân với thể tích mol <code>V<sub>m</sub></code>:</p>
          <div class="math-block">n<sub>tổng</sub>(N₂) = n₁(N₂) + n₂(N₂) &nbsp;&nbsp;⟹&nbsp;&nbsp; V<sub>tổng</sub>(N₂) = n<sub>tổng</sub>(N₂) × V<sub>m</sub></div>
          <p>✅ <b>Chốt Bước 2:</b> Lập xong sơ đồ dòng chảy số mol không bỏ sót lượng khí <code>N₂</code> thứ cấp từ phản ứng khử <code>KNO₃</code>.</p>

          <p><b>Bước 3 (Thay số tính toán tuần tự từng chặng không nhảy bước):</b> Thay <code>n(NaN₃) = 2.00 mol</code> vào các hệ thức tỉ lượng của phản ứng <code>(1)</code>:</p>
          <div class="math-block">n₁(N₂) = ${H.frac('3', '2')} × 2.00 mol = 3.00 mol &nbsp;&nbsp;;&nbsp;&nbsp; n(Na) = 1 × 2.00 mol = 2.00 mol</div>
          <p>Thay toàn bộ <code>n(Na) = 2.00 mol</code> sang phản ứng <code>(2)</code> để tính số mol khí <code>N₂</code> sinh thêm:</p>
          <div class="math-block">n₂(N₂) = ${H.frac('1', '10')} × 2.00 mol = 0.20 mol</div>
          <p>Cộng tổng số mol khí <code>N₂</code> của hai giai đoạn và quy ra thể tích ở <code>25 °C, 1 atm</code>:</p>
          <div class="math-block">n<sub>tổng</sub>(N₂) = 3.00 mol + 0.20 mol = 3.20 mol &nbsp;&nbsp;⟹&nbsp;&nbsp; V<sub>tổng</sub>(N₂) = 3.20 mol × 24.5 L/mol = 78.4 L</div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng lượng khí <code>N₂</code> thu được là <code>3.20 mol</code>, làm phồng túi khí tới thể tích chính xác <code>78.4 L</code>.</p>

          <p><b>Bước 4 (Thử lại bằng Định luật Bảo toàn Nguyên tố Nitơ trên toàn hệ &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm toán Bảo toàn Nguyên tố N:</b> <code>2.00 mol NaN₃</code> mang vào <code>2.00 × 3 = 6.00 mol</code> nguyên tử <code>N</code>; mặt khác <code>2.00 mol Na</code> tác dụng vừa đủ với <code>(2 ÷ 10) × 2.00 = 0.40 mol KNO₃</code>, kéo thêm <code>0.40 × 1 = 0.40 mol</code> nguyên tử <code>N</code> từ muối nitrat. Tổng số mol nguyên tử <code>N</code> đi vào pha khí là <code>6.00 + 0.40 = 6.40 mol N</code>, ghép đôi tạo thành <code>6.40 ÷ 2 = 3.20 mol</code> phân tử <code>N₂</code> (<code>3.20 × 24.5 = 78.4 L</code> — khớp tuyệt đối 100%!).</li>
            <li><b>Ý nghĩa kỹ thuật thực tế:</b> Chỉ với <code>130 g</code> bột rắn nằm gọn trong vô-lăng (nhỏ bằng một hộp sữa chua), phản ứng bung ra gần <code>80 lít</code> khí nitơ mát và trơ trong nháy mắt để cứu mạng người lái!</li>
            <li><b>Kết luận:</b> Tổng thể tích khí <code>N₂</code> sinh ra là <code>78.4 L</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Tổ hợp đại số hai phương trình thành một phương trình tổng quát khử sạch kim loại Na):</b> Để triệt tiêu chất trung gian <code>Na(r)</code> giữa hai phương trình, ta nhân cả hai vế của phương trình <code>(1)</code> với hệ số <code>5</code> (thu được <code>10NaN₃ ⟶ 10Na + 15N₂</code>) rồi cộng vế theo vế với phương trình <code>(2)</code>:</p>
          <div class="math-block">10NaN₃(r) + 2KNO₃(r) ${H.rxn('t°')} K₂O(r) + 5Na₂O(r) + 16N₂(k)↑</div>
          <p><b>Bước 2 (Áp dụng tỉ số vàng 16 : 10 = 1.6 tính thẳng thể tích N₂ trong một phép nhân):</b> Phương trình gộp cho thấy cứ <code>10 mol NaN₃</code> luôn sinh ra tổng cộng <code>16 mol N₂</code> (gồm <code>15</code> phần từ azit và <code>1</code> phần từ nitrat), tức hệ số khuếch đại số mol là <code>1.6</code>:</p>
          <div class="math-block">V<sub>tổng</sub>(N₂) = ${H.frac('16', '10')} × n(NaN₃) × V<sub>m</sub> = 1.6 × ${H.frac('130', '65.0')} × 24.5 = 1.6 × 2.00 × 24.5 = 78.4 L</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> <b>Cách 2</b> là kỹ thuật chuẩn của Olympiad Hóa học khi xử lý các dây chuyền sản xuất công nghiệp nhiều giai đoạn (như sản xuất axit sunfuric tiếp xúc hay axit nitric Ostwald): việc cộng gộp phương trình khử chất trung gian giúp ta nhìn thấu ngay tỉ lệ đầu – cuối <code>10 NaN₃ ⟶ 16 N₂</code>, rất thuận tiện cho bài toán ngược "cần nạp bao nhiêu gam <code>NaN₃</code> để bơm đầy túi khí ghế phụ dung tích <code>120 L</code>?" (chỉ cần bấm <code>120 ÷ (24.5 × 1.6) × 65.0</code> trong 5 giây!).</p>
      `,
        finalAnswerHtml: 'Tổng thể tích khí <code>N₂</code> sinh ra ở <code>25 °C, 1 atm</code> là <code>78.4 L</code>.',
        answerCalcHtml: `<code>n(NaN₃) = 130 ÷ 65.0 = 2.00 mol ⟹ n(N₂) = (3 ÷ 2) × 2.00 + (1 ÷ 10) × 2.00 = 3.00 + 0.20 = 3.20 mol ⟹ V(N₂) = 3.20 × 24.5 = 78.4 L</code>.`,
        answerVerifyHtml: `Phương trình tổng gộp khử <code>Na</code>: <code>10NaN₃ + 2KNO₃ ⟶ K₂O + 5Na₂O + 16N₂</code> cho tỉ lệ <code>n(N₂) = 1.6 × n(NaN₃) = 1.6 × 2.00 = 3.20 mol</code>; nhân <code>24.5 L/mol</code> bằng đúng <code>78.4 L</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy dây chuyền phản ứng &amp; điều kiện thể tích mol ở Bài 2</div><ul><li><b>Bẫy 1 (Bỏ sót 0.20 mol N₂ sinh ra ở phản ứng thứ hai giữa Na và KNO₃):</b> Chỉ tính <code>n₁(N₂) = 3.00 mol</code> từ <code>NaN₃</code> rồi lấy <code>3.00 × 24.5</code> (dẫn tới đáp số sai <code>73.5 L</code>).</li><li><b>Bẫy 2 (Dùng máy móc hằng số 22.4 L/mol hoặc 24.79 L/mol thay vì 24.5 L/mol của đề bài):</b> Lấy <code>3.20 × 22.4</code> ở điều kiện <code>0 °C, 1 atm</code> (dẫn tới đáp số sai <code>71.68 L</code>). Luôn đọc kỹ nhiệt độ – áp suất đề cho!</li><li><b>Bẫy 3 (Nhầm công thức natri azit NaN₃ với natri nitrua Na₃N):</b> Tính nhầm <code>M = 3 × 23 + 14 = 83 g/mol</code> làm sai lệch toàn bộ số mol đầu vào.</li></ul>`
      },

      exam3: {
        title: 'Sự Giãn Nở Khí Quyển Của Bóng Thám Không Heli Trên Tầng Bình Lưu',
        exam: 'ANCQ Hoàng Gia Úc (RACI — Australian National Chemistry Quiz)',
        twistSummary: 'Kết hợp đồng thời Định luật Boyle (áp suất giảm 5 lần làm bóng nở) và Định luật Charles (nhiệt độ hạ từ 300 K xuống 225 K làm bóng co lại 1/4).',
        answerUnit: 'm³',
        answerTolerance: { value: 15, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập thể tích V₂ của bóng ở tầng bình lưu (m³)...',
        acceptedAnswers: ['15', '15.0'],
        statementHtml: `
          <p>Một quả bóng thám không khí tượng bằng cao su siêu đàn hồi được bơm một lượng khí heli <code>He</code> xác định, có thể tích ban đầu tại mặt đất là <code>V₁ = 4.00 m³</code> ở nơi có áp suất khí quyển <code>P₁ = 100 kPa</code> và nhiệt độ tuyệt đối <code>T₁ = 300 K</code>. Khi bóng bay cao lên tầng bình lưu của khí quyển, áp suất bên ngoài giảm mạnh xuống còn <code>P₂ = 20.0 kPa</code> đồng thời nhiệt độ không khí hạ lạnh xuống <code>T₂ = 225 K</code>. Coi khí heli là khí lý tưởng, vỏ bóng co giãn tự do sao cho áp suất khí trong bóng luôn bằng áp suất khí quyển xung quanh và không có sự rò rỉ khí.</p>
          <p>Tính thể tích <code>V₂</code> (theo đơn vị <code>m³</code>) của bóng thám không khi lên tới tầng bình lưu.</p>
        `,
        hints: [
          'Vì bóng được buộc kín không rò rỉ nên số mol khí heli <code>n</code> bên trong bóng là <b>không đổi</b> từ mặt đất lên tầng bình lưu.',
          'Áp dụng phương trình trạng thái kết hợp Boyle – Charles cho một lượng khí xác định: <code>(P₁ × V₁) ÷ T₁ = (P₂ × V₂) ÷ T₂</code>.',
          'Khi rút <code>V₂</code>, hãy kiểm tra trực giác vật lí: áp suất giảm <code>5</code> lần kéo thể tích tăng <code>× 5</code>, nhưng nhiệt độ hạ từ <code>300 K</code> xuống <code>225 K</code> kéo thể tích co lại theo tỉ số <code>225 ÷ 300 = 3/4</code>!'
        ],
        thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao các kỹ sư khí tượng khi thả bóng thám không tại mặt đất bao giờ cũng chỉ bơm một lượng khí heli trông "nhăn nheo, lưng lửng" (<code>4.00 m³</code>) chứ tuyệt đối không bơm căng phồng tối đa? Bởi vì trên hành trình bay lên độ cao <code>12 – 20 km</code> ở tầng bình lưu, quả bóng chịu sự giằng co đồng thời của <b>hai quy luật nhiệt động học ngược chiều nhau</b>: áp suất khí quyển bên ngoài tụt dốc <code>5</code> lần (từ <code>100 kPa</code> xuống <code>20.0 kPa</code>) khiến các phân tử <code>He</code> bên trong đẩy vỏ cao su phồng to ra theo <b>Định luật Boyle</b> (<code>V ∝ 1/P</code>); ngược lại, cái lạnh âm sâu của tầng cao (<code>225 K = −48 °C</code> so với <code>300 K = 27 °C</code> ở mặt đất) làm động năng chuyển động nhiệt của nguyên tử <code>He</code> yếu bớt đi, kéo quả bóng co nhẹ lại theo <b>Định luật Charles</b> (<code>V ∝ T</code>). Lỗi chí mạng nhất của học sinh là chỉ nhớ một trong hai hiệu ứng, hoặc đặt ngược tỉ số nhiệt độ <code>T₁ ÷ T₂</code> thay vì <code>T₂ ÷ T₁</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Nhận diện bất biến n × R của khối khí kín):</b> Bóng không rò rỉ nên số mol <code>n</code> không đổi, do đó tỉ số <code>(P × V) ÷ T = n × R</code> ở mặt đất và ở tầng bình lưu phải bằng nhau tuyệt đối.</li>
          <li><b>Mở khóa 2 (Rút biểu thức V₂ dưới dạng tích hai tỉ số không thứ nguyên):</b> Viết <code>V₂ = V₁ × (P₁ ÷ P₂) × (T₂ ÷ T₁)</code> để đơn vị <code>kPa</code> tự giản ước với <code>kPa</code>, <code>K</code> tự giản ước với <code>K</code> mà không cần đổi ra <code>Pa</code> hay <code>atm</code>!</li>
          <li><b>Mở khóa 3 (Kiểm chứng chiều biến thiên từng thừa số):</b> Thừa số áp suất <code>100 ÷ 20.0 = 5 &gt; 1</code> (giãn nở do áp suất giảm), thừa số nhiệt độ <code>225 ÷ 300 = 0.75 &lt; 1</code> (co bớt do trời lạnh), tích hai hiệu ứng cho độ phồng thực tế <code>5 × 0.75 = 3.75</code> lần.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt hai trạng thái khí tượng của bóng thám không &amp; Kiểm tra tính đồng nhất đơn vị):</b></p>
          <ul>
            <li><b>Trạng thái 1 (tại mặt đất):</b> áp suất <code>P₁ = 100 kPa</code>, thể tích <code>V₁ = 4.00 m³</code>, nhiệt độ tuyệt đối <code>T₁ = 300 K</code>.</li>
            <li><b>Trạng thái 2 (tại tầng bình lưu):</b> áp suất <code>P₂ = 20.0 kPa</code>, nhiệt độ tuyệt đối <code>T₂ = 225 K</code>, thể tích cần tìm <code>V₂</code> (đơn vị: <code>m³</code>).</li>
            <li>Điều kiện biên của hệ: khí <code>He</code> xem là khí lý tưởng, bóng kín không rò rỉ (<code>n₁ = n₂ = n = hằng số</code>), vỏ bóng đàn hồi tự do nên áp suất khí trong bóng cân bằng với áp suất khí quyển tại mọi độ cao.</li>
            <li>Lưu ý đơn vị cực kỳ tiện lợi: cả <code>P₁, P₂</code> đều đã tính theo <code>kPa</code> và cả <code>T₁, T₂</code> đều đã ở thang nhiệt độ tuyệt đối Kelvin (<code>K</code>)!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Xác lập cặp trạng thái <code>(100 kPa, 4.00 m³, 300 K) ⟶ (20.0 kPa, V₂, 225 K)</code> với lượng khí <code>n</code> bảo toàn.</p>

          <p><b>Bước 2 (Áp dụng Phương trình trạng thái khí lý tưởng kết hợp Boyle – Charles):</b> Với một lượng khí lý tưởng xác định (<code>n</code> không đổi), từ <code>P × V = n × R × T</code> suy ra đại lượng <code>(P × V) ÷ T</code> luôn bằng hằng số bất biến <code>n × R</code> ở mọi trạng thái:</p>
          <div class="math-block">${H.frac('P₁ × V₁', 'T₁')} = ${H.frac('P₂ × V₂', 'T₂')} &nbsp;(= n × R = const)</div>
          <p>Nhân chéo để giải tường minh <code>V₂</code> theo <code>V₁</code> cùng hai tỉ số áp suất và nhiệt độ tuyệt đối:</p>
          <div class="math-block">V₂ = V₁ × ${H.frac('P₁', 'P₂')} × ${H.frac('T₂', 'T₁')}</div>
          <ul>
            <li>Thừa số <code>P₁ ÷ P₂</code> biểu diễn sự giãn nở theo Định luật Boyle (tỉ lệ nghịch với áp suất).</li>
            <li>Thừa số <code>T₂ ÷ T₁</code> biểu diễn sự co giãn theo Định luật Charles (tỉ lệ thuận với nhiệt độ tuyệt đối <code>K</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức chuẩn <code>V₂ = V₁ × (P₁ ÷ P₂) × (T₂ ÷ T₁)</code> tự triệt tiêu đơn vị ở các phân số.</p>

          <p><b>Bước 3 (Thay số rút gọn phân số tuần tự không nhảy bước):</b> Thay các giá trị đã biết của Trạng thái 1 và Trạng thái 2 vào biểu thức vừa rút:</p>
          <div class="math-block">V₂ = 4.00 m³ × ${H.frac('100 kPa', '20.0 kPa')} × ${H.frac('225 K', '300 K')}</div>
          <p>Tính riêng từng tỉ số không thứ nguyên (chia cả tử và mẫu của <code>225 ÷ 300</code> cho <code>75</code>):</p>
          <div class="math-block">${H.frac('100', '20.0')} = 5.00 &nbsp;&nbsp;;&nbsp;&nbsp; ${H.frac('225', '300')} = ${H.frac('3', '4')} = 0.750</div>
          <p>Nhân ba thừa số để thu được thể tích <code>V₂</code> của bóng thám không:</p>
          <div class="math-block">V₂ = 4.00 m³ × 5.00 × ${H.frac('3', '4')} = 1.00 × 5.00 × 3 m³ = 15.0 m³ = 15 m³</div>
          <p>✅ <b>Chốt Bước 3:</b> Khi bay lên tầng bình lưu, thể tích của bóng thám không giãn nở đạt chính xác <code>15 m³</code> (<code>15.0 m³</code>).</p>

          <p><b>Bước 4 (Thử lại bất biến trạng thái PV/T ở cả hai độ cao &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra thương số <code>P × V ÷ T</code> tại mặt đất:</b> <code>(100 kPa × 4.00 m³) ÷ 300 K = 400 ÷ 300 = 4/3 kPa·m³/K</code> (<code>≈ 1.333 kJ/K</code>, tương ứng <code>n = 1333.3 ÷ 8.314 ≈ 160.4 mol</code> khí <code>He</code>).</li>
            <li><b>Kiểm tra thương số <code>P × V ÷ T</code> tại tầng bình lưu:</b> <code>(20.0 kPa × 15.0 m³) ÷ 225 K = 300 ÷ 225 = 4/3 kPa·m³/K</code> (bằng khít tuyệt đối <code>4/3</code>!).</li>
            <li><b>Kết luận:</b> Thể tích <code>V₂</code> của bóng thám không trên tầng bình lưu là <code>15 m³</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Chia quá trình thực tế thành hai quá trình cơ bản nối tiếp qua trạng thái trung gian ảo):</b> Vì thể tích <code>V(P, T)</code> là một hàm trạng thái (chỉ phụ thuộc điểm đầu và điểm cuối, không phụ thuộc đường đi), ta tách hành trình thành hai bước cực dễ kiểm chứng trực giác:<br>
          • <b>Chặng A — Giãn nở đẳng nhiệt Boyle ở <code>T₁ = 300 K</code>:</b> Hạ áp suất từ <code>100 kPa</code> xuống <code>20.0 kPa</code> (giảm <code>5</code> lần) tại nhiệt độ không đổi <code>300 K</code>, thể tích bóng tăng gấp <code>5</code> lần lên mức trung gian <code>V* = 4.00 × 5 = 20.0 m³</code>.</p>
          <p><b>Bước 2 (Chặng B — Làm lạnh đẳng áp Charles ở P₂ = 20.0 kPa):</b> Giữ nguyên áp suất <code>20.0 kPa</code>, hạ nhiệt độ tuyệt đối từ <code>300 K</code> xuống <code>225 K</code>, theo Định luật Charles thể tích co lại tỉ lệ thuận với <code>T</code>:</p>
          <div class="math-block">V₂ = V* × ${H.frac('T₂', 'T₁')} = 20.0 m³ × ${H.frac('225 K', '300 K')} = 20.0 × ${H.frac('3', '4')} = 15.0 m³</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Tư duy tách chặng "Đẳng nhiệt Boyle trước ⟶ Đẳng áp Charles sau" ở <b>Cách 2</b> là phao cứu sinh chống nhầm công thức số 1 trong phòng thi ANCQ / IJSO: không một ai có thể đặt nhầm <code>T₁ ÷ T₂</code> khi tự hỏi ở Chặng B <i>"làm lạnh khí ở cùng áp suất thì bóng phải co nhỏ lại hơn <code>20.0 m³</code> hay phồng to hơn <code>20.0 m³</code>?"</i> — chắc chắn phải co nhỏ hơn <code>20.0 m³</code>, nên bắt buộc phải nhân với phân số nhỏ hơn 1 là <code>225 ÷ 300</code> để ra <code>15.0 m³</code>!</p>
      `,
        finalAnswerHtml: 'Thể tích của bóng thám không trên tầng bình lưu là <code>15 m³</code>.',
        answerCalcHtml: `<code>V₂ = V₁ × (P₁ ÷ P₂) × (T₂ ÷ T₁) = 4.00 × (100 ÷ 20.0) × (225 ÷ 300) = 4.00 × 5.00 × 0.750 = 15 m³</code>.`,
        answerVerifyHtml: `Kiểm tra hằng số khí bất biến <code>P₁V₁ ÷ T₁ = (100 × 4.00) ÷ 300 = 4/3 kPa·m³/K</code> và <code>P₂V₂ ÷ T₂ = (20.0 × 15.0) ÷ 225 = 300 ÷ 225 = 4/3 kPa·m³/K</code> (khớp tuyệt đối 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy đảo tỉ số nhiệt động học ở Bài 3</div><ul><li><b>Bẫy 1 (Đặt ngược tỉ số nhiệt độ T₁ ÷ T₂ thay vì T₂ ÷ T₁):</b> Tưởng nhiệt độ cũng tỉ lệ nghịch như áp suất nên tính <code>4.00 × (100 ÷ 20.0) × (300 ÷ 225)</code> (dẫn tới đáp số sai <code>26.67 m³</code> — trời lạnh đi mà bóng lại nở thêm!).</li><li><b>Bẫy 2 (Chỉ dùng Định luật Boyle mà bỏ quên sự giảm nhiệt độ trên tầng cao):</b> Lấy <code>V₂ = P₁V₁ ÷ P₂ = 100 × 4.00 ÷ 20.0</code> (dẫn tới đáp số sai <code>20 m³</code>).</li><li><b>Bẫy 3 (Đổi thừa sang độ Celsius t₁ = 27 °C và t₂ = −48 °C rồi đem chia):</b> Mọi định luật khí bắt buộc tính trên thang Kelvin (<code>K</code>); nếu lấy độ <code>°C</code> âm <code>−48 ÷ 27</code> sẽ ra thể tích âm vô nghĩa!</li></ul>`
      },

      exam4: {
        title: 'Trộn Đẳng Nhiệt Hai Bình Cầu Khí Trơ Qua Khóa K (Định Luật Dalton)',
        exam: 'Chemie – die stimmt! Bundesrunde (Đức) & All-Russian Olympiad Lớp 8',
        twistSummary: 'Mở khóa nối thông hai bình cứng khác thể tích ở cùng nhiệt độ T: mỗi khí giãn đẳng nhiệt ra tổng thể tích hai bình và áp suất cuối là trung bình trọng số theo thể tích.',
        answerUnit: 'atm',
        answerTolerance: { value: 2.5, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập áp suất tổng cộng sau khi mở khóa (atm)...',
        acceptedAnswers: ['2.5', '2.50'],
        statementHtml: `
          <p>Hai bình cầu thủy tinh cứng có thể tích cố định được nối với nhau qua một khóa <code>K</code> (thể tích phần ống nối nhỏ không đáng kể) và đặt chìm trong cùng một bể điều nhiệt giữ nhiệt độ tuyệt đối <code>T</code> luôn không đổi. Khi khóa <code>K</code> đóng: bình <code>A</code> có dung tích <code>V<sub>A</sub> = 3.0 L</code> chứa khí nitơ <code>N₂</code> ở áp suất <code>P<sub>A</sub> = 4.0 atm</code>; bình <code>B</code> có dung tích <code>V<sub>B</sub> = 5.0 L</code> chứa khí agon <code>Ar</code> ở áp suất <code>P<sub>B</sub> = 1.6 atm</code>. Người ta mở khóa <code>K</code> để hai khí tự khuếch tán trộn lẫn hoàn toàn vào nhau ở cùng nhiệt độ <code>T</code>.</p>
          <p>Tính áp suất tổng cộng <code>P<sub>sau</sub></code> (theo đơn vị <code>atm</code>) trong hệ hai bình cầu sau khi mở khóa cân bằng hoàn toàn.</p>
        `,
        hints: [
          'Khí <code>N₂</code> và khí hiếm <code>Ar</code> hoàn toàn không phản ứng hóa học với nhau! Khi mở khóa <code>K</code>, tổng thể tích không gian chung mà mỗi khí được tự do chiếm chỗ là <code>V<sub>tổng</sub> = V<sub>A</sub> + V<sub>B</sub> = 3.0 + 5.0 = 8.0 L</code>.',
          'Áp dụng Định luật đẳng nhiệt Boyle (<code>P₁V₁ = P₂V₂</code>) riêng cho khí <code>N₂</code> (giãn từ <code>3.0 L</code> ra <code>8.0 L</code>) và riêng cho khí <code>Ar</code> (giãn từ <code>5.0 L</code> ra <code>8.0 L</code>) để tìm áp suất riêng phần mới của từng khí.',
          'Cộng hai áp suất riêng phần theo Định luật Dalton để ra <code>P<sub>sau</sub></code> (kiểm tra xem giá trị này có nằm giữa <code>1.6 atm</code> và <code>4.0 atm</code> không!).'
        ],
        thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán bản lề nối Vật lí phân tử với Hóa lí trong mọi kỳ thi <i>Chemie – die stimmt!</i> của Đức và Olympic Toàn Nga lớp 8. Phản xạ sai lầm phổ biến nhất là thấy chữ "Định luật cộng áp suất Dalton" liền lấy ngay <code>4.0 + 1.6 = 5.6 atm</code>, hoặc khá hơn một chút thì lấy trung bình cộng <code>(4.0 + 1.6) ÷ 2 = 2.8 atm</code>! Cả hai đều sai bản chất vật lí: định luật Dalton chỉ cho phép cộng các áp suất riêng phần khi hai khí <b>cùng chiếm chung một thể tích xác định</b>. Trước khi mở khóa, <code>N₂</code> bị nhốt trong <code>3.0 L</code> còn <code>Ar</code> nằm trong <code>5.0 L</code>; ngay khi mở khóa <code>K</code> ở nhiệt độ <code>T</code> không đổi, cả hai khí không phản ứng với nhau nên mỗi khí tự do tràn sang bình bên kia để chiếm trọn <b>tổng thể tích mới <code>V<sub>tổng</sub> = 3.0 + 5.0 = 8.0 L</code></b>, làm áp suất riêng của từng khí đều sụt giảm trước khi cộng gộp lại! Vì bình <code>B</code> (<code>5.0 L</code>, áp suất thấp <code>1.6 atm</code>) rộng hơn bình <code>A</code> (<code>3.0 L</code>, áp suất cao <code>4.0 atm</code>), áp suất cân bằng cuối cùng bắt buộc phải bị kéo lệch về gần mốc <code>1.6 atm</code> hơn mốc <code>4.0 atm</code> (tức <code>P<sub>sau</sub> &lt; 2.8 atm</code>).</p>
        <ol>
          <li><b>Mở khóa 1 (Xác định thể tích chung V<sub>tổng</sub> và tính trơ hóa học của cặp N₂ – Ar):</b> Không có phản ứng hóa học nên số mol mỗi khí bảo toàn độc lập; thể tích bình chứa mới của cả hai khí đều bằng <code>V<sub>tổng</sub> = 3.0 + 5.0 = 8.0 L</code>.</li>
          <li><b>Mở khóa 2 (Giãn đẳng nhiệt Boyle độc lập cho từng khí):</b> Khí <code>N₂</code> giãn từ <code>3.0 L</code> ra <code>8.0 L</code> cho áp suất riêng phần <code>p(N₂) = P<sub>A</sub>V<sub>A</sub> ÷ V<sub>tổng</sub></code>; khí <code>Ar</code> giãn từ <code>5.0 L</code> ra <code>8.0 L</code> cho <code>p(Ar) = P<sub>B</sub>V<sub>B</sub> ÷ V<sub>tổng</sub></code>.</li>
          <li><b>Mở khóa 3 (Tổng hợp áp suất Dalton trên cùng không gian 8.0 L):</b> Cộng <code>P<sub>sau</sub> = p(N₂) + p(Ar)</code> và đối chiếu bất đẳng thức kẹp <code>1.6 atm &lt; P<sub>sau</sub> &lt; 2.8 atm</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt thông số hệ hai bình cầu cứng nối thông đẳng nhiệt &amp; Điều kiện biên):</b></p>
          <ul>
            <li>Bình <code>A</code> (trước khi mở khóa <code>K</code>): thể tích <code>V<sub>A</sub> = 3.0 L</code>, chứa khí <code>N₂</code> ở áp suất <code>P<sub>A</sub> = 4.0 atm</code>, nhiệt độ <code>T</code>.</li>
            <li>Bình <code>B</code> (trước khi mở khóa <code>K</code>): thể tích <code>V<sub>B</sub> = 5.0 L</code>, chứa khí hiếm <code>Ar</code> ở áp suất <code>P<sub>B</sub> = 1.6 atm</code>, cùng nhiệt độ <code>T</code>.</li>
            <li>Sau khi mở khóa <code>K</code> (thể tích khóa và ống nối không đáng kể, bình cứng không biến dạng): tổng thể tích chung toàn hệ là <code>V<sub>tổng</sub> = V<sub>A</sub> + V<sub>B</sub> = 3.0 L + 5.0 L = 8.0 L</code> ở cùng nhiệt độ <code>T</code>.</li>
            <li>Bản chất hóa học: <code>N₂</code> và khí hiếm <code>Ar</code> hoàn toàn trơ với nhau, không xảy ra phản ứng làm thay đổi tổng số mol khí.</li>
            <li>Đại lượng cần tìm: áp suất tổng cộng <code>P<sub>sau</sub></code> (đơn vị: <code>atm</code>) trong hệ ở trạng thái cân bằng.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Khóa tổng thể tích hệ sau khi mở khóa là <code>V<sub>tổng</sub> = 8.0 L</code> trong điều kiện đẳng nhiệt (<code>T = const</code>) và không phản ứng.</p>

          <p><b>Bước 2 (Áp dụng Định luật Đẳng nhiệt Boyle cho từng khí &amp; Định luật Dalton cho hỗn hợp sau trộn):</b> Trong hỗn hợp khí lý tưởng không tương tác ở nhiệt độ <code>T</code> không đổi, mỗi cấu tử khí khuếch tán độc lập ra toàn bộ thể tích <code>V<sub>tổng</sub></code> như thể khí kia không có mặt. Áp dụng Định luật Boyle (<code>P<sub>đầu</sub> × V<sub>đầu</sub> = p<sub>sau</sub> × V<sub>tổng</sub></code>) riêng cho <code>N₂</code> và riêng cho <code>Ar</code>:</p>
          <div class="math-block">p(N₂) = ${H.frac('P<sub>A</sub> × V<sub>A</sub>', 'V<sub>A</sub> + V<sub>B</sub>')} &nbsp;&nbsp;;&nbsp;&nbsp; p(Ar) = ${H.frac('P<sub>B</sub> × V<sub>B</sub>', 'V<sub>A</sub> + V<sub>B</sub>')}</div>
          <p>Theo Định luật cộng áp suất riêng phần Dalton trên cùng thể tích <code>V<sub>tổng</sub> = V<sub>A</sub> + V<sub>B</sub></code>, áp suất tổng cộng của hệ là:</p>
          <div class="math-block">P<sub>sau</sub> = p(N₂) + p(Ar) = ${H.frac('P<sub>A</sub> × V<sub>A</sub> + P<sub>B</sub> × V<sub>B</sub>', 'V<sub>A</sub> + V<sub>B</sub>')}</div>
          <p>✅ <b>Chốt Bước 2:</b> Chứng minh được công thức trung bình cộng có trọng số thể tích <code>P<sub>sau</sub> = (P<sub>A</sub>V<sub>A</sub> + P<sub>B</sub>V<sub>B</sub>) ÷ (V<sub>A</sub> + V<sub>B</sub>)</code>.</p>

          <p><b>Bước 3 (Thay số tính từng áp suất riêng phần và áp suất tổng tuần tự không nhảy bước):</b> Tính riêng áp suất riêng phần của từng khí trong không gian chung <code>V<sub>tổng</sub> = 8.0 L</code> sau khi mở khóa:</p>
          <div class="math-block">p(N₂) = ${H.frac('4.0 atm × 3.0 L', '8.0 L')} = ${H.frac('12.0', '8.0')} atm = 1.50 atm</div>
          <div class="math-block">p(Ar) = ${H.frac('1.6 atm × 5.0 L', '8.0 L')} = ${H.frac('8.0', '8.0')} atm = 1.00 atm</div>
          <p>Cộng hai áp suất riêng phần để tìm áp suất tổng cộng <code>P<sub>sau</sub></code> trong hệ hai bình cầu:</p>
          <div class="math-block">P<sub>sau</sub> = 1.50 atm + 1.00 atm = 2.50 atm = 2.5 atm</div>
          <p>✅ <b>Chốt Bước 3:</b> Áp suất tổng cộng trong hệ sau khi mở khóa cân bằng là <code>P<sub>sau</sub> = 2.5 atm</code> (trong đó <code>N₂</code> góp <code>1.5 atm</code> và <code>Ar</code> góp <code>1.0 atm</code>, tỉ lệ phần mol <code>N₂ : Ar = 3 : 2</code>).</p>

          <p><b>Bước 4 (Thử lại bằng Bảo toàn Tổng số mol khí n = PV/RT, Kiểm tra ngưỡng vật lí &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm toán Bảo toàn Số mol:</b> Trước khi mở khóa, tổng số mol hai khí là <code>n<sub>đầu</sub> = n<sub>A</sub> + n<sub>B</sub> = (4.0 × 3.0) ÷ (RT) + (1.6 × 5.0) ÷ (RT) = 20.0 ÷ (RT)</code>; sau khi mở khóa với <code>P<sub>sau</sub> = 2.5 atm</code> và <code>V<sub>tổng</sub> = 8.0 L</code>, tổng số mol là <code>n<sub>sau</sub> = (2.5 × 8.0) ÷ (RT) = 20.0 ÷ (RT)</code> (bảo toàn 100%!).</li>
            <li><b>Kiểm tra cảm nhận vật lí:</b> Giá trị <code>2.5 atm</code> nằm nghiêm ngặt giữa <code>1.6 atm</code> và <code>4.0 atm</code>, đồng thời thấp hơn trung bình cộng <code>2.8 atm</code> đúng như dự đoán do bình <code>1.6 atm</code> có thể tích lớn hơn!</li>
            <li><b>Kết luận:</b> Áp suất tổng cộng <code>P<sub>sau</sub></code> trong hệ bằng <code>2.5 atm</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Bảo toàn Tích năng lượng áp-thể tích PV từ tổng số mol bất biến):</b> Không cần tách từng áp suất riêng phần! Vì hệ đặt trong bể điều nhiệt giữ <code>T</code> không đổi và hai khí không phản ứng, bảo toàn tổng số mol phân tử khí toàn hệ cho ta <code>n<sub>sau</sub> = n<sub>A</sub> + n<sub>B</sub></code>. Nhân cả hai vế với thừa số không đổi <code>R × T</code> (nhớ rằng <code>n × R × T = P × V</code>):</p>
          <div class="math-block">n<sub>sau</sub>RT = n<sub>A</sub>RT + n<sub>B</sub>RT &nbsp;&nbsp;⟺&nbsp;&nbsp; P<sub>sau</sub> × (V<sub>A</sub> + V<sub>B</sub>) = P<sub>A</sub>V<sub>A</sub> + P<sub>B</sub>V<sub>B</sub></div>
          <p><b>Bước 2 (Giải trực tiếp hoặc kiểm tra bằng Quy tắc đòn bẩy đường chéo áp suất – thể tích):</b> Thay số thẳng vào phương trình bảo toàn tích <code>PV</code>:</p>
          <div class="math-block">P<sub>sau</sub> × (3.0 + 5.0) = 4.0 × 3.0 + 1.6 × 5.0 = 12.0 + 8.0 = 20.0 atm·L ⟹ P<sub>sau</sub> = ${H.frac('20.0', '8.0')} = 2.5 atm</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Đẳng thức <code>P<sub>sau</sub> ∑Vᵢ = ∑(PᵢVᵢ)</code> ở <b>Cách 2</b> mở rộng cực nhanh cho hệ <code>3, 4, ..., k</code> bình cầu nối thông nhau ở cùng nhiệt độ <code>T</code> chỉ bằng một dòng cộng tích <code>PᵢVᵢ</code> duy nhất! Ngược lại, nếu câu hỏi phụ của đề thi Olympiad Đức / Nga yêu cầu tính tiếp <i>phần trăm thể tích của <code>N₂</code> trong hỗn hợp sau trộn</i> hoặc xét trường hợp <i>hai khí có phản ứng với nhau (như <code>NH₃</code> ở bình A gặp <code>HCl</code> ở bình B kết tủa <code>NH₄Cl</code> rắn!)</i>, việc tính riêng số mol hay áp suất riêng phần từng khí ở <b>Cách 1</b> giúp bạn trừ đi lượng phản ứng một cách mạch lạc và không bao giờ nhầm lẫn.</p>
      `,
        finalAnswerHtml: 'Áp suất tổng cộng <code>P<sub>sau</sub></code> trong hệ sau khi mở khóa cân bằng là <code>2.5 atm</code>.',
        answerCalcHtml: `<code>V<sub>tổng</sub> = 3.0 + 5.0 = 8.0 L; p(N₂) = (4.0 × 3.0) ÷ 8.0 = 1.50 atm; p(Ar) = (1.6 × 5.0) ÷ 8.0 = 1.00 atm ⟹ P<sub>sau</sub> = 1.50 + 1.00 = 2.5 atm</code>.`,
        answerVerifyHtml: `Kiểm chứng đòn bẩy thể tích quanh điểm tựa <code>P<sub>sau</sub> = 2.5 atm</code>: <code>(P<sub>A</sub> − P<sub>sau</sub>) : (P<sub>sau</sub> − P<sub>B</sub>) = (4.0 − 2.5) : (2.5 − 1.6) = 1.5 : 0.9 = 5 : 3 = V<sub>B</sub> : V<sub>A</sub></code> (khớp tuyệt đối 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy cộng áp suất sai quy chiếu thể tích ở Bài 4</div><ul><li><b>Bẫy 1 (Cộng trực tiếp hai áp suất ban đầu 4.0 + 1.6 = 5.6 atm):</b> Áp dụng máy móc Định luật Dalton mà quên rằng hai áp suất ban đầu đo trên hai bình tách biệt trước khi giãn nở ra <code>8.0 L</code> (dẫn tới đáp số sai <code>5.6 atm</code> — mở khóa thông sang bình áp suất thấp mà áp suất lại tăng vọt là vô lý!).</li><li><b>Bẫy 2 (Lấy trung bình cộng không trọng số (4.0 + 1.6) ÷ 2 = 2.8 atm):</b> Quên rằng hai bình có dung tích khác nhau (<code>3.0 L ≠ 5.0 L</code>); trung bình cộng đơn giản chỉ đúng khi hai bình có thể tích bằng nhau (<code>V<sub>A</sub> = V<sub>B</sub></code>).</li><li><b>Bẫy 3 (Chia nhầm tích PV cho thể tích một bình riêng lẻ thay vì 8.0 L):</b> Quên cộng thể tích hai bình ở mẫu số (dẫn tới đáp số sai <code>6.67 atm</code> hoặc <code>4.0 atm</code>).</li></ul>`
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
      topic: 'Chuyên đề 04: Phản Ứng Tỏa Nhiệt – Thu Nhiệt & Các Yếu Tố Tốc Độ',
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi mới tiếp xúc với Nhiệt hóa học, học sinh thường bị "ngược chiều trực giác" trước dấu âm của <code>ΔH = −65 kJ/mol</code>: tại sao <code>ΔH</code> mang dấu âm mà nước trong cốc xốp lại nóng bừng lên (<code>ΔT &gt; 0</code>)? Chìa khóa nằm ở chỗ <code>ΔH</code> đo sự thay đổi <i>tài khoản hóa năng bên trong các chất phản ứng</i> (<code>ΔH = H<sub>sản phẩm</sub> − H<sub>chất đầu</sub></code>): khi <code>CaO</code> tác dụng với nước tạo <code>Ca(OH)₂</code> bền vững hơn, tài khoản hóa năng của chất giảm đi <code>65 kJ/mol</code> (nên mang dấu <code>−</code>), và chính khoản năng lượng rút ra đó được <b>phóng thích sang môi trường nước xung quanh dưới dạng nhiệt năng</b> làm nhiệt kế tăng vọt!</p>
        <ol>
          <li><b>Mở khóa 1 (Đổi khối lượng vôi sống phản ứng hết sang số mol):</b> Vì nước lấy dư nên toàn bộ <code>5.6 g CaO</code> (<code>M = 56 g/mol</code>) là chất giới hạn phản ứng hết <code>0.10 mol</code>.</li>
          <li><b>Mở khóa 2 (Tính tổng nhiệt lượng Q truyền sang nhiệt lượng kế):</b> Nhân số mol <code>CaO</code> với độ lớn nhiệt tỏa ra trên mỗi mol (<code>|ΔH| = 65 kJ/mol</code>) để tìm tổng năng lượng nhiệt <code>Q</code> (<code>kJ</code>) mà hệ trong cốc nhận được.</li>
          <li><b>Mở khóa 3 (Quy đổi nhiệt lượng sang độ tăng nhiệt độ qua nhiệt dung C):</b> Chia nhiệt lượng <code>Q (kJ)</code> cho tổng nhiệt dung <code>C = 0.50 kJ/°C</code> của hệ để xác định chính xác độ tăng nhiệt độ <code>ΔT (°C)</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Cân bằng nhiệt lượng ★',
          title: 'Tính nhiệt lượng tỏa ra từ số mol CaO và chia cho tổng nhiệt dung nhiệt lượng kế',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện nhiệt lượng kế, Kiểm tra đồng bộ đơn vị &amp; Vai trò chất dư):</b></p>
            <ul>
              <li>Khối lượng vôi sống tinh khiết đem thí nghiệm: <code>m(CaO) = 5.6 g</code>; khối lượng mol <code>M(CaO) = 40 + 16 = 56 g/mol</code> (nước <code>H₂O</code> lấy dư nên <code>CaO</code> phản ứng hết 100%).</li>
              <li>Biến thiên enthalpy chuẩn của phản ứng tôi vôi: <code>ΔH = −65 kJ/mol &lt; 0</code> (dấu âm khẳng định phản ứng <b>tỏa nhiệt</b>: cứ <code>1 mol CaO</code> phản ứng giải phóng <code>65 kJ</code> nhiệt năng).</li>
              <li>Tổng nhiệt dung của toàn hệ trong cốc xốp cách nhiệt: <code>C = 0.50 kJ/°C</code> (đơn vị năng lượng đã đồng bộ sẵn ở <code>kJ</code> với <code>ΔH</code>!).</li>
              <li>Đại lượng cần tìm: độ tăng nhiệt độ <code>ΔT = T<sub>cuối</sub> − T<sub>đầu</sub> &gt; 0</code> (đơn vị: <code>°C</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Xác nhận phản ứng tỏa nhiệt (<code>ΔH &lt; 0 ⟹ ΔT &gt; 0</code>), chất tính toán là <code>CaO</code> và hệ đơn vị <code>(g, mol, kJ, °C)</code> đã đồng bộ hoàn toàn.</p>

            <p><b>Bước 2 (Áp dụng phương trình bảo toàn năng lượng trong nhiệt lượng kế đoạn nhiệt):</b> Xét phương trình nhiệt hóa học đã cân bằng với hệ số của <code>CaO</code> bằng <code>1</code>:</p>
            <div class="math-block">CaO(r) + H₂O(l) ${H.rxn('')} Ca(OH)₂(dd) &nbsp;&nbsp;&nbsp; (ΔH = −65 kJ/mol)</div>
            <p>Vì cốc xốp cách nhiệt lý tưởng (bỏ qua thất thoát nhiệt ra không khí bên ngoài), toàn bộ nhiệt lượng <code>Q<sub>tỏa</sub></code> do phản ứng hóa học giải phóng bằng đúng nhiệt lượng <code>Q<sub>nhận</sub></code> làm nóng hệ dung dịch trong cốc:</p>
            <div class="math-block">n(CaO) = ${H.frac('m(CaO)', 'M(CaO)')} &nbsp;&nbsp;;&nbsp;&nbsp; Q<sub>nhận</sub> = Q<sub>tỏa</sub> = n(CaO) × |ΔH| = C × ΔT ⟹ ΔT = ${H.frac('Q<sub>tỏa</sub>', 'C')}</div>
            <ul>
              <li><code>Q<sub>tỏa</sub></code> (<code>kJ</code>): nhiệt lượng dương thực tế truyền từ liên kết hóa học sang chuyển động nhiệt của dung dịch.</li>
              <li><code>C</code> (<code>kJ/°C</code>): nhiệt lượng cần cung cấp để nâng nhiệt độ toàn hệ trong cốc lên đúng <code>1 °C</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức liên hoàn <code>Q<sub>tỏa</sub> = n(CaO) × |ΔH|</code> và <code>ΔT = Q<sub>tỏa</sub> ÷ C</code>.</p>

            <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước kèm đơn vị):</b> Tính số mol <code>CaO</code> đã tham gia phản ứng và tổng nhiệt lượng <code>Q<sub>tỏa</sub></code> giải phóng trong cốc:</p>
            <div class="math-block">n(CaO) = ${H.frac('5.6 g', '56 g/mol')} = 0.10 mol ⟹ Q<sub>tỏa</sub> = 0.10 mol × 65 kJ/mol = 6.5 kJ</div>
            <p>Chia nhiệt lượng <code>Q<sub>tỏa</sub> = 6.5 kJ</code> cho nhiệt dung <code>C = 0.50 kJ/°C</code> để tìm độ tăng nhiệt độ <code>ΔT</code>:</p>
            <div class="math-block">ΔT = ${H.frac('6.5 kJ', '0.50 kJ/°C')} = ${H.frac('6.5', '0.50')} °C = 13 °C</div>
            <p>✅ <b>Chốt Bước 3:</b> Nhiệt độ của hệ trong nhiệt lượng kế cốc xốp tăng thêm chính xác <code>ΔT = 13 °C</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra giải tích thứ nguyên &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm tra khử thứ nguyên đơn vị:</b> <code>[g ÷ (g/mol)] × (kJ/mol) ÷ (kJ/°C) = mol × (kJ/mol) × (°C/kJ) = °C</code> (thứ nguyên khớp tuyệt đối!).</li>
              <li><b>Thử ngược năng lượng:</b> Để hệ có nhiệt dung <code>0.50 kJ/°C</code> nóng thêm <code>13 °C</code> cần cung cấp <code>0.50 × 13 = 6.5 kJ</code>, đúng bằng lượng nhiệt do <code>0.10 mol CaO</code> (<code>5.6 g</code>) tỏa ra (<code>0.10 × 65 = 6.5 kJ</code>).</li>
              <li><b>Kết luận:</b> Độ tăng nhiệt độ của hệ sau phản ứng là <code>ΔT = 13 °C</code>.</li>
            </ul>
      `
        },
        {
          tab: 'Cách 2: Phân tích thứ nguyên & Hệ cô lập',
          title: 'Phương trình bảo toàn tổng enthalpy hệ đoạn nhiệt (ΔH_hệ = 0) và chuỗi khử đơn vị 1 dòng',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập phương trình Nguyên lý I Nhiệt động lực học cho hệ đoạn nhiệt):</b> Trong nhiệt lượng kế cách nhiệt ở áp suất khí quyển không đổi, tổng biến thiên enthalpy của toàn hệ cô lập (gồm phần biến đổi hóa học <code>ΔH<sub>hóa</sub> = n × ΔH</code> và phần biến đổi nhiệt vật lí <code>ΔH<sub>nhiệt</sub> = C × ΔT</code>) luôn bằng <code>0</code>:</p>
            <div class="math-block">n(CaO) × ΔH + C × ΔT = 0 ⟹ ΔT = ${H.frac('−n(CaO) × ΔH', 'C')} = ${H.frac('−0.10 × (−65)', '0.50')} = +13 °C</div>
            <p><b>Bước 2 (Trình bày chuỗi thừa số khử thứ nguyên Factor-Label chuẩn USNCO):</b> Ghép liên tiếp các hệ số chuyển đổi sao cho từng cặp đơn vị <code>g</code>, <code>mol</code> và <code>kJ</code> ở tử và mẫu tự gạch chéo triệt tiêu nhau:</p>
            <div class="math-block">ΔT = 5.6 g × ${H.frac('1 mol', '56 g')} × ${H.frac('65 kJ', '1 mol')} × ${H.frac('1 °C', '0.50 kJ')} = 13 °C</div>
            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 phân chia từng đại lượng vật lí trung gian (<code>n → Q → ΔT</code>) rất sáng sủa. Trong khi đó, phương trình <code>n × ΔH + C × ΔT = 0</code> và chuỗi <b>Factor-Label</b> của <b>Cách 2</b> là chuẩn mực trình bày của kỳ thi Olympiad Hóa học Mỹ (USNCO) &amp; Úc (ANCQ): hai dấu trừ <code>−(−65)</code> tự động triệt tiêu cho ra <code>ΔT = +13 °C &gt; 0</code> và việc kiểm soát đơn vị ngay trên phân số giúp miễn nhiễm 100% với lỗi nhân nhầm <code>Q × C</code> thay vì chia <code>Q ÷ C</code>!</p>
      `
        }
      ],
      finalAnswerHtml: 'Nhiệt độ của hệ trong nhiệt lượng kế tăng thêm <code>ΔT = 13 °C</code>.',
      answerCalcHtml: `<code>n(CaO) = 5.6 ÷ 56 = 0.10 mol ⟹ Q<sub>tỏa</sub> = 0.10 × 65 = 6.5 kJ ⟹ ΔT = Q<sub>tỏa</sub> ÷ C = 6.5 ÷ 0.50 = 13 °C</code>.`,
      answerVerifyHtml: `Kiểm chứng năng lượng hai chiều: nhiệt lượng dung dịch hấp thụ <code>C × ΔT = 0.50 kJ/°C × 13 °C = 6.50 kJ</code>; biến thiên enthalpy hóa học <code>n × ΔH = 0.10 mol × (−65 kJ/mol) = −6.50 kJ</code>; tổng <code>6.50 + (−6.50) = 0</code> (bảo toàn năng lượng tuyệt đối).`,
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Hiểu ngược dấu âm của ΔH = −65 kJ/mol thành nhiệt độ nước bị giảm):</b> Nhầm lẫn dấu giảm hóa năng của chất phản ứng với dấu biến thiên nhiệt độ của nhiệt kế, điền dấu âm (dẫn tới đáp số sai <code>−13 °C</code>). Hãy nhớ: tôi vôi <code>CaO</code> ngoài đời thực làm nước sôi bốc khói!</li><li><b>Bẫy 2 (Nhân Q với nhiệt dung C thay vì chia cho C):</b> Không để ý đơn vị <code>kJ/°C</code> nên lấy <code>6.5 × 0.50</code> (dẫn tới đáp số sai <code>3.25 °C</code> và sai thứ nguyên thành <code>kJ²/°C</code>).</li><li><b>Bẫy 3 (Tính sai phân tử khối CaO thành 40 + 16 × 2 = 72):</b> Nhầm công thức vôi sống <code>CaO</code> (<code>M = 56</code>) sang <code>CaO₂</code> hoặc <code>Ca(OH)₂</code> (<code>M = 74</code>) làm sai lệch số mol ngay từ Bước 1 (dẫn tới đáp số sai <code>9.84 °C</code>).</li></ul>`,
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trái ngược với phản ứng tôi vôi tỏa nhiệt ở Bài 1, khi tinh thể muối amoni nitrat <code>NH₄NO₃</code> tan vào nước trong túi chườm lạnh thể thao, năng lượng cần thiết để phá vỡ mạng lưới tinh thể ion <code>NH₄⁺ — NO₃⁻</code> lớn vượt trội so với năng lượng giải phóng khi các phân tử nước bao bọc (hiđrat hóa) các ion đó. Kết quả là quá trình hòa tan có <code>ΔH = +25.0 kJ/mol &gt; 0</code> (<b>thu nhiệt</b>): muối buộc phải "rút trộm" động năng nhiệt trực tiếp từ chính <code>250 g</code> dung dịch trong túi, làm nhiệt độ của túi tụt xuống dưới nhiệt độ phòng <code>24.0 °C</code>! Bài toán cài sẵn hai chốt chặn kỹ thuật cực hay: sự lệch bậc đơn vị giữa <code>kJ</code> và <code>J</code>, và công thức <code>NH₄NO₃</code> có tới <b>hai</b> nguyên tử nitơ ở hai đầu.</p>
        <ol>
          <li><b>Mở khóa 1 (Tính đúng M = 80 g/mol và đổi nhiệt lượng thu vào sang đơn vị Jun):</b> Đếm đủ <code>2N + 4H + 3O = 80 g/mol</code> để tìm <code>n = 0.20 mol</code>, tính <code>Q<sub>thu</sub> = 5.0 kJ</code> rồi đổi ngay thành <code>5000 J</code> cho khớp với nhiệt dung riêng <code>c = 4.0 J/(g·°C)</code>.</li>
          <li><b>Mở khóa 2 (Tính độ sụt giảm nhiệt độ ΔT<sub>giảm</sub> trên đúng 250 g dung dịch):</b> Đề nêu rõ muối tan vào nước <i>"tạo thành 250 g dung dịch"</i>, nên tổng nhiệt dung của dung dịch là <code>250 × 4.0 = 1000 J/°C</code>, từ đó suy ra độ hạ nhiệt độ <code>5.0 °C</code>.</li>
          <li><b>Mở khóa 3 (Trừ khỏi nhiệt độ ban đầu vì quá trình thu nhiệt):</b> Lấy nhiệt độ phòng ban đầu <code>24.0 °C</code> trừ đi độ giảm <code>5.0 °C</code> để ra nhiệt độ lạnh cuối cùng của túi chườm.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện túi chườm lạnh, Tính khối lượng mol &amp; Đồng bộ đơn vị SI/Jun):</b></p>
          <ul>
            <li>Khối lượng muối amoni nitrat khan: <code>m(NH₄NO₃) = 16.0 g</code>; phân tử khối tính đủ cả 2 nguyên tử nitơ: <code>M(NH₄NO₃) = 14 + 4 × 1 + 14 + 3 × 16 = 14 + 4 + 14 + 48 = 80 g/mol</code>.</li>
            <li>Tổng khối lượng dung dịch thu được sau khi muối tan hết vào nước: <code>m<sub>dd</sub> = 250 g</code>; nhiệt dung riêng của dung dịch: <code>c = 4.0 J/(g·°C)</code>.</li>
            <li>Enthalpy hòa tan mol: <code>ΔH = +25.0 kJ/mol &gt; 0</code> (quá trình <b>thu nhiệt</b>). Đổi sang đơn vị Jun (<code>1 kJ = 1000 J</code>) để khớp với <code>c</code>: <code>ΔH = +25000 J/mol</code>.</li>
            <li>Nhiệt độ ban đầu trước khi bóp vỡ vách ngăn: <code>T<sub>đầu</sub> = 24.0 °C</code> (hệ đoạn nhiệt, bỏ qua trao đổi nhiệt với môi trường ngoài).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Khóa chính xác <code>M(NH₄NO₃) = 80 g/mol</code>, đồng bộ năng lượng về đơn vị <code>J</code> (<code>ΔH = +25000 J/mol</code>) và xác nhận <code>m<sub>dd</sub> = 250 g</code>.</p>

          <p><b>Bước 2 (Áp dụng phương trình cân bằng nhiệt cho quá trình hòa tan thu nhiệt):</b> Khi <code>n</code> mol <code>NH₄NO₃</code> hòa tan phân ly theo phương trình <code>NH₄NO₃(r) ${H.rxn('H₂O')} NH₄⁺(dd) + NO₃⁻(dd)</code> (<code>ΔH = +25.0 kJ/mol &gt; 0</code>) trong túi chườm cô lập nhiệt, lượng nhiệt <code>Q<sub>thu</sub></code> mà quá trình phá vỡ mạng tinh thể hấp thụ được rút hoàn toàn từ nhiệt năng của <code>250 g</code> dung dịch:</p>
          <div class="math-block">n(NH₄NO₃) = ${H.frac('m(NH₄NO₃)', 'M(NH₄NO₃)')} &nbsp;&nbsp;;&nbsp;&nbsp; Q<sub>thu</sub> = n(NH₄NO₃) × ΔH</div>
          <p>Do bị mất nhiệt lượng <code>Q<sub>thu</sub></code>, dung dịch hạ nhiệt độ một lượng <code>ΔT<sub>giảm</sub> &gt; 0</code> đến nhiệt độ cuối <code>T<sub>cuối</sub></code> theo hệ thức:</p>
          <div class="math-block">Q<sub>dd nhường</sub> = m<sub>dd</sub> × c × ΔT<sub>giảm</sub> = Q<sub>thu</sub> ⟹ ΔT<sub>giảm</sub> = ${H.frac('Q<sub>thu</sub>', 'm<sub>dd</sub> × c')} ⟹ T<sub>cuối</sub> = T<sub>đầu</sub> − ΔT<sub>giảm</sub></div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập rõ dấu trừ vật lí <code>T<sub>cuối</sub> = T<sub>đầu</sub> − Q<sub>thu</sub> ÷ (m<sub>dd</sub> × c)</code> đặc trưng của mọi quá trình thu nhiệt.</p>

          <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước kèm đơn vị):</b> Tính số mol <code>NH₄NO₃</code> hòa tan và tổng nhiệt lượng <code>Q<sub>thu</sub></code> tính theo cả <code>kJ</code> và <code>J</code>:</p>
          <div class="math-block">n(NH₄NO₃) = ${H.frac('16.0 g', '80 g/mol')} = 0.20 mol ⟹ Q<sub>thu</sub> = 0.20 mol × 25.0 kJ/mol = 5.0 kJ = 5000 J</div>
          <p>Tính tổng nhiệt dung của <code>250 g</code> dung dịch và độ giảm nhiệt độ <code>ΔT<sub>giảm</sub></code>:</p>
          <div class="math-block">C<sub>dd</sub> = m<sub>dd</sub> × c = 250 g × 4.0 J/(g·°C) = 1000 J/°C ⟹ ΔT<sub>giảm</sub> = ${H.frac('5000 J', '1000 J/°C')} = 5.0 °C</div>
          <p>Suy ra nhiệt độ cuối cùng của túi chườm lạnh ngay khi muối vừa tan hết:</p>
          <div class="math-block">T<sub>cuối</sub> = 24.0 °C − 5.0 °C = 19.0 °C = 19 °C</div>
          <p>✅ <b>Chốt Bước 3:</b> Nhiệt độ túi chườm hạ đi <code>5.0 °C</code>, đạt nhiệt độ cuối cùng là <code>T<sub>cuối</sub> = 19 °C</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra tính hợp lí thực tế &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra chiều biến thiên thực tế:</b> Túi chườm lạnh sơ cứu chấn thương bắt buộc phải mát hơn nhiệt độ phòng (<code>19 °C &lt; 24.0 °C</code>, hợp lí hoàn toàn).</li>
            <li><b>Thử ngược cân bằng Jun:</b> Khi <code>250 g</code> dung dịch (<code>c = 4.0 J/(g·°C)</code>) hạ từ <code>24.0 °C</code> xuống <code>19.0 °C</code>, nó nhường ra <code>250 × 4.0 × 5.0 = 5000 J = 5.0 kJ</code>, vừa khít năng lượng hòa tan <code>0.20 mol × 25.0 kJ/mol = 5.0 kJ</code>!</li>
            <li><b>Kết luận:</b> Nhiệt độ cuối cùng của túi chườm lạnh là <code>19 °C</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Áp dụng phương trình bảo toàn tổng enthalpy có dấu cho hệ cô lập):</b> Xem toàn bộ túi chườm là một hệ đoạn nhiệt kín tại áp suất không đổi (<code>ΔH<sub>toàn hệ</sub> = 0</code>). Tổng đại số của biến thiên enthalpy hòa tan (<code>+n × ΔH</code>) và biến thiên enthalpy nhiệt của dung dịch (<code>m<sub>dd</sub> × c × (T<sub>cuối</sub> − T<sub>đầu</sub>)</code>) luôn bằng <code>0</code>:</p>
          <div class="math-block">n × ΔH + m<sub>dd</sub> × c × (T<sub>cuối</sub> − T<sub>đầu</sub>) = 0</div>
          <p><b>Bước 2 (Thay trực tiếp các đại lượng kèm dấu chuẩn Jun và giải T<sub>cuối</sub>):</b> Với <code>n = 0.20 mol</code>, <code>ΔH = +25000 J/mol</code>, <code>m<sub>dd</sub> = 250 g</code>, <code>c = 4.0 J/(g·°C)</code> và <code>T<sub>đầu</sub> = 24.0 °C</code>:</p>
          <div class="math-block">0.20 × (+25000) + 250 × 4.0 × (T<sub>cuối</sub> − 24.0) = 0 ⟹ 5000 + 1000(T<sub>cuối</sub> − 24.0) = 0 ⟹ T<sub>cuối</sub> = 24.0 − 5.0 = 19 °C</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 tính độ lớn <code>ΔT<sub>giảm</sub></code> rồi mới trừ thủ công khỏi <code>T<sub>đầu</sub></code>; còn phương trình đại số <code>nΔH + mc(T<sub>cuối</sub> − T<sub>đầu</sub>) = 0</code> ở <b>Cách 2</b> là quy tắc vàng tự động xử lý dấu: nếu <code>ΔH &gt; 0</code> thì <code>(T<sub>cuối</sub> − T<sub>đầu</sub>)</code> tự khắc ra âm (lạnh đi), nếu <code>ΔH &lt; 0</code> thì tự khắc ra dương (nóng lên), loại bỏ 100% tai nạn cộng nhầm dấu trong phòng thi áp lực cao!</p>
      `,
        finalAnswerHtml: 'Nhiệt độ cuối cùng của túi chườm lạnh là <code>19 °C</code>.',
        answerCalcHtml: `<code>n(NH₄NO₃) = 16.0 ÷ 80 = 0.20 mol ⟹ Q<sub>thu</sub> = 0.20 × 25.0 kJ = 5000 J ⟹ ΔT<sub>giảm</sub> = 5000 ÷ (250 × 4.0) = 5.0 °C ⟹ T<sub>cuối</sub> = 24.0 − 5.0 = 19 °C</code>.`,
        answerVerifyHtml: `Thay <code>T<sub>cuối</sub> = 19 °C</code> vào phương trình đoạn nhiệt: <code>ΔH<sub>hệ</sub> = 0.20 × (+25000 J) + 250 × 4.0 × (19 − 24) J = +5000 J − 5000 J = 0 J</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Ba cái bẫy liên hoàn khiến thí sinh mất điểm nhiều nhất ở Bài 2</div><ul><li><b>Bẫy 1 (Cộng nhầm +5.0 °C vì thấy dấu dương trong ΔH = +25.0 kJ/mol):</b> Lấy <code>24.0 + 5.0</code> làm túi chườm lạnh biến thành túi sưởi (dẫn tới đáp số sai <code>29 °C</code>)! Nhớ kỹ: <code>ΔH &gt; 0</code> là hệ thu nhiệt từ nước nên nước phải lạnh đi!</li><li><b>Bẫy 2 (Quên đổi 5.0 kJ sang 5000 J hoặc đếm sót nguyên tử N thứ hai trong NH₄NO₃):</b> Nếu quên nhân <code>1000</code> sẽ ra <code>ΔT = 0.005 °C</code> (đáp số sai <code>23.995 °C</code>); nếu quên <code>N</code> trong gốc <code>NO₃⁻</code> tính nhầm <code>M = 66 g/mol</code> sẽ ra <code>ΔT = 6.06 °C</code> (đáp số sai <code>17.94 °C</code>).</li><li><b>Bẫy 3 (Cộng lặp khối lượng muối 16 g vào 250 g dung dịch):</b> Đề đã ghi rõ <i>"tạo thành 250 g dung dịch"</i> (tức <code>234 g H₂O + 16 g muối = 250 g</code>); nếu cộng thêm thành <code>266 g</code> sẽ chia lệch nhiệt dung (dẫn tới đáp số sai <code>19.3 °C</code>).</li></ul>`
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong thực hành Động hóa học, việc cắm cảm biến đo trực tiếp nồng độ <code>H₂O₂</code> giảm đi từng giây trong dung dịch đang sủi bọt là rất khó, nên các nhà hóa học dẫn khí <code>O₂</code> thoát ra vào ống đong khí úp ngược để đo gián tiếp. Muốn quy từ lượng bọt khí <code>O₂</code> thu được về <b>tốc độ tiêu thụ trung bình theo nồng độ của <code>H₂O₂</code></b> (đơn vị <code>mol/(L·s)</code>), bạn bắt buộc phải đi qua hai trạm kiểm soát mà công thức máy móc hay bỏ quên: (1) <b>Trạm tỉ lượng phương trình</b> — cứ <code>1</code> phân tử <code>O₂</code> bay ra là đã có <code>2</code> phân tử <code>H₂O₂</code> hy sinh; và (2) <b>Trạm mật độ thể tích</b> — tốc độ phản ứng trong dung dịch tính trên <i>mỗi Lít dung dịch</i> (<code>0.10 L</code>) chứ không phải chỉ chia số mol cho thời gian!</p>
        <ol>
          <li><b>Mở khóa 1 (Quy đổi số mol sản phẩm khí O₂ về số mol chất tham gia H₂O₂):</b> Nhìn hệ số cân bằng <code>2H₂O₂ ⟶ 2H₂O + 1O₂↑</code>, nhân đôi lượng <code>O₂</code> (<code>0.030 mol</code>) để được lượng <code>H₂O₂</code> đã phân hủy (<code>0.060 mol</code>).</li>
          <li><b>Mở khóa 2 (Chia cho thể tích dung dịch chuẩn Lít để tìm độ giảm nồng độ mol):</b> Với thể tích bình <code>V = 100 mL = 0.10 L</code> không đổi, nồng độ <code>H₂O₂</code> đã giảm một lượng <code>|ΔC(H₂O₂)| = 0.060 ÷ 0.10 = 0.60 mol/L</code>.</li>
          <li><b>Mở khóa 3 (Chia độ giảm nồng độ cho khoảng thời gian Δt = 40 s):</b> Tính thương số <code>0.60 ÷ 40</code> để chốt tốc độ trung bình đúng thứ nguyên <code>mol/(L·s)</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện động học thực nghiệm &amp; Đổi đơn vị thể tích chuẩn Lít):</b></p>
          <ul>
            <li>Thể tích dung dịch <code>H₂O₂</code> trong bình phản ứng (coi không đổi): <code>V<sub>dd</sub> = 100 mL = 100 ÷ 1000 L = 0.10 L</code>.</li>
            <li>Khoảng thời gian theo dõi phản ứng ban đầu: <code>Δt = 40 s</code> (giây).</li>
            <li>Lượng sản phẩm khí oxi thu được sau <code>40 s</code>: <code>n(O₂) = 0.030 mol</code> (chất <code>MnO₂</code> chỉ đóng vai trò xúc tác dị thể tăng tốc phản ứng, không bị tiêu hao).</li>
            <li>Đại lượng cần tính: tốc độ trung bình của sự tiêu thụ <code>H₂O₂</code> theo nồng độ <code>v̄(H₂O₂) = −ΔC(H₂O₂) ÷ Δt</code> (đơn vị: <code>mol/(L·s)</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Chuẩn hóa thể tích dung dịch về <code>V<sub>dd</sub> = 0.10 L</code>, thời gian <code>Δt = 40 s</code> và lượng khí <code>n(O₂) = 0.030 mol</code>.</p>

          <p><b>Bước 2 (Áp dụng tỉ lượng phương trình hóa học &amp; Định nghĩa tốc độ trung bình theo nồng độ):</b> Xét phương trình hóa học phân hủy hiđro peoxit đã cân bằng hệ số nguyên:</p>
          <div class="math-block">2H₂O₂(dd) ${H.rxn('MnO₂')} 2H₂O(l) + O₂(k)↑</div>
          <ul>
            <li>Theo tỉ lệ hệ số hợp thức <code>2 : 1</code> giữa <code>H₂O₂</code> và <code>O₂</code>, lượng <code>H₂O₂</code> đã tiêu thụ luôn gấp đôi lượng <code>O₂</code> sinh ra: <code>n(H₂O₂<sub>pư</sub>) = 2 × n(O₂)</code>.</li>
            <li>Vì <code>H₂O₂</code> là chất tham gia bị giảm nồng độ nên độ biến thiên nồng độ của nó mang dấu âm: <code>ΔC(H₂O₂) = C<sub>sau</sub> − C<sub>đầu</sub> = −n(H₂O₂<sub>pư</sub>) ÷ V<sub>dd</sub></code>.</li>
            <li>Theo định nghĩa tốc độ tiêu thụ chất phản ứng (luôn là số dương, có dấu trừ phía trước <code>ΔC</code> để khử dấu âm):</li>
          </ul>
          <div class="math-block">v̄(H₂O₂) = ${H.frac('−ΔC(H₂O₂)', 'Δt')} = ${H.frac('n(H₂O₂<sub>pư</sub>)', 'V<sub>dd</sub> × Δt')} = ${H.frac('2 × n(O₂)', 'V<sub>dd</sub> × Δt')}</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức tường minh <code>v̄(H₂O₂) = [2 × n(O₂)] ÷ (V<sub>dd</sub> × Δt)</code> đảm bảo chuẩn cả hệ số tỉ lượng lẫn thứ nguyên.</p>

          <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước kèm đơn vị):</b> Tính số mol <code>H₂O₂</code> đã bị phân hủy và độ biến thiên nồng độ mol <code>ΔC(H₂O₂)</code> sau <code>40 giây</code>:</p>
          <div class="math-block">n(H₂O₂<sub>pư</sub>) = 2 × 0.030 mol = 0.060 mol ⟹ ΔC(H₂O₂) = −${H.frac('0.060 mol', '0.10 L')} = −0.60 mol/L</div>
          <p>Thay <code>ΔC(H₂O₂) = −0.60 mol/L</code> và <code>Δt = 40 s</code> vào biểu thức tốc độ trung bình:</p>
          <div class="math-block">v̄(H₂O₂) = ${H.frac('−(−0.60 mol/L)', '40 s')} = ${H.frac('0.60', '40')} mol/(L·s) = 0.015 mol/(L·s)</div>
          <p>✅ <b>Chốt Bước 3:</b> Tốc độ trung bình của sự tiêu thụ <code>H₂O₂</code> trong <code>40 giây</code> đầu bằng <code>0.015 mol/(L·s)</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên động học &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra thứ nguyên:</b> Tử số là nồng độ <code>mol/L</code>, mẫu số là thời gian <code>s</code> ⇒ thương số có đơn vị <code>(mol/L) ÷ s = mol/(L·s)</code> (khớp 100% đơn vị đề bài yêu cầu).</li>
            <li><b>Thử ngược lại lượng khí O₂:</b> Với tốc độ giảm nồng độ <code>0.015 mol/(L·s)</code> duy trì trong <code>40 s</code> trên bình <code>0.10 L</code>, số mol <code>H₂O₂</code> mất đi là <code>0.015 × 40 × 0.10 = 0.060 mol</code>, giải phóng đúng <code>0.060 ÷ 2 = 0.030 mol O₂</code>!</li>
            <li><b>Kết luận:</b> Tốc độ trung bình tiêu thụ <code>H₂O₂</code> là <code>0.015 mol/(L·s)</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Tính tốc độ trung bình chuẩn hóa của toàn phản ứng theo sản phẩm O₂):</b> Theo chuẩn IUPAC cho phản ứng tổng quát <code>aA ⟶ bB</code>, tốc độ trung bình chuẩn hóa <code>v̄<sub>pư</sub></code> (chia cho hệ số tỉ lượng của từng chất) là một đại lượng duy nhất cho mọi chất trong phương trình: <code>v̄<sub>pư</sub> = v̄(H₂O₂) ÷ 2 = v̄(O₂) ÷ 1</code>. Tính ngay tốc độ hình thành khí <code>O₂</code> quy về một đơn vị thể tích dung dịch:</p>
          <div class="math-block">v̄<sub>pư</sub> = v̄(O₂) = ${H.frac('Δn(O₂)', 'V<sub>dd</sub> × Δt')} = ${H.frac('0.030 mol', '0.10 L × 40 s')} = ${H.frac('0.030', '4.0')} = 0.0075 mol/(L·s)</div>
          <p><b>Bước 2 (Nhân hệ số tỉ lượng ν = 2 để suy ra tốc độ riêng của H₂O₂):</b> Từ đẳng thức bất biến <code>v̄(H₂O₂) ÷ 2 = v̄<sub>pư</sub></code>, ta nhân với hệ số <code>2</code> của <code>H₂O₂</code>:</p>
          <div class="math-block">v̄(H₂O₂) = 2 × v̄<sub>pư</sub> = 2 × 0.0075 mol/(L·s) = 0.015 mol/(L·s)</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách đều dẫn về phép tính <code>0.060 ÷ 4.0 = 0.015 mol/(L·s)</code>. Cách 1 rất tự nhiên khi chỉ hỏi 1 chất; còn tư duy <b>tốc độ chuẩn hóa <code>v̄<sub>pư</sub> = |ΔCᵢ| ÷ (νᵢ Δt)</code></b> của <b>Cách 2</b> là công cụ bắt buộc ở các bài thi Hóa Lý Olympiad khi phương trình có các hệ số chéo lẻ phức tạp (như <code>5H₂O₂ + 2MnO₄⁻ + 6H⁺ ⟶ 2Mn²⁺ + 5O₂ + 8H₂O</code>, chỉ cần tính <code>v̄<sub>pư</sub></code> một lần là suy ra tốc độ của cả 6 chất!).</p>
      `,
        finalAnswerHtml: 'Tốc độ trung bình tiêu thụ <code>H₂O₂</code> trong <code>40 giây</code> đầu là <code>0.015 mol/(L·s)</code>.',
        answerCalcHtml: `<code>n(H₂O₂<sub>pư</sub>) = 2 × 0.030 = 0.060 mol; |ΔC(H₂O₂)| = 0.060 ÷ 0.10 = 0.60 M ⟹ v̄(H₂O₂) = 0.60 ÷ 40 = 0.015 mol/(L·s)</code>.`,
        answerVerifyHtml: `Đối chiếu qua tốc độ chuẩn hóa: <code>v̄(O₂) = 0.030 ÷ (0.10 × 40) = 0.0075 mol/(L·s)</code> và <code>v̄(H₂O₂) = 0.015 mol/(L·s)</code>; tỉ số <code>v̄(H₂O₂) : v̄(O₂) = 0.015 : 0.0075 = 2 : 1</code> (khớp 100% hệ số cân bằng!).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy hệ số tỉ lượng &amp; thể tích dung dịch ở Bài 3</div><ul><li><b>Bẫy 1 (Quên nhân hệ số tỉ lượng 2 của H₂O₂ trên phương trình):</b> Tính thẳng tốc độ theo số mol <code>O₂</code> bằng <code>0.030 ÷ (0.10 × 40)</code> mà quên rằng mỗi mol <code>O₂</code> tiêu tốn tới <code>2 mol H₂O₂</code> (dẫn tới đáp số sai mất một nửa: <code>0.0075 mol/(L·s)</code>).</li><li><b>Bẫy 2 (Quên chia cho thể tích dung dịch 0.10 L hoặc quên đổi 100 mL sang Lít):</b> Nếu lấy trực tiếp số mol chia thời gian <code>0.060 ÷ 40</code> sẽ ra <code>0.0015 mol/s</code> (sai thứ nguyên!); còn nếu để nguyên <code>V = 100 mL</code> chia <code>0.060 ÷ (100 × 40)</code> sẽ lệch 1000 lần (dẫn tới đáp số sai <code>0.000015</code>).</li></ul>`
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Hãy hình dung giản đồ thế năng của phản ứng thuận nghịch <code>A + B ⇌ C</code> như một cung đường đèo nối hai thung lũng: <b>Thung lũng Chất đầu <code>(A + B)</code></b> nằm ở độ cao mốc <code>0 kJ/mol</code>, còn <b>Thung lũng Sản phẩm <code>C</code></b> nằm sâu hơn ở độ cao <code>−40 kJ/mol</code> (vì <code>ΔH = −40 kJ/mol</code>). Muốn đi từ <code>A + B</code> sang <code>C</code> khi chưa có xúc tác, phân tử phải leo qua <b>Đỉnh đèo Trạng thái chuyển tiếp</b> cao <code>+85 kJ/mol</code>. Khi thêm xúc tác kim loại <code>Pt</code>, nó giống hệt việc đào một <i>đường hầm xuyên núi thấp hơn đỉnh đèo cũ <code>30 kJ/mol</code></i> (đỉnh hầm mới ở <code>+55 kJ/mol</code>), nhưng <b>tuyệt đối không nâng hay hạ nền đất của hai thung lũng hai bên</b>! Vì vậy người đi ngược từ đáy thung lũng sâu <code>C (−40)</code> lên đỉnh hầm <code>(+55)</code> phải leo cả đoạn từ <code>−40</code> lên <code>0</code> cộng thêm từ <code>0</code> lên <code>+55</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Hạ đỉnh rào thế chiều thuận khi có xúc tác Pt):</b> Lấy năng lượng hoạt hóa thuận ban đầu <code>85 kJ/mol</code> trừ đi độ hạ đỉnh <code>30 kJ/mol</code> được rào thế thuận mới <code>E'<sub>a,thuận</sub> = 55 kJ/mol</code>.</li>
          <li><b>Mở khóa 2 (Khóa bất biến nhiệt động học ΔH = −40 kJ/mol):</b> Enthalpy là hàm trạng thái chỉ phụ thuộc đầu và cuối, nên có hay không có xúc tác <code>Pt</code> thì hiệu mức năng lượng <code>ΔH = E'<sub>a,thuận</sub> − E'<sub>a,nghịch</sub></code> vẫn giữ nguyên bằng <code>−40 kJ/mol</code>.</li>
          <li><b>Mở khóa 3 (Giải tìm rào thế nghịch có chú ý dấu âm kép):</b> Từ <code>−40 = 55 − E'<sub>a,nghịch</sub></code> suy ra <code>E'<sub>a,nghịch</sub> = 55 − (−40) = 95 kJ/mol</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt thông số giản đồ thế năng trước và sau khi thêm xúc tác Pt):</b></p>
          <ul>
            <li>Phản ứng thuận nghịch đang khảo sát: <code>A + B</code> ${H.eqRxn('')} <code>C</code>.</li>
            <li>Khi <b>chưa có chất xúc tác</b>: năng lượng hoạt hóa chiều thuận <code>E<sub>a,thuận</sub> = 85 kJ/mol</code>; biến thiên enthalpy của phản ứng thuận <code>ΔH = −40 kJ/mol</code> (mức sản phẩm <code>C</code> thấp hơn mức chất đầu <code>A + B</code> một bậc <code>40 kJ/mol</code>).</li>
            <li>Tác động của chất xúc tác <code>Pt</code>: mở cơ chế hấp phụ bề mặt mới có đỉnh rào thế năng lượng hoạt hóa chiều thuận thấp hơn trước một đoạn <code>ΔE<sub>a</sub> = 30 kJ/mol</code>.</li>
            <li>Đại lượng cần tìm: năng lượng hoạt hóa của phản ứng <b>nghịch</b> khi có mặt xúc tác <code>Pt</code>, ký hiệu <code>E'<sub>a,nghịch</sub></code> (đơn vị: <code>kJ/mol</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Xác định rõ ba thông số gốc trên trục năng lượng (<code>E<sub>a,thuận</sub> = 85</code>, <code>ΔH = −40</code>, độ hạ rào thế <code>ΔE<sub>a</sub> = 30 kJ/mol</code>).</p>

          <p><b>Bước 2 (Áp dụng hai định luật nền tảng của Giản đồ Năng lượng Hoạt hóa &amp; Xúc tác):</b> Trên bề mặt thế năng của một phản ứng thuận nghịch đi qua cùng trạng thái chuyển tiếp xúc tác, ta luôn có hai quy luật vật lí bất di bất dịch:</p>
          <ul>
            <li><b>Quy luật 1 (Tính bất biến của hàm trạng thái Enthalpy):</b> Chất xúc tác <code>Pt</code> hoàn toàn không tham gia vào thành phần chất đầu <code>(A + B)</code> hay sản phẩm cuối <code>(C)</code>, nên mức enthalpy của hai trạng thái biên không đổi ⇒ <code>ΔH<sub>có xúc tác</sub> = ΔH<sub>không xúc tác</sub> = −40 kJ/mol</code>, và <code>E'<sub>a,thuận</sub> = E<sub>a,thuận</sub> − ΔE<sub>a</sub></code>.</li>
            <li><b>Quy luật 2 (Hệ thức nối rào thế hai chiều với ΔH):</b> Hiệu giữa rào thế chiều thuận và rào thế chiều nghịch luôn bằng biến thiên enthalpy của phản ứng thuận:</li>
          </ul>
          <div class="math-block">E'<sub>a,thuận</sub> = E<sub>a,thuận</sub> − ΔE<sub>a</sub> &nbsp;&nbsp;;&nbsp;&nbsp; ΔH = E'<sub>a,thuận</sub> − E'<sub>a,nghịch</sub></div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập cặp phương trình chuẩn dấu <code>E'<sub>a,thuận</sub> = E<sub>a,thuận</sub> − ΔE<sub>a</sub></code> và <code>E'<sub>a,nghịch</sub> = E'<sub>a,thuận</sub> − ΔH</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm dấu âm tường minh):</b> Trước hết tính năng lượng hoạt hóa của chiều thuận khi có mặt xúc tác <code>Pt</code>:</p>
          <div class="math-block">E'<sub>a,thuận</sub> = 85 kJ/mol − 30 kJ/mol = 55 kJ/mol</div>
          <p>Thay <code>E'<sub>a,thuận</sub> = 55 kJ/mol</code> và <code>ΔH = −40 kJ/mol</code> (đặt trong ngoặc đơn để tuyệt đối không nhầm dấu trừ!) vào phương trình liên hệ <code>ΔH = E'<sub>a,thuận</sub> − E'<sub>a,nghịch</sub></code>:</p>
          <div class="math-block">−40 = 55 − E'<sub>a,nghịch</sub> ⟹ E'<sub>a,nghịch</sub> = 55 − (−40) = 55 + 40 = 95 kJ/mol</div>
          <p>✅ <b>Chốt Bước 3:</b> Năng lượng hoạt hóa của phản ứng nghịch khi có mặt chất xúc tác <code>Pt</code> bằng chính xác <code>E'<sub>a,nghịch</sub> = 95 kJ/mol</code>.</p>

          <p><b>Bước 4 (Thử lại trên hệ trục tọa độ năng lượng tuyệt đối &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra bằng hệ trục cao độ năng lượng:</b> Chọn mốc <code>H(A + B) = 0 kJ/mol</code> ⇒ mức sản phẩm <code>H(C) = −40 kJ/mol</code>; đỉnh chuyển tiếp ban đầu ở <code>+85 kJ/mol</code>, sau khi có <code>Pt</code> hạ xuống mức <code>+85 − 30 = +55 kJ/mol</code>. Độ cao leo ngược từ <code>C (−40)</code> lên đỉnh mới <code>(+55)</code> là <code>(+55) − (−40) = 95 kJ/mol</code>!</li>
            <li><b>Kiểm tra bất đẳng thức nhiệt động:</b> Vì chiều thuận tỏa nhiệt (<code>ΔH &lt; 0</code>) nên chiều nghịch là chiều thu nhiệt, bắt buộc rào thế nghịch phải cao hơn rào thế thuận (<code>95 kJ/mol &gt; 55 kJ/mol</code>, hiệu số <code>55 − 95 = −40 = ΔH</code>, khớp 100%).</li>
            <li><b>Kết luận:</b> Giá trị năng lượng hoạt hóa nghịch khi có xúc tác là <code>95 kJ/mol</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Tính năng lượng hoạt hóa nghịch khi CHƯA có xúc tác trước):</b> Khi chưa đưa <code>Pt</code> vào hệ, phân tử sản phẩm <code>C</code> (nằm thấp hơn chất đầu <code>40 kJ/mol</code>) muốn quay ngược về <code>A + B</code> phải vượt qua đỉnh rào thế ban đầu bằng tổng của độ chênh thung lũng <code>40 kJ/mol</code> và rào thế thuận ban đầu <code>85 kJ/mol</code>:</p>
          <div class="math-block">E<sub>a,nghịch</sub> = E<sub>a,thuận</sub> − ΔH = 85 − (−40) = 125 kJ/mol</div>
          <p><b>Bước 2 (Áp dụng định lý hạ rào thế đối xứng hai chiều của chất xúc tác):</b> Vì chất xúc tác chỉ hạ thấp đỉnh trạng thái chuyển tiếp chung một đoạn <code>ΔE<sub>a</sub> = 30 kJ/mol</code> trong khi đáy sản phẩm <code>C</code> đứng yên, nên rào thế chiều nghịch cũng được giảm đi <b>cùng một lượng <code>30 kJ/mol</code> y hệt chiều thuận</b>:</p>
          <div class="math-block">E'<sub>a,nghịch</sub> = E<sub>a,nghịch</sub> − ΔE<sub>a</sub> = 125 kJ/mol − 30 kJ/mol = 95 kJ/mol</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Ý nghĩa sâu sắc trong đề thi Olympiad):</b> Cả hai lộ trình đều hội tụ về <code>95 kJ/mol</code>. Việc nhìn ra <code>E<sub>a,thuận</sub></code> và <code>E<sub>a,nghịch</sub></code> cùng giảm đúng <code>30 kJ/mol</code> ở <b>Cách 2</b> còn chứng minh trực tiếp một định lý cốt tử của Hóa Lý (rất hay hỏi ở phần Đúng/Sai của IJSO &amp; USNCO): chất xúc tác làm tăng tốc độ phản ứng thuận và tốc độ phản ứng nghịch lên <i>cùng một hệ số lần như nhau</i>, do đó giúp hệ nhanh đạt cân bằng hơn nhưng <b>không bao giờ làm dịch chuyển vị trí cân bằng hóa học</b>!</p>
      `,
        finalAnswerHtml: 'Năng lượng hoạt hóa của phản ứng nghịch khi có chất xúc tác là <code>95 kJ/mol</code>.',
        answerCalcHtml: `<code>E'<sub>a,thuận</sub> = 85 − 30 = 55 kJ/mol; ΔH = −40 kJ/mol ⟹ E'<sub>a,nghịch</sub> = E'<sub>a,thuận</sub> − ΔH = 55 − (−40) = 95 kJ/mol</code>.`,
        answerVerifyHtml: `Kiểm chứng đối xứng hai chiều: khi chưa xúc tác <code>E<sub>a,thuận</sub> − E<sub>a,nghịch</sub> = 85 − 125 = −40 kJ/mol</code>; khi có xúc tác <code>E'<sub>a,thuận</sub> − E'<sub>a,nghịch</sub> = 55 − 95 = −40 kJ/mol</code> (cả hai rào thế đều hạ đúng <code>30 kJ/mol</code> và bảo toàn <code>ΔH</code>!).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Hai bẫy dấu và ngộ nhận khái niệm xúc tác ở Bài 4</div><ul><li><b>Bẫy 1 (Quên dấu âm của ΔH = −40 kJ/mol khi chuyển vế):</b> Nhẩm vội <code>E'<sub>a,nghịch</sub> = 55 − 40</code> thay vì <code>55 − (−40)</code>, dẫn tới kết quả rào thế nghịch thấp hơn cả độ sâu thung lũng sản phẩm (dẫn tới đáp số sai <code>15 kJ/mol</code>).</li><li><b>Bẫy 2 (Ngộ nhận xúc tác làm giảm rào thế chiều thuận thì phải làm TĂNG rào thế chiều nghịch):</b> Lầm tưởng chất xúc tác "ưu ái một chiều" nên lấy <code>125 + 30</code> cho chiều nghịch (dẫn tới đáp số sai <code>155 kJ/mol</code> — điều này vi phạm Nguyên lý II Nhiệt động lực học!).</li><li><b>Bẫy 3 (Quên trừ độ hạ 30 kJ/mol của xúc tác):</b> Dừng lại ở năng lượng hoạt hóa nghịch khi chưa có xúc tác <code>85 + 40</code> (dẫn tới đáp số sai <code>125 kJ/mol</code>).</li></ul>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 103: PHA TRỘN DUNG DỊCH ĐƯỜNG CHÉO & ĐỘ TAN KẾT TINH MUỐI
       ====================================================================== */
    {
      id: 103,
      grade: 1,
      domain: 'analyt',
      curriculumRank: 5,
      traditions: ['vn', 'ru_eu'],
      topic: 'Chuyên đề 05: Pha Trộn Dung Dịch Đường Chéo & Độ Tan Kết Tinh Muối',
      shortTitle: 'Pha Trộn Dung Dịch Đường Chéo & Độ Tan Kết Tinh Muối',
      title: 'Pha Chế Nước Muối Sinh Học Bằng Quy Tắc Đường Chéo Khối Lượng',
      exam: 'KHTN Lớp 8 & Tuyển Tập Bồi Dưỡng HSG Hóa THCS',
      stars: 3,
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Quy tắc đường chéo khi pha trộn hai dung dịch cùng chất tan tuyệt đối không phải một "mẹo học thuộc lòng không rõ nguồn gốc", mà chính là <b>Định luật Bảo toàn Khối lượng Chất tan</b> được diễn đạt dưới ngôn ngữ cân bằng bù trừ: để hỗn hợp cuối cùng đạt đúng nồng độ đích <code>15%</code>, phần muối <code>NaCl</code> "dư ra" so với mốc <code>15%</code> do dung dịch đặc <code>B (25%)</code> mang vào phải bù vừa khít cho phần muối "thiếu hụt" so với mốc <code>15%</code> của dung dịch loãng <code>A (10%)</code>! Phép tính trung bình cộng giản đơn <code>(10% + 25%) ÷ 2 = 17.5%</code> cho thấy nếu trộn <code>1 : 1</code> theo khối lượng thì dung dịch sẽ bị quá mặn; do đó bắt buộc phải lấy dung dịch loãng <code>A</code> nhiều hơn dung dịch đặc <code>B</code>.</p>
        <ol>
          <li><b>Mở khóa 1 (Đo khoảng cách nồng độ tới mốc đích 15%):</b> Dung dịch <code>A (10%)</code> thiếu <code>15% − 10% = 5%</code> chất tan, trong khi dung dịch <code>B (25%)</code> thừa <code>25% − 15% = 10%</code> chất tan (gấp đôi độ thiếu của <code>A</code>).</li>
          <li><b>Mở khóa 2 (Thiết lập tỉ lệ nghịch khối lượng dung dịch theo quy tắc đòn bẩy):</b> Để lượng muối thừa bằng lượng muối thiếu (<code>5% × m<sub>A</sub> = 10% × m<sub>B</sub></code>), khối lượng dung dịch <code>A</code> phải gấp đôi khối lượng dung dịch <code>B</code> (<code>m<sub>A</sub> : m<sub>B</sub> = 2 : 1</code>).</li>
          <li><b>Mở khóa 3 (Phân bổ trên tổng khối lượng 600 g):</b> Chia tổng <code>600 g</code> dung dịch cần pha thành <code>2 + 1 = 3</code> phần bằng nhau, trong đó bình <code>A</code> chiếm đúng <code>2</code> phần.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy tắc đường chéo ★',
          title: 'Chứng minh và áp dụng cân bằng phần bù nồng độ quanh mốc mục tiêu 15%',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện pha chế, Kiểm tra đơn vị khối lượng &amp; Đặt ẩn số):</b></p>
            <ul>
              <li>Dung dịch nguồn <code>A</code> (loãng hơn mốc đích): dung dịch <code>NaCl</code> có nồng độ phần trăm khối lượng <code>C<sub>A</sub> = 10%</code>.</li>
              <li>Dung dịch nguồn <code>B</code> (đặc hơn mốc đích): dung dịch <code>NaCl</code> có nồng độ phần trăm khối lượng <code>C<sub>B</sub> = 25%</code>.</li>
              <li>Dung dịch mục tiêu sau khi trộn: tổng khối lượng <code>m<sub>đích</sub> = 600 g</code>, nồng độ phần trăm <code>C<sub>đích</sub> = 15%</code> (thỏa mãn điều kiện kẹp giữa <code>10% &lt; 15% &lt; 25%</code>).</li>
              <li>Gọi <code>m<sub>A</sub></code> và <code>m<sub>B</sub></code> (đơn vị: <code>g</code>; điều kiện: <code>0 &lt; m<sub>A</sub>, m<sub>B</sub> &lt; 600</code>) lần lượt là khối lượng dung dịch <code>A</code> và dung dịch <code>B</code> cần lấy đem trộn.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Xác định bài toán trộn hai dung dịch cùng chất tan <code>NaCl</code> với hai ẩn khối lượng <code>m<sub>A</sub>, m<sub>B</sub></code> có tổng bằng <code>600 g</code>.</p>

            <p><b>Bước 2 (Chứng minh phương trình đường chéo từ Định luật Bảo toàn Khối lượng &amp; Chất tan):</b> Khi trộn hai dung dịch của cùng một chất tan <code>NaCl</code> ở nhiệt độ thường (không xảy ra phản ứng hóa học, không kết tủa và không bay hơi nước), cả khối lượng dung dịch lẫn khối lượng chất tan đều bảo toàn tuyệt đối:</p>
            <div class="math-block">m<sub>A</sub> + m<sub>B</sub> = m<sub>đích</sub> &nbsp;&nbsp;;&nbsp;&nbsp; m<sub>A</sub> × C<sub>A</sub> + m<sub>B</sub> × C<sub>B</sub> = (m<sub>A</sub> + m<sub>B</sub>) × C<sub>đích</sub></div>
            <p>Chuyển các hạng tử chứa <code>m<sub>A</sub></code> sang vế trái và các hạng tử chứa <code>m<sub>B</sub></code> sang vế phải, ta thu được công thức Quy tắc đường chéo khối lượng:</p>
            <div class="math-block">m<sub>A</sub> × (C<sub>đích</sub> − C<sub>A</sub>) = m<sub>B</sub> × (C<sub>B</sub> − C<sub>đích</sub>) ⟺ ${H.frac('m<sub>A</sub>', 'm<sub>B</sub>')} = ${H.frac('C<sub>B</sub> − C<sub>đích</sub>', 'C<sub>đích</sub> − C<sub>A</sub>')}</div>
            <ul>
              <li>Tử số <code>C<sub>B</sub> − C<sub>đích</sub></code>: độ chênh nồng độ của bình đặc <code>B</code> so với nồng độ đích (đường chéo từ <code>B</code> sang <code>A</code>).</li>
              <li>Mẫu số <code>C<sub>đích</sub> − C<sub>A</sub></code>: độ chênh nồng độ của nồng độ đích so với bình loãng <code>A</code> (đường chéo từ <code>A</code> sang <code>B</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập chặt chẽ tỉ thức đường chéo khối lượng <code>m<sub>A</sub> ÷ m<sub>B</sub> = (C<sub>B</sub> − C<sub>đích</sub>) ÷ (C<sub>đích</sub> − C<sub>A</sub>)</code>.</p>

            <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước &amp; Tính khối lượng dung dịch A):</b> Thay <code>C<sub>A</sub> = 10%</code>, <code>C<sub>B</sub> = 25%</code> và <code>C<sub>đích</sub> = 15%</code> vào tỉ thức đường chéo:</p>
            <div class="math-block">${H.frac('m<sub>A</sub>', 'm<sub>B</sub>')} = ${H.frac('25 − 15', '15 − 10')} = ${H.frac('10', '5')} = ${H.frac('2', '1')} ⟹ m<sub>A</sub> = 2 × m<sub>B</sub></div>
            <p>Kết hợp với tổng khối lượng dung dịch sau pha chế <code>m<sub>A</sub> + m<sub>B</sub> = 600 g</code> (tổng cộng <code>2 + 1 = 3</code> phần bằng nhau, trong đó <code>m<sub>A</sub></code> chiếm <code>2</code> phần):</p>
            <div class="math-block">m<sub>A</sub> = ${H.frac('2', '2 + 1')} × 600 g = ${H.frac('2', '3')} × 600 g = 400 g &nbsp;&nbsp;(suy ra m<sub>B</sub> = 600 − 400 = 200 g)</div>
            <p>✅ <b>Chốt Bước 3:</b> Cần cân chính xác <code>m<sub>A</sub> = 400 g</code> dung dịch <code>NaCl 10%</code> (trộn cùng <code>200 g</code> dung dịch <code>NaCl 25%</code>).</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra nồng độ dung dịch sau trộn &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm toán lượng chất tan NaCl thực tế:</b> Bình <code>A</code> đóng góp <code>400 × 10% = 40.0 g NaCl</code>; bình <code>B</code> đóng góp <code>200 × 25% = 50.0 g NaCl</code>. Tổng chất tan <code>m(NaCl) = 40.0 + 50.0 = 90.0 g</code>.</li>
              <li><b>Kiểm toán tổng dung dịch và nồng độ:</b> Tổng khối lượng dung dịch <code>400 + 200 = 600 g</code>; nồng độ sau pha <code>C% = (90.0 ÷ 600) × 100% = 15.0%</code> (khớp 100% yêu cầu thí nghiệm!).</li>
              <li><b>Kết luận:</b> Khối lượng dung dịch <code>A</code> (<code>NaCl 10%</code>) cần lấy là <code>400 g</code>.</li>
            </ul>
      `
        },
        {
          tab: 'Cách 2: Hệ phương trình bảo toàn',
          title: 'Giải hệ hai phương trình đại số bảo toàn dung dịch và bảo toàn chất tan NaCl',
          bodyHtml: `
            <p><b>Bước 1 (Tính tổng khối lượng chất tan NaCl mục tiêu và lập hệ phương trình):</b> Trong <code>600 g</code> dung dịch <code>NaCl 15%</code> cần pha chế, tổng khối lượng muối <code>NaCl</code> nguyên chất bắt buộc phải có là <code>m(NaCl<sub>đích</sub>) = 600 × 15% = 600 × 0.15 = 90 g</code>. Viết trực tiếp hai phương trình bảo toàn khối lượng dung dịch và bảo toàn khối lượng <code>NaCl</code>:</p>
            <div class="math-block">m<sub>A</sub> + m<sub>B</sub> = 600 &nbsp;(1) &nbsp;&nbsp;&nbsp;và&nbsp;&nbsp;&nbsp; 0.10m<sub>A</sub> + 0.25m<sub>B</sub> = 90 &nbsp;(2)</div>
            <p><b>Bước 2 (Khử ẩn m<sub>B</sub> bằng phép thế đại số tường minh):</b> Từ <code>(1)</code> rút <code>m<sub>B</sub> = 600 − m<sub>A</sub></code> rồi thế thẳng vào <code>(2)</code> để giải 1 ẩn <code>m<sub>A</sub></code>:</p>
            <div class="math-block">0.10m<sub>A</sub> + 0.25(600 − m<sub>A</sub>) = 90 ⟹ 0.10m<sub>A</sub> + 150 − 0.25m<sub>A</sub> = 90 ⟹ 0.15m<sub>A</sub> = 150 − 90 = 60 ⟹ m<sub>A</sub> = ${H.frac('60', '0.15')} = 400 g</div>
            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 (Sơ đồ đường chéo) cực nhanh cho bài toán trộn <i>2 dung dịch</i> vì cho ngay tỉ lệ nguyên <code>2 : 1</code> chỉ bằng phép trừ nhẩm. Ngược lại, <b>Cách 2</b> (Hệ phương trình bảo toàn đại số) là nền tảng vạn năng và an toàn tuyệt đối khi bài toán nâng cấp lên trộn <b>3 dung dịch trở lên</b> hoặc pha trộn <b>có phản ứng hóa học làm thay đổi khối lượng chất tan</b> (ví dụ hòa tan oleum <code>H₂SO₄·nSO₃</code> vào dung dịch <code>H₂SO₄</code> loãng, nơi tổng khối lượng chất tan sau phản ứng tăng vượt tổng khối lượng ban đầu!).</p>
      `
        }
      ],
      finalAnswerHtml: 'Cần lấy chính xác <code>400 g</code> dung dịch <code>A</code> (<code>NaCl 10%</code>) trộn với <code>200 g</code> dung dịch <code>B</code>.',
      answerCalcHtml: `<code>m<sub>A</sub> ÷ m<sub>B</sub> = (25 − 15) ÷ (15 − 10) = 10 ÷ 5 = 2 ÷ 1 ⟹ m<sub>A</sub> = 600 × 2 ÷ (2 + 1) = 400 g</code> (trộn cùng <code>m<sub>B</sub> = 200 g</code>).`,
      answerVerifyHtml: `Kiểm tra ngược: <code>400 g</code> dd <code>10%</code> chứa <code>40 g NaCl</code>; <code>200 g</code> dd <code>25%</code> chứa <code>50 g NaCl</code>; sau trộn có <code>90 g NaCl</code> trong <code>600 g</code> dung dịch ⇒ <code>C% = 90 ÷ 600 × 100% = 15%</code> (khớp 100%).`,
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Đảo ngược tỉ số hai nhánh đường chéo):</b> Ghép nhầm hiệu số <code>15 − 10 = 5</code> cho <code>m<sub>A</sub></code> và <code>25 − 15 = 10</code> cho <code>m<sub>B</sub></code>, giải ra tỉ lệ <code>1 : 2</code> (dẫn tới đáp số sai <code>200 g</code> — đây thực chất là khối lượng của bình <code>B</code>!).</li><li><b>Bẫy 2 (Áp dụng sai đường chéo nồng độ C% trực tiếp lên thể tích V<sub>A</sub>, V<sub>B</sub>):</b> Vì khối lượng riêng <code>D (g/mL)</code> của dung dịch muối <code>25%</code> lớn hơn dung dịch <code>10%</code>, tỉ số <code>(25 − 15) ÷ (15 − 10) = 2 : 1</code> chỉ đúng cho <b>tỉ số khối lượng</b> <code>m<sub>A</sub> ÷ m<sub>B</sub></code>, tuyệt đối không phải tỉ số thể tích <code>V<sub>A</sub> ÷ V<sub>B</sub></code>!</li></ul>`,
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi rắc thêm <code>m</code> gam tinh thể muối <code>KNO₃</code> khan nguyên chất vào <code>320 g</code> dung dịch <code>15%</code> và khuấy tan hết, tại sao phép nhẩm ngây thơ <code>m = 320 × (20% − 15%) = 16 g</code> luôn bị thiếu muối? Bởi vì mỗi gam muối khan bỏ vào cốc không chỉ làm tăng tử số (khối lượng chất tan <code>m<sub>ct</sub></code>) mà đồng thời còn làm <b>phình to cả mẫu số (tổng khối lượng dung dịch tăng thành <code>320 + m</code>)</b>! Trong bức tranh biến thiên kép đó, có một "mỏ neo vật chất" đứng yên tuyệt đối không hề suy suyển một miligam nào từ đầu đến cuối: đó chính là <b>khối lượng dung môi nước <code>m(H₂O)</code></b> trong cốc!</p>
        <ol>
          <li><b>Mở khóa 1 (Bóc tách thành phần chất tan và dung môi nước ban đầu):</b> Từ <code>320 g</code> dung dịch <code>KNO₃ 15%</code>, tách riêng khối lượng muối ban đầu <code>m<sub>ct đầu</sub> = 48 g</code> và khối lượng nước cố định <code>m(H₂O) = 272 g</code>.</li>
          <li><b>Mở khóa 2 (Cập nhật đồng thời cả tử số lẫn mẫu số khi thêm m gam muối khan):</b> Sau khi hòa tan hết <code>m</code> gam <code>KNO₃</code>, lượng chất tan mới là <code>48 + m</code> và tổng khối lượng dung dịch mới là <code>320 + m</code>.</li>
          <li><b>Mở khóa 3 (Khóa phương trình nồng độ đích 20% hoặc dùng bất biến nước 80%):</b> Cho tỉ số <code>(48 + m) ÷ (320 + m) = 0.20</code> (hoặc nhận xét <code>272 g</code> nước cố định chiếm <code>80%</code> dung dịch mới) để giải ra <code>m</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện dung dịch ban đầu, Phân tách chất tan – nước &amp; Đặt ẩn số):</b></p>
          <ul>
            <li>Dung dịch <code>KNO₃</code> ban đầu trong cốc: khối lượng dung dịch <code>m<sub>dd1</sub> = 320 g</code>, nồng độ phần trăm <code>C₁ = 15% = 0.15</code>.</li>
            <li>Khối lượng muối <code>KNO₃</code> có sẵn ban đầu: <code>m<sub>ct1</sub> = 320 g × 0.15 = 48.0 g</code> (phần dung môi nước ban đầu là <code>m(H₂O) = 320 − 48.0 = 272.0 g</code>).</li>
            <li>Lượng chất thêm vào: <code>m</code> (đơn vị: <code>g</code>; điều kiện: <code>m &gt; 0</code>) tinh thể <code>KNO₃</code> khan tinh khiết (chứa <code>100% KNO₃</code> và <code>0% H₂O</code>).</li>
            <li>Trạng thái dung dịch sau khuấy: muối tan hoàn toàn (chưa chạm ngưỡng bão hòa), không bay hơi nước, đạt nồng độ mới <code>C₂ = 20% = 0.20</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Dung dịch đầu chứa <code>48.0 g KNO₃</code> và <code>272.0 g H₂O</code> trên tổng khối lượng <code>320 g</code>.</p>

          <p><b>Bước 2 (Áp dụng Bảo toàn Khối lượng cho quá trình hòa tan chất rắn khan &amp; Lập phương trình C%):</b> Khi hòa tan hoàn toàn <code>m</code> gam tinh thể <code>KNO₃</code> khan vào dung dịch và không có nước bay hơi:</p>
          <ul>
            <li>Tổng khối lượng chất tan <code>KNO₃</code> trong dung dịch lúc sau tăng lên thành: <code>m<sub>ct2</sub> = m<sub>ct1</sub> + m = 48.0 + m</code> (<code>g</code>).</li>
            <li>Tổng khối lượng toàn bộ dung dịch lúc sau cũng tăng lên tương ứng thành: <code>m<sub>dd2</sub> = m<sub>dd1</sub> + m = 320 + m</code> (<code>g</code>).</li>
          </ul>
          <p>Theo định nghĩa nồng độ phần trăm khối lượng của dung dịch thu được (<code>C₂ = 20% = 0.20</code>):</p>
          <div class="math-block">C₂ = ${H.frac('m<sub>ct2</sub>', 'm<sub>dd2</sub>')} ⟺ ${H.frac('48.0 + m', '320 + m')} = 0.20</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập phương trình nồng độ chuẩn xác <code>(48.0 + m) ÷ (320 + m) = 0.20</code> có mặt ẩn <code>m</code> ở cả tử số và mẫu số.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Giải tìm m):</b> Khử mẫu số <code>(320 + m) &gt; 0</code> bằng cách nhân hai vế với <code>(320 + m)</code> và khai triển từng hạng tử:</p>
          <div class="math-block">48.0 + m = 0.20 × (320 + m) ⟹ 48.0 + m = 64.0 + 0.20m</div>
          <p>Chuyển các hạng tử chứa <code>m</code> về vế trái, các hằng số khối lượng về vế phải:</p>
          <div class="math-block">m − 0.20m = 64.0 − 48.0 ⟹ 0.80m = 16.0 ⟹ m = ${H.frac('16.0', '0.80')} = 20 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng tinh thể <code>KNO₃</code> khan tinh khiết cần hòa tan thêm là <code>m = 20 g</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra bảo toàn nước &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại trực tiếp nồng độ sau pha:</b> Khối lượng chất tan mới là <code>48.0 + 20.0 = 68.0 g</code>; khối lượng dung dịch mới là <code>320 + 20.0 = 340.0 g</code> ⇒ nồng độ thực tế <code>C₂ = (68.0 ÷ 340.0) × 100% = 0.20 × 100% = 20.0%</code> (khớp 100% yêu cầu!).</li>
            <li><b>Kiểm tra lượng nước không đổi:</b> Lượng nước sau pha bằng <code>340.0 − 68.0 = 272.0 g</code>, trùng khít lượng nước ban đầu.</li>
            <li><b>Kết luận:</b> Cần hòa tan thêm chính xác <code>20 g</code> muối <code>KNO₃</code> khan.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp bất biến dung môi nước — không cần giải phương trình chứa ẩn ở mẫu số!):</b> Vì ta chỉ thêm muối <code>KNO₃</code> khan và không có sự bay hơi, khối lượng nước trong cốc trước và sau khi pha là bất biến tuyệt đối: ban đầu nước chiếm <code>100% − 15% = 85%</code> của <code>320 g</code>, tức <code>m(H₂O) = 320 × 0.85 = 272 g</code>.</p>
          <p><b>Bước 2 (Suy trực tiếp khối lượng dung dịch mới từ phần trăm nước mới):</b> Trong dung dịch mục tiêu <code>KNO₃ 20%</code>, phần dung môi nước chiếm đúng <code>100% − 20% = 80%</code> (<code>0.80</code>) khối lượng dung dịch mới. Từ đó tìm ngay tổng khối lượng dung dịch mới và lượng muối đã thêm vào:</p>
          <div class="math-block">m<sub>dd2</sub> = ${H.frac('m(H₂O)', '0.80')} = ${H.frac('272 g', '0.80')} = 340 g ⟹ m = m<sub>dd2</sub> − m<sub>dd1</sub> = 340 − 320 = 20 g</div>
          <p>(Hoặc dùng sơ đồ đường chéo coi muối khan <code>KNO₃</code> là "dung dịch đặc <code>100%</code>": <code>m ÷ 320 = (20 − 15) ÷ (100 − 20) = 5 ÷ 80 = 1 ÷ 16 ⟹ m = 320 ÷ 16 = 20 g</code>).</p>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 bám sát công thức định nghĩa <code>C%</code> nên rất dễ trình bày bài kiểm tra trên lớp; trong khi <b>Cách 2 (Bất biến dung môi nước)</b> là tuyệt kỹ tính nhẩm 2 phép tính của học sinh đội tuyển Hóa khi gặp chuỗi bài toán liên hoàn <i>"thêm muối khan – đun bay hơi nước – pha loãng thêm nước"</i> mà không bao giờ mắc lỗi quy đồng mẫu số!</p>
      `,
        finalAnswerHtml: 'Cần hòa tan thêm chính xác <code>20 g</code> muối <code>KNO₃</code> khan.',
        answerCalcHtml: `<code>m(H₂O) = 320 × (1 − 0.15) = 272 g</code> (không đổi) <code>⟹ m<sub>dd mới</sub> = 272 ÷ (1 − 0.20) = 340 g ⟹ m(KNO₃ thêm) = 340 − 320 = 20 g</code>.`,
        answerVerifyHtml: `Thay <code>m = 20 g</code> vào biểu thức gốc: <code>m<sub>ct mới</sub> = 48 + 20 = 68 g</code>; <code>m<sub>dd mới</sub> = 320 + 20 = 340 g</code>; tỉ số <code>68 ÷ 340 × 100% = 20.0%</code> (khớp tuyệt đối nồng độ đích).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy kinh điển khi cô đặc dung dịch bằng muối khan ở Bài 2</div><ul><li><b>Bẫy 1 (Quên cộng ẩn m vào mẫu số tổng khối lượng dung dịch):</b> Viết sai phương trình thành <code>(48 + m) ÷ 320 = 0.20</code> (hoặc lấy thẳng <code>320 × 5%</code>), giải ra <code>m = 16 g</code> (dẫn tới đáp số sai <code>16 g</code>; thực tế khi bỏ <code>16 g</code> muối vào <code>320 g</code> dung dịch thì nồng độ chỉ mới đạt <code>64 ÷ 336 ≈ 19.05% &lt; 20%</code>!).</li><li><b>Bẫy 2 (Chia nhầm lượng nước 272 g cho 0.20 thay vì 0.80):</b> Nhầm tỉ lệ phần trăm của chất tan (<code>20%</code>) với tỉ lệ phần trăm của nước (<code>80%</code>), lấy <code>272 ÷ 0.20 = 1360 g</code> (dẫn tới đáp số sai khổng lồ <code>1040 g</code>).</li></ul>`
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Sai lầm số một của học sinh THCS khi học về <b>Độ tan <code>S(T)</code></b> là đánh đồng độ tan với nồng độ phần trăm <code>C%</code>! Hãy khắc sâu định nghĩa chuẩn quốc tế: độ tan <code>S₈₀ = 170 g</code> nghĩa là cứ <code>100 g</code> <b>nước nguyên chất</b> ở <code>80 °C</code> hòa tan tối đa <code>170 g</code> muối <code>KNO₃</code>, tạo thành một khối dung dịch bão hòa chuẩn nặng <code>100 + 170 = 270 g</code> (chứ tuyệt đối không phải <code>100 g</code> dung dịch!). Khi làm lạnh chậm cốc dung dịch từ <code>80 °C</code> xuống <code>20 °C</code> mà muối tách ra ở dạng <i>tinh thể khan không ngậm nước</i> (<code>KNO₃</code>) và không bay hơi, toàn bộ lượng nước ban đầu vẫn nằm nguyên trong pha lỏng, đóng vai trò chiếc thước đo quyết định lượng muối tối đa còn được phép ở lại dung dịch ở <code>20 °C</code>.</p>
        <ol>
          <li><b>Mở khóa 1 (Lập gói dung dịch bão hòa chuẩn ở 80 °C để tách Nước và Muối):</b> Ghép <code>100 g H₂O + 170 g KNO₃ = 270 g</code> dung dịch bão hòa chuẩn ở <code>80 °C</code>; chia <code>540 ÷ 270 = 2.0</code> lần để biết chính xác trong cốc ban đầu có <code>200 g H₂O</code> và <code>340 g KNO₃</code>.</li>
          <li><b>Mở khóa 2 (Khóa bất biến dung môi nước khi kết tinh muối khan):</b> Vì tinh thể tách ra là <code>KNO₃</code> khan không kéo theo nước nên ở <code>20 °C</code> phần dung dịch bão hòa phía trên tinh thể vẫn chứa trọn vẹn <code>200 g H₂O</code>.</li>
          <li><b>Mở khóa 3 (Tính sức chứa tối đa mới ở 20 °C và trừ tìm lượng kết tinh):</b> Dùng <code>S₂₀ = 32 g / 100 g H₂O</code> tính lượng <code>KNO₃</code> tối đa còn tan trong <code>200 g H₂O</code> (<code>64 g</code>), toàn bộ phần muối dôi ra (<code>340 − 64</code>) bắt buộc phải kết tinh lắng xuống đáy cốc!</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện đường cong độ tan S(T) &amp; Thiết lập mẫu bão hòa chuẩn):</b></p>
          <ul>
            <li>Ở nhiệt độ cao <code>T₁ = 80 °C</code>: độ tan <code>S₈₀ = 170 g KNO₃ / 100 g H₂O</code> ⇒ cứ <code>100 g H₂O</code> hòa tan tối đa <code>170 g KNO₃</code> tạo thành <code>100 + 170 = 270 g</code> dung dịch bão hòa chuẩn.</li>
            <li>Ở nhiệt độ thấp <code>T₂ = 20 °C</code>: độ tan giảm mạnh xuống <code>S₂₀ = 32 g KNO₃ / 100 g H₂O</code>.</li>
            <li>Khối lượng dung dịch <code>KNO₃</code> bão hòa đem làm lạnh từ <code>80 °C</code> xuống <code>20 °C</code>: <code>m<sub>dd(80 °C)</sub> = 540 g</code>.</li>
            <li>Điều kiện kết tinh: tinh thể tách ra là muối khan <code>KNO₃</code> (không ngậm nước kết tinh) và không có hơi nước thất thoát ra ngoài.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Mẫu dung dịch bão hòa cơ sở ở <code>80 °C</code> có khối lượng <code>270 g</code> (gồm <code>100 g H₂O</code> và <code>170 g KNO₃</code>).</p>

          <p><b>Bước 2 (Áp dụng tỉ lệ thành phần dung dịch bão hòa &amp; Bảo toàn khối lượng dung môi nước):</b> Do dung dịch bão hòa ở một nhiệt độ xác định là hệ đồng nhất có tỉ lệ chất tan trên dung môi cố định, khối lượng nước và muối ban đầu trong <code>540 g</code> dung dịch ở <code>80 °C</code> được xác định bởi:</p>
          <div class="math-block">m(H₂O) = m<sub>dd(80 °C)</sub> × ${H.frac('100', '100 + S₈₀')} &nbsp;&nbsp;;&nbsp;&nbsp; m(KNO₃<sub>đầu</sub>) = m<sub>dd(80 °C)</sub> × ${H.frac('S₈₀', '100 + S₈₀')}</div>
          <p>Vì tinh thể tách ra là muối khan <code>KNO₃</code> và hệ không bay hơi, toàn bộ lượng nước <code>m(H₂O)</code> giữ nguyên trong pha lỏng bão hòa ở <code>20 °C</code>. Do đó lượng muối <code>KNO₃</code> tối đa còn tan được ở <code>20 °C</code> và lượng muối kết tinh tách ra tuân theo hệ thức:</p>
          <div class="math-block">m(KNO₃<sub>còn tan ở 20 °C</sub>) = ${H.frac('m(H₂O)', '100')} × S₂₀ &nbsp;&nbsp;⟹&nbsp;&nbsp; m(KNO₃<sub>kết tinh</sub>) = m(KNO₃<sub>đầu</sub>) − m(KNO₃<sub>còn tan ở 20 °C</sub>)</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập trọn vẹn dây chuyền bảo toàn nước và cân bằng chất tan giữa hai trạng thái bão hòa <code>80 °C → 20 °C</code>.</p>

          <p><b>Bước 3 (Thay số tính toán tuần tự không nhảy bước kèm đơn vị):</b> Thay <code>m<sub>dd(80 °C)</sub> = 540 g</code> và <code>S₈₀ = 170 g</code> để tìm lượng nước và lượng <code>KNO₃</code> ban đầu (hệ số tỉ lệ <code>540 ÷ 270 = 2.0</code>):</p>
          <div class="math-block">m(H₂O) = 540 × ${H.frac('100', '100 + 170')} = 540 × ${H.frac('100', '270')} = 200 g &nbsp;&nbsp;;&nbsp;&nbsp; m(KNO₃<sub>đầu</sub>) = 540 × ${H.frac('170', '270')} = 340 g</div>
          <p>Tính khối lượng <code>KNO₃</code> tối đa còn hòa tan trong <code>200 g</code> nước ở <code>20 °C</code> (<code>S₂₀ = 32 g</code>), rồi suy ra khối lượng tinh thể <code>KNO₃</code> khan tách ra:</p>
          <div class="math-block">m(KNO₃<sub>còn tan ở 20 °C</sub>) = ${H.frac('200 g', '100 g')} × 32 g = 2.0 × 32 g = 64 g</div>
          <div class="math-block">m(KNO₃<sub>kết tinh</sub>) = 340 g − 64 g = 276 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Lượng tinh thể <code>KNO₃</code> khan kết tinh lắng xuống đáy cốc ở <code>20 °C</code> bằng chính xác <code>276 g</code>.</p>

          <p><b>Bước 4 (Thử lại bằng kiểm toán dung dịch nước cái sau kết tinh &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm toán khối lượng dung dịch còn lại (nước cái) ở <code>20 °C</code>:</b> <code>m<sub>dd(20 °C)</sub> = 540 − 276 = 264 g</code>, gồm <code>200 g H₂O</code> và <code>64 g KNO₃</code> hòa tan (<code>200 + 64 = 264 g</code>, bảo toàn khối lượng 100%).</li>
            <li><b>Kiểm tra độ tan ở <code>20 °C</code>:</b> Tỉ số muối trên <code>100 g</code> nước của phần dung dịch còn lại là <code>(64 ÷ 200) × 100 = 32.0 g</code>, khớp tuyệt đối <code>S₂₀ = 32 g</code>!</li>
            <li><b>Kết luận:</b> Khối lượng tinh thể <code>KNO₃</code> khan kết tinh tách ra là <code>276 g</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Xét độ hụt độ tan ΔS trực tiếp trên một đơn vị chuẩn 100 g nước):</b> Cứ xét cố định một gói chuẩn chứa <code>100 g</code> nước: ở <code>80 °C</code> gói này có tổng khối lượng dung dịch bão hòa là <code>100 + S₈₀ = 100 + 170 = 270 g</code>; khi hạ nhiệt xuống <code>20 °C</code>, cùng <code>100 g</code> nước đó chỉ còn giữ lại <code>S₂₀ = 32 g</code> muối nên nhả ra trực tiếp một lượng tinh thể khan là <code>ΔS = S₈₀ − S₂₀ = 170 − 32 = 138 g</code>.</p>
          <p><b>Bước 2 (Áp dụng quy tắc tam suất tuyến tính cho khối lượng dung dịch bất kỳ):</b> Vì lượng tinh thể khan tách ra tỉ lệ thuận bậc nhất với quy mô mẫu dung dịch bão hòa ban đầu, ta có công thức thu gọn 1 dòng cho mọi bài toán kết tinh muối khan:</p>
          <div class="math-block">m<sub>kết tinh</sub> = m<sub>dd(80 °C)</sub> × ${H.frac('S₈₀ − S₂₀', '100 + S₈₀')} = 540 × ${H.frac('170 − 32', '100 + 170')} = 540 × ${H.frac('138', '270')} = 2 × 138 = 276 g</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Công thức tỉ lệ thu gọn ở <b>Cách 2</b> giúp bấm máy ra đáp số trong 5 giây ở các vòng thi tốc độ ANCQ / Olympic KHTN khi đề cho các khối lượng lẻ (như <code>135 g</code> hay <code>405 g</code> dung dịch). Tuy nhiên, bạn <b>chỉ được phép dùng Cách 2 khi tinh thể tách ra là muối khan</b>; nếu tinh thể tách ra là <i>muối ngậm nước</i> (như <code>CuSO₄·5H₂O</code> ở Bài 4 ngay sau đây) thì bắt buộc phải quay về phương pháp bóc tách rạch ròi lượng muối và lượng nước của <b>Cách 1</b>!</p>
      `,
        finalAnswerHtml: 'Khối lượng tinh thể <code>KNO₃</code> khan kết tinh tách ra là <code>276 g</code>.',
        answerCalcHtml: `<code>540 g</code> dd bão hòa ở <code>80 °C</code> gồm <code>200 g H₂O + 340 g KNO₃</code>; ở <code>20 °C</code> còn tan <code>(200 ÷ 100) × 32 = 64 g KNO₃ ⟹ m<sub>kết tinh</sub> = 340 − 64 = 276 g</code>.`,
        answerVerifyHtml: `Kiểm chứng hai pha ở <code>20 °C</code>: pha rắn <code>276 g KNO₃</code> + pha dung dịch <code>264 g</code> (gồm <code>200 g H₂O</code> và <code>64 g KNO₃</code>, đạt đúng độ tan <code>64 ÷ 200 × 100 = 32 g = S₂₀</code>); tổng hai pha <code>276 + 264 = 540 g</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy nhầm lẫn giữa Độ tan S và Nồng độ C% ở Bài 3</div><ul><li><b>Bẫy 1 (Chia 540 g cho 100 thay vì chia cho 100 + S₈₀ = 270):</b> Lầm tưởng <code>S₈₀ = 170</code> nghĩa là trong <code>100 g</code> dung dịch có <code>170 g</code> muối (vô lí ngay!) hoặc lấy <code>540 × (170 − 32) ÷ 100</code> (dẫn tới đáp số sai vượt cả khối lượng dung dịch: <code>745.2 g</code>!).</li><li><b>Bẫy 2 (Tính lượng muối còn lại ở 20 °C theo tổng khối lượng dung dịch đầu 540 g):</b> Tính đúng <code>m(KNO₃ đầu) = 340 g</code> nhưng ở <code>20 °C</code> lại lấy <code>540 × 32% = 172.8 g</code> rồi trừ <code>340 − 172.8</code> (dẫn tới đáp số sai <code>167.2 g</code>).</li><li><b>Bẫy 3 (Chia cho 100 + S₂₀ = 132 thay vì 100 + S₈₀ = 270):</b> Áp sai mẫu số chuẩn của nhiệt độ ban đầu thành nhiệt độ lúc sau (dẫn tới đáp số sai <code>564.5 g</code>).</li></ul>`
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là nấc thang phân loại kinh điển giữa học sinh khá và học sinh giỏi Hóa học THCS! Khác hoàn toàn với muối khan <code>KNO₃</code> ở Bài 3, khi làm lạnh dung dịch <code>CuSO₄</code> thì tinh thể tách ra dưới đáy cốc là <b>phèn xanh ngậm 5 phân tử nước <code>CuSO₄·5H₂O</code></b> (<code>M = 250 g/mol</code>). Điều đó có nghĩa là cứ mỗi mol tinh thể rắn hình thành, nó không chỉ rút <code>160 g CuSO₄</code> ra khỏi pha lỏng mà còn <b>"bắt cóc" luôn <code>5 × 18 = 90 g</code> dung môi nước khóa cứng vào mạng tinh thể rắn</b>! Dung dịch phía trên vừa mất muối lại vừa bị cạn bớt nước, ép thêm nhiều muối hơn phải tiếp tục kết tinh. Mọi công thức giữ cố định <code>200 g</code> nước đều sụp đổ hoàn toàn trước hiệu ứng rút kép này.</p>
        <ol>
          <li><b>Mở khóa 1 (Giải phẫu 316 g dung dịch bão hòa ở 85 °C thành CuSO₄ gốc và H₂O gốc):</b> Mẫu bão hòa chuẩn ở <code>85 °C</code> nặng <code>100 + 58 = 158 g</code>; chia <code>316 ÷ 158 = 2.0</code> lần để chốt điểm xuất phát gồm <code>116 g CuSO₄</code> và <code>200 g H₂O</code>.</li>
          <li><b>Mở khóa 2 (Đặt ẩn số mol tinh thể x để trừ đồng bộ cả tử số lẫn mẫu số):</b> Thay vì đặt ẩn khối lượng <code>m</code> gây ra các phân số cồng kềnh <code>160m/250</code> và <code>90m/250</code>, hãy đặt <code>x</code> (<code>mol</code>) là số mol <code>CuSO₄·5H₂O</code> tách ra: pha lỏng ở <code>30 °C</code> lập tức biểu diễn siêu đẹp là còn <code>(116 − 160x)</code> gam <code>CuSO₄</code> và <code>(200 − 90x)</code> gam <code>H₂O</code>!</li>
          <li><b>Mở khóa 3 (Khóa tỉ số độ tan bão hòa S₃₀ = 25 g / 100 g H₂O):</b> Lập phương trình <code>(116 − 160x) ÷ (200 − 90x) = 25 ÷ 100 = 1 ÷ 4</code> để giải <code>x</code> rồi nhân với <code>250 g/mol</code> ra khối lượng tinh thể <code>m</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện độ tan hai nhiệt độ, Tính khối lượng mol hidrat &amp; Đặt ẩn số mol):</b></p>
          <ul>
            <li>Ở <code>T₁ = 85 °C</code>: độ tan <code>S₈₅ = 58 g CuSO₄ / 100 g H₂O</code> ⇒ <code>100 + 58 = 158 g</code> dung dịch bão hòa chuẩn chứa <code>58 g CuSO₄</code> khan và <code>100 g H₂O</code>.</li>
            <li>Ở <code>T₂ = 30 °C</code>: độ tan giảm xuống <code>S₃₀ = 25 g CuSO₄ / 100 g H₂O</code> (tỉ số chất tan khan trên nước ở trạng thái bão hòa là <code>25 ÷ 100 = 1 ÷ 4</code>).</li>
            <li>Khối lượng mol từ nguyên tử khối (<code>H = 1, O = 16, S = 32, Cu = 64</code>): <code>M(CuSO₄) = 64 + 32 + 4 × 16 = 160 g/mol</code>; <code>M(H₂O) = 2 × 1 + 16 = 18 g/mol</code> ⇒ phần nước kết tinh <code>M(5H₂O) = 5 × 18 = 90 g/mol</code>; phân tử khối tinh thể hidrat <code>M(CuSO₄·5H₂O) = 64 + 32 + 4 × 16 + 5 × 18 = 160 + 90 = 250 g/mol</code>.</li>
            <li>Gọi <code>x</code> (đơn vị: <code>mol</code>; <code>x &gt; 0</code>) là số mol tinh thể <code>CuSO₄·5H₂O</code> kết tinh tách ra khi hạ nhiệt <code>316 g</code> dung dịch từ <code>85 °C</code> xuống <code>30 °C</code> ⇒ khối lượng tinh thể cần tìm là <code>m = 250x</code> (<code>g</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Thiết lập ẩn số mol tinh thể <code>x</code> với ba mốc khối lượng mol nguyên chẵn <code>160 g/mol</code> (<code>CuSO₄</code>), <code>90 g/mol</code> (<code>5H₂O</code>) và <code>250 g/mol</code> (<code>CuSO₄·5H₂O</code>).</p>

          <p><b>Bước 2 (Phân tích thành phần đầu ở 85 °C &amp; Lập phương trình cân bằng bão hòa ở 30 °C):</b> Trong <code>316 g</code> dung dịch bão hòa ở <code>85 °C</code> (gấp <code>316 ÷ 158 = 2.0</code> lần mẫu chuẩn), lượng chất tan khan và lượng nước ban đầu là:</p>
          <div class="math-block">m(CuSO₄<sub>đầu</sub>) = 316 × ${H.frac('58', '158')} = 116 g &nbsp;&nbsp;;&nbsp;&nbsp; m(H₂O<sub>đầu</sub>) = 316 × ${H.frac('100', '158')} = 200 g</div>
          <p>Khi hạ nhiệt độ xuống <code>30 °C</code>, có <code>x</code> mol tinh thể tách sang pha rắn theo cân bằng kết tinh <code>CuSO₄(dd) + 5H₂O(l) ${H.rxn('30 °C')} CuSO₄·5H₂O(r)↓</code> và không có nước bay hơi ra ngoài môi trường:</p>
          <ul>
            <li>Khối lượng <code>CuSO₄</code> khan còn hòa tan trong dung dịch ở <code>30 °C</code> là: <code>m(CuSO₄<sub>còn</sub>) = 116 − 160x</code> (<code>g</code>).</li>
            <li>Khối lượng dung môi <code>H₂O</code> tự do còn lại trong dung dịch ở <code>30 °C</code> là: <code>m(H₂O<sub>còn</sub>) = 200 − 90x</code> (<code>g</code>).</li>
          </ul>
          <p>Vì dung dịch nằm tiếp xúc cân bằng với tinh thể ở <code>30 °C</code> nên nó là dung dịch bão hòa có độ tan đúng bằng <code>S₃₀ = 25 g / 100 g H₂O</code>:</p>
          <div class="math-block">${H.frac('m(CuSO₄<sub>còn</sub>)', 'm(H₂O<sub>còn</sub>)')} = ${H.frac('S₃₀', '100')} ⟺ ${H.frac('116 − 160x', '200 − 90x')} = ${H.frac('25', '100')} = ${H.frac('1', '4')}</div>
          <p>✅ <b>Chốt Bước 2:</b> Lập được phương trình tỉ lệ bão hòa chính xác <code>(116 − 160x) ÷ (200 − 90x) = 1 ÷ 4</code> phản ánh sự giảm đồng thời của muối và nước.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Tính khối lượng tinh thể m):</b> Nhân chéo khử mẫu số (với điều kiện vật lí <code>200 − 90x &gt; 0</code>) và khai triển từng bước:</p>
          <div class="math-block">4 × (116 − 160x) = 1 × (200 − 90x) ⟹ 464 − 640x = 200 − 90x</div>
          <p>Chuyển các hạng tử chứa <code>x</code> sang một vế và thu gọn:</p>
          <div class="math-block">640x − 90x = 464 − 200 ⟹ 550x = 264 ⟹ x = ${H.frac('264', '550')} = ${H.frac('12', '25')} = 0.48 mol</div>
          <p>Nhân số mol <code>x = 0.48 mol</code> với phân tử khối của tinh thể ngậm nước <code>M(CuSO₄·5H₂O) = 250 g/mol</code>:</p>
          <div class="math-block">m = 0.48 mol × 250 g/mol = 120 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Số mol tinh thể tách ra là <code>x = 0.48 mol</code>, ứng với khối lượng tinh thể <code>CuSO₄·5H₂O</code> bằng đúng <code>m = 120 g</code>.</p>

          <p><b>Bước 4 (Thử lại bằng kiểm toán chi tiết pha rắn – pha lỏng ở 30 °C &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm toán chất tan và nước còn lại trong dung dịch ở <code>30 °C</code>:</b> Tinh thể lấy đi <code>0.48 × 160 = 76.8 g CuSO₄</code> và <code>0.48 × 90 = 43.2 g H₂O</code> (tổng <code>76.8 + 43.2 = 120.0 g</code>). Dung dịch còn lại <code>116 − 76.8 = 39.2 g CuSO₄</code> và <code>200 − 43.2 = 156.8 g H₂O</code>.</li>
            <li><b>Kiểm tra độ tan ở <code>30 °C</code>:</b> Tỉ số <code>(39.2 ÷ 156.8) × 100 = 0.25 × 100 = 25.0 g</code>, khớp 100% với <code>S₃₀ = 25 g</code>; tổng khối lượng <code>120.0 + 39.2 + 156.8 = 316.0 g</code>!</li>
            <li><b>Kết luận:</b> Khối lượng tinh thể <code>CuSO₄·5H₂O</code> tách ra ở <code>30 °C</code> là <code>120 g</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Quy đổi cả tinh thể hidrat lẫn dung dịch bão hòa về cùng thước đo C% của CuSO₄ khan):</b> Theo trường phái Hóa học Nga (Kuzmenko), ta coi tinh thể <code>CuSO₄·5H₂O</code> như một "pha đặc giả định" có nồng độ phần trăm chất tan khan <code>CuSO₄</code> là <code>C<sub>tt</sub> = (160 ÷ 250) × 100% = 64%</code>. Trong khi đó, dung dịch bão hòa còn lại ở <code>30 °C</code> có nồng độ phần trăm <code>CuSO₄</code> là <code>C₂ = 25 ÷ (100 + 25) × 100% = 20%</code>.</p>
          <p><b>Bước 2 (Áp dụng Bảo toàn chất tan CuSO₄ khi tách 316 g đầu thành hai pha):</b> Hệ ban đầu <code>316 g</code> (chứa <code>116 g CuSO₄</code>) phân tách thành <code>m</code> gam tinh thể (<code>64% CuSO₄</code>) và <code>(316 − m)</code> gam dung dịch bão hòa (<code>20% CuSO₄</code>). Bảo toàn khối lượng <code>CuSO₄</code> cho phương trình 1 ẩn trực tiếp theo <code>m</code>:</p>
          <div class="math-block">0.64m + 0.20 × (316 − m) = 116 ⟹ 0.64m + 63.2 − 0.20m = 116 ⟹ 0.44m = 52.8 ⟹ m = ${H.frac('52.8', '0.44')} = 120 g</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai cách đều ra chính xác <code>120 g</code>! Cách 1 (đặt số mol <code>x</code>) đi thẳng từ bản chất hóa học tách nước kết tinh nên rất khó nhầm lẫn; còn <b>Cách 2 (Coi tinh thể hidrat là dung dịch 64%)</b> biến bài toán kết tinh phức tạp thành bài toán đường chéo ngược cực ngắn gọn, đặc biệt tốc chiến khi đề cho sẵn nồng độ phần trăm <code>C%</code> ở hai đầu nhiệt độ thay vì cho độ tan <code>S</code>!</p>
      `,
        finalAnswerHtml: 'Khối lượng tinh thể <code>CuSO₄·5H₂O</code> kết tinh tách ra là <code>120 g</code>.',
        answerCalcHtml: `<code>(116 − 160x) ÷ (200 − 90x) = 25 ÷ 100 = 1 ÷ 4 ⟹ 464 − 640x = 200 − 90x ⟹ 550x = 264 ⟹ x = 0.48 mol ⟹ m = 0.48 × 250 = 120 g</code>.`,
        answerVerifyHtml: `Kiểm chứng độc lập theo C%: <code>120 g</code> tinh thể (<code>64% CuSO₄</code>) chứa <code>76.8 g CuSO₄</code>; <code>196 g</code> dung dịch còn lại (<code>20% CuSO₄</code>, ứng với <code>S₃₀ = 25 g</code>) chứa <code>39.2 g CuSO₄</code>; cộng lại <code>76.8 + 39.2 = 116.0 g CuSO₄</code> ban đầu (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy chết người của bài toán kết tinh muối ngậm nước Bài 4</div><ul><li><b>Bẫy 1 (Quên trừ lượng nước 90x bị tinh thể CuSO₄·5H₂O kéo theo ra khỏi dung dịch):</b> Vẫn giữ nguyên mẫu số là <code>200 g</code> nước như bài muối khan, tính lượng <code>CuSO₄</code> tách ra là <code>116 − 2 × 25 = 66 g</code> rồi nhân <code>250 ÷ 160</code> (dẫn tới đáp số sai thiếu hụt nặng: <code>103.125 g</code>).</li><li><b>Bẫy 2 (Nhân số mol tinh thể x = 0.48 với M = 160 thay vì M = 250):</b> Giải đúng <code>x = 0.48 mol</code> nhưng bước cuối lại lấy <code>0.48 × 160</code> chỉ ra khối lượng muối khan nằm trong tinh thể (dẫn tới đáp số sai <code>76.8 g</code>).</li><li><b>Bẫy 3 (Cộng 90x thay vì trừ 90x ở mẫu số nước còn lại):</b> Viết nhầm mẫu số thành <code>200 + 90x</code> khiến giải ra <code>x = 264 ÷ 730 ≈ 0.3616 mol</code> (dẫn tới đáp số sai <code>90.4 g</code>).</li></ul>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 107: THANG pH, CHỈ THỊ BẮP CẢI TÍM ANTHOCYANIN & TRUNG HÒA KHÁNG AXIT
       ====================================================================== */
    {
      id: 107,
      grade: 1,
      domain: 'analyt',
      curriculumRank: 6,
      traditions: ['us', 'uk_eu', 'eu_cont'],
      topic: 'Chuyên đề 06: Thang pH, Chỉ Thị Bắp Cải Tím Anthocyanin & Trung Hòa Kháng Axit',
      shortTitle: 'Thang pH, Chỉ Thị Bắp Cải Tím Anthocyanin & Trung Hòa Kháng Axit',
      title: 'Khả Năng Trung Hòa Dịch Vị Của Viên Thuốc Kháng Axit Hỗn Hợp',
      exam: 'CEF You Be The Chemist Challenge (Mỹ) & RSC Top of the Bench (Anh)',
      stars: 3,
      vizId: 'chem_107_phind',
      vizTitle: 'Phổ Màu Chỉ Thị Bắp Cải Tím Anthocyanin, Thang Lôgarit pH & Trung Hòa Kháng Axit',
      vizGuideHtml: 'Kéo thanh trượt pH hoặc liều lượng thuốc kháng axit để quan sát sự chuyển màu của sắc tố anthocyanin bắp cải tím và quá trình trung hòa ion H⁺.',
      answerUnit: 'mmol',
      answerTolerance: { value: 15, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập tổng số mmol HCl tối đa được trung hòa...',
      acceptedAnswers: ['15', '15.0'],
      statementHtml: `
        <p>Một viên thuốc kháng axit dạ dày (<i>Antacid</i>) dùng điều trị chứng ợ nóng chứa đồng thời <code>290 mg</code> magie hiđroxit <code>Mg(OH)₂</code> (<code>M = 58.0 g/mol</code>) và <code>420 mg</code> natri hiđrocacbonat <code>NaHCO₃</code> (<code>M = 84.0 g/mol</code>), phần khối lượng còn lại của viên thuốc là tá dược trơ không tác dụng với axit. Khi uống vào dạ dày, cả hai hoạt chất phản ứng hoàn toàn với axit clohiđric <code>HCl</code> trong dịch vị tạo thành các muối clorua tương ứng.</p>
        <p>Tính tổng số milimol (theo đơn vị <code>mmol</code>) axit <code>HCl</code> tối đa được trung hòa bởi <code>1</code> viên thuốc kháng axit trên.</p>
      `,
      hints: [
        'Sử dụng đơn vị tương thích <code>mg</code> và <code>mmol</code> rất tiện lợi: khối lượng mol <code>M = 58.0 g/mol</code> cũng chính là <code>58.0 mg/mmol</code>, giúp bạn tính thẳng số <code>mmol</code> của từng hoạt chất mà không cần đổi qua <code>0.290 g</code>!',
        'Viết riêng hai phương trình trung hòa với <code>HCl</code>: bazơ hai nấc <code>Mg(OH)₂</code> có <code>2</code> nhóm <code>OH⁻</code> nên trung hòa <code>2</code> phân tử <code>HCl</code>, trong khi muối axit <code>NaHCO₃</code> chỉ trung hòa <code>1</code> phân tử <code>HCl</code>.',
        'Cộng số milimol <code>HCl</code> tiêu thụ ở cả hai phản ứng (tá dược trơ không tiêu tốn <code>HCl</code>).'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Dịch vị dạ dày người khỏe mạnh chứa axit <code>HCl</code> ở nồng độ khoảng <code>0.03 – 0.10 M</code> (<code>pH ≈ 1.0 – 1.5</code>) để hoạt hóa enzyme pepsin tiêu hóa protein; khi tiết quá mức sẽ gây viêm loét và trào ngược. Các dược sĩ phối hợp hai hoạt chất trong cùng một viên <i>Antacid</i> không phải ngẫu nhiên: <code>NaHCO₃</code> tan cực nhanh cắt cơn đau tức thì, còn <code>Mg(OH)₂</code> ít tan giải phóng từ từ giúp duy trì vùng đệm êm dịu lâu dài mà không đẩy pH dạ dày vượt quá mức kiềm. Phép cộng số mol ngây thơ <code>n(Mg(OH)₂) + n(NaHCO₃)</code> thất bại hoàn toàn vì <b>khả năng nhận proton <code>H⁺</code> (dung lượng trung hòa ANC)</b> của hai phân tử khác nhau về chất: một phân tử <code>Mg(OH)₂</code> sở hữu tới <b>hai</b> nhóm <code>OH⁻</code> (tiêu diệt <code>2 H⁺</code>), còn một phân tử <code>NaHCO₃</code> chỉ có <b>một</b> gốc <code>HCO₃⁻</code> nhận thêm <code>1 H⁺</code> tạo <code>CO₂ + H₂O</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Quy đổi trực tiếp mg sang mmol không qua số thập phân rườm rà):</b> Vì <code>1 g = 1000 mg</code> và <code>1 mol = 1000 mmol</code> nên tỉ số <code>g/mol</code> đồng nhất tuyệt đối với <code>mg/mmol</code>; chia thẳng <code>290 ÷ 58.0</code> và <code>420 ÷ 84.0</code> ra ngay số milimol mỗi hoạt chất.</li>
          <li><b>Mở khóa 2 (Gắn đúng hệ số tỉ lượng proton cho từng gốc kiềm):</b> Nhân số milimol <code>Mg(OH)₂</code> với hệ số <code>2</code> và nhân số milimol <code>NaHCO₃</code> với hệ số <code>1</code> (bỏ qua hoàn toàn tá dược trơ như tinh bột, talc).</li>
          <li><b>Mở khóa 3 (Cộng dung lượng kháng axit tổng cộng ANC):</b> Tổng hợp hai nguồn tiêu thụ <code>HCl</code> để thu được tổng số milimol <code>HCl</code> tối đa bị trung hòa bởi một viên thuốc.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Tỉ lượng hai phương trình ★',
          title: 'Tính số milimol từng hoạt chất và cộng lượng HCl theo hai phương trình phân tử',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt thành phần dược chất, Đổi hệ đơn vị mg/mmol chuẩn &amp; Xác định vai trò tá dược):</b></p>
            <ul>
              <li>Hoạt chất 1 — Magie hiđroxit <code>Mg(OH)₂</code>: khối lượng <code>m₁ = 290 mg</code> (<code>= 0.290 g</code>), khối lượng mol <code>M₁ = M(Mg(OH)₂) = 24.0 + 2 × (16.0 + 1.0) = 58.0 g/mol = 58.0 mg/mmol</code>.</li>
              <li>Hoạt chất 2 — Natri hiđrocacbonat <code>NaHCO₃</code>: khối lượng <code>m₂ = 420 mg</code> (<code>= 0.420 g</code>), khối lượng mol <code>M₂ = M(NaHCO₃) = 23.0 + 1.0 + 12.0 + 3 × 16.0 = 84.0 g/mol = 84.0 mg/mmol</code>.</li>
              <li>Phần tá dược trơ: không tham gia phản ứng hóa học với <code>HCl</code> nên lượng <code>HCl</code> tiêu tốn cho tá dược bằng <code>0 mmol</code>.</li>
              <li>Đại lượng cần tìm: tổng lượng axit <code>n<sub>tổng</sub>(HCl)</code> tối đa (đơn vị: <code>mmol</code>) phản ứng hoàn toàn với <code>1</code> viên thuốc tạo muối clorua (<code>MgCl₂</code> và <code>NaCl</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Sử dụng cặp đơn vị đồng bộ <code>(mg, mmol, mg/mmol)</code> giúp triệt tiêu hệ số <code>10⁻³</code> ở cả tử và mẫu, loại bỏ hoàn toàn nguy cơ nhầm dấu phẩy thập phân.</p>

            <p><b>Bước 2 (Thiết lập hai phương trình phản ứng trung hòa &amp; Biểu thức tỉ lượng HCl):</b> Vì đề bài xác nhận cả hai hoạt chất phản ứng hoàn toàn với axit mạnh <code>HCl</code> tạo muối clorua trung hòa, các phản ứng xảy ra độc lập và định lượng 100% theo hai phương trình hóa học đã cân bằng:</p>
            <div class="math-block">Mg(OH)₂ + 2HCl ${H.rxn('')} MgCl₂ + 2H₂O &nbsp;(1) &nbsp;&nbsp;;&nbsp;&nbsp; NaHCO₃ + HCl ${H.rxn('')} NaCl + CO₂↑ + H₂O &nbsp;(2)</div>
            <ul>
              <li>Theo phương trình <code>(1)</code>: cứ <code>1 mmol Mg(OH)₂</code> trung hòa đúng <code>2 mmol HCl</code>, tức <code>n₁(HCl) = 2 × n(Mg(OH)₂)</code>.</li>
              <li>Theo phương trình <code>(2)</code>: cứ <code>1 mmol NaHCO₃</code> trung hòa đúng <code>1 mmol HCl</code>, tức <code>n₂(HCl) = 1 × n(NaHCO₃)</code>.</li>
            </ul>
            <div class="math-block">n<sub>tổng</sub>(HCl) = 2 × ${H.frac('m(Mg(OH)₂)', 'M(Mg(OH)₂)')} + 1 × ${H.frac('m(NaHCO₃)', 'M(NaHCO₃)')}</div>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức cộng dung lượng trung hòa có trọng số hóa trị <code>n<sub>tổng</sub>(HCl) = 2n₁ + n₂</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính riêng số milimol của từng hoạt chất có mặt trong một viên thuốc kháng axit:</p>
            <div class="math-block">n(Mg(OH)₂) = ${H.frac('290 mg', '58.0 mg/mmol')} = 5.00 mmol &nbsp;&nbsp;;&nbsp;&nbsp; n(NaHCO₃) = ${H.frac('420 mg', '84.0 mg/mmol')} = 5.00 mmol</div>
            <p>Thay hai giá trị số mol vừa tìm được vào biểu thức tổng lượng <code>HCl</code> bị trung hòa ở Bước 2:</p>
            <div class="math-block">n<sub>tổng</sub>(HCl) = 2 × 5.00 mmol + 1 × 5.00 mmol = 10.0 mmol + 5.00 mmol = 15.0 mmol</div>
            <p>✅ <b>Chốt Bước 3:</b> Một viên thuốc kháng axit trung hòa tối đa chính xác <code>15 mmol</code> (<code>15.0 mmol</code> hay <code>0.0150 mol</code>) axit <code>HCl</code>.</p>

            <p><b>Bước 4 (Thử lại bằng Bảo toàn Điện tích dung dịch muối clorua cuối &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm toán Bảo toàn Điện tích sau phản ứng:</b> Toàn bộ cation kim loại từ viên thuốc chuyển vào dung dịch gồm <code>5.00 mmol Mg²⁺</code> và <code>5.00 mmol Na⁺</code>; để trung hòa điện tích dương của chúng bằng anion <code>Cl⁻</code> từ <code>HCl</code>, ta bắt buộc phải có <code>n(Cl⁻) = 2 × n(Mg²⁺) + 1 × n(Na⁺) = 2 × 5.00 + 5.00 = 15.0 mmol</code>, suy ra <code>n(HCl) = n(Cl⁻) = 15.0 mmol</code> (khớp tuyệt đối 100%!).</li>
              <li><b>Ý nghĩa sinh lý thực tế:</b> Với dịch vị dạ dày đang tăng tiết axit ở <code>pH = 1.0</code> (<code>[H⁺] = 0.10 mmol/mL</code>), lượng <code>15.0 mmol</code> này đủ sức trung hòa hoàn toàn <code>150 mL</code> dịch vị đậm đặc!</li>
              <li><b>Kết luận:</b> Tổng số milimol <code>HCl</code> tối đa được trung hòa bởi <code>1</code> viên thuốc là <code>15 mmol</code>.</li>
            </ul>
      `
        },
        {
          tab: 'Cách 2: Đương lượng & Bảo toàn proton',
          title: 'Phương pháp khối lượng đương lượng kháng axit (mEq) của Dược điển Quốc tế USP/BP',
          bodyHtml: `
            <p><b>Bước 1 (Định nghĩa khối lượng đương lượng trung hòa E đối với 1 mmol H⁺):</b> Trong Dược điển Mỹ (USP) và Dược điển Anh (BP), năng lực kháng axit (<i>Acid-Neutralizing Capacity — ANC</i>) được đo trực tiếp bằng <i>mili-đương lượng</i> (<code>1 mEq = 1 mmol H⁺</code> bị khử). Thay vì tính số mol phân tử rồi viết từng phương trình, ta chia thẳng khối lượng mol <code>M</code> cho số proton <code>z</code> mà một phân tử hoạt chất nhận được để tìm <b>khối lượng đương lượng <code>E = M ÷ z</code></b> (số <code>mg</code> hoạt chất cần để diệt đúng <code>1 mmol HCl</code>):</p>
            <ul>
              <li>Với <code>Mg(OH)₂</code> (nhận <code>z₁ = 2</code> proton qua <code>2OH⁻ + 2H⁺ ⟶ 2H₂O</code>): <code>E₁ = 58.0 ÷ 2 = 29.0 mg/mEq</code>.</li>
              <li>Với <code>NaHCO₃</code> (nhận <code>z₂ = 1</code> proton qua <code>HCO₃⁻ + H⁺ ⟶ CO₂↑ + H₂O</code>): <code>E₂ = 84.0 ÷ 1 = 84.0 mg/mEq</code>.</li>
            </ul>
            <p><b>Bước 2 (Tính trực tiếp tổng mili-đương lượng HCl tiêu thụ trong một dòng duy nhất):</b> Chia khối lượng mỗi hoạt chất cho khối lượng đương lượng tương ứng của nó:</p>
            <div class="math-block">ANC = n(HCl) = ${H.frac('m₁', 'E₁')} + ${H.frac('m₂', 'E₂')} = ${H.frac('290 mg', '29.0 mg/mmol')} + ${H.frac('420 mg', '84.0 mg/mmol')} = 10.0 + 5.0 = 15.0 mmol</div>
            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Con số <code>E₁ = 29.0 mg/mmol</code> ở <b>Cách 2</b> phơi bày ngay một sự thật dược học thú vị: dù trong viên thuốc <code>Mg(OH)₂</code> có khối lượng nhỏ hơn <code>NaHCO₃</code> (<code>290 mg &lt; 420 mg</code>), nó lại gánh tới <b>hai phần ba</b> công suất trung hòa axit (<code>10.0 mmol</code> so với <code>5.0 mmol</code>) vì mỗi miligam <code>Mg(OH)₂</code> hiệu quả gấp gần <code>3</code> lần <code>NaHCO₃</code> (<code>84.0 ÷ 29.0 ≈ 2.90</code> lần)! Trong các đề thi Olympiad thực nghiệm RSC / USNCO phân tích viên thuốc hỗn hợp 3–4 thành phần (<code>Al(OH)₃</code> có <code>E = 78 ÷ 3 = 26</code>, <code>CaCO₃</code> có <code>E = 100 ÷ 2 = 50</code>), phương pháp đương lượng giúp nhẩm thẳng đáp số cực nhanh và so sánh ngay hiệu năng từng dược chất trên mỗi gam thuốc.</p>
      `
        }
      ],
      finalAnswerHtml: 'Một viên thuốc kháng axit trung hòa được tối đa <code>15 mmol</code> axit <code>HCl</code>.',
      answerCalcHtml: `<code>n(Mg(OH)₂) = 290 ÷ 58.0 = 5.00 mmol; n(NaHCO₃) = 420 ÷ 84.0 = 5.00 mmol ⟹ n(HCl) = 2 × 5.00 + 1 × 5.00 = 10.0 + 5.00 = 15 mmol</code>.`,
      answerVerifyHtml: `Bảo toàn điện tích dung dịch muối clorua sau trung hòa hoàn toàn: <code>n(Cl⁻) = 2n(Mg²⁺) + n(Na⁺) = 2 × (290 ÷ 58.0) + (420 ÷ 84.0) = 10.0 + 5.0 = 15.0 mmol = n(HCl)</code> (khớp tuyệt đối 100%).`,
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên hệ số tỉ lượng 2 của bazơ hai nấc Mg(OH)₂):</b> Tính đúng mỗi chất có <code>5.00 mmol</code> nhưng cộng ngang <code>5.00 + 5.00</code> như hai bazơ một nấc (dẫn tới đáp số sai <code>10 mmol</code>).</li><li><b>Bẫy 2 (Nhầm muối hiđrocacbonat NaHCO₃ với muối cacbonat trung hòa Na₂CO₃):</b> Tưởng nhầm <code>NaHCO₃</code> cũng cần <code>2 HCl</code> như <code>Na₂CO₃</code> nên nhân đôi cả hai chất <code>2 × 5.00 + 2 × 5.00</code> (dẫn tới đáp số sai <code>20 mmol</code>).</li><li><b>Bẫy 3 (Đổi sang gam rồi quên nhân lại 1000 khi điền vào ô đơn vị mmol):</b> Tính theo đơn vị chuẩn <code>mol</code> ra <code>0.015 mol</code> rồi nhập thẳng <code>0.015</code> vào ô đáp án yêu cầu <code>mmol</code> (sai lệch <code>1000</code> lần!).</li></ul>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Khi giải bài toán trung hòa hỗn hợp nhiều bazơ / muối cacbonat bằng axit, không cần tách từng phản ứng phức tạp — chỉ cần áp dụng quy luật bảo toàn proton: <code>n(H⁺ phản ứng) = n(OH⁻) + n(HCO₃⁻) + 2n(CO₃²⁻) + 2n(O²⁻)</code>!</p>`,

      exam2: {
        title: 'Độ Chênh Lệch Bậc 10 Nồng Độ Ion H⁺ Trong Mưa Axit Qua Chỉ Thị Bắp Cải Tím',
        exam: 'Vanda Science Global Finals & ANCQ Hoàng Gia Úc (RACI Junior)',
        twistSummary: 'Giải mã bản chất hàm mũ cơ số 10 của thang pH: mỗi đơn vị pH giảm xuống tương ứng nồng độ ion H⁺ nhân gấp 10 lần chứ không phải cộng tuyến tính.',
        answerUnit: 'lần',
        answerTolerance: { value: 100, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập số lần nồng độ H⁺ cao hơn...',
        acceptedAnswers: ['100'],
        statementHtml: `
          <p>Nước mưa tự nhiên ở vùng không khí sạch vẫn có tính axit rất nhẹ với <code>pH₁ = 5.6</code> do hòa tan cân bằng khí <code>CO₂</code> trong khí quyển (khi nhỏ dịch chiết chỉ thị <i>anthocyanin</i> từ bắp cải tím vào sẽ cho màu tím hồng). Tại một khu công nghiệp phát thải nhiều khí <code>SO₂</code> và <code>NO<sub>x</sub></code>, mẫu nước mưa axit thu được có <code>pH₂ = 3.6</code> (làm dịch chiết <i>anthocyanin</i> bắp cải tím chuyển hẳn sang màu đỏ tươi). Biết rằng cứ mỗi bậc giảm <code>1.0</code> đơn vị <code>pH</code> thì nồng độ mol của ion <code>H⁺</code> trong dung dịch tăng lên gấp <code>10</code> lần.</p>
          <p>Hỏi nồng độ ion <code>H⁺</code> trong mẫu mưa axit cao gấp bao nhiêu lần so với trong nước mưa tự nhiên sạch?</p>
        `,
        hints: [
          'Tính độ giảm của giá trị pH khi chuyển từ nước mưa sạch (<code>pH₁ = 5.6</code>) sang mẫu mưa axit khu công nghiệp (<code>pH₂ = 3.6</code>): giảm đi bao nhiêu đơn vị pH?',
          'Hãy cẩn thận: giảm <code>2.0</code> đơn vị pH là qua <b>hai bậc nhân 10 liên tiếp</b> (<code>× 10</code> rồi lại <code>× 10</code>), hoàn toàn không phải lấy <code>2 × 10 = 20</code>!',
          'Kiểm tra lại bằng quy tắc lũy thừa cơ số 10: <code>[H⁺]₂ ÷ [H⁺]₁ = 10<sup>(pH₁ − pH₂)</sup></code>.'
        ],
        thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Năm 1909, nhà hóa sinh người Đan Mạch Søren Sørensen phát minh ra thang <code>pH</code> để nén một dải nồng độ ion <code>H⁺</code> trải rộng hàng chục tỉ tỉ lần (từ <code>1 mol/L</code> đến <code>0.00000000000001 mol/L</code>) vào một thước đo gọn gàng từ <code>0</code> đến <code>14</code>. Cái giá của sự nén gọn ấy là thang <code>pH</code> hoạt động theo <b>cấp số nhân cơ số 10 (thang lôgarit âm)</b> giống hệt thang độ lớn động đất Richter hay thang cường độ âm thanh Bel: chỉ thị tự nhiên <i>anthocyanin</i> trong bắp cải tím đổi cấu trúc vòng flavylium từ tím hồng (<code>pH = 5.6</code>) sang cation đỏ tươi (<code>pH = 3.6</code>) chỉ cách nhau vẻn vẹn <code>2.0</code> con số trên máy đo, nhưng sự tàn phá sinh thái đối với mang cá và lá thông lại tăng vọt theo hàm mũ lũy thừa <code>10<sup>ΔpH</sup></code>! Mọi phép chia tỉ lệ thuận ngây thơ <code>5.6 ÷ 3.6</code> hay phép nhân tuyến tính <code>2 × 10 = 20</code> đều hiểu sai hoàn toàn ngôn ngữ lôgarit của Hóa Phân tích.</p>
        <ol>
          <li><b>Mở khóa 1 (Xác định độ dịch chuyển bậc thang ΔpH và chiều biến thiên axit):</b> Giá trị <code>pH</code> giảm từ <code>5.6</code> xuống <code>3.6</code>, tức giảm đi đúng <code>ΔpH = 5.6 − 3.6 = 2.0</code> bậc đơn vị (<code>pH</code> càng thấp thì tính axit và nồng độ <code>[H⁺]</code> càng cao).</li>
          <li><b>Mở khóa 2 (Nhân chuỗi hai bậc thang cơ số 10 liên tiếp):</b> Đi qua bậc thứ nhất (từ <code>5.6</code> xuống <code>4.6</code>) nồng độ <code>[H⁺]</code> tăng <code>10</code> lần; đi tiếp qua bậc thứ hai (từ <code>4.6</code> xuống <code>3.6</code>) nồng độ mới lại được nhân thêm <code>10</code> lần nữa!</li>
          <li><b>Mở khóa 3 (Tổng quát hóa bằng định luật lũy thừa 10<sup>ΔpH</sup>):</b> Lập tỉ số <code>10<sup>−3.6</sup> ÷ 10<sup>−5.6</sup> = 10<sup>2.0</sup></code> để khẳng định kết quả bất biến kể cả với các số pH lẻ thập phân.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện hai mẫu nước mưa, Màu sắc chỉ thị Anthocyanin &amp; Quy luật thang pH):</b></p>
          <ul>
            <li>Mẫu 1 — Nước mưa tự nhiên sạch (hòa tan <code>CO₂ + H₂O ⇌ H₂CO₃</code>): <code>pH₁ = 5.6</code>, nồng độ ion hiđro tương ứng là <code>[H⁺]₁</code> (chỉ thị bắp cải tím có màu tím hồng).</li>
            <li>Mẫu 2 — Nước mưa axit khu công nghiệp (chứa <code>H₂SO₄, HNO₃</code> tạo từ <code>SO₂, NO<sub>x</sub></code>): <code>pH₂ = 3.6</code>, nồng độ ion hiđro tương ứng là <code>[H⁺]₂</code> (chỉ thị bắp cải tím chuyển sang màu đỏ tươi).</li>
            <li>Quy luật định lượng của thang đo: mỗi khi <code>pH</code> giảm đi <code>1.0</code> đơn vị thì nồng độ mol <code>[H⁺]</code> tăng lên gấp <code>10</code> lần.</li>
            <li>Đại lượng cần tìm: tỉ số độ mạnh axit theo nồng độ ion hiđro <code>k = [H⁺]₂ ÷ [H⁺]₁</code> (đơn vị: <code>lần</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Nhận diện rõ <code>pH₂ &lt; pH₁</code> nghĩa là mẫu mưa axit có nồng độ <code>[H⁺]₂ &gt; [H⁺]₁</code>, do đó tỉ số cần tìm <code>k</code> bắt buộc phải lớn hơn <code>1</code>.</p>

          <p><b>Bước 2 (Thiết lập quan hệ hàm mũ cơ số 10 giữa độ giảm ΔpH và tỉ số nồng độ [H⁺]):</b> Theo định nghĩa chuẩn của thang đo <code>pH</code> đối với dung dịch loãng (<code>[H⁺] = 10<sup>−pH</sup> mol/L</code>), mỗi bước giảm <code>1.0</code> đơn vị <code>pH</code> là một phép nhân nồng độ với thừa số <code>10</code>. Nếu gọi độ giảm của <code>pH</code> là <code>ΔpH = pH₁ − pH₂</code> (với <code>ΔpH &gt; 0</code>), thì sau <code>ΔpH</code> bậc giảm liên tiếp, tỉ số nồng độ ion <code>H⁺</code> tuân theo quy luật lũy thừa:</p>
          <div class="math-block">ΔpH = pH₁ − pH₂ &nbsp;&nbsp;⟹&nbsp;&nbsp; k = ${H.frac('[H⁺]₂', '[H⁺]₁')} = ${H.frac('10<sup>−pH₂</sup>', '10<sup>−pH₁</sup>')} = 10<sup>(pH₁ − pH₂)</sup> = 10<sup>ΔpH</sup></div>
          <ul>
            <li>Lưu ý bản chất toán học: <code>ΔpH</code> nằm ở vị trí <b>số mũ của cơ số 10</b> (phép nhân lặp <code>10 × 10 × ···</code>), tuyệt đối không phải hệ số nhân tuyến tính <code>10 × ΔpH</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập được công thức bắc cầu chính xác <code>[H⁺]₂ ÷ [H⁺]₁ = 10<sup>(pH₁ − pH₂)</sup></code>.</p>

          <p><b>Bước 3 (Biến đổi tuần tự qua từng nấc pH trung gian &amp; Thay số tường minh):</b> Trước hết tính độ chênh lệch giá trị <code>pH</code> giữa nước mưa tự nhiên sạch và mẫu mưa axit:</p>
          <div class="math-block">ΔpH = pH₁ − pH₂ = 5.6 − 3.6 = 2.0 &nbsp;(đơn vị pH)</div>
          <p>Ta có thể theo dõi sự nhân lên từng bậc tròn <code>1.0</code> đơn vị qua mốc trung gian <code>pH* = 4.6</code> (hoặc thay trực tiếp vào công thức lũy thừa):</p>
          <ul>
            <li>Nấc giảm thứ nhất từ <code>pH₁ = 5.6</code> xuống <code>pH* = 4.6</code> (giảm <code>1.0</code> đơn vị): <code>[H⁺]* = 10 × [H⁺]₁</code>.</li>
            <li>Nấc giảm thứ hai từ <code>pH* = 4.6</code> xuống <code>pH₂ = 3.6</code> (giảm thêm <code>1.0</code> đơn vị): <code>[H⁺]₂ = 10 × [H⁺]* = 10 × (10 × [H⁺]₁) = 100 × [H⁺]₁</code>.</li>
          </ul>
          <div class="math-block">k = ${H.frac('[H⁺]₂', '[H⁺]₁')} = 10<sup>2.0</sup> = 10 × 10 = 100 &nbsp;(lần)</div>
          <p>✅ <b>Chốt Bước 3:</b> Nồng độ ion <code>H⁺</code> trong mẫu mưa axit (<code>pH = 3.6</code>) cao gấp chính xác <code>100 lần</code> so với nước mưa tự nhiên sạch (<code>pH = 5.6</code>).</p>

          <p><b>Bước 4 (Thử lại bằng giá trị nồng độ mol/L cụ thể, Đối chiếu mốc mưa axit quốc tế &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại trực tiếp bằng nồng độ mol/L:</b> Tại <code>pH₁ = 5.6</code>, ta có <code>[H⁺]₁ = 10<sup>−5.6</sup> = 10<sup>0.4</sup> × 10<sup>−6</sup> ≈ 2.512 × 10<sup>−6</sup> mol/L</code>; tại <code>pH₂ = 3.6</code>, ta có <code>[H⁺]₂ = 10<sup>−3.6</sup> = 10<sup>0.4</sup> × 10<sup>−4</sup> ≈ 2.512 × 10<sup>−4</sup> mol/L</code>. Chia hai giá trị: <code>(2.512 × 10<sup>−4</sup>) ÷ (2.512 × 10<sup>−6</sup>) = 10<sup>2</sup> = 100</code> (khớp tuyệt đối, phần lẻ <code>10<sup>0.4</sup></code> tự triệt tiêu hoàn toàn!).</li>
            <li><b>Ý nghĩa môi trường:</b> Chính vì nước mưa sạch tự nhiên đã có <code>pH ≈ 5.6</code> (do cân bằng với <code>~400 ppm CO₂</code> khí quyển), Tổ chức Khí tượng Thế giới quy ước chỉ những cơn mưa có <b><code>pH &lt; 5.6</code></b> mới được gọi là <i>mưa axit</i>!</li>
            <li><b>Kết luận:</b> Nồng độ ion <code>H⁺</code> trong mẫu mưa axit cao gấp <code>100 lần</code> so với nước mưa tự nhiên sạch.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Tách phần nguyên và phần thập phân của số mũ âm trong nồng độ mol [H⁺]):</b> Để học sinh lớp 7 thấy tận mắt vì sao hai con số lẻ thập phân <code>5.6</code> và <code>3.6</code> lại cho ra tỉ số chẵn tròn <code>100</code> mà không cần bấm máy tính hàm <code>log</code>, ta viết <code>−5.6 = −6 + 0.4</code> và <code>−3.6 = −4 + 0.4</code>. Áp dụng quy tắc nhân hai lũy thừa cùng cơ số <code>10<sup>a + b</sup> = 10<sup>a</sup> × 10<sup>b</sup></code>:</p>
          <ul>
            <li>Nước mưa sạch: <code>[H⁺]₁ = 10<sup>−5.6</sup> = 10<sup>0.4</sup> × 10<sup>−6</sup> M</code> (tức <code>10<sup>0.4</sup> μmol/L</code>).</li>
            <li>Mẫu mưa axit: <code>[H⁺]₂ = 10<sup>−3.6</sup> = 10<sup>0.4</sup> × 10<sup>−4</sup> M</code> (tức <code>100 × 10<sup>0.4</sup> μmol/L</code>).</li>
          </ul>
          <p><b>Bước 2 (Giản ước thừa số chung 10<sup>0.4</sup> để thu ngay tỉ số nguyên):</b> Chia trực tiếp hai biểu thức vừa tách:</p>
          <div class="math-block">${H.frac('[H⁺]₂', '[H⁺]₁')} = ${H.frac('10<sup>0.4</sup> × 10<sup>−4</sup>', '10<sup>0.4</sup> × 10<sup>−6</sup>')} = ${H.frac('10<sup>−4</sup>', '10<sup>−6</sup>')} = 10<sup>−4 − (−6)</sup> = 10<sup>2</sup> = 100 &nbsp;(lần)</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai cách đều hội tụ về <code>100 lần</code>. Kỹ thuật tách phần bù thập phân ở <b>Cách 2</b> là mẹo tính nhẩm cực mạnh trong các vòng thi <i>không cho dùng máy tính bỏ túi</i> (như vòng loại ANCQ hoặc Chemie – die stimmt! lớp 7–8): ngay cả khi đề hỏi chênh lệch <code>ΔpH = 2.3</code> đơn vị (ví dụ từ <code>pH = 5.6</code> xuống <code>pH = 3.3</code>), biết sẵn <code>10<sup>0.3</sup> ≈ 2</code> giúp bạn nhẩm ngay <code>10<sup>2.3</sup> = 10<sup>2</sup> × 10<sup>0.3</sup> ≈ 100 × 2 = 200 lần</code> chỉ trong 5 giây!</p>
      `,
        finalAnswerHtml: 'Nồng độ ion <code>H⁺</code> trong mẫu mưa axit cao gấp <code>100 lần</code> so với nước mưa tự nhiên sạch.',
        answerCalcHtml: `<code>ΔpH = pH₁ − pH₂ = 5.6 − 3.6 = 2.0 (đơn vị pH) ⟹ k = [H⁺]₂ ÷ [H⁺]₁ = 10<sup>ΔpH</sup> = 10<sup>2.0</sup> = 10 × 10 = 100 lần</code>.`,
        answerVerifyHtml: `Kiểm chứng trực tiếp qua nồng độ mol: <code>[H⁺]₁ = 10<sup>−5.6</sup> ≈ 2.512 × 10<sup>−6</sup> M</code> và <code>[H⁺]₂ = 10<sup>−3.6</sup> ≈ 2.512 × 10<sup>−4</sup> M ⟹ (2.512 × 10<sup>−4</sup>) ÷ (2.512 × 10<sup>−6</sup>) = 100</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy tư duy tuyến tính kinh điển về thang pH ở Bài 2</div><ul><li><b>Bẫy 1 (Nhân tuyến tính độ giảm ΔpH với 10 thay vì lấy lũy thừa 10<sup>ΔpH</sup>):</b> Thấy giảm <code>2.0</code> đơn vị pH và mỗi đơn vị ứng với <code>10</code> lần liền lấy <code>2 × 10 = 20</code> (dẫn tới đáp số sai <code>20 lần</code>; tương tự nếu giảm <code>3</code> đơn vị sẽ nhầm thành <code>30</code> thay vì <code>1000</code>!).</li><li><b>Bẫy 2 (Lập tỉ số trực tiếp của hai con số pH):</b> Lấy <code>5.6 ÷ 3.6 ≈ 1.56</code> (dẫn tới đáp số sai <code>1.56 lần</code>, đánh giá thấp mức độ độc hại của mưa axit gần 65 lần!).</li><li><b>Bẫy 3 (Ngộ nhận nước mưa tự nhiên sạch phải có pH = 7.0):</b> Nếu tự ý thay <code>pH₁ = 5.6</code> của đề bài bằng <code>7.0</code> của nước cất tinh khiết không tiếp xúc không khí, bạn sẽ tính ra <code>10<sup>7.0 − 3.6</sup> = 10<sup>3.4</sup> ≈ 2512 lần</code> (sai câu hỏi của đề!).</li></ul>`
      },

      exam3: {
        title: 'Pha Loãng Axit Mạnh HCl Trong Bình Định Mức & Sự Dịch Chuyển pH',
        exam: 'Chemie – die stimmt! (Đức — Vòng Tiểu Bang Landesrunde)',
        twistSummary: 'Đọc chuẩn thao tác bình định mức "thêm nước đến vạch 1000 mL" để tính hệ số pha loãng 100 lần và độ tăng pH tương ứng.',
        answerUnit: '',
        answerTolerance: { value: 3, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập giá trị pH của dung dịch sau pha loãng...',
        acceptedAnswers: ['3', '3.0'],
        statementHtml: `
          <p>Trong phòng thí nghiệm Hóa Phân tích, một học sinh dùng pipet hút chính xác <code>10.0 mL</code> dung dịch axit mạnh <code>HCl</code> có <code>pH = 1.0</code> (tương ứng nồng độ ion hiđro <code>[H⁺] = 0.10 M</code>) cho vào bình định mức dung tích <code>1000 mL</code>, sau đó châm thêm nước cất tinh khiết đến đúng vạch khắc <code>1000 mL</code> (<code>1.00 L</code>) và đậy nút lắc đều đồng nhất. Bỏ qua sự điện ly rất nhỏ của nước nguyên chất.</p>
          <p>Tính giá trị <code>pH</code> của dung dịch axit <code>HCl</code> sau khi pha loãng.</p>
        `,
        hints: [
          'Chú ý thao tác thực hành bình định mức: "thêm nước đến đúng vạch <code>1000 mL</code>" nghĩa là thể tích cuối cùng của cả dung dịch là <code>V₂ = 1000 mL</code> (không phải <code>1010 mL</code>!).',
          'Khi pha loãng bằng nước cất, số mol ion <code>H⁺</code> từ <code>HCl</code> được bảo toàn: <code>C₁ × V₁ = C₂ × V₂</code>. Hãy tính nồng độ <code>[H⁺]₂</code> mới!',
          'Đổi nồng độ <code>[H⁺]₂</code> về dạng lũy thừa <code>10<sup>−k</sup> M</code> để đọc thẳng giá trị <code>pH = k</code>.'
        ],
        thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi pha loãng một dung dịch axit mạnh đã điện ly hoàn toàn như <code>HCl → H⁺ + Cl⁻</code> bằng nước cất, tổng số hạt ion <code>H⁺</code> bơi trong bình không hề mất đi (chỉ có khoảng cách trung bình giữa chúng giãn rộng ra do thể tích dung dịch tăng lên). Bài toán kiểm tra đồng thời hai năng lực cốt lõi của thí sinh Olympiad thực nghiệm: thứ nhất là hiểu đúng <b>cấu tạo bình định mức (<i>volumetric flask</i>)</b> — vạch tròn khắc trên cổ bình đo <i>tổng thể tích cuối cùng <code>V₂ = 1000 mL</code></i> chứ không phải thể tích nước đổ thêm; thứ hai là nắm vững chiều biến thiên ngược pha giữa nồng độ <code>[H⁺]</code> và <code>pH</code> — pha loãng làm axit <b>yếu bớt đi</b> nên nồng độ <code>[H⁺]</code> giảm xuống, kéo theo giá trị <code>pH</code> phải <b>tăng lên tiến dần về mốc trung tính <code>7.0</code></b> (nhưng không bao giờ vượt qua <code>7.0</code>)!</p>
        <ol>
          <li><b>Mở khóa 1 (Bảo toàn số mol H⁺ trong bình định mức 1000 mL):</b> Tính lượng chất <code>n(H⁺) = [H⁺]₁ × V₁</code> nằm trong <code>10.0 mL</code> dung dịch gốc rồi chia cho tổng thể tích sau định mức <code>V₂ = 1000 mL = 1.00 L</code>.</li>
          <li><b>Mở khóa 2 (Kiểm tra điều kiện bỏ qua sự tự điện ly của nước):</b> Đối chiếu nồng độ <code>[H⁺]₂</code> mới với nồng độ <code>1.0 × 10<sup>−7</sup> M</code> của nước tinh khiết để chắc chắn nguồn <code>H⁺</code> từ <code>HCl</code> vẫn áp đảo tuyệt đối.</li>
          <li><b>Mở khóa 3 (Quy đổi lũy thừa cơ số 10 sang giá trị pH):</b> Viết <code>[H⁺]₂ = 10<sup>−3</sup> M</code> để suy ra ngay <code>pH₂ = 3.0</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt thông số trước – sau định mức &amp; Đổi đơn vị thể tích chuẩn SI):</b></p>
          <ul>
            <li>Dung dịch axit mạnh <code>HCl</code> ban đầu hút bằng pipet: thể tích <code>V₁ = 10.0 mL = 0.0100 L</code>; độ axit <code>pH₁ = 1.0</code> tương ứng nồng độ <code>[H⁺]₁ = C₁ = 0.10 mol/L = 1.0 × 10<sup>−1</sup> mol/L</code>.</li>
            <li>Dung dịch sau khi thêm nước cất đến đúng vạch bình định mức: tổng thể tích dung dịch thu được là <code>V₂ = 1000 mL = 1.00 L</code> (lượng nước cất đã châm vào xấp xỉ <code>990 mL</code>).</li>
            <li>Giả thiết hóa lí: <code>HCl</code> là chất điện ly mạnh phân ly một chiều hoàn toàn 100% theo phương trình <code>HCl(dd) ${H.rxn('')} H⁺(dd) + Cl⁻(dd)</code>, và bỏ qua lượng <code>H⁺</code> cực nhỏ do nước tự phân ly (<code>10<sup>−7</sup> M</code>).</li>
            <li>Đại lượng cần tìm: giá trị <code>pH₂</code> (không có đơn vị) của dung dịch sau pha loãng.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Khóa chính xác cặp thể tích trước – sau của bình định mức là <code>V₁ = 10.0 mL</code> và <code>V₂ = 1000 mL</code> (tỉ lệ thể tích tăng đúng <code>100</code> lần).</p>

          <p><b>Bước 2 (Áp dụng Định luật Bảo toàn Số mol khi pha loãng &amp; Liên hệ [H⁺] – pH):</b> Khi chỉ thêm nước tinh khiết vào dung dịch <code>HCl</code> (và ở vùng nồng độ đủ lớn hơn rất nhiều so với <code>10<sup>−7</sup> M</code>), tổng số mol ion <code>H⁺</code> trước và sau khi pha loãng là không đổi:</p>
          <div class="math-block">n(H⁺) = [H⁺]₁ × V₁ = [H⁺]₂ × V₂ &nbsp;&nbsp;⟹&nbsp;&nbsp; [H⁺]₂ = [H⁺]₁ × ${H.frac('V₁', 'V₂')}</div>
          <p>Khi nồng độ mới được biểu diễn dưới dạng lũy thừa âm của cơ số <code>10</code> là <code>[H⁺]₂ = 1.0 × 10<sup>−p</sup> mol/L</code> (với <code>p ≤ 6</code> để <code>10<sup>−p</sup> ≫ 10<sup>−7</sup></code>), giá trị <code>pH</code> của dung dịch bằng đúng số đối của số mũ: <code>pH₂ = p</code>.</p>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức pha loãng <code>[H⁺]₂ = [H⁺]₁ × (V₁ ÷ V₂)</code> và kiểm soát điều kiện áp dụng <code>[H⁺]₂ ≫ 10<sup>−7</sup> M</code>.</p>

          <p><b>Bước 3 (Thay số tính toán tuần tự không nhảy bước &amp; Suy ra giá trị pH₂):</b> Tính số mol ion <code>H⁺</code> lấy vào từ <code>10.0 mL</code> dung dịch gốc và nồng độ mol <code>[H⁺]₂</code> trong bình định mức <code>1.00 L</code>:</p>
          <div class="math-block">n(H⁺) = 0.10 mol/L × 0.0100 L = 0.00100 mol = 1.0 × 10<sup>−3</sup> mol</div>
          <div class="math-block">[H⁺]₂ = ${H.frac('1.0 × 10<sup>−3</sup> mol', '1.00 L')} = 0.0010 mol/L = 1.0 × 10<sup>−3</sup> M</div>
          <p>Vì <code>1.0 × 10<sup>−3</sup> M</code> lớn gấp <code>10 000</code> lần nồng độ <code>1.0 × 10<sup>−7</sup> M</code> của nước tinh khiết, phép bỏ qua sự điện ly của nước hoàn toàn chính xác. Từ <code>[H⁺]₂ = 10<sup>−3.0</sup> M</code>, ta đọc trực tiếp giá trị <code>pH</code> mới:</p>
          <div class="math-block">pH₂ = 3.0 &nbsp;(hay viết gọn là 3)</div>
          <p>✅ <b>Chốt Bước 3:</b> Sau khi pha loãng lên <code>1000 mL</code>, nồng độ <code>[H⁺]</code> giảm xuống <code>10<sup>−3</sup> M</code> và dung dịch có <code>pH = 3.0</code>.</p>

          <p><b>Bước 4 (Thử lại theo quy luật bậc thang lôgarit, Kiểm tra giới hạn trung tính &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại bằng quy luật bậc 10:</b> Thể tích tăng từ <code>10.0 mL</code> lên <code>1000 mL</code> (gấp <code>100 = 10<sup>2</sup></code> lần) làm nồng độ <code>[H⁺]</code> giảm đi <code>10<sup>2</sup></code> lần, tương ứng <code>pH</code> phải tăng thêm <code>2.0</code> đơn vị: <code>1.0 + 2.0 = 3.0</code> (khớp 100%!).</li>
            <li><b>Kiểm tra giới hạn vật lí của axit:</b> Dung dịch axit loãng vẫn phải có tính axit (<code>1.0 &lt; pH₂ &lt; 7.0</code>); giá trị <code>3.0</code> nằm hoàn toàn hợp lý trong miền axit.</li>
            <li><b>Kết luận:</b> Giá trị <code>pH</code> của dung dịch sau khi pha loãng bằng <code>3</code> (<code>3.0</code>).</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Tính hệ số pha loãng thể tích F của quy trình định mức):</b> Gọi <code>F = V₂ ÷ V₁</code> là hệ số pha loãng (<i>Dilution Factor</i>). Khi đưa <code>V₁ = 10.0 mL</code> lên thành <code>V₂ = 1000 mL</code>, hệ số pha loãng bằng:</p>
          <div class="math-block">F = ${H.frac('V₂', 'V₁')} = ${H.frac('1000 mL', '10.0 mL')} = 100 = 10<sup>2</sup></div>
          <p><b>Bước 2 (Áp dụng công thức cộng số mũ pha loãng trên thang pH):</b> Với mọi dung dịch axit mạnh một nấc hoặc nhiều nấc đã phân ly hoàn toàn (miễn là sau pha loãng vẫn thỏa mãn <code>pH<sub>sau</sub> ≤ 6.0</code>), pha loãng gấp <code>F = 10<sup>k</sup></code> lần sẽ cộng trực tiếp <code>+k</code> đơn vị vào giá trị <code>pH</code> ban đầu mà không cần biết nồng độ <code>0.10 M</code> trung gian:</p>
          <div class="math-block">pH₂ = pH₁ + k = 1.0 + 2.0 = 3.0</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Cạm bẫy kinh điển ở vùng siêu loãng pH → 7):</b> Ở bài toán này, <b>Cách 2</b> cho phép nhẩm ra đáp số <code>3.0</code> chỉ trong 2 giây ngay cả khi đề bài cho số lẻ (ví dụ pha loãng dung dịch <code>HCl</code> có <code>pH = 1.37</code> đi <code>100</code> lần thì thu ngay <code>pH = 3.37</code> không cần đổi ra nồng độ!). Tuy nhiên, một học sinh Olympiad sắc sảo luôn nhớ "vạch đỏ cảnh giới" từ <b>Cách 1</b>: nếu lấy axit <code>pH = 5.0</code> pha loãng <code>1000 = 10<sup>3</sup></code> lần mà máy móc cộng <code>5.0 + 3.0 = 8.0</code> (axit biến thành bazơ!) thì sẽ sập bẫy chấn động nhất Hóa Phân tích — vì ở vùng <code>[H⁺] ≤ 10<sup>−6</sup> M</code> bắt buộc phải cộng thêm <code>H⁺</code> tự điện ly của nước để <code>pH</code> chỉ tiệm cận sát <code>6.98 &lt; 7.0</code>!</p>
      `,
        finalAnswerHtml: 'Giá trị <code>pH</code> của dung dịch <code>HCl</code> sau khi pha loãng bằng <code>3</code> (<code>3.0</code>).',
        answerCalcHtml: `<code>F = V₂ ÷ V₁ = 1000 ÷ 10.0 = 100 = 10<sup>2</sup> ⟹ [H⁺]₂ = 0.10 ÷ 100 = 1.0 × 10<sup>−3</sup> M ⟹ pH₂ = 1.0 + 2.0 = 3.0</code>.`,
        answerVerifyHtml: `Kiểm tra bảo toàn số mol <code>H⁺</code>: trước pha loãng <code>n₁ = 10<sup>−1</sup> M × 0.0100 L = 1.00 × 10<sup>−3</sup> mol</code>; sau pha loãng ở <code>pH = 3.0</code> có <code>n₂ = 10<sup>−3</sup> M × 1.00 L = 1.00 × 10<sup>−3</sup> mol</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy dụng cụ bình định mức &amp; chiều dịch chuyển pH ở Bài 3</div><ul><li><b>Bẫy 1 (Cộng nhầm thể tích cuối thành 10.0 + 1000 = 1010 mL):</b> Chưa quen thao tác bình định mức nên đọc nhầm "thêm nước đến vạch <code>1000 mL</code>" thành "đổ thêm <code>1000 mL</code> nước vào <code>10 mL</code> axit" (tính ra <code>[H⁺]₂ = 1 ÷ 1010 M</code>, làm lệch kết quả).</li><li><b>Bẫy 2 (Trừ ngược pH hoặc nhân chia trực tiếp trên con số pH):</b> Nghĩ "nồng độ giảm 100 lần thì pH cũng giảm 100 lần" (<code>1.0 ÷ 100 = 0.01</code>) hoặc trừ ngược <code>1.0 − 2.0 = −1.0</code>. Hãy nhớ: axit càng loãng thì <code>pH</code> càng tăng tiến về <code>7</code>!</li><li><b>Bẫy 3 (Kèm đơn vị M hoặc mol/L vào giá trị pH):</b> Đại lượng <code>pH</code> là lôgarit không thứ nguyên nên hoàn toàn không có đơn vị.</li></ul>`
      },

      exam4: {
        title: 'Phục Hồi Hồ Nước Ngọt Bắc Âu Nhiễm Mưa Axit Bằng Bột Đá Vôi CaCO₃',
        exam: 'Nordic / Swedish Junior Chemistry Challenge — Hóa Học Môi Trường',
        twistSummary: 'Tính toán chiến dịch rải bột đá vôi quy mô hồ sinh thái 20 triệu lít nước với phương trình trung hòa hai ion H⁺ trên mỗi phân tử CaCO₃.',
        answerUnit: 'kg',
        answerTolerance: { value: 100, relTol: 0.005, absTol: 0.2 },
        answerPlaceholder: 'Nhập khối lượng CaCO₃ tối thiểu cần dùng (kg)...',
        acceptedAnswers: ['100'],
        statementHtml: `
          <p>Tại bán đảo Scandinavia (Bắc Âu), hàng nghìn hồ nước ngọt trên nền đá granit nghèo khoáng bị axit hóa do mưa axit xuyên biên giới, đe dọa sự sống của cá hồi. Xét một hồ nước ngọt nhỏ có thể tích nước <code>V = 2.0 × 10⁷ L</code> bị nhiễm axit đến <code>pH = 4.0</code> (tương ứng nồng độ ion <code>[H⁺] = 1.0 × 10⁻⁴ mol/L</code>). Các nhà khoa học môi trường dùng trực thăng rải bột đá vôi tinh khiết <code>CaCO₃</code> (<code>M = 100 g/mol</code>) xuống mặt hồ để trung hòa vừa hết toàn bộ lượng ion <code>H⁺</code> dư theo phương trình ion rút gọn: <code>CaCO₃ + 2H⁺ ⟶ Ca²⁺ + CO₂↑ + H₂O</code>.</p>
          <p>Tính khối lượng <code>CaCO₃</code> tinh khiết tối thiểu cần dùng (theo đơn vị <code>kg</code>) để trung hòa hết lượng ion <code>H⁺</code> dư trong hồ.</p>
        `,
        hints: [
          'Nhân nồng độ ion <code>[H⁺] = 1.0 × 10⁻⁴ mol/L</code> với tổng thể tích hồ <code>V = 2.0 × 10⁷ L</code> (áp dụng quy tắc nhân lũy thừa <code>10⁻⁴ × 10⁷ = 10³</code>) để tìm tổng số mol <code>H⁺</code> trong toàn bộ hồ.',
          'Quan sát kỹ hệ số phương trình: <code>1 mol CaCO₃</code> tiêu diệt được <code>2 mol H⁺</code>, vậy số mol <code>CaCO₃</code> bằng <b>một nửa</b> số mol <code>H⁺</code>!',
          'Tính khối lượng <code>CaCO₃</code> ra đơn vị gam (<code>g</code>) rồi chia cho <code>1000</code> để đổi sang đơn vị kilôgam (<code>kg</code>) theo đúng yêu cầu đề bài.'
        ],
        thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Ở Thụy Điển và Na Uy từ thập niên 1970, kỹ thuật rải bột đá vôi mịn (<i>lake liming</i>) được ưu tiên tuyệt đối thay vì đổ xút ăn da <code>NaOH</code> hay vôi sống <code>CaO</code>, bởi vì đá vôi <code>CaCO₃</code> là một chất trung hòa "tự điều tiết sinh thái": nó hòa tan nhanh khi gặp môi trường axit (<code>pH = 4.0</code>), nhưng nếu lỡ rải hơi dư một chút thì phần <code>CaCO₃</code> dư cũng chỉ lắng êm dịu ở đáy hồ ở mức <code>pH ≈ 7.5 – 8.2</code> chứ không bao giờ gây sốc kiềm giết chết thủy sinh vật! Về mặt tính toán định lượng quy mô lớn (<code>2.0 × 10⁷ L</code>), hai chướng ngại lớn nhất hạ gục thí sinh là: quên chia đôi số mol <code>H⁺</code> theo tỉ lệ <code>1 CaCO₃ : 2 H⁺</code>, và rối loạn các con số <code>0</code> khi nhân lũy thừa <code>10⁷ × 10⁻⁴</code> rồi đổi từ <code>gam</code> sang <code>kilôgam</code>.</p>
        <ol>
          <li><b>Mở khóa 1 (Kiểm toán tổng lượng mol ion H⁺ trên toàn bộ thể tích hồ bằng quy tắc số mũ):</b> Nhân <code>(1.0 × 10⁻⁴ mol/L) × (2.0 × 10⁷ L)</code>, gom riêng phần số mũ <code>10<sup>−4 + 7</sup> = 10³</code> để thu gọn ngay <code>n(H⁺) = 2000 mol</code> không sợ đếm thiếu số <code>0</code>.</li>
          <li><b>Mở khóa 2 (Áp dụng tỉ lệ tỉ lượng 1 : 2 của gốc cacbonat CO₃²⁻):</b> Mỗi gốc <code>CO₃²⁻</code> gắn với <code>2</code> ion <code>H⁺</code> để thoát ra <code>CO₂ + H₂O</code>, nên lượng đá vôi tối thiểu chỉ bằng <code>n(CaCO₃) = n(H⁺) ÷ 2 = 1000 mol</code>.</li>
          <li><b>Mở khóa 3 (Quy đổi khối lượng mol sang đơn vị thực địa kilôgam):</b> Biết <code>1 mol CaCO₃ = 100 g = 0.100 kg</code>, nhân với <code>1000 mol</code> để khóa gọn đáp số theo <code>kg</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt thông số thủy văn hồ Bắc Âu, Khối lượng mol theo kg &amp; Mục tiêu tính toán):</b></p>
          <ul>
            <li>Thể tích nước trong hồ: <code>V = 2.0 × 10⁷ L</code> (<code>20 000 000 L</code> hay <code>20 000 m³</code>).</li>
            <li>Độ axit hiện tại của nước hồ: <code>pH = 4.0</code>, ứng với nồng độ mol ion hiđro <code>[H⁺] = 1.0 × 10⁻⁴ mol/L</code>.</li>
            <li>Tác nhân xử lý: bột đá vôi tinh khiết <code>CaCO₃</code> có khối lượng mol <code>M(CaCO₃) = 40 + 12 + 3 × 16 = 100 g/mol = 0.100 kg/mol</code>.</li>
            <li>Đại lượng cần tìm: khối lượng <code>m(CaCO₃)</code> tối thiểu cần rải (đơn vị: <code>kg</code>) khi phản ứng xảy ra vừa đủ 100% trên toàn bộ thể tích hồ.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đổi sẵn khối lượng mol <code>M(CaCO₃) = 100 g/mol = 0.100 kg/mol</code> giúp nối thẳng từ số mol ra kilôgam cực kỳ an toàn.</p>

          <p><b>Bước 2 (Áp dụng công thức tổng số mol chất tan &amp; Phương trình tỉ lượng trung hòa đá vôi):</b> Giả sử nước hồ khuấy trộn đồng đều ở <code>pH = 4.0</code> và toàn bộ bột <code>CaCO₃</code> mịn tiếp xúc phản ứng hoàn toàn với ion <code>H⁺</code> dư (bỏ qua hệ đệm axit yếu tự nhiên khác trong nước hồ). Phương trình ion rút gọn là:</p>
          <div class="math-block">CaCO₃(r) + 2H⁺(dd) ${H.rxn('')} Ca²⁺(dd) + CO₂↑ + H₂O(l)</div>
          <p>Từ định nghĩa nồng độ mol <code>n(H⁺) = [H⁺] × V</code> và tỉ lệ hệ số cân bằng <code>n(CaCO₃) : n(H⁺) = 1 : 2</code>, ta thiết lập biểu thức chữ tổng hợp:</p>
          <div class="math-block">n(CaCO₃) = ${H.frac('n(H⁺)', '2')} = ${H.frac('[H⁺] × V', '2')} &nbsp;&nbsp;⟹&nbsp;&nbsp; m(CaCO₃) = ${H.frac('[H⁺] × V', '2')} × M(CaCO₃)</div>
          <p>✅ <b>Chốt Bước 2:</b> Khóa chặt mẫu số <code>2</code> trong công thức <code>m(CaCO₃) = ([H⁺] × V ÷ 2) × M(CaCO₃)</code>.</p>

          <p><b>Bước 3 (Thay số biến đổi lũy thừa cơ số 10 tuần tự không nhảy bước):</b> Tính tổng số mol ion <code>H⁺</code> đang tồn tại trong <code>2.0 × 10⁷ L</code> nước hồ:</p>
          <div class="math-block">n(H⁺) = (1.0 × 10⁻⁴ mol/L) × (2.0 × 10⁷ L) = 2.0 × 10<sup>−4 + 7</sup> mol = 2.0 × 10³ mol = 2000 mol</div>
          <p>Tính số mol bột đá vôi <code>CaCO₃</code> tối thiểu cần dùng để trung hòa vừa hết <code>2000 mol H⁺</code>:</p>
          <div class="math-block">n(CaCO₃) = ${H.frac('2000 mol', '2')} = 1000 mol</div>
          <p>Tính khối lượng <code>CaCO₃</code> theo đơn vị gam rồi quy đổi chuẩn xác sang kilôgam (<code>1 kg = 1000 g</code>):</p>
          <div class="math-block">m(CaCO₃) = 1000 mol × 100 g/mol = 100 000 g = ${H.frac('100 000', '1000')} kg = 100 kg</div>
          <p>✅ <b>Chốt Bước 3:</b> Lượng bột đá vôi <code>CaCO₃</code> tinh khiết tối thiểu cần rải xuống hồ là chính xác <code>100 kg</code>.</p>

          <p><b>Bước 4 (Thử lại từ 100 kg đá vôi suy ngược ra độ axit của hồ &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại ngược về pH đầu:</b> <code>100 kg = 100 000 g CaCO₃</code> tương ứng <code>100 000 ÷ 100 = 1000 mol CaCO₃</code>, tiêu thụ tối đa <code>2 × 1000 = 2000 mol H⁺</code>. Chia cho thể tích hồ <code>2.0 × 10⁷ L</code> cho nồng độ <code>[H⁺] = 2000 ÷ (2.0 × 10⁷) = 1.0 × 10⁻⁴ mol/L</code>, tức <code>pH = 4.0</code> (khớp 100% đề gốc!).</li>
            <li><b>Nhận xét thực tiễn môi trường:</b> Trong thực tế tại Thụy Điển, các kỹ sư thường rải lượng bột đá vôi cao hơn mức lý thuyết tối thiểu <code>100 kg</code> khoảng <code>1.5 – 2</code> lần để tạo thêm hệ đệm <code>HCO₃⁻</code> dự phòng cho các đợt tuyết axit tan vào mùa xuân và bù cho phần hạt đá to lắng bùn chưa kịp tan hết.</li>
            <li><b>Kết luận:</b> Khối lượng <code>CaCO₃</code> tối thiểu cần dùng là <code>100 kg</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Tính định mức liều lượng đá vôi chuẩn trên mỗi mét khối nước hồ ở pH = 4.0):</b> Các kỹ sư môi trường Bắc Âu luôn lập sẵn định mức <i>số gam đá vôi cho <code>1 m³</code> (<code>1000 L</code>) nước hồ</i>. Xét <code>1 m³ = 10³ L</code> nước hồ ở <code>pH = 4.0</code> (<code>[H⁺] = 10⁻⁴ mol/L</code>): lượng ion <code>H⁺</code> trong mỗi mét khối là <code>10³ × 10⁻⁴ = 0.10 mol H⁺</code>, cần <code>0.10 ÷ 2 = 0.050 mol CaCO₃</code>, tương ứng định mức khối lượng:</p>
          <div class="math-block">D<sub>chuẩn</sub>(pH = 4.0) = 0.050 mol/m³ × 100 g/mol = 5.0 g/m³ = 0.0050 kg/m³</div>
          <p><b>Bước 2 (Nhân định mức với tổng dung tích hồ tính theo mét khối):</b> Đổi thể tích hồ <code>V = 2.0 × 10⁷ L</code> sang đơn vị mét khối (<code>1 m³ = 10³ L</code>) được <code>V = 2.0 × 10⁴ m³ = 20 000 m³</code>, rồi nhân với định mức:</p>
          <div class="math-block">m(CaCO₃) = 0.0050 kg/m³ × 20 000 m³ = 100 kg</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> <b>Cách 2</b> chia nhỏ bài toán khổng lồ <code>10⁷ L</code> thành bài toán <code>1 m³</code> cực kỳ gọn nhẹ (<code>5.0 g/m³</code> — chỉ bằng một thìa cà phê bột đá vôi cho mỗi bồn nước <code>1 m³</code>!), giúp người làm có trực giác kiểm soát độ lớn con số ngay lập tức (<code>20 000</code> bồn nước × <code>5 g</code> = <code>100 kg</code>) và không bao giờ trượt nhầm một bậc <code>10</code> nào khi quy đổi giữa <code>g</code>, <code>kg</code> và <code>tấn</code> trong đề thi Hóa học Môi trường!</p>
      `,
        finalAnswerHtml: 'Khối lượng bột đá vôi <code>CaCO₃</code> tối thiểu cần dùng để trung hòa hồ nước là <code>100 kg</code>.',
        answerCalcHtml: `<code>n(H⁺) = (1.0 × 10⁻⁴) × (2.0 × 10⁷) = 2000 mol ⟹ n(CaCO₃) = 2000 ÷ 2 = 1000 mol ⟹ m(CaCO₃) = 1000 × 100 g = 100 000 g = 100 kg</code>.`,
        answerVerifyHtml: `Định mức trên mỗi <code>1 L</code> nước hồ: <code>0.5 × 10⁻⁴ mol CaCO₃/L × 100 g/mol = 5.0 × 10⁻³ g/L</code>; nhân với <code>2.0 × 10⁷ L</code> cho <code>1.0 × 10⁵ g = 100 kg</code> (khớp tuyệt đối 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy tỉ lượng &amp; quy đổi bậc lũy thừa ở Bài 4</div><ul><li><b>Bẫy 1 (Quên chia đôi số mol theo hệ số 1 CaCO₃ : 2 H⁺):</b> Gán nhầm <code>n(CaCO₃) = n(H⁺) = 2000 mol</code> rồi nhân <code>0.100 kg/mol</code> (dẫn tới đáp số sai gấp đôi: <code>200 kg</code>).</li><li><b>Bẫy 2 (Điền khối lượng theo gam thay vì đổi sang kilôgam):</b> Tính đúng <code>100 000 g</code> nhưng quên chia cho <code>1000</code> trước khi điền vào ô đáp án có đơn vị <code>kg</code> (dẫn tới đáp số sai <code>100000</code>).</li><li><b>Bẫy 3 (Cộng trừ nhầm số mũ lũy thừa 10⁻⁴ × 10⁷):</b> Nhẩm nhầm <code>−4 + 7 = 2</code> hoặc <code>4</code> khiến kết quả bị lệch một bậc mười (dẫn tới đáp số sai <code>10 kg</code> hoặc <code>1000 kg</code>).</li></ul>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 105: ĐỐT CHÁY HIĐROCACBON CƠ BẢN & LẬP CÔNG THỨC THỰC NGHIỆM
       ====================================================================== */
    {
      id: 105,
      grade: 1,
      domain: 'org',
      curriculumRank: 7,
      traditions: ['asia', 'uk_eu'],
      topic: 'Chuyên đề 07: Đốt Cháy Hiđrocacbon Cơ Bản & Lập Công Thức Thực Nghiệm',
      shortTitle: 'Đốt Cháy Hiđrocacbon Cơ Bản & Lập Công Thức Thực Nghiệm',
      title: 'Dây Chuyền Bình Hấp Thụ H₂O – CO₂ & Bảo Toàn Nguyên Tố C, H',
      exam: 'ANCQ Junior & UK RSC Introductory Organic Analysis',
      stars: 3,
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Dây chuyền đốt cháy phân tích nguyên tố hữu cơ của Justus von Liebig hoạt động dựa trên một nguyên lý cực kỳ tinh tế: ta không thể "đếm" trực tiếp số nguyên tử <code>C</code> và <code>H</code> khi chúng đang khóa chặt trong phân tử hiđrocacbon <code>X</code>, nên ta dùng oxi dư đốt cháy hoàn toàn <code>X</code> để tách toàn bộ cacbon thành khí <code>CO₂</code> và toàn bộ hiđro thành hơi nước <code>H₂O</code>. Sau đó, hai bình hóa chất đặt nối tiếp đóng vai trò hai "chiếc bẫy chọn lọc": bình (1) đựng <code>H₂SO₄</code> đặc háo nước giữ sạch 100% <code>H₂O</code> (nhường khí <code>CO₂</code> axit đi qua), rồi bình (2) đựng kiềm <code>KOH</code> đặc mới nuốt trọn 100% <code>CO₂</code>! Nếu máy móc cố đoán công thức của <code>X</code> ngay từ đầu sẽ rất vòng vo, bởi vì <code>X</code> là <i>hiđrocacbon thuần khiết</i> (chỉ có <code>C</code> và <code>H</code>, không có oxi) nên khối lượng mẫu <code>X</code> đơn giản bằng tổng khối lượng nguyên tố <code>C</code> cộng khối lượng nguyên tố <code>H</code> thu hồi được ở hai bình!</p>
        <ol>
          <li><b>Mở khóa 1 (Ghép đúng độ tăng khối lượng từng bình với sản phẩm cháy tương ứng):</b> Bình (1) <code>H₂SO₄</code> đặc tăng <code>7.2 g</code> chính là <code>m(H₂O) = 7.2 g</code> (<code>0.40 mol</code>); bình (2) <code>KOH</code> đặc tăng <code>13.2 g</code> chính là <code>m(CO₂) = 13.2 g</code> (<code>0.30 mol</code>).</li>
          <li><b>Mở khóa 2 (Bảo toàn nguyên tố C và H có lưu ý chỉ số 2 của H₂O):</b> Mỗi mol <code>CO₂</code> trả về <code>1 mol C</code> (<code>12 g/mol</code>), còn mỗi mol <code>H₂O</code> trả về tới <b><code>2 mol H</code></b> (<code>1 g/mol</code>).</li>
          <li><b>Mở khóa 3 (Tổng hợp khối lượng mẫu hiđrocacbon X):</b> Cộng trực tiếp <code>m = m(C) + m(H)</code> (và đối chiếu chéo với Định luật Bảo toàn Khối lượng qua lượng <code>O₂</code> phản ứng).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Bảo toàn nguyên tố C, H ★',
          title: 'Thu hồi trực tiếp khối lượng nguyên tố H từ bình H₂SO₄ đặc và nguyên tố C từ bình KOH đặc',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện dây chuyền hấp thụ Liebig &amp; Khối lượng mol phân tử):</b></p>
            <ul>
              <li>Chất đem đốt: <code>m</code> (<code>g</code>) hiđrocacbon tinh khiết <code>X</code> có dạng tổng quát <code>C<sub>x</sub>H<sub>y</sub></code> (chỉ chứa hai nguyên tố <code>C</code> và <code>H</code>, hoàn toàn không chứa oxi).</li>
              <li>Bình (1) chứa <code>H₂SO₄</code> đặc dư (chỉ hấp thụ hơi nước, không hấp thụ <code>CO₂</code> hay <code>O₂</code> dư): <code>m(H₂O) = Δm<sub>bình 1</sub> = 7.2 g</code>.</li>
              <li>Bình (2) chứa dung dịch <code>KOH</code> đặc dư (đặt sau bình hút ẩm nên chỉ hấp thụ khí <code>CO₂</code> theo phản ứng <code>CO₂ + 2KOH ⟶ K₂CO₃ + H₂O</code>): <code>m(CO₂) = Δm<sub>bình 2</sub> = 13.2 g</code>.</li>
              <li>Khối lượng mol từ nguyên tử khối (<code>H = 1, C = 12, O = 16</code>): <code>M(H₂O) = 2 × 1 + 16 = 18 g/mol</code>; <code>M(CO₂) = 12 + 2 × 16 = 44 g/mol</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Khóa chính xác khối lượng hai sản phẩm cháy <code>m(H₂O) = 7.2 g</code> và <code>m(CO₂) = 13.2 g</code> cho chất đốt chỉ gồm <code>C, H</code>.</p>

            <p><b>Bước 2 (Áp dụng Định luật Bảo toàn Nguyên tố C, H cho phản ứng cháy hoàn toàn):</b> Xét sơ đồ phản ứng đốt cháy hoàn toàn hiđrocacbon <code>X</code> trong khí oxi dư:</p>
            <div class="math-block">C<sub>x</sub>H<sub>y</sub> + (x + ${H.frac('y', '4')}) O₂ ${H.rxn('t°')} x CO₂ + ${H.frac('y', '2')} H₂O</div>
            <ul>
              <li>Vì khí <code>O₂</code> nạp vào chỉ cung cấp nguyên tố oxi, nên 100% nguyên tử <code>C</code> trong <code>CO₂</code> và 100% nguyên tử <code>H</code> trong <code>H₂O</code> đều bắt nguồn từ mẫu <code>X</code> ban đầu.</li>
              <li>Trong <code>1</code> phân tử <code>CO₂</code> có <code>1</code> nguyên tử <code>C</code> ⇒ <code>n(C<sub>trong X</sub>) = 1 × n(CO₂)</code>.</li>
              <li>Trong <code>1</code> phân tử <code>H₂O</code> có <code>2</code> nguyên tử <code>H</code> ⇒ <code>n(H<sub>trong X</sub>) = 2 × n(H₂O)</code>.</li>
            </ul>
            <p>Do <code>X</code> chỉ chứa hai nguyên tố <code>C</code> và <code>H</code>, khối lượng mẫu <code>X</code> bằng tổng khối lượng hai nguyên tố đó:</p>
            <div class="math-block">m = m(C) + m(H) = 12 × n(CO₂) + 1 × [2 × n(H₂O)]</div>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức bảo toàn nguyên tố trực tiếp <code>m = 12 × n(CO₂) + 2 × n(H₂O)</code>.</p>

            <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước kèm đơn vị):</b> Tính số mol <code>H₂O</code> và số mol <code>CO₂</code> bị giữ lại ở hai bình:</p>
            <div class="math-block">n(H₂O) = ${H.frac('7.2 g', '18 g/mol')} = 0.40 mol &nbsp;&nbsp;;&nbsp;&nbsp; n(CO₂) = ${H.frac('13.2 g', '44 g/mol')} = 0.30 mol</div>
            <p>Suy ra số mol nguyên tử và khối lượng của từng nguyên tố <code>C</code>, <code>H</code> có trong mẫu <code>X</code>:</p>
            <div class="math-block">n(C) = 0.30 mol ⟹ m(C) = 0.30 mol × 12 g/mol = 3.60 g</div>
            <div class="math-block">n(H) = 2 × 0.40 mol = 0.80 mol ⟹ m(H) = 0.80 mol × 1 g/mol = 0.80 g</div>
            <p>Cộng hai thành phần nguyên tố để thu được khối lượng mẫu hiđrocacbon <code>X</code>:</p>
            <div class="math-block">m = 3.60 g + 0.80 g = 4.40 g = 4.4 g</div>
            <p>✅ <b>Chốt Bước 3:</b> Khối lượng mẫu hiđrocacbon <code>X</code> đã đem đốt cháy bằng chính xác <code>m = 4.4 g</code>.</p>

            <p><b>Bước 4 (Nhận diện phân tử thực tế, Thử lại bằng phương trình cháy &amp; Kết luận):</b></p>
            <ul>
              <li><b>Nhận diện chất thực tế:</b> Tỉ lệ nguyên tử <code>n(C) : n(H) = 0.30 : 0.80 = 3 : 8</code>. Với hiđrocacbon no, giá trị <code>y ≤ 2x + 2</code> mà ở đây <code>8 = 2 × 3 + 2</code> vừa chạm trần bão hòa ⇒ <code>X</code> chính là khí propan <code>C₃H₈</code> (<code>M(C₃H₈) = 3 × 12 + 8 × 1 = 44 g/mol</code>, lượng đốt <code>0.10 mol = 4.4 g</code>, cháy với <code>O₂</code> có <code>M(O₂) = 2 × 16 = 32 g/mol</code>)!</li>
              <li><b>Thử lại phương trình cháy:</b> <code>0.10 mol C₃H₈ (4.4 g) + 0.50 mol O₂ (16.0 g) ⟶ 0.30 mol CO₂ (13.2 g) + 0.40 mol H₂O (7.2 g)</code>; tổng hai vế <code>4.4 + 16.0 = 13.2 + 7.2 = 20.4 g</code> (khớp 100%).</li>
              <li><b>Kết luận:</b> Khối lượng mẫu hiđrocacbon <code>X</code> đã đốt là <code>4.4 g</code>.</li>
            </ul>
      `
        },
        {
          tab: 'Cách 2: Bảo toàn Oxi & Khối lượng',
          title: 'Truy vết lượng khí O₂ phản ứng qua Bảo toàn Nguyên tố Oxi rồi dùng Bảo toàn Khối lượng',
          bodyHtml: `
            <p><b>Bước 1 (Áp dụng Bảo toàn Nguyên tố Oxi để tìm lượng khí O₂ đã tham gia đốt cháy):</b> Vì hiđrocacbon <code>X</code> hoàn toàn không chứa oxi, toàn bộ nguyên tử oxi nằm trong <code>0.30 mol CO₂</code> và <code>0.40 mol H₂O</code> đều do khí <code>O₂</code> phản ứng cung cấp:</p>
            <div class="math-block">2 × n(O₂<sub>pư</sub>) = 2 × n(CO₂) + 1 × n(H₂O) = 2 × 0.30 + 0.40 = 1.00 mol ⟹ n(O₂<sub>pư</sub>) = 0.50 mol</div>
            <p><b>Bước 2 (Áp dụng Định luật Bảo toàn Khối lượng Lomonosov – Lavoisier):</b> Khối lượng khí <code>O₂</code> (<code>M(O₂) = 2 × 16 = 32 g/mol</code>) đã phản ứng là <code>m(O₂<sub>pư</sub>) = 0.50 mol × 32 g/mol = 16.0 g</code>. Từ phương trình cân bằng khối lượng <code>m(X) + m(O₂<sub>pư</sub>) = m(CO₂) + m(H₂O)</code>, rút ngay ra <code>m(X)</code>:</p>
            <div class="math-block">m(X) = m(CO₂) + m(H₂O) − m(O₂<sub>pư</sub>) = 13.2 g + 7.2 g − 16.0 g = 20.4 g − 16.0 g = 4.4 g</div>
            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Khi đã biết cả <code>m(CO₂)</code> và <code>m(H₂O)</code> của một hiđrocacbon như bài này, <b>Cách 1</b> cộng thẳng <code>m(C) + m(H)</code> là gọn nhất. Tuy nhiên, chuỗi liên hoàn <b>Bảo toàn Oxi + Bảo toàn Khối lượng</b> ở <b>Cách 2</b> là chìa khóa giải cứu cực mạnh trong các đề thi HSG khi đề bài <i>chỉ cho độ tăng khối lượng của MỘT bình</i> kèm theo thể tích khí <code>O₂</code> đã đốt (hoặc khi đốt hỗn hợp các hợp chất hữu cơ chứa oxi biết trước lượng <code>O₂</code>)!</p>
      `
        }
      ],
      finalAnswerHtml: 'Khối lượng mẫu hiđrocacbon <code>X</code> đã đem đốt cháy là <code>4.4 g</code> (<code>0.10 mol C₃H₈</code>).',
      answerCalcHtml: `<code>n(H₂O) = 7.2 ÷ 18 = 0.40 mol ⟹ m(H) = 2 × 0.40 × 1 = 0.80 g; n(CO₂) = 13.2 ÷ 44 = 0.30 mol ⟹ m(C) = 0.30 × 12 = 3.60 g ⟹ m(X) = 3.60 + 0.80 = 4.4 g</code>.`,
      answerVerifyHtml: `Đối chiếu Bảo toàn Khối lượng: <code>n(O₂) = 0.30 + 0.40 ÷ 2 = 0.50 mol</code> (<code>16.0 g</code>); tổng chất trước cháy <code>4.4 g X + 16.0 g O₂ = 20.4 g</code> bằng khít tổng sản phẩm cháy <code>7.2 g H₂O + 13.2 g CO₂ = 20.4 g</code> (khớp 100%).`,
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên nhân hệ số 2 khi tính số mol nguyên tử H từ số mol H₂O):</b> Lấy nhầm <code>n(H) = n(H₂O) = 0.40 mol</code> nên tính <code>m(H) = 0.40 g</code> rồi cộng <code>3.60 + 0.40</code> (dẫn tới đáp số sai <code>4.0 g</code>).</li><li><b>Bẫy 2 (Ghép ngược chức năng hóa học của hai bình hấp thụ):</b> Gán nhầm bình (1) <code>7.2 g</code> là <code>CO₂</code> và bình (2) <code>13.2 g</code> là <code>H₂O</code> (dẫn tới đáp số sai <code>3.43 g</code>). Trong thực hành, nếu đặt bình dung dịch <code>KOH</code> lên trước bình <code>H₂SO₄</code> đặc thì dung dịch <code>KOH</code> sẽ giữ lại <i>cả</i> <code>CO₂</code> lẫn hơi <code>H₂O</code> làm hỏng hoàn toàn phép đo!</li><li><b>Bẫy 3 (Cộng trực tiếp khối lượng hai bình 7.2 + 13.2 = 20.4 g làm khối lượng chất X):</b> Quên mất trong <code>20.4 g</code> sản phẩm cháy có tới <code>16.0 g</code> là khối lượng của khí <code>O₂</code> từ ngoài đưa vào (dẫn tới đáp số sai <code>20.4 g</code>).</li></ul>`,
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Tại sao biết chính xác khối lượng <code>CO₂ (17.6 g)</code> và <code>H₂O (7.2 g)</code> vẫn chưa đủ để kết luận ngay công thức phân tử của hiđrocacbon <code>Y</code>? Bởi vì phép đốt cháy chỉ tiết lộ <b>tỉ lệ số nguyên tử <code>C : H</code></b> (tức <i>công thức thực nghiệm</i>): bạn đem đốt <code>0.20 mol</code> etilen <code>C₂H₄</code>, hay <code>0.10 mol</code> buten <code>C₄H₈</code>, hay <code>0.05 mol</code> octen <code>C₈H₁₆</code> thì đều thu được y hệt <code>17.6 g CO₂</code> và <code>7.2 g H₂O</code>! Đó là lý do đề bài cung cấp chìa khóa thứ hai — <b>tỉ khối hơi của <code>Y</code> đối với khí metan <code>CH₄</code> bằng <code>3.5</code></b> — nhằm chốt hạ phân tử khối thực <code>M(Y)</code> để khóa duy nhất hệ số bội nguyên <code>n</code>.</p>
        <ol>
          <li><b>Mở khóa 1 (Lập tỉ lệ nguyên tối giản C : H để tìm công thức thực nghiệm):</b> Từ <code>n(CO₂) = 0.40 mol</code> và <code>n(H₂O) = 0.40 mol</code>, suy ra <code>n(C) = 0.40 mol</code> và <code>n(H) = 0.80 mol</code> ⇒ tỉ lệ <code>C : H = 1 : 2</code>, công thức phân tử có dạng <code>(CH₂)<sub>n</sub></code>.</li>
          <li><b>Mở khóa 2 (Giải mã phân tử khối thực từ tỉ khối so với CH₄):</b> Phân tử khối của metan <code>M(CH₄) = 16 g/mol</code>, nhân với tỉ khối <code>3.5</code> được <code>M(Y) = 56 g/mol</code>, từ đó giải <code>14n = 56 ⟹ n = 4</code> (<code>C₄H₈</code>).</li>
          <li><b>Mở khóa 3 (Đọc chuẩn câu hỏi cuối để cộng tổng số nguyên tử):</b> Đề hỏi <i>tổng số nguyên tử (gồm cả C và H)</i> trong một phân tử <code>Y</code>, nên phải lấy <code>4 + 8 = 12</code> nguyên tử!</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện đốt cháy – tỉ khối &amp; Khối lượng mol các chất chuẩn):</b></p>
          <ul>
            <li>Chất đem phân tích: hiđrocacbon <code>Y</code> (thể khí ở điều kiện thường), đặt công thức phân tử tổng quát là <code>C<sub>x</sub>H<sub>y</sub></code> (với <code>x, y ∈ ℕ*</code>).</li>
            <li>Sản phẩm đốt cháy hoàn toàn: khối lượng khí cacbon đioxit <code>m(CO₂) = 17.6 g</code>; khối lượng hơi nước <code>m(H₂O) = 7.2 g</code>.</li>
            <li>Tỉ khối hơi đối với khí metan (<code>CH₄</code>) ở cùng <code>(T, P)</code>: <code>d<sub>Y/CH₄</sub> = 3.5</code>.</li>
            <li>Khối lượng mol chuẩn từ nguyên tử khối (<code>H = 1, C = 12, O = 16</code>): <code>M(CO₂) = 12 + 2 × 16 = 44 g/mol</code>; <code>M(H₂O) = 2 × 1 + 16 = 18 g/mol</code>; khí chuẩn metan <code>M(CH₄) = 12 + 4 × 1 = 16 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Xác lập mô hình tìm công thức phân tử <code>C<sub>x</sub>H<sub>y</sub></code> với mục tiêu cuối cùng là tổng số nguyên tử <code>x + y</code>.</p>

          <p><b>Bước 2 (Áp dụng Bảo toàn Nguyên tố C, H &amp; Định luật tỉ khối Avogadro):</b> Khi đốt cháy hoàn toàn một lượng mẫu xác định của <code>C<sub>x</sub>H<sub>y</sub></code>, tỉ lệ chỉ số nguyên tử <code>x : y</code> trong một phân tử bằng đúng tỉ lệ số mol nguyên tử <code>n(C) : n(H)</code> trong toàn bộ sản phẩm cháy:</p>
          <div class="math-block">n(C) = n(CO₂) = ${H.frac('m(CO₂)', '44')} &nbsp;;&nbsp; n(H) = 2 × n(H₂O) = 2 × ${H.frac('m(H₂O)', '18')} &nbsp;⟹&nbsp; x : y = n(C) : n(H)</div>
          <p>Đồng thời, từ công thức tỉ khối chất khí đo ở cùng nhiệt độ và áp suất, phân tử khối thực của <code>Y</code> được xác định bởi:</p>
          <div class="math-block">M(Y) = d<sub>Y/CH₄</sub> × M(CH₄) = 12x + 1y</div>
          <p>✅ <b>Chốt Bước 2:</b> Kết hợp hai phương trình độc lập gồm tỉ lệ nguyên tử <code>x : y</code> và tổng khối lượng mol phân tử <code>12x + y = M(Y)</code>.</p>

          <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước &amp; Tìm tổng số nguyên tử):</b> Tính số mol nguyên tử <code>C</code> và số mol nguyên tử <code>H</code> thu được từ sản phẩm cháy:</p>
          <div class="math-block">n(C) = ${H.frac('17.6 g', '44 g/mol')} = 0.40 mol &nbsp;&nbsp;;&nbsp;&nbsp; n(H) = 2 × ${H.frac('7.2 g', '18 g/mol')} = 2 × 0.40 mol = 0.80 mol</div>
          <p>Rút gọn tỉ lệ nguyên tối giản <code>x : y = 0.40 : 0.80 = 1 : 2</code> ⇒ công thức thực nghiệm của <code>Y</code> là <code>CH₂</code>, và công thức phân tử có dạng <code>(CH₂)<sub>n</sub> = C<sub>n</sub>H<sub>2n</sub></code> (<code>n ∈ ℕ*</code>, khối lượng mol mỗi mắt xích <code>CH₂</code> là <code>12 + 2 = 14 g/mol</code>). Tính <code>M(Y)</code> từ tỉ khối để tìm <code>n</code>:</p>
          <div class="math-block">M(Y) = 3.5 × 16 g/mol = 56 g/mol ⟹ 14n = 56 ⟹ n = ${H.frac('56', '14')} = 4</div>
          <p>Suy ra công thức phân tử chính xác của <code>Y</code> là <code>C₄H₈</code> (<code>x = 4</code>, <code>y = 8</code>). Tổng số nguyên tử trong <code>1</code> phân tử <code>Y</code> là:</p>
          <div class="math-block">N<sub>nguyên tử</sub> = x + y = 4 + 8 = 12 &nbsp;(nguyên tử)</div>
          <p>✅ <b>Chốt Bước 3:</b> Phân tử <code>Y</code> có công thức <code>C₄H₈</code>, chứa tổng cộng <code>12</code> nguyên tử trong một phân tử.</p>

          <p><b>Bước 4 (Kiểm tra trạng thái vật lí, Thử lại vào dữ kiện gốc &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra điều kiện thể khí ở nhiệt độ thường:</b> Các hiđrocacbon có số nguyên tử cacbon từ <code>C₁</code> đến <code>C₄</code> đều ở thể khí ở điều kiện thường — công thức <code>C₄H₈</code> (buten hoặc xiclobutan) khớp hoàn hảo với mô tả thực nghiệm của đề!</li>
            <li><b>Thử lại trên phương trình cháy cân bằng:</b> <code>C₄H₈(k) + 6O₂(k) ${H.rxn('t°')} 4CO₂(k) + 4H₂O(h)</code>; khối lượng mẫu đã đốt là <code>0.40 × 12 + 0.80 × 1 = 5.6 g</code>, ứng với <code>5.6 ÷ (4 × 12 + 8 × 1) = 0.10 mol C₄H₈</code>, sinh <code>0.40 mol CO₂ (17.6 g)</code> và <code>0.40 mol H₂O (7.2 g)</code>, tỉ khối <code>56 ÷ 16 = 3.5</code> (khớp 100%).</li>
            <li><b>Kết luận:</b> Tổng số nguyên tử trong một phân tử hiđrocacbon <code>Y</code> là <code>12</code> nguyên tử.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Tính trực tiếp số mol mẫu hiđrocacbon Y đã đem đốt không qua công thức thực nghiệm):</b> Vì <code>Y</code> chỉ gồm <code>C</code> và <code>H</code>, khối lượng mẫu <code>Y</code> đã đem đốt bằng <code>m(Y) = m(C) + m(H) = 0.40 × 12 + 0.80 × 1 = 4.80 + 0.80 = 5.60 g</code>. Mặt khác phân tử khối <code>M(Y) = 3.5 × 16 = 56 g/mol</code>, nên số mol phân tử <code>Y</code> đã đốt là:</p>
          <div class="math-block">n(Y) = ${H.frac('m(Y)', 'M(Y)')} = ${H.frac('5.60 g', '56 g/mol')} = 0.10 mol</div>
          <p><b>Bước 2 (Chia trực tiếp số mol nguyên tố cho số mol phân tử để ra ngay chỉ số x, y):</b> Cứ <code>0.10 mol</code> phân tử <code>C<sub>x</sub>H<sub>y</sub></code> chứa <code>0.40 mol C</code> và <code>0.80 mol H</code>, vậy <code>1 mol</code> phân tử chứa:</p>
          <div class="math-block">x = ${H.frac('n(C)', 'n(Y)')} = ${H.frac('0.40', '0.10')} = 4 &nbsp;&nbsp;;&nbsp;&nbsp; y = ${H.frac('n(H)', 'n(Y)')} = ${H.frac('0.80', '0.10')} = 8 &nbsp;&nbsp;⟹&nbsp;&nbsp; x + y = 4 + 8 = 12 &nbsp;(nguyên tử)</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 (Lập công thức thực nghiệm <code>(CH₂)<sub>n</sub></code>) rất hữu ích khi đề chưa cho ngay <code>M(Y)</code> mà bắt biện luận hóa trị. Ngược lại, khi đề đã cho sẵn tỉ khối để biết <code>M(Y)</code>, <b>Cách 2 (Tìm thẳng <code>n(Y)</code> rồi chia <code>n<sub>nguyên tố</sub> ÷ n<sub>chất</sub></code>)</b> bỏ qua hoàn toàn bước rút gọn phân số tối giản — cực kỳ tốc độ đối với các hợp chất lớn 4 nguyên tố <code>C<sub>x</sub>H<sub>y</sub>O<sub>z</sub>N<sub>t</sub></code> trong đề thi Olympic Hóa học!</p>
      `,
        finalAnswerHtml: 'Một phân tử hiđrocacbon <code>Y</code> (<code>C₄H₈</code>) chứa tổng cộng <code>12</code> nguyên tử.',
        answerCalcHtml: `<code>n(C) = 17.6 ÷ 44 = 0.40 mol; n(H) = 2 × (7.2 ÷ 18) = 0.80 mol; M(Y) = 3.5 × 16 = 56 g/mol ⟹ C₄H₈ ⟹ N = 4 + 8 = 12</code> nguyên tử.`,
        answerVerifyHtml: `Kiểm chứng hai chiều trên <code>0.10 mol C₄H₈</code> (<code>5.6 g</code>): phân tử khối <code>12 × 4 + 8 = 56 = 3.5 × 16</code>; đốt cháy sinh <code>0.40 mol CO₂ = 17.6 g</code> và <code>0.40 mol H₂O = 7.2 g</code>; tổng nguyên tử mỗi phân tử <code>4 + 8 = 12</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy đọc đề &amp; công thức thực nghiệm ở Bài 2</div><ul><li><b>Bẫy 1 (Nhập nhầm giá trị hệ số bội n = 4 hoặc chỉ đếm nguyên tử cacbon):</b> Giải đúng <code>n = 4</code> (<code>C₄H₈</code>) nhưng vội điền luôn số <code>4</code> vào ô trả lời thay vì cộng tổng số nguyên tử <code>C + H = 4 + 8 = 12</code> (dẫn tới đáp số sai <code>4</code>).</li><li><b>Bẫy 2 (Dừng sớm ở công thức thực nghiệm CH₂ mà không dùng tỉ khối):</b> Nhìn thấy tỉ lệ <code>1 : 2</code> liền kết luận công thức là <code>CH₂</code> (nhóm metylen không tồn tại bền!) rồi cộng <code>1 + 2</code> (dẫn tới đáp số sai <code>3</code>).</li><li><b>Bẫy 3 (Tính sai phân tử khối khí chuẩn metan CH₄ hoặc quên nhân 2 ở n(H)):</b> Nhầm <code>CH₄</code> với không khí (<code>M = 29</code>) hoặc <code>H₂</code> (<code>M = 2</code>), hoặc quên nhân đôi <code>n(H₂O)</code> ra tỉ lệ <code>C : H = 1 : 1</code> khiến <code>13n = 56</code> không có nghiệm nguyên!</li></ul>`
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi đứng trước hỗn hợp hai khí nhiên liệu <code>CH₄</code> và <code>C₃H₈</code>, thói quen phổ thông là đặt ngay hai ẩn <code>x, y</code> rồi giải hệ hai phương trình. Cách đó đúng, nhưng nếu hỗn hợp khí thiên nhiên thực tế gồm <i>4–5 ankan</i> (<code>CH₄, C₂H₆, C₃H₈, C₄H₁₀</code>) thì hệ 2 phương trình 4 ẩn sẽ tắc tị ngay! Tư duy Olympiad nhìn xuyên qua từng chất riêng lẻ để nắm lấy <b>đặc trưng cấu trúc chung của cả dãy đồng đẳng ankan <code>C<sub>n</sub>H<sub>2n+2</sub></code></b>: trong mọi phân tử ankan, số nguyên tử <code>H</code> luôn vượt quá hai lần số nguyên tử <code>C</code> đúng <code>2</code> đơn vị (<code>+2</code> ở hai đầu mạch!). Do đó khi cháy thành <code>n CO₂</code> và <code>(n + 1) H₂O</code>, hiệu số <code>n(H₂O) − n(CO₂)</code> luôn bằng đúng <code>1</code> lần số mol ankan đem đốt, bất chấp chỉ số <code>n</code> lớn hay nhỏ!</p>
        <ol>
          <li><b>Mở khóa 1 (Đổi khối lượng CO₂ sang số mol):</b> Từ <code>22.0 g CO₂</code> (<code>M = 44 g/mol</code>) tìm ngay tổng lượng <code>CO₂</code> sinh ra là <code>0.50 mol</code>.</li>
          <li><b>Mở khóa 2 (Áp dụng hằng đẳng thức đốt cháy dãy ankan tìm nhanh n(H₂O)):</b> Vì cả <code>CH₄</code> và <code>C₃H₈</code> đều có dạng <code>C<sub>n</sub>H<sub>2n+2</sub></code>, ta có <code>n(H₂O) − n(CO₂) = n(G)</code>, suy ra ngay <code>n(H₂O) = 0.50 + 0.30 = 0.80 mol</code> không cần giải hệ!</li>
          <li><b>Mở khóa 3 (Khép kín bằng Bảo toàn Nguyên tố Oxi):</b> Toàn bộ oxi trong <code>CO₂</code> và <code>H₂O</code> đến từ khí <code>O₂</code> đem đốt, suy ra <code>n(O₂) = n(CO₂) + 0.5 × n(H₂O)</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện hỗn hợp nhiên liệu G &amp; Nhận diện dãy đồng đẳng):</b></p>
          <ul>
            <li>Hỗn hợp khí <code>G</code> có tổng số mol <code>n(G) = 0.30 mol</code>, gồm hai hiđrocacbon no mạch hở (ankan): metan <code>CH₄</code> (ứng với <code>n = 1</code>) và propan <code>C₃H₈</code> (ứng với <code>n = 3</code>), đều tuân theo công thức chung <code>C<sub>n</sub>H<sub>2n+2</sub></code>.</li>
            <li>Sản phẩm đốt cháy hoàn toàn bằng lượng khí <code>O₂</code> vừa đủ: thu được <code>m(CO₂) = 22.0 g</code> và hơi nước <code>H₂O</code>.</li>
            <li>Khối lượng mol chuẩn (<code>H = 1, C = 12, O = 16</code>): <code>M(CO₂) = 12 + 2 × 16 = 44 g/mol</code>, <code>M(H₂O) = 2 × 1 + 16 = 18 g/mol</code>, <code>M(O₂) = 2 × 16 = 32 g/mol</code>.</li>
            <li>Đại lượng cần tìm: số mol khí <code>O₂</code> vừa đủ đã tham gia phản ứng đốt cháy (đơn vị: <code>mol</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Nhận diện cả hai chất trong <code>0.30 mol G</code> đều thuộc dãy ankan <code>C<sub>n</sub>H<sub>2n+2</sub></code> (không chứa nguyên tố oxi).</p>

          <p><b>Bước 2 (Chứng minh đẳng thức chênh lệch mol sản phẩm cháy ankan &amp; Bảo toàn nguyên tố Oxi):</b> Xét phương trình đốt cháy hoàn toàn <code>1 mol</code> một ankan bất kỳ <code>C<sub>n</sub>H<sub>2n+2</sub></code>:</p>
          <div class="math-block">C<sub>n</sub>H<sub>2n+2</sub> + ${H.frac('3n + 1', '2')} O₂ ${H.rxn('t°')} n CO₂ + (n + 1) H₂O</div>
          <ul>
            <li>Cứ đốt cháy <code>1 mol</code> <code>C<sub>n</sub>H<sub>2n+2</sub></code> bất kỳ luôn sinh ra <code>n</code> mol <code>CO₂</code> và <code>(n + 1)</code> mol <code>H₂O</code>; hiệu số <code>(n + 1) − n = 1</code> không hề phụ thuộc vào <code>n</code>! Cộng trên toàn bộ các ankan trong hỗn hợp <code>G</code>, ta luôn có bất biến: <code>n(H₂O) − n(CO₂) = n(G)</code>.</li>
            <li>Vì các hiđrocacbon trong <code>G</code> không chứa oxi, áp dụng <b>Định luật Bảo toàn Nguyên tố Oxi</b> cho toàn bộ quá trình cháy vừa đủ:</li>
          </ul>
          <div class="math-block">n(H₂O) = n(CO₂) + n(G) &nbsp;&nbsp;;&nbsp;&nbsp; 2 × n(O₂) = 2 × n(CO₂) + 1 × n(H₂O) ⟹ n(O₂) = n(CO₂) + ${H.frac('n(H₂O)', '2')}</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập cặp công thức tốc chiến <code>n(H₂O) = n(CO₂) + n(G)</code> và <code>n(O₂) = n(CO₂) + n(H₂O) ÷ 2</code>.</p>

          <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước kèm đơn vị):</b> Tính số mol khí <code>CO₂</code> sinh ra từ <code>22.0 g</code> sản phẩm:</p>
          <div class="math-block">n(CO₂) = ${H.frac('22.0 g', '44 g/mol')} = 0.50 mol</div>
          <p>Suy ra tổng số mol hơi nước <code>H₂O</code> sinh ra từ <code>0.30 mol</code> hỗn hợp ankan <code>G</code>:</p>
          <div class="math-block">n(H₂O) = 0.50 mol + 0.30 mol = 0.80 mol</div>
          <p>Thay <code>n(CO₂) = 0.50 mol</code> và <code>n(H₂O) = 0.80 mol</code> vào phương trình Bảo toàn Nguyên tố Oxi để tính số mol <code>O₂</code> phản ứng:</p>
          <div class="math-block">n(O₂) = 0.50 mol + ${H.frac('0.80 mol', '2')} = 0.50 mol + 0.40 mol = 0.90 mol = 0.9 mol</div>
          <p>✅ <b>Chốt Bước 3:</b> Lượng khí oxi vừa đủ để đốt cháy hoàn toàn hỗn hợp <code>G</code> là <code>n(O₂) = 0.9 mol</code> (<code>0.90 mol</code>).</p>

          <p><b>Bước 4 (Kiểm tra chỉ số cacbon trung bình, Bảo toàn Khối lượng &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra tính tồn tại thực của hỗn hợp G:</b> Số nguyên tử cacbon trung bình <code>n̄ = n(CO₂) ÷ n(G) = 0.50 ÷ 0.30 = 5/3 ≈ 1.67</code> nằm chặt giữa <code>1</code> (<code>CH₄</code>) và <code>3</code> (<code>C₃H₈</code>), đảm bảo số mol mỗi khí đều dương!</li>
            <li><b>Kiểm tra Bảo toàn Khối lượng toàn phản ứng:</b> <code>m(G) = m(C) + m(H) = 0.50 × 12 + (2 × 0.80) × 1 = 6.0 + 1.6 = 7.6 g</code>; cộng <code>m(O₂) = 0.90 × 32 = 28.8 g</code> được vế trái <code>36.4 g</code>. Vế phải <code>m(CO₂) + m(H₂O) = 22.0 + 0.80 × 18 = 22.0 + 14.4 = 36.4 g</code> (khớp 100%!).</li>
            <li><b>Kết luận:</b> Số mol khí <code>O₂</code> đã tham gia phản ứng là <code>0.9 mol</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập hệ phương trình đại số giải riêng số mol CH₄ và C₃H₈):</b> Gọi <code>x = n(CH₄)</code> và <code>y = n(C₃H₈)</code> (đơn vị: <code>mol</code>; <code>x, y &gt; 0</code>). Theo tổng số mol hỗn hợp khí <code>G</code> và bảo toàn nguyên tố cacbon tạo <code>0.50 mol CO₂</code>, ta có hệ phương trình:</p>
          <div class="math-block">x + y = 0.30 &nbsp;(1) &nbsp;&nbsp;&nbsp;và&nbsp;&nbsp;&nbsp; 1x + 3y = 0.50 &nbsp;(2)</div>
          <p><b>Bước 2 (Giải tìm x, y và cộng lượng O₂ theo hai phương trình đốt cháy riêng lẻ):</b> Lấy <code>(2) − (1)</code> được <code>2y = 0.20 ⟹ y = 0.10 mol C₃H₈</code> và <code>x = 0.30 − 0.10 = 0.20 mol CH₄</code>. Viết hai phương trình cháy hoàn toàn: <code>CH₄ + 2O₂ ${H.rxn('t°')} CO₂ + 2H₂O</code> và <code>C₃H₈ + 5O₂ ${H.rxn('t°')} 3CO₂ + 4H₂O</code>:</p>
          <div class="math-block">n(O₂) = 2x + 5y = 2 × 0.20 + 5 × 0.10 = 0.40 + 0.50 = 0.90 mol</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Với hỗn hợp chỉ gồm 2 khí cụ thể, <b>Cách 2</b> rất tường minh và cho biết thêm thành phần phần trăm thể tích từng khí (<code>66.67% CH₄</code> và <code>33.33% C₃H₈</code>). Nhưng khi bước vào các đề thi Olympic ANCQ / Chuyên Hóa, đề thường cho hỗn hợp khí thiên nhiên gồm <b>cả 4 chất</b> <code>CH₄, C₂H₆, C₃H₈, C₄H₁₀</code> vẫn với đúng hai con số <code>0.30 mol G</code> và <code>22.0 g CO₂</code> — lúc đó hệ phương trình ở Cách 2 bất lực vì có 4 ẩn, trong khi <b>Cách 1</b> vẫn cho đáp số <code>0.90 mol O₂</code> chỉ trong 3 dòng!</p>
      `,
        finalAnswerHtml: 'Số mol khí <code>O₂</code> đã phản ứng vừa đủ là <code>0.9 mol</code> (<code>0.90 mol</code>).',
        answerCalcHtml: `<code>n(CO₂) = 22.0 ÷ 44 = 0.50 mol; n(H₂O) = n(CO₂) + n(ankan) = 0.50 + 0.30 = 0.80 mol ⟹ n(O₂) = 0.50 + 0.80 ÷ 2 = 0.90 mol</code>.`,
        answerVerifyHtml: `Giải riêng thành phần hỗn hợp được <code>0.20 mol CH₄</code> và <code>0.10 mol C₃H₈</code>: tổng <code>CO₂ = 0.20 + 3(0.10) = 0.50 mol (22.0 g)</code>; tổng <code>O₂ = 2(0.20) + 5(0.10) = 0.90 mol</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy dấu đẳng thức ankan &amp; bảo toàn oxi ở Bài 3</div><ul><li><b>Bẫy 1 (Đảo ngược chiều hiệu số thành n(CO₂) − n(H₂O) = n(ankan)):</b> Với ankan no mạch hở <code>C<sub>n</sub>H<sub>2n+2</sub></code>, lượng <code>H₂O</code> luôn <b>lớn hơn</b> lượng <code>CO₂</code>; nếu trừ ngược <code>n(H₂O) = 0.50 − 0.30 = 0.20 mol</code> sẽ tính thiếu trầm trọng lượng oxi (dẫn tới đáp số sai <code>0.60 mol</code>).</li><li><b>Bẫy 2 (Quên chia 2 khi đổi từ số mol nguyên tử O sang số mol phân tử khí O₂):</b> Tính đúng tổng số mol nguyên tử <code>O</code> trong sản phẩm là <code>2 × 0.50 + 0.80 = 1.80 mol</code> rồi điền luôn làm số mol khí <code>O₂</code> (dẫn tới đáp số sai gấp đôi: <code>1.8 mol</code>).</li></ul>`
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán tổng hợp toàn diện nhất của chuyên đề Phân tích Hữu cơ cấp THCS: hợp chất tạo hương trái cây <code>Z</code> chứa cả ba nguyên tố <code>(C, H, O)</code>! Khác hẳn với hiđrocacbon ở Bài 1–3, nguyên tố oxi nằm trong sản phẩm cháy <code>CO₂</code> và <code>H₂O</code> bây giờ đến từ <b>hai nguồn trộn lẫn vào nhau</b> (nguồn khí <code>O₂</code> bơm từ ngoài vào <i>cộng với</i> nguyên tử <code>O</code> ẩn sẵn bên trong phân tử <code>Z</code>). Vì vậy bạn tuyệt đối không thể tính trực tiếp lượng oxi của <code>Z</code> từ <code>CO₂</code> và <code>H₂O</code>, mà bắt buộc phải dùng phép <b>kiểm toán trừ ngược khối lượng</b>: lấy khối lượng mẫu <code>Z (4.40 g)</code> trừ đi phần <code>m(C) + m(H)</code>! Và khi đã tìm ra công thức của <code>Z</code>, hãy hết sức tỉnh táo ở bước cân bằng hệ số <code>b</code> của khí <code>O₂</code> vì bản thân <code>Z</code> ở vế trái cũng đã tự góp sẵn nguyên tử oxi rồi!</p>
        <ol>
          <li><b>Mở khóa 1 (Kiểm toán khối lượng C, H và bóc tách nguyên tố O ẩn trong 4.40 g Z):</b> Tính <code>m(C) = 2.40 g (0.20 mol)</code> từ <code>CO₂</code> và <code>m(H) = 0.40 g (0.40 mol)</code> từ <code>H₂O</code>; phần hụt so với <code>4.40 g</code> chính là <code>m(O<sub>trong Z</sub>) = 1.60 g (0.10 mol)</code>.</li>
          <li><b>Mở khóa 2 (Xác định công thức phân tử của Z nhờ phân tử khối M = 88 g/mol):</b> Tỉ lệ <code>C : H : O = 2 : 4 : 1</code> kết hợp <code>M = 88 g/mol</code> khóa chặt công thức phân tử là <code>C₄H₈O₂</code> (este hương trái cây như etyl axetat).</li>
          <li><b>Mở khóa 3 (Cân bằng hệ số nguyên tối giản có trừ oxi nội phân tử):</b> Đếm tổng <code>O</code> ở vế phải (<code>12</code> nguyên tử), trừ đi <code>2</code> nguyên tử <code>O</code> có sẵn trong <code>1 C₄H₈O₂</code> còn <code>10</code> nguyên tử <code>O</code> ứng với <code>b = 5 O₂</code>, kiểm tra tính tối giản rồi cộng <code>a + b + c + d</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện phân tích đốt cháy hợp chất C, H, O &amp; Khối lượng mol):</b></p>
          <ul>
            <li>Khối lượng mẫu hợp chất hữu cơ <code>Z</code> (chứa <code>C, H, O</code>) đem đốt: <code>m(Z) = 4.40 g</code>; phân tử khối thực từ tỉ khối hơi: <code>M(Z) = 88 g/mol</code>.</li>
            <li>Sản phẩm cháy thu được trọn vẹn: <code>m(CO₂) = 8.80 g</code> (<code>M(CO₂) = 12 + 2 × 16 = 44 g/mol</code>) và <code>m(H₂O) = 3.60 g</code> (<code>M(H₂O) = 2 × 1 + 16 = 18 g/mol</code>).</li>
            <li>Phương trình đốt cháy cần cân bằng với các hệ số nguyên dương tối giản (<code>ƯCLN(a, b, c, d) = 1</code>): <code>a Z + b O₂</code> ${H.rxn('t°')} <code>c CO₂ + d H₂O</code>.</li>
            <li>Đại lượng cần tìm: tổng bốn hệ số cân bằng <code>S = a + b + c + d</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đặt công thức phân tử của <code>Z</code> là <code>C<sub>x</sub>H<sub>y</sub>O<sub>z</sub></code> (<code>x, y, z ∈ ℕ*</code>) với <code>M(Z) = 12x + y + 16z = 88 g/mol</code>.</p>

          <p><b>Bước 2 (Áp dụng Bảo toàn Nguyên tố C, H &amp; Phép trừ kiểm toán nguyên tố O nội phân tử):</b> Toàn bộ <code>C</code> trong <code>CO₂</code> và <code>H</code> trong <code>H₂O</code> đến 100% từ <code>4.40 g</code> hợp chất <code>Z</code>, trong khi khối lượng mẫu <code>Z</code> bằng tổng khối lượng ba nguyên tố cấu thành nó:</p>
          <div class="math-block">n(C) = n(CO₂) = ${H.frac('m(CO₂)', '44')} &nbsp;;&nbsp; n(H) = 2 × n(H₂O) = 2 × ${H.frac('m(H₂O)', '18')}</div>
          <div class="math-block">m(O<sub>trong Z</sub>) = m(Z) − [12 × n(C) + 1 × n(H)] ⟹ n(O<sub>trong Z</sub>) = ${H.frac('m(O<sub>trong Z</sub>)', '16')}</div>
          <p>Khi cân bằng phương trình cháy <code>a C<sub>x</sub>H<sub>y</sub>O<sub>z</sub> + b O₂ ⟶ c CO₂ + d H₂O</code>, bảo toàn số nguyên tử từng nguyên tố đòi hỏi: <code>c = a·x</code>, <code>2d = a·y</code>, và đặc biệt đối với oxi ở hai vế: <code>a·z + 2b = 2c + d</code>.</p>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập quy trình tìm <code>(x, y, z)</code> và phương trình bảo toàn nguyên tử oxi hai vế <code>a·z + 2b = 2c + d</code>.</p>

          <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước &amp; Cân bằng hệ số tối giản):</b> Tính số mol và khối lượng của <code>C</code> và <code>H</code> trong <code>4.40 g Z</code>:</p>
          <div class="math-block">n(C) = ${H.frac('8.80 g', '44 g/mol')} = 0.20 mol ⟹ m(C) = 0.20 × 12 = 2.40 g</div>
          <div class="math-block">n(H) = 2 × ${H.frac('3.60 g', '18 g/mol')} = 2 × 0.20 = 0.40 mol ⟹ m(H) = 0.40 × 1 = 0.40 g</div>
          <p>Trừ khỏi <code>4.40 g Z</code> để tìm khối lượng và số mol nguyên tử <code>O</code> có sẵn trong mẫu <code>Z</code>:</p>
          <div class="math-block">m(O<sub>trong Z</sub>) = 4.40 − (2.40 + 0.40) = 4.40 − 2.80 = 1.60 g ⟹ n(O<sub>trong Z</sub>) = ${H.frac('1.60 g', '16 g/mol')} = 0.10 mol</div>
          <p>Lập tỉ lệ số mol nguyên tử <code>x : y : z = 0.20 : 0.40 : 0.10 = 2 : 4 : 1</code> ⇒ công thức thực nghiệm là <code>(C₂H₄O)<sub>n</sub></code>. Kết hợp phân tử khối <code>M(Z) = 88 g/mol</code>: <code>(2 × 12 + 4 × 1 + 16)n = 44n = 88 ⟹ n = 2</code> ⇒ công thức phân tử của <code>Z</code> là <code>C₄H₈O₂</code>. Chọn <code>a = 1</code> thì <code>c = 4</code> (<code>4 CO₂</code>), <code>d = 8 ÷ 2 = 4</code> (<code>4 H₂O</code>); bảo toàn nguyên tử oxi cho <code>1 × 2 + 2b = 2 × 4 + 4 = 12 ⟹ 2b = 10 ⟹ b = 5</code>:</p>
          <div class="math-block">1 C₄H₈O₂ + 5 O₂ ${H.rxn('t°')} 4 CO₂ + 4 H₂O ⟹ a + b + c + d = 1 + 5 + 4 + 4 = 14</div>
          <p>✅ <b>Chốt Bước 3:</b> Bộ hệ số nguyên dương tối giản là <code>(1, 5, 4, 4)</code>, cho tổng <code>a + b + c + d = 14</code>.</p>

          <p><b>Bước 4 (Thử lại cân bằng nguyên tử hai vế, Kiểm tra tính tối giản &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm đếm từng nguyên tố hai vế:</b> Cacbon: vế trái <code>1 × 4 = 4</code>, vế phải <code>4 × 1 = 4</code>; Hiđro: vế trái <code>1 × 8 = 8</code>, vế phải <code>4 × 2 = 8</code>; Oxi: vế trái <code>1 × 2 + 5 × 2 = 12</code>, vế phải <code>4 × 2 + 4 × 1 = 12</code> (cân bằng tuyệt đối!).</li>
            <li><b>Kiểm tra tính tối giản:</b> Vì <code>a = 1</code> nên ước chung lớn nhất <code>ƯCLN(1, 5, 4, 4) = 1</code>, bộ hệ số đã tối giản duy nhất.</li>
            <li><b>Kết luận:</b> Tổng các hệ số cân bằng tối giản của phương trình bằng <code>14</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Tìm trực tiếp số mol thực nghiệm của cả 4 chất tham gia &amp; sản phẩm bằng Bảo toàn Khối lượng):</b> Không cần tìm công thức phân tử của <code>Z</code> trước! Ta đã có <code>n(Z) = 4.40 ÷ 88 = 0.05 mol</code>, <code>n(CO₂) = 8.80 ÷ 44 = 0.20 mol</code> và <code>n(H₂O) = 3.60 ÷ 18 = 0.20 mol</code>. Áp dụng Định luật Bảo toàn Khối lượng <code>m(Z) + m(O₂) = m(CO₂) + m(H₂O)</code> (với <code>M(O₂) = 2 × 16 = 32 g/mol</code>) để tìm ngay số mol khí <code>O₂</code> đã phản ứng:</p>
          <div class="math-block">m(O₂) = 8.80 + 3.60 − 4.40 = 8.00 g ⟹ n(O₂) = ${H.frac('8.00 g', '32 g/mol')} = 0.25 mol</div>
          <p><b>Bước 2 (Rút gọn tỉ lệ số mol thực nghiệm thành thẳng bộ hệ số phương trình a : b : c : d):</b> Theo định luật tỉ lượng phản ứng, tỉ lệ các hệ số cân bằng bằng đúng tỉ lệ số mol thực tế đã phản ứng và sinh ra. Chia cả bốn số mol cho <code>0.05</code>:</p>
          <div class="math-block">a : b : c : d = n(Z) : n(O₂) : n(CO₂) : n(H₂O) = 0.05 : 0.25 : 0.20 : 0.20 = 1 : 5 : 4 : 4 ⟹ a + b + c + d = 14</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Tuyệt kỹ phòng thi Olympiad của Cách 2):</b> Hãy chiêm ngưỡng vẻ đẹp của <b>Cách 2</b>: trong khi rất nhiều học sinh giỏi làm theo Cách 1 tìm đúng <code>C₄H₈O₂</code> nhưng tới giây cuối lại nhẩm nhầm hệ số <code>O₂</code> thành <code>6</code> (do quên trừ <code>2</code> oxi trong <code>C₄H₈O₂</code>!), thì Cách 2 lấy trực tiếp khối lượng cân thực nghiệm <code>(8.80 + 3.60 − 4.40) ÷ 32 = 0.25 mol O₂</code> khóa cứng tỉ lệ <code>1 : 5 : 4 : 4</code> trong 10 giây và <b>miễn nhiễm 100% với lỗi cân bằng sót oxi nội phân tử</b>!</p>
      `,
        finalAnswerHtml: 'Tổng các hệ số nguyên dương tối giản của phương trình đốt cháy <code>C₄H₈O₂</code> là <code>14</code>.',
        answerCalcHtml: `<code>n(Z) = 4.40 ÷ 88 = 0.05 mol; m(O₂) = 8.80 + 3.60 − 4.40 = 8.00 g ⟹ n(O₂) = 0.25 mol; n(CO₂) = 0.20; n(H₂O) = 0.20 ⟹ 1 : 5 : 4 : 4 ⟹ tổng = 14</code>.`,
        answerVerifyHtml: `Phương trình <code>1 C₄H₈O₂ + 5 O₂ ⟶ 4 CO₂ + 4 H₂O</code> bảo toàn khối lượng mol hai vế: <code>88 + 5 × 32 = 88 + 160 = 248 g</code> và <code>4 × 44 + 4 × 18 = 176 + 72 = 248 g</code>; <code>ƯCLN(1, 5, 4, 4) = 1</code>; tổng hệ số <code>14</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy kinh điển của bài toán đốt cháy hợp chất chứa Oxi (Bài 4)</div><ul><li><b>Bẫy 1 (Quên trừ 2 nguyên tử O có sẵn trong C₄H₈O₂ khi cân bằng hệ số b của khí O₂):</b> Đếm vế phải có <code>4 × 2 + 4 × 1 = 12</code> nguyên tử <code>O</code> liền đặt thẳng <code>b = 12 ÷ 2 = 6 O₂</code> mà quên vế trái đã có sẵn <code>2 O</code> trong <code>C₄H₈O₂</code> (dẫn tới đáp số sai <code>1 + 6 + 4 + 4 = 15</code>).</li><li><b>Bẫy 2 (Bỏ sót hệ số a = 1 của chất Z khi cộng tổng các hệ số):</b> Thấy trước <code>C₄H₈O₂</code> không viết số <code>1</code> nên chỉ cộng các số nhìn thấy <code>5 + 4 + 4</code> (dẫn tới đáp số sai <code>13</code>).</li><li><b>Bẫy 3 (Cân bằng chưa rút gọn tối giản):</b> Nhân đôi cả phương trình lên <code>2 C₄H₈O₂ + 10 O₂ ⟶ 8 CO₂ + 8 H₂O</code> (dẫn tới đáp số sai gấp đôi: <code>28</code>).</li></ul>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 106: CHIẾT, CHƯNG CẤT, KẾT TINH & HỆ SỐ Rf SẮC KÝ GIẤY
       ====================================================================== */
    {
      id: 106,
      grade: 1,
      domain: 'lab',
      curriculumRank: 8,
      traditions: ['asia', 'uk_eu'],
      topic: 'Chuyên đề 08: Chiết, Chưng Cất, Kết Tinh & Hệ Số Rf Sắc Ký Giấy',
      shortTitle: 'Chiết, Chưng Cất, Kết Tinh & Hệ Số Rf Sắc Ký Giấy',
      title: 'Đo Hệ Số Lưu Giữ Rf Trong Sắc Ký Giấy Tách Sắc Tố Diệp Lục',
      exam: 'ANCQ Hoàng Gia Úc Junior & RSC Practical Chemistry',
      stars: 3,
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong kỹ thuật sắc ký giấy, quá trình tách sắc tố giống như một cuộc chạy đua dọc theo tờ giấy xenlulozơ từ lúc phát lệnh đến lúc dừng: dung môi (pha động) leo lên nhờ lực mao dẫn kéo theo vết <i>diệp lục a</i>, trong khi các sợi giấy ẩm (pha tĩnh) níu giữ vết sắc tố lại. Mọi học sinh lấy máy tính bấm thẳng <code>5.1 ÷ 9.5 ≈ 0.54</code> đều sập bẫy tọa độ của đề bài! Tại sao? Bởi vì tại thời điểm <code>t = 0</code>, vết giọt dịch chiết hoàn toàn không nằm ở mép dưới cùng của tờ giấy (nếu chạm mép dưới thì giọt mẫu sẽ ngập chìm và tan loãng hết vào cốc dung môi!), mà xuất phát từ <b>vạch bút chì kẻ cao hơn mép giấy <code>1.5 cm</code></b>. Mọi quãng đường thực sự di chuyển được trong định nghĩa hệ số lưu giữ <code>R<sub>f</sub></code> bắt buộc phải đo từ <b>vạch xuất phát bút chì</b>!</p>
        <ol>
          <li><b>Mở khóa 1 (Dịch chuyển gốc tọa độ từ mép dưới giấy lên vạch xuất phát bút chì):</b> Trừ đi độ cao gốc <code>y₀ = 1.5 cm</code> cho cả tọa độ vết sắc tố (<code>5.1 cm</code>) lẫn tọa độ tiền tuyến dung môi (<code>9.5 cm</code>).</li>
          <li><b>Mở khóa 2 (Tính quãng đường thực đi của chất tan và của tiền tuyến dung môi):</b> Tìm được <code>d<sub>chất</sub> = 5.1 − 1.5 = 3.6 cm</code> và <code>d<sub>dung môi</sub> = 9.5 − 1.5 = 8.0 cm</code>.</li>
          <li><b>Mở khóa 3 (Lập tỉ số không đơn vị Rf và kiểm tra điều kiện 0 ≤ Rf ≤ 1):</b> Chia <code>3.6 ÷ 8.0</code> ra số thập phân chính xác và kiểm chứng không có chất tan nào chạy vượt trước mặt dung môi.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy chiếu vạch xuất phát ★',
          title: 'Trừ tọa độ gốc vạch bút chì (1.5 cm) để tính đúng quãng đường di chuyển thực tế',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt hệ tọa độ đo trên bản sắc ký giấy &amp; Quy tắc thực hành chuẩn):</b></p>
            <ul>
              <li>Chọn trục tọa độ thẳng đứng hướng lên lấy <b>mép dưới cùng của tờ giấy sắc ký</b> làm mốc thước đo <code>0.0 cm</code>:</li>
              <li>Tọa độ vạch xuất phát kẻ bằng bút chì than (gốc xuất phát thực của cả mẫu và hành trình tách): <code>y₀ = 1.5 cm</code>.</li>
              <li>Tọa độ tâm vết màu xanh lục của <i>diệp lục a</i> sau khi dừng sắc ký: <code>y<sub>chất</sub> = 5.1 cm</code>.</li>
              <li>Tọa độ vạch tiền tuyến dung môi (<code>solvent front</code>) tại thời điểm nhấc giấy ra: <code>y<sub>dm</sub> = 9.5 cm</code>.</li>
              <li>Đại lượng cần tìm: hệ số lưu giữ <code>R<sub>f</sub></code> (<i>Retention factor</i>, đại lượng vô hướng không có đơn vị).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Phân biệt rõ ba mốc cao độ đo từ mép giấy (<code>y₀ = 1.5 cm</code>, <code>y<sub>chất</sub> = 5.1 cm</code>, <code>y<sub>dm</sub> = 9.5 cm</code>).</p>

            <p><b>Bước 2 (Áp dụng định nghĩa chuẩn IUPAC của hệ số lưu giữ R<sub>f</sub> &amp; Điều kiện biên vật lí):</b> Theo định nghĩa chuẩn trong Hóa Phân tích, hệ số lưu giữ <code>R<sub>f</sub></code> của một cấu tử là tỉ số giữa quãng đường dịch chuyển của tâm vết cấu tử đó (<code>d<sub>chất</sub></code>) và quãng đường dịch chuyển của tiền tuyến pha động (<code>d<sub>dung môi</sub></code>), trong đó <b>cả hai quãng đường đều tính từ vạch xuất phát chấm mẫu</b>:</p>
            <div class="math-block">d<sub>chất</sub> = y<sub>chất</sub> − y₀ &nbsp;&nbsp;;&nbsp;&nbsp; d<sub>dung môi</sub> = y<sub>dm</sub> − y₀ &nbsp;&nbsp;⟹&nbsp;&nbsp; R<sub>f</sub> = ${H.frac('d<sub>chất</sub>', 'd<sub>dung môi</sub>')} = ${H.frac('y<sub>chất</sub> − y₀', 'y<sub>dm</sub> − y₀')}</div>
            <ul>
              <li><b>Điều kiện vật lí:</b> Vì chất tan chỉ được kéo đi khi dung môi thấm tới vạch xuất phát và không thể vượt qua tiền tuyến dung môi nên luôn có <code>0 ≤ d<sub>chất</sub> ≤ d<sub>dung môi</sub></code>, suy ra <code>0 ≤ R<sub>f</sub> ≤ 1</code>.</li>
              <li>Lưu ý thực nghiệm: phải lấy giấy ra và đánh dấu bằng bút chì ngay <i>trước khi</i> dung môi chạm mép trên cùng của giấy (nếu dung môi chạm mép trên mà vẫn tiếp tục hút lên, <code>d<sub>dung môi</sub></code> thực tế không còn đo được nữa làm <code>R<sub>f</sub></code> bị sai lệch tăng giả tạo!).</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức hiệu tọa độ chuẩn xác <code>R<sub>f</sub> = (y<sub>chất</sub> − y₀) ÷ (y<sub>dm</sub> − y₀)</code>.</p>

            <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước &amp; Khử đơn vị độ dài):</b> Tính riêng quãng đường thực tế mà vết <i>diệp lục a</i> và tiền tuyến dung môi đã đi được kể từ vạch xuất phát bút chì:</p>
            <div class="math-block">d<sub>chất</sub> = 5.1 cm − 1.5 cm = 3.6 cm &nbsp;&nbsp;;&nbsp;&nbsp; d<sub>dung môi</sub> = 9.5 cm − 1.5 cm = 8.0 cm</div>
            <p>Thay hai quãng đường vào biểu thức tỉ số <code>R<sub>f</sub></code> (đơn vị <code>cm</code> ở tử và mẫu tự triệt tiêu hoàn toàn):</p>
            <div class="math-block">R<sub>f</sub> = ${H.frac('3.6 cm', '8.0 cm')} = ${H.frac('36', '80')} = ${H.frac('9', '20')} = 0.45</div>
            <p>✅ <b>Chốt Bước 3:</b> Hệ số lưu giữ của <i>diệp lục a</i> trong hệ dung môi thí nghiệm bằng chính xác <code>R<sub>f</sub> = 0.45</code>.</p>

            <p><b>Bước 4 (Thử lại vào tọa độ gốc, Kiểm tra khoảng giá trị hợp lệ &amp; Kết luận):</b></p>
            <ul>
              <li><b>Thử lại tọa độ trên thước kẻ:</b> Xuất phát từ vạch chì <code>1.5 cm</code>, khi dung môi chạy lên đoạn <code>8.0 cm</code> (đạt cao độ <code>1.5 + 8.0 = 9.5 cm</code>), vết <i>diệp lục a</i> đi được <code>45%</code> quãng đường đó tức <code>0.45 × 8.0 = 3.6 cm</code>, dừng ở cao độ <code>1.5 + 3.6 = 5.1 cm</code> so với mép dưới giấy (khớp 100%!).</li>
              <li><b>Kiểm tra giới hạn vật lí:</b> <code>0 ≤ 0.45 ≤ 1</code> và không có đơn vị.</li>
              <li><b>Kết luận:</b> Hệ số lưu giữ của vết <i>diệp lục a</i> là <code>R<sub>f</sub> = 0.45</code>.</li>
            </ul>
      `
        },
        {
          tab: 'Cách 2: Tỉ số chia đoạn thẳng',
          title: 'Phương pháp tỉ số chia trong đoạn thẳng [Vạch xuất phát – Tiền tuyến] bất biến với vị trí đặt thước',
          bodyHtml: `
            <p><b>Bước 1 (Phân tích đoạn đường chạy sắc ký thành hai đoạn kề nhau quanh tâm vết):</b> Thay vì quan tâm vạch số <code>0</code> của chiếc thước kẻ đang đặt ở mép dưới giấy, mặt bàn hay mép trên tờ giấy, hãy nhìn ba vạch thẳng hàng: <code>Vạch xuất phát A (1.5)</code> — <code>Tâm vết P (5.1)</code> — <code>Tiền tuyến dung môi B (9.5)</code>. Điểm <code>P</code> chia đoạn thẳng <code>AB</code> thành hai đoạn con kề nhau:</p>
            <ul>
              <li>Đoạn dưới (từ vạch xuất phát lên tâm vết): <code>AP = 5.1 − 1.5 = 3.6 cm</code>.</li>
              <li>Đoạn trên (khoảng hở từ tâm vết lên tới tiền tuyến dung môi): <code>PB = 9.5 − 5.1 = 4.4 cm</code>.</li>
            </ul>
            <p><b>Bước 2 (Tính hệ số R<sub>f</sub> từ tỉ số phân chia nội bộ AP : PB):</b> Tỉ lệ thời gian phân tử <i>diệp lục a</i> di chuyển trong pha động so với thời gian bị giữ đứng yên trên pha tĩnh bằng đúng tỉ số <code>AP : PB = 3.6 : 4.4 = 9 : 11</code> (tổng <code>20</code> phần). Do đó hệ số lưu giữ <code>R<sub>f</sub></code> bằng:</p>
            <div class="math-block">R<sub>f</sub> = ${H.frac('AP', 'AP + PB')} = ${H.frac('3.6', '3.6 + 4.4')} = ${H.frac('9', '9 + 11')} = ${H.frac('9', '20')} = 0.45</div>
            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Ý nghĩa trong bài thi thực hành Olympiad):</b> Về mặt hình học, cả hai cách đều cho <code>0.45</code>, nhưng biểu diễn <code>AP : PB = t<sub>pha động</sub> : t<sub>pha tĩnh</sub> = 9 : 11</code> ở <b>Cách 2</b> nối thẳng sắc ký giấy lớp 7 với khái niệm <i>hệ số dung lượng <code>k' = (1 − R<sub>f</sub>) ÷ R<sub>f</sub> = 11 ÷ 9</code></i> của sắc ký hiện đại trong đề thi RSC / IChO! Hơn nữa, nếu đề bài cố tình đo ngược khoảng cách từ <i>mép trên cùng tờ giấy đo xuống</i>, phép chia trong <code>AP ÷ (AP + PB)</code> của Cách 2 giúp bạn không bao giờ bị loạn chiều trục tọa độ!</p>
      `
        }
      ],
      finalAnswerHtml: 'Hệ số lưu giữ của vết <i>diệp lục a</i> là <code>R<sub>f</sub> = 0.45</code>.',
      answerCalcHtml: `<code>d<sub>chất</sub> = 5.1 − 1.5 = 3.6 cm; d<sub>dung môi</sub> = 9.5 − 1.5 = 8.0 cm ⟹ R<sub>f</sub> = 3.6 ÷ 8.0 = 9 ÷ 20 = 0.45</code> (không đơn vị).`,
      answerVerifyHtml: `Kiểm chứng ngược tọa độ: <code>y<sub>chất</sub> = y₀ + R<sub>f</sub> × (y<sub>dm</sub> − y₀) = 1.5 + 0.45 × (9.5 − 1.5) = 1.5 + 3.6 = 5.1 cm</code>; đồng thời <code>0 &lt; 0.45 &lt; 1</code> (khớp 100%).`,
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên trừ khoảng cách 1.5 cm từ mép dưới giấy tới vạch xuất phát bút chì):</b> Lấy thẳng hai tọa độ đo từ mép giấy chia cho nhau <code>5.1 ÷ 9.5</code> (dẫn tới đáp số sai <code>0.54</code>).</li><li><b>Bẫy 2 (Chỉ trừ 1.5 cm ở tử số mà quên trừ 1.5 cm ở mẫu số hoặc chia ngược mẫu cho tử):</b> Nếu tính <code>(5.1 − 1.5) ÷ 9.5</code> sẽ ra đáp số sai <code>0.38</code>; còn nếu chia ngược <code>8.0 ÷ 3.6</code> sẽ ra <code>2.22 &gt; 1</code> (vi phạm giới hạn vật lí <code>R<sub>f</sub> ≤ 1</code>!).</li><li><b>Bẫy 3 (Kẻ vạch xuất phát bằng bút bi/bút mực hoặc nhúng ngập vạch xuất phát dưới mặt dung môi):</b> Trong câu hỏi thực hành đi kèm, mực bút bi sẽ bị dung môi hòa tan tạo vệt màu giả che lấp sắc tố lá cây, còn nhúng ngập vạch chấm mẫu sẽ rửa trôi mẫu vào cốc dung môi!</li></ul>`,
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Nếu Bài 1 dạy cách đo "dấu vân tay" <code>R<sub>f</sub></code> từ một bản sắc ký có sẵn, thì Bài 2 đặt bạn vào vai trò nhà kiểm nghiệm dược liệu thiết kế chiều dài chạy dung môi để <b>tách rời hoàn toàn hai hoạt chất <code>A</code> và <code>B</code></b>! Trên bản mỏng phủ silica gel (giàu nhóm <code>−OH</code> rất phân cực), hoạt chất <code>A</code> phân cực hơn nên bị pha tĩnh níu giữ chặt (đi chậm hơn với <code>R<sub>f</sub>(A) = 0.35</code>), còn hoạt chất <code>B</code> ít phân cực hơn lướt theo pha động nhanh hơn (<code>R<sub>f</sub>(B) = 0.75</code>). Khác với Bài 1, hãy đọc thật kỹ câu chữ: ở đây quãng đường <code>12.0 cm</code> của tiền tuyến dung môi đã được đề nêu rõ là <b>"tính từ vạch xuất phát"</b>, nên tuyệt đối không có phép trừ gốc nào thừa thãi nữa!</p>
        <ol>
          <li><b>Mở khóa 1 (Kiểm tra mốc đo của quãng đường dung môi 12.0 cm):</b> Đề xác nhận <code>d<sub>dm</sub> = 12.0 cm</code> đã đo trực tiếp từ vạch xuất phát, nên áp dụng thẳng <code>d<sub>chất</sub> = R<sub>f</sub> × d<sub>dm</sub></code>.</li>
          <li><b>Mở khóa 2 (Định vị tọa độ tâm từng vết A và B dọc theo hướng chạy):</b> Nhân từng giá trị <code>R<sub>f</sub></code> với <code>12.0 cm</code> để xác định vết <code>A</code> dừng ở <code>4.2 cm</code> và vết <code>B</code> tiến lên tới <code>9.0 cm</code>.</li>
          <li><b>Mở khóa 3 (Tính khoảng cách phân tách Δd giữa hai tâm vết):</b> Vì hai chất xuất phát từ cùng một điểm và di chuyển dọc theo cùng trục mao dẫn thẳng đứng, khoảng cách tâm – tâm chính là hiệu <code>d<sub>B</sub> − d<sub>A</sub></code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện sắc ký lớp mỏng TLC &amp; Kiểm tra gốc đo quãng đường):</b></p>
          <ul>
            <li>Hoạt chất <code>A</code> (phân cực mạnh hơn, tương tác mạnh với pha tĩnh): hệ số lưu giữ <code>R<sub>f</sub>(A) = 0.35</code> (không đơn vị).</li>
            <li>Hoạt chất <code>B</code> (ít phân cực hơn, ưu tiên đi theo pha động): hệ số lưu giữ <code>R<sub>f</sub>(B) = 0.75</code> (không đơn vị).</li>
            <li>Quãng đường tiền tuyến dung môi đã đi được <i>tính trực tiếp từ vạch xuất phát</i>: <code>d<sub>dm</sub> = 12.0 cm</code>.</li>
            <li>Đại lượng cần tìm: khoảng cách tách rời <code>Δd</code> (đơn vị: <code>cm</code>) giữa tâm vết <code>A</code> và tâm vết <code>B</code> dọc theo hướng chạy dung môi sau khi kết thúc triển khai.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Xác nhận <code>d<sub>dm</sub> = 12.0 cm</code> đã quy chiếu sẵn tại vạch xuất phát (<code>y₀ = 0</code>) và <code>R<sub>f</sub>(B) &gt; R<sub>f</sub>(A)</code>.</p>

          <p><b>Bước 2 (Áp dụng hệ thức quãng đường dịch chuyển sắc ký cho hai cấu tử cùng điểm chấm):</b> Vì hỗn hợp dược liệu <code>M</code> được chấm tại cùng một điểm trên vạch xuất phát, cả hai hoạt chất <code>A</code> và <code>B</code> đều di chuyển dọc theo cùng một đường thẳng vuông góc với vạch xuất phát dưới cùng một quãng đường dung môi <code>d<sub>dm</sub></code>. Từ định nghĩa <code>R<sub>f</sub> = d<sub>chất</sub> ÷ d<sub>dm</sub></code>, vị trí tâm mỗi vết so với vạch xuất phát là:</p>
          <div class="math-block">d<sub>A</sub> = R<sub>f</sub>(A) × d<sub>dm</sub> &nbsp;&nbsp;;&nbsp;&nbsp; d<sub>B</sub> = R<sub>f</sub>(B) × d<sub>dm</sub></div>
          <p>Do <code>R<sub>f</sub>(B) &gt; R<sub>f</sub>(A)</code> nên vết <code>B</code> nằm cao hơn vết <code>A</code> trên cùng đường chạy thẳng; khoảng cách giữa hai tâm vết bằng hiệu hai quãng đường:</p>
          <div class="math-block">Δd = d<sub>B</sub> − d<sub>A</sub></div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập biểu thức định vị từng vết <code>d<sub>i</sub> = R<sub>f</sub>(i) × d<sub>dm</sub></code> và khoảng cách tách rời <code>Δd = d<sub>B</sub> − d<sub>A</sub></code>.</p>

          <p><b>Bước 3 (Thay số tính toán tuần tự không nhảy bước kèm đơn vị):</b> Tính quãng đường di chuyển tính từ vạch xuất phát của từng vết hoạt chất <code>A</code> và <code>B</code>:</p>
          <div class="math-block">d<sub>A</sub> = 0.35 × 12.0 cm = 4.20 cm &nbsp;&nbsp;;&nbsp;&nbsp; d<sub>B</sub> = 0.75 × 12.0 cm = 9.00 cm</div>
          <p>Lấy hiệu hai tọa độ dọc theo đường chạy dung môi để tìm khoảng cách giữa tâm vết <code>A</code> và tâm vết <code>B</code>:</p>
          <div class="math-block">Δd = 9.00 cm − 4.20 cm = 4.80 cm = 4.8 cm</div>
          <p>✅ <b>Chốt Bước 3:</b> Tâm vết hoạt chất <code>A</code> và tâm vết hoạt chất <code>B</code> tách xa nhau một khoảng chính xác <code>Δd = 4.8 cm</code>.</p>

          <p><b>Bước 4 (Thử lại vào định nghĩa Rf, Kiểm tra giới hạn hình học &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại hệ số lưu giữ của từng vết:</b> <code>R<sub>f</sub>(A) = 4.20 cm ÷ 12.0 cm = 0.35</code>; <code>R<sub>f</sub>(B) = 9.00 cm ÷ 12.0 cm = 0.75</code> (khớp 100% giả thiết).</li>
            <li><b>Kiểm tra giới hạn vật lí trên bản sắc ký:</b> Cả hai vị trí <code>4.2 cm</code> và <code>9.0 cm</code> cùng khoảng cách <code>Δd = 4.8 cm</code> đều nhỏ hơn chiều dài đường chạy dung môi <code>12.0 cm</code> (hoàn toàn hợp lí).</li>
            <li><b>Kết luận:</b> Khoảng cách giữa tâm vết <code>A</code> và tâm vết <code>B</code> là <code>4.8 cm</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập quy luật tỉ lệ độ phân tách theo độ chênh hệ số lưu giữ ΔR<sub>f</sub>):</b> Có thể hiểu <code>R<sub>f</sub></code> chính là "vận tốc trung bình tương đối" của từng chất so với tiền tuyến dung môi: cứ mỗi <code>1.0 cm</code> tiền tuyến dung môi tiến lên, vết <code>B</code> lại bỏ xa vết <code>A</code> thêm một đoạn bằng hiệu số <code>ΔR<sub>f</sub> = R<sub>f</sub>(B) − R<sub>f</sub>(A) = 0.75 − 0.35 = 0.40 cm</code>.</p>
          <p><b>Bước 2 (Nhân một bước với tổng quãng đường chạy dung môi d<sub>dm</sub> = 12.0 cm):</b> Đặt nhân tử chung <code>d<sub>dm</sub></code> ra ngoài hiệu hai quãng đường:</p>
          <div class="math-block">Δd = [R<sub>f</sub>(B) − R<sub>f</sub>(A)] × d<sub>dm</sub> = ΔR<sub>f</sub> × d<sub>dm</sub> = (0.75 − 0.35) × 12.0 cm = 0.40 × 12.0 cm = 4.8 cm</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 cho biết vị trí cụ thể của từng vết trên bản mỏng (để dùng dao cạo thu hồi từng vùng silica gel trong sắc ký điều chế!), trong khi công thức thu gọn <code>Δd = ΔR<sub>f</sub> × d<sub>dm</sub></code> ở <b>Cách 2</b> giải quyết cực nhanh bài toán ngược trong đề thi Thực hành Olympic RSC / IJSO: <i>"Biết hai vết có <code>R<sub>f</sub> = 0.35</code> và <code>0.39</code> (rất sát nhau!), cần chọn bản sắc ký dài tối thiểu bao nhiêu <code>cm</code> để hai tâm vết cách nhau ít nhất <code>0.6 cm</code>?"</i> — chỉ cần lấy <code>d<sub>dm</sub> = 0.6 ÷ (0.39 − 0.35) = 15.0 cm</code> trong 3 giây!</p>
      `,
        finalAnswerHtml: 'Khoảng cách giữa tâm vết <code>A</code> và tâm vết <code>B</code> là <code>4.8 cm</code>.',
        answerCalcHtml: `<code>d<sub>A</sub> = 0.35 × 12.0 = 4.2 cm; d<sub>B</sub> = 0.75 × 12.0 = 9.0 cm ⟹ Δd = d<sub>B</sub> − d<sub>A</sub> = 9.0 − 4.2 = 4.8 cm</code> (hay <code>0.40 × 12.0 = 4.8 cm</code>).`,
        answerVerifyHtml: `Kiểm chứng phân đoạn toàn trình <code>12.0 cm</code>: từ vạch xuất phát tới vết <code>A</code> là <code>4.2 cm</code> + khoảng cách giữa <code>A</code> và <code>B</code> là <code>4.8 cm</code> + từ vết <code>B</code> tới tiền tuyến dung môi là <code>12.0 − 9.0 = 3.0 cm</code>; cộng 3 đoạn <code>4.2 + 4.8 + 3.0 = 12.0 cm</code> (khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy tính toán &amp; bản chất độ phân cực ở Bài 2</div><ul><li><b>Bẫy 1 (Cộng nhầm hai quãng đường d<sub>A</sub> + d<sub>B</sub> thay vì lấy hiệu d<sub>B</sub> − d<sub>A</sub>):</b> Tính đúng <code>4.2 cm</code> và <code>9.0 cm</code> nhưng lại cộng <code>4.2 + 9.0</code> ra kết quả dài hơn cả chiều dài dung môi chạy <code>12.0 cm</code> (dẫn tới đáp số sai <code>13.2 cm</code>)!</li><li><b>Bẫy 2 (Chia ΔR<sub>f</sub> cho 12.0 thay vì nhân với 12.0):</b> Nhầm sang phép tìm <code>R<sub>f</sub></code> của Bài 1 nên lấy <code>(0.75 − 0.35) ÷ 12.0</code> (dẫn tới đáp số sai <code>0.033</code> và sai đơn vị thành <code>cm⁻¹</code>).</li><li><b>Bẫy 3 (Trả lời nhầm vị trí riêng của một vết thay vì khoảng cách giữa hai vết):</b> Dừng lại ở <code>d<sub>A</sub> = 4.2 cm</code> hoặc <code>d<sub>B</sub> = 9.0 cm</code> (dẫn tới đáp số sai <code>4.2 cm</code> hoặc <code>9.0 cm</code>).</li></ul>`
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán đặt nền móng định lượng cho một quy tắc thực hành bất hủ trong mọi phòng thí nghiệm Hóa Hữu cơ và Hóa Phân tích trên thế giới: <b>"Chiết nhiều lần bằng các phần dung môi nhỏ hiệu quả gấp bội so với dồn hết dung môi chiết một lần duy nhất!"</b> Sai lầm lớn nhất khi mới gặp hệ số phân bố Nernst <code>K<sub>D</sub> = 8.0</code> là lầm tưởng khối lượng <code>I₂</code> trong lớp hữu cơ gấp <code>8</code> lần khối lượng <code>I₂</code> trong lớp nước! Hãy nhìn kỹ định nghĩa: <code>K<sub>D</sub> = C<sub>hữu cơ</sub> ÷ C<sub>nước</sub> = 8.0</code> là tỉ số giữa hai <b>nồng độ (<code>g/mL</code>)</b>. Vì mỗi lần chiết chỉ dùng <code>50 mL</code> dung môi hữu cơ lắc với tới <code>100 mL</code> nước (thể tích dung môi bằng một nửa thể tích nước), nên tỉ số khối lượng thực tế chuyển sang lớp hữu cơ so với ở lại lớp nước mỗi lần là <code>8.0 × (50 ÷ 100) = 4 : 1</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Đổi khối lượng sang nồng độ g/mL theo đúng thể tích từng lớp ở Lần chiết 1):</b> Với <code>m₁</code> gam <code>I₂</code> còn lại trong <code>100 mL</code> nước và <code>(0.60 − m₁)</code> gam chuyển sang <code>50 mL</code> dung môi hữu cơ, đặt đúng mẫu số thể tích <code>100</code> và <code>50</code> vào tỉ số <code>K<sub>D</sub> = 8.0</code> để tìm <code>m₁ = 0.12 g</code>.</li>
          <li><b>Mở khóa 2 (Nhận diện tỉ lệ sót lại không đổi giữa hai lần chiết độc lập):</b> Tháo riêng <code>100 mL</code> lớp nước (đang chứa <code>0.12 g I₂</code>) lắc tiếp lần 2 với <code>50 mL</code> dung môi hữu cơ <i>mới tinh</i> (chưa có <code>I₂</code>), bài toán lặp lại cấu trúc thể tích y hệt lần 1.</li>
          <li><b>Mở khóa 3 (Tính lượng I₂ còn sót lại sau Lần chiết 2 và kiểm chứng cân bằng nồng độ):</b> Giải tiếp cân bằng lần 2 để tìm <code>m₂</code>, rồi kiểm tra lại tỉ số nồng độ hai pha đúng bằng <code>8.0</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt thông số hệ chiết lỏng – lỏng hai bậc &amp; Đặt ẩn khối lượng từng bậc):</b></p>
          <ul>
            <li>Pha nước ban đầu: thể tích cố định <code>V<sub>nước</sub> = 100 mL</code> (không tan lẫn với dung môi hữu cơ), hòa tan khối lượng iot ban đầu <code>m₀ = 0.60 g</code>.</li>
            <li>Cân bằng phân bố pha thuận nghịch <code>I₂(nước) ${H.eqRxn('')} I₂(hữu cơ)</code> có hệ số phân bố nồng độ ở nhiệt độ phòng: <code>K<sub>D</sub> = C<sub>hữu cơ</sub> ÷ C<sub>nước</sub> = 8.0</code> (tính theo cùng đơn vị nồng độ <code>g/mL</code> sau khi lắc đạt cân bằng nhiệt động).</li>
            <li>Quy trình chia dung môi chiết lặp: tổng <code>100 mL</code> dung môi hữu cơ sạch được chia làm <code>2</code> lần chiết liên tiếp, mỗi lần dùng đúng <code>V<sub>hc</sub> = 50 mL</code> dung môi mới tinh khiết.</li>
            <li>Gọi <code>m₁</code> và <code>m₂</code> (đơn vị: <code>g</code>; <code>0 &lt; m₂ &lt; m₁ &lt; 0.60</code>) lần lượt là khối lượng <code>I₂</code> còn sót lại trong <code>100 mL</code> lớp nước sau Lần chiết 1 và sau Lần chiết 2.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Thiết lập hai ẩn nối tiếp <code>m₁, m₂</code> với cặp thể tích mỗi bậc chiết là <code>V<sub>nước</sub> = 100 mL</code> và <code>V<sub>hc</sub> = 50 mL</code>.</p>

          <p><b>Bước 2 (Áp dụng Định luật Phân bố Nernst &amp; Bảo toàn Khối lượng I₂ cho từng lần chiết):</b></p>
          <ul>
            <li><b>Tại Lần chiết thứ nhất:</b> Bảo toàn tổng khối lượng <code>I₂</code> giữa hai pha không trộn lẫn cho biết lượng <code>I₂</code> đã đi vào <code>50 mL</code> lớp hữu cơ thứ nhất là <code>m<sub>hc,1</sub> = 0.60 − m₁</code> (<code>g</code>). Khi đạt cân bằng, nồng độ <code>I₂</code> trong hai pha là <code>C<sub>hc,1</sub> = (0.60 − m₁) ÷ 50</code> (<code>g/mL</code>) và <code>C<sub>nước,1</sub> = m₁ ÷ 100</code> (<code>g/mL</code>), thỏa mãn:</li>
          </ul>
          <div class="math-block">K<sub>D</sub> = ${H.frac('C<sub>hc,1</sub>', 'C<sub>nước,1</sub>')} = ${H.frac('(0.60 − m₁) ÷ 50', 'm₁ ÷ 100')} = 8.0</div>
          <ul>
            <li><b>Tại Lần chiết thứ hai:</b> Sau khi tách bỏ lớp hữu cơ lần 1, ta lắc tiếp <code>100 mL</code> lớp nước (lúc này chứa <code>m₁</code> gam <code>I₂</code>) với <code>50 mL</code> dung môi hữu cơ mới tinh. Lượng <code>I₂</code> đi vào lớp hữu cơ thứ hai là <code>m<sub>hc,2</sub> = m₁ − m₂</code> (<code>g</code>), nên cân bằng phân bố lần 2 có dạng hoàn toàn tương tự:</li>
          </ul>
          <div class="math-block">K<sub>D</sub> = ${H.frac('C<sub>hc,2</sub>', 'C<sub>nước,2</sub>')} = ${H.frac('(m₁ − m₂) ÷ 50', 'm₂ ÷ 100')} = 8.0</div>
          <p>✅ <b>Chốt Bước 2:</b> Lập xong hai phương trình cân bằng nồng độ chuẩn xác có chia đúng thể tích <code>50 mL</code> và <code>100 mL</code> cho từng pha.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Giải tìm m₁ rồi m₂):</b> Rút gọn phân số tầng của phương trình Lần chiết thứ nhất bằng cách nhân nghịch đảo <code>100 ÷ 50 = 2</code>:</p>
          <div class="math-block">${H.frac('0.60 − m₁', '50')} × ${H.frac('100', 'm₁')} = 8.0 ⟹ ${H.frac('2 × (0.60 − m₁)', 'm₁')} = 8.0 ⟹ 1.20 − 2m₁ = 8.0m₁ ⟹ 10m₁ = 1.20 ⟹ m₁ = ${H.frac('1.20', '10')} = 0.12 g</div>
          <p>Thay giá trị <code>m₁ = 0.12 g</code> vừa tìm được vào phương trình Lần chiết thứ hai và giải tương tự từng bước:</p>
          <div class="math-block">${H.frac('0.12 − m₂', '50')} × ${H.frac('100', 'm₂')} = 8.0 ⟹ ${H.frac('2 × (0.12 − m₂)', 'm₂')} = 8.0 ⟹ 0.24 − 2m₂ = 8.0m₂ ⟹ 10m₂ = 0.24 ⟹ m₂ = ${H.frac('0.24', '10')} = 0.024 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Sau Lần chiết 1 trong nước còn <code>0.12 g I₂</code>, và sau khi hoàn tất Lần chiết 2 chỉ còn sót lại <code>m₂ = 0.024 g I₂</code>.</p>

          <p><b>Bước 4 (Thử lại bằng tỉ số nồng độ cân bằng, Kiểm toán tổng I₂ ba bình &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra trực tiếp hằng số K<sub>D</sub> ở cuối Lần 2:</b> Nồng độ <code>I₂</code> trong <code>100 mL</code> nước là <code>0.024 ÷ 100 = 0.00024 g/mL</code>; lượng <code>I₂</code> vào <code>50 mL</code> dung môi lần 2 là <code>0.12 − 0.024 = 0.096 g</code> có nồng độ <code>0.096 ÷ 50 = 0.00192 g/mL</code> ⇒ tỉ số <code>0.00192 ÷ 0.00024 = 8.0 = K<sub>D</sub></code> (khớp tuyệt đối!).</li>
            <li><b>Kiểm toán bảo toàn tổng I₂:</b> Dịch chiết lần 1 thu <code>0.60 − 0.12 = 0.480 g</code> + Dịch chiết lần 2 thu <code>0.096 g</code> + Sót trong nước <code>0.024 g</code> = <code>0.600 g</code> (hiệu suất thu hồi đạt <code>0.576 ÷ 0.600 = 96.0%</code>!).</li>
            <li><b>Kết luận:</b> Khối lượng <code>I₂</code> còn sót lại trong lớp nước sau 2 lần chiết là <code>0.024 g</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Chứng minh công thức tỉ số phần chất tan sót lại q sau mỗi bậc chiết tổng quát):</b> Xét tổng quát một bậc chiết giữa thể tích nước <code>V<sub>aq</sub></code> và thể tích dung môi hữu cơ <code>V<sub>hc</sub></code>: tỉ số <i>khối lượng</i> chất tan giữa pha hữu cơ và pha nước là <code>m<sub>hc</sub> ÷ m<sub>aq</sub> = (C<sub>hc</sub> × V<sub>hc</sub>) ÷ (C<sub>aq</sub> × V<sub>aq</sub>) = K<sub>D</sub> × (V<sub>hc</sub> ÷ V<sub>aq</sub>)</code>. Do đó phần chất tan còn ở lại pha nước sau <code>1</code> bậc chiết luôn là hằng số không đổi <code>q</code>:</p>
          <div class="math-block">q = ${H.frac('m<sub>aq,sau</sub>', 'm<sub>aq,trước</sub>')} = ${H.frac('1', '1 + K<sub>D</sub> × (V<sub>hc</sub> ÷ V<sub>aq</sub>)')} = ${H.frac('V<sub>aq</sub>', 'V<sub>aq</sub> + K<sub>D</sub> × V<sub>hc</sub>')} = ${H.frac('100', '100 + 8.0 × 50')} = ${H.frac('100', '500')} = 0.20</div>
          <p><b>Bước 2 (Áp dụng cấp số nhân hàm mũ Nernst cho n = 2 bậc chiết liên tiếp):</b> Sau <code>n = 2</code> lần chiết độc lập với cùng <code>V<sub>hc</sub> = 50 mL</code> mỗi lần, lượng <code>I₂</code> còn lại giảm theo lũy thừa bậc <code>2</code> của <code>q = 0.20</code>:</p>
          <div class="math-block">m₂ = m₀ × q<sup>2</sup> = 0.60 g × (0.20)<sup>2</sup> = 0.60 g × 0.04 = 0.024 g</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Bài học thực nghiệm đắt giá trong kỳ thi IJSO / IChO):</b> Hãy dùng công thức Cách 2 để so sánh nếu học sinh lười biếng đổ gộp cả <code>100 mL</code> dung môi vào phễu chiết <b>1 lần duy nhất</b> (<code>n = 1, V<sub>hc</sub> = 100 mL</code>): lượng <code>I₂</code> còn sót lại sẽ là <code>0.60 × 100 ÷ (100 + 8 × 100) = 0.0667 g</code> — làm thất thoát lượng sản phẩm nhiều gấp <code>2.78</code> lần so với chiết <code>2 × 50 mL</code> (<code>0.024 g</code>)! Trong các bài thi Olympiad khi số bậc chiết lên tới <code>n = 4</code> hay <code>n = 5</code> (ví dụ <code>4 × 25 mL</code> cho <code>m₄ = 0.60 × (1/3)⁴ ≈ 0.0074 g</code>), công thức lũy thừa <code>m₀ × q<sup>n</sup></code> ở <b>Cách 2</b> rút ngắn 5 trang giấy giải phương trình xuống đúng 1 dòng!</p>
      `,
        finalAnswerHtml: 'Khối lượng <code>I₂</code> còn sót lại trong <code>100 mL</code> lớp nước sau 2 lần chiết là <code>0.024 g</code> (đã chiết tách được <code>96%</code> lượng iot).',
        answerCalcHtml: `<code>q = V<sub>nước</sub> ÷ (V<sub>nước</sub> + K<sub>D</sub> × V<sub>hc</sub>) = 100 ÷ (100 + 8.0 × 50) = 0.20 ⟹ m₁ = 0.60 × 0.20 = 0.12 g ⟹ m₂ = 0.12 × 0.20 = 0.024 g</code>.`,
        answerVerifyHtml: `Kiểm chứng từng bậc: Lần 1 tách <code>0.480 g</code> sang <code>50 mL</code> dung môi (<code>C = 0.0096 g/mL</code>) và để lại <code>0.120 g</code> trong <code>100 mL</code> nước (<code>C = 0.0012 g/mL</code>, tỉ số <code>8.0</code>); Lần 2 tách tiếp <code>0.096 g</code> và còn <code>0.024 g</code> (tỉ số nồng độ vẫn bằng <code>8.0</code>, khớp 100%).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy sai lầm chí mạng khi giải bài toán chiết phễu chiết (Bài 3)</div><ul><li><b>Bẫy 1 (Đánh đồng hệ số phân bố nồng độ K<sub>D</sub> = 8.0 với tỉ số khối lượng m<sub>hc</sub> ÷ m<sub>nước</sub> = 8.0):</b> Quên mất thể tích dung môi mỗi lần chỉ có <code>50 mL</code> (bằng một nửa <code>100 mL</code> nước), nên lấy sai tỉ lệ sót lại mỗi lần là <code>1 ÷ (1 + 8) = 1/9</code> rồi tính <code>0.60 × (1/9)²</code> (dẫn tới đáp số sai <code>0.0074 g</code>).</li><li><b>Bẫy 2 (Gộp 2 × 50 mL thành 1 lần chiết 100 mL duy nhất hoặc dừng ở hết Lần chiết 1):</b> Nếu gộp thành 1 lần <code>100 mL</code> sẽ tính ra <code>0.60 ÷ 9</code> (dẫn tới đáp số sai <code>0.067 g</code>); còn nếu mới giải xong Lần 1 đã dừng sẽ điền nhầm <code>m₁</code> (dẫn tới đáp số sai <code>0.12 g</code>).</li><li><b>Bẫy 3 (Trả lời nhầm tổng lượng I₂ đã chiết sang pha hữu cơ thay vì lượng còn sót trong nước):</b> Lấy <code>0.60 − 0.024</code> (dẫn tới đáp số sai <code>0.576 g</code>).</li></ul>`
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Chưng cất phân đoạn phân tách hỗn hợp chất lỏng đồng nhất dựa vào sự chênh lệch lớn về <b>nhiệt độ sôi (độ bay hơi)</b>. Trong bình cầu ban đầu có mặt ba chất lỏng tan lẫn vào nhau nhưng nằm ở hai thái cực bay hơi hoàn toàn trái ngược khi khống chế nhiệt kế ở đỉnh cột chưng cất <code>≤ 80 °C</code>: etanol (<code>78.3 °C</code>) kéo theo một phần hơi nước (<code>100.0 °C</code>) dưới dạng hỗn hợp đẳng phí sôi thấp bay qua ống sinh hàn ngưng tụ sang bình hứng dịch cất (<code>100 g</code>); trong khi đó <b>glixerol <code>C₃H₅(OH)₃</code></b> có tới ba nhóm hiđroxyl liên kết hiđro cực bền nên nhiệt độ sôi vọt lên tới <code>290.0 °C</code> — ở <code>80 °C</code> glixerol hoàn toàn "bất động" như một chất không bay hơi, nằm lại <b>100% ở đáy bình cầu đun</b>! Cái bẫy tinh vi nhất nằm ở phép chia cuối cùng: tìm xong khối lượng glixerol trong bình cầu đun (<code>150 g</code> bã lỏng), phải nhớ đề hỏi phần trăm của nó trong <i>mẫu rượu thô ban đầu (<code>250 g</code>)</i>!</p>
        <ol>
          <li><b>Mở khóa 1 (Bảo toàn tổng khối lượng toàn hệ chưng cất để tìm lượng bã lỏng trong bình cầu):</b> Hệ kín không thất thoát hơi nên lấy <code>250 g</code> mẫu đầu trừ đi <code>100 g</code> dịch cất đã hứng, suy ra trong bình cầu đun còn lại đúng <code>150 g</code> chất lỏng.</li>
          <li><b>Mở khóa 2 (Cô lập khối lượng glixerol nằm trọn trong bình cầu đun):</b> Vì không có giọt glixerol nào bay sang bình hứng ở <code>≤ 80 °C</code>, toàn bộ glixerol ban đầu nằm trong <code>150 g</code> bã lỏng này cùng với <code>5.0 g</code> etanol sót và <code>130.0 g</code> nước còn lại.</li>
          <li><b>Mở khóa 3 (Quy chiếu phần trăm khối lượng trên mẫu gốc 250 g):</b> Trừ tìm <code>m(glixerol) = 15.0 g</code> rồi chia cho đúng tổng khối lượng mẫu rượu thô ban đầu <code>250 g</code>.</li>
        </ol>
      `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt sơ đồ cân bằng vật chất hai bình trong hệ chưng cất phân đoạn):</b></p>
          <ul>
            <li>Mẫu rượu thô ban đầu nạp vào bình cầu đun: tổng khối lượng <code>m<sub>đầu</sub> = 250 g</code> gồm etanol (<code>t<sub>s</sub> = 78.3 °C</code>), nước (<code>t<sub>s</sub> = 100.0 °C</code>) và glixerol (<code>t<sub>s</sub> = 290.0 °C</code>); hệ chưng cất kín không thất thoát hơi ra môi trường.</li>
            <li>Bình hứng dịch cất (thu ở nhiệt độ đỉnh cột <code>≤ 80 °C</code>): tổng khối lượng <code>m<sub>dịch cất</sub> = 100 g</code>, chứa <code>95.0%</code> etanol (<code>95.0 g</code>), <code>5.0%</code> nước (<code>5.0 g</code>) và <code>0%</code> glixerol.</li>
            <li>Bình cầu đun sau khi dừng cất (phần bã lỏng còn lại): chứa <code>m(etanol<sub>sót</sub>) = 5.0 g</code>, <code>m(nước<sub>còn</sub>) = 130.0 g</code> và toàn bộ lượng glixerol của mẫu.</li>
            <li>Đại lượng cần tìm: phần trăm khối lượng <code>%m(glixerol)</code> (đơn vị: <code>%</code>) có trong <code>250 g</code> mẫu rượu thô ban đầu.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Lập bản đồ phân bố ba chất rõ ràng: glixerol (<code>t<sub>s</sub> = 290.0 °C ≫ 80 °C</code>) nằm lại 100% ở bình cầu đun.</p>

          <p><b>Bước 2 (Áp dụng Định luật Bảo toàn Khối lượng tổng quát và cân bằng pha tại bình cầu đun):</b> Vì quá trình chưng cất là quá trình tách vật lí trong hệ ngưng tụ kín (không có phản ứng hóa học, không rò rỉ hơi), tổng khối lượng mẫu nạp vào bằng tổng khối lượng dịch cất ở bình hứng cộng với tổng khối lượng chất lỏng còn lại trong bình cầu đun:</p>
          <div class="math-block">m<sub>đầu</sub> = m<sub>dịch cất</sub> + m<sub>bình cầu còn</sub> ⟹ m<sub>bình cầu còn</sub> = m<sub>đầu</sub> − m<sub>dịch cất</sub></div>
          <p>Mặt khác, xét riêng thành phần của phần chất lỏng còn lại trong bình cầu đun (gồm etanol chưa bay hết, nước còn lại và toàn bộ glixerol không bay hơi ở <code>80 °C</code>):</p>
          <div class="math-block">m<sub>bình cầu còn</sub> = m(etanol<sub>sót</sub>) + m(nước<sub>còn</sub>) + m(glixerol) ⟹ %m(glixerol) = ${H.frac('m(glixerol)', 'm<sub>đầu</sub>')} × 100%</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập hai phương trình cân bằng khối lượng nối tiếp để bóc tách <code>m(glixerol)</code> và chia chuẩn cho mẫu số <code>m<sub>đầu</sub> = 250 g</code>.</p>

          <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước kèm đơn vị):</b> Tính tổng khối lượng hỗn hợp lỏng còn nằm lại trong bình cầu đun sau khi đã thu <code>100 g</code> dịch cất:</p>
          <div class="math-block">m<sub>bình cầu còn</sub> = 250 g − 100 g = 150 g</div>
          <p>Trừ đi khối lượng etanol còn sót (<code>5.0 g</code>) và khối lượng nước còn lại (<code>130.0 g</code>) trong bình cầu để tìm khối lượng glixerol:</p>
          <div class="math-block">m(glixerol) = 150 g − (5.0 g + 130.0 g) = 150 g − 135.0 g = 15.0 g</div>
          <p>Tính phần trăm khối lượng của glixerol trong <code>250 g</code> mẫu rượu thô ban đầu:</p>
          <div class="math-block">%m(glixerol) = ${H.frac('15.0 g', '250 g')} × 100% = 0.06 × 100% = 6.0% = 6%</div>
          <p>✅ <b>Chốt Bước 3:</b> Mẫu rượu thô ban đầu chứa <code>15.0 g</code> glixerol, chiếm chính xác <code>6%</code> theo khối lượng.</p>

          <p><b>Bước 4 (Thử lại bằng bảng kiểm toán chéo toàn bộ 3 cấu tử trong 250 g mẫu &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm toán Etanol toàn hệ:</b> <code>100 g × 95.0% (dịch cất) + 5.0 g (bình cầu) = 95.0 + 5.0 = 100.0 g</code> (chiếm <code>100 ÷ 250 = 40.0%</code> mẫu đầu).</li>
            <li><b>Kiểm toán Nước toàn hệ:</b> <code>100 g × 5.0% (dịch cất) + 130.0 g (bình cầu) = 5.0 + 130.0 = 135.0 g</code> (chiếm <code>135 ÷ 250 = 54.0%</code> mẫu đầu).</li>
            <li><b>Kiểm tra tổng khép kín:</b> Khối lượng <code>100.0 g (etanol) + 135.0 g (nước) + 15.0 g (glixerol) = 250.0 g</code>; phần trăm <code>40.0% + 54.0% + 6.0% = 100.0%</code> (khớp tuyệt đối 100%!).</li>
            <li><b>Kết luận:</b> Phần trăm khối lượng của glixerol trong mẫu rượu thô ban đầu là <code>6%</code>.</li>
          </ul>
      `,
        secondWayHtml: `
          <p><b>Bước 1 (Kiểm toán độc lập tổng khối lượng Etanol và Nước trên toàn hệ trước – sau chưng cất):</b> Thay vì xét riêng bình cầu đun, ta cộng gộp từng chất lỏng bay hơi trên cả hai bình (Bình hứng + Bình cầu):<br>
          • Tổng khối lượng etanol ban đầu: <code>m(etanol) = 100 × 0.95 + 5.0 = 95.0 + 5.0 = 100.0 g</code> ⇒ chiếm <code>(100.0 ÷ 250) × 100% = 40.0%</code>.<br>
          • Tổng khối lượng nước ban đầu: <code>m(H₂O) = 100 × 0.05 + 130.0 = 5.0 + 130.0 = 135.0 g</code> ⇒ chiếm <code>(135.0 ÷ 250) × 100% = 54.0%</code>.</p>
          <p><b>Bước 2 (Tính phần trăm glixerol bằng phần bù 100% của hỗn hợp ba cấu tử):</b> Vì mẫu rượu thô ban đầu chỉ gồm đúng 3 thành phần (etanol, nước, glixerol) nên tổng phần trăm khối lượng của chúng bằng <code>100.0%</code>:</p>
          <div class="math-block">%m(glixerol) = 100.0% − %m(etanol) − %m(H₂O) = 100.0% − 40.0% − 54.0% = 6.0% = 6%</div>
          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 tiết kiệm phép tính hơn vì không cần dùng tới con số <code>95.0%</code> và <code>5.0%</code> của dịch cất (chỉ cần tổng <code>100 g</code> dịch cất là đủ!). Thế nhưng <b>Cách 2 (Bảng cân bằng từng cấu tử toàn hệ)</b> lại là chuẩn kiểm tra chéo vàng trong các bài toán Công nghệ Hóa học &amp; Thực hành Olympiad: nếu đề bài gài thêm thất thoát hơi etanol chưa ngưng tụ kịp qua ống sinh hàn (ví dụ chỉ hứng được <code>96 g</code> dịch cất dù bình cầu vẫn còn <code>150 g</code>!), Cách 1 sẽ bị đánh lừa ngay trong khi Cách 2 phát hiện chính xác lượng hơi thất thoát!</p>
      `,
        finalAnswerHtml: 'Phần trăm khối lượng của glixerol trong mẫu rượu thô ban đầu là <code>6%</code>.',
        answerCalcHtml: `<code>m<sub>bình cầu còn</sub> = 250 − 100 = 150 g ⟹ m(glixerol) = 150 − (5.0 + 130.0) = 15.0 g ⟹ %m(glixerol) = (15.0 ÷ 250) × 100% = 6%</code>.`,
        answerVerifyHtml: `Kiểm toán 3 cấu tử trong <code>250 g</code> mẫu gốc: Etanol <code>(95.0 + 5.0 = 100.0 g, 40%)</code> + Nước <code>(5.0 + 130.0 = 135.0 g, 54%)</code> + Glixerol <code>(0 + 15.0 = 15.0 g, 6%)</code> = <code>250.0 g (100%)</code> (khớp tuyệt đối).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Các bẫy quy chiếu mẫu số &amp; điểm đẳng phí ở Bài 4</div><ul><li><b>Bẫy 1 (Chia nhầm 15.0 g glixerol cho khối lượng cặn trong bình cầu 150 g thay vì mẫu đầu 250 g):</b> Tính đúng <code>m(glixerol) = 15.0 g</code> nhưng lấy <code>15.0 ÷ 150 × 100%</code> ra nồng độ glixerol trong phần bã sau chưng cất chứ không phải trong mẫu rượu thô ban đầu (dẫn tới đáp số sai <code>10%</code>).</li><li><b>Bẫy 2 (Quên cộng 5.0 g nước bay theo dịch cất hoặc 5.0 g etanol còn sót ở bình cầu):</b> Ngộ nhận chưng cất tách tuyệt đối 100% etanol sang bình hứng và 100% nước ở lại bình cầu, lấy <code>250 − 95.0 − 130.0 = 25.0 g</code> rồi chia cho <code>250</code> (dẫn tới đáp số sai <code>10%</code>). Thực tế ở <code>78.15 °C</code> etanol và nước tạo hỗn hợp đẳng phí <code>~95.6%</code> etanol nên luôn có ~<code>5%</code> nước bay sang cùng!</li></ul>`
      }
    }
  ];

  /* ========================================================================
     BÁCH KHOA CÔNG THỨC & ĐỊNH LUẬT HÓA HỌC CẤP ĐỘ 1 (101, 102, 108, 104, 103, 107, 105, 106)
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

    108: {
      name: 'Phương Trình Trạng Thái Khí Lý Tưởng Boyle–Charles–Clapeyron & Định Luật Áp Suất Riêng Phần Dalton',
      formulaHtml: `
        <div class="math-block">P × V = n × R × T &nbsp;&nbsp;;&nbsp;&nbsp; ${H.frac('P₁V₁', 'T₁')} = ${H.frac('P₂V₂', 'T₂')} &nbsp;&nbsp;;&nbsp;&nbsp; P<sub>tổng</sub> = ∑pᵢ = P<sub>khí khô</sub> + P(H₂O)</div>
      `,
      symbolsHtml: `
        <code>P</code>: áp suất tuyệt đối của chất khí (<code>atm</code>, <code>kPa</code> hoặc <code>mmHg</code> với <code>1 atm = 760 mmHg = 101.325 kPa</code>); <code>V</code>: thể tích bình chứa (<code>L</code> hoặc <code>m³</code>); <code>T = t(°C) + 273</code>: nhiệt độ tuyệt đối Kelvin (<code>K</code>); <code>n</code>: số mol khí; <code>R = 0.0820 L·atm/(mol·K) = 8.314 J/(mol·K)</code>: hằng số khí phổ quát.
      `,
      operationHtml: `
        Ở áp suất vừa phải và nhiệt độ không quá thấp, kích thước riêng và lực hút giữa các phân tử khí không đáng kể nên thể tích <code>V</code> tỉ lệ nghịch với áp suất <code>P</code> (Định luật Boyle) và tỉ lệ thuận với nhiệt độ tuyệt đối <code>T</code> (Định luật Charles). Trong hỗn hợp các khí không phản ứng hóa học, mỗi khí gây ra một áp suất riêng phần <code>pᵢ</code> độc lập như khi một mình nó chiếm trọn cả bình chứa (Định luật Dalton).
      `,
      applicationsHtml: `
        Đo chính xác lượng khí sinh ra bằng ống <i>Eudiometer</i> đẩy nước trong phòng thí nghiệm, thiết kế kíp nổ <code>NaN₃ – KNO₃ – SiO₂</code> cho túi khí an toàn ô tô, dự báo độ giãn nở bóng thám không khí tượng tầng bình lưu và pha trộn khí trơ hàn công nghiệp.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Thu khí đẩy nước khi hai mực nước ngang nhau: <code>P<sub>khí khô</sub> = P<sub>khí quyển</sub> − P<sub>hơi nước bão hòa</sub></code> trước khi thay vào <code>PV = nRT</code>.',
        2: '<b>Bài 2:</b> Dây chuyền túi khí <code>NaN₃ + KNO₃</code>: gộp hai phản ứng khử <code>Na</code> cho tỉ lệ tổng <code>10 NaN₃ ⟶ 16 N₂</code> (<code>n<sub>N₂</sub> = 1.6 × n<sub>NaN₃</sub></code>).',
        3: '<b>Bài 3:</b> Khối khí kín chuyển trạng thái khí quyển: <code>V₂ = V₁ × (P₁ ÷ P₂) × (T₂ ÷ T₁)</code> với <code>T</code> bắt buộc ở đơn vị Kelvin.',
        4: '<b>Bài 4:</b> Nối thông đẳng nhiệt hai bình cứng chứa khí trơ: <code>P<sub>sau</sub> = (P<sub>A</sub>V<sub>A</sub> + P<sub>B</sub>V<sub>B</sub>) ÷ (V<sub>A</sub> + V<sub>B</sub>)</code>.'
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

    107: {
      name: 'Thang Đo Lôgarit pH Sørensen, Chỉ Thị Tự Nhiên Anthocyanin & Cân Bằng Trung Hòa Proton',
      formulaHtml: `
        <div class="math-block">[H⁺] = 10<sup>−pH</sup> &nbsp;&nbsp;;&nbsp;&nbsp; ${H.frac('[H⁺]₂', '[H⁺]₁')} = 10<sup>(pH₁ − pH₂)</sup> &nbsp;&nbsp;;&nbsp;&nbsp; n(H⁺<sub>trung hòa</sub>) = n(OH⁻) + n(HCO₃⁻) + 2n(CO₃²⁻)</div>
      `,
      symbolsHtml: `
        <code>[H⁺]</code>: nồng độ mol của ion hiđro trong dung dịch nước (<code>mol/L</code> hay <code>M</code>); <code>pH</code>: chỉ số độ axit không thứ nguyên (ở <code>25 °C</code>: <code>pH &lt; 7</code> axit, <code>pH = 7</code> trung tính, <code>pH &gt; 7</code> kiềm); <code>n(H⁺<sub>trung hòa</sub>)</code>: dung lượng kháng axit tính theo số mol hoặc milimol proton được trung hòa.
      `,
      operationHtml: `
        Thang <code>pH</code> nén dải biến thiên nồng độ ion <code>H⁺</code> trải rộng hàng chục bậc độ lớn vào thước đo lôgarit cơ số <code>10</code>: mỗi đơn vị <code>pH</code> giảm xuống đồng nghĩa với nồng độ <code>[H⁺]</code> tăng gấp <code>10</code> lần. Các sắc tố <i>anthocyanin</i> trong bắp cải tím là những axit–bazơ liên hợp nhiều nấc tự nhiên nên đổi màu liên tục khắp thang đo (đỏ tươi ở <code>pH ≤ 3</code>, tím hồng ở <code>pH ≈ 5–6</code>, tím ở <code>pH = 7</code>, xanh lam ở <code>pH ≈ 8–9</code>, lục–vàng ở <code>pH ≥ 11</code>). Khi trung hòa axit bằng hỗn hợp bazơ và muối cacbonat, tổng số mol <code>H⁺</code> phản ứng bằng tổng đương lượng nhận proton của từng gốc kiềm.
      `,
      applicationsHtml: `
        Kiểm định dung lượng kháng axit (ANC) của dược phẩm dạ dày <i>Antacid</i> theo Dược điển USP/BP, giám sát mưa axit công nghiệp (<code>pH &lt; 5.6</code>), chiến dịch rải bột đá vôi <code>CaCO₃</code> phục hồi hệ sinh thái hồ Bắc Âu và điều chỉnh pH đất nông nghiệp.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Phối hợp <code>Mg(OH)₂</code> (trung hòa <code>2 H⁺</code>) và <code>NaHCO₃</code> (trung hòa <code>1 H⁺</code>): <code>n(HCl) = 2n(Mg(OH)₂) + n(NaHCO₃)</code>.',
        2: '<b>Bài 2:</b> Độ giảm <code>ΔpH = pH₁ − pH₂</code> kéo nồng độ <code>[H⁺]</code> tăng theo hàm mũ <code>10<sup>ΔpH</sup></code> lần (không phải nhân <code>10 × ΔpH</code>!).',
        3: '<b>Bài 3:</b> Pha loãng axit mạnh gấp <code>10<sup>k</sup></code> lần trong bình định mức (khi <code>pH<sub>sau</sub> ≤ 6</code>) làm <code>pH</code> tăng thêm <code>+k</code> đơn vị.',
        4: '<b>Bài 4:</b> Rải bột đá vôi <code>CaCO₃</code> khử axit hồ nước: <code>CaCO₃ + 2H⁺ ⟶ Ca²⁺ + CO₂↑ + H₂O</code> nên <code>n(CaCO₃) = ([H⁺] × V) ÷ 2</code>.'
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
     SƯ PHẠM SÂU 6 TRỤC & MỞ RỘNG NGHIÊN CỨU CẤP ĐỘ 1 (101, 102, 108, 104, 103, 107, 105, 106)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_1 = {
    101: {
      theoryConditionsHtml: 'Khi tính nguyên tử khối trung bình từ số khối <code>Aᵢ</code>, ta dùng phép xấp xỉ <code>Mᵢ ≈ Aᵢ</code> (sai lệch thực tế do độ hụt khối hạt nhân thường nhỏ hơn <code>0.1%</code>, chỉ cần dùng khối lượng nuclide chính xác đến 4 chữ số thập phân ở các bài thi IChO bậc cao). Bất đẳng thức bền hạt nhân <code>1 ≤ n ÷ p ≤ 1.52</code> chỉ áp dụng cho các đồng vị bền có <code>2 ≤ Z ≤ 82</code> (trừ <code>¹H</code> và <code>³He</code> có <code>n &lt; p</code>).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Phổ khối lượng tỷ số đồng vị (IRMS) hiện nay phân biệt được mật ong hoa tự nhiên với xi-rô đường pha giả chỉ nhờ sai khác vài phần nghìn tỷ lệ đồng vị bền <code>¹³C / ¹²C</code> do hai cơ chế quang hợp thực vật C3 và C4 tạo ra!',
      problems: {
        1: {
          howToThinkHtml: 'Nhìn thấy nguyên tử khối trung bình lẻ <code>M̄ = 35.5</code> nằm kẹp giữa hai số khối nguyên <code>35</code> và <code>37</code> là dấu hiệu đặc trưng của bài toán trung bình cộng có trọng số hai đồng vị; hãy bỏ ngay phản xạ chia đôi <code>50% : 50%</code> để đặt điểm tựa đòn bẩy tại <code>35.5</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn hạt:</b> Với giả thiết clo tự nhiên chỉ gồm hai đồng vị bền và xấp xỉ khối lượng nuclide bằng số khối (<code>Mᵢ ≈ Aᵢ</code>), bảo toàn tổng phần trăm nguyên tử <code>x + y = 100%</code> thu gọn công thức <code>M̄ = (35x + 37y) ÷ 100 = 35.5</code> về một ẩn duy nhất (hoặc cân bằng mô-men đòn bẩy <code>0.5x = 1.5(100 − x)</code>). <b>Kiểm tra biên vật lí:</b> Vì <code>35.5</code> nằm gần mốc <code>35</code> hơn mốc <code>37</code> nên nghiệm bắt buộc thỏa mãn <code>50% &lt; x &lt; 100%</code> (khớp <code>x = 75%</code>).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Brom tự nhiên gồm hai đồng vị bền <code>⁷⁹Br</code> và <code>⁸¹Br</code> với nguyên tử khối trung bình <code>M̄(Br) = 79.91</code>. Hãy dùng quy tắc đòn bẩy nhẩm nhanh phần trăm số nguyên tử của từng đồng vị và giải thích vì sao hai đồng vị brom có tỉ lệ xấp xỉ bằng nhau (<code>~54.5% : 45.5%</code>) chứ không lệch hẳn <code>3 : 1</code> như clo!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Quy tắc đòn bẩy khối phổ:</b> Đặt điểm tựa tại <code>M̄ = 79.91</code> giữa hai mốc <code>A₁ = 79</code> và <code>A₂ = 81</code>, hiệu số khối <code>A₂ − A₁ = 2.00</code>.</li><li><b>Thay số định lượng:</b> Hai cánh tay đòn lần lượt là <code>Δ₁ = 79.91 − 79 = 0.91</code> và <code>Δ₂ = 81 − 79.91 = 1.09</code> (xấp xỉ bằng nhau).</li></ul><div class="math-block">%(⁷⁹Br) = <span class="m-frac"><span class="num">81 − 79.91</span><span class="den">81 − 79</span></span> × 100% = <b>54.5%</b> &nbsp;;&nbsp; %(⁸¹Br) = 100% − 54.5% = <b>45.5%</b></div><p><b>Kiểm chứng hóa học:</b> Vì <code>79.91</code> nằm sát trung điểm <code>80.0</code> (do hai hạt nhân chẵn–lẻ <code>⁷⁹Br, ⁸¹Br</code> có độ bền liên kết hạt nhân tương đương) nên tỉ lệ gần <code>1 : 1</code>, đồng thời <code>0.545 × 79 + 0.455 × 81 = 79.91 amu</code>.</p>'
        },
        2: {
          howToThinkHtml: 'Khi đề bài cho tổng ba loại hạt cơ bản <code>p + n + e = 40</code> kèm chênh lệch hạt mang điện và không mang điện, chìa khóa đầu tiên là khử ngay ẩn <code>e</code> nhờ tính trung hòa điện <code>e = p</code>, sau đó khoanh đỏ cụm từ chỉ phạm vi không gian là "trong hạt nhân" hay "trong toàn nguyên tử".',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn điện tích:</b> Vì nguyên tử kim loại <code>X</code> ở trạng thái trung hòa điện (không phải ion) nên bảo toàn điện tích khóa chặt <code>e = p</code>, đưa tổng hạt về <code>2p + n = 40</code>; xét riêng biên không gian <i>bên trong hạt nhân</i> (chỉ chứa nucleon <code>p, n</code>, tuyệt đối không chứa electron vỏ) ta lập được phương trình thứ hai <code>n − p = 1</code>. <b>Kiểm tra biên hạt nhân:</b> Nghiệm nguyên <code>(p = 13, n = 14)</code> thỏa mãn chặt dải bền Segrè <code>1 ≤ n ÷ p ≈ 1.077 ≤ 1.5</code>, chốt số khối <code>A = p + n = 27</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Nếu đề bài giấu bớt hiệu số <code>n − p = 1</code> và chỉ cho duy nhất dữ kiện "tổng số hạt cơ bản của nguyên tử một kim loại hóa trị III bằng <code>40</code>", hãy dùng bất đẳng thức vùng bền hạt nhân <code>1 ≤ n ÷ p ≤ 1.5</code> (tức <code>S ÷ 3.5 ≤ p ≤ S ÷ 3</code>) để chứng minh vẫn khóa duy nhất được Nhôm (<code>Z = 13, A = 27</code>)!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bất đẳng thức bền hạt nhân:</b> Với nguyên tử trung hòa <code>e = p</code> nên <code>S = 2p + n = 40 ⇒ n = 40 − 2p</code>; thế vào vùng bền Segrè <code>1 ≤ n ÷ p ≤ 1.5</code> (tức <code>p ≤ 40 − 2p ≤ 1.5p</code>).</li><li><b>Chặn miền nghiệm nguyên Z:</b> Giải hệ bất phương trình <code>3p ≤ 40 ≤ 3.5p</code> thu được hai nghiệm nguyên duy nhất <code>p ∈ {12, 13}</code>.</li></ul><div class="math-block"><span class="m-frac"><span class="num">40</span><span class="den">3.5</span></span> ≤ p ≤ <span class="m-frac"><span class="num">40</span><span class="den">3</span></span> ⟺ 11.43 ≤ p ≤ 13.33 ⟹ <b>Z = 13, A = 27 (²⁷Al)</b></div><p><b>Kiểm chứng hóa học:</b> Loại <code>p = 12 (Mg)</code> vì magie thuộc nhóm IIA chỉ có hóa trị II; nghiệm <code>p = 13, n = 14</code> là kim loại Nhôm hóa trị III bền duy nhất trong tự nhiên.</p>'
        },
        3: {
          howToThinkHtml: 'Khi bài toán vừa cho khối lượng mẫu muối tự nhiên vừa hỏi khối lượng riêng của một đồng vị thành phần, hãy tách rạch ròi hai thang quy chiếu: ở thang vĩ mô dùng phân tử khối trung bình <code>M̄(CuSO₄)</code> để đếm tổng số mol <code>Cu</code>, còn ở thang đồng vị phải nhân phần mol riêng của <code>⁶⁵Cu</code> với số khối <code>65</code> của chính nó.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn nguyên tố:</b> Mẫu muối <code>CuSO₄</code> khan tinh khiết có tỉ lệ đồng vị tự nhiên đồng nhất nên phân tử khối trung bình là <code>M̄ = 63.54 + 32 + 64 = 159.54 g/mol</code>, bảo toàn nguyên tố đồng cho <code>n(Cu) = 319.08 ÷ 159.54 = 2.00 mol</code>; từ đòn bẩy khối phổ tách phần mol <code>y(⁶⁵Cu) = (63.54 − 63) ÷ (65 − 63) = 0.27</code> rồi nhân khối lượng mol riêng <code>65 g/mol</code>. <b>Kiểm tra biên khối lượng:</b> <code>m(⁶⁵Cu) = 35.10 g</code> phải nhỏ hơn một nửa tổng khối lượng đồng <code>2.00 × 63.54 = 127.08 g</code> vì đồng vị nặng chiếm thiểu số <code>27% &lt; 50%</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Cho kali tự nhiên coi như chỉ có <code>³⁹K</code>, oxi chỉ có <code>¹⁶O</code>, còn clo gồm hai đồng vị <code>³⁵Cl (75%)</code> và <code>³⁷Cl (25%)</code> với <code>M̄(Cl) = 35.5</code>. Hãy tính phần trăm khối lượng của riêng đồng vị nặng <code>³⁷Cl</code> trong hợp chất kali clorat <code>KClO₃</code> tinh khiết!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phân tử khối trung bình:</b> Xét <code>1.00 mol KClO₃</code> tinh khiết có khối lượng mol trung bình <code>M̄(KClO₃) = 39 + 35.5 + 3 × 16 = 122.5 g/mol</code>.</li><li><b>Tách riêng đồng vị nặng ³⁷Cl:</b> Trong <code>1.00 mol</code> nguyên tử clo có đúng <code>0.25 mol ³⁷Cl</code> (chiếm <code>25%</code> số nguyên tử), ứng với khối lượng riêng <code>0.25 × 37 = 9.25 g</code>.</li></ul><div class="math-block">%m(³⁷Cl) = <span class="m-frac"><span class="num">0.25 × 37</span><span class="den">122.5</span></span> × 100% = <span class="m-frac"><span class="num">37</span><span class="den">490</span></span> × 100% ≈ <b>7.55%</b></div><p><b>Kiểm chứng hóa học:</b> Cộng với <code>%m(³⁵Cl) = (0.75 × 35 ÷ 122.5) × 100% = 21.43%</code> thu được tổng <code>%m(Cl) = 28.98% = 35.5 ÷ 122.5 × 100%</code> khớp tuyệt đối.</p>'
        },
        4: {
          howToThinkHtml: 'Sự hình thành một phân tử hai nguyên tử <code>Cl₂</code> giống hệt phép thử xác suất tung một đồng xu không cân đối (<code>75% : 25%</code>) hai lần độc lập liên tiếp: đừng chỉ đếm 3 mức khối lượng <code>{70, 72, 74}</code>, mà phải liệt kê đủ không gian mẫu 4 cặp có thứ tự <code>(35,35), (35,37), (37,35), (37,37)</code> để không bỏ sót hệ số hoán vị <code>2</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa xác suất thống kê:</b> Giả thiết sự ghép cặp hai nguyên tử clo xảy ra hoàn toàn ngẫu nhiên và độc lập (bỏ qua hiệu ứng đồng vị động học rất nhỏ) cho phép áp dụng khai triển nhị thức Newton <code>(p + q)<sup>2</sup> = p<sup>2</sup> + 2pq + q<sup>2</sup> = 1</code> với <code>p = 0.75</code> và <code>q = 0.25</code>; hai trạng thái hoán vị <code>³⁵Cl–³⁷Cl</code> và <code>³⁷Cl–³⁵Cl</code> suy biến về cùng đỉnh phổ <code>M = 72</code> nên xác suất cộng gộp thành <code>2pq = 37.5%</code>. <b>Kiểm tra biên chuẩn hóa:</b> Tổng ba đỉnh phổ <code>56.25% + 37.50% + 6.25% = 100.00%</code> và <code>M̄(Cl₂) = 71.00 g/mol = 2 × 35.5</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Phân tử hơi brom <code>Br₂</code> được tạo thành ngẫu nhiên từ hai đồng vị bền <code>⁷⁹Br (50%)</code> và <code>⁸¹Br (50%)</code> sẽ xuất hiện trên phổ khối lượng dưới dạng cụm 3 đỉnh phân tử ở các giá trị <code>m/z</code> nào và có tỉ lệ chiều cao cường độ bằng bao nhiêu? (Gợi ý: đối chiếu hàng thứ hai của tam giác Pascal <code>1 : 2 : 1</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tổ hợp khối lượng phân tử m/z:</b> Hai đồng vị <code>⁷⁹Br (p = 0.50)</code> và <code>⁸¹Br (q = 0.50)</code> ghép cặp tạo 3 loại phân tử <code>⁷⁹Br₂</code>, <code>⁷⁹Br⁸¹Br</code> (gồm 2 hoán vị) và <code>⁸¹Br₂</code> tại <code>m/z = 158, 160, 162</code>.</li><li><b>Khai triển nhị thức Newton:</b> Xác suất xuất hiện tỉ lệ theo <code>(p + q)² = p² : 2pq : q² = 0.25 : 0.50 : 0.25</code>.</li></ul><div class="math-block">m/z ∈ {<b>158 ; 160 ; 162</b>} &nbsp;với tỉ lệ cường độ&nbsp; I₁₅₈ : I₁₆₀ : I₁₆₂ = 25% : 50% : 25% = <b>1 : 2 : 1</b></div><p><b>Kiểm chứng hóa học:</b> Bộ 3 vạch đối xứng <code>1 : 2 : 1</code> cách nhau <code>2 amu</code> là vân tay nhận diện hợp chất chứa 2 nguyên tử brom trên phổ MS, với <code>M̄(Br₂) = 0.25(158) + 0.50(160) + 0.25(162) = 160.0</code>.</p>'
        }
      }
    },

    102: {
      theoryConditionsHtml: 'Định luật Bảo toàn Khối lượng chỉ viết dưới dạng đẳng thức trực tiếp khi tính đủ <b>tất cả các pha</b> (rắn, lỏng, khí) vào phương trình cân bằng. Công thức tỉ khối khí <code>d<sub>A/B</sub> = M̄<sub>A</sub> ÷ M̄<sub>B</sub></code> đòi hỏi hai mẫu khí được so sánh ở cùng điều kiện nhiệt độ và áp suất (nơi thể tích mol là như nhau).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Phương pháp Phân tích Nhiệt Trọng lượng (TGA — Thermogravimetric Analysis) đặt mẫu vật liệu lên vi cân điện tử độ nhạy microgam bên trong lò nung lập trình nhiệt độ, ghi liên tục đường cong hụt khối lượng để giải mã chính xác từng nấc tách nước và tách khí <code>CO₂</code>!',
      problems: {
        1: {
          howToThinkHtml: 'Trong hệ chén sứ mở nung đá vôi lẫn tạp chất trơ, câu chữ "khối lượng chất rắn giảm đi đúng <code>13.2 g</code>" chính là cách đề bài trao thẳng cho bạn khối lượng khí <code>CO₂↑</code> thoát ra ngoài không khí mà không cần biết trước khối lượng tạp chất trơ nằm lại.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn khối lượng hai pha:</b> Vì tạp chất trơ bền nhiệt không bay hơi và phản ứng nhiệt phân <code>CaCO₃</code> xảy ra hoàn toàn, Định luật Bảo toàn Khối lượng tách pha cho <code>m(CO₂↑) = Δm<sub>rắn giảm</sub> = 13.2 g</code> (tức <code>0.30 mol = n(CaCO₃)</code>) đồng thời khôi phục mẫu gốc <code>m<sub>đá vôi đầu</sub> = m<sub>rắn sau</sub> + m(CO₂) = 26.8 + 13.2 = 40.0 g</code>. <b>Kiểm tra biên thành phần:</b> Khối lượng <code>CaCO₃</code> nguyên chất <code>30.0 g &lt; 40.0 g</code> và khối lượng <code>CaO</code> sinh ra <code>0.30 × 56 = 16.8 g &lt; 26.8 g</code> (dư đúng <code>10.0 g</code> tạp chất trơ dương hợp lệ).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Vẫn đem nung <code>40.0 g</code> mẫu đá vôi chứa <code>75% CaCO₃</code> (và <code>25%</code> tạp chất trơ) ở Bài 1, nhưng nếu dừng lò nung sớm khi cân thấy khối lượng chất rắn trong chén chỉ mới giảm đi <code>9.9 g</code>, hãy tính hiệu suất nhiệt phân <code>CaCO₃</code> và phần trăm khối lượng <code>CaO</code> trong bã rắn thu được!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bảo toàn khối lượng tách pha:</b> Mẫu đầu <code>40.0 g</code> chứa <code>30.0 g CaCO₃ (0.30 mol)</code>; độ giảm khối lượng rắn chính là khí thoát ra: <code>m(CO₂) = 9.9 g ⇒ n(CO₂) = 9.9 ÷ 44 = 0.225 mol = n(CaCO₃ pư)</code>.</li><li><b>Thành phần bã rắn sau nung:</b> Khối lượng bã rắn còn <code>40.0 − 9.9 = 30.1 g</code>, chứa <code>m(CaO) = 0.225 × 56 = 12.6 g</code>.</li></ul><div class="math-block">H = <span class="m-frac"><span class="num">0.225</span><span class="den">0.30</span></span> × 100% = <b>75.0%</b> &nbsp;;&nbsp; %m(CaO) = <span class="m-frac"><span class="num">12.6</span><span class="den">30.1</span></span> × 100% ≈ <b>41.86%</b></div><p><b>Kiểm chứng hóa học:</b> Bã rắn gồm <code>12.6 g CaO + 7.5 g CaCO₃ dư + 10.0 g tạp trơ = 30.1 g</code> (khép kín hoàn toàn cân bằng vật chất).</p>'
        },
        2: {
          howToThinkHtml: 'Hai kim loại chưa biết tỉ lệ trộn nhưng cùng hòa tan hết vào một axit mạnh giải phóng khí <code>H₂↑</code>: tuyệt đối đừng vội giải hệ tìm từng kim loại, hãy nhìn thẳng vào luồng bảo toàn của nguyên tử <code>H</code> chuyển thành <code>H₂</code> và lượng gốc <code>Cl⁻</code> để lại gắn vào khung kim loại.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn nguyên tố H – Cl:</b> Điều kiện kim loại tan hoàn toàn trong <code>HCl</code> dư và cô cạn trong khí trơ đảm bảo <code>HCl</code> dư bay hơi sạch, không có <code>O₂</code> oxi hóa <code>FeCl₂</code>; bảo toàn nguyên tố Hiđro khóa chặt <code>n(HCl<sub>pư</sub>) = 2n(H₂) = 0.60 mol = n(Cl⁻<sub>muối</sub>)</code>, suy ra công thức tổng quát <code>m<sub>muối khan</sub> = m<sub>KL</sub> + 35.5 × 2n(H₂) = 10.4 + 71 × 0.30 = 31.7 g</code>. <b>Kiểm tra biên hỗn hợp:</b> Khối lượng mol trung bình hai kim loại hóa trị II là <code>M̄ = 10.4 ÷ 0.30 ≈ 34.67 g/mol ∈ (24 ; 56)</code>, khẳng định số mol <code>Mg, Fe</code> đều dương.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Hãy chứng minh công thức tổng quát tính nhanh khối lượng muối sunfat khan <code>m<sub>muối</sub> = m<sub>KL</sub> + 96 × n(H₂)</code> khi hòa tan hoàn toàn <code>m<sub>KL</sub></code> gam hỗn hợp 4 kim loại bất kỳ <code>(Mg, Al, Zn, Fe)</code> trong dung dịch <code>H₂SO₄</code> loãng vừa đủ thu được <code>n(H₂)</code> mol khí hiđro!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bảo toàn nguyên tố H và gốc SO₄²⁻:</b> Dù kim loại có hóa trị II (<code>Mg, Zn, Fe</code>) hay hóa trị III (<code>Al</code>), mọi nguyên tử H của axit <code>H₂SO₄</code> phản ứng đều chuyển hết vào khí <code>H₂↑</code> nên <code>n(H₂SO₄ pư) = n(H₂) = n(SO₄²⁻ trong muối)</code>.</li><li><b>Cộng khối lượng cấu tử muối khan:</b> Muối sunfat khan chỉ gồm tổng cation kim loại và anion <code>SO₄²⁻ (M = 96 g/mol)</code>.</li></ul><div class="math-block">m<sub>muối khan</sub> = m<sub>KL</sub> + m(SO₄²⁻) = <b>m<sub>KL</sub> + 96 × n(H₂)</b> &nbsp;(gam)</div><p><b>Kiểm chứng hóa học:</b> Đối chiếu bằng Bảo toàn Khối lượng toàn phương trình <code>m<sub>KL</sub> + 98n(H₂) = m<sub>muối</sub> + 2n(H₂)</code> cũng rút gọn chính xác về <code>m<sub>muối</sub> = m<sub>KL</sub> + 96n(H₂)</code> độc lập với tỉ lệ các kim loại.</p>'
        },
        3: {
          howToThinkHtml: 'Biết tổng số mol và tỉ khối của hỗn hợp hai khí đối với <code>H₂</code> chính là biết tổng số phân tử và khối lượng mol trung bình của một phân tử hỗn hợp; bạn có thể lập hệ tuyến tính hai ẩn hoặc tách phần lõi chung <code>CO (28)</code> để tính thẳng phần nguyên tử <code>O (16)</code> dôi thêm trong <code>CO₂</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa định luật Avogadro:</b> Hai khí <code>CO</code> (<code>M = 28</code>) và <code>CO₂</code> (<code>M = 44</code>) không phản ứng với nhau và được đo tỉ khối ở cùng nhiệt độ, áp suất với phân tử hai nguyên tử <code>H₂</code> (<code>M = 2 g/mol</code>), cho <code>M̄<sub>X</sub> = 20 × 2 = 40 g/mol</code> và tổng khối lượng <code>m<sub>X</sub> = 0.80 × 40 = 32.0 g</code>; cân bằng đòn bẩy <code>n(CO₂) : n(CO) = (40 − 28) : (44 − 40) = 3 : 1</code> chốt <code>n(CO₂) = 0.60 mol</code>. <b>Kiểm tra biên:</b> Vì <code>M̄<sub>X</sub> = 40 ∈ (28 ; 44)</code> nằm gần <code>44</code> gấp ba lần <code>28</code> nên <code>m(CO₂) = 26.4 g</code> chiếm phần lớn tổng <code>32.0 g</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Cần bơm trộn thêm bao nhiêu mol khí cacbon monoxit <code>CO</code> (hoặc hỗn hợp bất kỳ của <code>CO</code> và <code>N₂</code>) vào bình chứa sẵn <code>0.80 mol</code> hỗn hợp khí <code>X</code> ở Bài 3 để tỉ khối của hỗn hợp khí mới đối với <code>H₂</code> giảm từ <code>20</code> xuống đúng bằng <code>18</code>?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính bất biến phân tử khối khí thêm:</b> Cả <code>CO</code> và <code>N₂</code> đều có cùng khối lượng mol <code>M₀ = 28 g/mol</code>, nên mọi hỗn hợp của chúng đều đóng vai trò một khí đơn nhất <code>M₀ = 28 g/mol</code>.</li><li><b>Quy tắc đòn bẩy số mol:</b> Hỗn hợp đầu <code>X</code> có <code>n_X = 0.80 mol, M̄_X = 40 g/mol</code>; hỗn hợp đích có <code>M̄_mới = 18 × 2 = 36 g/mol</code>, gọi <code>x</code> là số mol khí bơm thêm.</li></ul><div class="math-block"><span class="m-frac"><span class="num">x</span><span class="den">0.80</span></span> = <span class="m-frac"><span class="num">40 − 36</span><span class="den">36 − 28</span></span> = <span class="m-frac"><span class="num">4</span><span class="den">8</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> ⟹ x = <b>0.40 mol</b></div><p><b>Kiểm chứng hóa học:</b> Khối lượng mol trung bình sau trộn là <code>(0.80 × 40 + 0.40 × 28) ÷ (0.80 + 0.40) = 43.2 ÷ 1.20 = 36.0 g/mol</code>, cho tỉ khối với <code>H₂</code> đúng bằng <code>18.0</code>.</p>'
        },
        4: {
          howToThinkHtml: 'Khi gặp hỗn hợp gồm tới 3 oxit sắt <code>(FeO, Fe₃O₄, Fe₂O₃)</code> mà đề bài chỉ cho đúng 2 con số khối lượng, chắc chắn đáp số phải là một bất biến độc lập với tỉ lệ từng oxit — hãy quy đổi ngay toàn bộ hỗn hợp oxit về hai nguyên tố cấu tạo gốc là <code>Fe</code> và <code>O</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa quy đổi nguyên tố:</b> Vì hỗn hợp <code>Y (22.4 g)</code> chỉ chứa các oxit sắt (không còn <code>Fe</code> kim loại dư sinh <code>H₂</code>) và tan vừa đủ trong <code>HCl</code> tạo muối clorua cùng <code>H₂O</code> (không sinh khí), bảo toàn khối lượng tách riêng <code>m(O) = 22.4 − 16.8 = 5.6 g</code> (<code>0.35 mol O</code>), còn bảo toàn nguyên tố O và H trong <code>O<sub>(oxit)</sub> + 2H⁺ ⟶ H₂O</code> khóa chặt <code>n(HCl) = 2n(O) = 0.70 mol ⟹ V = 350 mL</code>. <b>Kiểm tra biên hóa trị sắt:</b> Tỉ số <code>n(O) ÷ n(Fe) = 0.35 ÷ 0.30 ≈ 1.167 ∈ [1.0 ; 1.5]</code> nằm trọn giữa <code>FeO</code> và <code>Fe₂O₃</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Cũng từ dung dịch thu được sau khi hòa tan vừa đủ <code>22.4 g</code> hỗn hợp oxit <code>Y</code> bằng <code>350 mL</code> dung dịch <code>HCl 2.0 M</code> ở Bài 4, nếu đem cô cạn hoàn toàn trong môi trường không có không khí thì thu được bao nhiêu gam hỗn hợp hai muối <code>FeCl₂</code> và <code>FeCl₃</code> khan?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bảo toàn nguyên tố Fe và Cl:</b> Trong Bài 4, <code>22.4 g</code> hỗn hợp oxit <code>Y</code> chứa <code>m(Fe) = 16.8 g</code> và <code>n(O) = 0.35 mol</code>, hòa tan vừa đủ trong <code>0.350 L × 2.0 M = 0.70 mol HCl</code> nên toàn bộ <code>0.70 mol Cl⁻</code> đi vào muối khan.</li><li><b>Thay số tính tổng khối lượng hai muối:</b> Cô cạn trong khí trơ không làm oxi hóa <code>FeCl₂</code> và đuổi sạch <code>0.35 mol H₂O</code>.</li></ul><div class="math-block">m<sub>muối khan</sub> = m(Fe) + m(Cl⁻) = 16.8 + 0.70 × 35.5 = 16.8 + 24.85 = <b>41.65 g</b></div><p><b>Kiểm chứng hóa học:</b> Kiểm tra độc lập bằng Bảo toàn Khối lượng: <code>m<sub>oxit</sub> + m(HCl) − m(H₂O) = 22.4 + 0.70 × 36.5 − 0.35 × 18 = 41.65 g</code> (trùng khít 100%).</p>'
        }
      }
    },

    108: {
      theoryConditionsHtml: 'Phương trình khí lý tưởng <code>PV = nRT</code> và Định luật Dalton đòi hỏi: (1) nhiệt độ bắt buộc quy đổi sang thang nhiệt động tuyệt đối Kelvin <code>T(K) = t(°C) + 273.15</code> (hoặc <code>+ 273</code> theo quy ước đề); (2) ở phép thu khí đẩy nước, chỉ được lấy <code>P<sub>trong ống</sub> = P<sub>khí quyển</sub></code> khi đã san bằng hai mặt thoáng trong và ngoài ống và phải trừ đi áp suất hơi nước bão hòa tại nhiệt độ thí nghiệm; (3) công thức trộn bình <code>P<sub>sau</sub>V<sub>tổng</sub> = ∑PᵢVᵢ</code> chỉ áp dụng khi các khí <b>không phản ứng hóa học</b> với nhau và nhiệt độ giữ không đổi.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Các thế hệ túi khí ô tô hiện đại đang chuyển dần từ <code>NaN₃</code> sang các nhiên liệu sinh khí giàu nitơ không độc thế hệ mới như <i>guanidin nitrat</i> <code>C(NH₂)₃NO₃</code> phối hợp với đồng(II) nitrat bazơ — sinh ra gần như 100% khí <code>N₂, H₂O, CO₂</code> sạch ở nhiệt độ thấp hơn mà không hề tạo ra trung gian kim loại kiềm <code>Na</code> nguy hiểm!',
      problems: {
        1: {
          howToThinkHtml: 'Thấy cụm từ thực nghiệm "thu khí bằng phương pháp đẩy nước" trong ống Eudiometer đã san bằng mực nước là lập tức gạch chân giá trị áp suất hơi nước bão hòa <code>P(H₂O)</code> để thực hiện phép trừ Dalton tìm áp suất khí khô trước khi chạm vào phương trình <code>PV = nRT</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa Dalton – Clapeyron:</b> San bằng mực nước trong ống đo với mặt thoáng chậu đảm bảo cân bằng thủy tĩnh <code>P<sub>tổng</sub> = P<sub>kq</sub> = 786.7 mmHg</code>; vì khí thu trên mặt nước luôn bão hòa hơi nước ở <code>27 °C (300 K)</code>, Định luật Dalton tách riêng áp suất oxi khô <code>P(O₂) = 786.7 − 26.7 = 760.0 mmHg = 1.000 atm</code>, thay vào <code>n = PV ÷ (RT) = 0.615 ÷ (0.0820 × 300) = 0.0250 mol = 25 mmol</code>. <b>Kiểm tra biên:</b> Nếu quên trừ hơi nước sẽ tính dư <code>26.7 ÷ 760 ≈ 3.5%</code> số mol khí thực tế.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu lượng khí <code>O₂</code> khô thu được trong ống Eudiometer ở Bài 1 (<code>25.0 mmol</code>) được điều chế từ phản ứng nhiệt phân thuốc tím <code>2KMnO₄ ⟶ K₂MnO₄ + MnO₂ + O₂↑</code> với hiệu suất thực tế đạt <code>80%</code>, học sinh đã phải cân bao nhiêu gam <code>KMnO₄</code> tinh khiết ban đầu (cho <code>K = 39, Mn = 55, O = 16</code>)?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tỉ lượng phương trình có hiệu suất:</b> Theo phương trình <code>2KMnO₄</code> <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> <code>K₂MnO₄ + MnO₂ + O₂↑</code>, để sinh <code>n(O₂) = 25.0 mmol = 0.0250 mol</code> cần lượng lý thuyết <code>n(KMnO₄)<sub>lt</sub> = 2 × 0.0250 = 0.0500 mol</code>.</li><li><b>Hiệu chỉnh hiệu suất thực tế H = 80%:</b> Với <code>M(KMnO₄) = 39 + 55 + 64 = 158 g/mol</code>, lượng thuốc tím thực tế phải lấy lớn hơn lý thuyết theo tỉ số <code>1 ÷ 0.80</code>.</li></ul><div class="math-block">m(KMnO₄) = <span class="m-frac"><span class="num">0.0500 mol</span><span class="den">0.80</span></span> × 158 g/mol = 0.0625 × 158 = <b>9.875 g</b> &nbsp;(≈ <b>9.88 g</b>)</div><p><b>Kiểm chứng hóa học:</b> Nhiệt phân <code>9.875 g KMnO₄ (62.5 mmol)</code> đạt hiệu suất <code>80%</code> có <code>50.0 mmol</code> phân hủy, giải phóng đúng <code>25.0 mmol O₂</code> khô.</p>'
        },
        2: {
          howToThinkHtml: 'Trong bài toán dây chuyền phản ứng nối tiếp có chất trung gian hoạt động mạnh như kim loại <code>Na</code> nóng chảy, tuyệt đối không dừng lại ở phản ứng sơ cấp mà phải kiểm tra xem phản ứng tiêu hủy chất trung gian ở bước 2 có giải phóng thêm cùng loại khí mục tiêu <code>N₂↑</code> hay không!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tỉ lượng chuỗi nối tiếp:</b> Vì cả hai phản ứng nổ rắn đều xảy ra hoàn toàn và chất oxi hóa <code>KNO₃</code> lấy dư nên toàn bộ <code>2.00 mol Na</code> trung gian từ <code>2.00 mol NaN₃ (130 g)</code> chuyển hóa hết ở phản ứng thứ hai; tổ hợp khử <code>Na</code> theo <code>5 × (1) + (2)</code> cho phương trình gộp <code>10NaN₃ + 2KNO₃ ⟶ K₂O + 5Na₂O + 16N₂↑</code>, suy ra <code>n<sub>tổng</sub>(N₂) = 1.6 × 2.00 = 3.20 mol</code> và <code>V = 3.20 × 24.5 = 78.4 L</code>. <b>Kiểm tra biên bảo toàn N:</b> <code>3.20 mol N₂</code> ứng với <code>6.40 mol N</code> (gồm <code>6.00 mol</code> từ azit và <code>0.40 mol</code> từ nitrat, lớn hơn <code>73.5 L</code> khi quên bậc 2).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Trong bộ tạo khí túi khí ô tô nạp <code>130 g NaN₃</code> ở Bài 2, các kỹ sư cần trộn tối thiểu bao nhiêu gam <code>KNO₃</code> (<code>K = 39, N = 14, O = 16</code>) để khử vừa hết toàn bộ kim loại <code>Na</code> sinh ra, và tiếp theo cần tối thiểu bao nhiêu gam bột thạch anh <code>SiO₂</code> nếu mọi oxit kim loại kiềm đều được khóa về muối <code>M₂SiO₃</code>?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bước khử kim loại Na bằng KNO₃:</b> Từ <code>130 g</code> natri azit (<code>2.00 mol</code>) sinh ra <code>2.00 mol Na</code>; theo <code>10Na + 2KNO₃</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>K₂O + 5Na₂O + N₂↑</code> cần <code>n(KNO₃) = 0.40 mol</code> (<code>M = 101 g/mol</code>), tạo <code>0.20 mol K₂O</code> và <code>1.00 mol Na₂O</code>.</li><li><b>Bước khóa silicat bằng SiO₂:</b> Mỗi mol oxit <code>M₂O</code> cần <code>1 mol SiO₂ (M = 60 g/mol)</code> tạo <code>M₂SiO₃</code> nên <code>n(SiO₂) = 0.20 + 1.00 = 1.20 mol</code>.</li></ul><div class="math-block">m(KNO₃)<sub>min</sub> = 0.40 × 101 = <b>40.4 g</b> &nbsp;;&nbsp; m(SiO₂)<sub>min</sub> = 1.20 × 60 = <b>72.0 g</b></div><p><b>Kiểm chứng hóa học:</b> Toàn bộ <code>2.00 mol Na</code> và <code>0.40 mol K</code> chuyển hết thành <code>1.00 mol Na₂SiO₃ + 0.20 mol K₂SiO₃</code> rắn bền, không còn kim loại kiềm hay bụi oxit ăn mòn.</p>'
        },
        3: {
          howToThinkHtml: 'Khi khối khí kín chuyển trạng thái đồng thời cả áp suất lẫn nhiệt độ từ mặt đất lên tầng bình lưu, hãy viết <code>V₂</code> thành <code>V₁</code> nhân với hai tỉ số không thứ nguyên <code>(P₁ ÷ P₂) × (T₂ ÷ T₁)</code> rồi tự hỏi riêng từng nhân tố làm bóng phình ra (<code>&gt; 1</code>) hay co bớt lại (<code>&lt; 1</code>) để chống đảo lộn tử – mẫu.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phương trình Boyle – Charles:</b> Vỏ bóng đàn hồi tự do không rò rỉ giữ lượng khí heli <code>n</code> không đổi và cân bằng áp suất trong – ngoài tại mọi độ cao, nên thương số trạng thái <code>PV ÷ T = nR</code> là bất biến trên thang nhiệt độ tuyệt đối Kelvin: <code>V₂ = 4.00 × (100 ÷ 20.0) × (225 ÷ 300) = 4.00 × 5.00 × 0.750 = 15.0 m³</code>. <b>Kiểm tra biên nhiệt động:</b> Thể tích thực <code>15.0 m³</code> bắt buộc lớn hơn <code>4.00 m³</code> (do áp suất giảm mạnh 5 lần) nhưng nhỏ hơn mức giãn đẳng nhiệt <code>20.0 m³</code> (do tầng bình lưu lạnh hơn mặt đất).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu màng cao su siêu đàn hồi của quả bóng thám không ở Bài 3 sẽ bị căng đứt và phát nổ khi thể tích giãn chạm ngưỡng cực đại <code>V₃ = 24.0 m³</code>, hỏi khi bóng bay tiếp lên tầng cao có nhiệt độ <code>T₃ = 216 K</code> thì bóng sẽ nổ tại độ cao có áp suất khí quyển <code>P₃</code> bằng bao nhiêu <code>kPa</code>?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phương trình trạng thái khối khí kín:</b> Lượng khí heli trong bóng bảo toàn (<code>n = const</code>) nên thương số <code>P₁V₁ ÷ T₁ = P₃V₃ ÷ T₃</code> giữ không đổi từ mặt đất (<code>100 kPa, 4.00 m³, 300 K</code>) tới độ cao phát nổ.</li><li><b>Thay số tại ngưỡng nổ:</b> Thế <code>V₃ = 24.0 m³</code> và <code>T₃ = 216 K</code> để rút ra áp suất khí quyển <code>P₃</code>.</li></ul><div class="math-block">P₃ = P₁ × <span class="m-frac"><span class="num">V₁</span><span class="den">V₃</span></span> × <span class="m-frac"><span class="num">T₃</span><span class="den">T₁</span></span> = 100 × <span class="m-frac"><span class="num">4.00</span><span class="den">24.0</span></span> × <span class="m-frac"><span class="num">216</span><span class="den">300</span></span> = <b>12.0 kPa</b></div><p><b>Kiểm chứng hóa học:</b> Áp suất <code>12.0 kPa (&lt; 20.0 kPa)</code> tương ứng tầng bình lưu cao ~<code>15 km</code>; kiểm tra <code>P₃V₃ ÷ T₃ = (12.0 × 24.0) ÷ 216 = 4/3 = (100 × 4.00) ÷ 300</code> khớp tuyệt đối.</p>'
        },
        4: {
          howToThinkHtml: 'Khi mở khóa nối thông hai bình cầu thủy tinh cứng chứa hai khí trơ đặt trong cùng bể điều nhiệt, đừng bao giờ cộng thẳng hai áp suất ban đầu (vì chúng đo trên hai thể tích riêng biệt!), mà hãy giãn đẳng nhiệt từng khí ra toàn bộ thể tích chung <code>V<sub>A</sub> + V<sub>B</sub></code> hoặc bảo toàn tổng tích số <code>P × V</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn mol khí đẳng nhiệt:</b> Hai khí <code>N₂</code> và <code>Ar</code> hoàn toàn trơ hóa học với nhau, bình cầu cứng giữ tổng thể tích sau mở khóa cố định <code>V<sub>tổng</sub> = 3.0 + 5.0 = 8.0 L</code> và bể điều nhiệt giữ <code>T = const</code>; bảo toàn tổng số mol <code>n<sub>sau</sub> = n<sub>A</sub> + n<sub>B</sub></code> nhân với <code>RT</code> biến thành bảo toàn tích áp-thể tích <code>P<sub>sau</sub>(V<sub>A</sub> + V<sub>B</sub>) = P<sub>A</sub>V<sub>A</sub> + P<sub>B</sub>V<sub>B</sub> = 12.0 + 8.0 = 20.0 atm·L ⟹ P<sub>sau</sub> = 2.50 atm</code>. <b>Kiểm tra biên trọng số:</b> Vì bình <code>B (5.0 L, 1.6 atm)</code> lớn hơn bình <code>A (3.0 L, 4.0 atm)</code> nên <code>P<sub>sau</sub> = 2.50 atm</code> bắt buộc nằm kẹp trong khoảng <code>1.6 atm &lt; P<sub>sau</sub> &lt; 2.80 atm</code> (thấp hơn trung bình cộng <code>2.80 atm</code>!).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Cũng hai bình cầu cứng <code>A (3.0 L, 4.0 atm)</code> và <code>B (5.0 L, 1.6 atm)</code> nhúng trong bể điều nhiệt ở nhiệt độ <code>T</code>, nhưng nếu bình <code>A</code> chứa khí <code>NH₃</code> còn bình <code>B</code> chứa khí <code>HCl</code> (khi mở khóa phản ứng hoàn toàn <code>NH₃(k) + HCl(k) ⟶ NH₄Cl(r)</code> có thể tích bụi rắn không đáng kể), áp suất khí còn lại trong hệ bằng bao nhiêu <code>atm</code>?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>So sánh lượng chất qua tích đẳng nhiệt P·V:</b> Ở cùng nhiệt độ <code>T</code>, số mol tỉ lệ thuận với <code>P·V</code>: bình A chứa <code>(PV)<sub>NH₃</sub> = 4.0 × 3.0 = 12.0 atm·L</code>, lớn hơn bình B chứa <code>(PV)<sub>HCl</sub> = 1.6 × 5.0 = 8.0 atm·L</code>.</li><li><b>Tính áp suất khí dư sau phản ứng:</b> Phản ứng <code>NH₃(k) + HCl(k)</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>NH₄Cl(r)</code> tiêu thụ hết <code>HCl</code>, còn dư <code>NH₃</code> ứng với <code>12.0 − 8.0 = 4.0 atm·L</code> chiếm tổng thể tích <code>V = 3.0 + 5.0 = 8.0 L</code>.</li></ul><div class="math-block">P<sub>sau</sub> = <span class="m-frac"><span class="num">(PV)<sub>NH₃</sub> − (PV)<sub>HCl</sub></span><span class="den">V<sub>A</sub> + V<sub>B</sub></span></span> = <span class="m-frac"><span class="num">12.0 − 8.0</span><span class="den">3.0 + 5.0</span></span> = <b>0.50 atm</b> &nbsp;(khí NH₃ dư)</div><p><b>Kiểm chứng hóa học:</b> Vì 4/5 tổng số mol khí ban đầu đã kết tinh thành khói trắng <code>NH₄Cl(r)</code> thể tích không đáng kể nên áp suất giảm sâu từ <code>2.50 atm</code> (khi trộn khí trơ) xuống còn đúng <code>0.50 atm</code>.</p>'
        }
      }
    },

    104: {
      theoryConditionsHtml: 'Công thức nhiệt lượng kế <code>Q = m·c·ΔT</code> giả thiết hệ cách nhiệt hoàn toàn với môi trường ngoài (đoạn nhiệt) và dung dịch được khuấy đều để đạt cân bằng nhiệt tức thời. Công thức tốc độ <code>v̄ = |ΔC| ÷ Δt</code> cho giá trị <i>tốc độ trung bình</i> trên khoảng thời gian <code>Δt</code> (thực tế tốc độ tức thời giảm dần theo thời gian khi nồng độ chất tham gia vơi đi).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Các enzyme sinh học trong cơ thể người là những chất xúc tác siêu việt nhất tự nhiên: enzyme <i>catalase</i> trong gan và hồng cầu hạ thấp năng lượng hoạt hóa phân hủy <code>H₂O₂</code> độc hại mạnh đến mức một phân tử enzyme xử lý tới <code>40 triệu</code> phân tử <code>H₂O₂</code> mỗi giây ở thân nhiệt <code>37 °C</code>!',
      problems: {
        1: {
          howToThinkHtml: 'Trước mọi bài toán nhiệt lượng kế, thao tác đầu tiên là phân biệt hệ quy chiếu dấu: <code>ΔH = −65 kJ/mol &lt; 0</code> nghĩa là hóa năng nội tại của chất giảm đi để phóng thích nhiệt năng ra nước xung quanh, khiến nước trong cốc xốp bắt buộc nóng lên (<code>ΔT &gt; 0</code>).',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn năng lượng đoạn nhiệt:</b> Nước lấy dư đảm bảo <code>5.6 g CaO</code> (<code>0.10 mol</code>) là chất giới hạn phản ứng hết 100%, và cốc xốp cách nhiệt lý tưởng giữ toàn bộ nhiệt tỏa ra ở lại trong hệ (<code>ΔH<sub>hóa</sub> + C·ΔT = 0</code>); với đơn vị năng lượng đã đồng bộ sẵn ở <code>kJ</code>, ta có <code>Q<sub>tỏa</sub> = 0.10 × 65 = 6.5 kJ</code> và <code>ΔT = 6.5 ÷ 0.50 = 13 °C</code>. <b>Kiểm tra biên thứ nguyên:</b> Tích <code>C × ΔT = 0.50 kJ/°C × 13 °C = +6.5 kJ</code> triệt tiêu chính xác với biến thiên hóa năng <code>−6.5 kJ</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu thay <code>5.6 g</code> bột vôi sống <code>CaO</code> bằng <code>7.4 g</code> bột vôi tôi <code>Ca(OH)₂</code> (cùng chứa <code>0.10 mol</code> nguyên tố Ca) bỏ vào nhiệt lượng kế cốc xốp ở Bài 1 thì nhiệt độ của hệ có tăng thêm <code>13 °C</code> như trên không? Hãy giải thích dựa trên bản chất liên kết hóa học đã chuyển hóa!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Kết luận nhiệt độ:</b> Nhiệt độ của hệ <b>KHÔNG tăng thêm <code>13 °C</code></b> mà hầu như không đổi (tăng chưa tới <code>0.5 °C</code>, ngay cả khi tan hết lý thuyết cũng chỉ tỏa <code>~1.67 kJ</code> nhỏ hơn nhiều so với <code>6.5 kJ</code> của <code>CaO</code>).</li><li><b>Giải thích từ bản chất liên kết:</b> Ở Bài 1, nhiệt lượng lớn <code>−65 kJ/mol</code> sinh ra do <b>phản ứng hóa học</b> <code>O²⁻ + H₂O</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>2OH⁻</code> hình thành các liên kết cộng hóa trị <code>O–H</code> rất bền.</li></ul><div class="math-block">Ca(OH)₂(r) <span class="chem-arrow"><span class="cond">H₂O</span><span class="arr">⇌</span></span> Ca²⁺(dd) + 2OH⁻(dd) &nbsp;&nbsp; (<b>ΔT ≪ 13 °C</b>, chỉ có quá trình hòa tan vật lý, S ≈ 0.17 g/100 g H₂O)</div><p><b>Kiểm chứng hóa học:</b> Trong bột vôi tôi <code>Ca(OH)₂</code>, các liên kết <code>O–H</code> đã hình thành xong từ trước và độ tan trong nước cực thấp nên không còn nguồn hóa năng tôi vôi để giải phóng.</p>'
        },
        2: {
          howToThinkHtml: 'Ngay khi nhìn thấy <code>ΔH = +25.0 kJ/mol</code> đi kèm nhiệt dung riêng <code>c = 4.0 J/(g·°C)</code>, hãy bật ngay hai chốt an toàn: một là nhân <code>1000</code> để đồng bộ <code>kJ</code> về <code>J</code> trước khi chia, hai là dấu dương <code>ΔH &gt; 0</code> biểu thị quá trình thu nhiệt rút năng lượng từ nước làm túi chườm lạnh đi so với <code>24.0 °C</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng enthalpy hòa tan:</b> Túi chườm coi như hệ đoạn nhiệt kín có tổng khối lượng dung dịch sau hòa tan đã cho sẵn là <code>m<sub>dd</sub> = 250 g</code> (không cộng lặp <code>16.0 g</code> muối!); với <code>n(NH₄NO₃) = 16.0 ÷ 80 = 0.20 mol</code>, lượng nhiệt mạng tinh thể hấp thụ là <code>Q<sub>thu</sub> = 0.20 × 25 000 = 5000 J</code>, chia cho tổng nhiệt dung <code>m<sub>dd</sub>c = 250 × 4.0 = 1000 J/°C</code> cho độ hạ nhiệt <code>ΔT = 5.0 °C</code> và <code>T<sub>cuối</sub> = 24.0 − 5.0 = 19.0 °C</code>. <b>Kiểm tra biên vật lí:</b> Nhiệt độ túi chườm lạnh bắt buộc thấp hơn nhiệt độ phòng (<code>19.0 °C &lt; 24.0 °C</code>) và trên điểm đóng băng của dung dịch.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Để chế tạo một túi chườm lạnh chấn thương thể thao chứa tổng cộng <code>250 g</code> dung dịch sau hòa tan (<code>c = 4.0 J/(g·°C)</code>) có khả năng hạ sâu nhiệt độ từ nhiệt độ phòng <code>24.0 °C</code> xuống mức mát lạnh điều trị chuẩn <code>9.0 °C</code>, nhà sản xuất cần đóng gói bao nhiêu gam muối <code>NH₄NO₃</code> khan vào ngăn trong?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Nhiệt lượng cần rút khỏi dung dịch:</b> Để hạ nhiệt độ <code>m<sub>dd</sub> = 250 g</code> dung dịch (<code>c = 4.0 J/(g·°C)</code>) từ <code>24.0 °C</code> xuống <code>9.0 °C</code> (<code>ΔT = 15.0 °C</code>), lượng nhiệt cần hấp thụ là <code>Q<sub>thu</sub> = 250 × 4.0 × 15.0 = 15,000 J = 15.0 kJ</code>.</li><li><b>Quy đổi lượng muối NH₄NO₃:</b> Với <code>ΔH = +25.0 kJ/mol</code> và <code>M(NH₄NO₃) = 80.0 g/mol</code>, số mol muối cần hòa tan là <code>n = 15.0 ÷ 25.0 = 0.60 mol</code>.</li></ul><div class="math-block">m(NH₄NO₃) = <span class="m-frac"><span class="num">15.0 kJ</span><span class="den">25.0 kJ/mol</span></span> × 80.0 g/mol = 0.60 × 80.0 = <b>48.0 g</b> &nbsp;(đi kèm 202.0 g H₂O)</div><p><b>Kiểm chứng hóa học:</b> Độ giảm nhiệt độ <code>15.0 °C</code> gấp đúng <code>3</code> lần Bài 2 (<code>5.0 °C</code>) nên lượng muối <code>48.0 g = 3 × 16.0 g</code>, và tỉ lệ <code>48 g / 202 g H₂O</code> vẫn tan hoàn toàn ở <code>9 °C</code> (<code>S₉ ≈ 145 g/100 g H₂O</code>).</p>'
        },
        3: {
          howToThinkHtml: 'Trong thực nghiệm động học đo thể tích hoặc số mol sản phẩm khí <code>O₂↑</code> thoát ra để suy ra tốc độ tiêu thụ chất tham gia <code>H₂O₂</code> trong dung dịch, chiếc cầu nối bắt buộc là tỉ lệ hệ số hợp thức <code>2 : 1</code> trên phương trình cân bằng kết hợp chia chuẩn cho thể tích dung dịch tính bằng Lít.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa định nghĩa tốc độ trung bình:</b> Coi thể tích dung dịch không đổi ở <code>V = 100 mL = 0.10 L</code> trong suốt <code>Δt = 40 s</code> đầu; từ phương trình xúc tác <code>2H₂O₂ ⟶ 2H₂O + O₂↑</code>, lượng chất tham gia đã tiêu thụ gấp đôi lượng khí thoát ra <code>n(H₂O₂) = 2 × 0.030 = 0.060 mol</code>, suy ra độ giảm nồng độ <code>|ΔC| = 0.060 ÷ 0.10 = 0.60 mol/L</code> và tốc độ trung bình <code>v̄(H₂O₂) = 0.60 ÷ 40 = 0.015 mol/(L·s)</code>. <b>Kiểm tra biên tỉ lượng:</b> Tốc độ chung của phản ứng là <code>v̄ = v̄(O₂) ÷ 1 = 0.0075 mol/(L·s) = v̄(H₂O₂) ÷ 2</code> (nhất quán 100%).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu giữ nguyên nhiệt độ và theo dõi tiếp bình phản ứng ở Bài 3 trong khoảng <code>40 giây</code> kế tiếp (từ giây thứ 40 đến giây thứ 80), số mol khí <code>O₂</code> thoát thêm ra sẽ lớn hơn, bằng hay nhỏ hơn <code>0.030 mol</code>? Hãy giải thích dựa trên định luật tác dụng khối lượng theo nồng độ <code>H₂O₂</code> còn lại!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>So sánh định lượng:</b> Số mol khí <code>O₂</code> thoát thêm trong <code>40 giây</code> kế tiếp (từ <code>40 s</code> đến <code>80 s</code>) chắc chắn <b>nhỏ hơn <code>0.030 mol</code></b>.</li><li><b>Giải thích theo định luật tác dụng khối lượng:</b> Ở nhiệt độ không đổi, tốc độ tức thời của phản ứng phân hủy <code>v = k · [H₂O₂]</code> tỉ lệ thuận với nồng độ <code>H₂O₂</code> hiện diện trong dung dịch.</li></ul><div class="math-block">[H₂O₂]<sub>40–80s</sub> &lt; [H₂O₂]<sub>0–40s</sub> ⟹ v̄₂ &lt; v̄₁ ⟹ <b>Δn₂(O₂) &lt; 0.030 mol</b></div><p><b>Kiểm chứng hóa học:</b> Trong 40 giây đầu nồng độ <code>H₂O₂</code> đã giảm mất <code>0.60 M</code>, khiến tần số va chạm hiệu quả lên bề mặt xúc tác <code>MnO₂</code> giảm dần và đường cong thể tích <code>V(O₂)–t</code> thoải dần theo thời gian.</p>'
        },
        4: {
          howToThinkHtml: 'Đừng cố nhớ máy móc công thức cộng trừ rào thế dễ nhầm dấu âm dương: hãy vẽ ngay 3 vạch ngang trên giấy nháp gồm thềm Chất đầu, thềm Sản phẩm (thấp hơn <code>40 kJ/mol</code> vì <code>ΔH = −40</code>) và Đỉnh đèo chuyển tiếp để nhìn bằng mắt thường chiều dài đoạn thẳng từ đáy sản phẩm lên đỉnh đèo mới!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bất biến nhiệt động của chất xúc tác:</b> Xúc tác <code>Pt</code> chỉ mở đường phản ứng mới làm hạ đỉnh trạng thái chuyển tiếp đi <code>30 kJ/mol</code> (nên <code>E′<sub>a,thuận</sub> = 85 − 30 = 55 kJ/mol</code>) nhưng hoàn toàn không làm thay đổi enthalpy của chất đầu và sản phẩm, giữ <code>ΔH = E′<sub>a,thuận</sub> − E′<sub>a,nghịch</sub> = −40 kJ/mol</code> bất biến; giải ra <code>E′<sub>a,nghịch</sub> = 55 − (−40) = 95 kJ/mol</code>. <b>Kiểm tra biên đối xứng:</b> Xúc tác hạ rào thế chiều thuận <code>30 kJ/mol</code> thì cũng hạ rào thế chiều nghịch đúng <code>30 kJ/mol</code> (từ <code>85 + 40 = 125</code> xuống <code>125 − 30 = 95 kJ/mol</code>!).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Nếu xét một phản ứng thuận nghịch <b>thu nhiệt</b> <code>X + Y ⇌ Z</code> có <code>ΔH<sub>thuận</sub> = +40 kJ/mol</code> và năng lượng hoạt hóa thuận chưa xúc tác <code>E<sub>a,thuận</sub> = 85 kJ/mol</code>, khi đưa xúc tác vào làm hạ đỉnh rào thế đi <code>30 kJ/mol</code> thì năng lượng hoạt hóa của phản ứng nghịch <code>E′<sub>a,nghịch</sub></code> bằng bao nhiêu <code>kJ/mol</code>?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Hạ đỉnh rào thế chiều thuận:</b> Chất xúc tác hạ thấp trạng thái chuyển tiếp đi <code>30 kJ/mol</code> nên năng lượng hoạt hóa thuận mới là <code>E′<sub>a,thuận</sub> = 85 − 30 = 55 kJ/mol</code>.</li><li><b>Bảo toàn hiệu nhiệt động ΔH:</b> Vì xúc tác không làm thay đổi mức năng lượng chất đầu và sản phẩm nên <code>ΔH<sub>thuận</sub> = E′<sub>a,thuận</sub> − E′<sub>a,nghịch</sub> = +40 kJ/mol</code>.</li></ul><div class="math-block">E′<sub>a,nghịch</sub> = E′<sub>a,thuận</sub> − ΔH<sub>thuận</sub> = 55 − (+40) = <b>15 kJ/mol</b></div><p><b>Kiểm chứng hóa học:</b> Với phản ứng thu nhiệt (<code>+40 kJ/mol</code>), mức sản phẩm <code>Z</code> cao hơn <code>X + Y</code> nên rào nghịch ban đầu chỉ là <code>85 − 40 = 45 kJ/mol</code>; khi có xúc tác rào nghịch cũng giảm đúng <code>30 kJ/mol</code> còn <code>15 kJ/mol &gt; 0</code>.</p>'
        }
      }
    },

    103: {
      theoryConditionsHtml: 'Sơ đồ đường chéo cho nồng độ phần trăm <code>C%</code> luôn cho ra <b>tỉ số khối lượng</b> của hai pha trộn (<code>m₁ ÷ m₂</code>), và chỉ áp dụng trực tiếp khi hai dung dịch chứa <b>cùng một chất tan</b> (hoặc sau phản ứng quy đổi được về cùng một chất tan biểu kiến). Với bài toán độ tan <code>S(T)</code>, luôn kiểm tra xem tinh thể tách ra ở nhiệt độ thấp là muối khan hay muối hidrat ngậm nước!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong công nghiệp khai thác lithium cho pin xe điện từ hồ muối Nam Mỹ, các kỹ sư điều khiển chuỗi bể bay hơi và làm lạnh phân đoạn dựa trên giản đồ độ tan đa cấu tử để tách sạch <code>NaCl, KCl, MgCl₂</code> trước khi thu hồi <code>Li₂CO₃</code> độ tinh khiết <code>99.5%</code>!',
      problems: {
        1: {
          howToThinkHtml: 'Hai dung dịch cùng chất tan <code>NaCl</code> có nồng độ nguồn (<code>10%</code> và <code>25%</code>) kẹp hai bên nồng độ đích (<code>15%</code>) là mô hình kinh điển nhất của cân đòn bẩy đường chéo: nồng độ đích nằm gần dung dịch nào hơn thì khối lượng dung dịch đó phải chiếm tỷ trọng lớn hơn.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn chất tan pha trộn:</b> Hai dung dịch <code>NaCl</code> trộn lẫn không có phản ứng hóa học và không bay hơi dung môi nên cả tổng khối lượng dung dịch <code>m<sub>A</sub> + m<sub>B</sub> = 600 g</code> lẫn tổng khối lượng muối <code>0.10m<sub>A</sub> + 0.25m<sub>B</sub> = 0.15 × 600</code> đều bảo toàn tuyệt đối, rút gọn thành tỉ số tay đòn <code>m<sub>A</sub> ÷ m<sub>B</sub> = (25 − 15) ÷ (15 − 10) = 2 ÷ 1</code> và <code>m<sub>A</sub> = (2/3) × 600 = 400 g</code>. <b>Kiểm tra biên:</b> Vì <code>15%</code> gần <code>10%</code> gấp đôi <code>25%</code> nên bắt buộc <code>m<sub>A</sub> &gt; 300 g &gt; m<sub>B</sub></code> (khớp <code>400 g &gt; 200 g</code>).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Trong tủ hóa chất phòng y tế chỉ có sẵn lọ đựng <code>300 g</code> dung dịch muối ăn <code>NaCl</code> đặc nồng độ <code>25%</code>. Hỏi cần phải cân thêm chính xác bao nhiêu gam <b>nước cất tinh khiết</b> (coi là dung dịch <code>NaCl 0%</code> trên sơ đồ đường chéo) để pha loãng một phần hoặc toàn bộ lọ đó thành nước muối sinh lý chuẩn <code>0.9%</code>?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Quy tắc đường chéo pha loãng:</b> Trộn dung dịch <code>NaCl 25%</code> với nước cất <code>0%</code> để đạt mốc <code>0.9%</code> cho tỉ lệ khối lượng bất biến <code>m(H₂O) : m<sub>dd25%</sub> = (25 − 0.9) : (0.9 − 0) = 24.1 : 0.9 = 241 : 9</code>.</li><li><b>Tính cho toàn bộ lọ 300 g (hoặc m₀ gam bất kỳ):</b> Cứ mỗi <code>9.0 g</code> dung dịch <code>25%</code> cần <code>241.0 g</code> nước cất; nếu pha loãng trọn cả lọ <code>300 g</code> (chứa <code>75.0 g NaCl</code>):</li></ul><div class="math-block">m(H₂O) = 300 × <span class="m-frac"><span class="num">241</span><span class="den">9</span></span> = <span class="m-frac"><span class="num">24100</span><span class="den">3</span></span> ≈ <b>8033.3 g</b> &nbsp;(tổng quát: m<sub>H₂O</sub> = <span class="m-frac"><span class="num">241</span><span class="den">9</span></span> m₀)</div><p><b>Kiểm chứng hóa học:</b> Sau khi thêm <code>8033.33 g</code> nước vào <code>300 g</code> dung dịch <code>25%</code>, nồng độ thu được là <code>75.0 ÷ (300 + 8033.33) × 100% = 0.900%</code> chuẩn sinh lý.</p>'
        },
        2: {
          howToThinkHtml: 'Khi chỉ hòa tan thêm tinh thể chất tan khan nguyên chất vào một dung dịch có sẵn mà không đun bay hơi, cả khối lượng chất tan lẫn khối lượng tổng dung dịch đều tăng lên cùng một lượng <code>+m</code> — vì vậy hãy bám ngay vào "mỏ neo bất biến" duy nhất của cốc là khối lượng dung môi nước!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn dung môi nước:</b> Đề bài xác nhận lượng muối thêm vào tan hết (chưa chạm ngưỡng bão hòa) và không có hơi nước thất thoát, nên khối lượng nước <code>m(H₂O) = 320 × (100% − 15%) = 272 g</code> giữ nguyên không đổi trước và sau khi thêm muối; trong dung dịch mới nồng độ <code>20%</code>, lượng nước này chiếm <code>80%</code> tổng khối lượng nên <code>m<sub>dd2</sub> = 272 ÷ 0.80 = 340 g</code> và <code>m = 340 − 320 = 20 g</code> (hoặc đường chéo giữa <code>15%</code> và muối khan <code>100%</code> cho tỉ lệ <code>80 : 5 = 16 : 1</code>). <b>Kiểm tra biên:</b> <code>(48 + 20) ÷ (320 + 20) = 68 ÷ 340 = 20.0%</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Ngược lại với Bài 2, nếu không thêm bất kỳ gam muối <code>KNO₃</code> nào mà muốn cô đặc <code>320 g</code> dung dịch <code>KNO₃ 15%</code> lên đúng nồng độ <code>20%</code> bằng cách đun nhẹ làm bay hơi bớt nước (chưa có muối kết tinh), học sinh cần làm bay hơi chính xác bao nhiêu gam nước?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bảo toàn khối lượng chất tan KNO₃:</b> Khi đun bay hơi nước mà chưa có tinh thể tách ra, lượng muối nằm trong cốc giữ nguyên không đổi: <code>m(KNO₃) = 320 × 15% = 48.0 g</code>.</li><li><b>Tính khối lượng dung dịch đích 20%:</b> Để <code>48.0 g KNO₃</code> ứng với đúng nồng độ <code>20%</code>, tổng khối lượng dung dịch sau cô đặc phải bằng <code>m<sub>dd2</sub> = 48.0 ÷ 0.20 = 240.0 g</code>.</li></ul><div class="math-block">m(H₂O<sub>bay hơi</sub>) = m<sub>dd1</sub> − m<sub>dd2</sub> = 320.0 − 240.0 = <b>80.0 g</b></div><p><b>Kiểm chứng hóa học:</b> Lượng nước còn lại là <code>272.0 − 80.0 = 192.0 g</code>, cho nồng độ <code>48.0 ÷ (48.0 + 192.0) × 100% = 20.0%</code> (chú ý bay hơi nước tốn <code>80 g</code>, gấp 4 lần cách thêm <code>20 g</code> muối khan ở Bài 2!).</p>'
        },
        3: {
          howToThinkHtml: 'Tuyệt đối không đánh đồng độ tan <code>S</code> (số gam chất tan trong <code>100 g</code> nước) với nồng độ phần trăm <code>C%</code> (trong <code>100 g</code> dung dịch): hãy luôn mở đầu bài toán kết tinh bằng bước quy chuẩn mẫu bão hòa gốc <code>(100 + S₈₀) = 270 g</code> dung dịch chứa <code>100 g H₂O</code> và <code>170 g KNO₃</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng kết tinh muối khan:</b> Vì hệ không bay hơi nước và tinh thể tách ra là muối khan <code>KNO₃</code> không ngậm nước, toàn bộ lượng dung môi nước <code>m(H₂O) = 540 × 100 ÷ (100 + 170) = 200 g</code> vẫn nằm lại 100% trong pha dung dịch nước cái ở <code>20 °C</code>; tại cân bằng bão hòa <code>S₂₀ = 32 g / 100 g H₂O</code>, lượng muối tối đa còn giữ được trong <code>200 g</code> nước là <code>2 × 32 = 64 g</code>, buộc phần dôi ra <code>340 − 64 = 276 g</code> phải tách thành tinh thể rắn. <b>Kiểm tra biên:</b> Nồng độ nước cái giảm từ <code>62.96%</code> ở <code>80 °C</code> xuống <code>64 ÷ 264 = 24.24%</code> ở <code>20 °C</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Từ số liệu độ tan <code>S₈₀ = 170 g</code> và <code>S₂₀ = 32 g</code> của <code>KNO₃</code> ở Bài 3, hãy tính nồng độ phần trăm <code>C%</code> của dung dịch <code>KNO₃</code> bão hòa ở hai nhiệt độ trên và chứng minh rằng nếu áp dụng nhầm công thức <code>540 × (C%₈₀ − C%₂₀)</code> sẽ dẫn tới sai số nghiêm trọng vì khối lượng dung dịch ở hai đầu không bằng nhau!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Nồng độ phần trăm bão hòa:</b> Áp dụng <code>C%<sub>bh</sub> = S ÷ (100 + S) × 100%</code> ở hai mốc nhiệt độ được <code>C%₈₀ = 170 ÷ 270 × 100% ≈ 62.96%</code> và <code>C%₂₀ = 32 ÷ 132 × 100% ≈ 24.24%</code>.</li><li><b>Chứng minh sai lầm của công thức hiệu C%:</b> Nếu lấy <code>540 × (62.96% − 24.24%)</code> chỉ ra <code>209.09 g</code> (sai lệch tới <code>66.91 g</code> so với đáp số đúng <code>276 g</code>!).</li></ul><div class="math-block"><b>C%₈₀ = 62.96%</b> ; <b>C%₂₀ = 24.24%</b> ; &nbsp; 540 × (C%₈₀ − C%₂₀) = 209.09 g ≠ <b>276 g</b></div><p><b>Kiểm chứng hóa học:</b> Công thức hiệu <code>C%</code> sai vì khi <code>m</code> gam muối tách ra, khối lượng nước cái ở <code>20 °C</code> đã co lại còn <code>(540 − m)</code> chứ không còn bằng <code>540 g</code> nữa: phải giải <code>340 − m = (540 − m) × (32/132) ⇒ m = 276 g</code>.</p>'
        },
        4: {
          howToThinkHtml: 'Hễ thấy công thức tinh thể tách ra có đuôi ngậm nước <code>·5H₂O</code> là phải bật đèn cảnh báo đỏ: mỗi phân tử tinh thể lắng xuống đáy cốc rút đi đồng thời cả muối khan lẫn dung môi nước, nên cả tử số lẫn mẫu số trong phân số độ tan ở <code>30 °C</code> đều bị hụt giảm!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng pha hidrat:</b> Phân tách <code>316 g</code> dung dịch bão hòa ở <code>85 °C (S₈₅ = 58)</code> thành <code>116 g CuSO₄</code> và <code>200 g H₂O</code>; gọi <code>x</code> là số mol <code>CuSO₄·5H₂O (M = 160 + 90 = 250 g/mol)</code> kết tinh thì nước cái bão hòa ở <code>30 °C (S₃₀ = 25)</code> còn chứa <code>(116 − 160x)</code> gam <code>CuSO₄</code> trong <code>(200 − 90x)</code> gam <code>H₂O</code>, lập tỉ số <code>(116 − 160x) ÷ (200 − 90x) = 25 ÷ 100 = 1 ÷ 4</code> giải được <code>x = 0.48 mol</code> và <code>m = 120 g</code>. <b>Kiểm tra biên hiệu ứng kéo nước:</b> Khối lượng muối tách ra <code>120 g</code> lớn hơn hẳn mức <code>(116 − 50) × 250 ÷ 160 = 103.125 g</code> khi quên trừ <code>90x</code> gam nước ở mẫu số!',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Nếu đem hòa tan <code>25.0 g</code> tinh thể phèn xanh <code>CuSO₄·5H₂O</code> vào <code>175.0 g</code> nước cất ở <code>30 °C</code> (biết độ tan của <code>CuSO₄</code> khan ở <code>30 °C</code> là <code>S₃₀ = 25.0 g / 100 g H₂O</code>), hỏi dung dịch thu được đã chạm trạng thái bão hòa chưa, có nồng độ phần trăm <code>C%(CuSO₄)</code> bằng bao nhiêu và cần thêm tối đa bao nhiêu gam <code>CuSO₄·5H₂O</code> nữa để dung dịch vừa bão hòa?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Trạng thái dung dịch ban đầu:</b> <code>25.0 g CuSO₄·5H₂O (0.100 mol)</code> chứa <code>16.0 g CuSO₄</code> và <code>9.0 g H₂O</code>; pha vào <code>175.0 g H₂O</code> tạo <code>200.0 g</code> dung dịch có <code>16.0 g CuSO₄</code> trong <code>184.0 g H₂O</code> (tỉ lệ <code>8.70 g / 100 g H₂O &lt; S₃₀ = 25.0 g</code> ⇒ <b>chưa bão hòa</b>).</li><li><b>Lượng hidrat thêm tối đa (y mol = 250y gam):</b> Giải cân bằng bão hòa có cộng nước kết tinh <code>(16.0 + 160y) ÷ (184.0 + 90y) = 25.0 ÷ 100 ⇒ 550y = 120 ⇒ y = 12/55 mol</code>.</li></ul><div class="math-block">C%(CuSO₄) = <span class="m-frac"><span class="num">16.0</span><span class="den">200.0</span></span> × 100% = <b>8.00%</b> &nbsp;;&nbsp; m<sub>thêm max</sub> = <span class="m-frac"><span class="num">12</span><span class="den">55</span></span> × 250 ≈ <b>54.55 g CuSO₄·5H₂O</b></div><p><b>Kiểm chứng hóa học:</b> Sau khi thêm <code>54.55 g</code> tinh thể, dung dịch chứa <code>50.91 g CuSO₄</code> trong <code>203.64 g H₂O</code>, đạt tỉ số <code>50.91 ÷ 203.64 = 0.2500</code> vừa chạm ngưỡng bão hòa ở <code>30 °C</code>.</p>'
        }
      }
    },

    107: {
      theoryConditionsHtml: 'Công thức gần đúng <code>pH = −log₁₀[H⁺]</code> theo nồng độ mol áp dụng tốt cho dung dịch loãng (<code>C ≤ 0.1 M</code>; ở dung dịch đặc phải thay bằng hoạt độ <code>a<sub>H⁺</sub></code>). Quy tắc pha loãng axit mạnh gấp <code>10<sup>k</sup></code> lần làm <code>pH</code> tăng <code>+k</code> đơn vị chỉ áp dụng khi nồng độ sau pha loãng vẫn thỏa mãn <code>[H⁺] ≥ 10⁻⁶ M</code> (<code>pH ≤ 6</code>); khi loãng hơn phải cộng thêm cân bằng tự phân ly của nước <code>K<sub>w</sub> = [H⁺][OH⁻] = 10⁻¹⁴</code> ở <code>25 °C</code> để <code>pH</code> không bao giờ vượt quá <code>7.0</code>.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Màng bao bì thực phẩm thông minh thế hệ mới được tẩm trực tiếp sắc tố <i>anthocyanin</i> chiết từ bắp cải tím hoặc vỏ nho lên màng polime sinh học: khi thịt cá bên trong bắt đầu ôi thiu giải phóng các amin bay hơi có tính kiềm (<code>NH₃</code>, trimetylamin), nhãn <i>anthocyanin</i> tự động đổi màu từ tím hồng sang xanh lục cảnh báo người tiêu dùng mà không cần mở hộp!',
      problems: {
        1: {
          howToThinkHtml: 'Khi gặp viên thuốc kháng axit hỗn hợp cho khối lượng theo <code>mg</code> và hỏi lượng axit dịch vị <code>HCl</code> theo <code>mmol</code>, hãy giữ nguyên hệ đơn vị đồng bộ <code>mg ÷ (mg/mmol) = mmol</code> (khỏi đổi ra gam!) và đếm chính xác số proton <code>H⁺</code> mà mỗi phân tử hoạt chất thu nhận được.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn proton trung hòa:</b> Phần tá dược trơ không phản ứng với axit, còn cả hai hoạt chất phản ứng định lượng hoàn toàn với <code>HCl</code> tạo muối clorua trung hòa; vì <code>Mg(OH)₂ (M = 58.0 mg/mmol, 5.00 mmol)</code> là bazơ hai nấc chứa <code>2 OH⁻</code> trong khi <code>NaHCO₃ (M = 84.0 mg/mmol, 5.00 mmol)</code> chỉ nhận <code>1 H⁺</code> tạo <code>CO₂↑ + H₂O</code>, dung lượng trung hòa tổng cộng là <code>n(HCl) = 2n(Mg(OH)₂) + 1n(NaHCO₃) = 2(5.00) + 1(5.00) = 15.0 mmol</code>. <b>Kiểm tra biên điện tích:</b> Tổng điện tích dương <code>2n(Mg²⁺) + n(Na⁺) = 15.0 mmol</code> khớp tuyệt đối với <code>n(Cl⁻)</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Một công thức viên nhai kháng axit thế hệ mới giữ nguyên <code>290 mg Mg(OH)₂</code> (<code>M = 58.0 g/mol</code>) nhưng thay <code>420 mg NaHCO₃</code> bằng <code>390 mg</code> nhôm hiđroxit <code>Al(OH)₃</code> (<code>M = 78.0 g/mol</code>) để tránh sinh khí <code>CO₂</code> gây căng dạ dày. Hỏi 1 viên thuốc mới trung hòa tối đa bao nhiêu milimol <code>HCl</code>?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Số milimol từng bazơ:</b> Viên thuốc chứa <code>n(Mg(OH)₂) = 290 ÷ 58.0 = 5.00 mmol</code> và <code>n(Al(OH)₃) = 390 ÷ 78.0 = 5.00 mmol</code>.</li><li><b>Bảo toàn proton theo đương lượng OH⁻:</b> Theo <code>Mg(OH)₂ + 2HCl</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>MgCl₂ + 2H₂O</code> và <code>Al(OH)₃ + 3HCl</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>AlCl₃ + 3H₂O</code>, tổng số nhóm <code>OH⁻</code> phản ứng là <code>2n(Mg(OH)₂) + 3n(Al(OH)₃)</code>.</li></ul><div class="math-block">n(HCl)<sub>max</sub> = 2 × 5.00 + 3 × 5.00 = 10.0 + 15.0 = <b>25.0 mmol</b></div><p><b>Kiểm chứng hóa học:</b> Thay <code>5.00 mmol NaHCO₃ (1 nấc)</code> bằng <code>5.00 mmol Al(OH)₃ (3 nấc)</code> giúp tăng dung lượng kháng axit từ <code>15.0 mmol</code> lên <code>25.0 mmol</code> mà không sinh bọt khí <code>CO₂</code>.</p>'
        },
        2: {
          howToThinkHtml: 'Mỗi khi đề bài yêu cầu so sánh nồng độ ion <code>[H⁺]</code> giữa hai mẫu nước cho trước giá trị <code>pH</code>, tuyệt đối cấm làm phép chia <code>pH₁ ÷ pH₂</code> hay nhân tuyến tính với <code>10</code> — hãy đưa ngay độ chênh lệch <code>ΔpH = pH₁ − pH₂</code> lên vị trí <b>số mũ của lũy thừa cơ số 10</b>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa thang lôgarit Sørensen:</b> Cả hai mẫu nước mưa (<code>pH₁ = 5.6</code> và <code>pH₂ = 3.6</code>) đều là dung dịch điện ly rất loãng ở cùng nhiệt độ nên <code>[H⁺] = 10<sup>−pH</sup> mol/L</code> nghiệm đúng chính xác; lập tỉ số hai lũy thừa cùng cơ số 10 cho <code>[H⁺]₂ ÷ [H⁺]₁ = 10<sup>−3.6</sup> ÷ 10<sup>−5.6</sup> = 10<sup>(5.6 − 3.6)</sup> = 10<sup>2.0</sup> = 100</code> lần. <b>Kiểm tra biên cảm quan chỉ thị:</b> Nồng độ proton tăng vọt <code>100</code> lần (từ <code>2.51 × 10⁻⁶ M</code> lên <code>2.51 × 10⁻⁴ M</code>) giải thích vì sao sắc tố anthocyanin bắp cải tím đổi hẳn từ tím hồng sang đỏ tươi.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Nước cốt chanh tươi có <code>pH = 2.6</code>, nước mưa tự nhiên sạch có <code>pH = 5.6</code>, còn dịch mật kiềm nhẹ trong cơ thể có <code>pH = 7.6</code>. Hỏi nồng độ ion <code>H⁺</code> trong nước cốt chanh cao gấp bao nhiêu lần trong nước mưa sạch và cao gấp bao nhiêu lần trong dịch mật?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Quy luật hàm mũ cơ số 10 của thang pH:</b> Từ định nghĩa <code>[H⁺] = 10<sup>−pH</sup> (M)</code>, tỉ số nồng độ proton giữa hai môi trường bất kỳ bằng <code>10<sup>(pH₂ − pH₁)</sup></code>.</li><li><b>Thay số cho nước cốt chanh (pH = 2.6):</b> Hiệu độ axit so với nước mưa sạch (<code>pH = 5.6</code>) là <code>ΔpH₁ = 3.0</code>, và so với dịch mật (<code>pH = 7.6</code>) là <code>ΔpH₂ = 5.0</code>.</li></ul><div class="math-block"><span class="m-frac"><span class="num">[H⁺]<sub>chanh</sub></span><span class="den">[H⁺]<sub>mưa</sub></span></span> = 10<sup>5.6 − 2.6</sup> = <b>1000 lần</b> &nbsp;;&nbsp; <span class="m-frac"><span class="num">[H⁺]<sub>chanh</sub></span><span class="den">[H⁺]<sub>mật</sub></span></span> = 10<sup>7.6 − 2.6</sup> = <b>100,000 lần</b></div><p><b>Kiểm chứng hóa học:</b> Nồng độ thực tế <code>[H⁺]<sub>chanh</sub> = 10<sup>−2.6</sup> M</code> chia cho <code>10<sup>−5.6</sup> M</code> và <code>10<sup>−7.6</sup> M</code> khớp chính xác <code>10³</code> và <code>10⁵</code> lần.</p>'
        },
        3: {
          howToThinkHtml: 'Đọc thật kỹ thao tác dụng cụ "châm thêm nước cất đến đúng vạch khắc <code>1000 mL</code> của bình định mức": điều đó khóa chặt tổng thể tích sau pha loãng là <code>V₂ = 1000 mL</code> (hệ số pha loãng tròn <code>F = 100 = 10²</code>), chứ không phải cộng <code>10 + 1000 = 1010 mL</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn mol khi pha loãng axit mạnh:</b> <code>HCl</code> điện ly hoàn toàn 100% nên bảo toàn số mol proton cho <code>[H⁺]₂ = [H⁺]₁ × (V₁ ÷ V₂) = 0.10 × (10.0 ÷ 1000) = 1.0 × 10⁻³ mol/L</code>; vì nồng độ này lớn gấp <code>10 000</code> lần lượng <code>H⁺</code> tự điện ly của nước (<code>10⁻⁷ M</code>), điều kiện bỏ qua sự phân ly của nước hoàn toàn thỏa mãn và cho <code>pH₂ = −log₁₀(10⁻³) = 3.0</code>. <b>Kiểm tra biên axit:</b> Pha loãng axit làm <code>pH</code> tăng từ <code>1.0</code> lên <code>3.0</code>, nằm nghiêm ngặt trong miền axit <code>1.0 &lt; pH₂ &lt; 7.0</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu không pha loãng bằng nước cất mà trộn <code>10.0 mL</code> dung dịch <code>HCl</code> có <code>pH = 1.0</code> ở Bài 3 với <code>90.0 mL</code> dung dịch kiềm mạnh <code>NaOH 0.010 M</code> (coi thể tích sau trộn bằng <code>100.0 mL</code>), hãy xác định chất nào còn dư sau phản ứng trung hòa và tính giá trị <code>pH</code> của dung dịch thu được!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>So sánh số mol H⁺ và OH⁻ trước trộn:</b> Trong <code>10.0 mL HCl (pH = 1.0 ⇒ [H⁺] = 0.10 M)</code> có <code>n(H⁺) = 1.00 mmol</code>; trong <code>90.0 mL NaOH 0.010 M</code> có <code>n(OH⁻) = 0.90 mmol</code>.</li><li><b>Xác định chất dư &amp; nồng độ sau trung hòa:</b> Phản ứng <code>H⁺ + OH⁻</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>H₂O</code> tiêu thụ hết <code>NaOH</code>, còn <b>axit <code>HCl</code> dư</b> <code>1.00 − 0.90 = 0.10 mmol</code> trong tổng thể tích <code>V = 100.0 mL</code>.</li></ul><div class="math-block">[H⁺]<sub>sau</sub> = <span class="m-frac"><span class="num">0.10 mmol</span><span class="den">100.0 mL</span></span> = 1.0 × 10<sup>−3</sup> M ⟹ pH = −log₁₀(10<sup>−3</sup>) = <b>3.0</b> &nbsp;(<b>HCl dư</b>)</div><p><b>Kiểm chứng hóa học:</b> Giá trị <code>pH = 3.0 &lt; 7.0</code> phản ánh đúng môi trường axit dư và tình cờ bằng đúng <code>pH</code> khi pha loãng <code>10 mL HCl</code> thành <code>1000 mL</code> bằng nước cất ở Bài 3.</p>'
        },
        4: {
          howToThinkHtml: 'Khi xử lý bài toán môi trường quy mô hồ tự nhiên có thể tích lớn cỡ <code>10⁷ L</code> và nồng độ nhỏ cỡ <code>10⁻⁴ mol/L</code>, hãy viết mọi con số dưới dạng ký hiệu khoa học <code>a × 10<sup>n</sup></code> để cộng trừ số mũ gọn sạch trước khi chia cho hệ số tỉ lượng <code>2</code> của phản ứng đá vôi.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tỉ lượng trung hòa môi trường:</b> Tại <code>pH = 4.0</code> (<code>[H⁺] = 1.0 × 10⁻⁴ mol/L ≫ 10⁻⁷ M</code>), tổng lượng proton axit tự do trong hồ thể tích <code>V = 2.0 × 10⁷ L</code> là <code>n(H⁺) = 2.0 × 10³ = 2000 mol</code>; theo phương trình ion <code>CaCO₃(r) + 2H⁺(dd) ⟶ Ca²⁺(dd) + CO₂↑ + H₂O</code>, mỗi mol đá vôi tiêu thụ <code>2 mol H⁺</code> nên cần tối thiểu <code>n(CaCO₃) = 2000 ÷ 2 = 1000 mol</code>, ứng với <code>1000 × 0.100 kg/mol = 100 kg</code>. <b>Kiểm tra biên thực địa:</b> Liều lượng <code>100 kg</code> trên <code>20 000 m³</code> nước chỉ tương đương <code>5.0 g/m³</code> — hoàn toàn khả thi cho một chuyến bay rải bột bằng trực thăng!',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Nếu nguồn bột đá vôi tự nhiên dùng cho trực thăng rải phục hồi hồ ở Bài 4 chỉ chứa <code>80% CaCO₃</code> theo khối lượng (còn lại <code>20%</code> là cát thạch anh <code>SiO₂</code> trơ) và hiệu suất hòa tan thực tế của hạt bột trước khi lắng xuống bùn đáy hồ đạt <code>80%</code>, đội cứu hộ môi trường cần rải tổng cộng bao nhiêu kilôgam bột đá vôi tự nhiên?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Lượng CaCO₃ nguyên chất thực sự cần tan:</b> Theo kết quả Bài 4, để trung hòa <code>2000 mol H⁺</code> trong hồ cần đúng <code>m(CaCO₃)<sub>pư</sub> = 100 kg</code> phản ứng hoàn toàn.</li><li><b>Hiệu chỉnh kép theo độ tinh khiết (80%) và hiệu suất hòa tan (80%):</b> Cát thạch anh <code>SiO₂ (20%)</code> hoàn toàn trơ với axit loãng, và chỉ <code>80%</code> lượng <code>CaCO₃</code> kịp tan trước khi lắng xuống bùn.</li></ul><div class="math-block">m<sub>bột đá vôi</sub> = <span class="m-frac"><span class="num">100 kg</span><span class="den">0.80 × 0.80</span></span> = <span class="m-frac"><span class="num">100</span><span class="den">0.64</span></span> = <b>156.25 kg</b></div><p><b>Kiểm chứng hóa học:</b> Trong <code>156.25 kg</code> bột đá tự nhiên có <code>156.25 × 80% = 125.0 kg CaCO₃</code>; với hiệu suất hòa tan <code>80%</code> sẽ có đúng <code>125.0 × 80% = 100.0 kg CaCO₃</code> khử sạch axit hồ.</p>'
        }
      }
    },

    105: {
      theoryConditionsHtml: 'Phép phân tích đốt cháy đòi hỏi quá trình cháy phải <b>hoàn toàn</b> (dư <code>O₂</code>, không tạo muội than <code>C</code> hay khí <code>CO</code>) và các bình hấp thụ phải đặt đúng thứ tự: <b>hấp thụ <code>H₂O</code> trước</b> (bằng <code>H₂SO₄</code> đặc, <code>P₂O₅</code> hoặc <code>CaCl₂</code> khan), <b>hấp thụ <code>CO₂</code> sau</b> (bằng dung dịch <code>KOH, NaOH, Ca(OH)₂</code> đặc dư).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Chính bộ thiết bị đốt cháy 5 bóng thủy tinh <i>Kaliapparat</i> do nhà hóa học Đức Justus von Liebig phát minh năm 1831 đã khai sinh ra ngành Hóa học Hữu cơ định lượng hiện đại, cho phép nhân loại lần đầu tiên xác định chính xác công thức của đường, axit amin, cafein và các dược chất tự nhiên!',
      problems: {
        1: {
          howToThinkHtml: 'Trong dây chuyền phân tích nguyên tố Liebig, việc bình <code>H₂SO₄</code> đặc đặt trước bình dung dịch <code>KOH</code> đặc đảm bảo tách sạch hai sản phẩm cháy vào hai ngăn độc lập: độ tăng bình (1) chỉ là khối lượng <code>H₂O</code>, còn độ tăng bình (2) chỉ là khối lượng <code>CO₂</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn nguyên tố C, H:</b> Quá trình cháy hoàn toàn trong <code>O₂</code> dư của một <i>hiđrocacbon</i> tinh khiết <code>X (C, H)</code> chuyển 100% cacbon vào <code>CO₂</code> (<code>13.2 ÷ 44 = 0.30 mol</code>) và 100% hiđro vào <code>H₂O</code> (<code>7.2 ÷ 18 = 0.40 mol</code>); vì <code>X</code> không chứa oxi nên không cần tính qua lượng <code>O₂</code> đã đốt mà cộng thẳng <code>m(X) = m(C) + m(H) = 12n(CO₂) + 2n(H₂O) = 3.60 + 0.80 = 4.40 g</code>. <b>Kiểm tra biên hóa trị:</b> Tỉ lệ <code>n(C) : n(H) = 0.30 : 0.80 = 3 : 8</code> thỏa mãn trần bão hòa <code>H ≤ 2C + 2</code> (chính là propan <code>C₃H₈</code>).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu dẫn trực tiếp toàn bộ hỗn hợp sản phẩm cháy của Bài 1 (<code>7.2 g H₂O</code> và <code>13.2 g CO₂</code>) sục vào một bình duy nhất đựng dung dịch nước vôi trong <code>Ca(OH)₂</code> lấy dư rồi lọc tách kết tủa, hỏi khối lượng <b>bình</b> tăng thêm bao nhiêu gam và khối lượng phần <b>dung dịch</b> trong bình tăng hay giảm bao nhiêu gam?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Độ tăng khối lượng bình hấp thụ:</b> Nước vôi trong <code>Ca(OH)₂</code> dư giữ lại toàn bộ cả <code>7.2 g H₂O</code> lẫn <code>13.2 g CO₂ (0.30 mol)</code> nên khối lượng cả bình tăng <code>Δm<sub>bình</sub> = 7.2 + 13.2 = +20.4 g</code>.</li><li><b>Độ biến thiên khối lượng phần dung dịch:</b> Khí <code>CO₂</code> tạo kết tủa <code>CaCO₃↓</code> tách khỏi pha lỏng với <code>m<sub>↓</sub> = 0.30 × 100 = 30.0 g &gt; 20.4 g</code> nên khối lượng dung dịch bị hụt đi.</li></ul><div class="math-block">Δm<sub>bình</sub> = <b>+20.4 g</b> (tăng 20.4 g) &nbsp;;&nbsp; Δm<sub>dd</sub> = (7.2 + 13.2) − 30.0 = <b>−9.6 g</b> (<b>giảm 9.6 g</b>)</div><p><b>Kiểm chứng hóa học:</b> Phân biệt rạch ròi <code>Δm<sub>bình</sub></code> (tính cả kết tủa nằm dưới đáy bình) và <code>Δm<sub>dd</sub> = m<sub>hấp thụ</sub> − m<sub>kết tủa</sub></code> là chốt chống bẫy kinh điển của đề thi HSG Hóa học.</p>'
        },
        2: {
          howToThinkHtml: 'Nhìn thấy sản phẩm đốt cháy hiđrocacbon có số mol <code>CO₂</code> bằng đúng số mol <code>H₂O</code> (<code>0.40 mol = 0.40 mol</code>) là nhận diện ngay tỉ lệ nguyên tử <code>C : H = 1 : 2</code> (công thức thực nghiệm <code>(CH₂)<sub>n</sub></code>), sau đó dùng tỉ khối hơi để khóa hệ số nguyên <code>n</code> và nhớ cộng tổng số nguyên tử <code>C + H</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tổ hợp bảo toàn nguyên tố – tỉ khối Avogadro:</b> Bảo toàn C và H từ phép đốt cháy hoàn toàn cho <code>n(C) = 17.6 ÷ 44 = 0.40 mol</code> và <code>n(H) = 2 × (7.2 ÷ 18) = 0.80 mol</code>, khóa công thức phân tử dạng <code>(CH₂)<sub>n</sub></code> (<code>M = 14n g/mol</code>); đo tỉ khối ở cùng <code>(T, P)</code> đối với khí metan <code>CH₄ (M = 16 g/mol)</code> cho <code>M(Y) = 3.5 × 16 = 56 g/mol ⟹ 14n = 56 ⟹ n = 4 (C₄H₈)</code>, tổng số nguyên tử bằng <code>4 + 8 = 12</code>. <b>Kiểm tra biên trạng thái:</b> Hợp chất <code>C₄H₈</code> có 4 cacbon (<code>C ≤ 4</code>) nên tồn tại đúng ở thể khí ở điều kiện thường như đề bài mô tả.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Ứng với công thức phân tử <code>C₄H₈</code> vừa tìm được ở Bài 2, hãy viết tất cả các công thức cấu tạo mạch hở (anken có nối đôi <code>C=C</code>) và mạch vòng no (xicloankan) khác nhau, đồng thời chỉ ra chất nào làm mất màu dung dịch nước brom ngay ở nhiệt độ phòng!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Nhóm anken mạch hở (có nối đôi C=C):</b> Gồm <b>3 cấu tạo</b> là <code>CH₂=CH–CH₂–CH₃</code> (<i>but-1-en</i>), <code>CH₃–CH=CH–CH₃</code> (<i>but-2-en</i>, có 2 dạng <i>cis/trans</i>) và <code>CH₂=C(CH₃)₂</code> (<i>2-metylpropen</i>).</li><li><b>Nhóm xicloankan mạch vòng no:</b> Gồm <b>2 cấu tạo</b> là <i>xiclobutan</i> (vòng 4 cạnh) và <i>metylxiclopropan</i> (vòng 3 cạnh gắn 1 nhánh <code>–CH₃</code>).</li></ul><div class="math-block">Tổng: <b>5 đồng phân cấu tạo</b> (6 đồng phân cả <i>cis/trans</i>); mất màu Br₂ ngay ở 25 °C: <b>3 anken mạch hở</b></div><p><b>Kiểm chứng hóa học:</b> Ba anken cộng <code>Br₂</code> tức thì vào liên kết π kém bền làm mất màu nước brom ngay (vòng 4 cạnh <i>xiclobutan</i> bền không phản ứng; riêng vòng 3 cạnh <i>metylxiclopropan</i> chỉ cộng mở vòng chậm).</p>'
        },
        3: {
          howToThinkHtml: 'Trước khi đặt ẩn giải hệ cho bài toán đốt cháy hỗn hợp nhiều chất hữu cơ, hãy dừng 3 giây kiểm tra xem các chất trong hỗn hợp có cùng thuộc một dãy đồng đẳng hay không — vì mọi ankan <code>C<sub>n</sub>H<sub>2n+2</sub></code> đều tuân theo hằng đẳng thức chênh lệch <code>n(H₂O) − n(CO₂) = n<sub>ankan</sub></code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bất biến đồng đẳng ankan &amp; bảo toàn O:</b> Vì cả <code>CH₄</code> và <code>C₃H₈</code> trong <code>0.30 mol</code> hỗn hợp <code>G</code> đều là ankan no mạch hở không chứa oxi và cháy hoàn toàn tạo <code>n(CO₂) = 22.0 ÷ 44 = 0.50 mol</code>, hằng đẳng thức đồng đẳng cho thẳng <code>n(H₂O) = n(CO₂) + n(G) = 0.50 + 0.30 = 0.80 mol</code>; tiếp theo Bảo toàn Nguyên tố Oxi khóa chặt <code>n(O₂) = n(CO₂) + 0.5n(H₂O) = 0.50 + 0.40 = 0.90 mol</code>. <b>Kiểm tra biên cacbon trung bình:</b> <code>n̄ = 0.50 ÷ 0.30 = 1.67 ∈ (1 ; 3)</code> đảm bảo hỗn hợp <code>CH₄ – C₃H₈</code> có nghiệm số mol dương duy nhất (<code>0.20 mol</code> và <code>0.10 mol</code>).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu thay hỗn hợp hai ankan ở Bài 3 bằng <code>0.30 mol</code> hỗn hợp gồm một ankan (<code>C<sub>n</sub>H<sub>2n+2</sub></code>) và một anken (<code>C<sub>m</sub>H<sub>2m</sub></code>), khi đốt cháy hoàn toàn thu được <code>0.50 mol CO₂</code> và <code>0.70 mol H₂O</code>, hãy tính ngay số mol của riêng ankan trong hỗn hợp và số mol khí <code>O₂</code> đã phản ứng!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Hiệu số mol nước – CO₂ cho hỗn hợp ankan + anken:</b> Anken cháy luôn cho <code>n(H₂O) = n(CO₂)</code>, còn ankan cho <code>n(H₂O) − n(CO₂) = n(ankan)</code>, nên hiệu số tổng của cả hỗn hợp bằng đúng số mol riêng của ankan.</li><li><b>Bảo toàn nguyên tố Oxi tìm O₂:</b> Toàn bộ oxi phân tử <code>O₂</code> chuyển hết vào <code>0.50 mol CO₂</code> và <code>0.70 mol H₂O</code>.</li></ul><div class="math-block">n(ankan) = 0.70 − 0.50 = <b>0.20 mol</b> &nbsp;;&nbsp; n(O₂) = 0.50 + <span class="m-frac"><span class="num">0.70</span><span class="den">2</span></span> = <b>0.85 mol</b></div><p><b>Kiểm chứng hóa học:</b> Lượng anken còn lại là <code>0.30 − 0.20 = 0.10 mol</code> (ví dụ <code>0.20 mol CH₄ + 0.10 mol C₃H₆</code> cháy tạo đúng <code>0.50 mol CO₂</code>, <code>0.70 mol H₂O</code> và tiêu tốn <code>0.85 mol O₂</code>).</p>'
        },
        4: {
          howToThinkHtml: 'Với hợp chất hữu cơ chứa cả ba nguyên tố <code>(C, H, O)</code>, tuyệt đối không tính lượng oxi của mẫu từ sản phẩm cháy một cách trực tiếp vì bị trộn lẫn với khí <code>O₂</code> bơm vào; thao tác bắt buộc số 1 luôn là phép trừ kiểm toán <code>m(O<sub>trong Z</sub>) = m(Z) − [m(C) + m(H)]</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa kiểm toán nguyên tố &amp; hệ số tối giản:</b> Bảo toàn C, H trên <code>4.40 g Z (M = 88 g/mol, 0.050 mol)</code> cho <code>m(C) = 2.40 g (0.20 mol)</code> và <code>m(H) = 0.40 g (0.40 mol)</code>, nên phép trừ bảo toàn khối lượng tách riêng oxi nội phân tử <code>m(O<sub>trong Z</sub>) = 4.40 − 2.80 = 1.60 g (0.10 mol)</code>, khóa công thức <code>C₄H₈O₂</code>; khi cân bằng <code>1 C₄H₈O₂ + b O₂ ⟶ 4 CO₂ + 4 H₂O</code>, bảo toàn O hai vế <code>2 + 2b = 12</code> cho <code>b = 5</code>. <b>Kiểm tra biên tối giản:</b> Bộ hệ số nguyên dương <code>(1, 5, 4, 4)</code> có <code>ƯCLN = 1</code> với tổng <code>1 + 5 + 4 + 4 = 14</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Nếu đốt cháy hoàn toàn một hợp chất hữu cơ <code>C<sub>x</sub>H<sub>y</sub>O<sub>z</sub></code> bất kỳ mà quan sát thấy khối lượng khí <code>O₂</code> cần dùng vừa đúng bằng khối lượng khí <code>CO₂</code> sinh ra (tức <code>32b = 44c</code> hay <code>n(O₂) : n(CO₂) = 11 : 8</code>), hãy tìm tỉ lệ giữa <code>y</code> và <code>z</code> khi biết <code>x = 4, z = 2</code>!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Quy đổi điều kiện khối lượng sang tỉ lệ mol:</b> Từ phương trình đốt <code>1 mol C<sub>x</sub>H<sub>y</sub>O<sub>z</sub></code> cần <code>(x + y/4 − z/2) mol O₂</code> sinh <code>x mol CO₂</code>, giả thiết <code>m(O₂) = m(CO₂)</code> cho <code>32(x + y/4 − z/2) = 44x ⟺ x + y/4 − z/2 = (11/8)x</code>.</li><li><b>Thay x = 4, z = 2 tìm y:</b> Thế số vào được <code>4 + y/4 − 1 = (11/8) × 4 = 5.5 ⇒ y/4 = 2.5 ⇒ y = 10</code>.</li></ul><div class="math-block">y = 10, z = 2 ⟹ y : z = 10 : 2 = <b>5 : 1</b> &nbsp;(công thức phân tử <b>C₄H₁₀O₂</b>)</div><p><b>Kiểm chứng hóa học:</b> Hợp chất <code>C₄H₁₀O₂</code> (ancol hai chức no hoặc ete-ancol) cháy theo <code>C₄H₁₀O₂ + 5.5 O₂</code> <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> <code>4 CO₂ + 5 H₂O</code> có <code>m(O₂) = 5.5 × 32 = 176 g = 4 × 44 = m(CO₂)</code>.</p>'
        }
      }
    },

    106: {
      theoryConditionsHtml: 'Hệ số lưu giữ sắc ký <code>R<sub>f</sub></code> chỉ hằng định khi giữ nguyên đồng thời 3 điều kiện: bản chất pha tĩnh (loại giấy/silica), thành phần pha động (hệ dung môi bão hòa hơi trong bình đậy kín) và nhiệt độ. Định luật phân bố chiết Nernst <code>K<sub>D</sub> = C<sub>hc</sub> ÷ C<sub>nước</sub></code> áp dụng chính xác khi chất tan không bị phân ly ion hay trùng hợp khác nhau giữa hai pha ở nồng độ loãng.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Giải Nobel Hóa học năm 1952 trao cho Archer Martin và Richard Synge nhờ phát minh sắc ký phân bố — nền tảng dẫn tới sắc ký lỏng hiệu năng cao (HPLC) và sắc ký khí ghép khối phổ (GC-MS) dùng trong mọi xét nghiệm doping Olympic và kiểm nghiệm an toàn thực phẩm ngày nay!',
      problems: {
        1: {
          howToThinkHtml: 'Trước mọi bài đọc bản sắc ký giấy hoặc TLC, hãy vẽ ngay trục tọa độ thẳng đứng gồm 4 vạch (mép dưới tờ giấy <code>y = 0</code>, vạch xuất phát bút chì <code>y₀ = 1.5 cm</code>, tâm vết sắc tố <code>5.1 cm</code>, tiền tuyến dung môi <code>9.5 cm</code>) để không bao giờ quên tịnh tiến gốc tọa độ về đúng vạch xuất phát!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa định nghĩa hệ số lưu giữ R<sub>f</sub>:</b> Chấm mẫu trên vạch bút chì than trơ cao hơn mặt thoáng dung môi và lấy bản sắc ký ra trước khi dung môi chạm mép trên đảm bảo dòng mao dẫn đi qua vết chất đồng đều; quy chiếu quãng đường thực chạy từ gốc <code>y₀ = 1.5 cm</code> cho <code>d<sub>chất</sub> = 5.1 − 1.5 = 3.6 cm</code> và <code>d<sub>dm</sub> = 9.5 − 1.5 = 8.0 cm</code>, suy ra tỉ số không thứ nguyên <code>R<sub>f</sub> = 3.6 ÷ 8.0 = 0.45</code>. <b>Kiểm tra biên vật lí:</b> Mọi hệ số lưu giữ thực nghiệm bắt buộc không đơn vị và nằm nghiêm ngặt trong đoạn <code>0 ≤ R<sub>f</sub> ≤ 1</code> (khớp <code>0.45 ∈ [0 ; 1]</code>).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Trên cùng tờ giấy sắc ký chiết lá rau bina ở Bài 1 (vạch chì cách mép dưới <code>1.5 cm</code>, tiền tuyến dung môi đạt độ cao <code>9.5 cm</code> tính từ mép dưới), sắc tố vàng cam <i>β-caroten</i> rất ít phân cực chạy sát tiền tuyến dung môi với <code>R<sub>f</sub> = 0.95</code>. Hỏi tâm vết <i>β-caroten</i> nằm cách <b>mép dưới cùng của tờ giấy</b> bao nhiêu xentimét?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Quãng đường thực chạy của dung môi và sắc tố:</b> Tính từ vạch chì xuất phát (<code>y₀ = 1.5 cm</code>), tiền tuyến dung môi đi được <code>d<sub>dm</sub> = 9.5 − 1.5 = 8.0 cm</code>; do đó tâm vết <i>β-caroten</i> đi được <code>d<sub>chất</sub> = R<sub>f</sub> × d<sub>dm</sub> = 0.95 × 8.0 = 7.6 cm</code>.</li><li><b>Cộng trả tọa độ gốc so với mép dưới giấy:</b> Đề hỏi khoảng cách tới mép dưới cùng nên phải cộng thêm <code>y₀ = 1.5 cm</code>.</li></ul><div class="math-block">y<sub>β-caroten</sub> = y₀ + R<sub>f</sub> × (y<sub>dm</sub> − y₀) = 1.5 + 0.95 × 8.0 = 1.5 + 7.6 = <b>9.1 cm</b></div><p><b>Kiểm chứng hóa học:</b> Tọa độ <code>9.1 cm</code> nằm sát dưới vạch tiền tuyến dung môi <code>9.5 cm</code>, phản ánh đúng bản chất hiđrocacbon <code>C₄₀H₅₆</code> không phân cực của <i>β-caroten</i>.</p>'
        },
        2: {
          howToThinkHtml: 'Hãy đọc thật kỹ gốc quy chiếu của con số <code>12.0 cm</code> trong đề bài: ở Bài 2 đề đã nêu rõ tiền tuyến dung môi đi được <code>12.0 cm</code> "tính từ vạch xuất phát" (tức đã cho sẵn <code>d<sub>dm</sub> = 12.0 cm</code>!), nên ta nhân trực tiếp với hiệu hệ số lưu giữ <code>ΔR<sub>f</sub></code> mà không trừ thêm khoảng mép giấy nào.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa độ phân giải dịch chuyển TLC:</b> Hai hoạt chất <code>A (R<sub>f</sub> = 0.35)</code> và <code>B (R<sub>f</sub> = 0.75)</code> được chấm tại cùng một điểm xuất phát và triển khai đồng thời trong bình bão hòa hơi dung môi etyl axetat – hexan nên chịu cùng quãng đường pha động <code>d<sub>dm</sub> = 12.0 cm</code>; độ tách tâm hai vết dọc hướng chạy tỉ lệ thuận tuyến tính theo <code>Δd = [R<sub>f</sub>(B) − R<sub>f</sub>(A)] × d<sub>dm</sub> = (0.75 − 0.35) × 12.0 = 4.80 cm</code>. <b>Kiểm tra biên hình học:</b> Cả hai tọa độ <code>4.20 cm</code> và <code>9.00 cm</code> cùng khoảng cách <code>4.80 cm</code> đều nhỏ hơn quãng đường dung môi <code>12.0 cm</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Do hiện tượng khuếch tán ngang khi chạy sắc ký, giả sử mỗi vết hoạt chất <code>A (R<sub>f</sub> = 0.35)</code> và <code>B (R<sub>f</sub> = 0.75)</code> loang thành hình tròn có đường kính <code>0.80 cm</code>. Hỏi phải triển khai cho tiền tuyến dung môi đi tối thiểu bao nhiêu xentimét (tính từ vạch xuất phát) để mép ngoài của hai vết vừa tách rời hẳn nhau không còn chồng lấn?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Điều kiện hình học hai hình tròn không chồng lấn:</b> Mỗi vết tròn có đường kính <code>D = 0.80 cm</code> (bán kính <code>r = 0.40 cm</code>), nên mép ngoài hai vết vừa tách rời nhau khi khoảng cách giữa hai tâm thỏa mãn <code>Δd ≥ r<sub>A</sub> + r<sub>B</sub> = 0.80 cm</code>.</li><li><b>Giải quãng đường dung môi tối thiểu:</b> Thay <code>Δd = [R<sub>f</sub>(B) − R<sub>f</sub>(A)] × d<sub>dm</sub> = (0.75 − 0.35) × d<sub>dm</sub> = 0.40 × d<sub>dm</sub></code>.</li></ul><div class="math-block">0.40 × d<sub>dm</sub> ≥ 0.80 cm ⟹ d<sub>dm,min</sub> = <span class="m-frac"><span class="num">0.80</span><span class="den">0.40</span></span> = <b>2.0 cm</b></div><p><b>Kiểm chứng hóa học:</b> Tại <code>d<sub>dm</sub> = 2.0 cm</code>, tâm vết A ở <code>0.70 cm</code> (trải từ <code>0.30 → 1.10 cm</code>) và tâm vết B ở <code>1.50 cm</code> (trải từ <code>1.10 → 1.90 cm</code>), vừa tiếp xúc ngoài tại mốc <code>1.10 cm</code>.</p>'
        },
        3: {
          howToThinkHtml: 'Sai lầm phổ biến nhất trong bài toán phễu chiết là gán thẳng tỉ số khối lượng bằng <code>K<sub>D</sub> = 8.0</code>: hãy nhớ <code>K<sub>D</sub></code> là tỉ số giữa hai <b>nồng độ (<code>g/mL</code>)</b>, nên bắt buộc phải chia khối lượng chất tan trong mỗi lớp cho thể tích riêng của lớp đó (<code>50 mL</code> hữu cơ và <code>100 mL</code> nước)!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa định luật phân bố Nernst đa bậc:</b> Hai dung môi không trộn lẫn vào nhau và iot tồn tại cùng dạng phân tử <code>I₂</code> không phân ly ở cả hai pha nên <code>K<sub>D</sub> = [(m<sub>trước</sub> − m<sub>sau</sub>) ÷ 50] ÷ [m<sub>sau</sub> ÷ 100] = 8.0</code> giữ hằng định qua mỗi lần lắc cân bằng; rút ra tỉ số hao giảm cố định sau mỗi bậc chiết <code>50 mL</code> là <code>q = 100 ÷ (100 + 8.0 × 50) = 0.20</code>, nên sau <code>n = 2</code> bậc chiết liên tiếp lượng iot còn sót trong nước là <code>m₂ = 0.60 × (0.20)<sup>2</sup> = 0.024 g</code>. <b>Kiểm tra biên hiệu năng:</b> Kết quả <code>0.024 g</code> nhỏ hơn hẳn mức chiết gộp 1 lần <code>100 mL</code> (<code>0.60 ÷ 9 ≈ 0.0667 g</code>).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Vẫn với <code>100 mL</code> dung dịch nước chứa <code>0.60 g I₂</code> và tổng cộng đúng <code>100 mL</code> dung môi hữu cơ sạch (<code>K<sub>D</sub> = 8.0</code>) ở Bài 3, nếu học sinh kiên nhẫn chia nhỏ thành <b>4 lần chiết liên tiếp</b> (mỗi lần dùng <code>25 mL</code> dung môi mới), khối lượng <code>I₂</code> còn sót lại trong nước giảm xuống chỉ còn bao nhiêu miligam?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Hệ số sót lại sau mỗi bậc chiết 25 mL:</b> Với <code>V<sub>nước</sub> = 100 mL</code>, <code>V<sub>hc</sub> = 25 mL</code> và <code>K<sub>D</sub> = 8.0</code>, tỉ phần <code>I₂</code> còn lại trong pha nước sau mỗi lần chiết là <code>q = 100 ÷ (100 + 8.0 × 25) = 100 ÷ 300 = 1/3</code>.</li><li><b>Chiết lặp n = 4 bậc liên tiếp:</b> Xuất phát từ <code>m₀ = 0.60 g = 600 mg</code>, áp dụng lũy thừa bậc 4.</li></ul><div class="math-block">m₄ = m₀ × q⁴ = 600 mg × (<span class="m-frac"><span class="num">1</span><span class="den">3</span></span>)⁴ = <span class="m-frac"><span class="num">600</span><span class="den">81</span></span> ≈ <b>7.41 mg</b> &nbsp;(tức <b>0.00741 g</b>)</div><p><b>Kiểm chứng hóa học:</b> Cùng dùng tổng cộng <code>100 mL</code> dung môi nhưng chia làm 4 lần <code>25 mL</code> giảm lượng <code>I₂</code> thất thoát từ <code>66.7 mg</code> (1 lần) và <code>24.0 mg</code> (2 lần) xuống chỉ còn <code>7.41 mg</code> (thu hồi <code>98.77%</code>!).</p>'
        },
        4: {
          howToThinkHtml: 'Đối diện với bài toán chưng cất phân đoạn hỗn hợp 3 chất lỏng có nhiều con số phần trăm dễ gây nhiễu, hãy lập ngay sơ đồ hộp đen Bảo toàn Khối lượng giữa 1 đầu vào (<code>250 g</code> rượu thô) với 2 đầu ra (<code>100 g</code> dịch cất ở bình hứng + <code>150 g</code> bã lỏng ở bình cầu đun) và khóa chặt chất sôi rất cao <code>290 °C</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng vật chất chưng cất kín:</b> Hệ ngưng tụ sinh hàn kín không thất thoát hơi ra môi trường và nhiệt độ đỉnh cột khống chế <code>≤ 80 °C</code> thấp hơn gần <code>210 °C</code> so với điểm sôi của glixerol (<code>290.0 °C</code>), nên 100% glixerol không bay hơi mà nằm trọn trong phần bã bình cầu <code>m<sub>bã</sub> = 250 − 100 = 150 g</code>; trừ phần etanol sót (<code>5.0 g</code>) và nước còn lại (<code>130.0 g</code>) được <code>m(glixerol) = 15.0 g</code>, chia cho mẫu gốc <code>250 g</code> ra <code>6.0%</code>. <b>Kiểm tra biên khép kín:</b> Tổng 3 cấu tử <code>100.0 g etanol (40%) + 135.0 g nước (54%) + 15.0 g glixerol (6%) = 250.0 g (100%)</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Phân đoạn dịch cất thu được ở Bài 4 dừng ở <code>95.0%</code> etanol – <code>5.0%</code> nước vì etanol và nước tạo hỗn hợp đẳng phí sôi ở <code>78.15 °C</code> (thấp hơn cả etanol nguyên chất <code>78.3 °C</code>!) nên chưng cất thường không thể tách nước thêm nữa. Hãy giải thích vì sao đun hồi lưu dịch cất này với vôi sống <code>CaO</code> mới nung rồi chưng cất lại sẽ thu được cồn tuyệt đối <code>≥ 99.5%</code>!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phá vỡ hỗn hợp đẳng phí bằng phản ứng hóa học chọn lọc:</b> Khi đun hồi lưu với vôi sống mới nung, <code>CaO</code> phản ứng không thuận nghịch với toàn bộ nước trong hỗn hợp theo phương trình <code>CaO(r) + H₂O(l)</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>Ca(OH)₂(r)</code> nhưng hoàn toàn không tác dụng với etanol.</li><li><b>Tách pha chưng cất:</b> Nước bị khóa chặt thành tinh thể ion <code>Ca(OH)₂</code> rắn không bay hơi (chỉ phân hủy trên <code>580 °C ≫ 78.3 °C</code>).</li></ul><div class="math-block">C₂H₅OH (95%) + H₂O (5%) <span class="chem-arrow"><span class="cond">+ CaO dư, đun hồi lưu</span><span class="arr">⟶</span></span> Ca(OH)₂(r)↓ + <b>C₂H₅OH khan (≥ 99.5%, sôi 78.3 °C)</b></div><p><b>Kiểm chứng hóa học:</b> Khi tỉ lệ nước giảm về 0, điểm đẳng phí <code>78.15 °C</code> biến mất hoàn toàn, cho phép chưng cất thu hồi trực tiếp cồn tuyệt đối tinh khiết.</p>'
        }
      }
    }
  };
})();
