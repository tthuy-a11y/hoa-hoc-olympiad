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
            <li>Khối lượng mol các chất/gốc từ nguyên tử khối (<code>H = 1, Mg = 24, Cl = 35.5, Fe = 56</code>): <code>M(H₂) = 2 g/mol</code>; <code>M(Cl) = 35.5 g/mol</code>; <code>M(HCl) = 1 + 35.5 = 36.5 g/mol</code>; <code>M(MgCl₂) = 95 g/mol</code>; <code>M(FeCl₂) = 127 g/mol</code>.</li>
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
            <li>Nguyên tử khối và hệ số đổi đơn vị thể tích: <code>M(O) = 16 g/mol</code>, <code>M(H) = 1 g/mol</code>, <code>M(Cl) = 35.5 g/mol</code>; <code>1 L = 1000 mL</code>.</li>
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
            <li>Khối lượng mol từ nguyên tử khối (<code>H = 1, O = 16, S = 32, Cu = 64</code>): <code>M(CuSO₄) = 64 + 32 + 4 × 16 = 160 g/mol</code>; phần nước kết tinh <code>M(5H₂O) = 5 × 18 = 90 g/mol</code>; phân tử khối tinh thể hidrat <code>M(CuSO₄·5H₂O) = 160 + 90 = 250 g/mol</code>.</li>
            <li>Gọi <code>x</code> (đơn vị: <code>mol</code>; <code>x &gt; 0</code>) là số mol tinh thể <code>CuSO₄·5H₂O</code> kết tinh tách ra khi hạ nhiệt <code>316 g</code> dung dịch từ <code>85 °C</code> xuống <code>30 °C</code> ⇒ khối lượng tinh thể cần tìm là <code>m = 250x</code> (<code>g</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Thiết lập ẩn số mol tinh thể <code>x</code> với ba mốc khối lượng mol nguyên chẵn <code>160 g/mol</code> (<code>CuSO₄</code>), <code>90 g/mol</code> (<code>5H₂O</code>) và <code>250 g/mol</code> (<code>CuSO₄·5H₂O</code>).</p>

          <p><b>Bước 2 (Phân tích thành phần đầu ở 85 °C &amp; Lập phương trình cân bằng bão hòa ở 30 °C):</b> Trong <code>316 g</code> dung dịch bão hòa ở <code>85 °C</code> (gấp <code>316 ÷ 158 = 2.0</code> lần mẫu chuẩn), lượng chất tan khan và lượng nước ban đầu là:</p>
          <div class="math-block">m(CuSO₄<sub>đầu</sub>) = 316 × ${H.frac('58', '158')} = 116 g &nbsp;&nbsp;;&nbsp;&nbsp; m(H₂O<sub>đầu</sub>) = 316 × ${H.frac('100', '158')} = 200 g</div>
          <p>Khi có <code>x</code> mol tinh thể <code>CuSO₄·5H₂O</code> tách sang pha rắn và không có nước bay hơi ra ngoài môi trường:</p>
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

          <p><b>Bước 2 (Áp dụng phương trình cân bằng nhiệt cho quá trình hòa tan thu nhiệt):</b> Khi <code>n</code> mol <code>NH₄NO₃</code> hòa tan với <code>ΔH &gt; 0</code> trong túi chườm cô lập nhiệt, lượng nhiệt <code>Q<sub>thu</sub></code> mà quá trình phá vỡ mạng tinh thể hấp thụ được rút hoàn toàn từ nhiệt năng của <code>250 g</code> dung dịch:</p>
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
              <li><b>Nhận diện chất thực tế:</b> Tỉ lệ nguyên tử <code>n(C) : n(H) = 0.30 : 0.80 = 3 : 8</code>. Với hiđrocacbon no, giá trị <code>y ≤ 2x + 2</code> mà ở đây <code>8 = 2 × 3 + 2</code> vừa chạm trần bão hòa ⇒ <code>X</code> chính là khí propan <code>C₃H₈</code> (<code>M = 44 g/mol</code>, lượng đốt <code>0.10 mol = 4.4 g</code>)!</li>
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
            <p><b>Bước 2 (Áp dụng Định luật Bảo toàn Khối lượng Lomonosov – Lavoisier):</b> Khối lượng khí <code>O₂</code> đã phản ứng là <code>m(O₂<sub>pư</sub>) = 0.50 mol × 32 g/mol = 16.0 g</code>. Từ phương trình cân bằng khối lượng <code>m(X) + m(O₂<sub>pư</sub>) = m(CO₂) + m(H₂O)</code>, rút ngay ra <code>m(X)</code>:</p>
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
            <li>Khối lượng mol chuẩn (<code>H = 1, C = 12, O = 16</code>): <code>M(CO₂) = 44 g/mol</code>; <code>M(H₂O) = 18 g/mol</code>; khí chuẩn metan <code>M(CH₄) = 12 + 4 × 1 = 16 g/mol</code>.</li>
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
            <li><b>Thử lại lượng chất đốt:</b> Khối lượng mẫu đã đốt là <code>0.40 × 12 + 0.80 × 1 = 5.6 g</code>, ứng với <code>5.6 ÷ 56 = 0.10 mol C₄H₈</code>; khi cháy tạo <code>0.40 mol CO₂ (17.6 g)</code> và <code>0.40 mol H₂O (7.2 g)</code>, tỉ khối <code>56 ÷ 16 = 3.5</code> (khớp 100%).</li>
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
            <li>Khối lượng mol chuẩn (<code>H = 1, C = 12, O = 16</code>): <code>M(CO₂) = 12 + 2 × 16 = 44 g/mol</code>.</li>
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
          <p><b>Bước 2 (Giải tìm x, y và cộng lượng O₂ theo hai phương trình đốt cháy riêng lẻ):</b> Lấy <code>(2) − (1)</code> được <code>2y = 0.20 ⟹ y = 0.10 mol C₃H₈</code> và <code>x = 0.30 − 0.10 = 0.20 mol CH₄</code>. Viết hai phương trình cháy: <code>CH₄ + 2O₂ ⟶ CO₂ + 2H₂O</code> và <code>C₃H₈ + 5O₂ ⟶ 3CO₂ + 4H₂O</code>:</p>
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
            <li>Sản phẩm cháy thu được trọn vẹn: <code>m(CO₂) = 8.80 g</code> (<code>M = 44 g/mol</code>) và <code>m(H₂O) = 3.60 g</code> (<code>M = 18 g/mol</code>).</li>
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
          <p><b>Bước 1 (Tìm trực tiếp số mol thực nghiệm của cả 4 chất tham gia &amp; sản phẩm bằng Bảo toàn Khối lượng):</b> Không cần tìm công thức phân tử của <code>Z</code> trước! Ta đã có <code>n(Z) = 4.40 ÷ 88 = 0.05 mol</code>, <code>n(CO₂) = 8.80 ÷ 44 = 0.20 mol</code> và <code>n(H₂O) = 3.60 ÷ 18 = 0.20 mol</code>. Áp dụng Định luật Bảo toàn Khối lượng <code>m(Z) + m(O₂) = m(CO₂) + m(H₂O)</code> để tìm ngay số mol khí <code>O₂</code> đã phản ứng:</p>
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
            <li>Hệ số phân bố nồng độ ở nhiệt độ phòng: <code>K<sub>D</sub> = C<sub>hữu cơ</sub> ÷ C<sub>nước</sub> = 8.0</code> (tính theo cùng đơn vị nồng độ <code>g/mL</code> sau khi lắc đạt cân bằng nhiệt động).</li>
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
