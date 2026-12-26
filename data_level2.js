/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — CẤP ĐỘ 2 (LỚP 8–9: VÀO 10 CHUYÊN HÓA & IJSO)
   8 Chuyên Đề Trọng Tâm (201, 202, 208, 203, 204, 205, 206, 207) × 4 Bài Phân Bậc = 32 Bài Toán Chuyên Sâu
   ========================================================================== */

(function () {
  const H = window.SCIENCE_HELPERS || {
    frac: (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`,
    rxn: (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⟶</span></span>`,
    eqRxn: (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⇌</span></span>`,
    nuclide: (a, z, sym) => `<span class="m-nuclide"><span class="az"><span>${a}</span><span>${z}</span></span><span>${sym}</span></span>`
  };

  window.COMPILED_LEVEL_2 = [
    /* ======================================================================
       CHUYÊN ĐỀ 201: CẤU HÌNH ELECTRON & BIỆN LUẬN VỊ TRÍ BẢNG TUẦN HOÀN
       ====================================================================== */
    {
      id: 201,
      grade: 2,
      domain: 'atom',
      curriculumRank: 1,
      traditions: ['vn', 'ru_eu'],
      topic: 'Chuyên đề 01: Cấu Hình Electron & Biện Luận Vị Trí Bảng Tuần Hoàn',
      shortTitle: 'Cấu Hình Electron & Biện Luận Vị Trí Bảng Tuần Hoàn',
      title: 'Biện Luận Phi Kim Qua Oxit Cao Nhất & Hợp Chất Khí Với Hiđro',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP & Chuyên KHTN / IJSO Quốc Tế',
      stars: 3,
      vizId: 'chem_201_period',
      vizTitle: 'Trình Dựng Phân Lớp Orbital Electron & Ô Vị Trí Bảng Tuần Hoàn',
      vizGuideHtml: 'Kéo thanh trượt số hiệu nguyên tử Z để quan sát thứ tự lấp đầy các phân lớp s, p, d, cấu hình electron lớp ngoài cùng và công thức oxit – hiđrua tương ứng.',
      answerUnit: '',
      answerPlaceholder: 'Nhập số hiệu nguyên tử Z của nguyên tố R...',
      acceptedAnswers: ['16'],
      statementHtml: `
        <p>Nguyên tố phi kim <code>R</code> tạo được oxit cao nhất có công thức <code>RO₃</code>. Trong hợp chất khí với hiđro của <code>R</code>, tỉ lệ khối lượng giữa nguyên tố <code>R</code> và nguyên tố hiđro là <code>m(R) : m(H) = 16 : 1</code> (tức hiđro chiếm xấp xỉ <code>5.882%</code> về khối lượng). Cho nguyên tử khối của các nguyên tố: <code>H = 1, O = 16, S = 32, Se = 79</code>.</p>
        <p>Xác định số hiệu nguyên tử <code>Z</code> của nguyên tố <code>R</code> trong bảng tuần hoàn.</p>
      `,
      hints: [
        'Từ công thức oxit cao nhất <code>RO₃</code> (oxi hóa trị II), hãy xác định hóa trị cao nhất của <code>R</code> với oxi (cũng chính là số thứ tự nhóm A của phi kim <code>R</code>).',
        'Áp dụng quy tắc bù hóa trị tám của Mendeleev cho các phi kim nhóm IVA đến VIIA: <i>Hóa trị cao nhất với oxi + Hóa trị với hiđro = 8</i> để suy ra công thức hợp chất khí với hiđro.',
        'Dùng tỉ lệ khối lượng <code>m(R) : m(H) = 16 : 1</code> tìm nguyên tử khối <code>M(R)</code>, nhận diện nguyên tố và viết cấu hình electron suy ra <code>Z</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Một nguyên tố phi kim <code>R</code> thuộc nhóm <code>x</code>A (từ nhóm <code>IVA</code> đến <code>VIIA</code>, trừ Oxi và Flo) sở hữu <code>x</code> electron hóa trị ở lớp ngoài cùng. Khi kết hợp với oxi tạo oxit cao nhất, nó huy động tối đa cả <code>x</code> electron này để đạt mức oxi hóa dương cực đại <code>+x</code>. Ngược lại, khi kết hợp với hiđro tạo hợp chất khí bền vững, nguyên tử <code>R</code> chỉ cần góp chung thêm <code>8 − x</code> electron để hoàn tất vỏ bát tử (octet, <code>8</code> electron). Nếu thay công thức mò mẫm mà không xác lập quan hệ bù hóa trị <code>a + b = 8</code> của Mendeleev, học sinh sẽ không biết hợp chất khí chứa bao nhiêu nguyên tử <code>H</code> để lập tỉ lệ khối lượng!</p>
        <ol>
          <li><b>Mở khóa 1 (Giải mã hóa trị và nhóm từ oxit cao nhất):</b> Trong <code>RO₃</code>, mỗi nguyên tử oxi mang hóa trị <code>II</code> nên tổng đơn vị hóa trị của 3 nguyên tử oxi là <code>3 × 2 = 6</code> ⇒ <code>R</code> có hóa trị cao nhất với oxi là <code>a = 6</code>, thuộc nhóm <code>VIA</code>.</li>
          <li><b>Mở khóa 2 (Suy ra công thức hợp chất khí với hiđro &amp; Tìm M(R)):</b> Áp dụng quy tắc bù bát tử <code>b = 8 − a = 8 − 6 = 2</code> ⇒ Hợp chất khí với hiđro là <code>H₂R</code>; kết hợp tỉ lệ <code>m(R) : m(H) = 16 : 1</code> tìm ra nguyên tử khối <code>M(R) = 32 g/mol</code> (Lưu huỳnh <code>S</code>).</li>
          <li><b>Mở khóa 3 (Dựng cấu hình electron phân lớp chốt số hiệu Z):</b> Từ vị trí của Lưu huỳnh (chu kỳ 3, nhóm <code>VIA</code>) hoặc từ mối quan hệ hạt nhân <code>M = 32</code> của đồng vị bền phổ biến <code>³²S</code>, viết cấu hình phân lớp đầy đủ <code>1s² 2s² 2p⁶ 3s² 3p⁴</code> để cộng tổng số electron ra <code>Z = 16</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy tắc bù hóa trị 8 & Cấu hình phân lớp ★',
          title: 'Xác lập công thức hiđrua từ nhóm VIA, giải nguyên tử khối và điền phân lớp Klechkowski',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn SI &amp; Thiết lập mô hình hóa trị gốc):</b></p>
            <ul>
              <li>Công thức oxit cao nhất của phi kim <code>R</code>: <code>RO₃</code> (trong đó nguyên tố Oxi luôn mang hóa trị <code>II</code>, nguyên tử khối <code>M(O) = 16 g/mol</code>).</li>
              <li>Tỉ lệ khối lượng hai nguyên tố trong hợp chất khí với hiđro: <code>m(R) : m(H) = 16 : 1</code> (tương đương phần trăm khối lượng hiđro <code>%m(H) = [1 ÷ (16 + 1)] × 100% ≈ 5.882%</code>, với <code>M(H) = 1 g/mol</code>).</li>
              <li>Bảng nguyên tử khối tham chiếu chuẩn: <code>S = 32 g/mol</code>, <code>Se = 79 g/mol</code>. Gọi <code>a</code> là hóa trị cao nhất của <code>R</code> với oxi và <code>b</code> là hóa trị của <code>R</code> trong hợp chất khí với hiđro <code>H<sub>b</sub>R</code>.</li>
              <li>Xác định hóa trị <code>a</code> từ quy tắc hóa trị trong <code>R₁O₃</code>: <code>1 × a = 3 × II ⟹ a = VI (6)</code>. Suy ra <code>R</code> thuộc nhóm <code>VIA</code> của bảng tuần hoàn (loại trừ Oxi vì Oxi không tạo được oxit <code>OO₃</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Phi kim <code>R</code> thuộc nhóm <code>VIA</code> (từ chu kỳ 3 trở đi), có hóa trị cao nhất với oxi là <code>a = 6</code>.</p>

            <p><b>Bước 2 (Áp dụng quy tắc bù hóa trị 8 Mendeleev &amp; Lập hệ thức chữ tường minh):</b></p>
            <p>Với mọi phi kim thuộc các nhóm từ <code>IVA</code> đến <code>VIIA</code> tạo được đồng thời cả oxit cao nhất lẫn hợp chất khí với hiđro, tổng hóa trị cao nhất với oxi (<code>a</code>) và hóa trị với hiđro (<code>b</code>) luôn tuân theo định luật bát tử:</p>
            <div class="math-block">a + b = 8 &nbsp;⟹&nbsp; b = 8 − a = 8 − 6 = 2 &nbsp;⟹&nbsp; Công thức hợp chất khí là H₂R</div>
            <p>Áp dụng Định luật Thành phần không đổi (Proust) cho <code>1 mol</code> phân tử <code>H₂R</code> (chứa <code>1 mol</code> nguyên tử <code>R</code> nặng <code>M(R)</code> gam và <code>2 mol</code> nguyên tử <code>H</code> nặng <code>2 × M(H)</code> gam), ta thiết lập hệ thức tỉ lệ khối lượng:</p>
            <div class="math-block"><span class="m-frac"><span class="num">m(R)</span><span class="den">m(H)</span></span> = <span class="m-frac"><span class="num">1 × M(R)</span><span class="den">b × M(H)</span></span> = <span class="m-frac"><span class="num">M(R)</span><span class="den">2 × 1</span></span></div>
            <ul>
              <li><code>M(R)</code> (<code>g/mol</code>): khối lượng mol nguyên tử (nguyên tử khối) của phi kim <code>R</code> cần xác định.</li>
              <li><code>b × M(H) = 2 × 1 = 2 g/mol</code>: tổng khối lượng của <code>2 mol</code> nguyên tử hiđro liên kết với <code>1 mol</code> nguyên tử <code>R</code> trong <code>H₂R</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Hợp chất khí với hiđro có công thức <code>H₂R</code> và thỏa mãn phương trình chữ <code>M(R) ÷ 2 = m(R) ÷ m(H)</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Viết cấu hình electron tìm Z):</b></p>
            <p>Thay tỉ số khối lượng thực nghiệm <code>m(R) : m(H) = 16 : 1</code> vào phương trình vừa lập và giải tìm <code>M(R)</code>:</p>
            <div class="math-block"><span class="m-frac"><span class="num">M(R)</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">16</span><span class="den">1</span></span> &nbsp;⟺&nbsp; M(R) = 2 × 16 = 32 g/mol</div>
            <p>Đối chiếu với dữ kiện nguyên tử khối (<code>H = 1, O = 16, S = 32, Se = 79</code>), ta nhận diện chính xác <code>R</code> là nguyên tố <b>Lưu huỳnh (<code>S</code>)</b>. Lưu huỳnh nằm ở <b>chu kỳ 3</b> (có 3 lớp electron: <code>K, L, M</code>) và thuộc <b>nhóm <code>VIA</code></b> (lớp ngoài cùng thứ 3 có <code>6</code> electron hóa trị phân bố dạng <code>3s² 3p⁴</code>, hai lớp trong <code>n = 1</code> và <code>n = 2</code> đã bão hòa tối đa). Phân bố electron theo trật tự mức năng lượng Klechkowski ở trạng thái cơ bản:</p>
            <div class="math-block">Cấu hình S: &nbsp; 1s² 2s² 2p⁶ 3s² 3p⁴ &nbsp;⟹&nbsp; Z = 2 + 2 + 6 + 2 + 4 = 16</div>
            <p>✅ <b>Chốt Bước 3:</b> Nguyên tố <code>R</code> là Lưu huỳnh (<code>S</code>) có cấu hình <code>[Ne] 3s² 3p⁴</code> và số hiệu nguyên tử <code>Z = 16</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra phần trăm khối lượng &amp; Kết luận):</b></p>
            <p>Ta kiểm chứng ngược toàn bộ các tính chất hóa học và định lượng của <code>S (Z = 16, M = 32 g/mol)</code> với đề bài:</p>
            <ul>
              <li><b>Kiểm tra oxit cao nhất:</b> Cấu hình lớp ngoài cùng <code>3s² 3p⁴</code> có <code>6</code> electron hóa trị ⇒ Số oxi hóa dương cao nhất là <code>+6</code> trong lưu huỳnh trioxit <code>SO₃</code> (khớp dạng <code>RO₃</code>).</li>
              <li><b>Kiểm tra hợp chất khí với hiđro:</b> Khí hiđro sunfua <code>H₂S</code> có phân tử khối <code>M(H₂S) = 2 × 1 + 32 = 34 g/mol</code>; tỉ lệ <code>m(S) : m(H) = 32 : 2 = 16 : 1</code> và <code>%m(H) = (2 ÷ 34) × 100% ≈ 5.8824%</code> (khớp tuyệt đối con số <code>5.882%</code> trong đề gốc!).</li>
            </ul>
            <p>Vậy số hiệu nguyên tử của nguyên tố <code>R</code> là <code>Z = 16</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Quét chuỗi cấu hình ns²np⁴ nhóm Chalcogen',
          title: 'Khảo sát tính đơn điệu hàm phần trăm khối lượng hiđro dọc theo cột nhóm VIA',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập họ cấu hình tổng quát của các phi kim tạo được oxit RO₃):</b></p>
            <p>Mọi nguyên tố nhóm <code>VIA</code> (họ Chalcogen) đều có cấu hình electron lớp ngoài cùng dạng <code>ns² np⁴</code> (<code>6</code> electron hóa trị). Tuy nhiên, nguyên tố đầu nhóm ở chu kỳ 2 là Oxi (<code>n = 2, Z = 8: 1s² 2s² 2p⁴</code>) có độ âm điện rất lớn (<code>3.44</code>) và không có phân lớp <code>2d</code> trống để kích thích electron nên không thể tạo oxit <code>OO₃</code>. Do đó <code>R</code> bắt buộc thuộc nhóm <code>VIA</code> từ chu kỳ <code>n ≥ 3</code> trở đi, tạo hợp chất khí với hiđro dạng <code>H₂R</code>.</p>

            <p><b>Bước 2 (Khảo sát hàm phần trăm khối lượng hiđro dọc theo số chu kỳ n):</b></p>
            <p>Biểu diễn phần trăm khối lượng của hiđro trong phân tử <code>H₂R</code> như một hàm nghịch biến nghiêm ngặt theo nguyên tử khối <code>M(R)</code> rồi thử trực tiếp các ứng viên nhóm <code>VIA</code> (<code>S</code> ở <code>n = 3, Z = 16</code>; <code>Se</code> ở <code>n = 4, Z = 34</code>):</p>
            <div class="math-block">%m(H) = <span class="m-frac"><span class="num">2</span><span class="den">M(R) + 2</span></span> × 100% &nbsp;⟹&nbsp; Với S (M = 32): <span class="m-frac"><span class="num">2</span><span class="den">32 + 2</span></span> × 100% ≈ 5.882% &nbsp;;&nbsp; Với Se (M = 79): <span class="m-frac"><span class="num">2</span><span class="den">79 + 2</span></span> × 100% ≈ 2.469%</div>
            <p>Vì khi đi từ trên xuống dưới trong nhóm <code>VIA</code> (<code>Z</code> tăng từ <code>16 → 34 → 52</code>), nguyên tử khối <code>M(R)</code> tăng mạnh làm <code>%m(H)</code> giảm đơn điệu từ <code>5.882%</code> xuống <code>2.469%</code> rồi <code>1.538%</code> (<code>H₂Te</code>), phương trình chỉ có nghiệm duy nhất tại <code>n = 3</code> ứng với Lưu huỳnh (<code>1s² 2s² 2p⁶ 3s² 3p⁴</code>, <code>Z = 16</code>).</p>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
            <p>Cách 1 là chuẩn mực trình bày tự luận tuyển sinh vào 10 Chuyên Hóa khi cần biến đổi đại số tường minh. Ngược lại, Cách 2 (quét trực tiếp họ <code>ns² np⁴</code> với <code>n ≥ 3</code>) cực kỳ lợi hại trong các bài thi trắc nghiệm tốc độ IJSO / SJChO hoặc trong các bài toán nâng cao chỉ cho <b>bất đẳng thức kẹp khoảng</b> (ví dụ: <i>"tìm phi kim tạo <code>RO₃</code> mà hợp chất khí với hiđro có <code>3% &lt; %m(H) &lt; 8%</code>"</i> — quét hàm đơn điệu chốt ngay <code>Z = 16</code> trong 5 giây!).</p>
          `
        }
      ],
      finalAnswerHtml: 'Nguyên tố <code>R</code> là lưu huỳnh (<code>S</code>) có số hiệu nguyên tử <code>Z = 16</code>.',
      answerCalcHtml: '<code>RO₃ (O hóa trị II) ⟹ R nhóm VIA (a = 6) ⟹ b = 8 − 6 = 2 (H₂R) ⟹ M(R) = 2 × 16 = 32 g/mol (S) ⟹ 1s²2s²2p⁶3s²3p⁴ ⟹ Z = 16</code>.',
      answerVerifyHtml: 'Thử lại với Lưu huỳnh (<code>Z = 16, M = 32</code>): oxit cao nhất là <code>SO₃</code>; hiđrua khí là <code>H₂S</code> (<code>M = 34 g/mol</code>) có <code>m(S) : m(H) = 32 : 2 = 16 : 1</code> và <code>%m(H) = (2 ÷ 34) × 100% ≈ 5.8824%</code>, trong khi Selen (<code>Z = 34, M = 79</code>) cho <code>m(Se) : m(H) = 39.5 : 1</code> (loại).',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm Chuyên Hóa – IJSO thường gặp</div><ul><li><b>Bẫy 1 (Nhầm chỉ số oxi thành hóa trị của R):</b> Nhìn thấy chữ số <code>3</code> trong <code>RO₃</code> liền ngộ nhận <code>R</code> có hóa trị <code>III</code> (nhóm <code>IIIA</code>), rồi viết sai công thức với hiđro thành <code>RH₅</code> hoặc <code>RH₃</code> (dẫn tới đáp số sai <code>M = 80</code> hoặc <code>M = 48</code> là Titan!). Luôn nhớ Oxi có hóa trị <code>II</code> nên <code>RO₃</code> là dạng rút gọn của <code>R₂O₆</code> (hóa trị <code>VI</code>).</li><li><b>Bẫy 2 (Điền nhầm nguyên tử khối M thay vì số hiệu nguyên tử Z):</b> Sau khi giải đúng <code>M(R) = 32</code> (Lưu huỳnh), nhiều thí sinh vội vàng điền ngay đáp số sai <code>32</code> vào ô kết quả thay vì tính tổng số electron <code>Z = 16</code>!</li><li><b>Bẫy 3 (Quên ngoại lệ của Oxi và Flo trong bài toán tổng quát):</b> Quy tắc <code>a + b = 8</code> không áp dụng cho Oxi (<code>Z = 8</code>, nhóm <code>VIA</code> nhưng không tạo <code>OO₃</code>) và Flo (<code>Z = 9</code>, nhóm <code>VIIA</code> nhưng chỉ có số oxi hóa <code>−1</code> trong hợp chất, không tạo <code>F₂O₇</code>).</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Bốn cặp đối xứng "Oxit cao nhất ↔ Hợp chất khí với H" cần thuộc nằm lòng cho kỳ thi Chuyên Hóa: Nhóm <code>IVA</code> (<code>RO₂ ↔ RH₄</code>), Nhóm <code>VA</code> (<code>R₂O₅ ↔ RH₃</code>), Nhóm <code>VIA</code> (<code>RO₃ ↔ H₂R</code>), Nhóm <code>VIIA</code> (<code>R₂O₇ ↔ HR</code>).</p>',
      exam2: {
        title: 'Hai Nguyên Tố Đứng Kế Tiếp Cùng Chu Kỳ & Tổng Electron Phân Lớp p',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hà Nội – Amsterdam & HSG Hóa 9 Cấp Tỉnh',
        twistSummary: 'Tìm cặp Z kế tiếp nhau trong cùng chu kỳ rồi đếm chọn lọc tổng số electron thuộc các phân lớp p.',
        answerUnit: 'electron',
        answerPlaceholder: 'Nhập tổng số electron phân lớp p của nguyên tử B...',
        acceptedAnswers: ['7'],
        statementHtml: `
          <p>Hai nguyên tố <code>A</code> và <code>B</code> đứng kế tiếp nhau trong cùng một chu kỳ của bảng tuần hoàn (với <code>Z<sub>B</sub> &gt; Z<sub>A</sub></code>) và có tổng số đơn vị điện tích hạt nhân bằng <code>25</code>. Biết các electron ở trạng thái cơ bản được phân bố lần lượt vào các phân lớp theo chiều tăng mức năng lượng <code>1s, 2s, 2p, 3s, 3p...</code></p>
          <p>Tính tổng số electron thuộc các phân lớp <code>p</code> trong một nguyên tử <code>B</code> ở trạng thái cơ bản.</p>
        `,
        hints: [
          'Hai nguyên tố đứng kế tiếp nhau trong cùng một chu kỳ của bảng tuần hoàn thì số hiệu nguyên tử hơn kém nhau đúng <code>1</code> đơn vị: <code>Z<sub>B</sub> − Z<sub>A</sub> = 1</code>.',
          'Giải hệ <code>Z<sub>A</sub> + Z<sub>B</sub> = 25</code> và <code>Z<sub>B</sub> − Z<sub>A</sub> = 1</code> để tìm <code>Z<sub>A</sub></code> và <code>Z<sub>B</sub></code> (nhớ kiểm tra xem cả hai có thực sự nằm cùng một chu kỳ không!).',
          'Viết đầy đủ cấu hình electron theo phân lớp của <code>B</code> rồi cộng riêng số mũ của tất cả các phân lớp chữ <code>p</code> (gồm cả <code>2p</code> và <code>3p</code>)!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong bảng tuần hoàn Mendeleev, các nguyên tố được sắp xếp theo chiều tăng dần từng đơn vị của điện tích hạt nhân <code>Z</code> dọc theo mỗi hàng ngang (chu kỳ). Vì thế, hai nguyên tố <code>A</code> và <code>B</code> đứng kế tiếp nhau trong cùng một chu kỳ luôn hơn kém nhau đúng <code>1</code> proton (<code>Z<sub>B</sub> − Z<sub>A</sub> = 1</code>). Tuy nhiên, sau khi giải ra <code>Z<sub>B</sub> = 13</code>, cái bẫy phân loại học sinh giỏi nằm ở việc đọc chính xác câu hỏi: đề không hỏi số electron lớp ngoài cùng (<code>3</code>), cũng không hỏi số electron ở phân lớp ngoài cùng <code>3p</code> (<code>1</code>), mà hỏi <b>tổng số electron thuộc tất cả các phân lớp <code>p</code></b> xuyên suốt từ lớp trong ra lớp ngoài!</p>
          <ol>
            <li><b>Mở khóa 1 (Thiết lập hệ phương trình hạt nhân kế tiếp):</b> Ghép tổng điện tích hạt nhân <code>Z<sub>A</sub> + Z<sub>B</sub> = 25</code> với hiệu số kế tiếp cùng chu kỳ <code>Z<sub>B</sub> − Z<sub>A</sub> = 1</code> (với <code>Z<sub>B</sub> &gt; Z<sub>A</sub></code>) để giải tìm <code>Z<sub>A</sub> = 12</code> và <code>Z<sub>B</sub> = 13</code>.</li>
            <li><b>Mở khóa 2 (Kiểm định điều kiện cùng chu kỳ &amp; Phân bố Klechkowski):</b> Xác nhận <code>Z = 12 (Mg)</code> và <code>Z = 13 (Al)</code> đều có 3 lớp electron (cùng thuộc chu kỳ 3, không bị cắt ngang qua khí hiếm!), rồi điền <code>13</code> electron lần lượt vào <code>1s, 2s, 2p, 3s, 3p</code>.</li>
            <li><b>Mở khóa 3 (Lọc và cộng toàn bộ các phân lớp họ p):</b> Thu nhặt số mũ electron trên cả phân lớp <code>2p⁶</code> (lớp L bên trong) lẫn phân lớp <code>3p¹</code> (lớp M ngoài cùng) để chốt kết quả <code>6 + 1 = 7</code> electron.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Thiết lập ẩn số &amp; Điều kiện biên bảng tuần hoàn):</b></p>
          <ul>
            <li>Gọi <code>Z<sub>A</sub></code> và <code>Z<sub>B</sub></code> (<code>Z<sub>A</sub>, Z<sub>B</sub> ∈ ℕ*</code>) lần lượt là số đơn vị điện tích hạt nhân (cũng là số hiệu nguyên tử và tổng số electron trong nguyên tử trung hòa) của hai nguyên tố <code>A</code> và <code>B</code>.</li>
            <li>Theo giả thiết, tổng số đơn vị điện tích hạt nhân của hai nguyên tử bằng <code>25</code>: <code>Z<sub>A</sub> + Z<sub>B</sub> = 25</code>, với thứ tự <code>Z<sub>B</sub> &gt; Z<sub>A</sub></code>.</li>
            <li>Vì <code>A</code> và <code>B</code> đứng kế tiếp nhau trong <b>cùng một chu kỳ</b>, số hiệu nguyên tử của chúng hơn kém nhau đúng <code>1</code> đơn vị: <code>Z<sub>B</sub> − Z<sub>A</sub> = 1</code> (đồng thời <code>Z<sub>A</sub></code> không được rơi vào cột khí hiếm <code>Z ∈ {2, 10, 18, 36...}</code> vì nguyên tố kế tiếp sau khí hiếm sẽ nhảy sang chu kỳ mới!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Bài toán quy về hệ hai phương trình bậc nhất <code>Z<sub>A</sub> + Z<sub>B</sub> = 25</code> và <code>Z<sub>B</sub> − Z<sub>A</sub> = 1</code> kèm điều kiện cùng số lớp electron.</p>

          <p><b>Bước 2 (Giải hệ phương trình hạt nhân &amp; Thiết lập quy tắc điền phân lớp năng lượng):</b></p>
          <p>Ta thiết lập hệ phương trình đại số xác định <code>Z<sub>A</sub>, Z<sub>B</sub></code> và kiểm tra dung lượng bão hòa của từng phân lớp theo nguyên lý vững bền Klechkowski – Pauli:</p>
          <div class="math-block">Z<sub>A</sub> + Z<sub>B</sub> = 25 &nbsp;&nbsp;và&nbsp;&nbsp; Z<sub>B</sub> − Z<sub>A</sub> = 1 &nbsp;⟹&nbsp; Z<sub>B</sub> = <span class="m-frac"><span class="num">25 + 1</span><span class="den">2</span></span> &nbsp;;&nbsp; Z<sub>A</sub> = <span class="m-frac"><span class="num">25 − 1</span><span class="den">2</span></span></div>
          <ul>
            <li>Trật tự mức năng lượng tăng dần cho các nguyên tố đầu bảng tuần hoàn (<code>Z ≤ 18</code>): <code>1s &lt; 2s &lt; 2p &lt; 3s &lt; 3p</code>.</li>
            <li>Số electron tối đa trên mỗi loại phân lớp: phân lớp <code>s</code> chứa tối đa <code>2</code> electron (<code>1</code> orbital); phân lớp <code>p</code> chứa tối đa <code>6</code> electron (<code>3</code> orbital).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Công thức nghiệm là <code>Z<sub>B</sub> = (25 + 1) ÷ 2</code> và <code>Z<sub>A</sub> = (25 − 1) ÷ 2</code>, phân bố electron theo dãy <code>1s → 2s → 2p → 3s → 3p</code>.</p>

          <p><b>Bước 3 (Tính toán tường minh cấu hình electron của B &amp; Cộng tổng electron phân lớp p):</b></p>
          <p>Thực hiện phép tính số học tìm số hiệu nguyên tử của hai nguyên tố:</p>
          <div class="math-block">Z<sub>B</sub> = <span class="m-frac"><span class="num">26</span><span class="den">2</span></span> = 13 &nbsp;(Nhôm, Al) &nbsp;&nbsp;;&nbsp;&nbsp; Z<sub>A</sub> = <span class="m-frac"><span class="num">24</span><span class="den">2</span></span> = 12 &nbsp;(Magie, Mg)</div>
          <p>Điền lần lượt <code>13</code> electron của nguyên tử <code>B (Al)</code> ở trạng thái cơ bản vào các phân lớp từ mức năng lượng thấp lên cao: <code>1s</code> nhận <code>2e</code> (còn <code>11e</code>) → <code>2s</code> nhận <code>2e</code> (còn <code>9e</code>) → <code>2p</code> nhận tối đa <code>6e</code> (còn <code>3e</code>) → <code>3s</code> nhận <code>2e</code> (còn <code>1e</code>) → <code>3p</code> nhận nốt <code>1e</code> cuối cùng:</p>
          <div class="math-block">B (Z = 13): &nbsp; 1s² 2s² 2p⁶ 3s² 3p¹ &nbsp;⟹&nbsp; ∑e<sub>p</sub> = e(2p) + e(3p) = 6 + 1 = 7 electron</div>
          <p>(Đối chiếu nguyên tử <code>A</code> có <code>Z<sub>A</sub> = 12: 1s² 2s² 2p⁶ 3s²</code> cũng có 3 lớp electron ⇒ Cả <code>Mg</code> nhóm <code>IIA</code> và <code>Al</code> nhóm <code>IIIA</code> đều thuộc <b>chu kỳ 3</b>, mà ở chu kỳ 3 chưa có kim loại chuyển tiếp họ <code>d</code> xen giữa nhóm <code>IIA</code> và <code>IIIA</code> nên chúng thực sự đứng sát cạnh nhau!).</p>
          <p>✅ <b>Chốt Bước 3:</b> Nguyên tử <code>B (Al, Z = 13)</code> có hai phân lớp họ <code>p</code> là <code>2p⁶</code> và <code>3p¹</code> với tổng cộng <code>7</code> electron.</p>

          <p><b>Bước 4 (Thử lại tổng bảo toàn hạt electron &amp; Kết luận):</b></p>
          <p>Kiểm tra tổng số electron trên toàn bộ các phân lớp của <code>A</code> và <code>B</code>:</p>
          <ul>
            <li>Tổng electron họ <code>s</code> của <code>B</code>: <code>e(1s) + e(2s) + e(3s) = 2 + 2 + 2 = 6</code> electron.</li>
            <li>Cộng với tổng electron họ <code>p</code> vừa tìm được: <code>∑e<sub>s</sub> + ∑e<sub>p</sub> = 6 + 7 = 13 = Z<sub>B</sub></code> (bảo toàn hạt chính xác 100%, đồng thời <code>Z<sub>A</sub> + Z<sub>B</sub> = 12 + 13 = 25</code>).</li>
          </ul>
          <p>Vậy tổng số electron thuộc các phân lớp <code>p</code> trong một nguyên tử <code>B</code> ở trạng thái cơ bản là <code>7 electron</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Khoanh vùng họ phân lớp cho nguyên tử có Z = 13):</b></p>
          <p>Sau khi tìm nhanh <code>Z<sub>B</sub> = (25 + 1) ÷ 2 = 13</code>, ta nhận xét <code>13 &lt; 19</code> (chưa bước sang chu kỳ 4 và hoàn toàn chưa có electron nào điền vào phân lớp <code>3d</code>). Do đó, mọi electron trong vỏ nguyên tử <code>B</code> chỉ thuộc một trong hai họ phân lớp duy nhất là họ <code>s</code> hoặc họ <code>p</code>: <code>Z<sub>B</sub> = ∑e<sub>s</sub> + ∑e<sub>p</sub></code>.</p>

          <p><b>Bước 2 (Tính nhanh bằng phép trừ phần bù của 3 phân lớp s đã bão hòa):</b></p>
          <p>Vì <code>12 &lt; Z<sub>B</sub> = 13 ≤ 18</code>, nguyên tử <code>B</code> thuộc chu kỳ 3 và đã vượt qua nhóm <code>IIA</code> (<code>Z = 12</code>), nghĩa là cả ba phân lớp <code>1s, 2s, 3s</code> đều đã bão hòa trọn vẹn <code>2</code> electron mỗi phân lớp:</p>
          <div class="math-block">∑e<sub>s</sub> = 3 × 2 = 6 electron &nbsp;⟹&nbsp; ∑e<sub>p</sub> = Z<sub>B</sub> − ∑e<sub>s</sub> = 13 − 6 = 7 electron</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Kết quả <code>7 electron</code> trùng khớp tuyệt đối với Cách 1. Phép trừ phần bù của Cách 2 tỏ ra siêu tốc và chống nhầm lẫn cực tốt khi gặp các nguyên tố có số hiệu nguyên tử lớn (ví dụ tìm tổng electron phân lớp <code>p</code> của Brom <code>Z = 35</code>: trừ đi <code>4 × 2 = 8</code> electron họ <code>s</code> của <code>1s..4s</code> và <code>10</code> electron của <code>3d¹⁰</code> ra ngay <code>35 − 8 − 10 = 17</code> electron <code>p</code> mà không sợ đếm sót lớp trong!).</p>
        `,
        finalAnswerHtml: 'Nguyên tử <code>B</code> (<code>Al, Z = 13</code>) có tổng cộng <code>7</code> electron thuộc các phân lớp <code>p</code>.',
        answerCalcHtml: '<code>Z<sub>B</sub> = (25 + 1) ÷ 2 = 13 (Al, chu kỳ 3); Z<sub>A</sub> = 12 (Mg, chu kỳ 3) ⟹ Cấu hình B: 1s² 2s² 2p⁶ 3s² 3p¹ ⟹ ∑e<sub>p</sub> = 6 + 1 = 7 electron</code>.',
        answerVerifyHtml: 'Kiểm chứng phân bố vỏ nguyên tử Al (<code>Z = 13</code>): tổng electron họ <code>s</code> là <code>2 + 2 + 2 = 6</code>, tổng electron họ <code>p</code> là <code>6 + 1 = 7</code>; cộng lại <code>6 + 7 = 13 = Z<sub>B</sub></code>, và <code>Mg (12) – Al (13)</code> đứng kế tiếp nhau ở chu kỳ 3 có <code>12 + 13 = 25</code> (khớp 100%).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển trong đề Chuyên Hà Nội – Ams &amp; HSG Hóa 9</div><ul><li><b>Bẫy 1 (Quên cộng 6 electron ở phân lớp 2p⁶ bên trong):</b> Thí sinh chỉ nhìn vào phân lớp cuối cùng <code>3p¹</code> rồi vội vàng trả lời đáp số sai <code>1</code>, hoặc cộng electron lớp ngoài cùng <code>3s² 3p¹</code> trả lời đáp số sai <code>3</code>! Đề hỏi tổng electron thuộc <b>các phân lớp p</b> nên phải cộng đủ mọi lớp (<code>2p⁶ + 3p¹ = 7</code>).</li><li><b>Bẫy 2 (Bẫy nghiệm ngoại lai khác chu kỳ trong bài toán tổng quát):</b> Luôn phải kiểm tra lại hai nghiệm <code>Z<sub>A</sub>, Z<sub>B</sub></code> có thực sự nằm <b>cùng một chu kỳ</b> hay không! Ví dụ nếu đề bẫy cho <code>Z<sub>A</sub> + Z<sub>B</sub> = 21</code> hoặc <code>37</code>, giải máy móc ra <code>(10, 11)</code> là <code>Ne</code> (chu kỳ 2) và <code>Na</code> (chu kỳ 3) — không cùng chu kỳ, phải kết luận vô nghiệm; hoặc ở chu kỳ 4 nếu ra <code>Z = 12</code> và <code>13</code> thì đúng, nhưng ở chu kỳ 4 giữa nhóm <code>IIA (Ca = 20)</code> và nhóm <code>IIIA (Ga = 31)</code> có tới 10 kim loại chuyển tiếp họ <code>3d</code> xen vào!</li></ul>'
      },
      exam3: {
        title: 'Biện Luận Cặp Ion Đẳng Electron X²⁺ và Y⁻ Có Cấu Hình Khí Hiếm Argon',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên KHTN & Olympic Mendeleev Junior / SJChO',
        twistSummary: 'Khôi phục số hiệu nguyên tử gốc từ cấu hình ion: cation dương đã nhường bớt e còn anion âm đã nhận thêm e.',
        answerUnit: 'g/mol',
        answerTolerance: { value: 111, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập phân tử khối của hợp chất XY₂ (g/mol)...',
        acceptedAnswers: ['111'],
        statementHtml: `
          <p>Hai nguyên tố <code>X</code> và <code>Y</code> kết hợp với nhau tạo thành hợp chất ion bền vững có công thức <code>XY₂</code>. Biết cả cation <code>X²⁺</code> lẫn anion <code>Y⁻</code> đều có cùng cấu hình electron giống hệt khí hiếm Argon (<code>Ar</code>, <code>Z = 18</code>: <code>1s² 2s² 2p⁶ 3s² 3p⁶</code>). Cho nguyên tử khối: <code>S = 32, Cl = 35.5, K = 39, Ca = 40</code>.</p>
          <p>Tính phân tử khối của hợp chất <code>XY₂</code> (theo đơn vị <code>g/mol</code>).</p>
        `,
        hints: [
          'Nguyên tử trung hòa <code>X</code> phải <b>nhường đi 2 electron</b> mới biến thành ion dương <code>X²⁺</code> có <code>18</code> electron! Vậy lúc chưa nhường, nguyên tử <code>X</code> có bao nhiêu electron (và bao nhiêu proton)?',
          'Ngược lại, nguyên tử trung hòa <code>Y</code> phải <b>nhận thêm 1 electron</b> mới biến thành ion âm <code>Y⁻</code> có <code>18</code> electron! Vậy lúc chưa nhận, nguyên tử <code>Y</code> có bao nhiêu proton?',
          'Xác định đúng hai nguyên tố <code>X, Y</code> từ bảng nguyên tử khối đã cho rồi tính <code>M(XY₂) = M(X) + 2 × M(Y)</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi các nguyên tử kim loại và phi kim trao đổi electron để tạo liên kết ion, chỉ có <b>lớp vỏ electron ngoài cùng</b> biến đổi để đạt cấu hình bền vững <code>18</code> electron của khí hiếm Argon (<code>1s² 2s² 2p⁶ 3s² 3p⁶</code>), còn <b>điện tích hạt nhân <code>+Z</code> (số hạt proton)</b> tuyệt đối bất biến! Nhiều học sinh nhẩm vội trong đầu rất dễ bị đánh lừa bởi dấu cộng <code>(+)</code> và dấu trừ <code>(−)</code> trên ký hiệu ion vì quên mất rằng mỗi hạt electron mang điện tích âm (<code>−1</code>): mất hạt mang điện âm thì mới thành ion dương, còn nhận thêm hạt mang điện âm thì biến thành ion âm!</p>
          <ol>
            <li><b>Mở khóa 1 (Đếm tổng số electron của vỏ khí hiếm Argon):</b> Cộng toàn bộ số mũ trên cấu hình <code>1s² 2s² 2p⁶ 3s² 3p⁶</code> xác nhận cả cation <code>X²⁺</code> lẫn anion <code>Y⁻</code> đều là các hạt đẳng electron chứa đúng <code>e<sub>ion</sub> = 18</code> electron.</li>
            <li><b>Mở khóa 2 (Truy ngược số hiệu nguyên tử Z từ bán phản ứng nhường – nhận e):</b> Nguyên tử <code>X</code> đã nhường đi <code>2e</code> để còn <code>18e</code> nên lúc trung hòa có <code>Z<sub>X</sub> = 18 + 2 = 20 (Ca)</code>; nguyên tử <code>Y</code> đã nhận thêm <code>1e</code> để đạt <code>18e</code> nên lúc trung hòa có <code>Z<sub>Y</sub> = 18 − 1 = 17 (Cl)</code>.</li>
            <li><b>Mở khóa 3 (Kiểm tra công thức hợp chất ion XY₂ &amp; Cộng phân tử khối):</b> Đối chiếu hóa trị điện tích <code>Ca²⁺</code> ghép với <code>2 Cl⁻</code> tạo <code>CaCl₂</code> hoàn toàn khớp dạng <code>XY₂</code>, từ đó tính <code>M(CaCl₂) = 40 + 2 × 35.5 = 111 g/mol</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm đếm số electron vỏ Argon &amp; Định nghĩa kí hiệu hạt):</b></p>
          <ul>
            <li>Công thức phân tử hợp chất ion bền vững: <code>XY₂</code>, cấu tạo từ <code>1</code> cation kim loại <code>X²⁺</code> (điện tích <code>q<sub>X</sub> = +2</code>) và <code>2</code> anion phi kim <code>Y⁻</code> (điện tích <code>q<sub>Y</sub> = −1</code>).</li>
            <li>Cấu hình electron chung của cả hai ion <code>X²⁺</code> và <code>Y⁻</code> giống khí hiếm Argon: <code>1s² 2s² 2p⁶ 3s² 3p⁶</code> ⇒ Tổng số electron trong mỗi ion là <code>e(X²⁺) = e(Y⁻) = 2 + 2 + 6 + 2 + 6 = 18</code> electron.</li>
            <li>Bảng nguyên tử khối chuẩn theo đề: <code>S = 32 g/mol, Cl = 35.5 g/mol, K = 39 g/mol, Ca = 40 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Cả hai ion <code>X²⁺</code> và <code>Y⁻</code> đều thuộc dãy đẳng electron <code>18e</code> của Argon, tạo phân tử trung hòa <code>XY₂</code>.</p>

          <p><b>Bước 2 (Thiết lập phương trình bảo toàn hạt electron qua quá trình ion hóa):</b></p>
          <p>Trong nguyên tử trung hòa bất kỳ, số electron ban đầu bằng đúng số proton trong hạt nhân (<code>e<sub>nguyên tử</sub> = Z</code>). Khi chuyển thành ion mang điện tích đại số <code>q</code> (với mỗi electron mang điện tích <code>−1</code>), ta có các bán phản ứng và hệ thức bảo toàn điện tích:</p>
          <div class="math-block">X <span class="chem-arrow"><span class="arr">⟶</span></span> X²⁺ + 2e &nbsp;⟹&nbsp; Z<sub>X</sub> − 2 = e(X²⁺) &nbsp;&nbsp;;&nbsp;&nbsp; Y + 1e <span class="chem-arrow"><span class="arr">⟶</span></span> Y⁻ &nbsp;⟹&nbsp; Z<sub>Y</sub> + 1 = e(Y⁻)</div>
          <ul>
            <li>Hệ thức tổng quát cho mọi ion đơn nguyên tử <code>M<sup>q</sup></code>: <code>e<sub>ion</sub> = Z − q ⟺ Z = e<sub>ion</sub> + q</code>.</li>
            <li>Với cation dương (<code>q &gt; 0</code>) thì <code>Z &gt; e<sub>ion</sub></code>; với anion âm (<code>q &lt; 0</code>) thì <code>Z &lt; e<sub>ion</sub></code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Số hiệu nguyên tử gốc được xác định bởi <code>Z<sub>X</sub> = e(X²⁺) + 2</code> và <code>Z<sub>Y</sub> = e(Y⁻) − 1</code>.</p>

          <p><b>Bước 3 (Thay số tìm nguyên tố X, Y &amp; Tính phân tử khối hợp chất XY₂):</b></p>
          <p>Thay giá trị <code>e(X²⁺) = e(Y⁻) = 18</code> vào hai phương trình trên để khôi phục số hiệu nguyên tử:</p>
          <div class="math-block">Z<sub>X</sub> = 18 + 2 = 20 &nbsp;⟹&nbsp; X là Canxi (Ca, M = 40 g/mol) &nbsp;;&nbsp; Z<sub>Y</sub> = 18 − 1 = 17 &nbsp;⟹&nbsp; Y là Clo (Cl, M = 35.5 g/mol)</div>
          <p>Hợp chất ion <code>XY₂</code> tạo bởi cation <code>Ca²⁺</code> và anion <code>Cl⁻</code> chính là muối <b>canxi clorua (<code>CaCl₂</code>)</b>. Tính phân tử khối (khối lượng mol phân tử) của <code>CaCl₂</code> kèm đơn vị chuẩn:</p>
          <div class="math-block">M(XY₂) = M(CaCl₂) = M(Ca) + 2 × M(Cl) = 40 + 2 × 35.5 = 40 + 71 = 111 g/mol</div>
          <p>✅ <b>Chốt Bước 3:</b> Hợp chất <code>XY₂</code> là <code>CaCl₂</code> có phân tử khối bằng <code>111 g/mol</code>.</p>

          <p><b>Bước 4 (Thử lại từ cấu hình nguyên tử trung hòa, Kiểm tra trung hòa điện &amp; Kết luận):</b></p>
          <p>Kiểm chứng xuôi từ hai nguyên tử trung hòa về hai ion để đảm bảo không có bất kỳ sai sót nào về dấu:</p>
          <ul>
            <li>Canxi (<code>Z = 20</code>): cấu hình gốc <code>1s² 2s² 2p⁶ 3s² 3p⁶ 4s²</code> (chu kỳ 4, nhóm <code>IIA</code>) dễ nhường <code>2</code> electron lớp ngoài cùng <code>4s²</code> tạo cation bền <code>Ca²⁺ (1s² 2s² 2p⁶ 3s² 3p⁶)</code>.</li>
            <li>Clo (<code>Z = 17</code>): cấu hình gốc <code>1s² 2s² 2p⁶ 3s² 3p⁵</code> (chu kỳ 3, nhóm <code>VIIA</code>) dễ nhận thêm <code>1</code> electron vào <code>3p⁵</code> tạo anion bền <code>Cl⁻ (1s² 2s² 2p⁶ 3s² 3p⁶)</code>.</li>
            <li>Tổng điện tích trong một đơn vị công thức <code>CaCl₂</code>: <code>(+2) + 2 × (−1) = 0</code> (trung hòa điện hoàn hảo).</li>
          </ul>
          <p>Vậy phân tử khối của hợp chất <code>XY₂</code> là <code>111 g/mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Bảo toàn tổng hạt electron – proton trên toàn phân tử trung hòa XY₂):</b></p>
          <p>Ta nhìn trực tiếp vào cả phân tử trung hòa <code>XY₂</code> được ghép từ <code>1</code> ion <code>X²⁺</code> và <code>2</code> ion <code>Y⁻</code>. Vì tổng điện tích của chúng triệt tiêu nhau bằng <code>0</code> (<code>(+2) + 2 × (−1) = 0</code>, tức <code>2</code> electron mà nguyên tử <code>X</code> nhường đi đã chuyển trọn vẹn sang cho <code>2</code> nguyên tử <code>Y</code>!), tổng số proton (<code>∑Z</code>) của phân tử trung hòa <code>XY₂</code> bằng đúng tổng số electron của ba ion cộng lại:</p>
          <div class="math-block">∑Z(XY₂) = Z<sub>X</sub> + 2Z<sub>Y</sub> = e(X²⁺) + 2 × e(Y⁻) = 18 + 2 × 18 = 54 proton</div>

          <p><b>Bước 2 (Đối chiếu dãy đẳng electron quanh Argon Z = 18 để khóa cặp ion):</b></p>
          <p>Dãy các ion đơn nguyên tử bền vững có vỏ <code>18e</code> của Argon chỉ gồm 4 hạt liền kề quanh <code>Z = 18</code>: <code>S²⁻ (Z = 16)</code>, <code>Cl⁻ (Z = 17)</code>, <code>K⁺ (Z = 19)</code>, <code>Ca²⁺ (Z = 20)</code>. Cặp duy nhất có điện tích <code>+2</code> và <code>−1</code> là <code>Ca²⁺ (Z = 20)</code> và <code>Cl⁻ (Z = 17)</code>, thỏa mãn <code>20 + 2 × 17 = 54</code> proton ⇒ <code>M(CaCl₂) = 40 + 2 × 35.5 = 111 g/mol</code>.</p>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Định lý bất biến <code>∑Z(M<sub>a</sub>X<sub>b</sub>) = a × e(cation) + b × e(anion)</code> ở Cách 2 là vũ khí bí mật giúp giải cực nhanh các bài toán hệ tổng hạt <code>(P + N + E)</code> của hợp chất ion trong đề thi vào 10 Chuyên KHTN và Olympic Mendeleev mà không cần loay hoay đặt ẩn electron nhường – nhận trung gian!</p>
        `,
        finalAnswerHtml: 'Hợp chất <code>XY₂</code> là <code>CaCl₂</code> có phân tử khối bằng <code>111 g/mol</code>.',
        answerCalcHtml: '<code>e(Ar) = 18 ⟹ Z<sub>X</sub> = 18 + 2 = 20 (Ca, M = 40) &amp; Z<sub>Y</sub> = 18 − 1 = 17 (Cl, M = 35.5) ⟹ M(CaCl₂) = 40 + 2 × 35.5 = 111 g/mol</code>.',
        answerVerifyHtml: 'Kiểm tra tổng hạt proton phân tử <code>CaCl₂</code>: <code>Z(Ca) + 2Z(Cl) = 20 + 2 × 17 = 54</code> bằng đúng tổng electron của 1 ion <code>Ca²⁺</code> và 2 ion <code>Cl⁻</code> (<code>18 + 2 × 18 = 54</code>); cấu hình <code>Ca ([Ar]4s²) − 2e ⟶ [Ar]</code> và <code>Cl ([Ne]3s²3p⁵) + 1e ⟶ [Ar]</code> khớp tuyệt đối.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của bài toán Ion Đẳng Electron</div><ul><li><b>Bẫy 1 (Cộng trừ ngược dấu điện tích ion — sai lầm phổ biến số 1!):</b> Thấy dấu <code>+2</code> trên <code>X²⁺</code> lại đem trừ <code>18 − 2 = 16 (S, M = 32)</code>, thấy dấu <code>−1</code> trên <code>Y⁻</code> lại đem cộng <code>18 + 1 = 19 (K, M = 39)</code> rồi tính ra đáp số sai <code>32 + 2 × 39 = 110 g/mol</code> (chỉ lệch đáp số đúng <code>111</code> đúng 1 đơn vị nên cực dễ tưởng mình làm đúng!).</li><li><b>Bẫy 2 (Quên nhân chỉ số 2 của nguyên tử Y trong XY₂):</b> Xác định đúng <code>Ca (40)</code> và <code>Cl (35.5)</code> nhưng ở bước cuối lại cộng <code>40 + 35.5</code> (tưởng <code>CaCl</code>!), dẫn tới đáp số sai <code>75.5 g/mol</code>.</li></ul>'
      },
      exam4: {
        title: 'Bẫy Bán Bão Hòa – Bão Hòa Gấp Rút Phân Lớp 3d Ở Chu Kỳ 4 (4s¹)',
        exam: 'Đề Thi IJSO Quốc Tế & Tuyển Sinh Vào 10 Chuyên Hóa PTNK / Chuyên KHTN',
        twistSummary: 'Tổng hợp đủ cả nguyên tố nhóm IA lẫn hai kim loại chuyển tiếp có bước nhảy electron bán bão hòa (3d⁵4s¹) và bão hòa (3d¹⁰4s¹).',
        answerUnit: '',
        answerPlaceholder: 'Nhập tổng số hiệu nguyên tử ∑Z của tất cả các nguyên tố thỏa mãn...',
        acceptedAnswers: ['72'],
        statementHtml: `
          <p>Xét tất cả các nguyên tố hóa học thuộc <b>chu kỳ 4</b> của bảng tuần hoàn (<code>19 ≤ Z ≤ 36</code>) mà ở trạng thái cơ bản, nguyên tử của chúng có cấu hình electron phân lớp ngoài cùng là <code>4s¹</code> (và hoàn toàn chưa có electron nào trên phân lớp <code>4p</code>). Hãy liệt kê đầy đủ cả trường hợp điền electron bình thường lẫn các trường hợp có hiệu ứng bền bán bão hòa và bão hòa phân lớp <code>3d</code>.</p>
          <p>Tính tổng số hiệu nguyên tử (<code>∑Z</code>) của tất cả các nguyên tố thuộc chu kỳ 4 thỏa mãn điều kiện trên.</p>
        `,
        hints: [
          'Trường hợp thứ nhất dễ thấy nhất là kim loại kiềm mở đầu chu kỳ 4 chỉ mới có 1 electron ở lớp thứ tư: <code>[Ar] 4s¹</code> (<code>Z = 19</code>). Nhưng liệu trong dãy kim loại chuyển tiếp <code>3d</code> có nguyên tố nào cũng có lớp ngoài cùng là <code>4s¹</code> không?',
          'Hãy nhớ quy tắc bền vững đặc biệt của phân lớp <code>3d</code>: khi đạt cấu hình dự kiến <code>3d⁴4s²</code> hoặc <code>3d⁹4s²</code>, <code>1</code> electron từ <code>4s²</code> sẽ nhảy vào <code>3d</code> để đạt trạng thái bán bão hòa <code>3d⁵4s¹</code> hoặc bão hòa <code>3d¹⁰4s¹</code>!',
          'Viết đầy đủ số electron của cả <b>3 nguyên tố</b> đó (nhớ <code>[Ar]</code> có <code>18</code> electron) rồi cộng ba giá trị <code>Z</code> lại với nhau!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Ở chu kỳ 4 (<code>19 ≤ Z ≤ 36</code>), theo quy tắc tổng <code>(n + l)</code> của Klechkowski, phân lớp <code>4s</code> (<code>4 + 0 = 4</code>) bắt đầu được điền electron trước phân lớp <code>3d</code> (<code>3 + 2 = 5</code>). Nếu điền máy móc theo khuôn cứng nhắc, chỉ có duy nhất kim loại kiềm mở đầu chu kỳ là Kali (<code>Z = 19: [Ar] 4s¹</code>) có cấu hình ngoài cùng <code>4s¹</code>, còn từ <code>Z = 20</code> trở đi phân lớp <code>4s</code> đã đầy <code>4s²</code>! Thế nhưng trong cơ học lượng tử nguyên tử, mức năng lượng của <code>3d</code> và <code>4s</code> nằm rất sát nhau: khi phân lớp <code>3d</code> tiến sát cấu hình đối xứng cầu bán bão hòa (<code>3d⁵</code>) hoặc bão hòa hoàn toàn (<code>3d¹⁰</code>), năng lượng trao đổi spin thắng lực đẩy Coulomb khiến <code>1</code> electron từ <code>4s²</code> tự động bước nhảy vào <code>3d</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Thiết lập khuôn cấu hình tổng quát [Ar] 3d<sup>k</sup> 4s¹ 4p⁰):</b> Lõi Argon <code>[Ar]</code> giữ cố định <code>18</code> electron; điều kiện lớp ngoài cùng là <code>4s¹</code> và chưa có electron trên <code>4p</code> khóa chặt cấu hình các nguyên tố cần tìm ở dạng <code>[Ar] 3d<sup>k</sup> 4s¹</code> với <code>0 ≤ k ≤ 10</code>.</li>
            <li><b>Mở khóa 2 (Lọc đúng 3 trạng thái lượng tử bền vững của k ở trạng thái cơ bản):</b> Quét <code>k</code> từ <code>0</code> đến <code>10</code> thu được đúng 3 trạng thái bền thực tế: <code>k = 0</code> (chưa điền <code>3d</code>, nhóm <code>IA</code>), <code>k = 5</code> (bán bão hòa <code>3d⁵</code>, nhóm <code>VIB</code>) và <code>k = 10</code> (bão hòa <code>3d¹⁰</code>, nhóm <code>IB</code>).</li>
            <li><b>Mở khóa 3 (Tính từng số hiệu Z và kiểm tra loại trừ vùng 4p):</b> Cộng số electron tìm ra bộ ba kinh điển <code>K (19), Cr (24), Cu (29)</code>, kiểm tra loại trừ <code>Ga (31: [Ar] 3d¹⁰ 4s² 4p¹)</code> và chốt tổng <code>∑Z = 19 + 24 + 29 = 72</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Phân vùng chu kỳ 4 &amp; Biểu diễn cấu hình tổng quát):</b></p>
          <ul>
            <li>Miền khảo sát: toàn bộ <code>18</code> nguyên tố thuộc <b>chu kỳ 4</b> của bảng tuần hoàn, có số hiệu nguyên tử thỏa mãn <code>19 ≤ Z ≤ 36</code> (bắt đầu từ Kali <code>Z = 19</code> và kết thúc tại khí hiếm Kripton <code>Z = 36</code>).</li>
            <li>Cấu hình lõi khí hiếm đứng cuối chu kỳ 3 là Argon: <code>[Ar] = 1s² 2s² 2p⁶ 3s² 3p⁶</code> chứa đúng <code>18</code> electron bên trong.</li>
            <li>Điều kiện ràng buộc ở trạng thái cơ bản: lớp electron ngoài cùng (lớp thứ 4, <code>n = 4</code>) chỉ có cấu hình <code>4s¹</code> và hoàn toàn chưa có electron nào trên phân lớp <code>4p</code> (tức <code>4p⁰</code>, loại bỏ ngay các nguyên tố khối <code>p</code> từ <code>Z = 31</code> đến <code>Z = 36</code> vì đều có dạng <code>[Ar] 3d¹⁰ 4s² 4p¹..⁶</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Mọi nguyên tố thỏa mãn bài toán đều nằm trong đoạn <code>19 ≤ Z ≤ 30</code> và có cấu hình dạng <code>[Ar] 3d<sup>k</sup> 4s¹</code> với <code>k ∈ {0, 1, ..., 10}</code>.</p>

          <p><b>Bước 2 (Áp dụng nguyên lý vững bền &amp; Quy tắc bước nhảy bán bão hòa – bão hòa phân lớp 3d):</b></p>
          <p>Khi điền electron từ <code>Z = 19</code> đến <code>Z = 30</code> ở trạng thái cơ bản, phân lớp <code>4s</code> nhận electron đầu tiên tại <code>Z = 19</code> rồi bão hòa <code>4s²</code> tại <code>Z = 20</code>; sau đó electron tiếp tục điền vào <code>3d¹..3d¹⁰</code>. Tuy nhiên, tại các vị trí dự kiến <code>3d⁴ 4s²</code> và <code>3d⁹ 4s²</code>, hiệu ứng bền vững hóa lượng tử của phân lớp bán bão hòa (<code>d⁵</code>) và bão hòa (<code>d¹⁰</code>) gây ra sự tái phân bố <code>1</code> electron từ <code>4s²</code> sang <code>3d</code>:</p>
          <div class="math-block">[Ar] 3d⁴ 4s² (kém bền) <span class="chem-arrow"><span class="cond">tự chuyển bền hóa</span><span class="arr">⟶</span></span> [Ar] 3d⁵ 4s¹ &nbsp;&nbsp;;&nbsp;&nbsp; [Ar] 3d⁹ 4s² (kém bền) <span class="chem-arrow"><span class="cond">tự chuyển bền hóa</span><span class="arr">⟶</span></span> [Ar] 3d¹⁰ 4s¹</div>
          <ul>
            <li><b>Trường hợp <code>k = 0</code> (phân lớp <code>3d</code> còn trống hoàn toàn):</b> Cấu hình <code>[Ar] 4s¹</code> (nguyên tố mở đầu chu kỳ 4, thuộc nhóm <code>IA</code>).</li>
            <li><b>Trường hợp <code>k = 5</code> (phân lớp <code>3d</code> bán bão hòa, 5 orbital mỗi orbital 1e độc thân):</b> Cấu hình <code>[Ar] 3d⁵ 4s¹</code> (nhóm <code>VIB</code>).</li>
            <li><b>Trường hợp <code>k = 10</code> (phân lớp <code>3d</code> bão hòa hoàn toàn, 5 cặp electron ghép đôi):</b> Cấu hình <code>[Ar] 3d¹⁰ 4s¹</code> (nhóm <code>IB</code>).</li>
            <li>Tất cả các giá trị <code>k</code> còn lại trong dãy chuyển tiếp (<code>Z ∈ {20, 21, 22, 23, 25, 26, 27, 28, 30}</code>) đều giữ nguyên phân lớp ngoài cùng là <code>4s²</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Trong toàn bộ chu kỳ 4 chỉ tồn tại đúng <b>3 giá trị</b> <code>k ∈ {0, 5, 10}</code> cho cấu hình cơ bản tận cùng bằng <code>4s¹</code>.</p>

          <p><b>Bước 3 (Tính tường minh số hiệu nguyên tử Z của từng nguyên tố &amp; Cộng tổng ∑Z):</b></p>
          <p>Áp dụng công thức bảo toàn electron <code>Z = 18 + k + 1 = 19 + k</code> cho từng trạng thái <code>k ∈ {0, 5, 10}</code>:</p>
          <ul>
            <li>Với <code>k = 0</code>: <code>Z₁ = 18 + 0 + 1 = 19</code> ⇒ Nguyên tố <b>Kali (<code>K</code>)</b>: <code>1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹</code>.</li>
            <li>Với <code>k = 5</code>: <code>Z₂ = 18 + 5 + 1 = 24</code> ⇒ Nguyên tố <b>Crom (<code>Cr</code>)</b>: <code>1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s¹</code>.</li>
            <li>Với <code>k = 10</code>: <code>Z₃ = 18 + 10 + 1 = 29</code> ⇒ Nguyên tố <b>Đồng (<code>Cu</code>)</b>: <code>1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s¹</code>.</li>
          </ul>
          <p>Cộng tổng số hiệu nguyên tử của cả 3 nguyên tố thỏa mãn:</p>
          <div class="math-block">∑Z = Z₁ + Z₂ + Z₃ = 19 + 24 + 29 = 43 + 29 = 72</div>
          <p>✅ <b>Chốt Bước 3:</b> Bộ ba nguyên tố chu kỳ 4 thỏa mãn là <code>K (19), Cr (24), Cu (29)</code> với tổng số hiệu nguyên tử <code>∑Z = 72</code>.</p>

          <p><b>Bước 4 (Kiểm chứng vét cạn các nguyên tố lân cận dễ gây nhiễu &amp; Kết luận):</b></p>
          <p>Ta rà soát trực tiếp các nguyên tố nằm sát cạnh bộ ba vừa tìm để chứng minh không sót và không thừa bất kỳ nghiệm nào:</p>
          <ul>
            <li><code>Ca (Z = 20: [Ar] 4s²)</code>, <code>V (Z = 23: [Ar] 3d³ 4s²)</code>, <code>Mn (Z = 25: [Ar] 3d⁵ 4s²)</code>, <code>Ni (Z = 28: [Ar] 3d⁸ 4s²)</code>, <code>Zn (Z = 30: [Ar] 3d¹⁰ 4s²)</code> đều có lớp thứ 4 là <code>4s²</code> (<code>2</code> electron lớp ngoài cùng).</li>
            <li><code>Ga (Z = 31: [Ar] 3d¹⁰ 4s² 4p¹)</code> có lớp thứ 4 là <code>4s² 4p¹</code> (<code>3</code> electron lớp ngoài cùng và đã có electron trên <code>4p</code>, loại!).</li>
          </ul>
          <p>Vậy tổng số hiệu nguyên tử của tất cả các nguyên tố thỏa mãn đề bài là <code>∑Z = 72</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Nhận diện quy luật đối xứng cầu của 5 orbital phân lớp 3d):</b></p>
          <p>Phân lớp <code>3d</code> gồm đúng <code>5</code> orbital lượng tử (<code>d<sub>xy</sub>, d<sub>yz</sub>, d<sub>zx</sub>, d<sub>x²−y²</sub>, d<sub>z²</sub></code>). Một phân lớp <code>3d</code> đạt đối xứng cầu bền vững (không tạo mômen bất đối xứng gây nhiễu loạn <code>4s¹</code>) khi và chỉ khi mỗi một trong <code>5</code> orbital đó chứa một số electron như nhau: hoặc đều chứa <code>0</code> electron (trống <code>3d⁰</code>), hoặc mỗi orbital đều chứa <code>1</code> electron cùng spin (bán bão hòa <code>3d⁵</code> theo quy tắc Hund), hoặc mỗi orbital đều chứa <code>2</code> electron ghép đôi (bão hòa <code>3d¹⁰</code>).</p>

          <p><b>Bước 2 (Tính nhanh tổng ∑Z bằng tính chất trung bình cộng của Cấp Số Cộng công sai 5):</b></p>
          <p>Gọi <code>m ∈ {0, 1, 2}</code> là số electron trên mỗi orbital của phân lớp <code>3d</code> đối xứng cầu, khi đó <code>k = 5m ∈ {0, 5, 10}</code> và ba số hiệu nguyên tử <code>Z(m) = 19 + 5m</code> lập thành một <b>cấp số cộng 3 số hạng</b> có công sai <code>d = 5</code> nhận <code>Z(Cr) = 24</code> làm số hạng chính giữa:</p>
          <div class="math-block">Z(m) ∈ {19 ; 24 ; 29} &nbsp;⟹&nbsp; ∑Z = 3 × Z<sub>giữa</sub> = 3 × (19 + 5 × 1) = 3 × 24 = 72</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Quy luật cấp số cộng công sai <code>5</code> (<code>19 → +5 → 24 → +5 → 29</code>) giúp học sinh ghi nhớ vĩnh viễn bộ ba <code>4s¹</code> của chu kỳ 4 không bao giờ nhầm sang <code>23</code> hay <code>28</code>, cực kỳ hữu ích khi làm các câu đếm nhanh tổng số nguyên tố có <code>1</code> electron lớp ngoài cùng trong 4 chu kỳ đầu tiên của đề thi IJSO (gồm <code>H(1), Li(3), Na(11), K(19), Cr(24), Cu(29)</code> — tổng cộng <code>6</code> nguyên tố chứ không phải <code>4</code>!).</p>
        `,
        finalAnswerHtml: 'Có đúng 3 nguyên tố chu kỳ 4 thỏa mãn là <code>K (19)</code>, <code>Cr (24)</code> và <code>Cu (29)</code> với tổng số hiệu nguyên tử <code>∑Z = 72</code>.',
        answerCalcHtml: '<code>K (Z₁ = 18 + 1 = 19: [Ar]4s¹) + Cr (Z₂ = 18 + 5 + 1 = 24: [Ar]3d⁵4s¹) + Cu (Z₃ = 18 + 10 + 1 = 29: [Ar]3d¹⁰4s¹) ⟹ ∑Z = 19 + 24 + 29 = 72</code>.',
        answerVerifyHtml: 'Kiểm chứng toàn dãy <code>Z = 19..36</code>: chỉ có <code>19, 24, 29</code> mang lớp thứ tư <code>4s¹4p⁰</code> (lập thành cấp số cộng công sai <code>5</code> có tổng <code>3 × 24 = 72</code>), còn <code>20..23, 25..28, 30</code> đều có <code>4s²</code> và <code>31..36</code> đều có <code>4s²4p¹..⁶</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy chết người của câu phân loại Cấu Hình Chu Kỳ 4</div><ul><li><b>Bẫy 1 (Quên hiệu ứng bước nhảy bán bão hòa và bão hòa phân lớp 3d):</b> Học sinh điền cấu hình cơ học chỉ nhớ mỗi kim loại kiềm <code>K (Z = 19)</code> (trả lời sai <code>19</code>), hoặc chỉ nhớ <code>Cu (29)</code> mà quên <code>Cr (24)</code> (trả lời sai <code>19 + 29 = 48</code>), hoặc nhớ <code>Cr</code> quên <code>Cu</code> (trả lời sai <code>19 + 24 = 43</code>).</li><li><b>Bẫy 2 (Đếm thừa Gali Z = 31 hoặc Brom/Scandi):</b> Thấy <code>Ga (Z = 31: [Ar] 3d¹⁰ 4s² 4p¹)</code> cũng kết thúc bằng số mũ <code>1</code> nên cộng nhầm <code>72 + 31 = 103</code>! Chú ý <code>Ga</code> kết thúc bằng <code>4p¹</code> và lớp ngoài cùng là <code>4s² 4p¹</code> (có <code>3</code> electron), không phải <code>4s¹</code>.</li><li><b>Bẫy 3 (Ghi sai vị trí bước nhảy sang Z = 25 và Z = 30):</b> Nhớ mang máng chữ <code>3d⁵</code> và <code>3d¹⁰</code> nên lấy nhầm <code>Mn (Z = 25: 3d⁵ 4s²)</code> và <code>Zn (Z = 30: 3d¹⁰ 4s²)</code>, cộng ra đáp số sai <code>19 + 25 + 30 = 74</code>!</li></ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 202: PHẢN ỨNG NHIỆT NHÔM & KHỬ OXIT KIM LOẠI BẰNG CO / H₂
       ====================================================================== */
    {
      id: 202,
      grade: 2,
      domain: 'inorg',
      curriculumRank: 2,
      traditions: ['vn', 'ru_eu'],
      topic: 'Chuyên đề 02: Phản Ứng Nhiệt Nhôm & Khử Oxit Kim Loại Bằng CO / H₂',
      shortTitle: 'Phản Ứng Nhiệt Nhôm & Khử Oxit Kim Loại Bằng CO / H₂',
      title: 'Khử Chọn Lọc Hỗn Hợp Oxit Bằng Luồng Khí CO Dư & Bẫy Oxit Bền MgO',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & Chuyên Hà Nội – Amsterdam / SJChO',
      stars: 3,
      vizId: 'chem_202_thermite',
      vizTitle: 'Ống Sứ Khử Oxit Bằng Khí CO / Lò Nhiệt Nhôm & Bảo Toàn Nguyên Tố Oxi',
      vizGuideHtml: 'Kéo thanh trượt tiến độ khử oxit hoặc tỉ lệ bột nhôm Al để quan sát nguyên tử oxi dịch chuyển từ oxit sắt/đồng sang CO₂ / Al₂O₃.',
      answerUnit: 'g',
      answerTolerance: { value: 30, relTol: 0.005, absTol: 0.2 },
      answerPlaceholder: 'Nhập khối lượng kết tủa CaCO₃ thu được (g)...',
      acceptedAnswers: ['30', '30.0'],
      statementHtml: `
        <p>Thổi một luồng khí <code>CO</code> dư đi chậm qua ống sứ nung nóng đựng <code>24.0 g</code> hỗn hợp bột rắn <code>X</code> gồm <code>MgO</code>, <code>CuO</code> và <code>Fe₂O₃</code>. Sau khi các phản ứng khử xảy ra hoàn toàn, cân lại chất rắn <code>Y</code> còn lại trong ống sứ thấy nặng <code>19.2 g</code>. Toàn bộ hỗn hợp khí đi ra khỏi ống sứ được dẫn sục vào bình đựng dung dịch nước vôi trong <code>Ca(OH)₂</code> lấy dư, thu được <code>m</code> gam kết tủa trắng <code>CaCO₃</code>. Biết khí <code>CO</code> chỉ khử được oxit của các kim loại đứng sau nhôm (<code>CuO, Fe₂O₃</code>) và không khử được <code>MgO</code>. Cho nguyên tử khối: <code>C = 12, O = 16, Mg = 24, Ca = 40, Fe = 56, Cu = 64</code>.</p>
        <p>Tính khối lượng kết tủa <code>m</code> (theo đơn vị <code>g</code>) tạo thành trong bình nước vôi trong dư.</p>
      `,
      hints: [
        'Đừng lo lắng chuyện không biết tỉ lệ của <code>MgO</code>, <code>CuO</code> và <code>Fe₂O₃</code>! Hãy nhìn vào độ chênh lệch khối lượng chất rắn trong ống sứ trước và sau khi nung: <code>24.0 − 19.2 = 4.8 g</code> chính là khối lượng của nguyên tố nào bị tách ra?',
        'Cứ <code>1</code> phân tử <code>CO</code> cướp đi đúng <code>1</code> nguyên tử <code>O</code> từ oxit sẽ biến thành đúng <code>1</code> phân tử <code>CO₂</code>!',
        'Khí <code>CO</code> còn dư không phản ứng với dung dịch <code>Ca(OH)₂</code>; chỉ có <code>CO₂</code> tạo kết tủa <code>CaCO₃</code> theo tỉ lệ <code>1 : 1</code> khi nước vôi trong dư.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi thổi khí <code>CO</code> dư đi qua hỗn hợp nhiều oxit kim loại nung nóng (<code>MgO, CuO, Fe₂O₃</code>), học sinh mới ôn thi thường hoảng hốt vì có tới <code>3</code> oxit mà đề bài chỉ cho đúng <code>2</code> con số khối lượng (<code>24.0 g</code> trước và <code>19.2 g</code> sau) — không thể nào giải tìm số mol của riêng từng oxit! Chìa khóa mở toang bài toán nằm ở bản chất chuyển dịch nguyên tử giữa hai pha: toàn bộ các nguyên tử kim loại (dù bị khử thành <code>Cu, Fe</code> hay nằm yên trong <code>MgO</code> không bị khử) đều ở lại <code>100%</code> trong ống sứ; thứ duy nhất rời bỏ pha rắn để bay theo luồng khí chính là <b>các nguyên tử Oxi bị khí <code>CO</code> cướp đi</b> theo sơ đồ <code>1 : 1</code> là <code>CO + O<sub>(oxit)</sub> ⟶ CO₂</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Đo trực tiếp lượng nguyên tử O bị tách từ độ giảm khối lượng rắn):</b> Lấy khối lượng rắn ban đầu trừ khối lượng rắn sau nung: <code>m(O<sub>bị tách</sub>) = 24.0 − 19.2 = 4.8 g</code> ⇒ Chia cho nguyên tử khối <code>M(O) = 16 g/mol</code> được <code>n(O<sub>bị tách</sub>) = 0.30 mol</code>.</li>
          <li><b>Mở khóa 2 (Nối cầu bảo toàn nguyên tố sang lượng khí CO₂ sinh ra):</b> Mỗi phân tử <code>CO</code> chỉ nhận thêm đúng <code>1</code> nguyên tử <code>O</code> để biến thành <code>1</code> phân tử <code>CO₂</code>, bất kể nguyên tử <code>O</code> đó xuất phát từ <code>CuO</code> hay từ <code>Fe₂O₃</code> ⇒ <code>n(CO₂) = n(O<sub>bị tách</sub>) = 0.30 mol</code>.</li>
          <li><b>Mở khóa 3 (Hấp thụ chọn lọc vào nước vôi trong dư):</b> Trong hỗn hợp khí thoát ra (<code>CO₂</code> và <code>CO</code> dư), khí <code>CO</code> là oxit trung tính không tác dụng với kiềm, chỉ có <code>CO₂</code> kết tủa hoàn toàn với <code>Ca(OH)₂</code> dư tạo <code>0.30 mol CaCO₃↓</code> nặng <code>30 g</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Bảo toàn nguyên tố Oxi chuyển pha ★',
          title: 'Xác định số mol nguyên tử O rời khỏi pha rắn và nối sang kết tủa CaCO₃',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Phân loại tính khử theo dãy điện hóa &amp; Mô hình pha rắn):</b></p>
            <ul>
              <li>Khối lượng hỗn hợp bột oxit ban đầu trong ống sứ: <code>m(X) = m(MgO) + m(CuO) + m(Fe₂O₃) = 24.0 g</code>.</li>
              <li>Theo quy luật nhiệt động học dãy hoạt động hóa học của kim loại, ở nhiệt độ cao khí <code>CO</code> chỉ khử được oxit của các kim loại đứng <b>sau Nhôm (<code>Al</code>)</b>. Do đó <code>CuO</code> và <code>Fe₂O₃</code> bị <code>CO</code> dư khử hoàn toàn thành kim loại <code>Cu</code> và <code>Fe</code>, còn <code>MgO</code> (kim loại đứng trước <code>Al</code>) hoàn toàn không bị khử!</li>
              <li>Khối lượng hỗn hợp rắn thu được sau phản ứng hoàn toàn: <code>m(Y) = m(MgO) + m(Cu) + m(Fe) = 19.2 g</code>.</li>
              <li>Các hằng số khối lượng mol chuẩn: <code>M(O) = 16 g/mol</code>, <code>M(CaCO₃) = 40 + 12 + 3 × 16 = 100 g/mol</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Toàn bộ <code>MgO, Cu, Fe</code> nằm lại trong <code>19.2 g</code> chất rắn <code>Y</code>; sự hụt giảm khối lượng pha rắn chỉ do các nguyên tử Oxi trong <code>CuO</code> và <code>Fe₂O₃</code> tách ra.</p>

            <p><b>Bước 2 (Áp dụng Định luật Bảo toàn Khối lượng &amp; Bảo toàn Nguyên tố Oxi – Cacbon):</b></p>
            <p>Các phản ứng khử xảy ra trong ống sứ (<code>CuO + CO <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> Cu + CO₂</code> và <code>Fe₂O₃ + 3CO <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> 2Fe + 3CO₂</code>) đều có chung bản chất thu gọn là một phân tử <code>CO</code> gắp đi đúng một nguyên tử oxi <code>O<sub>(oxit)</sub></code> để sinh ra một phân tử <code>CO₂</code>. Khi dẫn hỗn hợp khí thoát ra (<code>CO₂</code> và <code>CO</code> dư) vào dung dịch <code>Ca(OH)₂</code> lấy dư, <code>CO</code> không phản ứng, còn toàn bộ <code>CO₂</code> chuyển hết vào kết tủa:</p>
            <div class="math-block">CO + O<sub>(oxit)</sub> <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> CO₂ &nbsp;&nbsp;;&nbsp;&nbsp; CO₂ + Ca(OH)₂<sub>(dư)</sub> <span class="chem-arrow"><span class="arr">⟶</span></span> CaCO₃↓ + H₂O</div>
            <p>Từ đó ta thiết lập chuỗi đẳng thức chữ xuyên suốt từ độ giảm khối lượng ống sứ đến số mol kết tủa:</p>
            <div class="math-block">m(O<sub>bị tách</sub>) = m(X) − m(Y) &nbsp;⟹&nbsp; n(CaCO₃↓) = n(CO₂) = n(O<sub>bị tách</sub>) = <span class="m-frac"><span class="num">m(X) − m(Y)</span><span class="den">16</span></span></div>
            <ul>
              <li><code>m(X) − m(Y)</code> (<code>g</code>): độ giảm khối lượng chất rắn trong ống sứ trước và sau khi nung.</li>
              <li>Mẫu số <code>16</code> (<code>g/mol</code>): khối lượng mol của <b>nguyên tử</b> Oxi <code>O</code> (không phải phân tử <code>O₂</code>!).</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Số mol kết tủa <code>CaCO₃</code> bằng đúng số mol nguyên tử Oxi bị tách khỏi hỗn hợp oxit: <code>n(CaCO₃↓) = [m(X) − m(Y)] ÷ 16</code>.</p>

            <p><b>Bước 3 (Biến đổi tuần tự &amp; Thay số kèm đơn vị chuẩn xác):</b></p>
            <p>Thay các giá trị <code>m(X) = 24.0 g</code> và <code>m(Y) = 19.2 g</code> vào công thức vừa chứng minh để tính khối lượng oxi bị tách, số mol <code>CO₂</code> và khối lượng kết tủa <code>m</code>:</p>
            <div class="math-block">m(O<sub>bị tách</sub>) = 24.0 − 19.2 = 4.8 g &nbsp;⟹&nbsp; n(O<sub>bị tách</sub>) = <span class="m-frac"><span class="num">4.8 g</span><span class="den">16 g/mol</span></span> = 0.30 mol</div>
            <div class="math-block">n(CaCO₃↓) = n(CO₂) = 0.30 mol &nbsp;⟹&nbsp; m = 0.30 mol × 100 g/mol = 30.0 g</div>
            <p>✅ <b>Chốt Bước 3:</b> Khối lượng kết tủa trắng <code>CaCO₃</code> tạo thành trong bình nước vôi trong dư là <code>m = 30 g</code>.</p>

            <p><b>Bước 4 (Thử lại bằng mô hình thành phần cụ thể, Kiểm tra tính bất biến &amp; Kết luận):</b></p>
            <p>Ta chọn một tổ hợp số mol thực tế bất kỳ thỏa mãn đề bài để kiểm tra tính đúng đắn độc lập với tỉ lệ các oxit:</p>
            <ul>
              <li>Xét hỗn hợp <code>X</code> gồm <code>0.12 mol MgO</code> (<code>M = 24 + 16 = 40 g/mol</code>, nặng <code>4.80 g</code>), <code>0.12 mol CuO</code> (<code>M = 64 + 16 = 80 g/mol</code>, nặng <code>9.60 g</code>) và <code>0.06 mol Fe₂O₃</code> (<code>M = 2 × 56 + 3 × 16 = 160 g/mol</code>, nặng <code>9.60 g</code>) ⇒ Tổng <code>m(X) = 4.80 + 9.60 + 9.60 = 24.00 g</code>.</li>
              <li>Sau khi khử hoàn toàn bằng <code>CO</code> dư, rắn <code>Y</code> gồm <code>0.12 mol MgO (4.80 g)</code>, <code>0.12 mol Cu (7.68 g)</code> và <code>0.12 mol Fe (6.72 g)</code> ⇒ Tổng <code>m(Y) = 4.80 + 7.68 + 6.72 = 19.20 g</code> (khớp!).</li>
              <li>Tổng số mol <code>CO₂</code> sinh ra: <code>0.12 + 3 × 0.06 = 0.30 mol ⟹ m(CaCO₃) = 30.0 g</code> (khớp 100% dù thay đổi tỉ lệ giữa 3 oxit thế nào đi nữa miễn sao <code>Δm = 4.8 g</code>!).</li>
            </ul>
            <p>Vậy khối lượng kết tủa <code>CaCO₃</code> thu được là <code>30 g</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Tăng – Giảm Khối Lượng dòng khí CO → CO₂',
          title: 'Xét cân bằng khối lượng pha khí khi 1 mol CO (28 g) chuyển thành 1 mol CO₂ (44 g)',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập bất biến đối ngẫu giữa độ giảm pha rắn và độ tăng pha khí):</b></p>
            <p>Xét toàn bộ ống sứ là một hệ trao đổi khối lượng giữa pha rắn và dòng khí chảy qua. Theo Định luật Bảo toàn Khối lượng tổng thể: <code>m(rắn X) + m(khí vào) = m(rắn Y) + m(khí ra)</code>, suy ra phần khối lượng mà pha rắn bị hụt đi bằng đúng phần khối lượng mà dòng khí đã nặng thêm lên: <code>Δm<sub>khí tăng</sub> = m(X) − m(Y) = 24.0 − 19.2 = 4.8 g</code>.</p>

            <p><b>Bước 2 (Áp dụng phương pháp Tăng – Giảm Khối Lượng mol trên pha khí):</b></p>
            <p>Phần khí <code>CO</code> (<code>M(CO) = 12 + 16 = 28 g/mol</code>) còn dư đi vào là <code>28 g/mol</code> và đi ra vẫn là <code>28 g/mol</code> (không gây biến thiên khối lượng). Chỉ có phần <code>CO</code> đã tham gia phản ứng chuyển hóa thành <code>CO₂</code> (<code>M(CO₂) = 12 + 2 × 16 = 44 g/mol</code>) làm mỗi mol khí phản ứng tăng thêm <code>ΔM = 44 − 28 = 16 g/mol</code>:</p>
            <div class="math-block">n(CO₂) = n(CO<sub>pư</sub>) = <span class="m-frac"><span class="num">Δm<sub>khí tăng</sub></span><span class="den">M(CO₂) − M(CO)</span></span> = <span class="m-frac"><span class="num">4.8</span><span class="den">44 − 28</span></span> = <span class="m-frac"><span class="num">4.8</span><span class="den">16</span></span> = 0.30 mol &nbsp;⟹&nbsp; m(CaCO₃↓) = 0.30 × 100 = 30 g</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
            <p>Cả hai cách đều hội tụ về phép chia <code>4.8 ÷ 16 = 0.30 mol</code>, nhưng góc nhìn pha khí của Cách 2 đặc biệt mạnh khi đề bài nâng cao <b>giấu khối lượng chất rắn sau phản ứng <code>19.2 g</code></b> và thay bằng dữ kiện tỉ khối của hỗn hợp khí thoát ra (ví dụ cho số mol dòng khí và tỉ khối <code>d<sub>khí ra / H₂</sub></code> — dùng độ chênh <code>44 − 28 = 16</code> tính thẳng số mol <code>CO₂</code> rồi suy ngược ra <code>m(Y) = 24.0 − 16n(CO₂)</code> trong một dòng!).</p>
          `
        }
      ],
      finalAnswerHtml: 'Khối lượng kết tủa trắng <code>CaCO₃</code> thu được là <code>30 g</code>.',
      answerCalcHtml: '<code>m(O<sub>bị tách</sub>) = 24.0 − 19.2 = 4.8 g ⟹ n(CO₂) = n(O<sub>bị tách</sub>) = 4.8 ÷ 16 = 0.30 mol ⟹ m(CaCO₃↓) = 0.30 × 100 = 30 g</code>.',
      answerVerifyHtml: 'Bảo toàn khối lượng toàn ống sứ với <code>0.30 mol CO</code> phản ứng: <code>m(X) + m(CO<sub>pư</sub>) = 24.0 + 0.30 × 28 = 32.4 g</code> bằng đúng <code>m(Y) + m(CO₂) = 19.2 + 0.30 × 44 = 19.2 + 13.2 = 32.4 g</code>; hấp thụ <code>0.30 mol CO₂</code> vào <code>Ca(OH)₂</code> dư thu <code>0.30 × 100 = 30 g</code> kết tủa.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm Chuyên Hóa – SJChO thường gặp</div><ul><li><b>Bẫy 1 (Chia nhầm cho phân tử khối O₂ = 32 thay vì nguyên tử khối O = 16):</b> Đây là lỗi sai nhiều học sinh mắc nhất — lấy <code>4.8 ÷ 32 = 0.15 mol</code> rồi nhân <code>100</code> dẫn tới đáp số sai <code>15 g</code>! Hãy nhớ trong công thức oxit và trong phản ứng <code>CO + O ⟶ CO₂</code>, oxi chuyển dịch theo từng <b>nguyên tử O (16)</b>.</li><li><b>Bẫy 2 (Bẫy nước vôi trong không dư trong các đề biến thể):</b> Ở bài này đề cho rõ <code>Ca(OH)₂</code> <b>lấy dư</b> nên <code>n(CaCO₃↓) = n(CO₂)</code>; nếu đề cho số mol <code>Ca(OH)₂</code> cụ thể nhỏ hơn <code>0.30 mol</code> thì phải xét sự hòa tan một phần kết tủa tạo <code>Ca(HCO₃)₂</code> (Chuyên đề 203)!</li><li><b>Bẫy 3 (Tưởng CO khử được MgO, Al₂O₃ trong bài toán tính xuôi):</b> Trong bài toán cho sẵn số mol <code>MgO, CuO, Fe₂O₃</code> hỏi khối lượng rắn <code>Y</code>, nhiều bạn trừ sạch oxi của cả <code>MgO</code>! Luôn khắc cốt ghi tâm: <code>CO</code> và <code>H₂</code> <b>không khử được</b> các oxit từ <code>Al₂O₃</code> trở về trước (<code>K₂O, Na₂O, BaO, CaO, MgO, Al₂O₃</code>).</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Phương trình siêu rút gọn <code>n(CO<sub>pư</sub>) = n(CO₂<sub>sinh ra</sub>) = n(O<sub>bị tách</sub>) = Δm<sub>rắn giảm</sub> ÷ 16</code> vẫn đúng 100% ngay cả khi phản ứng khử xảy ra <b>chưa hoàn toàn</b> (tạo hỗn hợp 4–5 chất rắn trung gian)!</p>',
      exam2: {
        title: 'Phản Ứng Nhiệt Nhôm Hoàn Toàn Chia Hai Phần Tác Dụng Với NaOH & HCl',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP & Chuyên PTNK TP.HCM',
        twistSummary: 'Dùng thí nghiệm với dung dịch NaOH dư để nhận diện Al dư (suy ra Fe₂O₃ đã hết sạch) rồi tách lượng Fe từ thí nghiệm với HCl.',
        answerUnit: 'g',
        answerTolerance: { value: 24, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập khối lượng Fe₂O₃ trong hỗn hợp đầu (g)...',
        acceptedAnswers: ['24', '24.0'],
        statementHtml: `
          <p>Trộn đều bột nhôm (<code>Al</code>) với bột sắt(III) oxit (<code>Fe₂O₃</code>) rồi tiến hành phản ứng nhiệt nhôm trong bình kín không có không khí cho tới khi phản ứng xảy ra <b>hoàn toàn</b>, thu được <code>34.8 g</code> hỗn hợp rắn <code>Y</code>. Chia <code>Y</code> thành <b>hai phần bằng nhau</b> (mỗi phần nặng <code>17.4 g</code>):</p>
          <ul>
            <li><b>Phần 1:</b> Cho tác dụng với dung dịch <code>NaOH</code> đặc dư tới khi ngừng sủi bọt, thu được <code>0.075 mol</code> khí <code>H₂</code> (chỉ <code>Al</code> kim loại dư sinh khí <code>H₂</code> với kiềm; <code>Fe</code> không tan).</li>
            <li><b>Phần 2:</b> Hòa tan hoàn toàn trong dung dịch <code>HCl</code> dư, thu được <code>0.225 mol</code> khí <code>H₂</code>.</li>
          </ul>
          <p>Cho nguyên tử khối: <code>H = 1, O = 16, Al = 27, Fe = 56</code>.</p>
          <p>Tính khối lượng <code>Fe₂O₃</code> (theo đơn vị <code>g</code>) có trong hỗn hợp bột ban đầu trước khi nung.</p>
        `,
        hints: [
          'Phần 1 tác dụng với dung dịch <code>NaOH</code> sinh khí <code>H₂</code> chứng tỏ trong <code>Y</code> có <b><code>Al</code> dư</b>! Vì phản ứng nhiệt nhôm xảy ra <i>hoàn toàn</i> và <code>Al</code> còn dư nên <code>Fe₂O₃</code> bắt buộc đã phản ứng hết <code>100%</code>!',
          'Ở Phần 2 (tác dụng <code>HCl</code> dư), cả <code>Al</code> dư lẫn <code>Fe</code> sinh ra đều giải phóng khí <code>H₂</code>. Vì hai phần bằng nhau nên lượng <code>H₂</code> do riêng <code>Al</code> dư tạo ra ở Phần 2 cũng bằng đúng lượng <code>H₂</code> ở Phần 1 (<code>0.075 mol</code>)!',
          'Trừ đi <code>0.075 mol</code> để tìm số mol <code>H₂</code> do riêng <code>Fe</code> sinh ra ở Phần 2 ⇒ Tìm <code>n(Fe)</code> trong 1 phần, đừng quên <b>nhân đôi</b> lên cho cả 2 phần rồi bảo toàn nguyên tố <code>Fe</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Hỗn hợp rắn <code>Y</code> sau phản ứng nhiệt nhôm là một "hộp đen" mà nếu chưa biện luận định tính xem chất nào còn dư, chất nào đã hết mà vội đặt ẩn giải hệ thì sẽ vướng tới 4 chất rắn có thể tồn tại (<code>Al, Fe₂O₃, Al₂O₃, Fe</code>)! Phép thử chia đôi hỗn hợp <code>Y</code> cho tác dụng riêng rẽ với dung dịch <code>NaOH</code> đặc dư (Phần 1) và dung dịch <code>HCl</code> dư (Phần 2) chính là phép giải phẫu hóa học chuẩn mực nhất: kiềm <code>NaOH</code> chỉ cho phép một mình kim loại lưỡng tính <code>Al</code> dư lên tiếng giải phóng khí <code>H₂</code>, từ đó chứng minh <code>Fe₂O₃</code> đã bị tiêu diệt hoàn toàn <code>100%</code> và mở đường bóc tách chính xác số mol <code>Fe</code> từ độ chênh lệch bọt khí <code>H₂</code> giữa hai phần!</p>
          <ol>
            <li><b>Mở khóa 1 (Biện luận thành phần rắn Y từ hiện tượng với kiềm):</b> Phần 1 + <code>NaOH</code> dư thoát khí <code>H₂</code> ⇒ Chắc chắn trong <code>Y</code> còn <code>Al</code> kim loại dư. Kết hợp giả thiết nhiệt nhôm xảy ra <b>hoàn toàn</b> ⇒ Chất còn lại là <code>Fe₂O₃</code> bắt buộc đã hết sạch, <code>Y</code> chỉ gồm <code>3</code> chất: <code>Al<sub>dư</sub>, Fe, Al₂O₃</code>.</li>
            <li><b>Mở khóa 2 (Khai thác tính bất biến electron của Al dư trong kiềm và axit):</b> Trong cả <code>NaOH</code> dư lẫn <code>HCl</code> dư, cùng một lượng <code>Al</code> dư của mỗi phần đều nhường <code>3e</code> sinh đúng <code>0.075 mol H₂</code> ⇒ Toàn bộ phần khí <code>H₂</code> dôi thêm ở Phần 2 (<code>0.225 − 0.075 = 0.150 mol</code>) là do riêng <code>Fe</code> tác dụng với <code>HCl</code> tạo <code>FeCl₂ + H₂↑</code>!</li>
            <li><b>Mở khóa 3 (Nhân đôi cho cả hai phần &amp; Bảo toàn nguyên tố Sắt):</b> Từ <code>0.150 mol Fe</code> trong 1 phần nhân đôi lên được <code>0.300 mol Fe</code> trong toàn bộ <code>Y</code>, bảo toàn nguyên tố <code>Fe</code> suy thẳng ra <code>0.150 mol Fe₂O₃</code> ban đầu (<code>24 g</code>).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Biện luận định tính thành phần rắn Y &amp; Xác lập mô hình 2 phần):</b></p>
          <ul>
            <li>Phản ứng nhiệt nhôm trong bình kín không có không khí: <code>2Al + Fe₂O₃ <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> Al₂O₃ + 2Fe</code> (giả thiết xảy ra <b>hoàn toàn</b>, tức ít nhất một trong hai chất đầu phải hết).</li>
            <li>Tổng khối lượng rắn sau nung <code>m(Y) = 34.8 g</code>, chia thành <b>2 phần bằng nhau</b> nên mỗi phần có khối lượng <code>m<sub>1 phần</sub> = 34.8 ÷ 2 = 17.4 g</code> và chứa số mol từng chất bằng nhau đôi một.</li>
            <li>Phần 1 + dung dịch <code>NaOH</code> đặc dư → <code>n(H₂)₁ = 0.075 mol</code>. Trong các chất có thể có sau nhiệt nhôm, chỉ duy nhất kim loại <code>Al</code> còn dư mới phản ứng với dung dịch <code>NaOH</code> sinh khí <code>H₂</code> (<code>Al₂O₃</code> tan trong kiềm không sinh khí; <code>Fe</code> không tác dụng kiềm). Suy ra trong <code>Y</code> có <code>Al</code> dư ⇒ Vì phản ứng nhiệt nhôm hoàn toàn nên <b><code>Fe₂O₃</code> đã phản ứng hết 100%</b>!</li>
            <li>Phần 2 + dung dịch <code>HCl</code> dư → <code>n(H₂)₂ = 0.225 mol</code>. Khối lượng mol từ nguyên tử khối: <code>M(Al) = 27 g/mol</code>, <code>M(Fe) = 56 g/mol</code>, <code>M(Al₂O₃) = 2 × 27 + 3 × 16 = 102 g/mol</code>, <code>M(Fe₂O₃) = 2 × 56 + 3 × 16 = 160 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Hỗn hợp rắn <code>Y</code> chỉ gồm 3 chất <code>Al<sub>dư</sub>, Fe, Al₂O₃</code> (không còn <code>Fe₂O₃</code>); mỗi phần nặng <code>17.4 g</code>.</p>

          <p><b>Bước 2 (Viết hệ phương trình giải phóng khí H₂ ở hai phần &amp; Lập hệ thức hiệu số khí):</b></p>
          <p>Gọi <code>x = n(Al<sub>dư</sub>)</code> và <code>y = n(Fe)</code> có trong <b>mỗi phần</b> (<code>1/2</code> hỗn hợp <code>Y</code>). Xét các phản ứng sinh khí ở hai thí nghiệm (chú ý <code>Al₂O₃</code> tan tạo muối và nước, không sinh khí <code>H₂</code> ở cả hai phần):</p>
          <ul>
            <li><b>Ở Phần 1 (với <code>NaOH</code> đặc dư):</b> <code>2Al + 2NaOH + 2H₂O <span class="chem-arrow"><span class="arr">⟶</span></span> 2NaAlO₂ + 3H₂↑</code> ⇒ Số mol khí là <code>n(H₂)₁ = 1.5x</code>.</li>
            <li><b>Ở Phần 2 (với <code>HCl</code> dư):</b> <code>2Al + 6HCl <span class="chem-arrow"><span class="arr">⟶</span></span> 2AlCl₃ + 3H₂↑</code> và <code>Fe + 2HCl <span class="chem-arrow"><span class="arr">⟶</span></span> FeCl₂ + H₂↑</code> (chú ý <code>HCl</code> chỉ oxi hóa <code>Fe</code> lên mức <code>Fe⁺²</code>, đồng thời không có <code>Fe₂O₃</code> dư nên không có <code>Fe³⁺</code> ăn mòn <code>Fe</code>!) ⇒ Tổng số mol khí là <code>n(H₂)₂ = 1.5x + y</code>.</li>
          </ul>
          <p>Trừ vế theo vế hai phương trình khí của hai phần bằng nhau và kết nối với Bảo toàn Nguyên tố Sắt cho toàn bộ hỗn hợp (gấp đôi 1 phần):</p>
          <div class="math-block">y = n(Fe<sub>1 phần</sub>) = n(H₂)₂ − n(H₂)₁ &nbsp;&nbsp;;&nbsp;&nbsp; n(Fe₂O₃<sub>đầu</sub>) = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> × n(Fe<sub>cả Y</sub>) = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> × (2y) = y</div>
          <p>✅ <b>Chốt Bước 2:</b> Số mol <code>Fe</code> trong 1 phần bằng hiệu số khí <code>n(H₂)₂ − n(H₂)₁</code>, và nhờ nhân đôi cho 2 phần rồi chia 2 nguyên tử Fe trong <code>Fe₂O₃</code>, ta có đẳng thức cực gọn <code>n(Fe₂O₃<sub>đầu</sub>) = y</code>.</p>

          <p><b>Bước 3 (Thay số tường minh không nhảy bước &amp; Tính khối lượng Fe₂O₃ ban đầu):</b></p>
          <p>Thay số mol khí thực nghiệm <code>n(H₂)₁ = 0.075 mol</code> và <code>n(H₂)₂ = 0.225 mol</code> vào biểu thức để tính tuần tự:</p>
          <div class="math-block">n(Fe<sub>1 phần</sub>) = 0.225 − 0.075 = 0.150 mol &nbsp;⟹&nbsp; n(Fe<sub>cả Y</sub>) = 2 × 0.150 = 0.300 mol</div>
          <div class="math-block">n(Fe₂O₃<sub>đầu</sub>) = <span class="m-frac"><span class="num">0.300</span><span class="den">2</span></span> = 0.150 mol &nbsp;⟹&nbsp; m(Fe₂O₃) = 0.150 mol × 160 g/mol = 24.0 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng <code>Fe₂O₃</code> trong hỗn hợp bột ban đầu trước khi nung là <code>24 g</code>.</p>

          <p><b>Bước 4 (Thử lại độc lập bằng dữ kiện tổng khối lượng 34.8 g của Y &amp; Kết luận):</b></p>
          <p>Ở trên ta chưa hề dùng tới con số <code>34.8 g</code>! Bây giờ ta dùng chính <code>34.8 g</code> làm phép kiểm toán chéo khắt khe nhất:</p>
          <ul>
            <li>Trong 1 phần: từ <code>1.5x = 0.075 ⟹ x = n(Al<sub>dư</sub>) = 0.050 mol</code> ⇒ <code>m(Al<sub>dư</sub>) = 0.050 × 27 = 1.35 g</code>.</li>
            <li>Khối lượng sắt trong 1 phần: <code>m(Fe) = 0.150 × 56 = 8.40 g</code>; số mol <code>Al₂O₃</code> sinh ra trong 1 phần là <code>0.150 ÷ 2 = 0.075 mol</code> ⇒ <code>m(Al₂O₃) = 0.075 × 102 = 7.65 g</code>.</li>
            <li>Tổng khối lượng 1 phần tính được: <code>1.35 + 8.40 + 7.65 = 17.40 g</code> ⇒ Nhân 2 phần ra <code>2 × 17.40 = 34.80 g</code> (trùng khít <code>100%</code> với giả thiết <code>34.8 g</code> của đề gốc! Đồng thời <code>m(Al<sub>đầu</sub>) = 34.8 − 24.0 = 10.8 g = 0.40 mol</code>).</li>
          </ul>
          <p>Vậy khối lượng <code>Fe₂O₃</code> có trong hỗn hợp ban đầu là <code>24 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tìm khối lượng Al dư từ Phần 1 và biểu diễn khối lượng 1 phần theo tiến độ nhiệt nhôm):</b></p>
          <p>Không cần dùng tới dữ kiện khí ở Phần 2, ta có thể giải trực tiếp từ Phần 1 và khối lượng <code>34.8 g</code>! Bảo toàn electron ở Phần 1: <code>3 × n(Al<sub>dư, 1 phần</sub>) = 2 × n(H₂)₁ = 2 × 0.075 = 0.150 mol ⟹ n(Al<sub>dư, 1 phần</sub>) = 0.050 mol</code>, nặng <code>0.050 × 27 = 1.35 g</code>. Đặt <code>a</code> (<code>mol</code>) là số mol <code>Fe₂O₃</code> tương ứng với <b>1 phần</b> (đã phản ứng hết theo <code>2Al + Fe₂O₃ ⟶ Al₂O₃ + 2Fe</code>), suy ra trong 1 phần có <code>a mol Al₂O₃</code> và <code>2a mol Fe</code>.</p>

          <p><b>Bước 2 (Giải phương trình khối lượng 17.4 g của một phần rồi nhân đôi):</b></p>
          <p>Tổng khối lượng của <code>Al<sub>dư</sub>, Al₂O₃, Fe</code> trong 1 phần bằng <code>34.8 ÷ 2 = 17.40 g</code>:</p>
          <div class="math-block">1.35 + 102a + 2 × 56a = 17.40 &nbsp;⟺&nbsp; 214a = 16.05 &nbsp;⟹&nbsp; a = <span class="m-frac"><span class="num">16.05</span><span class="den">214</span></span> = 0.075 mol &nbsp;⟹&nbsp; m(Fe₂O₃<sub>đầu</sub>) = 2 × 0.075 × 160 = 24 g</div>
          <p>(Chú ý tổng hệ số khối lượng <code>102 + 112 = 214 g/mol</code> chính là <code>2 × 27 + 160 = 214 g/mol</code> theo đúng Bảo toàn Khối lượng phản ứng nhiệt nhôm!).</p>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Hai cách khai thác hai dữ kiện độc lập nhau và cùng cho <code>24 g</code>. Trong phòng thi Chuyên Hóa, nếu đề <b>không cho hoàn toàn</b> (hiệu suất <code>H &lt; 100%</code>, trong <code>Y</code> vẫn còn <code>Fe₂O₃</code> dư hòa tan tạo <code>Fe³⁺</code> ăn mòn một phần <code>Fe</code> khi gặp <code>HCl</code>!), Cách 1 sẽ phải hiệu chỉnh lượng <code>Fe³⁺</code>, trong khi tư duy Bảo toàn Khối lượng <code>m(Al<sub>đầu</sub>) + m(Fe₂O₃<sub>đầu</sub>) = 34.8 g</code> của Cách 2 luôn giữ nguyên tính đúng đắn bất biến!</p>
        `,
        finalAnswerHtml: 'Khối lượng <code>Fe₂O₃</code> có trong hỗn hợp bột ban đầu là <code>24 g</code> (cùng với <code>10.8 g Al</code>).',
        answerCalcHtml: '<code>n(Fe<sub>1 phần</sub>) = 0.225 − 0.075 = 0.150 mol ⟹ n(Fe<sub>cả Y</sub>) = 2 × 0.150 = 0.300 mol ⟹ n(Fe₂O₃) = 0.150 mol ⟹ m(Fe₂O₃) = 0.150 × 160 = 24 g</code>.',
        answerVerifyHtml: 'Kiểm chứng tổng khối lượng hỗn hợp đầu: <code>n(Al<sub>đầu</sub>) = 2 × [0.050 (dư) + 0.150 (pư)] = 0.400 mol ⟹ m(Al) = 0.400 × 27 = 10.8 g</code>; cộng với <code>m(Fe₂O₃) = 24.0 g</code> thu được <code>10.8 + 24.0 = 34.8 g = m(Y)</code> (khớp tuyệt đối 100%).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của bài Nhiệt Nhôm Chia Hai Phần</div><ul><li><b>Bẫy 1 (Quên nhân 2 khi đề chia Y thành hai phần bằng nhau — bẫy mất điểm đáng tiếc nhất!):</b> Tính ra <code>n(Fe<sub>1 phần</sub>) = 0.150 mol ⟹ 0.075 mol Fe₂O₃</code> rồi nhân luôn <code>160</code> dẫn tới đáp số sai <code>12 g</code> (bằng đúng một nửa đáp số đúng!).</li><li><b>Bẫy 2 (Viết nhầm Fe tác dụng HCl lên hóa trị III):</b> Tưởng <code>Fe + HCl</code> tạo <code>FeCl₃</code> (nhường <code>3e</code> sinh <code>1.5 H₂</code>), tính ra <code>n(Fe<sub>1 phần</sub>) = 0.150 ÷ 1.5 = 0.100 mol</code> dẫn tới đáp số sai <code>16 g</code>. Nhớ kỹ: axit <code>HCl</code> chỉ oxi hóa <code>Fe</code> bằng ion <code>H⁺</code> lên muối sắt(II) <code>FeCl₂</code>!</li><li><b>Bẫy 3 (Quên kiểm tra phản ứng hoàn toàn hay không hoàn toàn):</b> Chỉ khi đề nêu <b>phản ứng hoàn toàn</b> và có <code>Al</code> dư thì mới được kết luận <code>Fe₂O₃</code> đã hết; nếu đề nói "nung một thời gian" (không hoàn toàn) thì trong <code>Y</code> vẫn còn <code>Fe₂O₃</code> dư!</li></ul>'
      },
      exam3: {
        title: 'Tính Hiệu Suất Phản Ứng Nhiệt Nhôm Không Hoàn Toàn Giữa Al và Fe₃O₄',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN Hà Nội & Olympic Hóa Học Nga',
        twistSummary: 'So sánh tỉ lệ mol đầu với hệ số phương trình 8Al + 3Fe₃O₄ để xác định đúng chất giới hạn làm chuẩn tính hiệu suất H%.',
        answerUnit: '%',
        answerTolerance: { value: 40, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập hiệu suất phản ứng nhiệt nhôm (%)...',
        acceptedAnswers: ['40', '40.0'],
        statementHtml: `
          <p>Trộn đều <code>0.30 mol</code> bột nhôm (<code>Al</code>) với <code>0.12 mol</code> bột oxit sắt từ (<code>Fe₃O₄</code>) rồi nung nóng trong bình kín không có không khí một thời gian (phản ứng xảy ra theo phương trình <code>8Al + 3Fe₃O₄ <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> 4Al₂O₃ + 9Fe</code> nhưng chưa hoàn toàn), thu được hỗn hợp rắn <code>Y</code>. Cho toàn bộ <code>Y</code> vào dung dịch <code>NaOH</code> đặc dư tới khi phản ứng kết thúc thấy thoát ra <code>0.27 mol</code> khí <code>H₂</code> (chỉ có <code>Al</code> kim loại còn dư sinh khí <code>H₂</code> với dung dịch <code>NaOH</code>). Cho nguyên tử khối: <code>H = 1, O = 16, Al = 27, Fe = 56</code>.</p>
          <p>Tính hiệu suất <code>H</code> (theo đơn vị <code>%</code>) của phản ứng nhiệt nhôm trên.</p>
        `,
        hints: [
          'Từ <code>0.27 mol</code> khí <code>H₂</code> thoát ra khi cho <code>Y</code> vào <code>NaOH</code> dư (theo tỉ lệ <code>2Al ⟶ 3H₂</code>), hãy tính số mol <code>Al</code> còn dư và suy ra số mol <code>Al</code> đã tham gia phản ứng nhiệt nhôm.',
          'Khoan vội chia hiệu suất! Khi đề cho biết trước số mol của <b>cả hai chất tham gia</b> (<code>0.30 mol Al</code> và <code>0.12 mol Fe₃O₄</code>), bạn bắt buộc phải lập tỉ số <code>n<sub>đầu</sub> ÷ hệ số</code> để xem chất nào sẽ hết trước nếu hiệu suất đạt <code>100%</code>!',
          'So sánh <code>0.30 ÷ 8</code> với <code>0.12 ÷ 3</code>: thương số nào nhỏ hơn thì hiệu suất bắt buộc phải tính theo chất đó!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi đề bài cho biết trước số mol của <b>cả hai chất tham gia</b> (<code>0.30 mol Al</code> và <code>0.12 mol Fe₃O₄</code>) trong một phản ứng nhiệt nhôm xảy ra chưa hoàn toàn, cái bẫy nguy hiểm bậc nhất nằm ở định nghĩa của <b>Hiệu suất phản ứng (<code>H%</code>)</b>: hiệu suất luôn đo phần trăm đạt được so với trạng thái giới hạn cực đại (khi chất thiếu vừa phản ứng hết sạch <code>100%</code>). Nếu không lập tỉ số so sánh với hệ số cân bằng <code>8 : 3</code> để tìm chất giới hạn trước mà chọn đại <code>Fe₃O₄</code> làm mẫu số, ta sẽ rơi ngay vào đáp số nhiễu <code>37.5%</code> được người ra đề gài sẵn!</p>
          <ol>
            <li><b>Mở khóa 1 (Cân bằng chuẩn xác 8Al + 3Fe₃O₄ &amp; Khóa chất giới hạn tính hiệu suất):</b> Bằng thăng bằng electron (<code>Al</code> nhường <code>3e</code>, <code>Fe₃O₄</code> nhận <code>8e</code>), cân bằng phương trình hệ số <code>8 : 3</code>. So sánh <code>0.30 ÷ 8 = 0.0375 &lt; 0.12 ÷ 3 = 0.0400</code> ⇒ <code>Al</code> là chất giới hạn, bắt buộc tính <code>H%</code> theo <code>Al</code>!</li>
            <li><b>Mở khóa 2 (Đo lượng Al còn dư sau nung bằng thuốc thử chọn lọc NaOH dư):</b> Trong hỗn hợp rắn <code>Y</code> gồm 4 chất (<code>Al<sub>dư</sub>, Fe₃O₄<sub>dư</sub>, Al₂O₃, Fe</code>), chỉ riêng <code>Al<sub>dư</sub></code> giải phóng khí <code>H₂</code> với dung dịch <code>NaOH</code> ⇒ Từ <code>0.27 mol H₂</code> tìm được <code>n(Al<sub>dư</sub>) = 0.18 mol</code>.</li>
            <li><b>Mở khóa 3 (Suy ra lượng Al đã chuyển hóa &amp; Chốt hiệu suất H%):</b> Trừ khỏi lượng đầu được <code>n(Al<sub>pư</sub>) = 0.30 − 0.18 = 0.12 mol</code>, chia cho lượng <code>Al</code> ban đầu <code>0.30 mol</code> ra chính xác <code>H = 40%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Cân bằng electron phương trình &amp; Xác định chất chuẩn tính hiệu suất):</b></p>
          <ul>
            <li>Số mol các chất bột ban đầu trước khi nung: <code>n(Al)<sub>đầu</sub> = 0.30 mol</code> và <code>n(Fe₃O₄)<sub>đầu</sub> = 0.12 mol</code>.</li>
            <li>Cân bằng phương trình nhiệt nhôm bằng bảo toàn electron: mỗi nguyên tử <code>Al⁰</code> nhường <code>3e</code> lên <code>Al⁺³</code>, còn một phân tử <code>Fe₃O₄</code> (chứa <code>3</code> nguyên tử Fe số oxi hóa trung bình <code>+8/3</code>) nhận <code>3 × (8/3) = 8e</code> về <code>3Fe⁰</code> ⇒ Đảo chéo hệ số <code>8 : 3</code> ta được: <code>8Al + 3Fe₃O₄ <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> 4Al₂O₃ + 9Fe</code>.</li>
            <li>Kiểm định chất giới hạn (chất sẽ hết trước nếu phản ứng đạt <code>100%</code>): lập tỉ số giữa số mol ban đầu và hệ số tỉ lượng tương ứng của từng chất tham gia.</li>
          </ul>
          <div class="math-block"><span class="m-frac"><span class="num">n(Al)<sub>đầu</sub></span><span class="den">8</span></span> = <span class="m-frac"><span class="num">0.30</span><span class="den">8</span></span> = 0.0375 &nbsp;&lt;&nbsp; <span class="m-frac"><span class="num">n(Fe₃O₄)<sub>đầu</sub></span><span class="den">3</span></span> = <span class="m-frac"><span class="num">0.12</span><span class="den">3</span></span> = 0.0400</div>
          <p>✅ <b>Chốt Bước 1:</b> Vì <code>0.0375 &lt; 0.0400</code> nên <code>Al</code> là chất thiếu (chất giới hạn); mọi phép tính hiệu suất <code>H%</code> bắt buộc phải lấy <code>n(Al)<sub>đầu</sub> = 0.30 mol</code> làm chuẩn mẫu số.</p>

          <p><b>Bước 2 (Phân tích phản ứng chọn lọc của Y với NaOH dư &amp; Lập hệ thức chữ):</b></p>
          <p>Do phản ứng nhiệt nhôm xảy ra chưa hoàn toàn, hỗn hợp rắn <code>Y</code> gồm cả <code>4</code> chất: <code>Al<sub>dư</sub>, Fe₃O₄<sub>dư</sub>, Al₂O₃</code> và <code>Fe</code>. Khi cho toàn bộ <code>Y</code> vào dung dịch <code>NaOH</code> đặc dư tới khi kết thúc:</p>
          <ul>
            <li><code>Fe</code> và <code>Fe₃O₄<sub>dư</sub></code> không có tính lưỡng tính nên không phản ứng với dung dịch <code>NaOH</code>.</li>
            <li><code>Al₂O₃</code> tan trong kiềm (<code>Al₂O₃ + 2NaOH ⟶ 2NaAlO₂ + H₂O</code>) nhưng không có sự thay đổi số oxi hóa nên <b>không sinh khí</b>.</li>
            <li>Chỉ duy nhất kim loại <code>Al<sub>dư</sub></code> khử nước trong môi trường kiềm sinh ra toàn bộ <code>0.27 mol</code> khí <code>H₂</code>: <code>2Al + 2NaOH + 2H₂O <span class="chem-arrow"><span class="arr">⟶</span></span> 2NaAlO₂ + 3H₂↑</code>.</li>
          </ul>
          <p>Từ tỉ lệ <code>2 mol Al ↔ 3 mol H₂</code> và bảo toàn nguyên tố Nhôm (<code>n(Al)<sub>đầu</sub> = n(Al)<sub>pư</sub> + n(Al)<sub>dư</sub></code>), ta có hệ thức chữ:</p>
          <div class="math-block">n(Al<sub>dư</sub>) = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> × n(H₂) &nbsp;⟹&nbsp; n(Al<sub>pư</sub>) = n(Al<sub>đầu</sub>) − n(Al<sub>dư</sub>) &nbsp;⟹&nbsp; H = <span class="m-frac"><span class="num">n(Al<sub>pư</sub>)</span><span class="den">n(Al<sub>đầu</sub>)</span></span> × 100%</div>
          <p>✅ <b>Chốt Bước 2:</b> Lượng nhôm đã tham gia nhiệt nhôm là <code>n(Al<sub>pư</sub>) = n(Al<sub>đầu</sub>) − (2/3)n(H₂)</code> và hiệu suất là <code>H = [n(Al<sub>pư</sub>) ÷ n(Al<sub>đầu</sub>)] × 100%</code>.</p>

          <p><b>Bước 3 (Thay số tuần tự không nhảy bước &amp; Tính hiệu suất H%):</b></p>
          <p>Thay <code>n(H₂) = 0.27 mol</code> và <code>n(Al<sub>đầu</sub>) = 0.30 mol</code> vào chuỗi biểu thức vừa lập:</p>
          <div class="math-block">n(Al<sub>dư</sub>) = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> × 0.27 = 2 × 0.09 = 0.18 mol &nbsp;⟹&nbsp; n(Al<sub>pư</sub>) = 0.30 − 0.18 = 0.12 mol</div>
          <div class="math-block">H = <span class="m-frac"><span class="num">0.12 mol</span><span class="den">0.30 mol</span></span> × 100% = 0.40 × 100% = 40%</div>
          <p>✅ <b>Chốt Bước 3:</b> Hiệu suất của phản ứng nhiệt nhôm là <code>H = 40%</code>.</p>

          <p><b>Bước 4 (Kiểm chứng toàn bộ bảng thành phần mol – khối lượng của Y &amp; Kết luận):</b></p>
          <p>Tại hiệu suất <code>H = 40%</code> (ứng với <code>n(Al<sub>pư</sub>) = 0.12 mol</code>), ta kiểm tra tính hợp lý vật lý và bảo toàn khối lượng của cả 4 chất trong <code>Y</code>:</p>
          <ul>
            <li>Số mol các chất trong <code>Y</code>: <code>n(Al<sub>dư</sub>) = 0.180 mol</code>; <code>n(Fe₃O₄<sub>pư</sub>) = (3/8) × 0.12 = 0.045 mol &lt; 0.12 mol</code> ⇒ <code>n(Fe₃O₄<sub>dư</sub>) = 0.120 − 0.045 = 0.075 mol &gt; 0</code>; <code>n(Al₂O₃) = (4/8) × 0.12 = 0.060 mol</code>; <code>n(Fe) = (9/8) × 0.12 = 0.135 mol</code>.</li>
            <li>Bảo toàn khối lượng trước nung (với <code>M(Fe₃O₄) = 3 × 56 + 4 × 16 = 232 g/mol</code> và <code>M(Al₂O₃) = 2 × 27 + 3 × 16 = 102 g/mol</code>): <code>0.30 × 27 + 0.12 × 232 = 8.10 + 27.84 = 35.94 g</code>.</li>
            <li>Tổng khối lượng rắn <code>Y</code> sau nung: <code>0.180 × 27 + 0.075 × 232 + 0.060 × 102 + 0.135 × 56 = 4.86 + 17.40 + 6.12 + 7.56 = 35.94 g</code> (khớp tuyệt đối từng phần trăm gam!).</li>
          </ul>
          <p>Vậy hiệu suất của phản ứng nhiệt nhôm trên là <code>40%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Định nghĩa biến tiến độ phản ứng chuẩn IUPAC ξ cho hệ 8Al + 3Fe₃O₄):</b></p>
          <p>Theo chuẩn Hóa lý quốc tế IUPAC, gọi <code>ξ</code> (<code>mol</code>) là tiến độ thực tế của phản ứng <code>8Al + 3Fe₃O₄ ⟶ 4Al₂O₃ + 9Fe</code>. Khi đó số mol còn lại của hai chất đầu tại mọi thời điểm là <code>n(Al<sub>còn</sub>) = 0.30 − 8ξ ≥ 0</code> và <code>n(Fe₃O₄<sub>còn</sub>) = 0.12 − 3ξ ≥ 0</code>. Điều kiện không âm của cả hai chất khóa chặt tiến độ cực đại lý thuyết: <code>ξ<sub>max</sub> = min(0.30 ÷ 8 ; 0.12 ÷ 3) = min(0.0375 ; 0.0400) = 0.0375 mol</code>.</p>

          <p><b>Bước 2 (Tìm tiến độ thực tế ξ từ lượng khí H₂ và lập tỉ số ξ ÷ ξ<sub>max</sub>):</b></p>
          <p>Từ thí nghiệm hòa tan trong <code>NaOH</code> dư cho <code>0.27 mol H₂</code>, lượng <code>Al</code> còn dư là <code>0.30 − 8ξ = (2/3) × 0.27 = 0.18 mol</code>:</p>
          <div class="math-block">8ξ = 0.30 − 0.18 = 0.12 &nbsp;⟹&nbsp; ξ = <span class="m-frac"><span class="num">0.12</span><span class="den">8</span></span> = 0.0150 mol &nbsp;⟹&nbsp; H = <span class="m-frac"><span class="num">ξ</span><span class="den">ξ<sub>max</sub></span></span> × 100% = <span class="m-frac"><span class="num">0.0150</span><span class="den">0.0375</span></span> × 100% = 40%</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Công thức bất biến <code>H = (ξ ÷ ξ<sub>max</sub>) × 100%</code> với <code>ξ<sub>max</sub> = min(n<sub>i, đầu</sub> ÷ ν<sub>i</sub>)</code> ở Cách 2 là phương pháp an toàn tuyệt đối nhất trong các kỳ thi Olympiad: nó ép người giải phải lấy <code>min</code> của các thương số ngay từ lúc định nghĩa <code>ξ<sub>max</sub></code>, triệt tiêu vĩnh viễn tai nạn chia nhầm hiệu suất theo chất lấy dư!</p>
        `,
        finalAnswerHtml: 'Hiệu suất của phản ứng nhiệt nhôm là <code>40%</code>.',
        answerCalcHtml: '<code>n(Al<sub>dư</sub>) = (2/3) × 0.27 = 0.18 mol ⟹ n(Al<sub>pư</sub>) = 0.30 − 0.18 = 0.12 mol; vì 0.30 ÷ 8 (0.0375) &lt; 0.12 ÷ 3 (0.0400) nên H = (0.12 ÷ 0.30) × 100% = 40%</code>.',
        answerVerifyHtml: 'Tại <code>H = 40%</code>: <code>Al</code> phản ứng <code>0.12 mol</code> (dư <code>0.18 mol</code> sinh đúng <code>1.5 × 0.18 = 0.27 mol H₂</code> với <code>NaOH</code> dư), <code>Fe₃O₄</code> phản ứng <code>(3/8) × 0.12 = 0.045 mol &lt; 0.12 mol</code> (dư <code>0.075 mol</code>), khối lượng rắn bảo toàn <code>35.94 g = 35.94 g</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của đề Tuyển Sinh Chuyên KHTN</div><ul><li><b>Bẫy 1 (Tính nhầm hiệu suất theo chất lấy dư Fe₃O₄ — bẫy hạ gục hơn một nửa thí sinh!):</b> Sau khi tính đúng <code>n(Al<sub>pư</sub>) = 0.12 mol ⟹ n(Fe₃O₄<sub>pư</sub>) = 0.045 mol</code>, nếu không kiểm tra <code>0.30/8 &lt; 0.12/3</code> mà đem chia <code>0.045 ÷ 0.12 × 100%</code> sẽ ra đáp số sai <code>37.5%</code>!</li><li><b>Bẫy 2 (Lấy nhầm lượng Al dư làm lượng Al phản ứng):</b> Tính ra <code>n(Al<sub>dư</sub>) = 0.18 mol</code> từ khí <code>H₂</code> rồi vội vàng chia luôn <code>0.18 ÷ 0.30 × 100%</code> dẫn tới đáp số sai <code>60%</code> (đó là phần trăm nhôm <i>chưa phản ứng</i>, tức <code>100% − H</code>!).</li><li><b>Bẫy 3 (Cân bằng sai hệ số phương trình nhiệt nhôm oxit sắt từ):</b> Nhầm <code>Fe₃O₄</code> với <code>Fe₂O₃</code> nên viết sai tỉ lệ thành <code>2Al + Fe₃O₄</code> hoặc <code>8Al + 3Fe₃O₄</code> bị đảo thành <code>3Al + 8Fe₃O₄</code>!</li></ul>'
      },
      exam4: {
        title: 'Khử Hỗn Hợp Oxit Bằng Khí Tổng Hợp (CO + H₂) Có Tỉ Khối Đã Biết',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa & Olympic Mendeleev Junior / IJSO',
        twistSummary: 'Nhận diện tính tương đương khử 1 : 1 của cả CO lẫn H₂ đối với nguyên tử oxi trong oxit, kết hợp tỉ khối để tách riêng lượng nước sinh ra.',
        answerUnit: 'g',
        answerTolerance: { value: 5.4, relTol: 0.005, absTol: 0.03 },
        answerPlaceholder: 'Nhập khối lượng H₂O thu được sau phản ứng (g)...',
        acceptedAnswers: ['5.4', '5.40', '27/5'],
        statementHtml: `
          <p>Một hỗn hợp khí khử <code>G</code> gồm <code>CO</code> và <code>H₂</code> có tỉ khối đối với khí hiđro bằng <code>6.2</code>. Người ta dẫn một lượng vừa đủ hỗn hợp khí <code>G</code> đi qua ống sứ nung nóng chứa hỗn hợp gồm <code>0.10 mol</code> <code>Fe₂O₃</code> và <code>0.20 mol</code> <code>CuO</code> cho tới khi toàn bộ các oxit bị khử hoàn toàn thành kim loại tự do (<code>Fe</code> và <code>Cu</code>), còn toàn bộ <code>G</code> chuyển hết thành <code>CO₂</code> và hơi nước <code>H₂O</code>. Cho nguyên tử khối: <code>H = 1, C = 12, O = 16, Fe = 56, Cu = 64</code>.</p>
          <p>Tính khối lượng hơi nước <code>H₂O</code> (theo đơn vị <code>g</code>) tạo thành sau khi phản ứng kết thúc.</p>
        `,
        hints: [
          'Từ tỉ khối <code>d<sub>G/H₂</sub> = 6.2</code>, tính khối lượng mol trung bình <code>M̄<sub>G</sub> = 12.4 g/mol</code> rồi dùng sơ đồ đường chéo giữa <code>CO (28)</code> và <code>H₂ (2)</code> để tìm tỉ lệ số mol <code>n(CO) : n(H₂)</code>.',
          'Tính tổng số mol nguyên tử oxi có trong <code>0.10 mol Fe₂O₃</code> và <code>0.20 mol CuO</code>.',
          'Nhận xét tuyệt đẹp: dù là <code>CO + O ⟶ CO₂</code> hay <code>H₂ + O ⟶ H₂O</code> thì cứ <code>1 mol</code> khí trong <code>G</code> đều lấy đi đúng <code>1 mol</code> nguyên tử <code>O</code>! Vậy tổng số mol hỗn hợp khí <code>G</code> bằng đúng tổng số mol nguyên tử <code>O</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi dẫn một hỗn hợp gồm <code>2</code> chất khí khử (<code>CO</code> và <code>H₂</code>) đi qua hỗn hợp gồm <code>2</code> oxit kim loại (<code>Fe₂O₃</code> và <code>CuO</code>), trên thực tế có tới <code>2 × 2 = 4</code> phản ứng hóa học xảy ra song song! Nếu viết rời cả 4 phương trình phân tử rồi đặt 4 ẩn số mol thì hệ phương trình sẽ thiếu dữ kiện (vô định cục bộ). Bí quyết tư duy bậc cao của trường phái Hóa học Nga – Việt Nam là nhìn nhận <b>tính tương đương khử tuyệt đối</b> giữa <code>CO</code> và <code>H₂</code>: cả hai phân tử khí đều nhường đúng <code>2</code> electron và đều cướp đi đúng <code>1</code> nguyên tử Oxi của oxit (<code>CO + O ⟶ CO₂</code> và <code>H₂ + O ⟶ H₂O</code>). Nhờ vậy, tổng số mol hỗn hợp khí <code>G</code> phản ứng vừa đủ luôn bằng khít tổng số mol nguyên tử Oxi nằm trong các oxit!</p>
          <ol>
            <li><b>Mở khóa 1 (Giải mã tỉ lệ mol CO : H₂ từ tỉ khối hơi):</b> Từ <code>d<sub>G/H₂</sub> = 6.2</code> tính được khối lượng mol trung bình <code>M̄<sub>G</sub> = 6.2 × 2 = 12.4 g/mol</code>; áp dụng quy tắc đường chéo giữa <code>CO (28)</code> và <code>H₂ (2)</code> rút ra tỉ lệ vàng <code>n(CO) : n(H₂) = 2 : 3</code>.</li>
            <li><b>Mở khóa 2 (Khóa tổng số mol khí G bằng Bảo toàn nguyên tố Oxi bị khử):</b> Tính tổng số mol nguyên tử Oxi trong hai oxit <code>∑n(O) = 3 × 0.10 + 1 × 0.20 = 0.50 mol</code> ⇒ Suy ra ngay tổng số mol khí <code>n(CO) + n(H₂) = 0.50 mol</code>.</li>
            <li><b>Mở khóa 3 (Tách số mol H₂ và Bảo toàn nguyên tố H sang H₂O):</b> Chia <code>0.50 mol</code> theo tỉ lệ <code>2 : 3</code> được <code>n(H₂) = 0.30 mol</code> ⇒ Bảo toàn H cho <code>n(H₂O) = 0.30 mol</code> nặng <code>0.30 × 18 = 5.4 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Quy đổi khối lượng mol trung bình &amp; Đặt ẩn số mol khí):</b></p>
          <ul>
            <li>Hỗn hợp khí khử <code>G</code> gồm <code>CO</code> (<code>M = 12 + 16 = 28 g/mol</code>) và <code>H₂</code> (<code>M = 2 × 1 = 2 g/mol</code>). Gọi <code>x = n(CO)</code> và <code>y = n(H₂)</code> (<code>mol</code>) có trong lượng hỗn hợp khí <code>G</code> phản ứng vừa đủ.</li>
            <li>Tỉ khối của <code>G</code> đối với khí hiđro là <code>d<sub>G/H₂</sub> = 6.2</code> ⇒ Khối lượng mol trung bình của hỗn hợp <code>G</code> là <code>M̄<sub>G</sub> = d<sub>G/H₂</sub> × M(H₂) = 6.2 × 2 = 12.4 g/mol</code>.</li>
            <li>Hỗn hợp oxit bị khử hoàn toàn thành kim loại tự do (<code>Fe, Cu</code>) gồm: <code>0.10 mol Fe₂O₃</code> (<code>M = 2 × 56 + 3 × 16 = 160 g/mol</code>) và <code>0.20 mol CuO</code> (<code>M = 64 + 16 = 80 g/mol</code>). Khối lượng mol sản phẩm khí – hơi: <code>M(CO₂) = 12 + 2 × 16 = 44 g/mol</code>, <code>M(H₂O) = 2 × 1 + 16 = 18 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Lượng khí <code>G</code> phản ứng vừa đủ gồm <code>x mol CO</code> và <code>y mol H₂</code> có khối lượng mol trung bình <code>M̄<sub>G</sub> = 12.4 g/mol</code>.</p>

          <p><b>Bước 2 (Thiết lập hệ phương trình Khối lượng mol trung bình &amp; Bảo toàn nguyên tố Oxi):</b></p>
          <p>Thứ nhất, theo định nghĩa khối lượng mol trung bình của hỗn hợp hai khí <code>CO (28)</code> và <code>H₂ (2)</code>, ta có phương trình tỉ lệ mol:</p>
          <div class="math-block">M̄<sub>G</sub> = <span class="m-frac"><span class="num">28x + 2y</span><span class="den">x + y</span></span> = 12.4 &nbsp;⟺&nbsp; (28 − 12.4)x = (12.4 − 2)y &nbsp;⟺&nbsp; <span class="m-frac"><span class="num">x</span><span class="den">y</span></span> = <span class="m-frac"><span class="num">10.4</span><span class="den">15.6</span></span></div>
          <p>Thứ hai, vì toàn bộ <code>Fe₂O₃</code> và <code>CuO</code> đều đứng sau <code>Al</code> và bị khử hoàn toàn về kim loại tự do <code>Fe, Cu</code> trong khi toàn bộ <code>G</code> vừa đủ chuyển hết thành <code>CO₂</code> và <code>H₂O</code> theo hai sơ đồ nguyên tử <code>CO + O<sub>(oxit)</sub> <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> CO₂</code> và <code>H₂ + O<sub>(oxit)</sub> <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> H₂O</code>, mỗi phân tử khí trong <code>G</code> kết hợp với đúng <code>1</code> nguyên tử <code>O</code>:</p>
          <div class="math-block">x + y = ∑n(O<sub>oxit</sub>) = 3 × n(Fe₂O₃) + 1 × n(CuO)</div>
          <ul>
            <li>Hệ số <code>3</code> trước <code>n(Fe₂O₃)</code>: mỗi phân tử <code>Fe₂O₃</code> giải phóng <code>3</code> nguyên tử Oxi.</li>
            <li>Hệ số <code>1</code> trước <code>n(CuO)</code>: mỗi phân tử <code>CuO</code> giải phóng <code>1</code> nguyên tử Oxi.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hệ hai phương trình độc lập xác định <code>(x, y)</code> là <code>x ÷ y = 10.4 ÷ 15.6</code> và <code>x + y = 3n(Fe₂O₃) + n(CuO)</code>.</p>

          <p><b>Bước 3 (Giải đại số tuần tự không nhảy bước &amp; Bảo toàn Hiđro tính m(H₂O)):</b></p>
          <p>Rút gọn tỉ số mol và tính tổng số mol nguyên tử Oxi trong hai oxit:</p>
          <div class="math-block"><span class="m-frac"><span class="num">x</span><span class="den">y</span></span> = <span class="m-frac"><span class="num">10.4</span><span class="den">15.6</span></span> = <span class="m-frac"><span class="num">104</span><span class="den">156</span></span> = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> &nbsp;&nbsp;;&nbsp;&nbsp; x + y = 3 × 0.10 + 1 × 0.20 = 0.30 + 0.20 = 0.50 mol</div>
          <p>Chia tổng <code>0.50 mol</code> theo tỉ lệ <code>x : y = 2 : 3</code> (tổng số phần bằng nhau là <code>2 + 3 = 5</code> phần):</p>
          <div class="math-block">x = n(CO) = <span class="m-frac"><span class="num">2</span><span class="den">5</span></span> × 0.50 = 0.20 mol &nbsp;&nbsp;;&nbsp;&nbsp; y = n(H₂) = <span class="m-frac"><span class="num">3</span><span class="den">5</span></span> × 0.50 = 0.30 mol</div>
          <p>Áp dụng Bảo toàn Nguyên tố Hiđro (toàn bộ <code>H₂</code> chuyển hóa thành hơi nước <code>H₂O</code>):</p>
          <div class="math-block">n(H₂O) = n(H₂) = 0.30 mol &nbsp;⟹&nbsp; m(H₂O) = 0.30 mol × 18 g/mol = 5.40 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Số mol <code>H₂</code> đã phản ứng là <code>0.30 mol</code>, tạo thành <code>5.4 g</code> hơi nước <code>H₂O</code>.</p>

          <p><b>Bước 4 (Thử lại bằng Bảo toàn Khối lượng toàn phần của cả hệ &amp; Kết luận):</b></p>
          <p>Ta kiểm toán chéo toàn bộ khối lượng chất đầu và chất cuối của ống sứ để chứng minh độ chính xác <code>100%</code>:</p>
          <ul>
            <li><b>Tổng khối lượng trước phản ứng:</b> <code>m(Fe₂O₃) + m(CuO) + m(G) = 0.10 × 160 + 0.20 × 80 + 0.50 × 12.4 = 16.0 + 16.0 + 6.2 = 38.2 g</code>.</li>
            <li><b>Tổng khối lượng sau phản ứng:</b> <code>0.20 mol Fe (11.2 g) + 0.20 mol Cu (12.8 g) + 0.20 mol CO₂ (8.8 g) + 0.30 mol H₂O (5.4 g) = 11.2 + 12.8 + 8.8 + 5.4 = 38.2 g</code> (vế trái bằng khít vế phải đến từng phần mười gam!).</li>
          </ul>
          <p>Vậy khối lượng hơi nước <code>H₂O</code> tạo thành sau khi phản ứng kết thúc là <code>5.4 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Xác định tổng số mol khí G bằng Định luật Bảo toàn Electron):</b></p>
          <p>Xét các bán phản ứng oxi hóa – khử của toàn hệ: phía chất oxi hóa có <code>2 × 0.10 = 0.20 mol Fe⁺³</code> nhận <code>3e</code> về <code>Fe⁰</code> và <code>0.20 mol Cu⁺²</code> nhận <code>2e</code> về <code>Cu⁰</code> ⇒ Tổng số mol electron nhận là <code>∑n(e<sub>nhận</sub>) = 3 × 0.20 + 2 × 0.20 = 0.60 + 0.40 = 1.00 mol</code>. Phía chất khử, cả <code>C⁺² ⟶ C⁺⁴ + 2e</code> (trong <code>CO</code>) lẫn <code>2H⁰ ⟶ 2H⁺ + 2e</code> (trong <code>H₂</code>) đều nhường đúng <code>2</code> electron trên mỗi phân tử khí ⇒ <code>2 × n(G) = 1.00 ⟹ n(G) = 0.50 mol</code>.</p>

          <p><b>Bước 2 (Nội suy tuyến tính phần mol H₂ trực tiếp từ khối lượng mol trung bình M̄<sub>G</sub>):</b></p>
          <p>Gọi <code>φ</code> là phần mol của <code>H₂</code> trong <code>G</code> (thì phần mol của <code>CO</code> là <code>1 − φ</code>). Từ <code>2φ + 28(1 − φ) = 12.4</code> ta giải thẳng ra phần mol <code>H₂</code> và khối lượng nước:</p>
          <div class="math-block">φ = <span class="m-frac"><span class="num">28 − 12.4</span><span class="den">28 − 2</span></span> = <span class="m-frac"><span class="num">15.6</span><span class="den">26</span></span> = 0.60 &nbsp;⟹&nbsp; n(H₂O) = 0.60 × 0.50 = 0.30 mol &nbsp;⟹&nbsp; m(H₂O) = 0.30 × 18 = 5.4 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Công thức nội suy phần mol <code>φ(H₂) = (28 − M̄) ÷ 26</code> kết hợp Bảo toàn Electron ở Cách 2 tránh hoàn toàn việc vẽ sơ đồ đường chéo nên không bao giờ bị đảo ngược tỉ lệ giữa chất nặng và chất nhẹ; đồng thời mở rộng cực mượt sang các bài toán Olympiad nhiều giai đoạn (ví dụ: khử chưa hoàn toàn hỗn hợp oxit bằng <code>G</code> rồi hòa tan rắn sau nung vào <code>HNO₃</code> dư sinh khí <code>NO</code> — khi đó tổng electron của <code>G</code> cộng tổng electron của <code>NO</code> bằng tổng electron quy đổi của oxit!).</p>
        `,
        finalAnswerHtml: 'Khối lượng hơi nước <code>H₂O</code> tạo thành sau phản ứng là <code>5.4 g</code>.',
        answerCalcHtml: '<code>M̄<sub>G</sub> = 6.2 × 2 = 12.4 g/mol ⟹ n(CO) : n(H₂) = 2 : 3; ∑n(O<sub>oxit</sub>) = 3(0.10) + 0.20 = 0.50 mol = n(G) ⟹ n(H₂O) = n(H₂) = 0.30 mol ⟹ m = 0.30 × 18 = 5.4 g</code>.',
        answerVerifyHtml: 'Kiểm chứng hai chiều: khối lượng khí <code>G</code> là <code>0.20 × 28 + 0.30 × 2 = 5.6 + 0.6 = 6.2 g</code> cho <code>M̄ = 6.2 ÷ 0.50 = 12.4 g/mol</code> (<code>d/H₂ = 6.2</code>); bảo toàn khối lượng toàn ống sứ <code>32.0 g oxit + 6.2 g khí G = 24.0 g kim loại + 8.8 g CO₂ + 5.4 g H₂O = 38.2 g</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của bài toán Hỗn Hợp Khí Khử (CO + H₂)</div><ul><li><b>Bẫy 1 (Đảo ngược tỉ số sơ đồ đường chéo giữa CO và H₂):</b> Nhiều bạn viết chéo sai vị trí nên gán nhầm <code>n(CO) : n(H₂) = 3 : 2</code>, lấy <code>n(H₂) = 0.20 mol</code> và nhân <code>18</code> dẫn tới đáp số sai <code>3.6 g</code>! Mẹo kiểm tra 1 giây: <code>M̄ = 12.4</code> nhỏ hơn trung bình cộng <code>(2 + 28) ÷ 2 = 15</code> nên khí nhẹ <code>H₂</code> bắt buộc phải chiếm nhiều mol hơn khí nặng <code>CO</code> (<code>0.30 &gt; 0.20</code>).</li><li><b>Bẫy 2 (Quên nhân 2 khi đổi tỉ khối đối với H₂ sang khối lượng mol trung bình):</b> Lấy luôn <code>M̄<sub>G</sub> = 6.2 g/mol</code> thay vì <code>6.2 × 2 = 12.4 g/mol</code>, tính ra <code>n(H₂) ≈ 0.419 mol</code> và đáp số sai <code>7.55 g</code>!</li><li><b>Bẫy 3 (Đếm sai số nguyên tử Oxi trong Fe₂O₃):</b> Quên nhân hệ số <code>3</code> cho <code>0.10 mol Fe₂O₃</code>, tính tổng <code>∑n(O) = 0.10 + 0.20 = 0.30 mol</code> dẫn tới đáp số sai <code>3.24 g</code>.</li></ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 208: PHÂN TÍCH NHIỆT TRỌNG LƯỢNG ĐA NẤC (TGA) & Ô CHỮ MUỐI VÔ CƠ
       ====================================================================== */
    {
      id: 208,
      grade: 2,
      domain: 'inorg',
      curriculumRank: 3,
      traditions: ['eu_cont', 'ru_eu', 'uk_eu', 'vn'],
      topic: 'Chuyên đề 03: Phân Tích Nhiệt Trọng Lượng Đa Nấc (TGA) & Ô Chữ Muối Vô Cơ',
      shortTitle: 'Phân Tích Nhiệt Trọng Lượng Đa Nấc (TGA) & Ô Chữ Muối Vô Cơ',
      title: 'Giản Đồ TGA Ba Nấc Kinh Điển Của Tinh Thể Canxi Oxalat Ngậm Nước CaC₂O₄·xH₂O',
      exam: 'Chemická olympiáda (CH Séc) & Olimpiada Chemiczna Jr (Ba Lan)',
      stars: 3,
      vizId: 'chem_208_tga',
      vizTitle: 'Lò Nung Cân Phân Tích Nhiệt Trọng Lượng (TGA) Đa Nấc & Giải Mã Ô Chữ Muối Vô Cơ',
      vizGuideHtml: 'Tăng dần nhiệt độ lò nung TGA từ 25 °C lên 900 °C trong dòng khí trơ Ar/N₂ để quan sát từng thềm khối lượng rắn ổn định ứng với tách nước H₂O, thoát khí CO và khử cacbonat thoát khí CO₂.',
      answerUnit: 'g/mol',
      answerTolerance: { value: 146, relTol: 0.005, absTol: 0.2 },
      answerPlaceholder: 'Nhập khối lượng mol phân tử của CaC₂O₄·xH₂O (g/mol)...',
      acceptedAnswers: ['146', '146.0'],
      statementHtml: `
        <p>Đun nóng từ từ <code>14.60 g</code> tinh thể canxi oxalat ngậm nước tinh khiết <code>CaC₂O₄·xH₂O</code> trên cân phân tích nhiệt trọng lượng (<code>TGA — Thermogravimetric Analysis</code>) trong khí quyển trơ thấy xuất hiện <code>3</code> nấc giảm khối lượng rõ rệt kèm các thềm nằm ngang bền vững:</p>
        <ul>
          <li><b>Nấc 1 (<code>100–220 °C</code>):</b> Tách hoàn toàn nước kết tinh (<code>H₂O↑</code>), khối lượng chất rắn trên đĩa cân còn lại <code>12.80 g</code>.</li>
          <li><b>Nấc 2 (<code>420–500 °C</code>):</b> Muối khan phân hủy thoát khí cacbon monoxit (<code>CO↑</code>), khối lượng chất rắn còn lại <code>10.00 g</code>.</li>
          <li><b>Nấc 3 (<code>700–850 °C</code>):</b> Chất rắn tiếp tục phân hủy thoát khí cacbon đioxit (<code>CO₂↑</code>), để lại đúng <code>5.60 g</code> canxi oxit <code>CaO</code> nguyên chất.</li>
        </ul>
        <p>Cho nguyên tử khối: <code>Ca = 40.0, C = 12.0, O = 16.0, H = 1.0</code>.</p>
        <p>Tính khối lượng mol phân tử (theo đơn vị <code>g/mol</code>) của tinh thể <code>CaC₂O₄·xH₂O</code> ban đầu.</p>
      `,
      hints: [
        'Mỗi bậc giảm khối lượng <code>Δm = m<sub>trước</sub> − m<sub>sau</sub></code> trên đường cong <code>TGA</code> chính là khối lượng của chất khí/hơi đã bay ra khỏi chén cân ở nấc nhiệt độ đó!',
        'Từ chất rắn cuối cùng là <code>5.60 g CaO</code> (<code>M = 56.0 g/mol</code>), bạn tìm được ngay số mol <code>n(CaO) = 0.100 mol</code>; kiểm tra <code>Δm₁ = 14.60 − 12.80 = 1.80 g H₂O</code> để xác định số phân tử nước kết tinh <code>x</code>!',
        'Hoặc áp dụng Bảo toàn Nguyên tố Canxi xuyên suốt cả 3 nấc: <code>n(CaC₂O₄·xH₂O) = n(CaO)</code>, lấy thẳng <code>14.60 g</code> chia cho số mol tinh thể!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Tinh thể canxi oxalat ngậm nước <code>CaC₂O₄·H₂O</code> (khoáng vật <i>whewellite</i> — cũng chính là thành phần chủ yếu của sỏi thận canxi và là <b>chất chuẩn hiệu chuẩn quốc tế số 1 cho mọi máy TGA trên thế giới</b>!) sở hữu một đường cong nhiệt phân 3 bậc thang hoàn mỹ như sách giáo khoa. Ở mỗi vùng nhiệt độ, một liên kết yếu nhất bị bẻ gãy tuần tự: đầu tiên ở <code>~200 °C</code> là liên kết phối trí ion – lưỡng cực nhả hơi <code>H₂O↑</code> tạo <code>CaC₂O₄</code> khan; tiếp theo ở <code>~460 °C</code> liên kết đơn <code>C–C</code> trong ion oxalat <code>⁻OOC–COO⁻</code> tự phân cắt bất đối xứng nhả khí <code>CO↑</code> để co lại thành muối cacbonat bền <code>CaCO₃</code>; cuối cùng ở <code>~800 °C</code> muối <code>CaCO₃</code> mới nung vôi nhả khí <code>CO₂↑</code> để lại <code>CaO</code>! Nắm vững sơ đồ 3 thềm này là chìa khóa mở toang hàng loạt đề thi <i>Chemická olympiáda (CH Séc)</i> và <i>Olimpiada Chemiczna (Ba Lan)</i>!</p>
        <ol>
          <li><b>Mở khóa 1 (Định lượng từng bậc hụt khối lượng Δm₁, Δm₂, Δm₃):</b> Tính độ hụt 3 nấc: <code>Δm₁ = 14.60 − 12.80 = 1.80 g H₂O</code> (<code>0.100 mol</code>), <code>Δm₂ = 12.80 − 10.00 = 2.80 g CO</code> (<code>0.100 mol</code>), <code>Δm₃ = 10.00 − 5.60 = 4.40 g CO₂</code> (<code>0.100 mol</code>) và cặn cuối <code>5.60 g CaO</code> (<code>0.100 mol</code>).</li>
          <li><b>Mở khóa 2 (Khóa chỉ số hidrat hóa x từ tỉ lệ mol nấc 1):</b> Vì <code>n(H₂O) = 0.100 mol</code> bằng đúng <code>n(CaC₂O₄) = 0.100 mol</code> nên <code>x = 0.100 ÷ 0.100 = 1</code>, xác lập công thức <code>CaC₂O₄·H₂O</code>.</li>
          <li><b>Mở khóa 3 (Cộng khối lượng mol phân tử &amp; Đối chiếu bảo toàn Canxi):</b> Cộng <code>M(CaC₂O₄·H₂O) = 40.0 + 2×12.0 + 4×16.0 + 18.0 = 128.0 + 18.0 = 146.0 g/mol</code> (khớp <code>14.60 ÷ 0.100 = 146.0 g/mol</code>!).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Giải mã tuần tự 3 nấc phương trình TGA ★',
          title: 'Xác lập toàn bộ chuỗi 3 phản ứng nhiệt phân nối tiếp, tìm chỉ số x và khối lượng mol phân tử',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện 4 thềm khối lượng TGA &amp; Tính khối lượng mol các cấu tử chuẩn):</b></p>
            <ul>
              <li>Khối lượng mẫu tinh thể ban đầu tại <code>25 °C</code>: <code>m₀ = m(CaC₂O₄·xH₂O) = 14.60 g</code> (nung trong khí quyển trơ để ngăn khí <code>CO</code> ở Nấc 2 bị oxi không khí đốt cháy trên mặt mẫu).</li>
              <li>Ba thềm khối lượng rắn đo được sau từng nấc: sau Nấc 1 (<code>100–220 °C</code>) còn <code>m₁ = 12.80 g</code>; sau Nấc 2 (<code>420–500 °C</code>) còn <code>m₂ = 10.00 g</code>; sau Nấc 3 (<code>700–850 °C</code>) còn <code>m₃ = m(CaO) = 5.60 g</code>.</li>
              <li>Khối lượng mol các phân tử liên quan từ nguyên tử khối (<code>Ca = 40.0, C = 12.0, O = 16.0, H = 1.0</code>): <code>M(H₂O) = 2 × 1.0 + 16.0 = 18.0 g/mol</code>, <code>M(CO) = 12.0 + 16.0 = 28.0 g/mol</code>, <code>M(CO₂) = 12.0 + 2 × 16.0 = 44.0 g/mol</code>, <code>M(CaO) = 40.0 + 16.0 = 56.0 g/mol</code>, <code>M(CaCO₃) = 40.0 + 12.0 + 3 × 16.0 = 100.0 g/mol</code> và <code>M(CaC₂O₄) = 40.0 + 2 × 12.0 + 4 × 16.0 = 128.0 g/mol</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Đường cong <code>TGA</code> đi qua 4 mốc khối lượng rắn định lượng: <code>14.60 g ⟶ 12.80 g ⟶ 10.00 g ⟶ 5.60 g (CaO)</code>.</p>

            <p><b>Bước 2 (Viết hệ 3 phương trình nhiệt phân nối tiếp &amp; Lập biểu thức độ hụt khối lượng):</b></p>
            <p>Trong khí quyển trơ, quá trình phân hủy nhiệt của <code>CaC₂O₄·xH₂O</code> diễn ra hoàn toàn theo đúng 3 phản ứng tỉ lượng nối tiếp:</p>
            <div class="math-block">(1) CaC₂O₄·xH₂O(r) <span class="chem-arrow"><span class="cond">100–220 °C</span><span class="arr">⟶</span></span> CaC₂O₄(r) + x H₂O↑ &nbsp;;&nbsp; (2) CaC₂O₄(r) <span class="chem-arrow"><span class="cond">420–500 °C</span><span class="arr">⟶</span></span> CaCO₃(r) + CO↑ &nbsp;;&nbsp; (3) CaCO₃(r) <span class="chem-arrow"><span class="cond">700–850 °C</span><span class="arr">⟶</span></span> CaO(r) + CO₂↑</div>
            <p>Theo Định luật Bảo toàn Khối lượng trên từng nấc, độ sụt khối lượng của mẫu rắn bằng đúng khối lượng khí/hơi thoát ra khỏi chén cân:</p>
            <div class="math-block">Δm₁ = m₀ − m₁ = m(H₂O) &nbsp;;&nbsp; Δm₂ = m₁ − m₂ = m(CO) &nbsp;;&nbsp; Δm₃ = m₂ − m₃ = m(CO₂) &nbsp;⟹&nbsp; x = <span class="m-frac"><span class="num">n(H₂O)</span><span class="den">n(CaC₂O₄)</span></span></div>
            <ul>
              <li>Tỉ lệ mol các chất rắn trung gian luôn bảo toàn <code>1 : 1</code> theo nguyên tố Canxi: <code>n(CaC₂O₄·xH₂O) = n(CaC₂O₄) = n(CaCO₃) = n(CaO)</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Ba chất rắn ứng với ba thềm lần lượt là <code>CaC₂O₄ (12.80 g)</code>, <code>CaCO₃ (10.00 g)</code> và <code>CaO (5.60 g)</code>.</p>

            <p><b>Bước 3 (Biến đổi số học tuần tự từng nấc không nhảy bước &amp; Tính M phân tử):</b></p>
            <p>Tính số mol <code>CaO</code> ở thềm cuối và kiểm tra số mol khí thoát ra ở Nấc 2, Nấc 3:</p>
            <div class="math-block">n(CaO) = <span class="m-frac"><span class="num">5.60 g</span><span class="den">56.0 g/mol</span></span> = 0.100 mol &nbsp;;&nbsp; n(CO) = <span class="m-frac"><span class="num">12.80 − 10.00</span><span class="den">28.0</span></span> = 0.100 mol &nbsp;;&nbsp; n(CO₂) = <span class="m-frac"><span class="num">10.00 − 5.60</span><span class="den">44.0</span></span> = 0.100 mol</div>
            <p>Tính khối lượng và số mol hơi nước kết tinh tách ra ở Nấc 1 để xác định chỉ số <code>x</code> và khối lượng mol phân tử <code>M(CaC₂O₄·xH₂O)</code>:</p>
            <div class="math-block">n(H₂O) = <span class="m-frac"><span class="num">14.60 − 12.80</span><span class="den">18.0</span></span> = <span class="m-frac"><span class="num">1.80 g</span><span class="den">18.0 g/mol</span></span> = 0.100 mol &nbsp;⟹&nbsp; x = <span class="m-frac"><span class="num">0.100</span><span class="den">0.100</span></span> = 1 &nbsp;⟹&nbsp; M(CaC₂O₄·H₂O) = 128.0 + 1 × 18.0 = 146.0 g/mol</div>
            <p>✅ <b>Chốt Bước 3:</b> Tinh thể ban đầu là canxi oxalat monohidrat <code>CaC₂O₄·H₂O</code> có khối lượng mol phân tử bằng <code>146.0 g/mol</code>.</p>

            <p><b>Bước 4 (Thử lại phần trăm giảm khối lượng chuẩn quốc tế IUPAC &amp; Kết luận):</b></p>
            <p>Đối chiếu phần trăm khối lượng rắn còn lại tại từng thềm so với mẫu gốc <code>14.60 g</code>:</p>
            <ul>
              <li>Thềm 1 (<code>CaC₂O₄</code>): <code>(12.80 ÷ 14.60) × 100% = (128.0 ÷ 146.0) × 100% ≈ 87.67%</code> (mất <code>12.33% H₂O</code>).</li>
              <li>Thềm 2 (<code>CaCO₃</code>): <code>(10.00 ÷ 14.60) × 100% = (100.0 ÷ 146.0) × 100% ≈ 68.49%</code> (mất thêm <code>19.18% CO</code>).</li>
              <li>Thềm 3 (<code>CaO</code>): <code>(5.60 ÷ 14.60) × 100% = (56.0 ÷ 146.0) × 100% ≈ 38.36%</code> (mất thêm <code>30.14% CO₂</code>; tổng cộng <code>5.60 + 1.80 + 2.80 + 4.40 = 14.60 g</code> khớp <code>100%</code>!).</li>
            </ul>
            <p>Vậy khối lượng mol phân tử của tinh thể <code>CaC₂O₄·xH₂O</code> ban đầu là <code>146.0 g/mol</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn nguyên tố Canxi xuyên thấu 3 nấc',
          title: 'Bắc cầu trực tiếp từ tinh thể đầu (14.60 g) tới cặn cuối CaO (5.60 g) trên một dòng',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập bất biến Bảo toàn Nguyên tố Canxi từ đầu đến cuối giản đồ TGA):</b></p>
            <p>Quan sát công thức tổng quát <code>CaC₂O₄·xH₂O</code> và sản phẩm rắn cuối cùng <code>CaO</code>: xuyên suốt cả 3 nấc nhiệt phân từ <code>25 °C</code> lên <code>850 °C</code>, chỉ có các nguyên tố nhẹ <code>H, C, O</code> bay hơi dưới dạng <code>H₂O, CO, CO₂</code>, còn toàn bộ nguyên tố kim loại kiềm thổ <code>Ca</code> nằm lại <code>100%</code> ở pha rắn! Vì cả <code>CaC₂O₄·xH₂O</code> lẫn <code>CaO</code> đều chứa đúng <code>1</code> nguyên tử <code>Ca</code> trong một đơn vị công thức nên số mol hai chất bằng nhau tuyệt đối.</p>

            <p><b>Bước 2 (Tính thẳng khối lượng mol phân tử M không cần đi qua hai thềm trung gian):</b></p>
            <p>Chia khối lượng <code>CaO</code> cuối cùng cho <code>M(CaO) = 56.0 g/mol</code> để lấy số mol tinh thể, rồi lấy khối lượng mẫu đầu <code>14.60 g</code> chia thẳng cho số mol đó:</p>
            <div class="math-block">n(CaC₂O₄·xH₂O) = n(CaO) = <span class="m-frac"><span class="num">5.60 g</span><span class="den">56.0 g/mol</span></span> = 0.100 mol &nbsp;⟹&nbsp; M(CaC₂O₄·xH₂O) = <span class="m-frac"><span class="num">14.60 g</span><span class="den">0.100 mol</span></span> = 146.0 g/mol</div>
            <p>(Kiểm tra tính nguyên dương của chỉ số nước: <code>x = (146.0 − 128.0) ÷ 18.0 = 18.0 ÷ 18.0 = 1 ∈ ℕ*</code>, hoàn toàn hợp lệ!).</p>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
            <p>Cách 2 rút ngắn thời gian tính toán xuống chỉ còn 10 giây khi đề bài đã cho biết danh tính cặn cuối <code>CaO</code>! Tuy nhiên, việc nắm vững cấu trúc 3 nấc ở Cách 1 vẫn cực kỳ quan trọng cho các đề <i>Chemická olympiáda</i> nâng cao khi đề <b>giấu toàn bộ tên muối ban đầu</b> (chỉ gọi là <i>"muối canxi của một axit hữu cơ X có 3 nấc giảm khối lượng <code>12.33%</code>, <code>19.18%</code>, <code>30.14%</code>"</i> — khi đó tỷ lệ hụt <code>18 : 28 : 44</code> ở Cách 1 giúp nhận diện ngay lập tức gốc oxalat <code>C₂O₄²⁻</code>!).</p>
          `
        }
      ],
      finalAnswerHtml: 'Tinh thể ban đầu là <code>CaC₂O₄·H₂O</code> (<code>x = 1</code>) có khối lượng mol phân tử bằng <code>146.0 g/mol</code>.',
      answerCalcHtml: '<code>n(CaO) = 5.60 ÷ 56.0 = 0.100 mol = n(CaC₂O₄·xH₂O) ⟹ M(CaC₂O₄·xH₂O) = 14.60 ÷ 0.100 = 146.0 g/mol (với x = (14.60 − 12.80) ÷ (18.0 × 0.100) = 1)</code>.',
      answerVerifyHtml: 'Kiểm chứng toàn bộ 3 bậc hụt TGA với <code>0.100 mol CaC₂O₄·H₂O (14.60 g)</code>: tách <code>0.100 mol H₂O (−1.80 g)</code> còn <code>12.80 g CaC₂O₄</code>; tách <code>0.100 mol CO (−2.80 g)</code> còn <code>10.00 g CaCO₃</code>; tách <code>0.100 mol CO₂ (−4.40 g)</code> còn <code>5.60 g CaO</code>.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm Phân tích Nhiệt trọng lượng (TGA) thường gặp</div><ul><li><b>Bẫy 1 (Trả lời nhầm khối lượng mol của muối khan CaC₂O₄ = 128.0 g/mol hoặc chỉ số x = 1):</b> Đọc lướt câu hỏi nên điền <code>1</code> (chỉ số nước <code>x</code>) hoặc điền <code>128</code> (phân tử khối của <code>CaC₂O₄</code> đã mất nước ở Nấc 1) thay vì khối lượng mol của cả tinh thể hidrat ban đầu <code>CaC₂O₄·H₂O</code> (<code>146.0 g/mol</code>)!</li><li><b>Bẫy 2 (Viết sai công thức hóa trị của ion Oxalat thành CO₃²⁻ hoặc C₂O₃²⁻):</b> Quên mất axit oxalic là <code>HOOC–COOH (H₂C₂O₄)</code> nên anion oxalat phải là <code>C₂O₄²⁻</code> (<code>M = 88.0 g/mol</code>).</li><li><b>Bẫy 3 (Nhầm lẫn Nấc 2 thoát CO₂ trước rồi Nấc 3 mới thoát CO):</b> Về mặt nhiệt động học tinh thể, muối <code>CaCO₃</code> cực bền tới <code>~750 °C</code>, nên ở <code>420–500 °C</code> <code>CaC₂O₄</code> bắt buộc nhả <code>CO↑</code> (<code>M = 28</code>) để tạo mạng tinh thể <code>CaCO₃</code> bền trước, rồi ở <code>700–850 °C</code> mới nhả <code>CO₂↑</code> (<code>M = 44</code>)!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu thực hiện phép đo <code>TGA</code> của <code>CaC₂O₄·H₂O</code> trong dòng <b>không khí giàu <code>O₂</code></b> thay vì khí trơ <code>Ar / N₂</code>, khối lượng ở cả 3 thềm rắn vẫn giữ nguyên không đổi (<code>12.80 g → 10.00 g → 5.60 g</code>), nhưng đường vi sai nhiệt lượng <code>DSC / DTA</code> ở Nấc 2 sẽ đảo chiều từ <b>thu nhiệt</b> sang <b>tỏa nhiệt mạnh</b> vì khí <code>CO</code> vừa thoát ra bị <code>O₂</code> đốt cháy ngay trên bề mặt chén nung (<code>2CO + O₂ ⟶ 2CO₂</code>)!</p>',
      exam2: {
        title: 'Nấc Tách Nước Đẳng Nhiệt 115 °C Của Phèn Xanh CuSO₄·5H₂O & Cầu Liên Kết Hiđro',
        exam: 'Đề Tuyển Sinh Chuyên Hóa KHTN & Olympic Mendeleev Junior (Trường Phái Vô Cơ Nga)',
        twistSummary: 'Giải mã công thức muối hidrat trung gian CuSO₄·yH₂O tại thềm đẳng nhiệt 115 °C — minh chứng thực nghiệm cho cấu trúc phối trí bất đối xứng [Cu(H₂O)₄]SO₄·H₂O.',
        answerUnit: '',
        answerTolerance: { value: 1, relTol: 0.001, absTol: 0.01 },
        answerPlaceholder: 'Nhập giá trị nguyên của y trong CuSO₄·yH₂O...',
        acceptedAnswers: ['1'],
        statementHtml: `
          <p>Trên giản đồ phân tích nhiệt trọng lượng (<code>TGA</code>) của <code>25.00 g</code> tinh thể phèn xanh tinh khiết <code>CuSO₄·5H₂O</code> (<code>M = 250.0 g/mol</code>), khi nâng nhiệt độ và giữ đẳng nhiệt ở <code>115 °C</code>, các phân tử nước phối trí kém bền hơn bay hơi trước làm khối lượng chất rắn giảm dần rồi dừng ổn định tại một thềm nằm ngang nặng đúng <code>17.80 g</code>, ứng với muối hidrat trung gian có công thức <code>CuSO₄·yH₂O</code> (phần nước bền còn lại gắn chặt bằng liên kết cầu hiđro kép với anion <code>SO₄²⁻</code> chỉ tách ra khi nung trên <code>220 °C</code>). Biết <code>M(H₂O) = 18.0 g/mol</code>.</p>
          <p>Xác định giá trị nguyên của <code>y</code> trong công thức muối hidrat trung gian <code>CuSO₄·yH₂O</code>.</p>
        `,
        hints: [
          'Từ <code>25.00 g CuSO₄·5H₂O</code> (<code>M = 250.0 g/mol</code>), tính ngay số mol tinh thể ban đầu là <code>n₀ = 25.00 ÷ 250.0 = 0.100 mol</code>.',
          'Độ giảm khối lượng khi sấy đến thềm <code>115 °C</code> là khối lượng hơi nước <b>đã bay đi</b>: <code>Δm = 25.00 − 17.80 = 7.20 g</code> ⇒ Đổi ra số mol nước đã tách!',
          'Cẩn thận cực độ ở bước kết luận: số phân tử nước đã tách trên mỗi phân tử muối là <code>(5 − y)</code>, còn đề hỏi số phân tử nước <b>còn giữ lại</b> là <code>y</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao <code>5</code> phân tử nước trong công thức phèn xanh <code>CuSO₄·5H₂O</code> không bay hơi cùng một lúc ở <code>100 °C</code> như nước tự do, mà lại tách thành nhiều bậc rõ rệt (<code>5H₂O <span class="chem-arrow"><span class="cond">~90 °C</span><span class="arr">⟶</span></span> 3H₂O <span class="chem-arrow"><span class="cond">115 °C</span><span class="arr">⟶</span></span> 1H₂O <span class="chem-arrow"><span class="cond">&gt;220 °C</span><span class="arr">⟶</span></span> khan</code>)? Nhiễu xạ tia X tinh thể tiết lộ một bí mật tuyệt đẹp của Hóa học phối trí: công thức cấu trúc thực sự của phèn xanh là <b><code>[Cu(H₂O)₄]SO₄·H₂O</code></b>! Trong đó <code>4</code> phân tử <code>H₂O</code> chỉ liên kết phối trí phẳng vuông quanh cation <code>Cu²⁺</code> nên tách hết khi giữ ở <code>115 °C</code>, còn <b>phân tử <code>H₂O</code> thứ năm</b> bị "khóa chặt hai đầu" — nguyên tử O của nó hướng về trục của <code>Cu²⁺</code> trong khi cả hai nguyên tử H của nó tạo <b>hai liên kết cầu hiđro bền vững</b> với hai nhóm <code>SO₄²⁻</code> lân cận, đòi hỏi nhiệt độ trên <code>220–250 °C</code> mới bứt ra được!</p>
          <ol>
            <li><b>Mở khóa 1 (Tính số mol tinh thể đầu và độ hụt khối lượng hơi nước bay đi):</b> Chia <code>25.00 ÷ 250.0 = 0.100 mol CuSO₄·5H₂O</code>; độ hụt khối lượng ở <code>115 °C</code> là <code>Δm = 25.00 − 17.80 = 7.20 g H₂O</code>, tương ứng <code>7.20 ÷ 18.0 = 0.400 mol H₂O</code> đã thoát ra.</li>
            <li><b>Mở khóa 2 (Phân biệt số nước bị mất 5 − y với số nước còn lại y):</b> Mỗi <code>0.100 mol</code> tinh thể mất đi <code>0.400 mol H₂O</code>, tức mất <code>4</code> phân tử nước: <code>5 − y = 4 ⟹ y = 1</code>.</li>
            <li><b>Mở khóa 3 (Kiểm chứng chéo qua phân tử khối muối trung gian):</b> Kiểm tra <code>M(CuSO₄·1H₂O) = (250.0 − 5×18.0) + 1×18.0 = 160.0 + 18.0 = 178.0 g/mol</code>, nhân với <code>0.100 mol</code> ra đúng <code>17.80 g</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện thềm đẳng nhiệt 115 °C &amp; Quy đổi số mol tinh thể ban đầu):</b></p>
          <ul>
            <li>Khối lượng mẫu tinh thể đồng(II) sunfat pentahidrat ban đầu: <code>m₀ = 25.00 g</code>; từ nguyên tử khối (<code>Cu = 64.0, S = 32.0, O = 16.0, H = 1.0</code>) ta có <code>M(H₂O) = 2 × 1.0 + 16.0 = 18.0 g/mol</code>, <code>M(CuSO₄) = 64.0 + 32.0 + 4 × 16.0 = 160.0 g/mol</code> và <code>M(CuSO₄·5H₂O) = 64.0 + 32.0 + 4 × 16.0 + 5 × 18.0 = 160.0 + 90.0 = 250.0 g/mol</code>.</li>
            <li>Tính số mol tinh thể <code>CuSO₄·5H₂O</code> ban đầu: <code>n₀ = 25.00 g ÷ 250.0 g/mol = 0.100 mol</code>.</li>
            <li>Tại thềm đẳng nhiệt <code>115 °C</code>, muối chưa hề bị phân hủy gốc sunfat (<code>CuSO₄</code> chỉ phân hủy thành <code>CuO + SO₃</code> ở trên <code>650 °C</code>), chỉ tách một phần nước kết tinh để dừng ở chất rắn trung gian <code>CuSO₄·yH₂O</code> nặng <code>m₁ = 17.80 g</code> (với <code>0 ≤ y &lt; 5</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Mẫu gồm <code>n₀ = 0.100 mol CuSO₄·5H₂O</code> (<code>25.00 g</code>) chuyển hoàn toàn thành <code>0.100 mol CuSO₄·yH₂O</code> (<code>17.80 g</code>) ở <code>115 °C</code>.</p>

          <p><b>Bước 2 (Thiết lập phương trình tách nước từng phần &amp; Hệ thức tỉ lượng (5 − y)):</b></p>
          <p>Phương trình hóa học của giai đoạn tách nước một phần tại thềm đẳng nhiệt <code>115 °C</code>:</p>
          <div class="math-block">CuSO₄·5H₂O (r, xanh lam) <span class="chem-arrow"><span class="cond">115 °C</span><span class="arr">⟶</span></span> CuSO₄·yH₂O (r, xanh nhạt) + (5 − y) H₂O↑ (hơi)</div>
          <p>Áp dụng Định luật Bảo toàn Khối lượng, độ giảm khối lượng rắn <code>Δm = m₀ − m₁</code> chính bằng khối lượng của <code>(5 − y) n₀</code> mol hơi nước đã bay đi:</p>
          <div class="math-block">m(H₂O<sub>bay hơi</sub>) = m₀ − m₁ &nbsp;⟹&nbsp; 5 − y = <span class="m-frac"><span class="num">n(H₂O<sub>bay hơi</sub>)</span><span class="den">n₀</span></span> = <span class="m-frac"><span class="num">(m₀ − m₁) ÷ 18.0</span><span class="den">n₀</span></span></div>
          <ul>
            <li><code>5 − y</code>: số phân tử nước phối trí đã tách khỏi <code>1</code> đơn vị công thức tinh thể ở <code>115 °C</code>.</li>
            <li><code>y = 5 − (5 − y)</code>: số phân tử nước bền nhiệt còn lưu giữ lại trong muối rắn trung gian <code>CuSO₄·yH₂O</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Chỉ số nước còn lại được xác định tường minh qua <code>y = 5 − [n(H₂O<sub>bay hơi</sub>) ÷ n₀]</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Giải tìm giá trị nguyên y):</b></p>
          <p>Tính khối lượng và số mol hơi nước đã tách ra khỏi tinh thể ở <code>115 °C</code>:</p>
          <div class="math-block">m(H₂O<sub>bay hơi</sub>) = 25.00 g − 17.80 g = 7.20 g &nbsp;⟹&nbsp; n(H₂O<sub>bay hơi</sub>) = <span class="m-frac"><span class="num">7.20 g</span><span class="den">18.0 g/mol</span></span> = 0.400 mol</div>
          <p>Thay <code>n(H₂O<sub>bay hơi</sub>) = 0.400 mol</code> và <code>n₀ = 0.100 mol</code> vào hệ thức để tìm <code>5 − y</code> rồi suy ra <code>y</code>:</p>
          <div class="math-block">5 − y = <span class="m-frac"><span class="num">0.400 mol</span><span class="den">0.100 mol</span></span> = 4 &nbsp;⟺&nbsp; y = 5 − 4 = 1</div>
          <p>✅ <b>Chốt Bước 3:</b> Muối hidrat trung gian bền ở <code>115 °C</code> là đồng(II) sunfat monohidrat <code>CuSO₄·H₂O</code> ứng với <code>y = 1</code>.</p>

          <p><b>Bước 4 (Thử lại tổng khối lượng tách nước đến khan hoàn toàn ở 250 °C &amp; Kết luận):</b></p>
          <p>Kiểm chứng bức tranh toàn cảnh cả hai nấc tách nước của <code>0.100 mol CuSO₄·5H₂O</code>:</p>
          <ul>
            <li>Ở <code>115 °C</code>: mất <code>4</code> phân tử nước (<code>0.400 × 18.0 = 7.20 g</code>) còn <code>0.100 mol CuSO₄·H₂O</code> nặng <code>0.100 × (160.0 + 18.0) = 17.80 g</code> (khớp tuyệt đối dữ kiện đề bài!).</li>
            <li>Khi tiếp tục nung trên <code>220–250 °C</code>: mất nốt <code>y = 1</code> phân tử nước cầu hiđro cuối cùng (<code>0.100 × 18.0 = 1.80 g</code>) để thu được <code>0.100 × 160.0 = 16.00 g</code> bột <code>CuSO₄</code> khan màu trắng!</li>
          </ul>
          <p>Vậy giá trị nguyên của <code>y</code> là <code>1</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Bảo toàn số mol gốc CuSO₄ tìm thẳng phân tử khối muối rắn trung gian):</b></p>
          <p>Theo Định luật Bảo toàn Nguyên tố Đồng (<code>Cu</code>), toàn bộ <code>n₀ = 25.00 ÷ 250.0 = 0.100 mol</code> gốc <code>CuSO₄</code> ban đầu nằm nguyên vẹn trong <code>17.80 g</code> chất rắn trung gian <code>CuSO₄·yH₂O</code> tại thềm <code>115 °C</code> (vì không có hợp chất nào của đồng hay lưu huỳnh bay hơi ở <code>115 °C</code>). Do đó số mol của <code>CuSO₄·yH₂O</code> bằng đúng <code>0.100 mol</code>.</p>

          <p><b>Bước 2 (Trừ khối lượng mol muối khan CuSO₄ = 160.0 g/mol để ra thẳng y không sợ nhầm 5 − y):</b></p>
          <p>Tính trực tiếp khối lượng mol của chất rắn tại thềm <code>17.80 g</code> rồi giải phương trình bậc nhất theo <code>y</code>:</p>
          <div class="math-block">M(CuSO₄·yH₂O) = <span class="m-frac"><span class="num">17.80 g</span><span class="den">0.100 mol</span></span> = 178.0 g/mol &nbsp;⟹&nbsp; 160.0 + 18.0 y = 178.0 &nbsp;⟺&nbsp; y = <span class="m-frac"><span class="num">178.0 − 160.0</span><span class="den">18.0</span></span> = 1</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Tại sao Cách 2 lại được các giáo sư luyện đội tuyển Chuyên KHTN khuyên dùng nhất? Bởi vì ở Cách 1, dưới áp lực phòng thi có tới <code>30–40%</code> học sinh tính ra <code>n(H₂O bay hơi) ÷ n₀ = 4</code> rồi... vui tay điền luôn số <code>4</code> vào ô đáp số mà quên lấy <code>5 − 4 = 1</code>! Trong khi đó phương trình <code>160.0 + 18.0 y = 178.0</code> của Cách 2 đặt ẩn trực tiếp là <code>y</code> (số nước còn lại trong rắn), triệt tiêu <code>100%</code> nguy cơ nhầm giữa lượng nước bay đi và lượng nước còn lại!</p>
        `,
        finalAnswerHtml: 'Giá trị nguyên cần tìm là <code>y = 1</code> (ứng với muối hidrat trung gian <code>CuSO₄·H₂O</code>).',
        answerCalcHtml: '<code>n₀ = 25.00 ÷ 250.0 = 0.100 mol; M(CuSO₄·yH₂O) = 17.80 ÷ 0.100 = 178.0 g/mol ⟹ 160.0 + 18.0 y = 178.0 ⟹ y = 18.0 ÷ 18.0 = 1</code>.',
        answerVerifyHtml: 'Kiểm chứng cấu trúc phối trí <code>[Cu(H₂O)₄]SO₄·H₂O</code>: ở <code>115 °C</code> tách <code>4</code> phân tử nước nội cầu (<code>0.400 × 18.0 = 7.20 g</code>), khối lượng rắn còn lại là <code>25.00 − 7.20 = 17.80 g</code> ứng với <code>0.100 mol CuSO₄·H₂O</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy chết người trong bài toán Tách Nước Từng Bậc Phèn Xanh</div><ul><li><b>Bẫy 1 (Điền nhầm số phân tử nước ĐÃ MẤT là 4 thay vì số phân tử nước CÒN LẠI y = 1):</b> Tính rất đúng <code>7.20 ÷ 18.0 = 0.400 mol = 4 × 0.100 mol</code>, nhưng quên rằng <code>4</code> là số nước bay hơi <code>(5 − y)</code> nên điền đáp số sai <code>4</code>! Hãy luôn kiểm tra ngược: nếu <code>y = 4</code> thì <code>0.100 mol CuSO₄·4H₂O</code> phải nặng tới <code>23.20 g</code> chứ không phải <code>17.80 g</code>!</li><li><b>Bẫy 2 (Tính sai phân tử khối muối khan CuSO₄):</b> Quên nguyên tử khối của Đồng là <code>Cu = 64.0</code> (nhẩm nhầm thành <code>60</code> hoặc <code>65</code>), dẫn tới <code>M(CuSO₄)</code> lệch khỏi <code>160.0 g/mol</code>. Mẹo kiểm tra: đề đã cho sẵn <code>M(CuSO₄·5H₂O) = 250.0 g/mol</code>, chỉ cần lấy <code>250.0 − 5 × 18.0 = 160.0 g/mol</code> là chính xác tuyệt đối không cần tra bảng tuần hoàn!</li></ul>'
      },
      exam3: {
        title: 'Ô Chữ Hai Muối Amoni Tự Oxi Hóa – Khử Nội Phân Tử & Thí Nghiệm Núi Lửa (NH₄)₂Cr₂O₇',
        exam: 'Cambridge Chemistry Race (Pardubice – Cambridge) & Chemická olympiáda (CH Séc)',
        twistSummary: 'Giải mã cặp muối amoni nhiệt phân tự oxi hóa – khử ở 260 °C: NH₄NO₃ hóa khí 100% còn muối da cam (NH₄)₂Cr₂O₇ phun trào thành tro lục thẫm Cr₂O₃.',
        answerUnit: 'g',
        answerTolerance: { value: 7.60, relTol: 0.005, absTol: 0.04 },
        answerPlaceholder: 'Nhập khối lượng chất rắn Cr₂O₃ thu được (g)...',
        acceptedAnswers: ['7.6', '7.60'],
        statementHtml: `
          <p>Trong một câu đố tốc độ của giải đấu <i>Cambridge Chemistry Race</i>, hai muối vô cơ tinh khiết <code>A</code> (tinh thể màu trắng) và <code>B</code> (tinh thể màu da cam rực rỡ) đều chứa các nguyên tố nitơ, hiđro, oxi (và có thêm nguyên tố crom trong muối <code>B</code>). Khi nung nóng ở <code>260 °C</code>:</p>
          <ul>
            <li>Muối <code>A</code> (<code>NH₄NO₃</code>) phân hủy bay hơi hoàn toàn thành khí đinitơ monoxit <code>N₂O</code> và hơi nước <code>H₂O</code>, không để lại bất kỳ cặn rắn nào trên đĩa cân.</li>
            <li>Muối da cam <code>B</code> là amoni đicromat <code>(NH₄)₂Cr₂O₇</code> (<code>M = 252.0 g/mol</code>) tự phân hủy tỏa nhiệt mạnh ("núi lửa hóa học") tạo thành khí nitơ <code>N₂</code>, hơi nước <code>H₂O</code> và chất rắn xốp màu lục thẫm là crom(III) oxit <code>Cr₂O₃</code> (<code>M = 152.0 g/mol</code>).</li>
          </ul>
          <p>Tính khối lượng chất rắn <code>Cr₂O₃</code> thu được khi nhiệt phân hoàn toàn <code>12.60 g</code> muối <code>B</code> (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Viết và cân bằng phương trình oxi hóa – khử nội phân tử của muối <code>B</code>: hai ion <code>NH₄⁺</code> (<code>N⁻³</code>) nhường <code>6e</code> thành <code>1 N₂⁰</code>, vừa khít để hai nguyên tử <code>Cr⁺⁶</code> trong <code>Cr₂O₇²⁻</code> nhận <code>6e</code> về <code>1 Cr₂O₃</code>!',
          'Tính số mol muối <code>B</code> đem nhiệt phân: <code>n((NH₄)₂Cr₂O₇) = 12.60 ÷ 252.0 = 0.0500 mol</code>.',
          'Từ tỉ lệ phương trình (hoặc Bảo toàn Nguyên tố Crom: <code>2 Cr</code> trong <code>1</code> phân tử <code>B</code> chuyển trọn vào <code>1</code> phân tử <code>Cr₂O₃</code>), suy ra <code>n(Cr₂O₃) = n(B)</code> rồi nhân với <code>152.0 g/mol</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Cặp muối <code>A = NH₄NO₃</code> và <code>B = (NH₄)₂Cr₂O₇</code> là bộ đôi kinh điển nhất trong các bài "Ô chữ muối vô cơ Đông Âu" (<i>Pardubice – Cambridge – Mendeleev</i>) bởi vì trong cùng một mạng tinh thể của chúng chứa sẵn <b>cả nhiên liệu khử (cation <code>NH₄⁺</code> với <code>N⁻³</code>) lẫn chất oxi hóa mạnh (anion <code>NO₃⁻</code> với <code>N⁺⁵</code> hoặc <code>Cr₂O₇²⁻</code> với <code>Cr⁺⁶</code>)</b>! Khi châm nhiệt khơi mào ở <code>260 °C</code>, phản ứng oxi hóa – khử nội phân tử tự duy trì dữ dội mà không cần một phân tử oxi nào từ không khí: với <code>NH₄NO₃</code>, hai nguyên tử nitơ ở hai cực <code>−3</code> và <code>+5</code> hợp nhất về mức trung gian <code>+1</code> trong khí cười <code>N₂O↑</code> kèm <code>2H₂O↑</code> nên đĩa cân TGA tụt thẳng về <code>0.00 g</code>; còn với <code>(NH₄)₂Cr₂O₇</code>, <code>2N⁻³</code> bị đẩy lên đơn chất <code>N₂⁰↑</code> trong khi <code>2Cr⁺⁶</code> (da cam) hạ xuống <code>Cr₂O₃</code> (lục thẫm bền nhiệt), phun trào thành ngọn đồi tro xanh xốp nổi tiếng!</p>
          <ol>
            <li><b>Mở khóa 1 (Cân bằng phương trình núi lửa amoni đicromat bằng bảo toàn electron):</b> Xác lập <code>2N⁻³ ⟶ N₂⁰ + 6e</code> và <code>2Cr⁺⁶ + 6e ⟶ 2Cr⁺³</code> ⇒ Tỉ lệ tự cân bằng tuyệt đẹp <code>1 : 1 : 1 : 4</code>: <code>(NH₄)₂Cr₂O₇ ⟶ Cr₂O₃ + N₂↑ + 4H₂O↑</code>.</li>
            <li><b>Mở khóa 2 (Quy đổi khối lượng muối da cam B sang số mol):</b> Chia <code>12.60 g</code> cho <code>M((NH₄)₂Cr₂O₇) = 252.0 g/mol</code> thu được đúng <code>n(B) = 0.0500 mol</code>.</li>
            <li><b>Mở khóa 3 (Tính khối lượng cặn rắn lục thẫm Cr₂O₃ &amp; Kiểm tra khối lượng khí thoát ra):</b> Nhân <code>n(Cr₂O₃) = 0.0500 mol</code> với <code>152.0 g/mol</code> chốt <code>7.60 g</code> (phần khí + hơi bay đi đúng bằng <code>0.0500 × (28.0 + 72.0) = 5.00 g</code>!).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện hai muối amoni &amp; Quy đổi số mol muối da cam B):</b></p>
          <ul>
            <li>Muối trắng <code>A</code> là amoni nitrat <code>NH₄NO₃</code> (nhiệt phân: <code>NH₄NO₃(r) ${H.rxn('260 °C')} N₂O↑ + 2H₂O↑</code>, toàn bộ sản phẩm ở trạng thái khí và hơi nước quá nhiệt nên không để lại cặn rắn).</li>
            <li>Muối da cam <code>B</code> là amoni đicromat <code>(NH₄)₂Cr₂O₇</code> có khối lượng đem nhiệt phân hoàn toàn <code>m(B) = 12.60 g</code>; từ nguyên tử khối (<code>N = 14.0, H = 1.0, Cr = 52.0, O = 16.0</code>) có <code>M(B) = 2 × (14.0 + 4 × 1.0) + 2 × 52.0 + 7 × 16.0 = 36.0 + 104.0 + 112.0 = 252.0 g/mol</code>.</li>
            <li>Sản phẩm rắn duy nhất thu được ở <code>260 °C</code> là oxit crom(III) màu lục thẫm <code>Cr₂O₃</code> có khối lượng mol <code>M(Cr₂O₃) = 2 × 52.0 + 3 × 16.0 = 104.0 + 48.0 = 152.0 g/mol</code> (ở <code>260 °C &gt; 100 °C</code>, toàn bộ <code>H₂O</code> sinh ra đều thoát đi dưới dạng hơi nước cùng khí <code>N₂</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Nhiệt phân hoàn toàn <code>12.60 g (NH₄)₂Cr₂O₇</code> ở <code>260 °C</code> chỉ để lại một pha rắn duy nhất là <code>Cr₂O₃</code>.</p>

          <p><b>Bước 2 (Cân bằng phương trình oxi hóa – khử nội phân tử &amp; Lập hệ thức tỉ lượng):</b></p>
          <p>Xét sự trao đổi electron nội phân tử trong một đơn vị công thức <code>(NH₄)₂Cr₂O₇</code>: hai nguyên tử <code>N⁻³</code> nhường tổng cộng <code>2 × 3 = 6</code> electron tạo <code>1</code> phân tử <code>N₂⁰</code>; hai nguyên tử <code>Cr⁺⁶</code> nhận đúng <code>2 × 3 = 6</code> electron hạ xuống <code>2</code> ion <code>Cr⁺³</code> trong <code>1</code> phân tử <code>Cr₂O₃</code>; còn lại <code>8</code> nguyên tử <code>H</code> và <code>7 − 3 = 4</code> nguyên tử <code>O</code> kết hợp vừa khít thành <code>4</code> phân tử hơi nước:</p>
          <div class="math-block">(NH₄)₂Cr₂O₇ (r, da cam) <span class="chem-arrow"><span class="cond">260 °C</span><span class="arr">⟶</span></span> Cr₂O₃ (r, lục thẫm) + N₂↑ + 4 H₂O↑ (hơi)</div>
          <p>Theo phương trình hóa học đã cân bằng (hoặc theo Định luật Bảo toàn Nguyên tố Crom: cả <code>(NH₄)₂Cr₂O₇</code> và <code>Cr₂O₃</code> đều chứa đúng <code>2</code> nguyên tử <code>Cr</code>), ta có hệ thức số mol và khối lượng:</p>
          <div class="math-block">n(Cr₂O₃) = n((NH₄)₂Cr₂O₇) = <span class="m-frac"><span class="num">m(B)</span><span class="den">M(B)</span></span> &nbsp;⟹&nbsp; m(Cr₂O₃) = <span class="m-frac"><span class="num">m(B)</span><span class="den">252.0</span></span> × 152.0</div>
          <ul>
            <li>Tỉ lệ khối lượng bất biến giữa cặn oxit rắn và muối đicromat ban đầu là <code>152.0 ÷ 252.0 ≈ 60.317%</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Số mol chất rắn <code>Cr₂O₃</code> bằng đúng số mol muối <code>(NH₄)₂Cr₂O₇</code> đem nhiệt phân.</p>

          <p><b>Bước 3 (Biến đổi số học tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính số mol muối amoni đicromat <code>B</code> có trong <code>12.60 g</code> mẫu ban đầu:</p>
          <div class="math-block">n((NH₄)₂Cr₂O₇) = <span class="m-frac"><span class="num">12.60 g</span><span class="den">252.0 g/mol</span></span> = 0.0500 mol</div>
          <p>Suy ra số mol và khối lượng chất rắn lục thẫm <code>Cr₂O₃</code> thu được sau phản ứng:</p>
          <div class="math-block">n(Cr₂O₃) = 0.0500 mol &nbsp;⟹&nbsp; m(Cr₂O₃) = 0.0500 mol × 152.0 g/mol = 7.60 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng chất rắn <code>Cr₂O₃</code> thu được sau khi nhiệt phân hoàn toàn là <code>7.60 g</code>.</p>

          <p><b>Bước 4 (Thử lại bằng Định luật Bảo toàn Khối lượng toàn hệ rắn – khí &amp; Kết luận):</b></p>
          <p>Kiểm chứng tổng khối lượng các sản phẩm khí và hơi thoát ra từ <code>0.0500 mol (NH₄)₂Cr₂O₇</code>:</p>
          <ul>
            <li>Khối lượng khí nitơ <code>N₂</code> (<code>M(N₂) = 2 × 14.0 = 28.0 g/mol</code>): <code>m(N₂) = 0.0500 × 28.0 = 1.40 g</code>.</li>
            <li>Khối lượng hơi nước <code>H₂O</code> (<code>n = 4 × 0.0500 = 0.200 mol</code>, <code>M(H₂O) = 2 × 1.0 + 16.0 = 18.0 g/mol</code>): <code>m(H₂O) = 0.200 × 18.0 = 3.60 g</code>.</li>
            <li>Tổng khối lượng toàn bộ sản phẩm: <code>m(Cr₂O₃) + m(N₂) + m(H₂O) = 7.60 + 1.40 + 3.60 = 12.60 g = m(B)</code> (bảo toàn khối lượng chính xác tuyệt đối <code>100%</code>!).</li>
          </ul>
          <p>Vậy khối lượng chất rắn <code>Cr₂O₃</code> thu được là <code>7.60 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Nhận diện hằng số hụt khối lượng mol tròn trăm ΔM<sub>khí</sub> = 100.0 g/mol):</b></p>
          <p>Một vẻ đẹp số học cực kỳ thú vị của phản ứng "núi lửa amoni đicromat" rất hay được khai thác trong giải đấu tốc độ <i>Cambridge Chemistry Race</i> là hiệu khối lượng mol giữa muối đầu <code>(NH₄)₂Cr₂O₇</code> (<code>M = 252.0 g/mol</code>) và oxit rắn <code>Cr₂O₃</code> (<code>M = 152.0 g/mol</code>) bằng tròn trĩnh <b><code>100.0 g/mol</code></b> (chính bằng <code>1 mol N₂ (28.0 g) + 4 mol H₂O (72.0 g) = 100.0 g</code> pha hơi bay đi trên mỗi mol muối!).</p>

          <p><b>Bước 2 (Tính nhẩm độ hụt pha hơi Δm và trừ thẳng từ khối lượng ban đầu):</b></p>
          <p>Với số mol muối <code>n(B) = 12.60 ÷ 252.0 = 0.0500 mol</code> (tức <code>1/20 mol</code>), tổng khối lượng hỗn hợp khí <code>(N₂ + 4H₂O)</code> bay khỏi chén nung và khối lượng cặn rắn còn lại được nhẩm ngay không cần máy tính:</p>
          <div class="math-block">Δm<sub>bay hơi</sub> = 0.0500 mol × 100.0 g/mol = 5.00 g &nbsp;⟹&nbsp; m(Cr₂O₃) = 12.60 g − 5.00 g = 7.60 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Con số bất biến <code>ΔM = 100.0 g/mol</code> ở Cách 2 không chỉ giúp nhẩm <code>12.60 − 5.00 = 7.60 g</code> trong tích tắc, mà còn giải ngược siêu tốc bài toán hỗn hợp <code>A + B</code> trên cân TGA: nếu nung hỗn hợp <code>(NH₄NO₃ + (NH₄)₂Cr₂O₇)</code> thấy thu được <code>7.60 g</code> rắn <code>Cr₂O₃</code> thì phần khối lượng mà riêng muối <code>B</code> đóng góp vào độ hụt là <code>(7.60 ÷ 152.0) × 100.0 = 5.00 g</code>, phần độ hụt còn dư bao nhiêu chính là toàn bộ khối lượng của muối trắng <code>NH₄NO₃</code>!</p>
        `,
        finalAnswerHtml: 'Khối lượng chất rắn màu lục thẫm <code>Cr₂O₃</code> thu được là <code>7.60 g</code>.',
        answerCalcHtml: '<code>(NH₄)₂Cr₂O₇ ⟶ Cr₂O₃ + N₂↑ + 4H₂O↑; n(B) = 12.60 ÷ 252.0 = 0.0500 mol = n(Cr₂O₃) ⟹ m(Cr₂O₃) = 0.0500 × 152.0 = 7.60 g</code>.',
        answerVerifyHtml: 'Kiểm chứng Bảo toàn Khối lượng: <code>0.0500 mol (NH₄)₂Cr₂O₇ (12.60 g)</code> tạo <code>0.0500 mol Cr₂O₃ (7.60 g)</code> + <code>0.0500 mol N₂ (1.40 g)</code> + <code>0.200 mol H₂O hơi (3.60 g)</code>; tổng <code>7.60 + 1.40 + 3.60 = 12.60 g</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của phản ứng Nhiệt phân Muối Amoni Oxi hóa</div><ul><li><b>Bẫy 1 (Cộng nhầm cả khối lượng nước 3.60 g vào chất rắn sau nhiệt phân ở 260 °C):</b> Một số học sinh quen bài toán phản ứng trong dung dịch ở <code>25 °C</code> nên tưởng <code>H₂O</code> là chất lỏng nằm lại dưới đáy chén, cộng nhầm <code>7.60 + 3.60</code> ra đáp số sai <code>11.20 g</code>! Ở nhiệt độ lò nung <code>260 °C</code>, nước ở trạng thái hơi quá nhiệt và bay thoát <code>100%</code> khỏi chén hở!</li><li><b>Bẫy 2 (Viết sai công thức hóa trị của muối đicromat hoặc sản phẩm oxit crom):</b> Trong bài toán không cho sẵn phân tử khối, rất nhiều thí sinh quên điện tích <code>2−</code> của <code>Cr₂O₇²⁻</code> nên viết sai thành <code>NH₄Cr₂O₇</code>, hoặc viết sai sản phẩm nhiệt phân của <code>NH₄NO₃</code> thành <code>N₂</code> thay vì <code>N₂O</code> (chú ý: <code>NH₄NO₂ ⟶ N₂ + 2H₂O</code>, còn <code>NH₄NO₃ ⟶ N₂O + 2H₂O</code> ở <code>~250 °C</code>!).</li></ul>'
      },
      exam4: {
        title: 'Phân Tích Nhiệt Trọng Lượng Hai Thềm 550 °C – 900 °C Của Khoáng Vật Dolomit MgCO₃ – CaCO₃',
        exam: 'Chemická olympiáda Praha (CH Séc) & OBQJr — Olimpíada Brasileira de Química Júnior (Brazil)',
        twistSummary: 'Dùng độ hụt khối lượng CO₂ ở thềm 550 °C để định lượng riêng MgCO₃, từ đó suy ra lượng CaCO₃ phân hủy tiếp ở 900 °C và tổng khối lượng oxit MgO + CaO.',
        answerUnit: 'g',
        answerTolerance: { value: 9.60, relTol: 0.005, absTol: 0.04 },
        answerPlaceholder: 'Nhập khối lượng hỗn hợp oxit rắn cuối cùng MgO + CaO (g)...',
        acceptedAnswers: ['9.6', '9.60'],
        statementHtml: `
          <p>Nung <code>18.40 g</code> mẫu khoáng vật cacbonat tự nhiên gồm <code>MgCO₃</code> (<code>M = 84.0 g/mol</code>) và <code>CaCO₃</code> (<code>M = 100.0 g/mol</code>) không chứa tạp chất trơ trên máy phân tích nhiệt trọng lượng (<code>TGA</code>):</p>
          <ul>
            <li>Tại thềm nhiệt độ thứ nhất <code>550 °C</code> (nơi toàn bộ <code>MgCO₃</code> đã nhiệt phân hoàn toàn thành <code>MgO(r) + CO₂↑</code>, nhưng <code>CaCO₃</code> bền nhiệt hơn nên hoàn toàn chưa bị phân hủy), khối lượng mẫu rắn đo được trên đĩa cân là <code>14.00 g</code>.</li>
            <li>Tiếp tục nâng nhiệt độ lò lên thềm thứ hai <code>900 °C</code> cho tới khi toàn bộ <code>CaCO₃</code> cũng phân hủy hoàn toàn thành <code>CaO(r) + CO₂↑</code> và khối lượng chất rắn đạt giá trị không đổi.</li>
          </ul>
          <p>Biết <code>M(CO₂) = 44.0 g/mol</code>, <code>M(MgO) = 40.0 g/mol</code>, <code>M(CaO) = 56.0 g/mol</code>.</p>
          <p>Tính khối lượng hỗn hợp oxit rắn cuối cùng (<code>MgO + CaO</code>) thu được ở <code>900 °C</code> (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Từ <code>25 °C</code> lên <code>550 °C</code>, độ giảm khối lượng rắn <code>Δm₁ = 18.40 − 14.00 = 4.40 g</code> chính là khối lượng khí <code>CO₂</code> thoát ra <b>chỉ từ riêng <code>MgCO₃</code></b>!',
          'Chia <code>4.40 g</code> cho <code>44.0 g/mol</code> tìm được <code>n(CO₂, nấc 1) = 0.100 mol = n(MgCO₃) = n(MgO)</code> ⇒ Tính <code>m(MgCO₃) = 8.40 g</code>, rồi lấy <code>18.40 − 8.40</code> để tìm khối lượng và số mol <code>CaCO₃</code>!',
          'Cảnh giác bẫy lớn nhất: chất rắn <code>14.00 g</code> ở <code>550 °C</code> là hỗn hợp <code>(MgO + CaCO₃)</code> chứ KHÔNG phải chỉ có <code>CaCO₃</code>! Cuối cùng ở <code>900 °C</code> chất rắn gồm cả <code>MgO</code> lẫn <code>CaO</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Tại sao khi nung khoáng vật <b>Dolomit</b> (<code>CaCO₃·MgCO₃</code>) trên máy <code>TGA</code>, hai muối cacbonat cùng nhóm <code>IIA</code> lại không phân hủy cùng lúc mà tách thành hai bậc nhiệt độ cách xa nhau tới hơn <code>300 °C</code> (<code>MgCO₃</code> phân hủy ở <code>~400–550 °C</code>, còn <code>CaCO₃</code> đợi tới <code>~750–900 °C</code>)? Nguyên nhân nằm ở <b>tác dụng phân cực ion (Quy tắc Fajans)</b>: cation <code>Mg²⁺</code> có bán kính nhỏ hơn hẳn <code>Ca²⁺</code> (<code>0.72 Å</code> so với <code>1.00 Å</code>) nên mật độ điện tích dương của <code>Mg²⁺</code> cực mạnh, hút kéo đám mây electron của một nguyên tử oxi trong gốc <code>CO₃²⁻</code> làm đứt gãy liên kết <code>C–O</code> dễ dàng hơn rất nhiều để tạo mạng tinh thể <code>MgO</code> siêu bền! Nhờ sự chênh lệch nhiệt động học quý giá này, một phép chạy <code>TGA</code> duy nhất định lượng sạch sẽ từng phần trăm <code>Mg</code> và <code>Ca</code> trong quặng mà không cần một giọt hóa chất ướt nào!</p>
          <ol>
            <li><b>Mở khóa 1 (Giải mã độ hụt khối lượng nấc 1 tìm số mol MgCO₃):</b> Độ giảm khối lượng ở <code>550 °C</code> chỉ do <code>MgCO₃</code> nhả <code>CO₂</code>: <code>Δm₁ = 18.40 − 14.00 = 4.40 g CO₂ ⟹ n(MgCO₃) = n(MgO) = 4.40 ÷ 44.0 = 0.100 mol</code>.</li>
            <li><b>Mở khóa 2 (Tách khối lượng CaCO₃ trong mẫu khoáng ban đầu):</b> Vì <code>m(MgCO₃) = 0.100 × 84.0 = 8.40 g</code> nên phần còn lại trong <code>18.40 g</code> khoáng là <code>m(CaCO₃) = 18.40 − 8.40 = 10.00 g ⟹ n(CaCO₃) = n(CaO) = 10.00 ÷ 100.0 = 0.100 mol</code> (tỉ lệ <code>1 : 1</code> chuẩn của Dolomit tinh khiết!).</li>
            <li><b>Mở khóa 3 (Cộng khối lượng hai oxit rắn cuối cùng ở 900 °C):</b> Cộng <code>m(MgO) + m(CaO) = 0.100 × 40.0 + 0.100 × 56.0 = 4.00 + 5.60 = 9.60 g</code> (hoặc trừ thêm <code>4.40 g CO₂</code> của nấc 2 khỏi thềm <code>14.00 g</code>!).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện hai thềm nhiệt độ TGA 550 °C – 900 °C &amp; Thành phần từng thềm):</b></p>
          <ul>
            <li>Tại <code>25 °C</code> (mẫu khoáng đầu): <code>m₀ = m(MgCO₃) + m(CaCO₃) = 18.40 g</code>; từ nguyên tử khối (<code>Mg = 24.0, Ca = 40.0, C = 12.0, O = 16.0</code>) ta có <code>M(MgCO₃) = 24.0 + 12.0 + 3 × 16.0 = 84.0 g/mol</code> và <code>M(CaCO₃) = 40.0 + 12.0 + 3 × 16.0 = 100.0 g/mol</code>.</li>
            <li>Tại thềm <code>550 °C</code> (sau khi riêng <code>MgCO₃</code> phân hủy hết): chất rắn nằm trong chén cân gồm <b>oxit rắn <code>MgO</code> vừa tạo thành và toàn bộ <code>CaCO₃</code> chưa phân hủy</b>, có tổng khối lượng <code>m₁ = m(MgO) + m(CaCO₃) = 14.00 g</code>.</li>
            <li>Tại thềm <code>900 °C</code> (sau khi <code>CaCO₃</code> cũng phân hủy hết): chất rắn cuối cùng là hỗn hợp hai oxit bền nhiệt <code>m₂ = m(MgO) + m(CaO)</code> cần xác định, với <code>M(CO₂) = 12.0 + 2 × 16.0 = 44.0 g/mol</code>, <code>M(MgO) = 24.0 + 16.0 = 40.0 g/mol</code>, <code>M(CaO) = 40.0 + 16.0 = 56.0 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Ba thềm rắn trên giản đồ là <code>(MgCO₃ + CaCO₃) = 18.40 g ⟶ (MgO + CaCO₃) = 14.00 g ⟶ (MgO + CaO) = m₂</code>.</p>

          <p><b>Bước 2 (Thiết lập phương trình nhiệt phân hai giai đoạn &amp; Biểu thức độ hụt CO₂):</b></p>
          <p>Hai phản ứng nhiệt phân tách biệt hoàn toàn theo ngưỡng nhiệt độ trên cân <code>TGA</code>:</p>
          <div class="math-block">Giai đoạn 1 (≤ 550 °C): &nbsp; MgCO₃(r) <span class="chem-arrow"><span class="cond">550 °C</span><span class="arr">⟶</span></span> MgO(r) + CO₂↑ &nbsp;&nbsp;;&nbsp;&nbsp; Giai đoạn 2 (550 → 900 °C): &nbsp; CaCO₃(r) <span class="chem-arrow"><span class="cond">900 °C</span><span class="arr">⟶</span></span> CaO(r) + CO₂↑</div>
          <p>Áp dụng Bảo toàn Khối lượng cho Giai đoạn 1 để tìm số mol <code>MgCO₃</code>, từ đó suy ra số mol <code>CaCO₃</code> và tổng khối lượng oxit cuối cùng <code>m₂</code>:</p>
          <div class="math-block">n(MgCO₃) = n(MgO) = n₁(CO₂) = <span class="m-frac"><span class="num">m₀ − m₁</span><span class="den">44.0</span></span> &nbsp;⟹&nbsp; n(CaCO₃) = n(CaO) = <span class="m-frac"><span class="num">m₀ − 84.0 × n(MgCO₃)</span><span class="den">100.0</span></span></div>
          <ul>
            <li>Khối lượng hỗn hợp oxit rắn ở <code>900 °C</code> được tính theo cả hai hướng tương đương: <code>m₂ = 40.0 · n(MgO) + 56.0 · n(CaO)</code> hoặc <code>m₂ = m₁ − 44.0 · n(CaCO₃)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Độ hụt nấc 1 khóa chặt <code>n(MgCO₃) = (18.40 − 14.00) ÷ 44.0</code>, từ đó mở khóa toàn bộ thành phần của mẫu khoáng.</p>

          <p><b>Bước 3 (Biến đổi số học tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính khối lượng khí <code>CO₂</code> thoát ra ở thềm <code>550 °C</code> và suy ra số mol, khối lượng <code>MgCO₃</code> ban đầu:</p>
          <div class="math-block">Δm₁ = 18.40 g − 14.00 g = 4.40 g &nbsp;⟹&nbsp; n(MgCO₃) = n(MgO) = <span class="m-frac"><span class="num">4.40 g</span><span class="den">44.0 g/mol</span></span> = 0.100 mol &nbsp;⟹&nbsp; m(MgCO₃) = 0.100 × 84.0 = 8.40 g</div>
          <p>Tính khối lượng và số mol của <code>CaCO₃</code> có trong <code>18.40 g</code> mẫu khoáng:</p>
          <div class="math-block">m(CaCO₃) = 18.40 g − 8.40 g = 10.00 g &nbsp;⟹&nbsp; n(CaCO₃) = n(CaO) = <span class="m-frac"><span class="num">10.00 g</span><span class="den">100.0 g/mol</span></span> = 0.100 mol</div>
          <p>Tính tổng khối lượng hỗn hợp oxit rắn cuối cùng (<code>MgO + CaO</code>) còn lại trên đĩa cân ở <code>900 °C</code>:</p>
          <div class="math-block">m₂ = m(MgO) + m(CaO) = (0.100 mol × 40.0 g/mol) + (0.100 mol × 56.0 g/mol) = 4.00 g + 5.60 g = 9.60 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Mẫu khoáng là Dolomit chuẩn tỉ lệ mol <code>1 : 1</code> (<code>0.100 mol MgCO₃ + 0.100 mol CaCO₃</code>), sau khi nung ở <code>900 °C</code> để lại đúng <code>9.60 g</code> hỗn hợp oxit rắn.</p>

          <p><b>Bước 4 (Thử lại Bảo toàn Khối lượng trên từng thềm TGA &amp; Kết luận):</b></p>
          <p>Kiểm tra chéo thành phần khối lượng tại mọi thời điểm trên giản đồ <code>TGA</code> để xác nhận độ chính xác <code>100%</code>:</p>
          <ul>
            <li><b>Tại thềm <code>550 °C</code>:</b> chất rắn gồm <code>0.100 mol MgO (4.00 g) + 0.100 mol CaCO₃ (10.00 g) = 14.00 g</code> (trùng khớp tuyệt đối con số <code>14.00 g</code> của đề bài!).</li>
            <li><b>Tổng bảo toàn khối lượng toàn quá trình:</b> <code>m₀ − m₁(CO₂) − m₂(CO₂) = 18.40 − 4.40 − (0.100 × 44.0) = 18.40 − 8.80 = 9.60 g</code> (khớp tuyệt đối với <code>4.00 + 5.60 = 9.60 g</code>!).</li>
          </ul>
          <p>Vậy khối lượng hỗn hợp oxit rắn cuối cùng (<code>MgO + CaO</code>) ở <code>900 °C</code> là <code>9.60 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tách thành phần ngay trực tiếp tại thềm giữa 550 °C = 14.00 g):</b></p>
          <p>Thay vì quay ngược lại khối lượng đầu <code>18.40 g</code> để tính <code>m(MgCO₃)</code>, ta đứng ngay tại thềm <code>550 °C</code> (<code>m₁ = 14.00 g</code>): vì độ hụt nấc 1 cho biết đã sinh ra <code>n(CO₂, nấc 1) = (18.40 − 14.00) ÷ 44.0 = 0.100 mol</code>, lượng <code>MgO</code> đang nằm sẵn trong <code>14.00 g</code> rắn ở thềm này đúng bằng <code>0.100 mol × 40.0 g/mol = 4.00 g</code>!</p>

          <p><b>Bước 2 (Trừ khối lượng MgO khỏi 14.00 g để tính thẳng độ hụt CO₂ nấc 2):</b></p>
          <p>Lấy <code>14.00 g</code> trừ <code>4.00 g MgO</code> biết ngay thềm <code>550 °C</code> đang chứa <code>10.00 g CaCO₃</code> (<code>0.100 mol</code>). Khi nâng lên <code>900 °C</code>, <code>0.100 mol CaCO₃</code> này chỉ việc nhả thêm đúng <code>0.100 × 44.0 = 4.40 g CO₂↑</code> khỏi đĩa cân:</p>
          <div class="math-block">m(CaCO₃<sub>tại 550 °C</sub>) = 14.00 − 4.00 = 10.00 g (0.100 mol) &nbsp;⟹&nbsp; m<sub>cuối</sub> = 14.00 g − (0.100 × 44.0 g) = 14.00 − 4.40 = 9.60 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Cách trình bày neo trực tiếp vào thềm giữa <code>14.00 g = 4.00 g MgO + 10.00 g CaCO₃</code> ở Cách 2 giúp học sinh nhìn thấy tận mắt "cái gì đang nằm trong chén cân ở <code>550 °C</code>", từ đó miễn nhiễm hoàn toàn với cái bẫy tưởng lầm <code>14.00 g</code> là <code>CaCO₃</code> nguyên chất! Hơn nữa, trong thực tế địa hóa học, bất kỳ khoáng Dolomit tinh khiết <code>CaMg(CO₃)₂</code> nào cũng luôn có <b>hai bậc hụt khối lượng trên giản đồ TGA bằng nhau hệt <code>1 : 1</code></b> (ở đây <code>Δm₁ = 4.40 g</code> và <code>Δm₂ = 4.40 g</code> vì mỗi mol Dolomit nhả đúng <code>1 mol CO₂</code> ở <code>550 °C</code> và <code>1 mol CO₂</code> ở <code>900 °C</code>!).</p>
        `,
        finalAnswerHtml: 'Khối lượng hỗn hợp oxit rắn cuối cùng (<code>MgO + CaO</code>) ở <code>900 °C</code> là <code>9.60 g</code>.',
        answerCalcHtml: '<code>Δm₁ = 18.40 − 14.00 = 4.40 g CO₂ ⟹ n(MgCO₃) = n(MgO) = 0.100 mol (8.40 g MgCO₃) ⟹ m(CaCO₃) = 18.40 − 8.40 = 10.00 g (0.100 mol CaO) ⟹ m(MgO + CaO) = 0.100×40.0 + 0.100×56.0 = 9.60 g</code>.',
        answerVerifyHtml: 'Kiểm chứng thềm giữa <code>550 °C</code>: <code>0.100 mol MgO (4.00 g) + 0.100 mol CaCO₃ (10.00 g) = 14.00 g</code>; nâng lên <code>900 °C</code> thoát thêm <code>0.100 mol CO₂ (4.40 g)</code> còn <code>14.00 − 4.40 = 9.60 g</code> (tỉ lệ <code>1 : 1</code> chuẩn khoáng Dolomit <code>CaMg(CO₃)₂</code>).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy TGA khoáng Dolomit đánh gục nhiều thí sinh nhất tại Chemická olympiáda</div><ul><li><b>Bẫy 1 (Ngộ nhận 14.00 g chất rắn ở 550 °C toàn bộ là CaCO₃ — Bẫy số 1!):</b> Thí sinh quên mất rằng khi <code>MgCO₃</code> phân hủy, chỉ có <code>CO₂↑</code> bay đi còn <b>oxit rắn <code>MgO (4.00 g)</code> vẫn nằm nguyên trên đĩa cân</b>! Ai tưởng <code>m(CaCO₃) = 14.00 g</code> sẽ tính nhầm <code>0.140 × 56.0</code> dẫn tới đáp số sai <code>7.84 g</code>!</li><li><b>Bẫy 2 (Lấy 18.40 − 14.00 = 4.40 g tưởng là khối lượng của cả phân tử MgCO₃ đã biến mất):</b> Độ hụt khối lượng rắn chỉ bằng khối lượng phần <b>khí <code>CO₂</code></b> (<code>M = 44.0</code>) thoát ra chứ không phải khối lượng của cả <code>MgCO₃</code> (<code>M = 84.0</code>)!</li><li><b>Bẫy 3 (Quên cộng MgO vào chất rắn cuối cùng ở 900 °C):</b> Tính đúng <code>m(CaO) = 5.60 g</code> nhưng quên cộng <code>m(MgO) = 4.00 g</code> nằm sẵn từ nấc 1, dẫn tới đáp số sai <code>5.60 g</code>!</li></ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 203: ĐỒ THỊ SỤC CO₂ VÀO KIỀM & NHỎ TỪ TỪ H⁺ VÀO CO₃²⁻ / HCO₃⁻
       ====================================================================== */
    {
      id: 203,
      grade: 2,
      domain: 'analyt',
      curriculumRank: 4,
      traditions: ['vn', 'asia'],
      topic: 'Chuyên đề 04: Đồ Thị Sục CO₂ Vào Dung Dịch Kiềm & Nhỏ Từ Từ H⁺ Vào CO₃²⁻',
      shortTitle: 'Đồ Thị Sục CO₂ Vào Dung Dịch Kiềm & Nhỏ Từ Từ H⁺ Vào CO₃²⁻',
      title: 'Đồ Thị Tam Giác Cân Sục CO₂ Vào Nước Vôi Trong & Nhánh Hòa Tan Kết Tủa',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & Chuyên Hà Nội – Amsterdam',
      stars: 4,
      vizId: 'chem_203_co2graph',
      vizTitle: 'Đồ Thị Kết Tủa n(↓) Theo n(CO₂) & Cốc Nước Vôi Trong Đổi Trạng Thái Trực Tiếp',
      vizGuideHtml: 'Kéo thanh trượt lượng CO₂ sục vào bình kiềm để theo dõi chấm sáng chạy dọc đồ thị tam giác / hình thang và lớp kết tủa trắng xuất hiện rồi tan dần trong cốc.',
      answerUnit: 'mol',
      answerTolerance: { value: 0.35, relTol: 0.005, absTol: 0.003 },
      answerPlaceholder: 'Nhập số mol khí CO₂ đã sục vào bình (mol)...',
      acceptedAnswers: ['0.35', '7/20'],
      statementHtml: `
        <p>Sục từ từ khí <code>CO₂</code> vào bình chứa dung dịch nước vôi trong có hòa tan <code>0.25 mol</code> <code>Ca(OH)₂</code>. Ban đầu kết tủa trắng <code>CaCO₃</code> tăng dần tới cực đại, sau đó <code>CO₂</code> tiếp tục sục vào làm một phần kết tủa tan ra thành dung dịch <code>Ca(HCO₃)₂</code> trong suốt. Dừng sục khí ở thời điểm thuộc <b>nhánh hòa tan bớt kết tủa</b> (tức lượng <code>CO₂</code> đã vượt quá mốc kết tủa cực đại), lọc lấy kết tủa rửa sạch sấy khô cân được <code>15.0 g</code> <code>CaCO₃</code>. Cho nguyên tử khối: <code>C = 12, O = 16, Ca = 40</code>.</p>
        <p>Tính số mol khí <code>CO₂</code> (theo đơn vị <code>mol</code>) đã sục vào dung dịch <code>Ca(OH)₂</code> trên.</p>
      `,
      hints: [
        'Đổi <code>15.0 g CaCO₃</code> sang số mol kết tủa <code>n(↓) = 0.15 mol</code> (nhỏ hơn kết tủa cực đại <code>0.25 mol</code> nên trên đồ thị tam giác cân có 2 vị trí cho cùng mức kết tủa này!).',
        'Nhánh bên trái (kiềm dư) có <code>n(CO₂) = n(↓)</code>, còn đề bài chỉ định điểm dừng nằm ở <b>nhánh bên phải</b> (nhánh hòa tan bớt kết tủa, tạo đồng thời 2 muối <code>CaCO₃</code> và <code>Ca(HCO₃)₂</code>)!',
        'Dùng bảo toàn nguyên tố Ca để tìm <code>n(Ca(HCO₃)₂)</code> rồi bảo toàn nguyên tố C (hoặc dùng công thức đối xứng tam giác cân <code>n(CO₂) = n(OH⁻) − n(↓)</code>)!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi sục từ từ khí <code>CO₂</code> vào dung dịch nước vôi trong chứa <code>a = 0.25 mol Ca(OH)₂</code> (tức <code>n(OH⁻) = 2a = 0.50 mol</code>), lượng kết tủa trắng <code>CaCO₃</code> không tăng mãi mãi mà vẽ nên một <b>đồ thị tam giác vuông cân</b> trên hệ trục <code>[n(CO₂) ; n(CaCO₃↓)]</code>: từ <code>0</code> đến <code>0.25 mol CO₂</code>, kết tủa tăng tuyến tính độ dốc <code>+1</code> lên đỉnh cực đại <code>0.25 mol</code>; từ <code>0.25</code> đến <code>0.50 mol CO₂</code>, chính khí <code>CO₂</code> dư quay lại tấn công hòa tan dần kết tủa thành muối hidrocacbonat tan <code>Ca(HCO₃)₂</code> theo độ dốc <code>−1</code>! Vì vậy, ứng với một mức kết tủa lưng chừng <code>15.0 g (0.15 mol &lt; 0.25 mol)</code> luôn tồn tại <b>hai nghiệm hoành độ đối xứng nhau</b> — nếu áp công thức máy móc <code>n(CO₂) = n(↓)</code> mà bỏ qua giả thiết "nhánh hòa tan bớt kết tủa" là mất trắng điểm bài toán!</p>
        <ol>
          <li><b>Mở khóa 1 (Đổi khối lượng sang số mol &amp; Định vị trên đồ thị):</b> Tính <code>n(CaCO₃↓) = 15.0 ÷ 100 = 0.15 mol &lt; 0.25 mol</code>; vì điểm dừng thuộc <b>nhánh hòa tan bớt kết tủa</b> (bên phải đỉnh cực đại), toàn bộ <code>Ca(OH)₂</code> đã hết và dung dịch chứa muối tan <code>Ca(HCO₃)₂</code> song hành cùng kết tủa còn lại.</li>
          <li><b>Mở khóa 2 (Phân rã hai chặng phản ứng nối tiếp thực tế):</b> Chặng 1 dùng <code>0.25 mol CO₂</code> tạo tối đa <code>0.25 mol CaCO₃↓</code>; Chặng 2 cần hòa tan bớt <code>0.25 − 0.15 = 0.10 mol CaCO₃↓</code> theo tỉ lệ <code>1 CO₂ : 1 CaCO₃</code> nên tiêu tốn thêm <code>0.10 mol CO₂</code>.</li>
          <li><b>Mở khóa 3 (Tổng hợp hoặc kiểm chứng bằng Bảo toàn nguyên tố Ca – C):</b> Cộng hai chặng <code>0.25 + 0.10 = 0.35 mol CO₂</code>, đồng thời đối chiếu với tổng nguyên tử Cacbon trong <code>0.15 mol CaCO₃</code> và <code>0.10 mol Ca(HCO₃)₂</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Cơ chế nối tiếp & Bảo toàn Ca – C ★',
          title: 'Theo dõi hai giai đoạn tạo – hòa tan kết tủa kết hợp Bảo toàn Nguyên tố Canxi và Cacbon',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi số mol &amp; Xác định bản chất các chất sau phản ứng):</b></p>
            <ul>
              <li>Dung dịch kiềm ban đầu: <code>n(Ca(OH)₂) = 0.25 mol</code> ⇒ Phân ly hoàn toàn cho <code>n(Ca²⁺) = 0.25 mol</code> và <code>n(OH⁻) = 2 × 0.25 = 0.50 mol</code>.</li>
              <li>Lượng kết tủa trắng thu được ở điểm dừng: <code>m(CaCO₃↓) = 15.0 g</code>; với <code>M(CaCO₃) = 40 + 12 + 3 × 16 = 100 g/mol</code>, ta có <code>n(CaCO₃↓) = 15.0 ÷ 100 = 0.15 mol</code>.</li>
              <li>Kiểm tra trạng thái đồ thị: vì <code>n(CaCO₃↓) = 0.15 mol &lt; n(Ca²⁺) = 0.25 mol</code> và đề bài chỉ định rõ điểm dừng nằm ở <b>nhánh hòa tan bớt kết tủa</b> (vượt qua đỉnh cực đại), dung dịch không còn <code>Ca(OH)₂</code> dư mà đã tạo thành muối tan <code>Ca(HCO₃)₂</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Sau phản ứng, toàn bộ <code>0.25 mol</code> nguyên tố Canxi phân bố vào hai hợp chất: <code>0.15 mol</code> kết tủa <code>CaCO₃</code> và phần muối tan <code>Ca(HCO₃)₂</code>.</p>

            <p><b>Bước 2 (Thiết lập hai giai đoạn phản ứng nối tiếp &amp; Hệ phương trình Bảo toàn Nguyên tố):</b></p>
            <p>Khi sục từ từ khí <code>CO₂</code> vào dung dịch <code>Ca(OH)₂</code> vượt qua điểm cực đại, các phản ứng diễn ra tuần tự qua hai giai đoạn nối tiếp nhau:</p>
            <div class="math-block">(1) CO₂ + Ca(OH)₂ <span class="chem-arrow"><span class="arr">⟶</span></span> CaCO₃↓ + H₂O &nbsp;&nbsp;;&nbsp;&nbsp; (2) CO₂ + CaCO₃ + H₂O <span class="chem-arrow"><span class="arr">⟶</span></span> Ca(HCO₃)₂</div>
            <p>Áp dụng Định luật Bảo toàn Nguyên tố Canxi và Bảo toàn Nguyên tố Cacbon cho trạng thái đầu – cuối của toàn bộ bình phản ứng:</p>
            <div class="math-block">n(Ca(OH)₂) = n(CaCO₃↓) + n(Ca(HCO₃)₂) &nbsp;&nbsp;và&nbsp;&nbsp; n(CO₂) = 1 × n(CaCO₃↓) + 2 × n(Ca(HCO₃)₂)</div>
            <ul>
              <li><code>n(Ca(HCO₃)₂)</code> (<code>mol</code>): số mol muối canxi hiđrocacbonat tan trong dung dịch (chính bằng số mol kết tủa cực đại đã bị hòa tan ở giai đoạn 2!).</li>
              <li>Hệ số <code>2</code> trước <code>n(Ca(HCO₃)₂)</code>: mỗi phân tử <code>Ca(HCO₃)₂</code> chứa <b>2 gốc <code>HCO₃⁻</code></b> (tức <code>2</code> nguyên tử Cacbon).</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Ta có hệ thức bảo toàn nguyên tố <code>n(Ca(HCO₃)₂) = n(Ca(OH)₂) − n(CaCO₃↓)</code> và <code>n(CO₂) = n(CaCO₃↓) + 2n(Ca(HCO₃)₂)</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
            <p>Từ phương trình Bảo toàn Canxi, tính chính xác số mol muối tan <code>Ca(HCO₃)₂</code> sinh ra:</p>
            <div class="math-block">n(Ca(HCO₃)₂) = 0.25 − 0.15 = 0.10 mol</div>
            <p>Thay <code>n(CaCO₃↓) = 0.15 mol</code> và <code>n(Ca(HCO₃)₂) = 0.10 mol</code> vào phương trình Bảo toàn Cacbon:</p>
            <div class="math-block">n(CO₂) = 0.15 + 2 × 0.10 = 0.15 + 0.20 = 0.35 mol</div>
            <p>(Đối chiếu theo hai giai đoạn nối tiếp: giai đoạn 1 tiêu tốn <code>0.25 mol CO₂</code> tạo <code>0.25 mol ↓</code> cực đại; giai đoạn 2 hòa tan <code>0.25 − 0.15 = 0.10 mol ↓</code> tiêu tốn thêm <code>0.10 mol CO₂</code> ⇒ Tổng <code>0.25 + 0.10 = 0.35 mol CO₂</code>).</p>
            <p>✅ <b>Chốt Bước 3:</b> Lượng khí <code>CO₂</code> đã sục vào bình ở nhánh hòa tan bớt kết tủa là <code>0.35 mol</code>.</p>

            <p><b>Bước 4 (Thử lại tỉ số T = n(OH⁻)/n(CO₂), Kiểm tra điện tích dung dịch &amp; Kết luận):</b></p>
            <p>Kiểm chứng ngược lại nghiệm <code>n(CO₂) = 0.35 mol</code> vào điều kiện ban đầu:</p>
            <ul>
              <li>Tỉ số kiềm – cacbon đioxit: <code>T = n(OH⁻) ÷ n(CO₂) = 0.50 ÷ 0.35 = 10/7 ≈ 1.429</code>. Vì <code>1 &lt; 1.429 &lt; 2</code> nên phản ứng chắc chắn nằm trong miền tạo hai muối <code>CO₃²⁻</code> và <code>HCO₃⁻</code> (thuộc nhánh giảm của đồ thị).</li>
              <li>Bảo toàn điện tích trong dung dịch nước lọc sau khi tách <code>0.15 mol CaCO₃↓</code>: còn <code>0.10 mol Ca²⁺</code> (điện dương <code>+0.20 mol</code>) và <code>0.20 mol HCO₃⁻</code> (điện âm <code>−0.20 mol</code>, trung hòa điện tuyệt đối!).</li>
            </ul>
            <p>Vậy số mol khí <code>CO₂</code> đã sục vào dung dịch <code>Ca(OH)₂</code> là <code>0.35 mol</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Hình học đối xứng Tam Giác Vuông Cân',
          title: 'Giải trong 3 giây bằng bất biến đối xứng n(CO₂) = n(OH⁻) − n(↓) của đồ thị',
          bodyHtml: `
            <p><b>Bước 1 (Chứng minh đẳng thức hiệu số ion từ hệ phản ứng song song với OH⁻):</b></p>
            <p>Tại nhánh phải của đồ thị (khi toàn bộ <code>OH⁻</code> đã phản ứng hết chuyển thành <code>CO₃²⁻</code> và <code>HCO₃⁻</code> theo hai sơ đồ song song <code>CO₂ + 2OH⁻ ⟶ CO₃²⁻ + H₂O</code> và <code>CO₂ + OH⁻ ⟶ HCO₃⁻</code>), ta luôn có <code>n(OH⁻) = 2n(CO₃²⁻) + n(HCO₃⁻)</code> và <code>n(CO₂) = n(CO₃²⁻) + n(HCO₃⁻)</code>. Lấy phương trình trên trừ phương trình dưới vế theo vế sẽ khử sạch <code>n(HCO₃⁻)</code>!</p>

            <p><b>Bước 2 (Áp dụng công thức đối xứng trục đỉnh của tam giác vuông cân):</b></p>
            <p>Trên đồ thị <code>n(↓)</code> theo <code>n(CO₂)</code>, tam giác vuông cân có chân trái tại <code>0</code>, đỉnh cực đại tại <code>0.25 mol</code> và chân phải chạm không tại <code>n(OH⁻) = 0.50 mol</code>. Vì hai cạnh bên có độ dốc <code>+1</code> và <code>−1</code> đối xứng qua đường thẳng <code>x = 0.25</code>, hoành độ nhánh phải và tung độ kết tủa thỏa mãn:</p>
            <div class="math-block">n(CaCO₃↓) = n(CO₃²⁻) = n(OH⁻) − n(CO₂) &nbsp;⟹&nbsp; n(CO₂) = 2 × 0.25 − <span class="m-frac"><span class="num">15.0</span><span class="den">100</span></span> = 0.50 − 0.15 = 0.35 mol</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
            <p>Quy luật đối xứng hình học <code>n(CO₂)<sub>nhánh trái</sub> + n(CO₂)<sub>nhánh phải</sub> = n(OH⁻)</code> (ở đây <code>0.15 + 0.35 = 0.50</code>) ở Cách 2 là tuyệt kỹ giải nhanh số 1 cho các bài toán đồ thị tuyển sinh Chuyên Hóa: hễ đề cho hai thể tích khí <code>V₁</code> và <code>V₂</code> cùng thu được một lượng kết tủa như nhau với <code>Ca(OH)₂</code> hoặc <code>Ba(OH)₂</code> đơn lẻ, ta suy ra ngay lập tức <code>n(OH⁻) = n₁ + n₂</code> mà không cần biết khối lượng kết tủa đó bằng bao nhiêu!</p>
          `
        }
      ],
      finalAnswerHtml: 'Số mol khí <code>CO₂</code> đã sục vào bình ở nhánh hòa tan kết tủa là <code>0.35 mol</code>.',
      answerCalcHtml: '<code>n(OH⁻) = 2 × 0.25 = 0.50 mol; n(CaCO₃↓) = 15.0 ÷ 100 = 0.15 mol ⟹ Nhánh phải: n(CO₂) = n(OH⁻) − n(↓) = 0.50 − 0.15 = 0.35 mol</code>.',
      answerVerifyHtml: 'Kiểm tra nối tiếp từng chặng: <code>0.25 mol CO₂</code> đầu tiên kết tủa hết <code>0.25 mol Ca(OH)₂</code> tạo <code>0.25 mol CaCO₃↓</code>; phần <code>0.35 − 0.25 = 0.10 mol CO₂</code> tiếp theo hòa tan đúng <code>0.10 mol CaCO₃</code> thành <code>0.10 mol Ca(HCO₃)₂</code>, để lại <code>0.25 − 0.10 = 0.15 mol CaCO₃ = 15.0 g</code>.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm Đồ Thị Nước Vôi Trong thường gặp</div><ul><li><b>Bẫy 1 (Lấy nhầm nghiệm ở nhánh kiềm dư bên trái):</b> Thói quen từ lớp 8 thấy <code>15.0 g CaCO₃ (0.15 mol)</code> liền kết luận ngay <code>n(CO₂) = n(CaCO₃↓) = 0.15 mol</code>! Đó là nghiệm ở nhánh trái (khi <code>Ca(OH)₂</code> còn dư <code>0.10 mol</code>), trái ngược với giả thiết "nhánh hòa tan bớt kết tủa" của đề bài.</li><li><b>Bẫy 2 (Quên nhân hệ số 2 cho nguyên tử Cacbon trong Ca(HCO₃)₂):</b> Khi giải bằng Bảo toàn Nguyên tố C, nhiều bạn tính đúng <code>n(Ca(HCO₃)₂) = 0.10 mol</code> nhưng lại cộng <code>n(CO₂) = 0.15 + 0.10 = 0.25 mol</code> (quên chỉ số <code>2</code> ngoài ngoặc đơn của <code>Ca(HCO₃)₂</code>!).</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong bài toán thực tế khi đề <i>không nói rõ</i> điểm dừng ở nhánh nào mà chỉ cho "thu được <code>15.0 g</code> kết tủa", ta luôn phải biện luận đầy đủ <b>2 trường hợp</b>: <code>n(CO₂)<sub>min</sub> = 0.15 mol</code> (kiềm dư) và <code>n(CO₂)<sub>max</sub> = 0.35 mol</code> (tạo 2 muối)!</p>',
      exam2: {
        title: 'Đồ Thị Hình Thang Cân Khi Sục CO₂ Vào Hỗn Hợp Kiềm Ba(OH)₂ & NaOH',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP & Chuyên Lam Sơn / SJChO',
        twistSummary: 'Sự có mặt của NaOH tạo ra đoạn đi ngang trên đỉnh hình thang cân trước khi kết tủa BaCO₃ bắt đầu bị hòa tan.',
        answerUnit: 'g',
        answerTolerance: { value: 15.76, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng kết tủa BaCO₃ thu được (g)...',
        acceptedAnswers: ['15.76', '394/25'],
        statementHtml: `
          <p>Sục từ từ đến hết <code>0.42 mol</code> khí <code>CO₂</code> vào cốc đựng dung dịch hỗn hợp gồm <code>0.15 mol</code> <code>Ba(OH)₂</code> và <code>0.20 mol</code> <code>NaOH</code>. Đồ thị biểu diễn số mol kết tủa <code>BaCO₃</code> theo số mol <code>CO₂</code> có dạng một <b>hình thang cân</b> (tăng lên đỉnh cực đại, đi ngang một đoạn, rồi giảm dần về 0). Sau khi phản ứng kết thúc, lọc thu được <code>m</code> gam kết tủa trắng <code>BaCO₃</code>. Cho nguyên tử khối: <code>C = 12, O = 16, Na = 23, Ba = 137</code>.</p>
          <p>Tính khối lượng kết tủa <code>m</code> (theo đơn vị <code>g</code>) thu được sau phản ứng.</p>
        `,
        hints: [
          'Tính tổng số mol ion <code>OH⁻</code> của cả hai bazơ trong cốc: <code>n(OH⁻) = 2 × n(Ba(OH)₂) + n(NaOH)</code>, và lập tỉ số <code>T = n(OH⁻) ÷ n(CO₂)</code>!',
          'Nếu <code>1 &lt; T &lt; 2</code>, dung dịch tạo hỗn hợp hai ion <code>CO₃²⁻</code> và <code>HCO₃⁻</code> với công thức vạn năng <code>n(CO₃²⁻) = n(OH⁻) − n(CO₂)</code>!',
          'Cuối cùng nhớ <b>so sánh</b> <code>n(CO₃²⁻)</code> vừa tìm được với <code>n(Ba²⁺) = 0.15 mol</code>: số nào nhỏ hơn mới quyết định số mol kết tủa <code>BaCO₃</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khác với dung dịch chỉ chứa một mình <code>Ba(OH)₂</code> (cho đồ thị tam giác vuông cân), việc pha thêm <code>0.20 mol NaOH</code> vào <code>0.15 mol Ba(OH)₂</code> làm tổng số mol <code>OH⁻ (0.50 mol)</code> lớn hơn gấp đôi số mol <code>Ba²⁺ (0.15 mol)</code>, kéo giãn đỉnh nhọn của tam giác thành một <b>đoạn thẳng nằm ngang (đồ thị hình thang cân)</b>! Bản chất hóa học là: sau khi toàn bộ <code>0.15 mol Ba²⁺</code> đã kết tủa hết thành <code>BaCO₃↓</code>, trong dung dịch vẫn còn kiềm của <code>NaOH</code>; khí <code>CO₂</code> sục thêm phải chuyển hóa xong phần <code>NaOH → Na₂CO₃ → NaHCO₃</code> trong pha lỏng rồi mới bắt đầu ăn mòn vào kết tủa rắn <code>BaCO₃</code>! Phương pháp quy đổi tổng ion <code>OH⁻</code> kết hợp phép lấy <code>min(n(Ba²⁺), n(CO₃²⁻))</code> giúp giải chính xác mọi vị trí trên hình thang cân mà không sợ rơi nhầm đoạn!</p>
          <ol>
            <li><b>Mở khóa 1 (Phân ly tổng hợp các ion ban đầu trong cốc kiềm hỗn hợp):</b> Gom chung hai bazơ mạnh thành ba đại lượng ion nền: <code>n(Ba²⁺) = 0.15 mol</code>, <code>n(Na⁺) = 0.20 mol</code> và tổng <code>n(OH⁻) = 2 × 0.15 + 1 × 0.20 = 0.50 mol</code>.</li>
            <li><b>Mở khóa 2 (Dùng tỉ số T = n(OH⁻) ÷ n(CO₂) tính tổng lượng ion CO₃²⁻ sinh ra):</b> Với <code>n(CO₂) = 0.42 mol</code>, tỉ số <code>T = 0.50 ÷ 0.42 ≈ 1.19 ∈ (1, 2)</code> ⇒ Toàn bộ <code>OH⁻</code> chuyển thành <code>CO₃²⁻</code> và <code>HCO₃⁻</code> với <code>n(CO₃²⁻) = 0.50 − 0.42 = 0.08 mol</code>.</li>
            <li><b>Mở khóa 3 (Kiểm định chất giới hạn khi ghép kết tủa BaCO₃):</b> So sánh <code>n(Ba²⁺) = 0.15 mol</code> với <code>n(CO₃²⁻) = 0.08 mol</code>, lấy giá trị nhỏ hơn <code>0.08 mol</code> nhân với <code>M(BaCO₃) = 197 g/mol</code> ra <code>15.76 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Điện ly hoàn toàn hỗn hợp kiềm &amp; Chuẩn bị khối lượng mol):</b></p>
          <ul>
            <li>Lượng khí hấp thụ hết vào dung dịch: <code>n(CO₂) = 0.42 mol</code>.</li>
            <li>Hai bazơ mạnh phân ly hoàn toàn trong nước cung cấp tổng số mol các ion: <code>n(Ba²⁺) = 0.15 mol</code>; <code>n(Na⁺) = 0.20 mol</code>; và tổng số mol hiđroxit <code>n(OH⁻) = 2 × n(Ba(OH)₂) + 1 × n(NaOH) = 2 × 0.15 + 0.20 = 0.50 mol</code>.</li>
            <li>Khối lượng mol phân tử kết tủa bari cacbonat: <code>M(BaCO₃) = 137 + 12 + 3 × 16 = 197 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Hệ phản ứng quy về bài toán cho <code>0.42 mol CO₂</code> tác dụng với dung dịch chứa <code>0.50 mol OH⁻</code>, <code>0.15 mol Ba²⁺</code> và <code>0.20 mol Na⁺</code>.</p>

          <p><b>Bước 2 (Xét tỉ số T = n(OH⁻)/n(CO₂) &amp; Thiết lập hệ phương trình tạo anion cacbonat):</b></p>
          <p>Ta kiểm tra tỉ số mol giữa ion <code>OH⁻</code> và khí <code>CO₂</code> để xác định chính xác sản phẩm gốc axit trong dung dịch:</p>
          <div class="math-block">T = <span class="m-frac"><span class="num">n(OH⁻)</span><span class="den">n(CO₂)</span></span> = <span class="m-frac"><span class="num">0.50</span><span class="den">0.42</span></span> ≈ 1.190 &nbsp;&nbsp;(thỏa mãn 1 &lt; T &lt; 2)</div>
          <p>Vì <code>1 &lt; T &lt; 2</code>, cả <code>CO₂</code> lẫn <code>OH⁻</code> đều phản ứng hết tạo đồng thời hai loại anion là <code>CO₃²⁻</code> (đặt là <code>x</code> mol) và <code>HCO₃⁻</code> (đặt là <code>y</code> mol) theo hai bán sơ đồ <code>CO₂ + 2OH⁻ ⟶ CO₃²⁻ + H₂O</code> và <code>CO₂ + OH⁻ ⟶ HCO₃⁻</code>, lập thành hệ phương trình kèm điều kiện ghép kết tủa giới hạn với <code>Ba²⁺</code>:</p>
          <div class="math-block">x + y = n(CO₂) &nbsp;&nbsp;và&nbsp;&nbsp; 2x + y = n(OH⁻) &nbsp;⟹&nbsp; x = n(CO₃²⁻) = n(OH⁻) − n(CO₂) &nbsp;;&nbsp; n(BaCO₃↓) = min(n(Ba²⁺) ; n(CO₃²⁻))</div>
          <ul>
            <li>Phương trình <code>x + y = n(CO₂)</code>: Định luật Bảo toàn Nguyên tố Cacbon.</li>
            <li>Phương trình <code>2x + y = n(OH⁻)</code>: tổng số mol <code>OH⁻</code> tiêu thụ để trung hòa hai nấc axit của <code>CO₂</code>.</li>
            <li>Phép lấy <code>min(n(Ba²⁺) ; n(CO₃²⁻))</code>: phản ứng <code>Ba²⁺ + CO₃²⁻ ⟶ BaCO₃↓</code> xảy ra một chiều cho đến khi một trong hai ion hết trước.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Số mol ion <code>CO₃²⁻</code> tạo thành là <code>n(OH⁻) − n(CO₂)</code> và số mol kết tủa bằng giá trị nhỏ hơn giữa <code>n(Ba²⁺)</code> và <code>n(CO₃²⁻)</code>.</p>

          <p><b>Bước 3 (Thay số giải tường minh từng bước &amp; Tính khối lượng kết tủa BaCO₃):</b></p>
          <p>Thay <code>n(OH⁻) = 0.50 mol</code> và <code>n(CO₂) = 0.42 mol</code> vào hệ phương trình để tìm số mol từng anion:</p>
          <div class="math-block">n(CO₃²⁻) = x = 0.50 − 0.42 = 0.08 mol &nbsp;&nbsp;;&nbsp;&nbsp; n(HCO₃⁻) = y = 0.42 − 0.08 = 0.34 mol</div>
          <p>Xét phản ứng tạo kết tủa <code>Ba²⁺ + CO₃²⁻ <span class="chem-arrow"><span class="arr">⟶</span></span> BaCO₃↓</code>, so sánh số mol hai ion tham gia:</p>
          <ul>
            <li>Ta có <code>n(CO₃²⁻) = 0.08 mol &lt; n(Ba²⁺) = 0.15 mol</code> ⇒ Ion <code>CO₃²⁻</code> là chất giới hạn (hết hoàn toàn), còn ion <code>Ba²⁺</code> dư lại trong dung dịch một lượng <code>0.15 − 0.08 = 0.07 mol</code>.</li>
          </ul>
          <div class="math-block">n(BaCO₃↓) = n(CO₃²⁻) = 0.08 mol &nbsp;⟹&nbsp; m = 0.08 mol × 197 g/mol = 15.76 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Lượng kết tủa <code>BaCO₃</code> thu được là <code>0.08 mol</code>, ứng với khối lượng <code>m = 15.76 g</code>.</p>

          <p><b>Bước 4 (Kiểm chứng bằng Bảo toàn Điện tích dung dịch lọc &amp; Kết luận):</b></p>
          <p>Sau khi lọc tách <code>0.08 mol BaCO₃↓</code>, ta kiểm tra sự trung hòa điện và bảo toàn nguyên tố trong phần nước lọc:</p>
          <ul>
            <li>Các cation trong nước lọc: <code>0.20 mol Na⁺</code> và <code>0.15 − 0.08 = 0.07 mol Ba²⁺</code> ⇒ Tổng điện tích dương <code>∑q₊ = 1 × 0.20 + 2 × 0.07 = 0.20 + 0.14 = 0.34 mol</code>.</li>
            <li>Anion duy nhất trong nước lọc (vì <code>CO₃²⁻</code> đã kết tủa hết): <code>0.34 mol HCO₃⁻</code> ⇒ Tổng điện tích âm <code>∑|q₋| = 1 × 0.34 = 0.34 mol</code> (khớp tuyệt đối!).</li>
          </ul>
          <p>Vậy khối lượng kết tủa trắng <code>BaCO₃</code> thu được sau phản ứng là <code>15.76 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Dựng tọa độ 4 mốc gãy khúc của Đồ Thị Hình Thang Cân theo thứ tự nối tiếp):</b></p>
          <p>Khi sục từ từ <code>CO₂</code> vào hỗn hợp <code>0.15 mol Ba(OH)₂ + 0.20 mol NaOH</code>, đồ thị <code>n(BaCO₃↓)</code> đi qua 4 mốc hoành độ <code>n(CO₂)</code> theo đúng trật tự nhiệt động học:<br>
          (1) Đoạn <code>0 → 0.15 mol</code>: <code>CO₂ + Ba(OH)₂ ⟶ BaCO₃↓ + H₂O</code> (kết tủa tăng tuyến tính lên đỉnh cực đại <code>0.15 mol</code>).<br>
          (2) Đoạn <code>0.15 → 0.25 mol</code>: <code>CO₂ + 2NaOH ⟶ Na₂CO₃ + H₂O</code> (tiêu thụ <code>0.10 mol CO₂</code>, kết tủa giữ nguyên <code>0.15 mol</code>).<br>
          (3) Đoạn <code>0.25 → 0.35 mol</code>: <code>CO₂ + Na₂CO₃ + H₂O ⟶ 2NaHCO₃</code> (tiêu thụ tiếp <code>0.10 mol CO₂</code>, kết tủa vẫn đi ngang ở <code>0.15 mol</code> cho tới mốc <code>0.35 = n(OH⁻) − n(Ba²⁺)</code>).<br>
          (4) Đoạn <code>0.35 → 0.50 mol</code>: <code>CO₂ + BaCO₃ + H₂O ⟶ Ba(HCO₃)₂</code> (kết tủa giảm tuyến tính độ dốc <code>−1</code> từ <code>0.15</code> về <code>0</code>).</p>

          <p><b>Bước 2 (Đọc trực tiếp độ hụt kết tủa tại hoành độ n(CO₂) = 0.42 mol trên cạnh bên phải):</b></p>
          <p>Vì <code>0.42 mol</code> nằm trong đoạn dốc xuống <code>(0.35 ; 0.50)</code>, lượng <code>CO₂</code> vượt qua mép phải của đáy nhỏ hình thang (<code>0.35 mol</code>) bằng đúng số mol kết tủa <code>BaCO₃</code> đã bị hòa tan:</p>
          <div class="math-block">n(BaCO₃<sub>bị tan</sub>) = 0.42 − 0.35 = 0.07 mol &nbsp;⟹&nbsp; n(BaCO₃↓<sub>còn</sub>) = 0.15 − 0.07 = 0.08 mol &nbsp;⟹&nbsp; m = 0.08 × 197 = 15.76 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Cách 1 là phương pháp đại số ion tổng quát gọn nhẹ nhất khi tính xuôi một điểm bất kỳ. Ngược lại, việc nắm vững 4 mốc hoành độ <code>[0 ; a ; a + b ; 2a + b]</code> (với <code>a = n(Ba(OH)₂)</code>, <code>b = n(NaOH)</code>) của Hình Thang Cân ở Cách 2 là chìa khóa đọc nhanh mọi bài toán <b>nhận diện đồ thị không cho số liệu chữ</b> trong đề thi vào 10 Chuyên Hóa KHTN, ĐHSP và Lam Sơn!</p>
        `,
        finalAnswerHtml: 'Khối lượng kết tủa <code>BaCO₃</code> thu được là <code>15.76 g</code>.',
        answerCalcHtml: '<code>n(OH⁻) = 2(0.15) + 0.20 = 0.50 mol ⟹ n(CO₃²⁻) = 0.50 − 0.42 = 0.08 mol; n(BaCO₃↓) = min(0.15, 0.08) = 0.08 mol ⟹ m = 0.08 × 197 = 15.76 g</code>.',
        answerVerifyHtml: 'Kiểm chứng trên hình thang cân có 4 mốc <code>[0 ; 0.15 ; 0.35 ; 0.50]</code>: tại <code>n(CO₂) = 0.42 mol</code>, lượng tủa còn lại cách chân phải <code>0.50 − 0.42 = 0.08 mol</code>, nặng <code>0.08 × 197 = 15.76 g</code>; dung dịch chứa <code>0.10 mol NaHCO₃</code> dạng <code>0.20 mol NaHCO₃</code> + <code>0.07 mol Ba(HCO₃)₂</code> (tổng C = <code>0.08 + 0.20 + 0.14 = 0.42 mol</code>).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của Đồ Thị Hình Thang Cân (Kiềm Hỗn Hợp)</div><ul><li><b>Bẫy 1 (Quên tính lượng OH⁻ của NaOH, tưởng kết tủa đã tan sạch):</b> Chỉ lấy <code>n(OH⁻) = 2 × 0.15 = 0.30 mol</code> của riêng <code>Ba(OH)₂</code>, thấy <code>0.42 &gt; 0.30</code> liền kết luận sai <code>m = 0 g</code>! Chính <code>0.20 mol NaOH</code> đã bảo vệ kết tủa <code>BaCO₃</code> trên cả đoạn phẳng từ <code>0.15</code> đến <code>0.35 mol</code>.</li><li><b>Bẫy 2 (Quên bước lấy min với n(Ba²⁺) khi điểm dừng rơi vào đáy nhỏ đi ngang):</b> Ví dụ nếu đề đổi <code>n(CO₂) = 0.30 mol</code> thì <code>n(CO₃²⁻) = 0.50 − 0.30 = 0.20 mol</code>, nhưng lượng kết tủa chỉ tối đa bằng <code>n(Ba²⁺) = 0.15 mol</code> (nếu không lấy <code>min(0.15, 0.20)</code> sẽ tính vượt trần nguyên tố Bari!).</li><li><b>Bẫy 3 (Nhầm phân tử khối BaCO₃ = 197 với BaSO₄ = 233 hoặc CaCO₃ = 100):</b> Nhân nhầm <code>0.08 × 233</code> ra đáp số sai <code>18.64 g</code> hoặc <code>0.08 × 100</code> ra <code>8.0 g</code>.</li></ul>'
      },
      exam3: {
        title: 'Nhỏ Rất Từ Từ Từng Giọt HCl Vào Hỗn Hợp Muối Na₂CO₃ & NaHCO₃',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa PTNK & Chuyên KHTN / IJSO',
        twistSummary: 'Phản ứng nối tiếp 2 giai đoạn: H⁺ bắt buộc chuyển toàn bộ CO₃²⁻ thành HCO₃⁻ (chưa có khí) rồi phần H⁺ còn dư mới đẩy khí CO₂ thoát ra.',
        answerUnit: 'mol',
        answerTolerance: { value: 0.15, relTol: 0.005, absTol: 0.002 },
        answerPlaceholder: 'Nhập số mol khí CO₂ thoát ra (mol)...',
        acceptedAnswers: ['0.15', '3/20'],
        statementHtml: `
          <p>Nhỏ rất từ từ từng giọt dung dịch chứa <code>0.35 mol</code> axit <code>HCl</code> vào cốc đựng dung dịch hỗn hợp gồm <code>0.20 mol</code> <code>Na₂CO₃</code> và <code>0.15 mol</code> <code>NaHCO₃</code> (vừa nhỏ vừa khuấy đều liên tục). Sau khi nhỏ hết lượng axit <code>HCl</code> trên, thu được <code>n</code> mol khí <code>CO₂</code> thoát ra khỏi dung dịch (bỏ qua độ tan của <code>CO₂</code> trong nước).</p>
          <p>Tính số mol khí <code>CO₂</code> (<code>n</code>, theo đơn vị <code>mol</code>) thoát ra.</p>
        `,
        hints: [
          'Khi nhỏ rất từ từ axit <code>H⁺</code> vào vùng đang dư <code>CO₃²⁻</code>, những giọt <code>H⁺</code> đầu tiên <b>chưa thể</b> tạo ngay khí <code>CO₂</code>! Chúng bị <code>CO₃²⁻</code> bắt giữ ở nấc 1: <code>H⁺ + CO₃²⁻ ⟶ HCO₃⁻</code>.',
          'Tính lượng <code>H⁺</code> tiêu tốn hết cho nấc 1 để biến toàn bộ <code>0.20 mol CO₃²⁻</code> thành <code>HCO₃⁻</code>. Sau nấc 1, còn lại bao nhiêu mol <code>H⁺</code> và tổng cộng trong cốc có bao nhiêu mol <code>HCO₃⁻</code>?',
          'Cho phần <code>H⁺</code> còn dư phản ứng tiếp ở nấc 2: <code>H⁺ + HCO₃⁻ ⟶ CO₂↑ + H₂O</code> để tìm số mol khí <code>CO₂</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Tại sao khi <b>nhỏ rất từ từ từng giọt axit <code>HCl</code></b> vào cốc đựng hỗn hợp <code>Na₂CO₃</code> và <code>NaHCO₃</code> (vừa nhỏ vừa khuấy đều), những giọt axit đầu tiên rơi xuống lại <b>hoàn toàn không làm sủi một bọt khí <code>CO₂</code> nào</b>? Đó là vì trong cốc đang ngập tràn ion <code>CO₃²⁻</code> — một bazơ Brønsted mạnh hơn <code>HCO₃⁻</code> gần <code>10 000</code> lần (<code>pK<sub>a2</sub> = 10.33</code> so với <code>pK<sub>a1</sub> = 6.35</code>)! Mọi proton <code>H⁺</code> vừa chạm mặt dung dịch đều bị <code>CO₃²⁻</code> bắt giữ ngay lập tức để biến thành <code>HCO₃⁻</code> (nấc 1). Chỉ sau khi toàn bộ <code>0.20 mol CO₃²⁻</code> đã bị hạ bậc hết xuống <code>HCO₃⁻</code>, lượng <code>H⁺</code> còn dư mới bắt đầu đẩy <code>HCO₃⁻</code> vượt nấc 2 để thoát khí <code>CO₂↑</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Nhận diện trật tự phản ứng nối tiếp 2 nấc):</b> Cụm từ khóa thực nghiệm <i>"nhỏ rất từ từ từng giọt HCl vào dung dịch muối + khuấy đều"</i> xác lập cơ chế <b>nối tiếp</b> (khác hẳn cơ chế đồng thời khi đổ ngược muối vào axit!).</li>
            <li><b>Mở khóa 2 (Trừ "lệ phí đoạn trễ" ở Nấc 1 không sinh khí):</b> Nấc 1 <code>H⁺ + CO₃²⁻ ⟶ HCO₃⁻</code> tiêu thụ hết <code>0.20 mol H⁺</code> (để chuyển toàn bộ <code>0.20 mol CO₃²⁻</code> thành <code>0.20 mol HCO₃⁻</code> mới), làm tổng <code>HCO₃⁻</code> trong cốc tăng lên <code>0.15 + 0.20 = 0.35 mol</code> và lượng <code>H⁺</code> còn lại là <code>0.35 − 0.20 = 0.15 mol</code>.</li>
            <li><b>Mở khóa 3 (Kiểm tra chất giới hạn ở Nấc 2 thoát khí):</b> Cho <code>0.15 mol H⁺</code> còn lại gặp <code>0.35 mol HCO₃⁻</code> theo tỉ lệ <code>1 : 1</code>, thấy <code>H⁺</code> hết trước nên sinh đúng <code>0.15 mol CO₂↑</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Phân ly ion &amp; Thiết lập cơ chế phản ứng nối tiếp):</b></p>
          <ul>
            <li>Dung dịch axit nhỏ từ từ vào cốc: <code>n(HCl) = n(H⁺)<sub>đầu</sub> = 0.35 mol</code> (đi kèm <code>0.35 mol Cl⁻</code>).</li>
            <li>Dung dịch muối trong cốc trước khi nhỏ axit gồm: <code>0.20 mol Na₂CO₃</code> và <code>0.15 mol NaHCO₃</code> ⇒ Phân ly hoàn toàn cho <code>n(CO₃²⁻)<sub>đầu</sub> = 0.20 mol</code>, <code>n(HCO₃⁻)<sub>đầu</sub> = 0.15 mol</code> và tổng <code>n(Na⁺) = 2 × 0.20 + 0.15 = 0.55 mol</code>.</li>
            <li>Do axit <code>H⁺</code> được nhỏ rất từ từ từng giọt kèm khuấy đều vào môi trường đang dư muối cacbonat, phản ứng axit – bazơ tuân theo trật tự bậc phân ly <b>nối tiếp 2 giai đoạn</b>: <code>CO₃²⁻</code> nhận <code>1</code> proton về <code>HCO₃⁻</code> hoàn toàn trước, sau đó <code>HCO₃⁻</code> mới nhận tiếp <code>1</code> proton giải phóng <code>CO₂↑ + H₂O</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Hệ gồm <code>0.35 mol H⁺</code> nhỏ từ từ vào <code>(0.20 mol CO₃²⁻ + 0.15 mol HCO₃⁻)</code> phản ứng nghiêm ngặt theo 2 nấc nối tiếp.</p>

          <p><b>Bước 2 (Phân tích chất giới hạn ở Giai đoạn 1 &amp; Giai đoạn 2 bằng hệ thức chữ):</b></p>
          <p>Ta viết hai phương trình ion thu gọn nối tiếp và kiểm định điều kiện xảy ra từng giai đoạn:</p>
          <div class="math-block">Giai đoạn 1 (chưa thoát khí): &nbsp; H⁺ + CO₃²⁻ <span class="chem-arrow"><span class="arr">⟶</span></span> HCO₃⁻</div>
          <div class="math-block">Giai đoạn 2 (thoát khí CO₂): &nbsp; H⁺<sub>(còn lại)</sub> + HCO₃⁻<sub>(tổng)</sub> <span class="chem-arrow"><span class="arr">⟶</span></span> CO₂↑ + H₂O</div>
          <ul>
            <li>Ở Giai đoạn 1: khi <code>n(H⁺)<sub>đầu</sub> &gt; n(CO₃²⁻)<sub>đầu</sub></code>, toàn bộ <code>CO₃²⁻</code> phản ứng hết; lượng <code>H⁺</code> còn dư chuyển sang Giai đoạn 2 là <code>n(H⁺)<sub>còn</sub> = n(H⁺)<sub>đầu</sub> − n(CO₃²⁻)<sub>đầu</sub></code>.</li>
            <li>Tổng lượng ion hiđrocacbonat có mặt đầu Giai đoạn 2 bằng lượng có sẵn cộng lượng mới sinh ở Giai đoạn 1: <code>n(HCO₃⁻)<sub>tổng</sub> = n(HCO₃⁻)<sub>đầu</sub> + n(CO₃²⁻)<sub>đầu</sub></code>.</li>
            <li>Ở Giai đoạn 2: số mol khí thoát ra được quyết định bởi chất giới hạn <code>n(CO₂↑) = min(n(H⁺)<sub>còn</sub> ; n(HCO₃⁻)<sub>tổng</sub>)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Sau giai đoạn trễ tiêu thụ <code>n(CO₃²⁻)<sub>đầu</sub></code> mol proton, lượng khí thoát ra là <code>min(n(H⁺)<sub>đầu</sub> − n(CO₃²⁻)<sub>đầu</sub> ; n(HCO₃⁻)<sub>đầu</sub> + n(CO₃²⁻)<sub>đầu</sub>)</code>.</p>

          <p><b>Bước 3 (Thay số tường minh không nhảy bước qua từng giai đoạn):</b></p>
          <p><b>Xét Giai đoạn 1:</b> So sánh <code>n(H⁺)<sub>đầu</sub> = 0.35 mol &gt; n(CO₃²⁻)<sub>đầu</sub> = 0.20 mol</code> ⇒ Ion <code>CO₃²⁻</code> hết sạch, tiêu tốn đúng <code>0.20 mol H⁺</code> và sinh thêm <code>0.20 mol HCO₃⁻</code> (ở giai đoạn này có <code>0 mol</code> khí thoát ra). Tính số mol các ion chuyển sang Giai đoạn 2:</p>
          <div class="math-block">n(H⁺)<sub>còn</sub> = 0.35 − 0.20 = 0.15 mol &nbsp;&nbsp;;&nbsp;&nbsp; n(HCO₃⁻)<sub>tổng</sub> = 0.15 + 0.20 = 0.35 mol</div>
          <p><b>Xét Giai đoạn 2:</b> So sánh số mol hai ion tham gia phản ứng sinh khí <code>H⁺ + HCO₃⁻ ⟶ CO₂↑ + H₂O</code>, ta thấy <code>0.15 mol &lt; 0.35 mol</code> ⇒ Ion <code>H⁺</code> là chất giới hạn (phản ứng hết), còn <code>HCO₃⁻</code> dư lại <code>0.35 − 0.15 = 0.20 mol</code>:</p>
          <div class="math-block">n(CO₂↑) = n(H⁺)<sub>còn</sub> = 0.15 mol</div>
          <p>✅ <b>Chốt Bước 3:</b> Số mol khí <code>CO₂</code> thoát ra khỏi dung dịch là <code>n = 0.15 mol</code>.</p>

          <p><b>Bước 4 (Kiểm chứng bằng Bảo toàn Nguyên tố Cacbon, Bảo toàn Điện tích &amp; Kết luận):</b></p>
          <p>Ta kiểm tra bảng cân bằng vật chất và điện tích của toàn bộ hệ sau khi ngừng nhỏ axit:</p>
          <ul>
            <li><b>Bảo toàn Nguyên tố Cacbon:</b> Tổng Cacbon ban đầu là <code>0.20 + 0.15 = 0.35 mol</code>; sau phản ứng nằm trong <code>0.15 mol CO₂↑</code> thoát ra và <code>0.20 mol HCO₃⁻</code> còn dư trong dung dịch (<code>0.15 + 0.20 = 0.35 mol</code>, khớp 100%).</li>
            <li><b>Bảo toàn Điện tích dung dịch cuối:</b> Cation duy nhất là <code>0.55 mol Na⁺</code>; các anion gồm <code>0.35 mol Cl⁻</code> và <code>0.20 mol HCO₃⁻</code> dư ⇒ <code>0.35 + 0.20 = 0.55 mol</code> (trung hòa điện hoàn hảo!).</li>
          </ul>
          <p>Vậy số mol khí <code>CO₂</code> thoát ra là <code>0.15 mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập 2 mốc biên của Đồ Thị Thoát Khí CO₂ Theo Lượng H⁺ Nhỏ Vào):</b></p>
          <p>Trên mặt phẳng tọa độ <code>[n(H⁺) ; n(CO₂↑)]</code>, đồ thị là đường gấp khúc 3 đoạn: (1) Đoạn nằm ngang bằng <code>0</code> (đoạn trễ không khí) từ <code>0</code> đến mốc <code>n(H⁺)<sub>trễ</sub> = n(CO₃²⁻) = 0.20 mol</code>; (2) Đoạn tăng tuyến tính độ dốc <code>+1</code> từ mốc <code>0.20 mol</code> đến mốc bão hòa toàn bộ cacbon <code>n(H⁺)<sub>bão hòa</sub> = 2n(CO₃²⁻) + n(HCO₃⁻) = 2 × 0.20 + 0.15 = 0.55 mol</code>; (3) Từ <code>0.55 mol</code> trở đi đồ thị nằm ngang ở trần cực đại <code>∑n(C) = 0.35 mol</code>.</p>

          <p><b>Bước 2 (Kiểm tra điều kiện kẹp khoảng và áp dụng thẳng phương trình đoạn dốc +1):</b></p>
          <p>Vì lượng axit đề cho <code>n(H⁺) = 0.35 mol</code> thỏa mãn bất đẳng thức kẹp chặt giữa hai mốc <code>0.20 &lt; 0.35 &lt; 0.55</code>, điểm dừng nằm chính giữa đoạn thẳng dốc <code>+1</code>:</p>
          <div class="math-block">0.20 &lt; n(H⁺) = 0.35 &lt; 0.55 &nbsp;⟹&nbsp; n(CO₂↑) = n(H⁺) − n(CO₃²⁻) = 0.35 − 0.20 = 0.15 mol</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Công thức đồ thị dịch pha <code>n(CO₂↑) = n(H⁺) − n(CO₃²⁻)</code> (kèm điều kiện kẹp <code>n(CO₃²⁻) ≤ n(H⁺) ≤ 2n(CO₃²⁻) + n(HCO₃⁻)</code>) của Cách 2 đáng giá ngàn vàng trong các bài toán ngược (như Bài 4 ngay sau đây!): chỉ cần biết lượng <code>H⁺</code> và lượng <code>CO₂</code> thoát ra là trừ một phép tính tìm ra ngay <code>n(CO₃²⁻) = n(H⁺) − n(CO₂)</code> mà không hề phụ thuộc vào lượng <code>HCO₃⁻</code> ban đầu!</p>
        `,
        finalAnswerHtml: 'Số mol khí <code>CO₂</code> thoát ra khỏi dung dịch là <code>0.15 mol</code>.',
        answerCalcHtml: '<code>Nấc 1: 0.20 mol CO₃²⁻ tiêu tốn 0.20 mol H⁺ tạo 0.20 mol HCO₃⁻ (0 mol khí); Nấc 2: n(H⁺<sub>còn</sub>) = 0.35 − 0.20 = 0.15 mol &lt; n(HCO₃⁻<sub>tổng</sub>) = 0.35 mol ⟹ n(CO₂↑) = 0.15 mol</code>.',
        answerVerifyHtml: 'Kiểm tra hai mốc biên đồ thị: cần <code>0.20 mol H⁺</code> để qua đoạn trễ và <code>2(0.20) + 0.15 = 0.55 mol H⁺</code> để đuổi sạch hết <code>0.35 mol C</code>; tại <code>0.35 mol H⁺</code> thoát <code>0.15 mol CO₂</code> và để lại dung dịch gồm <code>0.35 mol NaCl + 0.20 mol NaHCO₃</code> (bảo toàn <code>0.55 mol Na</code> và <code>0.35 mol C</code>).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển khi nhỏ từ từ Axit vào Hỗn Hợp Muối Cacbonat</div><ul><li><b>Bẫy 1 (Viết phản ứng gộp Na₂CO₃ + 2HCl → CO₂↑ ngay từ đầu):</b> Tưởng <code>Na₂CO₃</code> phản ứng thẳng ra khí <code>CO₂</code> trước nên lấy <code>0.35 ÷ 2</code> dẫn tới đáp số sai <code>0.175 mol</code>, hoặc cho <code>NaHCO₃</code> phản ứng thoát khí trước dẫn tới đáp số sai <code>0.15 + (0.20 ÷ 2) = 0.25 mol</code>!</li><li><b>Bẫy 2 (Áp dụng nhầm cơ chế phản ứng đồng thời của chiều đổ ngược lại):</b> Lập tỉ lệ đồng thời <code>0.35 ÷ (2 × 0.20 + 0.15) = 7/11</code> rồi nhân <code>0.35</code> dẫn tới đáp số sai <code>0.2227 mol</code>! Nhớ kỹ: nhỏ <b>axit vào muối</b> là nối tiếp 2 nấc; nhỏ <b>muối vào axit</b> mới là đồng thời.</li><li><b>Bẫy 3 (Quên kiểm tra trần bão hòa Cacbon trong các đề axit dư):</b> Nếu đề cho <code>n(HCl) = 0.60 mol</code> mà áp máy móc <code>n(H⁺) − n(CO₃²⁻) = 0.60 − 0.20 = 0.40 mol</code> là vượt quá tổng nguyên tử Cacbon trong cốc (<code>0.35 mol</code>)!</li></ul>'
      },
      exam4: {
        title: 'Đối Chiếu Đảo Chiều Nhỏ Từ Từ: Axit Vào Muối vs Muối Vào Axit',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & HSG Hóa 9 Cấp Thành Phố',
        twistSummary: 'Giải mã ẩn số mol muối từ Thí nghiệm 1 (cơ chế nối tiếp) rồi tính lượng khí CO₂ ở Thí nghiệm 2 khi đảo thứ tự đổ (cơ chế đồng thời theo tỉ lệ mol cố định).',
        answerUnit: 'mol',
        answerTolerance: { value: 0.18, relTol: 0.005, absTol: 0.002 },
        answerPlaceholder: 'Nhập số mol khí CO₂ thoát ra ở Thí nghiệm 2 (mol)...',
        acceptedAnswers: ['0.18', '9/50'],
        statementHtml: `
          <p>Dung dịch <code>X</code> chứa <code>a</code> mol <code>K₂CO₃</code> và <code>0.08 mol</code> <code>KHCO₃</code>. Thực hiện hai thí nghiệm độc lập với cùng lượng dung dịch <code>X</code> như trên và cùng lượng dung dịch chứa <code>0.30 mol</code> <code>HCl</code>:</p>
          <ul>
            <li><b>Thí nghiệm 1:</b> Nhỏ rất từ từ từng giọt dung dịch chứa <code>0.30 mol</code> <code>HCl</code> vào dung dịch <code>X</code> (khuấy đều) đến hết thì thu được <code>0.14 mol</code> khí <code>CO₂</code>; thêm tiếp dung dịch <code>Ba(OH)₂</code> vào dung dịch sau phản ứng vẫn thấy xuất hiện kết tủa trắng.</li>
            <li><b>Thí nghiệm 2:</b> Đảo ngược thứ tự — nhỏ rất từ từ từng giọt dung dịch <code>X</code> vào cốc đựng sẵn dung dịch chứa <code>0.30 mol</code> <code>HCl</code> (khuấy đều) đến hết thì thu được <code>y</code> mol khí <code>CO₂</code>.</li>
          </ul>
          <p>Tính giá trị <code>y</code> (số mol khí <code>CO₂</code> thoát ra ở Thí nghiệm 2, theo đơn vị <code>mol</code>).</p>
        `,
        hints: [
          'Ở Thí nghiệm 1, chi tiết "thêm tiếp <code>Ba(OH)₂</code> vẫn có kết tủa trắng" khẳng định trong dung dịch sau TN1 vẫn còn dư <code>HCO₃⁻</code>, tức là <code>0.30 mol HCl</code> đã phản ứng hết! Áp dụng ngay <code>n(CO₂)₁ = n(H⁺) − a</code> để tìm <code>a</code>.',
          'Ở Thí nghiệm 2 (nhỏ từ từ <code>X</code> vào biển axit <code>HCl</code> đang rất dư!): mỗi giọt dung dịch <code>X</code> rơi xuống đều bị <code>H⁺</code> dư tấn công tạo khí <code>CO₂</code> <b>ngay lập tức</b> cho cả hai muối đồng thời theo đúng tỉ lệ mol <code>a : 0.08</code> của chúng trong <code>X</code>!',
          'Đặt phần dung dịch <code>X</code> đã phản ứng tới lúc vừa hết <code>0.30 mol HCl</code> là <code>k</code> (<code>0 &lt; k &lt; 1</code>): giải phương trình bảo toàn <code>H⁺</code> là <code>2(ak) + 1(0.08k) = 0.30</code> để tìm <code>k</code> rồi suy ra <code>y</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán "song kiếm hợp bích" phân hóa điểm 9.5–10 kinh điển nhất trong các đề thi vào 10 Chuyên Hóa: cùng một dung dịch muối <code>X (a mol K₂CO₃ + 0.08 mol KHCO₃)</code> và cùng một dung dịch chứa <code>0.30 mol HCl</code>, nhưng chỉ đảo tay cầm ống nhỏ giọt giữa hai thí nghiệm là bản chất động học phân tử đảo ngược hoàn toàn! Ở <b>Thí nghiệm 1</b> (nhỏ từng giọt axit lạc vào biển muối), phản ứng đi <b>nối tiếp 2 nấc</b> có đoạn trễ không thoát khí dài <code>a</code> mol. Ngược lại ở <b>Thí nghiệm 2</b> (nhỏ từng giọt hỗn hợp muối lạc vào biển axit <code>H⁺</code> đang dư áp đảo), cả hai ion <code>CO₃²⁻</code> và <code>HCO₃⁻</code> nằm trong mỗi giọt rơi xuống đều bị <code>H⁺</code> bao vây chuyển hóa <b>đồng thời ngay lập tức</b> thành khí <code>CO₂↑</code> theo đúng tỉ lệ nồng độ gốc <code>a : 0.08</code> của chúng trong lọ <code>X</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Dùng phép thử Ba(OH)₂ khóa trạng thái axit hết ở TN1 &amp; Giải tìm a):</b> Sau TN1 thêm <code>Ba(OH)₂</code> vẫn có kết tủa trắng (<code>BaCO₃↓</code>) chứng tỏ dung dịch sau TN1 còn dư <code>HCO₃⁻</code> (tức <code>0.30 mol HCl</code> đã hết sạch!). Áp dụng cơ chế nối tiếp <code>0.14 = 0.30 − a ⟹ a = 0.16 mol K₂CO₃</code>.</li>
            <li><b>Mở khóa 2 (Thiết lập hệ số phần phản ứng đồng thời k cho TN2):</b> Trong lọ <code>X</code> bây giờ đã biết có <code>0.16 mol CO₃²⁻</code> và <code>0.08 mol HCO₃⁻</code> (cần tối đa <code>2 × 0.16 + 0.08 = 0.40 mol H⁺ &gt; 0.30 mol</code> nên ở TN2 axit <code>HCl</code> cũng hết trước tại tỉ phần <code>k ∈ (0, 1)</code> của dung dịch <code>X</code>).</li>
            <li><b>Mở khóa 3 (Giải k từ bảo toàn proton H⁺ và suy ra lượng khí y):</b> Từ <code>0.32k + 0.08k = 0.30 ⟹ k = 0.75</code>, suy ra <code>75%</code> lượng muối trong <code>X</code> đã hóa khí tạo <code>y = (0.16 + 0.08) × 0.75 = 0.18 mol CO₂</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện hai thí nghiệm &amp; Biện luận định tính phép thử Ba(OH)₂ ở TN1):</b></p>
          <ul>
            <li>Dung dịch muối <code>X</code> chứa: <code>n(CO₃²⁻) = a mol</code> và <code>n(HCO₃⁻) = 0.08 mol</code>. Lượng axit dùng như nhau ở cả hai thí nghiệm độc lập: <code>n(HCl) = n(H⁺) = 0.30 mol</code>.</li>
            <li><b>Phân tích Thí nghiệm 1 (nhỏ từ từ <code>H⁺</code> vào <code>X</code>):</b> Thu được <code>n(CO₂)₁ = 0.14 mol</code>. Khi thêm tiếp dung dịch <code>Ba(OH)₂</code> vào dung dịch sau TN1 thấy xuất hiện kết tủa trắng <code>BaCO₃↓</code> (do phản ứng <code>HCO₃⁻ + OH⁻ ⟶ CO₃²⁻ + H₂O</code> và <code>Ba²⁺ + CO₃²⁻ ⟶ BaCO₃↓</code>). Hiện tượng này chứng minh đanh thép rằng trong dung dịch sau TN1 <b>vẫn còn dư muối cacbonat axit <code>HCO₃⁻</code></b>, đồng nghĩa toàn bộ <code>0.30 mol H⁺</code> đã phản ứng hết <code>100%</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Ở Thí nghiệm 1, phản ứng diễn ra theo cơ chế <b>nối tiếp 2 nấc</b> và <code>0.30 mol HCl</code> là chất hết hoàn toàn.</p>

          <p><b>Bước 2 (Thiết lập phương trình nối tiếp cho TN1 &amp; Mô hình phản ứng đồng thời tỉ phần k cho TN2):</b></p>
          <p>Ở <b>Thí nghiệm 1</b>, do <code>H⁺</code> hết ở nấc 2 sau khi đã chuyển toàn bộ <code>a mol CO₃²⁻</code> thành <code>HCO₃⁻</code> ở nấc 1, lượng khí thoát ra tuân theo hệ thức nối tiếp:</p>
          <div class="math-block">n(CO₂)₁ = n(H⁺) − a &nbsp;⟹&nbsp; a = n(H⁺) − n(CO₂)₁</div>
          <p>Ở <b>Thí nghiệm 2 (nhỏ rất từ từ <code>X</code> vào cốc đựng sẵn <code>0.30 mol HCl</code>)</b>, mỗi giọt dung dịch <code>X</code> rơi vào môi trường dư <code>H⁺</code> đều phản ứng trọn vẹn tạo khí <code>CO₂</code> <b>đồng thời</b> theo đúng tỉ lệ mol <code>a : 0.08</code>. Gọi <code>k</code> (<code>0 &lt; k ≤ 1</code>) là phần tỉ lệ của dung dịch <code>X</code> đã nhỏ xuống và phản ứng vừa hết với <code>0.30 mol H⁺</code>:</p>
          <div class="math-block">ak CO₃²⁻ + 2ak H⁺ <span class="chem-arrow"><span class="arr">⟶</span></span> ak CO₂↑ + ak H₂O &nbsp;&nbsp;;&nbsp;&nbsp; 0.08k HCO₃⁻ + 0.08k H⁺ <span class="chem-arrow"><span class="arr">⟶</span></span> 0.08k CO₂↑ + 0.08k H₂O</div>
          <ul>
            <li>Phương trình bảo toàn <code>H⁺</code> tiêu thụ ở TN2: <code>(2a + 0.08) × k = n(H⁺) = 0.30</code>.</li>
            <li>Tổng số mol khí <code>CO₂</code> sinh ra ở TN2: <code>y = (a + 0.08) × k</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Tìm <code>a = n(H⁺) − n(CO₂)₁</code> từ TN1, sau đó giải <code>k = 0.30 ÷ (2a + 0.08)</code> (kiểm tra <code>k ≤ 1</code>) để tính <code>y = (a + 0.08)k</code> ở TN2.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tìm y):</b></p>
          <p>Giải phương trình Thí nghiệm 1 tìm ẩn <code>a</code>:</p>
          <div class="math-block">a = 0.30 − 0.14 = 0.16 mol K₂CO₃</div>
          <p>(Kiểm tra tính tự nhất quán ở TN1: sau nấc 1 có <code>0.16 + 0.08 = 0.24 mol HCO₃⁻</code>, thoát <code>0.14 mol CO₂</code> ở nấc 2 nên còn dư <code>0.24 − 0.14 = 0.10 mol HCO₃⁻ &gt; 0</code> tạo kết tủa với <code>Ba(OH)₂</code>, hoàn toàn chính xác!). Thay <code>a = 0.16 mol</code> vào phương trình bảo toàn <code>H⁺</code> của Thí nghiệm 2:</p>
          <div class="math-block">(2 × 0.16 + 0.08) × k = 0.30 &nbsp;⟺&nbsp; (0.32 + 0.08) × k = 0.30 &nbsp;⟺&nbsp; 0.40k = 0.30 &nbsp;⟹&nbsp; k = <span class="m-frac"><span class="num">0.30</span><span class="den">0.40</span></span> = 0.75</div>
          <p>Vì <code>k = 0.75 &lt; 1</code> nên đúng là axit <code>HCl</code> hết khi mới nhỏ được <code>75%</code> dung dịch <code>X</code> (<code>25%</code> dung dịch <code>X</code> nhỏ thêm sau đó không còn axit để sinh khí). Thay <code>k = 0.75</code> tính số mol khí <code>CO₂</code> ở Thí nghiệm 2:</p>
          <div class="math-block">y = (0.16 + 0.08) × 0.75 = 0.24 × <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> = 0.18 mol</div>
          <p>✅ <b>Chốt Bước 3:</b> Lượng khí <code>CO₂</code> thoát ra ở Thí nghiệm 2 là <code>y = 0.18 mol</code>.</p>

          <p><b>Bước 4 (Kiểm chứng bảng cân bằng thành phần cuối ở TN2, Ý nghĩa thực nghiệm &amp; Kết luận):</b></p>
          <p>Ta kiểm tra bảo toàn nguyên tố và điện tích trong cốc sau khi nhỏ hết <code>100%</code> dung dịch <code>X</code> ở Thí nghiệm 2:</p>
          <ul>
            <li>Phần <code>25%</code> dung dịch <code>X</code> còn dư sau khi <code>HCl</code> cạn gồm: <code>0.25 × 0.16 = 0.04 mol K₂CO₃</code> và <code>0.25 × 0.08 = 0.02 mol KHCO₃</code>, nằm chung với <code>0.30 mol KCl</code> mới tạo thành.</li>
            <li>Bảo toàn Kali: <code>2(0.04) + 0.02 + 0.30 = 0.40 mol = 2(0.16) + 0.08</code>; Bảo toàn Cacbon: <code>0.18 (CO₂↑) + 0.04 + 0.02 = 0.24 mol = 0.16 + 0.08</code> (khớp 100%!).</li>
            <li>Nhận xét thực nghiệm tuyệt đẹp: <code>y = 0.18 mol &gt; 0.14 mol</code> (và sủi bọt ngay từ giọt đầu tiên!), giải thích vì sao ta nhận biết được lọ <code>HCl</code> và lọ <code>K₂CO₃</code> mà không cần bất kỳ thuốc thử ngoài nào!</li>
          </ul>
          <p>Vậy giá trị của <code>y</code> là <code>0.18 mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Số Proton Tiêu Thụ Trung Bình trên 1 nguyên tử Cacbon của dung dịch X):</b></p>
          <p>Sau khi tìm được <code>a = 0.16 mol</code> từ TN1, ta coi toàn bộ hỗn hợp muối trong dung dịch <code>X</code> như một hợp chất cacbonat tương đương đồng nhất. Toàn bộ dung dịch <code>X</code> chứa tổng số mol nguyên tử Cacbon là <code>∑n(C) = 0.16 + 0.08 = 0.24 mol</code> và cần tổng số mol proton cực đại để hóa khí hoàn toàn là <code>∑n(H⁺)<sub>max</sub> = 2 × 0.16 + 1 × 0.08 = 0.40 mol</code>.</p>

          <p><b>Bước 2 (Tính thẳng lượng khí CO₂ ở TN2 từ hiệu suất chuyển hóa proton trung bình):</b></p>
          <p>Khi nhỏ từ từ <code>X</code> vào môi trường dư <code>H⁺</code> (phản ứng đồng thời giữ nguyên tỉ lệ <code>2 : 1</code> giữa hai muối trong từng giọt), trung bình cứ tiêu tốn <code>0.40 mol H⁺</code> thì giải phóng <code>0.24 mol CO₂</code>. Vì lượng axit thực tế chỉ có <code>0.30 mol &lt; 0.40 mol</code> (<code>H⁺</code> là chất giới hạn), lượng khí <code>CO₂</code> sinh ra tỉ lệ thuận trực tiếp:</p>
          <div class="math-block"><span class="m-frac"><span class="num">y</span><span class="den">n(H⁺)</span></span> = <span class="m-frac"><span class="num">∑n(C)</span><span class="den">∑n(H⁺)<sub>max</sub></span></span> = <span class="m-frac"><span class="num">0.24</span><span class="den">0.40</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">5</span></span> &nbsp;⟹&nbsp; y = <span class="m-frac"><span class="num">3</span><span class="den">5</span></span> × 0.30 = 0.18 mol</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Tỉ số bất biến <code>y = n(H⁺) × [∑n(C) ÷ ∑n(H⁺)<sub>max</sub>]</code> của Cách 2 thực chất là phép khử ẩn trung gian <code>k</code> của Cách 1, cho phép nhẩm nghiệm trong 5 giây và mở rộng tức thì cho dung dịch <code>X</code> chứa hỗn hợp phức tạp gồm cả <code>4</code> muối <code>Na₂CO₃, K₂CO₃, NaHCO₃, KHCO₃</code> (chỉ cần biết tổng mol <code>CO₃²⁻</code> và tổng mol <code>HCO₃⁻</code>)!</p>
        `,
        finalAnswerHtml: 'Số mol khí <code>CO₂</code> thoát ra ở Thí nghiệm 2 là <code>y = 0.18 mol</code> (lớn hơn hẳn <code>0.14 mol</code> của Thí nghiệm 1!).',
        answerCalcHtml: '<code>TN1 (nối tiếp, HCl hết): a = 0.30 − 0.14 = 0.16 mol K₂CO₃; TN2 (đồng thời): k = 0.30 ÷ [2(0.16) + 0.08] = 0.75 &lt; 1 ⟹ y = (0.16 + 0.08) × 0.75 = 0.18 mol</code>.',
        answerVerifyHtml: 'Kiểm chứng hai chiều: ở TN1 thoát <code>0.14 mol CO₂</code> (còn <code>0.10 mol KHCO₃</code> tạo <code>BaCO₃↓</code> với <code>Ba(OH)₂</code>); ở TN2 cứ <code>5 mol H⁺</code> giải phóng <code>2 + 1 = 3 mol CO₂</code> từ cặp <code>(2 K₂CO₃ : 1 KHCO₃)</code> nên <code>0.30 mol H⁺</code> giải phóng chính xác <code>(3/5) × 0.30 = 0.18 mol CO₂</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy phân loại điểm 10 trong bài toán Đảo Chiều Nhỏ Từ Từ</div><ul><li><b>Bẫy 1 (Ngộ nhận hai thí nghiệm cho cùng một lượng khí CO₂):</b> Nghĩ đơn giản "cùng lượng chất đầu trộn vào nhau thì ra cùng lượng sản phẩm" nên điền ngay đáp số sai <code>y = 0.14 mol</code>! Khi chất tham gia thiếu (<code>HCl</code> thiếu), <b>thứ tự pha trộn quyết định đường đi động học</b> và làm thay đổi hẳn tỉ lệ sản phẩm.</li><li><b>Bẫy 2 (Bỏ qua vai trò khóa nghiệm của Ba(OH)₂ ở Thí nghiệm 1):</b> Nếu không chú ý chi tiết kết tủa với <code>Ba(OH)₂</code> mà giải trường hợp <code>HCl</code> dư ở TN1 (<code>a + 0.08 = 0.14 ⟹ a = 0.06 mol</code>), khi đó <code>2a + 0.08 = 0.20 &lt; 0.30</code> nên sang TN2 axit vẫn dư và ra đáp số sai <code>0.14 mol</code>.</li><li><b>Bẫy 3 (Quên kiểm tra điều kiện k ≤ 1 ở Thí nghiệm 2 trong đề biến thể):</b> Công thức <code>y = n(H⁺) × ∑n(C) ÷ ∑n(H⁺)<sub>max</sub></code> chỉ áp dụng khi <code>n(H⁺) ≤ ∑n(H⁺)<sub>max</sub></code> (tức <code>k ≤ 1</code>); nếu lượng <code>HCl</code> lớn hơn <code>0.40 mol</code> thì <code>y</code> bị chặn trên tại <code>∑n(C) = 0.24 mol</code>!</li></ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 204: ĐỒ THỊ KẾT TỦA LƯỠNG TÍNH Al(OH)₃ & BẢO TOÀN ĐIỆN TÍCH
       ====================================================================== */
    {
      id: 204,
      grade: 2,
      domain: 'analyt',
      curriculumRank: 5,
      traditions: ['vn', 'ru_eu'],
      topic: 'Chuyên đề 05: Đồ Thị Kết Tủa Lưỡng Tính Al(OH)₃ & Bảo Toàn Điện Tích',
      shortTitle: 'Đồ Thị Kết Tủa Lưỡng Tính Al(OH)₃ & Bảo Toàn Điện Tích',
      title: 'Đồ Thị Tam Giác Lệch 3 : 1 Khi Nhỏ Kiềm NaOH Vào Dung Dịch Muối AlCl₃',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & Chuyên ĐHSP / IJSO',
      stars: 4,
      vizId: 'chem_204_al3graph',
      vizTitle: 'Đồ Thị Kết Tủa Lưỡng Tính Al(OH)₃ Theo n(OH⁻) / n(H⁺) & Cân Bằng Điện Tích Ion',
      vizGuideHtml: 'Kéo thanh trượt số mol NaOH (hoặc HCl) nhỏ vào cốc để quan sát đồ thị tam giác lệch 3 : 1 (hoặc 1 : 3) và sự hòa tan kết tủa keo trắng Al(OH)₃.',
      answerUnit: 'mol',
      answerTolerance: { value: 0.65, relTol: 0.005, absTol: 0.005 },
      answerPlaceholder: 'Nhập số mol NaOH đã dùng ở nhánh hòa tan kết tủa (mol)...',
      acceptedAnswers: ['0.65', '13/20'],
      statementHtml: `
        <p>Nhỏ từ từ dung dịch <code>NaOH</code> vào cốc đựng dung dịch chứa <code>0.20 mol</code> <code>AlCl₃</code> khuấy đều liên tục. Khi kết tủa keo trắng <code>Al(OH)₃</code> đạt cực đại rồi bị hòa tan bớt một phần (tạo muối aluminat tan <code>NaAlO₂</code>), người ta dừng nhỏ <code>NaOH</code>, lọc lấy phần kết tủa còn lại rửa sạch và làm khô nhẹ cân được <code>11.7 g</code> <code>Al(OH)₃</code>. Cho nguyên tử khối: <code>H = 1, O = 16, Na = 23, Al = 27, Cl = 35.5</code>.</p>
        <p>Tính số mol <code>NaOH</code> (theo đơn vị <code>mol</code>) đã nhỏ vào cốc.</p>
      `,
      hints: [
        'Phân tử khối của <code>Al(OH)₃</code> là <code>27 + 3 × 17 = 78 g/mol</code> ⇒ Số mol kết tủa còn lại là <code>11.7 ÷ 78 = 0.15 mol</code>.',
        'Chú ý độ dốc hai sườn của đồ thị <code>Al(OH)₃</code> <b>không đối xứng</b>: cần <code>3 OH⁻</code> mới tạo được <code>1 Al(OH)₃↓</code>, nhưng chỉ cần thêm <code>1 OH⁻</code> là đã hòa tan mất <code>1 Al(OH)₃↓</code>!',
        'Áp dụng công thức nhánh phải (lượng kiềm lớn nhất): <code>n(OH⁻) = 4 × n(Al³⁺) − n(↓)</code>, hoặc dùng Bảo toàn Điện tích cho dung dịch lọc chứa <code>Na⁺, Cl⁻, AlO₂⁻</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Hiđroxit nhôm <code>Al(OH)₃</code> là một hiđroxit lưỡng tính điển hình: khi nhỏ kiềm mạnh <code>NaOH</code> vào dung dịch muối <code>AlCl₃</code>, ban đầu kết tủa keo trắng xuất hiện tăng dần đến cực đại, sau đó chính kiềm <code>NaOH</code> nhỏ thêm lại đóng vai trò bazơ hòa tan kết tủa <code>Al(OH)₃</code> thành muối aluminat tan <code>NaAlO₂</code> (hay phức hiđroxo <code>Na[Al(OH)₄]</code>). Điểm khác biệt sống còn so với đồ thị <code>CO₂ + Ca(OH)₂</code> là đồ thị <code>n(Al(OH)₃↓)</code> theo <code>n(OH⁻)</code> là một <b>tam giác lệch bất đối xứng tỉ lệ đáy <code>3 : 1</code></b>: phải tốn tới <code>3 mol OH⁻</code> mới dựng lên được <code>1 mol Al(OH)₃↓</code>, nhưng chỉ cần thêm <b><code>1 mol OH⁻</code></b> là đã phá tan mất <code>1 mol Al(OH)₃↓</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Đổi khối lượng kết tủa keo trắng sang số mol &amp; So sánh đỉnh cực đại):</b> Phân tử khối <code>M(Al(OH)₃) = 27 + 3 × 17 = 78 g/mol</code> ⇒ Số mol kết tủa còn lại là <code>11.7 ÷ 78 = 0.15 mol</code>, nhỏ hơn mức kết tủa cực đại <code>n(AlCl₃) = 0.20 mol</code>.</li>
          <li><b>Mở khóa 2 (Tách hai chặng phản ứng nối tiếp ở nhánh kiềm hòa tan tủa):</b> Chặng 1 kết tủa toàn bộ <code>0.20 mol Al³⁺</code> tiêu tốn <code>3 × 0.20 = 0.60 mol OH⁻</code>; Chặng 2 hòa tan bớt <code>0.20 − 0.15 = 0.05 mol</code> kết tủa tiêu tốn thêm đúng <code>1 × 0.05 = 0.05 mol OH⁻</code>.</li>
          <li><b>Mở khóa 3 (Tổng hợp và đối chiếu bằng Định luật Bảo toàn Điện tích):</b> Cộng hai chặng thu được <code>n(NaOH) = 0.60 + 0.05 = 0.65 mol</code>, kiểm chứng chéo với dung dịch nước lọc chứa <code>(Na⁺ ; Cl⁻, AlO₂⁻)</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Cơ chế nối tiếp đồ thị 3 : 1 ★',
          title: 'Tính lượng OH⁻ qua hai giai đoạn tạo kết tủa cực đại và hòa tan một phần Al(OH)₃',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Tính khối lượng mol Al(OH)₃ &amp; Xác định miền phản ứng):</b></p>
            <ul>
              <li>Dung dịch muối nhôm ban đầu: <code>n(AlCl₃) = 0.20 mol</code> ⇒ Điện ly hoàn toàn cho <code>n(Al³⁺) = 0.20 mol</code> và <code>n(Cl⁻) = 3 × 0.20 = 0.60 mol</code>.</li>
              <li>Khối lượng kết tủa keo trắng thu được sau khi lọc và làm khô nhẹ: <code>m(Al(OH)₃↓) = 11.7 g</code>. Với <code>M(Al(OH)₃) = 27 + 3 × (16 + 1) = 78 g/mol</code>, số mol kết tủa còn lại là <code>n(↓) = 11.7 ÷ 78 = 0.15 mol</code>.</li>
              <li>Theo giả thiết, kết tủa đã đạt mức cực đại (<code>n<sub>max</sub> = n(Al³⁺) = 0.20 mol</code>) rồi bị hòa tan bớt một phần tạo muối tan <code>NaAlO₂</code>, chứng tỏ điểm dừng nằm ở <b>nhánh phải (nhánh hòa tan kết tủa)</b> của đồ thị tam giác lệch <code>3 : 1</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Phản ứng dừng ở nhánh hòa tan một phần kết tủa với <code>n(Al³⁺) = 0.20 mol</code> và <code>n(Al(OH)₃↓)<sub>còn</sub> = 0.15 mol</code>.</p>

            <p><b>Bước 2 (Thiết lập phương trình ion nối tiếp 2 giai đoạn &amp; Rút ra hệ thức chữ nhánh phải):</b></p>
            <p>Tại nhánh hòa tan một phần kết tủa, quá trình tương tác giữa ion <code>OH⁻</code> và <code>Al³⁺</code> diễn ra qua hai phản ứng ion thu gọn nối tiếp nhau:</p>
            <div class="math-block">(1) Al³⁺ + 3OH⁻ <span class="chem-arrow"><span class="arr">⟶</span></span> Al(OH)₃↓ &nbsp;&nbsp;;&nbsp;&nbsp; (2) Al(OH)₃ + OH⁻ <span class="chem-arrow"><span class="arr">⟶</span></span> AlO₂⁻ + 2H₂O</div>
            <p>Cộng lượng ion <code>OH⁻</code> tiêu thụ ở cả hai giai đoạn (trong đó lượng kết tủa bị hòa tan ở giai đoạn 2 là <code>Δn(↓) = n(Al³⁺) − n(↓)</code>), ta thiết lập công thức chữ tổng quát cho nhánh phải:</p>
            <div class="math-block">n(OH⁻) = 3 × n(Al³⁺) + 1 × [n(Al³⁺) − n(↓)] = 4 × n(Al³⁺) − n(↓)</div>
            <ul>
              <li>Hạng tử <code>3 × n(Al³⁺)</code>: số mol <code>OH⁻</code> cần để đưa toàn bộ <code>Al³⁺</code> lên đỉnh kết tủa cực đại.</li>
              <li>Hạng tử <code>[n(Al³⁺) − n(↓)]</code>: số mol <code>OH⁻</code> cần thêm để hòa tan phần kết tủa bị hụt đi (tỉ lệ <code>1 : 1</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Trên sườn phải của đồ thị tam giác lệch <code>3 : 1</code>, tổng số mol kiềm thỏa mãn <code>n(NaOH) = n(OH⁻) = 4n(Al³⁺) − n(↓)</code>.</p>

            <p><b>Bước 3 (Thay số tường minh không nhảy bước &amp; Tính số mol NaOH đã dùng):</b></p>
            <p>Tính riêng lượng <code>OH⁻</code> ở từng giai đoạn rồi cộng tổng (hoặc thay trực tiếp vào hệ thức chữ vừa chứng minh):</p>
            <ul>
              <li>Ở giai đoạn (1): tạo <code>0.20 mol Al(OH)₃↓</code> cực đại tiêu tốn <code>n₁(OH⁻) = 3 × 0.20 = 0.60 mol</code>.</li>
              <li>Ở giai đoạn (2): lượng kết tủa bị hòa tan là <code>0.20 − 0.15 = 0.05 mol</code>, tiêu tốn thêm <code>n₂(OH⁻) = 1 × 0.05 = 0.05 mol</code>.</li>
            </ul>
            <div class="math-block">n(NaOH) = n(OH⁻) = 0.60 + 0.05 = 4 × 0.20 − <span class="m-frac"><span class="num">11.7</span><span class="den">78</span></span> = 0.80 − 0.15 = 0.65 mol</div>
            <p>✅ <b>Chốt Bước 3:</b> Số mol <code>NaOH</code> đã nhỏ vào cốc là <code>0.65 mol</code>.</p>

            <p><b>Bước 4 (Thử lại tỉ số OH⁻/Al³⁺, Kiểm tra Bảo toàn Khối lượng toàn hệ &amp; Kết luận):</b></p>
            <p>Kiểm chứng tính tự nhất quán của nghiệm <code>n(NaOH) = 0.65 mol</code> với toàn bộ hệ phản ứng:</p>
            <ul>
              <li>Tỉ số tỉ lượng: <code>T = n(OH⁻) ÷ n(Al³⁺) = 0.65 ÷ 0.20 = 3.25</code>. Vì <code>3 &lt; 3.25 &lt; 4</code> nên hệ nằm chuẩn xác trên nhánh hòa tan một phần kết tủa (tạo <code>0.15 mol Al(OH)₃↓</code> và <code>0.05 mol NaAlO₂</code>).</li>
              <li>Bảo toàn Khối lượng toàn phương trình: vế trái <code>0.20 mol AlCl₃ (26.70 g) + 0.65 mol NaOH (26.00 g) = 52.70 g</code>; vế phải <code>0.15 mol Al(OH)₃ (11.70 g) + 0.60 mol NaCl (35.10 g) + 0.05 mol NaAlO₂ (4.10 g) + 0.10 mol H₂O (1.80 g) = 52.70 g</code> (khớp tuyệt đối <code>100%</code>!).</li>
            </ul>
            <p>Vậy số mol <code>NaOH</code> đã nhỏ vào cốc là <code>0.65 mol</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Bảo Toàn Điện Tích dung dịch nước lọc',
          title: 'Phương pháp bất biến trạng thái cuối không cần nhớ công thức đồ thị 4a − n(↓)',
          bodyHtml: `
            <p><b>Bước 1 (Xác định danh sách đầy đủ các ion tồn tại trong dung dịch sau khi lọc kết tủa):</b></p>
            <p>Sau khi lọc bỏ <code>0.15 mol Al(OH)₃↓</code> ở nhánh phải, vì phản ứng đang dừng ở trạng thái hòa tan dở dang kết tủa nên cả hai ion đối kháng với <code>Al(OH)₃</code> là <code>Al³⁺</code> (đã kết tủa hết từ trước đỉnh) và <code>OH⁻</code> tự do (vừa hết để hòa tan tủa) đều bằng <code>0</code>! Dung dịch nước lọc trong suốt chỉ chứa đúng <b>3 loại ion</b>: cation <code>Na⁺</code>, anion <code>Cl⁻</code> và anion aluminat <code>AlO₂⁻</code>.</p>

            <p><b>Bước 2 (Áp dụng Bảo toàn Nguyên tố Cl, Al kết hợp Định luật Bảo toàn Điện tích):</b></p>
            <p>Theo Bảo toàn Nguyên tố Clo: <code>n(Cl⁻) = 3 × n(AlCl₃) = 3 × 0.20 = 0.60 mol</code>. Theo Bảo toàn Nguyên tố Nhôm: lượng nhôm chuyển vào pha lỏng dạng <code>AlO₂⁻</code> là <code>n(AlO₂⁻) = 0.20 − 0.15 = 0.05 mol</code>. Áp dụng Định luật Bảo toàn Điện tích (<code>∑q₊n₊ = ∑|q₋|n₋</code>) cho dung dịch trung hòa:</p>
            <div class="math-block">1 × n(Na⁺) = 1 × n(Cl⁻) + 1 × n(AlO₂⁻) = 0.60 + 0.05 = 0.65 mol &nbsp;⟹&nbsp; n(NaOH) = n(Na⁺) = 0.65 mol</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
            <p>Phương pháp Bảo toàn Điện tích ở Cách 2 là "tấm khiên bất bại" trong phòng thi Chuyên Hóa và IJSO: học sinh không bao giờ sợ nhầm công thức giữa <code>4a − n(↓)</code> với <code>4a − 3n(↓)</code>, và dù đề bài có trộn lẫn <code>HCl, H₂SO₄, AlCl₃, Al₂(SO₄)₃</code> với hỗn hợp <code>NaOH, KOH</code> thì chỉ cần cân bằng tổng điện tích dương – âm của dung dịch lọc là ra kết quả ngay trên 1 dòng!</p>
          `
        }
      ],
      finalAnswerHtml: 'Số mol <code>NaOH</code> đã nhỏ vào cốc là <code>0.65 mol</code>.',
      answerCalcHtml: '<code>n(Al(OH)₃↓) = 11.7 ÷ 78 = 0.15 mol (&lt; 0.20 mol); Nhánh hòa tan bớt kết tủa: n(NaOH) = 4 × n(Al³⁺) − n(↓) = 4 × 0.20 − 0.15 = 0.65 mol</code>.',
      answerVerifyHtml: 'Kiểm chứng hai nghiệm của đồ thị tam giác lệch 3 : 1: nhánh trái (kiềm thiếu, còn <code>0.05 mol AlCl₃</code> dư) cần <code>3 × 0.15 = 0.45 mol NaOH</code>; đỉnh cực đại cần <code>0.60 mol</code>; nhánh phải (tạo <code>0.05 mol NaAlO₂</code>) cần <code>0.65 mol NaOH</code>; tan sạch kết tủa tại <code>0.80 mol</code>.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm Kết Tủa Lưỡng Tính Al(OH)₃ thường gặp</div><ul><li><b>Bẫy 1 (Áp nhầm công thức tam giác cân của bài toán CO₂):</b> Tưởng hai sườn đồ thị của <code>Al(OH)₃</code> cũng đối xứng <code>1 : 1</code> quanh đỉnh <code>0.60 mol</code> nên lấy <code>2 × 0.60 − 0.15</code> dẫn tới đáp số sai <code>1.05 mol</code> (ở <code>0.80 mol NaOH</code> kết tủa đã tan sạch từ lâu!).</li><li><b>Bẫy 2 (Lấy nhầm nghiệm nhánh trái khi AlCl₃ còn dư):</b> Nhân máy móc <code>n(NaOH) = 3 × n(↓) = 3 × 0.15</code> dẫn tới đáp số sai <code>0.45 mol</code> (bỏ qua giả thiết kết tủa đã đạt cực đại rồi bị hòa tan bớt một phần).</li><li><b>Bẫy 3 (Nhớ sai phân tử khối của Al(OH)₃):</b> Tính nhầm <code>M(Al(OH)₃)</code> thành <code>27 + 17 = 44</code> hoặc <code>27 + 3 × 16 + 1 = 76</code> thay vì <code>27 + 3 × 17 = 78 g/mol</code>.</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Phương pháp <b>Bảo toàn Điện tích</b> cho dung dịch lọc sau phản ứng là chiếc chìa khóa vàng giải gọn mọi bài toán hỗn hợp 2–3 axit trộn với 2–3 muối nhôm/kẽm và 2–3 bazơ mà không bao giờ sợ nhớ nhầm công thức!</p>',
      exam2: {
        title: 'Nhỏ Từ Từ NaOH Vào Hỗn Hợp Axit HCl & Muối AlCl₃ (Đồ Thị Dịch Trục)',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa Hà Nội – Amsterdam & Chuyên PTNK',
        twistSummary: 'Có thêm đoạn trễ trên trục hoành do OH⁻ phải trung hòa hết axit mạnh H⁺ trước khi bắt đầu kết tủa Al³⁺.',
        answerUnit: 'mL',
        answerTolerance: { value: 370, relTol: 0.005, absTol: 0.5 },
        answerPlaceholder: 'Nhập thể tích V lớn nhất của dung dịch NaOH 2.0 M (mL)...',
        acceptedAnswers: ['370'],
        statementHtml: `
          <p>Nhỏ từ từ dung dịch <code>NaOH</code> nồng độ <code>2.0 M</code> vào cốc đựng dung dịch hỗn hợp chứa <code>0.12 mol</code> <code>HCl</code> và <code>0.18 mol</code> <code>AlCl₃</code>. Để sau phản ứng thu được đúng <code>0.10 mol</code> kết tủa <code>Al(OH)₃</code> đồng thời thể tích dung dịch <code>NaOH</code> đã dùng đạt giá trị <b>lớn nhất</b>, người ta cần nhỏ vào cốc <code>V</code> mL dung dịch <code>NaOH</code> <code>2.0 M</code>.</p>
          <p>Tính thể tích <code>V</code> (theo đơn vị <code>mL</code>) của dung dịch <code>NaOH</code> <code>2.0 M</code> cần dùng.</p>
        `,
        hints: [
          'Khi nhỏ <code>OH⁻</code> vào hỗn hợp chứa cả <code>H⁺</code> và <code>Al³⁺</code>, phản ứng trung hòa <code>H⁺ + OH⁻ ⟶ H₂O</code> luôn được ưu tiên xảy ra hoàn toàn trước tiên (tiêu tốn <code>0.12 mol OH⁻</code>)!',
          'Để thể tích <code>NaOH</code> đạt giá trị <b>lớn nhất</b> mà vẫn còn <code>0.10 mol</code> kết tủa, điểm dừng phải nằm ở nhánh phải (nhánh hòa tan một phần kết tủa cực đại).',
          'Cộng lượng <code>OH⁻</code> trung hòa axit với <code>4 × n(Al³⁺) − n(↓)</code> (hoặc bảo toàn điện tích dung dịch lọc chứa <code>Na⁺, Cl⁻, AlO₂⁻</code>), sau đó chia cho <code>2.0 M</code> đổi ra <code>mL</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi trong cốc dung dịch có mặt đồng thời cả axit mạnh <code>HCl (0.12 mol)</code> lẫn muối nhôm <code>AlCl₃ (0.18 mol)</code>, những giọt kiềm <code>NaOH</code> đầu tiên nhỏ vào sẽ ưu tiên phản ứng với ion nào trước? Theo trật tự axit – bazơ nhiệt động học, phản ứng trung hòa <code>H⁺ + OH⁻ ⟶ H₂O</code> luôn chiến thắng tuyệt đối: bởi vì giả sử một cụm <code>Al(OH)₃</code> vừa chớm hình thành cục bộ khi xung quanh vẫn còn <code>H⁺</code> tự do, chính <code>H⁺</code> sẽ hòa tan nó ngay lập tức (<code>Al(OH)₃ + 3H⁺ ⟶ Al³⁺ + 3H₂O</code>)! Trên đồ thị, <code>0.12 mol HCl</code> tạo ra một <b>đoạn trễ nằm ngang dài <code>0.12 mol</code></b>, tức là tịnh tiến toàn bộ tam giác lệch <code>3 : 1</code> sang bên phải một đoạn <code>0.12 mol</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Định vị giá trị V<sub>max</sub> trên nhánh phải đồ thị dịch trục):</b> Để thu được <code>0.10 mol &lt; 0.18 mol</code> kết tủa mà thể tích dung dịch <code>NaOH</code> đạt <b>lớn nhất</b>, quá trình bắt buộc phải đi hết cả 3 chặng: trung hòa sạch <code>H⁺</code> → kết tủa cực đại <code>0.18 mol Al(OH)₃</code> → hòa tan bớt <code>0.18 − 0.10 = 0.08 mol</code> kết tủa.</li>
            <li><b>Mở khóa 2 (Cộng tổng lượng OH⁻ qua 3 chặng hoặc khóa 1 dòng bằng Bảo toàn Điện tích):</b> Tổng số mol <code>NaOH</code> lớn nhất bằng <code>0.12 + 3(0.18) + (0.18 − 0.10) = 0.74 mol</code> (hoặc <code>n(Na⁺) = n(Cl⁻) + n(AlO₂⁻) = 0.66 + 0.08 = 0.74 mol</code>).</li>
            <li><b>Mở khóa 3 (Quy đổi chuẩn xác từ số mol và nồng độ 2.0 M sang đơn vị mL):</b> Chia <code>0.74 mol</code> cho <code>2.0 mol/L</code> được <code>0.370 L</code>, nhân hệ số đổi đơn vị <code>1000 mL/L</code> chốt <code>V = 370 mL</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi hệ đơn vị thể tích &amp; Phân tích điều kiện V lớn nhất):</b></p>
          <ul>
            <li>Dung dịch hỗn hợp ban đầu trong cốc chứa: <code>n(HCl) = 0.12 mol</code> và <code>n(AlCl₃) = 0.18 mol</code> ⇒ Điện ly hoàn toàn cho <code>n(H⁺) = 0.12 mol</code>, <code>n(Al³⁺) = 0.18 mol</code> và tổng lượng ion clorua <code>n(Cl⁻) = 0.12 + 3 × 0.18 = 0.66 mol</code>.</li>
            <li>Dung dịch kiềm nhỏ từ từ vào cốc có nồng độ mol: <code>C<sub>M</sub>(NaOH) = 2.0 M = 2.0 mol/L</code> (lưu ý hệ số quy đổi đơn vị chuẩn: <code>1 L = 1000 mL</code>).</li>
            <li>Mục tiêu sau phản ứng: thu được <code>n(Al(OH)₃↓) = 0.10 mol</code> (nhỏ hơn mức cực đại <code>0.18 mol</code>) với thể tích <code>V</code> của dung dịch <code>NaOH</code> đạt giá trị <b>lớn nhất</b> (<code>V<sub>max</sub></code> tương ứng với <code>n(NaOH)<sub>max</sub></code> ở nhánh hòa tan một phần kết tủa).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Điểm dừng cần tìm nằm ở nhánh phải của đồ thị dịch trục, nơi <code>H⁺</code> và <code>Al³⁺</code> đã hết, còn lại <code>0.10 mol Al(OH)₃↓</code> và một phần nhôm đã tan thành <code>AlO₂⁻</code>.</p>

          <p><b>Bước 2 (Thiết lập trật tự 3 phản ứng ion nối tiếp &amp; Công thức chữ tường minh):</b></p>
          <p>Khi nhỏ từ từ ion <code>OH⁻</code> vào dung dịch chứa đồng thời <code>H⁺</code> và <code>Al³⁺</code> cho tới nhánh hòa tan bớt kết tủa, ba phản ứng ion thu gọn xảy ra theo trật tự ưu tiên nghiêm ngặt:</p>
          <div class="math-block">(1) H⁺ + OH⁻ <span class="chem-arrow"><span class="arr">⟶</span></span> H₂O &nbsp;;&nbsp; (2) Al³⁺ + 3OH⁻ <span class="chem-arrow"><span class="arr">⟶</span></span> Al(OH)₃↓ &nbsp;;&nbsp; (3) Al(OH)₃ + OH⁻ <span class="chem-arrow"><span class="arr">⟶</span></span> AlO₂⁻ + 2H₂O</div>
          <p>Cộng tổng số mol <code>OH⁻</code> tiêu tốn qua cả 3 giai đoạn và liên hệ với thể tích <code>V</code> (tính theo đơn vị <code>mL</code>), ta có hệ thức chữ:</p>
          <div class="math-block">n(OH⁻)<sub>max</sub> = n(H⁺) + 3n(Al³⁺) + [n(Al³⁺) − n(↓)] = n(H⁺) + 4n(Al³⁺) − n(↓) &nbsp;;&nbsp; V = <span class="m-frac"><span class="num">n(OH⁻)<sub>max</sub></span><span class="den">C<sub>M</sub></span></span> × 1000</div>
          <ul>
            <li><code>n(H⁺)</code>: lượng <code>OH⁻</code> dùng cho đoạn trễ trung hòa axit mạnh (chưa có kết tủa).</li>
            <li><code>4n(Al³⁺) − n(↓)</code>: tổng lượng <code>OH⁻</code> tạo kết tủa cực đại rồi hòa tan bớt để còn lại đúng <code>n(↓)</code> mol kết tủa.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Số mol kiềm cực đại được tính bởi <code>n(NaOH)<sub>max</sub> = n(H⁺) + 4n(Al³⁺) − n(↓)</code> và <code>V (mL) = [n(NaOH)<sub>max</sub> ÷ 2.0] × 1000</code>.</p>

          <p><b>Bước 3 (Biến đổi tuần tự không nhảy bước &amp; Thay số kèm đơn vị chuẩn xác):</b></p>
          <p>Thay <code>n(H⁺) = 0.12 mol</code>, <code>n(Al³⁺) = 0.18 mol</code> và <code>n(↓) = 0.10 mol</code> vào công thức tính số mol <code>NaOH</code> lớn nhất:</p>
          <div class="math-block">n(NaOH)<sub>max</sub> = 0.12 + 4 × 0.18 − 0.10 = 0.12 + 0.72 − 0.10 = 0.84 − 0.10 = 0.74 mol</div>
          <p>(Kiểm tra từng chặng: <code>0.12 mol</code> trung hòa <code>HCl</code> + <code>0.54 mol</code> tạo <code>0.18 mol ↓</code> + <code>0.08 mol</code> hòa tan <code>0.08 mol ↓</code> = <code>0.74 mol</code>). Tính thể tích dung dịch <code>NaOH 2.0 M</code> và đổi từ <code>L</code> sang <code>mL</code>:</p>
          <div class="math-block">V<sub>max</sub> = <span class="m-frac"><span class="num">0.74 mol</span><span class="den">2.0 mol/L</span></span> = 0.370 L = 0.370 × 1000 mL = 370 mL</div>
          <p>✅ <b>Chốt Bước 3:</b> Thể tích lớn nhất của dung dịch <code>NaOH 2.0 M</code> cần dùng là <code>370 mL</code>.</p>

          <p><b>Bước 4 (Đối chiếu nghiệm nhỏ nhất nhánh trái, Kiểm tra giới hạn đồ thị &amp; Kết luận):</b></p>
          <p>Ta đặt kết quả vừa tìm vào bức tranh toàn cảnh của cả 4 mốc trên đồ thị để kiểm chứng:</p>
          <ul>
            <li>Từ <code>0</code> đến <code>60 mL</code> (<code>0.12 mol</code>): trung hòa <code>HCl</code>, chưa có kết tủa.</li>
            <li>Tại nhánh trái (giá trị nhỏ nhất cho <code>0.10 mol ↓</code>): <code>n(NaOH)<sub>min</sub> = 0.12 + 3 × 0.10 = 0.42 mol ⟹ V<sub>min</sub> = 210 mL</code>.</li>
            <li>Tại đỉnh cực đại (<code>0.18 mol ↓</code>): <code>n(NaOH) = 0.12 + 0.54 = 0.66 mol ⟹ V = 330 mL</code>.</li>
            <li>Tại nhánh phải (giá trị lớn nhất cho <code>0.10 mol ↓</code>): <code>V<sub>max</sub> = 370 mL &gt; 330 mL &gt; 210 mL</code> (và nhỏ hơn mốc tan sạch tủa <code>0.84 mol ⟹ 420 mL</code>, hoàn toàn hợp lý!).</li>
          </ul>
          <p>Vậy thể tích <code>V</code> lớn nhất của dung dịch <code>NaOH 2.0 M</code> cần nhỏ vào cốc là <code>370 mL</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Xét trạng thái cuối cùng của dung dịch nước lọc bằng Bảo Toàn Nguyên Tố):</b></p>
          <p>Không cần quan tâm thứ tự 3 phản ứng trung gian diễn ra như thế nào, ta nhìn thẳng vào dung dịch nước lọc sau khi tách <code>0.10 mol Al(OH)₃↓</code> ở thời điểm <code>V<sub>max</sub></code>: toàn bộ <code>H⁺</code> và <code>Al³⁺</code> đã hết, lượng nhôm tan tồn tại dưới dạng <code>AlO₂⁻</code> với <code>n(AlO₂⁻) = 0.18 − 0.10 = 0.08 mol</code>; toàn bộ nguyên tố Clo nằm nguyên dưới dạng ion <code>Cl⁻</code> với <code>n(Cl⁻) = 0.12 + 3 × 0.18 = 0.66 mol</code>.</p>

          <p><b>Bước 2 (Áp dụng Định luật Bảo Toàn Điện Tích tìm thẳng n(Na⁺) và V<sub>max</sub>):</b></p>
          <p>Dung dịch nước lọc trung hòa điện chỉ chứa một cation duy nhất là <code>Na⁺</code> cân bằng với hai anion <code>Cl⁻</code> và <code>AlO₂⁻</code>:</p>
          <div class="math-block">n(NaOH)<sub>max</sub> = n(Na⁺) = n(Cl⁻) + n(AlO₂⁻) = 0.66 + 0.08 = 0.74 mol &nbsp;⟹&nbsp; V<sub>max</sub> = <span class="m-frac"><span class="num">0.74</span><span class="den">2.0</span></span> × 1000 = 370 mL</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Hãy xem sự kỳ diệu của Cách 2: nếu bạn lỡ quên cộng đoạn trễ <code>0.12 mol HCl</code> ở Cách 1 (tính ra <code>0.62 mol NaOH</code>), chỉ cần liếc mắt sang tổng <code>n(Cl⁻) = 0.66 mol</code> của Cách 2 là phát hiện ra ngay sai lầm vì riêng lượng <code>Na⁺</code> đi kèm để trung hòa <code>Cl⁻</code> đã phải ít nhất bằng <code>0.66 mol</code> rồi! Trong phòng thi Chuyên Hóa, dùng Bảo toàn Điện tích luôn ngắn hơn một nửa thời gian và an toàn tuyệt đối.</p>
        `,
        finalAnswerHtml: 'Thể tích lớn nhất của dung dịch <code>NaOH</code> <code>2.0 M</code> cần dùng là <code>370 mL</code>.',
        answerCalcHtml: '<code>n(Cl⁻) = 0.12 + 3(0.18) = 0.66 mol; n(AlO₂⁻) = 0.18 − 0.10 = 0.08 mol ⟹ n(NaOH)<sub>max</sub> = 0.66 + 0.08 = 0.74 mol ⟹ V = (0.74 ÷ 2.0) × 1000 = 370 mL</code>.',
        answerVerifyHtml: 'Kiểm chứng hai cách độc lập: theo 3 chặng nối tiếp <code>0.12 + 3(0.18) + (0.18 − 0.10) = 0.74 mol</code> trùng khít với Bảo toàn Điện tích <code>0.66 + 0.08 = 0.74 mol</code>; nồng độ thực tế <code>0.74 mol ÷ 0.370 L = 2.0 M</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của Đồ Thị Dịch Trục (HCl + AlCl₃ + NaOH)</div><ul><li><b>Bẫy 1 (Quên cộng 0.12 mol NaOH trung hòa axit HCl ở cửa đầu tiên):</b> Áp máy móc công thức <code>4n(Al³⁺) − n(↓) = 4(0.18) − 0.10 = 0.62 mol</code> rồi chia <code>2.0 M</code> dẫn tới đáp số sai <code>310 mL</code>!</li><li><b>Bẫy 2 (Tính nhầm sang nhánh thể tích nhỏ nhất V<sub>min</sub>):</b> Đọc lướt chữ <b>"lớn nhất"</b> nên tính ở nhánh trái <code>n(NaOH)<sub>min</sub> = 0.12 + 3(0.10) = 0.42 mol</code>, dẫn tới đáp số sai <code>210 mL</code>.</li><li><b>Bẫy 3 (Quên đổi đơn vị từ Lít sang Mililít):</b> Tính đúng <code>V = 0.74 ÷ 2.0 = 0.37 L</code> nhưng quên nhân <code>1000</code> để khớp đơn vị <code>mL</code> của ô trả lời, điền đáp số sai <code>0.37</code>!</li></ul>'
      },
      exam3: {
        title: 'Đồ Thị Tam Giác Đảo Lệch 1 : 3 Khi Nhỏ Axit HCl Vào NaOH & NaAlO₂',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Lam Sơn & HSG Hóa 9 Cấp Tỉnh / Mendeleev',
        twistSummary: 'Đảo ngược hệ: cần 1 H⁺ để kết tủa 1 AlO₂⁻ thành Al(OH)₃↓, nhưng cần tới 3 H⁺ để hòa tan 1 Al(OH)₃↓ về Al³⁺!',
        answerUnit: 'mol',
        answerTolerance: { value: 0.58, relTol: 0.005, absTol: 0.004 },
        answerPlaceholder: 'Nhập số mol HCl lớn nhất thỏa mãn (mol)...',
        acceptedAnswers: ['0.58', '29/50'],
        statementHtml: `
          <p>Nhỏ từ từ dung dịch axit <code>HCl</code> vào cốc đựng dung dịch hỗn hợp gồm <code>0.10 mol</code> <code>NaOH</code> và <code>0.24 mol</code> <code>NaAlO₂</code>. Ban đầu chưa có kết tủa (do <code>H⁺</code> trung hòa <code>OH⁻</code> tự do), sau đó kết tủa keo trắng <code>Al(OH)₃</code> tăng nhanh lên cực đại rồi tan dần trong axit <code>HCl</code> dư tạo muối <code>AlCl₃</code>. Biết sau khi dừng nhỏ axit, thu được đúng <code>12.48 g</code> kết tủa <code>Al(OH)₃</code> và lượng <code>HCl</code> đã dùng là <b>lớn nhất</b>. Cho nguyên tử khối: <code>H = 1, O = 16, Na = 23, Al = 27, Cl = 35.5</code>.</p>
          <p>Tính số mol <code>HCl</code> lớn nhất (theo đơn vị <code>mol</code>) đã nhỏ vào cốc.</p>
        `,
        hints: [
          'Tính số mol kết tủa còn lại: <code>n(Al(OH)₃) = 12.48 ÷ 78 = 0.16 mol</code> (nhỏ hơn kết tủa cực đại <code>0.24 mol</code>).',
          'Cẩn thận sự đảo ngược tỉ lệ <code>1 : 3</code> so với bài muối nhôm! Ở đây: tạo tủa chỉ cần <code>1 H⁺</code> (<code>H⁺ + AlO₂⁻ + H₂O ⟶ Al(OH)₃↓</code>), nhưng hòa tan <code>1 mol</code> tủa cần tới <b><code>3 H⁺</code></b> (<code>Al(OH)₃ + 3H⁺ ⟶ Al³⁺ + 3H₂O</code>)!',
          'Áp dụng Bảo toàn Điện tích cho dung dịch cuối ở nhánh axit hòa tan tủa (chứa <code>Na⁺, Al³⁺, Cl⁻</code>) hoặc công thức <code>n(H⁺)<sub>max</sub> = n(OH⁻) + 4n(AlO₂⁻) − 3n(↓)</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi đảo ngược hệ phản ứng — nhỏ từ từ axit mạnh <code>HCl</code> vào cốc chứa kiềm tự do <code>NaOH (0.10 mol)</code> và muối aluminat <code>NaAlO₂ (0.24 mol)</code> — hình dáng đồ thị kết tủa <code>Al(OH)₃</code> bị <b>lật gương</b> thành một <b>tam giác lệch tỉ lệ đáy <code>1 : 3</code></b>! Vì sao lại đảo từ <code>3 : 1</code> thành <code>1 : 3</code>? Bởi vì từ <code>AlO₂⁻</code> về <code>Al(OH)₃↓</code> chỉ cần gắn thêm <b><code>1</code> proton <code>H⁺</code></b> (sườn trái dựng đứng rất nhanh!), nhưng để hòa tan <code>1</code> phân tử <code>Al(OH)₃↓</code> sang cation <code>Al³⁺</code> thì phải cần tới <b><code>3</code> proton <code>H⁺</code></b> (sườn phải thoải dài gấp ba lần!). Bất kỳ ai bê nguyên công thức <code>4a − n(↓)</code> của bài <code>AlCl₃</code> sang đây mà quên hệ số <code>3</code> trong <code>4a − 3n(↓)</code> đều sập bẫy ngay lập tức!</p>
          <ol>
            <li><b>Mở khóa 1 (Đổi khối lượng kết tủa sang số mol &amp; Tính lượng kết tủa đã bị axit hòa tan):</b> Số mol kết tủa còn lại là <code>n(↓) = 12.48 ÷ 78 = 0.16 mol</code> (nhỏ hơn đỉnh cực đại <code>n(NaAlO₂) = 0.24 mol</code>) ⇒ Để lượng <code>HCl</code> đạt <b>lớn nhất</b>, axit đã hòa tan mất <code>0.24 − 0.16 = 0.08 mol Al(OH)₃↓</code>.</li>
            <li><b>Mở khóa 2 (Cộng số mol H⁺ qua 3 giai đoạn nối tiếp với hệ số hòa tan gấp 3):</b> Trung hòa <code>0.10 mol NaOH</code> tốn <code>0.10 mol H⁺</code>; tạo tối đa <code>0.24 mol ↓</code> tốn <code>1 × 0.24 = 0.24 mol H⁺</code>; hòa tan <code>0.08 mol ↓</code> tốn <code>3 × 0.08 = 0.24 mol H⁺</code> ⇒ Tổng <code>0.58 mol HCl</code>.</li>
            <li><b>Mở khóa 3 (Khóa chéo bằng Bảo toàn Điện tích dung dịch lọc):</b> Trong nước lọc chứa <code>0.34 mol Na⁺</code> và <code>0.08 mol Al³⁺</code>, tổng điện tích dương là <code>0.34 + 3 × 0.08 = 0.58 mol = n(Cl⁻)</code> — không thể nào sai hệ số <code>3</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Tính số mol kết tủa còn lại &amp; Xác định trạng thái nhánh phải):</b></p>
          <ul>
            <li>Dung dịch hỗn hợp trong cốc ban đầu gồm: <code>0.10 mol NaOH</code> và <code>0.24 mol NaAlO₂</code> ⇒ Phân ly hoàn toàn cho <code>n(OH⁻) = 0.10 mol</code>, <code>n(AlO₂⁻) = 0.24 mol</code> và tổng <code>n(Na⁺) = 0.10 + 0.24 = 0.34 mol</code>.</li>
            <li>Khối lượng kết tủa keo trắng thu được: <code>m(Al(OH)₃↓) = 12.48 g</code>; chia cho <code>M(Al(OH)₃) = 27 + 3 × (16 + 1) = 78 g/mol</code> được số mol kết tủa còn lại là <code>n(↓) = 12.48 ÷ 78 = 0.16 mol</code>.</li>
            <li>Vì <code>0.16 mol &lt; n<sub>max</sub> = 0.24 mol</code> và đề yêu cầu lượng <code>HCl</code> đã dùng là <b>lớn nhất</b>, quá trình đã vượt qua đỉnh kết tủa cực đại sang <b>nhánh axit hòa tan một phần kết tủa</b> tạo muối <code>AlCl₃</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Tại thời điểm dừng (nhánh phải), còn lại <code>0.16 mol Al(OH)₃↓</code> và đã có <code>0.24 − 0.16 = 0.08 mol</code> kết tủa bị axit hòa tan thành <code>Al³⁺</code>.</p>

          <p><b>Bước 2 (Thiết lập 3 giai đoạn phản ứng ion nối tiếp trên Đồ Thị Đảo Lệch 1 : 3):</b></p>
          <p>Khi nhỏ từ từ ion <code>H⁺</code> vào hỗn hợp chứa bazơ mạnh <code>OH⁻</code> và bazơ liên hợp yếu hơn <code>AlO₂⁻</code> cho tới nhánh hòa tan bớt kết tủa, ba phản ứng ion thu gọn xảy ra nối tiếp theo trật tự:</p>
          <div class="math-block">(1) H⁺ + OH⁻ <span class="chem-arrow"><span class="arr">⟶</span></span> H₂O &nbsp;;&nbsp; (2) H⁺ + AlO₂⁻ + H₂O <span class="chem-arrow"><span class="arr">⟶</span></span> Al(OH)₃↓ &nbsp;;&nbsp; (3) Al(OH)₃ + 3H⁺ <span class="chem-arrow"><span class="arr">⟶</span></span> Al³⁺ + 3H₂O</div>
          <p>Cộng tổng số mol <code>H⁺</code> tiêu tốn ở cả ba giai đoạn (chú ý hệ số tỉ lượng <b><code>3</code></b> ở phương trình hòa tan số 3!), ta thiết lập công thức chữ tường minh cho nhánh phải:</p>
          <div class="math-block">n(HCl)<sub>max</sub> = n(H⁺)<sub>max</sub> = n(OH⁻) + 1 × n(AlO₂⁻) + 3 × [n(AlO₂⁻) − n(↓)] = n(OH⁻) + 4n(AlO₂⁻) − 3n(↓)</div>
          <ul>
            <li><code>n(OH⁻)</code>: đoạn trễ trung hòa kiềm tự do ban đầu.</li>
            <li><code>1 × n(AlO₂⁻)</code>: lượng <code>H⁺</code> tạo kết tủa cực đại theo tỉ lệ <code>1 : 1</code>.</li>
            <li><code>3 × [n(AlO₂⁻) − n(↓)]</code>: lượng <code>H⁺</code> hòa tan bớt phần kết tủa bị hụt đi theo tỉ lệ <code>3 H⁺ : 1 Al(OH)₃</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hệ thức chuẩn xác cho nhánh axit hòa tan một phần kết tủa từ muối aluminat là <code>n(HCl)<sub>max</sub> = n(OH⁻) + 4n(AlO₂⁻) − 3n(↓)</code>.</p>

          <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước &amp; Tìm n(HCl) lớn nhất):</b></p>
          <p>Tính tường minh lượng <code>H⁺</code> ở từng giai đoạn (và đối chiếu trực tiếp với công thức thu gọn):</p>
          <ul>
            <li>Giai đoạn (1) trung hòa <code>0.10 mol OH⁻</code>: <code>n₁(H⁺) = 0.10 mol</code>.</li>
            <li>Giai đoạn (2) kết tủa cực đại <code>0.24 mol AlO₂⁻</code>: <code>n₂(H⁺) = 0.24 mol</code>.</li>
            <li>Giai đoạn (3) hòa tan <code>0.24 − 0.16 = 0.08 mol Al(OH)₃↓</code>: <code>n₃(H⁺) = 3 × 0.08 = 0.24 mol</code>.</li>
          </ul>
          <div class="math-block">n(HCl)<sub>max</sub> = 0.10 + 0.24 + 0.24 = 0.10 + 4 × 0.24 − 3 × 0.16 = 0.10 + 0.96 − 0.48 = 0.58 mol</div>
          <p>✅ <b>Chốt Bước 3:</b> Số mol axit <code>HCl</code> lớn nhất đã nhỏ vào cốc là <code>0.58 mol</code>.</p>

          <p><b>Bước 4 (Thử lại các mốc biên của đồ thị 1 : 3, Kiểm tra thành phần muối &amp; Kết luận):</b></p>
          <p>Đối chiếu 4 mốc hoành độ đặc trưng trên toàn bộ đồ thị <code>n(↓)</code> theo <code>n(HCl)</code>:</p>
          <ul>
            <li>Mốc bắt đầu có kết tủa: <code>0.10 mol</code>; nhánh trái (lượng <code>HCl</code> nhỏ nhất cho <code>0.16 mol ↓</code>): <code>n(HCl)<sub>min</sub> = 0.10 + 1 × 0.16 = 0.26 mol</code>.</li>
            <li>Đỉnh kết tủa cực đại (<code>0.24 mol ↓</code>): <code>0.10 + 0.24 = 0.34 mol</code>; nhánh phải: <code>0.58 mol</code>; mốc tan sạch hoàn toàn kết tủa: <code>0.10 + 4 × 0.24 = 1.06 mol</code>.</li>
            <li>Thứ tự <code>0.10 &lt; 0.26 &lt; 0.34 &lt; 0.58 &lt; 1.06</code> hoàn toàn nhất quán; dung dịch cuối chứa <code>0.34 mol NaCl</code> và <code>0.08 mol AlCl₃</code> (tổng Clo = <code>0.34 + 3 × 0.08 = 0.58 mol</code>!).</li>
          </ul>
          <p>Vậy số mol <code>HCl</code> lớn nhất thỏa mãn bài toán là <code>0.58 mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Nhận diện các ion trong dung dịch nước lọc sau khi tách 0.16 mol Al(OH)₃↓):</b></p>
          <p>Tại điểm dừng ứng với lượng <code>HCl</code> lớn nhất (nhánh axit hòa tan một phần kết tủa), toàn bộ <code>OH⁻</code> tự do và <code>AlO₂⁻</code> đã bị tiêu thụ hết; phần nhôm không nằm trong kết tủa đã chuyển sang dạng cation <code>Al³⁺</code>! Do đó dung dịch nước lọc chỉ chứa hai loại cation là <code>Na⁺</code> và <code>Al³⁺</code> đi cùng một loại anion duy nhất là <code>Cl⁻</code>.</p>

          <p><b>Bước 2 (Bảo toàn Nguyên tố Na, Al và Bảo toàn Điện tích một dòng duy nhất):</b></p>
          <p>Bảo toàn Natri cho <code>n(Na⁺) = 0.10 + 0.24 = 0.34 mol</code>; Bảo toàn Nhôm cho <code>n(Al³⁺) = 0.24 − 0.16 = 0.08 mol</code>. Áp dụng Định luật Bảo toàn Điện tích (<code>∑|q₋|n₋ = ∑q₊n₊</code>):</p>
          <div class="math-block">n(HCl)<sub>max</sub> = n(Cl⁻) = 1 × n(Na⁺) + 3 × n(Al³⁺) = 0.34 + 3 × 0.08 = 0.34 + 0.24 = 0.58 mol</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Ở Cách 2, hệ số <code>3</code> dễ bị quên nhất của đồ thị <code>1 : 3</code> xuất hiện một cách hiển nhiên từ hóa trị <code>+3</code> của ion <code>Al³⁺</code> trong biểu thức điện tích <code>1n(Na⁺) + 3n(Al³⁺)</code>! Đây là lý do mọi thủ khoa Chuyên Hóa đều dùng Bảo toàn Điện tích để kiểm tra chéo bài toán muối aluminat trước khi nộp bài.</p>
        `,
        finalAnswerHtml: 'Số mol <code>HCl</code> lớn nhất thỏa mãn bài toán là <code>0.58 mol</code>.',
        answerCalcHtml: '<code>n(Al(OH)₃↓) = 12.48 ÷ 78 = 0.16 mol; Nhánh phải: n(HCl)<sub>max</sub> = n(OH⁻) + 4n(AlO₂⁻) − 3n(↓) = 0.10 + 4(0.24) − 3(0.16) = 1.06 − 0.48 = 0.58 mol</code>.',
        answerVerifyHtml: 'Bảo toàn Điện tích dung dịch sau lọc kết tủa: <code>n(Na⁺) = 0.10 + 0.24 = 0.34 mol</code>, <code>n(Al³⁺) = 0.24 − 0.16 = 0.08 mol</code> ⟹ <code>n(Cl⁻) = 0.34 + 3 × 0.08 = 0.58 mol = n(HCl)</code> (khớp tuyệt đối 100%).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của Đồ Thị Đảo Lệch 1 : 3 (AlO₂⁻ + H⁺)</div><ul><li><b>Bẫy 1 (Quên hệ số 3 trước n(↓) ở công thức nhánh phải — bẫy rụng điểm số 1!):</b> Bê nguyên công thức <code>n(OH⁻) + 4a − n(↓)</code> của bài muối nhôm sang đây, tính nhầm <code>0.10 + 4(0.24) − 0.16</code> dẫn tới đáp số sai <code>0.90 mol</code>! Hãy nhớ: hòa tan <code>1 Al(OH)₃</code> bằng kiềm chỉ tốn <code>1 OH⁻</code>, nhưng hòa tan bằng axit tốn tới <code>3 H⁺</code>.</li><li><b>Bẫy 2 (Quên cộng đoạn trễ 0.10 mol HCl trung hòa NaOH tự do):</b> Chỉ tính riêng phần <code>NaAlO₂</code> ra <code>4(0.24) − 3(0.16)</code> dẫn tới đáp số sai <code>0.48 mol</code>.</li><li><b>Bẫy 3 (Tính nhầm sang nhánh trái khi NaAlO₂ còn dư):</b> Lấy <code>0.10 + 1 × 0.16</code> dẫn tới đáp số sai <code>0.26 mol</code> (đây là <code>n(HCl)<sub>min</sub></code> chứ không phải <code>n(HCl)<sub>max</sub></code>).</li></ul>'
      },
      exam4: {
        title: 'Kết Tủa Kép BaSO₄ Bền & Al(OH)₃ Lưỡng Tính Khi Trộn Ba(OH)₂ Với Al₂(SO₄)₃',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & Trường Phái Mendeleev Nga',
        twistSummary: 'Tách độc lập hai cặp phản ứng ion song song: Ba²⁺ + SO₄²⁻ tạo kết tủa vĩnh cửu không tan trong kiềm, còn Al³⁺ + OH⁻ tạo kết tủa lưỡng tính tan một phần.',
        answerUnit: 'g',
        answerTolerance: { value: 76.14, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập tổng khối lượng kết tủa thu được (g)...',
        acceptedAnswers: ['76.14'],
        statementHtml: `
          <p>Trộn dung dịch chứa <code>0.10 mol</code> <code>Al₂(SO₄)₃</code> với dung dịch chứa <code>0.36 mol</code> <code>Ba(OH)₂</code>, khuấy đều cho tới khi các phản ứng xảy ra hoàn toàn. Lọc lấy toàn bộ phần kết tủa không tan, rửa sạch và làm khô ở nhiệt độ thấp (không làm phân hủy nhiệt <code>Al(OH)₃</code>) thì thu được <code>m</code> gam chất rắn khan. Cho nguyên tử khối: <code>H = 1, O = 16, Al = 27, S = 32, Ba = 137</code>.</p>
          <p>Tính tổng khối lượng kết tủa <code>m</code> (theo đơn vị <code>g</code>) thu được.</p>
        `,
        hints: [
          'Đừng viết phương trình phân tử nối tiếp dễ nhầm chất dư! Hãy tách toàn bộ hai chất ban đầu ra 4 loại ion độc lập: <code>Al³⁺</code> (<code>0.20 mol</code>), <code>SO₄²⁻</code> (<code>0.30 mol</code>), <code>Ba²⁺</code> (<code>0.36 mol</code>) và <code>OH⁻</code> (<code>0.72 mol</code>)!',
          'Xét cặp kết tủa thứ nhất <code>Ba²⁺ + SO₄²⁻ ⟶ BaSO₄↓</code> (<code>M = 233</code>): kết tủa này <b>bền vững tuyệt đối</b>, không bao giờ tan lại trong kiềm dư! So sánh <code>0.36</code> với <code>0.30</code> để tìm <code>n(BaSO₄↓)</code>.',
          'Xét cặp kết tủa thứ hai giữa <code>0.20 mol Al³⁺</code> và <code>0.72 mol OH⁻</code>: tỉ số <code>0.72 ÷ 0.20 = 3.6 ∈ (3, 4)</code> nên kết tủa <code>Al(OH)₃</code> (<code>M = 78</code>) bị hòa tan một phần! Cộng khối lượng hai kết tủa lại.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi trộn dung dịch <code>Al₂(SO₄)₃</code> với dung dịch <code>Ba(OH)₂</code>, nếu học sinh cố viết các phương trình phân tử nối tiếp (<code>Al₂(SO₄)₃ + 3Ba(OH)₂ ⟶ 2Al(OH)₃↓ + 3BaSO₄↓</code> rồi xét chất nào dư hòa tan tiếp...) thì cực kỳ dễ rối trí khi tỉ lệ không vừa khít <code>1 : 3</code>! Con đường sáng sủa nhất của Hóa học phân tích ion là <b>chẻ đôi hệ thống thành 2 kênh phản ứng ion hoàn toàn độc lập</b>: Kênh 1 giữa <code>Ba²⁺</code> và <code>SO₄²⁻</code> sinh ra kết tủa trắng <code>BaSO₄↓</code> (bền vững vĩnh cửu, trơ trước cả axit lẫn kiềm dư!); Kênh 2 giữa <code>Al³⁺</code> và <code>OH⁻</code> sinh ra kết tủa keo trắng lưỡng tính <code>Al(OH)₃↓</code> (bị hòa tan một phần khi tỉ số <code>n(OH⁻) ÷ n(Al³⁺)</code> nằm giữa <code>3</code> và <code>4</code>)!</p>
          <ol>
            <li><b>Mở khóa 1 (Phân ly định lượng toàn bộ 4 loại ion gốc):</b> Từ <code>0.10 mol Al₂(SO₄)₃</code> tách ra <code>0.20 mol Al³⁺</code> và <code>0.30 mol SO₄²⁻</code>; từ <code>0.36 mol Ba(OH)₂</code> tách ra <code>0.36 mol Ba²⁺</code> và <code>0.72 mol OH⁻</code>.</li>
            <li><b>Mở khóa 2 (Giải độc lập Kênh kết tủa bền BaSO₄):</b> Ghép <code>0.36 mol Ba²⁺</code> với <code>0.30 mol SO₄²⁻</code> ⇒ <code>SO₄²⁻</code> thiếu nên thu cố định <code>0.30 mol BaSO₄↓</code> nặng <code>0.30 × 233 = 69.90 g</code>.</li>
            <li><b>Mở khóa 3 (Giải độc lập Kênh kết tủa lưỡng tính Al(OH)₃ &amp; Cộng khối lượng kép):</b> Ghép <code>0.20 mol Al³⁺</code> với <code>0.72 mol OH⁻</code> (tỉ số <code>3.6 ∈ (3, 4)</code>) ⇒ Còn lại <code>4(0.20) − 0.72 = 0.08 mol Al(OH)₃↓</code> nặng <code>6.24 g</code> ⇒ Tổng kết tủa kép là <code>69.90 + 6.24 = 76.14 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Phân ly hoàn toàn thành 4 ion độc lập &amp; Tính khối lượng mol):</b></p>
          <ul>
            <li>Phương trình điện ly muối nhôm sunfat: <code>0.10 mol Al₂(SO₄)₃ ⟶ 0.20 mol Al³⁺ + 0.30 mol SO₄²⁻</code> (chú ý các chỉ số <code>2</code> của Nhôm và <code>3</code> của Sunfat!).</li>
            <li>Phương trình điện ly bari hiđroxit: <code>0.36 mol Ba(OH)₂ ⟶ 0.36 mol Ba²⁺ + 0.72 mol OH⁻</code>.</li>
            <li>Khối lượng mol các kết tủa: <code>M(BaSO₄) = 137 + 32 + 4 × 16 = 233 g/mol</code>; <code>M(Al(OH)₃) = 27 + 3 × (16 + 1) = 78 g/mol</code>. Điều kiện làm khô ở nhiệt độ thấp bảo toàn nguyên vẹn công thức <code>Al(OH)₃</code> (không bị nhiệt phân thành <code>Al₂O₃</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Dung dịch hỗn hợp ngay khi trộn quy về 4 nguồn ion: <code>0.20 mol Al³⁺</code>, <code>0.30 mol SO₄²⁻</code>, <code>0.36 mol Ba²⁺</code> và <code>0.72 mol OH⁻</code>.</p>

          <p><b>Bước 2 (Phân tách 2 kênh phản ứng ion song song &amp; Kiểm định điều kiện giới hạn từng kênh):</b></p>
          <p>Trong dung dịch diễn ra đồng thời hai hệ phản ứng tạo kết tủa hoàn toàn không tranh chấp ion với nhau:</p>
          <div class="math-block">Kênh 1 (kết tủa bền): &nbsp; Ba²⁺ + SO₄²⁻ <span class="chem-arrow"><span class="arr">⟶</span></span> BaSO₄↓ &nbsp;⟹&nbsp; n(BaSO₄↓) = min(n(Ba²⁺) ; n(SO₄²⁻))</div>
          <div class="math-block">Kênh 2 (lưỡng tính): &nbsp; T = <span class="m-frac"><span class="num">n(OH⁻)</span><span class="den">n(Al³⁺)</span></span> = <span class="m-frac"><span class="num">0.72</span><span class="den">0.20</span></span> = 3.6 ∈ (3 ; 4) &nbsp;⟹&nbsp; n(Al(OH)₃↓) = 4n(Al³⁺) − n(OH⁻)</div>
          <ul>
            <li>Ở Kênh 1: kết tủa <code>BaSO₄</code> hoàn toàn không có tính lưỡng tính nên <b>không tan</b> trong kiềm dư.</li>
            <li>Ở Kênh 2: vì tỉ số <code>T = 3.6</code> lớn hơn <code>3</code> và nhỏ hơn <code>4</code>, kết tủa <code>Al(OH)₃</code> sau khi đạt cực đại (<code>0.20 mol</code>) đã bị phần <code>OH⁻</code> dư hòa tan một phần thành <code>AlO₂⁻</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Phần chất rắn không tan là <b>kết tủa kép</b> gồm <code>BaSO₄</code> và phần <code>Al(OH)₃</code> còn sót lại, có tổng khối lượng <code>m = 233 × n(BaSO₄↓) + 78 × n(Al(OH)₃↓)</code>.</p>

          <p><b>Bước 3 (Biến đổi tuần tự không nhảy bước &amp; Thay số tính khối lượng từng kết tủa):</b></p>
          <p><b>Tính Kênh 1 (<code>BaSO₄↓</code>):</b> So sánh <code>n(SO₄²⁻) = 0.30 mol &lt; n(Ba²⁺) = 0.36 mol</code> ⇒ Ion <code>SO₄²⁻</code> là chất giới hạn (hết hoàn toàn), <code>Ba²⁺</code> còn lại trong dung dịch <code>0.36 − 0.30 = 0.06 mol</code>:</p>
          <div class="math-block">n(BaSO₄↓) = 0.30 mol &nbsp;⟹&nbsp; m(BaSO₄) = 0.30 mol × 233 g/mol = 69.90 g</div>
          <p><b>Tính Kênh 2 (<code>Al(OH)₃↓</code>):</b> Thay <code>n(Al³⁺) = 0.20 mol</code> và <code>n(OH⁻) = 0.72 mol</code> vào phương trình nhánh phải:</p>
          <div class="math-block">n(Al(OH)₃↓) = 4 × 0.20 − 0.72 = 0.80 − 0.72 = 0.08 mol &nbsp;⟹&nbsp; m(Al(OH)₃) = 0.08 mol × 78 g/mol = 6.24 g</div>
          <p>Cộng khối lượng hai kết tủa để tìm tổng khối lượng chất rắn khan <code>m</code>:</p>
          <div class="math-block">m = m(BaSO₄) + m(Al(OH)₃) = 69.90 + 6.24 = 76.14 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng khối lượng kết tủa thu được là <code>m = 76.14 g</code> (gồm <code>69.90 g BaSO₄</code> và <code>6.24 g Al(OH)₃</code>).</p>

          <p><b>Bước 4 (Kiểm chứng bằng Bảo toàn Khối lượng toàn phần của cả hệ &amp; Kết luận):</b></p>
          <p>Ta kiểm toán tổng khối lượng chất tan trước và sau phản ứng để chứng minh độ chính xác tuyệt đối:</p>
          <ul>
            <li><b>Trước phản ứng:</b> <code>0.10 mol Al₂(SO₄)₃</code> (<code>M = 2 × 27 + 3 × 96 = 342 g/mol</code>, nặng <code>34.20 g</code>) + <code>0.36 mol Ba(OH)₂</code> (<code>M = 137 + 2 × 17 = 171 g/mol</code>, nặng <code>61.56 g</code>) = <code>95.76 g</code>.</li>
            <li><b>Sau phản ứng:</b> Kết tủa kép nặng <code>76.14 g</code>; phần nước lọc chứa duy nhất <code>0.06 mol Ba(AlO₂)₂</code> (<code>M = 137 + 2 × 59 = 255 g/mol</code>, nặng <code>15.30 g</code>) cộng thêm <code>0.24 mol H₂O</code> mới sinh (<code>M = 2 × 1 + 16 = 18 g/mol</code>, nặng <code>4.32 g</code>) ⇒ Tổng <code>76.14 + 15.30 + 4.32 = 95.76 g</code> (khớp tuyệt đối từng phần trăm gam!).</li>
          </ul>
          <p>Vậy tổng khối lượng kết tủa thu được là <code>76.14 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Xác định muối tan duy nhất Ba(AlO₂)₂ trong nước lọc sau khi tách BaSO₄):</b></p>
          <p>Trước hết, <code>0.30 mol SO₄²⁻</code> kết hợp với <code>0.36 mol Ba²⁺</code> tách ra <code>0.30 mol BaSO₄↓ (69.90 g)</code> và để lại trong dung dịch <code>n(Ba²⁺<sub>còn</sub>) = 0.36 − 0.30 = 0.06 mol</code>. Vì lượng <code>OH⁻ = 0.72 mol</code> nằm trong khoảng <code>(0.60 ; 0.80)</code> nên cả <code>Al³⁺</code> lẫn <code>OH⁻</code> tự do đều đã hết, nghĩa là anion duy nhất còn lại trong dung dịch nước lọc để cân bằng điện tích với <code>0.06 mol Ba²⁺</code> chính là <code>AlO₂⁻</code> (muối tan bari aluminat <code>Ba(AlO₂)₂</code>)!</p>

          <p><b>Bước 2 (Bảo toàn Điện tích tìm n(AlO₂⁻) và Bảo toàn Nhôm suy ra lượng kết tủa):</b></p>
          <p>Áp dụng Bảo toàn Điện tích cho dung dịch chỉ chứa <code>Ba²⁺</code> và <code>AlO₂⁻</code>, sau đó trừ khỏi tổng Nhôm ban đầu:</p>
          <div class="math-block">n(AlO₂⁻) = 2 × n(Ba²⁺<sub>còn</sub>) = 2 × 0.06 = 0.12 mol &nbsp;⟹&nbsp; n(Al(OH)₃↓) = 0.20 − 0.12 = 0.08 mol &nbsp;⟹&nbsp; m = 0.30 × 233 + 0.08 × 78 = 76.14 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Cách 2 vạch trần cấu trúc hóa học cực đẹp của phần nước lọc (chỉ chứa đúng <code>0.06 mol Ba(AlO₂)₂</code>!). Trong các đề thi Chuyên KHTN 2 giai đoạn (ví dụ: <i>"lọc bỏ kết tủa rồi sục tiếp <code>CO₂</code> dư vào nước lọc thu được bao nhiêu gam kết tủa nữa?"</i>), nhờ Cách 2 biết ngay nước lọc có <code>0.12 mol AlO₂⁻</code> nên sục <code>CO₂</code> dư sẽ thu ngay <code>0.12 mol Al(OH)₃↓ = 9.36 g</code> trong tích tắc!</p>
        `,
        finalAnswerHtml: 'Tổng khối lượng kết tủa thu được là <code>76.14 g</code> (gồm <code>69.90 g BaSO₄</code> và <code>6.24 g Al(OH)₃</code>).',
        answerCalcHtml: '<code>n(BaSO₄↓) = min(0.36, 0.30) = 0.30 mol (69.90 g); n(Al(OH)₃↓) = 4(0.20) − 0.72 = 0.08 mol (6.24 g) ⟹ m = 69.90 + 6.24 = 76.14 g</code>.',
        answerVerifyHtml: 'Kiểm chứng đồ thị kết tủa kép theo <code>x = n(Ba(OH)₂)</code>: tại <code>x = 0.30 mol</code> tổng mol tủa đạt đỉnh <code>85.50 g (0.30 BaSO₄ + 0.20 Al(OH)₃)</code>; tại <code>x = 0.36 mol</code> giảm xuống <code>76.14 g</code>; từ <code>x ≥ 0.40 mol</code> trở đi chạm sàn nằm ngang cố định <code>69.90 g BaSO₄</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy chết người của bài toán Kết Tủa Kép Ba(OH)₂ + Al₂(SO₄)₃</div><ul><li><b>Bẫy 1 (Quên kết tủa thứ hai BaSO₄ hoặc quên sự tan một phần của Al(OH)₃):</b> Quen tay giải bài <code>NaOH + AlCl₃</code> nên chỉ tính mỗi <code>m(Al(OH)₃) = 6.24 g</code> (quên <code>69.90 g BaSO₄</code>!), hoặc tính cả hai ở mức cực đại mà quên <code>Ba(OH)₂</code> dư đã hòa tan bớt <code>Al(OH)₃</code> (dẫn tới đáp số sai <code>69.90 + 15.60 = 85.50 g</code>).</li><li><b>Bẫy 2 (Lấy nhầm số mol BaSO₄ theo chất dư Ba²⁺):</b> Không so sánh <code>min(0.36, 0.30)</code> mà nhân luôn <code>0.36 × 233 = 83.88 g</code>, cộng <code>6.24 g</code> dẫn tới đáp số sai <code>90.12 g</code>.</li><li><b>Bẫy 3 (Bẫy nhiệt độ xử lý kết tủa sau khi lọc):</b> Bài này ghi rõ <i>"làm khô ở nhiệt độ thấp"</i> nên giữ <code>Al(OH)₃ (M = 78)</code>; nếu đề biến thể ghi <i>"nung kết tủa ngoài không khí đến khối lượng không đổi"</i> thì <code>0.08 mol Al(OH)₃</code> bị nhiệt phân thành <code>0.04 mol Al₂O₃ (4.08 g)</code>, tổng rắn khi đó là <code>69.90 + 4.08 = 73.98 g</code>!</li></ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 205: BIỆN LUẬN ESTE – CHẤT BÉO & XÀ PHÒNG HÓA
       ====================================================================== */
    {
      id: 205,
      grade: 2,
      domain: 'org',
      curriculumRank: 6,
      traditions: ['vn', 'uk_eu'],
      topic: 'Chuyên đề 06: Biện Luận Este – Chất Béo & Bảo Toàn Khối Lượng Xà Phòng Hóa',
      shortTitle: 'Biện Luận Este – Chất Béo & Bảo Toàn Khối Lượng Xà Phòng Hóa',
      title: 'Biện Luận Cấu Tạo Este Đơn Chức C₄H₈O₂ Qua Chất Rắn Khan Xà Phòng Hóa',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & Chuyên ĐHSP',
      stars: 4,
      vizId: 'chem_205_ester',
      vizTitle: 'Bản Đồ Cắt Liên Kết Este / Triglixerit & Cân Bằng Khối Lượng Xà Phòng Hóa',
      vizGuideHtml: 'Kéo thanh trượt chọn đồng phân este hoặc tiến độ đun nóng với dung dịch NaOH để quan sát vị trí đứt liên kết acyl – oxi và cân bằng khối lượng muối – ancol.',
      answerUnit: 'g/mol',
      answerTolerance: { value: 46, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập phân tử khối của ancol thu được (g/mol)...',
      acceptedAnswers: ['46'],
      statementHtml: `
        <p>Đun nóng hoàn toàn <code>13.2 g</code> một este no, đơn chức, mạch hở <code>E</code> có công thức phân tử <code>C₄H₈O₂</code> với dung dịch chứa <code>0.20 mol</code> <code>NaOH</code> (lấy dư). Sau khi phản ứng xà phòng hóa kết thúc, chưng cất tách hết ancol đơn chức bay hơi và cô cạn phần dung dịch còn lại thu được <code>14.3 g</code> chất rắn khan. Cho nguyên tử khối: <code>H = 1, C = 12, O = 16, Na = 23</code>.</p>
        <p>Tính phân tử khối của ancol đơn chức thu được từ phản ứng thủy phân este <code>E</code> (theo đơn vị <code>g/mol</code>).</p>
      `,
      hints: [
        'Phân tử khối của este <code>C₄H₈O₂</code> là <code>4 × 12 + 8 × 1 + 2 × 16 = 88 g/mol</code> ⇒ Số mol este <code>E</code> đem phản ứng là <code>13.2 ÷ 88 = 0.15 mol</code>.',
        'Chú ý chữ vàng: <b>"chất rắn khan"</b> (<code>14.3 g</code>) không chỉ có một mình muối cacboxylat <code>RCOONa</code>, mà còn chứa cả phần <code>NaOH</code> còn dư chưa phản ứng!',
        'Dùng Định luật Bảo toàn Khối lượng <code>m(E) + m(NaOH<sub>ban đầu</sub>) = m(rắn khan) + m(ancol)</code> để tìm thẳng khối lượng ancol rồi chia cho <code>0.15 mol</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Phản ứng thủy phân este đơn chức mạch hở của ancol trong dung dịch kiềm đun nóng (phản ứng xà phòng hóa: <code>RCOOR' + NaOH ⟶ RCOONa + R'OH</code>) là phản ứng <b>một chiều hoàn toàn theo tỉ lệ <code>1 : 1</code> và không sinh ra nước tự do</b>. Khi đề bài cho lượng <code>NaOH</code> ban đầu lấy dư (<code>0.20 mol &gt; 0.15 mol</code> este) rồi cô cạn dung dịch thu được <code>14.3 g</code> <b>"chất rắn khan"</b>, rất nhiều học sinh sập bẫy vì tưởng toàn bộ <code>14.3 g</code> đó chỉ là muối <code>RCOONa</code>! Thực chất, khi chưng cất và cô cạn, ancol <code>R'OH</code> và nước dung môi bay hơi hết, để lại trong chén sứ đồng thời cả <b>muối <code>RCOONa</code> lẫn phần <code>NaOH</code> còn dư</b>!</p>
        <ol>
          <li><b>Mở khóa 1 (Tính số mol este C₄H₈O₂ và xác định chất giới hạn):</b> Phân tử khối <code>M(C₄H₈O₂) = 88 g/mol</code> ⇒ <code>n(E) = 13.2 ÷ 88 = 0.15 mol &lt; n(NaOH) = 0.20 mol</code> ⇒ Este <code>E</code> phản ứng hết, sinh ra đúng <code>n(ancol) = 0.15 mol</code>.</li>
          <li><b>Mở khóa 2 (Gộp cả muối và kiềm dư bằng Định luật Bảo toàn Khối lượng 1 dòng):</b> Tổng khối lượng chất tan đưa vào (<code>este E + toàn bộ NaOH ban đầu</code>) bằng tổng khối lượng thu ra (<code>chất rắn khan + ancol bay hơi</code>), giúp tính thẳng <code>m(ancol) = 13.2 + 8.0 − 14.3 = 6.9 g</code> mà không cần tách riêng kiềm dư!</li>
          <li><b>Mở khóa 3 (Chốt phân tử khối ancol &amp; Giải mã công thức cấu tạo este E):</b> Chia <code>6.9 g</code> cho <code>0.15 mol</code> ra <code>M(ancol) = 46 g/mol</code> (ancol etylic <code>C₂H₅OH</code>), suy ngược ra este <code>E</code> là etyl axetat <code>CH₃COOC₂H₅</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Bảo toàn khối lượng toàn phương trình ★',
          title: 'Gộp chung muối RCOONa và NaOH dư trong 14.3 g chất rắn khan để tìm thẳng khối lượng ancol',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Tính khối lượng mol &amp; Kiểm định chất giới hạn):</b></p>
            <ul>
              <li>Este no, đơn chức, mạch hở <code>E</code> có công thức phân tử <code>C₄H₈O₂</code> (dạng <code>RCOOR'</code> với <code>R'</code> là gốc hiđrocacbon no của ancol đơn chức <code>R'OH</code>): khối lượng mol <code>M(E) = 4 × 12 + 8 × 1 + 2 × 16 = 88 g/mol</code> ⇒ Số mol este là <code>n(E) = 13.2 ÷ 88 = 0.15 mol</code>.</li>
              <li>Lượng natri hiđroxit ban đầu đưa vào: <code>n(NaOH)<sub>đầu</sub> = 0.20 mol</code>; với <code>M(NaOH) = 23 + 16 + 1 = 40 g/mol</code>, khối lượng kiềm ban đầu là <code>m(NaOH)<sub>đầu</sub> = 0.20 × 40 = 8.0 g</code>.</li>
              <li>Kiểm tra chất giới hạn theo tỉ lệ phản ứng xà phòng hóa <code>1 : 1</code>: vì <code>n(E) = 0.15 mol &lt; n(NaOH)<sub>đầu</sub> = 0.20 mol</code> nên este <code>E</code> hết hoàn toàn, <code>NaOH</code> còn dư <code>0.20 − 0.15 = 0.05 mol</code> nằm lại trong <code>m<sub>rắn khan</sub> = 14.3 g</code> cùng với muối <code>RCOONa</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Este <code>E (0.15 mol)</code> phản ứng hết tạo ra đúng <code>n(ancol) = n(E) = 0.15 mol</code> ancol đơn chức bay hơi; phần chất rắn khan nặng <code>14.3 g</code> chứa toàn bộ <code>RCOONa</code> và <code>NaOH</code> dư.</p>

            <p><b>Bước 2 (Áp dụng Định luật Bảo toàn Khối lượng &amp; Lập hệ thức chữ tường minh):</b></p>
            <p>Xét sơ đồ tổng quát của toàn bộ quá trình đun nóng xà phòng hóa và cô cạn tách nước dung môi (chú ý phản ứng giữa este của ancol và <code>NaOH</code> không sinh ra nước mới):</p>
            <div class="math-block">RCOOR' (0.15 mol) + NaOH<sub>(đầu, 0.20 mol)</sub> <span class="chem-arrow"><span class="cond">t°, cô cạn</span><span class="arr">⟶</span></span> [RCOONa + NaOH<sub>dư</sub>]<sub>(chất rắn khan: 14.3 g)</sub> + R'OH↑ (0.15 mol)</div>
            <p>(Viết tường minh theo Định luật Bảo toàn Khối lượng giữa các chất trước và sau quá trình cô cạn):</p>
            <div class="math-block">m(E) + m(NaOH)<sub>đầu</sub> = m<sub>rắn khan</sub> + m(ancol) &nbsp;⟹&nbsp; m(ancol) = m(E) + m(NaOH)<sub>đầu</sub> − m<sub>rắn khan</sub></div>
            <ul>
              <li><code>m(E) + m(NaOH)<sub>đầu</sub></code> (<code>g</code>): tổng khối lượng chất nguyên chất nạp vào phản ứng.</li>
              <li><code>m<sub>rắn khan</sub> = m(RCOONa) + m(NaOH)<sub>dư</sub></code> (<code>g</code>): tổng khối lượng pha rắn không bay hơi thu được sau cô cạn.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Khối lượng ancol thu được là <code>m(ancol) = m(E) + m(NaOH)<sub>đầu</sub> − m<sub>rắn khan</sub></code> và phân tử khối là <code>M(ancol) = m(ancol) ÷ n(E)</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tìm M(ancol)):</b></p>
            <p>Thay các giá trị khối lượng đã biết vào phương trình bảo toàn khối lượng để tính <code>m(ancol)</code>:</p>
            <div class="math-block">m(ancol) = 13.2 + 8.0 − 14.3 = 21.2 − 14.3 = 6.9 g</div>
            <p>Chia khối lượng ancol cho số mol ancol <code>n(ancol) = 0.15 mol</code> để tìm phân tử khối của ancol:</p>
            <div class="math-block">M(ancol) = <span class="m-frac"><span class="num">m(ancol)</span><span class="den">n(ancol)</span></span> = <span class="m-frac"><span class="num">6.9 g</span><span class="den">0.15 mol</span></span> = 46 g/mol</div>
            <p>✅ <b>Chốt Bước 3:</b> Phân tử khối của ancol đơn chức thu được là <code>46 g/mol</code>.</p>

            <p><b>Bước 4 (Giải mã công thức cấu tạo để thử lại trực tiếp vào đề gốc &amp; Kết luận):</b></p>
            <p>Từ <code>M(R'OH) = M(R') + (16 + 1) = M(R') + 17 = 46 g/mol ⟹ M(R') = 29 g/mol</code>, suy ra <code>R'</code> là gốc etyl <code>−C₂H₅</code> (<code>2 × 12 + 5 × 1 = 29</code>) và ancol là <b>ancol etylic (<code>C₂H₅OH</code>)</b>. Vì este <code>E</code> có công thức <code>C₄H₈O₂</code> nên công thức cấu tạo của <code>E</code> là etyl axetat <code>CH₃COOC₂H₅</code>. Kiểm tra ngược lại thành phần chất rắn khan:</p>
            <ul>
              <li>Khối lượng muối natri axetat (<code>M(CH₃COONa) = 2 × 12 + 3 × 1 + 2 × 16 + 23 = 82 g/mol</code>): <code>0.15 mol × 82 g/mol = 12.3 g</code>.</li>
              <li>Khối lượng kiềm còn dư: <code>(0.20 − 0.15) mol NaOH × 40 g/mol = 0.05 × 40 = 2.0 g</code>.</li>
              <li>Tổng khối lượng chất rắn khan: <code>12.3 + 2.0 = 14.3 g</code> (khớp <code>100%</code> với số liệu đề bài!).</li>
            </ul>
            <p>Vậy phân tử khối của ancol đơn chức thu được từ phản ứng thủy phân este <code>E</code> là <code>46 g/mol</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Bóc tách NaOH dư & Giải mã muối RCOONa',
          title: 'Trừ phần kiềm dư để tìm phân tử khối muối cacboxylat rồi bảo toàn số nguyên tử Cacbon',
          bodyHtml: `
            <p><b>Bước 1 (Tách riêng khối lượng muối RCOONa nguyên chất ra khỏi 14.3 g chất rắn khan):</b></p>
            <p>Vì <code>0.15 mol</code> este đơn chức của ancol chỉ phản ứng vừa đủ với <code>0.15 mol NaOH</code> để sinh ra <code>0.15 mol</code> muối <code>RCOONa</code>, lượng <code>NaOH</code> còn dư chưa phản ứng là <code>n(NaOH)<sub>dư</sub> = 0.20 − 0.15 = 0.05 mol</code>, tương ứng khối lượng <code>m(NaOH)<sub>dư</sub> = 0.05 × 40 = 2.0 g</code>. Trừ phần kiềm dư này khỏi chất rắn khan ta thu được khối lượng muối tinh khiết: <code>m(RCOONa) = 14.3 − 2.0 = 12.3 g</code>.</p>

            <p><b>Bước 2 (Tìm gốc axit R từ phân tử khối muối và suy ra gốc ancol R' từ C₄H₈O₂):</b></p>
            <p>Biết nhóm chức <code>−COONa</code> có khối lượng mol bằng <code>12 + 32 + 23 = 67 g/mol</code>, ta tính phân tử khối muối và giải mã gốc <code>R</code>:</p>
            <div class="math-block">M(RCOONa) = <span class="m-frac"><span class="num">12.3</span><span class="den">0.15</span></span> = 82 g/mol &nbsp;⟹&nbsp; M(R) = 82 − 67 = 15 &nbsp;(gốc −CH₃) &nbsp;⟹&nbsp; E là CH₃COOC₂H₅ &nbsp;⟹&nbsp; M(C₂H₅OH) = 46 g/mol</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
            <p>Cách 1 (Bảo toàn Khối lượng gộp) nhanh hơn và ít phép tính hơn khi đề chỉ hỏi về ancol (ngay cả khi <code>E</code> là hỗn hợp nhiều este đồng phân cùng tạo một ancol!). Trong khi đó, Cách 2 (bóc tách kiềm dư tìm <code>M(RCOONa) = 82</code>) là con đường bắt buộc khi đề bài yêu cầu gọi tên chính xác công thức cấu tạo của muối hoặc khi thủy phân hỗn hợp hai este tạo cùng một muối!</p>
          `
        }
      ],
      finalAnswerHtml: 'Ancol thu được là ancol etylic (<code>C₂H₅OH</code>) có phân tử khối bằng <code>46 g/mol</code> (este <code>E</code> là etyl axetat <code>CH₃COOC₂H₅</code>).',
      answerCalcHtml: '<code>n(E) = 13.2 ÷ 88 = 0.15 mol (&lt; 0.20 mol NaOH); BTKL: m(ancol) = 13.2 + 0.20 × 40 − 14.3 = 6.9 g ⟹ M(ancol) = 6.9 ÷ 0.15 = 46 g/mol (C₂H₅OH)</code>.',
      answerVerifyHtml: 'Kiểm chứng cấu tạo etyl axetat <code>CH₃COOC₂H₅</code> (<code>0.15 mol = 13.2 g</code>): sau phản ứng với <code>0.20 mol NaOH</code> thu được <code>0.15 mol CH₃COONa (12.3 g) + 0.05 mol NaOH dư (2.0 g) = 14.3 g</code> chất rắn khan và <code>0.15 mol C₂H₅OH (6.9 g, M = 46 g/mol)</code>.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm Xà Phòng Hóa Este thường gặp</div><ul><li><b>Bẫy 1 (Quên mất phần NaOH dư nằm trong "chất rắn khan" — bẫy kinh điển nhất!):</b> Đem chia thẳng <code>14.3 ÷ 0.15 = 95.33</code> (lẻ nên hoang mang!), hoặc trong phương trình Bảo toàn Khối lượng chỉ cộng lượng <code>NaOH</code> phản ứng (<code>0.15 × 40 = 6.0 g</code>) mà vế phải lại trừ cả <code>14.3 g</code> rắn khan (dẫn tới <code>m(ancol) = 13.2 + 6.0 − 14.3 = 4.9 g</code> và đáp số sai <code>32.67</code>!).</li><li><b>Bẫy 2 (Chia nhầm khối lượng ancol cho số mol chất dư NaOH):</b> Tính đúng <code>m(ancol) = 6.9 g</code> nhưng lại chia cho <code>0.20 mol</code> thay vì <code>0.15 mol</code>, dẫn tới đáp số sai <code>34.5 g/mol</code>.</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Mẹo so sánh khối lượng nhanh trong 2 giây: khi biến <code>RCOOR\'</code> thành <code>RCOONa</code>, gốc <code>R\'</code> bị thay bằng <code>Na (23)</code>. Vì khối lượng muối thực (<code>12.3 g</code>) <b>nhỏ hơn</b> khối lượng este (<code>13.2 g</code>), suy ra ngay gốc <code>R\'</code> phải nặng hơn <code>23</code> (tức <code>M(R\') &gt; 23 ⟹ C₂H₅</code> hoặc <code>C₃H₇</code>)!</p>',
      exam2: {
        title: 'Bảo Toàn Khối Lượng Xà Phòng Hóa Chất Béo Triglixerit Tạo Glixerol',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa Hà Nội – Amsterdam & Chuyên PTNK',
        twistSummary: 'Mỗi phân tử chất béo là một trieste của glixerol nên phản ứng với kiềm theo hệ số tỉ lượng 1 Triglixerit : 3 NaOH : 1 Glixerol!',
        answerUnit: 'g',
        answerTolerance: { value: 45.9, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng muối xà phòng khan thu được (g)...',
        acceptedAnswers: ['45.9', '45.90', '459/10'],
        statementHtml: `
          <p>Đun nóng hoàn toàn <code>44.5 g</code> một chất béo trung tính tinh khiết <code>X</code> (triglixerit, không lẫn axit béo tự do) với một lượng vừa đủ dung dịch <code>NaOH</code>. Sau khi phản ứng xà phòng hóa kết thúc hoàn toàn, thu được <code>4.60 g</code> glixerol (<code>C₃H₅(OH)₃</code>) và <code>m</code> gam muối natri của axit béo (xà phòng khan). Cho nguyên tử khối: <code>H = 1, C = 12, O = 16, Na = 23</code>.</p>
          <p>Tính khối lượng muối xà phòng khan <code>m</code> (theo đơn vị <code>g</code>) thu được.</p>
        `,
        hints: [
          'Tính phân tử khối của glixerol <code>C₃H₅(OH)₃</code>: <code>3 × 12 + 8 × 1 + 3 × 16 = 92 g/mol</code> ⇒ Tính số mol glixerol thu được.',
          'Viết phương trình tổng quát xà phòng hóa triglixerit: <code>(RCOO)₃C₃H₅ + 3NaOH ⟶ 3RCOONa + C₃H₅(OH)₃</code>. Chú ý tỉ lệ vàng: <code>n(NaOH) = 3 × n(glixerol)</code>!',
          'Áp dụng Định luật Bảo toàn Khối lượng: <code>m<sub>muối</sub> = m<sub>chất béo</sub> + m(NaOH) − m<sub>glixerol</sub></code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Chất béo trung tính tinh khiết (dầu thực vật hay mỡ động vật nguyên chất, không lẫn axit béo tự do) về mặt cấu trúc hóa học luôn là một <b>triglixerit</b> — tức là một <b>trieste</b> được tạo bởi ancol 3 chức glixerol <code>C₃H₅(OH)₃</code> với 3 gốc axit béo (có thể giống nhau dạng <code>(RCOO)₃C₃H₅</code> hoặc khác nhau dạng <code>(R₁COO)(R₂COO)(R₃COO)C₃H₅</code>). Học sinh yếu thường bối rối vì không biết tên axit béo là stearic, panmitic hay oleic nên không tính được phân tử khối chất béo! Thế nhưng nhờ cấu trúc khung 3 chức este bất biến, <b>mọi triglixerit trên đời đều phản ứng vừa đủ với <code>NaOH</code> theo tỉ lệ vàng <code>1 Triglixerit : 3 NaOH : 3 Muối : 1 Glixerol</code></b>!</p>
          <ol>
            <li><b>Mở khóa 1 (Đổi khối lượng glixerol sang số mol chuẩn xác):</b> Tính phân tử khối của glixerol <code>C₃H₅(OH)₃</code> (tức <code>C₃H₈O₃</code>) là <code>M = 3 × 12 + 8 × 1 + 3 × 16 = 92 g/mol</code> ⇒ <code>n(glixerol) = 4.60 ÷ 92 = 0.050 mol</code>.</li>
            <li><b>Mở khóa 2 (Nhân hệ số tỉ lượng 3 chức este để tìm lượng NaOH phản ứng vừa đủ):</b> Từ tỉ lệ <code>n(NaOH) = 3 × n(glixerol)</code> suy ra <code>n(NaOH) = 3 × 0.050 = 0.150 mol</code>, nặng <code>0.150 × 40 = 6.00 g</code>.</li>
            <li><b>Mở khóa 3 (Khóa khối lượng muối xà phòng bằng Bảo toàn Khối lượng &amp; Tăng giảm khối lượng):</b> Áp dụng <code>m<sub>muối</sub> = 44.50 + 6.00 − 4.60 = 45.90 g</code>, đồng thời kiểm tra chéo bằng độ chênh gốc <code>3Na (69) − C₃H₅ (41) = +28 g/mol</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Tính khối lượng mol Glixerol &amp; Quy đổi số mol):</b></p>
          <ul>
            <li>Khối lượng chất béo trung tính tinh khiết <code>X</code> đem xà phòng hóa hoàn toàn: <code>m<sub>chất béo</sub> = 44.5 g</code> (vì <code>X</code> là triglixerit trung tính không lẫn axit béo tự do nên không có phản ứng phụ tạo nước).</li>
            <li>Khối lượng glixerol <code>C₃H₅(OH)₃</code> thu được: <code>m(glixerol) = 4.60 g</code>. Cộng phân tử khối của <code>C₃H₅(OH)₃</code> (gồm <code>3C, 8H, 3O</code>): <code>M(glixerol) = 3 × 12 + 8 × 1 + 3 × 16 = 36 + 8 + 48 = 92 g/mol</code>.</li>
            <li>Số mol glixerol sinh ra: <code>n(glixerol) = 4.60 ÷ 92 = 0.050 mol</code>. Khối lượng mol kiềm: <code>M(NaOH) = 23 + 16 + 1 = 40 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Phản ứng xà phòng hóa hoàn toàn <code>44.5 g</code> triglixerit <code>X</code> sinh ra <code>0.050 mol</code> glixerol.</p>

          <p><b>Bước 2 (Thiết lập phương trình xà phòng hóa Triglixerit &amp; Biểu thức Bảo toàn Khối lượng):</b></p>
          <p>Ký hiệu công thức tổng quát của triglixerit <code>X</code> là <code>(R̄COO)₃C₃H₅</code> (với <code>R̄</code> là gốc hiđrocacbon trung bình của 3 gốc axit béo). Khi đun nóng với lượng vừa đủ dung dịch <code>NaOH</code>, cả 3 liên kết este đều bị cắt một chiều hoàn toàn:</p>
          <div class="math-block">(R̄COO)₃C₃H₅ + 3NaOH <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> 3R̄COONa + C₃H₅(OH)₃</div>
          <p>Theo hệ số tỉ lượng của phương trình và Định luật Bảo toàn Khối lượng, ta thiết lập hai hệ thức chữ tường minh:</p>
          <div class="math-block">n(NaOH) = 3 × n(glixerol) &nbsp;&nbsp;;&nbsp;&nbsp; m<sub>muối</sub> = m<sub>chất béo</sub> + m(NaOH) − m(glixerol)</div>
          <ul>
            <li>Hệ số <code>3</code> trước <code>n(glixerol)</code>: mỗi phân tử glixerol có 3 nhóm <code>−OH</code> tương ứng với 3 nhóm chức este đã tiêu thụ <code>3</code> phân tử <code>NaOH</code>.</li>
            <li><code>m<sub>muối</sub></code> (<code>g</code>): tổng khối lượng muối natri của các axit béo (thành phần chính của xà phòng khan).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Lượng kiềm vừa đủ là <code>n(NaOH) = 3n(glixerol)</code> và khối lượng xà phòng khan là <code>m = m<sub>chất béo</sub> + 40n(NaOH) − m(glixerol)</code>.</p>

          <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước &amp; Tìm khối lượng muối m):</b></p>
          <p>Tính số mol và khối lượng của <code>NaOH</code> đã tham gia phản ứng vừa đủ:</p>
          <div class="math-block">n(NaOH) = 3 × 0.050 = 0.150 mol &nbsp;⟹&nbsp; m(NaOH) = 0.150 mol × 40 g/mol = 6.00 g</div>
          <p>Thay <code>m<sub>chất béo</sub> = 44.5 g</code>, <code>m(NaOH) = 6.00 g</code> và <code>m(glixerol) = 4.60 g</code> vào phương trình Bảo toàn Khối lượng:</p>
          <div class="math-block">m = m<sub>muối</sub> = 44.5 + 6.00 − 4.60 = 50.50 − 4.60 = 45.90 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng muối xà phòng khan thu được là <code>m = 45.9 g</code>.</p>

          <p><b>Bước 4 (Truy xuất công thức phân tử thực của chất béo X để thử lại &amp; Kết luận):</b></p>
          <p>Vì <code>n(X) = n(glixerol) = 0.050 mol</code>, ta tính được phân tử khối thực của chất béo <code>X</code> để kiểm tra tính hợp lý hóa học:</p>
          <ul>
            <li><code>M(X) = 44.5 ÷ 0.050 = 890 g/mol</code> ⇒ Với nhóm <code>−COO−</code> (<code>12 + 2 × 16 = 44</code>) và gốc <code>−C₃H₅</code> (<code>3 × 12 + 5 × 1 = 41</code>), ta có <code>3 × [M(R̄) + 44] + 41 = 890 ⟹ M(R̄) = 239 g/mol</code>, ứng chính xác với gốc <code>−C₁₇H₃₅</code> (<code>17 × 12 + 35 × 1 = 239</code>)! Vậy <code>X</code> là <b>tristearin <code>(C₁₇H₃₅COO)₃C₃H₅</code></b>.</li>
            <li>Số mol muối natri stearat <code>C₁₇H₃₅COONa</code> (<code>M = 239 + 12 + 2 × 16 + 23 = 239 + 67 = 306 g/mol</code>) sinh ra là <code>0.150 mol</code> ⇒ Khối lượng muối <code>0.150 × 306 = 45.90 g</code> (trùng khít <code>100%</code>!).</li>
          </ul>
          <p>Vậy khối lượng muối xà phòng khan thu được là <code>45.9 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phân tích bản chất Tăng – Giảm Khối Lượng khi chuyển từ Triglixerit sang 3 phân tử Muối):</b></p>
          <p>Quan sát phần khung không đổi giữa <code>1 mol</code> chất béo <code>(R̄COO)₃C₃H₅</code> và <code>3 mol</code> muối <code>3R̄COONa</code>: cả 3 gốc cacboxylat <code>R̄COO−</code> được giữ nguyên <code>100%</code>; sự thay đổi duy nhất là <code>1</code> gốc glixeryl hóa trị III <code>−C₃H₅</code> (<code>M = 3 × 12 + 5 × 1 = 41 g/mol</code>) bị tách đi và được thay thế bởi <code>3</code> nguyên tử Natri (<code>3 × 23 = 69 g/mol</code>).</p>

          <p><b>Bước 2 (Áp dụng hằng số tăng khối lượng ΔM = +28 g/mol cho mọi chất béo với NaOH):</b></p>
          <p>Cứ <code>1 mol</code> triglixerit bất kỳ chuyển hết thành muối natri thì khối lượng pha hữu cơ rắn tăng thêm một hằng số bất biến <code>ΔM = 69 − 41 = +28 g/mol</code> (chính bằng <code>3 × 40 − 92 = 28 g/mol</code>). Với <code>n(X) = n(glixerol) = 0.050 mol</code>:</p>
          <div class="math-block">m<sub>muối</sub> = m<sub>chất béo</sub> + 28 × n(glixerol) = 44.5 + 28 × <span class="m-frac"><span class="num">4.60</span><span class="den">92</span></span> = 44.5 + 28 × 0.050 = 44.5 + 1.40 = 45.9 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Hằng số Tăng – Giảm Khối Lượng <code>ΔM = +28 g/mol</code> khi dùng <code>NaOH</code> (và <code>ΔM = 3 × 39 − 41 = +76 g/mol</code> khi dùng <code>KOH</code>!) ở Cách 2 là công cụ nhẩm nghiệm nhanh nhất trong các bài thi trắc nghiệm tốc độ: thậm chí ở bài toán ngược cho <code>m<sub>muối</sub> = 45.9 g</code> và <code>m<sub>chất béo</sub> = 44.5 g</code>, chỉ cần lấy <code>(45.9 − 44.5) ÷ 28 = 0.050 mol</code> là tìm ra ngay số mol chất béo trong 2 giây!</p>
        `,
        finalAnswerHtml: 'Khối lượng muối xà phòng khan thu được là <code>45.9 g</code>.',
        answerCalcHtml: '<code>n(glixerol) = 4.60 ÷ 92 = 0.050 mol ⟹ n(NaOH) = 3 × 0.050 = 0.150 mol (6.00 g) ⟹ m<sub>muối</sub> = 44.5 + 6.00 − 4.60 = 45.9 g</code>.',
        answerVerifyHtml: 'Kiểm chứng bằng Tăng – Giảm Khối Lượng: <code>44.5 + (3 × 23 − 41) × 0.050 = 44.5 + 28 × 0.050 = 45.9 g</code>; công thức thực là <code>0.050 mol (C₁₇H₃₅COO)₃C₃H₅ (M = 890)</code> tạo <code>0.150 mol C₁₇H₃₅COONa (M = 306, m = 45.9 g)</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của bài toán Xà Phòng Hóa Chất Béo</div><ul><li><b>Bẫy 1 (Quên nhân hệ số 3 cho NaOH của trieste):</b> Quen tay giải este đơn chức nên lấy <code>n(NaOH) = n(glixerol) = 0.050 mol (2.00 g)</code>, tính ra đáp số sai <code>44.5 + 2.00 − 4.60 = 41.9 g</code>!</li><li><b>Bẫy 2 (Đếm thiếu nguyên tử H trong công thức glixerol C₃H₅(OH)₃):</b> Quên cộng 3 nguyên tử H trong 3 nhóm <code>−OH</code> nên tính <code>M(glixerol) = 89 g/mol</code> thay vì <code>92 g/mol</code>, hoặc nhầm glixerol với etylen glicol <code>C₂H₄(OH)₂ (M = 62 g/mol)</code>.</li><li><b>Bẫy 3 (Bẫy mẫu chất béo tự nhiên có chỉ số axit trong đề nâng cao):</b> Công thức <code>n(NaOH) = 3n(glixerol)</code> chỉ áp dụng cho <b>triglixerit trung tính tinh khiết</b>; nếu đề cho chất béo có lẫn <i>axit béo tự do</i> (<code>RCOOH + NaOH ⟶ RCOONa + H₂O</code>) thì phải trừ thêm khối lượng nước <code>m(H₂O)</code> do phần axit tự do sinh ra!</li></ul>'
      },
      exam3: {
        title: 'Đếm Đầy Đủ Đồng Phân Đơn Chức Mạch Hở Tác Dụng Với NaOH Của C₄H₈O₂',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP & UKChO / SJChO Organic Structure',
        twistSummary: 'Phân loại có hệ thống cả hai họ chức năng cùng phản ứng với NaOH là Axit cacboxylic và Este để không bỏ sót đồng phân nhánh.',
        answerUnit: 'đồng phân',
        answerPlaceholder: 'Nhập tổng số đồng phân cấu tạo thỏa mãn...',
        acceptedAnswers: ['6'],
        statementHtml: `
          <p>Xét tất cả các hợp chất hữu cơ <b>đơn chức, mạch hở</b> có cùng công thức phân tử <code>C₄H₈O₂</code> có khả năng phản ứng hóa học với dung dịch <code>NaOH</code> đun nóng.</p>
          <p>Hỏi có tất cả bao nhiêu đồng phân cấu tạo thỏa mãn điều kiện trên?</p>
        `,
        hints: [
          'Hợp chất hữu cơ đơn chức, mạch hở có <code>2</code> nguyên tử oxi và phản ứng được với dung dịch <code>NaOH</code> đun nóng gồm <b>hai loại nhóm chức</b> nào? (Đừng chỉ đếm mỗi este mà quên axit cacboxylic!).',
          'Với họ <b>Axit cacboxylic</b> <code>C₃H₇−COOH</code>: gốc ankyl <code>−C₃H₇</code> có mấy cách sắp xếp mạch cacbon (mạch thẳng propyl vs mạch nhánh isopropyl)?',
          'Với họ <b>Este</b> <code>R₁−COO−R₂</code> (lưu ý bắt buộc <code>R₂</code> chứa ít nhất 1 cacbon, còn <code>R₁</code> có thể là nguyên tử <code>H−</code> của este fomat!): hãy tăng dần số cacbon của phần axit từ <code>1C → 2C → 3C</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đếm đồng phân cấu tạo là bài toán đo tư duy phân loại chặt chẽ không trùng – không sót của học sinh giỏi Hóa. Với câu hỏi <i>"hợp chất hữu cơ đơn chức, mạch hở <code>C₄H₈O₂</code> phản ứng được với dung dịch <code>NaOH</code> đun nóng"</i>, sai lầm chí mạng nhất là đọc chữ <code>NaOH</code> đun nóng liền chỉ nghĩ tới <b>Este</b> mà bỏ quên mất <b>Axit cacboxylic</b>! Mặt khác, nếu vẽ ngẫu nhiên không theo quy chuẩn độ bất bão hòa <code>k</code> và không dịch chuyển vách ngăn nhóm chức <code>−COO−</code> theo thứ tự đơn điệu số nguyên tử Cacbon từ trái sang phải, học sinh rất dễ đếm sót đồng phân nhánh isopropyl hoặc đếm nhầm cả các hợp chất tạp chức (như hiđroxi-anđehit)!</p>
          <ol>
            <li><b>Mở khóa 1 (Tính độ bất bão hòa k &amp; Khoanh vùng đúng 2 họ đơn chức mạch hở):</b> Từ <code>C₄H₈O₂</code> tính được <code>k = (2 × 4 + 2 − 8) ÷ 2 = 1</code>. Vì nhóm chức tác dụng được với <code>NaOH</code> (<code>−COOH</code> hoặc <code>−COO−</code>) đã chiếm trọn <code>1</code> liên kết đôi <code>C=O</code>, toàn bộ khung hiđrocacbon còn lại là mạch <b>no, hở</b>!</li>
            <li><b>Mở khóa 2 (Đếm họ Axit cacboxylic no đơn chức C₃H₇−COOH):</b> Tách riêng nhóm <code>−COOH (1C)</code>, phần gốc ankyl <code>−C₃H₇ (3C)</code> có đúng <code>2</code> cách sắp xếp là mạch thẳng <i>n</i>-propyl và mạch nhánh isopropyl ⇒ Có <b><code>2</code> đồng phân axit</b>.</li>
            <li><b>Mở khóa 3 (Đếm họ Este no đơn chức R₁−COO−R₂ bằng quy tắc trượt vách ngăn):</b> Với điều kiện bắt buộc của este là <code>R₂ ≠ H</code> (<code>C(R₂) ≥ 1</code>), cho số C của <code>R₁</code> chạy lần lượt <code>0C (fomat: 2) → 1C (axetat: 1) → 2C (propionat: 1)</code> ⇒ Có <b><code>4</code> đồng phân este</b>, cộng lại chốt <code>2 + 4 = 6</code> đồng phân!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Tính độ bất bão hòa k &amp; Giải mã ràng buộc nhóm chức):</b></p>
          <ul>
            <li>Công thức phân tử khảo sát: <code>C₄H₈O₂</code> (có <code>x = 4</code> nguyên tử C, <code>y = 8</code> nguyên tử H, <code>z = 2</code> nguyên tử O).</li>
            <li>Ba điều kiện lọc cấu trúc nghiêm ngặt của đề bài: (1) <b>Đơn chức</b> (phân tử chỉ chứa một loại nhóm chức duy nhất, loại trừ mọi hợp chất tạp chức như <code>HO−CH₂−CH₂−CH₂−CHO</code> hay <code>HO−CH₂−CO−C₂H₅</code>); (2) <b>Mạch hở</b> (không chứa vòng no <code>k<sub>vòng</sub> = 0</code>); (3) <b>Phản ứng hóa học với dung dịch <code>NaOH</code> đun nóng</b>.</li>
          </ul>
          <p>Tính độ bất bão hòa tổng (tổng số liên kết <code>π</code> và vòng) của phân tử <code>C₄H₈O₂</code>:</p>
          <div class="math-block">k = <span class="m-frac"><span class="num">2x + 2 − y</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">2 × 4 + 2 − 8</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">2</span><span class="den">2</span></span> = 1</div>
          <p>✅ <b>Chốt Bước 1:</b> Phân tử <code>C₄H₈O₂</code> mạch hở có đúng <code>1</code> liên kết <code>π</code>; để đơn chức và tác dụng được với dung dịch <code>NaOH</code> đun nóng, liên kết <code>π</code> này bắt buộc nằm trong nhóm <code>C=O</code> của <b>Axit cacboxylic no đơn chức</b> hoặc <b>Este no đơn chức</b>.</p>

          <p><b>Bước 2 (Thiết lập lược đồ phân rã không giao nhau cho 2 họ Axit &amp; Este):</b></p>
          <p>Mọi hợp chất thỏa mãn đều viết được dưới khuôn cấu trúc duy nhất <code>R₁−COO−R₂</code> với tổng số nguyên tử Cacbon ở hai gốc hiđrocacbon no là <code>C(R₁) + C(R₂) = 4 − 1 = 3</code>:</p>
          <div class="math-block">Họ 1 (Axit, R₂ = H): C₃H₇−COOH + NaOH <span class="chem-arrow"><span class="arr">⟶</span></span> C₃H₇COONa + H₂O</div>
          <div class="math-block">Họ 2 (Este, C(R₂) ≥ 1): R₁−COO−R₂ + NaOH <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> R₁COONa + R₂OH</div>
          <ul>
            <li>Với Họ 1 (<code>C(R₂) = 0</code>, tức <code>R₂ = H</code>): <code>R₁</code> là gốc ankyl <code>−C₃H₇</code>.</li>
            <li>Với Họ 2 (<code>C(R₂) ∈ {3, 2, 1}</code>): tương ứng <code>C(R₁)</code> tăng dần qua 3 trường hợp rời nhau <code>C(R₁) ∈ {0, 1, 2}</code> (chú ý <code>C(R₁) = 0</code> ứng với <code>R₁ = H</code> của este fomat hoàn toàn hợp lệ!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Tổng số đồng phân cần tìm bằng <code>N<sub>tổng</sub> = N(Axit: 3C + 0C) + N(Este: 0C + 3C) + N(Este: 1C + 2C) + N(Este: 2C + 1C)</code>.</p>

          <p><b>Bước 3 (Liệt kê tường minh từng công thức cấu tạo &amp; Cộng tổng số đồng phân):</b></p>
          <p><b>1. Họ Axit cacboxylic (<code>C₃H₇−COOH</code>):</b> Gốc <code>−C₃H₇</code> có <code>2</code> đồng phân mạch cacbon:</p>
          <ul>
            <li>(1) <code>CH₃−CH₂−CH₂−COOH</code> (axit butanoic / axit butiric — mạch thẳng).</li>
            <li>(2) <code>(CH₃)₂CH−COOH</code> (axit 2-metylpropanoic / axit isobutiric — mạch nhánh).</li>
          </ul>
          <p><b>2. Họ Este (<code>R₁−COO−R₂</code> với <code>R₂ ≠ H</code>):</b> Liệt kê tăng dần số nguyên tử C của <code>R₁</code>:</p>
          <ul>
            <li>Khi <code>C(R₁) = 0</code> (<code>H−COO−C₃H₇</code>, gốc <code>−C₃H₇</code> có <code>2</code> cấu tạo): (3) <code>H−COO−CH₂−CH₂−CH₃</code> (propyl fomat) và (4) <code>H−COO−CH(CH₃)₂</code> (isopropyl fomat).</li>
            <li>Khi <code>C(R₁) = 1</code> (<code>CH₃−COO−C₂H₅</code>, gốc <code>−C₂H₅</code> chỉ có <code>1</code> cấu tạo): (5) <code>CH₃−COO−CH₂−CH₃</code> (etyl axetat).</li>
            <li>Khi <code>C(R₁) = 2</code> (<code>C₂H₅−COO−CH₃</code>, cả hai gốc đều chỉ có <code>1</code> cấu tạo): (6) <code>CH₃−CH₂−COO−CH₃</code> (metyl propionat).</li>
          </ul>
          <div class="math-block">N<sub>tổng</sub> = N<sub>axit</sub> + N<sub>este</sub> = 2 + (2 + 1 + 1) = 2 + 4 = 6 đồng phân cấu tạo</div>
          <p>✅ <b>Chốt Bước 3:</b> Có tất cả <code>6</code> đồng phân cấu tạo đơn chức, mạch hở thỏa mãn đề bài.</p>

          <p><b>Bước 4 (Kiểm chứng tính đôi một phân biệt, Kiểm tra lập thể &amp; Kết luận):</b></p>
          <p>Ta kiểm tra lại 6 công thức vừa viết để đảm bảo không trùng lặp và không có bẫy đồng phân phụ:</p>
          <ul>
            <li>Khi tác dụng với dung dịch <code>NaOH</code>, 6 chất trên tạo ra 6 tổ hợp sản phẩm khác biệt hoàn toàn (2 chất tạo nước với 2 muối <code>C₄</code> khác nhau; 4 chất tạo 4 cặp <code>[muối + ancol]</code> khác nhau), chứng tỏ 6 cấu tạo độc lập tuyệt đối.</li>
            <li>Đề hỏi <b>đồng phân cấu tạo</b> (và thực tế cả 6 chất trên cũng không có cacbon bất đối <code>C*</code> hay nối đôi <code>C=C</code> nên không có đồng phân lập thể).</li>
          </ul>
          <p>Vậy có tất cả <code>6 đồng phân</code> cấu tạo thỏa mãn điều kiện đề bài.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Áp dụng Quy tắc tổ hợp đếm số gốc Ankyl chuẩn 1 – 1 – 2 – 4 – 8):</b></p>
          <p>Gọi <code>g(m)</code> là số đồng phân cấu tạo của gốc ankyl no hóa trị I <code>−C<sub>m</sub>H<sub>2m+1</sub></code> (quy ước <code>m = 0</code> ứng với nguyên tử <code>−H</code> có <code>g(0) = 1</code> cách). Dãy số vàng cần nhớ trong Hóa hữu cơ Olympiad là: <code>g(0) = 1 (H−)</code>, <code>g(1) = 1 (CH₃−)</code>, <code>g(2) = 1 (C₂H₅−)</code>, <code>g(3) = 2 (C₃H₇−)</code>, <code>g(4) = 4 (C₄H₉−)</code>, <code>g(5) = 8 (C₅H₁₁−)</code>.</p>

          <p><b>Bước 2 (Tính tích chập tổ hợp hai bên nhóm −COO− cho phân tử C₄H₈O₂):</b></p>
          <p>Vì mọi axit cacboxylic (<code>R₂ = H</code>, tức <code>m₂ = 0</code>) và mọi este (<code>m₂ ≥ 1</code>) đơn chức no mạch hở của <code>C₄H₈O₂</code> đều có dạng bất đối xứng <code>R₁−COO−R₂</code> (với <code>R₁</code> gắn vào Cacbon, còn <code>R₂</code> gắn vào Oxi nên cặp <code>(m₁, m₂)</code> và <code>(m₂, m₁)</code> hoàn toàn khác nhau!) thỏa mãn <code>m₁ + m₂ = 3</code>:</p>
          <div class="math-block">N = ∑<sub>i=0..3</sub> g(i) × g(3 − i) = g(0)g(3) + g(1)g(2) + g(2)g(1) + g(3)g(0) = 1×2 + 1×1 + 1×1 + 2×1 = 6</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Công thức tích chập <code>N = ∑ g(i) × g(n − 1 − i)</code> ở Cách 2 là "cỗ máy tính nhẩm" vô địch cho các câu hỏi đếm đồng phân bậc cao trong đề Chuyên Hóa và SJChO: ví dụ nếu đề nâng lên <code>C₅H₁₀O₂</code> (vẽ tay tới 13 chất cực dễ sót!), Cách 2 nhẩm trong 5 giây: <code>1×4 + 1×2 + 1×1 + 2×1 + 4×1 = 4 + 2 + 1 + 2 + 4 = 13</code> đồng phân (gồm <code>4</code> axit + <code>9</code> este) chính xác tuyệt đối <code>100%</code>!</p>
        `,
        finalAnswerHtml: 'Có tất cả <code>6</code> đồng phân cấu tạo đơn chức, mạch hở của <code>C₄H₈O₂</code> tác dụng được với <code>NaOH</code> (2 axit + 4 este).',
        answerCalcHtml: '<code>k(C₄H₈O₂) = (2 × 4 + 2 − 8) ÷ 2 = 1 ⟹ Họ Axit C₃H₇COOH: 2 đồng phân + Họ Este R₁COOR₂ (R₂ ≠ H): 2 (fomat) + 1 (axetat) + 1 (propionat) = 4 đồng phân ⟹ Tổng = 6 đồng phân</code>.',
        answerVerifyHtml: 'Kiểm tra công thức lũy thừa cho <code>C<sub>n</sub>H<sub>2n</sub>O₂</code> (với <code>n = 4</code>): số axit no đơn chức là <code>2<sup>n−3</sup> = 2¹ = 2</code>, số este no đơn chức là <code>2<sup>n−2</sup> = 2² = 4</code>; tổng số chất đơn chức mạch hở tác dụng <code>NaOH</code> là <code>2 + 4 = 6</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của bài toán Đếm Đồng Phân C₄H₈O₂</div><ul><li><b>Bẫy 1 (Bỏ sót 2 đồng phân Axit cacboxylic — lỗi sai của hơn 60% thí sinh!):</b> Đọc thấy "phản ứng với dung dịch <code>NaOH</code> đun nóng" liền mặc định chất đó phải là Este nên trả lời đáp số sai <code>4</code>! Hãy đọc từng chữ: đề ghi <b>"hợp chất hữu cơ đơn chức"</b> chứ không ghi "este", mà axit cacboxylic trung hòa <code>NaOH</code> ngay cả ở nhiệt độ thường lẫn khi đun nóng!</li><li><b>Bẫy 2 (Viết thêm este có R₂ = H dẫn tới trùng với axit, hoặc quên este fomat R₁ = H):</b> Nếu quên trường hợp <code>R₁ = H</code> sẽ mất 2 este fomat (còn <code>4</code> chất); ngược lại nếu cho cả <code>R₂ = H</code> ở mục este rồi lại cộng riêng axit sẽ bị đếm trùng thành đáp số sai <code>8</code>!</li><li><b>Bẫy 3 (Quên tách nhánh gốc −C₃H₇):</b> Chỉ viết mạch thẳng cho cả <code>C₃H₇COOH</code> và <code>HCOOC₃H₇</code>, bỏ sót axit isobutiric và isopropyl fomat dẫn tới đáp số sai <code>4</code>.</li></ul>'
      },
      exam4: {
        title: 'Đặc Sản Chuyên Hóa: Xà Phòng Hóa Este Của Phenol Tỉ Lệ 1 : 2 Với NaOH',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & HSG Hóa 9 Cấp Tỉnh',
        twistSummary: 'Este của phenol tiêu tốn 2 mol NaOH trên 1 mol este để tạo ra HAI muối hữu cơ và 1 mol H₂O (bắt buộc trừ khối lượng nước khi tính chất rắn khan!).',
        answerUnit: 'g',
        answerTolerance: { value: 33.7, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng chất rắn khan thu được (g)...',
        acceptedAnswers: ['33.7', '33.70', '337/10'],
        statementHtml: `
          <p>Hợp chất hữu cơ đơn chức <code>P</code> có công thức phân tử <code>C₈H₈O₂</code> (chứa vòng benzen thơm). Đun nóng hoàn toàn <code>0.15 mol</code> <code>P</code> với dung dịch chứa <code>0.40 mol</code> <code>NaOH</code> thấy có đúng <code>0.30 mol</code> <code>NaOH</code> đã tham gia phản ứng, thu được dung dịch chỉ chứa hai muối hữu cơ, nước và <code>0.10 mol</code> <code>NaOH</code> còn dư (không sinh ra ancol). Biết <code>P</code> không tham gia phản ứng tráng bạc với dung dịch <code>AgNO₃/NH₃</code>. Cô cạn hoàn toàn dung dịch sau phản ứng thu được <code>m</code> gam chất rắn khan. Cho nguyên tử khối: <code>H = 1, C = 12, O = 16, Na = 23</code>.</p>
          <p>Tính khối lượng chất rắn khan <code>m</code> (theo đơn vị <code>g</code>) thu được sau khi cô cạn.</p>
        `,
        hints: [
          'Vì sao một hợp chất <b>đơn chức</b> <code>C₈H₈O₂</code> lại phản ứng với <code>NaOH</code> theo tỉ lệ mol <code>0.30 : 0.15 = 2 : 1</code> và tạo ra <b>hai muối + nước</b>? Đó là dấu hiệu nhận diện độc quyền của <b>este của phenol</b> (<code>R−COO−C₆H₄R\'</code>)!',
          'Viết phương trình tổng quát: <code>R−COO−C₆H₄R\' + 2NaOH ⟶ RCOONa + R\'C₆H₄ONa + H₂O</code>. Chú ý có <b><code>1 mol H₂O</code></b> sinh ra cho mỗi mol este <code>P</code>!',
          'Dùng Bảo toàn Khối lượng: <code>m<sub>rắn khan</sub> = m(P) + m(NaOH<sub>ban đầu</sub>) − m(H₂O<sub>sinh ra</sub>)</code> (hoặc xác định chính xác công thức <code>CH₃COOC₆H₅</code> để cộng khối lượng hai muối và <code>NaOH</code> dư)!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Thông thường một hợp chất hữu cơ <b>đơn chức</b> chỉ phản ứng với <code>NaOH</code> theo tỉ lệ mol <code>1 : 1</code>. Thế nhưng tại sao ở bài toán đặc sản Chuyên Hóa này, <code>0.15 mol</code> chất đơn chức <code>P (C₈H₈O₂)</code> lại tiêu tốn đúng <code>0.30 mol NaOH</code> (tỉ lệ <b><code>1 : 2</code></b>) và sinh ra tới <b>hai muối hữu cơ + nước</b> mà không hề có ancol? Đó là "dấu vân tay độc quyền" của <b>Este của Phenol (<code>R−COO−C₆H₄−R'</code>)</b>: phân tử <code>NaOH</code> thứ nhất cắt liên kết este giải phóng muối cacboxylat <code>RCOONa</code> và một phân tử phenol <code>HO−C₆H₄−R'</code>; vì nhóm <code>−OH</code> gắn trực tiếp vào cacbon vòng benzen có tính axit yếu, nó lập tức trung hòa tiếp phân tử <code>NaOH</code> thứ hai để tạo muối phenolat <code>NaO−C₆H₄−R'</code> kèm theo <b><code>1</code> phân tử nước <code>H₂O</code></b>! Khi cô cạn, chính lượng <code>H₂O</code> mới sinh này bay hơi đi — ai quên trừ <code>m(H₂O)</code> sẽ rơi thẳng vào bẫy <code>36.4 g</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Nhận diện este của phenol &amp; Khóa công thức cấu tạo từ giả thiết không tráng bạc):</b> Tỉ lệ <code>n(NaOH<sub>pư</sub>) : n(P) = 0.30 : 0.15 = 2 : 1</code> trên hợp chất đơn chức <code>C₈H₈O₂ (M = 136 g/mol)</code> xác nhận <code>P</code> là este của phenol; không tráng bạc loại bỏ các đồng phân fomat <code>HCOO−C₆H₄−CH₃</code>, chốt <code>P</code> là phenyl axetat <code>CH₃COOC₆H₅</code>.</li>
            <li><b>Mở khóa 2 (Xác định chính xác số mol H₂O sinh ra trong phản ứng 1 : 2):</b> Theo phương trình <code>CH₃COOC₆H₅ + 2NaOH ⟶ CH₃COONa + C₆H₅ONa + H₂O</code>, cứ <code>1 mol</code> este của phenol phản ứng sinh ra đúng <code>1 mol H₂O</code> ⇒ <code>n(H₂O) = 0.15 mol</code> (<code>2.70 g</code>).</li>
            <li><b>Mở khóa 3 (Bảo toàn Khối lượng có trừ nước bay hơi &amp; Kiểm chứng bằng tổng 3 chất rắn):</b> Lấy <code>m(P) + m(NaOH<sub>ban đầu</sub>) − m(H₂O<sub>sinh ra</sub>) = 20.40 + 16.00 − 2.70 = 33.70 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Tính độ bất bão hòa &amp; Biện luận bản chất Este của Phenol):</b></p>
          <ul>
            <li>Hợp chất hữu cơ đơn chức <code>P</code> có công thức phân tử <code>C₈H₈O₂</code>: khối lượng mol <code>M(P) = 8 × 12 + 8 × 1 + 2 × 16 = 136 g/mol</code>; độ bất bão hòa <code>k = (2 × 8 + 2 − 8) ÷ 2 = 5</code> (gồm <code>4</code> của vòng benzen thơm và <code>1</code> của nhóm <code>−COO−</code>).</li>
            <li>Số mol các chất: <code>n(P) = 0.15 mol</code>; <code>n(NaOH)<sub>đầu</sub> = 0.40 mol</code>; lượng kiềm phản ứng thực tế là <code>n(NaOH)<sub>pư</sub> = 0.30 mol</code> (còn dư <code>0.10 mol NaOH</code>).</li>
            <li>Xét tỉ số mol phản ứng <code>n(NaOH)<sub>pư</sub> : n(P) = 0.30 : 0.15 = 2 : 1</code>, sản phẩm tạo hai muối hữu cơ và nước (không có ancol) ⇒ <code>P</code> bắt buộc là <b>este của phenol</b> có dạng <code>R−COO−C₆H₄−R'</code>.</li>
            <li>Vì <code>P</code> không tham gia phản ứng tráng bạc với <code>AgNO₃/NH₃</code> nên <code>P</code> không chứa gốc fomat <code>H−COO−</code> (loại 3 đồng phân <i>o-, m-, p-</i><code>HCOO−C₆H₄−CH₃</code>), suy ra công thức cấu tạo duy nhất của <code>P</code> là <b>phenyl axetat (<code>CH₃−COO−C₆H₅</code>)</b>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Chất <code>P</code> là phenyl axetat <code>CH₃COOC₆H₅ (M = 136 g/mol, 0.15 mol)</code> phản ứng hết với <code>0.30 mol NaOH</code>, còn dư <code>0.10 mol NaOH</code>.</p>

          <p><b>Bước 2 (Viết phương trình xà phòng hóa 1 : 2 &amp; Thiết lập Bảo toàn Khối lượng có trừ H₂O):</b></p>
          <p>Quá trình đun nóng phenyl axetat với dung dịch <code>NaOH</code> diễn ra trọn vẹn tạo muối natri axetat, muối natri phenolat và giải phóng <code>1</code> phân tử nước cho mỗi phân tử este:</p>
          <div class="math-block">CH₃COOC₆H₅ + 2NaOH <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> CH₃COONa + C₆H₅ONa + H₂O</div>
          <p>Khi cô cạn hoàn toàn dung dịch sau phản ứng, toàn bộ nước dung môi cùng <b>lượng nước <code>H₂O</code> mới sinh ra từ phản ứng</b> đều bay hơi hết; phần chất rắn khan còn lại chứa toàn bộ <code>CH₃COONa</code>, <code>C₆H₅ONa</code> và <code>NaOH</code> dư. Áp dụng Định luật Bảo toàn Khối lượng với <code>n(H₂O)<sub>sinh ra</sub> = n(P)</code>:</p>
          <div class="math-block">m(P) + m(NaOH)<sub>đầu</sub> = m<sub>rắn khan</sub> + m(H₂O)<sub>sinh ra</sub> &nbsp;⟹&nbsp; m = m(P) + m(NaOH)<sub>đầu</sub> − 18 × n(P)</div>
          <ul>
            <li><code>m(NaOH)<sub>đầu</sub> = 40 × 0.40</code>: tính gộp cả <code>0.30 mol NaOH</code> phản ứng và <code>0.10 mol NaOH</code> dư nằm lại trong rắn khan.</li>
            <li><code>18 × n(P)</code>: khối lượng nước hóa học sinh ra do nhóm <code>−OH</code> phenol trung hòa với <code>NaOH</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Khối lượng chất rắn khan thỏa mãn hệ thức <code>m = 136n(P) + 40n(NaOH)<sub>đầu</sub> − 18n(P)</code>.</p>

          <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước &amp; Tìm khối lượng chất rắn khan m):</b></p>
          <p>Tính riêng khối lượng từng thành phần trong phương trình bảo toàn khối lượng:</p>
          <ul>
            <li>Khối lượng phenyl axetat ban đầu: <code>m(P) = 0.15 mol × 136 g/mol = 20.40 g</code>.</li>
            <li>Tổng khối lượng <code>NaOH</code> (<code>M(NaOH) = 23 + 16 + 1 = 40 g/mol</code>) ban đầu: <code>m(NaOH)<sub>đầu</sub> = 0.40 mol × 40 g/mol = 16.00 g</code>.</li>
            <li>Khối lượng nước (<code>M(H₂O) = 2 × 1 + 16 = 18 g/mol</code>) sinh ra từ phản ứng: <code>m(H₂O)<sub>sinh ra</sub> = 0.15 mol × 18 g/mol = 2.70 g</code>.</li>
          </ul>
          <div class="math-block">m = 20.40 + 16.00 − 2.70 = 36.40 − 2.70 = 33.70 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng chất rắn khan thu được sau khi cô cạn là <code>m = 33.7 g</code>.</p>

          <p><b>Bước 4 (Kiểm chứng Bảo toàn Nguyên tố Natri, Cộng kiểm tra từng muối &amp; Kết luận):</b></p>
          <p>Ta kiểm tra lại từng nguyên tố và từng chất nằm trong <code>33.70 g</code> chất rắn khan:</p>
          <ul>
            <li>Bảo toàn Nguyên tố Natri: <code>0.15 mol Na (trong CH₃COONa) + 0.15 mol Na (trong C₆H₅ONa) + 0.10 mol Na (trong NaOH dư) = 0.40 mol = n(NaOH)<sub>đầu</sub></code>.</li>
            <li>Tổng khối lượng trực tiếp 3 chất rắn (với <code>M(CH₃COONa) = 2 × 12 + 3 × 1 + 2 × 16 + 23 = 82 g/mol</code> và <code>M(C₆H₅ONa) = 6 × 12 + 5 × 1 + 16 + 23 = 116 g/mol</code>): <code>0.15 × 82 (12.30 g) + 0.15 × 116 (17.40 g) + 0.10 × 40 (4.00 g) = 33.70 g</code> (khớp tuyệt đối <code>100%</code>!).</li>
          </ul>
          <p>Vậy khối lượng chất rắn khan thu được sau khi cô cạn là <code>33.7 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Xác định công thức phân tử và khối lượng mol của cả 3 hợp phần trong chất rắn khan):</b></p>
          <p>Thay vì dùng Bảo toàn Khối lượng tổng thể, từ cấu tạo duy nhất đã giải mã được là phenyl axetat <code>CH₃COOC₆H₅ (0.15 mol)</code> tác dụng với <code>0.40 mol NaOH</code>, ta liệt kê thẳng 3 chất rắn không bay hơi nằm lại trong chén cô cạn:<br>
          • Muối thứ nhất: <code>0.15 mol CH₃COONa</code> có <code>M = 15 + 44 + 23 = 82 g/mol</code>.<br>
          • Muối thứ hai: <code>0.15 mol C₆H₅ONa</code> có <code>M = (6 × 12 + 5) + 16 + 23 = 77 + 39 = 116 g/mol</code>.<br>
          • Kiềm còn dư: <code>0.40 − 2 × 0.15 = 0.10 mol NaOH</code> có <code>M = 40 g/mol</code>.</p>

          <p><b>Bước 2 (Cộng tổng khối lượng 3 hợp phần rắn khan):</b></p>
          <div class="math-block">m = 0.15 × 82 + 0.15 × 116 + 0.10 × 40 = 12.30 + 17.40 + 4.00 = 33.70 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Cách 2 cực kỳ trực quan (không sợ quên trừ nước vì nước không nằm trong danh sách rắn khan!) và cần thiết khi đề hỏi thêm phần trăm khối lượng của muối phenolat trong hỗn hợp rắn (<code>17.4 ÷ 33.7 ≈ 51.63%</code>). Tuy nhiên, Cách 1 có uy lực tổng quát vượt trội: ngay cả khi đề <b>bỏ giả thiết "không tráng bạc"</b> và cho <code>P</code> là hỗn hợp bất kỳ của cả 4 đồng phân este phenol <code>C₈H₈O₂</code> (gồm phenyl axetat và <i>o-, m-, p-</i>crezyl fomat), Cách 1 vẫn cho đáp số <code>33.7 g</code> trong 1 dòng mà không cần biết tỉ lệ từng đồng phân!</p>
        `,
        finalAnswerHtml: 'Khối lượng chất rắn khan thu được sau khi cô cạn là <code>33.7 g</code>.',
        answerCalcHtml: '<code>P là CH₃COOC₆H₅ (M = 136, este của phenol) ⟹ n(H₂O<sub>sinh ra</sub>) = n(P) = 0.15 mol; BTKL: m = 0.15 × 136 + 0.40 × 40 − 0.15 × 18 = 20.4 + 16.0 − 2.7 = 33.7 g</code>.',
        answerVerifyHtml: 'Kiểm chứng độc lập bằng tổng khối lượng 3 chất rắn: <code>m(CH₃COONa) + m(C₆H₅ONa) + m(NaOH<sub>dư</sub>) = 0.15 × 82 + 0.15 × 116 + 0.10 × 40 = 12.3 + 17.4 + 4.0 = 33.7 g</code> (trùng khít 100%).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của Đặc Sản Este Của Phenol</div><ul><li><b>Bẫy 1 (Quên trừ 0.15 mol H₂O sinh ra khi cô cạn — bẫy rụng điểm số 1!):</b> Thấy đề ghi "không sinh ra ancol" nên nhiều bạn tưởng không có sản phẩm nào bay hơi, lấy luôn <code>m = m(P) + m(NaOH) = 20.4 + 16.0</code> dẫn tới đáp số sai <code>36.4 g</code>! Khắc cốt ghi tâm: <code>Este của phenol + 2NaOH ⟶ 2 Muối + 1 H₂O</code>!</li><li><b>Bẫy 2 (Quên cộng 0.10 mol NaOH còn dư vào chất rắn khan):</b> Chỉ tính tổng khối lượng hai muối <code>12.3 + 17.4</code> mà bỏ quên <code>4.0 g NaOH</code> dư, dẫn tới đáp số sai <code>29.7 g</code>.</li><li><b>Bẫy 3 (Nhầm este của ancol thơm Benzyl với este của Phenol):</b> Trong các đồng phân của <code>C₈H₈O₂</code>, chất <code>HCOO−CH₂−C₆H₅</code> (benzyl fomat) có nhóm <code>−O−</code> gắn vào nhóm <code>−CH₂−</code> ngoài vòng benzen nên là <b>este của ancol thơm</b> (chỉ phản ứng <code>1 : 1</code> với <code>NaOH</code> tạo <code>HCOONa + C₆H₅CH₂OH</code>, không sinh nước!).</li></ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 206: MA TRẬN NHẬN BIẾT KHÔNG THUỐC THỬ NGOÀI & MUỐI NGẬM NƯỚC
       ====================================================================== */
    {
      id: 206,
      grade: 2,
      domain: 'lab',
      curriculumRank: 7,
      traditions: ['vn', 'ru_eu'],
      topic: 'Chuyên đề 07: Ma Trận Nhận Biết Không Thuốc Thử Ngoài & Muối Ngậm Nước',
      shortTitle: 'Ma Trận Nhận Biết Không Thuốc Thử Ngoài & Muối Ngậm Nước',
      title: 'Ma Trận Phản Ứng Chéo 4 × 4 Nhận Biết Không Dùng Thuốc Thử Ngoài',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & Trường Phái Mendeleev Nga / IJSO',
      stars: 4,
      vizId: 'chem_206_ident',
      vizTitle: 'Bảng Ma Trận Ống Nghiệm Nhỏ Chéo (Khí ↑ / Kết Tủa ↓) & Lò TGA Muối Ngậm Nước',
      vizGuideHtml: 'Nhấp vào các ô giao nhau hoặc kéo thanh trượt bước thử nghiệm trên ma trận ống nghiệm để quan sát bọt khí sủi lên và màu kết tủa đặc trưng.',
      answerUnit: 'g/mol',
      answerPlaceholder: 'Nhập phân tử khối của chất tan trong ống nghiệm (I)...',
      acceptedAnswers: ['106'],
      statementHtml: `
        <p>Có 4 ống nghiệm mất nhãn đánh ký hiệu ngẫu nhiên <code>(I), (II), (III), (IV)</code> chứa riêng biệt 4 dung dịch không màu: <code>Na₂CO₃</code>, <code>HCl</code>, <code>BaCl₂</code> và <code>NaCl</code>. Không dùng thêm bất kỳ thuốc thử hay giấy chỉ thị nào từ bên ngoài, học sinh trích mẫu thử và nhỏ chéo từng cặp dung dịch vào nhau để lập <b>ma trận hiện tượng</b> <code>4 × 4</code>. Tổng kết kết quả của mỗi ống khi thử lần lượt với 3 ống còn lại:</p>
        <ul>
          <li>Ống <code>(I)</code>: có <b>1 lần sủi bọt khí không màu</b> (<code>↑</code>) và <b>1 lần xuất hiện kết tủa trắng</b> (<code>↓</code>).</li>
          <li>Ống <code>(II)</code>: chỉ có <b>1 lần sủi bọt khí không màu</b> (<code>↑</code>), không có kết tủa.</li>
          <li>Ống <code>(III)</code>: chỉ có <b>1 lần xuất hiện kết tủa trắng</b> (<code>↓</code>), không có khí.</li>
          <li>Ống <code>(IV)</code>: không có hiện tượng gì với cả 3 ống còn lại.</li>
        </ul>
        <p>Cho nguyên tử khối: <code>H = 1, C = 12, O = 16, Na = 23, Cl = 35.5, Ba = 137</code>.</p>
        <p>Tính phân tử khối của chất tan có trong ống nghiệm <code>(I)</code> (theo đơn vị <code>g/mol</code>).</p>
      `,
      hints: [
        'Hãy kẻ nhanh một bảng vuông 4 hàng × 4 cột ghi tên 4 chất <code>Na₂CO₃, HCl, BaCl₂, NaCl</code> ở lề ngoài và điền ký hiệu <code>↑</code> (khí), <code>↓</code> (kết tủa trắng), hoặc <code>—</code> (không hiện tượng) vào từng ô giao nhau!',
        'Trong 4 chất đã cho, chất nào vừa có gốc cacbonat để tạo khí <code>CO₂↑</code> với axit <code>HCl</code>, lại vừa tạo kết tủa trắng <code>BaCO₃↓</code> với muối bari <code>BaCl₂</code>?',
        'Xác định đúng công thức hóa học của chất trong ống <code>(I)</code> rồi tính phân tử khối <code>M</code> theo bảng nguyên tử khối đề cho.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Bài toán nhận biết các dung dịch mất nhãn <b>không dùng thêm bất kỳ thuốc thử nào từ bên ngoài</b> là niềm tự hào của trường phái Hóa phân tích thực nghiệm Nga – Việt Nam. Thay vì trông chờ vào giấy quỳ tím hay phenolphtalein, ta biến chính <code>N</code> lọ hóa chất thành thuốc thử của nhau bằng cách trích mẫu và nhỏ chéo từng cặp để lập một <b>Ma trận hiện tượng đối xứng <code>N × N</code></b> (bỏ đường chéo chính). Mỗi chất sẽ sở hữu một "chữ ký hiện tượng" (số lần sủi bọt khí <code>↑</code>, số lần xuất hiện kết tủa <code>↓</code>). Khi chữ ký của một chất là duy nhất trong tập hợp, danh tính của lọ đó được giải mã ngay lập tức!</p>
        <ol>
          <li><b>Mở khóa 1 (Quét toàn bộ 6 cặp tổ hợp trong tập 4 dung dịch):</b> Với 4 chất <code>{Na₂CO₃, HCl, BaCl₂, NaCl}</code> có <code>4 × 3 ÷ 2 = 6</code> cặp thử đôi một; theo điều kiện phản ứng trao đổi ion, chỉ có đúng <b><code>2</code> cặp</b> sinh hiện tượng là <code>Na₂CO₃ + HCl</code> (sủi bọt khí <code>CO₂↑</code>) và <code>Na₂CO₃ + BaCl₂</code> (kết tủa trắng <code>BaCO₃↓</code>).</li>
          <li><b>Mở khóa 2 (Tổng hợp chữ ký hàng ngang &amp; Ánh xạ 1–1 vào 4 ống nghiệm):</b> <code>Na₂CO₃</code> là chất duy nhất sở hữu đồng thời cả hai hiện tượng <code>(1↑, 1↓)</code>, khớp chính xác với mô tả của ống nghiệm <code>(I)</code>!</li>
          <li><b>Mở khóa 3 (Viết đúng công thức hóa trị Na₂CO₃ &amp; Tính phân tử khối):</b> Gốc cacbonat <code>CO₃²⁻</code> hóa trị <code>II</code> ghép với hai ion <code>Na⁺</code> hóa trị <code>I</code> cho phân tử khối <code>M(Na₂CO₃) = 2 × 23 + 12 + 3 × 16 = 106 g/mol</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Ma trận phản ứng chéo 4 × 4 ★',
          title: 'Kiểm định điều kiện trao đổi ion trên từng cặp và ánh xạ chữ ký hiện tượng 1–1',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Xác định không gian phép thử &amp; Bảng nguyên tử khối):</b></p>
            <ul>
              <li>Tập hợp 4 dung dịch không màu đựng riêng biệt trong 4 ống nghiệm mất nhãn <code>(I), (II), (III), (IV)</code>: <code>Na₂CO₃</code>, <code>HCl</code>, <code>BaCl₂</code> và <code>NaCl</code>.</li>
              <li>Khi trích mẫu nhỏ chéo từng ống nghiệm với <code>3</code> ống còn lại (không tính phép nhỏ một ống vào chính nó), tổng số cặp tương tác đôi một trong hệ là <code>C₂⁴ = (4 × 3) ÷ 2 = 6</code> cặp.</li>
              <li>Bảng chữ ký thực nghiệm đề cho: Ống <code>(I)</code> có <code>(1↑, 1↓)</code>; Ống <code>(II)</code> có <code>(1↑, 0↓)</code>; Ống <code>(III)</code> có <code>(0↑, 1↓)</code>; Ống <code>(IV)</code> có <code>(0↑, 0↓)</code>. Nguyên tử khối: <code>Na = 23, C = 12, O = 16, H = 1, Cl = 35.5, Ba = 137</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Bốn ống nghiệm có 4 chữ ký hiện tượng đôi một phân biệt hoàn toàn: <code>(1↑, 1↓)</code>, <code>(1↑)</code>, <code>(1↓)</code> và <code>(0)</code>.</p>

            <p><b>Bước 2 (Xét điều kiện phản ứng trao đổi ion &amp; Thiết lập phương trình tạo khí / kết tủa):</b></p>
            <p>Theo điều kiện phản ứng trao đổi ion trong dung dịch chất điện ly (phải tạo chất kết tủa, chất khí bay hơi hoặc chất điện ly yếu như <code>H₂O</code>), trong <code>6</code> cặp ghép đôi từ <code>{Na₂CO₃, HCl, BaCl₂, NaCl}</code> có <code>4</code> cặp cùng gốc <code>Cl⁻</code> hoặc cùng cation <code>Na⁺</code> hoàn toàn không phản ứng (<code>HCl + BaCl₂</code>, <code>HCl + NaCl</code>, <code>BaCl₂ + NaCl</code>, <code>Na₂CO₃ + NaCl</code>), chỉ có đúng <b>2 cặp</b> xảy ra phản ứng hóa học:</p>
            <div class="math-block">(1) Na₂CO₃ + 2HCl <span class="chem-arrow"><span class="arr">⟶</span></span> 2NaCl + CO₂↑ + H₂O &nbsp;&nbsp;(ion: CO₃²⁻ + 2H⁺ ⟶ CO₂↑ + H₂O, sủi bọt khí không màu)</div>
            <div class="math-block">(2) Na₂CO₃ + BaCl₂ <span class="chem-arrow"><span class="arr">⟶</span></span> BaCO₃↓ + 2NaCl &nbsp;&nbsp;(ion: Ba²⁺ + CO₃²⁻ ⟶ BaCO₃↓, xuất hiện kết tủa trắng)</div>
            <ul>
              <li>Đếm chữ ký lý thuyết của <code>Na₂CO₃</code> (tham gia cả phản ứng 1 và 2): <b><code>1</code> lần khí <code>↑</code> + <code>1</code> lần kết tủa trắng <code>↓</code></b>.</li>
              <li>Đếm chữ ký lý thuyết của <code>HCl</code> (chỉ tham gia phản ứng 1): <b><code>1</code> lần khí <code>↑</code></b>.</li>
              <li>Đếm chữ ký lý thuyết của <code>BaCl₂</code> (chỉ tham gia phản ứng 2): <b><code>1</code> lần kết tủa trắng <code>↓</code></b>.</li>
              <li>Đếm chữ ký lý thuyết của <code>NaCl</code> (không tham gia phản ứng nào): <b>không có hiện tượng</b>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Bảng chữ ký lý thuyết của <code>(Na₂CO₃ ; HCl ; BaCl₂ ; NaCl)</code> tương ứng duy nhất 1–1 với <code>((I) ; (II) ; (III) ; (IV))</code>.</p>

            <p><b>Bước 3 (Định danh toàn bộ 4 ống nghiệm &amp; Tính phân tử khối chất tan ống I):</b></p>
            <p>Đối chiếu trực tiếp kết quả Bước 2 với dữ kiện thực nghiệm của đề bài:</p>
            <ul>
              <li>Ống <code>(I)</code> là dung dịch <b><code>Na₂CO₃</code></b>; Ống <code>(II)</code> là <code>HCl</code>; Ống <code>(III)</code> là <code>BaCl₂</code>; Ống <code>(IV)</code> là <code>NaCl</code>.</li>
            </ul>
            <p>Tính phân tử khối (khối lượng mol) của chất tan natri cacbonat <code>Na₂CO₃</code> trong ống nghiệm <code>(I)</code>:</p>
            <div class="math-block">M(Na₂CO₃) = 2 × M(Na) + 1 × M(C) + 3 × M(O) = 2 × 23 + 12 + 3 × 16 = 46 + 12 + 48 = 106 g/mol</div>
            <p>✅ <b>Chốt Bước 3:</b> Chất tan trong ống nghiệm <code>(I)</code> là <code>Na₂CO₃</code> có phân tử khối bằng <code>106 g/mol</code>.</p>

            <p><b>Bước 4 (Kiểm chứng định lý chẵn lẻ đối xứng của Ma trận phản ứng &amp; Kết luận):</b></p>
            <p>Trong mọi bảng ma trận phản ứng đối xứng (không có phản ứng phụ thuộc thứ tự đổ khi thử định tính dư):</p>
            <ul>
              <li>Mỗi phản ứng sinh khí giữa 2 ống làm tăng bộ đếm <code>↑</code> của cả 2 ống đó lên 1, nên tổng số lần ghi nhận <code>↑</code> trên cả 4 ống phải là số chẵn: <code>1 (ống I) + 1 (ống II) + 0 + 0 = 2</code> (đúng bằng <code>2 × 1</code> cặp tạo khí).</li>
              <li>Tổng số lần ghi nhận <code>↓</code> trên cả 4 ống: <code>1 (ống I) + 0 + 1 (ống III) + 0 = 2</code> (đúng bằng <code>2 × 1</code> cặp tạo kết tủa).</li>
            </ul>
            <p>Vậy phân tử khối của chất tan có trong ống nghiệm <code>(I)</code> là <code>106 g/mol</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Đồ thị bậc đỉnh & Loại bỏ ion khán giả',
          title: 'Xóa nhanh hai ion trơ Na⁺, Cl⁻ để chỉ định trực tiếp nút trung tâm bậc 2 duy nhất',
          bodyHtml: `
            <p><b>Bước 1 (Tối giản hệ 4 chất bằng cách gạch bỏ các ion khán giả trơ):</b></p>
            <p>Quan sát thành phần ion của cả 4 dung dịch <code>{2Na⁺ + CO₃²⁻ ; H⁺ + Cl⁻ ; Ba²⁺ + 2Cl⁻ ; Na⁺ + Cl⁻}</code>: hai ion <code>Na⁺</code> và <code>Cl⁻</code> hoàn toàn không tạo được bất kỳ kết tủa hay chất khí nào với mọi ion khác trong tập hợp này! Khi gạch bỏ <code>Na⁺</code> và <code>Cl⁻</code>, 4 dung dịch rút gọn về 4 thực thể: <code>{CO₃²⁻ ; H⁺ ; Ba²⁺ ; ∅ (trơ)}</code>.</p>

            <p><b>Bước 2 (Đối chiếu bậc đỉnh trên đồ thị tương tác ion):</b></p>
            <p>Biểu diễn mỗi ống nghiệm là một đỉnh đồ thị, bậc của đỉnh <code>deg(v)</code> là tổng số hiện tượng khi thử với các đỉnh khác. Đề cho <code>deg(I) = 2</code> (gồm 1 cạnh khí và 1 cạnh tủa), <code>deg(II) = 1</code>, <code>deg(III) = 1</code>, <code>deg(IV) = 0</code>. Giữa hai cation <code>H⁺</code> và <code>Ba²⁺</code> (cùng dấu điện tích dương nên không thể tự phản ứng với nhau!), chỉ có duy nhất anion <code>CO₃²⁻</code> nối được với cả hai:</p>
            <div class="math-block">H⁺ <span class="chem-arrow"><span class="cond">CO₂↑</span><span class="arr">⟷</span></span> CO₃²⁻ (Ống I: Na₂CO₃) <span class="chem-arrow"><span class="cond">BaCO₃↓</span><span class="arr">⟷</span></span> Ba²⁺ &nbsp;⟹&nbsp; M(Na₂CO₃) = 2 × 23 + 60 = 106 g/mol</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
            <p>Cách 1 là khuôn trình bày bảng chuẩn mực để ăn trọn điểm tự luận tuyển sinh vào 10 Chuyên Hóa. Còn tư duy <b>gạch bỏ ion khán giả + đếm bậc đỉnh đồ thị</b> ở Cách 2 giúp thí sinh nhìn xuyên thấu ma trận 5–7 chất chỉ trong 10 giây mà không mất công kẻ bảng 25–49 ô trên giấy nháp!</p>
          `
        }
      ],
      finalAnswerHtml: 'Ống nghiệm <code>(I)</code> chứa dung dịch <code>Na₂CO₃</code> có phân tử khối chất tan bằng <code>106 g/mol</code>.',
      answerCalcHtml: '<code>Ống (I) tạo (1↑ với HCl + 1↓ với BaCl₂) ⟹ Ống (I) là Na₂CO₃ ⟹ M(Na₂CO₃) = 2 × 23 + 12 + 3 × 16 = 46 + 12 + 48 = 106 g/mol</code>.',
      answerVerifyHtml: 'Định danh đầy đủ 4 ống: <code>(I) = Na₂CO₃ (M = 106)</code>, <code>(II) = HCl (M = 36.5)</code>, <code>(III) = BaCl₂ (M = 208)</code>, <code>(IV) = NaCl (M = 58.5)</code>; kiểm tra 6 cặp chéo cho đúng 1 cặp khí <code>(I–II)</code> và 1 cặp kết tủa trắng <code>(I–III)</code>.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm Ma Trận Nhận Biết thường gặp</div><ul><li><b>Bẫy 1 (Viết sai công thức hóa trị của Natri Cacbonat thành NaCO₃):</b> Nhận diện đúng ống <code>(I)</code> là muối natri cacbonat nhưng quên mất gốc <code>CO₃²⁻</code> mang hóa trị <code>II</code>, tính nhầm <code>M(NaCO₃) = 23 + 12 + 48</code> dẫn tới đáp số sai <code>83 g/mol</code> (hoặc nhầm sang <code>NaHCO₃ = 84 g/mol</code> — chú ý <code>NaHCO₃</code> không tạo kết tủa với <code>BaCl₂</code>!).</li><li><b>Bẫy 2 (Tưởng BaCl₂ phản ứng tạo kết tủa với HCl hoặc NaCl):</b> Nhầm độ tan của <code>BaCl₂</code> (muối tan rất tốt!) với kết tủa <code>AgCl↓</code> nên đếm thừa kết tủa cho hàng của <code>BaCl₂</code>.</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Khi hai chất khác nhau trong bảng ma trận vô tình có <b>cùng một chữ ký hàng ngang</b> (ví dụ cùng <code>1↑ + 1↓</code>), ta bước sang <i>Nhận biết bậc 2</i>: dùng chính một chất vừa nhận biết xong ở bước 1 (hoặc lọc lấy kết tủa sinh ra ở bước 1) làm "thuốc thử nội sinh" để phân biệt cặp trùng chữ ký!</p>',
      exam2: {
        title: 'Giải Mã Chỉ Số Nước Kết Tinh Trong Tinh Thể Muối Epsom MgSO₄·nH₂O',
        exam: 'Đề Thi Olympic Lomonosov / Mendeleev Junior & Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP',
        twistSummary: 'Dùng phép nung tách nước nhiệt trọng lượng (TGA) để xác định tỉ lệ mol giữa muối khan còn lại và hơi nước bay đi.',
        answerUnit: '',
        answerPlaceholder: 'Nhập giá trị số nguyên n trong MgSO₄·nH₂O...',
        acceptedAnswers: ['7'],
        statementHtml: `
          <p>Đặt <code>24.6 g</code> tinh thể muối magie sunfat ngậm nước tinh khiết có công thức <code>MgSO₄·nH₂O</code> (muối Epsom dùng trong y học) vào chén nung và sấy ở <code>250 °C</code> cho tới khi toàn bộ nước kết tinh bay hơi hết (nhưng muối sunfat chưa bị phân hủy nhiệt). Sau khi để nguội trong bình hút ẩm, cân lại thu được đúng <code>12.0 g</code> muối khan <code>MgSO₄</code>. Cho nguyên tử khối: <code>H = 1, O = 16, Mg = 24, S = 32</code>.</p>
          <p>Xác định giá trị số nguyên <code>n</code> trong công thức tinh thể <code>MgSO₄·nH₂O</code>.</p>
        `,
        hints: [
          'Độ giảm khối lượng sau khi sấy ở <code>250 °C</code> chính là khối lượng nước kết tinh đã tách ra: <code>m(H₂O) = 24.6 − 12.0 = 12.6 g</code>.',
          'Tính phân tử khối của muối khan <code>MgSO₄</code> (<code>24 + 32 + 64 = 120 g/mol</code>) để tìm số mol <code>MgSO₄</code>, đồng thời chia <code>12.6 g</code> cho <code>18</code> để tìm số mol <code>H₂O</code>.',
          'Chỉ số <code>n</code> chính là tỉ số mol <code>n(H₂O) ÷ n(MgSO₄)</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Tinh thể muối ngậm nước (hidrat tinh thể) như muối Epsom <code>MgSO₄·nH₂O</code> không phải là một hỗn hợp ẩm ướt ngẫu nhiên, mà là một <b>hợp chất hóa học có thành phần tỉ lượng xác định</b>: các phân tử <code>H₂O</code> liên kết phối trí chặt chẽ quanh cation <code>Mg²⁺</code> và tạo cầu liên kết hiđro với anion <code>SO₄²⁻</code> trong ô mạng tinh thể nên <code>n</code> luôn là một hằng số nguyên xác định. Phép sấy tinh thể ở <code>250 °C</code> chính là phương pháp <b>Phân tích nhiệt trọng lượng (TGA — Thermogravimetric Analysis)</b>: toàn bộ nước kết tinh chuyển sang pha hơi bay đi, để lại toàn bộ muối khan <code>MgSO₄</code> nguyên vẹn ở đáy chén nung!</p>
          <ol>
            <li><b>Mở khóa 1 (Tách riêng khối lượng muối khan và khối lượng nước kết tinh):</b> Trong <code>24.6 g</code> tinh thể ban đầu có sẵn đúng <code>12.0 g</code> phần muối khan <code>MgSO₄</code>, phần khối lượng hao hụt sau khi sấy là khối lượng nước kết tinh: <code>m(H₂O) = 24.6 − 12.0 = 12.6 g</code>.</li>
            <li><b>Mở khóa 2 (Quy đổi hai hợp phần về đơn vị số mol chuẩn):</b> Tính phân tử khối <code>M(MgSO₄) = 24 + 32 + 64 = 120 g/mol ⟹ n(MgSO₄) = 12.0 ÷ 120 = 0.10 mol</code>; và <code>M(H₂O) = 18 g/mol ⟹ n(H₂O) = 12.6 ÷ 18 = 0.70 mol</code>.</li>
            <li><b>Mở khóa 3 (Lập tỉ số mol nguyên tử tinh thể chốt chỉ số n):</b> Chia <code>n(H₂O) ÷ n(MgSO₄) = 0.70 ÷ 0.10 = 7</code>, xác lập công thức muối Epsom <code>MgSO₄·7H₂O</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện nhiệt trọng lượng, Kiểm tra độ bền nhiệt &amp; Tính khối lượng mol):</b></p>
          <ul>
            <li>Khối lượng mẫu tinh thể hidrat ban đầu đem sấy: <code>m(MgSO₄·nH₂O) = 24.6 g</code>.</li>
            <li>Ở nhiệt độ sấy <code>250 °C</code>, toàn bộ nước kết tinh tách hoàn toàn ra khỏi mạng tinh thể và bay hơi, trong khi muối khan <code>MgSO₄</code> bền nhiệt (chỉ phân hủy ở trên <code>1100 °C</code>) nên thu được <code>m(MgSO₄) = 12.0 g</code> muối khan tinh khiết (để nguội trong bình hút ẩm giúp muối khan không tái hấp thụ hơi ẩm không khí!).</li>
            <li>Các hằng số khối lượng mol: <code>M(MgSO₄) = 24 + 32 + 4 × 16 = 120 g/mol</code> và <code>M(H₂O) = 2 × 1 + 16 = 18 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Mẫu <code>24.6 g MgSO₄·nH₂O</code> bị tách định lượng thành <code>12.0 g MgSO₄</code> rắn khan và phần hơi nước <code>H₂O</code> thoát ra.</p>

          <p><b>Bước 2 (Thiết lập phương trình tách nước kết tinh &amp; Hệ thức tỉ lượng tinh thể):</b></p>
          <p>Phương trình hóa học của quá trình sấy tách nước hoàn toàn:</p>
          <div class="math-block">MgSO₄·nH₂O (tinh thể) <span class="chem-arrow"><span class="cond">250 °C</span><span class="arr">⟶</span></span> MgSO₄ (khan) + n H₂O↑ (hơi)</div>
          <p>Áp dụng Định luật Bảo toàn Khối lượng để tìm khối lượng nước bay hơi và lập tỉ số mol giữa nước kết tinh với muối khan:</p>
          <div class="math-block">m(H₂O) = m<sub>hidrat</sub> − m<sub>khan</sub> &nbsp;⟹&nbsp; n = <span class="m-frac"><span class="num">n(H₂O)</span><span class="den">n(MgSO₄)</span></span> = <span class="m-frac"><span class="num">m(H₂O) ÷ 18</span><span class="den">m<sub>khan</sub> ÷ 120</span></span></div>
          <ul>
            <li><code>n(MgSO₄) = m<sub>khan</sub> ÷ 120</code> (<code>mol</code>): số mol muối magie sunfat khan (bằng đúng số mol tinh thể hidrat ban đầu).</li>
            <li><code>n(H₂O) = (m<sub>hidrat</sub> − m<sub>khan</sub>) ÷ 18</code> (<code>mol</code>): tổng số mol phân tử nước kết tinh đã bay hơi.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Chỉ số hidrat hóa được xác định tường minh bởi <code>n = n(H₂O) ÷ n(MgSO₄)</code>.</p>

          <p><b>Bước 3 (Thay số biến đổi tuần tự không nhảy bước &amp; Tìm số nguyên n):</b></p>
          <p>Tính số mol muối khan <code>MgSO₄</code> còn lại trong chén nung:</p>
          <div class="math-block">n(MgSO₄) = <span class="m-frac"><span class="num">12.0 g</span><span class="den">120 g/mol</span></span> = 0.10 mol</div>
          <p>Tính khối lượng và số mol hơi nước kết tinh đã bay hơi:</p>
          <div class="math-block">m(H₂O) = 24.6 − 12.0 = 12.6 g &nbsp;⟹&nbsp; n(H₂O) = <span class="m-frac"><span class="num">12.6 g</span><span class="den">18 g/mol</span></span> = 0.70 mol</div>
          <p>Lập tỉ số mol để xác định chỉ số <code>n</code>:</p>
          <div class="math-block">n = <span class="m-frac"><span class="num">0.70 mol</span><span class="den">0.10 mol</span></span> = 7</div>
          <p>✅ <b>Chốt Bước 3:</b> Chỉ số nước kết tinh là <code>n = 7</code>, ứng với công thức tinh thể magie sunfat heptahidrat <code>MgSO₄·7H₂O</code>.</p>

          <p><b>Bước 4 (Thử lại phần trăm khối lượng cấu trúc tinh thể thực tế &amp; Kết luận):</b></p>
          <p>Kiểm chứng ngược lại công thức <code>MgSO₄·7H₂O</code> (<code>M = 120 + 7 × 18 = 246 g/mol</code>) với dữ kiện gốc:</p>
          <ul>
            <li>Phần trăm khối lượng muối khan lý thuyết: <code>(120 ÷ 246) × 100% ≈ 48.7805%</code>; từ số liệu đề bài: <code>(12.0 ÷ 24.6) × 100% ≈ 48.7805%</code> (trùng khớp đến chữ số thập phân thứ tư!).</li>
            <li>Cấu trúc tinh thể thực nghiệm tia X của muối Epsom là <code>[Mg(H₂O)₆]SO₄·H₂O</code> (gồm 6 phân tử nước nội cầu phối trí bát diện quanh <code>Mg²⁺</code> tách ở <code>~150 °C</code> và 1 phân tử nước mạng lưới tách hết trước <code>250 °C</code>).</li>
          </ul>
          <p>Vậy giá trị số nguyên <code>n</code> trong công thức <code>MgSO₄·nH₂O</code> là <code>7</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Bảo toàn số mol đơn vị công thức từ tinh thể hidrat sang muối khan):</b></p>
          <p>Mỗi một phân tử công thức <code>MgSO₄·nH₂O</code> chứa đúng <code>1</code> ion <code>Mg²⁺</code> và <code>1</code> ion <code>SO₄²⁻</code>. Theo Bảo toàn Nguyên tố Magie (hoặc Lưu huỳnh), số mol tinh thể muối ngậm nước đem nung bằng đúng số mol muối khan thu được: <code>n(MgSO₄·nH₂O) = n(MgSO₄) = 12.0 ÷ 120 = 0.10 mol</code>.</p>

          <p><b>Bước 2 (Tính thẳng khối lượng mol tinh thể hidrat M<sub>hidrat</sub> rồi giải phương trình bậc nhất):</b></p>
          <p>Biết <code>0.10 mol</code> tinh thể nặng <code>24.6 g</code>, ta tìm ngay khối lượng mol của cả tinh thể <code>MgSO₄·nH₂O</code>:</p>
          <div class="math-block">M(MgSO₄·nH₂O) = <span class="m-frac"><span class="num">24.6 g</span><span class="den">0.10 mol</span></span> = 246 g/mol &nbsp;⟹&nbsp; 120 + 18n = 246 &nbsp;⟺&nbsp; 18n = 126 &nbsp;⟹&nbsp; n = <span class="m-frac"><span class="num">126</span><span class="den">18</span></span> = 7</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Tư duy tìm thẳng <code>M<sub>hidrat</sub> = m<sub>hidrat</sub> ÷ n<sub>muối</sub></code> ở Cách 2 mở rộng cực mạnh cho các bài toán <b>không sấy nhiệt</b> mà phân tích trong dung dịch nước (như Bài 4 phèn chua ở cuối chuyên đề này, hoặc hòa tan <code>24.6 g</code> muối Epsom rồi cho tác dụng với <code>BaCl₂</code> dư thu <code>23.3 g BaSO₄↓ = 0.10 mol</code> — lập tức suy ra <code>M = 246 ⟹ n = 7</code> trên 1 dòng!).</p>
        `,
        finalAnswerHtml: 'Chỉ số nước kết tinh là <code>n = 7</code> (công thức muối Epsom là <code>MgSO₄·7H₂O</code>).',
        answerCalcHtml: '<code>n(MgSO₄) = 12.0 ÷ 120 = 0.10 mol; m(H₂O) = 24.6 − 12.0 = 12.6 g ⟹ n(H₂O) = 12.6 ÷ 18 = 0.70 mol ⟹ n = 0.70 ÷ 0.10 = 7 (MgSO₄·7H₂O)</code>.',
        answerVerifyHtml: 'Kiểm chứng phân tử khối tinh thể: <code>M(MgSO₄·7H₂O) = 120 + 7 × 18 = 246 g/mol</code>; với <code>0.10 mol</code> tinh thể, khối lượng ban đầu là <code>0.10 × 246 = 24.6 g</code>, sau khi tách <code>0.70 mol H₂O (12.6 g)</code> còn đúng <code>12.0 g MgSO₄</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của bài toán Tinh Thể Muối Ngậm Nước</div><ul><li><b>Bẫy 1 (Đặt sai tỉ lệ chéo giữa khối lượng hidrat và phân tử khối muối khan):</b> Viết nhầm phương trình tỉ lệ <code>24.6 ÷ 120 = 12.6 ÷ (18n)</code> (dùng <code>24.6 g</code> hidrat chia cho <code>120</code> của muối khan thay vì <code>120 + 18n</code>!), giải ra đáp số sai <code>n ≈ 3.41</code> không nguyên!</li><li><b>Bẫy 2 (Lấy nhầm khối lượng muối khan 12.0 g làm khối lượng nước bay hơi):</b> Không thực hiện phép trừ <code>24.6 − 12.0</code> mà chia thẳng <code>(12.0 ÷ 18) ÷ 0.10</code> dẫn tới đáp số sai lẻ <code>6.67</code> (làm tròn bừa thành <code>6</code>!).</li><li><b>Bẫy 3 (Bẫy sấy chưa hết nước ở nhiệt độ thấp trong đề Olympic Nga):</b> Chú ý đề này sấy ở <code>250 °C</code> nói rõ <i>"toàn bộ nước kết tinh bay hơi hết"</i>; trong một số đề TGA nhiều nấc (ví dụ ở <code>120 °C</code> mới mất một phần nước tạo <code>MgSO₄·H₂O</code> rồi ở <code>250 °C</code> mới về <code>MgSO₄</code> khan), phải chú ý đọc đúng bậc nhiệt độ cuối cùng!</li></ul>'
      },
      exam3: {
        title: 'Nhận Biết Bậc 2 Năm Dung Dịch Mất Nhãn Không Dùng Thuốc Thử Ngoài',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & Ô Chữ Vô Cơ Trường Phái Nga Mendeleev',
        twistSummary: 'Khi hai lọ H₂SO₄ và Na₂CO₃ có chữ ký sơ cấp giống nhau (1↓ trắng + 1↑ không mùi), dùng chính kết tủa trắng sinh ra ở bước 1 để phá thế đối xứng!',
        answerUnit: 'g/mol',
        answerPlaceholder: 'Nhập phân tử khối của chất tan trong lọ (C)...',
        acceptedAnswers: ['98'],
        statementHtml: `
          <p>Có 5 lọ mất nhãn chứa riêng biệt 5 dung dịch không màu: <code>(NH₄)₂SO₄</code>, <code>Ba(OH)₂</code>, <code>NaOH</code>, <code>H₂SO₄</code> và <code>Na₂CO₃</code>. Học sinh tiến hành nhỏ chéo từng cặp dung dịch (có đun nhẹ) và ghi nhận:</p>
          <ul>
            <li>Lọ <code>(A)</code> tạo <b>1 lần vừa có kết tủa trắng vừa sủi khí mùi khai</b>, đồng thời tạo thêm <b>2 lần chỉ có kết tủa trắng</b>.</li>
            <li>Hai lọ <code>(B)</code> và <code>(C)</code> có bảng hiện tượng sơ cấp giống nhau: mỗi lọ đều tạo <b>1 lần kết tủa trắng</b> (khi nhỏ với lọ <code>A</code>) và <b>1 lần sủi bọt khí không mùi</b> (khi nhỏ với nhau).</li>
            <li>Để phân biệt <code>(B)</code> và <code>(C)</code> mà không dùng thuốc thử ngoài, học sinh lọc lấy phần kết tủa trắng tạo bởi cặp <code>(A) + (B)</code> rồi nhỏ tiếp dung dịch từ lọ <code>(C)</code> vào: thấy kết tủa đó sủi bọt khí tan ra đồng thời xuất hiện lớp kết tủa trắng mới bền vững!</li>
          </ul>
          <p>Cho nguyên tử khối: <code>H = 1, C = 12, N = 14, O = 16, Na = 23, S = 32, Ba = 137</code>.</p>
          <p>Tính phân tử khối của chất tan có trong lọ <code>(C)</code> (theo đơn vị <code>g/mol</code>).</p>
        `,
        hints: [
          'Trong 5 dung dịch, cặp duy nhất vừa sinh kết tủa trắng (<code>BaSO₄↓</code>) vừa sinh khí mùi khai (<code>NH₃↑</code>) là <code>Ba(OH)₂ + (NH₄)₂SO₄</code>! Lọ <code>(A)</code> còn tạo thêm 2 kết tủa trắng nữa (với <code>H₂SO₄</code> và <code>Na₂CO₃</code>) nên lọ <code>(A)</code> chắc chắn là <code>Ba(OH)₂</code>!',
          'Vậy hai lọ <code>(B), (C)</code> chính là cặp <code>{Na₂CO₃, H₂SO₄}</code>! Hai kết tủa trắng của chúng với <code>Ba(OH)₂</code> lần lượt là <code>BaCO₃↓</code> (tan được trong axit mạnh sủi khí <code>CO₂↑</code>!) và <code>BaSO₄↓</code> (không tan trong cả axit lẫn muối!).',
          'Vì kết tủa của <code>(A) + (B)</code> sủi bọt khí khi gặp dung dịch <code>(C)</code>, hãy kết luận lọ nào là <code>Na₂CO₃</code>, lọ nào là <code>H₂SO₄</code> và tính phân tử khối của lọ <code>(C)</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Ở Bài 1, cả 4 dung dịch may mắn có 4 chữ ký hiện tượng đôi một khác nhau ngay ở lần thử chéo đầu tiên (nhận biết bậc 1). Thế nhưng ở bài toán 5 lọ đỉnh cao này (<code>(NH₄)₂SO₄, Ba(OH)₂, NaOH, H₂SO₄, Na₂CO₃</code>), ma trận bậc 1 cố tình tạo ra một <b>cặp song sinh đồng bậc đối xứng</b>: hai lọ <code>H₂SO₄</code> và <code>Na₂CO₃</code> đều tạo <code>1</code> kết tủa trắng với <code>Ba(OH)₂</code> và <code>1</code> lần sủi bọt khí không mùi <code>CO₂↑</code> với nhau, ngoài ra không có hiện tượng mắt thường nào với <code>NaOH</code> lẫn <code>(NH₄)₂SO₄</code>! Tuyệt chiêu <b>Nhận biết hai tầng (Self-Reagent Cascade)</b> hóa giải thế cờ này bằng cách nhìn xuống đáy ống nghiệm: hai kết tủa trắng vừa sinh ra ở tầng 1 là <code>BaCO₃</code> và <code>BaSO₄</code> có độ bền axit khác nhau một trời một vực!</p>
          <ol>
            <li><b>Mở khóa 1 (Giải mã tầng 1 tìm lọ A và khoanh vùng cặp song sinh {B, C}):</b> Trong 5 chất, chỉ duy nhất <code>Ba(OH)₂</code> vừa tạo kết tủa trắng vừa sủi khí mùi khai (<code>BaSO₄↓ + 2NH₃↑</code> với <code>(NH₄)₂SO₄</code>) lại vừa tạo thêm 2 kết tủa trắng khác ⇒ Lọ <code>(A) = Ba(OH)₂</code>, và cặp <code>{(B), (C)} = {Na₂CO₃, H₂SO₄}</code>.</li>
            <li><b>Mở khóa 2 (Phá thế đối xứng ở tầng 2 bằng phản ứng chuyển kết tủa kèm sủi khí):</b> Kết tủa trắng của <code>(A) + (B)</code> khi nhỏ tiếp dung dịch <code>(C)</code> vào lại <i>sủi bọt khí tan ra và tạo kết tủa trắng mới bền vững</i> ⇒ Kết tủa bị hòa tan sủi khí phải là <code>BaCO₃</code>, còn dung dịch hòa tan nó tạo kết tủa mới <code>BaSO₄↓</code> bắt buộc là axit <code>H₂SO₄</code>!</li>
            <li><b>Mở khóa 3 (Khóa đúng vai trò thứ tự B vs C &amp; Tính phân tử khối lọ C):</b> Vì kết tủa <code>BaCO₃</code> đến từ cặp <code>(A) + (B)</code> nên <code>(B) = Na₂CO₃</code>, còn dung dịch nhỏ vào sau là <code>(C) = H₂SO₄</code> có <code>M = 98 g/mol</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện 5 dung dịch &amp; Thiết lập bảng chữ ký Ma trận bậc 1):</b></p>
          <ul>
            <li>Năm dung dịch không màu mất nhãn: <code>(NH₄)₂SO₄</code>, <code>Ba(OH)₂</code>, <code>NaOH</code>, <code>H₂SO₄</code> và <code>Na₂CO₃</code> (nhỏ chéo từng cặp có đun nhẹ).</li>
            <li>Quét toàn bộ các phản ứng có hiện tượng trên từng chất khi thử với 4 chất còn lại:
              <br>• <code>Ba(OH)₂</code>: phản ứng <code>Ba(OH)₂ + (NH₄)₂SO₄ ${H.rxn('t°')} BaSO₄↓ + 2NH₃↑ + 2H₂O</code> (kết tủa trắng + khí mùi khai); tạo <code>BaSO₄↓</code> trắng với <code>H₂SO₄</code>; tạo <code>BaCO₃↓</code> trắng với <code>Na₂CO₃</code> ⇒ Chữ ký: <b><code>1(↓ + ↑khai) + 2(↓)</code></b>.
              <br>• <code>(NH₄)₂SO₄</code>: tạo <code>1(↓ + ↑khai)</code> với <code>Ba(OH)₂</code> và <code>1(↑khai)</code> với <code>NaOH</code> đun nhẹ (<code>(NH₄)₂SO₄ + 2NaOH ${H.rxn('t°')} Na₂SO₄ + 2NH₃↑ + 2H₂O</code>).
              <br>• <code>NaOH</code>: chỉ tạo <code>1(↑khai NH₃)</code> với <code>(NH₄)₂SO₄</code> (phản ứng trung hòa với <code>H₂SO₄</code> không có hiện tượng mắt thường!).
              <br>• <code>Na₂CO₃</code> và <code>H₂SO₄</code>: mỗi chất đều chỉ tạo <b><code>1(↓trắng)</code></b> với <code>Ba(OH)₂</code> và <b><code>1(↑không mùi CO₂)</code></b> khi nhỏ vào nhau!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đối chiếu chữ ký bậc 1 xác định ngay lọ <code>(A)</code> là <code>Ba(OH)₂</code>, còn hai lọ <code>(B)</code> và <code>(C)</code> là cặp hoán vị <code>{Na₂CO₃ ; H₂SO₄}</code>.</p>

          <p><b>Bước 2 (Thiết lập cơ chế phản ứng tầng 2 trên hai kết tủa trắng BaCO₃ và BaSO₄):</b></p>
          <p>Hai kết tủa trắng tạo bởi lọ <code>(A) = Ba(OH)₂</code> với cặp <code>{Na₂CO₃ ; H₂SO₄}</code> lần lượt là <code>BaCO₃</code> và <code>BaSO₄</code>. Ta xét hai phép thử chéo khả dĩ khi lấy kết tủa của ống này nhỏ dung dịch của lọ kia vào:</p>
          <div class="math-block">Phép thử 1: &nbsp; BaCO₃(r) + H₂SO₄(dd) <span class="chem-arrow"><span class="arr">⟶</span></span> BaSO₄↓(trắng bền) + CO₂↑ + H₂O</div>
          <div class="math-block">Phép thử 2: &nbsp; BaSO₄(r) + Na₂CO₃(dd) <span class="chem-arrow"><span class="arr">⟶</span></span> Không sủi bọt khí, kết tủa BaSO₄ không tan</div>
          <ul>
            <li>Ở Phép thử 1: axit mạnh <code>H₂SO₄</code> hòa tan muối cacbonat <code>BaCO₃</code> giải phóng bọt khí <code>CO₂↑</code>, đồng thời ion <code>Ba²⁺</code> vừa tan ra kết hợp ngay với <code>SO₄²⁻</code> tái kết tủa thành lớp <code>BaSO₄↓</code> trắng mịn bền vững trong axit!</li>
            <li>Ở Phép thử 2: <code>BaSO₄</code> là muối của axit mạnh có tích số tan cực nhỏ (<code>K<sub>sp</sub> ≈ 1.1 × 10⁻¹⁰</code>) và hệ không có proton <code>H⁺</code> nên hoàn toàn không thể sủi khí.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Chỉ có trường hợp nhỏ dung dịch <code>H₂SO₄</code> vào kết tủa rắn <code>BaCO₃</code> mới sinh ra hiện tượng sủi bọt khí kèm tạo kết tủa trắng mới bền vững.</p>

          <p><b>Bước 3 (Khóa vai trò lọ B, lọ C theo đúng trình tự thao tác &amp; Tính phân tử khối lọ C):</b></p>
          <p>Đối chiếu chính xác từng chữ trong mô tả thực nghiệm của đề bài: lọc lấy kết tủa tạo bởi cặp <b><code>(A) + (B)</code></b> rồi nhỏ tiếp dung dịch từ lọ <b><code>(C)</code></b> vào thấy sủi bọt khí và xuất hiện kết tủa mới:</p>
          <ul>
            <li>Kết tủa của cặp <code>(A) + (B)</code> chính là <code>BaCO₃</code> ⇒ Lọ <code>(B)</code> là dung dịch <code>Na₂CO₃</code>.</li>
            <li>Dung dịch nhỏ vào sau để hòa tan <code>BaCO₃</code> chính là lọ <b><code>(C) = H₂SO₄</code></b>.</li>
          </ul>
          <p>Tính phân tử khối của chất tan axit sunfuric <code>H₂SO₄</code> có trong lọ <code>(C)</code> (với <code>H = 1, S = 32, O = 16</code>):</p>
          <div class="math-block">M(H₂SO₄) = 2 × M(H) + 1 × M(S) + 4 × M(O) = 2 × 1 + 32 + 4 × 16 = 2 + 32 + 64 = 98 g/mol</div>
          <p>✅ <b>Chốt Bước 3:</b> Lọ <code>(C)</code> chứa dung dịch <code>H₂SO₄</code> có phân tử khối chất tan bằng <code>98 g/mol</code>.</p>

          <p><b>Bước 4 (Kiểm chứng hoàn tất định danh cả 5 lọ &amp; Kết luận):</b></p>
          <p>Kiểm tra tính đầy đủ của toàn bộ quy trình nhận biết 5 lọ không dùng thuốc thử ngoài:</p>
          <ul>
            <li>Ba lọ đã mở khóa: <code>(A) = Ba(OH)₂</code> (<code>M = 137 + 2 × 17 = 171 g/mol</code>), <code>(B) = Na₂CO₃</code> (<code>M = 2 × 23 + 12 + 48 = 106 g/mol</code>), <code>(C) = H₂SO₄</code> (<code>M = 2 + 32 + 64 = 98 g/mol</code>).</li>
            <li>Hai lọ còn lại tự động tách nhau ngay từ tầng 1 nhờ số lần sinh khí mùi khai <code>NH₃↑</code>: <code>(NH₄)₂SO₄</code> (<code>2</code> lần khí khai, <code>M = 2 × 18 + 32 + 64 = 132 g/mol</code>) và <code>NaOH</code> (<code>1</code> lần khí khai, <code>M = 23 + 16 + 1 = 40 g/mol</code>) — cả 5 lọ được nhận biết <code>100%</code> không một kẽ hở!</li>
          </ul>
          <p>Vậy phân tử khối của chất tan có trong lọ <code>(C)</code> là <code>98 g/mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp loại trừ phản chứng dựa trên Bảo Toàn Nguyên Tố hình thành pha khí):</b></p>
          <p>Sau khi dễ dàng xác định <code>(A) = Ba(OH)₂</code> và cặp đối xứng <code>{(B), (C)} = {Na₂CO₃, H₂SO₄}</code> từ ma trận bậc 1, ta xét điều kiện cần để bất kỳ phản ứng trao đổi nào trong hệ <code>{Ba²⁺, Na⁺, H⁺, OH⁻, CO₃²⁻, SO₄²⁻}</code> (đã loại bỏ <code>NH₄⁺</code>) sinh ra <b>bọt khí không mùi</b>: khí đó duy nhất chỉ có thể là <code>CO₂↑</code> được tạo từ sự kết hợp đồng thời của <b>gốc cacbonat <code>CO₃²⁻</code> và proton axit <code>H⁺</code></b> (<code>CO₃²⁻ + 2H⁺ ⟶ CO₂↑ + H₂O</code>)!</p>

          <p><b>Bước 2 (Kiểm tra giả thuyết phản chứng để khóa lọ C không bao giờ nhầm thứ tự):</b></p>
          <p>Giả sử ngược lại rằng lọ <code>(B) = H₂SO₄</code> và lọ <code>(C) = Na₂CO₃</code>. Khi đó kết tủa đã lọc rửa sạch của cặp <code>(A) + (B)</code> là <code>BaSO₄</code> tinh khiết (chỉ chứa <code>Ba²⁺</code> và <code>SO₄²⁻</code>), còn dung dịch <code>(C)</code> nhỏ vào chỉ chứa <code>Na⁺</code> và <code>CO₃²⁻</code>:</p>
          <div class="math-block">Hệ [BaSO₄(r) + Na₂CO₃(dd)] có n(H⁺<sub>axit</sub>) = 0 &nbsp;⟹&nbsp; n(CO₂↑) = 0 &nbsp;(mâu thuẫn với giả thiết sủi bọt khí!)</div>
          <p>Do đó giả thuyết phản chứng bị bác bỏ hoàn toàn: nguồn cung cấp <code>H⁺</code> bắt buộc phải nằm ở dung dịch nhỏ vào sau là lọ <code>(C) = H₂SO₄</code> ⇒ <code>M(H₂SO₄) = 98 g/mol</code>.</p>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Phép kiểm tra nguồn cấp <code>H⁺</code> của Cách 2 là mẹo chống nhầm vai trò <code>(B) ↔ (C)</code> hiệu quả nhất trong phòng thi áp lực cao: vì kết tủa với <code>Ba(OH)₂</code> không bao giờ mang tính axit (<code>H⁺</code> đã bị <code>OH⁻</code> trung hòa hết từ tầng 1!), nên để tầng 2 sủi được khí <code>CO₂↑</code>, dung dịch nhỏ vào ở tầng 2 <b>luôn luôn phải là lọ axit <code>H₂SO₄</code></b>!</p>
        `,
        finalAnswerHtml: 'Lọ <code>(C)</code> chứa dung dịch <code>H₂SO₄</code> có phân tử khối chất tan bằng <code>98 g/mol</code>.',
        answerCalcHtml: '<code>Tầng 1: (A) = Ba(OH)₂, {(B), (C)} = {Na₂CO₃, H₂SO₄}; Tầng 2: kết tủa (A)+(B) là BaCO₃ tan sủi khí trong dung dịch (C) = H₂SO₄ ⟹ M(H₂SO₄) = 2 × 1 + 32 + 4 × 16 = 98 g/mol</code>.',
        answerVerifyHtml: 'Kiểm chứng phản ứng tầng 2: <code>BaCO₃(r) + H₂SO₄(dd) ⟶ BaSO₄↓ + CO₂↑ + H₂O</code> giải thích trọn vẹn cả hai vế hiện tượng quan sát được (kết tủa cũ <code>BaCO₃</code> sủi bọt khí tan ra VÀ đồng thời xuất hiện lớp kết tủa trắng mới <code>BaSO₄</code> bền vững!).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của bài toán Nhận Biết Bậc 2 Không Thuốc Thử</div><ul><li><b>Bẫy 1 (Đảo nhầm vai trò giữa lọ B và lọ C — bẫy đánh lừa nhiều thí sinh giỏi nhất!):</b> Hiểu đúng bản chất <code>BaCO₃ + H₂SO₄</code> nhưng đọc lướt câu cuối nên gán ngược <code>(C) = Na₂CO₃</code> và nhập đáp số sai <code>106 g/mol</code>! Hãy gạch chân: kết tủa là của <code>(A) + (B)</code> (nên <code>B</code> cấp <code>CO₃²⁻</code>), còn <code>(C)</code> là dung dịch nhỏ vào kết tủa đó (nên <code>C = H₂SO₄, M = 98</code>).</li><li><b>Bẫy 2 (Tưởng Na₂CO₃ phản ứng với (NH₄)₂SO₄ tạo kết tủa ở tầng 1):</b> Không tồn tại kết tủa <code>(NH₄)₂CO₃</code> (tất cả muối amoni đều tan tốt trong nước!), nên ở dung dịch loãng <code>Na₂CO₃ + (NH₄)₂SO₄</code> không cho kết tủa.</li><li><b>Bẫy 3 (Quên đun nhẹ làm mất hiện tượng khí mùi khai của cặp NaOH + (NH₄)₂SO₄):</b> Khí <code>NH₃</code> tan rất mạnh trong nước ở nhiệt độ phòng (<code>~700</code> thể tích <code>NH₃</code> trong <code>1</code> thể tích nước!), do đó đề bài chuẩn thực nghiệm luôn ghi <i>"có đun nhẹ"</i> để <code>NH₃↑</code> thoát ra rõ ràng.</li></ul>'
      },
      exam4: {
        title: 'Giải Mã Công Thức Tinh Thể Phèn Chua KAl(SO₄)₂·xH₂O Qua Kết Tủa Lưỡng Tính',
        exam: 'Đề Thi Olympiad Mendeleev IMChO Intro & Tuyển Sinh Vào 10 Chuyên Hóa KHTN',
        twistSummary: 'Tích hợp đồ thị hòa tan kết tủa lưỡng tính Al(OH)₃ (Chuyên đề 204) để truy ngược số mol tinh thể muối kép ngậm nước (Chuyên đề 206).',
        answerUnit: '',
        answerPlaceholder: 'Nhập số phân tử nước kết tinh x trong KAl(SO₄)₂·xH₂O...',
        acceptedAnswers: ['12'],
        statementHtml: `
          <p>Hòa tan hoàn toàn <code>23.70 g</code> tinh thể một loại phèn chua tinh khiết có công thức <code>KAl(SO₄)₂·xH₂O</code> vào nước cất thu được dung dịch <code>Y</code>. Nhỏ từ từ đến hết dung dịch chứa <code>0.16 mol</code> <code>NaOH</code> vào dung dịch <code>Y</code> (biết lượng <code>NaOH</code> này đã vượt qua điểm kết tủa cực đại và hòa tan bớt một phần kết tủa), sau khi phản ứng kết thúc lọc thu được đúng <code>3.12 g</code> kết tủa keo trắng <code>Al(OH)₃</code>. Cho nguyên tử khối: <code>H = 1, O = 16, Na = 23, Al = 27, S = 32, K = 39</code>.</p>
          <p>Xác định giá trị số nguyên <code>x</code> (số phân tử nước kết tinh) trong công thức <code>KAl(SO₄)₂·xH₂O</code>.</p>
        `,
        hints: [
          'Từ <code>3.12 g Al(OH)₃</code> (<code>M = 78</code>), tính được số mol kết tủa còn lại là <code>3.12 ÷ 78 = 0.040 mol</code>.',
          'Vì điểm dừng nằm ở nhánh kiềm hòa tan một phần kết tủa nên ta có phương trình <code>n(OH⁻) = 4 × n(Al³⁺) − n(↓)</code>! Thay <code>n(OH⁻) = 0.16 mol</code> và <code>n(↓) = 0.040 mol</code> để giải ngược tìm <code>n(Al³⁺)</code>!',
          'Mỗi phân tử phèn <code>KAl(SO₄)₂·xH₂O</code> chứa đúng <code>1</code> ion <code>Al³⁺</code> nên <code>n(phèn) = n(Al³⁺)</code>. Chia <code>23.70 g</code> cho <code>n(phèn)</code> để tìm phân tử khối toàn tinh thể rồi trừ phần muối khan <code>KAl(SO₄)₂</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Bài toán khép lại Cấp độ 2 là một tuyệt tác tích hợp liên chuyên đề giữa <b>Tinh thể muối kép ngậm nước (Chuyên đề 206)</b> và <b>Đồ thị kết tủa lưỡng tính <code>Al(OH)₃</code> (Chuyên đề 204)</b>! Nhiều học sinh nhìn công thức cồng kềnh của phèn chua <code>KAl(SO₄)₂·xH₂O</code> liền choáng ngợp vì có cả Kali, Nhôm, Sunfat lẫn nước kết tinh. Thế nhưng ngay khi tinh thể phèn chua chạm vào nước cất, mạng tinh thể sụp đổ hoàn toàn thành các ion tự do <code>K⁺, Al³⁺, SO₄²⁻</code> và các phân tử nước hòa vào dung môi! Khi nhỏ dung dịch <code>NaOH</code> vào, cả <code>K⁺</code> lẫn <code>SO₄²⁻</code> đều đứng ngoài cuộc chơi (ion khán giả), chỉ duy nhất <code>Al³⁺</code> tham gia đồ thị tam giác lệch <code>3 : 1</code> với <code>OH⁻</code> — giúp ta đo ngược số mol phèn chua chính xác tới từng phần nghìn mol!</p>
          <ol>
            <li><b>Mở khóa 1 (Tính số mol kết tủa Al(OH)₃ còn lại ở nhánh hòa tan):</b> Chia <code>3.12 g</code> kết tủa keo trắng cho <code>M(Al(OH)₃) = 78 g/mol</code> thu được <code>n(↓) = 0.040 mol</code>.</li>
            <li><b>Mở khóa 2 (Giải ngược phương trình nhánh phải tìm số mol Al³⁺ và số mol phèn chua):</b> Từ <code>n(OH⁻) = 4n(Al³⁺) − n(↓)</code> thay <code>0.16 = 4n(Al³⁺) − 0.040</code> giải ra <code>n(Al³⁺) = 0.050 mol</code> ⇒ Bảo toàn Nhôm suy ra <code>n(phèn) = 0.050 mol</code>.</li>
            <li><b>Mở khóa 3 (Tính khối lượng mol toàn tinh thể &amp; Trừ phần muối khan KAl(SO₄)₂):</b> Chia <code>23.70 ÷ 0.050 = 474 g/mol</code>; trừ cẩn thận khối lượng mol của <code>KAl(SO₄)₂ = 39 + 27 + 2 × 96 = 258 g/mol</code> còn <code>216 g/mol</code> nước, chia <code>18</code> chốt <code>x = 12</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Phương trình điện ly muối kép &amp; Quy đổi số mol kết tủa):</b></p>
          <ul>
            <li>Khối lượng tinh thể phèn chua tinh khiết đem hòa tan vào nước: <code>m<sub>phèn</sub> = 23.70 g</code>, có công thức <code>KAl(SO₄)₂·xH₂O</code> (với <code>x ∈ ℕ*</code>).</li>
            <li>Khi tan trong nước, phèn chua phân ly hoàn toàn thành các ion độc lập (nước kết tinh nhập vào nước dung môi): <code>KAl(SO₄)₂·xH₂O ⟶ K⁺ + Al³⁺ + 2SO₄²⁻ + xH₂O</code>. Gọi <code>a = n<sub>phèn</sub></code> (<code>mol</code>) thì dung dịch <code>Y</code> chứa <code>n(K⁺) = a</code>, <code>n(Al³⁺) = a</code> và <code>n(SO₄²⁻) = 2a</code>.</li>
            <li>Lượng kiềm nhỏ hết vào dung dịch <code>Y</code>: <code>n(NaOH) = n(OH⁻) = 0.16 mol</code> (giả thiết đã vượt qua đỉnh kết tủa cực đại sang nhánh hòa tan một phần kết tủa).</li>
            <li>Số mol kết tủa keo trắng <code>Al(OH)₃</code> (<code>M(Al(OH)₃) = 27 + 3 × (16 + 1) = 78 g/mol</code>) còn lại: <code>n(↓) = 3.12 ÷ 78 = 0.040 mol</code>; khối lượng mol nước <code>M(H₂O) = 2 × 1 + 16 = 18 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Dung dịch <code>Y</code> chứa <code>a mol Al³⁺</code> (với <code>a = n<sub>phèn</sub></code>), phản ứng với <code>0.16 mol OH⁻</code> ở nhánh phải để lại <code>0.040 mol Al(OH)₃↓</code>.</p>

          <p><b>Bước 2 (Thiết lập phương trình truy ngược số mol Al³⁺ &amp; Biểu thức khối lượng mol tinh thể):</b></p>
          <p>Trong dung dịch <code>Y</code>, các ion <code>K⁺</code> và <code>SO₄²⁻</code> không phản ứng với <code>NaOH</code>. Chỉ có ion <code>Al³⁺</code> tham gia hai giai đoạn nối tiếp ở nhánh hòa tan kết tủa (<code>Al³⁺ + 3OH⁻ ⟶ Al(OH)₃↓</code> và <code>Al(OH)₃ + OH⁻ ⟶ AlO₂⁻ + 2H₂O</code>), thỏa mãn phương trình nhánh phải:</p>
          <div class="math-block">n(OH⁻) = 4 × n(Al³⁺) − n(↓) = 4a − n(↓) &nbsp;⟹&nbsp; a = <span class="m-frac"><span class="num">n(OH⁻) + n(↓)</span><span class="den">4</span></span></div>
          <p>Sau khi tìm được số mol tinh thể <code>a</code>, ta thiết lập phương trình khối lượng mol của <code>KAl(SO₄)₂·xH₂O</code> (với phần muối khan <code>M(KAl(SO₄)₂) = 39 + 27 + 2 × (32 + 4 × 16) = 66 + 2 × 96 = 258 g/mol</code>):</p>
          <div class="math-block">M<sub>phèn</sub> = <span class="m-frac"><span class="num">m<sub>phèn</sub></span><span class="den">a</span></span> = M(KAl(SO₄)₂) + 18x = 258 + 18x</div>
          <ul>
            <li>Điều kiện tự nhất quán ở nhánh phải: nghiệm <code>a</code> tìm được phải thỏa mãn <code>a &gt; n(↓) = 0.040 mol</code> (tức <code>3a &lt; n(OH⁻) &lt; 4a</code>).</li>
            <li>Hệ số <code>2 × 96 = 192 g/mol</code>: khối lượng mol của <b>hai</b> gốc sunfat <code>(SO₄)₂</code> trong công thức muối kép <code>KAl(SO₄)₂</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Số mol phèn chua được truy ngược từ <code>a = [n(OH⁻) + n(↓)] ÷ 4</code> và chỉ số nước kết tinh là <code>x = [(m<sub>phèn</sub> ÷ a) − 258] ÷ 18</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tìm x):</b></p>
          <p>Thay <code>n(OH⁻) = 0.16 mol</code> và <code>n(↓) = 0.040 mol</code> vào phương trình để giải tìm <code>a</code>:</p>
          <div class="math-block">0.16 = 4a − 0.040 &nbsp;⟺&nbsp; 4a = 0.16 + 0.040 = 0.200 &nbsp;⟹&nbsp; a = <span class="m-frac"><span class="num">0.200</span><span class="den">4</span></span> = 0.050 mol</div>
          <p>(Kiểm tra điều kiện nhánh phải: kết tủa cực đại <code>a = 0.050 mol &gt; 0.040 mol</code> và <code>3a = 0.15 &lt; 0.16 &lt; 4a = 0.20</code>, hoàn toàn hợp lệ!). Tính khối lượng mol toàn tinh thể phèn chua và giải tìm <code>x</code>:</p>
          <div class="math-block">M<sub>phèn</sub> = <span class="m-frac"><span class="num">23.70 g</span><span class="den">0.050 mol</span></span> = 474 g/mol &nbsp;⟹&nbsp; 258 + 18x = 474 &nbsp;⟺&nbsp; 18x = 474 − 258 = 216 &nbsp;⟹&nbsp; x = <span class="m-frac"><span class="num">216</span><span class="den">18</span></span> = 12</div>
          <p>✅ <b>Chốt Bước 3:</b> Số phân tử nước kết tinh trong công thức phèn chua là <code>x = 12</code>.</p>

          <p><b>Bước 4 (Đối chiếu thực tế cấu trúc tinh thể phèn chua chuẩn quốc tế &amp; Kết luận):</b></p>
          <p>Ta kiểm chứng nghiệm <code>x = 12</code> bằng cả số liệu bài toán lẫn kiến thức Hóa học vô cơ thực nghiệm:</p>
          <ul>
            <li><b>Thử lại định lượng xuôi:</b> <code>0.050 mol KAl(SO₄)₂·12H₂O</code> có khối lượng <code>0.050 × (258 + 12 × 18) = 0.050 × 474 = 23.70 g</code>; khi gặp <code>0.16 mol NaOH</code>, dùng <code>0.15 mol</code> tạo <code>0.050 mol ↓</code> rồi dùng <code>0.01 mol</code> còn lại hòa tan <code>0.01 mol ↓</code>, để lại đúng <code>0.040 mol × 78 = 3.12 g Al(OH)₃↓</code>!</li>
            <li><b>Kiểm chứng tinh thể học:</b> Mọi tinh thể họ phèn nhôm (<i>Alums</i>: <code>M⁺M³⁺(SO₄)₂·12H₂O</code>) trong tự nhiên đều kết tinh bát diện với đúng <code>12</code> phân tử nước (<code>6</code> phân tử phối trí quanh <code>K⁺</code> và <code>6</code> phân tử phối trí quanh <code>Al³⁺</code>: <code>[K(H₂O)₆][Al(H₂O)₆](SO₄)₂</code>)!</li>
          </ul>
          <p>Vậy giá trị số nguyên <code>x</code> trong công thức <code>KAl(SO₄)₂·xH₂O</code> là <code>12</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập danh sách đầy đủ 4 loại ion trong nước lọc sau phản ứng):</b></p>
          <p>Gọi <code>a</code> (<code>mol</code>) là số mol phèn chua <code>KAl(SO₄)₂·xH₂O</code> đã hòa tan. Sau khi nhỏ <code>0.16 mol NaOH</code> vào nhánh hòa tan kết tủa và lọc bỏ <code>0.040 mol Al(OH)₃↓</code>, dung dịch nước lọc trung hòa điện chứa đúng <code>4</code> loại ion: hai cation là <code>K⁺ (a mol)</code>, <code>Na⁺ (0.16 mol)</code> và hai anion là <code>SO₄²⁻ (2a mol)</code>, <code>AlO₂⁻ (a − 0.040 mol)</code>.</p>

          <p><b>Bước 2 (Áp dụng Định luật Bảo Toàn Điện Tích giải tìm a mà không cần nhớ công thức đồ thị):</b></p>
          <p>Cân bằng tổng số mol điện tích dương với tổng số mol điện tích âm trong dung dịch nước lọc (chú ý ion <code>SO₄²⁻</code> mang điện tích <code>−2</code>!):</p>
          <div class="math-block">1 × a + 1 × 0.16 = 2 × (2a) + 1 × (a − 0.040) &nbsp;⟺&nbsp; a + 0.16 = 5a − 0.040 &nbsp;⟺&nbsp; 4a = 0.200 &nbsp;⟹&nbsp; a = 0.050 mol &nbsp;⟹&nbsp; x = <span class="m-frac"><span class="num">(23.70 ÷ 0.050) − 258</span><span class="den">18</span></span> = 12</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Hãy nhìn phương trình điện tích <code>a + 0.16 = 4a + a − 0.040</code> ở Cách 2: số hạng <code>a</code> của <code>K⁺</code> cộng với phần <code>4a</code> của <code>2SO₄²⁻</code> tự động rút gọn về đúng <code>4a = 0.200</code>! Nhờ Cách 2, ngay cả khi đề bài nâng cấp lên hỗn hợp gồm phèn chua trộn lẫn với <code>H₂SO₄</code> và <code>Al₂(SO₄)₃</code>, bạn vẫn lập được phương trình tổng quát không bao giờ sai dấu!</p>
        `,
        finalAnswerHtml: 'Số phân tử nước kết tinh trong phèn chua là <code>x = 12</code> (công thức chuẩn <code>KAl(SO₄)₂·12H₂O</code>).',
        answerCalcHtml: '<code>n(↓) = 3.12 ÷ 78 = 0.040 mol; 0.16 = 4n(Al³⁺) − 0.040 ⟹ n<sub>phèn</sub> = n(Al³⁺) = 0.050 mol ⟹ M<sub>phèn</sub> = 23.70 ÷ 0.050 = 474 g/mol ⟹ x = (474 − 258) ÷ 18 = 12</code>.',
        answerVerifyHtml: 'Kiểm chứng công thức phèn chua chuẩn <code>KAl(SO₄)₂·12H₂O</code>: <code>M = 39 + 27 + 2(96) + 12(18) = 258 + 216 = 474 g/mol</code>; bảo toàn điện tích nước lọc: <code>0.050 (K⁺) + 0.160 (Na⁺) = 2 × 0.100 (SO₄²⁻) + 0.010 (AlO₂⁻) = 0.210 mol</code> (khớp 100%).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của bài toán Phèn Chua KAl(SO₄)₂·xH₂O</div><ul><li><b>Bẫy 1 (Đếm thiếu nhóm sunfat thứ hai trong KAl(SO₄)₂):</b> Cộng phân tử khối muối khan thành <code>39 + 27 + 96 = 162 g/mol</code> (quên chỉ số <code>2</code> ngoài ngoặc của <code>(SO₄)₂</code>!), dẫn tới <code>(474 − 162) ÷ 18 ≈ 17.33</code> lẻ và tưởng mình giải sai số mol!</li><li><b>Bẫy 2 (Nhầm giữa công thức đơn 12H₂O và công thức muối đôi 24H₂O):</b> Trong sách giáo khoa cũ đôi khi viết phèn chua dưới dạng muối kép gấp đôi <code>K₂SO₄·Al₂(SO₄)₃·24H₂O</code>; một số bạn học thuộc vẹt con số <code>24</code> nên điền ngay đáp số sai <code>24</code> mà không nhìn công thức đề cho là <code>KAl(SO₄)₂·xH₂O</code> (chỉ có <code>1 K</code> và <code>1 Al</code> nên <code>x = 12</code>!).</li><li><b>Bẫy 3 (Chuyển vế nhầm dấu khi giải ngược phương trình nhánh phải):</b> Từ <code>0.16 = 4a − 0.04</code> lại chuyển vế nhầm thành <code>4a = 0.16 − 0.04 = 0.12 ⟹ a = 0.03 mol</code>, dẫn tới <code>M = 790</code> và đáp số sai <code>x ≈ 29.56</code>.</li></ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 207: ĐỊNH LUẬT QUANG PHỔ HẤP THỤ BEER–LAMBERT (A = ε·l·c) & ĐƯỜNG CHUẨN
       ====================================================================== */
    {
      id: 207,
      grade: 2,
      domain: 'lab',
      curriculumRank: 8,
      traditions: ['asia', 'eu_cont', 'uk_eu'],
      topic: 'Chuyên đề 08: Định Luật Quang Phổ Hấp Thụ Beer–Lambert (A = ε·l·c) & Đường Chuẩn',
      shortTitle: 'Định Luật Quang Phổ Hấp Thụ Beer–Lambert (A = ε·l·c) & Đường Chuẩn',
      title: 'Định Lượng Quang Phổ Hấp Thụ UV–Vis Dung Dịch KMnO₄ Tại Bước Sóng Cực Đại 525 nm',
      exam: 'IJSO — International Junior Science Olympiad & EOES — European Olympiad of Experimental Science',
      stars: 4,
      vizId: 'chem_207_beer',
      vizTitle: 'Phòng Thí Nghiệm Quang Phổ Hấp Thụ UV–Vis Cuvette & Đường Chuẩn Beer–Lambert',
      vizGuideHtml: 'Điều chỉnh bước sóng đơn sắc λ, bề dày cuvette thạch anh l và nồng độ dung dịch KMnO₄ để quan sát chùm tia ló I/I₀ suy giảm hàm mũ song hành cùng đường chuẩn tuyến tính A = ε·l·c.',
      answerUnit: 'μM',
      answerTolerance: { value: 150, relTol: 0.005, absTol: 0.5 },
      answerPlaceholder: 'Nhập nồng độ cₓ của mẫu dung dịch KMnO₄ (μM)...',
      acceptedAnswers: ['150'],
      statementHtml: `
        <p>Để xác định nồng độ dung dịch thuốc tím <code>KMnO₄</code> bằng máy quang phổ hấp thụ phân tử <code>UV–Vis</code> ở bước sóng hấp thụ cực đại <code>λ = 525 nm</code> (ánh sáng đơn sắc vùng lục bổ sung với màu tím hồng của ion <code>MnO₄⁻</code>) với cuvette thủy tinh quang học có bề dày <code>l = 1.00 cm</code>: dung dịch chuẩn có nồng độ <code>c₀ = 200 μM</code> (tức <code>2.00 × 10⁻⁴ mol/L</code>) cho độ hấp thụ quang <code>A₀ = 0.480</code>. Tiến hành đo một mẫu dung dịch <code>KMnO₄</code> chưa biết nồng độ trong cùng cuvette và ở cùng điều kiện máy (đã hiệu chỉnh mẫu trắng nước cất <code>A<sub>blank</sub> = 0</code>) thu được độ hấp thụ quang <code>Aₓ = 0.360</code>.</p>
        <p>Tính nồng độ <code>cₓ</code> của mẫu dung dịch <code>KMnO₄</code> chưa biết (theo đơn vị <code>μM</code>).</p>
      `,
      hints: [
        'Theo định luật Beer–Lambert <code>A = ε × l × c</code>, ở vùng dung dịch loãng độ hấp thụ quang <code>A</code> tỉ lệ thuận bậc nhất với cả bề dày quang học <code>l</code> lẫn nồng độ mol chất hấp thụ <code>c</code>.',
        'Từ dung dịch chuẩn đã biết <code>c₀ = 2.00 × 10⁻⁴ mol/L</code>, <code>l = 1.00 cm</code> và <code>A₀ = 0.480</code>, bạn có thể tính hệ số hấp thụ mol <code>ε = A₀ ÷ (l × c₀)</code> của ion <code>MnO₄⁻</code> tại <code>525 nm</code>.',
        'Hoặc nhanh hơn: vì mẫu chưa biết và mẫu chuẩn đo ở cùng bước sóng <code>λ = 525 nm</code> và dùng cùng cuvette <code>l = 1.00 cm</code>, tỉ số <code>Aₓ ÷ A₀</code> bằng đúng tỉ số nồng độ <code>cₓ ÷ c₀</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi một chùm tia sáng đơn sắc bước sóng <code>λ = 525 nm</code> (màu lục) truyền qua dung dịch <code>KMnO₄</code>, các anion <code>MnO₄⁻</code> hấp thụ năng lượng photon để kích thích chuyển dịch điện tích phối tử – kim loại (<code>LMCT: O²⁻ → Mn⁷⁺</code>), làm dung dịch hiện màu tím hồng đặc trưng và khiến cường độ chùm tia ló <code>I</code> yếu hơn chùm tia tới <code>I₀</code>. Điểm tinh túy của quang phổ học nằm ở chỗ: cường độ tia ló <code>I</code> giảm theo hàm mũ đối với nồng độ, nên người ta lấy logarit thập phân định nghĩa <b>độ hấp thụ quang (Absorbance)</b> <code>A = log₁₀(I₀ ÷ I) = ε · l · c</code> để biến quan hệ phi tuyến thành một <b>đường thẳng đi qua gốc tọa độ</b>! Nhờ tính tuyến tính tuyệt đẹp này ở vùng dung dịch loãng (<code>A ∈ [0.1 ; 1.0]</code>), chỉ cần một điểm chuẩn <code>(c₀, A₀)</code> là khóa chặt hệ số góc <code>k = ε · l</code> của toàn bộ phép đo!</p>
        <ol>
          <li><b>Mở khóa 1 (Chuẩn hóa đơn vị nồng độ vi lượng &amp; Kiểm tra vùng tuyến tính):</b> Quy đổi <code>c₀ = 200 μM = 200 × 10⁻⁶ mol/L = 2.00 × 10⁻⁴ mol/L</code>; cả hai giá trị <code>A₀ = 0.480</code> và <code>Aₓ = 0.360</code> đều nằm trọn trong khoảng tuyến tính chuẩn mực của định luật Beer–Lambert.</li>
          <li><b>Mở khóa 2 (Trích xuất hệ số hấp thụ mol đặc trưng ε tại 525 nm):</b> Từ mẫu chuẩn <code>A₀ = ε · l · c₀</code>, chia <code>0.480</code> cho tích <code>(1.00 cm × 2.00 × 10⁻⁴ mol/L)</code> tìm được hằng số vật lý đặc trưng <code>ε = 2400 L·mol⁻¹·cm⁻¹</code> của ion <code>MnO₄⁻</code>.</li>
          <li><b>Mở khóa 3 (Giải ngược nồng độ mẫu cₓ &amp; Đổi về đơn vị đích μM):</b> Thay <code>Aₓ = 0.360</code> và <code>ε = 2400 L·mol⁻¹·cm⁻¹</code> vào <code>cₓ = Aₓ ÷ (ε · l)</code> thu được <code>1.50 × 10⁻⁴ mol/L</code>, nhân <code>10⁶</code> chốt kết quả <code>150 μM</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Định luật Beer–Lambert & Hệ số hấp thụ mol ε ★',
          title: 'Xác định hệ số hấp thụ mol ε từ dung dịch chuẩn rồi giải nồng độ mẫu phân tích',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện quang phổ, Đổi đơn vị nồng độ SI/Molar &amp; Thiết lập mô hình gốc):</b></p>
            <ul>
              <li>Bước sóng ánh sáng đơn sắc cố định tại đỉnh hấp thụ cực đại của <code>MnO₄⁻</code>: <code>λ<sub>max</sub> = 525 nm</code>; bề dày quang học của cuvette dùng chung cho cả hai lần đo: <code>l = 1.00 cm</code>.</li>
              <li>Thông số dung dịch chuẩn <code>KMnO₄</code>: nồng độ <code>c₀ = 200 μM</code>; thực hiện đổi đơn vị sang mol trên lít (<code>mol/L</code>, biết <code>1 μM = 10⁻⁶ mol/L</code>): <code>c₀ = 200 × 10⁻⁶ mol/L = 2.00 × 10⁻⁴ mol/L</code>; độ hấp thụ quang đo được <code>A₀ = 0.480</code> (đại lượng không thứ nguyên, đã trừ mẫu trắng dung môi nước cất).</li>
              <li>Thông số mẫu dung dịch <code>KMnO₄</code> cần phân tích: độ hấp thụ quang <code>Aₓ = 0.360</code>, nồng độ cần tìm <code>cₓ</code> (biểu diễn theo đơn vị <code>μM</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Phép đo thực hiện ở cùng <code>λ = 525 nm</code> và <code>l = 1.00 cm</code> với cặp dữ liệu chuẩn <code>(c₀ = 2.00 × 10⁻⁴ mol/L ; A₀ = 0.480)</code> và mẫu thử <code>Aₓ = 0.360</code>.</p>

            <p><b>Bước 2 (Áp dụng Định luật Beer–Lambert &amp; Lập hệ thức chữ tường minh):</b></p>
            <p>Với chùm sáng đơn sắc truyền qua dung dịch đồng nhất, loãng (<code>c ≤ 10⁻² mol/L</code>, không có phản ứng trùng hợp hay phân ly làm thay đổi dạng tồn tại của <code>MnO₄⁻</code>), độ hấp thụ quang <code>A</code> tuân theo <b>Định luật Beer–Lambert</b>:</p>
            <div class="math-block">A = log₁₀<span class="m-frac"><span class="num">I₀</span><span class="den">I</span></span> = ε × l × c &nbsp;⟹&nbsp; ε = <span class="m-frac"><span class="num">A₀</span><span class="den">l × c₀</span></span> &nbsp;&nbsp;và&nbsp;&nbsp; cₓ = <span class="m-frac"><span class="num">Aₓ</span><span class="den">ε × l</span></span></div>
            <ul>
              <li><code>A₀, Aₓ</code>: độ hấp thụ quang (mật độ quang, không có đơn vị) của dung dịch chuẩn và dung dịch mẫu.</li>
              <li><code>l</code> (<code>cm</code>): chiều dài quãng đường tia sáng đi qua lòng dung dịch bên trong cuvette (<code>l = 1.00 cm</code>).</li>
              <li><code>ε</code> (<code>L·mol⁻¹·cm⁻¹</code>): hệ số hấp thụ mol phân tử — hằng số đặc trưng chỉ phụ thuộc vào bản chất cấu tử <code>MnO₄⁻</code> và bước sóng <code>λ = 525 nm</code>, giữ nguyên không đổi giữa hai lần đo.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Hệ số hấp thụ mol được khóa bởi <code>ε = A₀ ÷ (l × c₀)</code> và nồng độ mẫu là <code>cₓ = Aₓ ÷ (ε × l)</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
            <p>Trước hết, thay số liệu của dung dịch chuẩn vào biểu thức để tìm hệ số hấp thụ mol <code>ε</code> của <code>KMnO₄</code> ở <code>525 nm</code>:</p>
            <div class="math-block">ε = <span class="m-frac"><span class="num">0.480</span><span class="den">1.00 cm × (2.00 × 10⁻⁴ mol·L⁻¹)</span></span> = <span class="m-frac"><span class="num">0.480</span><span class="den">2.00 × 10⁻⁴</span></span> = 2400 L·mol⁻¹·cm⁻¹</div>
            <p>Tiếp theo, thay <code>Aₓ = 0.360</code>, <code>ε = 2400 L·mol⁻¹·cm⁻¹</code> và <code>l = 1.00 cm</code> để giải tìm nồng độ mol <code>cₓ</code> rồi quy đổi về đơn vị micromol trên lít (<code>μM</code>):</p>
            <div class="math-block">cₓ = <span class="m-frac"><span class="num">0.360</span><span class="den">2400 L·mol⁻¹·cm⁻¹ × 1.00 cm</span></span> = 1.50 × 10⁻⁴ mol/L = (1.50 × 10⁻⁴) × 10⁶ μM = 150 μM</div>
            <p>✅ <b>Chốt Bước 3:</b> Nồng độ dung dịch <code>KMnO₄</code> trong mẫu chưa biết bằng <code>cₓ = 150 μM</code> (tức <code>1.50 × 10⁻⁴ mol/L</code>).</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên / Giới hạn vật lí &amp; Kết luận):</b></p>
            <p>Ta kiểm định chéo kết quả từ cả ba góc độ vật lý – hóa phân tích:</p>
            <ul>
              <li><b>Kiểm tra thứ nguyên:</b> Tích <code>ε × l × cₓ = (L·mol⁻¹·cm⁻¹) × (cm) × (mol·L⁻¹) = 1</code> (mọi đơn vị thể tích, số mol và chiều dài triệt tiêu hoàn toàn, trả về đúng đại lượng không thứ nguyên cho hàm logarit <code>A</code>).</li>
              <li><b>Thử lại định lượng &amp; chiều đơn điệu:</b> Vì <code>Aₓ = 0.360 &lt; A₀ = 0.480</code> (mẫu thử nhạt màu tím hơn mẫu chuẩn, cho ánh sáng lục truyền qua nhiều hơn: <code>Tₓ = 10⁻⁰·³⁶⁰ ≈ 43.65% &gt; T₀ = 10⁻⁰·⁴⁸⁰ ≈ 33.11%</code>), nồng độ mẫu bắt buộc nhỏ hơn <code>200 μM</code>; thay ngược <code>2400 × 1.00 × 1.50 × 10⁻⁴ = 0.360 = Aₓ</code> (khớp <code>100%</code>!).</li>
            </ul>
            <p>Vậy nồng độ của mẫu dung dịch <code>KMnO₄</code> là <code>cₓ = 150 μM</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Tỉ số tuyến tính đường chuẩn khử trực tiếp ε·l',
          title: 'Lập tỉ số bất biến Aₓ / A₀ = cₓ / c₀ trên đường chuẩn đi qua gốc tọa độ',
          bodyHtml: `
            <p><b>Bước 1 (Nhận diện cụm bất biến quang học k = ε × l trên đường chuẩn đơn điểm):</b></p>
            <p>Trong thực hành máy quang phổ <code>UV–Vis</code>, khi cả dung dịch chuẩn và dung dịch mẫu đều chứa cùng một cấu tử hấp thụ <code>MnO₄⁻</code>, được đo tại cùng bước sóng cố định <code>λ = 525 nm</code> (nên <code>ε</code> như nhau) và đựng trong cùng một cuvette dày <code>l = 1.00 cm</code> (nên <code>l</code> như nhau, đã trừ nền mẫu trắng <code>A = 0</code> tại <code>c = 0</code>), tích số <code>k = ε × l</code> là một hằng số hệ số góc chung cho cả hai phép đo: <code>A = k × c</code>.</p>

            <p><b>Bước 2 (Chia tỉ số vế theo vế giữ nguyên đơn vị μM không cần qua bước đổi 10⁻⁶):</b></p>
            <p>Lập tỉ số trực tiếp giữa phương trình Beer–Lambert của mẫu thử (<code>Aₓ = ε · l · cₓ</code>) và của mẫu chuẩn (<code>A₀ = ε · l · c₀</code>), cả hai thông số trung gian <code>ε</code> và <code>l</code> đồng thời tự triệt tiêu:</p>
            <div class="math-block"><span class="m-frac"><span class="num">Aₓ</span><span class="den">A₀</span></span> = <span class="m-frac"><span class="num">ε × l × cₓ</span><span class="den">ε × l × c₀</span></span> = <span class="m-frac"><span class="num">cₓ</span><span class="den">c₀</span></span> &nbsp;⟹&nbsp; cₓ = c₀ × <span class="m-frac"><span class="num">Aₓ</span><span class="den">A₀</span></span> = 200 μM × <span class="m-frac"><span class="num">0.360</span><span class="den">0.480</span></span> = 200 × <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> = 150 μM</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
            <p>Cách 1 là nền tảng bắt buộc khi đề bài yêu cầu báo cáo hằng số vật lý <code>ε</code> (<code>2400 L·mol⁻¹·cm⁻¹</code>) hoặc khi mẫu thử được đo trong một cuvette có bề dày khác mẫu chuẩn (<code>lₓ ≠ l₀</code>). Ngược lại, trong các vòng thi tốc độ <b>IJSO / EOES</b> khi dùng chung cuvette, Cách 2 giúp tính thẳng <code>cₓ = 150 μM</code> trong 5 giây và miễn nhiễm hoàn toàn với lỗi bấm nhầm lũy thừa <code>10⁻⁶ ↔ 10⁻⁴</code> khi đổi qua lại giữa <code>μM</code> và <code>mol/L</code>!</p>
          `
        }
      ],
      finalAnswerHtml: 'Nồng độ của mẫu dung dịch <code>KMnO₄</code> chưa biết là <code>cₓ = 150 μM</code> (<code>1.50 × 10⁻⁴ mol/L</code>).',
      answerCalcHtml: '<code>ε = A₀ ÷ (l · c₀) = 0.480 ÷ (1.00 × 2.00 × 10⁻⁴) = 2400 L·mol⁻¹·cm⁻¹ ⟹ cₓ = Aₓ ÷ (ε · l) = 0.360 ÷ 2400 = 1.50 × 10⁻⁴ mol/L = 150 μM</code>.',
      answerVerifyHtml: 'Kiểm chứng chéo bằng tỉ số đường chuẩn tuyến tính: <code>cₓ ÷ c₀ = 150 ÷ 200 = 0.750</code> và <code>Aₓ ÷ A₀ = 0.360 ÷ 0.480 = 0.750</code> (khớp tuyệt đối 100%, hệ số hấp thụ mol <code>ε = 2400 L·mol⁻¹·cm⁻¹</code> đúng bằng giá trị thực nghiệm chuẩn của <code>MnO₄⁻</code> tại <code>525 nm</code>).',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm Quang phổ UV–Vis IJSO / EOES thường gặp</div><ul><li><b>Bẫy 1 (Đảo ngược tỉ số A₀ / Aₓ khi nhân chéo):</b> Nhìn thấy <code>A</code> giảm từ <code>0.480</code> xuống <code>0.360</code> nhưng lại lập nhầm tỉ lệ nghịch <code>cₓ = 200 × (0.480 ÷ 0.360)</code> dẫn tới đáp số sai <code>266.7 μM</code>! Hãy nhớ: dung dịch càng đặc thì màu càng đậm và hấp thụ ánh sáng càng mạnh (<code>A</code> tỉ lệ thuận với <code>c</code>).</li><li><b>Bẫy 2 (Sai lệch bậc lũy thừa 10⁻⁶ vs 10⁻³ khi đổi đơn vị μM):</b> Nhầm tiền tố micro (<code>μ = 10⁻⁶</code>) với mili (<code>m = 10⁻³</code>), hoặc sau khi tính đúng <code>cₓ = 1.50 × 10⁻⁴ mol/L</code> lại quên đổi sang <code>μM</code> nên nhập đáp số sai <code>0.00015</code> hoặc <code>0.15</code>!</li><li><b>Bẫy 3 (Quên vùng giới hạn tuyến tính Beer–Lambert ở dung dịch quá đặc):</b> Trong thực nghiệm EOES, nếu mẫu <code>KMnO₄</code> quá đặc làm <code>A &gt; 2.0</code> (chỉ dưới <code>1%</code> ánh sáng lọt qua đến đầu thu, đường chuẩn bị cong do ánh sáng lạc và tương tác tĩnh điện giữa các ion), tuyệt đối không được ngoại suy thẳng mà phải <b>pha loãng chính xác</b> mẫu sao cho <code>A</code> rơi về vùng tối ưu <code>0.2 – 0.8</code> rồi mới đo!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Tại sao đo dung dịch thuốc tím <code>KMnO₄</code> (màu tím đỏ) lại chiếu chùm tia đơn sắc <code>λ = 525 nm</code> (màu lục) mà không chiếu tia màu tím? Bởi vì mắt ta nhìn thấy dung dịch có màu tím chính là do dung dịch <i>cho tia tím đi qua</i> và <b>hấp thụ mạnh nhất màu bổ sung của nó là màu lục (<code>525 nm</code>)</b>! Chọn đúng đỉnh <code>λ<sub>max</sub></code> giúp độ nhạy <code>ε</code> đạt cực đại và giảm thiểu sai số khi khe bước sóng dao động nhẹ.</p>',
      exam2: {
        title: 'Bẫy Phi Tuyến Của Độ Truyền Qua Ánh Sáng T% Khi Tăng Gấp Ba Bề Dày Cuvette',
        exam: 'IJSO — International Junior Science Olympiad (Experimental Test) & Olimpiada Chemiczna Jr (Ba Lan)',
        twistSummary: 'Độ hấp thụ quang A tỉ lệ bậc nhất với bề dày cuvette l, nhưng độ truyền qua T = I / I₀ = 10⁻ᴬ lại suy giảm theo quy luật hàm mũ lũy thừa!',
        answerUnit: '%',
        answerTolerance: { value: 12.5, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập độ truyền qua ánh sáng T₂ theo đơn vị %...',
        acceptedAnswers: ['12.5'],
        statementHtml: `
          <p>Một dung dịch phức màu xanh của ion <code>Cu²⁺</code> đựng trong cuvette chuẩn có bề dày quang học <code>l₁ = 1.00 cm</code> cho độ truyền qua ánh sáng đơn sắc là <code>T₁ = I₁ / I₀ = 50.0%</code> (tức đúng một nửa cường độ chùm sáng đơn sắc ban đầu bị dung dịch hấp thụ, nửa còn lại truyền qua đến đầu thu quang điện). Nếu giữ nguyên dung dịch đó nhưng rót sang một cuvette dài hơn có bề dày <code>l₂ = 3.00 cm</code> và đo ở cùng bước sóng đơn sắc (bỏ qua phản xạ ở thành thủy tinh cuvette, biết <code>A = −log₁₀(T) = ε · l · c</code>).</p>
          <p>Tính độ truyền qua ánh sáng <code>T₂</code> bây giờ bằng bao nhiêu phần trăm (<code>%</code>)?</p>
        `,
        hints: [
          'Cảnh giác tuyệt đối: <code>1.00 cm</code> hấp thụ <code>50%</code> chùm sáng <b>KHÔNG</b> có nghĩa là <code>3.00 cm</code> sẽ hấp thụ <code>3 × 50% = 150%</code> hay truyền qua <code>50% ÷ 3 = 16.7%</code>! Đại lượng tỉ lệ thuận với bề dày <code>l</code> là độ hấp thụ quang <code>A = −log₁₀(T)</code>, không phải <code>T</code>!',
          'Đổi <code>T₁ = 50.0%</code> ra số thập phân không thứ nguyên <code>T₁ = 0.500</code> để tính <code>A₁ = −log₁₀(0.500)</code>, rồi dùng tỉ lệ tuyến tính <code>A₂ = (l₂ ÷ l₁) × A₁ = 3 A₁</code>.',
          'Từ <code>A₂ = 3 A₁</code>, giải ngược <code>T₂ = 10<sup>−A₂</sup> = (10<sup>−A₁</sup>)³ = (T₁)³</code> rồi nhân <code>100%</code> (hoặc hình dung chùm sáng đi qua 3 lớp dung dịch <code>1 cm</code> nối tiếp nhau, mỗi lớp giữ lại một nửa phần ánh sáng đi vào nó!).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là câu hỏi "sát thủ" nổi tiếng nhất trong đề thi thực nghiệm <b>IJSO</b> nhằm phân biệt học sinh hiểu bản chất vật lý của sự hấp thụ photon với học sinh làm toán tam suất máy móc! Nếu <code>1 cm</code> dung dịch hấp thụ <code>50%</code> số photon tới, tại sao <code>2 cm</code> không hấp thụ hết <code>100%</code> và <code>3 cm</code> không hấp thụ... <code>150%</code>? Bởi vì xác suất một photon bị bắt giữ khi đi qua một lát dung dịch chỉ tính trên <b>số photon còn sống sót đi vào lát đó</b>! Lớp <code>1 cm</code> đầu tiên chặn <code>50%</code> của <code>I₀</code>, chỉ còn <code>50% I₀</code> đi vào lớp <code>1 cm</code> thứ hai; lớp thứ hai lại chặn một nửa của phần còn lại đó (tức <code>25% I₀</code>), để lọt <code>25% I₀</code> sang lớp thứ ba; và lớp thứ ba chặn tiếp một nửa nữa, để lọt đúng <code>12.5% I₀</code> ra ngoài! Đó chính là nguồn gốc vật lý vì sao định luật Beer–Lambert phải có hàm <code>−log₁₀(T) = ε · l · c</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Quy đổi T₁% sang tỉ số cường độ thập phân chuẩn):</b> Đổi <code>T₁ = 50.0%</code> thành phân số không thứ nguyên <code>T₁ = 50.0 ÷ 100 = 0.500 = 1/2</code> trước khi đưa vào biểu thức logarit <code>A₁ = −log₁₀(T₁)</code>.</li>
            <li><b>Mở khóa 2 (Áp dụng tính tuyến tính của độ hấp thụ quang A theo bề dày l):</b> Vì giữ nguyên dung dịch (<code>c = const</code>) và cùng bước sóng (<code>ε = const</code>), khi bề dày tăng gấp <code>3</code> lần (<code>l₂ = 3.00 cm = 3 l₁</code>) thì độ hấp thụ quang tăng đúng gấp <code>3</code> lần: <code>A₂ = 3 A₁</code>.</li>
            <li><b>Mở khóa 3 (Biến đổi mũ logarit tìm độ truyền qua T₂%):</b> Dùng tính chất <code>−log₁₀(T₂) = 3 × [−log₁₀(T₁)] = −log₁₀(T₁³)</code> suy ra thẳng <code>T₂ = T₁³ = (0.500)³ = 0.125 = 12.5%</code> chính xác tuyệt đối không sai số làm tròn!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện quang học, Chuẩn hóa thang đo độ truyền qua T &amp; Đặt ẩn):</b></p>
          <ul>
            <li>Ở lần đo thứ nhất với cuvette dày <code>l₁ = 1.00 cm</code>: độ truyền qua phần trăm là <code>T₁(%) = 50.0%</code>. Quy đổi sang độ truyền qua thập phân chuẩn (tỉ số không thứ nguyên giữa cường độ tia ló <code>I₁</code> và cường độ tia tới <code>I₀</code>): <code>T₁ = I₁ ÷ I₀ = 50.0 ÷ 100 = 0.500</code>.</li>
            <li>Ở lần đo thứ hai với cuvette dày <code>l₂ = 3.00 cm</code>: dùng <b>cùng dung dịch phức <code>Cu²⁺</code></b> (nồng độ mol <code>c</code> không đổi) và đo tại <b>cùng bước sóng đơn sắc</b> (hệ số hấp thụ mol <code>ε</code> không đổi).</li>
            <li>Hệ thức liên hệ giữa độ hấp thụ quang <code>A</code> và độ truyền qua thập phân <code>T</code>: <code>A = −log₁₀(T) ⟺ T = 10<sup>−A</sup></code>. Cần xác định <code>T₂(%) = T₂ × 100%</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Giữ nguyên <code>ε</code> và <code>c</code>, tăng bề dày quang học từ <code>l₁ = 1.00 cm</code> (với <code>T₁ = 0.500</code>) lên <code>l₂ = 3.00 cm</code>.</p>

          <p><b>Bước 2 (Áp dụng Định luật Beer–Lambert lập tỉ số tuyến tính cho A₁ và A₂):</b></p>
          <p>Mặc dù độ truyền qua <code>T</code> phụ thuộc phi tuyến vào bề dày cuvette, độ hấp thụ quang <code>A</code> tuân theo định luật Beer–Lambert tuyến tính nghiêm ngặt đối với <code>l</code>:</p>
          <div class="math-block">A₁ = −log₁₀(T₁) = ε × l₁ × c &nbsp;&nbsp;và&nbsp;&nbsp; A₂ = −log₁₀(T₂) = ε × l₂ × c &nbsp;⟹&nbsp; <span class="m-frac"><span class="num">A₂</span><span class="den">A₁</span></span> = <span class="m-frac"><span class="num">l₂</span><span class="den">l₁</span></span></div>
          <p>Biến đổi phương trình logarit bằng quy tắc đưa thừa số vào số mũ (<code>k · log₁₀(x) = log₁₀(x<sup>k</sup>)</code>) để rút ra công thức chữ tường minh của <code>T₂</code> theo <code>T₁</code>:</p>
          <div class="math-block">−log₁₀(T₂) = <span class="m-frac"><span class="num">l₂</span><span class="den">l₁</span></span> × [−log₁₀(T₁)] = −log₁₀[(T₁)<sup>l₂ / l₁</sup>] &nbsp;⟹&nbsp; T₂ = (T₁)<sup>l₂ / l₁</sup></div>
          <ul>
            <li>Tỉ số bề dày quang học <code>k = l₂ ÷ l₁</code> đóng vai trò là <b>số mũ lũy thừa</b> của độ truyền qua thập phân <code>T₁</code> (chứ tuyệt đối không phải hệ số nhân hay hệ số chia tuyến tính!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Độ hấp thụ quang nhân lên theo tỉ số <code>A₂ = (l₂ ÷ l₁) · A₁</code>, kéo theo độ truyền qua thập phân tuân theo luật lũy thừa <code>T₂ = (T₁)<sup>l₂ / l₁</sup></code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tính T₂%):</b></p>
          <p>Tính tỉ số bề dày quang học giữa hai cuvette:</p>
          <div class="math-block">k = <span class="m-frac"><span class="num">l₂</span><span class="den">l₁</span></span> = <span class="m-frac"><span class="num">3.00 cm</span><span class="den">1.00 cm</span></span> = 3</div>
          <p>(Nếu tính tường minh qua giá trị số của độ hấp thụ quang: <code>A₁ = −log₁₀(0.500) = log₁₀(2) ≈ 0.30103</code>, suy ra <code>A₂ = 3 × A₁ = 3 × log₁₀(2) = log₁₀(2³) = log₁₀(8) ≈ 0.90309</code>). Thay <code>T₁ = 0.500</code> và <code>k = 3</code> vào biểu thức tìm độ truyền qua <code>T₂</code> rồi đổi sang phần trăm:</p>
          <div class="math-block">T₂ = 10<sup>−A₂</sup> = (0.500)³ = 0.500 × 0.500 × 0.500 = 0.125 &nbsp;⟹&nbsp; T₂(%) = 0.125 × 100% = 12.5%</div>
          <p>✅ <b>Chốt Bước 3:</b> Trong cuvette dày <code>3.00 cm</code>, độ hấp thụ quang tăng lên <code>A₂ ≈ 0.903</code> và độ truyền qua giảm xuống còn đúng <code>T₂ = 12.5%</code>.</p>

          <p><b>Bước 4 (Thử lại vào định nghĩa gốc, Kiểm tra giới hạn vật lí &amp; Kết luận):</b></p>
          <p>Kiểm chứng tính tự nhất quán vật lý của nghiệm <code>T₂ = 12.5%</code>:</p>
          <ul>
            <li><b>Kiểm tra giới hạn biên vật lý:</b> Dù tăng bề dày <code>l</code> lên lớn đến đâu (<code>l → +∞</code>), hàm mũ <code>T = (0.500)<sup>l</sup></code> luôn nằm chặt trong khoảng vật lý hợp lệ <code>0% &lt; T &lt; 100%</code> (không bao giờ xảy ra nghịch lý truyền qua âm!).</li>
            <li><b>Thử lại tỉ số định luật Beer–Lambert:</b> <code>[−log₁₀(0.125)] ÷ [−log₁₀(0.500)] = [log₁₀(8)] ÷ [log₁₀(2)] = [3 log₁₀(2)] ÷ [log₁₀(2)] = 3 = l₂ ÷ l₁</code> (khớp tuyệt đối <code>100%</code>!).</li>
          </ul>
          <p>Vậy độ truyền qua ánh sáng <code>T₂</code> khi đo trong cuvette dày <code>3.00 cm</code> là <code>12.5%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Mô hình hóa cuvette 3.00 cm thành 3 lớp dung dịch 1.00 cm ghép nối tiếp):</b></p>
          <p>Theo định luật suy giảm bức xạ Bouguer–Lambert, ta chia chiều dài <code>l₂ = 3.00 cm</code> của dung dịch đồng nhất thành <code>3</code> lát mỏng liên tiếp nhau, mỗi lát có bề dày đúng bằng <code>l₁ = 1.00 cm</code>. Vì bản chất dung dịch ở mọi lát giống hệt nhau, cứ đi qua một lát dày <code>1.00 cm</code> thì cường độ chùm sáng ló ra khỏi lát đó luôn bằng <code>50.0%</code> (tức bằng <code>1/2</code>) cường độ chùm sáng đi vào mặt trước của chính lát đó!</p>

          <p><b>Bước 2 (Truy vết cường độ chùm sáng I₀ qua từng lát 1 cm không cần bấm máy tính logarit):</b></p>
          <p>Gọi <code>I₀</code> là cường độ chùm sáng đơn sắc chiếu vào mặt trước cuvette, ta theo dõi cường độ còn lại sau từng chặng <code>1.00 cm</code>:</p>
          <div class="math-block">I₀ <span class="chem-arrow"><span class="cond">lát 1 (1 cm)</span><span class="arr">⟶</span></span> <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> I₀ <span class="chem-arrow"><span class="cond">lát 2 (1 cm)</span><span class="arr">⟶</span></span> <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> I₀ <span class="chem-arrow"><span class="cond">lát 3 (1 cm)</span><span class="arr">⟶</span></span> <span class="m-frac"><span class="num">1</span><span class="den">8</span></span> I₀ = 0.125 I₀ &nbsp;⟹&nbsp; T₂ = 12.5%</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Mô hình ghép lát nối tiếp ở Cách 2 cho kết quả <code>12.5%</code> nhẩm trong 3 giây giống hệt quy luật <b>chu kỳ bán rã phóng xạ</b> (mỗi <code>1.00 cm</code> đóng vai trò là một "bề dày một nửa" <i>half-value layer</i> làm cường độ chùm sáng giảm đi một nửa: <code>100% → 50% → 25% → 12.5%</code>!). Khi tỉ số <code>l₂ ÷ l₁</code> (hoặc <code>c₂ ÷ c₁</code>) là số nguyên <code>2, 3, 4</code>, dùng Cách 2 vừa nhanh gấp bội vừa không sợ sai số làm tròn <code>log₁₀(2) ≈ 0.30</code>; còn khi tỉ số lẻ (ví dụ <code>l₂ = 2.45 cm</code>), công thức tổng quát <code>T₂ = (T₁)<sup>2.45</sup></code> ở Cách 1 giải quyết trọn vẹn mọi trường hợp!</p>
        `,
        finalAnswerHtml: 'Độ truyền qua ánh sáng trong cuvette dày <code>3.00 cm</code> là <code>T₂ = 12.5%</code> (ứng với <code>87.5%</code> ánh sáng bị hấp thụ).',
        answerCalcHtml: '<code>T₁ = 50.0% = 0.500 ⟹ A₁ = −log₁₀(0.500); A₂ = (3.00 ÷ 1.00) × A₁ = 3 A₁ ⟹ T₂ = 10<sup>−3A₁</sup> = (T₁)³ = (0.500)³ = 0.125 = 12.5%</code>.',
        answerVerifyHtml: 'Kiểm chứng từng lát dày <code>1.00 cm</code> nối tiếp: sau <code>1 cm</code> còn <code>50.0%</code>, sau <code>2 cm</code> còn <code>50.0% × 0.5 = 25.0%</code>, sau <code>3 cm</code> còn <code>25.0% × 0.5 = 12.5%</code>; kiểm tra <code>A₂ = −log₁₀(0.125) ≈ 0.90309 = 3 × 0.30103 = 3 A₁</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy phi tuyến kinh điển của Độ Truyền Qua T% trong đề thi IJSO</div><ul><li><b>Bẫy 1 (Ngộ nhận T% tỉ lệ nghịch bậc nhất với bề dày l):</b> Thấy cuvette dày gấp <code>3</code> lần liền lấy <code>50.0% ÷ 3</code> dẫn tới đáp số sai <code>16.67%</code>! (Hoặc ngây thơ nhân <code>3 × 50% = 150%</code> ánh sáng bị hấp thụ — phi vật lý!). Luôn khắc cốt ghi tâm: chỉ có <code>A</code> mới tuyến tính với <code>l</code> và <code>c</code>!</li><li><b>Bẫy 2 (Thay trực tiếp con số phần trăm 50 vào hàm −log₁₀(T) mà quên chia 100):</b> Tính sai <code>A₁ = −log₁₀(50) = −1.699</code> thay vì <code>−log₁₀(0.500) = +0.301</code>! Nếu dùng thang <code>%T</code> thì công thức đúng phải là <code>A = 2 − log₁₀(%T)</code> (vì <code>−log₁₀(%T ÷ 100) = log₁₀(100) − log₁₀(%T) = 2 − log₁₀(%T)</code>).</li><li><b>Bẫy 3 (Trả lời nhầm phần trăm ánh sáng BỊ HẤP THỤ thay vì phần trăm TRUYỀN QUA):</b> Sau khi tính đúng <code>T₂ = 12.5%</code> truyền qua, một số thí sinh lại lấy <code>100% − 12.5%</code> và điền nhầm đáp số sai <code>87.5%</code> (độ tắt/phần hấp thụ)!</li></ul>'
      },
      exam3: {
        title: 'Quy Trình Pha Loãng Hai Cấp Định Lượng Hàm Lượng Mangan Trong Mẫu Thép Hợp Kim',
        exam: "RSC Schools' Analyst Competition (Anh Quốc) & EOES — European Olympiad of Experimental Science",
        twistSummary: 'Truy ngược nồng độ đo quang ở Bình 2 (100.0 mL) qua hệ số pha loãng về toàn bộ Bình 1 (250.0 mL) để tính phần trăm khối lượng Mn trong mẫu thép.',
        answerUnit: '%',
        answerTolerance: { value: 1.0, relTol: 0.01, absTol: 0.01 },
        answerPlaceholder: 'Nhập phần trăm khối lượng mangan %m(Mn) trong mẫu thép...',
        acceptedAnswers: ['1', '1.0', '1.00'],
        statementHtml: `
          <p>Trong cuộc thi phân tích thực nghiệm <i>RSC Schools' Analyst</i>, để xác định hàm lượng mangan trong hợp kim thép, học sinh hòa tan hoàn toàn <code>0.550 g</code> mẫu thép trong axit <code>HNO₃</code> nóng, dùng <code>KIO₄</code> oxi hóa định lượng toàn bộ mangan (<code>M<sub>Mn</sub> = 55.0 g/mol</code>) thành ion pemanganat màu tím <code>MnO₄⁻</code> rồi chuyển vào bình định mức <code>250.0 mL</code>, thêm nước cất đến vạch (<b>Bình 1</b>). Vì dung dịch Bình 1 khá đậm màu, học sinh dùng pipet bầu hút chính xác <code>25.0 mL</code> dung dịch từ Bình 1 cho vào bình định mức <code>100.0 mL</code> rồi pha loãng bằng nước cất đến vạch (<b>Bình 2</b>). Đem dung dịch Bình 2 đo quang ở <code>525 nm</code> trong cuvette dày <code>l = 1.00 cm</code> (biết hệ số hấp thụ mol của <code>MnO₄⁻</code> là <code>ε = 2400 L·mol⁻¹·cm⁻¹</code>) thu được độ hấp thụ quang <code>A = 0.240</code>.</p>
          <p>Tính phần trăm khối lượng mangan (<code>%m<sub>Mn</sub></code>) có trong mẫu thép hợp kim ban đầu.</p>
        `,
        hints: [
          'Bước đầu tiên: áp dụng định luật Beer–Lambert <code>c₂ = A ÷ (ε × l)</code> cho phép đo quang để tìm nồng độ mol của <code>MnO₄⁻</code> trong <b>Bình 2</b> (<code>100.0 mL</code>).',
          'Truy ngược về <b>Bình 1</b>: khi hút <code>25.0 mL</code> từ Bình 1 pha thành <code>100.0 mL</code> Bình 2 (pha loãng gấp <code>4</code> lần), nồng độ Bình 1 là <code>c₁ = c₂ × (100.0 ÷ 25.0)</code>; sau đó nhân với thể tích toàn bộ Bình 1 (<code>0.2500 L</code>) mới ra tổng số mol <code>MnO₄⁻</code> của cả mẫu thép!',
          'Bảo toàn nguyên tố Mangan: <code>n(Mn trong 0.550 g thép) = n(MnO₄⁻ toàn Bình 1)</code>, nhân với <code>55.0 g/mol</code> rồi chia cho <code>0.550 g</code> nhân <code>100%</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán xương sống của mọi phòng thí nghiệm kiểm định luyện kim và môi trường chuẩn quốc tế (<i>RSC Schools' Analyst / ISO Steel Analysis</i>)! Trong mẫu thép hợp kim, sắt chiếm gần <code>98–99%</code> còn mangan chỉ chiếm khoảng <code>0.5–1.5%</code> để tăng độ cứng chống mài mòn. Khi oxi hóa hoàn toàn <code>Mn²⁺</code> không màu bằng kali peiođat (<code>2Mn²⁺ + 5IO₄⁻ + 3H₂O ⟶ 2MnO₄⁻ + 5IO₃⁻ + 6H⁺</code>), chỉ riêng mangan biến thành ion tím hồng <code>MnO₄⁻</code> hấp thụ cực mạnh ở <code>525 nm</code>! Sơ đồ chuẩn bị mẫu gồm <b>hai tầng thể tích</b> mà thí sinh cực dễ nhầm lẫn nếu không vẽ mũi tên truy ngược: <code>0.550 g thép ⟶ Bình 1 (250.0 mL) ⟶ trích 25.0 mL (chỉ bằng 1/10 lượng mẫu!) ⟶ pha thành Bình 2 (100.0 mL) ⟶ rót 3 mL vào cuvette đo A = 0.240</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Giải nồng độ tại điểm cuối máy đo quang — Bình 2):</b> Chia <code>A = 0.240</code> cho <code>(ε × l) = 2400 × 1.00</code> tìm ngay nồng độ trong cuvette (cũng chính là nồng độ của Bình 2): <code>c₂ = 1.00 × 10⁻⁴ mol/L</code>.</li>
            <li><b>Mở khóa 2 (Nhân hệ số pha loãng &amp; Quy về toàn bộ thể tích Bình 1):</b> Bình 1 đặc gấp <code>100.0 ÷ 25.0 = 4.00</code> lần Bình 2 nên <code>c₁ = 4.00 × 10⁻⁴ mol/L</code>; nhân với thể tích toàn bộ Bình 1 là <code>V₁ = 0.2500 L</code> thu được tổng số mol <code>n(MnO₄⁻) = 1.00 × 10⁻⁴ mol</code>.</li>
            <li><b>Mở khóa 3 (Bảo toàn nguyên tố Mangan tính phần trăm khối lượng):</b> Toàn bộ <code>Mn</code> trong <code>0.550 g</code> thép nằm trọn trong Bình 1 nên <code>m(Mn) = 1.00 × 10⁻⁴ × 55.0 = 0.00550 g</code>, chia cho <code>0.550 g</code> chốt <code>%m<sub>Mn</sub> = 1.00%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt sơ đồ phân tích hai bình định mức &amp; Đổi toàn bộ thể tích sang đơn vị Lít):</b></p>
          <ul>
            <li>Khối lượng mẫu thép hợp kim đem phân tích: <code>m<sub>thép</sub> = 0.550 g</code>; khối lượng mol nguyên tử Mangan: <code>M<sub>Mn</sub> = 55.0 g/mol</code>.</li>
            <li><b>Bình định mức 1 (dung dịch gốc chứa 100% lượng Mn của mẫu thép):</b> thể tích <code>V₁ = 250.0 mL = 0.2500 L</code>, nồng độ mol <code>c₁</code> (<code>mol/L</code>).</li>
            <li><b>Thao tác trích mẫu &amp; pha loãng sang Bình định mức 2:</b> thể tích pipet hút ra từ Bình 1 là <code>V<sub>hút</sub> = 25.0 mL = 0.0250 L</code>; định mức thành thể tích Bình 2 là <code>V₂ = 100.0 mL = 0.1000 L</code>, nồng độ mol <code>c₂</code> (<code>mol/L</code>).</li>
            <li>Thông số đo quang trên dung dịch Bình 2 ở <code>λ = 525 nm</code>: bề dày cuvette <code>l = 1.00 cm</code>, hệ số hấp thụ mol <code>ε = 2400 L·mol⁻¹·cm⁻¹</code>, độ hấp thụ quang <code>A = 0.240</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Máy đo quang đo trực tiếp nồng độ <code>c₂</code> của Bình 2 (<code>0.1000 L</code>), được pha từ <code>0.0250 L</code> trích ra trong tổng số <code>0.2500 L</code> của Bình 1.</p>

          <p><b>Bước 2 (Thiết lập chuỗi phương trình Beer–Lambert, Bảo toàn pha loãng &amp; Bảo toàn nguyên tố Mn):</b></p>
          <p>Áp dụng Định luật Beer–Lambert cho dung dịch trong Bình 2 để xác định nồng độ <code>c₂</code>:</p>
          <div class="math-block">A = ε × l × c₂ &nbsp;⟹&nbsp; c₂ = <span class="m-frac"><span class="num">A</span><span class="den">ε × l</span></span></div>
          <p>Áp dụng bảo toàn số mol chất tan trong thao tác pha loãng (<code>c₁ × V<sub>hút</sub> = c₂ × V₂</code>) để tìm <code>c₁</code>, sau đó nhân với <code>V₁</code> và áp dụng <b>Định luật Bảo toàn Nguyên tố Mangan</b> qua chuỗi oxi hóa hoàn toàn bằng <code>KIO₄</code> nóng (<code>2Mn²⁺ + 5IO₄⁻ + 3H₂O ${H.rxn('t°')} 2MnO₄⁻ + 5IO₃⁻ + 6H⁺</code>, bảo toàn tỉ lệ nguyên tử <code>Mn : MnO₄⁻ = 1 : 1</code>) để lập biểu thức tổng số mol <code>n(Mn)</code> trong toàn bộ <code>0.550 g</code> mẫu thép:</p>
          <div class="math-block">c₁ = c₂ × <span class="m-frac"><span class="num">V₂</span><span class="den">V<sub>hút</sub></span></span> &nbsp;⟹&nbsp; n(Mn) = n₁(MnO₄⁻) = c₁ × V₁ = c₂ × <span class="m-frac"><span class="num">V₂</span><span class="den">V<sub>hút</sub></span></span> × V₁</div>
          <ul>
            <li>Tỉ số không thứ nguyên <code>DF = V₂ ÷ V<sub>hút</sub> = 100.0 ÷ 25.0 = 4.00</code> là <b>hệ số pha loãng</b> từ Bình 1 sang Bình 2.</li>
            <li>Phần trăm khối lượng Mangan trong mẫu thép: <code>%m<sub>Mn</sub> = [n(Mn) × M<sub>Mn</sub> ÷ m<sub>thép</sub>] × 100%</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Tổng số mol Mangan trong mẫu thép được quyết định bởi hệ thức <code>n(Mn) = [A ÷ (ε × l)] × (V₂ ÷ V<sub>hút</sub>) × V₁</code>.</p>

          <p><b>Bước 3 (Biến đổi số học tuần tự từng chặng không nhảy bước &amp; Tính %m<sub>Mn</sub>):</b></p>
          <p>Tính nồng độ mol của ion <code>MnO₄⁻</code> trong Bình 2 từ kết quả đo quang:</p>
          <div class="math-block">c₂ = <span class="m-frac"><span class="num">0.240</span><span class="den">2400 L·mol⁻¹·cm⁻¹ × 1.00 cm</span></span> = 1.00 × 10⁻⁴ mol/L</div>
          <p>Truy ngược nồng độ <code>c₁</code> và tổng số mol <code>n(Mn)</code> có trong toàn bộ <code>0.2500 L</code> dung dịch Bình 1:</p>
          <div class="math-block">c₁ = (1.00 × 10⁻⁴ mol/L) × <span class="m-frac"><span class="num">100.0 mL</span><span class="den">25.0 mL</span></span> = 4.00 × 10⁻⁴ mol/L &nbsp;⟹&nbsp; n(Mn) = (4.00 × 10⁻⁴ mol/L) × 0.2500 L = 1.00 × 10⁻⁴ mol</div>
          <p>Tính khối lượng Mangan nguyên chất và phần trăm khối lượng Mangan trong <code>0.550 g</code> mẫu thép hợp kim:</p>
          <div class="math-block">m(Mn) = (1.00 × 10⁻⁴ mol) × 55.0 g/mol = 0.00550 g &nbsp;⟹&nbsp; %m<sub>Mn</sub> = <span class="m-frac"><span class="num">0.00550 g</span><span class="den">0.550 g</span></span> × 100% = 1.00%</div>
          <p>✅ <b>Chốt Bước 3:</b> Mẫu thép hợp kim chứa đúng <code>0.00550 g</code> (<code>5.50 mg</code>) mangan, chiếm <code>%m<sub>Mn</sub> = 1.00%</code> về khối lượng.</p>

          <p><b>Bước 4 (Thử lại bằng diễn trình xuôi từ mẫu thép &amp; Kiểm chứng lý do kỹ thuật pha loãng):</b></p>
          <p>Ta kiểm tra ngược từ mẫu thép chứa <code>1.00% Mn</code> để thấy rõ cả sự chính xác số học lẫn ý nghĩa thiết kế quy trình:</p>
          <ul>
            <li><b>Kiểm tra xuôi từng bước:</b> <code>0.550 g</code> thép <code>1.00% Mn</code> chứa <code>5.50 mg Mn = 1.00 × 10⁻⁴ mol</code> → pha vào <code>0.2500 L</code> Bình 1 cho <code>c₁ = 4.00 × 10⁻⁴ M</code> → pha loãng <code>4</code> lần sang Bình 2 cho <code>c₂ = 1.00 × 10⁻⁴ M</code> → độ hấp thụ <code>A = 2400 × 1.00 × 1.00 × 10⁻⁴ = 0.240</code> (khớp <code>100%</code>!).</li>
            <li><b>Ý nghĩa thực nghiệm:</b> Nếu đo trực tiếp Bình 1 không pha loãng thì <code>A₁ = 0.960</code> (sát ranh giới trên), còn với các mác thép giàu mangan (<code>2–3% Mn</code>) thì <code>A₁ ≈ 2.0–2.9</code> sẽ vượt ngưỡng tuyến tính; việc pha loãng <code>4</code> lần đưa <code>A</code> về vùng <code>0.240 – 0.720</code> cực kỳ chuẩn xác!</li>
          </ul>
          <p>Vậy phần trăm khối lượng mangan trong mẫu thép hợp kim là <code>1.00%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tư duy Phân số mẫu trích — Aliquot Fraction trong Hóa phân tích công nghiệp):</b></p>
          <p>Thay vì tính qua nồng độ trung gian <code>c₁</code>, nhà hóa phân tích theo dõi trực tiếp <b>tỉ phần mẫu thép</b> đi vào Bình 2: Bình 1 (<code>250.0 mL</code>) chứa toàn bộ lượng mangan của <code>0.550 g</code> thép; khi pipet hút ra đúng <code>25.0 mL</code> từ Bình 1 đưa sang Bình 2, ta đã lấy ra đúng phân số <code>f = 25.0 ÷ 250.0 = 1/10</code> tổng lượng mẫu! Nghĩa là toàn bộ Bình 2 (<code>V₂ = 0.1000 L</code>) chứa chính xác lượng mangan tương ứng với <code>m<sub>thép hiệu dụng</sub> = (1/10) × 0.550 g = 0.0550 g</code> mẫu thép!</p>

          <p><b>Bước 2 (Tính thẳng số mol Mn trong Bình 2 và chia cho khối lượng mẫu hiệu dụng 0.0550 g):</b></p>
          <p>Từ <code>c₂ = A ÷ (ε · l) = 0.240 ÷ 2400 = 1.00 × 10⁻⁴ mol/L</code>, tổng số mol <code>MnO₄⁻</code> đang nằm trong toàn bộ <code>0.1000 L</code> Bình 2 là <code>n₂ = c₂ × V₂ = 1.00 × 10⁻⁵ mol</code>, suy ra ngay:</p>
          <div class="math-block">%m<sub>Mn</sub> = <span class="m-frac"><span class="num">n₂ × M<sub>Mn</sub></span><span class="den">f × m<sub>thép</sub></span></span> × 100% = <span class="m-frac"><span class="num">(1.00 × 10⁻⁵ mol) × 55.0 g/mol</span><span class="den">0.0550 g</span></span> × 100% = <span class="m-frac"><span class="num">5.50 × 10⁻⁴</span><span class="den">0.0550</span></span> × 100% = 1.00%</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Phương pháp <b>tỉ phần mẫu trích (Aliquot Fraction <code>f = V<sub>hút</sub> ÷ V₁ = 1/10</code>)</b> ở Cách 2 là vũ khí bí mật của các đội tuyển <i>RSC Schools' Analyst</i> và <i>IChO Thực nghiệm</i> khi gặp chuỗi pha loãng 3–4 bình nối tiếp (ví dụ trích <code>10 mL / 250 mL</code> rồi lại trích <code>25 mL / 100 mL</code> ⇒ chỉ cần nhân hai phân số trích <code>f = (10/250) × (25/100) = 1/100</code> mẫu gốc là ra thẳng đáp số mà không bao giờ nhân nhầm thành chia!).</p>
        `,
        finalAnswerHtml: 'Phần trăm khối lượng mangan trong mẫu thép hợp kim là <code>%m<sub>Mn</sub> = 1.00%</code>.',
        answerCalcHtml: '<code>c₂ = 0.240 ÷ (2400 × 1.00) = 1.00 × 10⁻⁴ M ⟹ c₁ = 1.00 × 10⁻⁴ × (100.0 ÷ 25.0) = 4.00 × 10⁻⁴ M ⟹ n(Mn) = 4.00 × 10⁻⁴ × 0.2500 = 1.00 × 10⁻⁴ mol ⟹ %m(Mn) = (1.00 × 10⁻⁴ × 55.0 ÷ 0.550) × 100% = 1.00%</code>.',
        answerVerifyHtml: 'Kiểm chứng bằng thể tích tương đương toàn mẫu <code>V<sub>eq</sub> = V₁ × (V₂ ÷ V<sub>hút</sub>) = 0.2500 L × (100.0 ÷ 25.0) = 1.000 L</code>: <code>n(Mn) = c₂ × V<sub>eq</sub> = 1.00 × 10⁻⁴ mol</code>, tương ứng <code>5.50 mg Mn</code> trên <code>550 mg</code> thép = đúng <code>1.00%</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy tính toán pha loãng làm rớt điểm nhiều nhất tại RSC Schools\' Analyst</div><ul><li><b>Bẫy 1 (Quên hệ số trích mẫu 250.0 / 25.0 = 10 lần — lỗi phổ biến số 1!):</b> Thí sinh tính số mol trong Bình 2 là <code>n₂ = c₂ × 0.100 L = 1.00 × 10⁻⁵ mol</code> rồi ngỡ đó là tổng số mol của cả cục thép <code>0.550 g</code>, dẫn tới đáp số sai <code>0.10%</code> (nhỏ hơn thực tế 10 lần vì mới tính trên <code>25.0 mL</code> trích ra chứ chưa nhân cho cả bình gốc <code>250.0 mL</code>!).</li><li><b>Bẫy 2 (Quên hệ số pha loãng 100.0 / 25.0 = 4 lần hoặc nhân ngược thành chia 4):</b> Lấy thẳng <code>c₂ = 1.00 × 10⁻⁴ M</code> nhân với <code>0.250 L</code> dẫn tới đáp số sai <code>0.25%</code>, hoặc chia <code>4</code> ra <code>0.0625%</code>!</li><li><b>Bẫy 3 (Nhân nhầm phân tử khối của KMnO₄ = 158 hay MnO₄⁻ = 119 thay vì nguyên tử khối Mn = 55.0):</b> Đề hỏi phần trăm khối lượng <b>nguyên tố mangan (<code>%m<sub>Mn</sub></code>)</b> trong hợp kim thép (thép chứa kim loại <code>Mn</code> chứ không chứa <code>KMnO₄</code>!), nếu nhân nhầm với <code>158</code> sẽ ra đáp số sai <code>2.87%</code>!</li></ul>'
      },
      exam4: {
        title: 'Giải Chập Quang Phổ Hấp Thụ Hai Cấu Tử Độc Lập Bằng Phép Đo Kép Hai Bước Sóng',
        exam: 'EOES — European Olympiad of Experimental Science & IJSO — Phân Tích Quang Phổ Đa Cấu Tử',
        twistSummary: 'Khai thác định luật cộng tính độ hấp thụ quang Vierordt tại hai bước sóng 420 nm và 560 nm để lập hệ phương trình tuyến tính 2×2 giải tách nồng độ từng phẩm màu.',
        answerUnit: 'mM',
        answerTolerance: { value: 0.20, relTol: 0.01, absTol: 0.003 },
        answerPlaceholder: 'Nhập nồng độ mol của chất X trong hỗn hợp (mM)...',
        acceptedAnswers: ['0.2', '0.20'],
        statementHtml: `
          <p>Một dung dịch nước chứa đồng thời hai phẩm màu hữu cơ độc lập <code>X</code> (màu vàng, hấp thụ mạnh ở vùng tím xanh <code>420 nm</code>) và <code>Y</code> (màu tím đỏ, hấp thụ mạnh ở vùng lục vàng <code>560 nm</code>) không xảy ra phản ứng hóa học với nhau. Khi đo trong cuvette chuẩn có bề dày <code>l = 1.00 cm</code>, hệ số hấp thụ mol <code>ε</code> (đơn vị <code>L·mmol⁻¹·cm⁻¹</code>, tương thích trực tiếp với nồng độ tính theo <code>mM = mmol/L</code>) của từng chất nguyên chất và độ hấp thụ quang tổng cộng <code>A</code> của dung dịch hỗn hợp tại hai bước sóng được ghi nhận như sau:</p>
          <ul>
            <li>Tại bước sóng <code>λ₁ = 420 nm</code>: <code>ε<sub>X</sub>(420) = 4.00</code>, <code>ε<sub>Y</sub>(420) = 1.00</code> và độ hấp thụ tổng của hỗn hợp là <code>A(420) = 0.950</code>.</li>
            <li>Tại bước sóng <code>λ₂ = 560 nm</code>: <code>ε<sub>X</sub>(560) = 0.50</code>, <code>ε<sub>Y</sub>(560) = 3.00</code> và độ hấp thụ tổng của hỗn hợp là <code>A(560) = 0.550</code>.</li>
          </ul>
          <p>Tính nồng độ mol của chất <code>X</code> trong dung dịch hỗn hợp (theo đơn vị <code>mM</code>).</p>
        `,
        hints: [
          'Khi hai cấu tử <code>X</code> và <code>Y</code> không tương tác hóa học với nhau, <b>độ hấp thụ quang có tính cộng tính</b> (phương pháp Vierordt): <code>A<sub>tổng</sub>(λ) = A<sub>X</sub>(λ) + A<sub>Y</sub>(λ) = [ε<sub>X</sub>(λ)·c<sub>X</sub> + ε<sub>Y</sub>(λ)·c<sub>Y</sub>] × l</code>.',
          'Kiểm tra đơn vị cực thuận lợi: <code>(L·mmol⁻¹·cm⁻¹) × (1.00 cm) × (mmol·L⁻¹)</code> tự triệt tiêu hoàn toàn, nên bạn đặt thẳng <code>c<sub>X</sub>, c<sub>Y</sub></code> theo đơn vị <code>mM</code> để lập hệ hai phương trình bậc nhất tại <code>420 nm</code> và <code>560 nm</code>!',
          'Từ hệ <code>4.00 c<sub>X</sub> + 1.00 c<sub>Y</sub> = 0.950</code> và <code>0.50 c<sub>X</sub> + 3.00 c<sub>Y</sub> = 0.550</code>, nhân phương trình đầu với <code>3</code> rồi trừ vế theo vế để khử sạch <code>c<sub>Y</sub></code> và tìm ngay <code>c<sub>X</sub></code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Làm thế nào để định lượng đồng thời hai phẩm màu trộn lẫn trong cùng một cốc nước (ví dụ chất màu vàng Tartrazine <code>E102</code> và chất màu đỏ Carmoisine <code>E122</code> trong một chai nước giải khát thương mại — đề thực nghiệm trứ danh của <b>EOES châu Âu</b>) mà không cần tốn hàng giờ chạy sắc ký tách riêng từng chất? Bí quyết nằm ở <b>Định luật Cộng tính Độ hấp thụ quang (Vierordt's Principle)</b>: vì mỗi photon đi qua dung dịch bị hấp thụ độc lập bởi phân tử <code>X</code> hoặc phân tử <code>Y</code> nên xác suất sống sót tổng cộng là tích <code>T<sub>tổng</sub> = T<sub>X</sub> × T<sub>Y</sub></code>, khi lấy <code>−log₁₀</code> biến phép nhân thành phép cộng tuyệt đẹp <code>A<sub>tổng</sub>(λ) = A<sub>X</sub>(λ) + A<sub>Y</sub>(λ)</code>! Do đuôi phổ của hai phẩm màu chồng lấn lên nhau (ở <code>420 nm</code> chất <code>Y</code> vẫn hấp thụ nhẹ với <code>ε = 1.00</code>, còn ở <code>560 nm</code> chất <code>X</code> vẫn hấp thụ nhẹ với <code>ε = 0.50</code>), ta đo tại <b>2 bước sóng khác nhau</b> để khóa đủ hệ 2 phương trình tuyến tính 2 ẩn!</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm tra tương thích thứ nguyên mM ↔ L·mmol⁻¹·cm⁻¹):</b> Vì <code>1 mM = 1 mmol·L⁻¹</code> nên tích <code>ε (L·mmol⁻¹·cm⁻¹) × l (cm) × c (mM)</code> đã đồng bộ 100% đơn vị không thứ nguyên, không cần đổi qua <code>mol/L</code>!</li>
            <li><b>Mở khóa 2 (Thiết lập hệ phương trình Vierordt tại 420 nm và 560 nm):</b> Thay <code>l = 1.00 cm</code> thu được hệ <code>4.00 c<sub>X</sub> + 1.00 c<sub>Y</sub> = 0.950</code> (1) và <code>0.50 c<sub>X</sub> + 3.00 c<sub>Y</sub> = 0.550</code> (2).</li>
            <li><b>Mở khóa 3 (Khử ẩn c<sub>Y</sub> tìm trực tiếp c<sub>X</sub> &amp; Giải nốt c<sub>Y</sub> để thử lại):</b> Lấy <code>3 × (1) − (2)</code> thu được <code>11.50 c<sub>X</sub> = 2.300 ⟹ c<sub>X</sub> = 0.20 mM</code> (và <code>c<sub>Y</sub> = 0.15 mM</code> khớp cả hai bước sóng!).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt ma trận hệ số hấp thụ mol, Kiểm tra thứ nguyên mM &amp; Đặt ẩn):</b></p>
          <ul>
            <li>Gọi <code>c<sub>X</sub></code> và <code>c<sub>Y</sub></code> (cùng tính theo đơn vị <code>mM = mmol·L⁻¹</code>, với <code>c<sub>X</sub>, c<sub>Y</sub> &gt; 0</code>) lần lượt là nồng độ mol của hai phẩm màu độc lập <code>X</code> và <code>Y</code> trong hỗn hợp.</li>
            <li>Bề dày cuvette dùng chung cho cả hai phép đo: <code>l = 1.00 cm</code>. Kiểm tra tích thứ nguyên: <code>[ε] × [l] × [c] = (L·mmol⁻¹·cm⁻¹) × (cm) × (mmol·L⁻¹) = 1</code> (hoàn toàn tương thích không thứ nguyên!).</li>
            <li>Dữ liệu tại bước sóng thứ nhất <code>λ₁ = 420 nm</code>: <code>ε<sub>X</sub>(420) = 4.00 L·mmol⁻¹·cm⁻¹</code>, <code>ε<sub>Y</sub>(420) = 1.00 L·mmol⁻¹·cm⁻¹</code>, <code>A(420) = 0.950</code>.</li>
            <li>Dữ liệu tại bước sóng thứ hai <code>λ₂ = 560 nm</code>: <code>ε<sub>X</sub>(560) = 0.50 L·mmol⁻¹·cm⁻¹</code>, <code>ε<sub>Y</sub>(560) = 3.00 L·mmol⁻¹·cm⁻¹</code>, <code>A(560) = 0.550</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Toàn bộ hệ số <code>ε</code>, bề dày <code>l = 1.00 cm</code> và ẩn nồng độ <code>c<sub>X</sub>, c<sub>Y</sub></code> (<code>mM</code>) đã đồng bộ thứ nguyên chuẩn xác.</p>

          <p><b>Bước 2 (Áp dụng Định luật Cộng tính Độ hấp thụ quang Vierordt &amp; Lập hệ phương trình):</b></p>
          <p>Vì hai chất <code>X</code> và <code>Y</code> tồn tại độc lập không phản ứng tạo phức mới và dung dịch đủ loãng (<code>A &lt; 1.0</code>), độ hấp thụ quang tổng cộng tại mỗi bước sóng bằng tổng độ hấp thụ quang riêng phần của từng cấu tử:</p>
          <div class="math-block">A(λ₁) = ε<sub>X</sub>(λ₁)·l·c<sub>X</sub> + ε<sub>Y</sub>(λ₁)·l·c<sub>Y</sub> &nbsp;&nbsp;;&nbsp;&nbsp; A(λ₂) = ε<sub>X</sub>(λ₂)·l·c<sub>X</sub> + ε<sub>Y</sub>(λ₂)·l·c<sub>Y</sub></div>
          <p>Thay <code>l = 1.00 cm</code> cùng các hệ số hấp thụ mol ở <code>420 nm</code> và <code>560 nm</code> vào hai hệ thức trên, ta được hệ hai phương trình bậc nhất hai ẩn:</p>
          <div class="math-block">(1) &nbsp; 4.00 c<sub>X</sub> + 1.00 c<sub>Y</sub> = 0.950 &nbsp;&nbsp;&nbsp;&nbsp;và&nbsp;&nbsp;&nbsp;&nbsp; (2) &nbsp; 0.50 c<sub>X</sub> + 3.00 c<sub>Y</sub> = 0.550</div>
          <ul>
            <li>Ở <code>420 nm</code>, tín hiệu do <code>X</code> đóng góp chiếm ưu thế (hệ số <code>4.00</code> so với <code>1.00</code>); ngược lại ở <code>560 nm</code>, tín hiệu do <code>Y</code> đóng góp chiếm ưu thế (hệ số <code>3.00</code> so với <code>0.50</code>), giúp hệ phương trình có nghiệm duy nhất cực kỳ ổn định.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Bài toán quy về giải hệ tuyến tính <code>4.00 c<sub>X</sub> + 1.00 c<sub>Y</sub> = 0.950</code> và <code>0.50 c<sub>X</sub> + 3.00 c<sub>Y</sub> = 0.550</code>.</p>

          <p><b>Bước 3 (Khử ẩn tuần tự không nhảy bước tìm c<sub>X</sub> &amp; Tính kèm c<sub>Y</sub>):</b></p>
          <p>Để khử trực tiếp ẩn <code>c<sub>Y</sub></code>, ta nhân cả hai vế của phương trình <code>(1)</code> với <code>3</code>:</p>
          <div class="math-block">(1') &nbsp; 3 × (4.00 c<sub>X</sub> + 1.00 c<sub>Y</sub>) = 3 × 0.950 &nbsp;⟺&nbsp; 12.00 c<sub>X</sub> + 3.00 c<sub>Y</sub> = 2.850</div>
          <p>Lấy phương trình <code>(1')</code> trừ vế theo vế cho phương trình <code>(2)</code> (<code>0.50 c<sub>X</sub> + 3.00 c<sub>Y</sub> = 0.550</code>) rồi giải tìm <code>c<sub>X</sub></code>:</p>
          <div class="math-block">(12.00 − 0.50) c<sub>X</sub> = 2.850 − 0.550 &nbsp;⟺&nbsp; 11.50 c<sub>X</sub> = 2.300 &nbsp;⟹&nbsp; c<sub>X</sub> = <span class="m-frac"><span class="num">2.300</span><span class="den">11.50</span></span> = 0.20 mM</div>
          <p>(Giải nốt nồng độ của chất <code>Y</code> từ phương trình <code>(1)</code> để phục vụ bước kiểm chứng: <code>c<sub>Y</sub> = 0.950 − 4.00 × 0.20 = 0.950 − 0.800 = 0.15 mM</code>).</p>
          <p>✅ <b>Chốt Bước 3:</b> Nồng độ mol của phẩm màu <code>X</code> trong dung dịch hỗn hợp là <code>c<sub>X</sub> = 0.20 mM</code> (còn <code>c<sub>Y</sub> = 0.15 mM</code>).</p>

          <p><b>Bước 4 (Thử lại vào cả hai phương trình phổ gốc &amp; Kết luận):</b></p>
          <p>Thay cặp nghiệm <code>(c<sub>X</sub> = 0.20 mM ; c<sub>Y</sub> = 0.15 mM)</code> ngược trở lại cả hai phép đo quang ở hai bước sóng để kiểm chứng độ khớp <code>100%</code>:</p>
          <ul>
            <li><b>Tại <code>λ₁ = 420 nm</code>:</b> <code>A<sub>X</sub>(420) = 4.00 × 1.00 × 0.20 = 0.800</code> và <code>A<sub>Y</sub>(420) = 1.00 × 1.00 × 0.15 = 0.150</code> ⇒ <code>A<sub>tổng</sub>(420) = 0.800 + 0.150 = 0.950</code> (khớp tuyệt đối dữ kiện <code>0.950</code>!).</li>
            <li><b>Tại <code>λ₂ = 560 nm</code>:</b> <code>A<sub>X</sub>(560) = 0.50 × 1.00 × 0.20 = 0.100</code> và <code>A<sub>Y</sub>(560) = 3.00 × 1.00 × 0.15 = 0.450</code> ⇒ <code>A<sub>tổng</sub>(560) = 0.100 + 0.450 = 0.550</code> (khớp tuyệt đối dữ kiện <code>0.550</code>!).</li>
          </ul>
          <p>Vậy nồng độ mol của chất <code>X</code> trong hỗn hợp là <code>0.20 mM</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập công thức định thức Cramer 2×2 — Thuật toán giải chập ma trận máy UV–Vis):</b></p>
          <p>Trong phần mềm xử lý phổ đa cấu tử hiện đại, hệ phương trình Vierordt với <code>l = 1.00 cm</code> được viết dưới dạng ma trận <code><b>E</b> · <b>c</b> = <b>A</b></code>. Định thức đặc trưng của ma trận hệ số hấp thụ mol <code>D</code> đo mức độ độc lập tuyến tính giữa hai phổ của <code>X</code> và <code>Y</code>:</p>
          <div class="math-block">D = ε<sub>X</sub>(420)·ε<sub>Y</sub>(560) − ε<sub>Y</sub>(420)·ε<sub>X</sub>(560) = 4.00 × 3.00 − 1.00 × 0.50 = 12.00 − 0.50 = 11.50</div>

          <p><b>Bước 2 (Tính định thức riêng D<sub>X</sub> để xuất thẳng c<sub>X</sub> trên một dòng duy nhất):</b></p>
          <p>Thay cột hệ số thứ nhất của <code>X</code> bằng cột véc-tơ độ hấp thụ đo được <code>[A(420), A(560)]<sup>T</sup></code> để tính <code>D<sub>X</sub></code> rồi chia cho <code>D</code>:</p>
          <div class="math-block">c<sub>X</sub> = <span class="m-frac"><span class="num">D<sub>X</sub></span><span class="den">D</span></span> = <span class="m-frac"><span class="num">A(420)·ε<sub>Y</sub>(560) − ε<sub>Y</sub>(420)·A(560)</span><span class="den">11.50</span></span> = <span class="m-frac"><span class="num">0.950 × 3.00 − 1.00 × 0.550</span><span class="den">11.50</span></span> = <span class="m-frac"><span class="num">2.300</span><span class="den">11.50</span></span> = 0.20 mM</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Công thức định thức Cramer ở Cách 2 cho ta một bài học thiết kế thí nghiệm vô giá tại kỳ thi thực nghiệm <b>EOES</b>: muốn sai số nồng độ <code>Δc<sub>X</sub></code> nhỏ nhất thì mẫu số định thức <code>|D|</code> phải <b>lớn nhất có thể</b>! Đó là lý do nhà hóa học luôn chọn <code>λ₁</code> tại đỉnh cực đại của <code>X</code> (nơi <code>Y</code> hấp thụ yếu) và <code>λ₂</code> tại đỉnh cực đại của <code>Y</code> (nơi <code>X</code> hấp thụ yếu) để tích đường chéo chính <code>4.00 × 3.00 = 12.00</code> áp đảo hoàn toàn tích đường chéo phụ <code>1.00 × 0.50 = 0.50</code>!</p>
        `,
        finalAnswerHtml: 'Nồng độ mol của phẩm màu <code>X</code> trong dung dịch hỗn hợp là <code>c<sub>X</sub> = 0.20 mM</code> (và nồng độ chất <code>Y</code> là <code>0.15 mM</code>).',
        answerCalcHtml: '<code>Hệ Vierordt (l = 1.00 cm): 4.00 c<sub>X</sub> + 1.00 c<sub>Y</sub> = 0.950 (1) và 0.50 c<sub>X</sub> + 3.00 c<sub>Y</sub> = 0.550 (2) ⟹ 3×(1) − (2): 11.50 c<sub>X</sub> = 2.300 ⟹ c<sub>X</sub> = 0.20 mM</code>.',
        answerVerifyHtml: 'Kiểm chứng hai bước sóng với <code>c<sub>X</sub> = 0.20 mM, c<sub>Y</sub> = 0.15 mM</code>: <code>A(420) = 4.00(0.20) + 1.00(0.15) = 0.800 + 0.150 = 0.950</code> và <code>A(560) = 0.50(0.20) + 3.00(0.15) = 0.100 + 0.450 = 0.550</code> (trùng khớp 100%).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của Quang phổ Hai Cấu Tử trong đề thi EOES</div><ul><li><b>Bẫy 1 (Bỏ qua sự chồng lấn phổ của cấu tử Y tại bước sóng 420 nm):</b> Thấy <code>420 nm</code> là đỉnh hấp thụ của <code>X</code> liền ngộ nhận một mình <code>X</code> gây ra toàn bộ <code>A(420) = 0.950</code> và chia thẳng <code>0.950 ÷ 4.00</code> dẫn tới đáp số sai <code>0.2375 mM</code> (sai số dương tới <code>+18.8%</code> vì quên trừ phần <code>0.150</code> do đuôi phổ của <code>Y</code> đóng góp!).</li><li><b>Bẫy 2 (Áp dụng nhầm tính cộng tính cho Độ truyền qua T thay vì Độ hấp thụ A):</b> Nếu đề cho dữ kiện dưới dạng <code>T₁(%), T₂(%)</code>, tuyệt đối <b>KHÔNG</b> được viết <code>T<sub>tổng</sub> = T<sub>X</sub> + T<sub>Y</sub></code>! Phải đổi từng giá trị sang <code>A = −log₁₀(T)</code> trước rồi mới được cộng <code>A<sub>tổng</sub> = A<sub>X</sub> + A<sub>Y</sub></code> (vì trong thang truyền qua: <code>T<sub>tổng</sub> = T<sub>X</sub> × T<sub>Y</sub></code>!).</li><li><b>Bẫy 3 (Trả lời nhầm nghiệm c<sub>Y</sub> hoặc tổng c<sub>X</sub> + c<sub>Y</sub>):</b> Giải hệ đúng cả hai nghiệm nhưng nhìn nhầm dòng kết luận điền <code>0.15</code> (của <code>Y</code>) hoặc <code>0.35</code> (tổng hai chất) thay vì <code>c<sub>X</sub> = 0.20 mM</code>!</li></ul>'
      }
    }
  ];

  /* ========================================================================
     BÁCH KHOA CÔNG THỨC & ĐỊNH LUẬT HÓA HỌC CẤP ĐỘ 2 (201, 202, 208, 203, 204, 205, 206, 207)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_2 = {
    201: {
      name: 'Quy Tắc Cấu Hình Electron Phân Lớp (Klechkowski – Hund) & Định Luật Tuần Hoàn',
      formulaHtml: `
        <div class="math-block">1s 2s 2p 3s 3p 4s 3d 4p ··· &nbsp;&nbsp;;&nbsp;&nbsp; a(R₂O<sub>a</sub>) + b(RH<sub>b</sub>) = 8 &nbsp;&nbsp;;&nbsp;&nbsp; [Ar]3d⁵4s¹ (Cr), [Ar]3d¹⁰4s¹ (Cu)</div>
      `,
      symbolsHtml: `
        <code>n</code> (<code>1, 2, 3, 4...</code>): số thứ tự lớp electron = số thứ tự chu kỳ; phân lớp <code>s, p, d, f</code> chứa tối đa lần lượt <code>2, 6, 10, 14</code> electron; <code>a</code>: hóa trị cao nhất với oxi của phi kim nhóm <code>IV–VIIA</code>; <code>b = 8 − a</code>: hóa trị trong hợp chất khí với hiđro.
      `,
      operationHtml: `
        Các electron điền vào vỏ nguyên tử theo nguyên lý vững bền (mức năng lượng từ thấp đến cao <code>n + l</code>), nguyên lý loại trừ Pauli và quy tắc Hund. Khi đạt cấu hình bán bão hòa (<code>d⁵</code>) hoặc bão hòa (<code>d¹⁰</code>), năng lượng trao đổi lượng tử tạo độ bền vượt trội dẫn tới bước nhảy electron từ <code>4s²</code> vào <code>3d</code> ở Crom (<code>Z = 24</code>) và Đồng (<code>Z = 29</code>). Khi tạo ion, nguyên tử luôn nhường electron ở <b>lớp ngoài cùng</b> (<code>ns</code> trước <code>(n−1)d</code>) để đạt cấu hình bền.
      `,
      applicationsHtml: `
        Thiết kế chất bán dẫn pha tạp nhóm <code>IIIA – VA</code> (<code>GaAs, Si–P/B</code>), dự đoán từ tính và màu sắc của vật liệu kim loại chuyển tiếp, giải thích tính trơ của khí hiếm và hoạt tính khử mạnh của kim loại kiềm trong pin công nghệ cao.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Với phi kim nhóm <code>IVA..VIIA</code>: tổng hóa trị trong oxit cao nhất và trong hợp chất khí với hiđro luôn bằng <code>8</code>.',
        2: '<b>Bài 2:</b> Hai nguyên tố kế tiếp cùng chu kỳ có <code>Z<sub>B</sub> − Z<sub>A</sub> = 1</code>; khi đếm electron phân lớp <code>p</code> phải cộng đủ mọi lớp bên trong.',
        3: '<b>Bài 3:</b> Liên hệ số electron của ion <code>M<sup>q</sup></code> với số hiệu nguyên tử gốc: <code>Z = e<sub>ion</sub> + q</code> (chú ý dấu đại số của <code>q</code>!).',
        4: '<b>Bài 4:</b> Ở chu kỳ 4 có đúng 3 nguyên tố mang cấu hình phân lớp ngoài cùng <code>4s¹</code> (chưa có <code>4p</code>) là <code>K (19), Cr (24), Cu (29)</code>.'
      }
    },

    202: {
      name: 'Phản Ứng Nhiệt Nhôm & Quy Luật Khử Oxit Kim Loại Đứng Sau Nhôm Bằng CO / H₂',
      formulaHtml: `
        <div class="math-block">2y Al + 3 Fe<sub>x</sub>O<sub>y</sub> ${H.rxn('t°')} y Al₂O₃ + 3x Fe &nbsp;&nbsp;;&nbsp;&nbsp; n(CO<sub>pư</sub>) + n(H₂<sub>pư</sub>) = n(O<sub>bị tách</sub>) = ${H.frac('m<sub>oxit</sub> − m<sub>rắn sau</sub>', '16')}</div>
      `,
      symbolsHtml: `
        <code>n(O<sub>bị tách</sub>)</code>: số mol nguyên tử oxi chuyển từ oxit kim loại (sau <code>Al</code>) sang chất khử <code>CO / H₂</code>; <code>H%</code>: hiệu suất phản ứng tính theo chất tham gia có tỉ số <code>(n<sub>đầu</sub> ÷ hệ số cân bằng)</code> nhỏ hơn.
      `,
      operationHtml: `
        Theo nhiệt động học ái lực với oxi (giản đồ Ellingham), nhôm có ái lực cực lớn với oxi (<code>ΔH° ≈ −1676 kJ/mol Al₂O₃</code>) nên cướp được oxi của các oxit sắt, đồng, crom ở nhiệt độ cao kèm tỏa nhiệt dữ dội làm sắt nóng chảy. Trong khi đó <code>CO</code> và <code>H₂</code> chỉ khử được các oxit của kim loại đứng <b>sau nhôm</b> trong dãy hoạt động (từ <code>ZnO, Fe<sub>x</sub>O<sub>y</sub>, CuO...</code> trở đi) và bất lực trước <code>K₂O, Na₂O, BaO, CaO, MgO, Al₂O₃</code>.
      `,
      applicationsHtml: `
        Hàn đường ray xe lửa cao tốc ngay tại công trường bằng hỗn hợp nhiệt nhôm (<code>Al + Fe₂O₃</code> nóng chảy trên <code>2500 °C</code>), luyện gang thép trong lò cao bằng khí <code>CO</code> và công nghệ luyện thép xanh không phát thải cacbon bằng khí <code>H₂</code> (DRI — Direct Reduced Iron).
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Khử hỗn hợp oxit bằng <code>CO</code> dư: <code>MgO</code> không bị khử nhưng <code>Δm<sub>rắn giảm</sub> ÷ 16</code> vẫn luôn bằng đúng <code>n(CO₂)</code> sinh ra.',
        2: '<b>Bài 2:</b> Sau nhiệt nhôm hoàn toàn, nếu tác dụng với dung dịch <code>NaOH</code> sinh khí <code>H₂</code> thì chắc chắn còn <code>Al</code> dư và oxit sắt đã hết 100%.',
        3: '<b>Bài 3:</b> Nhiệt nhôm không hoàn toàn: luôn so sánh <code>n(Al) ÷ 8</code> với <code>n(Fe₃O₄) ÷ 3</code> trước khi chọn mẫu số tính hiệu suất <code>H%</code>.',
        4: '<b>Bài 4:</b> Hỗn hợp khí <code>CO</code> và <code>H₂</code> đều trao đổi <code>2e</code> (lấy <code>1</code> nguyên tử O trên <code>1</code> phân tử khí) nên tổng số mol hai khí bằng <code>∑n(O<sub>oxit</sub>)</code>.'
      }
    },

    208: {
      name: 'Phân Tích Nhiệt Trọng Lượng Đa Nấc (TGA), Liên Kết Cầu Hiđro Hidrat & Nhiệt Phân Tự Oxi Hóa – Khử',
      formulaHtml: `
        <div class="math-block">Δm<sub>k</sub> = m<sub>k−1</sub> − m<sub>k</sub> = m<sub>khí,k</sub> &nbsp;;&nbsp; CaC₂O₄·xH₂O ${H.rxn('−xH₂O')} CaC₂O₄ ${H.rxn('−CO')} CaCO₃ ${H.rxn('−CO₂')} CaO</div>
      `,
      symbolsHtml: `
        <code>m₀, m₁, m₂...</code> (<code>g</code>): khối lượng chất rắn nằm tại các thềm nhiệt độ ổn định trên đường cong <code>TGA</code>; <code>Δm<sub>k</sub></code> (<code>g</code>): khối lượng pha khí/hơi thoát khỏi chén cân ở nấc thứ <code>k</code>; quy tắc Fajans về độ bền nhiệt muối cacbonat nhóm <code>IIA</code>: <code>T<sub>phân hủy</sub>(MgCO₃) &lt; T<sub>phân hủy</sub>(CaCO₃) &lt; T<sub>phân hủy</sub>(BaCO₃)</code>.
      `,
      operationHtml: `
        Cân phân tích nhiệt trọng lượng (<code>TGA</code>) ghi nhận liên tục khối lượng pha rắn theo chương trình nâng nhiệt độ. Mỗi thềm nằm ngang biểu thị một hợp chất rắn trung gian bền nhiệt động trong khoảng nhiệt độ đó: các phân tử nước nội cầu phối trí tách trước phân tử nước khóa cầu hiđro với anion (như trong <code>[Cu(H₂O)₄]SO₄·H₂O</code>); muối cacbonat của cation bán kính nhỏ <code>Mg²⁺</code> bị phân cực mạnh nên phân hủy sớm hơn <code>CaCO₃</code> trên <code>300 °C</code>; còn các muối amoni chứa anion oxi hóa mạnh (<code>NO₃⁻, Cr₂O₇²⁻</code>) tự phân hủy oxi hóa – khử nội phân tử tỏa nhiệt mạnh.
      `,
      applicationsHtml: `
        Hiệu chuẩn chuẩn quốc tế cho thiết bị phân tích nhiệt bằng tinh thể <i>whewellite</i> <code>CaC₂O₄·H₂O</code>, định lượng nhanh tỉ lệ khoáng Dolomit/Canxit trong công nghiệp xi măng – vật liệu chịu lửa, kiểm soát dạng đa hình hidrat dược chất và chế tạo xúc tác xốp diện tích bề mặt lớn <code>Cr₂O₃</code>.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Ba bậc hụt <code>TGA</code> của <code>CaC₂O₄·xH₂O</code> luôn theo trật tự <code>−xH₂O (18x) → −CO (28) → −CO₂ (44)</code> để lại <code>CaO (56)</code> với tỉ lệ mol Ca bảo toàn <code>1 : 1</code>.',
        2: '<b>Bài 2:</b> Ở <code>115 °C</code> phèn xanh <code>[Cu(H₂O)₄]SO₄·H₂O</code> mất <code>4 H₂O</code> phối trí còn <code>CuSO₄·H₂O</code>; đặt thẳng <code>M<sub>thềm</sub> = 160 + 18y</code> tránh nhầm <code>y</code> với <code>5 − y</code>.',
        3: '<b>Bài 3:</b> Nhiệt phân <code>(NH₄)₂Cr₂O₇ (M = 252)</code> tạo <code>Cr₂O₃ (M = 152) + N₂↑ + 4H₂O↑</code>: độ hụt pha hơi luôn tròn <code>100.0 g</code> trên mỗi mol muối.',
        4: '<b>Bài 4:</b> Trên giản đồ <code>TGA</code> khoáng <code>MgCO₃ + CaCO₃</code>: thềm <code>550 °C</code> là hỗn hợp rắn <code>(MgO + CaCO₃)</code> chứ không phải riêng <code>CaCO₃</code>!'
      }
    },

    203: {
      name: 'Đồ Thị Hấp Thụ CO₂ Vào Dung Dịch Kiềm & Động Học Nhỏ Từ Từ Axit – Cacbonat',
      formulaHtml: `
        <div class="math-block">1 &lt; ${H.frac('n<sub>OH⁻</sub>', 'n<sub>CO₂</sub>')} &lt; 2 ⟹ n<sub>CO₃²⁻</sub> = n<sub>OH⁻</sub> − n<sub>CO₂</sub> &nbsp;;&nbsp; (H⁺ → CO₃²⁻): n<sub>CO₂</sub> = n<sub>H⁺</sub> − n<sub>CO₃²⁻</sub></div>
      `,
      symbolsHtml: `
        <code>T = n(OH⁻) ÷ n(CO₂)</code>: tỉ số lập vùng sản phẩm muối cacbonat (<code>T ≥ 2</code>: chỉ <code>CO₃²⁻</code>; <code>1 &lt; T &lt; 2</code>: cả <code>CO₃²⁻</code> và <code>HCO₃⁻</code>; <code>T ≤ 1</code>: chỉ <code>HCO₃⁻</code>); <code>n(↓) = min(n(Ca²⁺/Ba²⁺), n(CO₃²⁻))</code>.
      `,
      operationHtml: `
        Hệ axit hai nấc <code>H₂CO₃ / HCO₃⁻ / CO₃²⁻</code> có hằng số phân ly hai nấc cách xa nhau gần 4 bậc độ lớn (<code>pK<sub>a1</sub> ≈ 6.35</code>, <code>pK<sub>a2</sub> ≈ 10.33</code>), nên phản ứng axit – bazơ tuân thủ trật tự nhiệt động nghiêm ngặt: khi nhỏ từ từ <code>H⁺</code> vào <code>CO₃²⁻</code>, toàn bộ <code>CO₃²⁻</code> phải chuyển hết thành <code>HCO₃⁻</code> rồi mới thoát khí <code>CO₂</code>; nhưng khi nhỏ ngược muối vào vùng dư <code>H⁺</code>, cả <code>CO₃²⁻</code> lẫn <code>HCO₃⁻</code> đều bị proton hóa hết lên <code>CO₂</code> ngay tức khắc theo tỉ lệ nồng độ ban đầu!
      `,
      applicationsHtml: `
        Chuẩn độ hai chỉ thị Winkler (phenolphtalein &amp; metyl da cam) xác định đồng thời hàm lượng <code>CO₃²⁻</code> và <code>HCO₃⁻</code> trong nước ngầm, hấp thụ thu hồi khí nhà kính <code>CO₂</code> bằng tháp rửa kiềm và giải thích sự hình thành – xâm thực thạch nhũ hang động đá vôi (<code>CaCO₃ ⇌ Ca(HCO₃)₂</code>).
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Đồ thị sục <code>CO₂</code> vào một kiềm <code>Ca(OH)₂</code> là tam giác vuông cân: nhánh trái <code>n(CO₂) = n(↓)</code>, nhánh phải <code>n(CO₂) = n(OH⁻) − n(↓)</code>.',
        2: '<b>Bài 2:</b> Đồ thị sục <code>CO₂</code> vào hỗn hợp <code>Ba(OH)₂ + NaOH</code> là hình thang cân: luôn kiểm tra <code>n(↓) = min(n(Ba²⁺), n(OH⁻) − n(CO₂))</code>.',
        3: '<b>Bài 3:</b> Nhỏ rất từ từ <code>H⁺</code> vào hỗn hợp <code>CO₃²⁻ + HCO₃⁻</code> (khi <code>H⁺</code> thiếu và vượt đoạn trễ): <code>n(CO₂) = n(H⁺) − n(CO₃²⁻)</code>.',
        4: '<b>Bài 4:</b> Nhỏ rất từ từ hỗn hợp <code>(a CO₃²⁻ + b HCO₃⁻)</code> vào <code>H⁺</code> thiếu: hai muối phản ứng đồng thời theo tỉ lệ <code>a : b</code> với <code>(2a + b)k = n(H⁺)</code>.'
      }
    },

    204: {
      name: 'Đồ Thị Kết Tủa Hiđroxit Lưỡng Tính Al(OH)₃ & Định Luật Bảo Toàn Điện Tích',
      formulaHtml: `
        <div class="math-block">(OH⁻ → Al³⁺): n<sub>OH⁻</sub> ∈ {3n<sub>↓</sub> ; 4n<sub>Al³⁺</sub> − n<sub>↓</sub>} &nbsp;;&nbsp; (H⁺ → AlO₂⁻): n<sub>H⁺</sub> ∈ {n<sub>↓</sub> ; 4n<sub>AlO₂⁻</sub> − 3n<sub>↓</sub>} &nbsp;;&nbsp; ∑q₊n₊ = ∑|q₋|n₋</div>
      `,
      symbolsHtml: `
        <code>n<sub>↓</sub> = n(Al(OH)₃)</code> (<code>M = 78 g/mol</code>); nếu dung dịch có sẵn axit tự do <code>n(H⁺)</code> hoặc kiềm tự do <code>n(OH⁻)</code> thì cộng thêm đoạn trễ tương ứng vào vế phải; <code>∑q₊n₊ = ∑|q₋|n₋</code>: tổng mol điện tích dương bằng tổng mol điện tích âm trong mọi dung dịch.
      `,
      operationHtml: `
        Kết tủa <code>Al(OH)₃</code> (tương tự <code>Zn(OH)₂</code>, <code>Cr(OH)₃</code>) vừa tan trong axit mạnh tạo cation <code>Al³⁺</code> vừa tan trong kiềm mạnh tạo anion aluminat <code>[Al(OH)₄]⁻</code> (thường viết gọn là <code>AlO₂⁻ + 2H₂O</code>). Vì số phối trí proton giữa hai đầu mút <code>Al³⁺</code> và <code>AlO₂⁻</code> lệch nhau <code>3 : 1</code> quanh <code>Al(OH)₃</code>, đồ thị kết tủa luôn là một <b>tam giác lệch</b> (sườn <code>3 : 1</code> khi nhỏ kiềm vào muối nhôm, và đảo thành sườn <code>1 : 3</code> khi nhỏ axit vào muối aluminat).
      `,
      applicationsHtml: `
        Quy trình công nghiệp Bayer tinh chế quặng bôxit (hòa tan chọn lọc <code>Al₂O₃</code> trong <code>NaOH</code> đặc nóng để loại bỏ tạp chất <code>Fe₂O₃</code> không lưỡng tính, sau đó kết tủa lại <code>Al(OH)₃</code> sạch để điện phân sản xuất nhôm) và keo tụ làm trong nước sinh hoạt bằng phèn nhôm.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Nhỏ <code>OH⁻</code> vào <code>Al³⁺</code>: nhánh trái (kiềm thiếu) <code>n(OH⁻) = 3n(↓)</code>; nhánh phải (hòa tan bớt tủa) <code>n(OH⁻) = 4n(Al³⁺) − n(↓)</code>.',
        2: '<b>Bài 2:</b> Nhỏ <code>OH⁻</code> vào hỗn hợp <code>H⁺ + Al³⁺</code>: cộng thêm <code>n(H⁺)</code> vào lượng <code>OH⁻</code>, hoặc dùng Bảo toàn Điện tích dung dịch lọc <code>(Na⁺, Cl⁻, AlO₂⁻)</code>.',
        3: '<b>Bài 3:</b> Nhỏ <code>H⁺</code> vào hỗn hợp <code>OH⁻ + AlO₂⁻</code>: nhánh phải có hệ số <b>3</b> trước kết tủa: <code>n(H⁺)<sub>max</sub> = n(OH⁻) + 4n(AlO₂⁻) − 3n(↓)</code>!',
        4: '<b>Bài 4:</b> Phản ứng kép <code>Ba(OH)₂ + Al₂(SO₄)₃</code>: tách thành 2 kênh ion độc lập — <code>BaSO₄↓</code> bền vĩnh viễn và <code>Al(OH)₃↓</code> tan một phần khi <code>3 &lt; OH⁻/Al³⁺ &lt; 4</code>.'
      }
    },

    205: {
      name: 'Phản Ứng Xà Phòng Hóa Este – Chất Béo & Đặc Trưng Thủy Phân Este Của Phenol',
      formulaHtml: `
        <div class="math-block">RCOOR' + NaOH ${H.rxn('t°')} RCOONa + R'OH &nbsp;;&nbsp; (RCOO)₃C₃H₅ + 3NaOH ${H.rxn('t°')} 3RCOONa + C₃H₅(OH)₃</div>
      `,
      symbolsHtml: `
        <code>RCOOR'</code>: este đơn chức của ancol (tỉ lệ <code>1 : 1</code> với <code>NaOH</code>, không sinh <code>H₂O</code>); <code>(RCOO)₃C₃H₅</code>: triglixerit chất béo (tỉ lệ <code>1 : 3</code> với <code>NaOH</code>, sinh glixerol <code>M = 92</code>); <code>RCOOC₆H₄R'</code>: este đơn chức của phenol (tỉ lệ <b><code>1 : 2</code></b> với <code>NaOH</code>, tạo 2 muối + <code>1 H₂O</code>).
      `,
      operationHtml: `
        Khác với thủy phân trong môi trường axit (thuận nghịch <code>⇌</code>), thủy phân este trong môi trường kiềm (xà phòng hóa) là phản ứng <b>một chiều hoàn toàn</b> vì axit cacboxylic sinh ra lập tức bị trung hòa thành anion cacboxylat bền <code>RCOO⁻</code> không còn khả năng este hóa ngược. Riêng khi nhóm <code>−O−</code> của este gắn trực tiếp vào cacbon vòng thơm (este của phenol), sản phẩm phenol sinh ra tiếp tục trung hòa phân tử kiềm thứ hai kèm tách <code>1</code> phân tử nước.
      `,
      applicationsHtml: `
        Công nghiệp nấu xà phòng và sản xuất nhiên liệu sinh học Biodiesel (chuyển vị este dầu thực vật), tổng hợp hương liệu thực phẩm (isoamyl axetat mùi chuối chín, etyl butirat mùi dứa) và tổng hợp thuốc giảm đau kháng viêm Aspirin (axit axetylsalixylic — một este của phenol!).
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Khi đề cho khối lượng "chất rắn khan" sau xà phòng hóa với kiềm dư, dùng Bảo toàn Khối lượng sẽ gộp gọn cả muối lẫn <code>NaOH</code> dư trên 1 dòng.',
        2: '<b>Bài 2:</b> Với triglixerit tinh khiết: <code>n(NaOH) = 3 × n(glixerol)</code> và độ chênh khối lượng <code>m<sub>muối</sub> − m<sub>chất béo</sub> = 28 × n(glixerol)</code>.',
        3: '<b>Bài 3:</b> Đếm đồng phân <code>C<sub>n</sub>H<sub>2n</sub>O₂</code> đơn chức mạch hở tác dụng <code>NaOH</code> phải tính đủ cả hai họ: Axit cacboxylic và Este.',
        4: '<b>Bài 4:</b> Este đơn chức tác dụng <code>NaOH</code> theo tỉ lệ <code>1 : 2</code> là este của phenol; khi bảo toàn khối lượng tìm chất rắn khan bắt buộc trừ <code>m(H₂O)</code> sinh ra!'
      }
    },

    206: {
      name: 'Giải Thuật Ma Trận Nhận Biết Không Thuốc Thử Ngoài & Định Lượng Tinh Thể Hidrat',
      formulaHtml: `
        <div class="math-block">M<sub>A</sub>·nH₂O ${H.rxn('t°')} M<sub>A</sub> + nH₂O↑ &nbsp;&nbsp;;&nbsp;&nbsp; n = ${H.frac('m<sub>hidrat</sub> − m<sub>khan</sub>', '18 × (m<sub>khan</sub> ÷ M<sub>A</sub>)')}</div>
      `,
      symbolsHtml: `
        Chữ ký ma trận bậc 1 của dung dịch <code>i</code>: bộ đếm <code>(số kết tủa ↓, số khí ↑, màu sắc / mùi đặc trưng)</code> trên hàng thứ <code>i</code> của bảng phản ứng chéo <code>N × N</code>; <code>n</code>: số phân tử nước kết tinh nguyên dương gắn với <code>1</code> đơn vị công thức muối khan <code>M<sub>A</sub></code>.
      `,
      operationHtml: `
        Phép nhận biết không thuốc thử ngoài khai thác thông tin nội tại của hệ kín gồm <code>N</code> lọ hóa chất qua <code>N(N − 1) ÷ 2</code> phép thử đôi một. Nếu hai chất có cùng véc-tơ hiện tượng ở bước 1 (đồng bậc đối xứng), ta thu lấy một chất đã định danh hoặc một kết tủa vừa tạo thành làm thuốc thử bậc 2 để tách nốt cặp trùng nhau. Trong phân tích muối ngậm nước, liên kết phối trí ion – lưỡng cực giữ số nguyên phân tử <code>H₂O</code> cố định trong mạng tinh thể và giải phóng định lượng khi sấy trên ngưỡng nhiệt tách nước.
      `,
      applicationsHtml: `
        Thiết kế quy trình kiểm định nhanh hóa chất tại hiện trường (field forensic kits), bảo quản chất chuẩn sơ cấp trong hóa phân tích (như borax <code>Na₂B₄O₇·10H₂O</code>, muối Mohr, phèn chua <code>KAl(SO₄)₂·12H₂O</code>) và vật liệu lưu trữ nhiệt năng ẩn bằng muối ngậm nước chuyển pha.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Kẻ bảng vuông <code>N × N</code> (bỏ đường chéo chính), đếm tổ hợp <code>(↑, ↓)</code> trên từng hàng ngang để ánh xạ 1–1 vào từng ống nghiệm.',
        2: '<b>Bài 2:</b> Khi nung tách nước muối hidrat bền nhiệt: số mol muối khan bằng đúng số mol tinh thể hidrat ban đầu, còn độ hụt khối lượng là khối lượng nước.',
        3: '<b>Bài 3:</b> Để phân biệt cặp đối xứng <code>H₂SO₄</code> và <code>Na₂CO₃</code> sau khi đã biết <code>Ba(OH)₂</code>, thử tính tan kèm sủi khí của kết tủa <code>BaCO₃</code> vs <code>BaSO₄</code>.',
        4: '<b>Bài 4:</b> Với muối kép như phèn chua <code>KAl(SO₄)₂·xH₂O</code>, xác định số mol tinh thể qua phản ứng đặc trưng của <code>Al³⁺</code> (hoặc <code>SO₄²⁻</code>) rồi trừ phân tử khối muối khan.'
      }
    },

    207: {
      name: 'Định Luật Quang Phổ Hấp Thụ Phân Tử Beer–Lambert & Giải Chập Phổ Đa Cấu Tử Vierordt',
      formulaHtml: `
        <div class="math-block">A = log₁₀${H.frac('I₀', 'I')} = −log₁₀(T) = ε · l · c &nbsp;&nbsp;;&nbsp;&nbsp; T₂ = (T₁)<sup>l₂ / l₁</sup> &nbsp;&nbsp;;&nbsp;&nbsp; A<sub>tổng</sub>(λ) = ∑ ε<sub>i</sub>(λ) · l · c<sub>i</sub></div>
      `,
      symbolsHtml: `
        <code>A</code>: độ hấp thụ quang (không thứ nguyên, tuyến tính tốt nhất khi <code>0.1 ≤ A ≤ 1.0</code>); <code>T = I ÷ I₀</code>: độ truyền qua thập phân (<code>%T = 100 × T</code>); <code>ε</code> (<code>L·mol⁻¹·cm⁻¹</code>): hệ số hấp thụ mol phân tử tại bước sóng đơn sắc <code>λ</code>; <code>l</code> (<code>cm</code>): bề dày quang học cuvette; <code>c</code> (<code>mol/L</code>): nồng độ mol cấu tử màu.
      `,
      operationHtml: `
        Khi chùm photon đơn sắc truyền qua các lớp dung dịch vi phân <code>dx</code>, tốc độ suy giảm cường độ tỉ lệ thuận với cường độ tức thời và nồng độ chất hấp thụ (<code>dI = −κ·c·I·dx</code>), tích phân tạo hàm mũ <code>I = I₀ · 10<sup>−ε·l·c</sup></code>. Việc chuyển sang thang logarit âm <code>A = −log₁₀(I ÷ I₀)</code> biến quy luật suy giảm mũ thành đường chuẩn bậc nhất đi qua gốc tọa độ và cho phép cộng đại số trực tiếp đóng góp của nhiều cấu tử không tương tác hóa học (phương pháp Vierordt).
      `,
      applicationsHtml: `
        Định lượng vết kim loại chuyển tiếp trong luyện kim thép và quan trắc nước sạch (<code>MnO₄⁻</code>, phức <code>[Fe(phen)₃]²⁺</code>), máy đo bão hòa oxy máu kẹp ngón tay (<i>Pulse Oximeter</i> đo tỉ số hai bước sóng đỏ <code>660 nm</code> và hồng ngoại <code>940 nm</code> để phân biệt <code>Hb</code> với <code>HbO₂</code>) và kiểm nghiệm phẩm màu thực phẩm.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Khi đo mẫu chuẩn và mẫu thử cùng chất, cùng bước sóng <code>λ</code> và cùng cuvette <code>l</code>: lập ngay tỉ số <code>cₓ = c₀ × (Aₓ ÷ A₀)</code>.',
        2: '<b>Bài 2:</b> Chỉ có <code>A</code> mới tỉ lệ bậc nhất với <code>l</code>; khi bề dày tăng gấp <code>k = l₂ ÷ l₁</code> lần thì độ truyền qua thập phân suy giảm lũy thừa <code>T₂ = (T₁)<sup>k</sup></code>.',
        3: '<b>Bài 3:</b> Qua chuỗi pha loãng từ bình gốc <code>V₁</code> (hút <code>V<sub>hút</sub></code> pha thành <code>V₂</code>): tổng mol toàn mẫu là <code>n = c₂ × (V₂ ÷ V<sub>hút</sub>) × V₁</code>.',
        4: '<b>Bài 4:</b> Với hỗn hợp hai cấu tử độc lập <code>X, Y</code>: đo <code>A(λ₁), A(λ₂)</code> tại hai đỉnh cực đại riêng để lập hệ phương trình tuyến tính <code>2 × 2</code> giải tách <code>c<sub>X</sub>, c<sub>Y</sub></code>.'
      }
    }
  };

  /* ========================================================================
     SƯ PHẠM SÂU 6 TRỤC & MỞ RỘNG NGHIÊN CỨU CẤP ĐỘ 2 (201, 202, 208, 203, 204, 205, 206, 207)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_2 = {
    201: {
      theoryConditionsHtml: 'Quy tắc tổng hóa trị bằng <code>8</code> giữa oxit cao nhất và hợp chất khí với hiđro chỉ áp dụng cho các phi kim nhóm <code>IVA, VA, VIA, VIIA</code> có khả năng đạt số oxi hóa dương cực đại bằng số thứ tự nhóm (<b>ngoại lệ sống còn:</b> Flo <code>Z = 9</code> có độ âm điện lớn nhất bảng tuần hoàn nên không có oxit dương <code>F₂O₇</code>, và Oxi <code>Z = 8</code> không có oxit <code>OO₃</code>!).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Nhờ hiểu rõ cấu hình bán bão hòa và bão hòa phân lớp <code>d</code> của kim loại chuyển tiếp chu kỳ 4 (<code>Ti, V, Cr, Mn, Fe, Co, Ni, Cu</code>), các nhà hóa học vật liệu ngày nay thiết kế chính xác các tâm xúc tác đơn nguyên tử (Single-Atom Catalysts) thay thế bạch kim đắt đỏ trong pin nhiên liệu hydro!',
      problems: {
        1: {
          howToThinkHtml: 'Nhìn thấy cặp dữ kiện kép "công thức oxit cao nhất + tỉ lệ khối lượng trong hợp chất khí với hiđro" là kích hoạt ngay định luật bù bát tử <code>a + b = 8</code> của Mendeleev để xác định số nguyên tử <code>H</code> trong phân tử hiđrua trước khi lập tỉ lệ khối lượng tìm <code>M(R)</code> và viết cấu hình electron ra <code>Z</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa quy tắc bát tử Mendeleev:</b> Vì phi kim <code>R</code> tạo được oxit cao nhất <code>RO₃</code> (loại trừ Oxi ở chu kỳ 2 không có phân lớp <code>2d</code> để đạt hóa trị VI), <code>R</code> thuộc nhóm <code>VIA</code> từ chu kỳ 3 trở đi với hóa trị cao nhất <code>a = 6</code>, suy ra hóa trị với hiđro <code>b = 8 − 6 = 2</code> (công thức <code>H₂R</code>); định luật thành phần không đổi <code>M(R) ÷ (2 × 1) = 16 ÷ 1</code> chốt <code>M(R) = 32 g/mol</code> (Lưu huỳnh <code>1s²2s²2p⁶3s²3p⁴</code>, <code>Z = 16</code>). <b>Kiểm tra biên:</b> Phần trăm <code>%m(H) = 2 ÷ 34 × 100% ≈ 5.882%</code> khớp tuyệt đối đề bài và chú ý trả lời <code>Z = 16</code> chứ không phải <code>M = 32</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Trong hợp chất hiđroxit ứng với mức oxi hóa cao nhất của nguyên tố <code>R</code> vừa tìm được ở Bài 1 (tức phân tử axit sunfuric tinh khiết <code>H₂SO₄</code>), nguyên tố <code>R</code> chiếm bao nhiêu phần trăm về khối lượng, và nếu thay <code>RO₃</code> bằng một phi kim tạo <code>R₂O₅</code> có <code>%m(H) = 8.824%</code> trong hợp chất khí với hiđro thì <code>Z</code> bằng bao nhiêu?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phần trăm khối lượng lưu huỳnh trong H₂SO₄:</b> Với <code>R = S (M = 32 g/mol)</code> và <code>M(H₂SO₄) = 2 + 32 + 64 = 98 g/mol</code>, ta có <code>%m(S) = (32 ÷ 98) × 100% ≈ 32.65%</code>.</li><li><b>Biện luận phi kim tạo R′₂O₅:</b> Oxit <code>R′₂O₅</code> thuộc nhóm VA (<code>a = 5</code>) nên hợp chất khí với hiđro là <code>R′H₃ (b = 3)</code>; từ <code>3 ÷ (M<sub>R′</sub> + 3) = 0.08824 ⇒ M<sub>R′</sub> = 31 g/mol</code> (Photpho <code>P</code>).</li></ul><div class="math-block">%m(S/H₂SO₄) = <span class="m-frac"><span class="num">32</span><span class="den">98</span></span> × 100% ≈ <b>32.65%</b> &nbsp;;&nbsp; R′ = P (1s²2s²2p⁶3s²3p³) ⟹ <b>Z = 15</b></div><p><b>Kiểm chứng hóa học:</b> Trong phân tử photphin <code>PH₃ (M = 34 g/mol)</code>, phần trăm hiđro là <code>(3 ÷ 34) × 100% = 8.8235% ≈ 8.824%</code> khớp tuyệt đối đề bài.</p>'
        },
        2: {
          howToThinkHtml: 'Phân biệt thật sắc nét hai mô hình vị trí trên bảng tuần hoàn: "đứng kế tiếp nhau trong cùng một chu kỳ" cho hiệu số <code>Z<sub>B</sub> − Z<sub>A</sub> = 1</code> (cần kiểm tra không cắt ngang cột khí hiếm!), khác hẳn với "thuộc cùng nhóm A ở hai chu kỳ liên tiếp" (<code>ΔZ = 8</code> hoặc <code>18</code>); và khi đếm electron họ <code>p</code> phải cộng đủ từ lớp trong ra lớp ngoài!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa nguyên lý vững bền Klechkowski:</b> Giải hệ <code>Z<sub>A</sub> + Z<sub>B</sub> = 25</code> và <code>Z<sub>B</sub> − Z<sub>A</sub> = 1</code> được <code>Z<sub>A</sub> = 12 (Mg)</code>, <code>Z<sub>B</sub> = 13 (Al)</code>; kiểm tra điều kiện biên cả hai đều có 3 lớp electron (cùng thuộc chu kỳ 3, ở chu kỳ 3 chưa có họ <code>3d</code> xen giữa nhóm <code>IIA</code> và <code>IIIA</code> nên đứng sát cạnh nhau); điền cấu hình cơ bản của <code>B</code> là <code>1s² 2s² 2p⁶ 3s² 3p¹</code> cho tổng electron họ <code>p</code> bằng <code>e(2p) + e(3p) = 6 + 1 = 7</code>. <b>Kiểm tra biên bảo toàn hạt:</b> Tổng electron họ <code>s</code> (<code>6e</code>) cộng họ <code>p</code> (<code>7e</code>) bằng đúng <code>Z<sub>B</sub> = 13</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Hai nguyên tố <code>X</code> và <code>Y</code> thuộc <b>cùng một nhóm A</b> và ở hai chu kỳ liên tiếp nhau trong bảng tuần hoàn có tổng số đơn vị điện tích hạt nhân <code>Z<sub>X</sub> + Z<sub>Y</sub> = 24</code>. Hãy biện luận cả hai trường hợp chênh lệch chu kỳ (<code>ΔZ = 8</code> và <code>ΔZ = 18</code>) để tìm cặp nguyên tố duy nhất thỏa mãn!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Trường hợp 1 (ΔZ = 8):</b> Giải hệ <code>Z<sub>X</sub> + Z<sub>Y</sub> = 24</code> và <code>Z<sub>Y</sub> − Z<sub>X</sub> = 8</code> được <code>Z<sub>X</sub> = 8 (Oxi: 1s²2s²2p⁴)</code> và <code>Z<sub>Y</sub> = 16 (Lưu huỳnh: [Ne]3s²3p⁴)</code> — cả hai đều thuộc nhóm VIA ở chu kỳ 2 và 3 (<b>nhận</b>).</li><li><b>Trường hợp 2 (ΔZ = 18):</b> Giải ra <code>Z<sub>X</sub> = 3 (Li, chu kỳ 2, nhóm IA)</code> và <code>Z<sub>Y</sub> = 21 (Sc: [Ar]3d¹4s², chu kỳ 4, nhóm IIIB)</code> — không cùng nhóm A và không liên tiếp chu kỳ (<b>loại</b>).</li></ul><div class="math-block">Cặp nguyên tố duy nhất thỏa mãn: <b>O (Z = 8)</b> và <b>S (Z = 16)</b> &nbsp;(cùng nhóm VIA, chu kỳ 2 &amp; 3)</div><p><b>Kiểm chứng hóa học:</b> Bẫy <code>ΔZ = 18</code> chỉ áp dụng cho hai nguyên tố cùng nhóm A từ chu kỳ 3–4 (nhóm IIIA–VIIIA) hoặc 4–5 (nhóm IA–IIA), nên luôn phải viết cấu hình electron kiểm chứng ngược!</p>'
        },
        3: {
          howToThinkHtml: 'Để không bao giờ bị ngược dấu cộng – trừ khi khôi phục số hiệu nguyên tử <code>Z</code> từ cấu hình của ion, hãy luôn đặt bút viết tường minh bán phản ứng: cation dương <code>X²⁺</code> đã mất bớt <code>2e</code> nên nguyên tử gốc phải có nhiều hơn <code>2e</code> (<code>18 + 2 = 20</code>), còn anion âm <code>Y⁻</code> đã nhận thêm <code>1e</code> nên nguyên tử gốc có ít hơn <code>1e</code> (<code>18 − 1 = 17</code>).',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn hạt qua quá trình ion hóa:</b> Vỏ khí hiếm Argon <code>1s²2s²2p⁶3s²3p⁶</code> chứa tổng cộng <code>18</code> electron; áp dụng bảo toàn điện tích hạt <code>Z = e<sub>ion</sub> + q</code> (với điện tích có dấu <code>q<sub>X</sub> = +2, q<sub>Y</sub> = −1</code>) xác định <code>Z<sub>X</sub> = 18 + 2 = 20</code> (Canxi, <code>M = 40 g/mol</code>) và <code>Z<sub>Y</sub> = 18 − 1 = 17</code> (Clo, <code>M = 35.5 g/mol</code>), ghép thành hợp chất ion trung hòa điện <code>CaCl₂</code> có <code>M = 40 + 2 × 35.5 = 111 g/mol</code>. <b>Kiểm tra biên chu kỳ:</b> Trong một cặp hợp chất ion đẳng electron khí hiếm điển hình, kim loại kiềm/kiềm thổ luôn nằm ở đầu chu kỳ kế tiếp (<code>Ca</code> chu kỳ 4) còn phi kim nằm ở cuối chu kỳ trước (<code>Cl</code> chu kỳ 3).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Xét dãy 4 hạt vi mô đẳng electron <code>S²⁻, Cl⁻, K⁺, Ca²⁺</code> (cả 4 ion đều có cùng cấu hình vỏ <code>18</code> electron của Argon <code>1s²2s²2p⁶3s²3p⁶</code> nhưng có điện tích hạt nhân lần lượt là <code>+16, +17, +19, +20</code>). Hãy sắp xếp bán kính của 4 ion này theo chiều tăng dần và giải thích quy luật lực hút tĩnh điện hạt nhân!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Quy luật lực hút hạt nhân trên dãy đẳng electron:</b> Cả 4 ion <code>S²⁻, Cl⁻, K⁺, Ca²⁺</code> đều có cùng vỏ <code>18</code> electron (<code>3</code> lớp, hằng số chắn <code>σ</code> như nhau), nên điện tích hạt nhân <code>+Z</code> càng lớn thì lực hút tĩnh điện kéo mây electron vào tâm càng mạnh, làm bán kính ion càng co nhỏ.</li><li><b>Sắp xếp theo chiều Z giảm dần (20 → 19 → 17 → 16):</b></li></ul><div class="math-block">Chiều bán kính tăng dần: &nbsp; <b>r(Ca²⁺) &lt; r(K⁺) &lt; r(Cl⁻) &lt; r(S²⁻)</b></div><p><b>Kiểm chứng hóa học:</b> Số đo nhiễu xạ tinh thể Shannon thực nghiệm xác nhận hoàn toàn quy luật trên: <code>r(Ca²⁺) = 100 pm &lt; r(K⁺) = 138 pm &lt; r(Cl⁻) = 181 pm &lt; r(S²⁻) = 184 pm</code>.</p>'
        },
        4: {
          howToThinkHtml: 'Bất cứ khi nào đề bài Chuyên Hóa hỏi "tất cả các nguyên tố ở chu kỳ 4 có phân lớp ngoài cùng là <code>4s¹</code> (chưa có electron trên <code>4p</code>)", đó chính là tiếng chuông báo động nhắc bạn kiểm tra đủ cả 3 trạng thái của phân lớp <code>3d</code> bên trong: trống hoàn toàn <code>3d⁰</code>, bán bão hòa <code>3d⁵</code> và bão hòa <code>3d¹⁰</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa hiệu ứng bền lượng tử bán bão hòa – bão hòa 3d:</b> Với nguyên tử chu kỳ 4 ở trạng thái cơ bản chưa điền <code>4p</code>, cấu hình chung có dạng <code>[Ar] 3d<sup>k</sup> 4s¹</code>; ngoài trường hợp điền chuẩn <code>k = 0</code> (Kali, <code>Z = 19</code>), năng lượng trao đổi spin cực đại của phân lớp bán bão hòa và bão hòa kéo 1 electron từ <code>4s²</code> nhảy vào <code>3d</code> tại đúng hai vị trí <code>k = 5</code> (Crom, <code>Z = 24: [Ar]3d⁵4s¹</code>) và <code>k = 10</code> (Đồng, <code>Z = 29: [Ar]3d¹⁰4s¹</code>), cho tổng <code>∑Z = 19 + 24 + 29 = 72</code>. <b>Kiểm tra biên chu kỳ 4:</b> Mọi giá trị tìm được đều thuộc <code>[19 ; 36]</code> và đã loại trừ <code>Ga (Z = 31: [Ar]3d¹⁰4s²4p¹)</code> vì lớp ngoài cùng của <code>Ga</code> có <code>3e</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Một câu hỏi bẫy nâng cao rất dễ nhầm với Bài 4: Có tất cả bao nhiêu nguyên tố thuộc chu kỳ 4 (<code>19 ≤ Z ≤ 36</code>) mà nguyên tử ở trạng thái cơ bản có <b>đúng 1 electron độc thân</b>? (Hãy viết ô lượng tử theo quy tắc Hund kiểm tra thật kỹ <code>K, Sc, Cu, Ga, Br</code> và giải thích vì sao <code>Cr (Z = 24)</code> bị loại vì có tới <code>6</code> electron độc thân!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Rà soát ô lượng tử theo quy tắc Hund khắp chu kỳ 4 (19 ≤ Z ≤ 36):</b> Các cấu hình có đúng <code>1</code> electron chưa ghép đôi gồm: <code>K (Z=19: [Ar]4s¹)</code>, <code>Sc (Z=21: [Ar]3d¹4s²)</code>, <code>Cu (Z=29: [Ar]3d¹⁰4s¹)</code>, <code>Ga (Z=31: [Ar]3d¹⁰4s²4p¹)</code> và <code>Br (Z=35: [Ar]3d¹⁰4s²4p⁵)</code>.</li><li><b>Loại trừ bẫy Crom (Z = 24):</b> <code>Cr</code> có cấu hình bán bão hòa kép <code>[Ar]3d⁵4s¹</code> chứa tới <code>5 + 1 = 6</code> electron độc thân!</li></ul><div class="math-block">Tổng cộng có <b>5 nguyên tố</b> chu kỳ 4 có 1 electron độc thân: <b>K (19), Sc (21), Cu (29), Ga (31), Br (35)</b></div><p><b>Kiểm chứng hóa học:</b> Phân biệt rõ "có phân lớp <code>4s¹</code>" (<code>K, Cr, Cu</code> — 3 chất) với "có 1 electron độc thân" (<code>K, Sc, Cu, Ga, Br</code> — 5 chất) giúp tránh mất điểm oan ở đề thi Chuyên Hóa.</p>'
        }
      }
    },

    202: {
      theoryConditionsHtml: 'Phản ứng nhiệt nhôm chỉ xảy ra trong hỗn hợp rắn khô được khơi mào nhiệt độ cao (thường bằng dải magie cháy) trong điều kiện cách ly không khí (nếu có <code>O₂</code> không khí thì <code>Al</code> bị cháy một phần bởi <code>O₂</code>). Khi giải bài toán khử oxit bằng <code>CO / H₂</code>, chỉ các oxit của kim loại đứng sau <code>Al</code> mới mất oxi!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Tại Thụy Điển, dự án thép xanh HYBRIT đầu tiên trên thế giới đã thay thế hoàn toàn than cốc (<code>CO</code>) bằng khí hiđro điện phân từ năng lượng tái tạo (<code>Fe₂O₃ + 3H₂ ⟶ 2Fe + 3H₂O</code>), biến khí thải nhà máy thép từ hàng triệu tấn <code>CO₂</code> thành hơi nước tinh khiết!',
      problems: {
        1: {
          howToThinkHtml: 'Khi luồng khí <code>CO</code> dư đi qua hỗn hợp nhiều oxit (có lẫn cả <code>MgO</code> trơ không bị khử) mà đề chỉ cho độ sụt khối lượng ống sứ và hỏi lượng kết tủa ở bình <code>Ca(OH)₂</code> dư: đừng tốn một giây nào lập hệ số mol từng oxit, hãy khóa chặt dòng di chuyển <code>1 : 1 : 1</code> của nguyên tử Oxi bị gắp ra!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn nguyên tố Oxi – Cacbon:</b> Ở nhiệt độ cao, <code>CO</code> chỉ khử được oxit kim loại sau nhôm (<code>CuO, Fe₂O₃</code>) còn <code>MgO</code> giữ nguyên trong bã rắn <code>Y (19.2 g)</code>, nhưng bất kể oxit nào bị khử thì độ giảm khối lượng pha rắn cũng chính là khối lượng nguyên tử Oxi chuyển sang <code>CO</code> tạo <code>CO₂</code>: <code>n(CO₂) = n(O<sub>bị tách</sub>) = (24.0 − 19.2) ÷ 16 = 0.30 mol</code>; vì <code>Ca(OH)₂</code> lấy dư nên 100% <code>CO₂</code> kết tủa thành <code>0.30 × 100 = 30.0 g CaCO₃↓</code>. <b>Kiểm tra biên:</b> Khối lượng oxi tách ra <code>4.8 g &lt; 24.0 g</code> và nhớ chia cho nguyên tử khối <code>M(O) = 16</code> chứ không phải <code>M(O₂) = 32</code>!',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Vẫn dẫn luồng khí <code>CO</code> dư đi qua ống sứ đựng <code>24.0 g</code> hỗn hợp <code>X</code> thu được <code>19.2 g</code> rắn <code>Y</code> như ở Bài 1, nhưng nếu đo tỉ khối của toàn bộ hỗn hợp khí thoát ra khỏi ống sứ (gồm <code>CO₂</code> và <code>CO</code> dư) đối với <code>H₂</code> thu được giá trị <code>d = 18.0</code>, hãy tính tổng số mol khí <code>CO</code> ban đầu đã bơm vào ống sứ!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Số mol CO₂ sinh ra:</b> Từ Bài 1, lượng oxi bị tách khỏi oxit là <code>(24.0 − 19.2) ÷ 16 = 0.30 mol = n(CO₂)</code>.</li><li><b>Tỉ lệ mol hỗn hợp khí ra (CO₂ và CO dư):</b> Khối lượng mol trung bình <code>M̄ = 18.0 × 2 = 36.0 g/mol</code> nằm đúng chính giữa <code>M(CO) = 28</code> và <code>M(CO₂) = 44</code>, nên sơ đồ đường chéo cho <code>n(CO dư) : n(CO₂) = (44 − 36) : (36 − 28) = 1 : 1 ⇒ n(CO dư) = 0.30 mol</code>.</li></ul><div class="math-block">n(CO)<sub>ban đầu</sub> = n(CO)<sub>pư</sub> + n(CO)<sub>dư</sub> = 0.30 + 0.30 = <b>0.60 mol</b></div><p><b>Kiểm chứng hóa học:</b> Bảo toàn nguyên tố Cacbon xác nhận <code>0.60 mol CO</code> vào ống chuyển thành <code>0.30 mol CO₂ + 0.30 mol CO dư</code> có <code>M̄ = (0.30×44 + 0.30×28) ÷ 0.60 = 36.0 g/mol</code>.</p>'
        },
        2: {
          howToThinkHtml: 'Trong bài toán nhiệt nhôm chia đôi sản phẩm rắn <code>Y</code> thử với kiềm và axit, hiện tượng "Phần 1 + dung dịch <code>NaOH</code> dư thoát khí <code>H₂↑</code>" đóng vai trò mỏ neo định tính quyết định: nó chứng minh trong <code>Y</code> còn <code>Al</code> dư, và vì nhiệt nhôm xảy ra <b>hoàn toàn</b> nên <code>Fe₂O₃</code> bắt buộc đã phản ứng hết 100%!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bất biến electron của Al dư ở hai phần:</b> Nhiệt nhôm hoàn toàn trong bình kín có <code>Al</code> dư nên mỗi nửa hỗn hợp <code>Y (17.4 g)</code> chỉ chứa <code>Al<sub>dư</sub>, Fe, Al₂O₃</code> (không còn <code>Fe₂O₃</code> gây ăn mòn <code>Fe</code> khi hòa tan axit!); vì cùng lượng <code>Al<sub>dư</sub></code> ở mỗi phần đều nhường <code>3e</code> sinh đúng <code>0.075 mol H₂</code> trong cả <code>NaOH</code> dư lẫn <code>HCl</code> dư, phần khí dôi ra ở Phần 2 là của riêng sắt tạo <code>FeCl₂</code>: <code>n(Fe<sub>1 phần</sub>) = 0.225 − 0.075 = 0.150 mol</code>, nhân đôi cả hai phần cho <code>n(Fe<sub>tổng</sub>) = 0.300 mol ⟹ n(Fe₂O₃) = 0.150 mol (24.0 g)</code>. <b>Kiểm tra biên khối lượng:</b> Cộng <code>m(Al<sub>đầu</sub>) = 10.8 g</code> với <code>24.0 g Fe₂O₃</code> khớp khít <code>34.8 g</code>!',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Từ kết quả giải phẫu toàn bộ thành phần hỗn hợp rắn <code>Y (34.8 g)</code> sau phản ứng nhiệt nhôm hoàn toàn ở Bài 2, hãy tính phần trăm khối lượng của <code>Al₂O₃</code> trong <code>Y</code> và thể tích dung dịch <code>HCl 2.0 M</code> tối thiểu cần dùng để hòa tan vừa hết Phần 2 (<code>17.4 g Y</code>)!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thành phần định lượng của Y (34.8 g):</b> Từ <code>0.150 mol Fe₂O₃</code> phản ứng hết theo <code>2Al + Fe₂O₃</code> <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> <code>Al₂O₃ + 2Fe</code> sinh ra <code>0.150 mol Al₂O₃ (15.30 g)</code>, <code>0.300 mol Fe (16.80 g)</code> và còn <code>2 × 0.050 = 0.100 mol Al dư (2.70 g)</code>.</li><li><b>Lượng HCl hòa tan Phần 2 (17.4 g, bằng ½ Y):</b> Bảo toàn điện tích muối cuối (<code>0.100 mol AlCl₃ + 0.150 mol FeCl₂</code>) cho <code>n(HCl) = 3(0.100) + 2(0.150) = 0.900 mol</code>.</li></ul><div class="math-block">%m(Al₂O₃/Y) = <span class="m-frac"><span class="num">15.30</span><span class="den">34.80</span></span> × 100% ≈ <b>43.97%</b> &nbsp;;&nbsp; V<sub>dd HCl 2.0M</sub> = <span class="m-frac"><span class="num">0.900</span><span class="den">2.0</span></span> = 0.450 L = <b>450 mL</b></div><p><b>Kiểm chứng hóa học:</b> Kiểm tra kênh tiêu thụ <code>H⁺</code> ở Phần 2: <code>2n(O<sub>Al₂O₃</sub>) + 2n(H₂) = 2(3 × 0.075) + 2(0.225) = 0.450 + 0.450 = 0.900 mol HCl</code> (khớp 100%).</p>'
        },
        3: {
          howToThinkHtml: 'Hễ gặp bài toán tính hiệu suất phản ứng nhiệt nhôm <code>H%</code> mà đề bài cho biết đầy đủ số mol ban đầu của cả hai chất tham gia (<code>0.30 mol Al</code> và <code>0.12 mol Fe₃O₄</code>), thao tác bắt buộc số 1 là lập bất đẳng thức so sánh <code>n(Al) ÷ 8</code> với <code>n(Fe₃O₄) ÷ 3</code> để khóa đúng chất giới hạn làm mẫu số!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa chuẩn tính hiệu suất IUPAC:</b> Trên phương trình cân bằng electron <code>8Al + 3Fe₃O₄ ⟶ 4Al₂O₃ + 9Fe</code>, so sánh thương số tiến độ cực đại <code>0.30 ÷ 8 = 0.0375 &lt; 0.12 ÷ 3 = 0.0400</code> khẳng định <code>Al</code> là chất thiếu (mẫu số tính <code>H%</code>); dùng thuốc thử chọn lọc <code>NaOH</code> đặc dư chỉ hòa tan sinh khí với <code>Al<sub>dư</sub></code> (<code>2Al ⟶ 3H₂↑</code>) tìm được <code>n(Al<sub>dư</sub>) = (2/3) × 0.27 = 0.18 mol</code>, suy ra <code>n(Al<sub>pư</sub>) = 0.30 − 0.18 = 0.12 mol</code> và <code>H = (0.12 ÷ 0.30) × 100% = 40.0%</code>. <b>Kiểm tra biên không âm:</b> Lượng <code>Fe₃O₄</code> dư còn lại là <code>0.120 − 0.045 = 0.075 mol &gt; 0</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu đem hòa tan hoàn toàn toàn bộ hỗn hợp rắn <code>Y</code> thu được ở Bài 3 (gồm <code>0.180 mol Al</code> dư, <code>0.075 mol Fe₃O₄</code> dư, <code>0.060 mol Al₂O₃</code> và <code>0.135 mol Fe</code>) vào dung dịch <code>H₂SO₄</code> loãng dư trong điều kiện không có không khí thì thu được tối đa bao nhiêu mol khí <code>H₂↑</code>? (Coi chừng ion <code>Fe³⁺</code> từ <code>Fe₃O₄</code> dư sẽ oxi hóa kim loại trước khi sinh <code>H₂</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bẫy khử Fe³⁺ để thu tối đa H₂:</b> Lượng khí <code>H₂↑</code> đạt cực đại khi toàn bộ sắt chuyển hết về mức thấp hơn là muối <code>FeSO₄ (Fe²⁺)</code> nhờ kim loại <code>Al, Fe</code> khử sạch <code>Fe³⁺</code> của <code>Fe₃O₄</code> dư.</li><li><b>Bảo toàn electron toàn trình từ hỗn hợp đầu (0.30 mol Al + 0.12 mol Fe₃O₄):</b> Quy về nguyên tử <code>{0.30 Al, 0.36 Fe, 0.48 O}</code> lên <code>{Al³⁺, Fe²⁺, O⁻², H₂⁰}</code> có <code>3(0.30) + 2(0.36) = 2(0.48) + 2n(H₂)</code>.</li></ul><div class="math-block">n(H₂)<sub>max</sub> = <span class="m-frac"><span class="num">0.90 + 0.72 − 0.96</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">0.66</span><span class="den">2</span></span> = <b>0.33 mol</b></div><p><b>Kiểm chứng hóa học:</b> Tính trực tiếp trên <code>Y</code>: <code>0.180 mol Al + 0.135 mol Fe</code> nhường <code>0.810 mol e</code>, trừ đi <code>0.150 mol Fe³⁺</code> (trong <code>0.075 mol Fe₃O₄</code> dư) nhận <code>0.150 mol e</code> về <code>Fe²⁺</code> còn <code>0.660 mol e ⇒ 0.33 mol H₂</code>.</p>'
        },
        4: {
          howToThinkHtml: 'Đừng bao giờ viết tách 4 phương trình phân tử rời rạc khi khử hỗn hợp nhiều oxit bằng hỗn hợp khí tổng hợp <code>G (CO + H₂)</code>: hãy gom cả hai khí thành một tác nhân khử tương đương vì mỗi phân tử <code>CO</code> hay <code>H₂</code> đều trao đổi đúng <code>2e</code> để gắp đi đúng <code>1</code> nguyên tử Oxi của oxit!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tương đương khử &amp; tỉ khối khí:</b> Cả <code>Fe₂O₃ (0.10 mol)</code> và <code>CuO (0.20 mol)</code> đều là oxit kim loại sau nhôm bị khử sạch về kim loại tự do bởi lượng vừa đủ khí <code>G</code>, nên bảo toàn nguyên tố Oxi khóa chặt tổng mol khí <code>n(CO) + n(H₂) = ∑n(O<sub>oxit</sub>) = 3(0.10) + 1(0.20) = 0.50 mol</code>; kết hợp <code>M̄<sub>G</sub> = 6.2 × 2 = 12.4 g/mol</code> giải tỉ lệ đòn bẩy giữa <code>CO (28)</code> và <code>H₂ (2)</code> được <code>n(CO) : n(H₂) = 2 : 3</code>, chốt <code>n(H₂O) = n(H₂) = 0.30 mol</code> và <code>m(H₂O) = 5.40 g</code>. <b>Kiểm tra biên tỉ khối:</b> Vì <code>M̄<sub>G</sub> = 12.4 &lt; 15</code> nên khí nhẹ <code>H₂</code> phải nhiều mol hơn <code>CO</code> (<code>0.30 &gt; 0.20</code>).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Từ các số liệu của Bài 4, hãy tính tổng khối lượng hỗn hợp kim loại <code>(Fe + Cu)</code> thu được trong ống sứ sau phản ứng bằng hai phương pháp độc lập (cộng trực tiếp từng kim loại và dùng Bảo toàn Khối lượng toàn hệ rắn – khí), đồng thời tính tỉ khối của hỗn hợp khí – hơi sau phản ứng <code>(CO₂ + H₂O)</code> đối với <code>H₂</code>!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Khối lượng kim loại bằng 2 cách độc lập:</b> Cách 1 (cộng trực tiếp): <code>0.20 mol Fe + 0.20 mol Cu = 0.20(56) + 0.20(64) = 24.0 g</code>; Cách 2 (BTKL): <code>m<sub>oxit</sub> + m<sub>G</sub> − m<sub>CO₂+H₂O</sub> = (16.0 + 16.0) + 0.50(12.4) − (0.20×44 + 5.40) = 32.0 + 6.20 − 14.20 = 24.0 g</code>.</li><li><b>Tỉ khối hỗn hợp (0.20 mol CO₂ + 0.30 mol H₂O) so với H₂:</b> Tổng khối lượng khí–hơi là <code>14.20 g</code> với tổng số mol bảo toàn <code>0.50 mol</code>.</li></ul><div class="math-block">m<sub>KL</sub> = <b>24.0 g</b> &nbsp;;&nbsp; M̄<sub>sau</sub> = <span class="m-frac"><span class="num">14.20</span><span class="den">0.50</span></span> = 28.4 g/mol ⟹ d<sub>sau/H₂</sub> = <span class="m-frac"><span class="num">28.4</span><span class="den">2</span></span> = <b>14.2</b></div><p><b>Kiểm chứng hóa học:</b> Mỗi phân tử khí trong <code>G (M̄ = 12.4)</code> lấy thêm đúng <code>1</code> nguyên tử <code>O (16)</code> nên <code>M̄<sub>sau</sub> = 12.4 + 16.0 = 28.4 g/mol</code>!</p>'
        }
      }
    },

    208: {
      theoryConditionsHtml: 'Khi giải toán phân tích nhiệt trọng lượng (<code>TGA</code>), luôn phải kiểm tra hai điều kiện thực nghiệm tối quan trọng: (1) <b>môi trường khí quyển trong lò</b> (khí trơ <code>N₂/Ar</code> ngăn oxi hóa, trong khi không khí giàu <code>O₂</code> có thể oxi hóa muối sắt(II) lên <code>Fe₂O₃</code> làm khối lượng tăng hoặc đốt cháy khí <code>CO</code>), và (2) <b>trạng thái pha ở nhiệt độ thềm</b> (ở mọi thềm <code>T &gt; 100 °C</code> trong hệ dòng khí quét hở, nước sinh ra đều bay thoát hoàn toàn dưới dạng hơi!).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Kỹ thuật ghép nối trực tuyến cân nhiệt trọng lượng với phổ kế khối lượng hoặc hồng ngoại biến đổi Fourier (<b>TGA–MS / TGA–FTIR</b>) hiện là công cụ tiêu chuẩn trong nghiên cứu vật liệu khung cơ kim (<code>MOFs</code>) và kiểm nghiệm dược phẩm châu Âu: ngay khi đĩa cân sụt <code>1.80 mg</code>, đầu dò phổ hồng ngoại gắn ở ống thoát khí lập tức chụp phổ phân tử khí vừa bay ra để định danh chính xác đó là <code>H₂O</code>, <code>NH₃</code>, <code>CO</code> hay dung môi kết tinh!',
      problems: {
        1: {
          howToThinkHtml: 'Thuộc nằm lòng bậc thang nhiệt phân 3 nấc chuẩn IUPAC của canxi oxalat hidrat trên máy TGA: Nấc 1 ở <code>~200 °C</code> tách hơi nước kết tinh <code>H₂O (18)</code>, Nấc 2 ở <code>~460 °C</code> bẻ gãy liên kết C–C nhả khí <code>CO (28)</code> tạo <code>CaCO₃</code>, và Nấc 3 ở <code>~800 °C</code> nung vôi nhả <code>CO₂ (44)</code> để lại <code>CaO (56)</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn Canxi xuyên 3 thềm TGA:</b> Nung trong khí quyển trơ ngăn sự oxi hóa phụ và giữ 100% nguyên tố Canxi nằm lại pha rắn từ đầu tới cuối với tỉ lệ <code>1 : 1</code>: <code>n(CaC₂O₄·xH₂O) = n(CaO) = 5.60 ÷ 56.0 = 0.100 mol</code>; kiểm tra độ hụt Nấc 1 là <code>Δm₁ = 14.60 − 12.80 = 1.80 g H₂O (0.100 mol)</code> xác nhận <code>x = 1</code>, và chia thẳng <code>M = 14.60 ÷ 0.100 = 146.0 g/mol</code>. <b>Kiểm tra biên tự nhất quán:</b> Hai độ hụt kế tiếp <code>Δm₂ = 2.80 g (0.100 mol CO)</code> và <code>Δm₃ = 4.40 g (0.100 mol CO₂)</code> cộng với <code>5.60 g CaO</code> và <code>1.80 g H₂O</code> khép kín đúng <code>14.60 g</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu thay canxi oxalat bằng tinh thể <b>magie oxalat đihidrat <code>MgC₂O₄·2H₂O</code></b> đun trên máy <code>TGA</code> trong khí trơ từ <code>25 °C</code> lên <code>850 °C</code>, vì sao giản đồ chỉ xuất hiện <b>2 nấc</b> giảm khối lượng thay vì 3 nấc như muối canxi? Hãy tính phần trăm khối lượng rắn còn lại sau từng nấc của <code>MgC₂O₄·2H₂O</code>!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Nguyên nhân chỉ có 2 nấc TGA:</b> Ion <code>Mg²⁺</code> có bán kính nhỏ, mật độ điện tích lớn (quy tắc Fajans) làm <code>MgCO₃</code> kém bền nhiệt hơn nhiều so với <code>CaCO₃</code>; ở <code>~400–500 °C</code> khi <code>MgC₂O₄</code> phân hủy thì <code>MgCO₃</code> không bền để tạo thềm riêng mà phân hủy thẳng một nấc thành <code>MgO + CO↑ + CO₂↑</code>.</li><li><b>Tính % khối lượng rắn còn lại từ MgC₂O₄·2H₂O (M = 148.0 g/mol):</b> Nấc 1 còn <code>MgC₂O₄ (M = 112.0)</code>; Nấc 2 còn <code>MgO (M = 40.0)</code>.</li></ul><div class="math-block">%m<sub>rắn,1</sub> = <span class="m-frac"><span class="num">112.0</span><span class="den">148.0</span></span> × 100% ≈ <b>75.68%</b> &nbsp;;&nbsp; %m<sub>rắn,2</sub> = <span class="m-frac"><span class="num">40.0</span><span class="den">148.0</span></span> × 100% ≈ <b>27.03%</b></div><p><b>Kiểm chứng hóa học:</b> Tổng phần trăm khí và hơi thoát ra ở hai nấc là <code>24.32% (2H₂O) + 48.65% (CO + CO₂) = 72.97%</code>, cộng <code>27.03% MgO</code> đúng bằng <code>100.00%</code>.</p>'
        },
        2: {
          howToThinkHtml: 'Khi tinh thể hidrat <code>CuSO₄·5H₂O</code> chỉ tách một phần nước ở thềm đẳng nhiệt trung gian <code>115 °C</code>, cách phòng thủ chắc chắn nhất để không bao giờ điền nhầm số nước đã bay đi (<code>4</code>) thay cho số nước còn giữ lại (<code>y = 1</code>) là tính thẳng khối lượng mol của chất rắn tại thềm <code>M<sub>thềm</sub> = 160.0 + 18.0y</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tách nước phân bậc theo năng lượng liên kết:</b> Tại thềm đẳng nhiệt <code>115 °C</code> (thấp hơn nhiều ngưỡng phân hủy gốc sunfat <code>&gt; 650 °C</code>), bảo toàn gốc <code>CuSO₄</code> giữ số mol pha rắn cố định bằng <code>n₀ = 25.00 ÷ 250.0 = 0.100 mol</code>; chất rắn <code>CuSO₄·yH₂O</code> tại thềm nặng <code>17.80 g</code> có khối lượng mol <code>M = 17.80 ÷ 0.100 = 178.0 g/mol</code>, đối chiếu <code>160.0 + 18.0y = 178.0</code> chốt ngay <code>y = 1</code> (đã tách đúng <code>5 − 1 = 4</code> phân tử nước phối trí nội cầu trong <code>[Cu(H₂O)₄]SO₄·H₂O</code>). <b>Kiểm tra biên:</b> Chỉ số nguyên <code>y = 1</code> nằm chuẩn trong khoảng <code>0 &lt; y &lt; 5</code> và <code>Δm = 7.20 g = 0.400 mol H₂O</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Nếu tiếp tục nâng nhiệt độ lò TGA nung <code>17.80 g</code> chất rắn <code>CuSO₄·H₂O</code> ở Bài 2 lên tới <code>850 °C</code> cho đến khi muối đồng(II) sunfat khan phân hủy hoàn toàn thành đồng(II) oxit màu đen <code>CuO</code> (thoát hết hỗn hợp khí lưu huỳnh oxit và oxi), khối lượng cặn rắn cuối cùng còn lại trên đĩa cân là bao nhiêu gam?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Chuỗi phân hủy nhiệt đến 850 °C:</b> Tinh thể <code>CuSO₄·H₂O</code> tách nốt phân tử nước cầu hiđro trên <code>220 °C</code> tạo <code>CuSO₄</code> khan, sau đó trên <code>650–850 °C</code> phân hủy hoàn toàn: <code>CuSO₄(r)</code> <span class="chem-arrow"><span class="cond">850 °C</span><span class="arr">⟶</span></span> <code>CuO(r) + SO₂↑ + ½O₂↑</code> (hoặc <code>SO₃↑</code>).</li><li><b>Bảo toàn nguyên tố Đồng:</b> Toàn bộ <code>n(Cu) = 0.100 mol</code> từ <code>25.00 g CuSO₄·5H₂O</code> (hay <code>17.80 g CuSO₄·H₂O</code>) chuyển định lượng vào cặn <code>CuO (M = 64.0 + 16.0 = 80.0 g/mol)</code>.</li></ul><div class="math-block">m(CuO) = 0.100 mol × 80.0 g/mol = <b>8.00 g</b></div><p><b>Kiểm chứng hóa học:</b> Cặn đen <code>CuO (8.00 g)</code> bằng đúng <code>32.0%</code> khối lượng mẫu <code>CuSO₄·5H₂O</code> đầu (cẩn thận ở <code>&gt; 1000 °C</code> thì <code>CuO</code> có thể mất tiếp oxy tạo <code>Cu₂O</code> đỏ gạch!).</p>'
        },
        3: {
          howToThinkHtml: 'Nhận diện cặp muối amoni tự oxi hóa – khử nội phân tử ở <code>260 °C</code>: hãy đếm tổng số electron mà các ion <code>NH₄⁺ (N⁻³)</code> nhường để ghép khít với anion oxi hóa <code>Cr₂O₇²⁻ (Cr⁺⁶)</code> ngay bên trong một đơn vị công thức, và nhớ rằng ở <code>260 °C &gt; 100 °C</code> toàn bộ <code>H₂O</code> đều thoát đi ở pha hơi!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn electron nội phân tử &amp; nguyên tố Cr:</b> Ở <code>260 °C</code> trong hệ hở, phản ứng <code>(NH₄)₂Cr₂O₇(r) ⟶ Cr₂O₃(r) + N₂↑ + 4H₂O↑</code> tự cân bằng nội bộ (<code>2N⁻³ ⟶ N₂⁰ + 6e</code> khớp <code>2Cr⁺⁶ + 6e ⟶ 2Cr⁺³</code>) trong đó cả <code>N₂</code> lẫn hơi nước quá nhiệt <code>4H₂O</code> đều thoát sạch khỏi đĩa cân (độ hụt tròn <code>28.0 + 72.0 = 100.0 g/mol</code>); từ <code>n(B) = 12.60 ÷ 252.0 = 0.0500 mol</code>, bảo toàn nguyên tố Crom cho <code>n(Cr₂O₃) = 0.0500 mol</code> nặng <code>0.0500 × 152.0 = 7.60 g</code>. <b>Kiểm tra biên:</b> Khối lượng rắn <code>7.60 g</code> cộng pha hơi thoát đi <code>0.0500 × 100.0 = 5.00 g</code> khép kín đúng <code>12.60 g</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Một hỗn hợp rắn khô gồm muối trắng <code>NH₄NO₃</code> (muối <code>A</code>) và muối da cam <code>(NH₄)₂Cr₂O₇</code> (muối <code>B</code>) có tổng khối lượng ban đầu <code>20.60 g</code>. Sau khi nhiệt phân hoàn toàn ở <code>260 °C</code> thu được đúng <code>7.60 g</code> cặn rắn <code>Cr₂O₃</code>. Hãy tính tổng số mol hỗn hợp khí và hơi nước (<code>N₂O, N₂, H₂O</code>) đã thoát ra từ cả hai muối!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tách khối lượng từng muối trong 20.60 g hỗn hợp đầu:</b> Toàn bộ <code>7.60 g Cr₂O₃ (0.0500 mol)</code> sinh ra từ <code>0.0500 mol (NH₄)₂Cr₂O₇ (12.60 g)</code>; suy ra khối lượng <code>NH₄NO₃</code> là <code>20.60 − 12.60 = 8.00 g ⇒ n(NH₄NO₃) = 8.00 ÷ 80.0 = 0.100 mol</code>.</li><li><b>Tổng mol khí và hơi nước ở 260 °C:</b> <code>NH₄NO₃</code> <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> <code>N₂O↑ + 2H₂O↑</code> (<code>3 mol</code> hơi/mol muối) và <code>(NH₄)₂Cr₂O₇</code> <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> <code>Cr₂O₃ + N₂↑ + 4H₂O↑</code> (<code>5 mol</code> hơi/mol muối).</li></ul><div class="math-block">∑n<sub>khí + hơi</sub> = 3 × 0.100 + 5 × 0.0500 = 0.300 + 0.250 = <b>0.550 mol</b></div><p><b>Kiểm chứng hóa học:</b> Khối lượng pha hơi gồm <code>0.100 mol N₂O (4.40 g) + 0.050 mol N₂ (1.40 g) + 0.400 mol H₂O (7.20 g) = 13.00 g = 20.60 − 7.60 g</code>.</p>'
        },
        4: {
          howToThinkHtml: 'Trước mọi giản đồ TGA hai thềm của hỗn hợp hai muối cacbonat phân hủy lệch nhiệt độ như khoáng Dolomit <code>(MgCO₃ + CaCO₃)</code>, quy tắc sống còn là liệt kê đầy đủ các pha rắn nằm lại ở thềm giữa <code>550 °C</code>: con số <code>14.00 g</code> chứa <b>cả <code>CaCO₃</code> chưa phân hủy lẫn oxit rắn <code>MgO</code> vừa sinh ra</b>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phân tách nhiệt động Fajans hai giai đoạn:</b> Do mật độ điện tích của <code>Mg²⁺</code> lớn hơn <code>Ca²⁺</code>, tại thềm <code>550 °C</code> chỉ riêng <code>MgCO₃</code> phân hủy hoàn toàn trong khi <code>CaCO₃</code> chưa bị phân hủy, nên độ hụt nấc 1 chỉ là khí <code>CO₂</code> từ <code>MgCO₃</code>: <code>n(MgCO₃) = n(MgO) = (18.40 − 14.00) ÷ 44.0 = 0.100 mol (8.40 g)</code>; suy ra mẫu gốc chứa <code>18.40 − 8.40 = 10.00 g CaCO₃ (0.100 mol = n(CaO))</code>, và tại <code>900 °C</code> tổng hai oxit rắn là <code>0.100 × 40.0 + 0.100 × 56.0 = 9.60 g</code>. <b>Kiểm tra biên thềm giữa:</b> Tại <code>550 °C</code>, tổng <code>m(MgO) + m(CaCO₃) = 4.00 + 10.00 = 14.00 g</code> khớp tuyệt đối số đọc trên cân!',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Một mẫu quặng Dolomit tự nhiên bị lẫn tạp chất cát thạch anh trơ <code>SiO₂</code> (không bị phân hủy ở <code>900 °C</code>) có khối lượng ban đầu <code>20.00 g</code>; khi chạy máy <code>TGA</code> thấy khối lượng rắn giảm còn <code>15.60 g</code> ở thềm <code>550 °C</code> và còn <code>11.20 g</code> ở thềm <code>900 °C</code>. Hãy tính phần trăm khối lượng của <code>MgCO₃, CaCO₃</code> và tạp chất <code>SiO₂</code> trong mẫu quặng!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Giải mã từng thềm giảm khối lượng TGA:</b> Nấc 1 (<code>550 °C</code>) chỉ <code>MgCO₃</code> phân hủy thoát <code>m₁(CO₂) = 20.00 − 15.60 = 4.40 g (0.100 mol) ⇒ m(MgCO₃) = 8.40 g</code>; Nấc 2 (<code>900 °C</code>) chỉ <code>CaCO₃</code> phân hủy thoát <code>m₂(CO₂) = 15.60 − 11.20 = 4.40 g (0.100 mol) ⇒ m(CaCO₃) = 10.00 g</code>.</li><li><b>Tách tạp chất trơ SiO₂:</b> <code>m(SiO₂) = 20.00 − (8.40 + 10.00) = 1.60 g</code>.</li></ul><div class="math-block"><b>%m(MgCO₃) = 42.0%</b> &nbsp;;&nbsp; <b>%m(CaCO₃) = 50.0%</b> &nbsp;;&nbsp; <b>%m(SiO₂) = 8.0%</b></div><p><b>Kiểm chứng hóa học:</b> Cặn rắn ở <code>900 °C</code> gồm <code>0.100 mol MgO (4.00 g) + 0.100 mol CaO (5.60 g) + 1.60 g SiO₂ = 11.20 g</code> trùng khít số đọc thềm cuối trên cân TGA.</p>'
        }
      }
    },

    203: {
      theoryConditionsHtml: 'Các công thức nhanh đồ thị <code>CO₂ – OH⁻</code> yêu cầu dung dịch kiềm chỉ chứa các bazơ mạnh tan hoàn toàn (<code>NaOH, KOH, Ca(OH)₂, Ba(OH)₂</code>). Trong bài toán nhỏ từ từ axit <code>H⁺</code> vào muối <code>CO₃²⁻ / HCO₃⁻</code>, giả thiết cốt lõi là <b>khuấy trộn lý tưởng</b> (nhỏ rất chậm từng giọt kèm khuấy mạnh để tránh quá bão hòa cục bộ axit tại điểm giọt rơi) và bỏ qua lượng nhỏ <code>CO₂</code> hòa tan vật lý trong nước.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Đại dương Trái Đất chính là một "bể đệm cacbonat khổng lồ" hoạt động theo đúng cân bằng <code>CO₂ + CO₃²⁻ + H₂O ⇌ 2HCO₃⁻</code>: khi nồng độ <code>CO₂</code> khí quyển tăng cao, nước biển hấp thụ <code>CO₂</code> làm sụt giảm nồng độ ion <code>CO₃²⁻</code> (axit hóa đại dương), khiến các rạn san hô và sinh vật có vỏ <code>CaCO₃</code> bị mỏng vỏ và hòa tan!',
      problems: {
        1: {
          howToThinkHtml: 'Khi sục <code>CO₂</code> vào một dung dịch kiềm duy nhất <code>Ca(OH)₂ (0.25 mol)</code>, hãy hình dung ngay tam giác vuông cân đối xứng có đỉnh cực đại tại <code>0.25 mol</code> và chân phải chạm không tại <code>n(OH⁻) = 0.50 mol</code>: mọi mức kết tủa <code>0 &lt; n(↓) &lt; 0.25</code> đều cắt hai sườn tại hai nghiệm có tổng đúng bằng <code>0.50 mol</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn Ca – C ở nhánh hòa tan kết tủa:</b> Đề bài chỉ định rõ điểm dừng thuộc nhánh hòa tan bớt kết tủa (vượt qua đỉnh cực đại <code>0.25 mol</code>) nên toàn bộ <code>OH⁻</code> tự do đã hết, hệ gồm <code>0.15 mol CaCO₃↓ (15.0 g)</code> và muối tan <code>Ca(HCO₃)₂</code>; bảo toàn Canxi cho <code>n(Ca(HCO₃)₂) = 0.25 − 0.15 = 0.10 mol</code> và bảo toàn Cacbon cho <code>n(CO₂) = 0.15 + 2(0.10) = 0.35 mol</code> (khớp công thức đối xứng <code>n(OH⁻) − n(↓) = 0.50 − 0.15</code>). <b>Kiểm tra biên vùng T:</b> Tỉ số <code>T = n(OH⁻) ÷ n(CO₂) = 0.50 ÷ 0.35 ≈ 1.43 ∈ (1 ; 2)</code> xác nhận đúng vùng tạo hai muối.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Sau khi lọc tách <code>15.0 g</code> kết tủa <code>CaCO₃</code> ở thời điểm đã sục <code>0.35 mol CO₂</code> của Bài 1, nếu lấy toàn bộ phần dung dịch nước lọc trong suốt đem <b>đun sôi kỹ đến hoàn toàn</b> (hoặc nhỏ thêm dung dịch <code>NaOH</code> dư vào nước lọc), hãy so sánh khối lượng kết tủa trắng thu thêm được ở hai cách xử lý đó!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thành phần nước lọc:</b> Bảo toàn Canxi cho biết nước lọc sau khi tách <code>0.15 mol CaCO₃</code> chứa đúng <code>0.25 − 0.15 = 0.10 mol Ca(HCO₃)₂</code> (gồm <code>0.10 mol Ca²⁺</code> và <code>0.20 mol HCO₃⁻</code>).</li><li><b>Đối chiếu hai cách xử lý:</b> Đun sôi kỹ theo <code>Ca(HCO₃)₂</code> <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> <code>CaCO₃↓ + CO₂↑ + H₂O</code> cho <code>0.10 mol ↓</code>; nhỏ <code>NaOH</code> dư chuyển hết <code>0.20 mol HCO₃⁻</code> thành <code>0.20 mol CO₃²⁻</code> nhưng bị giới hạn bởi <code>0.10 mol Ca²⁺</code> nên cũng chỉ tạo <code>min(0.10, 0.20) = 0.10 mol ↓</code>!</li></ul><div class="math-block">m<sub>↓(đun sôi)</sub> = m<sub>↓(+NaOH dư)</sub> = 0.10 × 100 = <b>10.0 g CaCO₃</b> &nbsp;(<b>bằng hệt nhau!</b>)</div><p><b>Kiểm chứng hóa học:</b> Muốn thu trọn <code>0.20 mol</code> kết tủa từ toàn bộ <code>HCO₃⁻</code> trong nước lọc thì phải dùng <code>Ca(OH)₂</code> hoặc <code>Ba(OH)₂</code> dư chứ <code>NaOH</code> không bổ sung thêm cation kết tủa!</p>'
        },
        2: {
          howToThinkHtml: 'Sự góp mặt của <code>NaOH</code> bên cạnh <code>Ba(OH)₂</code> kéo giãn đỉnh nhọn tam giác thành một <b>hình thang cân</b> có đoạn đỉnh phẳng: thay vì đoán mò điểm <code>0.42 mol CO₂</code> nằm ở đoạn phẳng hay sườn dốc, chỉ cần tính <code>n(CO₃²⁻) = n(OH⁻) − n(CO₂)</code> rồi lấy giá trị nhỏ hơn khi so với <code>n(Ba²⁺)</code> là bách phát bách trúng!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa quy tắc ghép kết tủa giới hạn min:</b> Tổng lượng hiđroxit từ hai kiềm mạnh là <code>n(OH⁻) = 2(0.15) + 0.20 = 0.50 mol</code>; tại <code>n(CO₂) = 0.42 mol</code> ta có tỉ số <code>T = 0.50 ÷ 0.42 ≈ 1.19 ∈ (1 ; 2)</code> nên lượng ion cacbonat sinh ra là <code>n(CO₃²⁻) = n(OH⁻) − n(CO₂) = 0.50 − 0.42 = 0.08 mol</code>; ghép kết tủa một chiều với <code>0.15 mol Ba²⁺</code> theo <code>n(BaCO₃↓) = min(0.15 ; 0.08) = 0.08 mol</code>, cho <code>m = 0.08 × 197 = 15.76 g</code>. <b>Kiểm tra biên hình thang:</b> Đỉnh phẳng kết thúc tại <code>0.50 − 0.15 = 0.35 mol CO₂</code>, nên mốc <code>0.42 ∈ (0.35 ; 0.50)</code> thực sự nằm trên sườn dốc phải và nước lọc thỏa mãn bảo toàn điện tích <code>2(0.07 Ba²⁺) + 0.20 Na⁺ = 0.34 HCO₃⁻</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Với cùng cốc dung dịch hỗn hợp chứa <code>0.15 mol Ba(OH)₂</code> và <code>0.20 mol NaOH</code> ở Bài 2, hãy xác định đoạn giá trị của <code>n(CO₂)</code> để khối lượng kết tủa luôn đạt cực đại không đổi (<code>29.55 g</code>), và tìm hai giá trị khác nhau của <code>n(CO₂)</code> để cùng thu được <code>19.70 g</code> kết tủa <code>BaCO₃</code>!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Đoạn đỉnh phẳng kết tủa cực đại (0.15 mol BaCO₃ = 29.55 g):</b> Với <code>n(Ba²⁺) = 0.15 mol</code> và <code>n(OH⁻) = 2(0.15) + 0.20 = 0.50 mol</code>, kết tủa chạm đỉnh khi <code>n(CO₂) = 0.15 mol</code> và bắt đầu tan khi <code>n(CO₃²⁻) = 0.50 − n(CO₂)</code> giảm xuống dưới <code>0.15</code> (tức <code>n(CO₂) = 0.35 mol</code>).</li><li><b>Hai nghiệm cho 19.70 g BaCO₃ (0.10 mol ↓ &lt; 0.15 mol):</b> Một nghiệm ở nhánh trái dư kiềm và một nghiệm ở nhánh phải hòa tan tủa.</li></ul><div class="math-block">Đỉnh cực đại: <b>0.15 ≤ n(CO₂) ≤ 0.35 mol</b> &nbsp;;&nbsp; Hai nghiệm 19.70 g ↓: <b>n₁ = 0.10 mol</b> hoặc <b>n₂ = 0.50 − 0.10 = 0.40 mol</b></div><p><b>Kiểm chứng hóa học:</b> Đồ thị hình thang cân đối xứng hoàn hảo quanh trục giữa <code>n(CO₂) = 0.25 mol</code>: <code>0.15 + 0.35 = 0.10 + 0.40 = 0.50 mol = n(OH⁻)</code>.</p>'
        },
        3: {
          howToThinkHtml: 'Thấy đúng cụm từ vàng "nhỏ rất từ từ từng giọt axit <code>HCl</code> vào hỗn hợp muối <code>Na₂CO₃ + NaHCO₃</code> và khuấy đều": hãy tách ngay quá trình thành 2 nấc nối tiếp nghiêm ngặt — Nấc 1 phải trả đủ "phí thông hành" <code>n(H⁺) = n(CO₃²⁻)</code> để biến hết <code>CO₃²⁻</code> thành <code>HCO₃⁻</code> (chưa có một bọt khí nào!), phần <code>H⁺</code> còn dư sang Nấc 2 mới đẩy khí <code>CO₂↑</code> theo tỉ lệ <code>1 : 1</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cơ chế proton hóa hai nấc cacbonat:</b> Do <code>pK<sub>a2</sub> (10.33)</code> lớn hơn <code>pK<sub>a1</sub> (6.35)</code> tới 4 bậc và khuấy đều lý tưởng không tạo dư axit cục bộ, <code>0.20 mol CO₃²⁻</code> ưu tiên nhận trước <code>0.20 mol H⁺</code> tạo thêm <code>0.20 mol HCO₃⁻</code> (nâng tổng <code>HCO₃⁻</code> lên <code>0.35 mol</code>); lượng axit còn lại sang Nấc 2 là <code>n(H⁺<sub>còn</sub>) = 0.35 − 0.20 = 0.15 mol &lt; 0.35 mol HCO₃⁻</code>, nên <code>H⁺<sub>còn</sub></code> là chất giới hạn quyết định <code>n(CO₂↑) = 0.15 mol</code>. <b>Kiểm tra biên bảo toàn C:</b> Dung dịch sau phản ứng còn giữ lại <code>0.35 − 0.15 = 0.20 mol NaHCO₃</code> (cộng <code>0.15 mol CO₂↑</code> khớp tổng cacbon ban đầu <code>0.20 + 0.15 = 0.35 mol</code>).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu giữ nguyên cốc muối <code>(0.20 mol Na₂CO₃ + 0.15 mol NaHCO₃)</code> ở Bài 3 nhưng thay <code>0.35 mol HCl</code> bằng việc nhỏ rất từ từ dung dịch chứa <code>0.30 mol H₂SO₄</code> (cung cấp tổng cộng <code>0.60 mol H⁺</code>!), hãy tính số mol khí <code>CO₂↑</code> thoát ra và cho biết chất tan nào có mặt trong dung dịch cuối cùng!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Kiểm toán proton H⁺ qua 2 nấc nối tiếp:</b> <code>0.30 mol H₂SO₄</code> cung cấp <code>0.60 mol H⁺</code> và <code>0.30 mol SO₄²⁻</code>. Nấc 1 tiêu tốn <code>0.20 mol H⁺</code> chuyển <code>0.20 mol CO₃²⁻</code> thành <code>HCO₃⁻</code> (tổng <code>HCO₃⁻ = 0.20 + 0.15 = 0.35 mol</code>).</li><li><b>Axit dư ở Nấc 2:</b> Lượng <code>H⁺</code> còn lại là <code>0.60 − 0.20 = 0.40 mol &gt; 0.35 mol HCO₃⁻</code>, nên toàn bộ <code>HCO₃⁻</code> bay hơi hết thành <code>0.35 mol CO₂↑</code> và còn dư <code>0.05 mol H⁺</code>.</li></ul><div class="math-block">n(CO₂↑) = <b>0.35 mol</b> &nbsp;;&nbsp; Dung dịch cuối chứa <b>Na₂SO₄ (0.25 mol) và NaHSO₄ (0.05 mol)</b></div><p><b>Kiểm chứng hóa học:</b> Bảo toàn điện tích dung dịch sau phản ứng: <code>n(Na⁺) = 2(0.20) + 0.15 = 0.55 mol</code> cộng <code>n(H⁺ dư) = 0.05 mol</code> cân bằng khít với <code>2n(SO₄²⁻) = 0.60 mol</code>.</p>'
        },
        4: {
          howToThinkHtml: 'Bài toán đối chiếu hai thứ tự đổ ngược nhau là viên ngọc quý của đề Chuyên Hóa Việt Nam: hãy khắc sâu hai bức tranh vật lí — TN1 "nhỏ từng giọt axit vào biển muối" là phản ứng <b>nối tiếp</b> có trừ đoạn trễ <code>a</code>, còn TN2 "nhỏ từng giọt hỗn hợp muối vào biển axit dư" là phản ứng <b>đồng thời ngay từ giọt đầu tiên</b> theo đúng tỉ lệ nồng độ gốc <code>a : 0.08</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa đối ngẫu nối tiếp (TN1) vs đồng thời tỉ phần k (TN2):</b> Ở TN1, việc thêm tiếp <code>Ba(OH)₂</code> vẫn có kết tủa trắng chứng tỏ dung dịch còn <code>HCO₃⁻</code> (axit <code>0.30 mol H⁺</code> đã hết ở Nấc 2), khóa công thức <code>0.14 = 0.30 − a ⟹ a = 0.16 mol K₂CO₃</code>; sang TN2, mỗi giọt hỗn hợp muối rơi vào môi trường dư <code>H⁺</code> khiến cả hai muối bị proton hóa hết lên <code>CO₂↑</code> đồng thời với cùng hệ số tỉ phần <code>k ∈ (0 ; 1)</code>: <code>(2 × 0.16 + 1 × 0.08)k = 0.30 ⟹ 0.40k = 0.30 ⟹ k = 0.75</code>, sinh ra <code>y = (0.16 + 0.08) × 0.75 = 0.18 mol CO₂↑</code>. <b>Kiểm tra biên bất đẳng thức:</b> Với cùng lượng <code>H⁺</code> thiếu, đổ muối vào axit luôn cho nhiều khí hơn đổ axit vào muối (<code>0.18 mol &gt; 0.14 mol</code>)!',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Không dùng thêm bất kỳ thuốc thử hay giấy chỉ thị nào bên ngoài (chỉ có hai cốc thủy tinh, ống nhỏ giọt và chính hai dung dịch đó), hãy thiết kế quy trình thực nghiệm phân biệt chắc chắn 100% một cốc không màu đựng dung dịch <code>Na₂CO₃ 1.0 M</code> và một cốc không màu đựng dung dịch <code>HCl 1.0 M</code>!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Quy trình nhỏ giọt chậm có khuấy đều:</b> Đánh số hai cốc là <code>A</code> và <code>B</code>; trích ~<code>3 mL</code> dung dịch <code>B</code> vào cốc sạch rồi dùng ống nhỏ giọt nhỏ <b>rất từ từ từng giọt</b> dung dịch <code>A</code> vào <code>B</code> đồng thời lắc đều.</li><li><b>Đối chiếu hiện tượng tức thời ngay từ những giọt đầu tiên:</b></li></ul><div class="math-block">• Chưa có khí ngay, lát sau mới sủi bọt ⟹ <b>A là HCl, B là Na₂CO₃</b> (CO₃²⁻ + H⁺ <span class="chem-arrow"><span class="arr">⟶</span></span> HCO₃⁻ trước)<br/>• Sủi bọt khí CO₂↑ mạnh ngay từ giọt đầu tiên ⟹ <b>A là Na₂CO₃, B là HCl</b> (CO₃²⁻ + 2H⁺<sub>dư</sub> <span class="chem-arrow"><span class="arr">⟶</span></span> CO₂↑ + H₂O)</div><p><b>Kiểm chứng hóa học:</b> Thực hiện thêm phép nhỏ đảo chiều <code>B</code> từ từ vào <code>A</code> sẽ thấy hai hiện tượng đổi chỗ cho nhau, xác nhận chéo kết quả đạt độ tin cậy 100%.</p>'
        }
      }
    },

    204: {
      theoryConditionsHtml: 'Công thức đồ thị lưỡng tính <code>Al(OH)₃</code> áp dụng cho việc dùng kiềm mạnh (<code>NaOH, KOH, Ba(OH)₂, Ca(OH)₂</code>) và axit mạnh (<code>HCl, H₂SO₄</code> loãng). <b>Chú ý ngoại lệ cực kỳ quan trọng trong đề thi Chuyên:</b> Dung dịch bazơ yếu <code>NH₃</code> tạo kết tủa <code>Al(OH)₃</code> nhưng <b>không hòa tan</b> được <code>Al(OH)₃</code> khi dư (tuy nhiên <code>NH₃</code> dư lại hòa tan được <code>Zn(OH)₂</code> và <code>Cu(OH)₂</code> nhờ tạo phức amoniac tan!); tương tự khí axit yếu <code>CO₂</code> sục đến dư vào <code>NaAlO₂</code> tạo kết tủa <code>Al(OH)₃</code> bền không tan lại!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Hiđroxit nhôm dạng gel keo siêu mịn <code>Al(OH)₃</code> không chỉ là thuốc kháng axit dạ dày (Antacid trung hòa dịch vị <code>HCl</code> êm dịu không gây sủi khí <code>CO₂</code> đầy hơi) mà còn là <b>tá dược miễn dịch (Adjuvant)</b> quan trọng bậc nhất trong nhiều loại vắc-xin hiện đại giúp giải phóng kháng nguyên từ từ để huấn luyện hệ miễn dịch!',
      problems: {
        1: {
          howToThinkHtml: 'Khắc ghi hình ảnh tam giác lệch tỷ lệ đáy <code>3 : 1</code> khi nhỏ kiềm mạnh <code>NaOH</code> vào muối <code>Al³⁺ (a = 0.20 mol)</code>: sườn trái đi lên thoải dài tới <code>3a = 0.60</code> (vì tạo mỗi kết tủa tốn <code>3 OH⁻</code>), còn sườn phải lao dốc đứng chạm đáy tại <code>4a = 0.80</code> (vì hòa tan mỗi kết tủa chỉ tốn thêm <code>1 OH⁻</code>)!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phương trình nhánh phải hòa tan Al(OH)₃:</b> Đề xác nhận kết tủa đã qua đỉnh cực đại (<code>0.20 mol</code>) rồi tan bớt một phần còn <code>n(↓) = 11.7 ÷ 78 = 0.15 mol</code>, nên toàn bộ <code>Al³⁺</code> tự do đã hết và chuyển thành <code>0.15 mol Al(OH)₃↓</code> cùng <code>0.05 mol NaAlO₂</code>; áp dụng công thức nhánh phải <code>n(NaOH) = 4n(Al³⁺) − n(↓) = 4(0.20) − 0.15 = 0.65 mol</code> (khớp bảo toàn điện tích nước lọc <code>n(Na⁺) = n(Cl⁻) + n(AlO₂⁻) = 0.60 + 0.05 = 0.65 mol</code>). <b>Kiểm tra biên tỉ số T:</b> <code>n(OH⁻) ÷ n(Al³⁺) = 0.65 ÷ 0.20 = 3.25 ∈ (3 ; 4)</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu giữ nguyên cốc chứa <code>0.20 mol AlCl₃</code> ở Bài 1 nhưng thay dung dịch kiềm mạnh <code>NaOH</code> bằng việc sục khí amoniac <code>NH₃</code> (hoặc nhỏ dung dịch <code>NH₃</code>) đến thật dư là <code>0.90 mol NH₃</code> vào cốc, hỏi sau khi phản ứng kết thúc lọc thu được bao nhiêu gam kết tủa keo trắng?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bản chất bazơ yếu của dung dịch NH₃:</b> Khi sục <code>0.90 mol NH₃</code> vào dung dịch chứa <code>0.20 mol AlCl₃</code>, phản ứng kết tủa xảy ra hoàn toàn theo phương trình <code>AlCl₃ + 3NH₃ + 3H₂O</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>Al(OH)₃↓ + 3NH₄Cl</code> (tiêu tốn <code>0.60 mol NH₃</code>, còn dư <code>0.30 mol NH₃</code>).</li><li><b>Tính không tan của Al(OH)₃ trong NH₃ dư:</b> Khác với <code>NaOH</code>, dung dịch <code>NH₃</code> có nồng độ <code>OH⁻</code> thấp và <code>Al³⁺</code> không tạo phức ammin trong nước nên <b>kết tủa không bị hòa tan lại</b>.</li></ul><div class="math-block">n(Al(OH)₃↓) = n(AlCl₃) = 0.20 mol ⟹ m<sub>kết tủa</sub> = 0.20 × 78 = <b>15.6 g</b></div><p><b>Kiểm chứng hóa học:</b> Đây là lý do trong phòng thí nghiệm điều chế <code>Al(OH)₃</code> tinh khiết người ta luôn dùng dung dịch <code>NH₃</code> dư thay vì <code>NaOH</code> để tránh lỡ tay làm tan mất kết tủa!</p>'
        },
        2: {
          howToThinkHtml: 'Khi dung dịch muối <code>AlCl₃</code> có pha sẵn axit mạnh tự do <code>HCl</code>, toàn bộ đồ thị tam giác lệch <code>3 : 1</code> bị tịnh tiến sang phải một đoạn trễ <code>+n(H⁺)</code>; để tìm thể tích kiềm <b>lớn nhất</b> không sợ sót hạng tử nào, hãy viết trực tiếp phương trình <b>Bảo toàn Điện tích</b> cho dung dịch nước lọc ở nhánh phải!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa đồ thị dịch trục &amp; bảo toàn điện tích:</b> Để thu được <code>0.10 mol Al(OH)₃↓ (&lt; 0.18 mol)</code> với thể tích <code>NaOH 2.0 M</code> đạt <b>lớn nhất</b>, phản ứng phải dừng ở nhánh phải sau khi đã trung hòa hết <code>0.12 mol HCl</code>, tạo tủa cực đại <code>0.18 mol</code> và hòa tan bớt <code>0.08 mol</code> thành <code>AlO₂⁻</code>; khi đó nước lọc chỉ chứa cation duy nhất <code>Na⁺</code> cân bằng điện tích với <code>n(Cl⁻) = 0.12 + 3(0.18) = 0.66 mol</code> và <code>n(AlO₂⁻) = 0.18 − 0.10 = 0.08 mol</code>, cho <code>n(NaOH)<sub>max</sub> = 0.66 + 0.08 = 0.74 mol ⟹ V<sub>max</sub> = 370 mL</code>. <b>Kiểm tra biên hai nghiệm:</b> Nghiệm nhánh phải <code>370 mL</code> lớn hơn hẳn nghiệm nhánh trái <code>V<sub>min</sub> = (0.12 + 3 × 0.10) ÷ 2.0 = 210 mL</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Với cùng cốc dung dịch hỗn hợp <code>(0.12 mol HCl + 0.18 mol AlCl₃)</code> ở Bài 2, nếu nhỏ vào đó <code>320 mL</code> dung dịch hỗn hợp hai kiềm gồm <code>NaOH 1.0 M</code> và <code>Ba(OH)₂ 0.50 M</code>, hãy tính khối lượng kết tủa <code>Al(OH)₃</code> thu được sau khi phản ứng kết thúc!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tổng số mol OH⁻ thêm vào và trung hòa axit trước:</b> Trong <code>0.320 L</code> hỗn hợp kiềm có <code>n(OH⁻) = 0.320 × (1.0 + 2 × 0.50) = 0.64 mol</code>; sau khi trung hòa hết <code>0.12 mol HCl</code>, lượng <code>OH⁻</code> còn lại dành cho <code>Al³⁺</code> là <code>0.64 − 0.12 = 0.52 mol</code>.</li><li><b>Kiểm tra nhánh đồ thị (Bẫy chưa qua đỉnh!):</b> Đỉnh cực đại của <code>0.18 mol Al³⁺</code> cần <code>3 × 0.18 = 0.54 mol OH⁻</code>; vì <code>0.52 &lt; 0.54</code> nên hệ đang nằm ở <b>nhánh trái</b> (<code>Al³⁺</code> còn dư)!</li></ul><div class="math-block">n(Al(OH)₃↓) = <span class="m-frac"><span class="num">0.52</span><span class="den">3</span></span> mol ⟹ m<sub>kết tủa</sub> = <span class="m-frac"><span class="num">0.52</span><span class="den">3</span></span> × 78 = 0.52 × 26 = <b>13.52 g</b></div><p><b>Kiểm chứng hóa học:</b> Nếu không kiểm tra <code>0.52 &lt; 0.54</code> mà lắp nhầm công thức nhánh phải <code>4(0.18) − 0.52 = 0.20 mol &gt; 0.18 mol</code> sẽ thấy vô lý ngay vì kết tủa vượt quá tổng lượng nhôm!</p>'
        },
        3: {
          howToThinkHtml: 'Cực kỳ cảnh giác khi bài toán đổi vai thành nhỏ axit <code>HCl</code> vào hỗn hợp kiềm <code>NaOH</code> và muối aluminat <code>NaAlO₂</code>: đồ thị lúc này lật gương thành tam giác lệch <code>1 : 3</code> (tạo tủa chỉ tốn <code>1 H⁺</code>, nhưng hòa tan mỗi mol tủa sang <code>Al³⁺</code> tốn tới <b><code>3 H⁺</code></b>), nên công thức nhánh phải bắt buộc có hệ số <code>3</code> trước <code>n(↓)</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa đồ thị đảo lệch 1 : 3 (AlO₂⁻ + H⁺):</b> Sau đoạn trễ <code>0.10 mol H⁺</code> trung hòa <code>0.10 mol NaOH</code> tự do, để lượng <code>HCl</code> dùng là <b>lớn nhất</b> mà vẫn còn <code>n(↓) = 12.48 ÷ 78 = 0.16 mol (&lt; 0.24 mol)</code>, hệ phải nằm ở sườn phải nơi <code>0.24 − 0.16 = 0.08 mol Al(OH)₃</code> đã tan thành <code>Al³⁺</code>; áp dụng <code>n(HCl)<sub>max</sub> = n(OH⁻) + 4n(AlO₂⁻) − 3n(↓) = 0.10 + 4(0.24) − 3(0.16) = 0.58 mol</code> (hoặc bảo toàn điện tích nước lọc <code>n(Cl⁻) = n(Na⁺) + 3n(Al³⁺) = 0.34 + 3 × 0.08 = 0.58 mol</code>). <b>Kiểm tra biên hoành độ:</b> <code>0.58 mol</code> nằm chuẩn giữa đỉnh cực đại <code>0.34 mol</code> và điểm tan sạch <code>1.06 mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu giữ nguyên cốc dung dịch chứa <code>0.10 mol NaOH</code> và <code>0.24 mol NaAlO₂</code> ở Bài 3 nhưng thay axit mạnh <code>HCl</code> bằng việc sục khí cacbon đioxit <code>CO₂</code> đến thật dư (<code>0.60 mol CO₂</code>) vào cốc, hỏi thu được bao nhiêu gam kết tủa và dung dịch nước lọc chứa bao nhiêu gam muối tan nào?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phản ứng của axit yếu CO₂ dư với dung dịch kiềm – aluminat:</b> Với <code>n(CO₂) = 0.60 mol</code> lớn hơn tổng <code>n(Na⁺) = 0.10 + 0.24 = 0.34 mol</code>, khí <code>CO₂</code> dư chuyển toàn bộ kiềm về muối hiđrocacbonat: <code>NaOH + CO₂</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>NaHCO₃</code> và <code>NaAlO₂ + CO₂ + 2H₂O</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>Al(OH)₃↓ + NaHCO₃</code>.</li><li><b>Kết tủa bền cực đại:</b> Axit cacbonic quá yếu không thể hòa tan <code>Al(OH)₃↓</code> nên thu trọn <code>0.24 mol Al(OH)₃</code>.</li></ul><div class="math-block">m(Al(OH)₃↓) = 0.24 × 78 = <b>18.72 g</b> &nbsp;;&nbsp; Nước lọc chứa <b>0.34 mol NaHCO₃ = 28.56 g</b></div><p><b>Kiểm chứng hóa học:</b> Lượng <code>CO₂</code> thực phản ứng bằng đúng <code>n(Na⁺) = 0.34 mol &lt; 0.60 mol</code> (còn <code>0.26 mol CO₂</code> dư thoát ra), bảo toàn trọn vẹn cả nguyên tố <code>Al</code> lẫn <code>Na</code>.</p>'
        },
        4: {
          howToThinkHtml: 'Mỗi khi thấy cặp chất <code>Ba(OH)₂</code> trộn với <code>Al₂(SO₄)₃</code>, hãy lập tức khoanh đỏ chữ <b>"Kết tủa kép hai kênh độc lập"</b> và phân ly sạch thành 4 ion gốc <code>(Al³⁺, SO₄²⁻, Ba²⁺, OH⁻)</code>: kênh <code>BaSO₄↓</code> bền vĩnh cửu không bao giờ tan trong kiềm dư, chỉ có kênh <code>Al(OH)₃↓</code> biến thiên theo tỉ số <code>OH⁻ ÷ Al³⁺</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phân tách hai kênh ion độc lập:</b> Làm khô kết tủa ở nhiệt độ thấp giữ nguyên dạng <code>Al(OH)₃ (M = 78)</code> không bị nung thành <code>Al₂O₃</code>; từ <code>0.20 mol Al³⁺, 0.30 mol SO₄²⁻, 0.36 mol Ba²⁺, 0.72 mol OH⁻</code>, kênh sunfat bị giới hạn bởi <code>SO₄²⁻</code> cho <code>n(BaSO₄↓) = min(0.36 ; 0.30) = 0.30 mol (69.90 g)</code>, còn kênh hiđroxit có <code>T = 0.72 ÷ 0.20 = 3.6 ∈ (3 ; 4)</code> cho <code>n(Al(OH)₃↓) = 4(0.20) − 0.72 = 0.08 mol (6.24 g)</code>, cộng lại được <code>76.14 g</code>. <b>Kiểm tra biên bảo toàn khối lượng:</b> Nước lọc chỉ chứa đúng <code>0.06 mol Ba(AlO₂)₂ (15.30 g)</code> cùng <code>0.24 mol H₂O</code> mới sinh (<code>4.32 g</code>), tổng <code>76.14 + 15.30 + 4.32 = 95.76 g</code>.',
          extensionHtml: '<b>Bài toán mở rộng điểm 10 từ Bài 4:</b> Nhỏ từ từ dung dịch <code>Ba(OH)₂</code> vào dung dịch chứa <code>0.10 mol Al₂(SO₄)₃</code>. Hỏi cần dùng bao nhiêu mol <code>Ba(OH)₂</code> để: (a) Tổng <b>số mol</b> kết tủa đạt cực đại? (b) Tổng <b>khối lượng</b> kết tủa đạt cực đại? (Hãy so sánh độ tăng khối lượng <code>+233Δx</code> của <code>BaSO₄</code> với độ giảm <code>−2 × 78Δx = −156Δx</code> của <code>Al(OH)₃</code> trên đoạn <code>x ∈ [0.30 ; 0.40]</code> để thấy một bất ngờ thú vị!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phân tích các mốc kết tủa theo x = n(Ba(OH)₂):</b> Trong <code>0.10 mol Al₂(SO₄)₃</code> có <code>0.20 mol Al³⁺</code> và <code>0.30 mol SO₄²⁻</code>. Tại đúng <code>x = 0.30 mol</code> (cung cấp <code>0.30 mol Ba²⁺</code> và <code>0.60 mol OH⁻</code>), cả <code>BaSO₄ (0.30 mol)</code> lẫn <code>Al(OH)₃ (0.20 mol)</code> <b>đồng thời chạm đỉnh cực đại</b>!</li><li><b>Bẫy bão hòa SO₄²⁻ trên đoạn x ∈ [0.30 ; 0.40]:</b> Với riêng <code>Al₂(SO₄)₃</code> nguyên chất, khi <code>x &gt; 0.30</code> thì <code>SO₄²⁻</code> trong cốc đã hết sạch nên <code>BaSO₄</code> không tăng thêm nữa trong khi <code>Al(OH)₃</code> bị tan bớt!</li></ul><div class="math-block">(a) n<sub>↓max</sub> = 0.50 mol tại <b>x = 0.30 mol</b> &nbsp;;&nbsp; (b) m<sub>↓max</sub> = 0.30(233) + 0.20(78) = <b>85.50 g</b> cũng tại <b>x = 0.30 mol</b></div><p><b>Kiểm chứng hóa học:</b> Tại Bài 4 (<code>x = 0.36</code>) khối lượng đã giảm còn <code>76.14 g &lt; 85.50 g</code>; lưu ý hiệu ứng <code>+233Δx − 156Δx = +77Δx &gt; 0</code> đẩy <code>m<sub>max</sub></code> sang <code>x = 0.40</code> chỉ xảy ra khi có dư <code>SO₄²⁻ ≥ 0.40 mol</code> như ở phèn chua <code>0.20 mol KAl(SO₄)₂</code>!</p>'
        }
      }
    },

    205: {
      theoryConditionsHtml: 'Phản ứng xà phòng hóa tỉ lệ <code>1 : 1</code> chỉ áp dụng cho este đơn chức của ancol. Luôn kiểm tra độ bất bão hòa <code>k = (2C + 2 − H) ÷ 2</code> và vòng thơm khi công thức có <code>C ≥ 7</code> và <code>k ≥ 4</code> để không bỏ lỡ trường hợp <b>este của phenol</b> (tỉ lệ <code>1 : 2</code> với kiềm mạnh, sinh 2 muối + <code>H₂O</code>)!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Viên thuốc giảm đau – ngừa huyết khối <i>Aspirin</i> (<code>CH₃COO−C₆H₄−COOH</code>) vừa mang nhóm chức axit cacboxylic vừa mang nhóm chức <b>este của phenol</b> trên cùng một vòng benzen, nên <code>1 mol</code> Aspirin phản ứng vừa đủ với tới <b><code>3 mol NaOH</code></b> khi đun nóng!',
      problems: {
        1: {
          howToThinkHtml: 'Khi đun este đơn chức của ancol với một lượng kiềm <code>NaOH</code> lấy dư rồi cô cạn thu được "chất rắn khan", đừng nhầm chất rắn khan chỉ có mỗi muối <code>RCOONa</code> — nó gom cả muối lẫn phần <code>NaOH</code> dư, nên dùng Định luật Bảo toàn Khối lượng gộp toàn phương trình là con đường thẳng nhất để tìm thẳng khối lượng ancol bay hơi!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn khối lượng xà phòng hóa este ancol:</b> Este no đơn chức mạch hở <code>C₄H₈O₂ (M = 88 g/mol, 0.15 mol)</code> phản ứng một chiều tỉ lệ <code>1 : 1</code> với kiềm dư (<code>0.20 mol NaOH = 8.0 g</code>) và <b>không sinh ra nước tự do</b>, nên sau khi chưng cất cô cạn chỉ có <code>0.15 mol</code> ancol tách ra ngoài pha rắn khan (<code>14.3 g = RCOONa + NaOH<sub>dư</sub></code>); bảo toàn khối lượng cho <code>m(ancol) = 13.2 + 8.0 − 14.3 = 6.9 g</code> và <code>M(ancol) = 6.9 ÷ 0.15 = 46 g/mol (C₂H₅OH)</code>. <b>Kiểm tra biên cấu tạo:</b> Muối tương ứng là <code>0.15 mol CH₃COONa (12.3 g)</code> cộng <code>0.05 mol NaOH<sub>dư</sub> (2.0 g)</code> khớp đúng <code>14.3 g</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu đun nóng hoàn toàn <code>13.2 g</code> một đồng phân este đơn chức khác <code>E′</code> cũng có công thức phân tử <code>C₄H₈O₂</code> với dung dịch chứa <code>0.20 mol NaOH</code> rồi cô cạn thu được <code>16.4 g</code> chất rắn khan, hãy xác định công thức cấu tạo và gọi tên quốc tế của este <code>E′</code>!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tách khối lượng muối cacboxylat từ chất rắn khan:</b> Số mol este <code>E′ (C₄H₈O₂)</code> là <code>13.2 ÷ 88 = 0.15 mol &lt; 0.20 mol NaOH</code>; trừ lượng kiềm dư <code>m(NaOH dư) = 0.05 × 40 = 2.0 g</code> khỏi <code>16.4 g</code> rắn khan được <code>m(RCOONa) = 16.4 − 2.0 = 14.4 g</code>.</li><li><b>Xác định gốc R và cấu tạo este E′:</b> <code>M(RCOONa) = 14.4 ÷ 0.15 = 96 g/mol ⇒ R + 67 = 96 ⇒ R = 29 (C₂H₅–)</code>, phần ancol còn lại là <code>–OCH₃</code>.</li></ul><div class="math-block">Công thức cấu tạo E′: <b>CH₃CH₂COOCH₃</b> &nbsp;(Tên IUPAC: <b>metyl propanoat</b> / metyl propionat)</div><p><b>Kiểm chứng hóa học:</b> Bảo toàn khối lượng cho <code>m(CH₃OH) = 13.2 + 0.20 × 40 − 16.4 = 4.8 g ⇒ M(ancol) = 4.8 ÷ 0.15 = 32 g/mol</code> khớp chính xác metanol.</p>'
        },
        2: {
          howToThinkHtml: 'Đứng trước một chất béo trung tính chưa biết gốc axit béo là no hay không no, đừng tìm cách giải công thức phân tử trước — hãy bám chặt bộ khung tỉ lượng bất biến của mọi trieste glixerol: <code>1 Triglixerit + 3 NaOH ⟶ 3 Muối xà phòng + 1 Glixerol</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tỉ lượng 1 : 3 của triglixerit trung tính:</b> Vì chất béo <code>X (44.5 g)</code> là triglixerit trung tính tinh khiết (không lẫn axit béo tự do nên không có phản ứng trung hòa sinh <code>H₂O</code>), từ <code>n(glixerol) = 4.60 ÷ 92 = 0.050 mol</code> khóa chặt lượng kiềm phản ứng vừa đủ là <code>n(NaOH) = 3 × 0.050 = 0.150 mol (6.00 g)</code>; Bảo toàn Khối lượng cho <code>m<sub>muối</sub> = 44.50 + 6.00 − 4.60 = 45.90 g</code> (hoặc dùng hằng số tăng khối lượng <code>+28 × 0.050 = +1.40 g</code>). <b>Kiểm tra biên phân tử thực:</b> <code>M(X) = 44.5 ÷ 0.050 = 890 g/mol</code> ứng chính xác với tristearin <code>(C₁₇H₃₅COO)₃C₃H₅</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Một mẫu dầu thực vật lỏng chứa <code>0.050 mol</code> triolein tinh khiết <code>(C₁₇H₃₃COO)₃C₃H₅</code> (mỗi gốc oleat chứa <code>1</code> liên kết đôi <code>C=C</code>). Cần dùng tối thiểu bao nhiêu lít khí <code>H₂</code> (ở <code>25 °C, 1 bar</code>, thể tích mol <code>24.79 L/mol</code>, xúc tác <code>Ni, t°</code>) để hiđro hóa hoàn toàn mẫu dầu đó thành mỡ rắn tristearin ở Bài 2?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tỉ lượng cộng hiđro của triolein:</b> Mỗi phân tử triolein <code>(C₁₇H₃₃COO)₃C₃H₅</code> chứa <code>3</code> gốc oleat không no (mỗi gốc có <code>1</code> nối đôi <code>C=C</code>), nên phản ứng hiđro hóa hoàn toàn cần tỉ lệ mol <code>1 : 3</code> với <code>H₂</code>.</li><li><b>Thay số ở điều kiện chuẩn (25 °C, 1 bar):</b> Số mol khí hiđro tối thiểu là <code>n(H₂) = 3 × 0.050 = 0.150 mol</code>.</li></ul><div class="math-block">V(H₂) = 0.150 mol × 24.79 L/mol = 3.7185 L ≈ <b>3.72 L</b></div><p><b>Kiểm chứng hóa học:</b> Khối lượng sản phẩm sau cộng <code>H₂</code> là <code>0.050 × 884 + 0.150 × 2 = 44.2 + 0.30 = 44.5 g</code> tristearin, khớp tuyệt đối với khối lượng mỡ rắn ở Bài 2!</p>'
        },
        3: {
          howToThinkHtml: 'Trong mọi bài đếm đồng phân cấu tạo theo tính chất hóa học, bước mở màn bắt buộc là tính độ bất bão hòa <code>k</code> rồi phân hoạch không gian nghiệm thành các họ nhóm chức rời nhau — đặc biệt với cụm từ "hợp chất hữu cơ đơn chức mạch hở tác dụng <code>NaOH</code>", phải đếm đủ cả <b>họ Axit cacboxylic</b> lẫn <b>họ Este</b>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phân hoạch cấu tạo theo độ bất bão hòa:</b> Công thức <code>C₄H₈O₂</code> mạch hở có <code>k = (2 × 4 + 2 − 8) ÷ 2 = 1</code> liên kết <code>π</code> nằm trọn trong nhóm <code>C=O</code> của khung <code>R₁−COO−R₂</code> (hai gốc <code>R₁, R₂</code> đều no, hở với tổng <code>3</code> nguyên tử C); phân hoạch theo số cacbon của <code>R₂</code> cho Họ Axit (<code>R₂ = H</code>, gốc <code>C₃H₇−</code> có <code>2</code> cấu tạo thẳng/nhánh) và Họ Este (<code>C(R₂) ∈ {3, 2, 1}</code> ứng với <code>2</code> fomat + <code>1</code> axetat + <code>1</code> propionat = <code>4</code> este), tổng cộng <code>2 + 4 = 6</code> đồng phân cấu tạo. <b>Kiểm tra biên không trùng:</b> Sáu chất sinh ra 6 tổ hợp sản phẩm thủy phân/trung hòa đôi một khác biệt hoàn toàn.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Trong tổng số <code>6</code> đồng phân cấu tạo đơn chức mạch hở của <code>C₄H₈O₂</code> tìm được ở Bài 3, có bao nhiêu đồng phân vừa phản ứng được với dung dịch <code>NaOH</code> đun nóng vừa tham gia phản ứng tráng bạc với thuốc thử Tollens (<code>[Ag(NH₃)₂]OH</code>)? Nếu nâng công thức lên <code>C₅H₁₀O₂</code> thì tổng số đồng phân đơn chức mạch hở tác dụng <code>NaOH</code> là bao nhiêu?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Đồng phân C₄H₈O₂ vừa tác dụng NaOH vừa tráng bạc:</b> Phải là este của axit fomic có dạng <code>HCOO–C₃H₇</code>; vì gốc <code>–C₃H₇</code> có 2 cấu tạo (<i>n-propyl</i> và <i>isopropyl</i>) nên có đúng <b>2 đồng phân</b>.</li><li><b>Mở rộng lên C₅H₁₀O₂ (k = 1, đơn chức mạch hở tác dụng NaOH):</b> Gồm họ axit <code>C₄H₉COOH</code> (<code>4</code> cấu tạo của gốc butyl) cộng họ este <code>HCOOC₄H₉ (4) + CH₃COOC₃H₇ (2) + C₂H₅COOC₂H₅ (1) + C₃H₇COOCH₃ (2) = 9</code> este.</li></ul><div class="math-block">C₄H₈O₂ tráng bạc: <b>2 chất</b> (HCOOCH₂CH₂CH₃, HCOOCH(CH₃)₂) &nbsp;;&nbsp; Tổng của C₅H₁₀O₂: 4 + 9 = <b>13 đồng phân</b></div><p><b>Kiểm chứng hóa học:</b> Ghi nhớ quy tắc đếm gốc ankyl <code>C₁ → C₂ → C₃ → C₄</code> có số đồng phân <code>1 – 1 – 2 – 4</code> giúp nhẩm ra <code>13</code> đồng phân của <code>C₅H₁₀O₂</code> chỉ trong 10 giây mà không sót chất nào.</p>'
        },
        4: {
          howToThinkHtml: 'Khi gặp hợp chất hữu cơ <b>đơn chức</b> chỉ có <code>2</code> nguyên tử oxi với độ bất bão hòa cao <code>k ≥ 4</code> (như <code>C₈H₈O₂, k = 5</code>) mà phản ứng với <code>NaOH</code> theo tỉ lệ mol <code>1 : 2</code> không sinh ancol, hãy khẳng định 100% đó là <b>este của phenol</b> và lập tức ghi <code>+ H₂O</code> ở vế phải phương trình!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn khối lượng este của phenol có trừ H₂O:</b> Tỉ lệ phản ứng <code>n(NaOH<sub>pư</sub>) : n(P) = 0.30 : 0.15 = 2 : 1</code> cùng điều kiện không tráng bạc khóa <code>P</code> là phenyl axetat <code>CH₃COOC₆H₅ (M = 136 g/mol)</code> theo phương trình <code>CH₃COOC₆H₅ + 2NaOH ⟶ CH₃COONa + C₆H₅ONa + H₂O</code>; khi cô cạn toàn bộ dung dịch chứa thêm <code>0.10 mol NaOH</code> dư, lượng nước hóa học mới sinh <code>n(H₂O) = n(P) = 0.15 mol (2.70 g)</code> bay hơi mất nên <code>m<sub>rắn khan</sub> = 0.15 × 136 + 0.40 × 40 − 0.15 × 18 = 20.40 + 16.00 − 2.70 = 33.70 g</code>. <b>Kiểm tra biên 3 muối/kiềm:</b> <code>0.15 × 82 + 0.15 × 116 + 0.10 × 40 = 12.30 + 17.40 + 4.00 = 33.70 g</code>.',
          extensionHtml: '<b>Bài toán mở rộng kinh điển từ Bài 4:</b> Ứng với công thức phân tử <code>C₈H₈O₂</code> (chứa vòng benzen), có tất cả bao nhiêu đồng phân cấu tạo thuộc họ <b>este</b> (tính cả este của phenol phản ứng tỉ lệ <code>1 : 2</code> lẫn este của ancol thơm/axit thơm phản ứng tỉ lệ <code>1 : 1</code> với <code>NaOH</code>)? Hãy viết rõ công thức cấu tạo của từng chất!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Nhóm 1 — Este của phenol (phản ứng tỉ lệ 1 : 2 với NaOH, 4 chất):</b> Gồm <code>CH₃COOC₆H₅</code> (<i>phenyl axetat</i>) và 3 đồng phân vị trí vòng của <code>HCOOC₆H₄–CH₃</code> (<i>o-, m-, p-crezyl fomat</i>).</li><li><b>Nhóm 2 — Este thường (phản ứng tỉ lệ 1 : 1 với NaOH, 2 chất):</b> Gồm <code>HCOOCH₂C₆H₅</code> (<i>benzyl fomat</i>) và <code>C₆H₅COOCH₃</code> (<i>metyl benzoat</i>).</li></ul><div class="math-block">Tổng số đồng phân cấu tạo <b>este</b> của C₈H₈O₂: &nbsp; 4 (este phenol) + 2 (este thường) = <b>6 đồng phân</b></div><p><b>Kiểm chứng hóa học:</b> Tuyệt đối không đếm lẫn <code>C₆H₅CH₂COOH</code>, <code>o/m/p-CH₃C₆H₄COOH</code> (4 axit cacboxylic) hay <code>HO–C₆H₄–COCH₃</code> (hiđroxi xeton) khi đề chỉ hỏi riêng họ <b>este</b>.</p>'
        }
      }
    },

    206: {
      theoryConditionsHtml: 'Trong các bài nhận biết không dùng thuốc thử ngoài, giả thiết mặc định là các dung dịch có nồng độ đủ loãng – vừa phải ở điều kiện phòng (hoặc đun nhẹ khi có muối amoni) để kết tủa/khí biểu hiện rõ, và người làm thí nghiệm được phép trích thành nhiều mẫu thử nhỏ cũng như sử dụng lại sản phẩm của ống vừa thử.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Tinh thể muối ngậm nước như <code>Na₂SO₄·10H₂O</code> (muối Glauber) và <code>MgSO₄·7H₂O</code> đang được nghiên cứu làm "pin nhiệt hóa học mùa đông" cho các tòa nhà xanh châu Âu: mùa hè dùng nhiệt mặt trời sấy tách nước thu nhiệt tích trữ dưới dạng muối khan; mùa đông cho hơi ẩm đi qua muối khan kết tinh lại để tỏa nhiệt sưởi ấm cả ngôi nhà!',
      problems: {
        1: {
          howToThinkHtml: 'Thay vì đọc đi đọc lại nhiều dòng mô tả hiện tượng bằng lời dễ rối mắt, hãy kẻ ngay bảng ma trận đối xứng <code>4 × 4</code> của bộ <code>{Na₂CO₃, HCl, BaCl₂, NaCl}</code> và ghi ký hiệu <code>(↑, ↓, —)</code> vào từng ô giao nhau để đếm "chữ ký hiện tượng" của mỗi hàng trong 20 giây!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa ma trận phản ứng trao đổi ion:</b> Trong tổ hợp 6 cặp trộn đôi một của 4 dung dịch loãng ở nhiệt độ phòng, chỉ có đúng 2 cặp thỏa mãn điều kiện phản ứng trao đổi tạo chất khí hoặc kết tủa là <code>Na₂CO₃ + 2HCl ⟶ 2NaCl + CO₂↑ + H₂O</code> và <code>Na₂CO₃ + BaCl₂ ⟶ BaCO₃↓ + 2NaCl</code>; do đó <code>Na₂CO₃</code> là nút giao duy nhất sở hữu chữ ký kép <code>(1↑, 1↓)</code> ứng với ống <code>(I)</code>, suy ra <code>M(Na₂CO₃) = 2 × 23 + 12 + 3 × 16 = 106 g/mol</code>. <b>Kiểm tra biên chẵn lẻ đối xứng:</b> Tổng số lần thấy <code>↑</code> trên cả 4 ống là <code>1 + 1 + 0 + 0 = 2</code> và tổng số lần thấy <code>↓</code> là <code>1 + 0 + 1 + 0 = 2</code> (luôn chẵn!).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Có 4 lọ mất nhãn đựng riêng biệt 4 chất lỏng/dung dịch đều <b>không màu</b> là: dung dịch <code>NaOH</code>, dung dịch <code>HCl</code>, dung dịch <code>NaCl</code> và dung dịch chỉ thị <b>Phenolphtalein</b>. Không dùng bất kỳ thuốc thử nào khác bên ngoài, hãy trình bày thuật toán nhỏ chéo và pha trộn để nhận biết chắc chắn cả 4 lọ!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bước 1 (Trộn đôi một 6 cặp):</b> Chỉ có duy nhất <b>1 cặp</b> hóa <b>hồng đỏ</b> là <code>{NaOH, Phenolphtalein (PP)}</code>; 2 lọ không đổi màu còn lại là <code>{HCl, NaCl}</code>.</li><li><b>Bước 2 &amp; 3 (Dùng chính dung dịch hồng làm thuốc thử):</b> Nhỏ từng lọ nhóm <code>{HCl, NaCl}</code> vào dung dịch hồng: lọ làm <b>mất màu hồng</b> là <b><code>HCl</code></b>, lọ kia là <b><code>NaCl</code></b>. Sau đó lấy ống vừa bị <code>HCl</code> làm mất màu (đang dư axit), nhỏ dư từng lọ nhóm đầu vào: lọ làm <b>hóa hồng trở lại</b> là <b><code>NaOH</code></b>, lọ còn lại không đổi màu là <b><code>PP</code></b>!</li></ul><div class="math-block">Chuỗi khóa logic: Cặp hồng {NaOH, PP} <span class="chem-arrow"><span class="cond">+ HCl</span><span class="arr">⟶</span></span> mất màu (nhận ra <b>HCl, NaCl</b>) <span class="chem-arrow"><span class="cond">+ NaOH dư</span><span class="arr">⟶</span></span> hồng lại (nhận ra <b>NaOH, PP</b>)</div><p><b>Kiểm chứng hóa học:</b> Điểm mấu chốt ở Bước 3 là nhỏ thêm <code>PP</code> vào môi trường đang dư <code>HCl</code> vẫn không màu, chỉ có nhỏ dư <code>NaOH</code> mới trung hòa hết <code>HCl</code> để bật lại màu hồng của <code>PP</code> có sẵn trong ống.</p>'
        },
        2: {
          howToThinkHtml: 'Khi sấy tinh thể muối ngậm nước <code>MgSO₄·nH₂O</code> ở nhiệt độ vừa phải <code>250 °C</code> (nơi gốc sunfat bền nhiệt chưa bị phân hủy), hãy tách ngay mẫu ban đầu <code>24.6 g</code> thành hai hợp phần bảo toàn độc lập: phần lõi muối khan <code>12.0 g MgSO₄</code> nằm lại trong chén và phần hơi nước <code>12.6 g H₂O</code> đã bay đi!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tỉ lượng tách nước kết tinh hoàn toàn:</b> Ở <code>250 °C</code> (cao hơn điểm tách phân tử nước nội cầu cuối cùng của <code>Mg²⁺</code> nhưng thấp hơn rất nhiều ngưỡng phân hủy <code>MgSO₄ &gt; 1100 °C</code>) và làm nguội trong bình hút ẩm chống tái hấp thụ ẩm, bảo toàn khối lượng tách riêng <code>m(H₂O) = 24.6 − 12.0 = 12.6 g (0.70 mol)</code> trên nền muối khan <code>n(MgSO₄) = 12.0 ÷ 120 = 0.10 mol</code>, cho tỉ số nguyên <code>n = 0.70 ÷ 0.10 = 7</code>. <b>Kiểm tra biên tinh thể học:</b> Chỉ số <code>n = 7 ∈ ℕ*</code> ứng đúng với muối Epsom tự nhiên <code>[Mg(H₂O)₆]SO₄·H₂O (M = 246 g/mol)</code> có <code>120 ÷ 246 ≈ 48.78%</code> muối khan.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Khi nung nhẹ khoáng vật thạch cao sống <code>CaSO₄·2H₂O</code> ở khoảng <code>150–160 °C</code> để sản xuất thạch cao nung dùng bó bột chỉnh hình y khoa và đúc tượng mỹ thuật, khoáng vật mất đi đúng <code>75%</code> lượng nước kết tinh ban đầu. Hãy viết công thức hóa học chuẩn của thạch cao nung và tính phần trăm khối lượng nước còn lại trong đó!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xác định công thức thạch cao nung:</b> Xét <code>1 mol CaSO₄·2H₂O</code> chứa <code>2.0 mol H₂O</code>; khi mất đi <code>75%</code> lượng nước (<code>2.0 × 0.75 = 1.5 mol H₂O</code> bay hơi), lượng nước kết tinh còn lại là <code>2.0 − 1.5 = 0.5 mol H₂O</code>.</li><li><b>Tính phần trăm khối lượng nước còn lại:</b> Với <code>M(CaSO₄·0.5H₂O) = 136 + 0.5 × 18 = 145 g/mol</code> (hay <code>2CaSO₄·H₂O</code> có <code>M = 290 g/mol</code>).</li></ul><div class="math-block">Công thức chuẩn: <b>CaSO₄·0.5H₂O</b> (hay <b>2CaSO₄·H₂O</b>) &nbsp;;&nbsp; %m(H₂O) = <span class="m-frac"><span class="num">9</span><span class="den">145</span></span> × 100% ≈ <b>6.21%</b></div><p><b>Kiểm chứng hóa học:</b> Khi nhào bột thạch cao nung với nước, quá trình hiđrat hóa ngược <code>CaSO₄·0.5H₂O + 1.5H₂O</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>CaSO₄·2H₂O</code> đông cứng nhanh và nở nhẹ giúp bó bột – đúc khuôn cực kỳ sắc nét.</p>'
        },
        3: {
          howToThinkHtml: 'Khi ma trận nhận biết bậc 1 dừng lại trước một "cặp song sinh đồng bậc" có bảng hiện tượng sơ cấp giống hệt nhau như <code>{Na₂CO₃, H₂SO₄}</code>, tuyệt chiêu Olympiad là biến chính <b>sản phẩm kết tủa vừa tạo ra ở bậc 1</b> (<code>BaCO₃↓</code> vs <code>BaSO₄↓</code>) thành thuốc thử tự thân ở bậc 2 và đọc thật kỹ thứ tự lọ nào tạo tủa, lọ nào nhỏ vào sau!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phản ứng chuyển kết tủa bậc 2:</b> Chữ ký bậc 1 có đun nhẹ định danh duy nhất lọ <code>(A) = Ba(OH)₂</code> nhờ <code>1(↓ + ↑NH₃) + 2(↓)</code>, khóa cặp <code>{(B), (C)} = {Na₂CO₃, H₂SO₄}</code>; ở bậc 2, chỉ khi kết tủa của <code>(A) + (B)</code> là muối axit yếu <code>BaCO₃(r)</code> gặp dung dịch <code>(C) = H₂SO₄(dd)</code> mới xảy ra phản ứng hòa tan kèm tái kết tủa bền <code>BaCO₃ + H₂SO₄ ⟶ BaSO₄↓ + CO₂↑ + H₂O</code> (ngược lại <code>BaSO₄ + Na₂CO₃</code> hoàn toàn trơ vì thiếu <code>H⁺</code>), chốt <code>(C) = H₂SO₄</code> có <code>M = 2 + 32 + 64 = 98 g/mol</code>. <b>Kiểm tra biên vai trò:</b> Lọ <code>(B)</code> là <code>Na₂CO₃ (M = 106)</code>, không được đảo nhầm thứ tự <code>(B) ↔ (C)</code>!',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Chỉ có 2 lọ mất nhãn đựng riêng biệt hai dung dịch không màu là <code>AlCl₃</code> và <code>NaOH</code> (không có quỳ tím, không dùng thêm bất kỳ hóa chất nào khác và không cần đun nóng). Hãy vận dụng hiệu ứng thứ tự nhỏ từ từ để nhận biết chắc chắn từng lọ kèm phương trình ion giải thích hiện tượng!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Khai thác tính bất đối xứng thứ tự nhỏ giọt:</b> Đánh dấu hai lọ là <code>A</code> và <code>B</code>. Lấy ~<code>2 mL</code> dung dịch <code>B</code> vào ống nghiệm rồi nhỏ <b>từ từ từng giọt</b> <code>A</code> vào đồng thời lắc đều.</li><li><b>Phân biệt bằng hiện tượng ngay từ những giọt đầu:</b></li></ul><div class="math-block">• Kết tủa keo trắng bền ngay, tăng dần rồi mới tan khi dư A ⟹ <b>B là AlCl₃, A là NaOH</b> (Al³⁺ + 3OH⁻ <span class="chem-arrow"><span class="arr">⟶</span></span> Al(OH)₃↓)<br/>• Vẩn trắng thoáng qua tan ngay khi lắc, mãi sau mới có tủa bền ⟹ <b>B là NaOH, A là AlCl₃</b> (Al³⁺ + 4OH⁻<sub>dư</sub> <span class="chem-arrow"><span class="arr">⟶</span></span> AlO₂⁻ + 2H₂O)</div><p><b>Kiểm chứng hóa học:</b> Ở trường hợp 2, sau khi toàn bộ <code>OH⁻</code> đã chuyển thành <code>AlO₂⁻</code>, các giọt <code>AlCl₃</code> tiếp theo mới tạo tủa bền theo phản ứng đồng quy <code>Al³⁺ + 3AlO₂⁻ + 6H₂O</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>4Al(OH)₃↓</code>.</p>'
        },
        4: {
          howToThinkHtml: 'Đừng bị choáng ngợp bởi công thức muối kép dài của phèn chua <code>KAl(SO₄)₂·xH₂O</code>: ngay khi hòa tan vào nước, các ion <code>K⁺</code> và <code>SO₄²⁻</code> chỉ là khán giả đứng nhìn trước dung dịch <code>NaOH</code>, còn mỗi phân tử phèn chua đóng vai trò nguồn cấp đúng <code>1</code> ion <code>Al³⁺</code> để giải ngược từ phương trình nhánh phải <code>n(OH⁻) = 4n(Al³⁺) − n(↓)</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa truy ngược đồ thị lưỡng tính sang tinh thể hidrat:</b> Phèn chua điện ly hoàn toàn cho <code>n(Al³⁺) = n<sub>phèn</sub> = a</code>; tại nhánh kiềm hòa tan một phần kết tủa với <code>0.16 mol NaOH</code> còn lại <code>n(↓) = 3.12 ÷ 78 = 0.040 mol</code>, giải <code>0.16 = 4a − 0.040</code> được <code>a = 0.050 mol</code> (thỏa mãn chặt điều kiện nhánh phải <code>3a = 0.15 &lt; 0.16 &lt; 4a = 0.20</code>); suy ra <code>M<sub>phèn</sub> = 23.70 ÷ 0.050 = 474 g/mol</code>, trừ lõi khan <code>M(KAl(SO₄)₂) = 39 + 27 + 2 × 96 = 258 g/mol</code> và chia <code>18</code> chốt <code>x = 12</code>. <b>Kiểm tra biên điện tích nước lọc:</b> <code>0.050(K⁺) + 0.160(Na⁺) = 2(0.100 SO₄²⁻) + 0.010(AlO₂⁻) = 0.210 mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Nếu hòa tan <code>23.70 g</code> tinh thể phèn chua <code>KAl(SO₄)₂·12H₂O</code> ở Bài 4 vào nước rồi nhỏ từ từ dung dịch <code>Ba(OH)₂</code> <b>đến thật dư</b> cho tới khi các phản ứng kết thúc hoàn toàn, lọc rửa và sấy khô kết tủa thu được bao nhiêu gam chất rắn? (Cẩn thận hệ số <code>2</code> của gốc <code>SO₄²⁻</code> trong phèn chua!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Số mol các ion tạo tủa trong phèn chua:</b> Từ Bài 4, <code>23.70 g KAl(SO₄)₂·12H₂O (M = 474 g/mol)</code> tương ứng <code>0.050 mol</code> phèn, phân li ra <code>0.050 mol Al³⁺</code> và <code>2 × 0.050 = 0.100 mol SO₄²⁻</code>.</li><li><b>Phản ứng khi Ba(OH)₂ lấy thật dư:</b> Ion <code>OH⁻</code> dư hòa tan hoàn toàn kết tủa lưỡng tính <code>Al(OH)₃</code> thành muối tan <code>Ba(AlO₂)₂</code>, nên chất rắn không tan duy nhất còn lại chỉ là <code>BaSO₄↓</code> (<code>M = 233 g/mol</code>).</li></ul><div class="math-block">n(BaSO₄↓) = n(SO₄²⁻) = 0.100 mol ⟹ m<sub>kết tủa</sub> = 0.100 × 233 = <b>23.30 g</b> &nbsp;(0 g Al(OH)₃)</div><p><b>Kiểm chứng hóa học:</b> Nếu quên hệ số <code>2</code> của gốc sunfat trong <code>KAl(SO₄)₂</code> hoặc quên hòa tan <code>Al(OH)₃</code> trong kiềm dư sẽ ra đáp số sai <code>11.65 g</code> hoặc <code>27.20 g</code>.</p>'
        }
      }
    },

    207: {
      theoryConditionsHtml: 'Định luật Beer–Lambert <code>A = ε · l · c</code> chỉ nghiệm đúng tuyến tính nghiêm ngặt khi: (1) chùm tia chiếu vào là <b>bức xạ đơn sắc</b> (tốt nhất tại đỉnh phẳng <code>λ<sub>max</sub></code> để tránh sai lệch khe quang học), (2) dung dịch đồng nhất, trong suốt không tán xạ đục Tyndall và <b>đủ loãng</b> (<code>c ≤ 10⁻² M</code>, <code>0.1 ≤ A ≤ 1.0</code>), và (3) chất hấp thụ không tham gia cân bằng hóa học phụ thuộc nồng độ (ví dụ cân bằng <code>2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O</code> làm lệch đường chuẩn nếu không giữ đệm pH cố định!).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Chiếc kẹp đo nồng độ oxy máu đầu ngón tay (<i>Pulse Oximeter</i>) cứu sống hàng triệu bệnh nhân hô hấp chính là một máy quang phổ hai bước sóng thu nhỏ vận hành theo đúng nguyên lý Bài 4: nó phát xen kẽ ánh sáng đỏ <code>660 nm</code> (nơi <code>Hb</code> khử hấp thụ mạnh hơn <code>HbO₂</code>) và hồng ngoại <code>940 nm</code> (nơi <code>HbO₂</code> hấp thụ mạnh hơn <code>Hb</code>) xuyên qua mao mạch ngón tay để giải hệ phương trình Vierordt tính <code>SpO₂%</code> theo thời gian thực!',
      problems: {
        1: {
          howToThinkHtml: 'Khi cả dung dịch chuẩn lẫn dung dịch mẫu của cùng một chất màu <code>KMnO₄</code> đều được đo ở cùng bước sóng đơn sắc <code>λ = 525 nm</code> trong cùng một cuvette <code>l = 1.00 cm</code> (đã trừ nền mẫu trắng <code>A<sub>blank</sub> = 0</code>), tích số <code>ε · l</code> là hệ số góc không đổi giúp lập ngay tỉ số tuyến tính <code>cₓ ÷ c₀ = Aₓ ÷ A₀</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa định luật tuyến tính Beer–Lambert:</b> Ở nồng độ vi lượng <code>~10⁻⁴ M</code> và vùng mật độ quang tối ưu <code>0.1 ≤ A ≤ 1.0</code>, ion <code>MnO₄⁻</code> tuân thủ nghiêm ngặt <code>A = ε · l · c</code> với hệ số hấp thụ mol trích từ mẫu chuẩn là <code>ε = 0.480 ÷ (1.00 × 2.00 × 10⁻⁴) = 2400 L·mol⁻¹·cm⁻¹</code>; thay <code>Aₓ = 0.360</code> tìm được <code>cₓ = 1.50 × 10⁻⁴ mol/L = 150 μM</code> (khớp tỉ số <code>200 × 0.360 ÷ 0.480</code>). <b>Kiểm tra biên đơn điệu:</b> Vì mẫu thử có độ hấp thụ thấp hơn mẫu chuẩn (<code>0.360 &lt; 0.480</code>, màu tím nhạt hơn) nên nồng độ bắt buộc thỏa mãn <code>0 &lt; cₓ &lt; 200 μM</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Với mẫu dung dịch <code>KMnO₄ 150 μM</code> có độ hấp thụ quang <code>Aₓ = 0.360</code> vừa xác định ở Bài 1, hãy tính độ truyền qua ánh sáng <code>T(%) = (I ÷ I₀) × 100%</code> và suy ra bao nhiêu phần trăm cường độ chùm tia sáng lục <code>525 nm</code> đã bị các ion <code>MnO₄⁻</code> trong cuvette <b>hấp thụ giữ lại</b>!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính độ truyền qua từ độ hấp thụ quang Aₓ = 0.360:</b> Theo định nghĩa <code>A = −log₁₀(T)</code> với <code>T = I ÷ I₀</code>, suy ra <code>T = 10<sup>−0.360</sup> ≈ 0.4365</code> (tức <code>43.65%</code> ánh sáng đi xuyên qua dung dịch).</li><li><b>Phần trăm cường độ ánh sáng bị hấp thụ:</b> Bỏ qua tán xạ và phản xạ thành cuvette, bảo toàn năng lượng chùm sáng cho <code>%I<sub>hấp thụ</sub> = 100% − %T</code>.</li></ul><div class="math-block">T(%) = 10<sup>−0.360</sup> × 100% ≈ <b>43.65%</b> &nbsp;;&nbsp; %I<sub>hấp thụ</sub> = 100% − 43.65% = <b>56.35%</b></div><p><b>Kiểm chứng hóa học:</b> Hợp lý hoàn toàn về mặt vật lý: ở chuẩn <code>A = 0.301</code> dung dịch hấp thụ <code>50%</code> ánh sáng, nên ở <code>Aₓ = 0.360 &gt; 0.301</code> phần ánh sáng bị giữ lại phải lớn hơn <code>50%</code> (<code>56.35%</code>).</p>'
        },
        2: {
          howToThinkHtml: 'Phản xạ sống còn khi đề bài quang phổ cho dữ kiện dưới dạng <b>Độ truyền qua <code>T(%) = I / I₀</code></b>: tuyệt đối nghiêm cấm dùng quy tắc tam suất cộng/nhân tuyến tính trên <code>T</code>! Đại lượng tỉ lệ thuận với bề dày <code>l</code> là <code>A = −log₁₀(T)</code>, nghĩa là trên thang <code>T</code> mỗi lớp dung dịch <code>1.00 cm</code> hoạt động theo <b>quy luật lũy thừa nhân</b>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa suy giảm hàm mũ Bouguer–Lambert:</b> Cùng một dung dịch phức <code>Cu²⁺</code> đo ở cùng bước sóng đơn sắc (bỏ qua phản xạ thành cuvette) nên <code>ε</code> và <code>c</code> bất biến, kéo theo <code>A₂ ÷ A₁ = l₂ ÷ l₁ = 3.00 ÷ 1.00 = 3</code>; đổi qua định nghĩa lôgarit <code>−log₁₀(T₂) = 3 × [−log₁₀(T₁)]</code> dẫn tới quy luật lũy thừa <code>T₂ = (T₁)<sup>3</sup> = (0.500)<sup>3</sup> = 0.125 = 12.5%</code> (ba lớp <code>1 cm</code> nối tiếp nhau, mỗi lớp cản lại một nửa cường độ tia sáng đi tới nó: <code>100% ⟶ 50% ⟶ 25% ⟶ 12.5%</code>). <b>Kiểm tra biên vật lí:</b> Trên thang truyền qua luôn có <code>0% &lt; T₂ &lt; T₁ = 50.0%</code>, không bao giờ ra giá trị âm hay <code>0%</code> như phép chia/nhân tuyến tính sai lầm.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Giữ nguyên chiếc cuvette dài <code>l₂ = 3.00 cm</code> ở Bài 2, hỏi phải dùng nước cất pha loãng dung dịch phức màu xanh của <code>Cu²⁺</code> đi gấp bao nhiêu lần để độ truyền qua ánh sáng đơn sắc tăng từ <code>12.5%</code> lên đạt đúng mức <code>T₃ = 70.71%</code> (tức <code>T₃ = 2<sup>−0.5</sup> = 1 ÷ √2</code>)?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Liên hệ tỉ số độ hấp thụ quang với hệ số pha loãng F:</b> Giữ cố định cuvette <code>l₂ = 3.00 cm</code> và bước sóng đo, định luật Beer–Lambert <code>A = ε·l₂·c</code> cho hệ số pha loãng <code>F = c₂ ÷ c₃ = A₂ ÷ A₃ = log₁₀(T₂) ÷ log₁₀(T₃)</code>.</li><li><b>Biến đổi chính xác theo cơ số 2:</b> Ta có <code>T₂ = 12.5% = 1/8 = 2<sup>−3</sup></code> và <code>T₃ = 70.71% = 1/√2 = 2<sup>−0.5</sup></code>.</li></ul><div class="math-block">F = <span class="m-frac"><span class="num">c₂</span><span class="den">c₃</span></span> = <span class="m-frac"><span class="num">−log₁₀(2<sup>−3</sup>)</span><span class="den">−log₁₀(2<sup>−0.5</sup>)</span></span> = <span class="m-frac"><span class="num">3 · log₁₀ 2</span><span class="den">0.5 · log₁₀ 2</span></span> = <b>6.0 lần</b></div><p><b>Kiểm chứng hóa học:</b> Thử lại lũy thừa truyền qua: khi nồng độ giảm <code>6</code> lần thì <code>T₃ = (T₂)<sup>1/6</sup> = (0.125)<sup>1/6</sup> = 0.7071 = 70.71%</code> trùng khít tuyệt đối!</p>'
        },
        3: {
          howToThinkHtml: 'Trước quy trình phân tích thực nghiệm qua nhiều bình định mức, hãy vẽ sơ đồ truy ngược dòng chảy số mol từ máy đo về mẫu rắn: từ <code>A</code> tìm nồng độ <code>c₂</code> ở Bình 2 ⟶ nhân <b>hệ số pha loãng <code>(100.0 ÷ 25.0 = 4)</code></b> khôi phục nồng độ <code>c₁</code> ở Bình 1 ⟶ nhân toàn bộ thể tích <b>Bình 1 (<code>0.2500 L</code>)</b> để gom đủ 100% số mol nguyên tố <code>Mn</code> của mẫu thép!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn pha loãng nối tiếp &amp; nguyên tố Mn:</b> Phản ứng oxi hóa bằng <code>KIO₄</code> dư chuyển định lượng 100% <code>Mn</code> trong <code>0.550 g</code> thép thành <code>MnO₄⁻</code> theo tỉ lệ <code>1 : 1</code> và việc pha loãng 4 lần đưa mật độ quang từ <code>0.960</code> về vùng tuyến tính đẹp <code>A = 0.240</code>; từ <code>c₂ = 0.240 ÷ (2400 × 1.00) = 1.00 × 10⁻⁴ M</code> suy ra <code>c₁ = 4.00 × 10⁻⁴ M</code> và tổng <code>n(Mn) = c₁ × V₁ = 1.00 × 10⁻⁴ mol</code>, nhân nguyên tử khối <code>M(Mn) = 55.0 g/mol</code> (không nhân <code>M(KMnO₄)</code>!) được <code>5.50 mg Mn</code> trên <code>550 mg</code> thép, tức <code>1.00%</code>. <b>Kiểm tra biên thể tích tương đương:</b> Tích <code>V<sub>eq</sub> = 0.2500 × (100 ÷ 25) = 1.000 L</code> cho thẳng <code>n(Mn) = c₂ × 1.000 L</code>.',
          extensionHtml: '<b>Bài toán mở rộng thực nghiệm từ Bài 3:</b> Trong quy trình chuẩn <i>RSC Schools’ Analyst</i> phân tích mangan trong thép bằng phương pháp đo quang <code>MnO₄⁻</code> với chất oxi hóa <code>KIO₄</code>, vì sao các nhà hóa phân tích bắt buộc phải thêm axit photphoric <code>H₃PO₄</code> vào dung dịch mẫu thép giàu sắt (chứa <code>~98–99% Fe³⁺</code> có màu vàng nâu)?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Khử nhiễu màu nền của Fe³⁺ (chiếm ~98–99% mẫu thép):</b> Dung dịch hòa tan thép trong <code>HNO₃</code> chứa lượng lớn ion <code>Fe³⁺(aq)</code> có màu vàng nâu gây hấp thụ nền; thêm <code>H₃PO₄</code> khóa <code>Fe³⁺</code> thành phức photphat bền <b>hoàn toàn không màu</b> (như <code>[Fe(HPO₄)₂]⁻</code>).</li><li><b>Ổn định hóa học phép oxi hóa bằng KIO₄:</b> Sự tạo phức hạ thế oxi hóa của <code>Fe³⁺/Fe²⁺</code> và ngăn kết tủa sắt(III) periodat cũng như kết tủa <code>MnO₂</code>.</li></ul><div class="math-block">Fe³⁺(vàng nâu) + 2H₃PO₄ <span class="chem-arrow"><span class="arr">⇌</span></span> <b>[Fe(HPO₄)₂]⁻ (không màu)</b> + 4H⁺ &nbsp;(triệt tiêu nhiễu quang học ở 525 nm)</div><p><b>Kiểm chứng hóa học:</b> Nhờ <code>H₃PO₄</code> làm trong suốt nền sắt, độ hấp thụ đo ở <code>525 nm</code> chỉ phản ánh thuần túy nồng độ của ion màu tím <code>MnO₄⁻</code> tuân theo định luật Beer–Lambert.</p>'
        },
        4: {
          howToThinkHtml: 'Khi hai phẩm màu <code>X</code> và <code>Y</code> cùng hòa tan trong một dung dịch mà không phản ứng hóa học với nhau, các đuôi phổ hấp thụ chồng lấn lên nhau nên một bước sóng đơn lẻ không thể tách riêng từng chất — hãy áp dụng nguyên lý cộng tính Vierordt tại <b>hai bước sóng cực đại <code>420 nm</code> và <code>560 nm</code></b> để lập hệ 2 phương trình tuyến tính 2 ẩn!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa nguyên lý cộng tính độ hấp thụ Vierordt:</b> Hai phẩm màu tồn tại độc lập ở nồng độ loãng (<code>A &lt; 1.0</code>) và thứ nguyên <code>ε (L·mmol⁻¹·cm⁻¹) × l (1.00 cm) × c (mM)</code> tự triệt tiêu hoàn toàn thành đại lượng không đơn vị, lập thành hệ tuyến tính <code>4.00c<sub>X</sub> + 1.00c<sub>Y</sub> = 0.950</code> (tại <code>420 nm</code>) và <code>0.50c<sub>X</sub> + 3.00c<sub>Y</sub> = 0.550</code> (tại <code>560 nm</code>) có định thức <code>D = 12.00 − 0.50 = 11.50 ≠ 0</code>; khử <code>c<sub>Y</sub></code> bằng <code>3 × (1) − (2)</code> cho <code>11.50c<sub>X</sub> = 2.300 ⟹ c<sub>X</sub> = 0.20 mM</code> (và <code>c<sub>Y</sub> = 0.15 mM</code>). <b>Kiểm tra biên chồng lấn phổ:</b> Nghiệm thực <code>0.20 mM</code> nhỏ hơn mức xấp xỉ thô bỏ qua <code>Y</code> là <code>0.950 ÷ 4.00 = 0.2375 mM</code> đúng bằng phần nhiễu nền <code>0.150 ÷ 4.00</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Nếu hai cấu tử màu trong dung dịch là cặp axit – bazơ liên hợp <code>HX ⇌ H⁺ + X⁻</code> có tổng nồng độ ban đầu cố định <code>C₀ = [HX] + [X⁻]</code>, và tại một bước sóng đặc biệt <code>λ<sub>iso</sub></code> hai dạng có hệ số hấp thụ mol bằng hệt nhau <code>ε<sub>HX</sub>(λ<sub>iso</sub>) = ε<sub>X⁻</sub>(λ<sub>iso</sub>) = 2.50 L·mmol⁻¹·cm⁻¹</code> (gọi là <i>điểm đẳng sắc — isosbestic point</i>), hãy chứng minh rằng độ hấp thụ quang đo tại <code>λ<sub>iso</sub></code> hoàn toàn bất biến khi thay đổi <code>pH</code> của dung dịch!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Khai triển định luật cộng tính độ hấp thụ Vierordt tại λ<sub>iso</sub>:</b> Tại bước sóng điểm đẳng sắc nơi <code>ε<sub>HX</sub>(λ<sub>iso</sub>) = ε<sub>X⁻</sub>(λ<sub>iso</sub>) = ε<sub>iso</sub> = 2.50 L·mmol⁻¹·cm⁻¹</code>, đặt nhân tử chung <code>ε<sub>iso</sub> · l</code> ra ngoài tổng nồng độ hai dạng.</li><li><b>Thế phương trình bảo toàn nồng độ phân tích C₀ = [HX] + [X⁻]:</b></li></ul><div class="math-block">A(λ<sub>iso</sub>) = l · ε<sub>HX</sub>[HX] + l · ε<sub>X⁻</sub>[X⁻] = l · ε<sub>iso</sub>([HX] + [X⁻]) = <b>2.50 · l · C₀ = hằng số</b> &nbsp;(độc lập với pH!)</div><p><b>Kiểm chứng hóa học:</b> Thay đổi <code>pH</code> chỉ làm dịch chuyển tỉ lệ giữa <code>[HX]</code> và <code>[X⁻]</code> chứ tổng <code>C₀</code> không đổi; trên thực nghiệm, họ các đường phổ UV–Vis cắt nhau đồng quy tại 1 điểm đẳng sắc chứng tỏ cân bằng chỉ có đúng 2 dạng mà không có chất trung gian thứ ba.</p>'
        }
      }
    }
  };
})();
