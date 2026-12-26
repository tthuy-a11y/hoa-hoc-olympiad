/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO v5.0 — MỞ RỘNG CẤP ĐỘ 1 (LỚP 6–7: THIẾU NIÊN ĐẦU CẤP THCS)
   4 Chuyên Đề Mới (109, 110, 111, 112) × 4 Bài Phân Bậc = 16 Bài Toán Thực Nghiệm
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

  window.COMPILED_LEVEL_1 = (window.COMPILED_LEVEL_1 || []).concat([
    /* ======================================================================
       CHUYÊN ĐỀ 109: QUY TẮC HÓA TRỊ, CÔNG THỨC KHOÁNG VẬT & ĐỘ DINH DƯỠNG PHÂN BÓN NPK
       ====================================================================== */
    {
      id: 109,
      grade: 1,
      domain: 'atom',
      curriculumRank: 2,
      traditions: ['vn', 'asia', 'us'],
      topic: 'Chuyên đề 09: Quy Tắc Hóa Trị, Công Thức Khoáng Vật & Độ Dinh Dưỡng Phân Bón NPK',
      shortTitle: 'Quy Tắc Hóa Trị, Công Thức Khoáng Vật & Độ Dinh Dưỡng Phân Bón NPK',
      title: 'Giải Mã Kim Loại Trong Quặng Oxit Từ Quy Tắc Hóa Trị & Phần Trăm Oxi',
      exam: 'KHTN Lớp 7 Trọng Tâm, ANCQ Junior & USNCO Local Prep',
      stars: 2,
      vizId: 'chem_109_valence',
      vizTitle: 'Cân Hóa Trị Khoáng Vật & Thước Đo Độ Dinh Dưỡng Phân Bón NPK',
      vizGuideHtml: 'Kéo thanh trượt nguyên tử khối hoặc tỉ lệ phối trộn để quan sát cân bằng hóa trị trong phân tử oxit và hàm lượng dinh dưỡng %N – %P₂O₅ – %K₂O.',
      answerUnit: 'g/mol',
      answerTolerance: { value: 56, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập nguyên tử khối của kim loại M (g/mol)...',
      acceptedAnswers: ['56', '56.0', '56,0'],
      statementHtml:
        '<p>Trong địa chất khoáng vật, oxit cao nhất của một kim loại <code>M</code> mang hóa trị <code>III</code> trong hợp chất này có công thức phân tử <code>M₂O₃</code> (thành phần chính tạo nên sắc nâu đỏ đặc trưng của quặng hematit đỏ). Kết quả phân tích thành phần nguyên tố của mẫu <code>M₂O₃</code> tinh khiết xác nhận nguyên tố oxi chiếm đúng <code>30.0%</code> về khối lượng (cho nguyên tử khối của oxi là <code>O = 16.0 g/mol</code>).</p>' +
        '<p>Tính nguyên tử khối của kim loại <code>M</code> (theo đơn vị <code>g/mol</code>).</p>',
      hints: [
        'Theo quy tắc hóa trị <code>III × 2 = II × 3</code>, một phân tử <code>M₂O₃</code> chứa <code>2</code> nguyên tử kim loại <code>M</code> và <code>3</code> nguyên tử oxi (khối lượng phần oxi trong <code>1 mol</code> oxit là <code>3 × 16.0 = 48.0 g</code>).',
        'Nếu nguyên tố oxi chiếm đúng <code>30.0%</code> khối lượng của <code>M₂O₃</code> thì phần trăm khối lượng của kim loại <code>M</code> chiếm bao nhiêu phần trăm còn lại?',
        'Lập tỉ số khối lượng <code>2M ÷ 48.0 = 70.0% ÷ 30.0%</code> (hoặc tính thẳng khối lượng mol cả phân tử <code>M₂O₃ = 48.0 ÷ 0.300</code>) để giải nhanh nguyên tử khối <code>M</code>.'
      ],
      thinkingHtml:
        '<p><b>Giải nghĩa bản chất từ gốc:</b> Quy tắc hóa trị không phải là một mẹo chéo chỉ số hình thức, mà là sự bảo toàn số liên kết hóa học (hay tổng điện tích ion): mỗi nguyên tử kim loại <code>M</code> hóa trị <code>III</code> đưa ra <code>3</code> "cánh tay liên kết", còn mỗi nguyên tử oxi hóa trị <code>II</code> nhận <code>2</code> cánh tay, nên bội chung nhỏ nhất <code>6</code> bắt buộc ghép đúng <code>2</code> nguyên tử <code>M</code> với <code>3</code> nguyên tử <code>O</code> tạo ra đơn vị công thức <code>M₂O₃</code>. Khi đề cho oxi chiếm <code>30.0%</code> khối lượng, sai lầm ngây thơ nhất là chia thẳng theo tỉ lệ số nguyên tử <code>2 : 3</code>; thực tế phần trăm khối lượng phụ thuộc đồng thời vào <b>chỉ số nguyên tử</b> nhân với <b>nguyên tử khối riêng</b> của từng nguyên tố.</p>' +
        '<ol>' +
          '<li><b>Mở khóa 1 (Khóa khối lượng tuyệt đối của phần oxi trong 1 mol M₂O₃):</b> Xét chuẩn <code>1.00 mol</code> phân tử <code>M₂O₃</code>, trong đó luôn có đúng <code>3.00 mol</code> nguyên tử <code>O</code> ứng với khối lượng cố định <code>m(O) = 3 × 16.0 = 48.0 g</code>, đi kèm <code>2.00 mol</code> nguyên tử <code>M</code> nặng <code>2M</code> (<code>g</code>).</li>' +
          '<li><b>Mở khóa 2 (Tách phần trăm bù của kim loại hoặc khôi phục phân tử khối tổng):</b> Vì <code>M₂O₃</code> chỉ gồm hai nguyên tố nên <code>%m(M) = 100.0% − 30.0% = 70.0%</code>; đồng thời <code>48.0 g</code> oxi chính là <code>30.0%</code> tổng khối lượng của <code>1 mol M₂O₃</code>.</li>' +
          '<li><b>Mở khóa 3 (Định danh nguyên tố thực tế chống sai số hệ số):</b> Sau khi tìm ra <code>M</code>, đối chiếu với Bảng tuần hoàn và màu đỏ đặc trưng của quặng hematit để kiểm chứng kim loại vừa giải mã có thực sự tồn tại bền với oxit <code>M₂O₃</code> hay không.</li>' +
        '</ol>',
      solutions: [
        {
          tab: 'Cách 1: Khôi phục phân tử khối ★',
          title: 'Tính khối lượng mol phân tử M₂O₃ từ phần trăm khối lượng oxi rồi trừ ngược tìm M',
          bodyHtml:
            '<p><b>Bước 1 (Tóm tắt dữ kiện quy tắc hóa trị, Xác định cấu tạo 1 mol oxit &amp; Đặt ẩn):</b></p>' +
            '<ul>' +
              '<li>Trong oxit <code>M₂O₃</code>: kim loại <code>M</code> có hóa trị <code>III</code>, oxi có hóa trị <code>II</code> (thỏa mãn quy tắc hóa trị <code>III × 2 = II × 3 = 6</code>).</li>' +
              '<li>Gọi <code>M</code> (đơn vị: <code>g/mol</code>, điều kiện vật lí: <code>M &gt; 0</code>) là nguyên tử khối (khối lượng mol nguyên tử) của kim loại cần tìm.</li>' +
              '<li>Xét chuẩn <code>1.00 mol</code> phân tử <code>M₂O₃</code>: chứa <code>2.00 mol</code> nguyên tử <code>M</code> (khối lượng <code>2M</code> gam) và <code>3.00 mol</code> nguyên tử <code>O</code> có khối lượng <code>m(O) = 3 × 16.0 = 48.0 g</code>.</li>' +
              '<li>Khối lượng mol phân tử của oxit là <code>M(M₂O₃) = 2M + 48.0</code> (<code>g/mol</code>), trong đó phần trăm khối lượng oxi chiếm <code>%m(O) = 30.0% = 0.300</code>.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Quy bài toán về một ẩn duy nhất <code>M</code> (<code>g/mol</code>) với lượng oxi chuẩn trong <code>1 mol M₂O₃</code> bằng <code>48.0 g</code>.</p>' +

            '<p><b>Bước 2 (Thiết lập phương trình phần trăm khối lượng nguyên tố O trong hợp chất):</b> Theo định nghĩa phần trăm khối lượng nguyên tố trong hợp chất tinh khiết, tỉ số giữa khối lượng phần oxi trong <code>1 mol</code> hợp chất và khối lượng mol toàn phân tử <code>M₂O₃</code> bằng đúng <code>30.0%</code>:</p>' +
            '<div class="math-block">%m(O) = ' + H.frac('3 × M(O)', 'M(M₂O₃)') + ' × 100% = ' + H.frac('48.0', '2M + 48.0') + ' × 100% = 30.0%</div>' +
            '<p>Từ biểu thức này, ta có thể rút trực tiếp khối lượng mol của cả phân tử <code>M₂O₃</code> mà không cần nhân chéo phức tạp:</p>' +
            '<div class="math-block">M(M₂O₃) = 2M + 48.0 = ' + H.frac('48.0', '30.0%') + ' = ' + H.frac('48.0', '0.300') + '</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Thiết lập được phương trình khôi phục khối lượng mol toàn phân tử <code>2M + 48.0 = 48.0 ÷ 0.300</code>.</p>' +

            '<p><b>Bước 3 (Biến đổi đại số tuần tự từng nấc &amp; Giải tìm nguyên tử khối M):</b> Thực hiện phép chia tìm khối lượng mol của oxit <code>M₂O₃</code> trước, sau đó trừ phần khối lượng oxi và chia đôi cho <code>2</code> nguyên tử kim loại:</p>' +
            '<div class="math-block">2M + 48.0 = 160.0 g/mol ⟹ 2M = 160.0 − 48.0 = 112.0 g/mol ⟹ M = ' + H.frac('112.0', '2') + ' = 56.0 g/mol</div>' +
            '<p>Tra cứu Bảng tuần hoàn các nguyên tố hóa học, nguyên tử khối <code>56.0 g/mol</code> ứng chính xác với kim loại <b>Sắt (<code>Fe</code>)</b>, và công thức oxit là <code>Fe₂O₃</code> (sắt(III) oxit — khoáng vật chính của quặng hematit đỏ tự nhiên).</p>' +
            '<p>✅ <b>Chốt Bước 3:</b> Giải được nguyên tử khối của kim loại <code>M</code> là <code>56 g/mol</code> (<code>Fe</code>, oxit <code>Fe₂O₃</code> có <code>M = 160.0 g/mol</code>).</p>' +

            '<p><b>Bước 4 (Thử lại vào dữ kiện gốc &amp; Kiểm tra ý nghĩa khoáng vật học):</b></p>' +
            '<ul>' +
              '<li><b>Thử lại phần trăm khối lượng:</b> Trong <code>Fe₂O₃</code>, khối lượng mol là <code>2 × 56.0 + 3 × 16.0 = 112.0 + 48.0 = 160.0 g/mol</code>; suy ra <code>%m(O) = (48.0 ÷ 160.0) × 100% = 30.0%</code> (khớp tuyệt đối 100% với đề bài).</li>' +
              '<li><b>Kiểm tra hóa trị &amp; thực tế:</b> Sắt có hóa trị cao nhất phổ biến trong quặng oxit tự nhiên là <code>III</code>, tạo bột màu nâu đỏ <code>Fe₂O₃</code> đặc trưng của quặng hematit.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Nghiệm <code>M = 56 g/mol</code> vượt qua mọi phép kiểm định đại số và thực nghiệm khoáng vật.</p>'
        },
        {
          tab: 'Cách 2: Tỉ số hai nguyên tố',
          title: 'Lập tỉ số trực tiếp m(M) ÷ m(O) = %m(M) ÷ %m(O) để khử hoàn toàn ẩn ở mẫu số',
          bodyHtml:
            '<p><b>Bước 1 (Tìm phần trăm khối lượng phần bù của kim loại M trong oxit nhị nguyên tố):</b></p>' +
            '<ul>' +
              '<li>Vì hợp chất <code>M₂O₃</code> tinh khiết chỉ được cấu tạo bởi đúng hai nguyên tố là kim loại <code>M</code> và oxi <code>O</code>, tổng phần trăm khối lượng của hai nguyên tố bắt buộc bằng <code>100.0%</code>.</li>' +
              '<li>Biết <code>%m(O) = 30.0%</code>, ta suy ra ngay phần trăm khối lượng của kim loại <code>M</code> là: <code>%m(M) = 100.0% − 30.0% = 70.0%</code>.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Xác lập cặp tỉ lệ phần trăm khối lượng hai nguyên tố <code>%m(M) : %m(O) = 70.0% : 30.0% = 7 : 3</code>.</p>' +

            '<p><b>Bước 2 (Thiết lập đẳng thức tỉ số khối lượng không chứa ẩn ở mẫu số):</b> Trong bất kỳ lượng mẫu <code>M₂O₃</code> nào, tỉ số giữa tổng khối lượng nguyên tố <code>M</code> (<code>2M</code>) và tổng khối lượng nguyên tố <code>O</code> (<code>3 × 16.0 = 48.0</code>) luôn bằng đúng tỉ số phần trăm khối lượng tương ứng của chúng:</p>' +
            '<div class="math-block">' + H.frac('m(M)', 'm(O)') + ' = ' + H.frac('2 × M', '3 × 16.0') + ' = ' + H.frac('%m(M)', '%m(O)') + ' = ' + H.frac('70.0%', '30.0%') + ' = ' + H.frac('7', '3') + '</div>' +
            '<p>So với Cách 1, phương trình này là phương trình bậc nhất thuần túy vì ẩn <code>M</code> chỉ nằm gọn trên tử số của vế trái!</p>' +
            '<p>✅ <b>Chốt Bước 2:</b> Thu được tỉ lệ thức tuyến tính siêu gọn <code>2M ÷ 48.0 = 7 ÷ 3</code>.</p>' +

            '<p><b>Bước 3 (Rút gọn thừa số chung và tính nhẩm chính xác M):</b> Nhân cả hai vế của tỉ lệ thức với <code>48.0</code> rồi rút gọn <code>48.0 ÷ 3 = 16.0</code> trước khi nhân:</p>' +
            '<div class="math-block">2M = ' + H.frac('7', '3') + ' × 48.0 = 7 × 16.0 = 112.0 ⟹ M = ' + H.frac('112.0', '2') + ' = 56.0 g/mol</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Chỉ cần hai phép tính nhẩm nguyên thu ngay được <code>M = 56.0 g/mol</code> (Sắt, <code>Fe</code>).</p>' +

            '<p><b>Bước 4 (Đối chiếu ưu thế giải nhanh &amp; Thử lại tỉ số khối lượng):</b></p>' +
            '<ul>' +
              '<li><b>Kiểm chứng trực tiếp:</b> Với <code>M = 56.0</code>, tỉ số <code>m(Fe) : m(O) = (2 × 56.0) : (3 × 16.0) = 112.0 : 48.0 = 7 : 3 = 70.0% : 30.0%</code> (đúng tuyệt đối).</li>' +
              '<li><b>Khi nào nên ưu tiên Cách 2:</b> Trong mọi bài toán xác định công thức hợp chất 2 nguyên tố (oxit, muối clorua, sunfua, hiđrua), lập tỉ số <code>m(A) ÷ m(B) = %A ÷ %B</code> giúp tránh hoàn toàn lỗi quy đồng mẫu số chứa ẩn <code>(aM + b)</code>.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Khẳng định đáp số <code>56 g/mol</code> bằng phương pháp tỉ số trực tiếp nhanh và an toàn nhất cho thi tốc độ.</p>'
        },
        {
          tab: 'Cách 3: Phương pháp Đương lượng',
          title: 'Giải bằng Định luật Đương lượng Hóa học (Khối lượng tương ứng với 1 đơn vị hóa trị)',
          bodyHtml:
            '<p><b>Bước 1 (Định nghĩa khối lượng đương lượng E theo quy tắc hóa trị):</b></p>' +
            '<ul>' +
              '<li>Trong Hóa học Olympiad quốc tế (USNCO / IJSO), <b>khối lượng đương lượng</b> <code>E</code> của một nguyên tố là khối lượng (tính bằng <code>g</code>) tương ứng với đúng <code>1</code> đơn vị hóa trị: <code>E = M ÷ n</code> (với <code>n</code> là hóa trị của nguyên tố trong hợp chất).</li>' +
              '<li>Với oxi (<code>M(O) = 16.0 g/mol</code>, hóa trị <code>n(O) = 2</code> không đổi trong các oxit thường): khối lượng đương lượng chuẩn luôn bằng <code>E(O) = 16.0 ÷ 2 = 8.00 g/đương lượng</code>.</li>' +
              '<li>Với kim loại <code>M</code> mang hóa trị <code>n = 3</code> trong <code>M₂O₃</code>: khối lượng đương lượng là <code>E(M) = M ÷ 3</code>, suy ra <code>M = 3 × E(M)</code>.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Thiết lập quan hệ đương lượng <code>E(O) = 8.00</code> và <code>M = n × E(M) = 3 × E(M)</code>.</p>' +

            '<p><b>Bước 2 (Áp dụng Định luật Đương lượng Richter – Dalton cho hợp chất hai nguyên tố):</b> Vì tổng số đơn vị hóa trị của kim loại luôn cân bằng tuyệt đối với tổng số đơn vị hóa trị của oxi trong bất kỳ oxit <code>M₂Oₙ</code> nào (ở đây đều bằng <code>6</code> đơn vị hóa trị trên mỗi phân tử), khối lượng của các nguyên tố kết hợp với nhau tỉ lệ thuận trực tiếp với khối lượng đương lượng của chúng:</p>' +
            '<div class="math-block">' + H.frac('E(M)', 'E(O)') + ' = ' + H.frac('%m(M)', '%m(O)') + ' = ' + H.frac('100.0% − 30.0%', '30.0%') + ' = ' + H.frac('70.0', '30.0') + ' = ' + H.frac('7', '3') + '</div>' +
            '<p>Đặc tính kỳ diệu của công thức này là nó <b>không cần nhìn vào chỉ số chân <code>2</code> và <code>3</code></b> của công thức phân tử ở bước lập phương trình!</p>' +
            '<p>✅ <b>Chốt Bước 2:</b> Tìm được tỉ số đương lượng tổng quát <code>E(M) ÷ 8.00 = 7 ÷ 3</code>.</p>' +

            '<p><b>Bước 3 (Tính khối lượng đương lượng E(M) rồi nhân hóa trị n = 3):</b> Từ phương trình Bước 2, tính giá trị <code>E(M)</code> rồi nhân với hóa trị <code>III</code> (<code>n = 3</code>) để khôi phục nguyên tử khối <code>M</code>:</p>' +
            '<div class="math-block">E(M) = ' + H.frac('7', '3') + ' × 8.00 = ' + H.frac('56.0', '3') + ' g/đl ⟹ M = n × E(M) = 3 × ' + H.frac('56.0', '3') + ' = 56.0 g/mol</div>' +
            '<p>(Lưu ý: Ngay cả khi đề bài nâng cao <i>giấu luôn hóa trị</i> của kim loại <code>M</code>, chỉ cần lập bảng chạy <code>n ∈ {1, 2, 3}</code> cho <code>M = (56 ÷ 3) × n</code> ta vẫn biện luận ra nghiệm hợp lí duy nhất <code>n = 3 ⟹ M = 56.0</code> là Sắt!).</p>' +
            '<p>✅ <b>Chốt Bước 3:</b> Triệt tiêu mẫu số <code>3</code> hoàn hảo, thu được nguyên tử khối <code>M = 56.0 g/mol</code>.</p>' +

            '<p><b>Bước 4 (Tổng kết giá trị phương pháp luận cho bài toán chưa biết hóa trị):</b></p>' +
            '<ul>' +
              '<li><b>Đối chiếu ba cách:</b> Cả 3 phương pháp đều hội tụ chính xác về <code>M = 56 g/mol</code> (<code>Fe</code>).</li>' +
              '<li><b>Sức mạnh mở rộng:</b> Cách 3 biến mọi bài toán "oxit kim loại chưa biết hóa trị <code>n</code>" thành công thức một dòng <code>M = 8n × (%M ÷ %O)</code>, là công cụ chuẩn mực để quét bảng biện luận hóa trị trong các kỳ thi HSG THCS.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Hoàn tất giải mã kim loại <code>Fe (56 g/mol)</code> và làm chủ công thức đương lượng tổng quát.</p>'
        }
      ],
      finalAnswerHtml: 'Nguyên tử khối của kim loại <code>M</code> bằng <code>56 g/mol</code> (kim loại Sắt <code>Fe</code>, oxit quặng hematit đỏ <code>Fe₂O₃</code>).',
      answerCalcHtml: '<code>%m(M) = 100.0% − 30.0% = 70.0% ⟹ 2M ÷ (3 × 16.0) = 70.0 ÷ 30.0 = 7 ÷ 3 ⟹ 2M = 112.0 ⟹ M = 56.0 g/mol</code>.',
      answerVerifyHtml: 'Thay <code>M = 56.0 g/mol</code> vào <code>M₂O₃</code>: <code>M(Fe₂O₃) = 2 × 56.0 + 3 × 16.0 = 160.0 g/mol</code>; kiểm tra <code>%m(O) = (48.0 ÷ 160.0) × 100% = 30.0%</code> (khớp tuyệt đối 100%).',
      trapHtml:
        '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy quy tắc hóa trị thường gặp</div>' +
        '<ul>' +
          '<li><b>Bẫy 1 (Quên hệ số 2 của kim loại M trong công thức M₂O₃):</b> Rất nhiều học sinh tính đúng khối lượng phần kim loại trong <code>1 mol</code> oxit là <code>160.0 − 48.0 = 112.0 g</code> nhưng quên chia đôi cho <code>2</code> nguyên tử <code>M</code> (dẫn tới đáp số sai <code>112 g/mol</code> — nhầm sang Cadimi <code>Cd</code> vốn chỉ có hóa trị II!).</li>' +
          '<li><b>Bẫy 2 (Viết sai công thức hóa trị III thành MO₃ hoặc M₃O₂):</b> Không áp dụng đúng quy tắc chéo hóa trị <code>M(III)</code> và <code>O(II)</code> nên đặt nhầm chỉ số thành <code>M₃O₂</code> (dẫn tới <code>3M ÷ 32 = 7 ÷ 3 ⟹ M ≈ 24.89</code> vô nghĩa) hoặc <code>MO₃</code> (dẫn tới <code>M = 112</code>).</li>' +
          '<li><b>Bẫy 3 (Đánh đồng phần trăm khối lượng với phần trăm số nguyên tử):</b> Tưởng <code>3</code> nguyên tử <code>O</code> trên tổng <code>5</code> nguyên tử luôn chiếm <code>60%</code> hoặc lấy <code>M ÷ 16 = 70 ÷ 30</code> mà bỏ quên hệ số chỉ số nguyên tử (dẫn tới đáp số sai <code>37.3 g/mol</code>).</li>' +
        '</ul>',
      mindsetHtml: '<p><b>Tư duy cốt lõi:</b> Với mọi oxit <code>M₂Oₙ</code> của nguyên tố hóa trị <code>n</code> biết phần trăm khối lượng oxi <code>%O</code>, nguyên tử khối luôn tuân theo quy luật đương lượng một dòng: <code>M = 8n × (100 − %O) ÷ %O</code>.</p>',

      exam2: {
        title: 'Đánh Giá Độ Dinh Dưỡng Thực Tế (%N) Của Phân Đạm Urê Thương Phẩm',
        exam: 'Đề Thi HSG KHTN 7 & Thực Tiễn Hóa Học Nông Nghiệp',
        twistSummary: 'Kết hợp công thức phần trăm nguyên tố nitơ trong hợp chất có ngoặc đơn (NH₂)₂CO với độ tinh khiết 90.0% của phân bón thương phẩm.',
        answerUnit: '%',
        answerTolerance: { value: 42, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập độ dinh dưỡng %N của bao phân đạm...',
        acceptedAnswers: ['42', '42.0', '42,0'],
        statementHtml:
          '<p>Trong kỹ thuật nông hóa, độ dinh dưỡng của các loại phân đạm được đánh giá bằng phần trăm khối lượng nguyên tố nitơ (<code>%N</code>) thực có trong mẫu phân bón. Một bao phân đạm urê thương phẩm ghi hàm lượng chứa <code>90.0%</code> khối lượng urê <code>(NH₂)₂CO</code> nguyên chất (cho <code>C = 12, H = 1, O = 16, N = 14</code> nên khối lượng mol <code>M = 60.0 g/mol</code>), phần còn lại <code>10.0%</code> là chất phụ gia chống kết ẩm hoàn toàn không chứa nitơ.</p>' +
          '<p>Tính độ dinh dưỡng (<code>%N</code>, theo đơn vị <code>%</code>) của mẫu phân đạm urê thương phẩm trên.</p>',
        hints: [
          'Xét một mẫu chuẩn gồm đúng <code>100.0 g</code> phân đạm urê thương phẩm: trong đó có bao nhiêu gam <code>(NH₂)₂CO</code> nguyên chất?',
          'Chú ý dấu ngoặc đơn kèm chỉ số <code>2</code> trong công thức <code>(NH₂)₂CO</code>: một phân tử urê chứa mấy nguyên tử <code>N</code> và mấy nguyên tử <code>H</code>?',
          'Từ số mol <code>(NH₂)₂CO</code> trong <code>100.0 g</code> phân, nhân đôi để tìm số mol nguyên tử <code>N</code> rồi nhân với <code>14.0 g/mol</code> để ra trực tiếp độ dinh dưỡng <code>%N</code>.'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Cây trồng hấp thụ đạm qua rễ để tổng hợp axit amin và diệp lục dựa trên <b>tổng số nguyên tử Nitơ (<code>N</code>)</b> được cung cấp, bất kể nitơ nằm trong phân urê <code>(NH₂)₂CO</code>, amoni sunfat <code>(NH₄)₂SO₄</code> hay amoni nitrat <code>NH₄NO₃</code>. Vì thế chuẩn quốc tế quy ước độ dinh dưỡng phân đạm chính là <code>%m(N)</code> trong mẫu phân thực tế đem bón. Điểm mấu chốt của bài toán thương phẩm là tách bạch hai lớp: <code>10.0%</code> chất phụ gia chống ẩm giúp hạt phân tơi xốp không đóng tảng nhưng không đóng góp một gam nitơ nào, nên hàm lượng <code>%N</code> thực tế sẽ thấp hơn mức lý thuyết <code>46.67%</code> của urê tinh khiết theo đúng hệ số độ tinh khiết <code>0.900</code>.</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Đếm chuẩn nguyên tử dưới dấu ngoặc nhóm chức amin):</b> Phân tử <code>(NH₂)₂CO</code> gồm <code>2</code> nhóm <code>−NH₂</code> gắn vào nhóm cacbonyl <code>&gt;C=O</code>, chứa tổng cộng <code>2</code> nguyên tử <code>N</code> (<code>28.0 g/mol</code>), <code>4</code> nguyên tử <code>H</code>, <code>1</code> nguyên tử <code>C</code> và <code>1</code> nguyên tử <code>O</code> (<code>M = 28 + 4 + 12 + 16 = 60.0 g/mol</code>).</li>' +
            '<li><b>Mở khóa 2 (Chọn mẫu chuẩn 100.0 g phân thương phẩm):</b> Xét <code>100.0 g</code> phân trong bao giúp biến khối lượng nguyên tố <code>N</code> tính được (theo đơn vị <code>g</code>) thành đúng con số phần trăm độ dinh dưỡng <code>%N</code> mà không sợ nhầm mẫu số.</li>' +
            '<li><b>Mở khóa 3 (Bảo toàn nguyên tố Nitơ từ phân tử sang nguyên tử):</b> Vì phụ gia không chứa nitơ nên toàn bộ nguyên tử <code>N</code> đều nằm trong <code>90.0 g (NH₂)₂CO</code> với tỉ lệ bảo toàn <code>n(N) = 2 × n((NH₂)₂CO)</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Chọn mẫu chuẩn 100.0 g phân thương phẩm &amp; Tách khối lượng urê nguyên chất):</b></p>' +
          '<ul>' +
            '<li>Xét một mẫu chuẩn có khối lượng đúng bằng <code>m<sub>phân</sub> = 100.0 g</code> lấy ra từ bao phân đạm urê thương phẩm.</li>' +
            '<li>Vì urê nguyên chất <code>(NH₂)₂CO</code> chiếm <code>90.0%</code> khối lượng bao phân (còn <code>10.0%</code> phụ gia chống ẩm không chứa nitơ), khối lượng <code>(NH₂)₂CO</code> tinh khiết có trong mẫu là:</li>' +
          '</ul>' +
          '<div class="math-block">m((NH₂)₂CO) = 100.0 g × ' + H.frac('90.0', '100') + ' = 90.0 g</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Trong <code>100.0 g</code> phân thương phẩm có đúng <code>90.0 g (NH₂)₂CO</code> nguyên chất và <code>10.0 g</code> phụ gia không chứa <code>N</code>.</p>' +

          '<p><b>Bước 2 (Kiểm tra khối lượng mol urê &amp; Tính số mol phân tử (NH₂)₂CO):</b> Khai triển chính xác chỉ số dưới dấu ngoặc của công thức <code>(NH₂)₂CO</code> (tương đương <code>CH₄N₂O</code>): khối lượng mol bằng <code>M = 2 × (14.0 + 2 × 1.0) + 12.0 + 16.0 = 32.0 + 28.0 = 60.0 g/mol</code>. Số mol phân tử urê nguyên chất có trong <code>90.0 g</code> là:</p>' +
          '<div class="math-block">n((NH₂)₂CO) = ' + H.frac('m((NH₂)₂CO)', 'M((NH₂)₂CO)') + ' = ' + H.frac('90.0 g', '60.0 g/mol') + ' = 1.50 mol</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Mẫu <code>100.0 g</code> phân thương phẩm chứa chính xác <code>1.50 mol</code> phân tử <code>(NH₂)₂CO</code>.</p>' +

          '<p><b>Bước 3 (Áp dụng Bảo toàn nguyên tố Nitơ &amp; Tính độ dinh dưỡng %N):</b> Mỗi phân tử <code>(NH₂)₂CO</code> mang đúng <code>2</code> nguyên tử <code>N</code> và phần phụ gia không chứa <code>N</code>, nên tổng số mol và tổng khối lượng nguyên tố <code>N</code> trong <code>100.0 g</code> phân thương phẩm lần lượt là:</p>' +
          '<div class="math-block">n(N) = 2 × n((NH₂)₂CO) = 2 × 1.50 mol = 3.00 mol ⟹ m(N) = 3.00 mol × 14.0 g/mol = 42.0 g</div>' +
          '<p>Từ đó suy ra độ dinh dưỡng của mẫu phân đạm urê thương phẩm:</p>' +
          '<div class="math-block">Độ dinh dưỡng (%N) = ' + H.frac('m(N)', 'm<sub>phân</sub>') + ' × 100% = ' + H.frac('42.0 g', '100.0 g') + ' × 100% = 42.0%</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Độ dinh dưỡng thực tế của bao phân đạm urê thương phẩm đạt chính xác <code>42%</code> (<code>42.0%</code>).</p>' +

          '<p><b>Bước 4 (Kiểm tra giới hạn thực tế nông nghiệp &amp; Kết luận):</b></p>' +
          '<ul>' +
            '<li><b>So sánh biên vật lí:</b> Urê tinh khiết 100% là loại phân đạm rắn có hàm lượng đạm cao nhất lý thuyết (<code>28 ÷ 60 × 100% ≈ 46.67%</code>); mẫu thương phẩm <code>90.0%</code> có độ dinh dưỡng <code>42.0% &lt; 46.67%</code> là hoàn toàn hợp lí (trên thị trường phân đạm urê Phú Mỹ / Cà Mau có độ tinh khiết <code>~98.5–99%</code> đạt <code>~46% N</code>).</li>' +
            '<li><b>Kết luận:</b> Độ dinh dưỡng của mẫu phân đạm urê thương phẩm là <code>42%</code>.</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Kiểm chứng hoàn tất giá trị <code>42%</code> khớp cả cân bằng nguyên tố lẫn thực tiễn phân bón.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Tính hàm lượng đạm lý thuyết trong urê tinh khiết 100%):</b> Trong một phân tử <code>(NH₂)₂CO</code> (<code>M = 60.0 g/mol</code>), hai nguyên tử nitơ đóng góp khối lượng <code>2 × 14.0 = 28.0 g/mol</code>. Vậy tỉ phần khối lượng nitơ trong urê tinh khiết là phân số tối giản:</p>' +
          '<div class="math-block">%N<sub>tinh khiết</sub> = ' + H.frac('2 × 14.0', '60.0') + ' × 100% = ' + H.frac('28.0', '60.0') + ' × 100% = ' + H.frac('7', '15') + ' × 100% &nbsp;(≈ 46.67%)</div>' +
          '<p><b>Bước 2 (Nhân chuỗi tỉ lệ độ tinh khiết không làm tròn trung gian):</b> Giữ nguyên phân số chính xác <code>7 ÷ 15</code> và nhân trực tiếp với độ tinh khiết <code>P = 90.0%</code> của bao phân thương phẩm:</p>' +
          '<div class="math-block">%N<sub>thương phẩm</sub> = ' + H.frac('7', '15') + ' × 90.0% = 7 × 6.0% = 42.0%</div>' +
          '<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Kinh nghiệm chống sai số làm tròn):</b> Nếu ở Bước 1 bạn bấm máy làm tròn vội <code>28 ÷ 60 ≈ 46.6%</code> rồi mới nhân <code>0.90</code> sẽ ra <code>41.94%</code> bị lệch khỏi đáp số nguyên <code>42%</code>! Giữ phân số <code>(28 ÷ 60) × 90%</code> ở Cách 2 hoặc đi qua số mol tròn <code>1.50 mol</code> trên mẫu <code>100 g</code> ở Cách 1 đều triệt tiêu sạch sẽ mọi sai số thập phân vô hạn tuần hoàn.</p>',
        finalAnswerHtml: 'Độ dinh dưỡng (<code>%N</code>) của mẫu phân đạm urê thương phẩm bằng <code>42%</code>.',
        answerCalcHtml: '<code>%N = 90.0% × (2 × 14.0 ÷ 60.0) = 90.0% × (28.0 ÷ 60.0) = 90.0% × (7 ÷ 15) = 42.0%</code>.',
        answerVerifyHtml: 'Trong <code>100.0 g</code> phân có <code>90.0 g (NH₂)₂CO = 1.50 mol</code>, chứa <code>3.00 mol N = 42.0 g N</code> và <code>48.0 g (C, H, O)</code> cộng <code>10.0 g</code> phụ gia: <code>42.0 + 48.0 + 10.0 = 100.0 g</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy kinh điển của Bài 2 trong tính toán phân đạm</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Đếm sót chỉ số 2 ngoài dấu ngoặc của nhóm (NH₂)₂):</b> Nhìn lướt công thức <code>(NH₂)₂CO</code> mà chỉ lấy <code>1</code> nguyên tử <code>N</code> (<code>14.0 ÷ 60.0 × 90%</code>), làm mất đứt một nửa lượng đạm (dẫn tới đáp số sai <code>21%</code>).</li>' +
            '<li><b>Bẫy 2 (Quên nhân độ tinh khiết 90.0% hoặc chia ngược cho 0.90):</b> Trả lời luôn hàm lượng của urê nguyên chất <code>46.67%</code>, hoặc chia ngược <code>46.67% ÷ 0.90 = 51.85%</code> phi vật lí! Hãy nhớ: trộn thêm tạp chất không chứa đạm luôn làm <b>pha loãng</b> độ dinh dưỡng xuống thấp hơn chất nguyên chất.</li>' +
            '<li><b>Bẫy 3 (Làm tròn sớm phân số vô hạn tuần hoàn 28/60):</b> Cắt cụt <code>28 ÷ 60 ≈ 0.46</code> ở bước giữa rồi nhân <code>90%</code> dẫn tới đáp số lệch <code>41.4%</code>.</li>' +
          '</ul>'
      },

      exam3: {
        title: 'Quy Đổi Độ Dinh Dưỡng Phân Lân Supephotphat Kép Theo Chuẩn Quốc Tế %P₂O₅',
        exam: 'Olympic KHTN THCS & Đề Tuyển Chọn Chuyên Hóa Cơ Sở',
        twistSummary: 'Quy đổi gián tiếp hàm lượng muối Ca(H₂PO₄)₂ sang chuẩn oxit tương đương %P₂O₅ thông qua Định luật Bảo toàn Nguyên tố Photpho.',
        answerUnit: '%',
        answerTolerance: { value: 42.6, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập độ dinh dưỡng %P₂O₅ của mẫu phân lân...',
        acceptedAnswers: ['42.6', '42,6', '42.60'],
        statementHtml:
          '<p>Khác với phân đạm tính theo đơn chất <code>%N</code>, tiêu chuẩn phân tích nông hóa quốc tế quy ước đánh giá độ dinh dưỡng của mọi loại phân lân bằng phần trăm khối lượng điphotpho pentaoxit <code>P₂O₅</code> (<code>M = 142.0 g/mol</code>) tương ứng với toàn bộ lượng nguyên tố photpho (<code>P</code>) có mặt trong phân. Một mẫu phân lân supephotphat kép thương phẩm chứa <code>70.2%</code> khối lượng muối canxi đihiđrophotphat <code>Ca(H₂PO₄)₂</code> nguyên chất (cho <code>Ca = 40, P = 31, O = 16, H = 1</code> nên <code>M = 234.0 g/mol</code>), phần còn lại là tạp chất trơ không chứa photpho.</p>' +
          '<p>Tính độ dinh dưỡng (<code>%P₂O₅</code>, theo đơn vị <code>%</code>) của mẫu phân lân này.</p>',
        hints: [
          'Độ dinh dưỡng <code>%P₂O₅</code> không có nghĩa là trong bao phân có sẵn chất <code>P₂O₅</code> tự do, mà là khối lượng <code>P₂O₅</code> quy đổi có chứa cùng số mol nguyên tử <code>P</code> với mẫu phân!',
          'So sánh số nguyên tử <code>P</code> trong một phân tử muối <code>Ca(H₂PO₄)₂</code> và trong một phân tử <code>P₂O₅</code>: cả hai đều chứa đúng <code>2</code> nguyên tử <code>P</code>!',
          'Xét <code>100.0 g</code> mẫu phân (chứa <code>70.2 g Ca(H₂PO₄)₂</code>), tính số mol muối rồi suy thẳng ra số mol và khối lượng <code>P₂O₅</code> tương đương.'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Nếu bạn cho thẳng oxit <code>P₂O₅</code> vào bao phân hoặc rắc xuống ruộng, nó sẽ hút ẩm tỏa nhiệt cực mạnh tạo axit <code>H₃PO₄</code> làm bỏng rễ cây! Thực tế trong bao phân supephotphat kép hoàn toàn không có phân tử <code>P₂O₅</code> tự do nào, mà photpho nằm êm dịu dưới dạng ion tan <code>H₂PO₄⁻</code> của muối <code>Ca(H₂PO₄)₂</code>. Con số <code>%P₂O₅</code> trên bao bì là một <b>thước đo quy đổi chuẩn hóa lịch sử</b>: người ta tưởng tượng gom toàn bộ nguyên tử <code>P</code> trong <code>100 g</code> phân lại để đúc thành <code>P₂O₅</code> xem nặng bao nhiêu gam. Chìa khóa duy nhất nối muối thực tế với oxit quy đổi chính là <b>Bảo toàn nguyên tố Photpho</b>.</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Kiểm tra tỉ lệ bảo toàn nguyên tử P siêu đối xứng):</b> Một đơn vị công thức <code>Ca(H₂PO₄)₂</code> có <code>2</code> gốc <code>H₂PO₄</code> nên chứa đúng <code>2</code> nguyên tử <code>P</code>; một phân tử <code>P₂O₅</code> cũng chứa đúng <code>2</code> nguyên tử <code>P</code>, dẫn tới đẳng thức vàng <code>n(P₂O₅ quy đổi) = n(Ca(H₂PO₄)₂)</code>!</li>' +
            '<li><b>Mở khóa 2 (Chuẩn hóa 100.0 g phân supephotphat kép):</b> Trong <code>100.0 g</code> phân có <code>70.2 g Ca(H₂PO₄)₂</code> tinh khiết; chia cho <code>M = 234.0 g/mol</code> thu được số mol muối cực đẹp.</li>' +
            '<li><b>Mở khóa 3 (Nhân khối lượng mol P₂O₅ = 142.0 g/mol):</b> Nhân số mol <code>P₂O₅</code> tương đương với <code>142.0 g/mol</code> (tuyệt đối không nhân với <code>31</code> hay <code>62</code> của đơn chất <code>P</code>!) để chốt ngay <code>%P₂O₅</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Chọn mẫu chuẩn 100.0 g phân lân thương phẩm &amp; Tính số mol muối Ca(H₂PO₄)₂):</b></p>' +
          '<ul>' +
            '<li>Xét một mẫu phân tích chuẩn nặng đúng <code>m<sub>phân</sub> = 100.0 g</code> supephotphat kép thương phẩm.</li>' +
            '<li>Khối lượng muối tan <code>Ca(H₂PO₄)₂</code> nguyên chất có trong mẫu là: <code>m(Ca(H₂PO₄)₂) = 100.0 × 70.2% = 70.2 g</code> (phần <code>29.8 g</code> tạp chất trơ còn lại không chứa nguyên tố <code>P</code>).</li>' +
            '<li>Kiểm tra lại khối lượng mol: <code>M(Ca(H₂PO₄)₂) = 40.0 + 2 × (2 × 1.0 + 31.0 + 4 × 16.0) = 40.0 + 2 × 97.0 = 234.0 g/mol</code>.</li>' +
          '</ul>' +
          '<div class="math-block">n(Ca(H₂PO₄)₂) = ' + H.frac('70.2 g', '234.0 g/mol') + ' = 0.300 mol</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Trong <code>100.0 g</code> mẫu phân lân có đúng <code>0.300 mol</code> muối <code>Ca(H₂PO₄)₂</code> nguyên chất.</p>' +

          '<p><b>Bước 2 (Áp dụng Định luật Bảo toàn Nguyên tố Photpho sang chuẩn quy đổi P₂O₅):</b> Gọi <code>n(P₂O₅)</code> là số mol điphotpho pentaoxit tương ứng chứa cùng tổng số mol nguyên tử <code>P</code> với mẫu phân. Đếm số nguyên tử <code>P</code> trong mỗi công thức:</p>' +
          '<div class="math-block">n(P) = 2 × n(Ca(H₂PO₄)₂) = 2 × n(P₂O₅) ⟹ n(P₂O₅<sub>quy đổi</sub>) = n(Ca(H₂PO₄)₂) = 0.300 mol</div>' +
          '<p>(Tổng số mol nguyên tử photpho thực tế là <code>n(P) = 2 × 0.300 = 0.600 mol</code>, quy ra đúng <code>0.600 ÷ 2 = 0.300 mol P₂O₅</code>).</p>' +
          '<p>✅ <b>Chốt Bước 2:</b> Nhờ cả <code>Ca(H₂PO₄)₂</code> và <code>P₂O₅</code> đều có <code>2</code> nguyên tử <code>P</code>, số mol <code>P₂O₅</code> quy đổi bằng đúng <code>0.300 mol</code>.</p>' +

          '<p><b>Bước 3 (Tính khối lượng P₂O₅ tương đương &amp; Suy ra độ dinh dưỡng %P₂O₅):</b> Với <code>M(P₂O₅) = 2 × 31.0 + 5 × 16.0 = 62.0 + 80.0 = 142.0 g/mol</code>, khối lượng <code>P₂O₅</code> quy đổi trong <code>100.0 g</code> phân là:</p>' +
          '<div class="math-block">m(P₂O₅) = 0.300 mol × 142.0 g/mol = 42.6 g ⟹ Độ dinh dưỡng (%P₂O₅) = ' + H.frac('42.6 g', '100.0 g') + ' × 100% = 42.6%</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Độ dinh dưỡng của mẫu phân supephotphat kép đạt chính xác <code>42.6%</code>.</p>' +

          '<p><b>Bước 4 (Kiểm tra giới hạn lý thuyết &amp; Đối chiếu tiêu chuẩn công nghiệp):</b></p>' +
          '<ul>' +
            '<li><b>Giới hạn trần lý thuyết:</b> Ngay cả khi <code>Ca(H₂PO₄)₂</code> tinh khiết <code>100%</code>, độ dinh dưỡng tối đa chỉ đạt <code>(142.0 ÷ 234.0) × 100% ≈ 60.68%</code>; mẫu thương phẩm <code>70.2%</code> đạt <code>42.6% &lt; 60.68%</code> (khớp chuẩn phân supephotphat kép công nghiệp TSP thường chứa <code>40% – 46% P₂O₅</code>).</li>' +
            '<li><b>Kết luận:</b> Độ dinh dưỡng của mẫu phân lân bằng <code>42.6%</code>.</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Kết quả <code>42.6%</code> chính xác tuyệt đối cả về mặt tỉ lượng lẫn tiêu chuẩn phân bón TSP quốc tế.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Biểu diễn công thức muối dưới dạng tổ hợp oxit hợp thức):</b> Trong Hóa học Vô cơ và Địa hóa khoáng vật, mọi muối chứa oxi đều tách được thành tổng các oxit thành phần mà không đổi số nguyên tử: gộp nguyên tử của <code>Ca(H₂PO₄)₂ = CaH₄P₂O₈</code> lại ta thấy ngay:</p>' +
          '<div class="math-block">Ca(H₂PO₄)₂ &nbsp;≡&nbsp; CaO · P₂O₅ · 2H₂O &nbsp;&nbsp;(56.0 + 142.0 + 2 × 18.0 = 234.0 g/mol)</div>' +
          '<p><b>Bước 2 (Nhân trực tiếp hệ số quy đổi trọng lượng F = 142 ÷ 234):</b> Cách viết oxit hợp thức phơi bày ngay sự thật: trong cứ <code>234.0 g Ca(H₂PO₄)₂</code> luôn "ẩn chứa" đúng <code>142.0 g</code> phần <code>P₂O₅</code>! Áp dụng hệ số chuyển đổi trọng lượng trực tiếp lên hàm lượng <code>70.2%</code>:</p>' +
          '<div class="math-block">%P₂O₅ = 70.2% × ' + H.frac('142.0', '234.0') + ' = 0.300 × 142.0% = 42.6%</div>' +
          '<p><b>Bước 3 (Khi nào nên dùng Cách 2):</b> Kỹ thuật tách tổ hợp oxit (ví dụ <code>2KCl ⟶ K₂O</code>, <code>K₂SO₄ ≡ K₂O·SO₃</code>, <code>Ca(H₂PO₄)₂ ≡ CaO·P₂O₅·2H₂O</code>) giúp bạn nhìn ra ngay hệ số chuyển đổi trọng lượng trong 3 giây cho mọi bài kiểm nghiệm phân lân (<code>%P₂O₅</code>), phân kali (<code>%K₂O</code>) và xi măng silicat!</p>',
        finalAnswerHtml: 'Độ dinh dưỡng (<code>%P₂O₅</code>) của mẫu phân lân supephotphat kép bằng <code>42.6%</code>.',
        answerCalcHtml: '<code>%P₂O₅ = 70.2% × (142.0 ÷ 234.0) = 0.300 × 142.0% = 42.6%</code>.',
        answerVerifyHtml: 'Kiểm tra ngược qua nguyên tố <code>P</code>: trong <code>100.0 g</code> phân có <code>0.300 × 2 = 0.600 mol P</code> (<code>18.6 g P</code>); trong <code>42.6 g P₂O₅</code> cũng có <code>(42.6 ÷ 142.0) × 2 = 0.600 mol P</code> (<code>18.6 g P</code>, khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy quy đổi độ dinh dưỡng phân lân của Bài 3</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Tính nhầm độ dinh dưỡng phân lân theo %P thay vì %P₂O₅):</b> Áp dụng rập khuôn quy tắc <code>%N</code> của phân đạm sang phân lân, lấy <code>0.600 mol × 31.0 = 18.6%</code> thay vì quy sang <code>P₂O₅</code> (dẫn tới đáp số sai <code>18.6%</code>). Hãy khắc cốt ghi tâm bộ ba chuẩn quốc tế: Đạm theo <code>%N</code>, Lân theo <code>%P₂O₅</code>, Kali theo <code>%K₂O</code>!</li>' +
            '<li><b>Bẫy 2 (Nhân đôi thừa hoặc chia đôi thiếu khi chuyển từ Ca(H₂PO₄)₂ sang P₂O₅):</b> Quên rằng <code>P₂O₅</code> đã có sẵn <code>2</code> nguyên tử <code>P</code> nên viết nhầm <code>n(P₂O₅) = 2 × n(Ca(H₂PO₄)₂) = 0.600 mol</code> (dẫn tới đáp số sai <code>85.2% &gt; 70.2%</code> phi lí!).</li>' +
            '<li><b>Bẫy 3 (Cộng sai phân tử khối Ca(H₂PO₄)₂ do nhầm chỉ số ngoặc):</b> Quên nhân đôi nguyên tử <code>Ca</code> hay quên nhân đôi nhóm <code>H₂PO₄</code> (tính nhầm <code>M = 137</code> hoặc <code>274 g/mol</code>).</li>' +
          '</ul>'
      },

      exam4: {
        title: 'Phối Trộn Phân Bón Hỗn Hợp NPK 16–16–8 Từ Phân DAP, Urê Và Kali',
        exam: 'IJSO Junior Applied Chemistry & Đề Chuyên KHTN Nâng Cao',
        twistSummary: 'Giải hệ cân bằng dinh dưỡng đa nguồn khi phân phức hợp DAP cung cấp đồng thời cả lân (40% P₂O₅) lẫn một phần đạm (18% N), buộc phải trừ phần đạm kèm sẵn trước khi tính lượng urê bù thêm.',
        answerUnit: 'kg',
        answerTolerance: { value: 100, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập khối lượng phân đạm urê cần dùng (kg)...',
        acceptedAnswers: ['100', '100.0', '100,0'],
        statementHtml:
          '<p>Để sản xuất một mẻ <code>500 kg</code> phân bón hỗn hợp thương phẩm mang nhãn <b><code>NPK 16–16–8</code></b> (nghĩa là thành phẩm chứa đúng <code>16.0% N</code>, <code>16.0% P₂O₅</code> và <code>8.0% K₂O</code> về khối lượng), kỹ sư nhà máy tiến hành phối trộn ba loại phân đơn/phức hợp gồm: phân <code>DAP</code> (chứa đồng thời <code>18.0% N</code> và <code>40.0% P₂O₅</code>), phân đạm urê (chứa <code>44.0% N</code>, không chứa <code>P, K</code>), phân kali (chứa <code>50.0% K₂O</code>, không chứa <code>N, P</code>) cùng một lượng bột phụ gia trơ (cao lanh không chứa <code>N, P, K</code>) vừa đủ cho tròn <code>500 kg</code>.</p>' +
          '<p>Tính khối lượng phân đạm urê (<code>44.0% N</code>) cần dùng cho mẻ <code>500 kg</code> trên (theo đơn vị <code>kg</code>).</p>',
        hints: [
          'Trước hết tính khối lượng tuyệt đối (theo <code>kg</code>) của từng chỉ tiêu dinh dưỡng <code>N</code>, <code>P₂O₅</code> và <code>K₂O</code> cần phải có trong mẻ <code>500 kg</code> phân <code>NPK 16–16–8</code>.',
          'Trong ba loại phân nguyên liệu (<code>DAP</code>, <code>urê</code>, <code>kali</code>), loại nào là nguồn <b>duy nhất</b> cung cấp <code>P₂O₅</code>? Hãy khóa khối lượng <code>DAP</code> từ đó trước!',
          'Đừng quên lượng <code>DAP</code> vừa tính đã mang sẵn vào mẻ trộn <code>18.0%</code> khối lượng của nó là đạm <code>N</code> — hãy lấy tổng <code>N</code> cần thiết trừ đi phần <code>N</code> từ <code>DAP</code> rồi mới chia cho <code>44.0%</code> của urê!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Ba con số <code>16–16–8</code> in to trên bao phân NPK là "bản cam kết dinh dưỡng" của nhà sản xuất: cứ <code>100 kg</code> thành phẩm phải giao đủ <code>16 kg N</code>, <code>16 kg P₂O₅</code> và <code>8 kg K₂O</code>. Cái bẫy tinh vi nhất khiến học sinh giải sai bài toán phối trộn công nghiệp là coi mỗi nguyên liệu chỉ cấp đúng một chất (tính vội <code>m(urê) = 80 ÷ 0.44 = 181.8 kg</code>!). Thực tế phân <b><code>DAP</code></b> (điamoni hiđrophotphat, thành phần chính <code>(NH₄)₂HPO₄</code>) là phân <i>phức hợp hai chiều</i>: khi đưa <code>DAP</code> vào để lấy đủ lân <code>P₂O₅</code>, bản thân gốc amoni <code>NH₄⁺</code> của <code>DAP</code> đã tự động nạp kèm một lượng lớn đạm <code>N</code> rồi, nên phân urê chỉ đóng vai trò <b>bù phần đạm còn thiếu</b>!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Đổi nhãn phần trăm 16–16–8 sang số kilôgam mục tiêu của mẻ 500 kg):</b> Nhân <code>500 kg</code> với từng chỉ tiêu để chốt mục tiêu tuyệt đối: cần <code>80.0 kg N</code>, <code>80.0 kg P₂O₅</code> và <code>40.0 kg K₂O</code>.</li>' +
            '<li><b>Mở khóa 2 (Gỡ nút từ cấu tử đơn nguồn P₂O₅):</b> Vì urê, phân kali và phụ gia đều không chứa photpho, <code>100%</code> lượng <code>P₂O₅ (80.0 kg)</code> bắt buộc đến từ <code>DAP (40.0% P₂O₅)</code>, khóa cứng khối lượng <code>DAP</code> ngay lập tức.</li>' +
            '<li><b>Mở khóa 3 (Trừ phần đạm đi kèm trong DAP &amp; Kiểm tra dư địa phụ gia trơ):</b> Tính lượng <code>N</code> đi kèm trong <code>DAP</code>, lấy <code>80.0 kg</code> trừ đi để tìm lượng <code>N</code> urê phải gánh, cuối cùng kiểm tra tổng khối lượng 3 phân gốc phải nhỏ hơn <code>500 kg</code> để chừa chỗ dương cho bột phụ gia trơ.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Tính khối lượng tuyệt đối các chất dinh dưỡng mục tiêu trong mẻ 500 kg NPK 16–16–8):</b></p>' +
          '<ul>' +
            '<li>Theo ký hiệu thương phẩm <code>NPK 16–16–8</code>, trong tổng khối lượng thành phẩm <code>m<sub>mẻ</sub> = 500.0 kg</code> phải chứa chính xác:</li>' +
            '<li>Tổng khối lượng đạm cần có: <code>m<sub>tổng</sub>(N) = 500.0 × 16.0% = 80.0 kg</code>.</li>' +
            '<li>Tổng khối lượng lân quy đổi cần có: <code>m<sub>tổng</sub>(P₂O₅) = 500.0 × 16.0% = 80.0 kg</code>.</li>' +
            '<li>Tổng khối lượng kali quy đổi cần có: <code>m<sub>tổng</sub>(K₂O) = 500.0 × 8.0% = 40.0 kg</code>.</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 1:</b> Xác lập bộ mục tiêu dinh dưỡng của cả mẻ <code>500 kg</code> là <code>(80.0 kg N ; 80.0 kg P₂O₅ ; 40.0 kg K₂O)</code>.</p>' +

          '<p><b>Bước 2 (Khóa khối lượng phân DAP từ chỉ tiêu đơn nguồn P₂O₅ &amp; Tính lượng đạm N đi kèm):</b> Trong toàn bộ bốn nguyên liệu đem trộn (<code>DAP</code>, urê, phân kali, bột phụ gia trơ), chỉ có duy nhất phân <code>DAP</code> chứa photpho (<code>40.0% P₂O₅</code>). Do đó toàn bộ <code>80.0 kg P₂O₅</code> bắt buộc do <code>DAP</code> cung cấp:</p>' +
          '<div class="math-block">m(DAP) × 40.0% = 80.0 kg ⟹ m(DAP) = ' + H.frac('80.0 kg', '0.400') + ' = 200.0 kg</div>' +
          '<p>Vì phân <code>DAP</code> chứa đồng thời <code>18.0% N</code>, lượng đạm <code>N</code> đã được nạp sẵn vào mẻ trộn thông qua <code>200.0 kg DAP</code> là:</p>' +
          '<div class="math-block">m(N<sub>từ DAP</sub>) = 200.0 kg × 18.0% = 36.0 kg</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Phải dùng đúng <code>200.0 kg DAP</code>, và lượng <code>DAP</code> này đã đóng góp sẵn <code>36.0 kg N</code> cho mẻ phân.</p>' +

          '<p><b>Bước 3 (Tính lượng đạm N cần bù thêm &amp; Khối lượng phân đạm urê 44.0% N):</b> Bảo toàn tổng lượng nguyên tố Nitơ cho cả mẻ trộn (<code>m<sub>tổng</sub>(N) = m(N<sub>từ DAP</sub>) + m(N<sub>từ urê</sub>)</code>), phần đạm còn thiếu mà phân urê phải cung cấp thêm là:</p>' +
          '<div class="math-block">m(N<sub>từ urê</sub>) = 80.0 − 36.0 = 44.0 kg ⟹ m(urê) = ' + H.frac('44.0 kg', '44.0%') + ' = ' + H.frac('44.0 kg', '0.440') + ' = 100.0 kg</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Khối lượng phân đạm urê (<code>44.0% N</code>) cần phối trộn cho mẻ <code>500 kg</code> là chính xác <code>100 kg</code>.</p>' +

          '<p><b>Bước 4 (Kiểm toán khép kín toàn bộ đơn phối liệu 500 kg &amp; Kết luận):</b></p>' +
          '<ul>' +
            '<li><b>Kiểm tra phân kali &amp; phụ gia trơ:</b> Để có <code>40.0 kg K₂O</code> cần <code>m(kali 50%) = 40.0 ÷ 0.500 = 80.0 kg</code>. Tổng ba phân nguyên liệu bằng <code>200.0 + 100.0 + 80.0 = 380.0 kg &lt; 500.0 kg</code>, nên lượng bột phụ gia trơ cần thêm là <code>500.0 − 380.0 = 120.0 kg &gt; 0</code> (khả thi vật lí 100%!).</li>' +
            '<li><b>Thử lại 3 chỉ tiêu đầu ra:</b> <code>%N = (200 × 0.18 + 100 × 0.44) ÷ 500 = 80 ÷ 500 = 16.0%</code>; <code>%P₂O₅ = (200 × 0.40) ÷ 500 = 16.0%</code>; <code>%K₂O = (80 × 0.50) ÷ 500 = 8.0%</code> (đạt chuẩn <code>NPK 16–16–8</code> tuyệt đối).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Đơn phối trộn chuẩn <code>200 kg DAP + 100 kg urê + 80 kg kali + 120 kg phụ gia = 500 kg</code> hoàn toàn khép kín.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Lập công thức định mức chuẩn trên 1 tạ = 100 kg thành phẩm NPK 16–16–8):</b> Kỹ sư nhà máy luôn lập công thức gốc cho <code>100 kg</code> thành phẩm trước bằng hệ phương trình tam giác theo <code>(x kg DAP, y kg urê, z kg kali)</code>:</p>' +
          '<div class="math-block">0.40x = 16.0 &nbsp;(P₂O₅) &nbsp;&nbsp;;&nbsp;&nbsp; 0.18x + 0.44y = 16.0 &nbsp;(N) &nbsp;&nbsp;;&nbsp;&nbsp; 0.50z = 8.0 &nbsp;(K₂O)</div>' +
          '<p><b>Bước 2 (Giải hệ định mức 1 tạ rồi nhân hệ số quy mô k = 5 cho mẻ 500 kg):</b> Từ phương trình đầu có ngay <code>x = 16.0 ÷ 0.40 = 40.0 kg DAP / tạ</code>; thế vào phương trình hai được <code>0.44y = 16.0 − 0.18 × 40.0 = 16.0 − 7.2 = 8.8 kg ⟹ y = 8.8 ÷ 0.44 = 20.0 kg urê / tạ</code> (và <code>z = 16.0 kg kali / tạ</code>, phụ gia <code>24.0 kg / tạ</code>). Nhân lên quy mô mẻ <code>500 kg = 5 tạ</code>:</p>' +
          '<div class="math-block">m(urê) = 5 × 20.0 kg = 100.0 kg</div>' +
          '<p><b>Bước 3 (Ưu thế vận hành công nghiệp):</b> Bộ định mức <code>(40% DAP ; 20% urê ; 16% kali ; 24% phụ gia)</code> không phụ thuộc quy mô mẻ trộn — dù nhà máy chạy mẻ <code>500 kg</code>, <code>2 tấn</code> hay <code>50 tấn</code>, kỹ sư chỉ việc nhân thẳng tỉ lệ <code>20.0% × m<sub>mẻ</sub></code> là ra ngay lượng urê!</p>',
        finalAnswerHtml: 'Cần phối trộn chính xác <code>100 kg</code> phân đạm urê (<code>44.0% N</code>) cho mẻ <code>500 kg</code> phân <code>NPK 16–16–8</code>.',
        answerCalcHtml: '<code>m(DAP) = (500 × 16%) ÷ 40% = 200 kg ⟹ m(N từ urê) = 500 × 16% − 200 × 18% = 80 − 36 = 44 kg ⟹ m(urê) = 44 ÷ 0.44 = 100 kg</code>.',
        answerVerifyHtml: 'Kiểm tra tổng đạm: <code>200 kg DAP × 18% + 100 kg urê × 44% = 36 + 44 = 80 kg N = 16.0% × 500 kg</code>; tổng mẻ <code>200 + 100 + 80 + 120 (phụ gia) = 500 kg</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy phối trộn phân bón NPK trong đề thi nâng cao</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Quên trừ lượng đạm 36 kg đã có sẵn trong phân phức hợp DAP):</b> Tính thẳng toàn bộ <code>80 kg N</code> đều lấy từ urê <code>80 ÷ 0.44 ≈ 181.8 kg</code> (dẫn tới thành phẩm bị thừa đạm vọt lên <code>23.2% N</code> thay vì <code>16.0% N</code>!).</li>' +
            '<li><b>Bẫy 2 (Tính định mức cho 100 kg nhưng quên nhân quy mô mẻ 500 kg):</b> Giải đúng <code>y = 20 kg</code> urê cho <code>100 kg</code> NPK theo nhãn <code>16–16–8</code> rồi điền luôn <code>20</code> vào ô đáp số mà quên mẻ sản xuất thực tế nặng <code>500 kg</code> (dẫn tới đáp số sai <code>20 kg</code>).</li>' +
            '<li><b>Bẫy 3 (Bỏ qua kiểm tra điều kiện tổng khối lượng nguyên liệu ≤ 500 kg):</b> Trong các bài toán thiết kế đơn trộn thực tế, nếu tổng khối lượng 3 phân gốc vượt quá <code>500 kg</code> (tức khối lượng phụ gia âm) thì nguồn phân có hàm lượng quá thấp, không thể nào pha đạt công thức NPK yêu cầu!</li>' +
          '</ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 110: CHẤT DƯ – CHẤT HẾT, ĐỘ TINH KHIẾT QUẶNG & HIỆU SUẤT PHẢN ỨNG (H%)
       ====================================================================== */
    {
      id: 110,
      grade: 1,
      domain: 'inorg',
      curriculumRank: 3,
      traditions: ['vn', 'uk_eu', 'eu_cont'],
      topic: 'Chuyên đề 10: Chất Dư – Chất Hết, Độ Tinh Khiết Quặng & Hiệu Suất Phản Ứng (H%)',
      shortTitle: 'Chất Dư – Chất Hết, Độ Tinh Khiết Quặng & Hiệu Suất Phản Ứng (H%)',
      title: 'Bẫy Khí Oxi Dư Khi Đốt Cháy Băng Magie Trong Bình Kín',
      exam: 'KHTN Lớp 7–8 Trọng Tâm, UK Chemistry Prep & ÖChO Junior',
      stars: 3,
      vizId: 'chem_110_limiting',
      vizTitle: 'Buồng Đốt Bình Kín Kiểm Định Chất Giới Hạn & Hiệu Suất Dây Chuyền',
      vizGuideHtml: 'Kéo thanh trượt tiến độ phản ứng để quan sát sự cạn kiệt trước của chất giới hạn (Mg), lượng khí O₂ còn dư và cân bằng khối lượng hai pha.',
      answerUnit: 'g',
      answerTolerance: { value: 12, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập khối lượng MgO thu được (g)...',
      acceptedAnswers: ['12', '12.0', '12,0', '12.00'],
      statementHtml:
        '<p>Đốt cháy hoàn toàn một dải băng kim loại magie sạch nặng <code>7.20 g</code> (cho <code>Mg = 24.0 g/mol</code>, ứng với <code>0.30 mol</code>) bên trong một bình cầu thủy tinh chịu nhiệt đậy kín chứa sẵn <code>6.40 g</code> khí oxi tinh khiết (<code>O₂ = 32.0 g/mol</code>, ứng với <code>0.20 mol</code>). Phản ứng tỏa sáng chói lòa tạo thành bột màu trắng magie oxit theo phương trình hóa học: <code>2Mg(r) + O₂(k) ⟶ 2MgO(r)</code>.</p>' +
        '<p>Tính khối lượng bột trắng magie oxit <code>MgO</code> (<code>M = 40.0 g/mol</code>) thu được sau phản ứng (theo đơn vị <code>g</code>).</p>',
      hints: [
        'Đừng vội lấy <code>7.20 g + 6.40 g = 13.60 g</code>! Khi đề cho biết lượng của <b>cả hai chất tham gia</b> (<code>0.30 mol Mg</code> và <code>0.20 mol O₂</code>), bước bắt buộc đầu tiên là kiểm tra xem chất nào phản ứng hết, chất nào còn dư.',
        'Lập tỉ số giữa số mol ban đầu và hệ số cân bằng trên phương trình <code>2Mg + O₂ ⟶ 2MgO</code>: so sánh <code>0.30 ÷ 2</code> của <code>Mg</code> với <code>0.20 ÷ 1</code> của <code>O₂</code>.',
        'Mọi sản phẩm sinh ra (<code>MgO</code>) bắt buộc phải được tính theo số mol của <b>chất phản ứng hết (chất giới hạn)</b>!'
      ],
      thinkingHtml:
        '<p><b>Giải nghĩa bản chất từ gốc:</b> Hãy hình dung việc lắp ráp xe đạp: mỗi chiếc xe cần đúng <code>2</code> bánh xe (<code>Mg</code>) ghép với <code>1</code> khung xe (<code>O₂</code>). Nếu trong kho có <code>30</code> bánh xe và <code>20</code> khung xe, bạn chỉ lắp được tối đa <code>15</code> chiếc xe hoàn chỉnh vì bánh xe đã hết sạch, còn thừa lại <code>5</code> chiếc khung nằm không! Trong hóa học cũng y hệt như vậy: phản ứng <code>2Mg + O₂ ⟶ 2MgO</code> dừng lại ngay khoảnh khắc chất đầu tiên cạn kiệt (gọi là <b>chất giới hạn</b>). Phép cộng máy móc Định luật Bảo toàn Khối lượng <code>7.20 + 6.40 = 13.60 g</code> là cái bẫy kinh điển nhất vì <code>13.60 g</code> là tổng khối lượng của <i>cả bình kín</i> (gồm bột rắn <code>MgO</code> cộng với phần khí <code>O₂</code> chưa phản ứng bay lơ lửng trong bình), chứ không phải khối lượng của riêng <code>MgO</code>!</p>' +
        '<ol>' +
          '<li><b>Mở khóa 1 (Lập thương số hợp thức T = n ÷ hệ số để tìm chất giới hạn):</b> Không bao giờ so sánh thô số mol <code>0.30 &gt; 0.20</code> rồi phán bừa <code>Mg</code> dư! Phải chia số mol mỗi chất cho đúng hệ số của nó trong phương trình: <code>T(Mg) = 0.30 ÷ 2 = 0.15</code> nhỏ hơn <code>T(O₂) = 0.20 ÷ 1 = 0.20</code>, nên <code>Mg</code> mới là chất hết trước!</li>' +
          '<li><b>Mở khóa 2 (Khóa lượng sản phẩm theo chất giới hạn Mg):</b> Vì phản ứng xảy ra hoàn toàn nên <code>100%</code> lượng <code>Mg (0.30 mol)</code> chuyển hết thành <code>0.30 mol</code> bột trắng <code>MgO</code>.</li>' +
          '<li><b>Mở khóa 3 (Kiểm toán phần khí O₂ dư bằng Bảo toàn Khối lượng tách pha):</b> Xác nhận lượng <code>O₂</code> còn dư trong pha khí nặng đúng <code>1.60 g</code> để khép kín đẳng thức <code>7.20 + 6.40 = 12.00 + 1.60</code>.</li>' +
        '</ol>',
      solutions: [
        {
          tab: 'Cách 1: Thương số chất giới hạn ★',
          title: 'Xét thương số mol/hệ số để xác định chất hết – chất dư và tính trực tiếp sản phẩm MgO',
          bodyHtml:
            '<p><b>Bước 1 (Đổi dữ kiện khối lượng hai chất đầu sang số mol chuẩn):</b></p>' +
            '<ul>' +
              '<li>Số mol kim loại magie ban đầu: <code>n(Mg) = 7.20 g ÷ 24.0 g/mol = 0.300 mol</code>.</li>' +
              '<li>Số mol khí oxi nạp vào bình kín ban đầu: <code>n(O₂) = 6.40 g ÷ 32.0 g/mol = 0.200 mol</code>.</li>' +
              '<li>Phương trình hóa học đã cân bằng: <code>2Mg(r) + 1O₂(k)</code> ' + H.rxn('t°') + ' <code>2MgO(r)</code> (tỉ lệ hợp thức chuẩn <code>n(Mg) : n(O₂) : n(MgO) = 2 : 1 : 2</code>).</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Bài toán cho biết lượng ban đầu của cả hai chất tham gia <code>(0.300 mol Mg ; 0.200 mol O₂)</code> nên bắt buộc phải xét bài toán chất dư – chất hết.</p>' +

            '<p><b>Bước 2 (Lập thương số hợp thức T để tìm chất giới hạn phản ứng):</b> Chia số mol ban đầu của từng chất tham gia cho hệ số cân bằng tương ứng của chất đó trên phương trình hóa học:</p>' +
            '<div class="math-block">T(Mg) = ' + H.frac('n(Mg)', '2') + ' = ' + H.frac('0.300', '2') + ' = 0.150 &nbsp;&nbsp;&lt;&nbsp;&nbsp; T(O₂) = ' + H.frac('n(O₂)', '1') + ' = ' + H.frac('0.200', '1') + ' = 0.200</div>' +
            '<p>Vì <code>T(Mg) = 0.150 &lt; T(O₂) = 0.200</code> và đề cho phản ứng đốt cháy hoàn toàn, nên kim loại <b><code>Mg</code> phản ứng hết hoàn toàn</b> (chất giới hạn), còn khí <b><code>O₂</code> còn dư</b> sau phản ứng. Mọi đại lượng sản phẩm bắt buộc tính theo <code>Mg</code>!</p>' +
            '<p>✅ <b>Chốt Bước 2:</b> Xác định chính xác <code>Mg</code> là chất hết (tiến độ phản ứng tối đa <code>ξ = 0.150 mol</code>) và <code>O₂</code> là chất dư.</p>' +

            '<p><b>Bước 3 (Tính số mol và khối lượng bột trắng MgO theo chất giới hạn Mg):</b> Theo hệ số tỉ lượng <code>2 : 2</code> (tức <code>1 : 1</code>) giữa <code>Mg</code> và <code>MgO</code> (hoặc Bảo toàn nguyên tố Magie), ta có:</p>' +
            '<div class="math-block">n(MgO) = n(Mg<sub>phản ứng</sub>) = 0.300 mol ⟹ m(MgO) = 0.300 mol × 40.0 g/mol = 12.0 g</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Khối lượng bột trắng magie oxit <code>MgO</code> thu được bằng đúng <code>12.0 g</code> (<code>12 g</code>).</p>' +

            '<p><b>Bước 4 (Kiểm toán lượng O₂ dư &amp; Thử lại Định luật Bảo toàn Khối lượng toàn bình):</b></p>' +
            '<ul>' +
              '<li><b>Lượng khí oxi đã phản ứng và còn dư:</b> <code>n(O₂ pư) = 0.300 ÷ 2 = 0.150 mol</code> (<code>4.80 g</code>); suy ra <code>n(O₂ dư) = 0.200 − 0.150 = 0.050 mol</code> ứng với <code>m(O₂ dư) = 0.050 × 32.0 = 1.60 g</code>.</li>' +
              '<li><b>Đối chiếu tổng khối lượng bình kín:</b> <code>m(MgO rắn) + m(O₂ khí dư) = 12.00 + 1.60 = 13.60 g = 7.20 g + 6.40 g</code> (khớp tuyệt đối tổng khối lượng nạp vào ban đầu!).</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Đáp số <code>12 g</code> hoàn toàn nhất quán với cả tỉ lượng mol lẫn bảo toàn khối lượng hai pha rắn – khí.</p>'
        },
        {
          tab: 'Cách 2: Bảng 3 dòng & BTKL',
          title: 'Lập bảng tiến độ 3 dòng (Ban đầu – Phản ứng – Sau) kết hợp Bảo toàn khối lượng trừ khí dư',
          bodyHtml:
            '<p><b>Bước 1 (Thiết lập bảng tiến độ phản ứng 3 dòng chuẩn quốc tế ICE/BCA):</b></p>' +
            '<ul>' +
              '<li>Gọi <code>ξ</code> (<code>mol</code>) là độ tiến triển (số lần thực hiện phương trình gộp <code>2Mg + O₂ ⟶ 2MgO</code>). Sau phản ứng, số mol còn lại của <code>Mg</code> là <code>0.300 − 2ξ ≥ 0</code> và của <code>O₂</code> là <code>0.200 − ξ ≥ 0</code>.</li>' +
              '<li>Để cả hai số mol sau phản ứng không âm (<code>ξ ≤ 0.150</code> và <code>ξ ≤ 0.200</code>) và phản ứng đi đến hoàn toàn (ít nhất một chất bằng <code>0</code>), giá trị duy nhất là <code>ξ = min(0.150 ; 0.200) = 0.150 mol</code>.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Khóa độ tiến triển cực đại của phản ứng tại <code>ξ = 0.150 mol</code>.</p>' +

            '<p><b>Bước 2 (Điền đầy đủ thành phần vật chất trong bình kín tại thời điểm kết thúc):</b> Thay <code>ξ = 0.150 mol</code> vào ba dòng trạng thái của hệ:</p>' +
            '<ul>' +
              '<li>Dòng Ban đầu: <code>n(Mg)₀ = 0.300 mol (7.20 g)</code>; <code>n(O₂)₀ = 0.200 mol (6.40 g)</code>; <code>n(MgO)₀ = 0</code>.</li>' +
              '<li>Dòng Phản ứng: <code>Δn(Mg) = −0.300 mol</code>; <code>Δn(O₂) = −0.150 mol (4.80 g)</code>; <code>Δn(MgO) = +0.300 mol</code>.</li>' +
              '<li>Dòng Sau phản ứng: <code>n(Mg)<sub>dư</sub> = 0</code>; <code>n(O₂)<sub>dư</sub> = 0.200 − 0.150 = 0.050 mol</code> (nặng <code>0.050 × 32.0 = 1.60 g</code>); và <code>MgO</code> rắn.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 2:</b> Sau khi tắt lửa, trong bình kín chỉ tồn tại hai chất là bột rắn <code>MgO</code> và <code>1.60 g</code> khí <code>O₂</code> còn dư.</p>' +

            '<p><b>Bước 3 (Áp dụng Định luật Bảo toàn Khối lượng dạng đầy đủ có chất dư):</b> Viết phương trình bảo toàn tổng khối lượng toàn bình kín trước và sau khi đốt (hoặc chỉ tính cho phần thực sự tham gia phản ứng):</p>' +
            '<div class="math-block">m(Mg)<sub>đầu</sub> + m(O₂)<sub>đầu</sub> = m(MgO) + m(O₂)<sub>dư</sub> ⟹ m(MgO) = (7.20 + 6.40) − 1.60 = 13.60 − 1.60 = 12.0 g</div>' +
            '<p>(Hoặc viết theo phần thực phản ứng: <code>m(MgO) = m(Mg pư) + m(O₂ pư) = 7.20 g + 4.80 g = 12.0 g</code>).</p>' +
            '<p>✅ <b>Chốt Bước 3:</b> Thu được <code>m(MgO) = 12.0 g</code> và nhìn thấy tận mắt vì sao con số <code>13.60 g</code> bị thừa đúng <code>1.60 g</code> khí oxi dư.</p>' +

            '<p><b>Bước 4 (Giá trị thực chiến của Bảng 3 dòng trong các bài toán hỗn hợp sau phản ứng):</b></p>' +
            '<ul>' +
              '<li><b>Khi nào bắt buộc dùng Cách 2:</b> Khi đề bài hỏi tiếp áp suất khí còn lại trong bình sau khi làm nguội hoặc thành phần phần trăm hỗn hợp sau phản ứng, Bảng 3 dòng theo ẩn tiến độ <code>ξ</code> cung cấp toàn cảnh mọi chất còn dư không bao giờ bỏ sót.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Làm chủ kỹ thuật bảng tiến độ <code>ξ</code> và quy tắc áp dụng đúng Định luật Bảo toàn Khối lượng khi có chất dư.</p>'
        },
        {
          tab: 'Cách 3: Tỉ lệ hợp thức Proust',
          title: 'Giải trực tiếp trên thang khối lượng bằng Định luật Thành phần Không đổi Proust (Không cần đổi mol)',
          bodyHtml:
            '<p><b>Bước 1 (Xác lập tỉ số khối lượng hóa hợp bất biến giữa Mg và O trong MgO):</b></p>' +
            '<ul>' +
              '<li>Theo <b>Định luật Thành phần Không đổi của Joseph Proust (1799)</b>, hợp chất tinh khiết <code>MgO</code> dù điều chế bằng cách nào cũng luôn có tỉ lệ khối lượng kết hợp cố định giữa magie và oxi:</li>' +
            '</ul>' +
            '<div class="math-block">m(Mg) : m(O) : m(MgO) = 24.0 : 16.0 : 40.0 = 3 : 2 : 5</div>' +
            '<p>Ý nghĩa vật lí cực kỳ trực quan: cứ <code>3</code> phần khối lượng <code>Mg</code> cháy hết sẽ bắt giữ tối đa đúng <code>2</code> phần khối lượng <code>O</code> để sinh ra đúng <code>5</code> phần khối lượng bột <code>MgO</code>!</p>' +
            '<p>✅ <b>Chốt Bước 1:</b> Khóa bộ tỉ lệ vàng theo khối lượng <code>Mg : O : MgO = 3 : 2 : 5</code>.</p>' +

            '<p><b>Bước 2 (Kiểm tra ngưỡng bão hòa oxi trực tiếp bằng phép nhẩm tam suất gam):</b> Với toàn bộ <code>7.20 g Mg</code> đem đốt, lượng oxi tối đa mà <code>7.20 g Mg</code> có khả năng kết hợp được là:</p>' +
            '<div class="math-block">m(O<sub>cần tối đa</sub>) = 7.20 g × ' + H.frac('2', '3') + ' = 4.80 g</div>' +
            '<p>So sánh với lượng oxi nạp sẵn trong bình (<code>6.40 g &gt; 4.80 g</code>), ta thấy ngay oxi bị thừa <code>6.40 − 4.80 = 1.60 g</code> không có magie để ghép cặp, còn <code>7.20 g Mg</code> cháy hết sạch <code>100%</code>!</p>' +
            '<p>✅ <b>Chốt Bước 2:</b> Không cần đổi sang số mol vẫn chứng minh tức thì <code>Mg</code> hết và <code>O₂</code> dư <code>1.60 g</code>.</p>' +

            '<p><b>Bước 3 (Tính nhanh khối lượng sản phẩm MgO theo tỉ lệ 5/3):</b> Áp dụng tỉ lệ <code>m(MgO) : m(Mg) = 5 : 3</code> (hoặc cộng thẳng <code>7.20 g Mg + 4.80 g O</code> đã kết hợp):</p>' +
            '<div class="math-block">m(MgO) = 7.20 g × ' + H.frac('5', '3') + ' = 2.40 g × 5 = 12.0 g</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Tính nhẩm nguyên trong 5 giây thu được <code>m(MgO) = 12.0 g</code>.</p>' +

            '<p><b>Bước 4 (Tổng kết đối sánh 3 góc nhìn lịch sử – hiện đại của Hóa học Định lượng):</b></p>' +
            '<ul>' +
              '<li><b>Sự thống nhất:</b> Tỉ lệ khối lượng Proust <code>3 : 2 : 5</code> (Cách 3), bảng cân bằng Bảo toàn Khối lượng Lavoisier (Cách 2) và tỉ lượng số mol hiện đại (Cách 1) đều cho ra duy nhất <code>12.0 g MgO</code>.</li>' +
              '<li><b>Ứng dụng tốc độ:</b> Với các oxit quen thuộc như <code>MgO (3:2)</code>, <code>CuO (4:1)</code>, <code>CaO (5:2)</code>, <code>Fe₂O₃ (7:3)</code>, nhẩm tỉ lệ Proust là cách kiểm tra chéo đáp số nhanh vô địch!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Hoàn thiện trọn vẹn ba phương pháp kiểm định bài toán chất giới hạn kinh điển.</p>'
        }
      ],
      finalAnswerHtml: 'Khối lượng bột trắng magie oxit <code>MgO</code> thu được sau phản ứng là <code>12 g</code> (<code>12.0 g</code>, còn dư <code>1.60 g</code> khí <code>O₂</code>).',
      answerCalcHtml: '<code>T(Mg) = 0.30 ÷ 2 = 0.15 &lt; T(O₂) = 0.20 ÷ 1 = 0.20 ⟹ Mg hết, n(MgO) = n(Mg) = 0.30 mol ⟹ m(MgO) = 0.30 × 40.0 = 12.0 g</code>.',
      answerVerifyHtml: 'Lượng <code>O₂</code> phản ứng <code>0.15 mol × 32.0 = 4.80 g</code>, lượng <code>O₂</code> dư <code>6.40 − 4.80 = 1.60 g</code>; kiểm tra BTKL: <code>m(MgO) + m(O₂ dư) = 12.00 + 1.60 = 13.60 g = 7.20 + 6.40</code> (khớp 100%).',
      trapHtml:
        '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy chất dư – chất hết thường gặp</div>' +
        '<ul>' +
          '<li><b>Bẫy 1 (Áp dụng mù quáng BTKL cộng thẳng hai chất đầu 7.20 + 6.40 = 13.6 g):</b> Quên kiểm tra tỉ lệ hợp thức nên gộp luôn cả <code>1.60 g</code> khí <code>O₂</code> còn dư vào khối lượng chất rắn <code>MgO</code> (dẫn tới đáp số sai <code>13.6 g</code> — lỗi phổ biến số 1 ở học sinh lớp 7–8!).</li>' +
          '<li><b>Bẫy 2 (So sánh thô số mol 0.30 &gt; 0.20 mà không chia cho hệ số cân bằng):</b> Thấy <code>n(Mg) = 0.30 mol &gt; n(O₂) = 0.20 mol</code> liền kết luận nhầm <code>Mg</code> dư và tính <code>MgO</code> theo <code>O₂</code>: <code>2 × 0.20 × 40.0 = 16.0 g</code> (phi vật lí vì <code>16.0 g &gt; 13.6 g</code> tổng vật chất có trong bình!).</li>' +
          '<li><b>Bẫy 3 (Quên phân tử khí oxi là hai nguyên tử O₂ = 32 g/mol):</b> Chia nhầm <code>6.40 ÷ 16.0 = 0.40 mol</code> hoặc viết phương trình sai <code>Mg + O₂ ⟶ MgO₂</code>.</li>' +
        '</ul>',
      mindsetHtml: '<p><b>Nguyên tắc sắt đá:</b> Hễ đề bài cho dữ kiện định lượng của từ <b>2 chất tham gia trở lên</b>, phản xạ tự động trước mọi phép tính sản phẩm là lập thương số <code>Tᵢ = nᵢ ÷ aᵢ</code> và khoanh tròn giá trị <code>T<sub>min</sub></code>!</p>',

      exam2: {
        title: 'Hiệu Suất Tổng Hợp Khí Amoniac Khi Phối Trộn Lệch Tỉ Lệ Hợp Thức',
        exam: 'Đề Thi HSG Hóa THCS & EuChO / ÖChO Junior Prep',
        twistSummary: 'Phản ứng thuận nghịch tổng hợp Haber–Bosch có tỉ lệ nạp đầu lệch tỉ lệ hợp thức (2.00 mol N₂ : 4.50 mol H₂ ≠ 1 : 3), bắt buộc tính hiệu suất theo chất thiếu H₂.',
        answerUnit: '%',
        answerTolerance: { value: 60, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập hiệu suất phản ứng tổng hợp NH₃ (%)...',
        acceptedAnswers: ['60', '60.0', '60,0'],
        statementHtml:
          '<p>Nạp hỗn hợp gồm <code>2.00 mol</code> khí nitơ (<code>N₂</code>) và <code>4.50 mol</code> khí hiđro (<code>H₂</code>) vào một bình kín có chứa bột sắt làm xúc tác, sau đó đun nóng ở áp suất cao để thực hiện phản ứng tổng hợp amoniac thuận nghịch: <code>N₂(k) + 3H₂(k) ⇌ 2NH₃(k)</code>. Khi dừng phản ứng và phân tích hỗn hợp khí trong bình, người ta thu được đúng <code>1.80 mol</code> khí <code>NH₃</code>.</p>' +
          '<p>Tính hiệu suất của phản ứng tổng hợp <code>NH₃</code> trên (theo đơn vị <code>%</code>).</p>',
        hints: [
          'Khi hai chất tham gia không được nạp đúng tỉ lệ hệ số <code>1 : 3</code>, hiệu suất <code>H%</code> bắt buộc phải tính theo <b>chất thiếu</b> (chất sẽ hết trước giả sử phản ứng đạt <code>100%</code>)!',
          'So sánh hai thương số <code>n(N₂) ÷ 1 = 2.00</code> và <code>n(H₂) ÷ 3 = 4.50 ÷ 3 = 1.50</code>: chất nào là chất thiếu quyết định trần sản phẩm tối đa?',
          'Từ <code>1.80 mol NH₃</code> sinh ra, suy ngược lại số mol <code>H₂</code> đã phản ứng theo tỉ lệ <code>3 : 2</code> rồi chia cho <code>4.50 mol H₂</code> ban đầu.'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Hiệu suất phản ứng <code>H%</code> đo lường mức độ thực hiện so với <b>giới hạn tối đa mà hệ vật chất cho phép đạt tới</b> (ứng với <code>H = 100%</code>). Hãy kiểm tra điều gì xảy ra nếu tính nhầm hiệu suất theo <code>N₂</code>: giả sử phản ứng đạt <code>100%</code> theo <code>2.00 mol N₂</code> thì phải cần tới <code>3 × 2.00 = 6.00 mol H₂</code>, trong khi bình chỉ có <code>4.50 mol H₂</code> — tức ngay cả khi toàn bộ <code>H₂</code> biến sạch không còn một phân tử nào, hiệu suất tính theo <code>N₂</code> cũng chỉ chạm <code>75%</code> (vô nghĩa về mặt định nghĩa chuẩn hóa <code>100%</code>!). Do đó quy ước bất di bất dịch của Hóa học là: <b>hiệu suất luôn tính theo chất có thương số mol/hệ số nhỏ hơn</b> (hoặc lấy lượng sản phẩm thực tế chia cho lượng sản phẩm cực đại lý thuyết).</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Kiểm định thương số đầu vào để chọn chuẩn tính hiệu suất):</b> Lập <code>T(N₂) = 2.00 ÷ 1 = 2.00</code> và <code>T(H₂) = 4.50 ÷ 3 = 1.50</code>; vì <code>1.50 &lt; 2.00</code> nên <code>H₂</code> là chất giới hạn làm mốc <code>100%</code>.</li>' +
            '<li><b>Mở khóa 2 (Truy ngược số mol H₂ thực tế đã tiêu thụ từ sản phẩm NH₃):</b> Theo phương trình <code>N₂ + 3H₂ ⇌ 2NH₃</code>, cứ tạo ra <code>2 mol NH₃</code> cần tiêu thụ <code>3 mol H₂</code>, nên <code>n(H₂ pư) = 1.5 × n(NH₃)</code>.</li>' +
            '<li><b>Mở khóa 3 (Đối chiếu hai định nghĩa hiệu suất tương đương):</b> Kiểm tra tỉ số <code>n(H₂ pư) ÷ n(H₂ đầu)</code> phải trùng khít với tỉ số <code>n(NH₃ thực) ÷ n(NH₃ cực đại lý thuyết)</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (So sánh thương số hợp thức đầu vào để xác định chất làm chuẩn tính hiệu suất):</b></p>' +
          '<ul>' +
            '<li>Phương trình tổng hợp Haber–Bosch: <code>1N₂(k) + 3H₂(k)</code> ' + H.eqRxn('Fe, t°, p') + ' <code>2NH₃(k)</code>.</li>' +
            '<li>Xét thương số số mol ban đầu chia cho hệ số phương trình của hai chất khí nạp vào bình:</li>' +
          '</ul>' +
          '<div class="math-block">T(N₂) = ' + H.frac('2.00', '1') + ' = 2.00 &nbsp;&nbsp;&gt;&nbsp;&nbsp; T(H₂) = ' + H.frac('4.50', '3') + ' = 1.50</div>' +
          '<p>Giả sử phản ứng xảy ra hoàn toàn (<code>H = 100%</code>) thì <code>H₂</code> sẽ cạn kiệt trước trong khi <code>N₂</code> vẫn còn dư. Vì vậy hiệu suất phản ứng <b>bắt buộc phải tính theo chất thiếu là <code>H₂</code></b>.</p>' +
          '<p>✅ <b>Chốt Bước 1:</b> Khóa chất chuẩn tính hiệu suất là khí <code>H₂</code> (với <code>n(H₂)<sub>ban đầu</sub> = 4.50 mol</code>).</p>' +

          '<p><b>Bước 2 (Tính lượng khí H₂ thực tế đã tham gia phản ứng từ số mol NH₃ thu được):</b> Theo tỉ lệ hệ số hợp thức <code>n(H₂ pư) : n(NH₃) = 3 : 2</code> trên phương trình cân bằng, để sinh ra <code>1.80 mol NH₃</code> thì lượng <code>H₂</code> (và <code>N₂</code>) đã chuyển hóa thực tế là:</p>' +
          '<div class="math-block">n(H₂<sub>phản ứng</sub>) = ' + H.frac('3', '2') + ' × n(NH₃) = 1.5 × 1.80 mol = 2.70 mol</div>' +
          '<p>(Đi kèm lượng nitơ phản ứng là <code>n(N₂ pư) = 1.80 ÷ 2 = 0.90 mol &lt; 2.00 mol</code>).</p>' +
          '<p>✅ <b>Chốt Bước 2:</b> Đã có chính xác <code>2.70 mol H₂</code> và <code>0.90 mol N₂</code> tham gia phản ứng tạo thành <code>1.80 mol NH₃</code>.</p>' +

          '<p><b>Bước 3 (Tính hiệu suất phản ứng H% theo chất thiếu H₂):</b> Áp dụng công thức định nghĩa hiệu suất phản ứng:</p>' +
          '<div class="math-block">H = ' + H.frac('n(H₂<sub>phản ứng</sub>)', 'n(H₂<sub>ban đầu</sub>)') + ' × 100% = ' + H.frac('2.70 mol', '4.50 mol') + ' × 100% = 0.600 × 100% = 60.0%</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Hiệu suất phản ứng tổng hợp <code>NH₃</code> đạt đúng <code>60%</code> (<code>60.0%</code>).</p>' +

          '<p><b>Bước 4 (Kiểm toán toàn bộ thành phần hỗn hợp sau phản ứng &amp; Bảo toàn nguyên tố):</b></p>' +
          '<ul>' +
            '<li><b>Hỗn hợp khí lúc dừng phản ứng:</b> gồm <code>N₂ dư = 2.00 − 0.90 = 1.10 mol</code>, <code>H₂ dư = 4.50 − 2.70 = 1.80 mol</code> và <code>NH₃ = 1.80 mol</code>.</li>' +
            '<li><b>Bảo toàn nguyên tử N và H:</b> Tổng nguyên tử N sau = <code>2(1.10) + 1(1.80) = 4.00 mol = 2 × 2.00</code>; tổng nguyên tử H sau = <code>2(1.80) + 3(1.80) = 9.00 mol = 2 × 4.50</code> (khớp tuyệt đối 100%!).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Nghiệm <code>H = 60%</code> thỏa mãn chặt chẽ mọi phương trình bảo toàn nguyên tử và giới hạn hợp thức.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Tính sản lượng sản phẩm NH₃ cực đại lý thuyết giả sử H = 100%):</b> Vì <code>H₂</code> là chất giới hạn (<code>T(H₂) = 1.50 &lt; T(N₂) = 2.00</code>), nếu toàn bộ <code>4.50 mol H₂</code> chuyển hóa hết <code>100%</code> thì lượng <code>NH₃</code> tối đa có thể thu được về mặt lý thuyết là:</p>' +
          '<div class="math-block">n(NH₃)<sub>lý thuyết cực đại</sub> = ' + H.frac('2', '3') + ' × n(H₂<sub>ban đầu</sub>) = ' + H.frac('2', '3') + ' × 4.50 mol = 3.00 mol</div>' +
          '<p><b>Bước 2 (Lập tỉ số trực tiếp trên không gian sản phẩm NH₃):</b> Đem chia lượng sản phẩm thực tế thu được (<code>1.80 mol</code>) cho trần sản phẩm lý thuyết cực đại (<code>3.00 mol</code>):</p>' +
          '<div class="math-block">H = ' + H.frac('n(NH₃<sub>thực tế</sub>)', 'n(NH₃)<sub>lý thuyết cực đại</sub>') + ' × 100% = ' + H.frac('1.80 mol', '3.00 mol') + ' × 100% = 60.0%</div>' +
          '<p><b>Bước 3 (Ưu điểm tư duy sản phẩm cực đại):</b> Định nghĩa <code>H = Sản phẩm thực ÷ Sản phẩm cực đại lý thuyết</code> tự động đồng nhất mọi góc nhìn và giúp học sinh hiểu ngay bản chất vật lí: bình phản ứng đã hoàn thành được <code>1.80 ÷ 3.00 = 60%</code> chặng đường tối đa mà nguồn nguyên liệu cho phép!</p>',
        finalAnswerHtml: 'Hiệu suất của phản ứng tổng hợp <code>NH₃</code> bằng <code>60%</code> (tính theo chất thiếu <code>H₂</code>).',
        answerCalcHtml: '<code>T(H₂) = 4.50 ÷ 3 = 1.50 &lt; T(N₂) = 2.00 ÷ 1 ⟹ tính theo H₂: n(H₂ pư) = 1.5 × 1.80 = 2.70 mol ⟹ H = (2.70 ÷ 4.50) × 100% = 60.0%</code>.',
        answerVerifyHtml: 'Trần sản phẩm cực đại <code>n(NH₃)max = (2/3) × 4.50 = 3.00 mol</code>; đối chiếu <code>H = 1.80 ÷ 3.00 × 100% = 60.0%</code> (trùng khít 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy tính hiệu suất tổng hợp amoniac của Bài 2</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Tính nhầm hiệu suất theo chất dư N₂):</b> Thấy con số <code>2.00 mol N₂</code> nhỏ hơn <code>4.50 mol H₂</code> liền tưởng nhầm <code>N₂</code> là chất thiếu, rồi tính <code>H = (0.90 ÷ 2.00) × 100% = 45%</code> (dẫn tới đáp số sai <code>45%</code>!). Luôn phải chia số mol cho hệ số cân bằng <code>1</code> và <code>3</code> trước khi kết luận chất thiếu!</li>' +
            '<li><b>Bẫy 2 (Đảo ngược hệ số tỉ lượng 2 : 3 giữa NH₃ và H₂):</b> Tính nhầm <code>n(H₂ pư) = (2 ÷ 3) × 1.80 = 1.20 mol</code> thay vì nhân <code>3 ÷ 2</code>, dẫn tới đáp số sai <code>1.20 ÷ 4.50 × 100% = 26.7%</code>.</li>' +
            '<li><b>Bẫy 3 (Lấy số mol sản phẩm chia thẳng cho tổng số mol hỗn hợp đầu):</b> Chia vô căn cứ <code>1.80 ÷ (2.00 + 4.50) × 100% = 27.7%</code> mà không qua phương trình hóa học.</li>' +
          '</ul>'
      },

      exam3: {
        title: 'Dây Chuyền Ba Công Đoạn Sản Xuất Dung Dịch H₂SO₄ 98% Từ Quặng Pirit',
        exam: 'Đề Tuyển Sinh Chuyên Hóa Cơ Sở & Hóa Học Công Nghiệp Châu Âu',
        twistSummary: 'Kết hợp đồng thời 4 mắt xích công nghiệp: độ tinh khiết quặng 80%, hệ số bảo toàn 2 nguyên tử S trong FeS₂, tích hiệu suất 3 công đoạn nối tiếp (H₁·H₂·H₃) và nồng độ dung dịch axit 98%.',
        answerUnit: 'kg',
        answerTolerance: { value: 114, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập khối lượng dung dịch H₂SO₄ 98% (kg)...',
        acceptedAnswers: ['114', '114.0', '114,0'],
        statementHtml:
          '<p>Trong nhà máy hóa chất, từ <code>150 kg</code> quặng pirit sắt tự nhiên chứa <code>80.0%</code> khối lượng <code>FeS₂</code> nguyên chất (cho <code>Fe = 56, S = 32</code> nên <code>M = 120.0 g/mol</code>, phần còn lại <code>20.0%</code> là tạp chất đất đá trơ không chứa lưu huỳnh), người ta sản xuất axit sunfuric qua ba công đoạn nối tiếp nhau (<code>FeS₂ ⟶ 2SO₂ ⟶ 2SO₃ ⟶ 2H₂SO₄</code>) với hiệu suất thực tế của từng công đoạn lần lượt là <code>H₁ = 80.0%</code> (lò đốt pirit), <code>H₂ = 75.0%</code> (tháp tiếp xúc <code>V₂O₅</code>) và <code>H₃ = 95.0%</code> (tháp hấp thụ).</p>' +
          '<p>Tính khối lượng dung dịch <code>H₂SO₄ 98.0%</code> tối đa điều chế được từ mẻ quặng trên (theo đơn vị <code>kg</code>, biết <code>H = 1, O = 16</code>).</p>',
        hints: [
          'Lọc bỏ tạp chất trước: trong <code>150 kg</code> quặng chứa <code>80.0% FeS₂</code> có bao nhiêu kilôgam (và bao nhiêu <code>kmol</code>) <code>FeS₂</code> nguyên chất?',
          'Nhìn kỹ chỉ số chân của lưu huỳnh trong <code>FeS₂</code>: theo Bảo toàn nguyên tố Lưu huỳnh, <code>1 kmol FeS₂</code> sinh ra tối đa <b><code>2 kmol</code></b> <code>H₂SO₄</code> lý thuyết!',
          'Với dây chuyền nối tiếp, hiệu suất tổng bằng <b>tích</b> các hiệu suất thành phần (<code>H = 0.80 × 0.75 × 0.95</code>); cuối cùng nhớ chia khối lượng chất tan <code>H₂SO₄</code> nguyên chất cho <code>0.980</code> để ra khối lượng <b>dung dịch <code>98.0%</code></b>!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Bài toán mô phỏng trung thực một bài kiểm toán vật chất của kỹ sư công nghệ hóa học trên dây chuyền tiếp xúc sản xuất "máu của nền công nghiệp" <code>H₂SO₄</code>. Bốn sai lầm trực chờ ở từng khúc quanh là: (1) quên lọc <code>20%</code> đất đá trơ ở đầu vào, (2) quên hệ số nhân <code>2</code> khi đi từ <code>FeS₂</code> sang <code>H₂SO₄</code>, (3) lấy trung bình cộng hoặc cộng hiệu suất thay vì <b>nhân tích</b> <code>H₁ × H₂ × H₃</code> cho các quá trình nối tiếp, và (4) dừng lại ở khối lượng chất tan <code>H₂SO₄</code> nguyên chất mà quên quy ra khối lượng <b>dung dịch thương phẩm <code>98.0%</code></b> (nơi con số <code>M = 98.0</code> và <code>C% = 98.0%</code> triệt tiêu nhau đẹp như mơ!).</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Dùng đơn vị kilômol kmol đồng bộ trực tiếp với kilôgam kg):</b> Vì <code>1 kmol = 1000 mol</code> có khối lượng tính bằng <code>kg</code> trùng khít trị số <code>M (g/mol)</code>, nên <code>120.0 kg FeS₂</code> chính là <code>1.00 kmol FeS₂</code> tròn trịa, không cần nhân chia <code>10³</code> rườm rà!</li>' +
            '<li><b>Mở khóa 2 (Nhân chuỗi bảo toàn nguyên tố S với tích hiệu suất nối tiếp):</b> Sơ đồ bảo toàn nguyên tử S cho <code>1 FeS₂ ⟶ 2 H₂SO₄</code>; qua 3 mắt xích nối tiếp, lượng <code>H₂SO₄</code> thực thu bằng lượng lý thuyết nhân với <code>0.800 × 0.750 × 0.950 = 0.570</code>.</li>' +
            '<li><b>Mở khóa 3 (Triệt tiêu đối xứng M = 98.0 và C% = 98.0%):</b> Khi chuyển từ số <code>kmol H₂SO₄</code> sang khối lượng dung dịch <code>98.0%</code>, biểu thức <code>(n × 98.0) ÷ 0.980</code> rút gọn thành <code>n × 100.0 kg</code> cực gọn.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Tách khối lượng FeS₂ nguyên chất &amp; Đổi sang đơn vị kilômol kmol):</b></p>' +
          '<ul>' +
            '<li>Khối lượng pirit sắt <code>FeS₂</code> nguyên chất có trong <code>150.0 kg</code> quặng (độ tinh khiết <code>80.0%</code>) là:</li>' +
          '</ul>' +
          '<div class="math-block">m(FeS₂) = 150.0 kg × ' + H.frac('80.0', '100') + ' = 120.0 kg</div>' +
          '<ul>' +
            '<li>Với <code>M(FeS₂) = 56.0 + 2 × 32.0 = 120.0 kg/kmol</code> (<code>120.0 g/mol</code>), số kilômol <code>FeS₂</code> nguyên chất đưa vào lò đốt là: <code>n(FeS₂) = 120.0 kg ÷ 120.0 kg/kmol = 1.00 kmol</code>.</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 1:</b> Đầu vào thực chất của dây chuyền là đúng <code>1.00 kmol FeS₂</code> nguyên chất (chứa <code>2.00 kmol</code> nguyên tử lưu huỳnh).</p>' +

          '<p><b>Bước 2 (Tính lượng sản phẩm qua tuần tự 3 công đoạn nối tiếp có hiệu suất H₁, H₂, H₃):</b> Theo các phương trình công nghiệp đã bảo toàn lưu huỳnh:</p>' +
          '<ul>' +
            '<li><b>Công đoạn 1 (Đốt pirit <code>4FeS₂ + 11O₂ ⟶ 2Fe₂O₃ + 8SO₂</code>, hiệu suất <code>H₁ = 80.0%</code>):</b><br><code>n(SO₂) = 2 × n(FeS₂) × H₁ = 2 × 1.00 × 0.800 = 1.60 kmol</code>.</li>' +
            '<li><b>Công đoạn 2 (Oxi hóa xúc tác <code>2SO₂ + O₂ ⇌ 2SO₃</code>, hiệu suất <code>H₂ = 75.0%</code>):</b><br><code>n(SO₃) = n(SO₂) × H₂ = 1.60 × 0.750 = 1.20 kmol</code>.</li>' +
            '<li><b>Công đoạn 3 (Hấp thụ tạo axit <code>SO₃ + H₂O ⟶ H₂SO₄</code>, hiệu suất <code>H₃ = 95.0%</code>):</b><br><code>n(H₂SO₄) = n(SO₃) × H₃ = 1.20 × 0.950 = 1.14 kmol</code>.</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 2:</b> Toàn dây chuyền 3 bậc (hiệu suất tổng hợp <code>H<sub>tổng</sub> = 0.80 × 0.75 × 0.95 = 57.0%</code>) thu được <code>1.14 kmol H₂SO₄</code> nguyên chất.</p>' +

          '<p><b>Bước 3 (Tính khối lượng chất tan H₂SO₄ và khối lượng dung dịch H₂SO₄ 98.0%):</b> Với khối lượng mol <code>M(H₂SO₄) = 2 × 1.0 + 32.0 + 4 × 16.0 = 98.0 kg/kmol</code>, ta tính khối lượng chất tan và quy ra khối lượng dung dịch thương phẩm <code>C% = 98.0%</code>:</p>' +
          '<div class="math-block">m<sub>ct</sub>(H₂SO₄) = 1.14 kmol × 98.0 kg/kmol = 111.72 kg</div>' +
          '<div class="math-block">m<sub>dd</sub>(H₂SO₄ 98.0%) = ' + H.frac('m<sub>ct</sub> × 100%', '98.0%') + ' = ' + H.frac('1.14 × 98.0', '0.980') + ' = 1.14 × 100.0 = 114.0 kg</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Khối lượng dung dịch <code>H₂SO₄ 98.0%</code> tối đa điều chế được bằng đúng <code>114 kg</code> (<code>114.0 kg</code>).</p>' +

          '<p><b>Bước 4 (Kiểm tra giới hạn bảo toàn lưu huỳnh &amp; Ý nghĩa con số thực tế):</b></p>' +
          '<ul>' +
            '<li><b>Kiểm tra trần lý thuyết 100%:</b> Nếu cả 3 công đoạn đều đạt <code>100%</code> thì <code>1.00 kmol FeS₂</code> tạo <code>2.00 kmol H₂SO₄</code> ứng với <code>200.0 kg</code> dung dịch <code>98.0%</code>; với hiệu suất gộp <code>57.0%</code>, khối lượng thu được là <code>200.0 × 57.0% = 114.0 kg</code> (khớp 100%!).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Đáp số <code>114 kg</code> được kiểm chứng chéo từ cả lộ trình từng tháp lẫn hiệu suất gộp toàn nhà máy.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Viết sơ đồ Bảo toàn nguyên tố Lưu huỳnh gộp một bước duy nhất):</b> Bỏ qua toàn bộ các phương trình trung gian, chỉ cần đếm số nguyên tử <code>S</code> ở đầu vào <code>FeS₂</code> (có <code>2 S</code>) và đầu ra <code>H₂SO₄</code> (có <code>1 S</code>) để viết sơ đồ hợp thức tổng quát kèm hiệu suất dây chuyền <code>H<sub>chuỗi</sub> = H₁ × H₂ × H₃</code>:</p>' +
          '<div class="math-block">FeS₂ &nbsp;(120 kg) &nbsp;' + H.rxn('H = H₁·H₂·H₃') + '&nbsp; 2 H₂SO₄ &nbsp;(2 × 98 kg chất tan ≡ 200 kg dd 98%)</div>' +
          '<p><b>Bước 2 (Thiết lập công thức 1 dòng và khử trực tiếp cặp thừa số 120 và 98):</b> Ghép toàn bộ chuỗi chuyển đổi vào một phân thức duy nhất để các hằng số tự triệt tiêu trước khi bấm máy:</p>' +
          '<div class="math-block">m<sub>dd</sub> = 150 × 0.800 × ' + H.frac('2 × 98.0', '120.0 × 0.980') + ' × (0.800 × 0.750 × 0.950) = 1.00 × 200.0 × 0.570 = 114.0 kg</div>' +
          '<p><b>Bước 3 (Bí quyết phòng thi Chuyên Hóa):</b> Hễ gặp cặp <code>H₂SO₄ (M = 98)</code> đi với nồng độ <code>98%</code>, hãy nhớ ngay quy tắc vàng: <b><code>1 mol H₂SO₄</code> luôn tạo ra đúng <code>100 g</code> dung dịch <code>H₂SO₄ 98%</code></b> (và <code>1 kmol H₂SO₄</code> luôn tạo ra đúng <code>100 kg</code> dung dịch <code>98%</code>)!</p>',
        finalAnswerHtml: 'Khối lượng dung dịch <code>H₂SO₄ 98.0%</code> tối đa điều chế được là <code>114 kg</code>.',
        answerCalcHtml: '<code>n(FeS₂) = (150 × 80%) ÷ 120 = 1.00 kmol ⟹ n(H₂SO₄) = 2 × 1.00 × (0.80 × 0.75 × 0.95) = 1.14 kmol ⟹ m(dd 98%) = 1.14 × 98 ÷ 0.98 = 114 kg</code>.',
        answerVerifyHtml: 'Trong <code>114.0 kg</code> dung dịch <code>98.0%</code> có <code>111.72 kg H₂SO₄ = 1.14 kmol S</code>, bằng đúng <code>57.0%</code> của <code>2.00 kmol S</code> nằm trong <code>120.0 kg FeS₂</code> đầu vào (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy dây chuyền sản xuất H₂SO₄ trong đề thi Chuyên</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Quên hệ số 2 của nguyên tố lưu huỳnh trong pirit FeS₂):</b> Viết sơ đồ sai <code>FeS₂ ⟶ H₂SO₄</code> tỉ lệ <code>1 : 1</code> thay vì <code>1 : 2</code>, làm kết quả tụt mất một nửa (dẫn tới đáp số sai <code>57 kg</code>).</li>' +
            '<li><b>Bẫy 2 (Nhân nhầm thay vì chia cho nồng độ 98.0% ở bước cuối):</b> Tính đúng khối lượng chất tan <code>m(H₂SO₄) = 111.72 kg</code> rồi điền luôn <code>111.72</code>, hoặc lấy <code>111.72 × 0.98 = 109.49 kg</code>! Khối lượng dung dịch (chất tan + nước) bắt buộc phải <b>lớn hơn</b> khối lượng chất tan (<code>114.0 kg &gt; 111.72 kg</code>).</li>' +
            '<li><b>Bẫy 3 (Cộng hoặc lấy trung bình cộng hiệu suất 3 giai đoạn nối tiếp):</b> Lấy <code>(80% + 75% + 95%) ÷ 3 = 83.33%</code> thay vì nhân tích <code>0.80 × 0.75 × 0.95 = 57.0%</code> (dẫn tới đáp số sai <code>166.7 kg</code>).</li>' +
          '</ul>'
      },

      exam4: {
        title: 'Nung Hỗn Hợp Bột Sắt – Lưu Huỳnh Không Hoàn Toàn & Tỉ Khối Khí Thoát Ra',
        exam: 'Đề Thi HSG Tỉnh & Olympic Hóa Học THCS Nâng Cao',
        twistSummary: 'Phản ứng rắn–rắn không hoàn toàn để lại hỗn hợp 3 chất rắn (FeS, Fe dư, S dư); khi hòa tan vào HCl dư, bất biến tổng số mol khí n(H₂) + n(H₂S) = n(Fe đầu) giải khóa hiệu suất ngay từ tỉ khối khí!',
        answerUnit: '%',
        answerTolerance: { value: 75, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập hiệu suất phản ứng nung Fe + S (%)...',
        acceptedAnswers: ['75', '75.0', '75,0'],
        statementHtml:
          '<p>Trộn thật đều <code>11.2 g</code> bột sắt mịn (<code>Fe = 56.0 g/mol</code>, tức <code>0.20 mol</code>) với <code>9.60 g</code> bột lưu huỳnh (<code>S = 32.0 g/mol</code>, tức <code>0.30 mol</code>) rồi đun nóng một thời gian trong bình kín không có không khí để thực hiện phản ứng <code>Fe + S ⟶ FeS</code>. Sau khi để nguội, đem toàn bộ hỗn hợp rắn thu được hòa tan hoàn toàn vào lượng dư dung dịch axit <code>HCl</code>, thấy thoát ra hỗn hợp khí <code>X</code> (gồm <code>H₂</code> và <code>H₂S</code>) có tỉ khối đối với <code>H₂</code> bằng <code>13.0</code> (tức khối lượng mol trung bình <code>M̄ = 26.0 g/mol</code>, cho <code>H = 1.0</code>).</p>' +
          '<p>Tính hiệu suất của phản ứng nung giữa <code>Fe</code> và <code>S</code> (theo đơn vị <code>%</code>).</p>',
        hints: [
          'Trong phản ứng <code>Fe + S ⟶ FeS</code> (tỉ lệ <code>1 : 1</code>), ban đầu có <code>0.20 mol Fe</code> và <code>0.30 mol S</code> nên hiệu suất bắt buộc phải tính theo chất thiếu là <code>Fe</code>!',
          'Khi cho hỗn hợp rắn sau nung (<code>FeS</code>, <code>Fe dư</code>, <code>S dư</code>) vào dung dịch <code>HCl</code> dư: lưu huỳnh <code>S dư</code> không tan và không sinh khí, còn mỗi mol <code>Fe dư</code> sinh <code>1 mol H₂</code> và mỗi mol <code>FeS</code> sinh <code>1 mol H₂S</code>.',
          'Chú ý tính chất vàng: tỉ lệ số mol <code>n(H₂S) : n(H₂)</code> trong hỗn hợp khí <code>X</code> bằng đúng tỉ lệ <code>n(Fe phản ứng) : n(Fe dư)</code>! Dùng đường chéo cho <code>H₂ (2)</code> và <code>H₂S (34)</code> với <code>M̄ = 26</code> là ra ngay hiệu suất!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán mẫu mực phô diễn vẻ đẹp của <b>tư duy bất biến nguyên tố</b> trong Hóa học Olympiad. Thoạt nhìn, hỗn hợp rắn sau khi nung không hoàn toàn rất rối vì chứa tới 3 chất rắn (<code>FeS</code> mới sinh, <code>Fe</code> còn dư, <code>S</code> còn dư). Nhưng khi thả vào dung dịch <code>HCl</code> dư, bột <code>S</code> dư hoàn toàn trơ nằm dưới đáy cốc, chỉ có hai hợp phần chứa sắt lên tiếng: mỗi nguyên tử <code>Fe</code> chưa kịp phản ứng với lưu huỳnh sẽ nhường <code>2e</code> tạo <code>1</code> phân tử <code>H₂</code> (<code>M = 2</code>), còn mỗi nguyên tử <code>Fe</code> đã kết đôi thành <code>FeS</code> sẽ trao đổi ion tạo <code>1</code> phân tử <code>H₂S</code> (<code>M = 34</code>). Nghĩa là <b>mỗi nguyên tử <code>Fe</code> ban đầu luôn biến thành đúng <code>1</code> phân tử khí trong <code>X</code></b>, và phần trăm số mol <code>H₂S</code> trong khí <code>X</code> chính là phần trăm số nguyên tử <code>Fe</code> đã hóa hợp với lưu huỳnh — tức bằng đúng hiệu suất nung <code>H%</code>!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Chọn chất chuẩn tính hiệu suất nung):</b> Với <code>n(Fe) = 0.20 mol &lt; n(S) = 0.30 mol</code> và tỉ lệ phản ứng <code>1 : 1</code>, sắt <code>Fe</code> là chất thiếu làm chuẩn tính hiệu suất: <code>H = [n(Fe pư) ÷ 0.20] × 100%</code>.</li>' +
            '<li><b>Mở khóa 2 (Thiết lập song ánh 1–1 giữa trạng thái của Fe và hai khí H₂S, H₂):</b> Đặt <code>n(Fe pư) = x</code> (<code>mol</code>) thì <code>n(FeS) = x ⟹ n(H₂S) = x</code>, còn <code>n(Fe dư) = 0.20 − x ⟹ n(H₂) = 0.20 − x</code>; tổng số mol khí luôn bất biến <code>n(X) = 0.20 mol</code>.</li>' +
            '<li><b>Mở khóa 3 (Giải x từ khối lượng mol trung bình M̄ = 26.0 g/mol):</b> Thay <code>M(H₂) = 2.0</code>, <code>M(H₂S) = 34.0</code> và <code>M̄(X) = 13.0 × 2.0 = 26.0 g/mol</code> để chốt ngay <code>x</code> và <code>H%</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Xác định chất thiếu tính hiệu suất &amp; Đặt ẩn số mol Fe phản ứng):</b></p>' +
          '<ul>' +
            '<li>Số mol ban đầu: <code>n(Fe)₀ = 11.2 ÷ 56.0 = 0.200 mol</code>; <code>n(S)₀ = 9.60 ÷ 32.0 = 0.300 mol</code>.</li>' +
            '<li>Phản ứng nung trong bình kín: <code>Fe + S</code> ' + H.rxn('t°') + ' <code>FeS</code> (tỉ lệ mol <code>1 : 1</code>). Vì <code>0.200 &lt; 0.300</code> nên <b><code>Fe</code> là chất thiếu</b>, hiệu suất phản ứng phải tính theo <code>Fe</code>.</li>' +
            '<li>Gọi <code>x</code> (<code>mol</code>, <code>0 &lt; x &lt; 0.200</code>) là số mol <code>Fe</code> đã tham gia phản ứng nung. Hỗn hợp rắn sau nung gồm: <code>x mol FeS</code>, <code>(0.200 − x) mol Fe dư</code> và <code>(0.300 − x) mol S dư</code>.</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 1:</b> Quy toàn bộ thành phần rắn sau nung về một ẩn <code>x = n(Fe pư)</code> và xác định công thức hiệu suất <code>H = (x ÷ 0.200) × 100%</code>.</p>' +

          '<p><b>Bước 2 (Viết các phản ứng với HCl dư &amp; Chứng minh bất biến tổng số mol khí X):</b> Khi cho hỗn hợp rắn vào lượng dư dung dịch <code>HCl</code>, bột lưu huỳnh <code>S</code> dư không phản ứng, chỉ có <code>Fe</code> dư và <code>FeS</code> tan hết sinh ra hỗn hợp khí <code>X</code>:</p>' +
          '<ul>' +
            '<li><code>Fe<sub>dư</sub> + 2HCl ⟶ FeCl₂ + H₂↑</code> &nbsp;⟹&nbsp; <code>n(H₂) = n(Fe<sub>dư</sub>) = 0.200 − x</code> (<code>mol</code>, <code>M = 2.0 g/mol</code>).</li>' +
            '<li><code>FeS + 2HCl ⟶ FeCl₂ + H₂S↑</code> &nbsp;⟹&nbsp; <code>n(H₂S) = n(FeS) = x</code> (<code>mol</code>, <code>M = 34.0 g/mol</code>).</li>' +
          '</ul>' +
          '<p>Cộng hai lượng khí lại, ta thu được tổng số mol hỗn hợp khí <code>X</code> hoàn toàn không phụ thuộc vào <code>x</code>:</p>' +
          '<div class="math-block">n(X) = n(H₂) + n(H₂S) = (0.200 − x) + x = 0.200 mol</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Hỗn hợp khí <code>X</code> có tổng số mol cố định <code>0.200 mol</code>, gồm <code>(0.200 − x) mol H₂</code> và <code>x mol H₂S</code>.</p>' +

          '<p><b>Bước 3 (Lập phương trình khối lượng hỗn hợp khí X từ tỉ khối d = 13.0 &amp; Tính hiệu suất H):</b> Khối lượng mol trung bình của hỗn hợp khí <code>X</code> là <code>M̄(X) = d<sub>X/H₂</sub> × M(H₂) = 13.0 × 2.0 = 26.0 g/mol</code>, nên tổng khối lượng khí <code>X</code> bằng <code>m(X) = 0.200 × 26.0 = 5.20 g</code>. Mặt khác cộng khối lượng từng khí:</p>' +
          '<div class="math-block">2.0 × (0.200 − x) + 34.0 × x = 5.20 ⟹ 0.40 + 32.0x = 5.20 ⟹ 32.0x = 4.80 ⟹ x = ' + H.frac('4.80', '32.0') + ' = 0.150 mol</div>' +
          '<p>Thay <code>x = 0.150 mol</code> vào biểu thức hiệu suất tính theo chất thiếu <code>Fe</code>:</p>' +
          '<div class="math-block">H = ' + H.frac('n(Fe<sub>phản ứng</sub>)', 'n(Fe<sub>ban đầu</sub>)') + ' × 100% = ' + H.frac('0.150 mol', '0.200 mol') + ' × 100% = 75.0%</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Giải được <code>x = 0.150 mol</code> và hiệu suất phản ứng nung đạt chính xác <code>75%</code> (<code>75.0%</code>).</p>' +

          '<p><b>Bước 4 (Thử lại toàn trình từ hỗn hợp rắn đến tỉ khối khí &amp; Kết luận):</b></p>' +
          '<ul>' +
            '<li><b>Thử lại hỗn hợp khí X:</b> Với <code>H = 75%</code>, có <code>0.150 mol FeS</code> sinh <code>0.150 mol H₂S</code> và <code>0.050 mol Fe dư</code> sinh <code>0.050 mol H₂</code> (còn lại <code>0.150 mol S dư = 4.80 g</code> kết tủa vàng không tan); tính lại <code>M̄(X) = (0.050 × 2 + 0.150 × 34) ÷ 0.200 = 5.20 ÷ 0.200 = 26.0 g/mol ⟹ d<sub>X/H₂</sub> = 13.0</code> (khớp tuyệt đối 100%).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Nghiệm <code>H = 75%</code> khép kín hoàn hảo cả cân bằng rắn lẫn tỉ khối pha khí.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Đồng nhất hiệu suất nung của Fe với phần trăm số mol H₂S trong khí X):</b> Vì <code>n(H₂S) = n(Fe pư)</code> và <code>n(H₂) + n(H₂S) = n(Fe đầu)</code>, nên tỉ số hiệu suất <code>H = n(Fe pư) ÷ n(Fe đầu)</code> bằng đúng <b>phần mol của khí <code>H₂S</code></b> trong hỗn hợp khí <code>X</code> — nghĩa là kết quả hoàn toàn không cần dùng tới con số <code>11.2 g</code> cụ thể miễn là <code>Fe</code> vẫn là chất thiếu so với <code>S</code>!</p>' +
          '<p><b>Bước 2 (Tách phân tử H₂S = H₂ + S hoặc dùng đòn bẩy đường chéo tính thẳng H%):</b> Nhìn cấu tạo <code>H₂S (34)</code> chính là một phân tử <code>H₂ (2)</code> cõng thêm <code>1</code> nguyên tử <code>S (32)</code>! Phần khối lượng mol trung bình dôi thêm so với <code>H₂</code> thuần chất là <code>ΔM̄ = 26.0 − 2.0 = 24.0 g/mol</code> hoàn toàn do nguyên tử <code>S</code> đóng góp, suy ra ngay tỉ lệ phân tử khí có cõng lưu huỳnh:</p>' +
          '<div class="math-block">H = %n(H₂S) = ' + H.frac('M̄(X) − M(H₂)', 'M(H₂S) − M(H₂)') + ' × 100% = ' + H.frac('26.0 − 2.0', '34.0 − 2.0') + ' × 100% = ' + H.frac('24.0', '32.0') + ' × 100% = 75.0%</div>' +
          '<p><b>Bước 3 (Đẳng cấp Olympiad của Cách 2):</b> Kỹ thuật "tách lõi phân tử <code>H₂</code> chung" giúp nhẩm ra <code>(26 − 2) ÷ 32 = 24 ÷ 32 = 75%</code> chỉ trong 4 giây đồng hồ! (Vẫn luôn nhớ bước kiểm tra đầu bài <code>0.20 mol Fe &lt; 0.30 mol S</code> để chắc chắn <code>Fe</code> là chất thiếu; nếu ngược lại <code>S</code> là chất thiếu thì phải lấy <code>n(H₂S)</code> chia cho <code>n(S đầu)</code>!).</p>',
        finalAnswerHtml: 'Hiệu suất của phản ứng nung giữa <code>Fe</code> và <code>S</code> đạt chính xác <code>75%</code>.',
        answerCalcHtml: '<code>M̄(X) = 13.0 × 2.0 = 26.0 g/mol ⟹ n(H₂S) ÷ n(X) = (26.0 − 2.0) ÷ (34.0 − 2.0) = 24 ÷ 32 = 0.75; vì n(Fe) = 0.20 &lt; n(S) = 0.30 nên H = 75.0%</code>.',
        answerVerifyHtml: '<code>x = 0.15 mol FeS</code> và <code>0.05 mol Fe dư</code> tạo <code>0.15 mol H₂S + 0.05 mol H₂</code>, cho <code>d(X/H₂) = (0.15 × 34 + 0.05 × 2) ÷ (0.20 × 2) = 5.2 ÷ 0.4 = 13.0</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy chết người của Bài 4 (Nung Fe + S không hoàn toàn)</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Tính nhầm hiệu suất theo chất dư S thay vì chất thiếu Fe):</b> Giải rất đúng số mol phản ứng <code>x = 0.150 mol</code> nhưng cuối cùng lại đem chia cho <code>n(S đầu) = 0.300 mol</code> (dẫn tới đáp số sai <code>0.150 ÷ 0.300 × 100% = 50%</code>!).</li>' +
            '<li><b>Bẫy 2 (Tưởng nhầm bột lưu huỳnh S dư cũng tan trong HCl sinh khí H₂S):</b> Bột <code>S</code> đơn chất hoàn toàn không phản ứng với dung dịch <code>HCl</code>; chỉ có ion sunfua trong muối <code>FeS</code> mới phản ứng trao đổi tạo khí <code>H₂S↑</code>.</li>' +
            '<li><b>Bẫy 3 (Quên nhân 2 khi đổi tỉ khối đối với H₂ sang khối lượng mol trung bình M̄):</b> Lấy thẳng <code>M̄ = 13.0 g/mol</code> thay vì <code>13.0 × 2.0 = 26.0 g/mol</code> (dẫn tới <code>(13 − 2) ÷ 32 = 34.375%</code> sai hoàn toàn).</li>' +
          '</ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 111: ĐỒ THỊ CHUYỂN THỂ RẮN–LỎNG–KHÍ (NHIỆT ẨN) & ĐỊNH LUẬT KHUẾCH TÁN GRAHAM
       ====================================================================== */
    {
      id: 111,
      grade: 1,
      domain: 'phys',
      curriculumRank: 4,
      traditions: ['uk_eu', 'us', 'asia'],
      topic: 'Chuyên đề 11: Đồ Thị Chuyển Thể Rắn–Lỏng–Khí (Nhiệt Ẩn) & Định Luật Khuếch Tán Graham',
      shortTitle: 'Đồ Thị Chuyển Thể Rắn–Lỏng–Khí (Nhiệt Ẩn) & Định Luật Khuếch Tán Graham',
      title: 'Thí Nghiệm Vòng Khói Trắng NH₄Cl Trong Ống Thủy Tinh (Định Luật Graham)',
      exam: 'UK GCSE / RSC Junior, USNCO Local & IJSO Physical Science',
      stars: 3,
      vizId: 'chem_111_phase_diff',
      vizTitle: 'Ống Khuếch Tán Khói Trắng NH₄Cl & Đường Cong Gia Nhiệt Bậc Thang Nước',
      vizGuideHtml: 'Kéo thanh trượt thời gian khuếch tán hoặc nhiệt lượng cung cấp để quan sát vị trí gặp nhau của hai luồng phân tử NH₃ – HCl và các thềm nhiệt ẩn chuyển thể.',
      answerUnit: 'cm',
      answerTolerance: { value: 59.44, relTol: 0.005, absTol: 0.15 },
      answerPlaceholder: 'Nhập khoảng cách từ đầu A đến vòng khói trắng (cm)...',
      acceptedAnswers: ['59.4', '59,4', '59.44', '59,44'],
      statementHtml:
        '<p>Trong thí nghiệm kinh điển kiểm chứng thuyết động học phân tử khí, người ta đặt đồng thời hai bấc bông: một bấc tẩm dung dịch amoniac <code>NH₃</code> đặc (khí bay ra có <code>M(NH₃) = 17.0 g/mol</code>) tại đầu trái <code>A</code> và một bấc tẩm dung dịch axit clohiđric <code>HCl</code> đặc (khí bay ra có <code>M(HCl) = 36.5 g/mol</code>) tại đầu phải <code>B</code> của một ống thủy tinh thẳng nằm ngang dài <code>100.0 cm</code> ở cùng nhiệt độ phòng, rồi nút kín hai đầu. Hai chất khí khuếch tán ngược chiều nhau dọc theo lòng ống và tại nơi chúng gặp nhau xuất hiện một vành khói trắng mịn tinh thể amoni clorua theo phản ứng <code>NH₃(k) + HCl(k) ⟶ NH₄Cl(r)</code>.</p>' +
        '<p>Tính khoảng cách từ đầu <code>A</code> (phía bông <code>NH₃</code>) đến vị trí xuất hiện vòng khói trắng <code>NH₄Cl</code> (theo đơn vị <code>cm</code>, làm tròn đến chữ số thập phân thứ nhất).</p>',
      hints: [
        'Khí nào nhẹ hơn (<code>NH₃ = 17.0</code> so với <code>HCl = 36.5</code>) sẽ chuyển động nhiệt nhanh hơn, nên vòng khói trắng chắc chắn không nằm ở điểm giữa <code>50.0 cm</code> mà phải nằm lệch sang phía đầu <code>B</code> (cách <code>A</code> hơn <code>50.0 cm</code>)!',
        'Theo Định luật khuếch tán Graham ở cùng nhiệt độ, tỉ số tốc độ khuếch tán tỉ lệ nghịch với <b>căn bậc hai</b> của khối lượng mol: <code>v(NH₃) ÷ v(HCl) = [M(HCl) ÷ M(NH₃)]<sup>1/2</sup></code>.',
        'Vì hai bấc bông được đặt đồng thời nên hai khí đi trong cùng khoảng thời gian <code>Δt</code> cho tới lúc gặp nhau: tỉ số quãng đường <code>d<sub>A</sub> ÷ d<sub>B</sub> = v(NH₃) ÷ v(HCl)</code> với tổng <code>d<sub>A</sub> + d<sub>B</sub> = 100.0 cm</code>.'
      ],
      thinkingHtml:
        '<p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao ở cùng một nhiệt độ phòng, phân tử <code>NH₃ (17.0)</code> lại lao đi nhanh hơn phân tử <code>HCl (36.5)</code>, nhưng lại <b>không</b> nhanh gấp <code>36.5 ÷ 17.0 ≈ 2.15</code> lần? Thuyết Động học Phân tử Khí giải thích từ gốc: nhiệt độ tuyệt đối <code>T</code> là thước đo của <b>động năng tịnh tiến trung bình</b> của phân tử <code>E<sub>đ</sub> = ½ m v²</code>. Ở cùng nhiệt độ <code>T</code>, phân tử nhẹ <code>NH₃</code> và phân tử nặng <code>HCl</code> được chia phần động năng trung bình bằng hệt nhau (<code>½ M₁ v₁² = ½ M₂ v₂²</code>)! Do vận tốc <code>v</code> nằm dưới bình phương trong biểu thức động năng, khi giải rút <code>v</code> ra ta bắt buộc phải lấy <b>căn bậc hai</b>: <code>v₁ ÷ v₂ = (M₂ ÷ M₁)<sup>1/2</sup></code> (Định luật Thomas Graham, 1831).</p>' +
        '<ol>' +
          '<li><b>Mở khóa 1 (Dự đoán định tính vị trí vòng khói chống đảo tỉ số):</b> Vì <code>M(NH₃) = 17.0 &lt; M(HCl) = 36.5</code> nên <code>NH₃</code> chạy nhanh hơn và đi được quãng đường dài hơn nửa ống (<code>d<sub>A</sub> &gt; 50.0 cm &gt; d<sub>B</sub></code>) — vòng khói trắng hiện ra gần phía bông <code>HCl</code> hơn!</li>' +
          '<li><b>Mở khóa 2 (Tính hệ số tỉ lệ tốc độ khuếch tán k của Graham):</b> Ở cùng nhiệt độ dọc theo ống, <code>k = v(NH₃) ÷ v(HCl) = (36.5 ÷ 17.0)<sup>1/2</sup> = (73 ÷ 34)<sup>1/2</sup> ≈ 1.4653</code>.</li>' +
          '<li><b>Mở khóa 3 (Đồng bộ thời gian chuyển động ngược chiều gặp nhau):</b> Hai bấc bông đặt vào cùng lúc nên thời gian bay tới điểm gặp nhau là như nhau (<code>t<sub>A</sub> = t<sub>B</sub></code>), biến tỉ số vận tốc thành tỉ số quãng đường <code>d<sub>A</sub> ÷ (100.0 − d<sub>A</sub>) = k</code>.</li>' +
        '</ol>',
      solutions: [
        {
          tab: 'Cách 1: Định luật Graham ★',
          title: 'Áp dụng Định luật khuếch tán Graham kết hợp hệ quãng đường gặp nhau đồng thời',
          bodyHtml:
            '<p><b>Bước 1 (Tóm tắt dữ kiện phân tử khối, Đặt ẩn quãng đường &amp; Chặn miền vật lí):</b></p>' +
            '<ul>' +
              '<li>Chiều dài toàn bộ ống thủy tinh nằm ngang: <code>L = AB = 100.0 cm</code>.</li>' +
              '<li>Đầu trái <code>A</code> phát khí nhẹ <code>NH₃</code> có <code>M(NH₃) = 14.0 + 3 × 1.0 = 17.0 g/mol</code>; đầu phải <code>B</code> phát khí nặng hơn <code>HCl</code> có <code>M(HCl) = 1.0 + 35.5 = 36.5 g/mol</code>.</li>' +
              '<li>Gọi <code>d<sub>A</sub></code> (<code>cm</code>) là khoảng cách từ đầu <code>A</code> tới vòng khói trắng <code>NH₄Cl</code>, suy ra khoảng cách từ đầu <code>B</code> tới vòng khói trắng là <code>d<sub>B</sub> = 100.0 − d<sub>A</sub></code> (<code>cm</code>). Vì <code>NH₃</code> nhẹ hơn <code>HCl</code> nên chắc chắn <code>50.0 cm &lt; d<sub>A</sub> &lt; 100.0 cm</code>.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Thiết lập quan hệ hình học <code>d<sub>B</sub> = 100.0 − d<sub>A</sub></code> và chốt điều kiện kiểm tra nghiệm <code>d<sub>A</sub> &gt; 50.0 cm</code>.</p>' +

            '<p><b>Bước 2 (Áp dụng Định luật Khuếch tán Graham ở cùng nhiệt độ):</b> Trong cùng điều kiện nhiệt độ và áp suất của lòng ống, tỉ số tốc độ khuếch tán trung bình <code>v</code> của hai chất khí tỉ lệ nghịch với căn bậc hai khối lượng mol của chúng:</p>' +
            '<div class="math-block">k = ' + H.frac('v(NH₃)', 'v(HCl)') + ' = (' + H.frac('M(HCl)', 'M(NH₃)') + ')<sup>1/2</sup> = (' + H.frac('36.5', '17.0') + ')<sup>1/2</sup> = (2.147059)<sup>1/2</sup> ≈ 1.465285</div>' +
            '<p>Do hai bấc bông tẩm hóa chất được đặt đồng thời ở hai đầu ống, hai luồng khí di chuyển trong cùng một khoảng thời gian <code>Δt</code> trước khi chạm trán nhau tạo kết tủa khói trắng <code>NH₄Cl(r)</code>, nên tỉ số quãng đường đi được bằng đúng tỉ số tốc độ khuếch tán:</p>' +
            '<div class="math-block">' + H.frac('d<sub>A</sub>', 'd<sub>B</sub>') + ' = ' + H.frac('v(NH₃) × Δt', 'v(HCl) × Δt') + ' = ' + H.frac('v(NH₃)', 'v(HCl)') + ' = k ≈ 1.465285</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Thiết lập được tỉ lệ quãng đường chính xác <code>d<sub>A</sub> ÷ (100.0 − d<sub>A</sub>) = 1.465285</code>.</p>' +

            '<p><b>Bước 3 (Giải phương trình bậc nhất tìm tọa độ vòng khói trắng d<sub>A</sub>):</b> Khử mẫu số và gom ẩn <code>d<sub>A</sub></code> về vế trái (giữ 6 chữ số có nghĩa trong bước trung gian rồi mới làm tròn ở kết quả cuối):</p>' +
            '<div class="math-block">d<sub>A</sub> = k × (100.0 − d<sub>A</sub>) ⟹ d<sub>A</sub>(1 + k) = 100.0 × k ⟹ d<sub>A</sub> = 100.0 × ' + H.frac('1.465285', '1 + 1.465285') + ' = ' + H.frac('146.5285', '2.465285') + ' ≈ 59.44 cm</div>' +
            '<p>Làm tròn đến chữ số thập phân thứ nhất theo yêu cầu đề bài, ta được <code>d<sub>A</sub> ≈ 59.4 cm</code> (cách đầu <code>B</code> của bông <code>HCl</code> một đoạn <code>d<sub>B</sub> ≈ 40.6 cm</code>).</p>' +
            '<p>✅ <b>Chốt Bước 3:</b> Vòng khói trắng <code>NH₄Cl</code> xuất hiện tại vị trí cách đầu <code>A</code> (bông <code>NH₃</code>) một khoảng <code>59.4 cm</code> (<code>59.44 cm</code>).</p>' +

            '<p><b>Bước 4 (Thử lại tỉ số bình phương &amp; Kiểm tra thực nghiệm):</b></p>' +
            '<ul>' +
              '<li><b>Thử lại không qua căn thức:</b> <code>(d<sub>A</sub> ÷ d<sub>B</sub>)² = (59.4367 ÷ 40.5633)² = (1.465285)² = 2.14706 = 36.5 ÷ 17.0</code> (khớp tuyệt đối 100%!).</li>' +
              '<li><b>Cảm nhận vật lí:</b> Giá trị <code>59.4 cm &gt; 50.0 cm</code> khẳng định vòng khói trắng nằm lệch sang nửa ống phía bông <code>HCl</code> đúng như quan sát trong phòng thí nghiệm.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Đáp số <code>59.4 cm</code> hoàn toàn chuẩn xác về mặt động học phân tử và thực nghiệm.</p>'
        },
        {
          tab: 'Cách 2: Cân bằng động năng phân tử',
          title: 'Xuất phát trực tiếp từ Định lý Chia đều Động năng Tịnh tiến M₁·d₁² = M₂·d₂²',
          bodyHtml:
            '<p><b>Bước 1 (Thiết lập đẳng thức động năng tịnh tiến trung bình của thuyết động học chất khí):</b></p>' +
            '<ul>' +
              '<li>Theo Thuyết Động học Phân tử Khí, ở cùng một nhiệt độ tuyệt đối <code>T</code> (<code>K</code>), động năng tịnh tiến trung bình của <code>1 mol</code> phân tử mọi chất khí lý tưởng đều bằng nhau và bằng <code>(3/2)RT</code>:</li>' +
            '</ul>' +
            '<div class="math-block">' + H.frac('1', '2') + ' × M(NH₃) × u(NH₃)<sup>2</sup> = ' + H.frac('1', '2') + ' × M(HCl) × u(HCl)<sup>2</sup></div>' +
            '<p>Trong đó <code>u</code> là căn quân phương vận tốc chuyển động nhiệt, tỉ lệ thuận trực tiếp với vận tốc khuếch tán dọc theo trục ống.</p>' +
            '<p>✅ <b>Chốt Bước 1:</b> Khử thừa số <code>1/2</code> hai vế thu được bất biến gốc <code>M(NH₃) × v(NH₃)² = M(HCl) × v(HCl)²</code>.</p>' +

            '<p><b>Bước 2 (Nhân cả hai vế với bình phương thời gian bay Δt² để chuyển thẳng sang quãng đường):</b> Vì cả hai đám mây phân tử cùng xuất phát tại <code>t = 0</code> và gặp nhau tại <code>t = Δt</code> nên <code>d<sub>A</sub> = v(NH₃)·Δt</code> và <code>d<sub>B</sub> = L − d<sub>A</sub> = v(HCl)·Δt</code>. Nhân <code>(Δt)²</code> vào hai vế đẳng thức Bước 1:</p>' +
            '<div class="math-block">M(NH₃) × d<sub>A</sub><sup>2</sup> = M(HCl) × (100.0 − d<sub>A</sub>)<sup>2</sup> ⟺ 17.0 × d<sub>A</sub><sup>2</sup> = 36.5 × (100.0 − d<sub>A</sub>)<sup>2</sup></div>' +
            '<p>Nhân đôi cả hai vế để đưa toàn bộ hệ số về số nguyên thuần khiết: <code>34 × d<sub>A</sub>² = 73 × (100.0 − d<sub>A</sub>)²</code>.</p>' +
            '<p>✅ <b>Chốt Bước 2:</b> Thiết lập phương trình đối xứng hệ số nguyên <code>34 d<sub>A</sub>² = 73 (100.0 − d<sub>A</sub>)²</code> trực tiếp từ nền tảng vật lí.</p>' +

            '<p><b>Bước 3 (Lấy lũy thừa bậc 1/2 hai vế dương và giải nghiệm duy nhất trong đoạn [0 ; 100]):</b> Vì cả <code>d<sub>A</sub> &gt; 0</code> và <code>100.0 − d<sub>A</sub> &gt; 0</code> nên nâng hai vế dương lên mũ <code>1/2</code> ta thu được ngay biểu thức nghiệm giải tích đóng:</p>' +
            '<div class="math-block">34<sup>1/2</sup> × d<sub>A</sub> = 73<sup>1/2</sup> × (100.0 − d<sub>A</sub>) ⟹ d<sub>A</sub> = 100.0 × ' + H.frac('73<sup>1/2</sup>', '73<sup>1/2</sup> + 34<sup>1/2</sup>') + ' = 100.0 × ' + H.frac('8.544004', '8.544004 + 5.830952') + ' ≈ 59.44 cm</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Biểu thức đối xứng tuyệt đẹp <code>L × M₂<sup>1/2</sup> ÷ (M₁<sup>1/2</sup> + M₂<sup>1/2</sup>)</code> cho ra <code>59.44 cm ≈ 59.4 cm</code>.</p>' +

            '<p><b>Bước 4 (Ý nghĩa công thức tổng quát hóa hai căn thức độc lập):</b></p>' +
            '<ul>' +
              '<li><b>Tránh hoàn toàn lỗi chia ngược phân số trong căn:</b> Khi nhớ dưới dạng trọng số đối xứng <code>d<sub>A</sub> = L × M<sub>B</sub><sup>1/2</sup> ÷ (M<sub>A</sub><sup>1/2</sup> + M<sub>B</sub><sup>1/2</sup>)</code>, bạn thấy rõ tử số chứa <code>M<sub>B</sub><sup>1/2</sup></code> (khối lượng mol của khí ở đầu <i>đối diện</i>), không bao giờ nhầm tử với mẫu!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Nắm vững cầu nối sâu sắc giữa Hóa lý chất khí và Cơ học thống kê phân tử.</p>'
        },
        {
          tab: 'Cách 3: Vận tốc tương đối quy ước',
          title: 'Mô hình hóa thành bài toán hai xe chuyển động ngược chiều với vận tốc chuẩn hóa v* = M^(−1/2)',
          bodyHtml:
            '<p><b>Bước 1 (Đặt thang vận tốc khuếch tán quy ước chuẩn hóa theo nghịch đảo căn khối lượng mol):</b></p>' +
            '<ul>' +
              '<li>Theo Graham, vận tốc khuếch tán của mỗi khí tỉ lệ thuận với <code>M<sup>−1/2</sup></code>, tức <code>vᵢ = C × (1 ÷ Mᵢ<sup>1/2</sup>)</code> (với <code>C</code> là hằng số chung phụ thuộc nhiệt độ và áp suất khí quyển trong lòng ống).</li>' +
              '<li>Ta chọn đơn vị thời gian quy ước <code>τ = C × t</code> (tương đương đặt <code>C = 1</code>) để tính ngay hai "vận tốc quy ước" độc lập:</li>' +
            '</ul>' +
            '<div class="math-block">v*(NH₃) = 17.0<sup>−1/2</sup> ≈ 0.242536 &nbsp;&nbsp;;&nbsp;&nbsp; v*(HCl) = 36.5<sup>−1/2</sup> ≈ 0.165521</div>' +
            '<p>✅ <b>Chốt Bước 1:</b> Gán trực tiếp cho mỗi đầu ống một con số vận tốc tiến bước cụ thể (<code>NH₃</code> nhanh <code>0.242536</code>, <code>HCl</code> chậm hơn <code>0.165521</code>).</p>' +

            '<p><b>Bước 2 (Tính vận tốc tương đối khép khoảng cách và thời gian quy ước τ lúc gặp nhau):</b> Hai luồng phân tử xuất phát từ hai đầu ống cách nhau <code>L = 100.0 cm</code> và tiến lại gần nhau, nên tốc độ thu hẹp khoảng cách giữa hai mặt sóng khí chính là tổng hai vận tốc quy ước:</p>' +
            '<div class="math-block">v*<sub>tương đối</sub> = v*(NH₃) + v*(HCl) = 0.242536 + 0.165521 = 0.408057</div>' +
            '<div class="math-block">τ<sub>gặp</sub> = ' + H.frac('L', 'v*<sub>tương đối</sub>') + ' = ' + H.frac('100.0', '0.408057') + ' ≈ 245.0638</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Hai mặt sóng khí chạm trán nhau tại thời điểm quy ước <code>τ<sub>gặp</sub> ≈ 245.0638</code>.</p>' +

            '<p><b>Bước 3 (Nhân thời gian gặp với vận tốc riêng của NH₃ để định vị vòng khói từ đầu A):</b> Quãng đường luồng khí <code>NH₃</code> đi được từ đầu <code>A</code> tính tới khoảnh khắc chạm trán là:</p>' +
            '<div class="math-block">d<sub>A</sub> = v*(NH₃) × τ<sub>gặp</sub> = 0.242536 × 245.0638 = 59.4368 cm ≈ 59.4 cm</div>' +
            '<p>(Tương tự quãng đường của <code>HCl</code> đi từ <code>B</code> là <code>d<sub>B</sub> = 0.165521 × 245.0638 = 40.5632 cm</code>; cộng lại <code>59.4368 + 40.5632 = 100.0000 cm</code>!).</p>' +
            '<p>✅ <b>Chốt Bước 3:</b> Tọa độ điểm gặp cách đầu <code>A</code> chính xác <code>59.4 cm</code>.</p>' +

            '<p><b>Bước 4 (Khả năng mở rộng của Cách 3 cho bài toán hai bấc bông đặt lệch thời điểm!):</b></p>' +
            '<ul>' +
              '<li><b>Sức mạnh độc quyền:</b> Trong các đề thi Olympic nâng cao khi người ta <i>nút bông <code>NH₃</code> trễ hơn bông <code>HCl</code> vài chục giây</i>, Cách 1 và Cách 2 lập tỉ số trực tiếp không còn dùng nguyên bản được, nhưng mô hình chuyển động ngược chiều theo vận tốc quy ước ở <b>Cách 3</b> vẫn giải ngon lành như một bài toán chuyển động lớp 6!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Trang bị đầy đủ 3 tầng công cụ từ chuẩn mực đến tổng quát hóa động học.</p>'
        }
      ],
      finalAnswerHtml: 'Vòng khói trắng mịn <code>NH₄Cl</code> xuất hiện tại vị trí cách đầu <code>A</code> (phía bông <code>NH₃</code>) một khoảng <code>59.4 cm</code> (<code>59.44 cm</code>).',
      answerCalcHtml: '<code>k = (36.5 ÷ 17.0)<sup>1/2</sup> ≈ 1.4653 ⟹ d<sub>A</sub> = 100.0 × 1.4653 ÷ (1 + 1.4653) = 59.44 cm ≈ 59.4 cm</code>.',
      answerVerifyHtml: 'Kiểm tra từ đầu B: <code>d<sub>B</sub> = 100.0 − 59.44 = 40.56 cm</code>; tỉ số <code>d<sub>A</sub> ÷ d<sub>B</sub> = 59.44 ÷ 40.56 ≈ 1.465 = (36.5 ÷ 17.0)<sup>1/2</sup></code> (khớp 100%).',
      trapHtml:
        '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy định luật khuếch tán Graham thường gặp</div>' +
        '<ul>' +
          '<li><b>Bẫy 1 (Quên lấy căn bậc hai của tỉ số khối lượng mol):</b> Lấy tỉ lệ nghịch bậc nhất <code>v(NH₃) ÷ v(HCl) = 36.5 ÷ 17.0 = 2.147</code> mà quên mũ <code>1/2</code>, tính ra <code>100 × 36.5 ÷ (36.5 + 17.0) = 68.2 cm</code> (dẫn tới đáp số sai <code>68.2 cm</code>!).</li>' +
          '<li><b>Bẫy 2 (Đảo ngược tỉ lệ — gán quãng đường ngắn hơn cho khí nhẹ NH₃):</b> Tưởng khí có khối lượng mol lớn hơn đi được xa hơn, trả lời nhầm khoảng cách tới đầu <code>B</code> là <code>100.0 − 59.4 = 40.6 cm</code> (dẫn tới đáp số sai <code>40.6 cm</code>). Hãy luôn tự kiểm: <code>NH₃</code> nhẹ hơn một nửa so với <code>HCl</code> nên phải vượt qua vạch giữa ống <code>50.0 cm</code>!</li>' +
          '<li><b>Bẫy 3 (Chia thẳng 100.0 cho hệ số k thay vì chia cho 1 + k):</b> Tính đúng <code>k = 1.4653</code> nhưng lấy <code>100.0 ÷ 1.4653 = 68.25 cm</code> (nhầm tỉ số hai đoạn <code>d<sub>A</sub> ÷ d<sub>B</sub></code> thành tỉ số <code>L ÷ d<sub>A</sub></code>).</li>' +
        '</ul>',
      mindsetHtml: '<p><b>Công thức bỏ túi chống nhầm lẫn:</b> Trong ống dài <code>L</code> đặt đồng thời khí <code>A</code> (khối lượng mol <code>M<sub>A</sub></code>) và khí <code>B</code> (<code>M<sub>B</sub></code>), khoảng cách từ đầu <code>A</code> tới điểm gặp luôn bằng <code>d<sub>A</sub> = L × M<sub>B</sub><sup>1/2</sup> ÷ (M<sub>A</sub><sup>1/2</sup> + M<sub>B</sub><sup>1/2</sup>)</code>.</p>',

      exam2: {
        title: 'Giải Mã Thềm Phẳng 0 °C Trên Đường Cong Gia Nhiệt Nước Đá Tinh Khiết',
        exam: 'UK GCSE Combined Science, Vanda Junior & KHTN Lớp 6–7',
        twistSummary: 'Phân biệt nhiệt cảm (làm tăng nhiệt độ trên đoạn xiên từ −20 °C) với nhiệt ẩn nóng chảy trên đoạn thềm đẳng nhiệt 0 °C để không bị dữ kiện −20 °C đánh lừa.',
        answerUnit: 'J/g',
        answerTolerance: { value: 334, relTol: 0.005, absTol: 0.5 },
        answerPlaceholder: 'Nhập nhiệt nóng chảy riêng λ của nước đá (J/g)...',
        acceptedAnswers: ['334', '334.0', '334,0'],
        statementHtml:
          '<p>Trong thí nghiệm khảo sát sự chuyển thể của chất tinh khiết, học sinh dùng bộ đun điện cung cấp nhiệt đều đặn với công suất hữu ích không đổi <code>P = 250 W</code> (tức truyền vào mẫu <code>250 J/s</code>) cho <code>150 g</code> nước đá tinh khiết lấy ra từ tủ đông ở <code>−20 °C</code>. Quan sát đồ thị nhiệt độ theo thời gian thấy đoạn thềm nằm ngang tại <code>0 °C</code> (tính từ lúc viên đá đầu tiên bắt đầu tan ở <code>0 °C</code> tới lúc giọt đá cuối cùng vừa biến hết thành nước lỏng ở <code>0 °C</code>) kéo dài đúng <code>200.4 giây</code>.</p>' +
          '<p>Tính nhiệt nóng chảy riêng <code>λ</code> của nước đá (theo đơn vị <code>J/g</code>).</p>',
        hints: [
          'Đọc kỹ câu hỏi và giới hạn của đoạn thời gian <code>200.4 giây</code>: khoảng thời gian này chỉ đo riêng trên <b>đoạn thềm nằm ngang tại <code>0 °C</code></b>, nên con số <code>−20 °C</code> ban đầu có ảnh hưởng gì tới phép tính trên thềm <code>0 °C</code> không?',
          'Với công suất cấp nhiệt hữu ích <code>P = 250 W = 250 J/s</code> duy trì trong <code>Δt = 200.4 s</code>, tổng nhiệt lượng mẫu nhận được trong giai đoạn nóng chảy <code>Q = P × Δt</code> bằng bao nhiêu Joule?',
          'Tại thềm chuyển thể đẳng nhiệt <code>0 °C</code>, toàn bộ nhiệt lượng này dùng để phá vỡ mạng tinh thể của <code>m = 150 g</code> nước đá theo công thức <code>Q = m × λ</code>.'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Khi mới nhìn đồ thị đun nước đá, rất nhiều học sinh thắc mắc: <i>"Bếp điện vẫn đang tỏa nhiệt <code>250 J</code> mỗi giây đều đặn, tại sao suốt hơn <code>3 phút</code> (<code>200.4 s</code>) kim nhiệt kế lại đứng yên bất động ở đúng <code>0 °C</code>?"</i> Câu trả lời nằm ở cấu trúc vi mô: nhiệt độ chỉ đo <b>động năng</b> dao động/chuyển động của phân tử, còn tại điểm nóng chảy <code>0 °C</code>, toàn bộ <code>100%</code> năng lượng nhận vào được chuyển thành <b>thế năng tương tác</b> để bẻ gãy các liên kết hiđro cứng nhắc của mạng tinh thể nước đá lục giác, biến pha rắn thành pha lỏng mà không hề làm các phân tử chuyển động nhanh lên! Phần nhiệt lượng "ẩn mình" không hiện lên nhiệt kế đó gọi là <b>nhiệt ẩn nóng chảy</b> <code>Q = m·λ</code>, và dữ kiện <code>−20 °C</code> ở đầu bài chính là một <b>dữ kiện nhiễu kinh điển</b> thuộc về đoạn xiên phía trước thềm <code>0 °C</code>!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Loại bỏ bẫy dữ kiện nhiễu −20 °C):</b> Thời gian <code>Δt = 200.4 s</code> được đo riêng cho đoạn thềm đẳng nhiệt <code>0 °C</code> (từ đá <code>0 °C</code> sang nước lỏng <code>0 °C</code>, <code>ΔT = 0</code>), hoàn toàn tách biệt với giai đoạn làm ấm đá từ <code>−20 °C</code> lên <code>0 °C</code> trước đó.</li>' +
            '<li><b>Mở khóa 2 (Tính tổng năng lượng nhiệt ẩn cung cấp trên thềm 0 °C):</b> Áp dụng định nghĩa công suất <code>1 W = 1 J/s</code> để tìm nhiệt lượng nóng chảy <code>Q<sub>nc</sub> = P × Δt</code>.</li>' +
            '<li><b>Mở khóa 3 (Chuẩn hóa về 1 gam nước đá tinh khiết):</b> Chia <code>Q<sub>nc</sub></code> cho khối lượng mẫu <code>m = 150 g</code> để thu được nhiệt nóng chảy riêng <code>λ (J/g)</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Khoanh vùng đúng giai đoạn vật lí trên đồ thị chuyển thể &amp; Tóm tắt dữ kiện):</b></p>' +
          '<ul>' +
            '<li>Khối lượng mẫu nước đá tinh khiết đem nóng chảy hoàn toàn: <code>m = 150.0 g</code>.</li>' +
            '<li>Công suất cấp nhiệt hữu ích không đổi của bộ đun: <code>P = 250 W = 250 J/s</code>.</li>' +
            '<li>Thời gian kéo dài của riêng đoạn thềm nằm ngang tại <code>0 °C</code> (quá trình chuyển thể đẳng nhiệt từ toàn bộ nước đá rắn ở <code>0 °C</code> sang toàn bộ nước lỏng ở <code>0 °C</code>): <code>Δt = 200.4 s</code>.</li>' +
            '<li><i>Lưu ý quan trọng:</i> Nhiệt độ xuất phát <code>−20 °C</code> thuộc về đoạn đồ thị dốc lên trước khi đá chạm <code>0 °C</code>, không tham gia vào phương trình năng lượng của đoạn thềm phẳng <code>200.4 s</code> này!</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 1:</b> Tách sạch dữ kiện nhiễu <code>−20 °C</code>, khóa bài toán vào đoạn chuyển pha đẳng nhiệt <code>(m = 150 g ; P = 250 J/s ; Δt = 200.4 s)</code>.</p>' +

          '<p><b>Bước 2 (Tính tổng nhiệt lượng ẩn Q<sub>nc</sub> mà mẫu nước đá đã hấp thụ trên thềm 0 °C):</b> Vì công suất hữu ích giữ đều đặn ở <code>250 J/s</code> suốt <code>200.4 s</code>, tổng nhiệt lượng truyền cho khối nước đá trong giai đoạn nóng chảy là:</p>' +
          '<div class="math-block">Q<sub>nc</sub> = P × Δt = 250 J/s × 200.4 s = 50 100 J &nbsp;(tức 50.10 kJ)</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Phải tốn đúng <code>50 100 J</code> nhiệt ẩn để phá vỡ hoàn toàn cấu trúc tinh thể của <code>150 g</code> nước đá tại <code>0 °C</code>.</p>' +

          '<p><b>Bước 3 (Áp dụng công thức nhiệt nóng chảy Q<sub>nc</sub> = m × λ để tìm λ):</b> Chia tổng nhiệt lượng nóng chảy cho khối lượng nước đá tính bằng gam:</p>' +
          '<div class="math-block">λ = ' + H.frac('Q<sub>nc</sub>', 'm') + ' = ' + H.frac('50 100 J', '150 g') + ' = 334.0 J/g</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Nhiệt nóng chảy riêng của nước đá tinh khiết bằng chính xác <code>334 J/g</code> (tương đương <code>334 kJ/kg</code> hay <code>6.012 kJ/mol</code>).</p>' +

          '<p><b>Bước 4 (Đối chiếu hằng số vật lí chuẩn quốc tế &amp; Kết luận):</b></p>' +
          '<ul>' +
            '<li><b>Kiểm chứng hằng số sổ tay CRC:</b> Hằng số chuẩn của nước đá ở <code>0 °C, 1 atm</code> là <code>ΔH<sub>fus</sub> = 6.01 kJ/mol ÷ 18.0 g/mol = 333.9 ≈ 334 J/g</code> — kết quả thí nghiệm trùng khít tuyệt đối với dữ liệu khoa học!</li>' +
            '<li><b>Thử lại thứ nguyên:</b> <code>(J/s × s) ÷ g = J/g</code> (đúng đơn vị yêu cầu).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Khẳng định giá trị nhiệt nóng chảy riêng của nước đá là <code>λ = 334 J/g</code>.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Tính tốc độ tan chảy khối lượng trung bình v<sub>tan</sub> theo gam trên giây):</b> Trong suốt <code>200.4 giây</code> của thềm <code>0 °C</code>, toàn bộ <code>150 g</code> nước đá chuyển đều đặn thành nước lỏng, nên mỗi giây lượng nước đá tan chảy được là:</p>' +
          '<div class="math-block">v<sub>tan</sub> = ' + H.frac('m', 'Δt') + ' = ' + H.frac('150 g', '200.4 s') + ' = ' + H.frac('250', '334') + ' g/s &nbsp;(≈ 0.7485 g/s)</div>' +
          '<p><b>Bước 2 (Lập tỉ số công suất cấp nhiệt P trên tốc độ tan chảy v<sub>tan</sub>):</b> Cứ mỗi giây bếp rót vào <code>250 J</code> thì làm tan được <code>(250 ÷ 334) g</code> đá; vậy số Joule cần thiết để làm tan đúng <code>1.00 g</code> nước đá là:</p>' +
          '<div class="math-block">λ = ' + H.frac('P', 'v<sub>tan</sub>') + ' = ' + H.frac('250 J/s', '(150 ÷ 200.4) g/s') + ' = ' + H.frac('5', '3') + ' × 200.4 = 5 × 66.8 = 334 J/g</div>' +
          '<p><b>Bước 3 (Liên hệ thực nghiệm đo lường hiện đại):</b> Trong thực hành vật lí – hóa lý chuẩn quốc tế (như UK A-Level / IJSO), đo tốc độ nước nhỏ giọt ra từ phễu đá đang tan (<code>g/s</code>) ở hai mức công suất điện khác nhau giúp khử hoàn toàn sai số nhiệt truyền từ không khí phòng!</p>',
        finalAnswerHtml: 'Nhiệt nóng chảy riêng của nước đá tinh khiết bằng <code>334 J/g</code>.',
        answerCalcHtml: '<code>Q<sub>nc</sub> = P × Δt = 250 J/s × 200.4 s = 50 100 J ⟹ λ = 50 100 J ÷ 150 g = 334 J/g</code>.',
        answerVerifyHtml: 'Kiểm tra ngược: làm nóng chảy <code>150 g</code> đá ở <code>0 °C</code> với <code>λ = 334 J/g</code> cần <code>150 × 334 = 50 100 J</code>, chia cho công suất <code>250 J/s</code> mất đúng <code>200.4 giây</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy đọc đồ thị chuyển thể của Bài 2</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Bị lừa áp dụng công thức Q = m·c·ΔT với dữ kiện nhiễu −20 °C):</b> Thấy con số <code>−20 °C</code> và <code>0 °C</code> liền cố nhét <code>ΔT = 20 °C</code> vào phép chia <code>50 100 ÷ (150 × 20) = 16.7</code> (trộn lẫn công thức nhiệt dung riêng trên đoạn xiên với công thức nhiệt ẩn <code>Q = m·λ</code> trên đoạn ngang!). Nhớ kỹ: trên thềm chuyển thể đẳng nhiệt thì <code>ΔT = 0</code>, không bao giờ có mặt <code>ΔT</code> trong công thức <code>Q = m·λ</code>!</li>' +
            '<li><b>Bẫy 2 (Sai lệch hệ đơn vị J/kg và J/g khi đổi 150 g = 0.150 kg):</b> Đổi <code>m = 0.150 kg</code> tính ra <code>λ = 334 000 J/kg</code> rất đúng trong hệ SI, nhưng quên đọc đơn vị ô đáp số yêu cầu là <b><code>J/g</code></b> nên điền nhầm <code>334000</code> hoặc <code>0.334</code>!</li>' +
            '<li><b>Bẫy 3 (Chia ngược P ÷ Δt thay vì nhân P × Δt):</b> Nhầm lẫn định nghĩa công suất <code>P = Q ÷ Δt</code> dẫn tới phép chia sai thứ nguyên <code>250 ÷ 200.4</code>.</li>' +
          '</ul>'
      },

      exam3: {
        title: 'Xác Định Phân Tử Khối Hơi Hiđrocacbon Qua Thời Gian Thoát Màng Vi Xốp',
        exam: 'ANCQ Intermediate / USNCO Gas Effusion & HSG KHTN',
        twistSummary: 'Đảo quan hệ từ tốc độ thoát khí (mL/s) sang thời gian thoát hết cùng một thể tích khí (t tỉ lệ thuận với căn bậc hai phân tử khối M) để định danh một ankan.',
        answerUnit: 'g/mol',
        answerTolerance: { value: 72, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập khối lượng mol phân tử của ankan X (g/mol)...',
        acceptedAnswers: ['72', '72.0', '72,0'],
        statementHtml:
          '<p>Để đo nhanh khối lượng mol của một hợp chất dễ bay hơi bằng dụng cụ thoát khí (<i>effusiometer</i>), người ta cho lần lượt hai mẫu khí ở cùng điều kiện nhiệt độ và áp suất thoát qua cùng một lỗ kim vi xốp cực nhỏ vào buồng chân không. Thực nghiệm ghi nhận <code>50.0 mL</code> khí oxi chuẩn (<code>O₂</code>, <code>M = 32.0 g/mol</code>) thoát hết mất đúng <code>24.0 giây</code>, trong khi cũng <code>50.0 mL</code> hơi của một ankan <code>X</code> thoát hết qua đúng lỗ vi xốp đó mất <code>36.0 giây</code>.</p>' +
          '<p>Tính khối lượng mol phân tử của ankan <code>X</code> (theo đơn vị <code>g/mol</code>).</p>',
        hints: [
          'Cẩn thận phân biệt giữa <b>tốc độ thoát khí <code>r = V ÷ t</code></b> và <b>thời gian thoát khí <code>t</code></b>: hơi ankan <code>X</code> tốn nhiều thời gian hơn (<code>36.0 s &gt; 24.0 s</code>) nghĩa là nó thoát chậm hơn và có phân tử khối <b>nặng hơn</b> <code>O₂ (32.0 g/mol)</code>!',
          'Với cùng thể tích <code>V = 50.0 mL</code>, tỉ số tốc độ thoát bằng nghịch đảo tỉ số thời gian: <code>r(O₂) ÷ r(X) = t(X) ÷ t(O₂) = 36.0 ÷ 24.0 = 1.50</code>.',
          'Thay vào Định luật Graham <code>r(O₂) ÷ r(X) = [M(X) ÷ M(O₂)]<sup>1/2</sup></code>, bình phương hai vế để tính <code>M(X)</code> rồi kiểm tra xem có khớp dạng ankan <code>CₙH₂ₙ₊₂ (14n + 2)</code> không!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Ở Bài 1 ta so sánh <i>quãng đường</i> hai khí đi được trong cùng một thời gian (khí nhẹ đi xa hơn); còn ở Bài 3 thí nghiệm giữ cố định <i>lượng thể tích</i> <code>V = 50.0 mL</code> và bấm đồng hồ đo <b>thời gian thoát hết <code>t</code></b>! Cái bẫy chết người nhất của học sinh học vẹt công thức Graham là nhớ mang máng "tỉ lệ nghịch với căn <code>M</code>" rồi viết bừa <code>t₁ ÷ t₂ = (M₂ ÷ M₁)<sup>1/2</sup></code> — ngược hoàn toàn sự thật vật lí! Hãy suy nghĩ như một vận động viên chạy 100 mét: người càng nặng nề chạy càng chậm thì đồng hồ bấm giờ <code>t</code> phải <b>càng lớn</b>! Do tốc độ thoát <code>r = V ÷ t</code> tỉ lệ nghịch với thời gian <code>t</code>, hai phép nghịch đảo triệt tiêu nhau tạo ra quy luật thuận cực đẹp: <b>thời gian thoát cùng một thể tích khí tỉ lệ thuận với căn bậc hai khối lượng mol</b> (<code>t₁ ÷ t₂ = (M₁ ÷ M₂)<sup>1/2</sup></code>).</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Kiểm tra chiều bất đẳng thức trước khi đặt bút):</b> Vì <code>t(X) = 36.0 s &gt; t(O₂) = 24.0 s</code>, phân tử ankan <code>X</code> chậm chạp hơn nên bắt buộc nặng hơn oxi: <code>M(X) &gt; 32.0 g/mol</code>.</li>' +
            '<li><b>Mở khóa 2 (Liên hệ tốc độ thoát r = V ÷ t với Định luật Graham):</b> Ở cùng <code>(T, P)</code> và cùng thể tích <code>V = 50.0 mL</code>, <code>r(O₂) ÷ r(X) = t(X) ÷ t(O₂) = 36.0 ÷ 24.0 = 3 ÷ 2</code>, bằng <code>[M(X) ÷ 32.0]<sup>1/2</sup></code>.</li>' +
            '<li><b>Mở khóa 3 (Bình phương tỉ số thời gian &amp; Kiểm chứng công thức ankan 14n + 2):</b> Nhân <code>32.0 × (3 ÷ 2)²</code> và kiểm tra nghiệm nguyên dương <code>n</code> của công thức ankan <code>CₙH₂ₙ₊₂</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Biểu diễn tốc độ thoát khí qua thể tích chuẩn V = 50.0 mL và thời gian thoát t):</b></p>' +
          '<ul>' +
            '<li>Ở cùng điều kiện nhiệt độ và áp suất, cùng một thể tích <code>V = 50.0 mL</code> chứa cùng số mol phân tử khí theo Định luật Avogadro.</li>' +
            '<li>Tốc độ thoát khí trung bình (lưu lượng thoát) qua lỗ vi xốp của mỗi khí là <code>r(O₂) = V ÷ t(O₂)</code> và <code>r(X) = V ÷ t(X)</code>, với <code>t(O₂) = 24.0 s</code>, <code>t(X) = 36.0 s</code> và <code>M(O₂) = 32.0 g/mol</code>.</li>' +
          '</ul>' +
          '<div class="math-block">' + H.frac('r(O₂)', 'r(X)') + ' = ' + H.frac('V ÷ t(O₂)', 'V ÷ t(X)') + ' = ' + H.frac('t(X)', 't(O₂)') + ' = ' + H.frac('36.0 s', '24.0 s') + ' = ' + H.frac('3', '2') + ' = 1.50</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Khí <code>O₂</code> thoát nhanh gấp <code>1.50</code> lần hơi ankan <code>X</code> (thể tích <code>50.0 mL</code> tự triệt tiêu hoàn toàn).</p>' +

          '<p><b>Bước 2 (Áp dụng Định luật Thoát khí Graham &amp; Bình phương khử lũy thừa 1/2):</b> Theo Định luật Graham cho hai chất khí thoát qua cùng lỗ vi xốp ở cùng nhiệt độ và chênh lệch áp suất:</p>' +
          '<div class="math-block">' + H.frac('r(O₂)', 'r(X)') + ' = (' + H.frac('M(X)', 'M(O₂)') + ')<sup>1/2</sup> ⟹ (' + H.frac('M(X)', '32.0') + ')<sup>1/2</sup> = ' + H.frac('3', '2') + '</div>' +
          '<p>Bình phương hai vế dương của phương trình để giải tìm <code>M(X)</code>:</p>' +
          '<div class="math-block">' + H.frac('M(X)', '32.0') + ' = (' + H.frac('3', '2') + ')<sup>2</sup> = ' + H.frac('9', '4') + ' = 2.25</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Phân tử khối của ankan <code>X</code> lớn gấp <code>(3 ÷ 2)² = 2.25</code> lần phân tử khối của khí oxi.</p>' +

          '<p><b>Bước 3 (Tính giá trị M(X) &amp; Xác định công thức phân tử của ankan X):</b> Nhân hai vế với <code>32.0 g/mol</code>:</p>' +
          '<div class="math-block">M(X) = 32.0 g/mol × ' + H.frac('9', '4') + ' = 8.0 × 9 = 72.0 g/mol</div>' +
          '<p>Đối chiếu với công thức chung của dãy đồng đẳng ankan <code>CₙH₂ₙ₊₂</code> (<code>C = 12, H = 1</code>): <code>14n + 2 = 72 ⟹ 14n = 70 ⟹ n = 5</code> (nguyên dương hoàn hảo, ứng với hơi <b>pentan <code>C₅H₁₂</code></b> hoặc đồng phân isopentan / neopentan sôi thấp như neopentan sôi ở <code>9.5 °C</code>!).</p>' +
          '<p>✅ <b>Chốt Bước 3:</b> Khối lượng mol phân tử của ankan <code>X</code> bằng chính xác <code>72 g/mol</code> (<code>C₅H₁₂</code>).</p>' +

          '<p><b>Bước 4 (Thử lại thời gian thoát &amp; Kiểm tra giới hạn vật lí):</b></p>' +
          '<ul>' +
            '<li><b>Thử lại trực tiếp:</b> Với <code>M(X) = 72.0</code> và <code>M(O₂) = 32.0</code>, tỉ số thời gian <code>t(X) ÷ t(O₂) = (72.0 ÷ 32.0)<sup>1/2</sup> = (9 ÷ 4)<sup>1/2</sup> = 1.50 ⟹ t(X) = 24.0 × 1.50 = 36.0 s</code> (khớp 100%).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Đáp số <code>72 g/mol</code> vượt qua cả kiểm định vật lí chất khí lẫn kiểm định cấu trúc hóa hữu cơ.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Tính trực tiếp lưu lượng thể tích q = V ÷ t theo mL/s và bất biến M·q² = const):</b> Nếu học sinh sợ nhầm chiều tỉ lệ thuận – nghịch của thời gian, cách an toàn tuyệt đối là tính tường minh lưu lượng thoát của từng khí ra con số cụ thể trước:</p>' +
          '<div class="math-block">q(O₂) = ' + H.frac('50.0 mL', '24.0 s') + ' = ' + H.frac('25', '12') + ' mL/s &nbsp;&nbsp;;&nbsp;&nbsp; q(X) = ' + H.frac('50.0 mL', '36.0 s') + ' = ' + H.frac('25', '18') + ' mL/s</div>' +
          '<p><b>Bước 2 (Áp dụng bất biến động năng thoát khí M × q² = hằng số):</b> Vì <code>q ∝ M<sup>−1/2</sup></code> nên tích số <code>M × q²</code> của mọi chất khí đi qua cùng một màng xốp ở cùng <code>(T, P)</code> luôn bằng nhau:</p>' +
          '<div class="math-block">M(X) × (' + H.frac('25', '18') + ')<sup>2</sup> = 32.0 × (' + H.frac('25', '12') + ')<sup>2</sup> ⟹ M(X) = 32.0 × (' + H.frac('18', '12') + ')<sup>2</sup> = 32.0 × 2.25 = 72.0 g/mol</div>' +
          '<p><b>Bước 3 (Mẹo chống nhầm chiều vĩnh viễn):</b> Hãy ghi nhớ hai bất biến song sinh của Graham cho cùng thể tích thoát: <b><code>M₁ × r₁² = M₂ × r₂²</code></b> (theo tốc độ) và <b><code>M₁ ÷ t₁² = M₂ ÷ t₂²</code></b> (theo thời gian thoát)!</p>',
        finalAnswerHtml: 'Khối lượng mol phân tử của ankan <code>X</code> bằng <code>72 g/mol</code> (ankan <code>C₅H₁₂</code>).',
        answerCalcHtml: '<code>M(X) = M(O₂) × [t(X) ÷ t(O₂)]² = 32.0 × (36.0 ÷ 24.0)² = 32.0 × 1.50² = 32.0 × 2.25 = 72.0 g/mol</code>.',
        answerVerifyHtml: 'Kiểm chứng công thức ankan <code>CₙH₂ₙ₊₂</code>: <code>14n + 2 = 72 ⟹ n = 5 (C₅H₁₂)</code>; đồng thời <code>(72 ÷ 32)<sup>1/2</sup> = 1.50 = 36.0 s ÷ 24.0 s</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy kinh điển của Bài 3 (Thời gian thoát màng vi xốp)</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Áp dụng ngược tỉ lệ thời gian như tỉ lệ tốc độ):</b> Viết nhầm <code>t(O₂) ÷ t(X) = [M(X) ÷ M(O₂)]<sup>1/2</sup></code> dẫn tới <code>M(X) = 32.0 × (24 ÷ 36)² ≈ 14.22 g/mol</code> (nhỏ hơn cả metan <code>CH₄ = 16</code> — nhìn vào công thức ankan sẽ phát hiện ra ngay mình đã đảo ngược phân số!).</li>' +
            '<li><b>Bẫy 2 (Quên bình phương tỉ số thời gian 1.50):</b> Lấy thẳng tỉ lệ bậc nhất <code>M(X) = 32.0 × (36.0 ÷ 24.0) = 48.0 g/mol</code> mà quên bình phương khử căn (dẫn tới đáp số sai <code>48 g/mol</code>, cũng không tồn tại ankan nào có <code>14n + 2 = 48</code>!).</li>' +
            '<li><b>Bẫy 3 (Đem nhân hoặc chia thừa con số thể tích 50.0 mL):</b> Lúng túng đổi <code>50.0 mL</code> sang số mol ở đktc <code>22.4 L</code> dù chưa biết nhiệt độ cụ thể, làm phát sinh sai số làm tròn không đáng có.</li>' +
          '</ul>'
      },

      exam4: {
        title: 'Tổng Năng Lượng Bốn Giai Đoạn Biến Nước Đá −10 °C Thành Hơi Nước 100 °C',
        exam: 'IJSO Thermophysics-Chemistry Fusion & USNCO / ANCQ',
        twistSummary: 'Tổng hợp liên hoàn 4 chặng năng lượng xen kẽ trên toàn bộ đường cong gia nhiệt 3 pha (2 đoạn xiên nhiệt cảm m·c·ΔT xen kẽ 2 đoạn thềm phẳng nhiệt ẩn m·λ và m·L) rồi đồng bộ sang đơn vị kJ.',
        answerUnit: 'kJ',
        answerTolerance: { value: 151.65, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập tổng nhiệt lượng cần cung cấp (kJ)...',
        acceptedAnswers: ['151.65', '151,65', '151.7', '151,7'],
        statementHtml:
          '<p>Đun nóng liên tục <code>50.0 g</code> nước đá tinh khiết từ nhiệt độ ban đầu <code>−10.0 °C</code> dưới áp suất chuẩn <code>1 atm</code> cho đến khi toàn bộ mẫu chuyển hóa hoàn toàn thành hơi nước khô ở đúng <code>100.0 °C</code>. Biết các hằng số nhiệt vật lí của nước là: nhiệt dung riêng của nước đá <code>c<sub>đá</sub> = 2.10 J/(g·°C)</code>, nhiệt nóng chảy riêng ở <code>0 °C</code> là <code>λ = 334 J/g</code>, nhiệt dung riêng của nước lỏng <code>c<sub>nước</sub> = 4.18 J/(g·°C)</code> và nhiệt hóa hơi riêng ở <code>100 °C</code> là <code>L = 2260 J/g</code>.</p>' +
          '<p>Tính tổng nhiệt lượng cần cung cấp cho toàn bộ quá trình trên (theo đơn vị <code>kJ</code>).</p>',
        hints: [
          'Đừng bao giờ viết gộp một công thức <code>Q = m·c·(100 − (−10))</code>! Từ nước đá <code>−10.0 °C</code> tới hơi nước <code>100.0 °C</code>, mẫu vật chất phải đi qua <b>4 chặng vật lí nối tiếp nhau</b> trên đường cong bậc thang.',
          'Liệt kê đủ 4 chặng: (1) Đá <code>−10 °C ⟶ 0 °C</code> dùng <code>c<sub>đá</sub></code>; (2) Đá <code>0 °C ⟶</code> Nước <code>0 °C</code> dùng <code>λ</code>; (3) Nước <code>0 °C ⟶ 100 °C</code> dùng <code>c<sub>nước</sub></code>; (4) Nước <code>100 °C ⟶</code> Hơi <code>100 °C</code> dùng <code>L</code>.',
          'Cộng tổng cả 4 nhiệt lượng (theo đơn vị <code>J</code>) rồi nhớ chia cho <code>1000</code> ở bước cuối để đổi sang đơn vị <b><code>kJ</code></b>!'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Biến một viên nước đá lạnh <code>−10 °C</code> thành hơi nước khô ở <code>100 °C</code> không phải là một đường thẳng trơn tru, mà là cuộc hành trình leo qua <b>hai con dốc nghiêng</b> xen kẽ với <b>hai bậc thềm rộng</b> trên giản đồ chuyển pha của nước. Ở hai con dốc nghiêng (pha rắn thuần nhất <code>−10 ⟶ 0 °C</code> và pha lỏng thuần nhất <code>0 ⟶ 100 °C</code>), nhiệt dung riêng khác hẳn nhau (<code>2.10</code> so với <code>4.18 J/(g·°C)</code>) vì chuyển động tự do của phân tử nước lỏng kích hoạt nhiều bậc tự do liên kết hiđro hơn tinh thể băng cứng. Đặc biệt đáng kinh ngạc là so sánh hai bậc thềm nhiệt ẩn: nhiệt hóa hơi riêng <code>L = 2260 J/g</code> lớn gấp gần <b><code>6.8</code> lần</b> nhiệt nóng chảy riêng <code>λ = 334 J/g</code> — bởi khi nóng chảy, nước chỉ mới nới lỏng một phần nhỏ liên kết hiđro để trượt lên nhau, còn khi hóa hơi ở <code>100 °C</code>, ta phải bứt đứt sạch sẽ <code>100%</code> liên kết hiđro để phóng từng phân tử <code>H₂O</code> ra xa nhau hàng chục lần kích thước phân tử!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Phân rã quá trình thành đúng 4 giai đoạn nhiệt động nối tiếp):</b> Tuyệt đối không bỏ sót bất kỳ đoạn thềm chuyển pha nào tại hai mốc bản lề <code>0.0 °C</code> và <code>100.0 °C</code> ở <code>1 atm</code>.</li>' +
            '<li><b>Mở khóa 2 (Gán đúng hệ số vật lí cho từng pha tương ứng):</b> Pha rắn dùng <code>c<sub>đá</sub> = 2.10</code> với <code>ΔT₁ = 10.0 °C</code>; nóng chảy dùng <code>λ = 334</code>; pha lỏng dùng <code>c<sub>nước</sub> = 4.18</code> với <code>ΔT₃ = 100.0 °C</code>; hóa hơi dùng <code>L = 2260</code>.</li>' +
            '<li><b>Mở khóa 3 (Kiểm soát chuyển đổi đơn vị Joule sang kilôJoule):</b> Toàn bộ hằng số đề cho tính theo <code>J</code> và <code>g</code> nên tổng trực tiếp ra <code>J</code>, sau đó chia chính xác cho <code>1000</code> để trả lời theo <code>kJ</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Phân tách hành trình chuyển thể thành 4 giai đoạn nối tiếp tại áp suất 1 atm):</b></p>' +
          '<ul>' +
            '<li>Với khối lượng nước bảo toàn xuyên suốt 4 giai đoạn <code>m = 50.0 g</code>, ở áp suất <code>1 atm</code> nước tinh khiết nóng chảy đúng tại <code>0.0 °C</code> và sôi đúng tại <code>100.0 °C</code>, chia quá trình thành 4 chặng năng lượng độc lập:</li>' +
            '<li>Chặng 1: Đun nóng nước đá (rắn) từ <code>−10.0 °C</code> lên <code>0.0 °C</code> (<code>ΔT₁ = 0.0 − (−10.0) = 10.0 °C</code>).</li>' +
            '<li>Chặng 2: Nóng chảy đẳng nhiệt hoàn toàn nước đá ở <code>0.0 °C</code> thành nước lỏng ở <code>0.0 °C</code>.</li>' +
            '<li>Chặng 3: Đun nóng nước (lỏng) từ <code>0.0 °C</code> lên điểm sôi <code>100.0 °C</code> (<code>ΔT₃ = 100.0 − 0.0 = 100.0 °C</code>).</li>' +
            '<li>Chặng 4: Hóa hơi đẳng nhiệt hoàn toàn nước lỏng ở <code>100.0 °C</code> thành hơi nước khô ở <code>100.0 °C</code>.</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 1:</b> Thiết lập sơ đồ 4 chặng đầy đủ không sót chuyển pha và không nhầm dấu độ chênh nhiệt độ <code>ΔT₁ = +10.0 °C</code>.</p>' +

          '<p><b>Bước 2 (Tính nhiệt lượng từng giai đoạn theo đơn vị chuẩn Joule):</b> Thay số tường minh cho từng chặng:</p>' +
          '<ul>' +
            '<li><b>Chặng 1 (Nhiệt cảm pha rắn):</b> <code>Q₁ = m × c<sub>đá</sub> × ΔT₁ = 50.0 g × 2.10 J/(g·°C) × 10.0 °C = 1 050 J</code> (<code>1.05 kJ</code>).</li>' +
            '<li><b>Chặng 2 (Nhiệt ẩn nóng chảy 0 °C):</b> <code>Q₂ = m × λ = 50.0 g × 334 J/g = 16 700 J</code> (<code>16.70 kJ</code>).</li>' +
            '<li><b>Chặng 3 (Nhiệt cảm pha lỏng):</b> <code>Q₃ = m × c<sub>nước</sub> × ΔT₃ = 50.0 g × 4.18 J/(g·°C) × 100.0 °C = 20 900 J</code> (<code>20.90 kJ</code>).</li>' +
            '<li><b>Chặng 4 (Nhiệt ẩn hóa hơi 100 °C):</b> <code>Q₄ = m × L = 50.0 g × 2260 J/g = 113 000 J</code> (<code>113.00 kJ</code>).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 2:</b> Bốn chặng tiêu thụ lần lượt <code>1.05 kJ</code>, <code>16.70 kJ</code>, <code>20.90 kJ</code> và <code>113.00 kJ</code>.</p>' +

          '<p><b>Bước 3 (Cộng tổng năng lượng toàn trình &amp; Quy đổi sang đơn vị kJ):</b> Theo Định luật Bảo toàn Năng lượng (tính chất hàm trạng thái của enthalpy ở áp suất không đổi <code>1 atm</code>), tổng nhiệt lượng cần cung cấp bằng tổng của cả 4 chặng:</p>' +
          '<div class="math-block">Q<sub>tổng</sub> = Q₁ + Q₂ + Q₃ + Q₄ = 1 050 + 16 700 + 20 900 + 113 000 = 151 650 J</div>' +
          '<div class="math-block">Q<sub>tổng</sub> (kJ) = ' + H.frac('151 650 J', '1000 J/kJ') + ' = 151.65 kJ</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Tổng nhiệt lượng cần cung cấp cho toàn bộ quá trình là chính xác <code>151.65 kJ</code>.</p>' +

          '<p><b>Bước 4 (Phân tích tỉ trọng vật lí để tự kiểm nghiệm độ lớn kết quả):</b></p>' +
          '<ul>' +
            '<li><b>Kiểm tra cấu trúc năng lượng:</b> Riêng giai đoạn hóa hơi <code>Q₄ = 113.00 kJ</code> chiếm tới <code>74.5%</code> tổng năng lượng (vì vậy vết bỏng do hơi nước <code>100 °C</code> ngưng tụ trên da nguy hiểm gấp hơn <code>6</code> lần so với nước sôi lỏng <code>100 °C</code> cùng khối lượng!).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Đáp số <code>151.65 kJ</code> chính xác tuyệt đối và giải thích sâu sắc hiện tượng an toàn nhiệt trong phòng thí nghiệm.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Đặt khối lượng m làm nhân tử chung — Tính enthalpy riêng toàn trình cho 1.00 g nước):</b> Vì khối lượng mẫu <code>m = 50.0 g</code> không đổi xuyên suốt cả 4 chặng, thay vì nhân <code>50.0</code> bốn lần dễ bấm nhầm máy tính, ta cộng tổng năng lượng cần cho <b><code>1.00 g</code> nước</b> trước:</p>' +
          '<div class="math-block">q<sub>1 gam</sub> = c<sub>đá</sub>ΔT₁ + λ + c<sub>nước</sub>ΔT₃ + L = (2.10 × 10.0) + 334 + (4.18 × 100.0) + 2260 = 21 + 334 + 418 + 2260 = 3033 J/g</div>' +
          '<p><b>Bước 2 (Đổi sang kJ/g rồi nhân một lần duy nhất với 50.0 g):</b> Ta có <code>q<sub>1 gam</sub> = 3.033 kJ/g</code>; nhân với <code>m = 50.0 g</code> (tức nhân <code>100</code> rồi chia đôi!):</p>' +
          '<div class="math-block">Q<sub>tổng</sub> = 50.0 g × 3.033 kJ/g = ' + H.frac('303.3', '2') + ' = 151.65 kJ</div>' +
          '<p><b>Bước 3 (Ưu thế vượt trội của Cách 2):</b> Rút thừa số chung <code>m</code> giảm số phép nhân từ 6 phép xuống đúng 1 phép nhân cuối, cho phép tính nhẩm không cần máy tính mà vẫn chính xác tới phần trăm kilôJoule!</p>',
        finalAnswerHtml: 'Tổng nhiệt lượng cần cung cấp cho toàn bộ quá trình bằng <code>151.65 kJ</code>.',
        answerCalcHtml: '<code>Q = 50.0 × (2.10 × 10 + 334 + 4.18 × 100 + 2260) ÷ 1000 = 50.0 × 3033 ÷ 1000 = 151.65 kJ</code>.',
        answerVerifyHtml: 'Cộng dọc theo <code>kJ</code>: <code>1.05 kJ (làm ấm đá) + 16.70 kJ (nóng chảy) + 20.90 kJ (đun nước) + 113.00 kJ (hóa hơi) = 151.65 kJ</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy tính tổng nhiệt lượng chuyển pha của Bài 4</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Quên giai đoạn hóa hơi Q₄ ở cuối khi đề ghi "thành hơi nước ở 100 °C"):</b> Dừng tính toán ngay khi nước lỏng vừa chạm <code>100 °C</code> (chỉ cộng <code>Q₁ + Q₂ + Q₃ = 1.05 + 16.70 + 20.90 = 38.65 kJ</code>), đánh mất tới gần 3/4 tổng năng lượng của bài toán!</li>' +
            '<li><b>Bẫy 2 (Dùng chung nhiệt dung riêng của nước lỏng 4.18 cho cả đoạn nước đá âm độ):</b> Tính nhầm <code>Q₁ = 50 × 4.18 × 10 = 2.09 kJ</code> thay vì dùng <code>c<sub>đá</sub> = 2.10 J/(g·°C)</code> (dẫn tới đáp số sai <code>152.69 kJ</code>).</li>' +
            '<li><b>Bẫy 3 (Quên chia 1000 đổi từ J sang kJ hoặc sai dấu khi trừ nhiệt độ âm):</b> Điền thẳng <code>151650</code> vào ô đơn vị <code>kJ</code>, hoặc tính nhầm <code>ΔT = 100 − 10 = 90 °C</code>.</li>' +
          '</ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 112: THỰC NGHIỆM ĐO OXY KHÔNG KHÍ, ĂN MÒN GỈ SẮT, NƯỚC CỨNG & BỘT NỞ NaHCO₃
       ====================================================================== */
    {
      id: 112,
      grade: 1,
      domain: 'lab',
      curriculumRank: 12,
      traditions: ['uk_eu', 'eu_cont', 'vn'],
      topic: 'Chuyên đề 12: Thực Nghiệm Đo Oxy Không Khí, Ăn Mòn Gỉ Sắt, Nước Cứng & Bột Nở NaHCO₃',
      shortTitle: 'Thực Nghiệm Đo Oxy Không Khí, Ăn Mòn Gỉ Sắt, Nước Cứng & Bột Nở NaHCO₃',
      title: 'Thí Nghiệm Hai Xi-Lanh Phoi Đồng Nung Đỏ Đo Phần Trăm Thể Tích Oxy Không Khí',
      exam: 'UK GCSE Required Practical, EuChO Lab & KHTN Lớp 6–7',
      stars: 3,
      vizId: 'chem_112_air_water',
      vizTitle: 'Hệ Hai Xi-Lanh Đo Oxy Không Khí Qua Phoi Đồng Nung Đỏ & Phân Tích Đời Sống',
      vizGuideHtml: 'Kéo thanh trượt số chu kỳ bơm khí qua ống phoi đồng nung đỏ và quá trình làm nguội để quan sát sự đổi màu Cu ⟶ CuO đen và độ sụt thể tích đúng 21%.',
      answerUnit: '%',
      answerTolerance: { value: 21, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập % thể tích khí O₂ trong không khí khô...',
      acceptedAnswers: ['21', '21.0', '21,0'],
      statementHtml:
        '<p>Để xác định hàm lượng oxy trong không khí bằng phương pháp thực nghiệm chính xác, học sinh lắp một hệ kín gồm hai xi-lanh thủy tinh có vạch chia nối thông nhau qua một ống thạch anh nhồi phoi đồng đỏ (<code>Cu</code>) lấy dư được đốt nóng bằng đèn cồn (<code>2Cu(r) + O₂(k) ⟶ 2CuO(r)</code>). Ban đầu ở nhiệt độ phòng <code>25 °C</code> và áp suất <code>1 atm</code>, hệ chứa tổng cộng <code>120.0 mL</code> không khí khô. Học sinh ấn pít-tông bơm luồng khí qua lại lớp đồng nung nóng nhiều lần cho đến khi thể tích không giảm thêm nữa, sau đó tắt đèn và để toàn bộ hệ nguội hẳn về đúng <code>25 °C, 1 atm</code> thì đọc được thể tích khí còn lại là <code>94.8 mL</code>.</p>' +
        '<p>Tính phần trăm theo thể tích của khí <code>O₂</code> trong mẫu không khí khô (theo đơn vị <code>%</code>).</p>',
      hints: [
        'Trong không khí khô (gồm chủ yếu <code>N₂</code>, <code>O₂</code>, gần <code>1% Ar</code> và vết <code>CO₂</code>), chỉ có duy nhất khí <code>O₂</code> bị phoi đồng nung đỏ giữ lại dưới dạng chất rắn màu đen <code>CuO</code> (thể tích chất rắn <code>CuO</code> sinh ra xấp xỉ bằng thể tích <code>Cu</code> đã mất nên thay đổi thể tích pha rắn không đáng kể).',
        'Vì cả thể tích đầu (<code>120.0 mL</code>) và thể tích sau (<code>94.8 mL</code>) đều được đo ở cùng nhiệt độ <code>25 °C</code> và áp suất <code>1 atm</code>, độ giảm thể tích khí <code>ΔV = 120.0 − 94.8</code> chính là thể tích của khí nào?',
        'Lấy thể tích khí <code>O₂</code> đã phản ứng chia cho thể tích mẫu không khí khô ban đầu (<code>120.0 mL</code>) rồi nhân <code>100%</code>.'
      ],
      thinkingHtml:
        '<p><b>Giải nghĩa bản chất từ gốc:</b> Tại sao thí nghiệm đo <code>%O₂</code> trong không khí lại dùng <b>phoi đồng <code>Cu</code></b> mà không dùng mẩu than <code>C</code> hay lưu huỳnh <code>S</code> đốt cháy? Nếu đốt than (<code>C + O₂ ⟶ CO₂</code>), cứ mất đi <code>1</code> phân tử khí <code>O₂</code> lại sinh ra bù đúng <code>1</code> phân tử khí <code>CO₂</code> nên pít-tông đứng im không hề co lại! Ngược lại, phoi đồng <code>Cu</code> (rắn, màu đỏ) bắt giữ chọn lọc khí <code>O₂</code> khóa chặt vào mạng tinh thể rắn <code>CuO</code> (màu đen) mà không sinh ra bất kỳ chất khí mới nào, đồng thời hoàn toàn trơ với khí <code>N₂</code> và <code>Ar</code>. Ba thao tác kỹ thuật sống còn trong đề bài — <b>(1) lấy <code>Cu</code> dư</b>, <b>(2) bơm khí qua lại tới thể tích không đổi</b>, và <b>(3) để nguội hệ về đúng <code>25 °C, 1 atm</code></b> — chính là ba điều kiện cần và đủ đảm bảo độ co thể tích của xi-lanh bằng đúng <code>100%</code> thể tích khí <code>O₂</code> ban đầu!</p>' +
        '<ol>' +
          '<li><b>Mở khóa 1 (Kiểm chứng tính chọn lọc hóa học và chuyển pha Khí ⟶ Rắn):</b> Phản ứng <code>2Cu(r) + O₂(k) ⟶ 2CuO(r)</code> rút sạch pha khí <code>O₂</code> vào pha rắn mà không đụng chạm tới <code>N₂, Ar</code>.</li>' +
          '<li><b>Mở khóa 2 (Đồng bộ trạng thái đo trước và sau ở 25 °C, 1 atm):</b> Nhờ hệ đã nguội về đúng <code>(T, P)</code> ban đầu, hiệu số <code>ΔV = V<sub>đầu</sub> − V<sub>sau</sub> = 120.0 − 94.8 = 25.2 mL</code> chính là thể tích riêng của <code>O₂</code> ở <code>25 °C, 1 atm</code>.</li>' +
          '<li><b>Mở khóa 3 (Quy về phần trăm thể tích chuẩn không khí khô):</b> Chia <code>25.2 mL</code> cho <code>120.0 mL</code> để kiểm chứng hằng số khí quyển Trái Đất <code>~21% O₂</code>.</li>' +
        '</ol>',
      solutions: [
        {
          tab: 'Cách 1: Độ giảm thể tích ΔV ★',
          title: 'Tính trực tiếp thể tích O₂ bị hấp thụ từ độ hụt thể tích hệ kín sau khi làm nguội về cùng (T, P)',
          bodyHtml:
            '<p><b>Bước 1 (Phân tích phản ứng chọn lọc trong ống thạch anh &amp; Kiểm tra điều kiện đo):</b></p>' +
            '<ul>' +
              '<li>Mẫu không khí khô ban đầu có thể tích <code>V<sub>đầu</sub> = 120.0 mL</code> (đo tại <code>25 °C, 1 atm</code>), chứa hỗn hợp các khí <code>N₂, O₂, Ar</code> và vết <code>CO₂</code>.</li>' +
              '<li>Khi bơm khí qua ống phoi đồng nung nóng, chỉ có duy nhất khí <code>O₂</code> xảy ra phản ứng hóa học chuyển từ pha khí sang pha rắn màu đen: <code>2Cu(r, đỏ) + O₂(k)</code> ' + H.rxn('t°') + ' <code>2CuO(r, đen)</code>.</li>' +
              '<li>Vì <code>Cu</code> lấy dư và khí được bơm qua lại cho tới khi thể tích ngừng giảm nên <code>O₂</code> đã phản ứng hết <code>100%</code>; phần khí còn lại <code>V<sub>sau</sub> = 94.8 mL</code> (đã làm nguội về đúng <code>25 °C, 1 atm</code>) là toàn bộ các khí không phản ứng (<code>N₂, Ar, CO₂</code>).</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Cả hai phép đo <code>120.0 mL</code> và <code>94.8 mL</code> đều ở cùng <code>(25 °C, 1 atm)</code> và toàn bộ <code>O₂</code> đã bị tách sạch khỏi pha khí.</p>' +

            '<p><b>Bước 2 (Tính thể tích khí O₂ có trong mẫu không khí khô ban đầu):</b> Vì thể tích của lớp rắn <code>CuO</code> sinh ra chênh lệch không đáng kể so với <code>Cu</code> kim loại đã phản ứng (dưới vài phần nghìn mililít), độ giảm thể tích pha khí trong xi-lanh chính bằng thể tích khí <code>O₂</code> ở <code>25 °C, 1 atm</code>:</p>' +
            '<div class="math-block">V(O₂) = ΔV = V<sub>đầu</sub> − V<sub>sau</sub> = 120.0 mL − 94.8 mL = 25.2 mL</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Trong <code>120.0 mL</code> không khí khô ban đầu có mặt chính xác <code>25.2 mL</code> khí <code>O₂</code>.</p>' +

            '<p><b>Bước 3 (Tính phần trăm theo thể tích của khí O₂ trong mẫu không khí khô):</b> Áp dụng công thức phần trăm thể tích chất khí ở cùng điều kiện nhiệt độ và áp suất:</p>' +
            '<div class="math-block">%V(O₂) = ' + H.frac('V(O₂)', 'V<sub>đầu</sub>') + ' × 100% = ' + H.frac('25.2 mL', '120.0 mL') + ' × 100% = 0.210 × 100% = 21.0%</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Khí <code>O₂</code> chiếm chính xác <code>21%</code> (<code>21.0%</code>) thể tích không khí khô.</p>' +

            '<p><b>Bước 4 (Đối chiếu thực tế khí quyển &amp; Kiểm định quy trình thực nghiệm):</b></p>' +
            '<ul>' +
              '<li><b>Đối chiếu chuẩn khí quyển Trái Đất:</b> Không khí khô sạch ở mực nước biển gồm <code>~78.08% N₂</code>, <code>~20.95% O₂</code> (làm tròn chuẩn <code>21.0%</code>), <code>~0.93% Ar</code> và <code>~0.04% CO₂</code> — kết quả thí nghiệm <code>21%</code> phản ánh hoàn hảo thực tế tự nhiên!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Đáp số <code>21%</code> chính xác tuyệt đối cả về định lượng thực nghiệm lẫn kiến thức khoa học tự nhiên.</p>'
        },
        {
          tab: 'Cách 2: Phần bù khí trơ 79%',
          title: 'Tính phần trăm thể tích hỗn hợp khí trơ còn lại (N₂ + Ar + CO₂) rồi lấy phần bù 100%',
          bodyHtml:
            '<p><b>Bước 1 (Nhóm toàn bộ các khí không tác dụng với Cu thành cấu tử "khí trơ biểu kiến"):</b></p>' +
            '<ul>' +
              '<li>Chia mẫu không khí khô thành hai nhóm chất khí độc lập: Nhóm A gồm khí hoạt động với đồng nung đỏ là <code>O₂</code>; Nhóm B gồm toàn bộ các khí không phản ứng với đồng là <code>(N₂ + Ar + CO₂)</code>.</li>' +
              '<li>Trong suốt quá trình nung và làm nguội về lại <code>25 °C, 1 atm</code>, số phân tử và thể tích của Nhóm B được bảo toàn nguyên vẹn: <code>V(Nhóm B) = V<sub>sau</sub> = 94.8 mL</code>.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Khóa thể tích bất biến của phần khí không phản ứng là <code>94.8 mL</code> trên tổng <code>120.0 mL</code>.</p>' +

            '<p><b>Bước 2 (Tính tỉ phần phần trăm thể tích của nhóm khí còn lại trong xi-lanh):</b> Chia trực tiếp chỉ số đọc được trên xi-lanh lúc sau cho thể tích nạp ban đầu:</p>' +
            '<div class="math-block">%V<sub>còn lại</sub> = ' + H.frac('V<sub>sau</sub>', 'V<sub>đầu</sub>') + ' × 100% = ' + H.frac('94.8 mL', '120.0 mL') + ' × 100% = 0.790 × 100% = 79.0%</div>' +
            '<p>✅ <b>Chốt Bước 2:</b> Các khí không phải oxy (<code>N₂, Ar, CO₂</code>) chiếm tổng cộng <code>79.0%</code> thể tích mẫu không khí khô.</p>' +

            '<p><b>Bước 3 (Lấy phần bù từ tổng thể tích 100.0% theo Định luật Cộng Thể tích Amagat):</b> Vì các khí ở <code>25 °C, 1 atm</code> xử sự như khí lý tưởng nên tổng phần trăm thể tích bằng <code>100.0%</code>:</p>' +
            '<div class="math-block">%V(O₂) = 100.0% − %V<sub>còn lại</sub> = 100.0% − 79.0% = 21.0%</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Thu được <code>%V(O₂) = 21.0%</code> bằng phép lấy phần bù trực tiếp.</p>' +

            '<p><b>Bước 4 (Ý nghĩa lịch sử Hóa học — Cách phát hiện khí hiếm Argon của Lord Rayleigh &amp; Ramsay 1894):</b></p>' +
            '<ul>' +
              '<li><b>Câu chuyện Nobel:</b> Chính nhờ cân phần "khí trơ <code>79.0%</code> còn lại sau khi tách sạch <code>O₂</code> từ không khí" này, Lord Rayleigh phát hiện nó nặng hơn một chút so với khí <code>N₂</code> tinh khiết điều chế từ <code>NH₄NO₂</code>, từ đó khám phá ra gần <code>1%</code> khí hiếm <b>Argon (<code>Ar</code>)</b> ẩn mình trong không khí!</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Thấu hiểu bản chất thành phần <code>79%</code> khí còn lại (<code>~78% N₂ + ~1% Ar</code>) và đáp số <code>21% O₂</code>.</p>'
        },
        {
          tab: 'Cách 3: Phần mol Avogadro & Độ tăng rắn',
          title: 'Quy đổi sang số milimol khí theo Định luật Avogadro (%n = %V) và kiểm chứng độ tăng khối lượng ống đồng',
          bodyHtml:
            '<p><b>Bước 1 (Áp dụng Định luật Avogadro chuyển bài toán thể tích sang số mol khí):</b></p>' +
            '<ul>' +
              '<li>Theo phương trình trạng thái khí lý tưởng <code>n = PV ÷ (RT)</code>, tại điều kiện cố định <code>T = 298.15 K (25 °C)</code> và <code>P = 1.00 atm</code>, thể tích mol của mọi chất khí đều bằng một hằng số chung <code>V<sub>m</sub> = RT ÷ P ≈ 24.465 L/mol = 24.465 mL/mmol</code>.</li>' +
              '<li>Tổng số milimol khí ban đầu và sau phản ứng lần lượt là <code>n<sub>đầu</sub> = 120.0 ÷ V<sub>m</sub></code> (<code>≈ 4.9050 mmol</code>) và <code>n<sub>sau</sub> = 94.8 ÷ V<sub>m</sub></code> (<code>≈ 3.8749 mmol</code>).</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 1:</b> Biểu diễn toàn bộ lượng khí qua hằng số thể tích mol <code>V<sub>m</sub></code> tại <code>25 °C, 1 atm</code>.</p>' +

            '<p><b>Bước 2 (Tính số milimol O₂ đã chuyển vào CuO và đối chiếu khối lượng ống thạch anh):</b> Độ hụt số mol phân tử khí chính bằng số mol khí <code>O₂</code> đã phản ứng với đồng:</p>' +
            '<div class="math-block">n(O₂) = n<sub>đầu</sub> − n<sub>sau</sub> = ' + H.frac('120.0 − 94.8', 'V<sub>m</sub>') + ' = ' + H.frac('25.2', 'V<sub>m</sub>') + ' &nbsp;(≈ 1.0300 mmol O₂)</div>' +
            '<p>(Nếu đặt ống thạch anh chứa phoi đồng lên cân phân tích trước và sau thí nghiệm, ta cũng sẽ thấy ống nặng thêm đúng <code>Δm<sub>ống</sub> = m(O₂) ≈ 1.0300 mmol × 32.0 mg/mmol ≈ 32.96 mg</code>!).</p>' +
            '<p>✅ <b>Chốt Bước 2:</b> Liên thông trọn vẹn phép đo thể tích xi-lanh với phép cân trọng lượng ống phản ứng.</p>' +

            '<p><b>Bước 3 (Triệt tiêu hằng số V<sub>m</sub> để suy ra phần trăm số mol bằng phần trăm thể tích):</b> Lập tỉ số phần trăm số mol của <code>O₂</code> trong hỗn hợp không khí khô:</p>' +
            '<div class="math-block">%V(O₂) = %n(O₂) = ' + H.frac('n(O₂)', 'n<sub>đầu</sub>') + ' × 100% = ' + H.frac('25.2 ÷ V<sub>m</sub>', '120.0 ÷ V<sub>m</sub>') + ' × 100% = ' + H.frac('25.2', '120.0') + ' × 100% = 21.0%</div>' +
            '<p>✅ <b>Chốt Bước 3:</b> Thừa số <code>V<sub>m</sub></code> tự giản ước sạch sẽ, khẳng định <code>%V(O₂) = %n(O₂) = 21.0%</code> không phụ thuộc vào giá trị xấp xỉ của <code>R</code>.</p>' +

            '<p><b>Bước 4 (Cảnh báo sự khác biệt giữa % thể tích và % khối lượng của O₂ trong không khí):</b></p>' +
            '<ul>' +
              '<li><b>Phân biệt rạch ròi:</b> Vì <code>M(O₂) = 32.0</code> nặng hơn phân tử khối trung bình không khí <code>M̄<sub>kk</sub> ≈ 28.97</code>, nên dù <code>O₂</code> chiếm <code>21.0%</code> về <b>thể tích (và số mol)</b>, nó lại chiếm tới <code>21.0% × (32.0 ÷ 28.97) ≈ 23.2%</code> về <b>khối lượng</b>! Đề hỏi phần trăm thể tích nên đáp số chuẩn là <code>21%</code>.</li>' +
            '</ul>' +
            '<p>✅ <b>Chốt Bước 4:</b> Nắm chắc cả ba góc độ thể tích, số mol và khối lượng của phép phân tích không khí.</p>'
        }
      ],
      finalAnswerHtml: 'Phần trăm theo thể tích của khí <code>O₂</code> trong mẫu không khí khô bằng <code>21%</code>.',
      answerCalcHtml: '<code>V(O₂) = 120.0 − 94.8 = 25.2 mL ⟹ %V(O₂) = (25.2 ÷ 120.0) × 100% = 21.0%</code>.',
      answerVerifyHtml: 'Thể tích khí còn lại sau khi hấp thụ sạch <code>O₂</code> là <code>120.0 × (100% − 21.0%) = 120.0 × 0.79 = 94.8 mL</code> (trùng khít số đọc xi-lanh 100%).',
      trapHtml:
        '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm đo oxy không khí thường gặp</div>' +
        '<ul>' +
          '<li><b>Bẫy 1 (Lấy thẳng thể tích còn lại 94.8 mL chia cho 120.0 mL mà quên trừ):</b> Tính nhầm phần trăm của hỗn hợp khí trơ còn lại <code>(94.8 ÷ 120.0) × 100% = 79%</code> rồi điền luôn làm phần trăm của <code>O₂</code> (dẫn tới đáp số sai <code>79%</code>!).</li>' +
          '<li><b>Bẫy 2 (Chia độ giảm thể tích 25.2 mL cho mẫu số 94.8 mL lúc sau thay vì 120.0 mL ban đầu):</b> Nhầm mẫu số tham chiếu thành lượng khí còn lại <code>(25.2 ÷ 94.8) × 100% = 26.58%</code> (dẫn tới đáp số sai <code>26.6%</code>).</li>' +
          '<li><b>Bẫy 3 (Bỏ qua sai số thực nghiệm khi đọc thể tích lúc ống còn nóng hoặc thiếu Cu):</b> Trong câu hỏi giải thích thực hành, nếu đọc vội khi khí chưa nguội về <code>25 °C</code> thì khí giãn nở làm <code>V<sub>sau</sub> &gt; 94.8 mL</code>, dẫn tới kết quả đo <code>%O₂</code> bị thấp giả tạo (<code>&lt; 21%</code>)!</li>' +
        '</ul>',
      mindsetHtml: '<p><b>Chốt kỹ thuật phòng thí nghiệm:</b> Mọi phép đo thể tích khí bằng phản ứng hấp thụ pha rắn chỉ chính xác khi thỏa mãn đủ 3 chốt: <b>chất hấp thụ lấy dư</b>, <b>không sinh sản phẩm khí phụ</b> và <b>đưa hệ về đúng <code>(T, P)</code> ban đầu trước khi đọc vạch chia</b>.</p>',

      exam2: {
        title: 'Kiểm Định Độ Tinh Khiết Bột Nở Làm Bánh NaHCO₃ Bị Lẫn Sôđa Na₂CO₃',
        exam: 'EuChO / UK GCSE Quantitative Chemistry & HSG KHTN 7',
        twistSummary: 'Phương pháp phân tích nhiệt trọng lượng ở 200 °C: Na₂CO₃ bền nhiệt nằm nguyên, còn 2 mol NaHCO₃ phân hủy bay mất đồng thời cả 1 mol CO₂ lẫn 1 mol hơi H₂O (tổng độ hụt Δm = 62.0 g).',
        answerUnit: '%',
        answerTolerance: { value: 84, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập % khối lượng NaHCO₃ trong mẫu bột nở...',
        acceptedAnswers: ['84', '84.0', '84,0'],
        statementHtml:
          '<p>Bột nở làm bánh (<i>baking soda</i>) để lâu ngày trong bao bì hở hoặc bảo quản nơi nóng ẩm thường bị phân hủy một phần thành sôđa khan <code>Na₂CO₃</code>. Để kiểm định chất lượng, học sinh cân một mẫu bột nở nặng <code>20.0 g</code> (chỉ gồm <code>NaHCO₃</code> có <code>M = 84.0 g/mol</code> và tạp chất <code>Na₂CO₃</code> khan bền nhiệt không bị phân hủy ở <code>200 °C</code>) rồi nung ở <code>200 °C</code> đến khối lượng không đổi theo phản ứng: <code>2NaHCO₃(r) ⟶ Na₂CO₃(r) + CO₂↑ + H₂O↑</code>. Sau khi làm nguội trong bình hút ẩm, chất rắn khan còn lại cân nặng <code>13.8 g</code> (cho <code>Na = 23, C = 12, O = 16, H = 1</code>).</p>' +
          '<p>Tính phần trăm khối lượng <code>NaHCO₃</code> nguyên chất trong mẫu bột nở ban đầu (theo đơn vị <code>%</code>).</p>',
        hints: [
          'Ở nhiệt độ lò nung <code>200 °C</code>, nước sinh ra ở thể <b>hơi (<code>H₂O↑</code>)</b> nên thoát ra ngoài cùng với khí <code>CO₂↑</code>! Vậy độ giảm khối lượng chất rắn <code>Δm = 20.0 − 13.8 = 6.20 g</code> là tổng khối lượng của những chất nào?',
          'Nhìn phương trình <code>2NaHCO₃(r) ⟶ Na₂CO₃(r) + CO₂↑ + H₂O↑</code>: cứ <code>2 mol NaHCO₃</code> bị nhiệt phân thì khối lượng chất rắn hụt đi bao nhiêu gam (<code>44.0 + 18.0 = ?</code>)?',
          'Dùng tỉ lệ tăng giảm khối lượng để suy thẳng ra số mol <code>NaHCO₃</code> đã bị phân hủy từ con số hụt <code>6.20 g</code>, rồi tính khối lượng và phần trăm <code>NaHCO₃</code> trong <code>20.0 g</code> mẫu.'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Bí mật giúp chiếc bánh bông lan nở xốp mềm trong lò nướng <code>200 °C</code> chính là phản ứng nhiệt phân <code>2NaHCO₃(r) ⟶ Na₂CO₃(r) + CO₂(k) + H₂O(h)</code>: các bọt khí <code>CO₂</code> và hơi nước <code>H₂O</code> bung ra đẩy phồng khung bột bánh! Khi áp dụng phản ứng này để kiểm nghiệm độ tinh khiết trong chén sứ, cái bẫy lớn nhất khiến học sinh mất điểm là quen tay như bài nung đá vôi <code>CaCO₃</code> — tưởng phần khối lượng rắn giảm đi <code>6.20 g</code> chỉ có mỗi khí <code>CO₂ (44 g/mol)</code> mà quên mất ở <code>200 °C</code> (cao gấp đôi điểm sôi của nước!), <b>cả <code>1 mol</code> hơi nước <code>H₂O (18 g/mol)</code> cũng bay hơi sạch sẽ khỏi chén nung</b>! Do đó mỗi cặp <code>2 mol NaHCO₃ (168.0 g)</code> chuyển thành <code>1 mol Na₂CO₃ (106.0 g)</code> làm chất rắn nhẹ đi đúng <code>44.0 + 18.0 = 62.0 g</code> (tức cứ <code>1 mol NaHCO₃</code> giảm <code>31.0 g</code>).</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Tính tổng khối lượng pha hơi bay đi từ chén nung):</b> Vì tạp chất <code>Na₂CO₃</code> có sẵn bền nhiệt tới trên <code>850 °C</code> nên toàn bộ độ hụt khối lượng rắn <code>Δm = 20.0 − 13.8 = 6.20 g</code> hoàn toàn do sự nhiệt phân của <code>NaHCO₃</code> gây ra.</li>' +
            '<li><b>Mở khóa 2 (Xác lập độ giảm khối lượng mol hợp thức ΔM = 62.0 g cho 2 mol NaHCO₃):</b> Cứ <code>2 mol NaHCO₃</code> phân hủy hoàn toàn giải phóng <code>1 mol CO₂ + 1 mol H₂O = 62.0 g</code> khí và hơi.</li>' +
            '<li><b>Mở khóa 3 (Quy ngược về khối lượng NaHCO₃ gốc):</b> Lập tỉ số <code>6.20 ÷ 62.0 = 0.100</code> chu kỳ phản ứng ⟹ <code>n(NaHCO₃) = 0.200 mol</code> rồi tính phần trăm trên mẫu <code>20.0 g</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Phân tích diễn biến nhiệt phân ở 200 °C &amp; Tính độ hụt khối lượng chất rắn):</b></p>' +
          '<ul>' +
            '<li>Mẫu ban đầu <code>m<sub>đầu</sub> = 20.0 g</code> gồm hai muối rắn là <code>NaHCO₃</code> (<code>M = 84.0 g/mol</code>) và <code>Na₂CO₃</code> khan (<code>M = 106.0 g/mol</code>).</li>' +
            '<li>Khi nung ở <code>200 °C</code> đến khối lượng không đổi, lượng <code>Na₂CO₃</code> có sẵn không bị phân hủy, chỉ có <code>NaHCO₃</code> nhiệt phân hoàn toàn giải phóng cả khí <code>CO₂</code> lẫn hơi nước <code>H₂O</code> thoát khỏi chén:</li>' +
          '</ul>' +
          '<div class="math-block">2NaHCO₃(r) &nbsp;' + H.rxn('200 °C') + '&nbsp; Na₂CO₃(r) + CO₂(k)↑ + H₂O(h)↑</div>' +
          '<p>Tổng khối lượng hỗn hợp khí <code>CO₂</code> và hơi <code>H₂O</code> bay ra bằng đúng độ giảm khối lượng chất rắn:</p>' +
          '<div class="math-block">Δm<sub>rắn giảm</sub> = m(CO₂) + m(H₂O) = 20.0 g − 13.8 g = 6.20 g</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Khối lượng chất rắn giảm đi đúng <code>6.20 g</code> do sự thất thoát đồng thời của cặp <code>(CO₂ + H₂O)</code> theo tỉ lệ mol <code>1 : 1</code>.</p>' +

          '<p><b>Bước 2 (Áp dụng Phương pháp Tăng giảm khối lượng tìm số mol NaHCO₃):</b> Theo phương trình cân bằng, cứ <code>2 mol NaHCO₃</code> (<code>2 × 84.0 = 168.0 g</code>) chuyển thành <code>1 mol Na₂CO₃</code> (<code>106.0 g</code>) thì khối lượng chất rắn giảm đi <code>168.0 − 106.0 = 62.0 g</code> (bằng đúng <code>M(CO₂) + M(H₂O) = 44.0 + 18.0 = 62.0 g</code>, tức giảm <code>31.0 g</code> trên mỗi mol <code>NaHCO₃</code>). Vậy số mol <code>NaHCO₃</code> có trong mẫu ban đầu là:</p>' +
          '<div class="math-block">n(NaHCO₃) = 2 × ' + H.frac('Δm<sub>rắn giảm</sub>', '62.0 g/mol') + ' = ' + H.frac('6.20 g', '31.0 g/mol') + ' = 0.200 mol</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Mẫu bột nở chứa chính xác <code>0.200 mol NaHCO₃</code> nguyên chất.</p>' +

          '<p><b>Bước 3 (Tính khối lượng và phần trăm khối lượng NaHCO₃ trong mẫu bột nở):</b> Nhân số mol <code>NaHCO₃</code> với khối lượng mol <code>84.0 g/mol</code> rồi chia cho khối lượng mẫu gốc <code>20.0 g</code>:</p>' +
          '<div class="math-block">m(NaHCO₃) = 0.200 mol × 84.0 g/mol = 16.8 g ⟹ %m(NaHCO₃) = ' + H.frac('16.8 g', '20.0 g') + ' × 100% = 84.0%</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Phần trăm khối lượng <code>NaHCO₃</code> nguyên chất trong mẫu bột nở ban đầu bằng đúng <code>84%</code> (<code>84.0%</code>).</p>' +

          '<p><b>Bước 4 (Kiểm chứng ngược khối lượng bã rắn khan 13.8 g &amp; Kết luận):</b></p>' +
          '<ul>' +
            '<li><b>Kiểm toán chất rắn sau nung:</b> Khối lượng tạp chất <code>Na₂CO₃</code> ban đầu là <code>20.0 − 16.8 = 3.20 g</code>; lượng <code>Na₂CO₃</code> mới sinh ra từ <code>0.200 mol NaHCO₃</code> là <code>0.100 mol × 106.0 = 10.60 g</code>. Cộng tổng chất rắn sau nung: <code>3.20 + 10.60 = 13.80 g</code> (trùng khít 100% với số cân đề bài!).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Nghiệm <code>84%</code> khép kín hoàn toàn mọi phương trình bảo toàn khối lượng và bảo toàn nguyên tố Natri.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Lập hệ hai phương trình đại số theo số mol ban đầu và Bảo toàn nguyên tố Na):</b> Gọi <code>x = n(NaHCO₃)</code> và <code>y = n(Na₂CO₃ tạp chất)</code> trong <code>20.0 g</code> mẫu đầu. Tổng khối lượng ban đầu cho phương trình thứ nhất: <code>84.0x + 106.0y = 20.0</code>. Sau khi nung hoàn toàn, toàn bộ nguyên tố Natri dồn hết về một chất rắn duy nhất là <code>Na₂CO₃</code> có số mol <code>0.5x + y</code> và nặng <code>13.8 g</code>:</p>' +
          '<div class="math-block">(0.5x + y) × 106.0 = 13.8 ⟺ 53.0x + 106.0y = 13.8</div>' +
          '<p><b>Bước 2 (Trừ vế theo vế khử ngay ẩn y ngay cả khi y là số thập phân lẻ!):</b> Chú ý trong bài này <code>106.0y = 3.20 g</code> nên <code>y = 3.20 ÷ 106</code> là phân số lẻ; nếu giữ nguyên cụm khối lượng <code>m<sub>sôđa</sub> = 106.0y</code> không chia ra số thập phân mà lấy trực tiếp phương trình <code>(1) − (2)</code>:</p>' +
          '<div class="math-block">(84.0 − 53.0)x = 20.0 − 13.8 ⟹ 31.0x = 6.20 ⟹ x = 0.200 mol ⟹ %m(NaHCO₃) = ' + H.frac('0.200 × 84.0', '20.0') + ' × 100% = 84.0%</div>' +
          '<p><b>Bước 3 (Bài học đại số tinh tế):</b> Hiệu số hệ số <code>84.0 − 53.0 = 31.0 g/mol</code> ở Cách 2 chính là một nửa của <code>62.0 g = M(CO₂) + M(H₂O)</code> ở Cách 1! Kỹ thuật giữ nguyên cụm <code>106.0y</code> giúp không bao giờ bị vướng sai số làm tròn của tạp chất trơ.</p>',
        finalAnswerHtml: 'Phần trăm khối lượng <code>NaHCO₃</code> nguyên chất trong mẫu bột nở ban đầu bằng <code>84%</code>.',
        answerCalcHtml: '<code>Δm = 20.0 − 13.8 = 6.20 g = m(CO₂ + H₂O) ⟹ n(NaHCO₃) = 2 × (6.20 ÷ 62.0) = 0.200 mol ⟹ %m(NaHCO₃) = (0.200 × 84.0 ÷ 20.0) × 100% = 84.0%</code>.',
        answerVerifyHtml: '<code>16.8 g NaHCO₃ (0.20 mol)</code> nung tạo <code>0.10 mol Na₂CO₃ = 10.6 g</code>; cộng với <code>3.2 g Na₂CO₃</code> sẵn có bằng đúng <code>13.8 g</code> bã rắn khan (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy kiểm định bột nở baking soda của Bài 2</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Quên hơi nước H₂O cũng bay hơi ở 200 °C — chia nhầm 6.20 cho 44 thay vì 62):</b> Tưởng chỉ có <code>CO₂</code> bay đi nên tính <code>n(CO₂) = 6.20 ÷ 44.0 = 0.1409 mol ⟹ m(NaHCO₃) = 23.67 g &gt; 20.0 g</code> (vượt quá cả khối lượng mẫu ban đầu!).</li>' +
            '<li><b>Bẫy 2 (Quên hệ số 2 trước NaHCO₃ trong phương trình nhiệt phân):</b> Tính đúng <code>n(CO₂) = n(H₂O) = 6.20 ÷ 62.0 = 0.100 mol</code> nhưng gán nhầm <code>n(NaHCO₃) = 0.100 mol</code> thay vì <code>2 × 0.100 = 0.200 mol</code> (dẫn tới đáp số mất một nửa: <code>42%</code>).</li>' +
            '<li><b>Bẫy 3 (Tính nhầm toàn bộ 13.8 g chất rắn sau nung đều sinh ra từ NaHCO₃):</b> Quên mất trong <code>13.8 g</code> còn chứa phần <code>Na₂CO₃</code> tạp chất có sẵn từ đầu, lấy <code>(13.8 ÷ 106) × 2 × 84 = 21.87 g &gt; 20.0 g</code>.</li>' +
          '</ul>'
      },

      exam3: {
        title: 'Đun Sôi Nước Cứng Tạm Thời & Tính Lượng Cặn Đá Vôi Bám Đáy Ấm',
        exam: 'Đề Thi HSG KHTN & Hóa Học Môi Trường Châu Âu (Wasserhärte)',
        twistSummary: 'Xử lý dung dịch nước cứng tạm thời chứa đồng thời hai muối hiđrocacbonat Ca(HCO₃)₂ và Mg(HCO₃)₂ ở nồng độ loãng milimol/L qua thể tích tích lũy 20.0 L.',
        answerUnit: 'g',
        answerTolerance: { value: 7.52, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập tổng khối lượng cặn rắn bám đáy ấm (g)...',
        acceptedAnswers: ['7.52', '7,52'],
        statementHtml:
          '<p>Một nguồn nước ngầm chảy qua vùng núi đá vôi – đôlômit bị nhiễm độ cứng tạm thời, chứa đồng thời hai muối hòa tan là canxi hiđrocacbonat <code>Ca(HCO₃)₂</code> có nồng độ <code>0.0025 M</code> và magie hiđrocacbonat <code>Mg(HCO₃)₂</code> có nồng độ <code>0.0015 M</code>. Khi gia đình đun sôi kỹ tổng cộng <code>20.0 L</code> nước này trong ấm điện, toàn bộ muối hiđrocacbonat bị nhiệt phân hoàn toàn tạo thành lớp cặn rắn kết tủa bám dưới đáy ấm gồm <code>CaCO₃↓</code> (<code>M = 100.0 g/mol</code>) và <code>MgCO₃↓</code> (<code>M = 84.0 g/mol</code>, coi lượng tan còn lại và sự thủy phân tiếp của <code>MgCO₃</code> không đáng kể).</p>' +
          '<p>Tính tổng khối lượng cặn rắn bám dưới đáy ấm sau khi đun sôi <code>20.0 L</code> nước trên (theo đơn vị <code>g</code>).</p>',
        hints: [
          'Áp dụng công thức nồng độ mol <code>n = C<sub>M</sub> × V</code> cho tổng thể tích <code>V = 20.0 L</code> để tính số mol của từng muối <code>Ca(HCO₃)₂</code> và <code>Mg(HCO₃)₂</code>.',
          'Viết phương trình nhiệt phân <code>M(HCO₃)₂ ⟶ MCO₃↓ + CO₂↑ + H₂O</code> (với <code>M = Ca, Mg</code>): chú ý mỗi mol muối hiđrocacbonat sinh ra đúng <b><code>1 mol</code></b> kết tủa cacbonat (còn nửa lượng cacbon kia bay đi thành <code>CO₂↑</code>!).',
          'Tính riêng khối lượng <code>CaCO₃</code> (<code>× 100.0</code>) và khối lượng <code>MgCO₃</code> (<code>× 84.0</code>) rồi cộng tổng hai kết tủa lại.'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Hiện tượng đáy ấm đun nước hoặc thanh nhiệt bình nóng lạnh ở vùng núi đá vôi đóng một lớp vảy trắng cứng làm tốn điện chính là quá trình khử <b>nước cứng tạm thời</b> bằng nhiệt! Trong tự nhiên, nước mưa hòa tan khí <code>CO₂</code> bào mòn đá vôi và đá đôlômit tạo thành các muối tan <code>Ca(HCO₃)₂</code>, <code>Mg(HCO₃)₂</code>. Khi đun sôi, quá trình này chạy ngược lại hoàn toàn: hai gốc <code>HCO₃⁻</code> tự trao đổi proton với nhau (<code>2HCO₃⁻ ⟶ CO₃²⁻ + CO₂↑ + H₂O</code>), đuổi khí <code>CO₂</code> đi và trả lại đúng <code>1</code> gốc <code>CO₃²⁻</code> kết hợp với <code>Ca²⁺ / Mg²⁺</code> đọng thành cặn đá! Cái bẫy lớn nhất về tỉ lượng ở đây là nhìn chỉ số <code>2</code> trong <code>Ca(HCO₃)₂</code> rồi nhân đôi nhầm thành <code>2 mol CaCO₃</code> (quên mất canxi chỉ có <code>1</code> nguyên tử nên bảo toàn Ca bắt buộc khóa tỉ lệ <code>1 : 1</code>!).</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Tính tổng số mol từng muối hòa tan trong 20.0 L nước):</b> Nhân nồng độ <code>0.0025 M</code> và <code>0.0015 M</code> với <code>20.0 L</code> được các con số rất gọn <code>0.0500 mol</code> và <code>0.0300 mol</code>.</li>' +
            '<li><b>Mở khóa 2 (Bảo toàn nguyên tố Ca và Mg khóa tỉ lệ kết tủa 1 : 1):</b> Mỗi phân tử <code>Ca(HCO₃)₂</code> chứa <code>1 Ca</code> tạo đúng <code>1 CaCO₃↓</code>; mỗi phân tử <code>Mg(HCO₃)₂</code> chứa <code>1 Mg</code> tạo đúng <code>1 MgCO₃↓</code>.</li>' +
            '<li><b>Mở khóa 3 (Cộng khối lượng hai muối cacbonat kết tủa):</b> Nhân lần lượt với <code>100.0 g/mol</code> và <code>84.0 g/mol</code> rồi cộng lại để thu được tổng khối lượng lớp cặn đáy ấm.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Tính số mol từng muối hiđrocacbonat có trong V = 20.0 L nước cứng tạm thời):</b></p>' +
          '<ul>' +
            '<li>Áp dụng công thức <code>n = C<sub>M</sub> × V</code> cho thể tích nước đem đun sôi <code>V = 20.0 L</code>:</li>' +
            '<li>Số mol canxi hiđrocacbonat: <code>n(Ca(HCO₃)₂) = 0.0025 mol/L × 20.0 L = 0.0500 mol</code>.</li>' +
            '<li>Số mol magie hiđrocacbonat: <code>n(Mg(HCO₃)₂) = 0.0015 mol/L × 20.0 L = 0.0300 mol</code>.</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 1:</b> Trong <code>20.0 L</code> nước ngầm chứa tổng cộng <code>0.0500 mol Ca(HCO₃)₂</code> và <code>0.0300 mol Mg(HCO₃)₂</code>.</p>' +

          '<p><b>Bước 2 (Viết phương trình nhiệt phân khi đun sôi &amp; Xác định số mol từng kết tủa):</b> Khi đun sôi kỹ, cả hai muối hiđrocacbonat đều bị phân hủy hoàn toàn theo tỉ lệ hợp thức <code>1 : 1</code> với muối cacbonat không tan:</p>' +
          '<div class="math-block">Ca(HCO₃)₂(dd) &nbsp;' + H.rxn('t° sôi') + '&nbsp; CaCO₃(r)↓ + CO₂(k)↑ + H₂O(l)</div>' +
          '<div class="math-block">Mg(HCO₃)₂(dd) &nbsp;' + H.rxn('t° sôi') + '&nbsp; MgCO₃(r)↓ + CO₂(k)↑ + H₂O(l)</div>' +
          '<p>Từ hai phương trình (hoặc Bảo toàn nguyên tố <code>Ca</code> và <code>Mg</code>), ta suy ra ngay số mol hai chất rắn tạo thành lớp cặn đáy ấm:</p>' +
          '<ul>' +
            '<li><code>n(CaCO₃) = n(Ca(HCO₃)₂) = 0.0500 mol</code>.</li>' +
            '<li><code>n(MgCO₃) = n(Mg(HCO₃)₂) = 0.0300 mol</code>.</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 2:</b> Lớp cặn rắn thu được gồm <code>0.0500 mol CaCO₃</code> và <code>0.0300 mol MgCO₃</code>.</p>' +

          '<p><b>Bước 3 (Tính khối lượng từng muối kết tủa &amp; Tổng khối lượng cặn rắn bám đáy ấm):</b> Thay khối lượng mol <code>M(CaCO₃) = 100.0 g/mol</code> và <code>M(MgCO₃) = 84.0 g/mol</code>:</p>' +
          '<div class="math-block">m(CaCO₃) = 0.0500 mol × 100.0 g/mol = 5.00 g &nbsp;&nbsp;;&nbsp;&nbsp; m(MgCO₃) = 0.0300 mol × 84.0 g/mol = 2.52 g</div>' +
          '<div class="math-block">m<sub>cặn tổng</sub> = m(CaCO₃) + m(MgCO₃) = 5.00 g + 2.52 g = 7.52 g</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Tổng khối lượng cặn rắn bám dưới đáy ấm sau khi đun <code>20.0 L</code> nước là chính xác <code>7.52 g</code>.</p>' +

          '<p><b>Bước 4 (Kiểm chứng bằng Bảo toàn khối lượng muối trước – sau nhiệt phân &amp; Kết luận):</b></p>' +
          '<ul>' +
            '<li><b>Kiểm tra độ hụt nhiệt phân:</b> Khối lượng hai muối tan ban đầu ở dạng khan là <code>0.0500 × 162.0 + 0.0300 × 146.0 = 8.10 + 4.38 = 12.48 g</code>; khi nhiệt phân tách đi <code>0.0800 mol (CO₂ + H₂O) = 0.0800 × 62.0 = 4.96 g</code>, để lại cặn rắn nặng <code>12.48 − 4.96 = 7.52 g</code> (khớp tuyệt đối 100%!).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Kết quả <code>7.52 g</code> được xác nhận độc lập từ cả hai hướng cộng kết tủa và trừ sản phẩm bay hơi.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Gom tổng gốc cacbonat CO₃²⁻ chung hoặc tính mật độ cặn gam/lít):</b> Có hai cách tính gộp rất thanh lịch: (a) <i>Tách ion cấu thành kết tủa:</i> trong <code>20.0 L</code> nước có <code>0.0500 mol Ca²⁺ (40.0)</code>, <code>0.0300 mol Mg²⁺ (24.0)</code> và tổng số mol gốc <code>CO₃²⁻ (60.0)</code> đi vào kết tủa là <code>0.0500 + 0.0300 = 0.0800 mol</code>:</p>' +
          '<div class="math-block">m<sub>cặn</sub> = m(Ca²⁺) + m(Mg²⁺) + m(CO₃²⁻) = (0.0500 × 40.0) + (0.0300 × 24.0) + (0.0800 × 60.0) = 2.00 + 0.72 + 4.80 = 7.52 g</div>' +
          '<p><b>Bước 2 (Cách chỉ số độ tạo cặn trên 1 Lít chuẩn của kỹ sư cấp nước):</b> Tính lượng cặn sinh ra từ <code>1.00 L</code> nguồn nước này: <code>ρ<sub>cặn</sub> = 0.0025 × 100.0 + 0.0015 × 84.0 = 0.250 + 0.126 = 0.376 g/L</code> (<code>376 mg/L</code> — thuộc nhóm nước rất cứng!). Nhân với thể tích tích lũy <code>20.0 L</code> (ví dụ đun <code>2 L</code> mỗi ngày trong <code>10 ngày</code>): <code>0.376 g/L × 20.0 L = 7.52 g</code>!</p>' +
          '<p><b>Bước 3 (Ứng dụng đời sống):</b> Chỉ số <code>0.376 g/L</code> giải thích vì sao chỉ sau 1 năm đun <code>~1000 L</code> nước máy chưa làm mềm, đáy ấm gia đình có thể tích tụ gần <code>376 g</code> đá vôi!</p>',
        finalAnswerHtml: 'Tổng khối lượng cặn rắn (<code>CaCO₃</code> và <code>MgCO₃</code>) bám dưới đáy ấm bằng <code>7.52 g</code>.',
        answerCalcHtml: '<code>m<sub>cặn</sub> = 20.0 × (0.0025 × 100.0 + 0.0015 × 84.0) = 20.0 × (0.250 + 0.126) = 20.0 × 0.376 = 7.52 g</code>.',
        answerVerifyHtml: 'Kiểm tra tách phần: <code>m(CaCO₃) = 0.050 × 100 = 5.00 g</code>; <code>m(MgCO₃) = 0.030 × 84 = 2.52 g</code>; tổng <code>5.00 + 2.52 = 7.52 g</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy tính cặn nước cứng tạm thời của Bài 3</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Nhân đôi nhầm số mol kết tủa vì thấy chỉ số 2 của gốc (HCO₃)₂):</b> Nhìn <code>Ca(HCO₃)₂</code> có <code>2</code> nguyên tử C liền viết sai <code>n(CaCO₃) = 2 × 0.050 = 0.100 mol</code> (vi phạm Bảo toàn nguyên tố Canxi và dẫn tới đáp số sai gấp đôi <code>15.04 g</code>!). Một nửa lượng cacbon đã thoát ra không khí dưới dạng khí <code>CO₂↑</code>.</li>' +
            '<li><b>Bẫy 2 (Dùng nhầm khối lượng mol 100 g/mol của CaCO₃ cho cả MgCO₃):</b> Quên rằng <code>Mg = 24</code> nhẹ hơn <code>Ca = 40</code> đúng <code>16</code> đơn vị (<code>M(MgCO₃) = 84.0 g/mol</code>), lấy gộp <code>(0.050 + 0.030) × 100 = 8.00 g</code> (dẫn tới đáp số sai <code>8.00 g</code>).</li>' +
            '<li><b>Bẫy 3 (Dịch dấu phẩy sai khi nhân số thập phân nhỏ 0.0025 và 0.0015 với 20.0):</b> Nhẩm sai <code>0.0025 × 20 = 0.50 mol</code> thay vì <code>0.050 mol</code>, làm kết quả phóng đại gấp 10 lần thành <code>75.2 g</code>.</li>' +
          '</ul>'
      },

      exam4: {
        title: 'Gói Hút Oxy Bảo Quản Thực Phẩm & Độ Tăng Khối Lượng Khi Sắt Hóa Gỉ',
        exam: 'ANCQ / Vanda Applied Science & Đề Thi HSG KHTN Thực Tiễn',
        twistSummary: 'Ứng dụng quá trình ăn mòn hóa gỉ có kiểm soát 4Fe + 3O₂ + 2H₂O ⟶ 2(Fe₂O₃·H₂O) trong gói bảo quản bánh: phân biệt rạch ròi giữa tổng khối lượng gỉ sắt thu được (4.45 g) với độ tăng khối lượng Δm (1.65 g).',
        answerUnit: 'g',
        answerTolerance: { value: 1.65, relTol: 0.005, absTol: 0.01 },
        answerPlaceholder: 'Nhập độ tăng khối lượng Δm của phần sắt (g)...',
        acceptedAnswers: ['1.65', '1,65'],
        statementHtml:
          '<p>Bên trong các hộp bánh trung thu và thực phẩm khô cao cấp luôn có một gói nhỏ ghi dòng chữ <i>"Oxygen Absorber — Không được ăn"</i>. Gói hút oxy này chứa <code>2.80 g</code> bột sắt hoạt tính mịn (<code>Fe = 56.0 g/mol</code>, trộn kèm vi lượng muối <code>NaCl</code> làm chất điện li xúc tác và than hoạt tính giữ ẩm). Khi đặt trong hộp bánh, bột sắt hấp thụ khí oxy và hơi ẩm để chuyển hóa hoàn toàn toàn bộ lượng sắt thành gỉ sắt hiđrat màu nâu đỏ có công thức quy đổi <code>Fe₂O₃·H₂O</code> (<code>M = 178.0 g/mol</code>), làm phần sắt trong gói nặng thêm một lượng <code>Δm</code>.</p>' +
          '<p>Tính độ tăng khối lượng <code>Δm</code> của phần sắt sau khi hóa gỉ hoàn toàn (theo đơn vị <code>g</code>).</p>',
        hints: [
          'Đọc thật kỹ đại lượng câu hỏi yêu cầu: đề hỏi <b>độ tăng khối lượng <code>Δm = m(gỉ sắt) − m(Fe ban đầu)</code></b> chứ không hỏi tổng khối lượng gỉ sắt!',
          'Tính số mol sắt ban đầu <code>n(Fe) = 2.80 ÷ 56.0 = 0.0500 mol</code>. Chú ý một phân tử gỉ sắt <code>Fe₂O₃·H₂O</code> chứa <b><code>2</code></b> nguyên tử <code>Fe</code> nên theo Bảo toàn nguyên tố Sắt: <code>n(Fe₂O₃·H₂O) = n(Fe) ÷ 2</code>.',
          'Tính khối lượng <code>Fe₂O₃·H₂O</code> thu được rồi trừ đi <code>2.80 g</code> sắt gốc (hoặc tính thẳng khối lượng <code>O</code> và <code>H₂O</code> đã gắn thêm vào <code>0.0500 mol Fe</code>).'
        ],
        thinkingHtml:
          '<p><b>Giải nghĩa bản chất từ gốc:</b> Ngoài đời sống, sự gỉ sét của cầu sắt hay tàu biển là kẻ thù gây thiệt hại hàng tỉ đô-la, nhưng các nhà hóa học thực phẩm đã khéo léo "thuần hóa" chính phản ứng gỉ sắt ấy (thúc đẩy nhanh nhờ vi lượng điện li <code>NaCl</code> và độ ẩm) thành chiếc máy hút sạch khí <code>O₂</code> trong bao bì bánh kẹo, chặn đứng nấm mốc và sự ôi thiu dầu mỡ mà không cần bơm chất bảo quản độc hại vào bánh! Về mặt cân bằng khối lượng, khi <code>2.80 g</code> bột sắt hóa gỉ thành <code>Fe₂O₃·H₂O</code>, các nguyên tử <code>Fe</code> vẫn nằm yên trong gói giấy thấm khí; phần khối lượng gói nặng thêm <code>Δm</code> <b>chính xác bằng tổng khối lượng khí <code>O₂</code> và hơi nước <code>H₂O</code> từ không khí trong hộp bánh đã chui qua màng giấy vào khóa chặt với sắt</b>!</p>' +
          '<ol>' +
            '<li><b>Mở khóa 1 (Bảo toàn nguyên tố Sắt với hệ số chia 2):</b> Từ <code>n(Fe) = 2.80 ÷ 56.0 = 0.0500 mol</code>, vì mỗi đơn vị công thức <code>Fe₂O₃·H₂O</code> chứa <code>2</code> nguyên tử <code>Fe</code> nên số mol gỉ sắt thu được là <code>0.0500 ÷ 2 = 0.0250 mol</code>.</li>' +
            '<li><b>Mở khóa 2 (Phân biệt tổng khối lượng sau với độ tăng khối lượng Δm):</b> Tổng khối lượng gỉ sắt là <code>0.0250 × 178.0 = 4.45 g</code>, nhưng độ tăng khối lượng phải trừ đi <code>2.80 g</code> sắt đã có sẵn từ đầu!</li>' +
            '<li><b>Mở khóa 3 (Kiểm chứng trực tiếp qua phần O₂ + H₂O hấp thụ):</b> Tách riêng khối lượng <code>3O + H₂O = 48.0 + 18.0 = 66.0 g</code> gắn thêm vào mỗi <code>2 mol Fe</code> để đối chiếu khép kín <code>Δm</code>.</li>' +
          '</ol>',
        solutionHtml:
          '<p><b>Bước 1 (Tính số mol bột sắt hoạt tính ban đầu trong gói hút oxy):</b></p>' +
          '<ul>' +
            '<li>Khối lượng bột sắt hoạt tính đem dùng: <code>m(Fe) = 2.80 g</code> (với <code>M(Fe) = 56.0 g/mol</code>).</li>' +
            '<li>Số mol nguyên tử sắt tham gia hóa gỉ hoàn toàn là:</li>' +
          '</ul>' +
          '<div class="math-block">n(Fe) = ' + H.frac('2.80 g', '56.0 g/mol') + ' = 0.0500 mol</div>' +
          '<p>✅ <b>Chốt Bước 1:</b> Toàn bộ <code>0.0500 mol Fe</code> chuyển hóa hết <code>100%</code> thành gỉ sắt hiđrat <code>Fe₂O₃·H₂O</code>.</p>' +

          '<p><b>Bước 2 (Áp dụng Bảo toàn nguyên tố Sắt để tính số mol và khối lượng gỉ sắt Fe₂O₃·H₂O):</b> Phương trình tổng hợp quá trình sắt hóa gỉ trong không khí ẩm là <code>4Fe + 3O₂ + 2H₂O ⟶ 2(Fe₂O₃·H₂O)</code>. Bảo toàn số mol nguyên tử <code>Fe</code> (mỗi đơn vị công thức <code>Fe₂O₃·H₂O</code> chứa <code>2</code> nguyên tử <code>Fe</code>):</p>' +
          '<div class="math-block">n(Fe₂O₃·H₂O) = ' + H.frac('1', '2') + ' × n(Fe) = ' + H.frac('0.0500 mol', '2') + ' = 0.0250 mol</div>' +
          '<p>Với khối lượng mol <code>M(Fe₂O₃·H₂O) = 2 × 56.0 + 3 × 16.0 + 18.0 = 112.0 + 48.0 + 18.0 = 178.0 g/mol</code>, tổng khối lượng gỉ sắt tạo thành là:</p>' +
          '<div class="math-block">m(Fe₂O₃·H₂O) = 0.0250 mol × 178.0 g/mol = 4.45 g</div>' +
          '<p>✅ <b>Chốt Bước 2:</b> Sau khi hóa gỉ hoàn toàn, phần sắt chuyển thành <code>4.45 g</code> chất rắn nâu đỏ <code>Fe₂O₃·H₂O</code>.</p>' +

          '<p><b>Bước 3 (Tính độ tăng khối lượng Δm của phần sắt):</b> Lấy khối lượng gỉ sắt lúc sau trừ đi khối lượng bột sắt ban đầu:</p>' +
          '<div class="math-block">Δm = m(Fe₂O₃·H₂O) − m(Fe) = 4.45 g − 2.80 g = 1.65 g</div>' +
          '<p>✅ <b>Chốt Bước 3:</b> Phần sắt trong gói hút oxy đã nặng thêm chính xác một lượng <code>Δm = 1.65 g</code>.</p>' +

          '<p><b>Bước 4 (Bóc tách thành phần khí O₂ và hơi ẩm H₂O đã bị bắt giữ để kiểm chứng):</b></p>' +
          '<ul>' +
            '<li><b>Lượng oxy và hơi nước bị hút khỏi hộp bánh:</b> Trong <code>0.0250 mol Fe₂O₃·H₂O</code> có <code>0.0375 mol O₂</code> (nặng <code>0.0375 × 32.0 = 1.20 g</code>) và <code>0.0250 mol H₂O</code> (nặng <code>0.0250 × 18.0 = 0.45 g</code>). Cộng lại: <code>m(O₂) + m(H₂O) = 1.20 + 0.45 = 1.65 g = Δm</code> (khớp tuyệt đối 100%!).</li>' +
          '</ul>' +
          '<p>✅ <b>Chốt Bước 4:</b> Đáp số <code>1.65 g</code> hoàn toàn chính xác theo cả phép trừ rắn trước–sau lẫn phép cộng khí–hơi hấp thụ.</p>',
        secondWayHtml:
          '<p><b>Bước 1 (Thiết lập hệ số tăng khối lượng trực tiếp trên 1 mol nguyên tử Fe):</b> Nhìn thẳng vào sơ đồ chuyển hóa hợp thức của phần gắn thêm mà không cần tính tổng khối lượng gỉ sắt trung gian:</p>' +
          '<div class="math-block">2 Fe &nbsp;(112.0 g) &nbsp;' + H.rxn('+ 1.5 O₂ + H₂O') + '&nbsp; Fe₂O₃·H₂O &nbsp;(178.0 g) &nbsp;⟹&nbsp; ΔM<sub>2 mol Fe</sub> = 178.0 − 112.0 = +66.0 g</div>' +
          '<p><b>Bước 2 (Chia đôi cho 1 mol Fe rồi nhân thẳng với n(Fe) = 0.0500 mol):</b> Cứ <code>2 mol Fe</code> hóa gỉ thì bắt giữ thêm <code>3 × 16.0 + 18.0 = 66.0 g</code> (gồm oxi và nước kết tinh), nghĩa là cứ <b><code>1 mol Fe</code> luôn tăng thêm đúng <code>+33.0 g</code></b>! Áp dụng một phép nhân duy nhất:</p>' +
          '<div class="math-block">Δm = n(Fe) × 33.0 g/mol = 0.0500 mol × 33.0 g/mol = 1.65 g</div>' +
          '<p><b>Bước 3 (Liên hệ khoáng vật học thú vị):</b> Công thức quy đổi <code>Fe₂O₃·H₂O (178.0 g/mol)</code> thực chất tương đương hoàn toàn với hai phân tử khoáng vật <b>goethite <code>FeO(OH)</code></b> (<code>M = 56 + 16 + 17 = 89.0 g/mol = 56.0 + 33.0 g/mol</code>) — nhìn dưới dạng <code>Fe ⟶ FeO(OH)</code> ta thấy ngay mỗi nguyên tử <code>Fe</code> gắn thêm đúng một nhóm <code>O₂H (33.0 g/mol)</code>!</p>',
        finalAnswerHtml: 'Độ tăng khối lượng <code>Δm</code> của phần sắt sau khi hóa gỉ hoàn toàn bằng <code>1.65 g</code>.',
        answerCalcHtml: '<code>n(Fe) = 2.80 ÷ 56.0 = 0.050 mol ⟹ n(Fe₂O₃·H₂O) = 0.025 mol ⟹ Δm = 0.025 × 178.0 − 2.80 = 4.45 − 2.80 = 1.65 g</code>.',
        answerVerifyHtml: 'Kiểm tra từ lượng chất hấp thụ: <code>m(O) = 0.025 × 3 × 16.0 = 1.20 g</code> và <code>m(H₂O) = 0.025 × 18.0 = 0.45 g</code>; tổng gắn thêm <code>1.20 + 0.45 = 1.65 g</code> (khớp 100%).',
        altMethodAndTrapHtml:
          '<div class="trap-title">⚠️ Các bẫy chết người của Bài 4 (Gói hút oxy hóa gỉ sắt)</div>' +
          '<ul>' +
            '<li><b>Bẫy 1 (Trả lời nhầm tổng khối lượng gỉ sắt 4.45 g thay vì độ tăng khối lượng Δm):</b> Tính ra <code>m(Fe₂O₃·H₂O) = 4.45 g</code> rồi dừng bút điền luôn <code>4.45</code> mà quên trừ đi <code>2.80 g</code> sắt vốn đã nằm sẵn trong gói từ đầu!</li>' +
            '<li><b>Bẫy 2 (Quên chia đôi số mol khi chuyển từ Fe sang Fe₂O₃·H₂O):</b> Gán nhầm <code>n(Fe₂O₃·H₂O) = n(Fe) = 0.050 mol</code> dẫn tới <code>m(gỉ) = 8.90 g</code> và <code>Δm = 6.10 g</code> (sai vi phạm Bảo toàn nguyên tố Sắt!).</li>' +
            '<li><b>Bẫy 3 (Bỏ sót phân tử nước kết tinh ·H₂O trong công thức gỉ sắt hiđrat):</b> Chỉ tính như sắt(III) oxit khan <code>Fe₂O₃ (M = 160)</code> nên thiếu mất <code>0.45 g H₂O</code> (dẫn tới đáp số thiếu <code>Δm = 0.025 × 160 − 2.80 = 1.20 g</code>).</li>' +
          '</ul>'
      }
    }
  ]);

  /* ========================================================================
     BÁCH KHOA TOÀN THƯ CÔNG THỨC & VẬN HÀNH CẤP ĐỘ 1 — MỞ RỘNG (109, 110, 111, 112)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_1 = Object.assign(window.ENCYCLOPEDIA_LEVEL_1 || {}, {
    109: {
      name: 'Quy Tắc Hóa Trị Hợp Chất Vô Cơ, Đương Lượng Khoáng Vật & Chuẩn Độ Dinh Dưỡng NPK',
      formulaHtml:
        '<div class="math-block">a × x = b × y &nbsp;(A<sub>x</sub><sup>a</sup>B<sub>y</sub><sup>b</sup>) &nbsp;&nbsp;;&nbsp;&nbsp; %A = ' + H.frac('x × M<sub>A</sub>', 'xM<sub>A</sub> + yM<sub>B</sub>') + ' × 100% &nbsp;&nbsp;;&nbsp;&nbsp; (Đạm: %N ; Lân: %P₂O₅ ; Kali: %K₂O)</div>',
      symbolsHtml:
        '<code>a, b</code>: hóa trị của nguyên tố hoặc nhóm nguyên tử <code>A, B</code>; <code>x, y</code>: chỉ số nguyên tử nguyên dương tối giản; <code>M<sub>A</sub>, M<sub>B</sub></code>: khối lượng mol nguyên tử (<code>g/mol</code>); <code>%N, %P₂O₅, %K₂O</code>: ba chỉ số độ dinh dưỡng chuẩn quốc tế ghi trên bao phân bón <code>NPK</code>.',
      operationHtml:
        'Quy tắc hóa trị phản ánh sự bảo toàn số cặp electron liên kết hoặc sự trung hòa tổng điện tích ion trong đơn vị công thức hợp chất. Khi phân tích khoáng vật và phân bón nông nghiệp, Định luật Bảo toàn Nguyên tố cho phép quy đổi bất kỳ muối chứa đạm, lân, kali nào (dù có lẫn tạp chất trơ hay phối trộn đa nguồn như <code>DAP</code>) về ba thước đo dinh dưỡng chuẩn là đơn chất <code>%N</code>, oxit <code>%P₂O₅</code> và oxit <code>%K₂O</code> tương ứng cùng số mol nguyên tử dinh dưỡng.',
      applicationsHtml:
        'Định danh công thức quặng sắt (hematit <code>Fe₂O₃</code>, manhetit <code>Fe₃O₄</code>), kiểm định chất lượng phân đạm urê – supephotphat kép trên thị trường và thiết kế đơn phối trộn công nghiệp cho các nhà máy sản xuất phân bón hỗn hợp <code>NPK</code>.',
      examFormulas: {
        1: '<b>Bài 1:</b> Với oxit <code>M₂O₃</code> biết <code>%O</code>: lập tỉ số trực tiếp <code>2M ÷ 48.0 = (100 − %O) ÷ %O</code> để khử ẩn ở mẫu số.',
        2: '<b>Bài 2:</b> Phân đạm thương phẩm có độ tinh khiết <code>P%</code>: <code>%N = P% × (14 × k<sub>N</sub> ÷ M<sub>muối</sub>)</code> (nhớ <code>(NH₂)₂CO</code> có <code>k<sub>N</sub> = 2</code>).',
        3: '<b>Bài 3:</b> Phân lân supephotphat kép <code>Ca(H₂PO₄)₂ (M = 234)</code> có sẵn <code>2 P</code> giống <code>P₂O₅ (M = 142)</code> nên <code>%P₂O₅ = P% × (142 ÷ 234)</code>.',
        4: '<b>Bài 4:</b> Phối trộn <code>NPK</code> có mặt <code>DAP (18% N, 40% P₂O₅)</code>: khóa lượng <code>DAP</code> từ <code>P₂O₅</code> trước, rồi trừ phần <code>N</code> đi kèm trong <code>DAP</code> trước khi tính urê.'
      }
    },

    110: {
      name: 'Phương Pháp Thương Số Chất Giới Hạn (Chất Dư – Chất Hết) & Hiệu Suất Dây Chuyền Nối Tiếp',
      formulaHtml:
        '<div class="math-block">T<sub>i</sub> = ' + H.frac('n<sub>i,đầu</sub>', 'a<sub>i</sub>') + ' ⟹ ξ<sub>max</sub> = min(T<sub>i</sub>) &nbsp;&nbsp;;&nbsp;&nbsp; H = ' + H.frac('n<sub>pư (chất thiếu)</sub>', 'n<sub>đầu (chất thiếu)</sub>') + ' × 100% &nbsp;&nbsp;;&nbsp;&nbsp; H<sub>chuỗi</sub> = H₁ × H₂ × ··· × H<sub>k</sub></div>',
      symbolsHtml:
        '<code>n<sub>i,đầu</sub></code>: số mol ban đầu của chất tham gia thứ <code>i</code>; <code>a<sub>i</sub></code>: hệ số cân bằng của chất <code>i</code> trên phương trình; <code>ξ<sub>max</sub></code>: tiến độ phản ứng cực đại quyết định bởi chất giới hạn; <code>H</code>: hiệu suất phản ứng (<code>%</code>).',
      operationHtml:
        'Một phản ứng hóa học hoàn toàn sẽ dừng ngay khi chất tham gia có thương số <code>n<sub>i</sub> ÷ a<sub>i</sub></code> nhỏ nhất bị tiêu thụ hết; mọi lượng sản phẩm và hiệu suất phản ứng thuận nghịch đều bắt buộc quy chiếu trên chất giới hạn này. Trong sản xuất công nghiệp gồm nhiều tháp phản ứng mắc nối tiếp, phần trăm hao hụt tích lũy theo cấp số nhân nên hiệu suất toàn trình bằng tích các hiệu suất từng công đoạn nhân với độ tinh khiết quặng đầu vào.',
      applicationsHtml:
        'Tính toán phối liệu buồng đốt nhiên liệu tên lửa, tối ưu hóa tỉ lệ khí tuần hoàn trong tháp tổng hợp amoniac Haber–Bosch, kiểm toán vật chất nhà máy sản xuất axit sunfuric tiếp xúc từ quặng pirit và phân tích độ chuyển hóa nung rắn–rắn.',
      examFormulas: {
        1: '<b>Bài 1:</b> Tuyệt đối không cộng thẳng khối lượng hai chất đầu khi chưa xét chất dư: <code>m<sub>sản phẩm rắn</sub> = ∑m<sub>đầu</sub> − m<sub>chất dư</sub></code>.',
        2: '<b>Bài 2:</b> Hỗn hợp nạp lệch tỉ lệ hợp thức <code>N₂ + 3H₂ ⇌ 2NH₃</code>: so sánh <code>n(N₂) ÷ 1</code> và <code>n(H₂) ÷ 3</code> để tính <code>H%</code> theo chất có thương số nhỏ hơn.',
        3: '<b>Bài 3:</b> Từ quặng <code>FeS₂ (M = 120)</code> ra dung dịch <code>H₂SO₄ 98%</code>: nhớ hệ số bảo toàn <code>2 S</code> và hằng đẳng thức đẹp <code>1 kmol H₂SO₄ ≡ 100 kg dd 98%</code>.',
        4: '<b>Bài 4:</b> Nung <code>Fe + S</code> (với <code>Fe</code> thiếu) rồi hòa vào <code>HCl</code> dư: tổng <code>n(H₂) + n(H₂S) = n(Fe<sub>đầu</sub>)</code> và <code>H% = %n(H₂S) = (M̄ − 2) ÷ 32 × 100%</code>.'
      }
    },

    111: {
      name: 'Nhiệt Động Học Đường Cong Chuyển Thể (Nhiệt Ẩn λ, L) & Định Luật Khuếch Tán – Thoát Khí Graham',
      formulaHtml:
        '<div class="math-block">Q<sub>tổng</sub> = ∑(m·c<sub>i</sub>·ΔT<sub>i</sub>) + m·λ + m·L &nbsp;&nbsp;;&nbsp;&nbsp; ' + H.frac('v₁', 'v₂') + ' = ' + H.frac('t₂', 't₁') + ' = (' + H.frac('M₂', 'M₁') + ')<sup>1/2</sup></div>',
      symbolsHtml:
        '<code>c<sub>i</sub></code>: nhiệt dung riêng của từng pha rắn/lỏng/khí (<code>J/(g·°C)</code>); <code>λ, L</code>: nhiệt nóng chảy riêng và nhiệt hóa hơi riêng (<code>J/g</code>); <code>v₁, v₂</code>: tốc độ khuếch tán hoặc lưu lượng thoát khí; <code>t₁, t₂</code>: thời gian thoát hết cùng một thể tích khí ở cùng <code>(T, P)</code>.',
      operationHtml:
        'Trên đường cong gia nhiệt chất tinh khiết ở áp suất không đổi, các đoạn dốc xiên biểu diễn sự tăng động năng nhiệt phân tử trong một pha đơn nhất (<code>Q = m·c·ΔT</code>), còn các bậc thềm nằm ngang biểu diễn quá trình chuyển pha đẳng nhiệt nơi toàn bộ năng lượng dùng để phá vỡ liên kết liên phân tử (<code>ΔT = 0</code>, <code>Q = m·λ</code> hoặc <code>m·L</code>). Ở pha khí tại cùng nhiệt độ <code>T</code>, mọi chất khí có cùng động năng tịnh tiến trung bình <code>½Mv² = (3/2)RT</code>, dẫn tới tốc độ chuyển động và khuếch tán tỉ lệ nghịch với căn bậc hai khối lượng mol.',
      applicationsHtml:
        'Thiết kế hệ thống trữ lạnh bằng băng nhiệt ẩn và nồi hơi tuabin nhiệt điện, đo phân tử khối hợp chất hữu cơ dễ bay hơi bằng <i>effusiometer</i> và công nghệ màng vi xốp làm giàu đồng vị hạt nhân <code>²³⁵UF₆ / ²³⁸UF₆</code>.',
      examFormulas: {
        1: '<b>Bài 1:</b> Hai khí xuất phát đồng thời từ hai đầu ống dài <code>L</code>: vị trí gặp cách đầu <code>A</code> đoạn <code>d<sub>A</sub> = L × M<sub>B</sub><sup>1/2</sup> ÷ (M<sub>A</sub><sup>1/2</sup> + M<sub>B</sub><sup>1/2</sup>)</code>.',
        2: '<b>Bài 2:</b> Trên thềm nóng chảy đẳng nhiệt <code>0 °C</code> (<code>ΔT = 0</code>): <code>λ = (P × Δt<sub>thềm</sub>) ÷ m</code> (bỏ qua dữ kiện nhiệt độ âm trước đó).',
        3: '<b>Bài 3:</b> Cùng thể tích khí thoát qua lỗ vi xốp: khí nặng tốn nhiều thời gian hơn theo bình phương <code>M<sub>X</sub> = M₀ × (t<sub>X</sub> ÷ t₀)²</code>.',
        4: '<b>Bài 4:</b> Đun nước đá âm độ thành hơi nước <code>100 °C</code>: đặt <code>m</code> làm nhân tử chung cho tổng 4 chặng <code>m × (c<sub>đá</sub>ΔT₁ + λ + c<sub>nước</sub>ΔT₃ + L)</code>.'
      }
    },

    112: {
      name: 'Hóa Học Thực Nghiệm Không Khí – Nước – Thực Phẩm: Đo %O₂, Nước Cứng Tạm Thời, Bột Nở & Gỉ Sắt',
      formulaHtml:
        '<div class="math-block">%V(O₂) = ' + H.frac('V<sub>đầu</sub> − V<sub>sau</sub>', 'V<sub>đầu</sub>') + ' × 100% &nbsp;;&nbsp; 2MHCO₃ ' + H.rxn('t°') + ' M₂CO₃ + CO₂↑ + H₂O↑ &nbsp;;&nbsp; Δm<sub>gỉ</sub> = m<sub>gỉ</sub> − m(Fe)</div>',
      symbolsHtml:
        '<code>V<sub>đầu</sub>, V<sub>sau</sub></code>: thể tích không khí khô trước và sau khi khử sạch <code>O₂</code> đo ở cùng <code>(T, P)</code>; <code>Δm<sub>rắn giảm</sub></code>: tổng khối lượng <code>CO₂ + H₂O</code> thoát khỏi mẫu muối hiđrocacbonat rắn khi nung; <code>Δm<sub>gỉ</sub></code>: khối lượng <code>O₂ + H₂O</code> bị sắt bắt giữ khi hóa gỉ.',
      operationHtml:
        'Các phép phân tích hóa học đời sống dựa trên sự chuyển pha chọn lọc: (1) Đồng nung đỏ chuyển riêng khí <code>O₂</code> thành chất rắn <code>CuO</code> giúp đo trực tiếp thể tích <code>O₂</code> qua độ co pít-tông; (2) Nhiệt độ <code>100–200 °C</code> phân hủy chọn lọc ion <code>HCO₃⁻</code> thành muối <code>CO₃²⁻</code> kèm giải phóng <code>CO₂ + H₂O</code> (gây đóng cặn ấm đun nước cứng nhưng lại giúp làm nở xốp bánh nướng và kiểm định độ tinh khiết <i>baking soda</i>); (3) Quá trình ăn mòn điện hóa sắt có muối xúc tác khóa chặt <code>O₂</code> và hơi ẩm vào tinh thể <code>Fe₂O₃·H₂O</code>.',
      applicationsHtml:
        'Phân tích khí quyển bằng buồng hấp thụ Hempel/xi-lanh đồng, xử lý làm mềm nước cứng cấp cho nồi hơi công nghiệp, kiểm nghiệm phụ gia thực phẩm E500(ii) (<code>NaHCO₃</code>) và chế tạo gói hút oxy bảo quản bánh kẹo không chất bảo quản.',
      examFormulas: {
        1: '<b>Bài 1:</b> Đo <code>%V(O₂)</code> bằng phoi <code>Cu</code> dư: bắt buộc để hệ nguội về đúng nhiệt độ phòng ban đầu rồi lấy <code>(V<sub>đầu</sub> − V<sub>sau</sub>) ÷ V<sub>đầu</sub> × 100%</code>.',
        2: '<b>Bài 2:</b> Nung bột nở ở <code>200 °C</code>: cả <code>CO₂ (44)</code> và hơi <code>H₂O (18)</code> đều bay đi nên <code>2 mol NaHCO₃</code> làm rắn giảm <code>62.0 g</code> (<code>n<sub>NaHCO₃</sub> = Δm ÷ 31.0</code>).',
        3: '<b>Bài 3:</b> Đun sôi nước cứng tạm thời: bảo toàn <code>Ca, Mg</code> cho <code>n(CaCO₃↓) = n(Ca(HCO₃)₂)</code> và <code>n(MgCO₃↓) = n(Mg(HCO₃)₂)</code> (tỉ lệ <code>1 : 1</code>!).',
        4: '<b>Bài 4:</b> Sắt hóa gỉ hoàn toàn thành <code>Fe₂O₃·H₂O (M = 178)</code>: cứ <code>1 mol Fe (56 g)</code> hấp thụ thêm <code>1.5 mol O + 0.5 mol H₂O = +33.0 g</code>.'
      }
    }
  });

  /* ========================================================================
     SƯ PHẠM SÂU 6 TRỤC & MỞ RỘNG NGHIÊN CỨU CẤP ĐỘ 1 — MỞ RỘNG (109, 110, 111, 112)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_1 = Object.assign(window.DEEP_PEDAGOGY_LEVEL_1 || {}, {
    109: {
      theoryConditionsHtml: 'Quy tắc hóa trị dạng tích <code>a × x = b × y</code> áp dụng trực tiếp cho các hợp chất hai thành phần có hóa trị xác định; đối với các khoáng vật oxit hỗn hợp như manhetit <code>Fe₃O₄</code> (thực chất là <code>FeO·Fe₂O₃</code>) hoặc minium <code>Pb₃O₄</code> (<code>2PbO·PbO₂</code>), thương số <code>2y ÷ x</code> chỉ biểu diễn <i>hóa trị trung bình hình thức</i>. Trong tính toán phân bón NPK, các chỉ số <code>%P₂O₅</code> và <code>%K₂O</code> là đại lượng quy đổi hợp thức qua Bảo toàn nguyên tố <code>P, K</code> chứ không hàm ý sự tồn tại tự do của oxit axit/bazơ mạnh đó trong hạt phân.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Công nghệ phân bón thông minh thế hệ mới bọc hạt urê bằng màng vật liệu phân hủy sinh học hoặc chất ức chế enzyme <i>urease</i> (như NBPT), giúp giải phóng <code>NH₄⁺</code> chậm rãi khớp đúng nhịp sinh trưởng của lúa, nâng hiệu suất hấp thụ đạm từ <code>35%</code> lên trên <code>70%</code> và cắt giảm mạnh khí nhà kính <code>N₂O</code>!',
      problems: {
        1: {
          howToThinkHtml: 'Khi gặp công thức oxit <code>M₂O₃</code> kèm phần trăm khối lượng oxi <code>30.0%</code>, đừng lập phương trình có ẩn nằm dưới mẫu số dễ biến đổi nhầm: hãy lấy phần bù <code>%M = 70.0%</code> rồi đặt ngay tỉ lệ khối lượng <code>2M ÷ 48.0 = 70.0 ÷ 30.0</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa quy tắc hóa trị nhị nguyên tố:</b> Mẫu <code>M₂O₃</code> tinh khiết đảm bảo tổng phần trăm hai nguyên tố khép kín đúng <code>100.0%</code> và chỉ số hợp thức <code>2 : 3</code> cố định theo quy tắc hóa trị <code>III × 2 = II × 3</code>; tỉ lệ thức <code>2M ÷ (3 × 16.0) = 7 ÷ 3</code> cho ngay <code>2M = 112.0 ⟹ M = 56.0 g/mol</code> (Sắt, <code>Fe</code>). <b>Kiểm tra biên khoáng vật:</b> Khối lượng mol phân tử <code>Fe₂O₃</code> bằng <code>160.0 g/mol</code> cho <code>%O = 48 ÷ 160 = 30.0%</code> chính xác tuyệt đối.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Cũng chính kim loại Sắt (<code>Fe = 56.0 g/mol</code>) vừa giải mã ở Bài 1 còn tạo nên loại quặng <i>manhetit</i> có từ tính màu đen (nam châm tự nhiên) là một oxit sắt <code>Fe<sub>x</sub>O<sub>y</sub></code> có tỉ lệ khối lượng <code>m(Fe) : m(O) = 21 : 8</code> (tức oxi chiếm <code>≈ 27.59%</code> khối lượng). Hãy xác định công thức phân tử của oxit sắt từ này và giải thích bản chất hóa trị của sắt bên trong nó!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Lập tỉ lệ số mol nguyên tử Fe và O:</b> Chia tỉ lệ khối lượng của từng nguyên tố cho khối lượng mol nguyên tử tương ứng (<code>Fe = 56.0</code>, <code>O = 16.0</code>) để tìm tỉ lệ chỉ số nguyên dương tối giản <code>x : y</code>:</li>' +
              '<li><b>Giải mã bản chất cấu trúc hóa trị hỗn hợp:</b> Phân tử thu được không phải sắt mang "hóa trị phân số <code>8/3</code>", mà là một tinh thể <i>spinel nghịch</i> kết hợp đồng thời cả sắt hóa trị <code>II</code> và sắt hóa trị <code>III</code> theo tỉ lệ mol <code>1 : 2</code>.</li>' +
            '</ul>' +
            '<div class="math-block">x : y = ' + H.frac('21', '56.0') + ' : ' + H.frac('8', '16.0') + ' = 0.375 : 0.500 = 3 : 4 ⟹ <b>Fe₃O₄</b> &nbsp;(tức <b>FeO · Fe₂O₃</b>)</div>' +
            '<p><b>Kiểm chứng hóa học:</b> Khối lượng mol <code>M(Fe₃O₄) = 3 × 56.0 + 4 × 16.0 = 168.0 + 64.0 = 232.0 g/mol</code>, cho tỉ số <code>168.0 : 64.0 = 21 : 8</code> và <code>%m(O) = 64.0 ÷ 232.0 × 100% ≈ 27.59%</code> (nhỏ hơn mức <code>30.0%</code> của <code>Fe₂O₃</code> vì có trộn thêm <code>FeO</code> nghèo oxi hơn).</p>'
        },
        2: {
          howToThinkHtml: 'Trước mọi bài toán phân bón thương phẩm, hãy tách ngay hai tầng cấu tạo trên mẫu chuẩn <code>100.0 g</code> phân: tầng 1 lọc bỏ phần phụ gia trơ để lấy khối lượng muối nguyên chất (<code>90.0 g</code>), tầng 2 đếm đúng số nguyên tử <code>N</code> dưới dấu ngoặc của <code>(NH₂)₂CO</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn nguyên tố Nitơ:</b> Giả thiết chất phụ gia chống ẩm hoàn toàn không chứa hợp chất nitơ đảm bảo <code>100%</code> nguyên tố <code>N</code> đến từ <code>(NH₂)₂CO (M = 60.0 g/mol)</code>; trên <code>100.0 g</code> phân thương phẩm có <code>90.0 ÷ 60.0 = 1.50 mol</code> urê, chứa <code>2 × 1.50 = 3.00 mol N</code> nặng <code>42.0 g</code>, chốt <code>%N = 42.0%</code>. <b>Kiểm tra biên:</b> Kết quả bắt buộc nhỏ hơn trần đạm urê tinh khiết <code>46.67%</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Một nông trại lúa chất lượng cao cần cung cấp tổng cộng đúng <code>84.0 kg</code> nguyên tố dinh dưỡng Nitơ (<code>N</code>) cho cánh đồng. Nếu nông trại chuyển từ việc dùng loại phân đạm urê thương phẩm ở Bài 2 (độ dinh dưỡng <code>42.0% N</code>) sang dùng phân đạm amoni nitrat thương phẩm chứa <code>80.0%</code> khối lượng <code>NH₄NO₃</code> nguyên chất (<code>N = 14, H = 1, O = 16</code>, phụ gia không chứa đạm), hỏi nông trại phải mua và vận chuyển nhiều hơn bao nhiêu kilôgam phân bón thương phẩm?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Khối lượng phân urê thương phẩm (42.0% N) cần dùng:</b> Để cấp đủ <code>84.0 kg N</code> cần <code>m₁ = 84.0 ÷ 0.420 = 200.0 kg</code> phân urê thương phẩm.</li>' +
              '<li><b>Độ dinh dưỡng và khối lượng phân NH₄NO₃ thương phẩm (80.0%):</b> Phân tử <code>NH₄NO₃</code> (<code>M = 14 + 4 + 14 + 48 = 80.0 g/mol</code>) chứa <code>2</code> nguyên tử <code>N (28.0 g/mol)</code> nên độ dinh dưỡng thực tế là <code>%N₂ = 80.0% × (28.0 ÷ 80.0) = 28.0%</code>, cần mua <code>m₂ = 84.0 ÷ 0.280 = 300.0 kg</code>.</li>' +
            '</ul>' +
            '<div class="math-block">Δm<sub>phân mua thêm</sub> = m₂ − m₁ = ' + H.frac('84.0', '0.280') + ' − ' + H.frac('84.0', '0.420') + ' = 300.0 − 200.0 = <b>100.0 kg</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Cả <code>200.0 kg × 42.0%</code> lẫn <code>300.0 kg × 28.0%</code> đều giao đúng <code>84.0 kg N</code> cho ruộng lúa; phép tính giải thích rõ ưu thế kinh tế vận tải vượt trội của phân đạm giàu nitơ như urê!</p>'
        },
        3: {
          howToThinkHtml: 'Đừng bị đánh lừa bởi công thức <code>P₂O₅</code> trên nhãn phân lân mà đi tìm phản ứng sinh ra <code>P₂O₅</code>: hãy dùng trực tiếp Bảo toàn nguyên tố Photpho <code>2 P</code> trong <code>Ca(H₂PO₄)₂</code> tương đương <code>1</code> phân tử quy đổi <code>P₂O₅</code> (hoặc tách oxit hợp thức <code>CaO·P₂O₅·2H₂O</code>).',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa hệ số chuyển đổi trọng lượng P₂O₅:</b> Tạp chất <code>29.8%</code> không chứa photpho nên trong <code>100.0 g</code> mẫu chỉ có <code>70.2 g Ca(H₂PO₄)₂ (M = 234.0 g/mol)</code> đóng góp photpho, ứng với <code>0.300 mol</code> muối; bảo toàn nguyên tử P khóa <code>n(P₂O₅ quy đổi) = n(Ca(H₂PO₄)₂) = 0.300 mol</code>, nhân <code>142.0 g/mol</code> ra <code>42.6%</code>. <b>Kiểm tra biên:</b> Giá trị <code>42.6%</code> bằng đúng <code>70.2% × 60.68%</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Ngoài supephotphat kép ở Bài 3, nông nghiệp còn dùng phổ biến <b>supephotphat đơn</b> sản xuất trực tiếp bằng một giai đoạn <code>Ca₃(PO₄)₂ + 2H₂SO₄ ⟶ Ca(H₂PO₄)₂ + 2CaSO₄</code> (giữ nguyên toàn bộ thạch cao <code>CaSO₄</code> nằm lẫn trong thành phẩm, cho <code>S = 32</code>). Giả sử quặng photphorit ban đầu tinh khiết <code>100%</code> và phản ứng vừa đủ hoàn toàn, hãy tính độ dinh dưỡng <code>%P₂O₅</code> cực đại của supephotphat đơn và giải thích vì sao nó thấp hơn hẳn mức <code>42.6%</code> ở Bài 3!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Khối lượng 1 mol tổ hợp sản phẩm supephotphat đơn:</b> Xét <code>1.00 mol Ca₃(PO₄)₂</code> phản ứng vừa đủ với <code>2.00 mol H₂SO₄</code> tạo hỗn hợp rắn gồm <code>1.00 mol Ca(H₂PO₄)₂ (234.0 g)</code> và <code>2.00 mol CaSO₄ (2 × 136.0 = 272.0 g)</code>, có tổng khối lượng <code>m<sub>hh</sub> = 234.0 + 272.0 = 506.0 g</code>.</li>' +
              '<li><b>Quy đổi lượng P₂O₅ tương đương:</b> Toàn bộ <code>2.00 mol P</code> trong hỗn hợp quy đổi thành đúng <code>1.00 mol P₂O₅</code> nặng <code>142.0 g</code>.</li>' +
            '</ul>' +
            '<div class="math-block">%P₂O₅<sub>(supe đơn max)</sub> = ' + H.frac('142.0 g', '234.0 g + 2 × 136.0 g') + ' × 100% = ' + H.frac('142.0', '506.0') + ' × 100% ≈ <b>28.06%</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Dù đi từ quặng tinh khiết <code>100%</code>, supephotphat đơn bị tới <code>272.0 ÷ 506.0 ≈ 53.75%</code> khối lượng thạch cao <code>CaSO₄</code> không tan pha loãng, nên độ dinh dưỡng tối đa chỉ đạt <code>28.06%</code> (trong thực tế quặng lẫn tạp chỉ đạt <code>14–20% P₂O₅</code>, kém xa mức <code>42.6%</code> của supephotphat kép!).</p>'
        },
        4: {
          howToThinkHtml: 'Trong mọi bài toán phối trộn phân hỗn hợp NPK có chứa nguyên liệu đa dinh dưỡng như <code>DAP</code> (cung cấp cả N lẫn P) hoặc <code>KNO₃</code> (cung cấp cả N lẫn K), quy tắc giải hệ tam giác là: luôn bắt đầu từ chất dinh dưỡng nào chỉ do <b>một nguồn duy nhất</b> cung cấp!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng phối liệu đa cấu tử:</b> Trên mẻ <code>500.0 kg NPK 16–16–8</code> cần <code>80.0 kg N</code>, <code>80.0 kg P₂O₅</code>, <code>40.0 kg K₂O</code>; vì <code>P₂O₅</code> chỉ có trong <code>DAP (40.0%)</code> nên khóa cứng <code>m(DAP) = 200.0 kg</code>, kéo theo <code>36.0 kg N</code> đi kèm, buộc urê (<code>44.0% N</code>) chỉ bù đúng <code>80.0 − 36.0 = 44.0 kg N ⟹ m(urê) = 100.0 kg</code>. <b>Kiểm tra biên khả thi:</b> Tổng các phân gốc <code>380.0 kg ≤ 500.0 kg</code> đảm bảo lượng phụ gia trơ <code>120.0 kg ≥ 0</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Để hoàn thiện phiếu xuất kho nguyên liệu cho ca sản xuất mẻ <code>500.0 kg</code> phân <b><code>NPK 16–16–8</code></b> ở Bài 4 (sau khi đã cân <code>200.0 kg DAP</code> và <code>100.0 kg</code> đạm urê), kỹ sư cần cân nốt bao nhiêu kilôgam phân kali thương phẩm (<code>50.0% K₂O</code>, thành phần chính là khoáng <i>sylvinite</i> tinh chế <code>KCl</code>) và bao nhiêu kilôgam bột phụ gia cao lanh trơ? Nếu dùng <code>KCl</code> tinh khiết <code>100%</code> (<code>K = 39, Cl = 35.5</code>) thì độ dinh dưỡng <code>%K₂O</code> trần lý thuyết của <code>KCl</code> bằng bao nhiêu?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Khối lượng phân kali (50.0% K₂O) và phụ gia trơ:</b> Mẻ <code>500.0 kg</code> cần <code>500.0 × 8.0% = 40.0 kg K₂O</code> (đơn nguồn từ phân kali) nên <code>m(kali) = 40.0 ÷ 0.500 = 80.0 kg</code>; khép kín tổng khối lượng mẻ trộn cho <code>m(phụ gia) = 500.0 − (200.0 + 100.0 + 80.0) = 120.0 kg</code>.</li>' +
              '<li><b>Độ dinh dưỡng trần lý thuyết của KCl tinh khiết:</b> Bảo toàn nguyên tố Kali theo sơ đồ <code>2 KCl (2 × 74.5 = 149.0 g) ⟶ 1 K₂O (94.0 g)</code>.</li>' +
            '</ul>' +
            '<div class="math-block">m(kali) = <b>80.0 kg</b> &nbsp;;&nbsp; m(phụ gia) = <b>120.0 kg</b> &nbsp;;&nbsp; %K₂O<sub>(KCl tinh khiết)</sub> = ' + H.frac('94.0', '2 × 74.5') + ' × 100% ≈ <b>63.09%</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Mẫu phân kali thương phẩm đạt <code>50.0% K₂O</code> tương ứng với độ tinh khiết <code>50.0 ÷ 63.09 ≈ 79.25% KCl</code> (rất sát thực tế phân kali đỏ MOP nhập khẩu dùng trong nhà máy NPK).</p>'
        }
      }
    },

    110: {
      theoryConditionsHtml: 'Quy tắc thương số tìm chất giới hạn <code>Tᵢ = nᵢ ÷ aᵢ</code> đòi hỏi phương trình hóa học phải được cân bằng chính xác tuyệt đối và các chất không tham gia phản ứng phụ song song nào khác. Khi tính hiệu suất phản ứng <code>H%</code> cho hệ có tỉ lệ nạp đầu bất kỳ, mẫu số tham chiếu bắt buộc là lượng ban đầu của <b>chất có thương số <code>Tᵢ</code> nhỏ nhất</b> (để đảm bảo hàm hiệu suất luôn biến thiên chuẩn hóa trên đoạn <code>0% ≤ H ≤ 100%</code>).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong công nghệ Hóa học Xanh (Green Chemistry) hiện đại, ngoài hiệu suất <code>H%</code> truyền thống, các nhà hóa học còn tối ưu chỉ số <i>Kinh tế Nguyên tử (Atom Economy)</i> của Barry Trost — ưu tiên các phản ứng cộng hợp như <code>SO₃ + H₂O ⟶ H₂SO₄</code> đạt kinh tế nguyên tử <code>100%</code> không xả bất kỳ sản phẩm phụ rắn nào!',
      problems: {
        1: {
          howToThinkHtml: 'Thấy đề bài cho số gam (hoặc số mol) của cả hai chất tham gia <code>Mg</code> và <code>O₂</code> trong bình kín là đèn cảnh báo đỏ phải bật ngay lập tức: chia số mol mỗi chất cho hệ số phương trình để tìm chất cạn kiệt trước rồi mới tính khối lượng <code>MgO</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tỉ lượng chất giới hạn:</b> Bình kín ngăn vật chất bên ngoài xâm nhập và phản ứng cháy của magie tỏa nhiệt mạnh đi đến hoàn toàn; vì <code>T(Mg) = 0.300 ÷ 2 = 0.150 &lt; T(O₂) = 0.200 ÷ 1</code>, toàn bộ <code>0.300 mol Mg</code> chuyển thành <code>0.300 mol MgO = 12.0 g</code>, để lại <code>0.050 mol O₂ (1.60 g)</code> ở pha khí. <b>Kiểm tra biên BTKL:</b> Khối lượng rắn <code>12.0 g</code> bắt buộc nhỏ hơn tổng khối lượng nạp bình <code>13.6 g</code> đúng một lượng bằng khối lượng khí dư.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Sau khi phản ứng đốt cháy <code>7.20 g Mg</code> trong bình kín chứa <code>6.40 g O₂</code> ở Bài 1 kết thúc, người ta bơm tiếp một lượng khí cacbon monoxit <code>CO</code> vào bình kín đó và bật tia lửa điện để đốt cháy vừa hết lượng khí <code>O₂</code> còn dư thành <code>CO₂</code> (biết bột <code>MgO</code> bền không tác dụng với <code>CO</code> hay <code>CO₂</code> ở điều kiện này; cho <code>C = 12, O = 16</code>). Tính khối lượng khí <code>CO</code> tối thiểu cần bơm vào và khối lượng khí <code>CO₂</code> thu được!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Xác định lượng O₂ còn dư từ Bài 1:</b> Phản ứng đầu tiêu thụ hết <code>0.300 mol Mg</code> cùng <code>0.150 mol O₂</code>, nên trong bình kín còn dư đúng <code>n(O₂ dư) = 0.200 − 0.150 = 0.050 mol</code> (<code>1.60 g</code>).</li>' +
              '<li><b>Tỉ lượng phản ứng đốt tiếp bằng khí CO:</b> Theo phương trình <code>2CO(k) + O₂(k)</code> ' + H.rxn('tia lửa điện') + ' <code>2CO₂(k)</code>, ta có <code>n(CO) = n(CO₂) = 2 × n(O₂ dư) = 0.100 mol</code>.</li>' +
            '</ul>' +
            '<div class="math-block">m(CO)<sub>min</sub> = 0.100 × 28.0 = <b>2.80 g</b> &nbsp;&nbsp;;&nbsp;&nbsp; m(CO₂) = 0.100 × 44.0 = <b>4.40 g</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Bảo toàn khối lượng riêng cho pha khí: <code>m(O₂ dư) + m(CO bơm vào) = 1.60 g + 2.80 g = 4.40 g = m(CO₂)</code> (khớp tuyệt đối 100%).</p>'
        },
        2: {
          howToThinkHtml: 'Đừng bao giờ nhìn con số <code>2.00 mol N₂ &lt; 4.50 mol H₂</code> rồi vội phán <code>N₂</code> ít hơn! Trong phản ứng <code>N₂ + 3H₂ ⇌ 2NH₃</code>, mỗi phân tử <code>N₂</code> "ăn" tới <code>3</code> phân tử <code>H₂</code>, nên phải so sánh <code>2.00 ÷ 1</code> với <code>4.50 ÷ 3 = 1.50</code> để thấy <code>H₂</code> mới là chất thiếu.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa chuẩn tính hiệu suất cân bằng:</b> Phản ứng xảy ra trong bình kín không thất thoát khí và không có phản ứng phụ; chuẩn hóa theo chất giới hạn <code>H₂ (4.50 mol)</code> cho lượng <code>H₂</code> phản ứng là <code>(3/2) × 1.80 = 2.70 mol</code>, suy ra <code>H = (2.70 ÷ 4.50) × 100% = 60.0%</code>. <b>Kiểm tra biên nhiệt động:</b> Với phản ứng thuận nghịch tổng hợp amoniac, hiệu suất thực tế luôn thỏa mãn nghiêm ngặt <code>0% &lt; H &lt; 100%</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Giả sử bình kín thực hiện phản ứng tổng hợp <code>NH₃</code> ở Bài 2 (nạp đầu <code>2.00 mol N₂</code> và <code>4.50 mol H₂</code>, lúc dừng thu được <code>1.80 mol NH₃</code>) là bình thép cứng dung tích không đổi và sau phản ứng được đưa về lại đúng nhiệt độ <code>T</code> ban đầu. Hỏi áp suất tổng cộng của khí trong bình lúc sau <code>P₂</code> bằng bao nhiêu phần trăm so với áp suất ban đầu <code>P₁</code>?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Độ giảm tổng số mol khí bất biến theo NH₃:</b> Trong phản ứng <code>N₂(k) + 3H₂(k) ⇌ 2NH₃(k)</code>, cứ <code>1 + 3 = 4 mol</code> khí phản ứng chỉ sinh ra <code>2 mol NH₃</code>, nghĩa là độ giảm tổng số mol khí luôn bằng đúng số mol <code>NH₃</code> tạo thành: <code>Δn<sub>giảm</sub> = n₁ − n₂ = n(NH₃) = 1.80 mol</code>!</li>' +
              '<li><b>Tính tỉ số áp suất đẳng tích – đẳng nhiệt:</b> Ban đầu có <code>n₁ = 2.00 + 4.50 = 6.50 mol</code>, lúc sau còn <code>n₂ = 6.50 − 1.80 = 4.70 mol</code>; ở cùng <code>(V, T)</code> thì <code>P₂ ÷ P₁ = n₂ ÷ n₁</code>.</li>' +
            '</ul>' +
            '<div class="math-block">' + H.frac('P₂', 'P₁') + ' × 100% = ' + H.frac('n₂', 'n₁') + ' × 100% = ' + H.frac('4.70 mol', '6.50 mol') + ' × 100% = ' + H.frac('47', '65') + ' × 100% ≈ <b>72.31%</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Cộng trực tiếp từng cấu tử lúc sau: <code>1.10 mol N₂ dư + 1.80 mol H₂ dư + 1.80 mol NH₃ = 4.70 mol</code> (áp suất giảm đi <code>27.69%</code>, đây chính là cách các nhà máy đo nhanh hiệu suất tháp Haber bằng áp kế!).</p>'
        },
        3: {
          howToThinkHtml: 'Khi bài toán kéo dài qua 3 phương trình công nghiệp nối tiếp từ quặng tới dung dịch axit, hãy nối thẳng đầu vào với đầu ra bằng <b>Bảo toàn nguyên tố Lưu huỳnh</b> (<code>FeS₂ ⟶ 2 H₂SO₄</code>), nhân một mạch tích ba hiệu suất <code>H₁·H₂·H₃</code> và dùng đơn vị <code>kmol</code> cho khối lượng <code>kg</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn nguyên tố qua chuỗi nối tiếp:</b> Tạp chất <code>20.0%</code> trong quặng không chứa lưu huỳnh và nước ở tháp hấp thụ lấy dư đảm bảo lưu huỳnh từ <code>120.0 kg FeS₂ (1.00 kmol)</code> là nguồn giới hạn duy nhất; nhân hệ số <code>2</code> nguyên tử S với tích hiệu suất <code>0.80 × 0.75 × 0.95 = 0.570</code> thu được <code>1.14 kmol H₂SO₄</code>, chia nồng độ <code>98.0%</code> triệt tiêu thừa số <code>98.0</code> ra đúng <code>114.0 kg</code> dung dịch. <b>Kiểm tra biên:</b> Nhỏ hơn trần lý thuyết <code>200.0 kg</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Trong ca sản xuất <code>114.0 kg</code> dung dịch <code>H₂SO₄ 98.0%</code> từ <code>150.0 kg</code> quặng pirit (<code>80.0% FeS₂</code>) ở Bài 3, hãy lập bảng kiểm toán môi trường tính chính xác số <code>kmol</code> nguyên tử lưu huỳnh đã bị thất thoát riêng ở từng công đoạn (1, 2, 3) và tổng số <code>kmol NaOH</code> tối thiểu cần dùng trong tháp rửa kiềm để hấp thụ hết lượng khí thải <code>SO₂, SO₃</code> thoát ra từ công đoạn 2 và 3 về dạng muối trung hòa <code>Na₂SO₃, Na₂SO₄</code>!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Kiểm toán thất thoát S từng công đoạn (tổng đầu vào 2.00 kmol S):</b> Công đoạn 1 (<code>H₁ = 80%</code>) tạo <code>1.60 kmol SO₂</code> (kẹt lại trong xỉ lò đốt <code>0.40 kmol S</code>); Công đoạn 2 (<code>H₂ = 75%</code>) tạo <code>1.20 kmol SO₃</code> (thoát ra <code>0.40 kmol</code> khí <code>SO₂</code> chưa chuyển hóa); Công đoạn 3 (<code>H₃ = 95%</code>) tạo <code>1.14 kmol H₂SO₄</code> (thoát ra <code>0.06 kmol</code> mù <code>SO₃</code>). Tổng S thất thoát = <code>0.40 + 0.40 + 0.06 = 0.86 kmol = 2.00 − 1.14</code>!</li>' +
              '<li><b>Lượng NaOH xử lý khí thải công đoạn 2 &amp; 3:</b> Mỗi mol <code>SO₂</code> hoặc <code>SO₃</code> đều cần đúng <code>2 mol NaOH</code> để tạo muối trung hòa <code>Na₂SO₃ / Na₂SO₄</code>.</li>' +
            '</ul>' +
            '<div class="math-block">n(S<sub>khí thải</sub>) = 0.40 + 0.06 = 0.46 kmol ⟹ n(NaOH)<sub>min</sub> = 2 × 0.46 = <b>0.92 kmol</b> &nbsp;(tức <b>36.8 kg NaOH</b>)</div>' +
            '<p><b>Kiểm chứng hóa học:</b> Cân bằng tổng nguyên tử lưu huỳnh toàn nhà máy khép kín 100%: <code>1.14 kmol (sản phẩm) + 0.40 kmol (xỉ rắn) + 0.46 kmol (thu hồi ở tháp kiềm) = 2.00 kmol S</code>.</p>'
        },
        4: {
          howToThinkHtml: 'Nhìn xuyên qua hỗn hợp 3 chất rắn sau nung (<code>FeS, Fe dư, S dư</code>) để nắm bắt bất biến đẹp nhất của bài toán: bột <code>S</code> dư câm lặng trong <code>HCl</code>, còn mỗi nguyên tử <code>Fe</code> ban đầu dù đã thành <code>FeS</code> hay còn ở dạng <code>Fe</code> dư cũng đều biến thành đúng <code>1</code> phân tử khí (<code>H₂S</code> hoặc <code>H₂</code>)!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa song ánh nguyên tố – phân tử khí:</b> Bình nung kín không có <code>O₂</code> ngăn tạo oxit sắt và dung dịch <code>HCl</code> lấy dư hòa tan hoàn toàn <code>Fe, FeS</code>; vì <code>n(Fe) = 0.200 mol &lt; n(S) = 0.300 mol</code> nên hiệu suất tính theo <code>Fe</code> bằng đúng phần mol của <code>H₂S (M = 34)</code> trong hỗn hợp với <code>H₂ (M = 2)</code> tại <code>M̄ = 26.0 g/mol</code>: <code>H = (26.0 − 2.0) ÷ (34.0 − 2.0) × 100% = 75.0%</code>. <b>Kiểm tra biên:</b> <code>M̄ = 26 ∈ (2 ; 34)</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Nếu dẫn toàn bộ <code>0.200 mol</code> hỗn hợp khí <code>X</code> (<code>H₂</code> và <code>H₂S</code> có tỉ khối so với <code>H₂</code> bằng <code>13.0</code>) thoát ra ở Bài 4 sục từ từ qua bình rửa khí đựng lượng dư dung dịch chì(II) nitrat <code>Pb(NO₃)₂</code> (biết <code>H₂S</code> bị giữ lại hoàn toàn tạo kết tủa chì(II) sunfua màu đen bền trong axit loãng, còn <code>H₂</code> đi qua không phản ứng; cho <code>Pb = 207, S = 32</code>), hỏi thu được bao nhiêu gam kết tủa đen?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Số mol khí H₂S trong hỗn hợp X:</b> Từ kết quả Bài 4 với hiệu suất nung <code>H = 75.0%</code> trên <code>0.200 mol Fe</code>, hỗn hợp khí <code>X</code> chứa <code>n(H₂S) = 0.200 × 75.0% = 0.150 mol</code> và <code>n(H₂) = 0.050 mol</code>.</li>' +
              '<li><b>Phản ứng kết tủa chọn lọc ion sunfua:</b> Khi sục qua <code>Pb(NO₃)₂</code> dư, chỉ có <code>H₂S</code> phản ứng định lượng theo phương trình <code>H₂S + Pb(NO₃)₂ ⟶ PbS↓(đen) + 2HNO₃</code> (<code>PbS</code> có tích số tan cực bé <code>K<sub>sp</sub> ≈ 10<sup>−28</sup></code> nên không tan trong <code>HNO₃</code> loãng sinh ra).</li>' +
            '</ul>' +
            '<div class="math-block">n(PbS) = n(H₂S) = 0.150 mol ⟹ m(PbS) = 0.150 mol × (207.0 + 32.0) g/mol = 0.150 × 239.0 = <b>35.85 g</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Toàn bộ <code>0.150 mol S</code> đã hóa hợp với <code>Fe</code> lúc nung nay chuyển trọn vẹn vào <code>35.85 g PbS</code>, còn khí thoát ra khỏi bình <code>Pb(NO₃)₂</code> là <code>0.050 mol H₂</code> tinh khiết không mùi!</p>'
        }
      }
    },

    111: {
      theoryConditionsHtml: 'Định luật khuếch tán và thoát khí Graham <code>v₁ ÷ v₂ = (M₂ ÷ M₁)<sup>1/2</sup></code> chính xác nghiêm ngặt đối với quá trình <i>thoát khí phân tử (molecular effusion)</i> qua lỗ vi xốp có đường kính nhỏ hơn quãng đường tự do trung bình của phân tử khí ở cùng nhiệt độ và áp suất. Trong thí nghiệm ống khuếch tán <code>NH₃ – HCl</code> trong không khí, hệ số va chạm với khí nền <code>N₂, O₂</code> làm kết quả thực nghiệm lệch nhẹ vài phần trăm so với công thức Graham lý tưởng, nhưng tỉ lệ căn bậc hai vẫn là mô hình chuẩn mực nhất của Hóa lý phổ thông và Olympic.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Vật liệu chuyển pha nhiệt ẩn (PCM — Phase Change Materials) nhúng các vi nang sáp parafin hoặc muối hiđrat vào tường tòa nhà xanh và áo bảo hộ phi hành gia: khi trời nắng gắt, vật liệu nóng chảy hấp thụ hàng trăm <code>J/g</code> nhiệt ẩn mà vẫn khóa chặt nhiệt độ phòng không tăng lên một độ nào!',
      problems: {
        1: {
          howToThinkHtml: 'Trước khi bấm máy tính bài ống khói trắng <code>NH₄Cl</code>, hãy chốt ngay phán đoán vật lí trong 1 giây: <code>NH₃ (17.0)</code> nhẹ hơn <code>HCl (36.5)</code> gấp hơn hai lần nên chạy nhanh hơn, do đó vòng khói bắt buộc nằm quá vạch giữa ống về phía đầu <code>B</code> (<code>d<sub>A</sub> &gt; 50.0 cm</code>)!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa Định luật Graham đồng thời:</b> Hai bấc bông đặt cùng thời điểm vào ống thủy tinh đẳng nhiệt dài <code>L = 100.0 cm</code> giữ thời gian khuếch tán hai khí bằng nhau tới điểm gặp, nên <code>d<sub>A</sub> ÷ (100.0 − d<sub>A</sub>) = (36.5 ÷ 17.0)<sup>1/2</sup> ≈ 1.465285</code>, giải ra <code>d<sub>A</sub> ≈ 59.44 cm ≈ 59.4 cm</code>. <b>Kiểm tra biên:</b> Nghiệm <code>59.4 cm</code> nằm đúng trong nửa ống từ <code>50.0 cm</code> tới <code>100.0 cm</code> (khác với giá trị sai <code>68.2 cm</code> khi quên lấy căn bậc hai!).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Vẫn thực hiện thí nghiệm trong ống thủy tinh nằm ngang dài <code>100.0 cm</code> ở cùng nhiệt độ như Bài 1, nhưng nếu thay dung dịch <code>NH₃</code> ở đầu <code>A</code> bằng dung dịch <b>metylamin <code>CH₃NH₂</code></b> đậm đặc (một bazơ hữu cơ dễ bay hơi có mùi tương tự amoniac, <code>C = 12, H = 1, N = 14</code>) và giữ nguyên bông tẩm <code>HCl (M = 36.5 g/mol)</code> ở đầu <code>B</code>, vòng khói trắng <code>CH₃NH₃Cl(r)</code> sẽ xuất hiện cách đầu <code>A</code> bao nhiêu xentimét (làm tròn 2 chữ số thập phân)?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Tính khối lượng mol và tỉ số tốc độ khuếch tán mới:</b> Metylamin <code>CH₃NH₂</code> có khối lượng mol <code>M(CH₃NH₂) = 12.0 + 3 × 1.0 + 14.0 + 2 × 1.0 = 31.0 g/mol</code>, gần với <code>M(HCl) = 36.5 g/mol</code> hơn nhiều so với <code>NH₃ (17.0)</code>.</li>' +
              '<li><b>Áp dụng công thức tọa độ gặp nhau Graham:</b> Tỉ số vận tốc mới là <code>k′ = (36.5 ÷ 31.0)<sup>1/2</sup> ≈ 1.08509</code>.</li>' +
            '</ul>' +
            '<div class="math-block">d′<sub>A</sub> = 100.0 × ' + H.frac('36.5<sup>1/2</sup>', '36.5<sup>1/2</sup> + 31.0<sup>1/2</sup>') + ' = 100.0 × ' + H.frac('1.08509', '2.08509') + ' ≈ <b>52.04 cm</b> &nbsp;(≈ <b>52.0 cm</b>)</div>' +
            '<p><b>Kiểm chứng hóa học:</b> Khi gắn thêm nhóm metyl làm phân tử amin nặng từ <code>17.0</code> lên <code>31.0 g/mol</code>, tốc độ khuếch tán chậm lại rõ rệt khiến vành khói trắng lùi từ <code>59.44 cm</code> về sát trung điểm của ống (<code>52.04 cm &gt; 50.0 cm</code>).</p>'
        },
        2: {
          howToThinkHtml: 'Trên đồ thị nhiệt độ – thời gian của chất tinh khiết, hễ đề bài khoanh vùng thời gian trên <b>đoạn thềm nằm ngang</b> (<code>ΔT = 0</code>) thì tuyệt đối gạt bỏ mọi con số độ C chênh lệch trước đó ra khỏi đầu và chỉ dùng duy nhất cặp đôi năng lượng chuyển pha <code>Q = P × Δt = m × λ</code>.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng nhiệt ẩn đẳng nhiệt:</b> Nước đá tinh khiết nóng chảy ở nhiệt độ cố định <code>0.0 °C</code> và công suất hữu ích <code>P = 250 J/s</code> truyền trọn vẹn vào <code>m = 150 g</code> mẫu suốt <code>Δt = 200.4 s</code> mà không thất thoát ra ngoài; bảo toàn năng lượng cho <code>λ = (250 × 200.4) ÷ 150 = 50 100 ÷ 150 = 334 J/g</code>. <b>Kiểm tra biên thứ nguyên:</b> <code>(W × s) ÷ g = J/g</code> khớp chuẩn sổ tay hóa lý.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Quay lại khai thác chính con số <code>−20.0 °C</code> đã bị bỏ qua ở Bài 2! Biết mẫu <code>150 g</code> nước đá ban đầu ở <code>−20.0 °C</code> có nhiệt dung riêng pha rắn <code>c<sub>đá</sub> = 2.10 J/(g·°C)</code> và vẫn được đun bằng bộ gia nhiệt công suất hữu ích không đổi <code>P = 250 W</code>. Hãy tính thời gian <code>t₁</code> (theo giây) của đoạn đồ thị dốc xiên đầu tiên (từ lúc bật bếp ở <code>−20.0 °C</code> cho đến khi khối đá vừa chạm <code>0.0 °C</code>) và so sánh độ dài thời gian này với đoạn thềm nóng chảy <code>200.4 s</code>!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Nhiệt lượng làm ấm pha rắn từ −20.0 °C lên 0.0 °C:</b> Trong giai đoạn chưa chuyển pha này (<code>ΔT = 0.0 − (−20.0) = 20.0 °C</code>), ta áp dụng công thức nhiệt dung riêng: <code>Q₁ = m × c<sub>đá</sub> × ΔT = 150 g × 2.10 J/(g·°C) × 20.0 °C = 6 300 J</code>.</li>' +
              '<li><b>Thời gian đun trên đoạn dốc xiên đầu tiên:</b> Chia <code>Q₁</code> cho công suất hữu ích không đổi <code>P = 250 J/s</code>.</li>' +
            '</ul>' +
            '<div class="math-block">t₁ = ' + H.frac('Q₁', 'P') + ' = ' + H.frac('6 300 J', '250 J/s') + ' = <b>25.2 giây</b> &nbsp;&nbsp;(ngắn hơn <b>7.95 lần</b> so với thềm nóng chảy 200.4 s!)</div>' +
            '<p><b>Kiểm chứng hóa học:</b> Tăng nhiệt độ khối băng lên tới <code>20 °C</code> chỉ mất <code>25.2 giây</code>, nhưng giữ nguyên ở <code>0 °C</code> để bẻ gãy mạng liên kết hiđro thành nước lỏng lại tốn tới <code>200.4 giây</code> — minh họa trực quan sức chứa năng lượng khổng lồ của nhiệt ẩn chuyển thể!</p>'
        },
        3: {
          howToThinkHtml: 'Khi đề cho <b>thời gian thoát hết</b> cùng một thể tích khí (<code>24.0 s</code> và <code>36.0 s</code>), hãy tự nhẩm câu thần chú vật lí trước khi viết tỉ số: "Phân tử càng béo nặng càng kẹt lại lâu hơn (<code>t</code> lớn ⟺ <code>M</code> lớn)", từ đó viết thẳng <code>M(X) ÷ M(O₂) = [t(X) ÷ t(O₂)]²</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa thoát khí đẳng tích – đẳng nhiệt:</b> Cùng thể tích thoát <code>V = 50.0 mL</code> ở cùng <code>(T, P)</code> qua cùng lỗ vi xốp đảm bảo số mol phân tử thoát ra bằng nhau và lưu lượng <code>r = V ÷ t</code> tỉ lệ nghịch với thời gian; bình phương tỉ số thời gian <code>(36.0 ÷ 24.0)² = 1.50² = 2.25</code> nhân với <code>M(O₂) = 32.0 g/mol</code> cho <code>M(X) = 72.0 g/mol</code>. <b>Kiểm tra biên hữu cơ:</b> <code>72 = 14 × 5 + 2</code> khớp khít công thức ankan <code>C₅H₁₂</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Lịch sử công nghệ hạt nhân thế kỷ XX đã ứng dụng chính Định luật thoát khí màng vi xốp Graham ở Bài 3 để tách đồng vị phân hạch <code>²³⁵U</code> khỏi đồng vị <code>²³⁸U</code> bằng cách chuyển urani thành khí lục florua <code>UF₆</code> (cho <code>F = 19.0</code>, flo tự nhiên chỉ có một đồng vị bền duy nhất <code>¹⁹F</code>). Hãy tính hệ số làm giàu lý thuyết của một tầng màng xốp <code>α = r(²³⁵UF₆) ÷ r(²³⁸UF₆)</code> (làm tròn 4 chữ số thập phân) và giải thích vì sao nhà máy phải xây hàng nghìn buồng khuếch tán mắc nối tiếp!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Khối lượng mol hai phân tử khí đồng vị UF₆:</b> Vì flo là nguyên tố đơn đồng vị (<code>¹⁹F = 19.0 g/mol</code>) nên chênh lệch khối lượng hoàn toàn do hạt nhân urani quyết định: <code>M(²³⁵UF₆) = 235.0 + 6 × 19.0 = 349.0 g/mol</code> và <code>M(²³⁸UF₆) = 238.0 + 6 × 19.0 = 352.0 g/mol</code>.</li>' +
              '<li><b>Hệ số tách Graham một bậc α:</b> Lấy căn bậc hai tỉ số nghịch đảo khối lượng mol.</li>' +
            '</ul>' +
            '<div class="math-block">α = ' + H.frac('r(²³⁵UF₆)', 'r(²³⁸UF₆)') + ' = (' + H.frac('352.0', '349.0') + ')<sup>1/2</sup> = (1.008596)<sup>1/2</sup> ≈ <b>1.0043</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Qua một màng xốp, phân tử nhẹ <code>²³⁵UF₆</code> chỉ thoát nhanh hơn <code>²³⁸UF₆</code> vẻn vẹn <code>0.43%</code>! Để nâng độ giàu <code>²³⁵U</code> từ <code>0.72%</code> tự nhiên lên mức nhiên liệu điện hạt nhân <code>3.5% – 5%</code>, các nhà máy khuếch tán khí phải ghép tầng lũy thừa <code>α<sup>n</sup></code> qua hàng nghìn buồng nối tiếp.</p>'
        },
        4: {
          howToThinkHtml: 'Bí quyết không bao giờ tính sai bài toán đun nước qua nhiều trạng thái là vẽ một trục nhiệt độ dọc đánh dấu sẵn hai "trạm thu phí chuyển pha" cố định tại <code>0 °C</code> (phí <code>λ = 334 J/g</code>) và <code>100 °C</code> (phí <code>L = 2260 J/g</code>), rồi đặt khối lượng <code>m = 50.0 g</code> ra ngoài ngoặc nhân một lần cuối cùng.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cộng tính enthalpy đẳng áp:</b> Ở áp suất chuẩn <code>1 atm</code> không đổi, nước đá nóng chảy đúng ở <code>0.0 °C</code> và sôi đúng ở <code>100.0 °C</code>, không bay hơi thất thoát khối lượng giữa chừng nên <code>m = 50.0 g</code> giữ nguyên qua cả 4 chặng; tổng nhiệt riêng <code>2.10(10) + 334 + 4.18(100) + 2260 = 3033 J/g = 3.033 kJ/g</code> nhân <code>50.0 g</code> cho <code>151.65 kJ</code>. <b>Kiểm tra biên:</b> Lớn hơn riêng nhiệt hóa hơi <code>113.00 kJ</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Xét bài toán ngược chiều cực hay trong nhiệt lượng kế: dẫn <code>10.0 g</code> hơi nước bão hòa khô ở <code>100.0 °C</code> sục hoàn toàn vào một bình cách nhiệt lý tưởng chứa sẵn <code>50.0 g</code> nước đá đang ở đúng <code>0.0 °C</code> (vẫn lấy <code>λ = 334 J/g</code>, <code>c<sub>nước</sub> = 4.18 J/(g·°C)</code>, <code>L = 2260 J/g</code>). Hãy kiểm tra xem lượng hơi nước này có làm tan chảy hết <code>50.0 g</code> nước đá hay không và tính nhiệt độ cân bằng cuối cùng <code>t<sub>cb</sub></code> của hệ!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>So sánh ngân sách nhiệt tại mốc bản lề 0.0 °C:</b> Để làm tan hết <code>50.0 g</code> đá ở <code>0.0 °C</code> thành nước lỏng <code>0.0 °C</code> chỉ cần <code>Q<sub>cần tan</sub> = 50.0 × 334 = 16 700 J</code>. Trong khi đó nếu <code>10.0 g</code> hơi nước <code>100.0 °C</code> ngưng tụ và hạ về nước <code>0.0 °C</code> thì tỏa ra tối đa tới <code>Q<sub>tỏa max</sub> = 10.0 × (2260 + 4.18 × 100) = 26 780 J &gt; 16 700 J</code> ⇒ <b>nước đá tan hết sạch 100%</b>!</li>' +
              '<li><b>Tính nhiệt độ cân bằng cuối t<sub>cb</sub>:</b> Phần nhiệt dư tại mốc <code>0 °C</code> là <code>ΔQ = 26 780 − 16 700 = 10 080 J</code> dùng để làm nóng tổng cộng <code>50.0 + 10.0 = 60.0 g</code> nước lỏng từ <code>0.0 °C</code> lên <code>t<sub>cb</sub></code>.</li>' +
            '</ul>' +
            '<div class="math-block">t<sub>cb</sub> = ' + H.frac('ΔQ', '(m<sub>đá</sub> + m<sub>hơi</sub>) × c<sub>nước</sub>') + ' = ' + H.frac('10 080 J', '60.0 g × 4.18 J/(g·°C)') + ' = ' + H.frac('10 080', '250.8') + ' ≈ <b>40.19 °C</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Chỉ <code>10.0 g</code> hơi nước <code>100 °C</code> không những đánh tan gấp 5 lần khối lượng nước đá của nó mà còn đun ấm cả bình <code>60.0 g</code> nước lên hơn <code>40 °C</code> nhờ nguồn nhiệt ẩn ngưng tụ khổng lồ <code>22 600 J</code>!</p>'
        }
      }
    },

    112: {
      theoryConditionsHtml: 'Phép đo phần trăm thể tích oxy không khí bằng đồng nung nóng giả thiết mẫu không khí đầu vào đã được làm khô (loại hơi nước) và kết quả <code>21.0%</code> là phần trăm trong không khí khô; ngoài ra phoi đồng hoàn toàn không hấp thụ <code>~0.93%</code> khí hiếm Argon nên <code>79.0%</code> khí còn lại là tổng <code>N₂ + Ar + vết CO₂</code> chứ không phải <code>N₂</code> tinh khiết 100%. Trong bài toán nước cứng, đun sôi chỉ khử được <i>độ cứng tạm thời</i> (gốc <code>HCO₃⁻</code>), hoàn toàn không kết tủa được <i>độ cứng vĩnh cửu</i> (<code>CaSO₄, MgCl₂</code>).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong bảo tồn bảo tàng quốc tế và đóng gói vi mạch vũ trụ, các gói hút oxy bột sắt nano hiện đại còn được tích hợp thêm viên chỉ thị màu oxi hóa – khử <i>Ageless Eye</i> (chuyển từ màu xanh lam khi có <code>O₂ ≥ 0.5%</code> sang màu hồng tươi khi nồng độ <code>O₂ &lt; 0.1%</code>), giúp kiểm tra trực quan độ kín bao bì mà không cần mở hộp!',
      problems: {
        1: {
          howToThinkHtml: 'Trong thí nghiệm hai xi-lanh bơm không khí qua ống đồng nung đỏ, hãy kiểm tra ngay 3 chốt thực nghiệm: <code>Cu</code> đã dư chưa, thể tích đã ngừng giảm chưa và hệ đã nguội về đúng <code>25 °C, 1 atm</code> ban đầu chưa — khi đủ cả 3 chốt thì <code>ΔV ÷ V<sub>đầu</sub></code> chính là <code>%V(O₂)</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa hấp thụ khí đẳng nhiệt – đẳng áp:</b> Phản ứng <code>2Cu(r) + O₂(k) ⟶ 2CuO(r)</code> không sinh sản phẩm khí mới và cả hai thể tích <code>120.0 mL</code>, <code>94.8 mL</code> đều đọc tại cùng <code>(25 °C, 1 atm)</code> sau khi làm nguội hoàn toàn; Định luật Avogadro đồng nhất tỉ lệ thể tích với tỉ lệ mol <code>%V(O₂) = (120.0 − 94.8) ÷ 120.0 × 100% = 21.0%</code>. <b>Kiểm tra biên:</b> Khớp hằng số khí quyển khô chuẩn <code>20.95% ≈ 21%</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Giả sử trong buổi thi thực hành thí nghiệm Bài 1 (ban đầu nạp <code>120.0 mL</code> không khí khô ở <code>25.0 °C = 298.15 K, 1 atm</code>, toàn bộ <code>O₂</code> đã phản ứng hết với <code>Cu</code>), một học sinh nóng vội chưa chờ hệ nguội hẳn mà đọc ngay vạch chia xi-lanh khi khí bên trong vẫn còn nóng ở nhiệt độ tuyệt đối cao hơn <code>10.0%</code> so với nhiệt độ phòng (<code>T₂ = 1.10 × T₁ ≈ 328 K ≈ 55 °C</code>, áp suất vẫn cân bằng ở <code>1 atm</code>). Hỏi thể tích khí học sinh đó đọc được là bao nhiêu <code>mL</code> và dẫn tới kết quả tính <code>%V(O₂)</code> bị sai lệch xuống còn bao nhiêu phần trăm?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Thể tích khí trơ giãn nở nhiệt khi còn nóng ở T₂ = 1.10 T₁:</b> Lượng khí còn lại (<code>N₂, Ar</code>) vốn có thể tích chuẩn ở <code>T₁</code> là <code>V<sub>sau</sub>(T₁) = 94.8 mL</code>. Theo Định luật Charles đẳng áp (<code>1 atm</code>), ở <code>T₂ = 1.10 T₁</code> khối khí này giãn nở tới: <code>V′<sub>đọc</sub> = 94.8 mL × 1.10 = 104.28 mL</code>.</li>' +
              '<li><b>Kết quả %V(O₂) sai lệch mà học sinh tính ra:</b> Học sinh lấy <code>120.0 − 104.28 = 15.72 mL</code> chia cho <code>120.0 mL</code>.</li>' +
            '</ul>' +
            '<div class="math-block">V′<sub>đọc</sub> = <b>104.28 mL</b> &nbsp;&nbsp;⟹&nbsp;&nbsp; %V(O₂)<sub>sai</sub> = ' + H.frac('120.0 − 104.28', '120.0') + ' × 100% = ' + H.frac('15.72', '120.0') + ' × 100% = <b>13.1%</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Chỉ cần khí trong ống còn ấm khoảng <code>55 °C</code> (chênh <code>+10%</code> thang Kelvin), sự giãn nở nhiệt của <code>79%</code> khí <code>N₂</code> đã che lấp mất gần <code>9.5 mL</code> độ co thể tích, kéo kết quả đo <code>%O₂</code> tụt thảm hại từ <code>21.0%</code> xuống <code>13.1%</code>!</p>'
        },
        2: {
          howToThinkHtml: 'Khi nung hỗn hợp muối hiđrocacbonat và cacbonat của kim loại kiềm (<code>NaHCO₃ + Na₂CO₃</code>) ở <code>200 °C</code>, hãy khắc ghi con số tăng giảm khối lượng vàng <code>ΔM = 62.0 g</code> (gồm <code>44.0 g CO₂ + 18.0 g H₂O</code> hơi) ứng với mỗi <code>2 mol NaHCO₃</code> bị phân hủy!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa nhiệt trọng lượng muối kiềm:</b> Khác với <code>CaCO₃</code>, muối <code>Na₂CO₃</code> rất bền nhiệt không phân hủy ở <code>200 °C</code> và nhiệt độ <code>200 °C &gt; 100 °C</code> đuổi sạch toàn bộ nước sinh ra ở thể hơi; độ hụt rắn <code>Δm = 20.0 − 13.8 = 6.20 g</code> chia cho <code>31.0 g/mol</code> (một nửa của <code>62.0 g</code>) cho thẳng <code>n(NaHCO₃) = 0.200 mol = 16.8 g</code>, đạt <code>84.0%</code>. <b>Kiểm tra biên:</b> Còn lại <code>3.20 g Na₂CO₃</code> đầu + <code>10.60 g Na₂CO₃</code> mới = <code>13.80 g</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Nếu một thợ làm bánh đem trộn toàn bộ <code>20.0 g</code> mẫu bột nở ở Bài 2 (chứa <code>84.0% NaHCO₃</code> và <code>16.0% Na₂CO₃</code>) vào khối bột không có chất chua rồi đưa vào lò nướng ở <code>200 °C (473 K)</code> và áp suất <code>1.00 atm</code> (<code>R = 0.0820 L·atm/(mol·K)</code>): hãy tính tổng thể tích hỗn hợp khí và hơi nước làm phồng bánh sinh ra ở đúng điều kiện trong lò nướng, đồng thời giải thích vì sao bột nở công nghiệp (<i>baking powder</i>) luôn phải phối trộn thêm muối axit thực phẩm (như <i>cream of tartar</i>)?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Tổng số mol khí CO₂ và hơi H₂O tạo độ xốp:</b> Từ <code>0.200 mol NaHCO₃</code> nhiệt phân hoàn toàn theo <code>2NaHCO₃ ⟶ Na₂CO₃ + CO₂↑ + H₂O↑</code> sinh ra <code>0.100 mol CO₂</code> và <code>0.100 mol</code> hơi <code>H₂O</code>, tức tổng cộng <code>n<sub>khí+hơi</sub> = 0.200 mol</code>.</li>' +
              '<li><b>Thể tích bung nở ở 473 K, 1.00 atm &amp; Vai trò muối axit:</b> Áp dụng <code>V = nRT ÷ P</code> trong lò nướng <code>200 °C</code>.</li>' +
            '</ul>' +
            '<div class="math-block">V<sub>nở (200 °C, 1 atm)</sub> = ' + H.frac('0.200 × 0.0820 × 473', '1.00') + ' = <b>7.757 L</b> &nbsp;(≈ <b>7.76 L</b> khí và hơi!)</div>' +
            '<p><b>Kiểm chứng hóa học:</b> Nhiệt phân đơn thuần để lại trong bánh toàn bộ <code>13.8 g Na₂CO₃</code> có tính kiềm gây vị đắng xà phòng và ngả màu vàng; khi trộn thêm muối axit <code>HA</code> (<i>baking powder</i>), phản ứng <code>NaHCO₃ + HA ⟶ NaA + CO₂↑ + H₂O</code> vừa khử sạch vị kiềm của <code>Na₂CO₃</code> vừa giải phóng gấp đôi lượng khí <code>CO₂</code> (<code>0.200 mol CO₂</code> thay vì <code>0.100 mol</code>)!</p>'
        },
        3: {
          howToThinkHtml: 'Nhìn thấy công thức <code>Ca(HCO₃)₂</code> và <code>Mg(HCO₃)₂</code> khi đun sôi tạo cặn đáy ấm, đừng nhìn chỉ số <code>2</code> của nhóm cacbonat mà hãy khóa mắt vào chỉ số <code>1</code> của kim loại <code>Ca, Mg</code>: mỗi mol muối tan chỉ tạo đúng <code>1 mol</code> kết tủa <code>CaCO₃</code> hoặc <code>MgCO₃</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa khử cứng tạm thời bằng nhiệt:</b> Đun sôi kỹ đuổi kiệt <code>CO₂</code> hòa tan đẩy cân bằng <code>M(HCO₃)₂ ⟶ MCO₃↓ + CO₂↑ + H₂O</code> sang phải hoàn toàn, bỏ qua độ tan rất nhỏ của muối cacbonat; nhân trên <code>20.0 L</code> nước được <code>0.0500 mol CaCO₃ (5.00 g)</code> và <code>0.0300 mol MgCO₃ (2.52 g)</code>, tổng <code>7.52 g</code>. <b>Kiểm tra biên:</b> Khối lượng cặn bằng <code>60.26%</code> tổng khối lượng muối hiđrocacbonat khan ban đầu.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Để tẩy sạch hoàn toàn lớp cặn rắn nặng <code>7.52 g</code> (<code>0.0500 mol CaCO₃</code> và <code>0.0300 mol MgCO₃</code>) bám chặt dưới đáy chiếc ấm điện ở Bài 3 theo đúng mẹo hóa học xanh an toàn tại nhà, học sinh rót giấm ăn chứa <code>5.00%</code> khối lượng axit axetic <code>CH₃COOH</code> (<code>C = 12, H = 1, O = 16</code>) vào ngâm ấm. Hãy tính khối lượng dung dịch giấm ăn tối thiểu (theo <code>g</code>) cần dùng để hòa tan vừa hết toàn bộ lớp cặn trên!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Tổng số mol gốc cacbonat CO₃²⁻ trong lớp cặn:</b> Cả hai muối kết tủa đều phản ứng với axit axetic theo cùng tỉ lệ hợp thức <code>1 : 2</code> (<code>MCO₃ + 2CH₃COOH ⟶ M(CH₃COO)₂ + CO₂↑ + H₂O</code>), với tổng số mol muối cacbonat là <code>n(MCO₃) = 0.0500 + 0.0300 = 0.0800 mol</code>.</li>' +
              '<li><b>Tính lượng CH₃COOH nguyên chất và khối lượng giấm ăn 5.00%:</b> Cần <code>n(CH₃COOH) = 2 × 0.0800 = 0.160 mol</code> (với <code>M(CH₃COOH) = 60.0 g/mol</code>).</li>' +
            '</ul>' +
            '<div class="math-block">m<sub>ct</sub>(CH₃COOH) = 0.160 × 60.0 = 9.60 g ⟹ m<sub>giấm 5%</sub> = ' + H.frac('9.60 g', '0.0500') + ' = <b>192.0 g</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Chỉ cần chưa tới một cốc nhỏ (<code>~192 mL</code>) giấm ăn <code>5%</code> đã chuyển hóa toàn bộ <code>7.52 g</code> cặn đá cứng đầu thành các muối axetat <code>Ca(CH₃COO)₂, Mg(CH₃COO)₂</code> tan tốt trong nước mà không hề ăn mòn vỏ thép không gỉ của ấm đun!</p>'
        },
        4: {
          howToThinkHtml: 'Hễ đề bài hỏi "độ tăng khối lượng <code>Δm</code> của phần rắn" khi kim loại bị oxi hóa hoặc hóa gỉ trong không khí ẩm, hãy nhớ hai con đường kiểm tra chéo bắt buộc: (1) lấy khối lượng gỉ sắt trừ khối lượng sắt đầu, và (2) cộng thẳng khối lượng <code>O₂ + H₂O</code> đã gắn thêm vào khung sắt!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn nguyên tố Sắt trong ăn mòn kín:</b> Bột sắt hoạt tính chuyển hóa hoàn toàn <code>100%</code> thành một pha quy đổi duy nhất <code>Fe₂O₃·H₂O (M = 178.0 g/mol)</code>; từ <code>0.0500 mol Fe (2.80 g)</code> bảo toàn sắt cho <code>0.0250 mol</code> gỉ sắt nặng <code>4.45 g</code>, suy ra <code>Δm = 4.45 − 2.80 = 1.65 g</code> (ứng với <code>+33.0 g/mol Fe</code>). <b>Kiểm tra biên:</b> Lớn hơn mức oxi hóa khan tạo <code>Fe₂O₃ (Δm = 1.20 g)</code> đúng <code>0.45 g H₂O</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Một gói hút oxy chứa <code>2.80 g</code> bột sắt hoạt tính (<code>0.0500 mol Fe</code>) như ở Bài 4 được đóng hàn kín vào một hộp bánh trung thu có chứa <code>700 mL</code> không khí ẩm ở <code>25 °C, 1 atm</code> (trong đó khí <code>O₂</code> chiếm <code>21.0%</code> thể tích; lấy thể tích mol khí ở điều kiện này là <code>24.5 L/mol</code>). Hãy chứng minh lượng bột sắt trong gói dư sức khử sạch <code>100%</code> oxy trong hộp bánh và tính khối lượng bột sắt nguyên chất vẫn còn dư để tiếp tục bảo vệ bánh!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p>' +
            '<ul>' +
              '<li><b>Số mol khí O₂ có mặt trong hộp bánh 700 mL:</b> Thể tích oxy cần hút sạch là <code>V(O₂) = 700 mL × 21.0% = 147.0 mL = 0.147 L</code>, ứng với số mol <code>n(O₂) = 0.147 L ÷ 24.5 L/mol = 0.00600 mol</code>.</li>' +
              '<li><b>Lượng sắt tiêu thụ và lượng sắt dự trữ còn dư:</b> Theo phương trình <code>4Fe + 3O₂ + 2H₂O ⟶ 2(Fe₂O₃·H₂O)</code>, lượng sắt cần để hút sạch <code>0.00600 mol O₂</code> chỉ là <code>n(Fe pư) = (4 ÷ 3) × 0.00600 = 0.00800 mol ≪ 0.0500 mol</code> (chỉ mới dùng hết <code>16%</code> dung lượng gói!).</li>' +
            '</ul>' +
            '<div class="math-block">n(Fe<sub>dư</sub>) = 0.0500 − 0.00800 = 0.0420 mol ⟹ m(Fe<sub>dư</sub>) = 0.0420 × 56.0 = <b>2.352 g</b></div>' +
            '<p><b>Kiểm chứng hóa học:</b> Nhà sản xuất cố ý thiết kế dung lượng sắt lớn gấp <code>0.0500 ÷ 0.00800 = 6.25 lần</code> lượng oxy ban đầu trong hộp (còn dư <code>2.352 g Fe</code> trên tổng <code>2.80 g</code>) nhằm tiêu diệt tiếp mọi phân tử <code>O₂</code> thẩm thấu chậm qua màng nilon suốt nhiều tháng bảo quản bánh!</p>'
        }
      }
    }
  });
})();
