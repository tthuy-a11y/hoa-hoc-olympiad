/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO v6.0 — MỞ RỘNG CẤP ĐỘ 1–2 & CẤP ĐỘ 3 PHẦN A
   4 Chuyên Đề Mới (113, 215, 309, 310) × 4 Bài Phân Bậc = 16 Bài Toán Thực Chiến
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

  /* ========================================================================
     CẤP ĐỘ 1 — CHUYÊN ĐỀ 113: NỒNG ĐỘ MOL (C_M), CẦU NỐI C% ↔ C_M & PHA CHẾ
     ======================================================================== */
  window.COMPILED_LEVEL_1 = (window.COMPILED_LEVEL_1 || []).concat([
    {
      id: 113,
      grade: 1,
      domain: 'analyt',
      curriculumRank: 7.5,
      traditions: ['vn', 'uk_eu', 'us'],
      topic: 'Chuyên đề 13: Nồng Độ Mol (C_M), Cầu Nối C% ↔ C_M Theo Khối Lượng Riêng D & Pha Chế Bình Định Mức',
      shortTitle: 'Nồng Độ Mol (C_M), Cầu Nối C% ↔ C_M Theo Khối Lượng Riêng D & Pha Chế Bình Định Mức',
      title: 'Chuyển Đổi Nồng Độ Phần Trăm Sang Nồng Độ Mol Cho Chai Axit H₂SO₄ Đặc 98%',
      exam: 'KHTN Lớp 7–8 Trọng Tâm, UKChO Foundation & USNCO Laboratory Basics',
      stars: 2,
      vizId: 'chem_113_molar_dilute',
      vizTitle: 'Phòng Pha Chế Bình Định Mức, Cầu Nối Khối Lượng Riêng C% ↔ C_M & Đường Chéo Thể Tích',
      vizGuideHtml: 'Điều chỉnh nồng độ phần trăm C%, khối lượng riêng D hoặc thể tích bình định mức để quan sát sự chuyển đổi trực quan giữa khối lượng dung dịch và số mol chất tan trong 1 Lít.',
      answerUnit: 'M',
      answerTolerance: { value: 18.4, relTol: 0.004, absTol: 0.05 },
      answerPlaceholder: 'Nhập nồng độ mol C_M của chai H₂SO₄ đặc (M)...',
      acceptedAnswers: ['18.4', '18,4', '18.40'],
      statementHtml:
        '<p>Trong tủ hút hóa chất của phòng thí nghiệm, nhãn trên một chai axit sunfuric <code>H₂SO₄</code> đặc thương phẩm ghi rõ nồng độ phần trăm khối lượng <code>C% = 98.0%</code> và khối lượng riêng ở <code>20 °C</code> là <code>D = 1.84 g/mL</code> (cho khối lượng mol phân tử <code>M(H₂SO₄) = 98.0 g/mol</code>).</p>' +
        '<p>Tính nồng độ mol <code>C<sub>M</sub></code> của dung dịch <code>H₂SO₄</code> đặc trong chai (theo đơn vị <code>M</code>).</p>',
      hints: [
        'Nồng độ mol <code>C<sub>M</sub></code> là số mol chất tan <code>H₂SO₄</code> có trong đúng <code>1.00 L = 1000 mL</code> dung dịch. Hãy xét một mẫu chuẩn gồm đúng <code>1000 mL</code> dung dịch axit đặc này!',
        'Dùng khối lượng riêng <code>D = 1.84 g/mL</code> để tính khối lượng của <code>1000 mL</code> dung dịch (<code>m<sub>dd</sub> = 1000 × 1.84 = 1840 g</code>), sau đó nhân với <code>98.0%</code> để tìm khối lượng <code>H₂SO₄</code> nguyên chất.',
        'Chia khối lượng <code>H₂SO₄</code> nguyên chất cho <code>M = 98.0 g/mol</code> (hoặc dùng thẳng công thức cầu nối <code>C<sub>M</sub> = 10 × D × C% ÷ M</code>) để nhận xét sự triệt tiêu đẹp của thừa số <code>98.0</code>!'
      ],
      thinkingHtml:
        '<p><b>Giải nghĩa bản chất từ gốc:</b> Hai loại nồng độ phổ biến nhất trong phòng thí nghiệm nhìn cùng một dung dịch qua hai hệ quy chiếu khác nhau: <code>C%</code> đo <i>số gam chất tan trong 100 gam dung dịch</i> (quy chiếu theo khối lượng cân), còn <code>C<sub>M</sub></code> đo <i>số mol chất tan trong 1 Lít = 1000 mL dung dịch</i> (quy chiếu theo thể tích bình định mức/pipet). Chiếc cầu vật lí duy nhất nối "gam dung dịch" với "mililít dung dịch" chính là <b>khối lượng riêng <code>D</code> (<code>g/mL</code>)</b>! Sai lầm phổ biến nhất của học sinh mới học là đánh đồng <code>1000 mL</code> axit đặc nặng <code>1000 g</code> như nước cất — thực tế axit sunfuric đặc sánh như dầu và nặng gấp <code>1.84</code> lần nước.</p>' +
        '<ol>' +
          '<li><b>Mở khóa 1 (Chuẩn hóa thể tích 1.00 L = 1000 mL dung dịch):</b> Xét đúng <code>1.00 L</code> dung dịch giúp số mol <code>n(H₂SO₄)</code> tìm được chính là giá trị nồng độ mol <code>C<sub>M</sub></code> theo định nghĩa <code>C<sub>M</sub> = n ÷ 1.00</code>.</li>' +
          '<li><b>Mở khóa 2 (Đi qua cầu khối lượng riêng sang khối lượng chất tan):</b> Từ <code>V<sub>dd</sub> = 1000 mL</code> suy ra <code>m<sub>dd</sub> = 1000 × 1.84 = 1840 g</code>, rồi tách phần chất tan <code>m<sub>ct</sub> = 1840 × 98.0%</code>.</li>' +
          '<li><b>Mở khóa 3 (Triệt tiêu phân số đại số trước khi bấm máy):</b> Để nguyên biểu thức <code>(1840 × 0.980) ÷ 98.0</code> giúp rút gọn cặp <code>98.0</code> ngay lập tức, trả về kết quả chính xác tuyệt đối <code>18.4 M</code>.</li>' +
        '</ol>',
      solutions: [
        {
          tab: 'Cách 1: Chuẩn hóa 1 Lít dung dịch ★',
          title: 'Xét mẫu chuẩn 1.00 L = 1000 mL dung dịch từ định nghĩa gốc để không bao giờ quên hệ số 10',
          bodyHtml:
            '<p><b>Bước 1 (Tóm tắt dữ kiện nhãn hóa chất &amp; Chọn mẫu thể tích chuẩn V = 1.00 L):</b></p>' +
            '<ul>' +
              '<li>Nồng độ phần trăm của dung dịch axit đặc: <code>C% = 98.0%</code>; khối lượng riêng: <code>D = 1.84 g/mL</code>; khối lượng mol chất tan: <code>M(H₂SO₄) = 98.0 g/mol</code>.</li>' +
              '<li>Vì nồng độ là đại lượng cường độ không phụ thuộc vào lượng mẫu lấy ra, ta xét một mẫu chuẩn có thể tích đúng bằng <code>V<sub>dd</sub> = 1.00 L = 1000 mL</code> dung dịch <code>H₂SO₄</code> đặc.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Quy bài toán về việc tìm số mol <code>H₂SO₄</code> chứa trong đúng <code>1000 mL</code> (<code>1.00 L</code>) dung dịch.</p>' +
            '<p><b>Bước 2 (Tính khối lượng dung dịch m<sub>dd</sub> và khối lượng H₂SO₄ nguyên chất m<sub>ct</sub>):</b> Áp dụng công thức khối lượng riêng <code>m<sub>dd</sub> = V<sub>dd</sub> × D</code> (chú ý đồng bộ đơn vị <code>mL</code> với <code>g/mL</code>), sau đó nhân với <code>C% = 98.0%</code>:</p>' +
            '<div class="math-block">m<sub>dd</sub> = 1000 mL × 1.84 g/mL = 1840 g ⟹ m(H₂SO₄) = 1840 g × ' + H.frac('98.0', '100') + ' = 1803.2 g</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Trong <code>1.00 L</code> axit đặc nặng <code>1840 g</code> có chứa <code>1803.2 g H₂SO₄</code> nguyên chất (và chỉ có <code>36.8 g H₂O</code>).</p>' +
            '<p><b>Bước 3 (Tính số mol chất tan H₂SO₄ &amp; Suy ra nồng độ mol C<sub>M</sub>):</b> Chia khối lượng chất tan cho khối lượng mol <code>M = 98.0 g/mol</code> rồi chia cho thể tích <code>V<sub>dd</sub> = 1.00 L</code>:</p>' +
            '<div class="math-block">n(H₂SO₄) = ' + H.frac('1803.2 g', '98.0 g/mol') + ' = 18.40 mol ⟹ C<sub>M</sub> = ' + H.frac('18.40 mol', '1.00 L') + ' = 18.4 M</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Nồng độ mol của dung dịch <code>H₂SO₄</code> đặc <code>98.0%</code> trong chai bằng chính xác <code>18.4 M</code>.</p>' +
            '<p><b>Bước 4 (Kiểm chứng chuẩn sổ tay phòng thí nghiệm &amp; Ý nghĩa an toàn hóa chất):</b></p>' +
            '<ul>' +
              '<li><b>Đối chiếu chuẩn thực nghiệm:</b> Mọi sổ tay Hóa phân tích quốc tế (CRC / Merck) đều niêm yết <code>H₂SO₄</code> đặc thương phẩm <code>98% (D = 1.84 g/mL)</code> có nồng độ chuẩn <code>18.4 M</code> (tương đương nồng độ đương lượng <code>36.8 N</code>).</li>' +
              '<li><b>Nguyên tắc an toàn:</b> Với nồng độ khổng lồ <code>18.4 M</code>, khi pha loãng bắt buộc phải <b>rót từ từ axit đặc vào nước</b> và khuấy đều, tuyệt đối không làm ngược lại!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Giá trị <code>18.4 M</code> khớp tuyệt đối cả về mặt đại số lẫn chuẩn hóa chất thực nghiệm.</p>'
        },
        {
          tab: 'Cách 2: Công thức cầu nối 10·D·C%/M',
          title: 'Chứng minh và áp dụng đẳng thức chuyển đổi nhanh C_M = (10 × D × C%) ÷ M',
          bodyHtml:
            '<p><b>Bước 1 (Thiết lập công thức cầu nối tổng quát kèm kiểm tra thứ nguyên):</b></p>' +
            '<ul>' +
              '<li>Xét thể tích bất kỳ <code>V</code> (đơn vị: <code>L</code>) dung dịch, đổi sang mililít là <code>1000 × V</code> (<code>mL</code>) để khớp với đơn vị của <code>D</code> (<code>g/mL</code>).</li>' +
              '<li>Khối lượng dung dịch là <code>m<sub>dd</sub> = 1000 · V · D</code> (<code>g</code>), nên khối lượng chất tan là <code>m<sub>ct</sub> = 1000 · V · D · (C% ÷ 100) = 10 · V · D · C%</code> (<code>g</code>, trong đó <code>C%</code> lấy con số phần trăm từ <code>0</code> đến <code>100</code>).</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Khối lượng chất tan trong <code>V</code> lít dung dịch luôn bằng <code>m<sub>ct</sub> = 10 · V · D · C%</code>.</p>' +
            '<p><b>Bước 2 (Rút gọn thể tích V để thu công thức cầu nối kinh điển):</b> Thay <code>n = m<sub>ct</sub> ÷ M</code> vào định nghĩa <code>C<sub>M</sub> = n ÷ V</code>, đại lượng <code>V</code> ở tử và mẫu tự triệt tiêu hoàn toàn:</p>' +
            '<div class="math-block">C<sub>M</sub> = ' + H.frac('n', 'V') + ' = ' + H.frac('10 · V · D · C%', 'M · V') + ' = ' + H.frac('10 × D × C%', 'M') + '</div>' +
            '<p>(Ghi nhớ nguồn gốc hệ số <code>10</code>: chính là tỉ số đổi đơn vị <code>1000 mL/L ÷ 100% = 10</code>!).</p>' +
            '<p>✅ <b>Chốt Bước 2:</b> Chứng minh chặt chẽ công thức cầu nối hai chiều <code>C<sub>M</sub> = (10 × D × C%) ÷ M</code>.</p>' +
            '<p><b>Bước 3 (Thay số và rút gọn trực tiếp thừa số chung 98.0):</b> Thay <code>D = 1.84</code>, <code>C% = 98.0</code> (lưu ý không bấm thêm dấu <code>%</code> trên máy tính!) và <code>M = 98.0</code>:</p>' +
            '<div class="math-block">C<sub>M</sub> = ' + H.frac('10 × 1.84 × 98.0', '98.0') + ' = 10 × 1.84 = 18.4 M</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Nhờ sự trùng hợp lý thú giữa <code>C% = 98.0</code> và <code>M(H₂SO₄) = 98.0</code>, ta tính nhẩm ngay trong 1 giây ra <code>C<sub>M</sub> = 18.4 M</code>.</p>' +
            '<p><b>Bước 4 (Kiểm tra chiều nghịch từ C<sub>M</sub> về lại C%):</b></p>' +
            '<ul>' +
              '<li><b>Đảo công thức kiểm chứng:</b> <code>C% = (C<sub>M</sub> × M) ÷ (10 × D) = (18.4 × 98.0) ÷ (10 × 1.84) = 98.0%</code> (khớp 100%).</li>' +
              '<li><b>Mẹo chống nhầm đơn vị D:</b> Công thức dùng hệ số <code>10</code> khi <code>D</code> tính bằng <code>g/mL</code> (hoặc <code>g/cm³</code>, <code>kg/L</code>); nếu đề cho <code>D</code> theo <code>kg/m³</code> (ví dụ <code>1840 kg/m³</code>) thì phải đổi về <code>1.84 g/mL</code> trước!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Làm chủ hoàn toàn công cụ chuyển đổi hai chiều <code>C% ↔ C<sub>M</sub></code> cho mọi bài toán dung dịch.</p>'
        },
        {
          tab: 'Cách 3: Chuẩn hóa 1 mol chất tan',
          title: 'Xét lượng dung dịch chứa đúng 1.00 mol H₂SO₄ (98.0 g) để tìm thể tích mol dung dịch',
          bodyHtml:
            '<p><b>Bước 1 (Chọn mẫu chuẩn chứa đúng n = 1.00 mol chất tan H₂SO₄):</b></p>' +
            '<ul>' +
              '<li>Thay vì cố định thể tích dung dịch như Cách 1, ta cố định lượng chất tan đúng bằng <code>n(H₂SO₄) = 1.00 mol</code>, ứng với khối lượng chất tan cực tròn <code>m(H₂SO₄) = 1.00 × 98.0 = 98.0 g</code>.</li>' +
              '<li>Mục tiêu là tìm xem <code>1.00 mol H₂SO₄</code> này chiếm thể tích bao nhiêu Lít dung dịch <code>V<sub>dd</sub></code>.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Chuẩn hóa <code>n = 1.00 mol</code> ứng với <code>m<sub>ct</sub> = 98.0 g H₂SO₄</code>.</p>' +
            '<p><b>Bước 2 (Tính khối lượng dung dịch m<sub>dd</sub> chứa 1.00 mol H₂SO₄):</b> Vì chất tan chiếm đúng <code>C% = 98.0%</code> khối lượng dung dịch, khối lượng dung dịch tương ứng là một con số nguyên tuyệt đẹp:</p>' +
            '<div class="math-block">m<sub>dd</sub> = ' + H.frac('m(H₂SO₄)', 'C%') + ' = ' + H.frac('98.0 g', '98.0%') + ' = 100.0 g</div>' +
            '<p>(Phát hiện vàng cần nhớ suốt cấp THCS–THPT: <b>cứ <code>100.0 g</code> dung dịch <code>H₂SO₄ 98.0%</code> luôn chứa đúng <code>1.00 mol H₂SO₄</code></b>!).</p>' +
            '<p>✅ <b>Chốt Bước 2:</b> Đúng <code>100.0 g</code> dung dịch axit đặc chứa tròn <code>1.00 mol H₂SO₄</code>.</p>' +
            '<p><b>Bước 3 (Đổi 100.0 g dung dịch sang thể tích Lít qua D = 1.84 g/mL &amp; Tính C<sub>M</sub>):</b> Chia khối lượng dung dịch cho <code>D</code> để ra mililít, đổi sang Lít rồi lấy nghịch đảo:</p>' +
            '<div class="math-block">V<sub>dd</sub> = ' + H.frac('100.0 g', '1.84 g/mL') + ' mL = ' + H.frac('0.100', '1.84') + ' L ⟹ C<sub>M</sub> = ' + H.frac('1.00 mol', 'V<sub>dd</sub>') + ' = ' + H.frac('1.84', '0.100') + ' = 18.4 M</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Không cần nhân số lớn bốn chữ số, phép nghịch đảo cho thẳng <code>C<sub>M</sub> = 18.4 M</code>.</p>' +
            '<p><b>Bước 4 (Ứng dụng thực hành lấy thể tích axit đặc bằng ống đong/pipet):</b></p>' +
            '<ul>' +
              '<li><b>Ý nghĩa thực hành:</b> Cách 3 cho biết thể tích chứa <code>1.00 mol H₂SO₄</code> là <code>100.0 ÷ 1.84 ≈ 54.35 mL</code>. Nhờ đó khi cần lấy <code>0.100 mol H₂SO₄</code> mà không muốn đặt axit đặc ăn mòn lên cân điện tử, kỹ thuật viên chỉ cần đong đúng <code>5.43 mL</code>!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Cả 3 cách tiếp cận độc lập đều hội tụ về đáp số duy nhất <code>18.4 M</code>.</p>'
        }
      ],
      finalAnswerHtml: 'Nồng độ mol <code>C<sub>M</sub></code> của dung dịch <code>H₂SO₄</code> đặc <code>98.0%</code> (<code>D = 1.84 g/mL</code>) bằng <code>18.4 M</code>.',
      answerCalcHtml: '<code>C<sub>M</sub> = (10 × D × C%) ÷ M = (10 × 1.84 × 98.0) ÷ 98.0 = 18.4 M</code>.',
      answerVerifyHtml: 'Trong <code>1.00 L = 1000 mL</code> dung dịch có <code>m<sub>dd</sub> = 1840 g</code>, chứa <code>18.4 mol × 98.0 g/mol = 1803.2 g H₂SO₄</code>; kiểm tra <code>C% = (1803.2 ÷ 1840) × 100% = 98.0%</code> (khớp 100%).',
      trapHtml:
        '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy đơn vị thường gặp khi chuyển đổi C% ↔ C_M</div>' +
        '<ul>' +
          '<li><b>Bẫy 1 (Bấm thừa phím % khi đã dùng hệ số 10 trong công thức 10·D·C%/M):</b> Hệ số <code>10 = 1000 ÷ 100</code> đã chia sẵn cho <code>100%</code> rồi; nếu bạn thay <code>0.98</code> thay vì <code>98.0</code> sẽ bị giảm mất 100 lần (ra đáp số sai <code>0.184 M</code>)!</li>' +
          '<li><b>Bẫy 2 (Quên nhân khối lượng riêng D = 1.84 g/mL, coi 1 Lít dung dịch nặng 1000 g như nước):</b> Tính nhầm <code>m<sub>dd</sub> = 1000 g ⟹ n = 980 ÷ 98 = 10.0 mol</code> (ra đáp số sai <code>10.0 M</code>).</li>' +
          '<li><b>Bẫy 3 (Chia ngược cho D thay vì nhân với D khi tính m<sub>dd</sub>):</b> Đảo nhầm công thức <code>m = V ÷ D = 1000 ÷ 1.84 ≈ 543.5 g</code> dẫn tới đáp số sai <code>5.43 M</code>.</li>' +
        '</ul>',
      mindsetHtml: '<p><b>Tư duy cốt lõi:</b> Mối liên hệ giữa nồng độ phần trăm và nồng độ mol luôn đi qua chiếc cầu khối lượng riêng <code>D (g/mL)</code>: <code>C<sub>M</sub> = (10 × D × C%) ÷ M</code> — và nếu lỡ quên hệ số <code>10</code>, chỉ cần xét <code>1000 mL</code> dung dịch từ định nghĩa gốc là khôi phục được ngay trong 5 giây!</p>',

      exam2: {
        title: 'Cân Tinh Thể Ngậm Nước CuSO₄·5H₂O Pha Dung Dịch Chuẩn Trong Bình Định Mức 250 mL',
        exam: 'Thực Hành Hóa Học THCS, IJSO Lab Prep & UKChO Practical',
        twistSummary: 'Chất đem cân là tinh thể hiđrat CuSO₄·5H₂O (M = 250.0 g/mol) nhưng nồng độ dung dịch sau khi hòa tan lại tính theo chất tan khan CuSO₄, buộc phải bảo toàn số mol gốc đồng(II) sunfat.',
        answerUnit: 'g',
        answerTolerance: { value: 12.5, relTol: 0.004, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng tinh thể CuSO₄·5H₂O cần cân (g)...',
        acceptedAnswers: ['12.5', '12,5', '12.50'],
        statementHtml:
          '<p>Trong bài thực hành pha chế dung dịch chuẩn bằng bình định mức có vạch ngấn ở cổ bình, một học sinh cần pha chính xác <code>250.0 mL</code> dung dịch <code>CuSO₄ 0.200 M</code> từ lọ tinh thể phèn xanh ngậm nước <code>CuSO₄·5H₂O</code> tinh khiết (cho <code>Cu = 64, S = 32, O = 16, H = 1</code> nên khối lượng mol tinh thể bằng <code>M = 250.0 g/mol</code>) và nước cất.</p>' +
          '<p>Tính khối lượng tinh thể <code>CuSO₄·5H₂O</code> cần cân để hòa tan vào bình định mức (theo đơn vị <code>g</code>).</p>',
        hints: [
          'Đổi thể tích bình định mức sang chuẩn Lít (<code>V = 250.0 mL = 0.2500 L</code>) để tính số mol chất tan <code>CuSO₄</code> cần có trong bình: <code>n(CuSO₄) = C<sub>M</sub> × V</code>.',
          'Khi thả tinh thể <code>CuSO₄·5H₂O</code> vào nước, <code>5</code> phân tử nước kết tinh tách ra hòa nhập vào dung môi nước, còn cứ <code>1 mol</code> tinh thể <code>CuSO₄·5H₂O</code> cung cấp đúng <code>1 mol CuSO₄</code> tan!',
          'Nhân số mol tinh thể <code>CuSO₄·5H₂O</code> với khối lượng mol của cả tinh thể ngậm nước (<code>250.0 g/mol</code>, tuyệt đối không nhân <code>160.0 g/mol</code> của muối khan!).'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Trong phòng thí nghiệm thực tế, muối đồng(II) sunfat thương phẩm hầu như luôn tồn tại ở dạng tinh thể màu xanh lam <code>CuSO₄·5H₂O</code> chứ không phải bột trắng <code>CuSO₄</code> khan dễ hút ẩm. Khi hòa vào bình định mức rồi châm nước cất đến đúng vạch <code>250.0 mL</code>, các phân tử <code>H₂O</code> kết tinh trở thành một phần của dung môi và không làm lệch thể tích cuối (vì bình định mức chốt tổng thể tích dung dịch sau cùng đúng bằng <code>250.0 mL</code>!). Nhưng trên đĩa cân điện tử ban đầu, quả cân đang cân <b>cả muối lẫn 5 phân tử nước kết tinh</b> đi kèm, nên khối lượng cần cân bắt buộc tính theo <code>M(CuSO₄·5H₂O) = 250.0 g/mol</code>.</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Khóa số mol chất tan CuSO₄ trong bình định mức 250.0 mL):</b> Đổi <code>V = 0.2500 L</code>, suy ra <code>n(CuSO₄) = 0.200 × 0.2500 = 0.0500 mol</code>.</li>' +
            '<li><b>Mở khóa 2 (Bảo toàn nguyên tố Đồng / gốc CuSO₄ tỉ lệ 1 : 1):</b> Mỗi đơn vị công thức <code>CuSO₄·5H₂O</code> chứa đúng <code>1</code> phân tử <code>CuSO₄</code>, nên <code>n(CuSO₄·5H₂O) = n(CuSO₄) = 0.0500 mol</code>.</li>' +
            '<li><b>Mở khóa 3 (Nhân khối lượng mol hiđrat 250.0 g/mol):</b> Lấy <code>0.0500 × 250.0 = 12.5 g</code> (trong đó gồm <code>8.00 g CuSO₄</code> chất tan và <code>4.50 g H₂O</code> kết tinh).</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Đổi thể tích bình định mức sang đơn vị Lít &amp; Tính số mol CuSO₄ cần pha):</b></p>' +
          '<ul>' +
            '<li>Dung tích bình định mức chuẩn: <code>V = 250.0 mL = 0.2500 L</code>; nồng độ dung dịch đích cần đạt: <code>C<sub>M</sub>(CuSO₄) = 0.200 M</code>.</li>' +
            '<li>Số mol chất tan <code>CuSO₄</code> phải có mặt trong <code>0.2500 L</code> dung dịch là:</li>' +
          '</ul>' +
          '<div class="math-block">n(CuSO₄) = C<sub>M</sub> × V = 0.200 mol/L × 0.2500 L = 0.0500 mol</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Bình định mức <code>250.0 mL</code> cần chứa chính xác <code>0.0500 mol</code> chất tan <code>CuSO₄</code>.</p>' +
          '<p><b>Bước 2 (Áp dụng Bảo toàn nguyên tố Đồng giữa tinh thể hiđrat và dung dịch):</b> Khi hòa tan tinh thể phèn xanh vào nước theo quá trình <code>CuSO₄·5H₂O(r)</code> ' + H.rxn('H₂O') + ' <code>CuSO₄(dd) + 5H₂O(l)</code>, toàn bộ lượng <code>CuSO₄</code> trong dung dịch đều do tinh thể cung cấp theo tỉ lệ mol <code>1 : 1</code>:</p>' +
          '<div class="math-block">n(CuSO₄·5H₂O) = n(CuSO₄) = 0.0500 mol</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Số mol tinh thể <code>CuSO₄·5H₂O</code> cần lấy trên cân bằng đúng <code>0.0500 mol</code>.</p>' +
          '<p><b>Bước 3 (Tính khối lượng tinh thể CuSO₄·5H₂O cần cân):</b> Kiểm tra lại khối lượng mol tinh thể ngậm nước: <code>M(CuSO₄·5H₂O) = (64.0 + 32.0 + 4 × 16.0) + 5 × 18.0 = 160.0 + 90.0 = 250.0 g/mol</code>. Khối lượng tinh thể cần cân là:</p>' +
          '<div class="math-block">m(CuSO₄·5H₂O) = 0.0500 mol × 250.0 g/mol = 12.50 g = 12.5 g</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Cần cân chính xác <code>12.5 g</code> tinh thể <code>CuSO₄·5H₂O</code>.</p>' +
          '<p><b>Bước 4 (Quy trình thao tác bình định mức chuẩn thực hành &amp; Kiểm chứng):</b></p>' +
          '<ul>' +
            '<li><b>Thao tác phòng thí nghiệm chuẩn:</b> Cân <code>12.50 g CuSO₄·5H₂O</code> vào cốc mỏ, hòa tan bằng khoảng <code>100 mL</code> nước cất, rót qua phễu vào bình định mức <code>250.0 mL</code>, tráng sạch cốc và phễu vào bình, cuối cùng dùng ống nhỏ giọt thêm nước cất cho mặt khum dưới chạm đúng vạch <code>250.0 mL</code> rồi đậy nút lắc đều!</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Khối lượng <code>12.5 g</code> đảm bảo nồng độ dung dịch sau khi định mức đạt chuẩn <code>0.200 M</code>.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Tính khối lượng chất tan khan CuSO₄ thực chất cần có):</b> Với <code>n(CuSO₄) = 0.0500 mol</code> và khối lượng mol muối khan <code>M(CuSO₄) = 160.0 g/mol</code>, khối lượng muối khan nguyên chất cần đưa vào bình là:</p>' +
          '<div class="math-block">m<sub>khan</sub>(CuSO₄) = 0.0500 mol × 160.0 g/mol = 8.00 g</div>' +
          '<p><b>Bước 2 (Chia cho hàm lượng phần trăm muối khan trong tinh thể phèn xanh):</b> Coi tinh thể <code>CuSO₄·5H₂O</code> như một nguồn chứa <code>%m(CuSO₄) = (160.0 ÷ 250.0) × 100% = 64.0%</code> muối khan (còn <code>36.0%</code> là nước kết tinh):</p>' +
          '<div class="math-block">m(CuSO₄·5H₂O) = ' + H.frac('8.00 g', '64.0%') + ' = ' + H.frac('8.00 g', '0.640') + ' = 12.5 g</div>' +
          '<p><b>Bước 3 (Bóc tách thành phần kiểm chứng):</b> Trong <code>12.50 g</code> tinh thể đem cân có <code>8.00 g CuSO₄</code> (<code>0.0500 mol</code>) và <code>4.50 g H₂O</code> kết tinh (<code>0.250 mol = 5 × 0.0500 mol</code>), hoàn toàn ăn khớp với Cách 1!</p>',
        finalAnswerHtml: 'Khối lượng tinh thể <code>CuSO₄·5H₂O</code> cần cân để pha vào bình định mức <code>250.0 mL</code> là <code>12.5 g</code>.',
        answerCalcHtml: '<code>n(CuSO₄·5H₂O) = n(CuSO₄) = 0.200 × 0.2500 = 0.0500 mol ⟹ m = 0.0500 × 250.0 = 12.5 g</code>.',
        answerVerifyHtml: 'Kiểm tra nồng độ sau định mức: <code>12.5 g ÷ 250.0 g/mol = 0.0500 mol CuSO₄</code> nằm trong tổng thể tích bình định mức <code>0.2500 L ⟹ C<sub>M</sub> = 0.0500 ÷ 0.2500 = 0.200 M</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy thực hành kinh điển khi pha dung dịch từ muối ngậm nước</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Nhân nhầm khối lượng mol muối khan 160.0 g/mol thay vì hiđrat 250.0 g/mol):</b> Tính <code>m = 0.0500 × 160.0 = 8.00 g</code> rồi đem cân <code>8.00 g</code> tinh thể xanh <code>CuSO₄·5H₂O</code> — khi đó dung dịch thực tế bị loãng chỉ còn <code>0.128 M</code> thay vì <code>0.200 M</code>!</li>' +
            '<li><b>Bẫy 2 (Quên đổi thể tích 250.0 mL sang 0.2500 L):</b> Nhân trực tiếp <code>n = 0.200 × 250 = 50 mol</code> làm khối lượng tăng vọt gấp <code>1000</code> lần thành <code>12 500 g</code>.</li>' +
            '<li><b>Bẫy 3 (Trừ nhầm 4.50 mL nước kết tinh khỏi 250.0 mL bình định mức):</b> Tưởng nước kết tinh làm đổi số mol cần cân! Nhớ rằng bình định mức <code>250.0 mL</code> đo <b>thể tích tổng sau cùng của cả dung dịch</b> chứ không phải đong riêng <code>250.0 mL</code> nước đổ thêm vào muối rắn.</li>' +
          '</ul>'
      },

      exam3: {
        title: 'Quy Tắc Đường Chéo Thể Tích Pha Trộn Hai Dung Dịch NaOH Cùng Chất Tan Theo C_M',
        exam: 'Đề Thi HSG KHTN Lớp 7–8 & Olympic Hóa Học THCS',
        twistSummary: 'Pha trộn hai dung dịch cùng chất tan NaOH biết nồng độ mol C_M và tổng thể tích sau trộn 600 mL — đường chéo theo C_M cho trực tiếp tỉ lệ thể tích V₁ : V₂ (khác với đường chéo theo C% cho tỉ lệ khối lượng m₁ : m₂!).',
        answerUnit: 'mL',
        answerTolerance: { value: 400, relTol: 0.003, absTol: 1.0 },
        answerPlaceholder: 'Nhập thể tích V₁ của dung dịch NaOH 0.50 M (mL)...',
        acceptedAnswers: ['400', '400.0', '400,0'],
        statementHtml:
          '<p>Để chuẩn bị dung dịch kiềm cho thí nghiệm chuẩn độ, giáo viên trộn <code>V₁</code> (<code>mL</code>) dung dịch <code>NaOH 0.50 M</code> với <code>V₂</code> (<code>mL</code>) dung dịch <code>NaOH 2.00 M</code> thu được đúng <code>600 mL</code> dung dịch <code>NaOH 1.00 M</code> (coi sự hao hụt thể tích khi pha trộn hai dung dịch loãng là không đáng kể, tức thể tích dung dịch thu được bằng tổng thể tích hai dung dịch đem trộn).</p>' +
          '<p>Tính thể tích <code>V₁</code> của dung dịch <code>NaOH 0.50 M</code> cần dùng (theo đơn vị <code>mL</code>).</p>',
        hints: [
          'Tổng thể tích hai dung dịch đem trộn cho phương trình thứ nhất: <code>V₁ + V₂ = 600</code> (<code>mL</code>).',
          'Bảo toàn số mol chất tan <code>NaOH</code> trước và sau khi trộn (có thể tính gọn theo đơn vị milimol <code>mmol = M × mL</code>): <code>0.50 × V₁ + 2.00 × V₂ = 1.00 × 600</code>.',
          'Giải hệ hai phương trình bậc nhất (hoặc áp dụng Quy tắc đường chéo thể tích <code>V₁ ÷ V₂ = (2.00 − 1.00) ÷ (1.00 − 0.50) = 2 ÷ 1</code>) để tìm nhanh <code>V₁</code>!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Khi trộn hai dung dịch của cùng một chất tan không phản ứng hóa học với nhau, tổng số hạt chất tan <code>NaOH</code> được bảo toàn tuyệt đối: <code>n₁ + n₂ = n<sub>sau</sub></code>. Nhìn vào nồng độ đích <code>C = 1.00 M</code> nằm giữa <code>C₁ = 0.50 M</code> (cách <code>0.50 M</code>) và <code>C₂ = 2.00 M</code> (cách <code>1.00 M</code>), trực giác đòn bẩy cho thấy ngay: nồng độ sau trộn nghiêng gần về phía dung dịch loãng <code>0.50 M</code> gấp <b>2 lần</b> so với dung dịch đặc <code>2.00 M</code>, nghĩa là thể tích <code>V₁</code> phải lớn gấp đôi thể tích <code>V₂</code>!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Đồng bộ đơn vị mL và milimol cực gọn):</b> Không cần đổi <code>600 mL</code> sang <code>0.600 L</code> rồi lại đổi ngược — vì <code>C<sub>M</sub> (mol/L = mmol/mL)</code> nhân với <code>V (mL)</code> ra thẳng số <code>mmol</code> chất tan ở cả hai vế!</li>' +
            '<li><b>Mở khóa 2 (Thiết lập hệ bảo toàn thể tích + bảo toàn mol NaOH):</b> Hệ hai phương trình tuyến tính <code>V₁ + V₂ = 600</code> và <code>0.50V₁ + 2.00V₂ = 600</code> xác định duy nhất cặp <code>(V₁, V₂)</code>.</li>' +
            '<li><b>Mở khóa 3 (Kiểm tra quy tắc đòn bẩy ngược chiều):</b> Dung dịch nào có nồng độ càng gần nồng độ trung bình đích thì thể tích phải chiếm phần lớn hơn (<code>V₁ = 400 mL &gt; V₂ = 200 mL</code>).</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Đặt ẩn kèm điều kiện &amp; Lập phương trình tổng thể tích dung dịch):</b></p>' +
          '<ul>' +
            '<li>Gọi <code>V₁</code> và <code>V₂</code> (đơn vị: <code>mL</code>, điều kiện: <code>0 &lt; V₁, V₂ &lt; 600</code>) lần lượt là thể tích dung dịch <code>NaOH 0.50 M</code> và dung dịch <code>NaOH 2.00 M</code> cần đem trộn.</li>' +
            '<li>Theo giả thiết cộng tính thể tích dung dịch sau pha trộn, ta có phương trình thứ nhất:</li>' +
          '</ul>' +
          '<div class="math-block">V₁ + V₂ = 600 &nbsp;(1) &nbsp;⟹&nbsp; V₂ = 600 − V₁</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Biểu diễn được thể tích dung dịch thứ hai theo ẩn cần tìm <code>V₂ = 600 − V₁</code> (<code>mL</code>).</p>' +
          '<p><b>Bước 2 (Áp dụng Bảo toàn số mol chất tan NaOH trước và sau pha trộn):</b> Đổi thể tích sang Lít bằng cách chia cho <code>1000</code> (hoặc tính theo <code>mmol = M × mL</code>, thừa số <code>1000</code> ở mẫu số hai vế tự giản ước): tổng số mol <code>NaOH</code> từ hai dung dịch đầu bằng đúng số mol <code>NaOH</code> trong <code>600 mL</code> dung dịch <code>1.00 M</code> thu được:</p>' +
          '<div class="math-block">0.50 × V₁ + 2.00 × V₂ = 1.00 × 600 = 600 &nbsp;(mmol) &nbsp;(2)</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Thiết lập phương trình bảo toàn lượng chất tan <code>0.50V₁ + 2.00V₂ = 600</code>.</p>' +
          '<p><b>Bước 3 (Thế phương trình (1) vào (2) &amp; Giải tìm thể tích V₁):</b> Thay <code>V₂ = 600 − V₁</code> vào phương trình (2) để khử <code>V₂</code> và tìm trực tiếp <code>V₁</code>:</p>' +
          '<div class="math-block">0.50V₁ + 2.00 × (600 − V₁) = 600 ⟹ 1200 − 1.50V₁ = 600 ⟹ 1.50V₁ = 600 ⟹ V₁ = ' + H.frac('600', '1.50') + ' = 400 mL</div>' +
          '<p>(Suy ra thể tích dung dịch <code>NaOH 2.00 M</code> đi kèm là <code>V₂ = 600 − 400 = 200 mL</code>).</p>' +
          '<p>✅ <b>Chốt Bước 3:</b> Thể tích dung dịch <code>NaOH 0.50 M</code> cần dùng là chính xác <code>400 mL</code>.</p>' +
          '<p><b>Bước 4 (Thử lại nồng độ sau pha trộn &amp; Kiểm tra trực giác đòn bẩy):</b></p>' +
          '<ul>' +
            '<li><b>Kiểm chứng số mol:</b> <code>n(NaOH) = 0.50 × 0.400 L + 2.00 × 0.200 L = 0.200 + 0.400 = 0.600 mol</code> trong tổng thể tích <code>0.400 + 0.200 = 0.600 L</code>, cho <code>C<sub>M</sub> = 0.600 ÷ 0.600 = 1.00 M</code> (khớp tuyệt đối 100%).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Đáp số <code>V₁ = 400 mL</code> thỏa mãn trọn vẹn cả bảo toàn thể tích lẫn bảo toàn chất tan.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Thiết lập Quy tắc đường chéo thể tích theo nồng độ mol C<sub>M</sub>):</b> Từ đẳng thức <code>C₁V₁ + C₂V₂ = C(V₁ + V₂)</code>, nhóm <code>V₁</code> sang một vế và <code>V₂</code> sang vế kia ta luôn có tỉ lệ nghịch khoảng cách nồng độ:</p>' +
          '<div class="math-block">' + H.frac('V₁', 'V₂') + ' = ' + H.frac('|C₂ − C|', '|C − C₁|') + ' = ' + H.frac('2.00 − 1.00', '1.00 − 0.50') + ' = ' + H.frac('1.00', '0.50') + ' = ' + H.frac('2', '1') + '</div>' +
          '<p><b>Bước 2 (Chia tổng thể tích 600 mL theo tổng số phần 2 + 1 = 3 phần):</b> Vì <code>V₁</code> chiếm <code>2</code> phần trên tổng cộng <code>3</code> phần thể tích (<code>600 mL</code>), ta nhẩm ngay không cần đặt hệ phương trình:</p>' +
          '<div class="math-block">V₁ = ' + H.frac('2', '2 + 1') + ' × 600 mL = 400 mL &nbsp;&nbsp;(và V₂ = 200 mL)</div>' +
          '<p><b>Bước 3 (Phân biệt rạch ròi đại lượng ở vế trái đường chéo):</b> Đường chéo theo <code>C<sub>M</sub></code> (mẫu số là thể tích <code>L</code>) cho tỉ lệ <b>thể tích <code>V₁ ÷ V₂</code></b>; còn đường chéo theo <code>C%</code> (mẫu số là khối lượng dung dịch <code>g</code>) cho tỉ lệ <b>khối lượng dung dịch <code>m₁ ÷ m₂</code></b> — tuyệt đối không trộn lẫn hai quy chiếu này!</p>',
        finalAnswerHtml: 'Thể tích <code>V₁</code> của dung dịch <code>NaOH 0.50 M</code> cần dùng bằng <code>400 mL</code>.',
        answerCalcHtml: '<code>V₁ ÷ V₂ = (2.00 − 1.00) ÷ (1.00 − 0.50) = 2 ÷ 1</code> và <code>V₁ + V₂ = 600 mL ⟹ V₁ = (2 ÷ 3) × 600 = 400 mL</code>.',
        answerVerifyHtml: 'Kiểm tra tổng mol: <code>0.400 L × 0.50 M + 0.200 L × 2.00 M = 0.200 + 0.400 = 0.600 mol NaOH</code> trong <code>0.600 L ⟹ C<sub>M</sub> = 1.00 M</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy thường gặp khi áp dụng Quy tắc đường chéo pha trộn</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Viết đường chéo xuôi dòng thay vì chéo dòng nên đảo ngược V₁ và V₂):</b> Lấy nhầm <code>V₁ ÷ V₂ = (1.00 − 0.50) ÷ (2.00 − 1.00) = 1 ÷ 2</code> dẫn tới <code>V₁ = 200 mL</code> và <code>V₂ = 400 mL</code> (thử lại nồng độ vọt lên <code>1.50 M ≠ 1.00 M</code>!).</li>' +
            '<li><b>Bẫy 2 (Trả lời nhầm giá trị của V₂ = 200 mL khi đề hỏi V₁):</b> Giải hệ đúng cả hai nghiệm <code>(400 mL, 200 mL)</code> nhưng không đọc kỹ dòng câu hỏi cuối yêu cầu dung dịch <code>NaOH 0.50 M</code>.</li>' +
            '<li><b>Bẫy 3 (Quên đổi đơn vị không đồng nhất mL và L trong cùng một phương trình):</b> Viết vế trái <code>0.50V₁ + 2.00V₂</code> (<code>V</code> tính bằng <code>mL</code>) nhưng vế phải lại lấy <code>1.00 × 0.600 = 0.600</code> (tính bằng <code>mol</code>) khiến đáp số tụt mất <code>1000</code> lần thành <code>0.4 mL</code>!</li>' +
          '</ul>'
      },

      exam4: {
        title: 'Hấp Thụ Khí HCl Vào Nước & Hiệu Chỉnh Thể Tích Dung Dịch Qua Khối Lượng Riêng D',
        exam: 'Đề Tuyển Chọn HSG Hóa 8 & ANCQ Junior Quantitative',
        twistSummary: 'Hòa tan lượng lớn khí HCl vào nước làm cả khối lượng lẫn thể tích dung dịch biến đổi — bắt buộc cộng Bảo toàn khối lượng m_dd = m_khí + m_nước rồi chia khối lượng riêng D = 1.04 g/mL để tìm V_dd thực tế.',
        answerUnit: 'M',
        answerTolerance: { value: 2.0, relTol: 0.004, absTol: 0.01 },
        answerPlaceholder: 'Nhập nồng độ mol C_M của dung dịch HCl thu được (M)...',
        acceptedAnswers: ['2', '2.0', '2,0', '2.00'],
        statementHtml:
          '<p>Trong thí nghiệm điều chế axit clohiđric, người ta dẫn và hòa tan hoàn toàn <code>14.6 g</code> khí hiđro clorua <code>HCl</code> tinh khiết (<code>M = 36.5 g/mol</code>) vào một cốc chứa <code>193.4 g</code> nước cất. Sau khi khí tan hết và dung dịch nguội về nhiệt độ phòng, đo được khối lượng riêng của dung dịch axit thu được là <code>D = 1.04 g/mL</code>.</p>' +
          '<p>Tính nồng độ mol <code>C<sub>M</sub></code> của dung dịch <code>HCl</code> thu được (theo đơn vị <code>M</code>).</p>',
        hints: [
          'Đừng bao giờ lấy khối lượng nước <code>193.4 g</code> coi như thể tích dung dịch <code>193.4 mL</code>! Khi <code>14.6 g</code> khí <code>HCl</code> tan vào, thể tích dung dịch đã thay đổi và phải tính từ khối lượng riêng <code>D = 1.04 g/mL</code>.',
          'Áp dụng Bảo toàn khối lượng để tính tổng khối lượng dung dịch thu được: <code>m<sub>dd</sub> = m(HCl) + m(H₂O) = 14.6 + 193.4</code> (<code>g</code>), rồi chia cho <code>D = 1.04 g/mL</code> để tìm đúng <code>V<sub>dd</sub></code>.',
          'Tính số mol <code>n(HCl) = 14.6 ÷ 36.5 = 0.400 mol</code> rồi chia cho thể tích dung dịch <code>V<sub>dd</sub></code> (đã đổi ra đơn vị <code>L</code>)!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Thể tích không phải là đại lượng bảo toàn khi hòa tan chất khí hay chất rắn vào chất lỏng (<code>V<sub>dd</sub> ≠ V<sub>khí</sub> + V<sub>nước</sub></code> và cũng <code>≠ V<sub>nước</sub></code>!), nhưng <b>khối lượng thì luôn luôn bảo toàn tuyệt đối</b> theo Định luật Lomonosov – Lavoisier: <code>m<sub>dd</sub> = m<sub>chất tan</sub> + m<sub>dung môi</sub></code>. Vì vậy, con đường chuẩn mực duy nhất để xác định thể tích thực của dung dịch khi hấp thụ khí vào nước là đi vòng qua bảo toàn khối lượng để chốt <code>m<sub>dd</sub></code>, rồi dùng khối lượng riêng thực nghiệm <code>D</code> của dung dịch sau cùng quy ra <code>V<sub>dd</sub> = m<sub>dd</sub> ÷ D</code>.</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Tính số mol khí HCl hòa tan):</b> <code>n(HCl) = 14.6 ÷ 36.5 = 0.400 mol</code>.</li>' +
            '<li><b>Mở khóa 2 (Bảo toàn khối lượng tìm m<sub>dd</sub> rồi chia D tìm V<sub>dd</sub>):</b> Cộng <code>m<sub>dd</sub> = 14.6 + 193.4 = 208.0 g</code>, chia <code>D = 1.04 g/mL</code> ra con số tròn trĩnh <code>V<sub>dd</sub> = 200.0 mL = 0.200 L</code>!</li>' +
            '<li><b>Mở khóa 3 (Chốt nồng độ mol C<sub>M</sub> = n ÷ V<sub>dd</sub>):</b> Chia <code>0.400 mol ÷ 0.200 L = 2.00 M</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Tính số mol chất tan HCl &amp; Tổng khối lượng dung dịch thu được):</b></p>' +
          '<ul>' +
            '<li>Khí <code>HCl</code> hòa tan hoàn toàn không tạo kết tủa hay khí thoát ra, tạo thành chất tan duy nhất với số mol: <code>n(HCl) = 14.6 g ÷ 36.5 g/mol = 0.400 mol</code>.</li>' +
            '<li>Theo Định luật Bảo toàn Khối lượng cho quá trình hòa tan, khối lượng dung dịch axit clohiđric thu được bằng tổng khối lượng khí <code>HCl</code> và nước cất ban đầu:</li>' +
          '</ul>' +
          '<div class="math-block">m<sub>dd</sub> = m(HCl) + m(H₂O) = 14.6 g + 193.4 g = 208.0 g</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Dung dịch thu được có khối lượng <code>m<sub>dd</sub> = 208.0 g</code> chứa <code>0.400 mol HCl</code>.</p>' +
          '<p><b>Bước 2 (Tính thể tích thực của dung dịch qua khối lượng riêng D = 1.04 g/mL):</b> Sử dụng khối lượng riêng đo được của dung dịch sau hòa tan để xác định thể tích <code>V<sub>dd</sub></code> và đổi sang đơn vị chuẩn Lít:</p>' +
          '<div class="math-block">V<sub>dd</sub> = ' + H.frac('m<sub>dd</sub>', 'D') + ' = ' + H.frac('208.0 g', '1.04 g/mL') + ' = 200.0 mL = 0.200 L</div>' +
          '<p>(Chú ý thực nghiệm thú vị: <code>193.4 mL</code> nước sau khi nuốt thêm <code>14.6 g</code> khí <code>HCl</code> đã giãn thể tích nhẹ thành đúng <code>200.0 mL</code> dung dịch!).</p>' +
          '<p>✅ <b>Chốt Bước 2:</b> Thể tích thực tế của dung dịch <code>HCl</code> thu được bằng chính xác <code>0.200 L</code>.</p>' +
          '<p><b>Bước 3 (Tính nồng độ mol C<sub>M</sub> của dung dịch HCl):</b> Thay <code>n(HCl) = 0.400 mol</code> và <code>V<sub>dd</sub> = 0.200 L</code> vào công thức định nghĩa nồng độ mol:</p>' +
          '<div class="math-block">C<sub>M</sub>(HCl) = ' + H.frac('n(HCl)', 'V<sub>dd</sub>') + ' = ' + H.frac('0.400 mol', '0.200 L') + ' = 2.00 M</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Nồng độ mol của dung dịch <code>HCl</code> thu được bằng <code>2 M</code> (<code>2.00 M</code>).</p>' +
          '<p><b>Bước 4 (Kiểm chứng chéo qua nồng độ phần trăm C% &amp; Thực tế hóa lý):</b></p>' +
          '<ul>' +
            '<li><b>Kiểm tra nồng độ phần trăm:</b> <code>C% = (14.6 ÷ 208.0) × 100% ≈ 7.019%</code>; tra bảng khối lượng riêng dung dịch <code>HCl ~7%</code> ở <code>20 °C</code> đúng bằng <code>1.035 – 1.04 g/mL</code>, hoàn toàn khớp thực nghiệm!</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Giá trị <code>C<sub>M</sub> = 2 M</code> vượt qua mọi phép kiểm định bảo toàn khối lượng và thứ nguyên.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Thiết lập biểu thức nồng độ phần trăm C% dưới dạng phân số chính xác):</b> Không làm tròn số thập phân trung gian, viết trực tiếp biểu thức <code>C%</code> của dung dịch <code>HCl</code> có khối lượng <code>m<sub>dd</sub> = 14.6 + 193.4 = 208.0 g</code>:</p>' +
          '<div class="math-block">C% = ' + H.frac('14.6', '208.0') + ' × 100%</div>' +
          '<p><b>Bước 2 (Bắc cầu trực tiếp sang C<sub>M</sub> qua công thức 10·D·C% ÷ M):</b> Thế nguyên phân số <code>C%</code> cùng <code>D = 1.04 g/mL</code> và <code>M = 36.5 g/mol</code> vào công thức cầu nối ở Bài 1:</p>' +
          '<div class="math-block">C<sub>M</sub> = ' + H.frac('10 × 1.04 × (14.6 ÷ 208.0 × 100)', '36.5') + ' = ' + H.frac('1040', '208.0') + ' × ' + H.frac('14.6', '36.5') + ' = 5.00 × 0.400 = 2.00 M</div>' +
          '<p><b>Bước 3 (Bí quyết giữ phân số):</b> Nếu ở Bước 1 bạn bấm làm tròn vội <code>C% ≈ 7.0%</code> rồi mới thế vào Bước 2 sẽ ra <code>1.994 M</code> bị lệch nhẹ; giữ nguyên phân số <code>14.6 ÷ 208.0</code> giúp rút gọn <code>1040 ÷ 208.0 = 5</code> chính xác tuyệt đối!</p>',
        finalAnswerHtml: 'Nồng độ mol <code>C<sub>M</sub></code> của dung dịch <code>HCl</code> thu được bằng <code>2 M</code> (<code>2.00 M</code>).',
        answerCalcHtml: '<code>m<sub>dd</sub> = 14.6 + 193.4 = 208.0 g ⟹ V<sub>dd</sub> = 208.0 ÷ 1.04 = 200.0 mL = 0.200 L ⟹ C<sub>M</sub> = (14.6 ÷ 36.5) ÷ 0.200 = 0.400 ÷ 0.200 = 2.00 M</code>.',
        answerVerifyHtml: 'Kiểm tra ngược từ <code>0.200 L</code> dung dịch <code>HCl 2.00 M</code> (<code>D = 1.04 g/mL</code>): <code>m<sub>dd</sub> = 200.0 × 1.04 = 208.0 g</code>, <code>m(HCl) = 0.400 × 36.5 = 14.6 g</code>, suy ra <code>m(H₂O) = 208.0 − 14.6 = 193.4 g</code> (khớp 100% đề bài).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy sai lầm phổ biến nhất của Bài 4 (Hấp thụ khí vào nước)</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Coi thể tích dung dịch bằng thể tích nước ban đầu V_dd = 193.4 mL):</b> Quên mất giả thiết <code>D = 1.04 g/mL</code> chỉ áp dụng khi đề ghi rõ "coi thể tích dung dịch không đổi", nên chia bừa <code>0.400 ÷ 0.1934 ≈ 2.07 M</code> (sai!).</li>' +
            '<li><b>Bẫy 2 (Quên cộng 14.6 g khí HCl vào khối lượng dung dịch m_dd):</b> Lấy riêng khối lượng nước chia cho khối lượng riêng dung dịch <code>V<sub>dd</sub> = 193.4 ÷ 1.04 ≈ 185.96 mL</code> dẫn tới đáp số sai <code>2.15 M</code>.</li>' +
            '<li><b>Bẫy 3 (Cộng trực tiếp thể tích khí HCl ~9.9 L ở đkc vào 0.1934 L nước!):</b> Nhầm lẫn tai hại giữa thể tích khí tự do trước khi tan với thể tích pha lỏng ngưng tụ sau khi phân tử khí đã chui vào mạng liên kết hiđro của nước.</li>' +
          '</ul>'
      }
    }
  ]);

  /* ========================================================================
     CẤP ĐỘ 2 — CHUYÊN ĐỀ 215: HỖN HỢP Na–Ba–Al–Zn VÀO NƯỚC vs KIỀM DƯ & QUY ĐỔI
     ======================================================================== */
  window.COMPILED_LEVEL_2 = (window.COMPILED_LEVEL_2 || []).concat([
    {
      id: 215,
      grade: 2,
      domain: 'inorg',
      curriculumRank: 2.8,
      traditions: ['vn', 'ru_eu', 'asia'],
      topic: 'Chuyên đề 15: Hỗn Hợp Na–Ba–Al–Zn Vào Nước vs Kiềm Dư & Quy Đổi Nguyên Tử {Na, Ba, O}',
      shortTitle: 'Hỗn Hợp Na–Ba–Al–Zn Vào Nước vs Kiềm Dư & Quy Đổi Nguyên Tử {Na, Ba, O}',
      title: 'Bài Toán Hai Phần Hỗn Hợp Na – Al Hòa Vào Nước Dư So Với Dung Dịch NaOH Dư',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN, ĐHSP, Chuyên Lê Hồng Phong & IJSO',
      stars: 3,
      vizId: 'chem_215_amphoteric_zn_al',
      vizTitle: 'Thí Nghiệm Đối Chứng Nước vs Kiềm Dư Cho Hỗn Hợp Na–Ba–Al–Zn & Quy Đổi {Na, Ba, O}',
      vizGuideHtml: 'Thay đổi tỉ lệ mol kim loại kiềm/kiềm thổ (Na, Ba) và kim loại tan trong kiềm (Al, Zn) để so sánh lượng khí H₂ thoát ra trong nước dư so với dung dịch NaOH dư.',
      answerUnit: 'g',
      answerTolerance: { value: 15.4, relTol: 0.004, absTol: 0.05 },
      answerPlaceholder: 'Nhập tổng khối lượng cả hai phần hỗn hợp ban đầu (g)...',
      acceptedAnswers: ['15.4', '15,4', '15.40'],
      statementHtml:
        '<p>Chia một hỗn hợp bột đồng nhất gồm <code>Na</code> (<code>M = 23.0 g/mol</code>) và <code>Al</code> (<code>M = 27.0 g/mol</code>) thành <b>hai phần bằng nhau</b>. Cho <b>Phần 1</b> vào lượng nước lấy dư, sau khi các phản ứng kết thúc hoàn toàn thu được <code>0.20 mol</code> khí <code>H₂</code> và còn lại một phần chất rắn không tan. Cho <b>Phần 2</b> vào dung dịch <code>NaOH</code> lấy dư thì thấy hỗn hợp tan hết hoàn toàn và thu được <code>0.35 mol</code> khí <code>H₂</code>.</p>' +
        '<p>Tính tổng khối lượng của cả hỗn hợp ban đầu (gồm cả hai phần, theo đơn vị <code>g</code>).</p>',
      hints: [
        'Gọi <code>x, y</code> (<code>mol</code>) lần lượt là số mol <code>Na</code> và <code>Al</code> trong <b>một phần</b> (đừng quên cuối bài phải nhân đôi <code>2 × (23x + 27y)</code> để ra cả hỗn hợp hai phần!).',
        'Ở Phần 1 (vào nước dư còn rắn không tan): <code>Na</code> tan hết tạo <code>x mol NaOH</code> và <code>0.5x mol H₂</code>; sau đó <code>x mol NaOH</code> chỉ hòa tan vừa đủ <code>x mol Al</code> (sinh thêm <code>1.5x mol H₂</code>), phần rắn không tan chính là <code>(y − x) mol Al</code> còn dư!',
        'Ở Phần 2 (vào <code>NaOH</code> dư): toàn bộ <code>x mol Na</code> và <code>y mol Al</code> đều tan sạch nên <code>0.5x + 1.5y = 0.35</code> (hoặc lấy hiệu số <code>0.35 − 0.20 = 0.15 mol H₂</code> chính là do lượng <code>Al</code> dư ở Phần 1 sinh thêm!).'
      ],
      thinkingHtml:
        '<p><b>Giải nghĩa bản chất từ gốc:</b> Bản thân nhôm kim loại <code>Al</code> hầu như không tan đáng kể trong nước tinh khiết vì bị lớp màng oxit bảo vệ chặt, nhưng trong hỗn hợp <code>Na + Al</code> thả vào nước lại xảy ra <b>phản ứng dây chuyền tự kích hoạt</b>: bước đầu <code>Na</code> khử nước mãnh liệt sinh ra kiềm <code>NaOH</code> ngay trong cốc, bước tiếp theo lượng <code>NaOH</code> nội sinh đó quay sang ăn mòn hòa tan <code>Al</code> tạo muối natri aluminat <code>NaAlO₂</code>! Dấu hiệu vàng của đề bài là ở Phần 1 <i>"còn chất rắn không tan"</i> (hoặc so sánh thấy <code>n₂(H₂) = 0.35 &gt; n₁(H₂) = 0.20</code>): điều này chứng minh ở Phần 1 lượng <code>NaOH</code> do <code>Na</code> sinh ra không đủ để hòa tan hết <code>Al</code>, tức <code>Al</code> còn dư (<code>y &gt; x</code>) và <code>NaOH</code> nội sinh là chất giới hạn!</p>' +
        '<ol>' +
          '<li><b>Mở khóa 1 (Khóa cứng số mol Na mỗi phần từ Phần 1):</b> Trong nước dư, <code>x mol Na</code> sinh <code>0.5x mol H₂</code> và <code>x mol NaOH</code>, kéo theo đúng <code>x mol Al</code> tan tiếp sinh <code>1.5x mol H₂</code>; tổng cộng <code>n₁(H₂) = 0.5x + 1.5x = 2.0x = 0.20 mol ⟹ x = 0.10 mol</code>!</li>' +
          '<li><b>Mở khóa 2 (Giải số mol Al mỗi phần từ Phần 2):</b> Trong <code>NaOH</code> ngoài lấy dư, cả <code>0.10 mol Na</code> lẫn toàn bộ <code>y mol Al</code> đều tan hết nên <code>0.5x + 1.5y = 0.35 ⟹ y = 0.20 mol</code>.</li>' +
          '<li><b>Mở khóa 3 (Nhân hệ số 2 cho tổng hai phần bằng nhau):</b> Một phần nặng <code>0.10 × 23.0 + 0.20 × 27.0 = 7.70 g</code>, suy ra cả hỗn hợp ban đầu nặng <code>2 × 7.70 = 15.4 g</code>.</li>' +
        '</ol>',
      solutions: [
        {
          tab: 'Cách 1: Tỉ lượng cơ chế hai phần ★',
          title: 'Phân tích phản ứng dây chuyền Na ⟶ NaOH ⟶ NaAlO₂ trên từng phần rồi nhân đôi khối lượng',
          bodyHtml:
            '<p><b>Bước 1 (Đặt ẩn cho một phần hỗn hợp &amp; Biện luận thành phần chất rắn không tan ở Phần 1):</b></p>' +
            '<ul>' +
              '<li>Vì hỗn hợp đồng nhất được chia thành <b>hai phần bằng nhau</b>, gọi <code>x</code> và <code>y</code> (đơn vị: <code>mol</code>; <code>x, y &gt; 0</code>) lần lượt là số mol <code>Na</code> và <code>Al</code> có trong <b>mỗi phần</b>.</li>' +
              '<li>Ở Phần 1 (hòa vào nước dư): kim loại kiềm <code>Na</code> luôn phản ứng hết hoàn toàn với nước, nên phần chất rắn không tan còn lại bắt buộc là <b><code>Al</code> còn dư</b> (chứng tỏ toàn bộ <code>NaOH</code> do <code>Na</code> tạo ra đã phản ứng hết với <code>Al</code>, tức <code>y &gt; x</code>).</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Mỗi phần chứa <code>x mol Na</code> và <code>y mol Al</code> (với <code>y &gt; x</code>); cả hỗn hợp ban đầu gồm <code>2x mol Na</code> và <code>2y mol Al</code>.</p>' +
            '<p><b>Bước 2 (Viết phương trình ở Phần 1 &amp; Giải trực tiếp số mol Na mỗi phần):</b> Hai phản ứng nối tiếp xảy ra trong nước dư ở Phần 1 là:</p>' +
            '<div class="math-block">Na + H₂O ' + H.rxn('') + ' NaOH + ' + H.frac('1', '2') + 'H₂↑ &nbsp;&nbsp;;&nbsp;&nbsp; Al + NaOH + H₂O ' + H.rxn('') + ' NaAlO₂ + ' + H.frac('3', '2') + 'H₂↑</div>' +
            '<p>Từ <code>x mol Na</code> sinh ra <code>0.5x mol H₂</code> và <code>x mol NaOH</code>; lượng kiềm này hòa tan đúng <code>x mol Al</code> sinh thêm <code>1.5x mol H₂</code> (còn dư <code>y − x mol Al</code>). Tổng số mol khí <code>H₂</code> ở Phần 1 là:</p>' +
            '<div class="math-block">n₁(H₂) = 0.5x + 1.5x = 2.0x = 0.20 mol ⟹ x = 0.10 mol</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Mỗi phần chứa chính xác <code>x = 0.10 mol Na</code>.</p>' +
            '<p><b>Bước 3 (Xét Phần 2 trong NaOH dư tìm số mol Al &amp; Tính tổng khối lượng hai phần):</b> Ở Phần 2, nhờ dung dịch <code>NaOH</code> ngoài lấy dư nên toàn bộ <code>x mol Na</code> và <code>y mol Al</code> đều tan hết hoàn toàn:</p>' +
            '<div class="math-block">n₂(H₂) = 0.5x + 1.5y = 0.35 mol ⟹ 1.5y = 0.35 − 0.5 × 0.10 = 0.30 ⟹ y = 0.20 mol</div>' +
            '<p>Khối lượng của một phần là <code>m<sub>1 phần</sub> = 0.10 × 23.0 + 0.20 × 27.0 = 2.30 + 5.40 = 7.70 g</code>. Nhân đôi cho cả hai phần của hỗn hợp ban đầu:</p>' +
            '<div class="math-block">m<sub>hỗn hợp đầu</sub> = 2 × m<sub>1 phần</sub> = 2 × 7.70 g = 15.40 g = 15.4 g</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Tổng khối lượng hỗn hợp ban đầu bằng chính xác <code>15.4 g</code>.</p>' +
            '<p><b>Bước 4 (Kiểm chứng điều kiện dư chất rắn &amp; Đối chiếu thực nghiệm):</b></p>' +
            '<ul>' +
              '<li><b>Kiểm tra điều kiện <code>y &gt; x</code>:</b> Với <code>y = 0.20 mol &gt; x = 0.10 mol</code>, ở Phần 1 còn lại đúng <code>0.20 − 0.10 = 0.10 mol Al</code> (<code>2.70 g</code> bột nhôm) không tan — khớp hoàn toàn với hiện tượng đề bài!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Nghiệm <code>(x = 0.10 ; y = 0.20)</code> trên mỗi phần và đáp số <code>15.4 g</code> hoàn toàn chặt chẽ.</p>'
        },
        {
          tab: 'Cách 2: Phương pháp Độ lệch khí Δn(H₂)',
          title: 'Dùng hiệu số Δn(H₂) = 0.35 − 0.20 = 0.15 mol để tính thẳng lượng Al còn dư chưa tan ở Phần 1',
          bodyHtml:
            '<p><b>Bước 1 (So sánh bản chất sự khác biệt giữa hai thí nghiệm đối chứng):</b></p>' +
            '<ul>' +
              '<li>Hai phần có thành phần nguyên tố giống hệt nhau (<code>x mol Na, y mol Al</code>). Ở Phần 1 có <code>x mol Na</code> và <code>x mol Al</code> đã tan; ở Phần 2 cũng có ngần ấy lượng chất tan cộng thêm <b>phần <code>Al</code> còn sót lại <code>n(Al<sub>dư P1</sub>) = y − x</code></b> được <code>NaOH</code> ngoài hòa tan nốt!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Toàn bộ độ chênh lệch khí <code>H₂</code> giữa Phần 2 và Phần 1 chỉ do lượng <code>Al</code> dư <code>(y − x)</code> sinh ra.</p>' +
            '<p><b>Bước 2 (Tính ngay lượng Al dư ở Phần 1 từ độ tăng khí Δn(H₂)):</b> Mỗi mol <code>Al</code> tan thêm nhường <code>3e</code> giải phóng <code>1.5 mol H₂</code>, do đó:</p>' +
            '<div class="math-block">Δn(H₂) = n₂(H₂) − n₁(H₂) = 0.35 − 0.20 = 0.15 mol ⟹ y − x = ' + H.frac('0.15', '1.5') + ' = 0.10 mol</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Lượng nhôm chưa tan ở Phần 1 bằng đúng <code>y − x = 0.10 mol</code>.</p>' +
            '<p><b>Bước 3 (Kết hợp hệ số 2x = 0.20 ở Phần 1 &amp; Chốt khối lượng cả hỗn hợp):</b> Trong Phần 1, cứ <code>1 mol</code> cặp <code>(1 Na + 1 Al)</code> cùng tan vào nước tạo <code>NaAlO₂</code> giải phóng <code>0.5 + 1.5 = 2.0 mol H₂</code>:</p>' +
            '<div class="math-block">2.0x = 0.20 ⟹ x = 0.10 mol ⟹ y = x + 0.10 = 0.20 mol</div>' +
            '<div class="math-block">m<sub>hỗn hợp đầu</sub> = 2 × (0.10 × 23.0 + 0.20 × 27.0) = 2 × 7.70 = 15.4 g</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Tính nhẩm hai dòng thu ngay <code>m<sub>hỗn hợp đầu</sub> = 15.4 g</code>.</p>' +
            '<p><b>Bước 4 (Mở rộng quy luật nhận diện nhanh cho đề trắc nghiệm / tự luận):</b></p>' +
            '<ul>' +
              '<li><b>Tiêu chuẩn phân nhánh tự động:</b> Ngay cả khi đề bài <i>giấu chi tiết còn chất rắn không tan</i>, chỉ cần thấy <code>n₂(H₂ trong kiềm) &gt; n₁(H₂ trong nước)</code> là khẳng định <code>100%</code> ở Phần 1 nhôm bị dư (<code>y &gt; x</code>); ngược lại nếu <code>n₂(H₂) = n₁(H₂)</code> thì nhôm đã tan hết ngay trong nước (<code>y ≤ x</code>)!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Phương pháp độ lệch khí <code>Δn(H₂)</code> cực kỳ sắc bén cho mọi bài toán chia phần.</p>'
        },
        {
          tab: 'Cách 3: Bảo toàn Electron toàn cục',
          title: 'Viết phương trình Bảo toàn Electron độc lập cho lượng chất khử thực tế phản ứng ở mỗi phần',
          bodyHtml:
            '<p><b>Bước 1 (Xác định quá trình trao đổi electron ở cả hai thí nghiệm):</b></p>' +
            '<ul>' +
              '<li>Chất nhường electron (chất khử): <code>Na⁰ ⟶ Na⁺ + 1e</code> và <code>Al⁰ ⟶ Al⁺³ (trong AlO₂⁻) + 3e</code>.</li>' +
              '<li>Chất nhận electron duy nhất (dù từ <code>H₂O</code> hay dung dịch <code>NaOH</code>): <code>2H⁺¹ + 2e ⟶ H₂⁰↑</code> (tổng mol electron nhận luôn bằng <code>2 × n(H₂)</code>).</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Thiết lập cầu nối bảo toàn electron tổng quát <code>∑n<sub>e nhường (thực phản ứng)</sub> = 2 × n(H₂)</code>.</p>' +
            '<p><b>Bước 2 (Áp dụng Bảo toàn Electron cho Phần 1 với ràng buộc điện tích muối NaAlO₂):</b> Dung dịch sau phản ứng ở Phần 1 chỉ chứa một chất tan duy nhất là muối <code>NaAlO₂</code> (vì <code>Al</code> còn dư nên không còn <code>NaOH</code> dư!). Bảo toàn tỉ lệ <code>Na : Al = 1 : 1</code> trong <code>NaAlO₂</code> cho biết có đúng <code>x mol Na</code> và <code>x mol Al</code> đã nhường electron:</p>' +
            '<div class="math-block">1 · x + 3 · x = 2 × n₁(H₂) ⟹ 4x = 2 × 0.20 = 0.40 mol ⟹ x = 0.10 mol</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Không cần viết phương trình phân tử nào, bảo toàn tỉ lệ muối <code>NaAlO₂</code> và electron cho thẳng <code>4x = 0.40 ⟹ x = 0.10 mol</code>!</p>' +
            '<p><b>Bước 3 (Áp dụng Bảo toàn Electron cho Phần 2 tan hoàn toàn &amp; Tính khối lượng tổng):</b> Ở Phần 2 toàn bộ <code>x mol Na</code> và <code>y mol Al</code> đều nhường hết electron:</p>' +
            '<div class="math-block">1 · x + 3 · y = 2 × n₂(H₂) = 2 × 0.35 = 0.70 mol ⟹ 3y = 0.70 − 0.10 = 0.60 ⟹ y = 0.20 mol</div>' +
            '<div class="math-block">m<sub>hỗn hợp đầu</sub> = 2 × (23.0 × 0.10 + 27.0 × 0.20) = 15.4 g</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Cả hai phương trình bảo toàn electron đều bậc nhất một ẩn siêu gọn, cho đáp số <code>15.4 g</code>.</p>' +
            '<p><b>Bước 4 (Tổng kết sức mạnh Bảo toàn Electron + Bảo toàn Điện tích):</b></p>' +
            '<ul>' +
              '<li><b>Bài học cốt lõi:</b> Khi kim loại <code>Al</code> còn dư trong dung dịch kiềm, dung dịch sau phản ứng <b>chỉ chứa muối aluminat <code>AlO₂⁻</code></b> (không còn <code>OH⁻</code> tự do), giúp khóa cứng số mol <code>Al</code> đã tan theo tổng điện tích dương của cation kiềm/kiềm thổ!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Ba phương pháp độc lập xác nhận tuyệt đối kết quả <code>15.4 g</code>.</p>'
        }
      ],
      finalAnswerHtml: 'Tổng khối lượng của cả hỗn hợp <code>Na</code> và <code>Al</code> ban đầu (gồm cả hai phần) bằng <code>15.4 g</code>.',
      answerCalcHtml: 'Mỗi phần: <code>2x = 0.20 ⟹ x = 0.10 mol Na</code>; <code>0.5x + 1.5y = 0.35 ⟹ y = 0.20 mol Al</code>. Cả hai phần: <code>m = 2 × (0.10 × 23.0 + 0.20 × 27.0) = 2 × 7.70 = 15.4 g</code>.',
      answerVerifyHtml: 'Kiểm tra mỗi phần (<code>0.10 mol Na, 0.20 mol Al</code>): vào nước dư tan <code>0.10 Na + 0.10 Al ⟶ 0.05 + 0.15 = 0.20 mol H₂</code> (dư <code>0.10 mol Al</code> rắn); vào <code>NaOH</code> dư tan hết <code>⟶ 0.05 + 0.30 = 0.35 mol H₂</code> (khớp 100%).',
      trapHtml:
        '<div class="trap-title">⚠️ Các bẫy chết người trong bài toán chia phần hỗn hợp Na – Al</div>' +
        '<ul>' +
          '<li><b>Bẫy 1 (Quên nhân đôi khối lượng cho cả hai phần bằng nhau!):</b> Tính đúng khối lượng một phần <code>m<sub>1 phần</sub> = 7.70 g</code> rồi vội điền luôn <code>7.7</code> vào ô đáp số mà quên đề hỏi <b>tổng khối lượng cả hỗn hợp ban đầu</b> (<code>15.4 g</code>).</li>' +
          '<li><b>Bẫy 2 (Viết hệ phương trình coi Al tan hết cả ở Phần 1):</b> Không đọc kỹ hiện tượng, lập hai phương trình giống hệt nhau hoặc quên rằng ở Phần 1 chỉ có <code>x mol Al</code> tan theo <code>x mol NaOH</code>.</li>' +
          '<li><b>Bẫy 3 (Ghi nhầm hệ số khí H₂ của Na và Al):</b> Nhầm <code>Na</code> hóa trị I sinh <code>1 H₂</code> thay vì <code>0.5 H₂</code>, hoặc nhầm <code>Al</code> hóa trị III sinh <code>1 H₂</code> thay vì <code>1.5 H₂</code>!</li>' +
        '</ul>',
      mindsetHtml: '<p><b>Tư duy cốt lõi:</b> Trong bài toán hỗn hợp <code>(Kim loại kiềm + Al/Zn)</code> đối chứng giữa nước dư và kiềm dư, hễ <code>n(H₂/kiềm) &gt; n(H₂/nước)</code> thì trong nước <code>Al/Zn</code> chắc chắn còn dư và dung dịch trong nước chỉ chứa muối <code>AlO₂⁻ / ZnO₂²⁻</code> vừa đủ!</p>',

      exam2: {
        title: 'Quy Đổi Nguyên Tử {Na, Ba, O} Hòa Tan Vào Nước Qua Bảo Toàn Electron',
        exam: 'Đề Thi HSG Tỉnh Lớp 9, Tuyển Sinh Chuyên Hóa & Vseros Junior',
        twistSummary: 'Hỗn hợp 4 chất rắn (Na, Ba, Na₂O, BaO) nhưng thực chất chỉ cấu tạo từ 3 nguyên tố {Na, Ba, O} — quy đổi nguyên tử kết hợp Bảo toàn Electron hoặc công thức n(OH⁻) = 2n(O) + 2n(H₂) giải trong 15 giây.',
        answerUnit: 'mol',
        answerTolerance: { value: 0.10, relTol: 0.005, absTol: 0.002 },
        answerPlaceholder: 'Nhập số mol khí H₂ thoát ra (mol)...',
        acceptedAnswers: ['0.1', '0.10', '0,1', '0,10'],
        statementHtml:
          '<p>Hòa tan hoàn toàn <code>19.90 g</code> hỗn hợp rắn gồm <code>Na, Ba, Na₂O</code> và <code>BaO</code> (trong đó nguyên tố oxi chiếm <code>1.60 g</code>, cho <code>O = 16.0, Na = 23.0, Ba = 137.0</code>) vào lượng nước lấy dư, thu được khí <code>H₂</code> và dung dịch kiềm <code>Y</code> chứa <code>0.10 mol Ba(OH)₂</code> cùng <code>0.20 mol NaOH</code>.</p>' +
          '<p>Tính số mol khí <code>H₂</code> đã thoát ra (theo đơn vị <code>mol</code>).</p>',
        hints: [
          'Đừng bao giờ đặt 4 ẩn cho 4 chất <code>Na, Ba, Na₂O, BaO</code> (vì chỉ có 3 dữ kiện nên hệ 4 ẩn có vô số cách ghép phân tử nhưng vẫn cho cùng một lượng khí <code>H₂</code>!).',
          'Hãy quy đổi (tách tưởng tượng) hỗn hợp đầu về 3 nguyên tử độc lập <code>{Na, Ba, O}</code>: bảo toàn nguyên tố cho ngay <code>n(Ba) = 0.10 mol</code>, <code>n(Na) = 0.20 mol</code> và <code>n(O) = 1.60 ÷ 16.0 = 0.10 mol</code>.',
          'Áp dụng Bảo toàn Electron <code>1·n(Na) + 2·n(Ba) = 2·n(O) + 2·n(H₂)</code> (hoặc đẳng thức tương đương <code>n(OH⁻) = 2·n(O) + 2·n(H₂)</code>) để rút thẳng <code>n(H₂)</code>!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Vì năng lượng và số electron là hàm trạng thái chỉ phụ thuộc vào trạng thái đầu và trạng thái cuối, bạn có thể tưởng tượng hỗn hợp 4 chất <code>(Na, Ba, Na₂O, BaO)</code> ban đầu được hình thành từ một đám nguyên tử tự do <code>{Na⁰, Ba⁰, O⁰}</code>: một phần <code>Na⁰, Ba⁰</code> đã nhường trước electron cho <code>O⁰</code> để thành oxit <code>O⁻²</code>, phần electron còn thừa mới tiếp tục nhường cho nước để giải phóng khí <code>H₂⁰</code> khi thả vào cốc! Như vậy, tổng kho electron của toàn bộ kim loại <code>(1·n<sub>Na</sub> + 2·n<sub>Ba</sub>)</code> luôn chia làm đúng hai ngăn: ngăn 1 trả cho nguyên tử oxi (<code>2·n<sub>O</sub></code>) và ngăn 2 trả cho khí hiđro (<code>2·n<sub>H₂</sub></code>)!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Quy đổi hỗn hợp 4 chất về 3 nguyên tử {Na, Ba, O}):</b> Bảo toàn nguyên tố từ dung dịch <code>Y</code> khóa ngay <code>n(Ba) = 0.10 mol</code>, <code>n(Na) = 0.20 mol</code>; từ khối lượng oxi có <code>n(O) = 1.60 ÷ 16.0 = 0.10 mol</code> (kiểm tra tổng khối lượng <code>13.70 + 4.60 + 1.60 = 19.90 g</code> khớp tuyệt đối!).</li>' +
            '<li><b>Mở khóa 2 (Cân bằng Bảo toàn Electron toàn trình):</b> Tổng mol electron nhường <code>0.20 × 1 + 0.10 × 2 = 0.40 mol</code> bằng tổng mol electron nhận <code>2 × 0.10 + 2 × n(H₂)</code>.</li>' +
            '<li><b>Mở khóa 3 (Chốt số mol H₂):</b> Giải ra ngay <code>n(H₂) = (0.40 − 0.20) ÷ 2 = 0.10 mol</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Quy đổi hỗn hợp rắn về hệ ba nguyên tử {Na, Ba, O} &amp; Xác định số mol từng nguyên tố):</b></p>' +
          '<ul>' +
            '<li>Quy đổi <code>19.90 g</code> hỗn hợp <code>{Na, Ba, Na₂O, BaO}</code> về ba nguyên tử nguyên tố ở trạng thái số oxi hóa <code>0</code> gồm <code>Na</code>, <code>Ba</code> và <code>O</code>.</li>' +
            '<li>Bảo toàn nguyên tố Natri và Bari giữa hỗn hợp đầu và dung dịch kiềm <code>Y</code>: <code>n(Ba) = n(Ba(OH)₂) = 0.10 mol</code> và <code>n(Na) = n(NaOH) = 0.20 mol</code>.</li>' +
            '<li>Số mol nguyên tử Oxi có trong hỗn hợp đầu: <code>n(O) = 1.60 g ÷ 16.0 g/mol = 0.10 mol</code>.</li>' +
          '</ul>' +
          '<p>(Kiểm chứng khép kín khối lượng hỗn hợp: <code>0.10 × 137.0 + 0.20 × 23.0 + 0.10 × 16.0 = 13.70 + 4.60 + 1.60 = 19.90 g</code>, khớp 100% dữ kiện!).</p>' +
          '<p>✅ <b>Chốt Bước 1:</b> Hệ quy đổi chứa chính xác <code>{0.20 mol Na ; 0.10 mol Ba ; 0.10 mol O}</code>.</p>' +
          '<p><b>Bước 2 (Viết các bán phản ứng nhường – nhận electron của hệ quy đổi):</b> Xét toàn bộ quá trình từ các nguyên tử trạng thái <code>0</code> đến sản phẩm cuối cùng gồm <code>Na⁺, Ba²⁺, O⁻² (trong OH⁻, H₂O)</code> và <code>H₂⁰</code>:</p>' +
          '<div class="math-block">Na⁰ ' + H.rxn('') + ' Na⁺ + 1e &nbsp;;&nbsp; Ba⁰ ' + H.rxn('') + ' Ba²⁺ + 2e &nbsp;&nbsp;||&nbsp;&nbsp; O⁰ + 2e ' + H.rxn('') + ' O⁻² &nbsp;;&nbsp; 2H⁺¹ + 2e ' + H.rxn('') + ' H₂⁰↑</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Tổng mol electron kim loại nhường bằng tổng mol electron do <code>O</code> và <code>H₂</code> nhận.</p>' +
          '<p><b>Bước 3 (Áp dụng Định luật Bảo toàn Electron &amp; Giải tìm n(H₂)):</b> Thiết lập phương trình bảo toàn electron và thay số:</p>' +
          '<div class="math-block">1 · n(Na) + 2 · n(Ba) = 2 · n(O) + 2 · n(H₂) ⟹ 0.20 + 2 × 0.10 = 2 × 0.10 + 2 · n(H₂)</div>' +
          '<div class="math-block">0.40 = 0.20 + 2 · n(H₂) ⟹ n(H₂) = ' + H.frac('0.20', '2') + ' = 0.10 mol</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Số mol khí <code>H₂</code> thoát ra bằng chính xác <code>0.1 mol</code> (<code>0.10 mol</code>).</p>' +
          '<p><b>Bước 4 (Kiểm chứng bằng Bảo toàn Khối lượng toàn phản ứng hòa tan):</b></p>' +
          '<ul>' +
            '<li><b>Kiểm tra nguyên tố Hiđro &amp; Oxi từ nước phản ứng:</b> Lượng nước đã tham gia phản ứng tạo <code>0.40 mol OH⁻</code> và <code>0.10 mol H₂</code> là <code>n(H₂O<sub>pư</sub>) = 0.30 mol</code> (vì <code>0.10 mol O</code> từ oxit + <code>0.30 mol O</code> từ nước = <code>0.40 mol O</code> trong <code>OH⁻</code>; đồng thời <code>2 × 0.30 = 0.60 mol H = 0.40 mol H(OH⁻) + 2 × 0.10 mol H(H₂)</code>!).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Mọi định luật bảo toàn nguyên tố, khối lượng và electron đều khép kín tuyệt đối tại <code>n(H₂) = 0.1 mol</code>.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Tính tổng số mol ion hiđroxit OH⁻ trong dung dịch Y):</b> Từ thành phần dung dịch kiềm <code>Y</code> gồm <code>0.10 mol Ba(OH)₂</code> và <code>0.20 mol NaOH</code>, tổng số mol nhóm <code>OH⁻</code> là:</p>' +
          '<div class="math-block">n(OH⁻) = 2 × n(Ba(OH)₂) + 1 × n(NaOH) = 2 × 0.10 + 0.20 = 0.40 mol</div>' +
          '<p><b>Bước 2 (Áp dụng đẳng thức bản chất tạo kiềm n(OH⁻) = 2n(O) + 2n(H₂)):</b> Khi hỗn hợp kim loại và oxit của chúng tan vào nước, ion <code>OH⁻</code> chỉ được sinh ra từ hai cơ chế: (1) oxit nhận nước <code>O²⁻ + H₂O ⟶ 2OH⁻</code> (cứ <code>1 O</code> sinh <code>2 OH⁻</code>), và (2) kim loại khử nước <code>2H₂O + 2e ⟶ H₂↑ + 2OH⁻</code> (cứ <code>1 H₂</code> bay lên để lại đúng <code>2 OH⁻</code>!). Do đó:</p>' +
          '<div class="math-block">n(OH⁻) = 2 · n(O) + 2 · n(H₂) ⟹ 0.40 = 2 × 0.10 + 2 · n(H₂) ⟹ n(H₂) = 0.10 mol</div>' +
          '<p><b>Bước 3 (Ưu thế tuyệt đối):</b> Công thức <code>n(OH⁻) = 2n(O) + 2n(H₂)</code> thậm chí không cần dùng tới con số <code>19.90 g</code> và nguyên tử khối <code>23, 137</code> nếu đã biết tổng <code>OH⁻</code> và <code>n(O)</code>!</p>',
        finalAnswerHtml: 'Số mol khí <code>H₂</code> thoát ra khi hòa tan hoàn toàn hỗn hợp vào nước bằng <code>0.1 mol</code> (<code>0.10 mol</code>).',
        answerCalcHtml: '<code>n(OH⁻) = 2 × 0.10 + 0.20 = 0.40 mol</code> và <code>n(O) = 1.60 ÷ 16.0 = 0.10 mol ⟹ n(H₂) = (0.40 − 2 × 0.10) ÷ 2 = 0.10 mol</code>.',
        answerVerifyHtml: 'Kiểm tra khối lượng: <code>m<sub>hh</sub> + m(H₂O<sub>pư</sub>) = 19.90 + 0.30 × 18.0 = 25.30 g</code>; vế sản phẩm <code>m(Ba(OH)₂) + m(NaOH) + m(H₂) = 0.10 × 171.0 + 0.20 × 40.0 + 0.10 × 2.0 = 17.10 + 8.00 + 0.20 = 25.30 g</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy sai lầm thường gặp trong bài toán quy đổi {Na, Ba, O}</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Quên hệ số 2 của nguyên tử Oxi trong phương trình Bảo toàn Electron):</b> Viết nhầm <code>O⁰ + 1e ⟶ O⁻¹</code> hoặc quên nhân <code>2</code> cho <code>n(O)</code> (lấy <code>0.40 = 0.10 + 2n(H₂) ⟹ n(H₂) = 0.15 mol</code> sai!). Mỗi nguyên tử <code>O</code> luôn nhận đủ <code>2e</code> để xuống <code>O⁻²</code>.</li>' +
            '<li><b>Bẫy 2 (Đếm thiếu hệ số 2 nhóm OH⁻ của Ba(OH)₂):</b> Cộng vội <code>n(OH⁻) = 0.10 + 0.20 = 0.30 mol</code> dẫn tới đáp số sai <code>n(H₂) = 0.05 mol</code>.</li>' +
            '<li><b>Bẫy 3 (Sa lầy đặt 4 ẩn a, b, c, d cho Na, Ba, Na₂O, BaO):</b> Cố giải riêng số mol từng chất trong khi hệ 4 ẩn chỉ có 3 phương trình độc lập, gây mất thời gian vô ích trong phòng thi.</li>' +
          '</ul>'
      },

      exam3: {
        title: 'Hòa Tan Hỗn Hợp Zn – ZnO Trong Dung Dịch NaOH Tạo Muối Natri Zincat Na₂ZnO₂',
        exam: 'Đề Thi Chuyên Hóa Lớp 9–10 & Olympic Hóa Học THCS',
        twistSummary: 'Khác với nhôm hóa trị III tạo muối NaAlO₂ (tỉ lệ 1 NaOH : 1 Al), kẽm mang hóa trị II nên tạo muối natri zincat Na₂ZnO₂ đòi hỏi đúng 2 mol NaOH cho mỗi 1 mol nguyên tử Zn (dù từ Zn hay ZnO)!',
        answerUnit: 'M',
        answerTolerance: { value: 2.0, relTol: 0.004, absTol: 0.01 },
        answerPlaceholder: 'Nhập nồng độ mol C_M của dung dịch NaOH đã dùng (M)...',
        acceptedAnswers: ['2', '2.0', '2,0', '2.00'],
        statementHtml:
          '<p>Hòa tan hoàn toàn <code>14.6 g</code> hỗn hợp bột gồm kẽm kim loại <code>Zn</code> và kẽm oxit <code>ZnO</code> (cho <code>Zn = 65.0, O = 16.0</code>) trong <code>200 mL</code> dung dịch <code>NaOH</code> dùng vừa đủ, sau phản ứng thu được <code>0.10 mol</code> khí <code>H₂</code> và dung dịch trong suốt chỉ chứa một muối duy nhất là natri zincat <code>Na₂ZnO₂</code>.</p>' +
          '<p>Tính nồng độ mol <code>C<sub>M</sub></code> của dung dịch <code>NaOH</code> đã dùng (theo đơn vị <code>M</code>).</p>',
        hints: [
          'Trong hỗn hợp <code>Zn</code> và <code>ZnO</code>, chỉ có đơn chất kim loại <code>Zn</code> khử nước/kiềm sinh ra khí <code>H₂</code> (<code>Zn + 2NaOH ⟶ Na₂ZnO₂ + H₂↑</code>), còn oxit lưỡng tính <code>ZnO</code> tan tạo muối và nước không sinh khí!',
          'Từ <code>n(H₂) = 0.10 mol</code> tìm ngay <code>n(Zn)</code> và khối lượng <code>m(Zn)</code>, lấy <code>14.6 g</code> trừ đi để tìm khối lượng và số mol của <code>ZnO</code> (<code>M = 81.0 g/mol</code>).',
          'Chú ý công thức muối <code>Na₂ZnO₂</code> có <b><code>2</code> nguyên tử <code>Na</code> đi với <code>1</code> nguyên tử <code>Zn</code></b>: bảo toàn nguyên tố cho <code>n(NaOH) = 2 × [n(Zn) + n(ZnO)]</code>!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Rất nhiều học sinh làm quen với nhôm (<code>Al + NaOH + H₂O ⟶ NaAlO₂ + 1.5H₂</code>, tỉ lệ <code>1 Na : 1 Al</code>) nên khi gặp kẽm cũng phản xạ máy móc gán tỉ lệ <code>1 NaOH : 1 Zn</code> và sập bẫy ngay lập tức! Vì kẽm có hóa trị <code>II</code> không đổi, gốc axit zincat <code>ZnO₂²⁻</code> (hoặc viết dạng phức hiđroxo thực tế trong nước là <code>[Zn(OH)₄]²⁻</code>) mang điện tích <b><code>2−</code></b>, bắt buộc phải ghép với <b><code>2</code> ion <code>Na⁺</code></b> tạo muối <code>Na₂ZnO₂</code> (hay <code>Na₂[Zn(OH)₄]</code>). Nhờ dung dịch sau phản ứng vừa đủ chỉ chứa duy nhất muối <code>Na₂ZnO₂</code>, ta chỉ cần tìm tổng số mol nguyên tố <code>Zn</code> rồi nhân đôi là chốt ngay số mol <code>NaOH</code>!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Tách riêng số mol kim loại Zn từ khí H₂):</b> Bảo toàn electron <code>2·n(Zn) = 2·n(H₂) ⟹ n(Zn) = 0.10 mol</code>, nặng <code>6.50 g</code>.</li>' +
            '<li><b>Mở khóa 2 (Tìm số mol ZnO từ phần khối lượng còn lại):</b> <code>m(ZnO) = 14.6 − 6.50 = 8.10 g ⟹ n(ZnO) = 8.10 ÷ 81.0 = 0.10 mol</code>.</li>' +
            '<li><b>Mở khóa 3 (Bảo toàn tỉ lệ 2 Na : 1 Zn trong Na₂ZnO₂):</b> Tổng <code>n<sub>Σ</sub>(Zn) = 0.20 mol ⟹ n(NaOH) = 2 × 0.20 = 0.40 mol</code>, chia cho <code>0.200 L</code> chốt <code>C<sub>M</sub> = 2.00 M</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Viết phương trình hòa tan trong NaOH &amp; Tính số mol Zn từ lượng khí H₂):</b></p>' +
          '<ul>' +
            '<li>Khi cho hỗn hợp <code>Zn</code> và <code>ZnO</code> vào dung dịch <code>NaOH</code> vừa đủ, xảy ra hai phản ứng tạo cùng một muối <code>Na₂ZnO₂</code>:</li>' +
          '</ul>' +
          '<div class="math-block">Zn + 2NaOH ' + H.rxn('') + ' Na₂ZnO₂ + H₂↑ &nbsp;(1) &nbsp;&nbsp;;&nbsp;&nbsp; ZnO + 2NaOH ' + H.rxn('') + ' Na₂ZnO₂ + H₂O &nbsp;(2)</div>' +
          '<p>Vì chỉ có phản ứng (1) của kim loại <code>Zn</code> sinh ra khí <code>H₂</code> với tỉ lệ mol <code>1 : 1</code>, ta tính được ngay số mol và khối lượng của <code>Zn</code> trong hỗn hợp:</p>' +
          '<div class="math-block">n(Zn) = n(H₂) = 0.10 mol ⟹ m(Zn) = 0.10 mol × 65.0 g/mol = 6.50 g</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Hỗn hợp đầu chứa <code>0.10 mol Zn</code> (<code>6.50 g</code>).</p>' +
          '<p><b>Bước 2 (Tính khối lượng và số mol oxit lưỡng tính ZnO trong hỗn hợp):</b> Trừ khối lượng <code>Zn</code> khỏi tổng khối lượng hỗn hợp <code>14.6 g</code> rồi chia cho <code>M(ZnO) = 65.0 + 16.0 = 81.0 g/mol</code>:</p>' +
          '<div class="math-block">m(ZnO) = 14.6 − 6.50 = 8.10 g ⟹ n(ZnO) = ' + H.frac('8.10 g', '81.0 g/mol') + ' = 0.10 mol</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Phần còn lại của hỗn hợp là <code>0.10 mol ZnO</code>.</p>' +
          '<p><b>Bước 3 (Tính tổng số mol NaOH phản ứng &amp; Nồng độ mol C<sub>M</sub>):</b> Theo cả hai phương trình (1) và (2) (hoặc Bảo toàn nguyên tố Natri – Kẽm trong muối duy nhất <code>Na₂ZnO₂</code>), mỗi mol <code>Zn</code> hay <code>ZnO</code> đều tiêu thụ đúng <code>2 mol NaOH</code>:</p>' +
          '<div class="math-block">n(NaOH) = 2 × n(Zn) + 2 × n(ZnO) = 2 × (0.10 + 0.10) = 0.40 mol</div>' +
          '<p>Đổi thể tích dung dịch <code>V = 200 mL = 0.200 L</code>, nồng độ mol của dung dịch <code>NaOH</code> đã dùng là:</p>' +
          '<div class="math-block">C<sub>M</sub>(NaOH) = ' + H.frac('0.40 mol', '0.200 L') + ' = 2.00 M</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Nồng độ mol của dung dịch <code>NaOH</code> đã dùng bằng chính xác <code>2 M</code> (<code>2.00 M</code>).</p>' +
          '<p><b>Bước 4 (Lưu ý biểu diễn phức chất hiđroxo chuẩn IUPAC &amp; Kiểm chứng):</b></p>' +
          '<ul>' +
            '<li><b>Đối chiếu dạng phức hiđroxo trong dung dịch nước:</b> Dù viết dưới dạng khan quy ước <code>Na₂ZnO₂</code> hay dạng phức tứ diện thực tế <code>Na₂[Zn(OH)₄]</code> (<code>Zn + 2NaOH + 2H₂O ⟶ Na₂[Zn(OH)₄] + H₂↑</code>), tỉ lệ mol <code>NaOH : Zn</code> vẫn bất biến bằng <code>2 : 1</code> và cho cùng kết quả <code>C<sub>M</sub> = 2.00 M</code>!</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Đáp số <code>2 M</code> chính xác tuyệt đối theo mọi cách biểu diễn muối zincat.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Quy đổi hỗn hợp {Zn, ZnO} thành {Zn, O} &amp; Áp dụng Bảo toàn Electron tìm n(Zn) tổng):</b> Tách tưởng tượng hỗn hợp <code>14.6 g</code> thành nguyên tố <code>Zn</code> và <code>O</code>. Vì chỉ có <code>Zn</code> tự do chưa ghép với <code>O</code> mới nhường electron cho <code>H₂</code>, bảo toàn electron toàn trình <code>2·n<sub>Σ</sub>(Zn) = 2·n(O) + 2·n(H₂)</code> kết hợp phương trình khối lượng <code>65·n<sub>Σ</sub>(Zn) + 16·n(O) = 14.6</code>:</p>' +
          '<div class="math-block">n(O) = n<sub>Σ</sub>(Zn) − n(H₂) = n<sub>Σ</sub>(Zn) − 0.10 ⟹ 65 · n<sub>Σ</sub>(Zn) + 16 · [n<sub>Σ</sub>(Zn) − 0.10] = 14.6</div>' +
          '<p><b>Bước 2 (Giải một dòng ra tổng nguyên tử Zn &amp; Bảo toàn điện tích dung dịch Na₂ZnO₂):</b></p>' +
          '<div class="math-block">81 · n<sub>Σ</sub>(Zn) = 16.2 ⟹ n<sub>Σ</sub>(Zn) = 0.20 mol ⟹ n(Na⁺) = 2 · n(ZnO₂²⁻) = 0.40 mol ⟹ C<sub>M</sub> = ' + H.frac('0.40', '0.200') + ' = 2.00 M</div>' +
          '<p><b>Bước 3 (Khi nào Cách 2 phát huy uy lực):</b> Khi hỗn hợp mở rộng lên 3–4 chất <code>{Zn, ZnO, Zn(OH)₂}</code> hoặc kim loại bị oxi hóa dở dang ngoài không khí rồi hòa vào <code>NaOH</code>, kỹ thuật gộp tổng <code>n<sub>Σ</sub>(Zn)</code> qua hệ <code>(65, 16)</code> giải gọn không cần tách từng chất!</p>',
        finalAnswerHtml: 'Nồng độ mol <code>C<sub>M</sub></code> của dung dịch <code>NaOH</code> đã dùng bằng <code>2 M</code> (<code>2.00 M</code>).',
        answerCalcHtml: '<code>n(Zn) = n(H₂) = 0.10 mol (6.50 g) ⟹ n(ZnO) = (14.6 − 6.50) ÷ 81.0 = 0.10 mol ⟹ n(NaOH) = 2 × (0.10 + 0.10) = 0.40 mol ⟹ C<sub>M</sub> = 0.40 ÷ 0.200 = 2.00 M</code>.',
        answerVerifyHtml: 'Dung dịch cuối chứa <code>0.20 mol Na₂ZnO₂</code> (chứa <code>0.40 mol Na</code> khớp <code>0.200 L × 2.00 M = 0.40 mol NaOH</code> và <code>0.20 mol Zn</code> khớp <code>0.10 Zn + 0.10 ZnO</code>).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy sai hệ số chết người của Bài 3 (Kẽm vs Nhôm trong kiềm)</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Viết sai công thức muối thành NaZnO₂ theo thói quen của NaAlO₂!):</b> Quên mất kẽm hóa trị II nên đặt tỉ lệ <code>1 NaOH : 1 Zn</code>, tính ra <code>n(NaOH) = 0.20 mol</code> và trả lời sai một nửa <code>C<sub>M</sub> = 1.00 M</code>!</li>' +
            '<li><b>Bẫy 2 (Quên lượng NaOH tiêu tốn để hòa tan oxit lưỡng tính ZnO):</b> Chỉ tính <code>NaOH</code> phản ứng với kim loại <code>Zn</code> sinh khí <code>H₂</code> (<code>0.20 mol</code>) mà bỏ quên <code>0.10 mol ZnO</code> cũng ăn thêm <code>0.20 mol NaOH</code>.</li>' +
            '<li><b>Bẫy 3 (Gán nhầm n(H₂) = 1.5 × n(Zn) như của nhôm hóa trị III):</b> Kẽm chỉ nhường <code>2e</code> nên <code>1 mol Zn</code> sinh đúng <code>1.0 mol H₂</code> chứ không phải <code>1.5 mol H₂</code>!</li>' +
          '</ul>'
      },

      exam4: {
        title: 'Bẫy Hệ Số Hai Nhóm OH⁻ Khi Cho Hỗn Hợp Bột Ba – Al Vào Nước Dư',
        exam: 'Đề Thi Tuyển Sinh Chuyên Hóa & Olympic KHTN Cấp Quốc Gia THCS',
        twistSummary: 'Khác với Na chỉ sinh 1 OH⁻, mỗi mol kim loại kiềm thổ Ba sinh ra 1 mol Ba(OH)₂ mang tới 2 mol OH⁻ nên hòa tan được tối đa 2 mol Al — phải xét bài toán chất dư–chất hết giữa OH⁻ (0.20 mol) và Al (0.25 mol)!',
        answerUnit: 'mol',
        answerTolerance: { value: 0.40, relTol: 0.004, absTol: 0.005 },
        answerPlaceholder: 'Nhập tổng số mol khí H₂ thoát ra (mol)...',
        acceptedAnswers: ['0.4', '0.40', '0,4', '0,40'],
        statementHtml:
          '<p>Cho hỗn hợp bột gồm <code>0.10 mol Ba</code> (<code>13.7 g</code>) và <code>0.25 mol Al</code> (<code>6.75 g</code>) vào một cốc đựng lượng nước lấy rất dư, khuấy kỹ cho đến khi mọi phản ứng hóa học ngừng hoàn toàn.</p>' +
          '<p>Tính tổng số mol khí <code>H₂</code> thoát ra sau khi phản ứng kết thúc (theo đơn vị <code>mol</code>).</p>',
        hints: [
          'Bước 1: <code>0.10 mol Ba</code> tác dụng hoàn toàn với nước dư theo phương trình <code>Ba + 2H₂O ⟶ Ba(OH)₂ + H₂↑</code>, sinh ra bao nhiêu mol khí <code>H₂</code> ở giai đoạn đầu và bao nhiêu mol ion <code>OH⁻</code>?',
          'Chú ý hệ số vàng: <code>1 mol Ba(OH)₂</code> cung cấp tới <b><code>2 mol OH⁻</code></b> nên hòa tan được tối đa <code>2 mol Al</code> theo phương trình ion <code>Al + OH⁻ + H₂O ⟶ AlO₂⁻ + 1.5H₂↑</code>!',
          'So sánh lượng <code>OH⁻</code> có được (<code>0.20 mol</code>) với lượng <code>Al</code> ban đầu (<code>0.25 mol</code>): chất nào hết, chất nào dư? Tính lượng <code>H₂</code> ở giai đoạn hai theo chất hết rồi cộng với lượng <code>H₂</code> của <code>Ba</code>!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán "hai tầng bẫy kép" kinh điển nhất của đề tuyển sinh Chuyên Hóa! Tầng bẫy thứ nhất nằm ở hóa trị <code>II</code> của Bari: mỗi nguyên tử <code>Ba</code> khi tan vào nước giải phóng <code>1</code> phân tử <code>H₂</code> và tạo ra <code>Ba(OH)₂</code> chứa <b><code>2</code> nhóm <code>OH⁻</code></b>, trong khi bản chất hòa tan nhôm theo phương trình ion rút gọn chỉ cần đúng <b><code>1 OH⁻</code> cho <code>1 Al</code></b> (<code>Al + OH⁻ + H₂O ⟶ AlO₂⁻ + 1.5H₂</code>). Như vậy <code>0.10 mol Ba</code> đủ sức hòa tan tới <code>0.20 mol Al</code> (chứ không phải <code>0.10 mol Al</code>!). Tầng bẫy thứ hai nằm ở phép so sánh chất giới hạn: đề cho <code>0.25 mol Al &gt; 0.20 mol OH⁻</code>, nên chỉ có <code>0.20 mol Al</code> được tan còn <code>0.05 mol Al</code> nằm lại dưới đáy cốc!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Khí H₂ và kiềm OH⁻ từ Ba tác dụng với nước):</b> <code>0.10 mol Ba</code> sinh <code>n₁(H₂) = 0.10 mol</code> và <code>0.10 mol Ba(OH)₂</code> ứng với <code>n(OH⁻) = 0.20 mol</code>.</li>' +
            '<li><b>Mở khóa 2 (Xác định chất giới hạn ở phản ứng hòa tan Al):</b> So sánh <code>n(Al) = 0.25 mol</code> và <code>n(OH⁻) = 0.20 mol</code> theo tỉ lệ <code>1 : 1</code> thấy <code>OH⁻</code> hết, nên chỉ có <code>n(Al<sub>pư</sub>) = 0.20 mol</code> tan ra, sinh <code>n₂(H₂) = 1.5 × 0.20 = 0.30 mol</code>.</li>' +
            '<li><b>Mở khóa 3 (Cộng tổng lượng khí H₂ hai giai đoạn):</b> <code>n<sub>Σ</sub>(H₂) = 0.10 + 0.30 = 0.40 mol</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Phân tích phản ứng của kim loại kiềm thổ Ba với nước dư):</b></p>' +
          '<ul>' +
            '<li>Khi thả hỗn hợp vào nước dư, toàn bộ <code>0.10 mol Ba</code> phản ứng hoàn toàn trước để tạo dung dịch bazơ mạnh <code>Ba(OH)₂</code> và giải phóng khí <code>H₂</code> giai đoạn 1:</li>' +
          '</ul>' +
          '<div class="math-block">Ba + 2H₂O ' + H.rxn('') + ' Ba(OH)₂ + H₂↑</div>' +
          '<p>Theo phương trình: <code>n₁(H₂) = n(Ba) = 0.10 mol</code> và số mol kiềm sinh ra là <code>n(Ba(OH)₂) = 0.10 mol</code>, cung cấp tổng số mol ion hiđroxit <code>n(OH⁻) = 2 × 0.10 = 0.20 mol</code>.</p>' +
          '<p>✅ <b>Chốt Bước 1:</b> Giai đoạn 1 thu được <code>n₁(H₂) = 0.10 mol</code> và dung dịch chứa <code>0.10 mol Ba(OH)₂</code> (<code>0.20 mol OH⁻</code>).</p>' +
          '<p><b>Bước 2 (Xét chất dư – chất hết trong phản ứng hòa tan Al bởi dung dịch Ba(OH)₂):</b> Nhôm tác dụng với dung dịch <code>Ba(OH)₂</code> tạo muối bari aluminat <code>Ba(AlO₂)₂</code> theo phương trình phân tử (và ion rút gọn):</p>' +
          '<div class="math-block">2Al + Ba(OH)₂ + 2H₂O ' + H.rxn('') + ' Ba(AlO₂)₂ + 3H₂↑ &nbsp;&nbsp;(hay: Al + OH⁻ + H₂O ' + H.rxn('') + ' AlO₂⁻ + 1.5H₂↑)</div>' +
          '<p>Lập tỉ số chất giới hạn trên phương trình phân tử: <code>n(Al) ÷ 2 = 0.25 ÷ 2 = 0.125 &gt; n(Ba(OH)₂) ÷ 1 = 0.100</code>. Vậy <b><code>Ba(OH)₂</code> phản ứng hết</b> và <code>Al</code> còn dư! Số mol <code>Al</code> thực tế bị hòa tan là <code>n(Al<sub>pư</sub>) = 2 × 0.10 = 0.20 mol</code> (còn dư <code>0.25 − 0.20 = 0.05 mol Al</code> không tan).</p>' +
          '<p>✅ <b>Chốt Bước 2:</b> Chất giới hạn là <code>Ba(OH)₂ (0.10 mol)</code>, kéo theo đúng <code>0.20 mol Al</code> tham gia phản ứng.</p>' +
          '<p><b>Bước 3 (Tính lượng khí H₂ giai đoạn 2 &amp; Tổng số mol H₂ thoát ra):</b> Tính số mol <code>H₂</code> ở giai đoạn 2 theo lượng <code>Ba(OH)₂</code> phản ứng hết rồi cộng với giai đoạn 1:</p>' +
          '<div class="math-block">n₂(H₂) = 3 × n(Ba(OH)₂) = 3 × 0.10 = 0.30 mol ⟹ n<sub>tổng</sub>(H₂) = n₁(H₂) + n₂(H₂) = 0.10 + 0.30 = 0.40 mol</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Tổng số mol khí <code>H₂</code> thoát ra sau khi phản ứng ngừng hoàn toàn bằng <code>0.4 mol</code> (<code>0.40 mol</code>).</p>' +
          '<p><b>Bước 4 (Kiểm chứng trạng thái dung dịch cuối cùng &amp; Khối lượng chất rắn sót lại):</b></p>' +
          '<ul>' +
            '<li><b>Thành phần hệ sau phản ứng:</b> Dung dịch chứa duy nhất <code>0.10 mol Ba(AlO₂)₂</code>, dưới đáy cốc còn <code>0.05 mol × 27.0 = 1.35 g</code> bột <code>Al</code> không tan, và tổng khí bay lên là <code>0.40 mol H₂</code>.</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Đáp số <code>0.4 mol</code> vượt qua trọn vẹn cả hai tầng kiểm tra tỉ lượng và chất giới hạn.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Xác định lượng chất khử thực tế qua Bảo toàn Điện tích dung dịch cuối):</b> Vì <code>n(Al) = 0.25 mol &gt; 2·n(Ba) = 0.20 mol</code> nên nhôm dư, dung dịch cuối cùng chỉ chứa ion <code>Ba²⁺ (0.10 mol)</code> và <code>AlO₂⁻</code>. Bảo toàn điện tích khóa ngay lượng nhôm đã chuyển vào dung dịch: <code>n(AlO₂⁻) = 2 × n(Ba²⁺) = 0.20 mol</code>.</p>' +
          '<p><b>Bước 2 (Áp dụng Bảo toàn Electron một dòng cho toàn bộ quá trình):</b> Có <code>0.10 mol Ba</code> (nhường <code>2e</code>) và <code>0.20 mol Al</code> tan (nhường <code>3e</code>) chuyển toàn bộ electron cho khí <code>H₂</code> (nhận <code>2e</code>):</p>' +
          '<div class="math-block">2 · n(H₂) = 2 × n(Ba) + 3 × n(Al<sub>tan</sub>) = 2 × 0.10 + 3 × 0.20 = 0.80 mol ⟹ n(H₂) = 0.40 mol</div>' +
          '<p><b>Bước 3 (Công thức tổng quát cực nhanh cho Ba + Al vào nước dư khi Al dư):</b> Cứ <code>1 mol Ba</code> kéo theo <code>2 mol Al</code> cùng tan nhường tổng cộng <code>2 + 2 × 3 = 8 mol e</code>, tức luôn sinh ra đúng <b><code>4.0 × n(Ba) = 4.0 × 0.10 = 0.40 mol H₂</code></b>!</p>',
        finalAnswerHtml: 'Tổng số mol khí <code>H₂</code> thoát ra sau khi phản ứng kết thúc bằng <code>0.4 mol</code> (<code>0.40 mol</code>).',
        answerCalcHtml: '<code>n₁(H₂) = n(Ba) = 0.10 mol</code>; <code>n(OH⁻) = 2 × 0.10 = 0.20 mol &lt; 0.25 mol Al ⟹ n₂(H₂) = 1.5 × 0.20 = 0.30 mol ⟹ n<sub>Σ</sub>(H₂) = 0.10 + 0.30 = 0.40 mol</code>.',
        answerVerifyHtml: 'Bảo toàn electron: <code>0.10 mol Ba × 2 + 0.20 mol Al × 3 = 0.80 mol e = 2 × 0.40 mol H₂</code> (khớp 100%, còn lại <code>0.05 mol Al</code> rắn chưa phản ứng).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Ba cái bẫy khiến hơn 70% thí sinh mất điểm ở Bài 4 (Ba + Al vào nước)</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Áp dụng rập khuôn tỉ lệ 1 : 1 của Na + Al cho Ba + Al!):</b> Tưởng <code>0.10 mol Ba</code> chỉ hòa tan được <code>0.10 mol Al</code> (quên rằng <code>Ba(OH)₂</code> có <code>2</code> nhóm <code>OH⁻</code>!), dẫn tới tính thiếu <code>n(H₂) = 0.10 + 0.15 = 0.25 mol</code>.</li>' +
            '<li><b>Bẫy 2 (Không xét chất dư – chất hết, cho toàn bộ 0.25 mol Al tan sạch!):</b> Lấy bừa <code>n(H₂) = 0.10 + 1.5 × 0.25 = 0.475 mol</code> mà quên kiểm tra lượng kiềm <code>0.20 mol OH⁻</code> đã cạn kiệt trước khi nhôm tan hết.</li>' +
            '<li><b>Bẫy 3 (Quên cộng lượng khí H₂ = 0.10 mol thoát ra ở giai đoạn 1 của Ba với nước):</b> Chỉ tính riêng lượng <code>H₂</code> ở phương trình <code>2Al + Ba(OH)₂ + 2H₂O</code> (<code>0.30 mol</code>) rồi kết luận vội <code>0.30 mol</code>!</li>' +
          '</ul>'
      }
    }
  ]);

  /* ========================================================================
     CẤP ĐỘ 3 — CHUYÊN ĐỀ 309: NHÓM HALOGEN (TỰ OXI HÓA–KHỬ, Δm, CLORUA VÔI, NƯỚC CLO)
     ======================================================================== */
  window.COMPILED_LEVEL_3 = (window.COMPILED_LEVEL_3 || []).concat([
    {
      id: 309,
      grade: 3,
      domain: 'inorg',
      curriculumRank: 3.5,
      traditions: ['vn', 'ru_eu', 'us'],
      topic: 'Chuyên đề 09: Nhóm Halogen: Tự Oxi Hóa–Khử Cl₂/KOH, Đẩy Halogenua Δm, Clorua Vôi & Nước Clo',
      shortTitle: 'Nhóm Halogen: Tự Oxi Hóa–Khử Cl₂/KOH, Đẩy Halogenua Δm, Clorua Vôi & Nước Clo',
      title: 'Phản Ứng Tự Oxi Hóa – Khử Song Song Tạo KClO Và KClO₃ Khi Sục Cl₂ Vào KOH Ấm',
      exam: 'Olympic 30/4 Lớp 10, Duyên Hải Bắc Bộ & Vseros Inorganic Chemistry',
      stars: 4,
      vizId: 'chem_309_halogen_hno3',
      vizTitle: 'Phòng Thí Nghiệm Tự Oxi Hóa–Khử Cl₂/KOH Theo Nhiệt Độ, Đẩy Halogenua & Nước Clo',
      vizGuideHtml: 'Điều chỉnh nhiệt độ dung dịch KOH hoặc nồng độ cân bằng Cl₂(aq) để quan sát sự phân nhánh tỉ lệ KClO / KClO₃, bậc đẩy halogenua Cl₂ > Br₂ > I₂ và pH nước clo.',
      answerUnit: 'mol',
      answerTolerance: { value: 0.07, relTol: 0.005, absTol: 0.001 },
      answerPlaceholder: 'Nhập số mol muối KClO₃ sau phản ứng (mol)...',
      acceptedAnswers: ['0.07', '0,07', '0.070'],
      statementHtml:
        '<p>Ở nhiệt độ phòng khí <code>Cl₂</code> tác dụng với dung dịch <code>KOH</code> tạo <code>KCl</code> và <code>KClO</code>, trong khi đun nóng trên <code>70 °C</code> tạo <code>KCl</code> và <code>KClO₃</code>. Khi sục hoàn toàn <code>0.30 mol</code> khí <code>Cl₂</code> vào dung dịch chứa <code>0.80 mol KOH</code> được đun ấm ở vùng nhiệt độ trung gian, phản ứng xảy ra đồng thời theo cả hai hướng tạo dung dịch chứa hỗn hợp <code>KCl, KClO, KClO₃</code> và còn lại <code>0.20 mol KOH</code> dư. Kết quả phân tích định lượng ion clorua cho biết số mol <code>KCl</code> trong dung dịch bằng <code>0.44 mol</code>.</p>' +
        '<p>Tính số mol muối <code>KClO₃</code> có trong dung dịch sau phản ứng (theo đơn vị <code>mol</code>).</p>',
      hints: [
        'Gọi <code>x = n(KClO)</code> và <code>y = n(KClO₃)</code> (<code>mol</code>). Toàn bộ <code>0.30 mol Cl₂</code> (tức <code>0.60 mol</code> nguyên tử <code>Cl</code>) đi vào ba muối <code>KCl (0.44 mol)</code>, <code>KClO (x)</code> và <code>KClO₃ (y)</code>!',
        'Kiểm tra chéo Bảo toàn nguyên tố Kali: lượng <code>KOH</code> thực tế phản ứng là <code>0.80 − 0.20 = 0.60 mol</code>, khớp tuyệt đối với tổng <code>0.60 mol</code> ba muối (vì mỗi muối đều có tỉ lệ <code>K : Cl = 1 : 1</code>).',
        'Áp dụng Bảo toàn Electron cho quá trình tự oxi hóa – khử của <code>Cl⁰</code>: tổng mol e nhường <code>1·x + 5·y</code> (lên <code>Cl⁺¹</code> và <code>Cl⁺⁵</code>) bằng tổng mol e nhận <code>1·n(KCl) = 0.44</code>!'
      ],
      thinkingHtml:
        '<p><b>Giải nghĩa bản chất từ gốc:</b> Ở vùng nhiệt độ ấm trung gian (<code>40–60 °C</code>), ion hipoclorit <code>ClO⁻</code> vừa sinh ra bị tự phân hủy một phần theo động học bậc cao <code>3ClO⁻ ⟶ 2Cl⁻ + ClO₃⁻</code>, dẫn tới sự cùng tồn tại của ba trạng thái số oxi hóa của clo là <code>Cl⁻¹ (KCl)</code>, <code>Cl⁺¹ (KClO)</code> và <code>Cl⁺⁵ (KClO₃)</code>. Điểm đẹp nhất về mặt cấu trúc của hệ này là mọi muối sinh ra đều là muối đơn của axit một nấc chứa đúng <code>1 K</code> và <code>1 Cl</code>, nên dữ kiện <code>KOH</code> phản ứng <code>0.80 − 0.20 = 0.60 mol</code> tự động trùng khớp với tổng nguyên tử clo <code>2 × 0.30 = 0.60 mol</code>. Hai phương trình độc lập thực sự quyết định nghiệm chính là <b>Bảo toàn nguyên tố Clo</b> và <b>Bảo toàn Electron</b>!</p>' +
        '<ol>' +
          '<li><b>Mở khóa 1 (Bảo toàn nguyên tố Clo khóa tổng x + y):</b> <code>n(KCl) + n(KClO) + n(KClO₃) = 2·n(Cl₂) = 0.60 ⟹ x + y = 0.60 − 0.44 = 0.16 mol</code>.</li>' +
          '<li><b>Mở khóa 2 (Bảo toàn Electron khóa tổng trọng số x + 5y):</b> <code>Cl⁰</code> xuống <code>Cl⁻¹</code> nhận <code>1e</code> (<code>0.44 mol e</code>), còn <code>Cl⁰</code> lên <code>Cl⁺¹</code> nhường <code>1e</code> và lên <code>Cl⁺⁵</code> nhường <code>5e</code>, cho <code>x + 5y = 0.44</code>.</li>' +
          '<li><b>Mở khóa 3 (Trừ vế theo vế tìm ngay y = n(KClO₃)):</b> <code>4y = 0.44 − 0.16 = 0.28 ⟹ y = 0.07 mol</code> (và <code>x = 0.09 mol</code>).</li>' +
        '</ol>',
      solutions: [
        {
          tab: 'Cách 1: Bảo toàn Nguyên tố & Electron ★',
          title: 'Giải hệ 2 ẩn (x + y = 0.16 ; x + 5y = 0.44) bằng Bảo toàn Clo và Bảo toàn Electron',
          bodyHtml:
            '<p><b>Bước 1 (Đặt ẩn số mol các muối chứa oxi &amp; Kiểm tra tính tương thích của dữ kiện KOH):</b></p>' +
            '<ul>' +
              '<li>Gọi <code>x = n(KClO)</code> và <code>y = n(KClO₃)</code> (đơn vị: <code>mol</code>; <code>x, y &gt; 0</code>). Đề bài đã cho <code>n(KCl) = 0.44 mol</code> và khí <code>Cl₂</code> phản ứng hết (<code>0.30 mol</code>).</li>' +
              '<li>Kiểm tra lượng <code>KOH</code> đã phản ứng: <code>n(KOH<sub>pư</sub>) = 0.80 − 0.20 = 0.60 mol</code>. Vì cả ba muối <code>KCl, KClO, KClO₃</code> đều có tỉ lệ nguyên tử <code>K : Cl = 1 : 1</code>, tổng số mol muối theo Kali (<code>0.60 mol</code>) khớp tuyệt đối với tổng nguyên tử Clo (<code>2 × 0.30 = 0.60 mol</code>).</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Đặt <code>x = n(KClO)</code>, <code>y = n(KClO₃)</code> với tổng số mol nguyên tử <code>Cl</code> đi vào ba muối bằng <code>0.60 mol</code>.</p>' +
            '<p><b>Bước 2 (Thiết lập phương trình Bảo toàn Nguyên tố Clo và Bảo toàn Electron):</b></p>' +
            '<ul>' +
              '<li><b>Bảo toàn nguyên tố Clo:</b> <code>0.44 + x + y = 2 × 0.30 = 0.60 ⟹ x + y = 0.16</code> &nbsp;(1).</li>' +
              '<li><b>Bảo toàn Electron</b> cho quá trình tự oxi hóa – khử từ mức chuẩn <code>Cl⁰</code> (trong đó <code>Cl⁰ + 1e ⟶ Cl⁻¹</code>, còn <code>Cl⁰ ⟶ Cl⁺¹ + 1e</code> và <code>Cl⁰ ⟶ Cl⁺⁵ + 5e</code>):</li>' +
            '</ul>' +
            '<div class="math-block">1 · x + 5 · y = 1 · n(KCl) = 0.44 &nbsp;(2)</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Thu được hệ hai phương trình tuyến tính siêu gọn <code>x + y = 0.16</code> và <code>x + 5y = 0.44</code>.</p>' +
            '<p><b>Bước 3 (Khử x để giải trực tiếp số mol muối KClO₃):</b> Lấy phương trình (2) trừ đi phương trình (1) vế theo vế:</p>' +
            '<div class="math-block">(x + 5y) − (x + y) = 0.44 − 0.16 ⟹ 4y = 0.28 ⟹ y = ' + H.frac('0.28', '4') + ' = 0.07 mol</div>' +
            '<p>(Thế ngược vào (1) tìm được số mol hipoclorit đi kèm là <code>x = n(KClO) = 0.16 − 0.07 = 0.09 mol</code>).</p>' +
            '<p>✅ <b>Chốt Bước 3:</b> Số mol muối <code>KClO₃</code> tạo thành trong dung dịch bằng chính xác <code>0.07 mol</code>.</p>' +
            '<p><b>Bước 4 (Kiểm chứng toàn diện bằng Bảo toàn Nguyên tố Oxi và Hiđro):</b></p>' +
            '<ul>' +
              '<li><b>Kiểm tra nước và oxi:</b> Toàn bộ <code>H</code> trong <code>0.60 mol KOH</code> phản ứng chuyển vào nước <code>⟹ n(H₂O) = 0.30 mol</code>. Tổng nguyên tử <code>O</code> ở vế sản phẩm là <code>1·n(KClO) + 3·n(KClO₃) + 1·n(H₂O) = 0.09 + 3 × 0.07 + 0.30 = 0.60 mol = n(KOH<sub>pư</sub>)</code> (khớp 100%!).</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Nghiệm <code>n(KClO₃) = 0.07 mol</code> khép kín đồng thời cả 4 nguyên tố <code>K, Cl, O, H</code> và electron.</p>'
        },
        {
          tab: 'Cách 2: Hai phản ứng phân tử song song',
          title: 'Đặt tiến độ riêng cho 2 phương trình tự oxi hóa – khử độc lập tạo KClO và KClO₃',
          bodyHtml:
            '<p><b>Bước 1 (Viết hai phương trình hóa học phân tử xảy ra song song trong KOH ấm):</b></p>' +
            '<div class="math-block">Cl₂ + 2KOH ' + H.rxn('') + ' KCl + KClO + H₂O &nbsp;(A)</div>' +
            '<div class="math-block">3Cl₂ + 6KOH ' + H.rxn('t°') + ' 5KCl + KClO₃ + 3H₂O &nbsp;(B)</div>' +
            '<ul>' +
              '<li>Gọi <code>a = n(KClO)</code> là số mol phản ứng (A) và <code>b = n(KClO₃)</code> là số mol <code>KClO₃</code> sinh ra ở phản ứng (B) (<code>a, b &gt; 0</code>).</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Biểu diễn toàn bộ lượng chất tham gia và sản phẩm qua cặp ẩn tiến độ <code>(a, b)</code>.</p>' +
            '<p><b>Bước 2 (Lập hệ phương trình theo tổng mol khí Cl₂ và tổng mol muối KCl):</b> Nhìn thẳng hệ số tỉ lượng trên hai phương trình (A) và (B):</p>' +
            '<ul>' +
              '<li>Tổng số mol khí <code>Cl₂</code> đã dùng: <code>a + 3b = 0.30</code> &nbsp;(1).</li>' +
              '<li>Tổng số mol muối <code>KCl</code> thu được từ hai hướng: <code>a + 5b = 0.44</code> &nbsp;(2).</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 2:</b> Hệ phương trình theo tiến độ phản ứng là <code>a + 3b = 0.30</code> và <code>a + 5b = 0.44</code>.</p>' +
            '<p><b>Bước 3 (Trừ hai phương trình để tìm thẳng b = n(KClO₃)):</b> Lấy phương trình (2) trừ đi phương trình (1) triệt tiêu ngay ẩn <code>a</code>:</p>' +
            '<div class="math-block">(a + 5b) − (a + 3b) = 0.44 − 0.30 ⟹ 2b = 0.14 ⟹ b = n(KClO₃) = 0.07 mol</div>' +
            '<p>(Đồng thời <code>a = 0.30 − 3 × 0.07 = 0.09 mol KClO</code>).</p>' +
            '<p>✅ <b>Chốt Bước 3:</b> Chỉ một phép trừ đơn giản cho ngay kết quả <code>n(KClO₃) = 0.07 mol</code>.</p>' +
            '<p><b>Bước 4 (Kiểm chứng lượng KOH dư từ hai phương trình phân tử):</b></p>' +
            '<ul>' +
              '<li><b>Đối chiếu lượng kiềm tiêu thụ:</b> Tổng <code>n(KOH<sub>pư</sub>) = 2a + 6b = 2 × 0.09 + 6 × 0.07 = 0.18 + 0.42 = 0.60 mol</code>, để lại <code>n(KOH<sub>dư</sub>) = 0.80 − 0.60 = 0.20 mol</code> đúng như đề bài cho!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Cách giải theo tiến độ phân tử hoàn toàn tương đương và đối chứng chặt chẽ với Cách 1.</p>'
        },
        {
          tab: 'Cách 3: Bảo toàn Oxi từ KOH phản ứng',
          title: 'Giải không cần Bảo toàn Electron thông qua cân bằng nguyên tử Oxi giữa KOH, muối và H₂O',
          bodyHtml:
            '<p><b>Bước 1 (Tìm số mol nước sinh ra từ lượng KOH đã phản ứng bằng Bảo toàn Hiđro):</b></p>' +
            '<ul>' +
              '<li>Lượng kiềm thực sự tham gia phản ứng là <code>n(KOH<sub>pư</sub>) = 0.80 − 0.20 = 0.60 mol</code>.</li>' +
              '<li>Vì ba muối <code>KCl, KClO, KClO₃</code> đều không chứa nguyên tử <code>H</code>, toàn bộ <code>H</code> từ <code>0.60 mol KOH</code> phản ứng chuyển hết vào nước tạo thành: <code>n(H₂O<sub>sinh ra</sub>) = 0.60 ÷ 2 = 0.30 mol</code>.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Phản ứng sinh ra đúng <code>0.30 mol H₂O</code> từ <code>0.60 mol KOH</code> phản ứng.</p>' +
            '<p><b>Bước 2 (Áp dụng Bảo toàn Nguyên tố Oxi cho phần chất thực sự phản ứng):</b> Toàn bộ <code>0.60 mol</code> nguyên tử <code>O</code> trong <code>KOH<sub>pư</sub></code> phân bố vào <code>KClO (x mol)</code>, <code>KClO₃ (y mol)</code> và <code>H₂O<sub>sinh ra</sub> (0.30 mol)</code>:</p>' +
            '<div class="math-block">1 · x + 3 · y + 1 · n(H₂O<sub>sinh ra</sub>) = n(KOH<sub>pư</sub>) ⟹ x + 3y = 0.60 − 0.30 = 0.30</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Khai thác bảo toàn Oxi thu được phương trình độc lập <code>x + 3y = 0.30</code>.</p>' +
            '<p><b>Bước 3 (Kết hợp Bảo toàn Kali/Clo x + y = 0.16 &amp; Giải tìm y):</b> Kết hợp với <code>x + y = 0.60 − 0.44 = 0.16</code>:</p>' +
            '<div class="math-block">(x + 3y) − (x + y) = 0.30 − 0.16 ⟹ 2y = 0.14 ⟹ y = n(KClO₃) = 0.07 mol</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Giải thuần túy bằng bảo toàn nguyên tố (không cần nhớ số oxi hóa!) vẫn ra chính xác <code>0.07 mol</code>.</p>' +
            '<p><b>Bước 4 (Giá trị tư duy đa chiều trong Olympic Hóa học):</b></p>' +
            '<ul>' +
              '<li><b>Bản chất toán học:</b> Trong một phản ứng hóa học khép kín, định luật Bảo toàn Electron thực chất là hệ quả tổ hợp tuyến tính của các định luật Bảo toàn Nguyên tố và Bảo toàn Điện tích — do đó Cách 1 và Cách 3 là hai mặt gương soi của cùng một chân lý vật chất!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Cả ba con đường độc lập đều hội tụ về <code>n(KClO₃) = 0.07 mol</code>.</p>'
        }
      ],
      finalAnswerHtml: 'Số mol muối <code>KClO₃</code> có trong dung dịch sau phản ứng bằng <code>0.07 mol</code> (đi kèm <code>0.09 mol KClO</code>).',
      answerCalcHtml: '<code>x + y = 2 × 0.30 − 0.44 = 0.16</code> và <code>x + 5y = 0.44 ⟹ 4y = 0.28 ⟹ y = n(KClO₃) = 0.07 mol</code>.',
      answerVerifyHtml: 'Kiểm tra: <code>n(Cl) = 0.44 + 0.09 + 0.07 = 0.60 mol = 2 × 0.30</code>; <code>n<sub>e nhường</sub> = 0.09 + 5 × 0.07 = 0.44 mol = n<sub>e nhận</sub></code> (khớp 100%).',
      trapHtml:
        '<div class="trap-title">⚠️ Các bẫy sai lầm thường gặp trong phản ứng tự oxi hóa – khử Cl₂ + KOH</div>' +
        '<ul>' +
          '<li><b>Bẫy 1 (Lấy tổng KOH ban đầu 0.80 mol thay vì KOH phản ứng 0.60 mol):</b> Không trừ đi <code>0.20 mol KOH</code> dư nên viết nhầm <code>0.44 + x + y = 0.80 ⟹ x + y = 0.36</code> dẫn tới kết quả sai hoàn toàn (<code>y = 0.02 mol</code>).</li>' +
          '<li><b>Bẫy 2 (Nhầm số electron trao đổi của KClO₃ là +3e thay vì +5e!):</b> Trong muối clorat <code>KClO₃</code>, clo mang số oxi hóa <code>+5</code> (<code>+1 + x − 6 = 0</code>), không phải <code>+3</code> (vốn là của muối clorit <code>KClO₂</code>!).</li>' +
          '<li><b>Bẫy 3 (Quên nhân hệ số 2 khi bảo toàn nguyên tố Clo từ phân tử Cl₂):</b> Viết nhầm <code>0.44 + x + y = 0.30</code> dẫn tới tổng số mol âm vô lý!</li>' +
        '</ul>',
      mindsetHtml: '<p><b>Tư duy cốt lõi:</b> Mọi bài toán tự oxi hóa – khử nhiều nấc của halogen (<code>Cl₂, Br₂, I₂</code> trong kiềm) đều được mở khóa ngay bằng cặp đôi bất biến: <b>Bảo toàn nguyên tố Halogen</b> và <b>Bảo toàn Electron quanh mốc <code>X⁰</code></b>!</p>',

      exam2: {
        title: 'Tăng Giảm Khối Lượng Hai Nấc Khi Xử Lý Hỗn Hợp NaCl – NaBr – NaI Bằng Br₂ Rồi Cl₂',
        exam: 'Olympic 30/4, HSG Tỉnh Lớp 10 & USNCO Stoichiometry',
        twistSummary: 'Phương pháp tăng giảm khối lượng Δm hai bậc nối tiếp: nấc 1 Br₂ chỉ đẩy I⁻ (giảm 47.0 g/mol) đồng thời sinh thêm NaBr mới; nấc 2 Cl₂ đẩy toàn bộ NaBr (gồm cả NaBr gốc lẫn NaBr mới sinh, giảm 44.5 g/mol)!',
        answerUnit: 'g',
        answerTolerance: { value: 11.7, relTol: 0.004, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng NaCl có sẵn trong hỗn hợp X ban đầu (g)...',
        acceptedAnswers: ['11.7', '11.70', '11,7', '11,70'],
        statementHtml:
          '<p>Hòa tan hoàn toàn <code>37.00 g</code> hỗn hợp muối rắn <code>X</code> gồm <code>NaCl, NaBr</code> và <code>NaI</code> (cho <code>Na = 23.0, Cl = 35.5, Br = 80.0, I = 127.0</code>) vào nước, thêm lượng dư nước brom <code>Br₂</code> rồi đun cô cạn hoàn toàn đến khối lượng không đổi thu được <code>32.30 g</code> hỗn hợp muối khan <code>Y</code>. Hòa tan toàn bộ lượng muối <code>Y</code> này vào nước, sục tiếp khí <code>Cl₂</code> dư vào rồi lại cô cạn hoàn toàn thu được <code>23.40 g</code> một muối khan duy nhất <code>Z</code>.</p>' +
          '<p>Tính khối lượng <code>NaCl</code> có sẵn trong <code>37.00 g</code> hỗn hợp <code>X</code> ban đầu (theo đơn vị <code>g</code>).</p>',
        hints: [
          'Khi cô cạn ở nấc 1 (<code>+ Br₂</code> dư), cả <code>Br₂</code> dư dễ bay hơi lẫn <code>I₂</code> thăng hoa đều bay đi hết: chỉ có <code>NaI</code> biến thành <code>NaBr</code> làm khối lượng muối rắn giảm <code>ΔM₁ = 127.0 − 80.0 = 47.0 g/mol</code>!',
          'Ở nấc 2 (<code>+ Cl₂</code> dư), toàn bộ <code>NaBr</code> trong <code>Y</code> biến thành <code>NaCl</code> làm khối lượng muối giảm <code>ΔM₂ = 80.0 − 35.5 = 44.5 g/mol</code> — nhưng nhớ rằng lượng <code>NaBr</code> ở nấc 2 gồm cả <code>NaBr</code> ban đầu cộng với <code>NaBr</code> vừa sinh ra từ <code>NaI</code> ở nấc 1!',
          'Muối duy nhất <code>Z</code> nặng <code>23.40 g</code> ở cuối cùng chính là <code>NaCl</code> (<code>M = 58.5 g/mol</code>): tính tổng mol <code>Na</code> từ <code>23.40 ÷ 58.5</code> rồi trừ số mol <code>NaBr + NaI</code> ở nấc 2 là ra thẳng <code>n(NaCl<sub>gốc</sub>)</code> siêu nhanh!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Quy luật hoạt động oxi hóa giảm dần từ trên xuống dưới trong nhóm VIIA (<code>Cl₂ &gt; Br₂ &gt; I₂</code>) biến quy trình hai bước này thành một "cái sàng phân bậc chọn lọc": ở nấc 1, <code>Br₂</code> không đụng được tới <code>NaCl</code> mà chỉ thay thế gốc <code>I⁻ (127.0)</code> bằng <code>Br⁻ (80.0)</code>; khi đun cô cạn, <code>Br₂</code> dư và tinh thể <code>I₂</code> thăng hoa bay sạch khỏi chén sứ nên độ hụt cân <code>4.70 g</code> đo chính xác số mol <code>NaI</code>! Sang nấc 2, <code>Cl₂</code> quét nốt toàn bộ gốc <code>Br⁻ (80.0)</code> trong chén về <code>Cl⁻ (35.5)</code>, biến cả ba muối ban đầu thành một chất duy nhất là <code>NaCl</code> với tổng số mol cation <code>Na⁺</code> được bảo toàn nguyên vẹn từ đầu đến cuối!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Độ giảm khối lượng nấc 1 khóa n(NaI)):</b> <code>Δm₁ = 37.00 − 32.30 = 4.70 g ⟹ n(NaI) = 4.70 ÷ (127.0 − 80.0) = 0.10 mol</code>.</li>' +
            '<li><b>Mở khóa 2 (Độ giảm khối lượng nấc 2 khóa tổng n(NaBr trong Y)):</b> <code>Δm₂ = 32.30 − 23.40 = 8.90 g ⟹ n(NaBr<sub>trong Y</sub>) = 8.90 ÷ (80.0 − 35.5) = 0.20 mol</code> (chính là tổng <code>n(NaBr<sub>gốc</sub>) + n(NaI<sub>gốc</sub>)</code>!).</li>' +
            '<li><b>Mở khóa 3 (Bảo toàn Natri từ 23.40 g NaCl cuối):</b> Tổng <code>n(NaCl<sub>cuối</sub>) = 23.40 ÷ 58.5 = 0.40 mol ⟹ n(NaCl<sub>gốc</sub>) = 0.40 − 0.20 = 0.20 mol</code>, nặng <code>11.7 g</code>!</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Phân tích phản ứng đẩy halogen nấc 1 với Br₂ dư &amp; Tính số mol NaI ban đầu):</b></p>' +
          '<ul>' +
            '<li>Gọi <code>a, b, c</code> (<code>mol</code>) lần lượt là số mol <code>NaCl, NaBr, NaI</code> có sẵn trong <code>37.00 g</code> hỗn hợp <code>X</code>.</li>' +
            '<li>Khi thêm <code>Br₂</code> dư rồi cô cạn hoàn toàn (<code>Br₂</code> dư và <code>I₂</code> sinh ra đều bay hơi/thăng hoa hết), chỉ xảy ra phản ứng: <code>2NaI + Br₂</code> ' + H.rxn('') + ' <code>2NaBr + I₂↑</code>.</li>' +
            '<li>Cứ <code>1 mol NaI</code> chuyển thành <code>1 mol NaBr</code> làm khối lượng muối rắn giảm <code>ΔM₁ = 127.0 − 80.0 = 47.0 g/mol</code>:</li>' +
          '</ul>' +
          '<div class="math-block">c = n(NaI) = ' + H.frac('37.00 − 32.30', '127.0 − 80.0') + ' = ' + H.frac('4.70 g', '47.0 g/mol') + ' = 0.10 mol</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Hỗn hợp đầu có <code>c = 0.10 mol NaI</code>; muối khan <code>Y (32.30 g)</code> gồm <code>a mol NaCl</code> và <code>(b + 0.10) mol NaBr</code>.</p>' +
          '<p><b>Bước 2 (Phân tích phản ứng nấc 2 với Cl₂ dư &amp; Tính số mol NaBr ban đầu):</b> Khi sục <code>Cl₂</code> dư vào dung dịch của <code>Y</code> rồi cô cạn, toàn bộ <code>(b + 0.10) mol NaBr</code> chuyển hết thành <code>NaCl</code> theo phản ứng <code>2NaBr + Cl₂</code> ' + H.rxn('') + ' <code>2NaCl + Br₂↑</code> (mỗi mol giảm <code>ΔM₂ = 80.0 − 35.5 = 44.5 g/mol</code>):</p>' +
          '<div class="math-block">b + 0.10 = ' + H.frac('32.30 − 23.40', '80.0 − 35.5') + ' = ' + H.frac('8.90 g', '44.5 g/mol') + ' = 0.20 mol ⟹ b = n(NaBr<sub>gốc</sub>) = 0.10 mol</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Hỗn hợp <code>X</code> ban đầu chứa <code>b = 0.10 mol NaBr</code>.</p>' +
          '<p><b>Bước 3 (Xác định khối lượng NaCl ban đầu từ muối khan Z duy nhất):</b> Muối khan duy nhất <code>Z</code> nặng <code>23.40 g</code> ở cuối thí nghiệm chính là <code>NaCl</code> (<code>M = 58.5 g/mol</code>). Bảo toàn nguyên tố Natri cho toàn bộ quá trình (<code>n(NaCl<sub>cuối</sub>) = a + b + c</code>):</p>' +
          '<div class="math-block">a + b + c = ' + H.frac('23.40 g', '58.5 g/mol') + ' = 0.40 mol ⟹ a = 0.40 − (0.10 + 0.10) = 0.20 mol</div>' +
          '<div class="math-block">m(NaCl<sub>ban đầu</sub>) = 0.20 mol × 58.5 g/mol = 11.70 g = 11.7 g</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Khối lượng <code>NaCl</code> có sẵn trong <code>37.00 g</code> hỗn hợp <code>X</code> bằng chính xác <code>11.7 g</code>.</p>' +
          '<p><b>Bước 4 (Thử lại tổng khối lượng 3 muối trong X &amp; 2 muối trong Y):</b></p>' +
          '<ul>' +
            '<li><b>Kiểm chứng <code>m(X)</code>:</b> <code>11.70 g NaCl + 0.10 × 103.0 g NaBr + 0.10 × 150.0 g NaI = 11.70 + 10.30 + 15.00 = 37.00 g</code> (khớp 100%).</li>' +
            '<li><b>Kiểm chứng <code>m(Y)</code>:</b> <code>11.70 g NaCl + 0.20 × 103.0 g NaBr = 11.70 + 20.60 = 32.30 g</code> (khớp 100%).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Bộ nghiệm <code>(0.20 ; 0.10 ; 0.10) mol</code> khớp tuyệt đối ở cả ba mốc cân <code>37.00 g → 32.30 g → 23.40 g</code>.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Nhìn tắt từ Y sang Z để tìm trực tiếp khối lượng NaCl gốc mà không cần giải nấc 1!):</b> Hãy quan sát chén muối <code>Y (32.30 g)</code> chỉ gồm hai chất: toàn bộ lượng <code>NaCl</code> ban đầu (vẫn nằm nguyên không đổi từ đầu!) và tổng lượng <code>NaBr</code> (<code>n<sub>Y</sub>(NaBr)</code>). Khi xử lý <code>Y</code> bằng <code>Cl₂</code> dư ra <code>23.40 g NaCl</code>, lượng <code>NaBr</code> trong <code>Y</code> đã biến thành một lượng <code>NaCl</code> mới sinh có số mol đúng bằng:</p>' +
          '<div class="math-block">n(NaCl<sub>mới sinh từ Y</sub>) = n<sub>Y</sub>(NaBr) = ' + H.frac('32.30 − 23.40', '44.5') + ' = 0.20 mol ⟹ m(NaCl<sub>mới sinh</sub>) = 0.20 × 58.5 = 11.70 g</div>' +
          '<p><b>Bước 2 (Lấy tổng NaCl cuối trừ phần NaCl mới sinh):</b></p>' +
          '<div class="math-block">m(NaCl<sub>có sẵn ban đầu</sub>) = 23.40 g − 11.70 g = 11.70 g = 11.7 g</div>' +
          '<p><b>Bước 3 (Phát hiện bất ngờ cho thi tốc độ):</b> Nếu đề chỉ hỏi riêng khối lượng <code>NaCl</code> ban đầu, con số <code>37.00 g</code> thậm chí là dữ kiện thừa dùng để kiểm tra chéo — chỉ cần hai mốc cân <code>32.30 g</code> và <code>23.40 g</code> là giải xong trong 10 giây!</p>',
        finalAnswerHtml: 'Khối lượng <code>NaCl</code> có sẵn trong <code>37.00 g</code> hỗn hợp <code>X</code> ban đầu bằng <code>11.7 g</code>.',
        answerCalcHtml: '<code>n<sub>Y</sub>(NaBr) = (32.30 − 23.40) ÷ (80.0 − 35.5) = 0.20 mol ⟹ m(NaCl<sub>gốc</sub>) = 23.40 − 0.20 × 58.5 = 11.7 g</code>.',
        answerVerifyHtml: 'Kiểm tra đầy đủ: <code>0.20 mol NaCl (11.70 g) + 0.10 mol NaBr (10.30 g) + 0.10 mol NaI (15.00 g) = 37.00 g</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy kinh điển của bài toán tăng giảm khối lượng muối halogenua</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Quên trừ lượng NaBr mới sinh từ NaI khi đề hỏi phần trăm NaBr ban đầu):</b> Gán nhầm toàn bộ <code>0.20 mol NaBr</code> ở nấc 2 là <code>NaBr</code> có sẵn trong <code>X</code> (thực tế <code>NaBr</code> gốc chỉ có <code>0.20 − 0.10 = 0.10 mol</code>!).</li>' +
            '<li><b>Bẫy 2 (Lấy độ chênh phân tử khối của phân tử đôi Br₂ / I₂ là 94 g/mol mà quên chia 2 cho 1 mol muối):</b> Chia nhầm <code>4.70 ÷ 94.0 = 0.05 mol NaI</code> làm sai lệch toàn bộ hệ số mol.</li>' +
            '<li><b>Bẫy 3 (Trả lời tổng khối lượng NaCl lúc cuối 23.40 g thay vì NaCl có sẵn ban đầu 11.7 g):</b> Không phân biệt lượng <code>NaCl</code> gốc với lượng <code>NaCl</code> sinh thêm do <code>Cl₂</code> đẩy <code>Br⁻</code>.</li>' +
          '</ul>'
      },

      exam3: {
        title: 'Định Lượng Hàm Lượng Clo Hoạt Động Trong Bột Tẩy Trắng Clorua Vôi CaOCl₂',
        exam: 'Đề Thi HSG Hóa 10 Chuyên & Công Nghệ Hóa Học Vô Cơ',
        twistSummary: 'Clorua vôi CaOCl₂ là muối hỗn tạp chứa 1 gốc Cl⁻¹ và 1 gốc OCl⁻¹ (Cl⁺¹), khi gặp HCl dư xảy ra phản ứng hợp quy Cl⁺¹ + Cl⁻¹ ⟶ Cl₂⁰ nên 1 mol CaOCl₂ giải phóng trọn 1 mol phân tử Cl₂ (71.0 g)!',
        answerUnit: '%',
        answerTolerance: { value: 49.7, relTol: 0.004, absTol: 0.1 },
        answerPlaceholder: 'Nhập hàm lượng clo hoạt động của mẫu clorua vôi (%)...',
        acceptedAnswers: ['49.7', '49,7', '49.70'],
        statementHtml:
          '<p>Trong công nghiệp hóa chất tẩy trắng và khử trùng nguồn nước, chất lượng thương phẩm của bột clorua vôi được đánh giá bằng <b>hàm lượng clo hoạt động</b> — định nghĩa là khối lượng khí <code>Cl₂</code> (<code>M = 71.0 g/mol</code>, tính bằng gam) giải phóng ra khi cho đúng <code>100.0 g</code> mẫu bột tẩy tác dụng với lượng dư dung dịch axit <code>HCl</code> theo phản ứng <code>CaOCl₂ + 2HCl</code> ' + H.rxn('') + ' <code>CaCl₂ + Cl₂↑ + H₂O</code>. Một mẫu bột clorua vôi kỹ thuật chứa <code>88.9%</code> khối lượng <code>CaOCl₂</code> nguyên chất (cho <code>Ca = 40.0, O = 16.0, Cl = 35.5</code> nên <code>M = 127.0 g/mol</code>), phần còn lại là tạp chất trơ (như <code>CaCl₂, Ca(OH)₂</code>) không sinh khí <code>Cl₂</code> khi gặp <code>HCl</code>.</p>' +
          '<p>Tính hàm lượng clo hoạt động của mẫu clorua vôi trên (theo đơn vị <code>%</code>).</p>',
        hints: [
          'Theo đúng định nghĩa của đề bài, hãy chọn một mẫu chuẩn nặng đúng <code>100.0 g</code> bột clorua vôi kỹ thuật: trong đó có bao nhiêu gam và bao nhiêu mol <code>CaOCl₂</code> nguyên chất?',
          'Nhìn vào phương trình hợp quy oxi hóa – khử <code>CaOCl₂ + 2HCl ⟶ CaCl₂ + Cl₂↑ + H₂O</code>: cứ <code>1.00 mol CaOCl₂</code> tác dụng với <code>HCl</code> dư sinh ra đúng <code>1.00 mol</code> phân tử khí <code>Cl₂</code>!',
          'Nhân số mol <code>Cl₂</code> sinh ra từ <code>100.0 g</code> mẫu với khối lượng mol phân tử <code>M(Cl₂) = 71.0 g/mol</code> để thu trực tiếp phần trăm hàm lượng clo hoạt động.'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Công thức cấu tạo thực sự của clorua vôi là muối hỗn tạp <code>Cl–Ca–O–Cl</code>: hai nguyên tử clo trong cùng một phân tử mang hai vai trò hoàn toàn trái ngược — một nguyên tử là anion clorua <code>Cl⁻¹</code> không có tính oxi hóa, nguyên tử kia nằm trong gốc hipoclorit <code>OCl⁻¹</code> mang số oxi hóa <code>Cl⁺¹</code>! Vì sao chỉ có <code>1</code> nguyên tử <code>Cl⁺¹</code> mà hàm lượng "clo hoạt động" lại tính bằng cả phân tử <code>Cl₂ (71.0 g/mol)</code> gồm <code>2</code> nguyên tử clo? Bởi vì về mặt <b>năng lực nhận electron tẩy trắng</b>, một ion <code>Cl⁺¹</code> khi bị khử về <code>Cl⁻¹</code> nhận đúng <code>2</code> electron (<code>Cl⁺¹ + 2e ⟶ Cl⁻¹</code>), tương đương y hệt một phân tử khí clo nguyên chất <code>Cl₂⁰ + 2e ⟶ 2Cl⁻¹</code> (và khi gặp <code>HCl</code> thực tế nó kéo thêm <code>1 Cl⁻¹</code> để hóa thân thành đúng <code>1</code> phân tử <code>Cl₂</code>!).</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Chuẩn hóa 100.0 g bột tẩy kỹ thuật):</b> Khối lượng <code>CaOCl₂</code> nguyên chất là <code>88.9 g</code>, chia cho <code>M = 127.0 g/mol</code> ra đúng số mol cực đẹp <code>0.700 mol</code>.</li>' +
            '<li><b>Mở khóa 2 (Tỉ lệ hợp quy 1 CaOCl₂ : 1 Cl₂):</b> Số mol khí <code>Cl₂</code> giải phóng bằng <code>0.700 mol</code>.</li>' +
            '<li><b>Mở khóa 3 (Nhân M(Cl₂) = 71.0 g/mol):</b> <code>m(Cl₂) = 0.700 × 71.0 = 49.7 g</code> trên <code>100.0 g</code> mẫu ⟹ hàm lượng clo hoạt động bằng <code>49.7%</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Chọn mẫu chuẩn 100.0 g bột clorua vôi kỹ thuật &amp; Tính số mol CaOCl₂):</b></p>' +
          '<ul>' +
            '<li>Xét một mẫu chuẩn có khối lượng <code>m<sub>mẫu</sub> = 100.0 g</code> bột clorua vôi kỹ thuật.</li>' +
            '<li>Khối lượng muối hỗn tạp <code>CaOCl₂</code> nguyên chất trong mẫu là <code>m(CaOCl₂) = 100.0 × 88.9% = 88.9 g</code> (với <code>M(CaOCl₂) = 40.0 + 16.0 + 2 × 35.5 = 127.0 g/mol</code>).</li>' +
          '</ul>' +
          '<div class="math-block">n(CaOCl₂) = ' + H.frac('88.9 g', '127.0 g/mol') + ' = 0.700 mol</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Trong <code>100.0 g</code> bột tẩy kỹ thuật có đúng <code>0.700 mol CaOCl₂</code> nguyên chất.</p>' +
          '<p><b>Bước 2 (Phân tích phản ứng giải phóng Cl₂ với HCl dư):</b> Khi cho mẫu tác dụng với dung dịch <code>HCl</code> dư, các tạp chất trơ (<code>CaCl₂, Ca(OH)₂</code>) không sinh khí <code>Cl₂</code>, chỉ có <code>CaOCl₂</code> tham gia phản ứng hợp quy oxi hóa – khử:</p>' +
          '<div class="math-block">CaOCl₂ + 2HCl ' + H.rxn('') + ' CaCl₂ + Cl₂↑ + H₂O &nbsp;&nbsp;(bản chất ion: OCl⁻ + Cl⁻ + 2H⁺ ' + H.rxn('') + ' Cl₂↑ + H₂O)</div>' +
          '<p>Theo tỉ lệ phương trình <code>1 : 1</code>, số mol khí <code>Cl₂</code> giải phóng ra từ <code>100.0 g</code> bột mẫu là:</p>' +
          '<div class="math-block">n(Cl₂) = n(CaOCl₂) = 0.700 mol</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Mẫu <code>100.0 g</code> giải phóng chính xác <code>0.700 mol</code> khí <code>Cl₂</code>.</p>' +
          '<p><b>Bước 3 (Tính khối lượng Cl₂ sinh ra &amp; Chốt hàm lượng clo hoạt động):</b> Nhân số mol <code>Cl₂</code> với khối lượng mol phân tử <code>M(Cl₂) = 2 × 35.5 = 71.0 g/mol</code>:</p>' +
          '<div class="math-block">m(Cl₂) = 0.700 mol × 71.0 g/mol = 49.7 g ⟹ %Cl<sub>hoạt động</sub> = ' + H.frac('49.7 g', '100.0 g') + ' × 100% = 49.7%</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Hàm lượng clo hoạt động của mẫu clorua vôi kỹ thuật bằng chính xác <code>49.7%</code>.</p>' +
          '<p><b>Bước 4 (Đối chiếu giới hạn trần lý thuyết của CaOCl₂ tinh khiết 100%):</b></p>' +
          '<ul>' +
            '<li><b>Trần lý thuyết:</b> Ngay cả <code>CaOCl₂</code> tinh khiết <code>100%</code> cũng chỉ đạt tối đa <code>(71.0 ÷ 127.0) × 100% ≈ 55.91%</code> clo hoạt động (bột clorua vôi thương phẩm loại tốt trên thị trường thường đạt <code>35% – 50%</code>, khớp hoàn hảo với mức <code>49.7%</code>!).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Kết quả <code>49.7%</code> hoàn toàn chuẩn xác về cả mặt hóa phân tích lẫn tiêu chuẩn công nghiệp.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Tính hàm lượng clo hoạt động theo đương lượng oxi hóa mà không cần viết phản ứng với HCl):</b> Trong tiêu chuẩn ISO/TCVN kiểm định mọi chất tẩy gốc clo (<code>NaClO, CaOCl₂, Ca(OCl)₂, ClO₂</code>), hàm lượng clo hoạt động của một chất có khối lượng mol <code>M</code> trao đổi <code>Z</code> electron oxi hóa luôn bằng <code>(Z ÷ 2) × 71.0 ÷ M</code> (vì <code>1 mol Cl₂ = 71.0 g</code> trao đổi <code>2 mol e</code>!):</p>' +
          '<div class="math-block">%Cl<sub>hoạt động (CaOCl₂ 100%)</sub> = ' + H.frac('(2 ÷ 2) × 71.0', '127.0') + ' × 100% = ' + H.frac('71.0', '127.0') + ' × 100%</div>' +
          '<p><b>Bước 2 (Nhân trực tiếp với độ tinh khiết 88.9% của mẫu bột):</b></p>' +
          '<div class="math-block">%Cl<sub>hoạt động (mẫu)</sub> = 88.9% × ' + H.frac('71.0', '127.0') + ' = 0.700 × 71.0% = 49.7%</div>' +
          '<p><b>Bước 3 (Mở rộng siêu hữu ích):</b> Nhờ công thức đương lượng <code>(Z ÷ 2) × 71.0 ÷ M</code>, ngay cả với hợp chất như <code>NaClO₂</code> (<code>Cl⁺³ ⟶ Cl⁻¹</code> nhận <code>Z = 4e</code>!) bạn cũng tính được ngay <code>1 mol NaClO₂ (90.5 g)</code> tương đương tới <code>2 × 71.0 = 142.0 g</code> clo hoạt động (tức <code>&gt; 100%</code> khối lượng của chính nó!).</p>',
        finalAnswerHtml: 'Hàm lượng clo hoạt động của mẫu bột clorua vôi bằng <code>49.7%</code>.',
        answerCalcHtml: '<code>%Cl<sub>hoạt động</sub> = 88.9% × (71.0 ÷ 127.0) = 0.700 × 71.0% = 49.7%</code>.',
        answerVerifyHtml: 'Trong <code>100.0 g</code> bột có <code>88.9 g CaOCl₂ = 0.700 mol</code>; tác dụng <code>HCl</code> dư sinh <code>0.700 mol Cl₂ = 49.7 g Cl₂</code> ứng với <code>49.7%</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy nhận thức thường gặp khi tính Clo hoạt động của CaOCl₂</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Chỉ nhân 35.5 thay vì 71.0 vì thấy trong CaOCl₂ chỉ có 1 nguyên tử Cl⁺¹!):</b> Nhầm lẫn giữa "phần trăm khối lượng nguyên tử <code>Cl⁺¹</code> trong phân tử" (<code>24.85%</code>) với định nghĩa chuẩn "hàm lượng khí <code>Cl₂ (M = 71.0)</code> tương đương đương lượng oxi hóa" (<code>49.7%</code>).</li>' +
            '<li><b>Bẫy 2 (Viết sai công thức clorua vôi thành Ca(OCl)₂ có M = 143 g/mol!):</b> Lưu ý phân biệt <b>clorua vôi</b> (muối hỗn tạp <code>CaOCl₂</code>, <code>M = 127.0</code>) với <b>canxi hipoclorit</b> công nghiệp nồng độ cao (<code>Ca(OCl)₂</code>, <code>M = 143.0</code>, sinh <code>2 mol Cl₂</code>)!</li>' +
            '<li><b>Bẫy 3 (Quên nhân hệ số độ tinh khiết 88.9%):</b> Trả lời thẳng giá trị lý thuyết <code>55.9%</code> của <code>CaOCl₂</code> tinh khiết.</li>' +
          '</ul>'
      },

      exam4: {
        title: 'Cân Bằng Thủy Phân Dị Ly Khí Clo Trong Nước Ở 25 °C (Cl₂ + H₂O ⇌ H⁺ + Cl⁻ + HClO)',
        exam: 'Đề Chọn Đội Tuyển Quốc Gia, USNCO National & UKChO Round 1',
        twistSummary: 'Vế phải của cân bằng thủy phân Cl₂ trong nước sinh đồng thời 3 tiểu phân tan (H⁺, Cl⁻, HClO) với tỉ lệ 1 : 1 : 1 nên biểu thức hằng số cân bằng có bậc ba [H⁺]³ ÷ [Cl₂(aq)] = K_h (chứ không phải bậc hai x²!) và đề đã cho thẳng [Cl₂(aq)] lúc cân bằng!',
        answerUnit: '',
        answerTolerance: { value: 2.0, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập giá trị pH của dung dịch nước clo lúc cân bằng...',
        acceptedAnswers: ['2', '2.0', '2.00', '2,0', '2,00'],
        statementHtml:
          '<p>Khi hòa tan khí clo vào nước ở <code>25 °C</code>, một phần phân tử <code>Cl₂(aq)</code> phản ứng thuận nghịch với nước tạo axit clohiđric mạnh (phân li hoàn toàn thành <code>H⁺</code> và <code>Cl⁻</code>) và axit hipoclorơ rất yếu <code>HClO</code> (<code>K<sub>a</sub> ≈ 3.0 × 10⁻⁸</code>, bỏ qua sự phân li của <code>HClO</code> và của nước) theo cân bằng dị ly:</p>' +
          '<div class="math-block">Cl₂(aq) + H₂O(l) ' + H.eqRxn('K_h = 4.0 × 10⁻⁴') + ' H⁺(aq) + Cl⁻(aq) + HClO(aq)</div>' +
          '<p>Trong một mẫu nước clo nguyên chất (chưa thêm axit hay muối clorua từ bên ngoài), nồng độ phân tử <code>[Cl₂(aq)]</code> ở trạng thái cân bằng đo được bằng <code>2.50 × 10⁻³ M</code>.</p>' +
          '<p>Tính giá trị <code>pH</code> của dung dịch nước clo này ở trạng thái cân bằng.</p>',
        hints: [
          'Viết chính xác biểu thức hằng số cân bằng <code>K<sub>h</sub></code> (nhớ chất lỏng nguyên chất <code>H₂O(l)</code> không có mặt trong biểu thức, còn trên tử số có tích của <b>cả ba</b> nồng độ <code>[H⁺]·[Cl⁻]·[HClO]</code>!): <code>K<sub>h</sub> = ([H⁺][Cl⁻][HClO]) ÷ [Cl₂(aq)]</code>.',
          'Trong nước clo nguyên chất chưa thêm chất ngoài (và bỏ qua phân li rất yếu của <code>HClO</code>), cả <code>H⁺, Cl⁻</code> và <code>HClO</code> đều sinh ra từ cùng một cân bằng theo tỉ lệ <code>1 : 1 : 1</code> nên lúc cân bằng: <code>[H⁺] = [Cl⁻] = [HClO] = x</code>!',
          'Đọc thật kỹ đề: con số <code>2.50 × 10⁻³ M</code> đã là nồng độ <code>[Cl₂(aq)]</code> <b>ở trạng thái cân bằng</b> rồi (không phải trừ đi <code>x</code> nữa!) — thế thẳng vào <code>x³ ÷ (2.50 × 10⁻³) = 4.0 × 10⁻⁴</code> rồi khai căn bậc ba tìm <code>x</code> và <code>pH = −log₁₀(x)</code>!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Hầu hết học sinh quen mắt với cân bằng phân li axit yếu <code>HA ⇌ H⁺ + A⁻</code> có dạng bậc hai <code>x² ÷ (C − x) = K<sub>a</sub></code>, nên khi gặp cân bằng thủy phân nước clo thường mắc liền hai lỗi chí mạng: (1) viết quen tay tử số là <code>x²</code> mà quên rằng một phân tử <code>Cl₂</code> thủy phân sinh ra tới <b>ba</b> hạt chất tan độc lập (<code>H⁺</code>, <code>Cl⁻</code> và phân tử <code>HClO</code>), khiến tử số phải là <b>lũy thừa bậc ba <code>x³</code></b> (và hằng số <code>K<sub>h</sub></code> có thứ nguyên nồng độ bình phương <code>M²</code>!); (2) lấy nhầm nồng độ cân bằng <code>[Cl₂(aq)] = 2.50 × 10⁻³ M</code> trừ tiếp cho <code>x</code> (nếu trừ <code>x = 0.01 M</code> sẽ ra nồng độ âm vô nghĩa vì <code>Cl₂</code> đã thủy phân tới <code>80%</code> ở nồng độ loãng này!).</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Thiết lập đẳng thức tỉ lượng ba sản phẩm):</b> Trong nước clo nguyên chất: <code>[H⁺] = [Cl⁻] = [HClO] = x</code> (<code>M</code>).</li>' +
            '<li><b>Mở khóa 2 (Giải phương trình bậc ba gọn nhẹ với [Cl₂] cân bằng đã biết):</b> <code>x³ = K<sub>h</sub> × [Cl₂(aq)] = (4.0 × 10⁻⁴) × (2.50 × 10⁻³) = 1.00 × 10⁻⁶ ⟹ x = 1.00 × 10⁻² M</code>.</li>' +
            '<li><b>Mở khóa 3 (Tính pH và kiểm tra xấp xỉ bỏ qua phân li HClO):</b> <code>pH = −log₁₀(1.00 × 10⁻²) = 2.00</code>; tại <code>[H⁺] = 10⁻² M</code>, lượng <code>H⁺</code> từ <code>HClO</code> chỉ cỡ <code>3 × 10⁻⁸ M</code> (nhỏ hơn <code>300 000</code> lần, bỏ qua là chính xác tuyệt đối!).</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Phân tích thành phần cân bằng của mẫu nước clo nguyên chất):</b></p>' +
          '<ul>' +
            '<li>Xét cân bằng thủy phân dị ly trong nước ở <code>25 °C</code>: <code>Cl₂(aq) + H₂O(l) ⇌ H⁺(aq) + Cl⁻(aq) + HClO(aq)</code> với <code>K<sub>h</sub> = 4.0 × 10⁻⁴</code>.</li>' +
            '<li>Vì mẫu nước clo nguyên chất không chứa sẵn <code>H⁺, Cl⁻, HClO</code> từ nguồn ngoài và sự phân li của <code>HClO</code> (<code>K<sub>a</sub> ≈ 3.0 × 10⁻⁸</code>) cùng nước (<code>K<sub>w</sub> = 10⁻¹⁴</code>) là vô cùng nhỏ, nồng độ cân bằng của ba sản phẩm bằng nhau từng đôi một:</li>' +
          '</ul>' +
          '<div class="math-block">[H⁺] = [Cl⁻] = [HClO] = x &nbsp;(M, với x &gt; 0)</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Đặt <code>x = [H⁺] = [Cl⁻] = [HClO]</code> tại trạng thái cân bằng, đi cùng nồng độ cân bằng đã đo <code>[Cl₂(aq)] = 2.50 × 10⁻³ M</code>.</p>' +
          '<p><b>Bước 2 (Thiết lập biểu thức định luật tác dụng khối lượng K<sub>h</sub> bậc ba):</b> Đưa nồng độ cân bằng của cả bốn tiểu phân tan vào biểu thức hằng số cân bằng (nước lỏng là dung môi có hoạt độ bằng <code>1</code>):</p>' +
          '<div class="math-block">K<sub>h</sub> = ' + H.frac('[H⁺] · [Cl⁻] · [HClO]', '[Cl₂(aq)]') + ' = ' + H.frac('x³', '2.50 × 10⁻³') + ' = 4.0 × 10⁻⁴</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Thiết lập phương trình lũy thừa bậc ba <code>x³ ÷ (2.50 × 10⁻³) = 4.0 × 10⁻⁴</code>.</p>' +
          '<p><b>Bước 3 (Khai căn bậc ba tìm [H⁺] &amp; Tính giá trị pH của nước clo):</b> Nhân chéo tìm <code>x³</code> rồi lấy căn bậc ba chính xác:</p>' +
          '<div class="math-block">x³ = (4.0 × 10⁻⁴) × (2.50 × 10⁻³) = 10.0 × 10⁻⁷ = 1.00 × 10⁻⁶ ⟹ x = [H⁺] = (1.00 × 10⁻⁶)<sup>1/3</sup> = 1.00 × 10⁻² M</div>' +
          '<div class="math-block">pH = −log₁₀[H⁺] = −log₁₀(1.00 × 10⁻²) = 2.00</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Dung dịch nước clo ở trạng thái cân bằng có <code>pH = 2</code> (<code>2.00</code>).</p>' +
          '<p><b>Bước 4 (Kiểm định độ chặt chẽ của các phép gần đúng hóa phân tích):</b></p>' +
          '<ul>' +
            '<li><b>Kiểm tra sự ức chế phân li của HClO:</b> Với <code>[H⁺] = 0.010 M</code> và <code>[HClO] = 0.010 M</code>, nồng độ <code>[ClO⁻] = K<sub>a</sub> × [HClO] ÷ [H⁺] ≈ 3.0 × 10⁻⁸ M ≪ 0.010 M</code> (sai số <code>&lt; 0.0003%</code>!).</li>' +
            '<li><b>Tổng nồng độ clo hòa tan ban đầu:</b> <code>C₀(Cl₂) = [Cl₂(aq)] + x = 2.50 × 10⁻³ + 1.00 × 10⁻² = 1.25 × 10⁻² M</code> (tức tới <code>80.0%</code> lượng clo hòa tan đã bị thủy phân ở nồng độ này!).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Giá trị <code>pH = 2.00</code> tự洽 100% với toàn bộ hệ cân bằng ion trong dung dịch.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Biến đổi lôgarit thập phân trực tiếp từ biểu thức hằng số cân bằng K<sub>h</sub>):</b> Lấy <code>−log₁₀</code> hai vế của đẳng thức <code>[H⁺]³ = K<sub>h</sub> × [Cl₂(aq)]</code> (với định nghĩa <code>pH = −log₁₀[H⁺]</code>, <code>pK<sub>h</sub> = −log₁₀ K<sub>h</sub></code>):</p>' +
          '<div class="math-block">3 × (−log₁₀[H⁺]) = −log₁₀(K<sub>h</sub>) − log₁₀[Cl₂(aq)] ⟹ 3 · pH = −log₁₀(K<sub>h</sub> · [Cl₂(aq)])</div>' +
          '<p><b>Bước 2 (Thay tích số lũy thừa 10 và chia 3 tìm thẳng pH):</b> Vì <code>K<sub>h</sub> · [Cl₂(aq)] = (4.0 × 10⁻⁴) × (2.50 × 10⁻³) = 10⁻⁶</code> nên <code>−log₁₀(10⁻⁶) = 6.00</code>:</p>' +
          '<div class="math-block">pH = ' + H.frac('1', '3') + ' × [−log₁₀(1.00 × 10⁻⁶)] = ' + H.frac('6.00', '3') + ' = 2.00</div>' +
          '<p><b>Bước 3 (Nhận xét độ nhạy pH theo nồng độ Cl₂):</b> Công thức <code>pH = (pK<sub>h</sub> − log₁₀[Cl₂]) ÷ 3</code> cho thấy nhờ hệ số <code>1/3</code>, khi nồng độ <code>[Cl₂(aq)]</code> tăng gấp <code>1000</code> lần thì <code>pH</code> của nước clo chỉ giảm đúng <code>1.00</code> đơn vị!</p>',
        finalAnswerHtml: 'Giá trị <code>pH</code> của dung dịch nước clo ở trạng thái cân bằng bằng <code>2</code> (<code>pH = 2.00</code>).',
        answerCalcHtml: '<code>[H⁺]³ = K<sub>h</sub> × [Cl₂(aq)] = (4.0 × 10⁻⁴) × (2.50 × 10⁻³) = 1.00 × 10⁻⁶ ⟹ [H⁺] = 1.00 × 10⁻² M ⟹ pH = 2.00</code>.',
        answerVerifyHtml: 'Thay <code>[H⁺] = [Cl⁻] = [HClO] = 1.00 × 10⁻² M</code> vào biểu thức cân bằng: <code>(10⁻²)³ ÷ (2.50 × 10⁻³) = 10⁻⁶ ÷ (2.50 × 10⁻³) = 4.0 × 10⁻⁴ = K<sub>h</sub></code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Ba cái bẫy chí mạng của Bài 4 (Cân bằng thủy phân nước clo)</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Viết nhầm tử số thành bậc hai x² thay vì bậc ba x³!):</b> Quên một trong hai tiểu phân <code>Cl⁻</code> hoặc <code>HClO</code> nên giải <code>x² = 1.00 × 10⁻⁶ ⟹ x = 1.00 × 10⁻³ M</code> và trả lời sai <code>pH = 3.00</code>!</li>' +
            '<li><b>Bẫy 2 (Coi HClO cũng phân li hoàn toàn như HCl thành 2H⁺!):</b> Viết sai phương trình thành <code>Cl₂ + H₂O ⇌ 2H⁺ + Cl⁻ + ClO⁻</code> trong khi <code>HClO</code> là axit rất yếu (<code>pK<sub>a</sub> ≈ 7.5</code>) hầu như tồn tại 100% ở dạng phân tử tại <code>pH = 2</code>.</li>' +
            '<li><b>Bẫy 3 (Đặt mẫu số là 2.50×10⁻³ − x vì tưởng đề cho nồng độ ban đầu C₀!):</b> Đề bài ghi rõ nồng độ <code>[Cl₂(aq)]</code> <b>lúc cân bằng</b> là <code>2.50 × 10⁻³ M</code>; nếu đặt <code>2.50 × 10⁻³ − x</code> sẽ giải ra <code>pH ≈ 2.07</code> sai bản chất dữ kiện.</li>' +
          '</ul>'
      }
    },

    /* ======================================================================
       CẤP ĐỘ 3 — CHUYÊN ĐỀ 310: NHIỆT LƯỢNG KẾ BOM (ΔU ↔ ΔH), KIRCHHOFF & CỘNG HƯỞNG
       ====================================================================== */
    {
      id: 310,
      grade: 3,
      domain: 'phys',
      curriculumRank: 4.5,
      traditions: ['us', 'uk_eu', 'vn', 'intl'],
      topic: 'Chuyên đề 10: Nhiệt Lượng Kế Bom Đẳng Tích (ΔU ↔ ΔH), Định Luật Kirchhoff & Năng Lượng Liên Kết',
      shortTitle: 'Nhiệt Lượng Kế Bom Đẳng Tích (ΔU ↔ ΔH), Định Luật Kirchhoff & Năng Lượng Liên Kết',
      title: 'Chuyển Đổi Nhiệt Đốt Cháy Đẳng Tích ΔU Trong Bom Nhiệt Lượng Kế Sang Enthalpy Chuẩn ΔH°',
      exam: 'USNCO National, UKChO, Olympic 30/4 Lớp 10–11 & IChO Preparatory',
      stars: 4,
      vizId: 'chem_310_carnot_calorim',
      vizTitle: 'Bom Nhiệt Lượng Kế Đẳng Tích (ΔU ↔ ΔH), Chu Trình Kirchhoff ΔCp & Giản Đồ Cộng Hưởng',
      vizGuideHtml: 'Điều chỉnh lượng mẫu đốt cháy trong bom đẳng tích hoặc dải nhiệt độ Kirchhoff để quan sát sự đóng góp của số hạng Δn(khí)·RT, tích phân ΔCp·ΔT và độ hụt nhiệt hiđro hóa benzen.',
      answerUnit: 'kJ/mol',
      answerTolerance: { value: -3273.72, relTol: 0.002, absTol: 0.2 },
      answerPlaceholder: 'Nhập Δ_cH°₂₉₈ của C₆H₆(l) (VD: -3273.7)...',
      acceptedAnswers: ['-3273.7', '−3273.7', '-3273,7', '−3273,7'],
      statementHtml:
        '<p>Đốt cháy hoàn toàn <code>0.0100 mol</code> benzen lỏng <code>C₆H₆(l)</code> bằng lượng dư khí oxi trong một <b>bom nhiệt lượng kế bằng thép cứng có thể tích không đổi</b> ở nhiệt độ chuẩn <code>T = 298.15 K</code> (cho <code>R = 8.314 J/(mol·K)</code>), tạo thành khí <code>CO₂(k)</code> và nước lỏng <code>H₂O(l)</code>. Toàn bộ lượng nhiệt tỏa ra từ phản ứng làm cho hệ nhiệt lượng kế (có nhiệt dung tổng cộng <code>C<sub>cal</sub> = 10.90 kJ/K</code>) nóng thêm <code>ΔT = 3.00 K</code>.</p>' +
        '<p>Tính enthalpy đốt cháy chuẩn <code>Δ<sub>c</sub>H°₂₉₈</code> của <code>C₆H₆(l)</code> (theo đơn vị <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân, giữ rõ dấu âm).</p>',
      hints: [
        'Vì bom nhiệt lượng kế có <b>thể tích không đổi</b> (<code>ΔV = 0</code>, không sinh công giãn nở <code>PΔV</code>), nhiệt lượng phản ứng tỏa ra <code>q<sub>V</sub> = −C<sub>cal</sub> × ΔT</code> đo biến thiên <b>nội năng <code>Δ<sub>c</sub>U°</code></b> chứ chưa phải enthalpy <code>Δ<sub>c</sub>H°</code>!',
        'Chia <code>q<sub>V</sub></code> cho <code>n = 0.0100 mol</code> để tìm <code>Δ<sub>c</sub>U°₂₉₈</code> (theo <code>kJ/mol</code>), sau đó viết phương trình đốt cháy chuẩn <code>1 mol C₆H₆(l) + 7.5 O₂(k) ⟶ 6 CO₂(k) + 3 H₂O(l)</code> và chỉ đếm các chất ở <b>pha khí</b> để tìm <code>Δn<sub>khí</sub> = 6 − 7.5 = −1.5</code>!',
        'Áp dụng hệ thức chuyển đổi <code>Δ<sub>c</sub>H° = Δ<sub>c</sub>U° + Δn<sub>khí</sub> · R · T</code> (nhớ đổi <code>R = 8.314 × 10⁻³ kJ/(mol·K)</code> sang cùng đơn vị <code>kJ</code> trước khi cộng!).'
      ],
      thinkingHtml:
        '<p><b>Giải nghĩa bản chất từ gốc:</b> Khi đốt cháy chất hữu cơ trong bình thép vặn chặt nắp của bom nhiệt lượng kế Berthelot, thể tích bị khóa cứng (<code>ΔV = 0</code>) nên công thể tích bằng không và nhiệt lượng đo được chính là biến thiên nội năng <code>ΔU = q<sub>V</sub></code>. Ngược lại, đại lượng chuẩn <code>ΔH = ΔU + Δ(PV)</code> mô tả quá trình cháy ở áp suất không đổi <code>1 bar</code>. Đối với phản ứng <code>C₆H₆(l) + 7.5 O₂(k) ⟶ 6 CO₂(k) + 3 H₂O(l)</code> ở <code>298.15 K</code>, thể tích pha lỏng của <code>C₆H₆(l)</code> và <code>H₂O(l)</code> nhỏ hơn hàng nghìn lần pha khí, trong khi số mol khí giảm từ <code>7.5 mol O₂</code> xuống <code>6.0 mol CO₂</code> (<code>Δn<sub>khí</sub> = −1.5</code>). Ở áp suất không đổi, khí quyển bên ngoài sẽ nén pít-tông xuống sinh công dương lên hệ, buộc hệ phải <b>tỏa thêm</b> một lượng nhiệt <code>3.72 kJ/mol</code> nữa ra môi trường — vì thế <code>Δ<sub>c</sub>H° (−3273.7 kJ/mol)</code> âm hơn <code>Δ<sub>c</sub>U° (−3270.0 kJ/mol)</code>!</p>' +
        '<ol>' +
          '<li><b>Mở khóa 1 (Tính nội năng đốt cháy mol kèm dấu âm tỏa nhiệt):</b> Nhiệt lượng kế thu <code>+32.70 kJ</code> nghĩa là <code>0.0100 mol</code> benzen tỏa <code>q<sub>V</sub> = −32.70 kJ ⟹ Δ<sub>c</sub>U° = −3270.0 kJ/mol</code>.</li>' +
          '<li><b>Mở khóa 2 (Đếm chính xác Δn<sub>khí</sub> ở 298.15 K):</b> Loại bỏ hai chất lỏng <code>C₆H₆(l)</code> và <code>H₂O(l)</code>, chỉ lấy <code>Δn<sub>khí</sub> = 6.0 − 7.5 = −1.5</code>.</li>' +
          '<li><b>Mở khóa 3 (Đồng bộ đơn vị J ⟶ kJ cho số hạng Δn<sub>khí</sub>·RT):</b> <code>(−1.5) × 8.314 × 298.15 ÷ 1000 ≈ −3.718 kJ/mol</code>, cộng với <code>−3270.0</code> chốt <code>−3273.7 kJ/mol</code>.</li>' +
        '</ol>',
      solutions: [
        {
          tab: 'Cách 1: Quy chuẩn 1 mol (ΔH° = ΔU° + ΔνRT) ★',
          title: 'Tính nội năng đốt cháy mol Δ_cU°₂₉₈ rồi cộng số hạng hiệu chỉnh khí lý tưởng Δν_khí·R·T',
          bodyHtml:
            '<p><b>Bước 1 (Tính nhiệt đẳng tích q<sub>V</sub> trong bom &amp; Biến thiên nội năng đốt cháy mol Δ<sub>c</sub>U°₂₉₈):</b></p>' +
            '<ul>' +
              '<li>Nhiệt lượng mà toàn bộ hệ nhiệt lượng kế đã hấp thụ để tăng thêm <code>ΔT = 3.00 K</code> là: <code>q<sub>cal</sub> = C<sub>cal</sub> × ΔT = 10.90 kJ/K × 3.00 K = +32.70 kJ</code>.</li>' +
              '<li>Theo định luật bảo toàn năng lượng trong hệ cô lập đoạn nhiệt (<code>q<sub>V</sub> + q<sub>cal</sub> = 0</code>), nhiệt phản ứng đẳng tích của <code>n = 0.0100 mol C₆H₆(l)</code> là <code>q<sub>V</sub> = −32.70 kJ</code>, suy ra biến thiên nội năng chuẩn trên <code>1.00 mol</code> benzen:</li>' +
            '</ul>' +
            '<div class="math-block">Δ<sub>c</sub>U°₂₉₈ = ' + H.frac('q<sub>V</sub>', 'n(C₆H₆)') + ' = ' + H.frac('−32.70 kJ', '0.0100 mol') + ' = −3270.0 kJ/mol</div>' +
            '<p>✅ <b>Chốt Bước 1:</b> Nội năng đốt cháy chuẩn của benzen lỏng là <code>Δ<sub>c</sub>U°₂₉₈ = −3270.0 kJ/mol</code>.</p>' +
            '<p><b>Bước 2 (Viết phương trình đốt cháy 1 mol C₆H₆(l) ở 298.15 K &amp; Xác định Δν<sub>khí</sub>):</b> Tại <code>298.15 K (25 °C)</code>, cả benzen đầu và nước sản phẩm đều ở trạng thái <b>lỏng ngưng tụ</b>:</p>' +
            '<div class="math-block">C₆H₆(l) + ' + H.frac('15', '2') + 'O₂(k) ' + H.rxn('') + ' 6CO₂(k) + 3H₂O(l)</div>' +
            '<p>Độ biến thiên hệ số tỉ lượng của riêng các cấu tử <b>pha khí</b> trên <code>1 mol</code> phản ứng là:</p>' +
            '<div class="math-block">Δν<sub>khí</sub> = ν(CO₂, k) − ν(O₂, k) = 6.0 − 7.5 = −1.5</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Hệ số biến thiên số mol khí trên mỗi mol benzen cháy bằng <code>Δν<sub>khí</sub> = −1.5</code>.</p>' +
            '<p><b>Bước 3 (Đổi đơn vị R sang kJ/(mol·K) &amp; Tính enthalpy đốt cháy chuẩn Δ<sub>c</sub>H°₂₉₈):</b> Áp dụng định nghĩa <code>H = U + PV</code> với xấp xỉ khí lý tưởng <code>Δ(PV) ≈ Δν<sub>khí</sub> · R · T</code> (trong đó <code>R = 8.314 × 10⁻³ kJ/(mol·K)</code>):</p>' +
            '<div class="math-block">Δν<sub>khí</sub> · R · T = (−1.5) × (8.314 × 10⁻³ kJ/(mol·K)) × 298.15 K ≈ −3.718 kJ/mol</div>' +
            '<div class="math-block">Δ<sub>c</sub>H°₂₉₈ = Δ<sub>c</sub>U°₂₉₈ + Δν<sub>khí</sub> · R · T = −3270.0 + (−3.718) = −3273.718 kJ/mol ≈ −3273.7 kJ/mol</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Enthalpy đốt cháy chuẩn của <code>C₆H₆(l)</code> ở <code>298.15 K</code> bằng <code>−3273.7 kJ/mol</code>.</p>' +
            '<p><b>Bước 4 (Đối chiếu dữ liệu nhiệt động chuẩn NIST &amp; Kiểm tra dấu vật lí):</b></p>' +
            '<ul>' +
              '<li><b>Kiểm tra chiều dịch chuyển dấu:</b> Vì <code>Δν<sub>khí</sub> &lt; 0</code>, số hạng <code>Δν<sub>khí</sub>RT</code> mang dấu âm nên <code>Δ<sub>c</sub>H° (−3273.7)</code> âm hơn <code>Δ<sub>c</sub>U° (−3270.0)</code>; dữ liệu thực nghiệm chuẩn NIST của <code>C₆H₆(l)</code> là <code>−3268 ÷ −3273 kJ/mol</code> (khớp hoàn hảo!).</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Kết quả <code>−3273.7 kJ/mol</code> chuẩn xác tuyệt đối về dấu, thứ nguyên và chữ số có nghĩa.</p>'
        },
        {
          tab: 'Cách 2: Tính trên lượng mẫu thực 0.0100 mol',
          title: 'Tính biến thiên ΔU và ΔH trực tiếp cho mẻ đốt 0.0100 mol trong bom rồi mới quy về 1 mol',
          bodyHtml:
            '<p><b>Bước 1 (Xác định số mol các chất khí thực tế biến đổi trong mẻ đốt 0.0100 mol):</b></p>' +
            '<ul>' +
              '<li>Khi đốt hết <code>0.0100 mol C₆H₆(l)</code>: lượng <code>O₂(k)</code> tiêu thụ là <code>7.5 × 0.0100 = 0.0750 mol</code> và lượng <code>CO₂(k)</code> sinh ra là <code>6.0 × 0.0100 = 0.0600 mol</code>.</li>' +
              '<li>Độ biến thiên số mol khí thực sự xảy ra bên trong bom là: <code>Δn<sub>khí,mẻ</sub> = 0.0600 − 0.0750 = −0.0150 mol</code>.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Trong mẻ thí nghiệm thực tế, tổng lượng chất khí hụt đi <code>Δn<sub>khí,mẻ</sub> = −0.0150 mol</code>.</p>' +
            '<p><b>Bước 2 (Tính ΔU<sub>mẻ</sub> và ΔH<sub>mẻ</sub> của riêng thí nghiệm này theo đơn vị kJ):</b> Từ độ tăng nhiệt độ <code>ΔT = 3.00 K</code> trên <code>C<sub>cal</sub> = 10.90 kJ/K</code>, ta có <code>ΔU<sub>mẻ</sub> = −32.70 kJ</code>. Cộng trực tiếp phần biến thiên <code>Δ(PV)<sub>mẻ</sub></code>:</p>' +
            '<div class="math-block">ΔH<sub>mẻ</sub> = ΔU<sub>mẻ</sub> + Δn<sub>khí,mẻ</sub> · R · T = −32.70 kJ + (−0.0150 mol) × 8.314 × 10⁻³ × 298.15 = −32.73718 kJ</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Nếu đốt cùng lượng <code>0.0100 mol</code> benzen ở áp suất không đổi sẽ tỏa ra <code>32.73718 kJ</code>.</p>' +
            '<p><b>Bước 3 (Chia cho số mol mẫu n = 0.0100 mol để quy về đại lượng mol chuẩn):</b></p>' +
            '<div class="math-block">Δ<sub>c</sub>H°₂₉₈ = ' + H.frac('ΔH<sub>mẻ</sub>', '0.0100 mol') + ' = ' + H.frac('−32.73718 kJ', '0.0100 mol') + ' = −3273.718 kJ/mol ≈ −3273.7 kJ/mol</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Quy đổi về <code>1 mol</code> thu được chính xác <code>Δ<sub>c</sub>H°₂₉₈ = −3273.7 kJ/mol</code>.</p>' +
            '<p><b>Bước 4 (Khi nào Cách 2 tránh được sai số hệ số phương trình):</b></p>' +
            '<ul>' +
              '<li><b>Ưu điểm chống nhầm hệ số:</b> Nhiều học sinh cân bằng phương trình với hệ số nguyên <code>2C₆H₆ + 15O₂ ⟶ 12CO₂ + 6H₂O</code> rồi lấy nhầm <code>Δν<sub>khí</sub> = 12 − 15 = −3</code> gán cho <code>1 mol</code> benzen! Tính theo số mol thực tế <code>Δn<sub>khí,mẻ</sub></code> ở Cách 2 miễn nhiễm 100% với cách chọn hệ số cân bằng phương trình!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Cách 2 bảo vệ tuyệt đối khỏi lỗi nhân đôi <code>Δν<sub>khí</sub></code> khi cân bằng phương trình hệ số chẵn.</p>'
        },
        {
          tab: 'Cách 3: Nguyên lý I qua công giãn nở w_P',
          title: 'Dẫn xuất từ Nguyên lý I Nhiệt động lực học ΔU = q_P + w_P cho quá trình đẳng áp tương đương',
          bodyHtml:
            '<p><b>Bước 1 (So sánh hai con đường nối cùng trạng thái đầu và cuối ở 298.15 K):</b></p>' +
            '<ul>' +
              '<li>Vì nội năng <code>U</code> là hàm trạng thái nên biến thiên <code>Δ<sub>c</sub>U° = −3270.0 kJ/mol</code> (đo từ bom đẳng tích) giữ nguyên giá trị nếu ta thực hiện cùng phản ứng đốt cháy <code>1 mol C₆H₆(l)</code> trong xi-lanh pít-tông đẳng áp <code>P = 1 bar</code> ở <code>298.15 K</code>!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Khóa bất biến hàm trạng thái <code>ΔU<sub>đẳng áp</sub> = ΔU<sub>đẳng tích</sub> = −3270.0 kJ/mol</code>.</p>' +
            '<p><b>Bước 2 (Tính công thể tích w<sub>P</sub> mà khí quyển thực hiện lên hệ khi thể tích co lại):</b> Theo quy ước dấu IUPAC (<code>ΔU = q + w</code>, với <code>w = −P · ΔV</code>), khi <code>7.5 mol O₂(k)</code> biến thành <code>6.0 mol CO₂(k)</code> làm thể tích hệ giảm <code>P · ΔV = Δν<sub>khí</sub>RT = −3.718 kJ/mol</code>, công mà môi trường nén lên hệ là công dương:</p>' +
            '<div class="math-block">w<sub>P</sub> = −P · ΔV = −Δν<sub>khí</sub> · R · T = −(−1.5) × 8.314 × 10⁻³ × 298.15 = +3.718 kJ/mol</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Khí quyển nén pít-tông truyền thêm vào hệ một công cơ học <code>w<sub>P</sub> = +3.718 kJ/mol</code>.</p>' +
            '<p><b>Bước 3 (Rút nhiệt đẳng áp q<sub>P</sub> = Δ<sub>c</sub>H°₂₉₈ từ Nguyên lý I):</b> Thay vào <code>ΔU = q<sub>P</sub> + w<sub>P</sub></code>:</p>' +
            '<div class="math-block">Δ<sub>c</sub>H°₂₉₈ = q<sub>P</sub> = Δ<sub>c</sub>U°₂₉₈ − w<sub>P</sub> = −3270.0 − (+3.718) = −3273.718 kJ/mol ≈ −3273.7 kJ/mol</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Để giữ nội năng giảm đúng <code>3270.0 kJ/mol</code> sau khi bị nhận thêm công nén <code>+3.718 kJ/mol</code>, hệ bắt buộc tỏa ra nhiệt đẳng áp <code>−3273.7 kJ/mol</code>.</p>' +
            '<p><b>Bước 4 (Tổng kết trực giác vật lí sâu sắc):</b></p>' +
            '<ul>' +
              '<li><b>Quy tắc kiểm tra dấu trong 1 giây:</b> Phản ứng tỏa nhiệt mà làm <i>co thể tích khí</i> (<code>Δν<sub>khí</sub> &lt; 0</code>) thì luôn tỏa nhiệt mạnh hơn ở áp suất không đổi (<code>|ΔH| &gt; |ΔU|</code>); ngược lại phản ứng làm <i>giãn thể tích khí</i> (<code>Δν<sub>khí</sub> &gt; 0</code>) phải trích bớt năng lượng đẩy khí quyển ra nên tỏa ít nhiệt hơn (<code>|ΔH| &lt; |ΔU|</code>)!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Ba cách tiếp cận nhiệt động học đều cho cùng kết quả <code>−3273.7 kJ/mol</code>.</p>'
        }
      ],
      finalAnswerHtml: 'Enthalpy đốt cháy chuẩn của benzen lỏng ở <code>298.15 K</code> là <code>Δ<sub>c</sub>H°₂₉₈ = −3273.7 kJ/mol</code>.',
      answerCalcHtml: '<code>Δ<sub>c</sub>U° = −(10.90 × 3.00) ÷ 0.0100 = −3270.0 kJ/mol</code>; <code>Δν<sub>khí</sub> = 6 − 7.5 = −1.5 ⟹ Δ<sub>c</sub>H° = −3270.0 + (−1.5 × 8.314 × 10⁻³ × 298.15) = −3273.7 kJ/mol</code>.',
      answerVerifyHtml: 'Kiểm tra ngược: <code>Δ<sub>c</sub>H° − Δν<sub>khí</sub>RT = −3273.718 − (−3.718) = −3270.0 kJ/mol</code>; nhân <code>0.0100 mol</code> tỏa <code>32.70 kJ</code> làm <code>10.90 kJ/K</code> tăng đúng <code>3.00 K</code> (khớp 100%).',
      trapHtml:
        '<div class="trap-title">⚠️ Tứ đại cạm bẫy của bài toán Bom Nhiệt Lượng Kế trong đề Olympic</div>' +
        '<ul>' +
          '<li><b>Bẫy 1 (Quên đổi đơn vị R = 8.314 J/(mol·K) sang kJ/(mol·K) trước khi cộng với kJ/mol!):</b> Cộng trực tiếp <code>−3270.0 + (−3718.2) = −6988.2 kJ/mol</code> — lỗi lệch bậc <code>1000</code> kinh điển nhất của Hóa lý THPT!</li>' +
          '<li><b>Bẫy 2 (Đếm nhầm cả chất lỏng H₂O(l) hoặc C₆H₆(l) vào Δν<sub>khí</sub>):</b> Tính nhầm <code>Δν<sub>khí</sub> = (6 + 3) − (1 + 7.5) = +0.5</code> hoặc <code>(6 + 3) − 7.5 = +1.5</code> làm đổi ngược dấu số hạng hiệu chỉnh thành <code>−3266.3 kJ/mol</code>!</li>' +
          '<li><b>Bẫy 3 (Quên dấu âm của phản ứng tỏa nhiệt hoặc dùng Δν = −3 của phương trình 2 mol C₆H₆):</b> Điền số dương <code>+3273.7</code> hoặc lấy <code>Δν = −3</code> cho <code>1 mol</code> benzen ra <code>−3277.4 kJ/mol</code>.</li>' +
        '</ul>',
      mindsetHtml: '<p><b>Tư duy cốt lõi:</b> Bom nhiệt lượng kế luôn đo <code>ΔU</code> (vì <code>V = const</code>); muốn sang <code>ΔH = ΔU + Δν<sub>khí</sub>RT</code> phải kiểm tra thật kỹ 3 chốt chặn: <b>dấu âm tỏa nhiệt</b>, <b>chỉ đếm pha khí ở nhiệt độ T</b>, và <b>chia <code>R·T</code> cho <code>1000</code> để đồng bộ đơn vị <code>kJ/mol</code></b>!</p>',

      exam2: {
        title: 'Định Luật Kirchhoff Tính Enthalpy Tổng Hợp Amoniac Ở Nhiệt Độ Cao 500 K',
        exam: 'Olympic 30/4 Lớp 11, USNCO National & IChO Thermodynamics',
        twistSummary: 'Áp dụng Định luật Kirchhoff Δ_rH°(T₂) = Δ_rH°(T₁) + Δ_rC_p°·(T₂ − T₁) cho tháp tổng hợp Haber N₂ + 3H₂ ⇌ 2NH₃ — vì tổng nhiệt dung sản phẩm (2×37.0) nhỏ hơn chất đầu (29.1 + 3×28.8) nên ΔCp < 0 và phản ứng càng tỏa nhiệt mạnh hơn ở 500 K!',
        answerUnit: 'kJ/mol',
        answerTolerance: { value: -100.3, relTol: 0.002, absTol: 0.1 },
        answerPlaceholder: 'Nhập Δ_rH°₅₀₀ ở 500 K (VD: -100.3)...',
        acceptedAnswers: ['-100.3', '−100.3', '-100,3', '−100,3'],
        statementHtml:
          '<p>Phản ứng tổng hợp amoniac công nghiệp <code>N₂(k) + 3H₂(k) ' + H.eqRxn('') + ' 2NH₃(k)</code> có biến thiên enthalpy chuẩn ở <code>T₁ = 300 K</code> là <code>Δ<sub>r</sub>H°₃₀₀ = −92.0 kJ/mol</code>. Biết nhiệt dung mol đẳng áp trung bình của các khí trong khoảng nhiệt độ từ <code>300 K</code> đến <code>500 K</code> lần lượt là <code>C<sub>p</sub>°(N₂) = 29.1 J/(mol·K)</code>, <code>C<sub>p</sub>°(H₂) = 28.8 J/(mol·K)</code> và <code>C<sub>p</sub>°(NH₃) = 37.0 J/(mol·K)</code>.</p>' +
          '<p>Tính biến thiên enthalpy chuẩn <code>Δ<sub>r</sub>H°₅₀₀</code> của phản ứng trên ở nhiệt độ <code>T₂ = 500 K</code> (theo đơn vị <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân, giữ rõ dấu âm).</p>',
        hints: [
          'Tính độ biến thiên nhiệt dung mol đẳng áp của phản ứng theo đúng quy tắc "Sản phẩm trừ Chất đầu" có nhân hệ số tỉ lượng: <code>Δ<sub>r</sub>C<sub>p</sub>° = 2·C<sub>p</sub>°(NH₃) − [1·C<sub>p</sub>°(N₂) + 3·C<sub>p</sub>°(H₂)]</code>.',
          'Chú ý đơn vị: <code>Δ<sub>r</sub>C<sub>p</sub>°</code> tính ra đang ở đơn vị <code>J/(mol·K)</code>, trong khi <code>Δ<sub>r</sub>H°₃₀₀ = −92.0 kJ/mol</code> đang ở đơn vị <code>kJ/mol</code> — nhớ chia số hạng <code>Δ<sub>r</sub>C<sub>p</sub>° × (500 − 300)</code> cho <code>1000</code>!',
          'Thay vào phương trình Kirchhoff <code>Δ<sub>r</sub>H°₅₀₀ = Δ<sub>r</sub>H°₃₀₀ + Δ<sub>r</sub>C<sub>p</sub>° · (500 − 300)</code> và kiểm tra dấu âm.'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao enthalpy phản ứng lại thay đổi theo nhiệt độ? Hãy nhìn số bậc tự do chuyển động phân tử: ở vế trái có tới <code>1 + 3 = 4 mol</code> phân tử khí hai nguyên tử (mỗi mol có <code>C<sub>p</sub> ≈ (7/2)R ≈ 29 J/(mol·K)</code>, tổng nhiệt dung lên tới <code>115.5 J/K</code>), trong khi ở vế phải chỉ còn <code>2 mol</code> phân tử <code>NH₃</code> (tổng nhiệt dung <code>2 × 37.0 = 74.0 J/K</code>). Nghĩa là khi nâng nhiệt độ cả hai vế từ <code>300 K</code> lên <code>500 K</code>, vế chất đầu hấp thụ nhiều nhiệt hơn vế sản phẩm một lượng <code>8.3 kJ/mol</code>, làm bậc thang năng lượng chất đầu được nâng cao hơn sản phẩm — do đó khi rơi từ chất đầu xuống sản phẩm ở <code>500 K</code>, hệ phải <b>tỏa ra nhiều nhiệt hơn</b> (<code>−100.3 kJ/mol</code> so với <code>−92.0 kJ/mol</code>)!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Tính chính xác Δ<sub>r</sub>C<sub>p</sub>° kèm hệ số 1, 3, 2):</b> <code>Δ<sub>r</sub>C<sub>p</sub>° = 2 × 37.0 − (29.1 + 3 × 28.8) = 74.0 − 115.5 = −41.5 J/(mol·K)</code>.</li>' +
            '<li><b>Mở khóa 2 (Nhân khoảng nhiệt độ ΔT = 200 K và đổi sang kJ/mol):</b> <code>(−41.5) × 200 = −8300 J/mol = −8.30 kJ/mol</code>.</li>' +
            '<li><b>Mở khóa 3 (Cộng vào mốc 300 K):</b> <code>Δ<sub>r</sub>H°₅₀₀ = −92.0 + (−8.30) = −100.3 kJ/mol</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Tính biến thiên nhiệt dung mol đẳng áp Δ<sub>r</sub>C<sub>p</sub>° của phản ứng):</b></p>' +
          '<ul>' +
            '<li>Xét phương trình hợp thức: <code>N₂(k) + 3H₂(k) ⇌ 2NH₃(k)</code> với <code>Δ<sub>r</sub>H°₃₀₀ = −92.0 kJ/mol</code>.</li>' +
            '<li>Biến thiên nhiệt dung đẳng áp chuẩn của phản ứng bằng tổng nhiệt dung sản phẩm trừ tổng nhiệt dung các chất tham gia (nhân đúng hệ số cân bằng):</li>' +
          '</ul>' +
          '<div class="math-block">Δ<sub>r</sub>C<sub>p</sub>° = 2 · C<sub>p</sub>°(NH₃) − [1 · C<sub>p</sub>°(N₂) + 3 · C<sub>p</sub>°(H₂)] = 2 × 37.0 − (29.1 + 3 × 28.8) = 74.0 − 115.5 = −41.5 J/(mol·K)</div>' +
          '<p>Đổi sang đơn vị <code>kJ/(mol·K)</code> để đồng bộ với enthalpy: <code>Δ<sub>r</sub>C<sub>p</sub>° = −0.0415 kJ/(mol·K)</code>.</p>' +
          '<p>✅ <b>Chốt Bước 1:</b> Biến thiên nhiệt dung đẳng áp của phản ứng là <code>Δ<sub>r</sub>C<sub>p</sub>° = −41.5 J/(mol·K) = −0.0415 kJ/(mol·K)</code>.</p>' +
          '<p><b>Bước 2 (Áp dụng Định luật Kirchhoff trên miền nhiệt độ 300 K → 500 K):</b> Với nhiệt dung trung bình không đổi trên đoạn từ <code>T₁ = 300 K</code> đến <code>T₂ = 500 K</code> (<code>ΔT = 500 − 300 = 200 K</code>), dạng tích phân của định luật Kirchhoff viết thành:</p>' +
          '<div class="math-block">Δ<sub>r</sub>H°₅₀₀ = Δ<sub>r</sub>H°₃₀₀ + Δ<sub>r</sub>C<sub>p</sub>° × (T₂ − T₁)</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Thiết lập phương trình Kirchhoff với <code>ΔT = +200 K</code>.</p>' +
          '<p><b>Bước 3 (Thay số đồng bộ đơn vị kJ/mol &amp; Chốt kết quả):</b></p>' +
          '<div class="math-block">Δ<sub>r</sub>H°₅₀₀ = −92.0 kJ/mol + (−0.0415 kJ/(mol·K)) × 200 K = −92.0 − 8.30 = −100.3 kJ/mol</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Biến thiên enthalpy chuẩn của phản ứng ở <code>500 K</code> bằng <code>−100.3 kJ/mol</code>.</p>' +
          '<p><b>Bước 4 (Ý nghĩa kỹ thuật thiết kế tháp tổng hợp Haber–Bosch ở nhiệt độ cao):</b></p>' +
          '<ul>' +
            '<li><b>Đối chiếu công nghiệp:</b> Trong thực tế tháp Haber vận hành ở <code>700–750 K</code> có <code>Δ<sub>r</sub>H° ≈ −109 kJ/mol</code> (tỏa nhiệt mạnh hơn hẳn mức <code>−92 kJ/mol</code> ở phòng thí nghiệm), buộc kỹ sư phải thiết kế bộ trao đổi nhiệt làm mát giữa các tầng xúc tác để tránh quá nhiệt làm dịch cân bằng nghịch!</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Giá trị <code>−100.3 kJ/mol</code> hoàn toàn ăn khớp với thực tế nhiệt động học tháp Haber.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Thiết kế chu trình nhiệt động Hess khép kín gồm 3 chặng nối 500 K qua 300 K):</b> Thay vì nhớ công thức Kirchhoff, ta dẫn hệ đi từ <code>(N₂ + 3H₂ ở 500 K)</code> sang <code>(2NH₃ ở 500 K)</code> qua 3 bước nối tiếp:</p>' +
          '<ul>' +
            '<li><b>Chặng 1 (Làm nguội chất đầu 500 K ⟶ 300 K):</b> <code>ΔH₁ = (29.1 + 3 × 28.8) × (300 − 500) = 115.5 × (−200) = −23 100 J = −23.1 kJ/mol</code>.</li>' +
            '<li><b>Chặng 2 (Phản ứng hóa học đẳng nhiệt ở 300 K):</b> <code>ΔH₂ = Δ<sub>r</sub>H°₃₀₀ = −92.0 kJ/mol</code>.</li>' +
            '<li><b>Chặng 3 (Đun nóng sản phẩm 2NH₃ từ 300 K ⟶ 500 K):</b> <code>ΔH₃ = (2 × 37.0) × (500 − 300) = 74.0 × (+200) = +14 800 J = +14.8 kJ/mol</code>.</li>' +
          '</ul>' +
          '<p><b>Bước 2 (Cộng ba chặng theo Định luật Hess):</b></p>' +
          '<div class="math-block">Δ<sub>r</sub>H°₅₀₀ = ΔH₁ + ΔH₂ + ΔH₃ = −23.1 + (−92.0) + 14.8 = −100.3 kJ/mol</div>' +
          '<p><b>Bước 3 (Giá trị trực quan):</b> Cách 2 chính là bản chất chứng minh của Định luật Kirchhoff — không bao giờ sợ lấy ngược dấu <code>(Chất đầu − Sản phẩm)</code> hay ngược dấu <code>(T₁ − T₂)</code>!</p>',
        finalAnswerHtml: 'Biến thiên enthalpy chuẩn của phản ứng tổng hợp amoniac ở <code>500 K</code> là <code>Δ<sub>r</sub>H°₅₀₀ = −100.3 kJ/mol</code>.',
        answerCalcHtml: '<code>Δ<sub>r</sub>C<sub>p</sub>° = 2(37.0) − [29.1 + 3(28.8)] = −41.5 J/(mol·K) ⟹ Δ<sub>r</sub>H°₅₀₀ = −92.0 + (−0.0415 × 200) = −100.3 kJ/mol</code>.',
        answerVerifyHtml: 'Kiểm tra chu trình Hess: <code>Δ<sub>r</sub>H°₅₀₀ − Δ<sub>r</sub>C<sub>p</sub>°(200) = −100.3 − (−8.30) = −92.0 kJ/mol = Δ<sub>r</sub>H°₃₀₀</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy sai dấu &amp; sai bậc đơn vị của Bài 2 (Định luật Kirchhoff)</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Quên chia 1000 khi cộng J/mol của ΔCp·ΔT với kJ/mol của ΔH°!):</b> Cộng thẳng <code>−92.0 − 8300 = −8392 kJ/mol</code> (lỗi lệch đơn vị thường gặp nhất!).</li>' +
            '<li><b>Bẫy 2 (Lấy ngược hiệu nhiệt dung Chất đầu trừ Sản phẩm như công thức năng lượng liên kết!):</b> Với mọi hàm trạng thái nhiệt động (<code>ΔH, ΔS, ΔG, ΔC<sub>p</sub></code>), quy tắc bất di bất dịch luôn là <b>Sản phẩm trừ Chất đầu</b>; nếu lấy ngược sẽ ra <code>−92.0 + 8.3 = −83.7 kJ/mol</code>!</li>' +
            '<li><b>Bẫy 3 (Quên nhân hệ số tỉ lượng 3 cho H₂ và 2 cho NH₃ khi tính ΔC<sub>p</sub>):</b> Lấy <code>37.0 − (29.1 + 28.8) = −20.9 J/(mol·K)</code> dẫn tới đáp số sai <code>−96.2 kJ/mol</code>.</li>' +
          '</ul>'
      },

      exam3: {
        title: 'Xác Định Năng Lượng Liên Kết Ba E(N≡N) Từ Enthalpy Tạo Thành NH₃(k)',
        exam: 'HSG Hóa 10 Chuyên, UKChO & USNCO Local/National',
        twistSummary: 'Khác với enthalpy tạo thành lấy "Sản phẩm trừ Chất đầu", công thức tính Δ_rH° theo năng lượng phân li liên kết E_b bắt buộc lấy "Tổng liên kết ĐỨT (chất đầu) trừ Tổng liên kết HÌNH THÀNH (sản phẩm)" và Δ_fH°(NH₃) tính cho 1 mol NH₃ (3 liên kết N–H)!',
        answerUnit: 'kJ/mol',
        answerTolerance: { value: 946, relTol: 0.003, absTol: 1.0 },
        answerPlaceholder: 'Nhập năng lượng liên kết ba E(N≡N) (kJ/mol)...',
        acceptedAnswers: ['946', '946.0', '946,0'],
        statementHtml:
          '<p>Ở điều kiện chuẩn <code>298 K</code>, enthalpy tạo thành chuẩn của khí amoniac là <code>Δ<sub>f</sub>H°(NH₃, k) = −46.0 kJ/mol</code>. Biết năng lượng phân li liên kết của phân tử hiđro là <code>E(H–H) = 436.0 kJ/mol</code> và năng lượng liên kết trung bình của liên kết <code>N–H</code> trong phân tử <code>NH₃</code> là <code>E(N–H) = 391.0 kJ/mol</code>.</p>' +
          '<p>Tính năng lượng liên kết ba <code>E(N≡N)</code> trong phân tử khí <code>N₂</code> (theo đơn vị <code>kJ/mol</code>).</p>',
        hints: [
          'Enthalpy tạo thành chuẩn <code>Δ<sub>f</sub>H°(NH₃, k) = −46.0 kJ/mol</code> ứng với sự tạo thành <b><code>1.00 mol NH₃(k)</code></b> từ đơn chất bền; vậy nếu viết phương trình hệ số nguyên tạo <b><code>2 mol NH₃(k)</code></b> (<code>N₂(k) + 3H₂(k) ⟶ 2NH₃(k)</code>) thì <code>Δ<sub>r</sub>H° = 2 × (−46.0) = −92.0 kJ/mol</code>!',
          'Đếm kỹ số lượng liên kết trong phản ứng tạo <code>2 mol NH₃</code>: vế trái bẻ gãy <code>1</code> liên kết <code>N≡N</code> và <code>3</code> liên kết <code>H–H</code>; vế phải hình thành <code>2 × 3 = 6</code> liên kết <code>N–H</code>!',
          'Áp dụng đúng quy tắc dấu năng lượng liên kết (phá vỡ thu nhiệt dấu <code>+</code>, hình thành tỏa nhiệt dấu <code>−</code>): <code>Δ<sub>r</sub>H° = [E(N≡N) + 3·E(H–H)] − 6·E(N–H) = −92.0</code> để giải <code>E(N≡N)</code>!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Năng lượng liên kết <code>E(A–B)</code> luôn được định nghĩa là năng lượng cần cung cấp (<code>&gt; 0</code>) để <b>bẻ gãy</b> <code>1 mol</code> liên kết ở pha khí thành các nguyên tử tự do. Vì thế, một phản ứng hóa học ở pha khí gồm hai bước: Bước 1 <i>thu năng lượng</i> (<code>+∑E<sub>đứt</sub></code>) để tháo rời toàn bộ phân tử chất đầu thành đám nguyên tử khí tự do; Bước 2 các nguyên tử ghép lại thành sản phẩm và <i>tỏa năng lượng</i> (<code>−∑E<sub>hình thành</sub></code>). Hiệu số <code>Δ<sub>r</sub>H° = ∑E<sub>đứt (chất đầu)</sub> − ∑E<sub>hình thành (sản phẩm)</sub></code> giải thích vì sao khí <code>N₂</code> cực kỳ trơ ở nhiệt độ thường: liên kết ba <code>N≡N</code> bền khủng khiếp tới gần <code>950 kJ/mol</code> (gấp hơn 2 lần liên kết <code>H–H</code>)!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Nhân hệ số 2 cho Δ<sub>f</sub>H° khi xét phương trình N₂ + 3H₂ ⟶ 2NH₃):</b> <code>Δ<sub>r</sub>H° = 2 × (−46.0) = −92.0 kJ/mol</code>.</li>' +
            '<li><b>Mở khóa 2 (Đếm đủ 6 liên kết N–H trong 2 phân tử NH₃):</b> <code>∑E<sub>hình thành</sub> = 6 × 391.0 = 2346.0 kJ/mol</code>; phần <code>3 H–H</code> đóng góp <code>3 × 436.0 = 1308.0 kJ/mol</code>.</li>' +
            '<li><b>Mở khóa 3 (Giải phương trình bậc nhất):</b> <code>E(N≡N) + 1308.0 − 2346.0 = −92.0 ⟹ E(N≡N) = 1038.0 − 92.0 = 946.0 kJ/mol</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Viết phương trình tổng hợp 2 mol NH₃(k) ở pha khí &amp; Tính Δ<sub>r</sub>H° tương ứng):</b></p>' +
          '<ul>' +
            '<li>Theo định nghĩa, <code>Δ<sub>f</sub>H°(NH₃, k) = −46.0 kJ/mol</code> là biến thiên enthalpy tạo thành <code>1.00 mol NH₃(k)</code> từ các đơn chất bền <code>N₂(k)</code> và <code>H₂(k)</code>.</li>' +
            '<li>Nhân hai vế với <code>2</code> để được phương trình hệ số nguyên dễ đếm số liên kết:</li>' +
          '</ul>' +
          '<div class="math-block">N₂(k) + 3H₂(k) ' + H.rxn('') + ' 2NH₃(k) &nbsp;&nbsp;;&nbsp;&nbsp; Δ<sub>r</sub>H° = 2 × Δ<sub>f</sub>H°(NH₃, k) = 2 × (−46.0) = −92.0 kJ/mol</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Phản ứng tạo <code>2 mol NH₃(k)</code> có <code>Δ<sub>r</sub>H° = −92.0 kJ/mol</code>.</p>' +
          '<p><b>Bước 2 (Thống kê số lượng từng loại liên kết bị phá vỡ và được hình thành):</b></p>' +
          '<ul>' +
            '<li><b>Chất đầu (liên kết đứt — thu nhiệt):</b> <code>1</code> phân tử <code>N≡N</code> có <code>1</code> liên kết ba <code>N≡N</code>; <code>3</code> phân tử <code>H–H</code> có <code>3</code> liên kết đơn <code>H–H</code>.</li>' +
            '<li><b>Sản phẩm (liên kết hình thành — tỏa nhiệt):</b> Mỗi phân tử <code>NH₃</code> có <code>3</code> liên kết <code>N–H</code>, nên <code>2</code> phân tử <code>NH₃</code> có tổng cộng <code>2 × 3 = 6</code> liên kết <code>N–H</code>.</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 2:</b> Đứt <code>[1 (N≡N) + 3 (H–H)]</code> và hình thành <code>[6 (N–H)]</code>.</p>' +
          '<p><b>Bước 3 (Lập phương trình năng lượng liên kết &amp; Giải tìm E(N≡N)):</b> Áp dụng công thức <code>Δ<sub>r</sub>H° = ∑E<sub>đứt (chất đầu)</sub> − ∑E<sub>hình thành (sản phẩm)</sub></code>:</p>' +
          '<div class="math-block">[E(N≡N) + 3 × E(H–H)] − 6 × E(N–H) = Δ<sub>r</sub>H° ⟹ E(N≡N) + 3 × 436.0 − 6 × 391.0 = −92.0</div>' +
          '<div class="math-block">E(N≡N) + 1308.0 − 2346.0 = −92.0 ⟹ E(N≡N) − 1038.0 = −92.0 ⟹ E(N≡N) = 946.0 kJ/mol</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Năng lượng liên kết ba <code>E(N≡N)</code> trong phân tử <code>N₂</code> bằng chính xác <code>946 kJ/mol</code>.</p>' +
          '<p><b>Bước 4 (Kiểm chứng ý nghĩa hóa học &amp; Chuẩn dữ liệu phổ nghiệm):</b></p>' +
          '<ul>' +
            '<li><b>So sánh độ bền liên kết:</b> Giá trị <code>E(N≡N) = 946 kJ/mol</code> là một trong những liên kết cộng hóa trị bền nhất tự nhiên (chỉ đứng sau <code>C≡O</code> <code>1072 kJ/mol</code>), giải thích vì sao vi khuẩn cố định đạm cần enzyme <i>nitrogenase</i> tốn tới <code>16 ATP</code> và nhà máy Haber cần nhiệt độ <code>450 °C</code> kèm xúc tác <code>Fe</code> để cắt đứt phân tử <code>N₂</code>!</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Giá trị <code>946 kJ/mol</code> khớp 100% với bảng hằng số hóa lý quốc tế.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Tính trực tiếp trên phương trình chuẩn 1 mol NH₃ theo đúng định nghĩa Δ<sub>f</sub>H°):</b> Viết phương trình tạo thành đúng <code>1.00 mol NH₃(k)</code> với hệ số phân số:</p>' +
          '<div class="math-block">' + H.frac('1', '2') + 'N₂(k) + ' + H.frac('3', '2') + 'H₂(k) ' + H.rxn('') + ' NH₃(k) &nbsp;&nbsp;;&nbsp;&nbsp; Δ<sub>f</sub>H° = −46.0 kJ/mol</div>' +
          '<p><b>Bước 2 (Khép chu trình nguyên tử hóa 1 mol N(k) + 3 mol H(k)):</b></p>' +
          '<div class="math-block">' + H.frac('1', '2') + 'E(N≡N) + ' + H.frac('3', '2') + ' × 436.0 − 3 × 391.0 = −46.0 ⟹ ' + H.frac('1', '2') + 'E(N≡N) + 654.0 − 1173.0 = −46.0</div>' +
          '<div class="math-block">' + H.frac('1', '2') + 'E(N≡N) = 519.0 − 46.0 = 473.0 kJ/mol ⟹ E(N≡N) = 2 × 473.0 = 946.0 kJ/mol</div>' +
          '<p><b>Bước 3 (Nhận xét):</b> Giá trị trung gian <code>473.0 kJ/mol</code> chính là enthalpy tạo thành chuẩn của nguyên tử nitơ tự do ở pha khí <code>Δ<sub>f</sub>H°(N, k) = +473.0 kJ/mol</code>!</p>',
        finalAnswerHtml: 'Năng lượng liên kết ba <code>E(N≡N)</code> trong phân tử khí <code>N₂</code> bằng <code>946 kJ/mol</code>.',
        answerCalcHtml: '<code>E(N≡N) = 6 × 391.0 − 3 × 436.0 + 2 × (−46.0) = 2346.0 − 1308.0 − 92.0 = 946 kJ/mol</code>.',
        answerVerifyHtml: 'Thử lại: <code>Δ<sub>r</sub>H° = (946.0 + 3 × 436.0) − 6 × 391.0 = 2254.0 − 2346.0 = −92.0 kJ/mol ⟹ Δ<sub>f</sub>H°(NH₃) = −92.0 ÷ 2 = −46.0 kJ/mol</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Ba cái bẫy đảo dấu &amp; thiếu hệ số kinh điển của Bài 3</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Đảo ngược công thức thành "Sản phẩm trừ Chất đầu" giống như Δ<sub>f</sub>H°!):</b> Viết sai <code>6×391 − [E(N≡N) + 3×436] = −92</code> hoặc đổi dấu <code>+92</code> khiến kết quả vọt lên <code>1130 kJ/mol</code>!</li>' +
            '<li><b>Bẫy 2 (Viết phương trình tạo 2NH₃ nhưng quên nhân 2 cho Δ<sub>f</sub>H° = −46.0 kJ/mol!):</b> Thay nhầm <code>Δ<sub>r</sub>H° = −46.0</code> cho <code>2 mol NH₃</code> dẫn tới đáp số sai <code>1038 − 46 = 992 kJ/mol</code>.</li>' +
            '<li><b>Bẫy 3 (Đếm sót số liên kết N–H trong 2 phân tử NH₃):</b> Quên nhân <code>2</code> nên chỉ lấy <code>3 × 391.0</code> thay vì <code>6 × 391.0</code>.</li>' +
          '</ul>'
      },

      exam4: {
        title: 'Năng Lượng Bền Hóa Cộng Hưởng Thơm Của Vòng Benzen Từ Nhiệt Hiđro Hóa',
        exam: 'USNCO National, UKChO, Olympic Hóa Hữu Cơ – Hóa Lý Chuyên THPT',
        twistSummary: 'So sánh hai bậc thang enthalpy cùng đi về một trạng thái đích duy nhất là xiclohexan C₆H₁₂: mô hình giả định 3 nối đôi cô lập (3 × (−120.0) = −360.0 kJ/mol) so với benzen thực tế (−208.0 kJ/mol) chứng minh benzen bền hơn 152 kJ/mol nhờ giải tỏa hệ 6 electron π!',
        answerUnit: 'kJ/mol',
        answerTolerance: { value: 152, relTol: 0.003, absTol: 0.5 },
        answerPlaceholder: 'Nhập độ lớn năng lượng bền hóa cộng hưởng thơm (kJ/mol)...',
        acceptedAnswers: ['152', '152.0', '152,0'],
        statementHtml:
          '<p>Thực nghiệm nhiệt hóa học đo được quá trình hiđro hóa hoàn toàn <code>1.00 mol</code> xiclohexen (<code>C₆H₁₀ + H₂</code> ' + H.rxn('Pt') + ' <code>C₆H₁₂</code>, chứa đúng <code>1</code> nối đôi <code>C=C</code> cô lập trong vòng 6 cạnh) tỏa ra lượng nhiệt <code>ΔH₁ = −120.0 kJ/mol</code>. Trong khi đó, quá trình hiđro hóa hoàn toàn <code>1.00 mol</code> benzen tạo cùng sản phẩm xiclohexan (<code>C₆H₆ + 3H₂</code> ' + H.rxn('Pt, t°, P') + ' <code>C₆H₁₂</code>) thực tế chỉ tỏa ra <code>ΔH<sub>thực</sub> = −208.0 kJ/mol</code>.</p>' +
          '<p>Tính độ lớn năng lượng bền hóa cộng hưởng thơm (<i>resonance stabilization energy</i>) của vòng benzen so với mô hình giả định chứa ba nối đôi cô lập (theo đơn vị <code>kJ/mol</code>).</p>',
        hints: [
          'Nếu benzen chỉ là một phân tử <i>1,3,5-xiclohexatrien</i> giả định gồm <code>3</code> nối đôi <code>C=C</code> cô lập không tương tác liên hợp với nhau, thì khi cộng <code>3H₂</code> về xiclohexan <code>C₆H₁₂</code> nó phải tỏa ra lượng nhiệt lý thuyết <code>ΔH<sub>giả định</sub> = 3 × ΔH₁</code> bằng bao nhiêu?',
          'Cả phân tử giả định <code>(C₆H₆<sub>kết hợp 3 nối đôi cô lập</sub> + 3H₂)</code> và hệ thực tế <code>(C₆H₆<sub>thơm</sub> + 3H₂)</code> đều đi tới <b>cùng một sản phẩm cuối duy nhất là <code>C₆H₁₂</code></b>!',
          'Vì benzen thực tế chỉ tỏa <code>208.0 kJ/mol</code> (ít hơn mức giả định <code>360.0 kJ/mol</code>), trên giản đồ enthalpy benzen thực tế nằm <b>thấp hơn (bền hơn)</b> mô hình giả định đúng một khoảng <code>E<sub>res</sub> = |ΔH<sub>giả định</sub> − ΔH<sub>thực</sub>|</code>!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Đây là một trong những thí nghiệm nhiệt hóa học đẹp nhất thế kỷ XX (Kistiakowsky, 1936) đặt nền móng định lượng cho khái niệm <b>tính thơm Hückel (<code>4n + 2 = 6</code> electron π)</b>! Hãy hình dung xiclohexan <code>C₆H₁₂</code> là mặt đất tầng trệt. Một vòng 6 cạnh có <code>1</code> nối đôi (xiclohexen) đứng cao hơn mặt đất <code>120.0 kJ/mol</code>; nếu xếp chồng <code>3</code> nối đôi cô lập không liên hợp lên một vòng 6 cạnh (<i>1,3,5-xiclohexatrien</i> giả định), phân tử đó phải đứng ở độ cao <code>3 × 120.0 = 360.0 kJ/mol</code> so với mặt đất! Thế nhưng khi đo benzen thật, nó nhảy xuống mặt đất <code>C₆H₁₂</code> chỉ tỏa ra <code>208.0 kJ/mol</code> — chứng tỏ nhờ <code>6</code> electron π giải tỏa đều khắp vòng lục giác đều, benzen thật đã tự hạ thấp năng lượng của chính nó xuống sâu hơn mô hình 3 nối đôi cô lập đúng <code>360.0 − 208.0 = 152.0 kJ/mol</code>!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Tính enthalpy hiđro hóa mô hình 3 nối đôi cô lập giả định):</b> <code>ΔH<sub>lt</sub> = 3 × (−120.0) = −360.0 kJ/mol</code>.</li>' +
            '<li><b>Mở khóa 2 (Khép giản đồ bậc thang cùng chung mức đáy C₆H₁₂):</b> Chênh lệch enthalpy giữa benzen thật và mô hình Kekulé cô lập là <code>ΔH<sub>lt</sub> − ΔH<sub>thực</sub> = −360.0 − (−208.0) = −152.0 kJ/mol</code>.</li>' +
            '<li><b>Mở khóa 3 (Lấy độ lớn dương theo yêu cầu đề bài):</b> <code>E<sub>res</sub> = 152 kJ/mol</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Thiết lập enthalpy hiđro hóa của mô hình 1,3,5-xiclohexatrien giả định):</b></p>' +
          '<ul>' +
            '<li>Hiđro hóa <code>1</code> nối đôi <code>C=C</code> cô lập trong vòng 6 cạnh (xiclohexen <code>C₆H₁₀ + H₂ ⟶ C₆H₁₂</code>) có <code>ΔH₁ = −120.0 kJ/mol</code>.</li>' +
            '<li>Nếu phân tử <code>C₆H₆</code> chỉ có cấu trúc giả định chứa <code>3</code> nối đôi <code>C=C</code> cô lập không giải tỏa electron π, biến thiên enthalpy khi cộng <code>3 mol H₂</code> tạo xiclohexan <code>C₆H₁₂</code> sẽ bằng gấp <code>3</code> lần <code>ΔH₁</code>:</li>' +
          '</ul>' +
          '<div class="math-block">ΔH<sub>giả định</sub> = 3 × ΔH₁ = 3 × (−120.0 kJ/mol) = −360.0 kJ/mol</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Mô hình ba nối đôi cô lập giả định có nhiệt hiđro hóa <code>ΔH<sub>giả định</sub> = −360.0 kJ/mol</code>.</p>' +
          '<p><b>Bước 2 (Xây dựng chu trình Hess so sánh mức enthalpy gốc của benzen thật và mô hình giả định):</b> Viết hai phương trình nhiệt hóa học có cùng lượng <code>3H₂</code> và cùng kết thúc tại một trạng thái sản phẩm duy nhất <code>C₆H₁₂</code>:</p>' +
          '<div class="math-block">(1) C₆H₆(3 nối đôi cô lập) + 3H₂ ' + H.rxn('') + ' C₆H₁₂ &nbsp;&nbsp;(ΔH<sub>giả định</sub> = −360.0 kJ/mol)</div>' +
          '<div class="math-block">(2) C₆H₆(thơm thực tế) + 3H₂ ' + H.rxn('') + ' C₆H₁₂ &nbsp;&nbsp;(ΔH<sub>thực</sub> = −208.0 kJ/mol)</div>' +
          '<p>Lấy phương trình (1) trừ đi phương trình (2) theo Định luật Hess cho quá trình chuyển từ cấu trúc 3 nối đôi cô lập về benzen thơm thực tế:</p>' +
          '<div class="math-block">C₆H₆(3 nối đôi cô lập) ' + H.rxn('') + ' C₆H₆(thơm thực tế) &nbsp;&nbsp;;&nbsp;&nbsp; ΔH<sub>bền hóa</sub> = −360.0 − (−208.0) = −152.0 kJ/mol</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Vòng benzen thực tế có enthalpy thấp hơn (bền nhiệt động hơn) mô hình giả định một lượng <code>−152.0 kJ/mol</code>.</p>' +
          '<p><b>Bước 3 (Kết luận độ lớn năng lượng bền hóa cộng hưởng thơm):</b> Độ lớn (giá trị tuyệt đối dương) của năng lượng bền hóa cộng hưởng thơm của vòng benzen là:</p>' +
          '<div class="math-block">E<sub>cộng hưởng</sub> = |ΔH<sub>giả định</sub> − ΔH<sub>thực</sub>| = |−360.0 − (−208.0)| = 152.0 kJ/mol = 152 kJ/mol</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Độ lớn năng lượng bền hóa cộng hưởng thơm của benzen bằng chính xác <code>152 kJ/mol</code>.</p>' +
          '<p><b>Bước 4 (Ý nghĩa cơ chế phản ứng hữu cơ của hàng rào bền hóa 152 kJ/mol):</b></p>' +
          '<ul>' +
            '<li><b>Giải thích tính chất hóa học:</b> Chính "hố thế bền hóa" sâu tới <code>152 kJ/mol</code> (<code>≈ 36.3 kcal/mol</code>) này khiến benzen <b>khước từ phản ứng cộng phá vỡ hệ thơm</b> (không làm mất màu nước brom như anken!) và ưu tiên tuyệt đối <b>phản ứng thế ái điện tử thơm <code>S<sub>E</sub>Ar</code></b> để bảo toàn hệ <code>6π</code> liên hợp!</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Con số <code>152 kJ/mol</code> kết nối hoàn hảo Hóa lý nhiệt động với cơ chế Hóa hữu cơ.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Biểu diễn qua enthalpy tạo thành chuẩn trên trục tọa độ năng lượng):</b> Đặt mốc enthalpy của sản phẩm chung <code>H°(C₆H₁₂) − 3·H°(H₂) = H₀</code>. Khi đó mức enthalpy của hai cấu trúc đầu lần lượt là:</p>' +
          '<div class="math-block">H°(C₆H₆<sub>cô lập</sub>) = H₀ − ΔH<sub>giả định</sub> = H₀ + 360.0 kJ/mol &nbsp;;&nbsp; H°(C₆H₆<sub>thực</sub>) = H₀ − ΔH<sub>thực</sub> = H₀ + 208.0 kJ/mol</div>' +
          '<p><b>Bước 2 (Trừ trực tiếp hai tung độ năng lượng để triệt tiêu H₀):</b></p>' +
          '<div class="math-block">E<sub>cộng hưởng</sub> = H°(C₆H₆<sub>cô lập</sub>) − H°(C₆H₆<sub>thực</sub>) = 360.0 − 208.0 = 152.0 kJ/mol</div>' +
          '<p><b>Bước 3 (Mở rộng so sánh với đien liên hợp mạch vòng):</b> Nếu đem so với <i>xiclohexa-1,3-đien</i> (<code>ΔH<sub>hiđro hóa</sub> ≈ −232 kJ/mol</code>, tức 2 nối đôi liên hợp thường chỉ bền hóa khoảng <code>8 kJ/mol</code>!), bước nhảy vọt lên tới <code>152 kJ/mol</code> của vòng kín 3 nối đôi khẳng định hiệu ứng thơm vòng khép kín mạnh gấp gần <b>20 lần</b> liên hợp mạch hở thông thường!</p>',
        finalAnswerHtml: 'Độ lớn năng lượng bền hóa cộng hưởng thơm của benzen bằng <code>152 kJ/mol</code>.',
        answerCalcHtml: '<code>E<sub>cộng hưởng</sub> = |3 × (−120.0) − (−208.0)| = |−360.0 + 208.0| = 152 kJ/mol</code>.',
        answerVerifyHtml: 'Kiểm tra bậc thang enthalpy: từ mô hình 3 nối đôi cô lập (<code>+360.0 kJ/mol</code> trên <code>C₆H₁₂</code>) hạ xuống <code>152.0 kJ/mol</code> nhờ cộng hưởng thơm còn đúng mức <code>+208.0 kJ/mol</code> của benzen thực tế (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy nhận thức thường gặp ở Bài 4 (Năng lượng cộng hưởng benzen)</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Quên nhân 3 cho nhiệt hiđro hóa của 1 nối đôi xiclohexen):</b> Lấy trực tiếp <code>|−120.0 − (−208.0)| = 88.0 kJ/mol</code> mà quên rằng vòng benzen tương ứng với <b>ba</b> nối đôi <code>C=C</code>!</li>' +
            '<li><b>Bẫy 2 (Cộng hai độ lớn 360.0 + 208.0 = 568.0 kJ/mol do nhầm chiều mũi tên trên giản đồ Hess):</b> Cả hai quá trình đều <b>tỏa nhiệt</b> đi xuống cùng một đáy <code>C₆H₁₂</code>, nên khoảng cách giữa hai bậc xuất phát phải là hiệu hai độ cao <code>360.0 − 208.0 = 152.0</code> chứ không phải tổng!</li>' +
            '<li><b>Bẫy 3 (Điền dấu âm −152 khi đề hỏi rõ "Tính độ lớn năng lượng bền hóa"):</b> Cụm từ "độ lớn" (<i>magnitude</i>) trong đề thi chuẩn luôn yêu cầu giá trị dương <code>152 kJ/mol</code>.</li>' +
          '</ul>'
      }
    }
  ]);

  /* ========================================================================
     BÁCH KHOA TOÀN THƯ CÔNG THỨC & VẬN HÀNH — MỞ RỘNG (113, 215, 309, 310)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_1 = Object.assign(window.ENCYCLOPEDIA_LEVEL_1 || {}, {
    113: {
      name: 'Nồng Độ Mol (C_M), Đẳng Thức Cầu Nối C% ↔ C_M Theo Khối Lượng Riêng D & Pha Chế Bình Định Mức',
      formulaHtml:
        '<div class="math-block">C<sub>M</sub> = ' + H.frac('n', 'V<sub>dd</sub>(L)') + ' = ' + H.frac('10 × D × C%', 'M') + ' &nbsp;&nbsp;;&nbsp;&nbsp; ' + H.frac('V₁', 'V₂') + ' = ' + H.frac('|C₂ − C|', '|C − C₁|') + '</div>',
      symbolsHtml:
        '<code>C<sub>M</sub></code>: nồng độ mol của dung dịch (<code>mol/L</code> hay <code>M</code>); <code>C%</code>: nồng độ phần trăm khối lượng (<code>0–100</code>); <code>D</code>: khối lượng riêng của dung dịch (<code>g/mL</code>); <code>M</code>: khối lượng mol chất tan khan (<code>g/mol</code>); <code>V₁, V₂</code>: thể tích hai dung dịch cùng chất tan đem pha trộn.',
      operationHtml:
        'Nồng độ mol quy chiếu lượng chất tan trên đơn vị thể tích dung dịch sau cùng (<code>1 L = 1000 mL</code>), vì thế khi pha chế từ muối ngậm nước <code>A·kH₂O</code> trong bình định mức chỉ cần bảo toàn số mol chất tan <code>n(A·kH₂O) = C<sub>M</sub>·V</code> và nhân khối lượng mol của cả tinh thể hiđrat. Khi chuyển đổi giữa hệ quy chiếu khối lượng (<code>C%</code>, hấp thụ khí vào nước) và hệ quy chiếu thể tích (<code>C<sub>M</sub></code>), khối lượng riêng <code>D</code> đóng vai trò cầu nối vật lí bắt buộc thông qua <code>V<sub>dd</sub> = m<sub>dd</sub> ÷ D</code>.',
      applicationsHtml:
        'Định lượng thể tích lấy axit đặc thương phẩm (<code>H₂SO₄ 18.4 M</code>, <code>HCl 12.0 M</code>, <code>HNO₃ 15.6 M</code>) trong tủ hút, pha dung dịch chuẩn sơ cấp bằng bình định mức và phối trộn dung dịch kiềm/axit theo quy tắc đường chéo thể tích.',
      examFormulas: {
        1: '<b>Bài 1:</b> Chuyển <code>C% ⟶ C<sub>M</sub></code>: dùng <code>C<sub>M</sub> = (10 × D × C%) ÷ M</code> với <code>D</code> theo <code>g/mL</code> và <code>C%</code> giữ nguyên con số phần trăm (<code>98.0</code>).',
        2: '<b>Bài 2:</b> Pha dung dịch từ muối hiđrat <code>CuSO₄·5H₂O (M = 250)</code>: bảo toàn <code>n<sub>hiđrat</sub> = C<sub>M</sub> × V(L)</code> rồi nhân <code>M<sub>hiđrat</sub></code> (tuyệt đối không nhân <code>M<sub>khan</sub> = 160</code>!).',
        3: '<b>Bài 3:</b> Đường chéo theo nồng độ mol <code>C<sub>M</sub></code> cho tỉ lệ <b>thể tích</b> <code>V₁ ÷ V₂ = |C₂ − C| ÷ |C − C₁|</code> (khi thể tích có tính cộng tính).',
        4: '<b>Bài 4:</b> Hấp thụ khí vào nước có cho <code>D</code>: tính <code>m<sub>dd</sub> = m<sub>khí</sub> + m<sub>H₂O</sub></code> trước, rồi lấy <code>V<sub>dd</sub>(mL) = m<sub>dd</sub> ÷ D</code>.'
      }
    }
  });

  window.ENCYCLOPEDIA_LEVEL_2 = Object.assign(window.ENCYCLOPEDIA_LEVEL_2 || {}, {
    215: {
      name: 'Cơ Chế Dây Chuyền Hỗn Hợp Kiềm/Kiềm Thổ – Nhôm – Kẽm & Quy Đổi Nguyên Tử {Na, Ba, O}',
      formulaHtml:
        '<div class="math-block">n(OH⁻) = 2·n(O) + 2·n(H₂) &nbsp;;&nbsp; Al + OH⁻ + H₂O ' + H.rxn('') + ' AlO₂⁻ + 1.5H₂↑ &nbsp;;&nbsp; Zn + 2OH⁻ ' + H.rxn('') + ' ZnO₂²⁻ + H₂↑</div>',
      symbolsHtml:
        '<code>n(OH⁻)</code>: tổng số mol ion hiđroxit sinh ra khi kim loại kiềm/kiềm thổ và oxit của chúng tan hết vào nước; <code>n(O)</code>: số mol nguyên tử oxi trong hỗn hợp quy đổi; <code>Δn(H₂)</code>: độ tăng số mol khí <code>H₂</code> khi hòa vào kiềm dư so với hòa vào nước dư.',
      operationHtml:
        'Khi thả hỗn hợp gồm kim loại mạnh (<code>Na, K, Ca, Ba</code>) và kim loại tan trong kiềm (<code>Al, Zn</code>) vào nước, giai đoạn 1 sinh ra ion <code>OH⁻</code> nội sinh (lưu ý <code>1 mol Ba</code> sinh <code>2 mol OH⁻</code>!), giai đoạn 2 lượng <code>OH⁻</code> này hòa tan <code>Al</code> theo tỉ lệ <code>1 OH⁻ : 1 Al</code> (tạo <code>AlO₂⁻</code>) hoặc hòa tan <code>Zn/ZnO</code> theo tỉ lệ <code>2 OH⁻ : 1 Zn</code> (tạo <code>ZnO₂²⁻</code>). Nếu thí nghiệm trong kiềm ngoài dư cho nhiều <code>H₂</code> hơn trong nước dư, chắc chắn trong nước dư <code>Al/Zn</code> còn sót lại chưa tan hết.',
      applicationsHtml:
        'Giải nhanh bài toán chia hai phần đối chứng <code>H₂O</code> vs <code>NaOH</code>, quy đổi hỗn hợp đa chất kim loại – oxit kiềm/kiềm thổ và phân tích hợp kim tạo khí hiđro di động.',
      examFormulas: {
        1: '<b>Bài 1:</b> Hỗn hợp <code>Na (x) + Al (y)</code> mỗi phần: nếu <code>Al</code> dư trong nước thì <code>n₁(H₂) = 2.0x</code> và <code>n₂(H₂/NaOH dư) = 0.5x + 1.5y</code> (nhớ nhân <code>2</code> cho cả hai phần!).',
        2: '<b>Bài 2:</b> Quy đổi <code>{Na, Ba, Na₂O, BaO} ⟶ {Na, Ba, O}</code>: dùng Bảo toàn Electron <code>n(Na) + 2n(Ba) = 2n(O) + 2n(H₂)</code> hay <code>n(OH⁻) = 2n(O) + 2n(H₂)</code>.',
        3: '<b>Bài 3:</b> Kẽm hóa trị II tạo muối <code>Na₂ZnO₂</code>: cả <code>Zn</code> lẫn <code>ZnO</code> đều tiêu thụ đúng <b><code>2 mol NaOH</code></b> trên mỗi mol nguyên tử <code>Zn</code>.',
        4: '<b>Bài 4:</b> Hỗn hợp <code>Ba + Al</code> vào nước dư: <code>1 mol Ba</code> tạo <code>2 mol OH⁻</code> hòa tan tối đa <code>2 mol Al</code>; phải so sánh <code>n(Al)</code> với <code>2·n(Ba)</code> để tìm chất giới hạn!'
      }
    }
  });

  window.ENCYCLOPEDIA_LEVEL_3 = Object.assign(window.ENCYCLOPEDIA_LEVEL_3 || {}, {
    309: {
      name: 'Hóa Học Nhóm Halogen: Tự Oxi Hóa–Khử Cl₂/OH⁻, Tăng Giảm Muối Δm, Clorua Vôi & Thủy Phân Cl₂',
      formulaHtml:
        '<div class="math-block">n(Cl⁻) = n(ClO⁻) + 5·n(ClO₃⁻) &nbsp;&nbsp;;&nbsp;&nbsp; K<sub>h</sub> = ' + H.frac('[H⁺][Cl⁻][HClO]', '[Cl₂(aq)]') + ' = ' + H.frac('[H⁺]³', '[Cl₂(aq)]') + '</div>',
      symbolsHtml:
        '<code>ΔM(Br⁻→Cl⁻) = 44.5 g/mol</code>, <code>ΔM(I⁻→Br⁻) = 47.0 g/mol</code>: độ giảm khối lượng mol rắn khi đẩy halogenua; <code>%Cl<sub>hđ</sub></code>: khối lượng <code>Cl₂ (71.0 g/mol)</code> sinh ra từ <code>100 g</code> bột tẩy + <code>HCl</code> dư; <code>K<sub>h</sub></code>: hằng số thủy phân dị ly của <code>Cl₂(aq)</code>.',
      operationHtml:
        'Tính chất hóa học đặc trưng của clo xoay quanh vị trí số oxi hóa trung gian <code>Cl⁰</code> nằm giữa <code>Cl⁻¹</code> và chuỗi số oxi hóa dương <code>(+1, +3, +5, +7)</code>: trong dung dịch kiềm, nhiệt độ điều khiển tỉ lệ phân nhánh động học giữa hipoclorit <code>ClO⁻ (+1e)</code> và clorat <code>ClO₃⁻ (+5e)</code>; trong axit mạnh xảy ra quá trình nghịch đảo hợp quy <code>OCl⁻ + Cl⁻ + 2H⁺ ⟶ Cl₂↑ + H₂O</code> dùng để định lượng clo hoạt động; còn trong nước nguyên chất tồn tại cân bằng dị ly thuận nghịch bậc ba theo sản phẩm.',
      applicationsHtml:
        'Sản xuất nước Javel – kali clorat điện phân nóng, tinh chế muối mỏ và thu hồi brom/iot từ nước ót biển, kiểm định chỉ tiêu khử trùng clorua vôi <code>CaOCl₂</code> và kiểm soát <code>pH</code> tháp clo hóa nước cấp đô thị.',
      examFormulas: {
        1: '<b>Bài 1:</b> <code>Cl₂</code> vào <code>KOH</code> ấm tạo 3 muối: giải hệ <code>n(KClO) + n(KClO₃) = 2n(Cl₂) − n(KCl)</code> và <code>n(KClO) + 5n(KClO₃) = n(KCl)</code>.',
        2: '<b>Bài 2:</b> Đẩy nối tiếp <code>X (+Br₂) ⟶ Y (+Cl₂) ⟶ Z (NaCl)</code>: <code>n(NaI) = (m<sub>X</sub> − m<sub>Y</sub>) ÷ 47.0</code> và tổng <code>n<sub>Y</sub>(NaBr) = (m<sub>Y</sub> − m<sub>Z</sub>) ÷ 44.5</code>.',
        3: '<b>Bài 3:</b> Clorua vôi <code>CaOCl₂ (M = 127.0)</code> + <code>HCl</code> dư sinh tỉ lệ <code>1 : 1</code> phân tử <code>Cl₂ (M = 71.0)</code>: <code>%Cl<sub>hđ</sub> = P% × (71.0 ÷ 127.0)</code>.',
        4: '<b>Bài 4:</b> Nước clo nguyên chất lúc cân bằng: <code>[H⁺] = [Cl⁻] = [HClO] = (K<sub>h</sub> × [Cl₂(aq)])<sup>1/3</sup></code> (căn bậc ba!).'
      }
    },

    310: {
      name: 'Nhiệt Hóa Học Nâng Cao: Bom Đẳng Tích (ΔU ↔ ΔH), Định Luật Kirchhoff (ΔCp), Liên Kết & Cộng Hưởng',
      formulaHtml:
        '<div class="math-block">ΔH° = ΔU° + Δν<sub>khí</sub>RT &nbsp;;&nbsp; Δ<sub>r</sub>H°(T₂) = Δ<sub>r</sub>H°(T₁) + Δ<sub>r</sub>C<sub>p</sub>°(T₂ − T₁) &nbsp;;&nbsp; Δ<sub>r</sub>H° = ∑E<sub>đứt</sub> − ∑E<sub>hình thành</sub></div>',
      symbolsHtml:
        '<code>Δ<sub>c</sub>U° = −C<sub>cal</sub>·ΔT ÷ n</code>: biến thiên nội năng đốt cháy mol đo trong bom đẳng tích; <code>Δν<sub>khí</sub></code>: độ biến thiên hệ số tỉ lượng <b>chỉ của các chất khí</b>; <code>Δ<sub>r</sub>C<sub>p</sub>°</code>: hiệu nhiệt dung đẳng áp sản phẩm trừ chất đầu; <code>E<sub>res</sub></code>: năng lượng bền hóa cộng hưởng thơm.',
      operationHtml:
        'Bom nhiệt lượng kế khóa cứng thể tích (<code>w = 0</code>) nên đo trực tiếp <code>ΔU</code>, từ đó quy sang enthalpy đẳng áp qua số hạng <code>Δ(PV) ≈ Δν<sub>khí</sub>RT</code>. Khi chuyển nhiệt độ tham chiếu từ <code>T₁</code> lên <code>T₂</code>, sự chênh lệch khả năng tích trữ nhiệt giữa sản phẩm và chất đầu (<code>Δ<sub>r</sub>C<sub>p</sub>°</code>) làm dịch chuyển <code>Δ<sub>r</sub>H°</code> theo định luật Kirchhoff. Ở cấp độ phân tử pha khí, so sánh enthalpy thực nghiệm với mô hình liên kết cộng tính cục bộ bộc lộ trực tiếp độ bền liên kết ba <code>N≡N</code> và hố thế bền hóa cộng hưởng của vòng thơm.',
      applicationsHtml:
        'Đo nhiệt trị nhiên liệu hàng không và thực phẩm bằng bom nhiệt lượng kế chuẩn ASTM, cân bằng nhiệt lò phản ứng công nghiệp nhiệt độ cao (Haber–Bosch, reforming) và lượng giá độ thơm của hợp chất dị vòng dược phẩm.',
      examFormulas: {
        1: '<b>Bài 1:</b> Đốt <code>C₆H₆(l)</code> ở <code>298.15 K</code> tạo <code>H₂O(l)</code>: <code>Δν<sub>khí</sub> = 6 − 7.5 = −1.5</code> và nhớ đổi <code>R = 8.314 × 10⁻³ kJ/(mol·K)</code>!',
        2: '<b>Bài 2:</b> Kirchhoff: luôn lấy <code>Δ<sub>r</sub>C<sub>p</sub>° = ∑ν<sub>sp</sub>C<sub>p,sp</sub> − ∑ν<sub>đầu</sub>C<sub>p,đầu</sub></code> và chia <code>1000</code> khi chuyển <code>J ⟶ kJ</code>.',
        3: '<b>Bài 3:</b> Theo năng lượng liên kết pha khí: lấy <b>Chất đầu (đứt) trừ Sản phẩm (hình thành)</b>, và <code>2 mol NH₃</code> có <code>6</code> liên kết <code>N–H</code> (<code>Δ<sub>r</sub>H° = 2·Δ<sub>f</sub>H°</code>).',
        4: '<b>Bài 4:</b> Năng lượng bền hóa cộng hưởng benzen từ nhiệt hiđro hóa: <code>E<sub>res</sub> = |3·ΔH₁(xiclohexen) − ΔH<sub>thực</sub>(benzen)|</code>.'
      }
    }
  });

  /* ========================================================================
     SƯ PHẠM SÂU 6 TRỤC & MỞ RỘNG NGHIÊN CỨU — CẤP ĐỘ 1 & 2 (113, 215)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_1 = Object.assign(window.DEEP_PEDAGOGY_LEVEL_1 || {}, {
    113: {
      theoryConditionsHtml: 'Công thức cầu nối <code>C<sub>M</sub> = (10 × D × C%) ÷ M</code> nghiệm đúng chính xác ở mọi nồng độ (kể cả dung dịch cực đặc như <code>H₂SO₄ 98%</code>) với điều kiện khối lượng riêng <code>D</code> được đo tại đúng nhiệt độ xét thể tích (vì <code>C<sub>M</sub></code> phụ thuộc nhẹ vào sự giãn nở nhiệt của chất lỏng, trong khi <code>C%</code> độc lập với nhiệt độ!). Riêng quy tắc đường chéo thể tích <code>V₁ ÷ V₂ = |C₂ − C| ÷ |C − C₁|</code> đòi hỏi giả thiết cộng tính thể tích <code>V<sub>sau</sub> = V₁ + V₂</code> (hợp lệ tốt cho các dung dịch loãng cùng dung môi; nếu trộn axit rất đặc với nước có sự co thể tích mạnh thì phải tính qua bảo toàn khối lượng và khối lượng riêng <code>D</code>).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong phòng thí nghiệm kiểm nghiệm dược phẩm đạt chuẩn GLP/ISO 17025, bình định mức hạng A (Class A) bằng thủy tinh borosilicat được hiệu chuẩn chính xác tới <code>±0.15 mL</code> ở <code>20.0 °C</code>, kết hợp hệ thống tự động pha loãng trọng lượng (<i>gravimetric dilution</i>) đo đồng thời khối lượng và khối lượng riêng bằng ống dao động chữ U để khử hoàn toàn sai số thị sai mắt người!',
      problems: {
        1: {
          howToThinkHtml: 'Khi gặp nhãn chai axit đặc cho <code>C%</code> và <code>D (g/mL)</code>, hãy chọn ngay mẫu chuẩn <code>1.00 L = 1000 mL</code> dung dịch để biến khối lượng riêng thành <code>1840 g</code> dung dịch, hoặc dùng công thức cầu nối <code>10·D·C% ÷ M</code> và gạch chéo cặp số trùng nhau <code>98.0</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cầu nối thứ nguyên:</b> Khối lượng riêng <code>D = 1.84 g/mL</code> và <code>C% = 98.0%</code> xác định cùng trạng thái dung dịch đồng nhất; hệ số <code>10 = (1000 mL/L) ÷ 100%</code> đồng bộ hoàn toàn thứ nguyên để <code>C<sub>M</sub> = (10 × 1.84 × 98.0) ÷ 98.0 = 18.4 M</code>. <b>Kiểm tra biên vật lí:</b> Vì <code>D = 1.84 &gt; 1</code> và <code>M = 98</code>, nồng độ <code>18.4 M</code> cao gần gấp đôi trường hợp giả định sai <code>D = 1</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Từ chai axit <code>H₂SO₄</code> đặc <code>98.0%</code> (<code>D = 1.84 g/mL</code>, tức <code>C<sub>M</sub> = 18.4 M</code> vừa tìm được ở Bài 1), kỹ thuật viên muốn pha chế đúng <code>460.0 mL</code> dung dịch <code>H₂SO₄ 2.00 M</code> dùng cho thí nghiệm điện phân. Hãy tính chính xác thể tích axit <code>H₂SO₄</code> đặc <code>18.4 M</code> cần đong ra (theo đơn vị <code>mL</code>) và trình bày quy tắc an toàn bắt buộc khi pha loãng!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Áp dụng định luật bảo toàn số mol chất tan khi pha loãng:</b> Gọi <code>V<sub>đặc</sub></code> (<code>mL</code>) là thể tích dung dịch <code>H₂SO₄ 18.4 M</code> cần lấy; toàn bộ lượng <code>H₂SO₄</code> trong đó chuyển sang <code>V<sub>loãng</sub> = 460.0 mL</code> dung dịch <code>2.00 M</code> (<code>C<sub>đặc</sub> · V<sub>đặc</sub> = C<sub>loãng</sub> · V<sub>loãng</sub></code>).</li>' +
              '<li><b>Quy tắc an toàn sống còn trong phòng thí nghiệm:</b> Quá trình hiđrat hóa <code>H₂SO₄</code> đặc tỏa nhiệt cực lớn; bắt buộc đong sẵn khoảng <code>350 mL</code> nước cất vào cốc chịu nhiệt, <b>rót từ từ dòng nhỏ axit đặc dọc theo đũa thủy tinh vào nước</b> và khuấy đều, chờ nguội về nhiệt độ phòng rồi mới chuyển vào bình định mức thêm nước tới đúng vạch <code>460.0 mL</code>!</li>' +
            '</ul>' +
            '<div class="math-block">V<sub>đặc</sub> = ' + H.frac('C<sub>loãng</sub> × V<sub>loãng</sub>', 'C<sub>đặc</sub>') + ' = ' + H.frac('2.00 M × 460.0 mL', '18.4 M') + ' = ' + H.frac('920.0', '18.4') + ' = <b>50.0 mL</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> <code>50.0 mL</code> axit đặc <code>18.4 M</code> nặng <code>50.0 × 1.84 = 92.0 g</code>, chứa <code>92.0 × 98.0% = 90.16 g = 0.920 mol H₂SO₄</code>; nằm trong <code>0.460 L</code> cho nồng độ đúng bằng <code>0.920 ÷ 0.460 = 2.00 M</code>.</p>'
        },
        2: {
          howToThinkHtml: 'Hễ pha dung dịch từ muối kết tinh ngậm nước (như <code>CuSO₄·5H₂O, FeSO₄·7H₂O, Na₂CO₃·10H₂O</code>), hãy tách rõ 2 bước: lúc tính <b>số mol</b> trong bình định mức thì tính theo <code>C<sub>M</sub> × V</code> của muối tan, nhưng lúc đặt lên <b>đĩa cân</b> thì bắt buộc nhân với khối lượng mol của cả tinh thể ngậm nước!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn gốc muối trong bình định mức:</b> Bình định mức khép kín tổng thể tích cuối ở đúng <code>V = 0.2500 L</code> bất kể <code>4.50 g</code> nước kết tinh tách ra từ tinh thể, nên bảo toàn nguyên tố Đồng khóa cứng <code>n(CuSO₄·5H₂O) = n(CuSO₄) = 0.200 × 0.2500 = 0.0500 mol</code>, suy ra <code>m = 0.0500 × 250.0 = 12.5 g</code>. <b>Kiểm tra biên:</b> Khối lượng hiđrat cần cân (<code>12.5 g</code>) luôn lớn hơn khối lượng muối khan tương đương (<code>8.00 g</code>).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Giả sử một học sinh vô ý không đóng nắp lọ hóa chất khiến mẫu tinh thể phèn xanh bị <i>phong hóa mất bớt nước kết tinh</i> trong không khí khô thành công thức trung gian <code>CuSO₄·3H₂O</code>, nhưng bạn ấy không biết nên vẫn cân đúng <code>12.50 g</code> bột đó hòa vào bình định mức <code>250.0 mL</code> như Bài 2! Hỏi nồng độ mol <code>C<sub>M</sub></code> thực tế của dung dịch <code>CuSO₄</code> pha ra bằng bao nhiêu (làm tròn 3 chữ số thập phân) và bị sai số dương hay âm?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Tính khối lượng mol mới và số mol thực của tinh thể bị mất bớt nước:</b> Tinh thể <code>CuSO₄·3H₂O</code> có khối lượng mol <code>M′ = 160.0 + 3 × 18.0 = 214.0 g/mol</code> (nhỏ hơn <code>250.0 g/mol</code>). Do đó trong cùng <code>12.50 g</code> cân ra lại chứa nhiều số mol gốc <code>CuSO₄</code> hơn dự kiến: <code>n′(CuSO₄) = 12.50 ÷ 214.0 ≈ 0.05841 mol</code>.</li>' +
              '<li><b>Nồng độ thực tế trong bình định mức 250.0 mL (0.2500 L):</b></li>' +
            '</ul>' +
            '<div class="math-block">C′<sub>M</sub>(CuSO₄) = ' + H.frac('12.50 ÷ 214.0 mol', '0.2500 L') + ' = ' + H.frac('50.0', '214.0') + ' ≈ <b>0.234 M</b> &nbsp;(sai số dương <b>+16.8%</b> so với 0.200 M!)</div>' +
            '<p><b>Kiểm chứng hóa học:</b> Hiện tượng mất bớt nước kết tinh (<i>efflorescence</i>) làm "cô đặc" hàm lượng muối khan trong mỗi gam rắn đem cân, gây <b>sai số hệ thống dương</b>; ngược lại hóa chất bị hút ẩm chảy rữa (<i>deliquescence</i>) sẽ gây sai số âm!</p>'
        },
        3: {
          howToThinkHtml: 'Trước khi áp dụng đường chéo pha trộn, hãy nhìn đơn vị nồng độ đề bài cho: nếu cho <code>C<sub>M</sub> (mol/L)</code> thì tỉ số chéo hai hiệu nồng độ chính là tỉ số <b>thể tích <code>V₁ ÷ V₂</code></b>, và dung dịch nào có nồng độ gần mức trung bình hơn luôn chiếm thể tích lớn hơn!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn chất tan cộng tính thể tích:</b> Hai dung dịch loãng cùng chất tan <code>NaOH (0.50 M và 2.00 M)</code> không phản ứng hóa học và có thể tích cộng tính <code>V₁ + V₂ = 600 mL</code>; cân bằng đòn bẩy <code>V₁ ÷ V₂ = (2.00 − 1.00) ÷ (1.00 − 0.50) = 2 ÷ 1</code> chia <code>600 mL</code> thành <code>V₁ = 400 mL</code> và <code>V₂ = 200 mL</code>. <b>Kiểm tra biên:</b> Nồng độ đích <code>1.00 M</code> nằm lệch <code>1/3</code> quãng đường về phía <code>0.50 M</code> nên <code>V₁</code> chiếm đúng <code>2/3</code> tổng thể tích.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Sau khi đã pha được <code>600 mL</code> dung dịch <code>NaOH 1.00 M</code> ở Bài 3, nếu giáo viên rót thêm <code>150 mL</code> nước cất tinh khiết (coi như dung dịch <code>NaOH 0.00 M</code>!) vào rồi khuấy đều, hoặc thay vào đó cho bay hơi bớt <code>100 mL</code> nước bằng cách đun nhẹ (không mất <code>NaOH</code>), hãy tính nồng độ mol <code>C<sub>M</sub></code> mới của dung dịch trong từng trường hợp!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Số mol chất tan NaOH bất biến trong cả hai thao tác:</b> Ban đầu <code>600 mL = 0.600 L</code> dung dịch <code>1.00 M</code> chứa cố định <code>n(NaOH) = 0.600 × 1.00 = 0.600 mol</code> (vì nước cất thêm vào hay hơi nước bay đi đều có <code>C<sub>M</sub>(NaOH) = 0 M</code>).</li>' +
              '<li><b>Trường hợp 1 (Pha thêm 150 mL nước ⟶ V<sub>sau,1</sub> = 600 + 150 = 750 mL = 0.750 L) &amp; Trường hợp 2 (Cô bớt 100 mL ⟶ V<sub>sau,2</sub> = 600 − 100 = 500 mL = 0.500 L):</b></li>' +
            '</ul>' +
            '<div class="math-block">C<sub>M,1</sub> = ' + H.frac('0.600 mol', '0.750 L') + ' = <b>0.80 M</b> &nbsp;&nbsp;;&nbsp;&nbsp; C<sub>M,2</sub> = ' + H.frac('0.600 mol', '0.500 L') + ' = <b>1.20 M</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Thử lại bằng quy tắc đường chéo cho Trường hợp 1 trộn <code>600 mL (1.00 M)</code> với <code>150 mL nước (0.00 M)</code>: tỉ lệ <code>V₁ ÷ V<sub>H₂O</sub> = 600 ÷ 150 = 4 ÷ 1 = (0.80 − 0.00) ÷ (1.00 − 0.80)</code> (khớp tuyệt đối 100%!).</p>'
        },
        4: {
          howToThinkHtml: 'Khi bài toán hòa tan chất khí (<code>HCl, NH₃, SO₃</code>) hoặc muối rắn vào một khối lượng nước đã biết kèm theo khối lượng riêng <code>D</code> của dung dịch thu được, hãy đi đúng lộ trình một chiều không bao giờ lạc: <code>BTKL ⟶ m<sub>dd</sub> ⟶ chia D ra V<sub>dd</sub> ⟶ tính C<sub>M</sub></code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn khối lượng pha ngưng tụ:</b> Toàn bộ <code>14.6 g HCl (0.400 mol)</code> tan hoàn toàn không thoát khí ra khỏi <code>193.4 g</code> nước, nên <code>m<sub>dd</sub> = 208.0 g</code> là bất biến chính xác; chia <code>D = 1.04 g/mL</code> khôi phục thể tích thực <code>V<sub>dd</sub> = 200.0 mL = 0.200 L</code>, cho <code>C<sub>M</sub> = 0.400 ÷ 0.200 = 2.00 M</code>. <b>Kiểm tra biên:</b> Khối lượng riêng dung dịch <code>HCl</code> lớn hơn nước nhưng thể tích dung dịch (<code>200.0 mL</code>) vẫn lớn hơn thể tích nước đầu (<code>193.4 mL</code>).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Ngược lại với khí <code>HCl</code> làm khối lượng riêng dung dịch lớn hơn <code>1.00 g/mL</code>, khí <b>amoniac <code>NH₃</code></b> khi tan vào nước lại tạo dung dịch nhẹ hơn cả nước! Hãy tính nồng độ phần trăm <code>C%</code> và nồng độ mol <code>C<sub>M</sub></code> của dung dịch thu được khi hòa tan hoàn toàn <code>34.0 g</code> khí <code>NH₃</code> (<code>M = 17.0 g/mol</code>) vào <code>146.0 g</code> nước cất, biết dung dịch amoniac tạo thành có khối lượng riêng <code>D = 0.900 g/mL</code>!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Số mol chất tan và tổng khối lượng dung dịch:</b> <code>n(NH₃) = 34.0 ÷ 17.0 = 2.00 mol</code>; theo Bảo toàn khối lượng <code>m<sub>dd</sub> = 34.0 + 146.0 = 180.0 g</code>, suy ra ngay <code>C% = (34.0 ÷ 180.0) × 100% ≈ 18.89%</code>.</li>' +
              '<li><b>Thể tích thực của dung dịch (lưu ý D = 0.900 &lt; 1 g/mL!) và nồng độ mol C<sub>M</sub>:</b> Chia <code>180.0 g</code> cho <code>0.900 g/mL</code> thấy thể tích giãn lên tới <code>200.0 mL = 0.200 L</code>!</li>' +
            '</ul>' +
            '<div class="math-block">C% = ' + H.frac('34.0', '180.0') + ' × 100% ≈ <b>18.89%</b> &nbsp;&nbsp;;&nbsp;&nbsp; C<sub>M</sub> = ' + H.frac('2.00 mol', '180.0 ÷ 0.900 × 10⁻³ L') + ' = ' + H.frac('2.00', '0.200') + ' = <b>10.0 M</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Thử lại bằng công thức cầu nối <code>C<sub>M</sub> = 10 × 0.900 × (3400 ÷ 180) ÷ 17.0 = 10.0 M</code>; đây chính là đặc điểm nổi tiếng của amoniac và etanol: dung dịch càng đặc thì khối lượng riêng <code>D</code> càng nhỏ hơn <code>1 g/mL</code>!</p>'
        }
      }
    }
  });

  window.DEEP_PEDAGOGY_LEVEL_2 = Object.assign(window.DEEP_PEDAGOGY_LEVEL_2 || {}, {
    215: {
      theoryConditionsHtml: 'Trong dung dịch nước thực tế, các muối viết quy ước dưới dạng khan như natri aluminat <code>NaAlO₂</code> và natri zincat <code>Na₂ZnO₂</code> tồn tại chủ yếu ở dạng phức chất tứ diện hiđroxo <code>Na[Al(OH)₄]</code> và <code>Na₂[Zn(OH)₄]</code>; tuy nhiên hai cách viết chỉ khác nhau đúng <code>2</code> phân tử <code>H₂O</code> kết hợp nên <b>hoàn toàn bảo toàn tỉ lệ mol phản ứng <code>OH⁻ : Al = 1 : 1</code>, <code>OH⁻ : Zn = 2 : 1</code> và số mol khí <code>H₂</code></b>! Phương pháp quy đổi nguyên tử <code>{Na, Ba, O}</code> đòi hỏi hỗn hợp tan hoàn toàn vào nước dư không để lại oxit không tan.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Phản ứng giải phóng <code>H₂</code> của bột vi hạt <code>Al</code> kích hoạt bởi dung dịch kiềm hoặc hợp kim <code>Al–Ga–In–Sn</code> phá màng thụ động <code>Al₂O₃</code> đang được nghiên cứu làm nguồn phát hiđro tại chỗ (<i>on-demand hydrogen generation</i>) an toàn cho pin nhiên liệu tàu ngầm không người lái mà không cần bình nén khí áp suất cao!',
      problems: {
        1: {
          howToThinkHtml: 'Đọc đề bài toán chia <b>hai phần bằng nhau</b> là phải gạch chân ngay hệ số <code>× 2</code> ở cuối trang nháp! Khi thấy lượng <code>H₂</code> ở Phần 2 (kiềm dư) lớn hơn Phần 1 (nước dư), chốt ngay ở Phần 1 <code>Al</code> bị dư nên tổng khí Phần 1 chỉ phụ thuộc duy nhất vào số mol <code>Na</code> theo công thức <code>n₁(H₂) = 2x</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa đối chứng hai môi trường:</b> Nước lấy dư ở Phần 1 hòa tan <code>100% Na (x mol)</code> tạo <code>x mol OH⁻</code> kéo theo đúng <code>x mol Al</code> tan (để lại <code>y − x &gt; 0 mol Al</code> rắn), khóa <code>2x = 0.20 ⟹ x = 0.10 mol</code>; kiềm ngoài dư ở Phần 2 hòa tan nốt lượng <code>Al</code> dư nên <code>0.5x + 1.5y = 0.35 ⟹ y = 0.20 mol</code>, nhân <code>2</code> phần ra <code>15.4 g</code>. <b>Kiểm tra biên:</b> <code>y = 0.20 &gt; x = 0.10</code> thỏa mãn nghiêm ngặt giả thiết còn chất rắn không tan.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Lấy dung dịch nước lọc trong suốt thu được ở <b>Phần 1</b> của Bài 1 (chứa <code>0.10 mol NaAlO₂</code> nguyên chất, sau khi đã lọc bỏ phần bột <code>Al</code> không tan), rồi nhỏ từ từ dung dịch axit <code>HCl 1.00 M</code> vào cho đến khi thu được đúng <code>5.46 g</code> kết tủa keo trắng <code>Al(OH)₃</code> (<code>M = 78.0 g/mol</code>). Hãy biện luận và tính <b>cả hai giá trị</b> thể tích dung dịch <code>HCl 1.00 M</code> (theo <code>mL</code>) thỏa mãn hiện tượng trên!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Phát hiện đồ thị hình tam giác hai nghiệm của muối aluminat + H⁺:</b> Dung dịch có <code>n(AlO₂⁻) = 0.10 mol</code>, trong khi lượng kết tủa thu được là <code>n(Al(OH)₃↓) = 5.46 ÷ 78.0 = 0.070 mol &lt; 0.10 mol</code> (chưa đạt đỉnh cực đại <code>0.10 mol</code>), nên tồn tại hai thời điểm thỏa mãn!</li>' +
              '<li><b>Nghiệm 1 (sườn lên, AlO₂⁻ còn dư):</b> Chỉ xảy ra <code>AlO₂⁻ + H⁺ + H₂O ⟶ Al(OH)₃↓</code> nên <code>n₁(HCl) = n↓ = 0.070 mol</code>. <b>Nghiệm 2 (sườn xuống, kết tủa đạt cực đại 0.10 mol rồi tan bớt 0.030 mol):</b> <code>n₂(HCl) = 4·n(AlO₂⁻) − 3·n↓ = 4(0.10) − 3(0.070) = 0.190 mol</code>.</li>' +
            '</ul>' +
            '<div class="math-block">V₁(HCl) = ' + H.frac('0.070 mol', '1.00 M') + ' = <b>70.0 mL</b> &nbsp;&nbsp;hoặc&nbsp;&nbsp; V₂(HCl) = ' + H.frac('0.190 mol', '1.00 M') + ' = <b>190.0 mL</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Tại <code>190.0 mL</code>: dùng <code>0.10 mol H⁺</code> tạo <code>0.10 mol Al(OH)₃↓</code> cực đại, phần <code>0.090 mol H⁺</code> dư hòa tan tiếp <code>0.090 ÷ 3 = 0.030 mol</code> kết tủa, còn lại đúng <code>0.070 mol = 5.46 g</code>!</p>'
        },
        2: {
          howToThinkHtml: 'Thấy hỗn hợp 4 chất <code>Na, Ba, Na₂O, BaO</code> tan hết vào nước thì đừng tốn một giây nào viết 4 phương trình phân tử: gom ngay về 3 nguyên tử <code>{Na, Ba, O}</code> và nhớ câu thần chú <code>n(OH⁻) = 2·n(O) + 2·n(H₂)</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bất biến hàm trạng thái electron:</b> Hỗn hợp tan hoàn toàn trong nước dư tạo dung dịch đồng nhất chứa <code>0.10 mol Ba(OH)₂</code> và <code>0.20 mol NaOH</code> (tổng <code>n(OH⁻) = 0.40 mol</code>); lượng oxi đầu <code>n(O) = 1.60 ÷ 16.0 = 0.10 mol</code> đóng góp <code>2 × 0.10 = 0.20 mol OH⁻</code>, phần còn lại do khử nước sinh ra nên <code>n(H₂) = (0.40 − 0.20) ÷ 2 = 0.10 mol</code>. <b>Kiểm tra biên khối lượng:</b> <code>0.10×137 + 0.20×23 + 0.10×16 = 19.90 g</code> khớp 100%.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Dẫn từ từ <code>0.25 mol</code> khí <code>CO₂</code> sục vào toàn bộ dung dịch kiềm <code>Y</code> thu được ở Bài 2 (chứa <code>0.10 mol Ba(OH)₂</code> và <code>0.20 mol NaOH</code>). Hãy tính khối lượng kết tủa trắng <code>BaCO₃↓</code> (<code>M = 197.0 g/mol</code>) thu được sau khi phản ứng kết thúc hoàn toàn!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Tính tỉ số T = n(OH⁻) ÷ n(CO₂) để xác định các muối cacbonat tạo thành:</b> Trong dung dịch <code>Y</code> có <code>n(OH⁻) = 0.40 mol</code> và <code>n(Ba²⁺) = 0.10 mol</code>. Vì <code>T = 0.40 ÷ 0.25 = 1.60 ∈ (1 ; 2)</code>, phản ứng tạo đồng thời hai gốc <code>CO₃²⁻</code> và <code>HCO₃⁻</code> với số mol ion cacbonat được tính bằng công thức nhanh <code>n(CO₃²⁻) = n(OH⁻) − n(CO₂) = 0.40 − 0.25 = 0.15 mol</code>!</li>' +
              '<li><b>So sánh chất giới hạn tạo kết tủa BaCO₃↓:</b> Ghép <code>n(Ba²⁺) = 0.10 mol</code> với <code>n(CO₃²⁻) = 0.15 mol</code> thấy <code>Ba²⁺</code> hết trước!</li>' +
            '</ul>' +
            '<div class="math-block">n(BaCO₃↓) = min(n<sub>Ba²⁺</sub> ; n<sub>CO₃²⁻</sub>) = min(0.10 ; 0.15) = 0.10 mol ⟹ m(BaCO₃↓) = 0.10 × 197.0 = <b>19.70 g</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Sau khi tách <code>0.10 mol BaCO₃↓</code>, dung dịch lọc chứa <code>0.20 mol Na⁺</code> cân bằng điện tích hoàn hảo với <code>0.05 mol CO₃²⁻</code> còn dư và <code>0.10 mol HCO₃⁻</code> (<code>2 × 0.05 + 0.10 = 0.20</code>)!</p>'
        },
        3: {
          howToThinkHtml: 'Gặp kẽm và hợp chất của kẽm (<code>Zn, ZnO, Zn(OH)₂</code>) tan trong kiềm <code>NaOH</code> là phải giơ ngay <b>2 ngón tay</b> nhắc nhở bản thân: kẽm hóa trị <code>II</code> tạo <code>Na₂ZnO₂</code>, tức <b><code>2 NaOH</code> cho <code>1 Zn</code></b> (khác hẳn tỉ lệ <code>1 : 1</code> của <code>NaAlO₂</code>)!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn tỉ lệ Na : Zn = 2 : 1:</b> Dung dịch <code>NaOH</code> dùng vừa đủ tạo muối duy nhất <code>Na₂ZnO₂</code> đảm bảo không có <code>NaOH</code> dư và không còn rắn <code>Zn/ZnO</code> sót lại; <code>n(H₂) = 0.10 mol</code> khóa <code>n(Zn) = 0.10 mol (6.50 g)</code>, phần còn lại <code>8.10 g</code> là <code>0.10 mol ZnO</code>, nên <code>n(NaOH) = 2 × (0.10 + 0.10) = 0.40 mol ⟹ C<sub>M</sub> = 0.40 ÷ 0.200 = 2.00 M</code>. <b>Kiểm tra biên:</b> Bảo toàn điện tích <code>n(Na⁺) = 2n(ZnO₂²⁻)</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu đem cùng <code>14.6 g</code> hỗn hợp bột ở Bài 3 (gồm <code>0.10 mol Zn</code> và <code>0.10 mol ZnO</code>) hòa tan hoàn toàn vào dung dịch <code>HNO₃</code> loãng lấy dư thấy không có khí nào thoát ra ngoài không khí (sản phẩm khử duy nhất của <code>N⁺⁵</code> nằm lại trong dung dịch là muối amoni nitrat <code>NH₄NO₃</code>!), sau đó cô cạn cẩn thận dung dịch thu được bao nhiêu gam hỗn hợp muối khan (cho <code>N = 14, O = 16, H = 1, Zn = 65</code>)?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Cảnh giác bẫy muối amoni NH₄NO₃ ẩn trong dung dịch không khí thoát ra:</b> Cả <code>0.10 mol Zn</code> và <code>0.10 mol ZnO</code> đều chuyển hết thành <code>n(Zn(NO₃)₂) = 0.20 mol</code> (<code>M = 65.0 + 2 × 62.0 = 189.0 g/mol</code>).</li>' +
              '<li><b>Bảo toàn Electron tìm số mol NH₄NO₃ (M = 80.0 g/mol):</b> Chỉ có <code>0.10 mol Zn⁰ ⟶ Zn²⁺ + 2e</code> nhường <code>0.20 mol e</code>, trong khi <code>N⁺⁵ + 8e ⟶ N⁻³ (NH₄NO₃)</code> nhận <code>8e</code>, suy ra <code>n(NH₄NO₃) = 0.20 ÷ 8 = 0.0250 mol</code>!</li>' +
            '</ul>' +
            '<div class="math-block">m<sub>muối khan</sub> = 0.20 × 189.0 + 0.0250 × 80.0 = 37.80 g + 2.00 g = <b>39.80 g</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Nếu thí sinh thấy "không có khí thoát ra" mà tưởng chỉ có mình <code>Zn(NO₃)₂ (37.80 g)</code> sẽ vi phạm nghiêm trọng Định luật Bảo toàn Electron vì <code>0.10 mol Zn</code> tan bắt buộc phải có chất nhận <code>0.20 mol e</code>!</p>'
        },
        4: {
          howToThinkHtml: 'Khi thả hỗn hợp kim loại kiềm thổ <code>(Ca, Ba) + Al</code> vào nước dư, hãy viết phương trình ion <code>Al + OH⁻ + H₂O ⟶ AlO₂⁻ + 1.5H₂</code> thay vì phương trình phân tử để nhìn thấy ngay: <code>0.10 mol Ba</code> đẻ ra <code>0.20 mol OH⁻</code>, chỉ ăn được <code>0.20 mol Al</code> trên tổng <code>0.25 mol Al</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phản ứng nối tiếp giới hạn bởi OH⁻:</b> Nước lấy dư đảm bảo <code>0.10 mol Ba</code> chuyển hoàn toàn thành <code>0.10 mol H₂</code> và <code>0.20 mol OH⁻</code>; vì <code>n(Al) = 0.25 mol &gt; n(OH⁻) = 0.20 mol</code> nên phản ứng dừng ngay khi hết <code>OH⁻</code>, chỉ sinh thêm <code>1.5 × 0.20 = 0.30 mol H₂</code>, nâng tổng khí lên <code>0.40 mol</code>. <b>Kiểm tra biên:</b> Tổng khí nằm chặt giữa <code>0.10 mol</code> (chỉ Ba tan) và <code>0.475 mol</code> (giả sử cả Al tan hết).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Để hòa tan nốt phần chất rắn <code>Al</code> còn dư nằm dưới đáy cốc sau khi phản ứng với nước ở Bài 4 đã ngừng hoàn toàn, người ta rót tiếp dung dịch <code>H₂SO₄</code> loãng vào cốc cho đến khi vừa thu được dung dịch trong suốt và một kết tủa trắng bền không tan trong axit dư (tức mọi ion <code>Al³⁺</code> nằm hoàn toàn ở dạng muối <code>Al₂(SO₄)₃</code>, không còn kết tủa <code>Al(OH)₃</code>!). Tính số mol <code>H₂SO₄</code> tối thiểu đã phải dùng và khối lượng kết tủa trắng <code>BaSO₄</code> thu được!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Nhìn toàn cục trạng thái đầu – cuối bằng Bảo toàn Điện tích (bỏ qua mọi bước trung gian kết tủa rồi tan của Al(OH)₃!):</b> Sau khi cho đủ <code>H₂SO₄</code> để thu dung dịch muối nhôm trong suốt, toàn bộ <code>0.10 mol Ba</code> ban đầu nằm trọn trong kết tủa <code>BaSO₄↓</code> (<code>M = 233.0 g/mol</code>), còn toàn bộ <code>0.25 mol Al</code> ban đầu (gồm <code>0.20 mol</code> trong <code>Ba(AlO₂)₂</code> và <code>0.05 mol Al</code> rắn dư!) chuyển hết thành muối <code>Al₂(SO₄)₃</code>!</li>' +
              '<li><b>Bảo toàn nguyên tố Lưu huỳnh (gốc SO₄²⁻):</b> Tổng số mol <code>H₂SO₄</code> tối thiểu bằng tổng <code>SO₄²⁻</code> nằm trong <code>BaSO₄</code> và <code>Al₂(SO₄)₃</code> (chưa có <code>H₂SO₄</code> dư).</li>' +
            '</ul>' +
            '<div class="math-block">m(BaSO₄↓) = 0.10 × 233.0 = <b>23.30 g</b> &nbsp;;&nbsp; n(H₂SO₄)<sub>min</sub> = 0.10 + 1.5 × 0.25 = 0.10 + 0.375 = <b>0.475 mol</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Kiểm tra từng bước chi tiết vẫn khớp 100%: <code>0.10 mol Ba(AlO₂)₂</code> cần <code>4 × 0.10 = 0.40 mol H₂SO₄</code> tạo <code>0.10 BaSO₄ + 0.10 Al₂(SO₄)₃</code>, cộng thêm <code>0.05 mol Al</code> rắn dư cần <code>1.5 × 0.05 = 0.075 mol H₂SO₄</code> ⟹ tổng <code>0.475 mol H₂SO₄</code>!</p>'
        }
      }
    }
  });

  /* ========================================================================
     SƯ PHẠM SÂU 6 TRỤC & MỞ RỘNG NGHIÊN CỨU — CẤP ĐỘ 3 PHẦN A (309, 310)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_3 = Object.assign(window.DEEP_PEDAGOGY_LEVEL_3 || {}, {
    309: {
      theoryConditionsHtml: 'Trong dung dịch kiềm của khí clo, sản phẩm <code>KClO</code> là sản phẩm <b>kiểm soát động học</b> ở nhiệt độ thấp (<code>0–25 °C</code>), còn <code>KClO₃</code> là sản phẩm <b>kiểm soát nhiệt động</b> ở nhiệt độ cao (<code>≥ 70 °C</code>) do phản ứng tự oxi hóa – khử bậc ba <code>3ClO⁻ ⟶ 2Cl⁻ + ClO₃⁻</code> có năng lượng hoạt hóa cao. Đối với cân bằng thủy phân dị ly <code>Cl₂(aq) + H₂O ⇌ H⁺ + Cl⁻ + HClO</code>, phương trình bậc ba <code>[H⁺]³ = K<sub>h</sub>[Cl₂(aq)]</code> nghiệm đúng chặt chẽ trong nước nguyên chất khi <code>pH ≤ 5.5</code> (vùng mà <code>HClO</code> với <code>pK<sub>a</sub> ≈ 7.53</code> tồn tại trên <code>99%</code> ở dạng phân tử không phân li).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong công nghệ xử lý nước sạch đô thị hiện đại, cảm biến quang phổ kết hợp đo <code>pH – ORP</code> tự động duy trì <code>pH</code> nước máy quanh vùng <code>6.5 – 7.2</code>: ở cửa sổ này clo dư tồn tại chủ yếu dưới dạng phân tử trung hòa <b><code>HClO</code></b> — có khả năng xuyên qua màng lipid vi khuẩn diệt trùng mạnh gấp <b>80 – 100 lần</b> so với anion tích điện âm <code>ClO⁻</code> ở môi trường kiềm!',
      problems: {
        1: {
          howToThinkHtml: 'Khi một đơn chất halogen <code>X₂</code> tự oxi hóa – khử tạo ra đồng thời nhiều muối ở các mức số oxi hóa dương khác nhau (<code>+1</code> và <code>+5</code>), đừng loay hoay đoán tỉ lệ ghép phương trình tổng: đặt ngay hai ẩn <code>x = n(KClO), y = n(KClO₃)</code> và khóa cứng bằng cặp <b>Bảo toàn Clo + Bảo toàn Electron quanh mốc <code>Cl⁰</code></b>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tự oxi hóa – khử phân nhánh:</b> Lượng <code>KOH</code> còn dư <code>0.20 mol</code> đảm bảo <code>100%</code> khí <code>Cl₂ (0.30 mol)</code> đã chuyển hết thành muối mà không còn <code>Cl₂(aq)</code> hay <code>HClO</code> tự do; bảo toàn nguyên tố Clo cho <code>x + y = 0.60 − 0.44 = 0.16</code> và bảo toàn electron quanh mốc <code>Cl⁰</code> cho <code>x + 5y = 0.44</code>, trừ vế theo vế ra <code>4y = 0.28 ⟹ y = 0.07 mol KClO₃</code>. <b>Kiểm tra biên:</b> Lượng <code>KCl (0.44 mol)</code> nằm đúng giữa cận lạnh <code>0.30 mol</code> (chỉ tạo <code>KClO</code>) và cận đun sôi <code>0.50 mol</code> (chỉ tạo <code>KClO₃</code>)!',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Đem toàn bộ dung dịch sau phản ứng ở Bài 1 (gồm <code>0.44 mol KCl</code>, <code>0.09 mol KClO</code>, <code>0.07 mol KClO₃</code> và <code>0.20 mol KOH</code> dư) đun cô cạn rồi nung nóng ở nhiệt độ vừa phải (khoảng <code>400 °C</code>, chưa có mặt xúc tác <code>MnO₂</code>!) sao cho toàn bộ <code>KClO</code> tự phân hủy hết thành <code>KCl + KClO₃</code>, và <code>KClO₃</code> tiếp tục tự oxi hóa – khử hoàn toàn thành <b>kali peclorat <code>KClO₄</code></b> và <code>KCl</code> (chưa phân hủy ra khí <code>O₂</code>!). Hãy tính số mol muối <code>KClO₄</code> thu được sau khi nung!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Sử dụng Bảo toàn Electron xuyên suốt từ đầu đến cuối (bỏ qua mọi chặng trung gian!):</b> Vì suốt quá trình từ lúc sục <code>0.30 mol Cl₂</code> vào <code>KOH</code> đến lúc nung ở <code>400 °C</code> hoàn toàn <b>không có khí <code>O₂</code> hay <code>Cl₂</code> thoát ra</b>, toàn bộ <code>0.60 mol</code> nguyên tử <code>Cl⁰</code> ban đầu cuối cùng chỉ nằm trong hai muối bền là <code>KCl (Cl⁻¹)</code> và <code>KClO₄ (Cl⁺⁷)</code> (<code>0.20 mol KOH</code> dư giữ nguyên không đổi số oxi hóa)!</li>' +
              '<li><b>Giải hệ Bảo toàn Clo và Bảo toàn Electron quanh mốc Cl⁰:</b> Gọi <code>u = n(KCl<sub>cuối</sub>)</code> và <code>v = n(KClO₄)</code>, ta có <code>u + v = 0.60</code> và <code>1 · u = 7 · v</code> (<code>Cl⁰</code> lên <code>Cl⁺⁷</code> nhường <code>7e</code>!).</li>' +
            '</ul>' +
            '<div class="math-block">7v + v = 0.60 ⟹ 8v = 0.60 ⟹ n(KClO₄) = ' + H.frac('0.60', '8') + ' = <b>0.075 mol</b> &nbsp;(đi kèm <b>0.525 mol KCl</b>)</div>' +
            '<p><b>Kiểm chứng hóa học:</b> Kiểm tra thủ công từng chặng vẫn khớp 100%: <code>0.09 mol KClO ⟶ 0.06 KCl + 0.03 KClO₃</code> (tổng <code>KClO₃ = 0.07 + 0.03 = 0.10 mol</code>); sau đó <code>4KClO₃ ⟶ 3KClO₄ + KCl</code> sinh đúng <code>(3/4) × 0.10 = 0.075 mol KClO₄</code>!</p>'
        },
        2: {
          howToThinkHtml: 'Trong chuỗi đẩy halogenua hai nấc <code>(+Br₂ cô cạn ⟶ +Cl₂ cô cạn)</code>, hãy luôn nhớ nguyên tố <b>Natri là bất biến xuyên suốt</b>: chén muối cuối cùng chỉ chứa duy nhất <code>NaCl</code> nên chia cho <code>58.5</code> là nắm giữ ngay tổng số mol cả 3 muối ban đầu trong lòng bàn tay!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tăng giảm khối lượng phân bậc:</b> Thế điện cực chuẩn <code>E°(Cl₂/2Cl⁻) = 1.36 V &gt; E°(Br₂/2Br⁻) = 1.07 V &gt; E°(I₂/2I⁻) = 0.54 V</code> cùng thao tác cô cạn bay hơi sạch <code>Br₂, I₂</code> tự do đảm bảo nấc 1 chỉ thay <code>I⁻ ⟶ Br⁻</code> (<code>ΔM₁ = 47.0 g/mol ⟹ n<sub>NaI</sub> = 4.70 ÷ 47.0 = 0.10 mol</code>) và nấc 2 thay toàn bộ <code>Br⁻ ⟶ Cl⁻</code> (<code>ΔM₂ = 44.5 g/mol ⟹ n<sub>Y,NaBr</sub> = 8.90 ÷ 44.5 = 0.20 mol</code>); trừ khỏi tổng <code>23.40 ÷ 58.5 = 0.40 mol</code> còn <code>0.20 mol NaCl = 11.7 g</code>. <b>Kiểm tra biên:</b> Khối lượng rắn giảm đơn điệu <code>37.00 &gt; 32.30 &gt; 23.40 g</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Lấy một phần mới nặng <code>37.00 g</code> hỗn hợp muối <code>X</code> y hệt Bài 2 (gồm <code>0.20 mol NaCl, 0.10 mol NaBr, 0.10 mol NaI</code>) hòa tan vào nước rồi thêm lượng dư dung dịch bạc nitrat <code>AgNO₃</code> (tránh ánh sáng). Tính tổng khối lượng hỗn hợp ba kết tủa bạc halogenua thu được; và nếu đem ngâm hỗn hợp kết tủa đó vào lượng dư dung dịch <b><code>NH₃</code> loãng <code>2 M</code></b> rồi lọc lấy phần kết tủa không tan thì khối lượng kết tủa còn lại bằng bao nhiêu (cho <code>Ag = 108.0</code>)?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Tổng khối lượng 3 kết tủa AgCl, AgBr, AgI bằng phương pháp Tăng giảm khối lượng từ X:</b> Khi toàn bộ <code>0.40 mol</code> cation <code>Na⁺ (23.0)</code> trong <code>37.00 g X</code> được thay thế bằng <code>0.40 mol Ag⁺ (108.0)</code> để tạo kết tủa <code>AgX↓</code>, khối lượng chất rắn tăng thêm <code>0.40 × (108.0 − 23.0) = +34.00 g</code>, cho <code>m<sub>Σ↓</sub> = 37.00 + 34.00 = 71.00 g</code>!</li>' +
              '<li><b>Hòa tan chọn lọc bằng dung dịch NH₃ loãng 2 M:</b> Vì <code>K<sub>sp</sub>(AgCl) = 1.8×10⁻¹⁰</code> đủ lớn nên <code>0.20 mol AgCl (M = 143.5)</code> tan hoàn toàn tạo phức <code>[Ag(NH₃)₂]⁺</code>, trong khi <code>AgBr (K<sub>sp</sub> ≈ 5×10⁻¹³)</code> và <code>AgI (K<sub>sp</sub> ≈ 8×10⁻¹⁷)</code> thực tế không tan trong <code>NH₃</code> loãng!</li>' +
            '</ul>' +
            '<div class="math-block">m<sub>Σ↓ ban đầu</sub> = <b>71.00 g</b> &nbsp;;&nbsp; m<sub>↓ còn lại (AgBr + AgI)</sub> = 0.10 × 188.0 + 0.10 × 235.0 = <b>42.30 g</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Kiểm tra phần tan <code>0.20 mol AgCl × 143.5 = 28.70 g</code>; cộng lại <code>28.70 + 42.30 = 71.00 g</code> (sự khác biệt độ tan trong <code>NH₃</code> loãng vs <code>NH₃</code> đặc là phép phân tích định tính kinh điển phân biệt <code>Cl⁻, Br⁻, I⁻</code>!).</p>'
        },
        3: {
          howToThinkHtml: 'Đừng bao giờ nhìn số nguyên tử <code>Cl⁺¹</code> lẻ loi trong <code>CaOCl₂</code> rồi chia đôi phân tử <code>Cl₂</code>! Hãy bám chặt định nghĩa công nghiệp: "Clo hoạt động là số gam <code>Cl₂ (M = 71.0)</code> thoát ra từ <code>100 g</code> bột khi gặp <code>HCl</code> dư", trong đó <code>1 mol CaOCl₂ (127.0 g)</code> luôn đẻ ra trọn <code>1 mol Cl₂ (71.0 g)</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phản ứng hợp quy Cl⁺¹ + Cl⁻¹:</b> Axit <code>HCl</code> lấy dư cung cấp đủ cả proton <code>H⁺</code> lẫn nguồn <code>Cl⁻</code> để chuyển hóa <code>100%</code> gốc <code>OCl⁻</code> trong <code>88.9 g CaOCl₂ (0.700 mol)</code> thành <code>0.700 mol Cl₂ = 49.7 g</code> trên mẫu <code>100.0 g</code>, đạt <code>49.7%</code>. <b>Kiểm tra biên:</b> Nhỏ hơn trần lý thuyết <code>55.91%</code> của <code>CaOCl₂</code> tinh khiết.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Trong phòng thí nghiệm kiểm nghiệm chất lượng nước sạch, để xác định chính xác hàm lượng clo hoạt động của mẫu bột clorua vôi ở Bài 3 (<code>49.7%</code>), kỹ thuật viên cân <code>1.270 g</code> mẫu bột đó hòa vào dung dịch <code>KI</code> dư đã axit hóa bằng <code>H₂SO₄</code> loãng, rồi chuẩn độ toàn bộ lượng <code>I₂</code> giải phóng ra bằng dung dịch chuẩn <code>Na₂S₂O₃ 0.200 M</code> (chỉ thị hồ tinh bột). Tính thể tích dung dịch <code>Na₂S₂O₃ 0.200 M</code> (theo <code>mL</code>) tiêu tốn tại điểm tương đương!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Số mol CaOCl₂ nguyên chất trong 1.270 g mẫu bột (88.9% CaOCl₂):</b> <code>n(CaOCl₂) = (1.270 × 0.889) ÷ 127.0 = 8.89 × 10⁻³ mol</code>.</li>' +
              '<li><b>Bảo toàn Electron qua trung gian chuẩn độ Iodometry:</b> Trong môi trường axit <code>H₂SO₄</code> có <code>KI</code> dư, gốc <code>OCl⁻ (Cl⁺¹ + 2e ⟶ Cl⁻¹)</code> oxi hóa <code>2I⁻ ⟶ I₂</code>, sau đó <code>I₂ + 2S₂O₃²⁻ ⟶ 2I⁻ + S₄O₆²⁻</code>; khép kín electron cho tỉ lệ vàng <code>n(Na₂S₂O₃) = 2 × n(CaOCl₂)</code>!</li>' +
            '</ul>' +
            '<div class="math-block">n(Na₂S₂O₃) = 2 × 8.89 × 10⁻³ = 1.778 × 10⁻² mol ⟹ V(Na₂S₂O₃) = ' + H.frac('1.778 × 10⁻² mol', '0.200 M') + ' = 0.0889 L = <b>88.9 mL</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Thử quy ngược từ buret: <code>0.0889 L × 0.200 M = 0.01778 mol e</code> tương đương <code>0.00889 mol Cl₂ = 0.63119 g Cl₂</code>; chia cho <code>1.270 g</code> mẫu nhân <code>100%</code> ra đúng <code>49.70%</code> clo hoạt động!</p>'
        },
        4: {
          howToThinkHtml: 'Khi viết biểu thức hằng số cân bằng của nước clo <code>Cl₂(aq) + H₂O ⇌ H⁺ + Cl⁻ + HClO</code>, hãy đếm đủ <b>3 ngón tay</b> cho 3 tiểu phân sản phẩm ở vế phải để viết chắc chắn lũy thừa bậc ba <code>x³</code> trên tử số, và kiểm tra ngay xem nồng độ <code>[Cl₂(aq)]</code> đề cho là lúc đầu hay lúc cân bằng!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng dị ly bậc ba:</b> Nước clo nguyên chất đảm bảo điều kiện bảo toàn tỉ lượng <code>[H⁺] = [Cl⁻] = [HClO] = x</code>; vì <code>[Cl₂(aq)]<sub>cb</sub> = 2.50 × 10⁻³ M</code> đã là nồng độ cân bằng nên <code>x³ = (4.0 × 10⁻⁴)(2.50 × 10⁻³) = 1.00 × 10⁻⁶ ⟹ x = 1.00 × 10⁻² M ⟹ pH = 2.00</code>. <b>Kiểm tra biên phân li phụ:</b> Tại <code>pH = 2.00 ≪ pK<sub>a</sub>(HClO) ≈ 7.5</code>, tỉ số <code>[ClO⁻]/[HClO] ≈ 3 × 10⁻⁶</code> hoàn toàn bỏ qua được.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Vì sao trong phòng thí nghiệm, để thu khí <code>Cl₂</code> tinh khiết hạn chế thất thoát do tan và thủy phân vào nước, người ta dẫn khí <code>Cl₂</code> đi qua bình đựng <b>dung dịch <code>NaCl</code> bão hòa</b> (có <code>[Cl⁻] ≈ 5.0 M</code>) thay vì nước cất? Giả sử vẫn giữ nồng độ phân tử <code>[Cl₂(aq)] = 2.50 × 10⁻³ M</code> lúc cân bằng trong dung dịch chứa sẵn <code>NaCl 1.00 M</code> ở <code>25 °C</code> (<code>K<sub>h</sub> = 4.0 × 10⁻⁴</code>, coi hệ số hoạt độ bằng <code>1</code>), hãy tính lại nồng độ <code>[HClO]</code> tạo thành và so sánh mức độ thủy phân bị đẩy lùi bao nhiêu lần so với Bài 4!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Hiệu ứng ion chung Cl⁻ đẩy dịch chuyển cân bằng Le Chatelier:</b> Khi có sẵn <code>[Cl⁻]₀ = 1.00 M</code>, gọi <code>y = [H⁺] = [HClO]</code> là lượng <code>Cl₂</code> bị thủy phân, lúc cân bằng <code>[Cl⁻] = 1.00 + y ≈ 1.00 M</code> (vì <code>y ≪ 1.00</code>).</li>' +
              '<li><b>Giải phương trình cân bằng khi bị khóa bởi 1.00 M Cl⁻:</b> Thay vào <code>K<sub>h</sub> = (y · 1.00 · y) ÷ (2.50 × 10⁻³) = 4.0 × 10⁻⁴</code>, phương trình bậc ba co về bậc hai <code>y² = 1.00 × 10⁻⁶</code>!</li>' +
            '</ul>' +
            '<div class="math-block">y = [HClO] = [H⁺] = (1.00 × 10⁻⁶)<sup>1/2</sup> = <b>1.00 × 10⁻³ M</b> &nbsp;(thủy phân giảm <b>10 lần</b> so với 1.00 × 10⁻² M ở Bài 4!)</div>' +
            '<p><b>Kiểm chứng hóa học:</b> Trong nước muối <code>NaCl</code> bão hòa (<code>[Cl⁻] ≈ 5.4 M</code>), lượng <code>Cl₂</code> bị mất do thủy phân còn bị ép giảm tới hơn <code>23 lần</code> đồng thời hiệu ứng muối kết (<i>salting-out</i>) hạ thấp luôn cả độ tan vật lí của <code>[Cl₂(aq)]</code>!</p>'
        }
      }
    },

    310: {
      theoryConditionsHtml: 'Hệ thức chuyển đổi <code>ΔH° = ΔU° + Δν<sub>khí</sub>RT</code> dựa trên hai phép gần đúng chuẩn của nhiệt động học: (1) bỏ qua thể tích mol của các pha rắn và lỏng ngưng tụ so với pha khí (sai số <code>&lt; 0.1%</code> ở áp suất chuẩn <code>1 bar</code>), và (2) coi các chất khí tuân theo phương trình trạng thái khí lý tưởng <code>PV = nRT</code>. Định luật Kirchhoff dạng tuyến tính <code>Δ<sub>r</sub>H°(T₂) = Δ<sub>r</sub>H°(T₁) + Δ<sub>r</sub>C<sub>p</sub>°(T₂ − T₁)</code> yêu cầu không có chất nào xảy ra <b>chuyển pha</b> (sôi/nóng chảy) nằm giữa khoảng <code>[T₁, T₂]</code>!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Các phòng thí nghiệm nhiệt hóa học chuẩn quốc gia (NIST) sử dụng <i>bom nhiệt lượng kế quay (rotating-bomb calorimeter)</i> bọc bạch kim cho các hợp chất chứa lưu huỳnh và halogen, cho phép xác định enthalpy tạo thành với độ bất định nhỏ tới <code>±0.2 kJ/mol</code> để hiệu chuẩn các phương pháp hóa học lượng tử <i>ab initio</i> CCSD(T)!',
      problems: {
        1: {
          howToThinkHtml: 'Trước mọi bài toán bom nhiệt lượng kế, hãy thực hiện checklist 3 bước theo đúng thứ tự sắt đá: (1) Gắn dấu âm <code>Δ<sub>c</sub>U° = −C<sub>cal</sub>·ΔT ÷ n</code>; (2) Khoanh tròn chữ <code>(k)</code> trên phương trình đốt cháy <code>1 mol</code> chất để tính <code>Δν<sub>khí</sub></code>; (3) Chia <code>8.314</code> cho <code>1000</code> trước khi nhân <code>T</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa chuyển đổi đẳng tích ⟶ đẳng áp:</b> Bom thép cứng giữ <code>ΔV = 0</code> ở <code>T = 298.15 K</code> nên <code>0.0100 mol C₆H₆(l)</code> làm <code>C<sub>cal</sub> = 10.90 kJ/K</code> tăng <code>3.00 K</code> cho đúng <code>Δ<sub>c</sub>U° = −3270.0 kJ/mol</code>; tại <code>298.15 K</code> nước ngưng tụ thành <code>H₂O(l)</code> nên <code>Δν<sub>khí</sub> = 6 − 7.5 = −1.5</code>, kéo <code>Δ<sub>c</sub>H° = −3270.0 − 3.718 = −3273.7 kJ/mol</code>. <b>Kiểm tra biên:</b> Số hạng <code>Δν<sub>khí</sub>RT</code> cỡ vài <code>kJ/mol</code> (khoảng <code>0.1%</code> tổng nhiệt cháy).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Sử dụng kết quả enthalpy đốt cháy chuẩn của benzen lỏng vừa xác định ở Bài 1 là <code>Δ<sub>c</sub>H°₂₉₈(C₆H₆, l) = −3273.7 kJ/mol</code>, kết hợp với dữ liệu nhiệt tạo thành chuẩn <code>Δ<sub>f</sub>H°₂₉₈(CO₂, k) = −393.5 kJ/mol</code> và <code>Δ<sub>f</sub>H°₂₉₈(H₂O, l) = −285.8 kJ/mol</code>, hãy tính enthalpy tạo thành chuẩn <code>Δ<sub>f</sub>H°₂₉₈(C₆H₆, l)</code> (theo <code>kJ/mol</code>)!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Thiết lập Định luật Hess cho phản ứng đốt cháy 1 mol C₆H₆(l) + 7.5 O₂(k) ⟶ 6 CO₂(k) + 3 H₂O(l):</b> Biết đơn chất bền <code>O₂(k)</code> có <code>Δ<sub>f</sub>H°₂₉₈ = 0</code>, ta có <code>Δ<sub>c</sub>H°₂₉₈ = [6 · Δ<sub>f</sub>H°(CO₂, k) + 3 · Δ<sub>f</sub>H°(H₂O, l)] − Δ<sub>f</sub>H°(C₆H₆, l)</code>.</li>' +
              '<li><b>Rút và tính Δ<sub>f</sub>H°₂₉₈(C₆H₆, l):</b> Tổng enthalpy tạo thành sản phẩm là <code>6 × (−393.5) + 3 × (−285.8) = −2361.0 − 857.4 = −3218.4 kJ/mol</code>.</li>' +
            '</ul>' +
            '<div class="math-block">Δ<sub>f</sub>H°₂₉₈(C₆H₆, l) = −3218.4 − (−3273.7) = <b>+55.3 kJ/mol</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Benzen lỏng là hợp chất <i>thu nhiệt tạo thành</i> từ than chì và hiđro (<code>Δ<sub>f</sub>H° &gt; 0</code>, sổ tay chuẩn NIST khoảng <code>+49.0 kJ/mol</code> tùy giá trị thực nghiệm <code>Δ<sub>c</sub>H°</code>) — phép trừ hai số lớn gần bằng nhau (<code>3273.7 − 3218.4</code>) giải thích vì sao sai số <code>3.7 kJ/mol</code> nếu quên hiệu chỉnh <code>Δν<sub>khí</sub>RT</code> sẽ làm sai lệch <code>Δ<sub>f</sub>H°(C₆H₆)</code> tới gần <code>7%</code>!</p>'
        },
        2: {
          howToThinkHtml: 'Để không bao giờ nhầm dấu Định luật Kirchhoff, hãy tự hỏi: "Vế nào có nhiều hạt khí hơn?" Trong <code>N₂ + 3H₂ ⇌ 2NH₃</code>, vế chất đầu có <code>4 mol</code> khí còn sản phẩm chỉ có <code>2 mol</code> khí, nên <code>ΔC<sub>p</sub> = C<sub>p</sub>(sp) − C<sub>p</sub>(đầu)</code> bắt buộc mang dấu <b>âm</b>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tích phân Kirchhoff không chuyển pha:</b> Trên miền <code>300–500 K</code> cả ba cấu tử <code>N₂, H₂, NH₃</code> đều giữ nguyên trạng thái khí không chuyển pha; <code>Δ<sub>r</sub>C<sub>p</sub>° = 2(37.0) − [29.1 + 3(28.8)] = −41.5 J/(mol·K) = −0.0415 kJ/(mol·K)</code>, nhân <code>ΔT = +200 K</code> dịch chuyển <code>Δ<sub>r</sub>H°</code> từ <code>−92.0</code> xuống <code>−100.3 kJ/mol</code>. <b>Kiểm tra biên:</b> Khi tăng <code>T</code>, đạo hàm <code>(∂ΔH°/∂T)<sub>P</sub> = ΔC<sub>p</sub>° &lt; 0</code> làm <code>ΔH°</code> ngày càng âm.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Cũng trên chính phản ứng <code>N₂(k) + 3H₂(k) ⇌ 2NH₃(k)</code> với <code>Δ<sub>r</sub>C<sub>p</sub>° = −41.5 J/(mol·K)</code> không đổi trong đoạn <code>300–500 K</code> ở Bài 2, biết entropy phản ứng chuẩn ở <code>300 K</code> là <code>Δ<sub>r</sub>S°₃₀₀ = −198.8 J/(mol·K)</code>. Hãy áp dụng Định luật Kirchhoff cho entropy <code>Δ<sub>r</sub>S°(T₂) = Δ<sub>r</sub>S°(T₁) + Δ<sub>r</sub>C<sub>p</sub>° · ln(T₂ ÷ T₁)</code> để tính <code>Δ<sub>r</sub>S°₅₀₀</code> và thế năng tự do Gibbs <code>Δ<sub>r</sub>G°₅₀₀ = Δ<sub>r</sub>H°₅₀₀ − 500 · Δ<sub>r</sub>S°₅₀₀</code> ở <code>500 K</code>!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Tính biến thiên entropy chuẩn ở 500 K theo tích phân ∫(ΔCp/T)dT:</b> Thay <code>Δ<sub>r</sub>C<sub>p</sub>° = −41.5 J/(mol·K)</code> và <code>ln(500 ÷ 300) = ln(5/3) ≈ 0.510826</code> vào công thức: <code>Δ<sub>r</sub>S°₅₀₀ = −198.8 + (−41.5) × 0.510826 ≈ −198.8 − 21.2 = −220.0 J/(mol·K) = −0.2200 kJ/(mol·K)</code>.</li>' +
              '<li><b>Tính Δ<sub>r</sub>G°₅₀₀ kết hợp kết quả Δ<sub>r</sub>H°₅₀₀ = −100.3 kJ/mol từ Bài 2:</b></li>' +
            '</ul>' +
            '<div class="math-block">Δ<sub>r</sub>S°₅₀₀ ≈ <b>−220.0 J/(mol·K)</b> &nbsp;;&nbsp; Δ<sub>r</sub>G°₅₀₀ = −100.3 − 500 × (−0.2200) = −100.3 + 110.0 = <b>+9.7 kJ/mol</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Ở <code>300 K</code> phản ứng tự diễn biến ở áp suất chuẩn (<code>Δ<sub>r</sub>G°₃₀₀ = −92.0 − 300×(−0.1988) = −32.4 kJ/mol &lt; 0</code>), nhưng lên tới <code>500 K</code> thì <code>Δ<sub>r</sub>G°₅₀₀ = +9.7 kJ/mol &gt; 0</code> (<code>K<sub>p</sub> &lt; 1</code>) — đó là lý do nhà máy Haber bắt buộc phải nén áp suất cao <code>200 bar</code> để ép phản ứng tiến về phía tạo <code>NH₃</code>!</p>'
        },
        3: {
          howToThinkHtml: 'Để vĩnh viễn không bao giờ đảo dấu công thức năng lượng liên kết, hãy đọc thành lời hành động vật lí thay vì học thuộc ký hiệu: "<b>Bẻ đứt</b> chất đầu phải <b>tốn công (+E<sub>đứt</sub>)</b>, <b>ghép nối</b> sản phẩm được <b>nhận nhiệt (−E<sub>ghép</sub>)</b>"!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa chu trình nguyên tử hóa pha khí:</b> Cả ba chất trong <code>N₂(k) + 3H₂(k) ⟶ 2NH₃(k)</code> đều ở pha khí lý tưởng không có nhiệt chuyển pha ẩn; cân bằng <code>Δ<sub>r</sub>H° = 2 × (−46.0) = −92.0 kJ/mol = E(N≡N) + 3(436.0) − 6(391.0)</code> khóa chính xác <code>E(N≡N) = 946.0 kJ/mol</code>. <b>Kiểm tra biên:</b> Liên kết ba <code>N≡N (946)</code> lớn hơn nhiều liên kết đôi <code>N=N (~418)</code> và liên kết đơn <code>N–N (~163 kJ/mol)</code>!',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Trái ngược hoàn toàn với cacbon (liên kết ba <code>C≡C ~839</code> nhỏ hơn <code>3</code> lần liên kết đơn <code>C–C 3×348 = 1044 kJ/mol</code> nên axetilen trùng hợp tỏa nhiệt thành benzen!), nitơ lại có liên kết ba <code>E(N≡N) = 946.0 kJ/mol</code> lớn gấp gần <b>6 lần</b> liên kết đơn <code>E(N–N) = 160.0 kJ/mol</code>! Hãy dùng thêm <code>E(H–H) = 436.0 kJ/mol</code> và <code>E(N–H) = 391.0 kJ/mol</code> ở Bài 3 để ước tính enthalpy tạo thành chuẩn của hơi <b>hiđrazin <code>N₂H₄(k)</code></b> (<code>H₂N–NH₂</code>) và giải thích vì sao hiđrazin là nhiên liệu tên lửa cực giàu năng lượng!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Viết phản ứng tạo thành 1 mol hơi hiđrazin H₂N–NH₂(k) từ đơn chất:</b> <code>N₂(k) + 2H₂(k) ⟶ N₂H₄(k)</code>. Vế trái bẻ đứt <code>1</code> liên kết <code>N≡N (946.0)</code> và <code>2</code> liên kết <code>H–H (2 × 436.0 = 872.0)</code>; vế phải hình thành <code>1</code> liên kết đơn <code>N–N (160.0)</code> cùng <code>4</code> liên kết <code>N–H (4 × 391.0 = 1564.0)</code>.</li>' +
              '<li><b>Tính Δ<sub>f</sub>H°(N₂H₄, k) từ hiệu năng lượng liên kết:</b></li>' +
            '</ul>' +
            '<div class="math-block">Δ<sub>f</sub>H°(N₂H₄, k) ≈ (946.0 + 2 × 436.0) − (160.0 + 4 × 391.0) = 1818.0 − 1724.0 = <b>+94.0 kJ/mol</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Giá trị thực nghiệm chuẩn của <code>N₂H₄(k)</code> là <code>+95.4 kJ/mol</code> (khớp tuyệt vời!). Vì <code>N₂H₄</code> giữ liên kết đơn <code>N–N</code> yếu kém bền (do hai cặp electron tự do trên hai nguyên tử <code>N</code> đẩy nhau mạnh) và khi cháy sập về hố thế cực sâu <code>N≡N (946 kJ/mol)</code>, nó giải phóng xung lực đẩy khổng lồ cho tàu đổ bộ mặt trăng!</p>'
        },
        4: {
          howToThinkHtml: 'Khi tính năng lượng bền hóa cộng hưởng từ nhiệt hiđro hóa hoặc nhiệt đốt cháy, hãy vẽ ngay <b>một vạch đích nằm ngang ở dưới đáy</b> (ở đây là <code>C₆H₁₂</code>): chất nào càng bền thì vạch xuất phát của nó càng nằm thấp gần đáy hơn và tỏa ít nhiệt hơn!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa chu trình tham chiếu đẳng cấu:</b> Xiclohexen và benzen có cùng khung vòng 6 cacbon phẳng/gần phẳng không bị sức căng vòng nhỏ làm nhiễu và cùng hiđro hóa về một trạng thái cuối duy nhất <code>C₆H₁₂</code>; độ chênh giữa ba nối đôi cô lập <code>3 × (−120.0) = −360.0 kJ/mol</code> và thực nghiệm <code>−208.0 kJ/mol</code> đo trực tiếp năng lượng bền hóa thơm <code>E<sub>res</sub> = 152.0 kJ/mol</code>. <b>Kiểm tra biên:</b> Bước hiđro hóa đầu tiên <code>C₆H₆ + H₂ ⟶ C₆H₈ (xiclohexa-1,3-đien)</code> thực tế là bước <b>thu nhiệt (+24 kJ/mol)</b> vì phải đập vỡ vòng thơm!',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Khác với vòng 6 cạnh benzen (<code>6</code> electron π, thơm theo Hückel <code>4n + 2</code>), phân tử <b>xiclooctatetraen <code>C₈H₈</code></b> có <code>4</code> nối đôi luân phiên trong vòng 8 cạnh (<code>8</code> electron π = <code>4n</code>!). Biết hiđro hóa <code>1 mol</code> xicloocten (<code>C₈H₁₄ + H₂ ⟶ C₈H₁₆</code>, <code>1</code> nối đôi cô lập) tỏa nhiệt <code>ΔH₁ = −96.0 kJ/mol</code>, và hiđro hóa hoàn toàn <code>1 mol C₈H₈</code> (<code>C₈H₈ + 4H₂ ⟶ C₈H₁₆</code>) thực tế tỏa ra tới <code>ΔH<sub>thực</sub> = −410.0 kJ/mol</code>! Hãy tính độ chênh năng lượng so với 4 nối đôi cô lập và giải thích vì sao <code>C₈H₈</code> không phẳng mà gấp khúc thành hình "bồn tắm" (<i>tub conformation</i>)!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>So sánh nhiệt hiđro hóa thực tế với mô hình 4 nối đôi cô lập trên vòng 8 cạnh:</b> Mô hình 4 nối đôi cô lập dự đoán tỏa nhiệt <code>ΔH<sub>giả định</sub> = 4 × (−96.0) = −384.0 kJ/mol</code>, nhưng thực tế <code>C₈H₈</code> lại tỏa ra tới <code>−410.0 kJ/mol</code> (nhiều hơn <code>26.0 kJ/mol</code> thay vì ít hơn như benzen!).</li>' +
              '<li><b>Giải mã cấu trúc không thơm hình bồn tắm (Non-aromatic Tub):</b> Nếu <code>C₈H₈</code> nằm phẳng, hệ <code>8e π (4n)</code> sẽ rơi vào trạng thái <b>phản thơm (antiaromatic)</b> cực kỳ kém bền; để tự cứu mình, phân tử uốn gập thành hình bồn tắm không phẳng làm các obitan <code>2p</code> vuông góc nhau không xen phủ liên hợp, kèm một chút sức căng góc vòng (<code>+26.0 kJ/mol</code>)!</li>' +
            '</ul>' +
            '<div class="math-block">ΔH<sub>giả định</sub> − ΔH<sub>thực</sub> = −384.0 − (−410.0) = <b>+26.0 kJ/mol (kém bền hơn 4 nối đôi cô lập, hoàn toàn KHÔNG thơm!)</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Chính vì không có hố thế bền hóa cộng hưởng thơm <code>152 kJ/mol</code> như benzen, xiclooctatetraen <code>C₈H₈</code> làm mất màu dung dịch nước brom và <code>KMnO₄</code> ngay tức khắc giống hệt một polien thông thường!</p>'
        }
      }
    }
  });
})();
