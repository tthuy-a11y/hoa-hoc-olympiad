/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — 8 BỘ ĐỀ THI TUYỂN CHỌN ĐA CẤP ĐỘ (64 CÂU HỎI)
   & HỆ THỐNG SINH PHIẾU LUYỆN BIẾN SỐ ĐỘNG (PARAMETRIC DRILL GENERATORS)
   ========================================================================== */

(function () {
  const frac = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const rxn = (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⟶</span></span>`;
  const eqRxn = (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⇌</span></span>`;

  /* ========================================================================
     PHẦN 1: 8 BỘ ĐỀ THI HÓA HỌC ĐA ĐỊNH DẠNG (2 ĐỀ / CẤP ĐỘ × 4 CẤP ĐỘ)
     Mỗi bộ đề gồm 8 câu chuẩn cấu trúc (3 Tính toán ngắn + 3 Trắc nghiệm + 2 Đúng/Sai 4 ý)
     Tổng điểm chuẩn mỗi đề: 10.0 điểm
     ======================================================================== */
  window.EXAM_SETS_DATA = [
    /* ----------------------------------------------------------------------
       ĐỀ SỐ 1 (CẤP 1 — LỚP 6–7): KHTN NÂNG CAO & VANDA SCIENCE JUNIOR
       ---------------------------------------------------------------------- */
    {
      id: 'chem_exam_01',
      level: 1,
      sourceBadge: 'KHTN & Vanda Science Jr',
      title: 'Đề Thi Số 1 (Cấp 1): Khám Phá Hóa Học Thực Nghiệm KHTN & Vanda Junior',
      description: 'Đánh giá tư duy nền tảng Lớp 6–7 về hạt cơ bản trong nguyên tử, định luật bảo toàn khối lượng, pha trộn dung dịch và các phương pháp tách chất trong phòng thí nghiệm.',
      durationMinutes: 45,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'atom',
          topicId: 101,
          subExam: 1,
          sourceTag: 'KHTN Nâng Cao',
          unit: '',
          acceptedAnswers: ['27'],
          placeholder: 'Nhập số khối A...',
          promptHtml: 'Nguyên tử của nguyên tố kim loại nhẹ <code>X</code> (dùng chế tạo vỏ máy bay) có tổng số hạt cơ bản (proton, nơtron và electron) bằng <code>40</code>. Trong hạt nhân và lớp vỏ của <code>X</code>, tổng số hạt mang điện nhiều hơn số hạt không mang điện là <code>12</code> hạt. Tính số khối <code>A = p + n</code> của nguyên tử <code>X</code>.',
          explanationHtml: 'Vì nguyên tử trung hòa điện nên <code>e = p</code>. Ta có hệ hai phương trình: <code>2p + n = 40</code> và <code>2p − n = 12</code>. Cộng hai vế được <code>4p = 52 ⇒ p = 13</code> (Nhôm, <code>Al</code>) và <code>n = 40 − 26 = 14</code>. Suy ra số khối <code>A = p + n = 13 + 14 = <b>27</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'inorg',
          topicId: 102,
          subExam: 1,
          sourceTag: 'Vanda Junior',
          unit: 'g',
          acceptedAnswers: ['11', '11.0', '11,0'],
          tolerance: { value: 11.0, relTol: 0.005, absTol: 0.05 },
          placeholder: 'Nhập khối lượng khí CO₂...',
          promptHtml: 'Trong thí nghiệm kiểm chứng Định luật Bảo toàn Khối lượng, học sinh nung phân hủy hoàn toàn <code>25.0 g</code> canxi cacbonat (<code>CaCO₃</code>) tinh khiết ở nhiệt độ cao thu được <code>14.0 g</code> chất rắn canxi oxit (<code>CaO</code>) và một lượng khí cacbon đioxit (<code>CO₂</code>) duy nhất thoát ra. Tính khối lượng khí <code>CO₂</code> đã sinh ra (theo đơn vị <code>g</code>).',
          explanationHtml: 'Theo Định luật Bảo toàn Khối lượng cho phản ứng <code>CaCO₃ ⟶ CaO + CO₂↑</code>: <code>m(CaCO₃) = m(CaO) + m(CO₂) ⇒ m(CO₂) = 25.0 − 14.0 = <b>11.0 g</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'analyt',
          topicId: 103,
          subExam: 1,
          sourceTag: 'HSG KHTN 7',
          unit: '%',
          acceptedAnswers: ['20', '20.0', '20,0'],
          tolerance: { value: 20.0, relTol: 0.005, absTol: 0.05 },
          placeholder: 'Nhập nồng độ C% sau trộn...',
          promptHtml: 'Trộn lẫn <code>150 g</code> dung dịch muối ăn <code>NaCl 10.0%</code> với <code>250 g</code> dung dịch <code>NaCl 26.0%</code> và khuấy đều đến đồng nhất. Tính nồng độ phần trăm <code>C%</code> của dung dịch <code>NaCl</code> thu được sau khi pha trộn.',
          explanationHtml: 'Tổng khối lượng chất tan: <code>m<sub>ct</sub> = 150 × 10% + 250 × 26% = 15.0 + 65.0 = 80.0 g</code>. Tổng khối lượng dung dịch: <code>m<sub>dd</sub> = 150 + 250 = 400 g</code>. Nồng độ sau khi trộn: <code>C% = (80.0 ÷ 400) × 100% = <b>20.0%</b></code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'phys',
          topicId: 104,
          subExam: 1,
          sourceTag: 'Vanda Science',
          promptHtml: 'Khi hòa tan viên sủi hoặc túi chườm lạnh chứa muối amoni nitrat (<code>NH₄NO₃</code>) vào cốc nước ở <code>25 °C</code>, nhiệt kế cắm trong cốc chỉ nhiệt độ giảm nhanh xuống <code>14 °C</code> và thành ngoài cốc đọng sương mờ. Phát biểu nào sau đây mô tả <b>đúng</b> bản chất quá trình trên?',
          options: [
            { key: 'A', html: 'Quá trình tỏa nhiệt ra môi trường xung quanh nên nước trong cốc nóng lên rồi bay hơi.' },
            { key: 'B', html: 'Quá trình thu nhiệt từ chính phần nước trong cốc và không khí quanh thành cốc làm hơi nước ngoài không khí ngưng tụ.' },
            { key: 'C', html: 'Muối <code>NH₄NO₃</code> phản ứng hóa học với thủy tinh tạo ra nước bám bên ngoài thành cốc.' },
            { key: 'D', html: 'Tổng năng lượng của hệ dung dịch sau khi hòa tan thấp hơn tổng năng lượng trước khi hòa tan.' }
          ],
          correctOption: 'B',
          explanationHtml: 'Nhiệt độ của nước giảm từ <code>25 °C</code> xuống <code>14 °C</code> chứng tỏ quá trình hòa tan <code>NH₄NO₃</code> là quá trình <b>thu nhiệt</b> (lấy nhiệt lượng từ nước và thành cốc), làm thành ngoài cốc lạnh dưới điểm sương khiến hơi nước trong không khí ngưng tụ.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'org',
          topicId: 105,
          subExam: 1,
          sourceTag: 'IJSO Junior',
          promptHtml: 'Đốt cháy hoàn toàn một hiđrocacbon khí <code>X</code> (chỉ gồm hai nguyên tố <code>C</code> và <code>H</code>) trong khí oxy dư thu được tỉ lệ số mol sản phẩm cháy là <code>n(CO₂) : n(H₂O) = 1 : 2</code>. Công thức phân tử của khí <code>X</code> là:',
          options: [
            { key: 'A', html: '<code>CH₄</code> (khí metan)' },
            { key: 'B', html: '<code>C₂H₄</code> (khí etilen)' },
            { key: 'C', html: '<code>C₂H₆</code> (khí etan)' },
            { key: 'D', html: '<code>C₃H₈</code> (khí propan)' }
          ],
          correctOption: 'A',
          explanationHtml: 'Bảo toàn nguyên tố Cacbon và Hiđro: tỉ lệ số nguyên tử trong phân tử <code>X</code> là <code>n(C) : n(H) = n(CO₂) : 2·n(H₂O) = 1 : (2 × 2) = 1 : 4</code>. Vì cacbon có hóa trị tối đa bằng <code>4</code>, công thức phân tử duy nhất thỏa mãn là <b><code>CH₄</code></b>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'lab',
          topicId: 106,
          subExam: 2,
          sourceTag: 'ANCQ Junior',
          promptHtml: 'Trong thí nghiệm sắc ký giấy tách sắc tố lá cây, từ vạch xuất phát ban đầu, dung môi dâng lên được quãng đường <code>d<sub>dung môi</sub> = 6.0 cm</code>, trong khi vệt sắc tố diệp lục di chuyển được đoạn <code>d<sub>vệt</sub> = 4.2 cm</code>. Hệ số lưu <code>R<sub>f</sub></code> của sắc tố diệp lục trong hệ dung môi này bằng:',
          options: [
            { key: 'A', html: '<code>1.43</code>' },
            { key: 'B', html: '<code>1.80</code>' },
            { key: 'C', html: '<code>0.70</code>' },
            { key: 'D', html: '<code>0.30</code>' }
          ],
          correctOption: 'C',
          explanationHtml: 'Theo định nghĩa sắc ký phẳng, hệ số lưu luôn thỏa <code>0 ≤ R<sub>f</sub> ≤ 1</code> và được tính bởi: <code>R<sub>f</sub> = d<sub>vệt</sub> ÷ d<sub>dung môi</sub> = 4.2 cm ÷ 6.0 cm = <b>0.70</b></code>.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'atom',
          topicId: 101,
          subExam: 2,
          sourceTag: 'Chuẩn GDPT 2018',
          promptHtml: 'Trong tự nhiên, nguyên tố Clo có hai đồng vị bền là <code>³⁵Cl</code> (chiếm <code>75.0%</code> số nguyên tử, hạt nhân có <code>17</code> proton) và <code>³⁷Cl</code> (chiếm <code>25.0%</code> số nguyên tử). Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Hạt nhân đồng vị <code>³⁵Cl</code> có <code>18</code> nơtron, còn hạt nhân đồng vị <code>³⁷Cl</code> có <code>20</code> nơtron.', isTrue: true },
            { html: 'Nguyên tử trung hòa <code>³⁷Cl</code> có nhiều hơn nguyên tử trung hòa <code>³⁵Cl</code> đúng <code>2</code> electron ở lớp vỏ.', isTrue: false },
            { html: 'Nguyên tử khối trung bình của nguyên tố Clo trong tự nhiên bằng <code>35.5</code>.', isTrue: true },
            { html: 'Hai đồng vị <code>³⁵Cl</code> và <code>³⁷Cl</code> có tính chất hóa học hoàn toàn khác nhau do khối lượng hạt nhân khác nhau.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng:</b> <code>n₁ = 35 − 17 = 18</code>; <code>n₂ = 37 − 17 = 20</code>.<br/><b>b) Sai:</b> Hai đồng vị của cùng một nguyên tố có cùng số proton <code>Z = 17</code> nên đều có đúng <code>17</code> electron.<br/><b>c) Đúng:</b> <code>A̅ = (35 × 75 + 37 × 25) ÷ 100 = 35.5</code>.<br/><b>d) Sai:</b> Có cùng cấu hình lớp vỏ electron nên tính chất hóa học cơ bản giống hệt nhau.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'lab',
          topicId: 106,
          subExam: 1,
          sourceTag: 'Thực Nghiệm Tách Chất',
          promptHtml: 'Một học sinh cần tách riêng từng chất ra khỏi các hỗn hợp thông dụng trong phòng thí nghiệm. Xét tính Đúng/Sai của các phương án thực hành sau:',
          statements: [
            { html: 'Dùng <b>phễu chiết</b> để tách lớp tinh dầu sả không tan nổi phía trên lớp nước cất.', isTrue: true },
            { html: 'Dùng <b>giấy lọc</b> thông thường để tách riêng muối ăn <code>NaCl</code> đã hòa tan hoàn toàn ra khỏi nước biển trong suốt.', isTrue: false },
            { html: 'Dùng phương pháp <b>chưng cất phân đoạn</b> dựa vào chênh lệch nhiệt độ sôi để tách cồn etylic (sôi ở <code>78.3 °C</code>) ra khỏi hỗn hợp cồn – nước.', isTrue: true },
            { html: 'Khi vẽ vạch xuất phát trên giấy sắc ký, phải dùng <b>bút chì than</b> thay vì bút mực nước để tránh mực bút bị dung môi cuốn trôi gây nhiễu.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng:</b> Hai chất lỏng không trộn lẫn tách lớp theo khối lượng riêng dùng phương pháp chiết.<br/><b>b) Sai:</b> Các ion <code>Na⁺, Cl⁻</code> kích thước dưới nanomet đi lọt hoàn toàn qua lỗ giấy lọc; muốn thu muối phải dùng phương pháp <b>cô cạn / kết tinh</b>.<br/><b>c) Đúng:</b> Chưng cất tách các chất lỏng tan lẫn có nhiệt độ sôi khác nhau.<br/><b>d) Đúng:</b> Than chì không tan trong dung môi sắc ký nên giữ vạch mốc cố định.'
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 2 (CẤP 1 — LỚP 6–7): ANCQ JUNIOR (HOÀNG GIA ÚC) & IJSO JR
       ---------------------------------------------------------------------- */
    {
      id: 'chem_exam_02',
      level: 1,
      sourceBadge: 'ANCQ Jr & IJSO Jr',
      title: 'Đề Thi Số 2 (Cấp 1): Tuyển Tập Hóa Học Hoàng Gia Úc ANCQ Junior & IJSO Jr',
      description: 'Rèn kỹ năng đọc dữ liệu đồng vị, tỉ khối chất khí, đồ thị độ tan kết tinh muối theo nhiệt độ và thực nghiệm tốc độ phản ứng theo phong cách Hoàng gia Úc (RACI).',
      durationMinutes: 45,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'atom',
          topicId: 101,
          subExam: 3,
          sourceTag: 'ANCQ Junior',
          unit: '',
          acceptedAnswers: ['10.81', '10,81'],
          tolerance: { value: 10.81, relTol: 0.003, absTol: 0.02 },
          placeholder: 'Nhập nguyên tử khối trung bình (VD: 10.81)...',
          promptHtml: 'Nguyên tố Bo (<code>B</code>, dùng trong thủy tinh chịu nhiệt Pyrex phòng thí nghiệm) trong tự nhiên gồm hai đồng vị bền là <code>¹⁰B</code> (chiếm <code>19.0%</code> tổng số nguyên tử) và <code>¹¹B</code> (chiếm <code>81.0%</code> tổng số nguyên tử). Coi số khối xấp xỉ nguyên tử khối của từng đồng vị, hãy tính nguyên tử khối trung bình của Bo (lấy 2 chữ số thập phân).',
          explanationHtml: 'Áp dụng công thức trung bình gia quyền theo phần trăm số nguyên tử: <code>A̅(B) = (10 × 19.0 + 11 × 81.0) ÷ 100 = (190 + 891) ÷ 100 = <b>10.81</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'inorg',
          topicId: 102,
          subExam: 3,
          sourceTag: 'IJSO Junior',
          unit: '',
          acceptedAnswers: ['19.6', '19,6'],
          tolerance: { value: 19.6, relTol: 0.005, absTol: 0.05 },
          placeholder: 'Nhập tỉ khối d(X/H₂)...',
          promptHtml: 'Một bình chứa hỗn hợp khí <code>X</code> gồm <code>0.20 mol</code> khí oxy (<code>O₂</code>, <code>M = 32.0 g/mol</code>) và <code>0.30 mol</code> khí cacbon đioxit (<code>CO₂</code>, <code>M = 44.0 g/mol</code>). Tính tỉ khối của hỗn hợp khí <code>X</code> so với khí hiđro (<code>H₂</code>, <code>M = 2.00 g/mol</code>).',
          explanationHtml: 'Khối lượng mol trung bình của hỗn hợp <code>X</code> là: <code>M̅<sub>X</sub> = (0.20 × 32.0 + 0.30 × 44.0) ÷ (0.20 + 0.30) = 19.60 ÷ 0.50 = 39.2 g/mol</code>. Tỉ khối đối với hiđro: <code>d<sub>X/H₂</sub> = 39.2 ÷ 2.00 = <b>19.6</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'org',
          topicId: 105,
          subExam: 2,
          sourceTag: 'HSG KHTN 7',
          unit: 'g',
          acceptedAnswers: ['5.4', '5.40', '5,4', '5,40'],
          tolerance: { value: 5.40, relTol: 0.005, absTol: 0.04 },
          placeholder: 'Nhập khối lượng nước H₂O...',
          promptHtml: 'Đốt cháy hoàn toàn <code>3.00 g</code> một hiđrocacbon khí <code>Y</code> (chỉ chứa hai nguyên tố <code>C</code> và <code>H</code>) trong oxy dư, dẫn toàn bộ sản phẩm cháy qua bình hấp thụ thấy thu được đúng <code>8.80 g</code> khí <code>CO₂</code> và <code>m gam</code> nước <code>H₂O</code>. Cho <code>C = 12.0, H = 1.0, O = 16.0</code>. Tính khối lượng nước <code>m</code> thu được (theo đơn vị <code>g</code>).',
          explanationHtml: 'Số mol <code>CO₂ = 8.80 ÷ 44.0 = 0.200 mol</code> ⇒ Khối lượng Cacbon trong <code>Y</code> là <code>m<sub>C</sub> = 0.200 × 12.0 = 2.40 g</code>. Bảo toàn khối lượng cho <code>Y</code>: <code>m<sub>H</sub> = 3.00 − 2.40 = 0.60 g ⇒ n(H) = 0.60 mol ⇒ n(H₂O) = 0.300 mol</code>. Vậy <code>m(H₂O) = 0.300 × 18.0 = <b>5.40 g</b></code> (chất <code>Y</code> là <code>C₂H₆</code>).'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'analyt',
          topicId: 103,
          subExam: 3,
          sourceTag: 'ANCQ (RACI)',
          promptHtml: 'Biết độ tan của muối kali nitrat (<code>KNO₃</code>) trong nước ở <code>60 °C</code> là <code>S₆₀ = 110 g / 100 g H₂O</code> và ở <code>20 °C</code> là <code>S₂₀ = 31.6 g / 100 g H₂O</code>. Làm lạnh <code>420 g</code> dung dịch <code>KNO₃</code> <b>bão hòa</b> từ <code>60 °C</code> xuống <code>20 °C</code> (không làm bay hơi nước) thì khối lượng tinh thể <code>KNO₃</code> khan tách ra khỏi dung dịch là:',
          options: [
            { key: 'A', html: '<code>78.4 g</code>' },
            { key: 'B', html: '<code>156.8 g</code>' },
            { key: 'C', html: '<code>220.0 g</code>' },
            { key: 'D', html: '<code>63.2 g</code>' }
          ],
          correctOption: 'B',
          explanationHtml: 'Ở <code>60 °C</code>, cứ <code>100 + 110 = 210 g</code> dung dịch bão hòa chứa <code>100 g H₂O</code> và <code>110 g KNO₃</code>. Vậy trong <code>420 g</code> dung dịch bão hòa (gấp đôi!) có <code>200 g H₂O</code> và <code>220 g KNO₃</code>. Khi hạ xuống <code>20 °C</code>, <code>200 g H₂O</code> chỉ giữ lại tối đa <code>2 × 31.6 = 63.2 g KNO₃</code> ⇒ Lượng muối kết tinh tách ra là <code>220.0 − 63.2 = <b>156.8 g</b></code>!'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'phys',
          topicId: 104,
          subExam: 3,
          sourceTag: 'ANCQ Junior',
          promptHtml: 'Cho cùng <code>2.0 g</code> đá vôi <code>CaCO₃</code> tác dụng với lượng dư dung dịch axit <code>HCl</code> trong 4 cốc thí nghiệm dưới đây. Cốc nào có <b>tốc độ sủi bọt khí <code>CO₂</code> ban đầu nhanh nhất</b>?',
          options: [
            { key: 'A', html: 'Đá vôi dạng viên lớn + dung dịch <code>HCl 0.5 M</code> ở <code>20 °C</code>' },
            { key: 'B', html: 'Đá vôi nghiền mịn thành bột + dung dịch <code>HCl 0.5 M</code> ở <code>20 °C</code>' },
            { key: 'C', html: 'Đá vôi dạng viên lớn + dung dịch <code>HCl 2.0 M</code> ở <code>45 °C</code>' },
            { key: 'D', html: 'Đá vôi nghiền mịn thành bột + dung dịch <code>HCl 2.0 M</code> ở <code>45 °C</code>' }
          ],
          correctOption: 'D',
          explanationHtml: 'Cốc <b>D</b> hội tụ cả 3 yếu tố làm tăng tối đa tần suất và năng lượng va chạm hiệu quả: diện tích bề mặt tiếp xúc lớn nhất (bột mịn), nồng độ axit cao nhất (<code>2.0 M</code>) và nhiệt độ cao nhất (<code>45 °C</code>).'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'lab',
          topicId: 106,
          subExam: 4,
          sourceTag: 'IJSO Junior',
          promptHtml: 'Khi chưng cất nước tự nhiên bằng bộ sinh hàn Liebig để thu nước cất tinh khiết trong phòng thí nghiệm, dòng nước lạnh làm mát phải được bơm vào vỏ áo ống sinh hàn theo chiều nào để hiệu suất ngưng tụ hơi nước đạt cao nhất?',
          options: [
            { key: 'A', html: 'Đi vào từ đầu thấp phía dưới và chảy ra ở đầu cao phía trên (ngược chiều dòng hơi nóng).' },
            { key: 'B', html: 'Đi vào từ đầu cao phía trên và chảy ra ở đầu thấp phía dưới (cùng chiều dòng hơi nóng).' },
            { key: 'C', html: 'Đóng kín cả hai đầu ống sinh hàn không cho nước lưu thông.' },
            { key: 'D', html: 'Chiều nào cũng cho hiệu suất trao đổi nhiệt và mức điền đầy ống giống hệt nhau.' }
          ],
          correctOption: 'A',
          explanationHtml: 'Bơm nước làm mát <b>từ dưới lên trên</b> (trao đổi nhiệt ngược dòng — <i>counter-current</i>) vừa đảm bảo nước lạnh luôn điền đầy kín toàn bộ thể tích áo ống sinh hàn không tạo túi khí rỗng, vừa duy trì chênh lệch nhiệt độ lớn dọc suốt chiều dài ống.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'inorg',
          topicId: 102,
          subExam: 2,
          sourceTag: 'Thực Nghiệm Bảo Toàn',
          promptHtml: 'Đặt một cốc mở nắp chứa dung dịch <code>HCl</code> và một viên đá phấn <code>CaCO₃</code> nằm bên cạnh cốc lên đĩa cân điện tử hiện số <code>150.00 g</code>. Sau đó thả viên phấn vào trong cốc axit (không làm bắn giọt lỏng ra ngoài). Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Trong quá trình sủi bọt khí trên cốc mở nắp, số chỉ trên màn hình cân điện tử giảm dần xuống thấp hơn <code>150.00 g</code>.', isTrue: true },
            { html: 'Số chỉ của cân giảm đi chứng tỏ phản ứng giữa <code>CaCO₃</code> và <code>HCl</code> đã vi phạm Định luật Bảo toàn Khối lượng.', isTrue: false },
            { html: 'Độ giảm số chỉ của cân khi phản ứng kết thúc (bỏ qua hơi nước bay theo) đúng bằng khối lượng khí <code>CO₂</code> đã thoát ra không khí.', isTrue: true },
            { html: 'Nếu thực hiện cùng thí nghiệm đó trong một bình thủy tinh dày cứng đậy nắp kín tuyệt đối, số chỉ cân giữ nguyên <code>150.00 g</code>.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng &amp; c) Đúng:</b> Cốc mở nắp cho phép khí <code>CO₂</code> bay ra khỏi hệ cân.<br/><b>b) Sai:</b> Định luật Bảo toàn Khối lượng luôn nghiệm đúng khi tính đủ cả phần khí <code>CO₂</code> bay đi.<br/><b>d) Đúng:</b> Bình cứng kín thể tích không đổi (không phồng như bóng bay chịu lực đẩy Ác-si-mét không khí) giữ trọn mọi sản phẩm nên cân chỉ đúng <code>150.00 g</code>.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'phys',
          topicId: 104,
          subExam: 2,
          sourceTag: 'Năng Lượng & Xúc Tác',
          promptHtml: 'Nhỏ vài giọt dung dịch chứa bột đen mangan đioxit (<code>MnO₂</code>) vào ống nghiệm đựng dung dịch oxi già (<code>H₂O₂ 3%</code>) thấy bọt khí oxy <code>O₂</code> sủi lên mãnh liệt và thành ống nghiệm ấm lên. Xét tính Đúng/Sai của các phát biểu sau:',
          statements: [
            { html: 'Phản ứng phân hủy <code>2H₂O₂ ⟶ 2H₂O + O₂↑</code> là một phản ứng tỏa nhiệt.', isTrue: true },
            { html: 'Chất rắn <code>MnO₂</code> đóng vai trò chất xúc tác nên khối lượng của nó bị tiêu hao hết để biến thành khí <code>O₂</code>.', isTrue: false },
            { html: 'Nếu lọc lấy toàn bộ bột đen <code>MnO₂</code> sau khi <code>H₂O₂</code> phân hủy hết, rửa sạch và sấy khô thì thu lại đúng khối lượng <code>MnO₂</code> ban đầu.', isTrue: true },
            { html: 'Việc thêm <code>MnO₂</code> làm tăng gấp nhiều lần tổng thể tích khí <code>O₂</code> tối đa thu được từ cùng một lượng <code>H₂O₂</code> khi phản ứng kết thúc.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng:</b> Ống nghiệm ấm lên chứng tỏ phản ứng tỏa nhiệt.<br/><b>b) Sai &amp; c) Đúng:</b> Chất xúc tác tăng tốc độ phản ứng nhưng được bảo toàn nguyên vẹn khối lượng và bản chất hóa học sau phản ứng.<br/><b>d) Sai:</b> Xúc tác chỉ rút ngắn <b>thời gian</b> đạt tới kết thúc, còn tổng lượng <code>O₂</code> tối đa chỉ phụ thuộc vào số mol <code>H₂O₂</code> ban đầu!'
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 3 (CẤP 2 — LỚP 8–9): TUYỂN SINH VÀO LỚP 10 CHUYÊN HÓA
       ---------------------------------------------------------------------- */
    {
      id: 'chem_exam_03',
      level: 2,
      sourceBadge: 'Vào 10 Chuyên Hóa',
      title: 'Đề Thi Số 3 (Cấp 2): Tuyển Sinh Vào Lớp 10 Chuyên Hóa (KHTN – ĐHSP – PTNK – Ams)',
      description: 'Tích hợp trọn vẹn 5 trụ cột vàng của đề thi vào 10 Chuyên Hóa Việt Nam: Cấu hình electron bất thường, Nhiệt nhôm bảo toàn, Đồ thị sục CO₂ vào kiềm hỗn hợp, Este xà phòng hóa và Ma trận nhận biết.',
      durationMinutes: 60,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'inorg',
          topicId: 202,
          subExam: 1,
          sourceTag: 'Chuyên KHTN',
          unit: 'mol',
          acceptedAnswers: ['0.15', '0,15'],
          tolerance: { value: 0.15, relTol: 0.005, absTol: 0.003 },
          placeholder: 'Nhập số mol H₂ thoát ra (VD: 0.15)...',
          promptHtml: 'Trộn đều <code>8.10 g</code> bột nhôm <code>Al</code> (<code>Al = 27.0</code>) với <code>17.40 g</code> bột sắt từ oxit <code>Fe₃O₄</code> (<code>Fe = 56.0, O = 16.0</code>) rồi nung nóng trong bình kín không có không khí cho tới khi phản ứng nhiệt nhôm xảy ra hoàn toàn (hiệu suất <code>100%</code>). Để nguội và cho toàn bộ hỗn hợp rắn thu được vào lượng dư dung dịch <code>NaOH</code> loãng. Tính số mol khí <code>H₂</code> thoát ra (theo đơn vị <code>mol</code>).',
          explanationHtml: 'Ta có <code>n(Al) = 8.10 ÷ 27.0 = 0.300 mol</code> và <code>n(Fe₃O₄) = 17.40 ÷ 232.0 = 0.075 mol</code> (chứa <code>n(O) = 4 × 0.075 = 0.300 mol</code>). Để cướp hết <code>0.300 mol O</code> tạo <code>0.100 mol Al₂O₃</code>, lượng <code>Al</code> đã phản ứng là <code>0.200 mol</code>. Vậy hỗn hợp sau nung còn <code>n(Al dư) = 0.300 − 0.200 = 0.100 mol</code>. Khi gặp <code>NaOH</code> dư, chỉ <code>Al</code> dư sinh khí (<code>Fe</code> không tác dụng, <code>Al₂O₃</code> tan không sinh khí): <code>n(H₂) = 1.5 × 0.100 = <b>0.15 mol</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'analyt',
          topicId: 203,
          subExam: 1,
          sourceTag: 'Chuyên ĐHSP',
          unit: 'g',
          acceptedAnswers: ['29.55', '29,55'],
          tolerance: { value: 29.55, relTol: 0.004, absTol: 0.08 },
          placeholder: 'Nhập khối lượng kết tủa BaCO₃...',
          promptHtml: 'Sục từ từ đến hết <code>0.350 mol</code> khí <code>CO₂</code> vào cốc dung dịch chứa đồng thời <code>0.100 mol NaOH</code> và <code>0.200 mol Ba(OH)₂</code>. Sau khi các phản ứng kết thúc hoàn toàn, lọc lấy kết tủa rửa sạch và sấy khô. Cho <code>Ba = 137.0, C = 12.0, O = 16.0</code>. Tính khối lượng kết tủa <code>BaCO₃</code> thu được (theo đơn vị <code>g</code>).',
          explanationHtml: 'Tổng số mol <code>OH⁻ = 0.100 + 2 × 0.200 = 0.500 mol</code>. Xét tỉ số <code>T = n(OH⁻) ÷ n(CO₂) = 0.500 ÷ 0.350 ≈ 1.43 ∈ (1, 2)</code> ⇒ Tạo cả <code>CO₃²⁻</code> và <code>HCO₃⁻</code> với công thức vàng: <code>n(CO₃²⁻) = n(OH⁻) − n(CO₂) = 0.500 − 0.350 = 0.150 mol</code>. So sánh với <code>n(Ba²⁺) = 0.200 mol</code> thấy <code>CO₃²⁻</code> ít hơn ⇒ <code>n(BaCO₃↓) = 0.150 mol ⇒ m = 0.150 × 197.0 = <b>29.55 g</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'org',
          topicId: 205,
          subExam: 1,
          sourceTag: 'Chuyên Hà Nội – Ams',
          unit: 'g',
          acceptedAnswers: ['18.4', '18.40', '18,4', '18,40'],
          tolerance: { value: 18.40, relTol: 0.004, absTol: 0.05 },
          placeholder: 'Nhập khối lượng rắn khan m...',
          promptHtml: 'Đun nóng hoàn toàn <code>17.60 g</code> este etyl axetat (<code>CH₃COOC₂H₅</code>, <code>M = 88.0 g/mol</code>) với dung dịch chứa <code>0.250 mol NaOH</code> cho đến khi phản ứng xà phòng hóa kết thúc. Cô cạn dung dịch sau phản ứng (ancol và nước bay hơi hết) thu được <code>m gam</code> chất rắn khan. Cho <code>Na = 23.0, C = 12.0, H = 1.0, O = 16.0</code>. Tính giá trị của <code>m</code> (theo đơn vị <code>g</code>).',
          explanationHtml: 'Ta có <code>n(este) = 17.60 ÷ 88.0 = 0.200 mol &lt; 0.250 mol NaOH</code>. Chất rắn khan sau cô cạn gồm <code>0.200 mol CH₃COONa</code> (<code>M = 82.0</code>) và <code>0.050 mol NaOH dư</code> (<code>M = 40.0</code>): <code>m = 0.200 × 82.0 + 0.050 × 40.0 = 16.40 + 2.00 = <b>18.4 g</b></code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'atom',
          topicId: 201,
          subExam: 2,
          sourceTag: 'Chuyên PTNK',
          promptHtml: 'Nguyên tố Crom (<code>Cr</code>) có số hiệu nguyên tử <code>Z = 24</code>. Do hiệu ứng bền bán bão hòa phân lớp <code>3d</code>, cấu hình electron ở trạng thái cơ bản đúng của nguyên tử <code>Cr</code> và vị trí của nó trong Bảng tuần hoàn là:',
          options: [
            { key: 'A', html: '<code>[Ar] 3d⁴ 4s²</code> — Chu kỳ 4, nhóm VIB' },
            { key: 'B', html: '<code>[Ar] 3d⁵ 4s¹</code> — Chu kỳ 4, nhóm VIB' },
            { key: 'C', html: '<code>[Ar] 3d⁵ 4s¹</code> — Chu kỳ 4, nhóm IB' },
            { key: 'D', html: '<code>[Ar] 4s¹ 3d⁵</code> — Chu kỳ 4, nhóm VIA' }
          ],
          correctOption: 'B',
          explanationHtml: 'Tại <code>Z = 24</code>, một electron từ <code>4s²</code> chuyển sang <code>3d⁴</code> tạo cấu hình bán bão hòa kép cực bền <b><code>[Ar] 3d⁵ 4s¹</code></b>. Có 4 lớp electron (Chu kỳ 4), electron cuối điền vào phân lớp <code>d</code> và tổng electron hóa trị <code>5 + 1 = 6</code> nên thuộc <b>nhóm VIB</b>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'analyt',
          topicId: 204,
          subExam: 1,
          sourceTag: 'HSG Hóa 9 Cấp Tỉnh',
          promptHtml: 'Nhỏ từ từ dung dịch <code>NaOH 1.00 M</code> vào cốc chứa <code>0.12 mol AlCl₃</code>. Thể tích dung dịch <code>NaOH</code> lớn nhất cần dùng để sau phản ứng thu được đúng <code>7.02 g</code> kết tủa keo trắng <code>Al(OH)₃</code> (<code>M = 78.0 g/mol</code>) là:',
          options: [
            { key: 'A', html: '<code>270 mL</code>' },
            { key: 'B', html: '<code>360 mL</code>' },
            { key: 'C', html: '<code>390 mL</code>' },
            { key: 'D', html: '<code>450 mL</code>' }
          ],
          correctOption: 'C',
          explanationHtml: 'Số mol kết tủa <code>n↓ = 7.02 ÷ 78.0 = 0.090 mol &lt; 0.120 mol Al³⁺</code>. Có hai vị trí trên đồ thị hình tam giác: giá trị nhỏ (chưa cực đại) <code>n(OH⁻)<sub>min</sub> = 3 × 0.090 = 0.270 mol</code> (<code>270 mL</code>); và giá trị <b>lớn nhất</b> (sau khi đạt đỉnh rồi tan bớt một phần): <code>n(OH⁻)<sub>max</sub> = 4·n(Al³⁺) − n↓ = 4 × 0.120 − 0.090 = 0.390 mol</code> ⇒ <code>V<sub>max</sub> = <b>390 mL</b></code>!'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'lab',
          topicId: 206,
          subExam: 1,
          sourceTag: 'Chuyên Lam Sơn',
          promptHtml: 'Có 4 lọ mất nhãn đựng 4 dung dịch không màu riêng biệt: <code>Na₂CO₃</code>, <code>HCl</code>, <code>BaCl₂</code> và <code>NaCl</code>. Nếu <b>không dùng thêm bất kỳ thuốc thử nào bên ngoài</b> (chỉ lấy mẫu thử từng đôi một nhỏ vào nhau và lập bảng ma trận hiện tượng), ta có thể nhận biết chính xác được tối đa bao nhiêu dung dịch?',
          options: [
            { key: 'A', html: 'Không nhận biết được dung dịch nào' },
            { key: 'B', html: 'Chỉ nhận biết được 2 dung dịch (<code>HCl</code> và <code>BaCl₂</code>)' },
            { key: 'C', html: 'Nhận biết được hoàn toàn cả 4 dung dịch' },
            { key: 'D', html: 'Chỉ nhận biết được <code>Na₂CO₃</code> và <code>NaCl</code>' }
          ],
          correctOption: 'C',
          explanationHtml: 'Lập ma trận 4×4: (1) <code>Na₂CO₃</code> tạo <b>1 khí ↑</b> (với <code>HCl</code>) + <b>1 kết tủa ↓</b> (với <code>BaCl₂</code>); (2) <code>HCl</code> chỉ tạo <b>1 khí ↑</b>; (3) <code>BaCl₂</code> chỉ tạo <b>1 kết tủa ↓</b>; (4) <code>NaCl</code> không có hiện tượng với cả 3 chất còn lại. Bốn tổ hợp hiện tượng đôi một phân biệt nên nhận biết được <b>cả 4 dung dịch</b>!'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'analyt',
          topicId: 203,
          subExam: 3,
          sourceTag: 'Đồ Thị Nhỏ Từ Từ',
          promptHtml: 'Thực hiện hai thí nghiệm ngược thứ tự nhau với cùng hai dung dịch: Cốc A chứa <code>0.15 mol Na₂CO₃</code> và <code>0.10 mol NaHCO₃</code>; Cốc B chứa <code>0.30 mol HCl</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: '<b>Thí nghiệm 1 (Nhỏ rất chậm từng giọt B vào A và khuấy đều):</b> Ngay từ giọt <code>HCl</code> đầu tiên chạm mặt dung dịch A đã thấy bọt khí <code>CO₂</code> thoát ra.', isTrue: false },
            { html: 'Ở Thí nghiệm 1 (nhỏ từ từ B vào A), tổng số mol khí <code>CO₂</code> thoát ra khi nhỏ hết <code>0.30 mol HCl</code> là <code>0.15 mol</code>.', isTrue: true },
            { html: '<b>Thí nghiệm 2 (Nhỏ rất chậm từng giọt A vào B và khuấy đều):</b> Khí <code>CO₂</code> thoát ra ngay từ những giọt đầu tiên theo đúng tỉ lệ mol <code>CO₃²⁻ : HCO₃⁻ = 3 : 2</code> có trong A.', isTrue: true },
            { html: 'Ở Thí nghiệm 2 (nhỏ từ từ A vào B), tổng số mol khí <code>CO₂</code> thoát ra lớn hơn ở Thí nghiệm 1 và bằng <code>0.1875 mol</code>.', isTrue: true }
          ],
          explanationHtml: '<b>a) Sai &amp; b) Đúng (B vào A):</b> Giai đoạn đầu <code>H⁺ + CO₃²⁻ → HCO₃⁻</code> (chưa có khí!) tiêu tốn <code>0.15 mol H⁺</code>, tạo tổng <code>0.25 mol HCO₃⁻</code>; phần <code>0.15 mol H⁺</code> còn lại mới sinh <code>0.15 mol CO₂↑</code>.<br/><b>c) Đúng &amp; d) Đúng (A vào B có H⁺ dư):</b> Gọi <code>k</code> là phần dung dịch A phản ứng hết với <code>0.30 mol H⁺</code>: <code>2(0.15k) + 1(0.10k) = 0.40k = 0.30 ⇒ k = 0.75</code> ⇒ Số mol <code>CO₂ = (0.15 + 0.10) × 0.75 = 0.1875 mol &gt; 0.15 mol</code>!'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'org',
          topicId: 205,
          subExam: 3,
          sourceTag: 'Chất Béo & Xà Phòng Hóa',
          promptHtml: 'Thủy phân hoàn toàn <code>0.10 mol</code> một chất béo trung tính (triglyxerit <code>X</code>, không chứa nhóm axit béo tự do) trong dung dịch <code>NaOH</code> vừa đủ thu được glixerol <code>C₃H₅(OH)₃</code> (<code>M = 92.0</code>) và <code>91.2 g</code> hỗn hợp muối natri của các axit béo (xà phòng). Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Số mol <code>NaOH</code> đã phản ứng vừa đủ với <code>0.10 mol</code> triglyxerit <code>X</code> là <code>0.30 mol</code>.', isTrue: true },
            { html: 'Khối lượng glixerol thu được sau phản ứng là <code>9.20 g</code>.', isTrue: true },
            { html: 'Theo Định luật Bảo toàn Khối lượng, khối lượng của <code>0.10 mol</code> chất béo <code>X</code> ban đầu bằng <code>88.4 g</code>.', isTrue: true },
            { html: 'Nếu đem hiđro hóa hoàn toàn chất béo lỏng bằng khí <code>H₂</code> (xúc tác <code>Ni, t°</code>) thì thu được chất béo rắn có nhiệt độ nóng chảy thấp hơn ban đầu.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng &amp; b) Đúng:</b> Triglyxerit là trieste của glixerol nên phản ứng tỉ lệ <code>1 X + 3 NaOH → Muối + 1 C₃H₅(OH)₃</code> ⇒ <code>n(NaOH) = 0.30 mol (12.0 g)</code> và <code>n(glixerol) = 0.10 mol (9.20 g)</code>.<br/><b>c) Đúng:</b> Bảo toàn khối lượng: <code>m(X) = m(muối) + m(glixerol) − m(NaOH) = 91.2 + 9.20 − 12.0 = 88.4 g</code> (chính là triolein <code>M = 884</code>!).<br/><b>d) Sai:</b> Hiđro hóa chuyển chất béo không no (lỏng) thành chất béo no (rắn, như tristearin) có nhiệt độ nóng chảy <b>cao hơn</b>!'
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 4 (CẤP 2 — LỚP 8–9): IJSO QUỐC TẾ & SJChO SINGAPORE
       ---------------------------------------------------------------------- */
    {
      id: 'chem_exam_04',
      level: 2,
      sourceBadge: 'IJSO & SJChO Singapore',
      title: 'Đề Thi Số 4 (Cấp 2): Olympiad Khoa Học Trẻ Quốc Tế IJSO & SJChO Singapore',
      description: 'Tập trung vào bài toán kết tủa lưỡng tính kèm bảo toàn điện tích, khử oxit kim loại bằng khí CO/H₂, giải mã công thức tinh thể muối ngậm nước và xu hướng tuần hoàn.',
      durationMinutes: 60,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'analyt',
          topicId: 204,
          subExam: 2,
          sourceTag: 'IJSO Quốc Tế',
          unit: 'g',
          acceptedAnswers: ['4.68', '4,68'],
          tolerance: { value: 4.68, relTol: 0.005, absTol: 0.04 },
          placeholder: 'Nhập khối lượng kết tủa Al(OH)₃...',
          promptHtml: 'Nhỏ từ từ đến hết <code>380 mL</code> dung dịch <code>KOH 1.00 M</code> vào cốc chứa hỗn hợp gồm <code>0.040 mol HCl</code> và <code>0.100 mol AlCl₃</code>, khuấy đều cho các phản ứng xảy ra hoàn toàn. Cho <code>Al = 27.0, O = 16.0, H = 1.0</code>. Tính khối lượng kết tủa <code>Al(OH)₃</code> thu được sau phản ứng (theo đơn vị <code>g</code>).',
          explanationHtml: 'Tổng <code>n(OH⁻) = 0.380 mol</code>. Đầu tiên trung hòa axit mạnh <code>H⁺ + OH⁻ → H₂O</code> mất <code>0.040 mol OH⁻</code>, còn lại <code>0.340 mol OH⁻</code> tác dụng với <code>0.100 mol Al³⁺</code>. Vì <code>3 × 0.100 &lt; 0.340 &lt; 4 × 0.100</code>, kết tủa đã qua cực đại và tan bớt một phần: <code>n(Al(OH)₃↓) = 4·n(Al³⁺) − n(OH⁻ còn) = 0.400 − 0.340 = 0.060 mol ⇒ m = 0.060 × 78.0 = <b>4.68 g</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'inorg',
          topicId: 202,
          subExam: 2,
          sourceTag: 'SJChO Singapore',
          unit: 'g',
          acceptedAnswers: ['17.6', '17.60', '17,6', '17,60'],
          tolerance: { value: 17.60, relTol: 0.004, absTol: 0.05 },
          placeholder: 'Nhập khối lượng kim loại thu được...',
          promptHtml: 'Thổi luồng khí <code>CO</code> dư đi qua ống sứ nung nóng đựng <code>24.0 g</code> hỗn hợp rắn gồm <code>CuO</code>, <code>Fe₂O₃</code> và <code>Fe₃O₄</code> cho tới khi các oxit bị khử hoàn toàn thành kim loại. Dẫn toàn bộ hỗn hợp khí thoát ra khỏi ống sứ vào bình đựng dung dịch nước vôi trong <code>Ca(OH)₂</code> lấy dư, thấy tạo thành đúng <code>40.0 g</code> kết tủa trắng <code>CaCO₃</code> (<code>M = 100.0 g/mol</code>). Cho <code>O = 16.0</code>. Tính tổng khối lượng hỗn hợp kim loại thu được trong ống sứ (theo đơn vị <code>g</code>).',
          explanationHtml: 'Bản chất khử oxit bằng <code>CO</code> là: <code>CO + O<sub>(oxit)</sub> ⟶ CO₂</code>, sau đó <code>CO₂ + Ca(OH)₂ dư ⟶ CaCO₃↓ + H₂O</code>. Do đó <code>n(O bị lấy khỏi oxit) = n(CO₂) = n(CaCO₃) = 40.0 ÷ 100.0 = 0.400 mol</code>. Khối lượng kim loại thu được: <code>m<sub>KL</sub> = m<sub>oxit</sub> − m<sub>O</sub> = 24.0 − 0.400 × 16.0 = <b>17.6 g</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'lab',
          topicId: 206,
          subExam: 3,
          sourceTag: 'IJSO Experimental',
          unit: '',
          acceptedAnswers: ['5'],
          placeholder: 'Nhập chỉ số phân tử nước x...',
          promptHtml: 'Nung nóng từ từ <code>25.00 g</code> tinh thể đồng(II) sunfat ngậm nước màu xanh lam có công thức <code>CuSO₄·xH₂O</code> ở <code>250 °C</code> đến khi mất nước hoàn toàn (khối lượng không đổi), thu được đúng <code>16.00 g</code> bột muối khan màu trắng <code>CuSO₄</code>. Cho <code>Cu = 64.0, S = 32.0, O = 16.0, H = 1.0</code>. Xác định giá trị nguyên dương của <code>x</code>.',
          explanationHtml: 'Khối lượng mol của <code>CuSO₄ = 64 + 32 + 64 = 160.0 g/mol ⇒ n(CuSO₄) = 16.00 ÷ 160.0 = 0.100 mol</code>. Khối lượng nước kết tinh tách ra: <code>m(H₂O) = 25.00 − 16.00 = 9.00 g ⇒ n(H₂O) = 9.00 ÷ 18.0 = 0.500 mol</code>. Suy ra <code>x = n(H₂O) ÷ n(CuSO₄) = 0.500 ÷ 0.100 = <b>5</b></code> (phèn xanh <code>CuSO₄·5H₂O</code>).'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'atom',
          topicId: 201,
          subExam: 3,
          sourceTag: 'IJSO Theory',
          promptHtml: 'Bốn ion và nguyên tử sau đây đều có cùng tổng số <code>10</code> electron (dãy đẳng electron <code>1s² 2s² 2p⁶</code>): <code>O²⁻ (Z = 8)</code>, <code>F⁻ (Z = 9)</code>, <code>Na⁺ (Z = 11)</code> và <code>Mg²⁺ (Z = 12)</code>. Thứ tự sắp xếp theo <b>bán kính hạt giảm dần</b> đúng là:',
          options: [
            { key: 'A', html: '<code>Mg²⁺ &gt; Na⁺ &gt; F⁻ &gt; O²⁻</code>' },
            { key: 'B', html: '<code>O²⁻ &gt; F⁻ &gt; Na⁺ &gt; Mg²⁺</code>' },
            { key: 'C', html: '<code>Na⁺ &gt; Mg²⁺ &gt; O²⁻ &gt; F⁻</code>' },
            { key: 'D', html: 'Cả 4 hạt có bán kính bằng hệt nhau vì có cùng 10 electron.' }
          ],
          correctOption: 'B',
          explanationHtml: 'Trong dãy đẳng electron (cùng cấu hình lớp vỏ <code>1s²2s²2p⁶</code>), điện tích hạt nhân <code>+Z</code> càng lớn thì lực hút Coulomb kéo mây electron vào tâm càng mạnh làm bán kính càng co nhỏ lại: <code>Z</code> tăng từ <code>8 → 9 → 11 → 12</code> nên bán kính giảm dần: <b><code>O²⁻ &gt; F⁻ &gt; Na⁺ &gt; Mg²⁺</code></b>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'analyt',
          topicId: 204,
          subExam: 4,
          sourceTag: 'Bảo Toàn Điện Tích',
          promptHtml: 'Một dung dịch <code>X</code> trong suốt chỉ chứa 4 loại ion gồm: <code>0.15 mol Mg²⁺</code>, <code>0.10 mol Na⁺</code>, <code>0.20 mol Cl⁻</code> và <code>a mol</code> ion sunfat <code>SO₄²⁻</code>. Theo Định luật Bảo toàn Điện tích, giá trị của <code>a</code> là:',
          options: [
            { key: 'A', html: '<code>0.05 mol</code>' },
            { key: 'B', html: '<code>0.10 mol</code>' },
            { key: 'C', html: '<code>0.20 mol</code>' },
            { key: 'D', html: '<code>0.15 mol</code>' }
          ],
          correctOption: 'B',
          explanationHtml: 'Tổng số mol điện tích dương bằng tổng số mol điện tích âm: <code>2·n(Mg²⁺) + 1·n(Na⁺) = 1·n(Cl⁻) + 2·n(SO₄²⁻) ⇒ 2(0.15) + 0.10 = 0.20 + 2a ⇒ 0.40 = 0.20 + 2a ⇒ a = <b>0.10 mol</b></code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'org',
          topicId: 205,
          subExam: 2,
          sourceTag: 'SJChO Organic',
          promptHtml: 'Ứng với công thức phân tử <code>C₄H₈O₂</code>, có tất cả bao nhiêu đồng phân cấu tạo là <b>este mạch hở</b> (tác dụng được với dung dịch <code>NaOH</code> đun nóng tạo muối và ancol)?',
          options: [
            { key: 'A', html: '<code>2</code> đồng phân' },
            { key: 'B', html: '<code>3</code> đồng phân' },
            { key: 'C', html: '<code>4</code> đồng phân' },
            { key: 'D', html: '<code>6</code> đồng phân' }
          ],
          correctOption: 'C',
          explanationHtml: 'Có đúng <b>4 đồng phân este</b> dạng <code>R–COO–R′</code> (với <code>R′ ≠ H</code>): (1) <code>HCOO–CH₂CH₂CH₃</code>; (2) <code>HCOO–CH(CH₃)₂</code>; (3) <code>CH₃COO–CH₂CH₃</code>; và (4) <code>CH₃CH₂COO–CH₃</code> (hai đồng phân axit cacboxylic <code>C₃H₇COOH</code> không phải là este!).'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'inorg',
          topicId: 202,
          subExam: 3,
          sourceTag: 'Khử Oxit Kim Loại',
          promptHtml: 'Dẫn luồng khí <code>H₂</code> dư đi qua ống sứ nung nóng ở <code>700 °C</code> chứa hỗn hợp bốn oxit rắn: <code>CuO</code>, <code>Fe₂O₃</code>, <code>Al₂O₃</code> và <code>MgO</code> cho đến khi các phản ứng xảy ra hoàn toàn. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Cả bốn oxit trong ống sứ đều bị khí <code>H₂</code> khử hoàn toàn thành bốn kim loại tự do <code>Cu, Fe, Al, Mg</code>.', isTrue: false },
            { html: 'Chất rắn còn lại trong ống sứ sau phản ứng gồm hai kim loại (<code>Cu, Fe</code>) và hai oxit không bị khử (<code>Al₂O₃, MgO</code>).', isTrue: true },
            { html: 'Nếu hòa tan chất rắn sau khi nung vào dung dịch <code>HCl</code> dư thì còn lại một phần chất rắn màu đỏ không tan là kim loại đồng <code>Cu</code>.', isTrue: true },
            { html: 'Số mol nước <code>H₂O</code> sinh ra từ ống sứ đúng bằng tổng số mol nguyên tử oxy nằm trong hai oxit <code>CuO</code> và <code>Fe₂O₃</code> ban đầu.', isTrue: true }
          ],
          explanationHtml: '<b>a) Sai &amp; b) Đúng:</b> Khí <code>H₂</code> (và <code>CO</code>) chỉ khử được các oxit của kim loại đứng <b>sau Nhôm</b> trong dãy hoạt động (<code>ZnO, Fe₂O₃, CuO...</code>), hoàn toàn không khử được <code>MgO</code> và <code>Al₂O₃</code>!<br/><b>c) Đúng:</b> Trong hỗn hợp rắn sau nung (<code>Cu, Fe, Al₂O₃, MgO</code>), <code>Fe, Al₂O₃, MgO</code> tan hết trong <code>HCl</code> dư (không có <code>Fe³⁺</code> để hòa tan <code>Cu</code>), để lại bột đỏ <code>Cu</code>.<br/><b>d) Đúng:</b> Chỉ oxy của <code>CuO</code> và <code>Fe₂O₃</code> bị tách ra tạo <code>H₂O</code>.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'analyt',
          topicId: 204,
          subExam: 3,
          sourceTag: 'Tính Lưỡng Tính',
          promptHtml: 'Cho hai ống nghiệm đựng riêng biệt cùng thể tích dung dịch muối nhôm clorua <code>AlCl₃ 0.20 M</code>. Nhỏ từ từ đến dư dung dịch <code>NH₃</code> vào ống (1), và nhỏ từ từ đến dư dung dịch <code>NaOH</code> vào ống (2). Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Ở giai đoạn đầu tiên, cả hai ống nghiệm đều xuất hiện kết tủa keo trắng <code>Al(OH)₃</code>.', isTrue: true },
            { html: 'Khi nhỏ đến dư thuốc thử, kết tủa keo trắng ở cả hai ống nghiệm đều tan hết tạo dung dịch trong suốt.', isTrue: false },
            { html: 'Kết tủa <code>Al(OH)₃</code> ở ống (1) không tan trong dung dịch <code>NH₃</code> dư vì <code>NH₃</code> là bazơ yếu và <code>Al³⁺</code> không tạo phức ammin bền trong nước.', isTrue: true },
            { html: 'Nếu sục tiếp khí <code>CO₂</code> dư vào dung dịch trong suốt thu được ở ống (2) thì kết tủa keo trắng <code>Al(OH)₃</code> sẽ tái xuất hiện trở lại và không tan trong <code>CO₂</code> dư.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng:</b> Cả <code>NH₃ + H₂O</code> và <code>NaOH</code> đều cung cấp <code>OH⁻</code> kết tủa <code>Al(OH)₃</code>.<br/><b>b) Sai &amp; c) Đúng:</b> <code>Al(OH)₃</code> chỉ tan trong kiềm mạnh dư (ống 2 tạo <code>[Al(OH)₄]⁻</code>), hoàn toàn <b>không tan</b> trong <code>NH₃</code> dư (khác với <code>Zn(OH)₂</code> và <code>Cu(OH)₂</code>!).<br/><b>d) Đúng:</b> <code>[Al(OH)₄]⁻ + CO₂ dư ⟶ Al(OH)₃↓ + HCO₃⁻</code>.'
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 5 (CẤP 3 — LỚP 10–11): USNCO (MỸ) & UKChO (ANH QUỐC)
       ---------------------------------------------------------------------- */
    {
      id: 'chem_exam_05',
      level: 3,
      sourceBadge: 'USNCO & UKChO',
      title: 'Đề Thi Số 5 (Cấp 3): U.S. National Chemistry Olympiad (USNCO) & UKChO Round 1',
      description: 'Cấu trúc chuẩn quốc tế Anh – Mỹ cho học sinh Lớp 10–11 Chuyên: Tinh thể học tia X, hình học VSEPR, hệ đệm sinh hóa, nhiệt động học Gibbs, hóa lập thể R/S và chuẩn độ Winkler.',
      durationMinutes: 75,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'atom',
          topicId: 301,
          subExam: 1,
          sourceTag: 'USNCO National',
          unit: 'g/cm³',
          acceptedAnswers: ['10.51', '10,51', '10.5', '10,5'],
          tolerance: { value: 10.51, relTol: 0.008, absTol: 0.04 },
          placeholder: 'Nhập khối lượng riêng của Bạc (VD: 10.51)...',
          promptHtml: 'Bạc kim loại (<code>Ag</code>, khối lượng mol nguyên tử <code>M = 107.9 g/mol</code>) kết tinh theo mạng <b>lập phương tâm diện (FCC)</b> với hằng số mạng đo bằng nhiễu xạ tia X là <code>a = 408.6 pm</code> (<code>1 pm = 10⁻¹⁰ cm</code>). Cho hằng số Avogadro <code>Nₐ = 6.022 × 10²³ mol⁻¹</code>. Tính khối lượng riêng <code>ρ</code> của tinh thể bạc (theo đơn vị <code>g/cm³</code>, làm tròn đến 2 chữ số thập phân).',
          explanationHtml: 'Ô cơ sở FCC có <code>Z = 8 × (1/8) + 6 × (1/2) = 4</code> nguyên tử. Đổi <code>a = 4.086 × 10⁻⁸ cm ⇒ a³ = 6.8217 × 10⁻²³ cm³</code>. Khối lượng riêng: <code>ρ = (4 × 107.9) ÷ (6.022 × 10²³ × 6.8217 × 10⁻²³) = 431.6 ÷ 41.080 = <b>10.51 g/cm³</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'analyt',
          topicId: 303,
          subExam: 1,
          sourceTag: 'USNCO Local',
          unit: '',
          acceptedAnswers: ['9.43', '9,43'],
          tolerance: { value: 9.43, relTol: 0.004, absTol: 0.02 },
          placeholder: 'Nhập pH của hệ đệm amoni (VD: 9.43)...',
          promptHtml: 'Một dung dịch đệm amoni ở <code>25 °C</code> thể tích <code>1.00 L</code> chứa đồng thời <code>0.150 mol</code> bazơ yếu <code>NH₃</code> và <code>0.100 mol</code> muối amoni clorua <code>NH₄Cl</code>. Biết axit liên hợp <code>NH₄⁺</code> có <code>pKₐ = 9.25</code> ở <code>25 °C</code>. Tính giá trị <code>pH</code> của dung dịch đệm này (làm tròn đến 2 chữ số thập phân).',
          explanationHtml: 'Áp dụng phương trình Henderson–Hasselbalch cho cặp axit – bazơ liên hợp <code>NH₄⁺ / NH₃</code> (với bazơ liên hợp <code>[NH₃]</code> nằm trên tử số): <code>pH = pKₐ + log₁₀([NH₃] ÷ [NH₄⁺]) = 9.25 + log₁₀(0.150 ÷ 0.100) = 9.25 + 0.1761 = <b>9.43</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'phys',
          topicId: 304,
          subExam: 1,
          sourceTag: 'UKChO Round 1',
          unit: 'kJ/mol',
          acceptedAnswers: ['-24.7', '-24,7'],
          tolerance: { value: -24.7, relTol: 0.006, absTol: 0.15 },
          placeholder: 'Nhập ΔG°₂₉₈ kèm dấu âm (VD: -24.7)...',
          promptHtml: `Xét phản ứng tổng hợp nhiên liệu xanh metanol ở pha khí: <code>CO(k) + 2H₂(k)</code> ${eqRxn('')} <code>CH₃OH(k)</code>. Tại <code>T = 298 K</code> và áp suất chuẩn <code>1 bar</code>, phản ứng có biến thiên enthalpy chuẩn <code>ΔH° = −90.7 kJ/mol</code> và biến thiên entropy chuẩn <code>ΔS° = −221.5 J/(mol·K)</code>. Tính biến thiên năng lượng tự do Gibbs chuẩn <code>ΔG°₂₉₈</code> của phản ứng ở <code>298 K</code> (theo đơn vị <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân).`,
          explanationHtml: 'Đổi đồng nhất đơn vị <code>ΔS° = −0.2215 kJ/(mol·K)</code>. Thay vào phương trình Gibbs: <code>ΔG°₂₉₈ = ΔH° − T · ΔS° = −90.7 − 298 × (−0.2215) = −90.7 + 66.007 = −24.693 ≈ <b>−24.7 kJ/mol</b></code> (tự diễn biến ở <code>298 K</code> nhưng nếu tăng nhiệt độ quá <code>410 K</code> ở <code>1 bar</code> thì <code>ΔG° &gt; 0</code> nên công nghiệp phải nén ở áp suất cao <code>50–100 bar</code>!).'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'atom',
          topicId: 301,
          subExam: 2,
          sourceTag: 'USNCO VSEPR',
          promptHtml: 'Theo mô hình lực đẩy cặp electron vỏ hóa trị <b>VSEPR</b>, cặp phân tử / ion nào dưới đây có <b>cùng dạng hình học phân tử</b> là hình <b>vuông phẳng</b> (<i>square planar</i>, công thức <code>AX₄E₂</code>)?',
          options: [
            { key: 'A', html: '<code>CH₄</code> và <code>NH₄⁺</code>' },
            { key: 'B', html: '<code>SF₄</code> và <code>XeF₄</code>' },
            { key: 'C', html: '<code>XeF₄</code> và <code>ICl₄⁻</code>' },
            { key: 'D', html: '<code>BF₃</code> và <code>ClF₃</code>' }
          ],
          correctOption: 'C',
          explanationHtml: 'Trong <code>XeF₄</code>: <code>Xe</code> có 8e, dùng 4e liên kết còn 4e = 2 cặp tự do (<code>AX₄E₂</code>). Trong <code>ICl₄⁻</code>: <code>I</code> có <code>7 + 1(điện tích âm) = 8e</code>, dùng 4e liên kết với 4 Cl còn 4e = 2 cặp tự do ở hai trục bát diện đối diện (<code>AX₄E₂</code>). Cả hai đều có hình <b>vuông phẳng</b>! (Còn <code>SF₄</code> là <code>AX₄E₁</code> dạng bập bênh!).'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'org',
          topicId: 305,
          subExam: 2,
          sourceTag: 'UKChO Stereochemistry',
          promptHtml: 'Xét amino axit tự nhiên L-cystein có công thức <code>HS–CH₂–C*H(NH₂)–COOH</code> (khác với hầu hết các L-amino axit khác vốn có cấu hình <code>S</code>!). Khi xếp hạng ưu tiên 4 nhóm thế gắn vào cacbon bất đối <code>C*</code> theo quy tắc <b>Cahn–Ingold–Prelog (CIP)</b> từ cao nhất (#1) đến thấp nhất (#4), thứ tự đúng là:',
          options: [
            { key: 'A', html: '<code>–NH₂ (1) &gt; –COOH (2) &gt; –CH₂SH (3) &gt; –H (4)</code>' },
            { key: 'B', html: '<code>–NH₂ (1) &gt; –CH₂SH (2) &gt; –COOH (3) &gt; –H (4)</code>' },
            { key: 'C', html: '<code>–COOH (1) &gt; –NH₂ (2) &gt; –CH₂SH (3) &gt; –H (4)</code>' },
            { key: 'D', html: '<code>–CH₂SH (1) &gt; –NH₂ (2) &gt; –COOH (3) &gt; –H (4)</code>' }
          ],
          correctOption: 'B',
          explanationHtml: 'Lớp nguyên tử đầu tiên nối trực tiếp vào <code>C*</code>: <code>N (Z = 7)</code> thắng hai nguyên tử <code>C (Z = 6)</code> và <code>H (Z = 1)</code> nên <code>–NH₂</code> đứng <b>#1</b>, <code>–H</code> đứng <b>#4</b>. So sánh hai nhánh bắt đầu bằng Cacbon: nhánh <code>–CH₂SH</code> có <code>C</code> nối với <code>(S, H, H)</code> với nguyên tử nặng nhất là Lưu huỳnh <code>S (Z = 16)</code>, thắng nhánh <code>–COOH</code> có <code>C</code> nối với <code>(O, O, O)</code> chỉ có <code>Z = 8</code>! Nhờ <code>–CH₂SH (#2) &gt; –COOH (#3)</code> nên L-cystein có cấu hình tuyệt đối là <b><code>(R)</code></b>!'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'lab',
          topicId: 306,
          subExam: 1,
          sourceTag: 'USNCO Lab Part III',
          promptHtml: 'Trong phép chuẩn độ Winkler xác định oxy hòa tan (<code>DO</code>) của mẫu nước sông, nếu kỹ thuật viên sơ ý để lọt một <b>bọt khí không khí</b> vào trong cổ bình mẫu <code>100 mL</code> lúc vừa thêm thuốc thử kiềm <code>MnSO₄ + NaOH/KI</code> và lắc mạnh thì kết quả hàm lượng <code>DO</code> tính được sẽ bị ảnh hưởng như thế nào?',
          options: [
            { key: 'A', html: 'Cao hơn giá trị thực (sai số dương) vì oxy từ bọt khí tiếp tục oxi hóa thêm <code>Mn(OH)₂</code> dư.' },
            { key: 'B', html: 'Thấp hơn giá trị thực (sai số âm) vì khí nitơ trong bọt khí khử mất kết tủa <code>MnO(OH)₂</code>.' },
            { key: 'C', html: 'Không ảnh hưởng gì vì <code>MnSO₄</code> chỉ phản ứng với oxy đã hòa tan sẵn từ trước.' },
            { key: 'D', html: 'Làm dung dịch không thể đổi màu khi nhỏ hồ tinh bột.' }
          ],
          correctOption: 'A',
          explanationHtml: 'Thuốc thử <code>Mn(OH)₂</code> luôn được cho <b>dư</b> để bắt kiệt <code>O₂</code>. Khi có bọt không khí (chứa 21% <code>O₂</code>) bị lắc chung trong môi trường kiềm, <code>O₂</code> từ bọt khí tan thêm vào nước và tạo thêm kết tủa nâu <code>MnO(OH)₂</code>, làm giải phóng thừa <code>I₂</code> và gây <b>sai số dương</b>!'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'analyt',
          topicId: 303,
          subExam: 2,
          sourceTag: 'USNCO Titration Analysis',
          promptHtml: 'Tiến hành chuẩn độ <code>25.0 mL</code> dung dịch axit yếu <code>CH₃COOH 0.100 M</code> (<code>pKₐ = 4.76</code>) bằng dung dịch chuẩn <code>NaOH 0.100 M</code> ở <code>25 °C</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Khi nhỏ được đúng <code>12.5 mL</code> dung dịch <code>NaOH</code> (điểm nửa tương đương), giá trị <code>pH</code> của dung dịch trong bình đúng bằng <code>4.76</code> và hệ đạt đệm năng cực đại.', isTrue: true },
            { html: 'Tại điểm tương đương (<code>V<sub>NaOH</sub> = 25.0 mL</code>), dung dịch thu được trung tính tuyệt đối có <code>pH = 7.00</code>.', isTrue: false },
            { html: 'Chất chỉ thị thích hợp để xác định chính xác điểm tương đương của phép chuẩn độ này là <b>phenolphtalein</b> (vùng đổi màu <code>pH 8.0–9.8</code>) chứ không phải metyl da cam (<code>pH 3.1–4.4</code>).', isTrue: true },
            { html: 'Nếu pha loãng mẫu ban đầu bằng cách thêm <code>25.0 mL</code> nước cất vào bình nón trước khi chuẩn độ thì thể tích <code>NaOH 0.100 M</code> cần dùng để đạt điểm tương đương sẽ tăng gấp đôi lên <code>50.0 mL</code>.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng:</b> Tại nửa tương đương <code>[CH₃COO⁻] = [CH₃COOH] ⇒ pH = pKₐ = 4.76</code>.<br/><b>b) Sai:</b> Tại điểm tương đương tạo muối <code>CH₃COONa 0.050 M</code> thủy phân cho môi trường kiềm yếu (<code>pH ≈ 8.73 &gt; 7</code>).<br/><b>c) Đúng:</b> <code>pH<sub>tđ</sub> = 8.73</code> nằm trọn trong khoảng đổi màu của phenolphtalein (dùng metyl da cam sẽ dừng sớm từ vùng đệm!).<br/><b>d) Sai:</b> Thêm nước cất không làm đổi <b>số mol</b> <code>CH₃COOH</code> trong bình nên thể tích <code>NaOH</code> tại điểm tương đương vẫn đúng bằng <code>25.0 mL</code>!'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'org',
          topicId: 305,
          subExam: 2,
          sourceTag: 'UKChO Reaction Mechanisms',
          promptHtml: 'So sánh hai cơ chế thế nucleophin đơn phân tử (<b>S<sub>N</sub>1</b>) và lưỡng phân tử (<b>S<sub>N</sub>2</b>) của dẫn xuất halogen ankyl <code>R–Br</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Phản ứng <b>S<sub>N</sub>2</b> là quá trình đồng thời một bước (<i>concerted</i>) có phương trình tốc độ bậc hai <code>v = k[R–Br][Nu⁻]</code> và gây nghịch đảo hoàn toàn cấu hình Walden tại cacbon trung tâm.', isTrue: true },
            { html: 'Dẫn xuất bậc ba <code>(CH₃)₃C–Br</code> phản ứng theo cơ chế <b>S<sub>N</sub>2</b> nhanh hơn nhiều so với <code>CH₃–Br</code> nhờ hiệu ứng đẩy electron của ba nhóm metyl.', isTrue: false },
            { html: 'Dung môi phân cực không cho proton (<i>polar aprotic</i> như <code>DMSO</code>, axeton, <code>DMF</code>) làm tăng mạnh tốc độ phản ứng <b>S<sub>N</sub>2</b> của anion <code>CN⁻, I⁻, N₃⁻</code> vì không tạo vỏ liên kết hiđro bọc kín anion nucleophin.', isTrue: true },
            { html: 'Phản ứng <b>S<sub>N</sub>1</b> đi qua trung gian carbocation phẳng lai hóa <code>sp²</code> nên khi xuất phát từ một đối quang tinh khiết thường dẫn tới sự racemic hóa.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng, c) Đúng, d) Đúng.</b><br/><b>b) Sai:</b> Trong <code>(CH₃)₃C–Br</code>, ba nhóm metyl cồng kềnh che chắn kín mít mặt sau của cacbon trung tâm (<i>cản trở không gian</i>) nên tốc độ <b>S<sub>N</sub>2</b> gần như bằng <code>0</code>; dẫn xuất bậc ba chỉ ưu tiên đi theo cơ chế <b>S<sub>N</sub>1</b> (hoặc tách loại <code>E1/E2</code>)!'
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 6 (CẤP 3 — LỚP 10–11): OLYMPIC 30/4 & DUYÊN HẢI BẮC BỘ
       ---------------------------------------------------------------------- */
    {
      id: 'chem_exam_06',
      level: 3,
      sourceBadge: 'Olympic 30/4 & Duyên Hải',
      title: 'Đề Thi Số 6 (Cấp 3): Olympic Truyền Thống 30/4 & Duyên Hải Đồng Bằng Bắc Bộ',
      description: 'Đề thi thực chiến trường Chuyên THPT Lớp 10–11: Quy đổi bảo toàn electron nâng cao, chuẩn độ KMnO₄, cân bằng hóa học Kc/Kp, chuẩn độ hai chỉ thị Warder và chuyển vị carbocation.',
      durationMinutes: 75,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'inorg',
          topicId: 302,
          subExam: 1,
          sourceTag: 'Olympic 30/4',
          unit: 'L',
          acceptedAnswers: ['2.479', '2,479', '2.48', '2,48'],
          tolerance: { value: 2.479, relTol: 0.005, absTol: 0.015 },
          placeholder: 'Nhập thể tích khí NO đkc (VD: 2.479)...',
          promptHtml: 'Đốt nóng <code>11.20 g</code> bột sắt (<code>Fe = 56.0</code>) trong oxy một thời gian thu được <code>13.60 g</code> hỗn hợp rắn <code>X</code> gồm <code>Fe</code> và các oxit sắt. Hòa tan hoàn toàn <code>X</code> trong dung dịch <code>HNO₃</code> loãng dư thu được dung dịch <code>Fe(NO₃)₃</code> và <code>V L</code> khí <code>NO</code> duy nhất (sản phẩm khử duy nhất ở đkc <code>25 °C, 1 bar</code>, <code>24.79 L/mol</code>). Cho <code>O = 16.0</code>. Tính giá trị của <code>V</code> (theo đơn vị <code>L</code>, lấy đến 3 chữ số thập phân).',
          explanationHtml: 'Quy đổi <code>X</code> thành <code>Fe</code> (<code>11.20 ÷ 56.0 = 0.200 mol</code>) và <code>O</code> (<code>(13.60 − 11.20) ÷ 16.0 = 0.150 mol</code>). Bảo toàn electron toàn trình: <code>3·n(Fe) = 2·n(O) + 3·n(NO) ⇒ 3(0.200) = 2(0.150) + 3·n(NO) ⇒ n(NO) = 0.100 mol</code>. Thể tích khí ở đkc: <code>V = 0.100 × 24.79 = <b>2.479 L</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'lab',
          topicId: 306,
          subExam: 2,
          sourceTag: 'Duyên Hải Bắc Bộ',
          unit: '%',
          acceptedAnswers: ['90', '90.0', '90,0'],
          tolerance: { value: 90.0, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập % khối lượng FeSO₄...',
          promptHtml: 'Hòa tan hoàn toàn <code>1.520 g</code> một mẫu muối <code>FeSO₄</code> kỹ thuật (<code>M = 152.0 g/mol</code>, chỉ lẫn tạp chất trơ) vào dung dịch <code>H₂SO₄</code> loãng dư, sau đó đem chuẩn độ trực tiếp toàn bộ dung dịch thu được bằng dung dịch chuẩn <code>KMnO₄ 0.0400 M</code> thì tiêu tốn vừa hết <code>45.00 mL</code>. Tính phần trăm khối lượng <code>FeSO₄</code> nguyên chất trong mẫu kỹ thuật trên (theo đơn vị <code>%</code>).',
          explanationHtml: 'Theo phản ứng <code>5Fe²⁺ + MnO₄⁻ + 8H⁺ ⟶ 5Fe³⁺ + Mn²⁺ + 4H₂O</code>: <code>n(FeSO₄) = 5 · n(KMnO₄) = 5 × (0.04500 × 0.0400) = 9.00 × 10⁻³ mol</code>. Khối lượng <code>FeSO₄</code> nguyên chất: <code>m = 9.00 × 10⁻³ × 152.0 = 1.368 g</code>. Độ tinh khiết: <code>(1.368 ÷ 1.520) × 100% = <b>90.0%</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'phys',
          topicId: 304,
          subExam: 4,
          sourceTag: 'Olympic 30/4',
          unit: 'M',
          acceptedAnswers: ['0.8', '0.80', '0.800', '0,8', '0,80', '0,800'],
          tolerance: { value: 0.800, relTol: 0.005, absTol: 0.005 },
          placeholder: 'Nhập nồng độ cân bằng [HI]...',
          promptHtml: `Ở <code>700 K</code>, cân bằng thuận nghịch pha khí <code>H₂(k) + I₂(k)</code> ${eqRxn('')} <code>2HI(k)</code> có hằng số cân bằng nồng độ <code>K<sub>c</sub> = 64.0</code>. Bơm <code>1.00 mol H₂</code> và <code>1.00 mol I₂</code> vào một bình thép kín dung tích không đổi <code>2.00 L</code> và giữ ở <code>700 K</code> cho đến khi hệ đạt trạng thái cân bằng. Tính nồng độ mol của <code>HI</code> tại trạng thái cân bằng (theo đơn vị <code>M</code>).`,
          explanationHtml: 'Nồng độ ban đầu: <code>[H₂]₀ = [I₂]₀ = 1.00 ÷ 2.00 = 0.500 M</code>. Gọi <code>x (M)</code> là nồng độ <code>H₂</code> phản ứng, tại cân bằng: <code>[H₂] = [I₂] = 0.500 − x</code> và <code>[HI] = 2x</code>. Từ <code>K<sub>c</sub> = (2x)² ÷ (0.500 − x)² = 64.0 ⇒ 2x ÷ (0.500 − x) = 8.0 ⇒ 10x = 4.00 ⇒ x = 0.400 M</code>. Vậy <code>[HI] = 2x = <b>0.800 M</b></code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'atom',
          topicId: 301,
          subExam: 4,
          sourceTag: 'Duyên Hải Bắc Bộ',
          promptHtml: 'So sánh bốn kiểu mạng tinh thể lập phương của đơn chất hình cầu đồng nhất: (1) Lập phương tâm diện (<b>FCC</b>), (2) Lập phương tâm khối (<b>BCC</b>), (3) Lập phương đơn giản (<b>SC</b>) và (4) Lập phương kiểu kim cương (<b>Diamond</b>). Trật tự sắp xếp theo <b>độ đặc khít không gian giảm dần</b> là:',
          options: [
            { key: 'A', html: '<code>FCC (74.0%) &gt; BCC (68.0%) &gt; SC (52.4%) &gt; Kim cương (34.0%)</code>' },
            { key: 'B', html: '<code>Kim cương (74.0%) &gt; FCC (68.0%) &gt; BCC (52.4%) &gt; SC (34.0%)</code>' },
            { key: 'C', html: '<code>BCC (74.0%) &gt; FCC (68.0%) &gt; Kim cương (52.4%) &gt; SC (34.0%)</code>' },
            { key: 'D', html: '<code>FCC (74.0%) &gt; Kim cương (68.0%) &gt; BCC (52.4%) &gt; SC (34.0%)</code>' }
          ],
          correctOption: 'A',
          explanationHtml: 'Độ đặc khít tăng thuận biến với số phối trí (<code>CN</code>): <b>FCC</b> (<code>CN = 12 → π√2/6 ≈ 74.05%</code>) &gt; <b>BCC</b> (<code>CN = 8 → π√3/8 ≈ 68.02%</code>) &gt; <b>SC</b> (<code>CN = 6 → π/6 ≈ 52.36%</code>) &gt; <b>Kim cương</b> (<code>CN = 4 → π√3/16 ≈ 34.01%</code>).'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'analyt',
          topicId: 303,
          subExam: 4,
          sourceTag: 'Chuẩn Độ Warder',
          promptHtml: 'Chuẩn độ <code>20.0 mL</code> một dung dịch mẫu chỉ chứa <code>Na₂CO₃</code> và <code>NaHCO₃</code> (không có <code>NaOH</code>) bằng dung dịch chuẩn <code>HCl 0.100 M</code> theo phương pháp 2 chỉ thị: giai đoạn 1 với <b>phenolphtalein</b> (tới <code>pH ≈ 8.3</code>) tiêu tốn <code>V₁ = 15.0 mL HCl</code>; giai đoạn 2 thêm tiếp <b>metyl da cam</b> rồi chuẩn độ tiếp tới <code>pH ≈ 3.8</code> phải nhỏ <b>thêm</b> <code>V₂ = 25.0 mL HCl</code> nữa. Số mol <code>NaHCO₃</code> có sẵn ban đầu trong <code>20.0 mL</code> mẫu là:',
          options: [
            { key: 'A', html: '<code>1.50 mmol</code>' },
            { key: 'B', html: '<code>2.50 mmol</code>' },
            { key: 'C', html: '<code>1.00 mmol</code>' },
            { key: 'D', html: '<code>4.00 mmol</code>' }
          ],
          correctOption: 'C',
          explanationHtml: 'Ở giai đoạn 1 (tới <code>pH ≈ 8.3</code>), chỉ có <code>CO₃²⁻ + H⁺ → HCO₃⁻</code> nên <code>n(Na₂CO₃ ban đầu) = V₁ · C = 1.50 mmol</code>. Sang giai đoạn 2, tổng lượng <code>HCO₃⁻</code> (gồm <code>1.50 mmol</code> vừa sinh từ <code>Na₂CO₃</code> + lượng <code>NaHCO₃</code> có sẵn ban đầu) tiêu tốn <code>V₂ · C = 2.50 mmol HCl</code> ⇒ <code>n(NaHCO₃ ban đầu) = 2.50 − 1.50 = <b>1.00 mmol</b></code>!'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'org',
          topicId: 305,
          subExam: 4,
          sourceTag: 'Cơ Chế Hữu Cơ Chuyên',
          promptHtml: 'Khi cho anken <i>3,3-đimetylbut-1-en</i> (<code>(CH₃)₃C–CH=CH₂</code>) cộng hợp với dung dịch <code>HBr</code> đậm đặc (không có mặt peroxit, đi theo cơ chế <b>A<sub>E</sub></b> qua carbocation), sản phẩm chính thu được chiếm ưu thế vượt trội là:',
          options: [
            { key: 'A', html: '<i>1-bromo-3,3-đimetylbutan</i>' },
            { key: 'B', html: '<i>2-bromo-3,3-đimetylbutan</i>' },
            { key: 'C', html: '<i>2-bromo-2,3-đimetylbutan</i>' },
            { key: 'D', html: '<i>1-bromo-2,3-đimetylbutan</i>' }
          ],
          correctOption: 'C',
          explanationHtml: 'Bước 1 cộng <code>H⁺</code> vào <code>C1</code> tạo carbocation bậc hai <code>(CH₃)₃C–C⁺H–CH₃</code>. Ngay lập tức một nhóm <code>–CH₃</code> từ gốc <i>tert</i>-butyl kề bên thực hiện <b>chuyển vị <code>1,2-metyl</code></b> sang tạo carbocation bậc ba cực bền <code>(CH₃)₂C⁺–CH(CH₃)₂</code>, sau đó kết hợp với <code>Br⁻</code> tạo sản phẩm chính <b><i>2-bromo-2,3-đimetylbutan</i></b>!'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'inorg',
          topicId: 302,
          subExam: 4,
          sourceTag: 'Olympic 30/4 Vô Cơ',
          promptHtml: 'Hòa tan hoàn toàn hỗn hợp gồm <code>0.10 mol Cu</code> và <code>0.10 mol Fe₃O₄</code> vào dung dịch chứa <code>0.90 mol HCl</code> loãng thu được dung dịch <code>X</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Kim loại đồng <code>Cu</code> tan hết hoàn toàn và trong dung dịch <code>X</code> không còn ion <code>Fe³⁺</code>.', isTrue: true },
            { html: 'Dung dịch <code>X</code> còn dư đúng <code>0.10 mol HCl</code> chưa phản ứng.', isTrue: true },
            { html: 'Nếu sục khí <code>Cl₂</code> dư vào dung dịch <code>X</code> thì chỉ có ion <code>Cu²⁺</code> bị oxi hóa tiếp.', isTrue: false },
            { html: 'Khi nhỏ dung dịch <code>AgNO₃</code> dư vào dung dịch <code>X</code> (biết sản phẩm khử duy nhất của <code>NO₃⁻</code> là khí <code>NO</code>), số mol bạc kim loại <code>Ag</code> kết tủa thu được bằng <code>0.225 mol</code>.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng &amp; b) Đúng:</b> <code>0.10 mol Fe₃O₄</code> cần <code>0.80 mol HCl</code> sinh ra <code>0.20 mol Fe³⁺ + 0.10 mol Fe²⁺</code> (còn dư <code>0.90 − 0.80 = 0.10 mol H⁺</code>); sau đó <code>0.10 mol Cu</code> khử vừa khít hết <code>0.20 mol Fe³⁺</code> tạo <code>0.10 mol Cu²⁺</code> và nâng tổng <code>Fe²⁺</code> lên <code>0.30 mol</code>!<br/><b>c) Sai:</b> <code>Cl₂</code> oxi hóa <code>Fe²⁺ → Fe³⁺</code> chứ không oxi hóa <code>Cu²⁺</code>.<br/><b>d) Đúng (Bẫy H⁺ dư!):</b> Trong <code>X</code> có <code>0.30 mol Fe²⁺</code> và <code>0.10 mol H⁺ dư</code>. Khi thêm <code>AgNO₃</code> dư, <code>0.10 mol H⁺</code> kết hợp với <code>NO₃⁻</code> tạo <code>0.025 mol NO</code> (ăn mất <code>3 × 0.025 = 0.075 mol e</code> của <code>Fe²⁺</code>), nên số mol <code>Ag</code> chỉ còn <code>0.300 − 0.075 = <b>0.225 mol</b></code>!'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'lab',
          topicId: 306,
          subExam: 3,
          sourceTag: 'Kỹ Thuật Chuẩn Độ',
          promptHtml: 'Trong thực hành phân tích chuẩn độ thể tích bằng dung dịch <code>KMnO₄</code> trong môi trường axit, kỹ thuật viên cần tuân thủ nghiêm ngặt các quy tắc phòng thí nghiệm. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Phải dùng axit <code>H₂SO₄</code> loãng để tạo môi trường axit, tuyệt đối không thay bằng axit <code>HCl</code> vì <code>MnO₄⁻</code> oxi hóa được <code>Cl⁻</code> thành khí <code>Cl₂</code> gây sai số dương.', isTrue: true },
            { html: 'Khi đọc thể tích dung dịch <code>KMnO₄</code> màu tím sẫm trên buret, do không nhìn thấy đáy mặt khum lõm nên quy ước đọc theo <b>mép trên</b> của vạch chất lỏng ngang tầm mắt.', isTrue: true },
            { html: 'Dung dịch <code>KMnO₄</code> là chất gốc chuẩn sơ cấp tuyệt đối bền ngoài ánh sáng nên chỉ cần cân rắn hòa tan vào bình định mức là dùng ngay không cần chuẩn hóa lại bằng <code>H₂C₂O₄</code>.', isTrue: false },
            { html: 'Khi chuẩn độ <code>H₂C₂O₄</code> bằng <code>KMnO₄</code>, vài giọt đầu mất màu chậm nhưng các giọt sau mất màu rất nhanh là nhờ ion <code>Mn²⁺</code> sinh ra đóng vai trò chất <b>tự xúc tác</b>.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng, b) Đúng, d) Đúng.</b><br/><b>c) Sai:</b> <code>KMnO₄</code> <b>không phải</b> chất chuẩn gốc sơ cấp vì luôn lẫn vết <code>MnO₂</code> và tự phân hủy chậm dưới ánh sáng/vết hữu cơ trong nước cất; bắt buộc phải đun nhẹ, để lắng, lọc qua phễu xốp thủy tinh (không lọc bằng giấy lọc vì <code>KMnO₄</code> oxi hóa xenlulozơ!) rồi chuẩn hóa lại nồng độ bằng chất gốc <code>H₂C₂O₄·2H₂O</code> hoặc <code>Na₂C₂O₄</code>!'
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 7 (CẤP 4 — LỚP 11–12): KỲ THI HSG QUỐC GIA HÓA HỌC (VChO)
       ---------------------------------------------------------------------- */
    {
      id: 'chem_exam_07',
      level: 4,
      sourceBadge: 'HSG Quốc Gia VChO',
      title: 'Đề Thi Số 7 (Cấp 4): Kỳ Thi Chọn Học Sinh Giỏi Quốc Gia Hóa Học (VChO)',
      description: 'Mô phỏng tinh hoa 2 ngày thi VChO: Pin điện hóa Nernst điện cực Pt, cân bằng ion chung Ksp, thủy phân peptit mạch nhánh, trường tinh thể phức chất, động học bậc 2 và giải phổ hữu cơ.',
      durationMinutes: 90,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'phys',
          topicId: 402,
          subExam: 1,
          sourceTag: 'VChO Ngày 1',
          unit: 'V',
          acceptedAnswers: ['0.549', '0,549'],
          tolerance: { value: 0.549, relTol: 0.004, absTol: 0.003 },
          placeholder: 'Nhập sức điện động E(pin) (VD: 0.549)...',
          promptHtml: 'Thiết lập một pin điện hóa ở <code>25 °C</code> (với hệ số Nernst <code>(R·T ÷ F)·ln 10 = 0.0592 V</code>) có sơ đồ: <code>(−) Cu(r) | Cu²⁺ (0.0100 M) || Fe³⁺ (0.200 M), Fe²⁺ (0.0200 M) | Pt (+)</code>. Cho thế khử chuẩn ở <code>25 °C</code>: <code>E°(Cu²⁺/Cu) = +0.340 V</code> và <code>E°(Fe³⁺/Fe²⁺) = +0.771 V</code>. Tính sức điện động <code>E<sub>pin</sub></code> của pin trên (theo đơn vị <code>V</code>, làm tròn đến 3 chữ số thập phân).',
          explanationHtml: 'Phản ứng trong pin (<code>n = 2</code>): <code>Cu(r) + 2Fe³⁺ ⟶ Cu²⁺ + 2Fe²⁺</code> có <code>E°<sub>pin</sub> = 0.771 − 0.340 = +0.431 V</code>. Thương số phản ứng: <code>Q = ([Cu²⁺] · [Fe²⁺]²) ÷ [Fe³⁺]² = 0.0100 × (0.0200 ÷ 0.200)² = 1.00 × 10⁻⁴</code>. Theo Nernst: <code>E<sub>pin</sub> = 0.431 − (0.0592 ÷ 2) × log₁₀(10⁻⁴) = 0.431 + 0.1184 = 0.5494 ≈ <b>0.549 V</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'analyt',
          topicId: 404,
          subExam: 1,
          sourceTag: 'VChO Phân Tích',
          unit: 'μM',
          acceptedAnswers: ['3', '3.0', '3,0'],
          tolerance: { value: 3.0, relTol: 0.008, absTol: 0.05 },
          placeholder: 'Nhập độ tan S theo μM (VD: 3.0)...',
          promptHtml: 'Ở <code>25 °C</code>, bạc cromat <code>Ag₂CrO₄</code> có tích số tan <code>K<sub>sp</sub> = 1.08 × 10⁻¹²</code>. Tính độ tan mol cân bằng <code>S</code> của <code>Ag₂CrO₄</code> trong dung dịch kali cromat <code>K₂CrO₄ 0.0300 M</code> (bỏ qua sự proton hóa rất nhỏ của <code>CrO₄²⁻</code> trong môi trường kiềm nhẹ của muối cromat; tính theo đơn vị <code>μM</code> với <code>1 μM = 10⁻⁶ mol/L</code>).',
          explanationHtml: 'Cân bằng: <code>Ag₂CrO₄(r) ⇌ 2Ag⁺ + CrO₄²⁻</code> cho <code>[Ag⁺] = 2S</code> và <code>[CrO₄²⁻] = 0.0300 + S ≈ 0.0300 M</code> (hiệu ứng ion chung). Thay vào tích số tan: <code>(2S)² × 0.0300 = 1.08 × 10⁻¹² ⇒ 4S² = 3.60 × 10⁻¹¹ ⇒ S² = 9.00 × 10⁻¹² ⇒ S = 3.00 × 10⁻⁶ M = <b>3.0 μM</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'org',
          topicId: 405,
          subExam: 3,
          sourceTag: 'VChO Ngày 2',
          unit: 'g',
          acceptedAnswers: ['121.9', '121.90', '121,9', '121,90'],
          tolerance: { value: 121.90, relTol: 0.003, absTol: 0.15 },
          placeholder: 'Nhập khối lượng muối clorua khan...',
          promptHtml: 'Thủy phân hoàn toàn <code>0.200 mol</code> tetrapeptit mạch hở <code>Gly–Ala–Val–Lys</code> (trong đó <code>Lys</code> có <b><code>2</code> nhóm <code>–NH₂</code></b> và <code>1</code> nhóm <code>–COOH</code>; phân tử khối các amino axit: <code>Gly = 75.0, Ala = 89.0, Val = 117.0, Lys = 146.0</code>) bằng lượng vừa đủ dung dịch axit <code>HCl</code> đun nóng. Cô cạn dung dịch sau phản ứng thu được <code>m gam</code> hỗn hợp muối amoni clorua khan. Cho <code>H = 1.0, O = 16.0, Cl = 35.5</code>. Tính giá trị của <code>m</code> (theo đơn vị <code>g</code>).',
          explanationHtml: 'Mỗi phân tử tetrapeptit (<code>M = 75 + 89 + 117 + 146 − 3×18 = 373.0 g/mol</code>) cần <code>3</code> phân tử <code>H₂O</code> để cắt 3 liên kết peptit và có tổng cộng <code>4 + 1(nhánh Lys) = 5</code> nhóm <code>–NH₂</code> nên cộng tối đa <code>5</code> phân tử <code>HCl</code> (không tách nước!). Vậy với <code>0.200 mol</code> peptit: <code>m = 0.200 × (373.0 + 3×18.0 + 5×36.5) = 0.200 × 609.5 = <b>121.9 g</b></code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'atom',
          topicId: 401,
          subExam: 2,
          sourceTag: 'VChO Cấu Tạo Chất',
          promptHtml: 'Xét bốn phức chất của Niken(II) (với <code>Ni</code> có <code>Z = 28</code>, ion <code>Ni²⁺</code> có cấu hình <code>[Ar] 3d⁸</code>): (1) <code>[Ni(H₂O)₆]²⁺</code> (bát diện), (2) <code>[Ni(NH₃)₆]²⁺</code> (bát diện), (3) <code>[NiCl₄]²⁻</code> (tứ diện) và (4) <code>[Ni(CN)₄]²⁻</code> (vuông phẳng, phối tử trường mạnh). Phức chất duy nhất có tính <b>nghịch từ</b> (số electron độc thân <code>n = 0</code>) là:',
          options: [
            { key: 'A', html: '<code>[Ni(H₂O)₆]²⁺</code>' },
            { key: 'B', html: '<code>[Ni(NH₃)₆]²⁺</code>' },
            { key: 'C', html: '<code>[NiCl₄]²⁻</code>' },
            { key: 'D', html: '<code>[Ni(CN)₄]²⁻</code>' }
          ],
          correctOption: 'D',
          explanationHtml: 'Trong mọi phức <b>bát diện</b> <code>3d⁸</code> (dù phối tử mạnh hay yếu), 8 electron xếp thành <code>t₂g⁶ e<sub>g²</sub></code> luôn có <b>2 electron độc thân</b> (thuận từ). Trong phức <b>tứ diện</b> <code>[NiCl₄]²⁻</code> (<code>e⁴ t₂⁴</code>) cũng có <b>2 electron độc thân</b>. Chỉ riêng phức <b>vuông phẳng</b> trường mạnh <b><code>[Ni(CN)₄]²⁻</code></b> (lai hóa <code>dsp²</code>) mới đẩy riêng obitan <code>d<sub>x²−y²</sub></code> lên rất cao và ghép trọn 8 electron thành 4 cặp trong 4 obitan thấp (<code>n = 0</code>, nghịch từ)!'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'phys',
          topicId: 403,
          subExam: 2,
          sourceTag: 'VChO Động Học',
          promptHtml: 'Phản ứng phân hủy chất <code>A</code> ở nhiệt độ không đổi chỉ có một chất tham gia. Thí nghiệm đo được: khi nồng độ đầu <code>[A]₀ = 0.40 M</code> thì chu kỳ bán hủy là <code>t₁/₂ = 100 s</code>; khi giảm nồng độ đầu xuống <code>[A]₀ = 0.20 M</code> ở cùng nhiệt độ thì chu kỳ bán hủy tăng lên thành <code>t₁/₂ = 200 s</code>. Bậc động học của phản ứng và giá trị hằng số tốc độ <code>k</code> lần lượt là:',
          options: [
            { key: 'A', html: 'Bậc 1 và <code>k = 6.93 × 10⁻³ s⁻¹</code>' },
            { key: 'B', html: 'Bậc 2 và <code>k = 0.025 L/(mol·s)</code>' },
            { key: 'C', html: 'Bậc 0 và <code>k = 2.0 × 10⁻³ mol/(L·s)</code>' },
            { key: 'D', html: 'Bậc 2 và <code>k = 0.040 L/(mol·s)</code>' }
          ],
          correctOption: 'B',
          explanationHtml: 'Khi nồng độ đầu giảm một nửa thì <code>t₁/₂</code> tăng gấp đôi (<code>t₁/₂ ∝ 1/[A]₀</code>) — dấu hiệu đặc trưng duy nhất của phản ứng <b>bậc 2</b>! Từ <code>t₁/₂ = 1 ÷ (k · [A]₀)</code> suy ra <code>k = 1 ÷ (0.40 × 100) = <b>0.025 L/(mol·s)</b></code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'lab',
          topicId: 406,
          subExam: 1,
          sourceTag: 'VChO Phổ Học',
          promptHtml: 'Ba hợp chất thơm đồng phân cấu tạo có cùng công thức phân tử <code>C₈H₈O₂</code> gồm: (X) <i>axit phenylaxetic</i> (<code>C₆H₅–CH₂–COOH</code>), (Y) <i>metyl benzoat</i> (<code>C₆H₅–COOCH₃</code>) và (Z) <i>4-hiđroxiaxetophenon</i> (<code>HO–C₆H₄–COCH₃</code>). Hợp chất cho dải hấp thụ rất rộng, trải dài từ <code>2500 cm⁻¹</code> đến <code>3300 cm⁻¹</code> chồng lấp lên đỉnh <code>C–H</code> trên phổ hồng ngoại <b>IR</b> là:',
          options: [
            { key: 'A', html: 'Chỉ chất (X) <i>axit phenylaxetic</i>' },
            { key: 'B', html: 'Chỉ chất (Y) <i>metyl benzoat</i>' },
            { key: 'C', html: 'Chỉ chất (Z) <i>4-hiđroxiaxetophenon</i>' },
            { key: 'D', html: 'Cả hai chất (Y) và (Z)' }
          ],
          correctOption: 'A',
          explanationHtml: 'Dải hấp thụ cực rộng hình "râu rồng" kéo dài suốt <code>2500–3300 cm⁻¹</code> là dấu vân tay độc quyền của nhóm <b><code>O–H</code> trong axit cacboxylic</b> tạo đime vòng 8 cạnh bằng liên kết hiđro cực mạnh (chất <b>X</b>). Trong khi đó <code>O–H</code> phenol của (Z) hấp thụ ở vùng cao hơn (<code>3200–3550 cm⁻¹</code>), còn este (Y) hoàn toàn không có liên kết <code>O–H</code>!'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'phys',
          topicId: 402,
          subExam: 2,
          sourceTag: 'VChO Điện Phân',
          promptHtml: 'Điện phân dung dịch chứa đồng thời <code>0.10 mol Cu(NO₃)₂</code> và <code>0.10 mol AgNO₃</code> bằng dòng điện một chiều cường độ <code>I = 2.00 A</code> không đổi với hai điện cực bạch kim (<code>Pt</code>) trơ trong thời gian <code>t = 9650 giây</code> (hiệu suất <code>100%</code>, <code>F = 96500 C/mol</code>). Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Tổng số mol electron đã trao đổi qua mỗi điện cực là <code>0.20 mol</code>.', isTrue: true },
            { html: 'Tại catot, ion <code>Ag⁺</code> có tính oxi hóa mạnh hơn <code>Cu²⁺</code> nên <code>0.10 mol Ag⁺</code> bị khử hết trước (nhận <code>0.10 mol e</code>), sau đó đến <code>0.05 mol Cu²⁺</code> bị khử tạo <code>0.05 mol Cu</code>.', isTrue: true },
            { html: 'Tổng khối lượng kim loại bám lên bề mặt catot sau <code>9650 giây</code> là <code>14.0 g</code> (cho <code>Ag = 108, Cu = 64</code>).', isTrue: true },
            { html: 'Tại anot, ion <code>NO₃⁻</code> bị oxi hóa giải phóng khí <code>NO₂</code> màu nâu đỏ nên <code>pH</code> của dung dịch không thay đổi.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng:</b> <code>n<sub>e</sub> = (2.00 × 9650) ÷ 96500 = 0.200 mol</code>.<br/><b>b) Đúng &amp; c) Đúng:</b> Catot thu được <code>0.10 mol Ag (10.8 g)</code> + <code>0.05 mol Cu (3.2 g) = 14.0 g</code> kim loại.<br/><b>d) Sai:</b> Ion <code>NO₃⁻</code> không bị điện phân ở anot trong dung dịch nước; nước bị oxi hóa <code>2H₂O ⟶ O₂↑ + 4H⁺ + 4e</code> sinh ra <code>0.20 mol H⁺</code> làm <code>pH</code> giảm mạnh!'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'org',
          topicId: 405,
          subExam: 2,
          sourceTag: 'VChO Cacbohidrat',
          promptHtml: 'Xét cấu trúc vòng Haworth và tính chất hóa học của các cacbohidrat thông dụng: D-glucozơ, mantozơ (<code>α-Glc-(1→4)-Glc</code>) và saccarozơ (<code>α-Glc-(1→2)-β-Fru</code>). Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Trong dung dịch nước, cả D-glucozơ và mantozơ đều có hiện tượng <b>quay hỗ biến</b> (<i>mutarotation</i>) và đều cho kết tủa đỏ gạch <code>Cu₂O</code> khi đun nóng với thuốc thử Fehling / Tollens.', isTrue: true },
            { html: 'Phân tử saccarozơ không có tính khử và không có hiện tượng quay hỗ biến vì cả hai cacbon anome (<code>C1</code> của glucozơ và <code>C2</code> của fructozơ) đều đã bị khóa vào liên kết glicozit.', isTrue: true },
            { html: 'Khi metyl hóa hoàn toàn D-glucopiranozơ bằng <code>CH₃I / Ag₂O</code> dư rồi đun thủy phân sản phẩm trong dung dịch <code>HCl</code> loãng, toàn bộ cả 5 nhóm <code>–OCH₃</code> đều bị cắt trở lại thành D-glucozơ ban đầu.', isTrue: false },
            { html: 'Hai đồng phân <code>α-D-glucopiranozơ</code> và <code>β-D-glucopiranozơ</code> là một cặp đối quang (<i>enantiomers</i>) của nhau.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng &amp; b) Đúng.</b><br/><b>c) Sai:</b> 4 nhóm <code>–OCH₃</code> ở <code>C2, C3, C4, C6</code> là <b>ete thường</b> cực bền không bị thủy phân trong <code>HCl</code> loãng; chỉ duy nhất nhóm <code>–OCH₃</code> ở <code>C1</code> là liên kết <b>axetal (glicozit)</b> mới bị thủy phân trong axit loãng tạo <i>2,3,4,6-tetra-O-metyl-D-glucozơ</i>!<br/><b>d) Sai:</b> Hai anome <code>α</code> và <code>β</code> chỉ khác cấu hình tại duy nhất 1 tâm <code>C1</code> trong khi giữ nguyên cấu hình tại 4 tâm <code>C2, C3, C4, C5</code> nên chúng là <b>đồng phân đia (epime anome)</b> chứ không phải đối quang!'
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 8 (CẤP 4 — LỚP 11–12): MENDELEEV IMChO & ĐỈNH CAO IChO
       ---------------------------------------------------------------------- */
    {
      id: 'chem_exam_08',
      level: 4,
      sourceBadge: 'Mendeleev IMChO & IChO',
      title: 'Đề Thi Số 8 (Cấp 4): Olympiad Quốc Tế Mendeleev (IMChO) & Đỉnh Cao IChO',
      description: 'Thử thách chuẩn Olympiad Hóa học Quốc tế: Định tuổi đồng vị C-14, động học áp suất pha khí, phức chất CFSE, tách kim loại thủy luyện, giải trình tự peptit và phổ học đồng vị.',
      durationMinutes: 90,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'atom',
          topicId: 401,
          subExam: 3,
          sourceTag: 'IChO Competition',
          unit: 'năm',
          acceptedAnswers: ['7575'],
          tolerance: { value: 7575, relTol: 0.003, absTol: 8 },
          placeholder: 'Nhập tuổi mẫu cổ vật theo năm (VD: 7575)...',
          promptHtml: 'Một mảnh gỗ lấy từ con tàu đắm cổ đại có hoạt độ phóng xạ riêng của đồng vị cacbon <code>¹⁴C</code> (chu kỳ bán rã <code>t₁/₂ = 5730 năm</code>) chỉ còn bằng đúng <code>40.0%</code> so với hoạt độ phóng xạ riêng của mẫu gỗ tươi cùng loài đang sống (giả sử tỉ lệ <code>¹⁴C/¹²C</code> trong khí quyển không đổi). Tính tuổi <code>t</code> của mảnh gỗ cổ đại đó (theo đơn vị <code>năm</code>, làm tròn đến hàng đơn vị).',
          explanationHtml: 'Vì hoạt độ phóng xạ tỉ lệ thuận với số hạt nhân <code>¹⁴C</code> hiện còn (<code>A<sub>t</sub> ÷ A₀ = N<sub>t</sub> ÷ N₀ = 0.400</code>), áp dụng định luật phân rã bậc nhất: <code>t = (t₁/₂ ÷ ln 2) × ln(A₀ ÷ A<sub>t</sub>) = (5730 ÷ 0.693147) × ln(1 ÷ 0.400) = 8266.64 × 0.916291 = 7574.66 ≈ <b>7575 năm</b></code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'phys',
          topicId: 403,
          subExam: 4,
          sourceTag: 'Mendeleev IMChO',
          unit: 'phút',
          acceptedAnswers: ['30', '30.0', '30,0'],
          tolerance: { value: 30.0, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập thời gian theo phút (VD: 30)...',
          promptHtml: `Phản ứng nhiệt phân hoàn toàn chất khí <code>A</code> tuân theo động học bậc nhất: <code>A(k)</code> ${rxn('t°')} <code>2B(k) + C(k)</code> được thực hiện trong bình kín thể tích không đổi ở nhiệt độ <code>T</code> cố định. Tại <code>t = 0</code>, bình chỉ chứa khí <code>A</code> nguyên chất ở áp suất <code>P₀ = 200 kPa</code>. Sau <code>15.0 phút</code>, áp suất tổng cộng trong bình tăng lên đạt <code>P₁ = 400 kPa</code>. Tính thời gian <code>t₂</code> (tính từ <code>t = 0</code>, theo đơn vị <code>phút</code>) để áp suất tổng trong bình đạt <code>P₂ = 500 kPa</code>.`,
          explanationHtml: 'Gọi <code>x</code> là độ giảm áp suất của <code>A</code>: lúc đó <code>P<sub>A</sub> = P₀ − x</code>, <code>P<sub>B</sub> = 2x</code>, <code>P<sub>C</sub> = x</code> ⇒ Áp suất tổng <code>P = P₀ + 2x ⇒ x = (P − P₀) ÷ 2</code>! Tại <code>15.0 phút</code>: <code>x₁ = (400 − 200) ÷ 2 = 100 kPa ⇒ P<sub>A1</sub> = 200 − 100 = 100 kPa = ½ P₀</code>, vậy chu kỳ bán hủy chính bằng <code>t₁/₂ = 15.0 phút</code>! Khi <code>P₂ = 500 kPa</code>: <code>x₂ = (500 − 200) ÷ 2 = 150 kPa ⇒ P<sub>A2</sub> = 200 − 150 = 50 kPa = ¼ P₀</code> (qua đúng 2 chu kỳ bán hủy) ⇒ <code>t₂ = 2 × 15.0 = <b>30.0 phút</b></code>!'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'lab',
          topicId: 406,
          subExam: 3,
          sourceTag: 'IChO Preparatory',
          unit: '',
          acceptedAnswers: ['5'],
          placeholder: 'Nhập độ bất bão hòa DBE...',
          promptHtml: 'Hợp chất hữu cơ <code>Z</code> dùng làm tiền chất tổng hợp dược phẩm có công thức phân tử <code>C₉H₉BrO</code>. Trên phổ khối EI-MS, cụm ion phân tử cho hai vạch cường độ ngang nhau tại <code>m/z = 212</code> và <code>m/z = 214</code>; trên phổ hồng ngoại IR có đỉnh hấp thụ cacbonyl mạnh tại <code>1685 cm⁻¹</code>. Tính độ bất bão hòa <code>DBE</code> của hợp chất <code>C₉H₉BrO</code>.',
          explanationHtml: 'Áp dụng công thức độ bất bão hòa với <code>C = 9, H = 9, X(Br) = 1</code>: <code>DBE = 9 + 1 − (9 + 1) ÷ 2 = 10 − 5 = <b>5</b></code> (gồm 1 vòng benzen có <code>DBE = 4</code> + 1 nhóm <code>C=O</code> liên hợp vòng thơm tại <code>1685 cm⁻¹</code> có <code>DBE = 1</code>).'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'atom',
          topicId: 401,
          subExam: 4,
          sourceTag: 'Mendeleev Vòng 2',
          promptHtml: 'Trong các ion phức bát diện dưới đây (đều xét với phối tử trường mạnh, cấu hình spin thấp nếu có), cấu hình electron <code>3d</code> nào có độ lớn năng lượng bền hóa trường tinh thể <code>|CFSE|</code> tính theo đơn vị <code>Δ<sub>o</sub></code> (chưa trừ năng lượng ghép đôi <code>P</code>) đạt giá trị <b>cực đại bằng <code>2.4 Δ<sub>o</sub></code></b>?',
          options: [
            { key: 'A', html: '<code>[Cr(CN)₆]³⁻</code> (<code>Cr³⁺: 3d³</code>)' },
            { key: 'B', html: '<code>[Co(CN)₆]³⁻</code> (<code>Co³⁺: 3d⁶</code> spin thấp)' },
            { key: 'C', html: '<code>[Zn(NH₃)₆]²⁺</code> (<code>Zn²⁺: 3d¹⁰</code>)' },
            { key: 'D', html: '<code>[Mn(H₂O)₆]²⁺</code> (<code>Mn²⁺: 3d⁵</code> spin cao)' }
          ],
          correctOption: 'B',
          explanationHtml: 'Cấu hình <code>3d⁶</code> spin thấp (<b><code>[Co(CN)₆]³⁻</code></b>) điền tối đa 6 electron vào phân mức bền hóa <code>t₂g</code> và 0 electron ở phân mức phản bền hóa <code>e<sub>g</sub></code> (<code>t₂g⁶ e<sub>g⁰</sub></code>), đạt <code>|CFSE| = 6 × 0.4 Δ<sub>o</sub> = <b>2.4 Δ<sub>o</sub></b></code> cao nhất toàn dãy chuyển tiếp! (Trong khi <code>3d³</code> đạt <code>1.2 Δ<sub>o</sub></code>, còn <code>3d¹⁰</code> và <code>3d⁵</code> spin cao đều có <code>CFSE = 0</code>!).'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'analyt',
          topicId: 404,
          subExam: 2,
          sourceTag: 'IChO Analytical',
          promptHtml: 'Cho tích số tan ở <code>25 °C</code> của ba muối bạc halogenua: <code>K<sub>sp</sub>(AgCl) = 1.8 × 10⁻¹⁰</code>, <code>K<sub>sp</sub>(AgBr) = 5.0 × 10⁻¹³</code>, <code>K<sub>sp</sub>(AgI) = 8.5 × 10⁻¹⁷</code>; hằng số bền phức <code>[Ag(NH₃)₂]⁺</code> là <code>β₂ = 1.6 × 10⁷</code>, phức <code>[Ag(S₂O₃)₂]³⁻</code> là <code>β′₂ = 2.9 × 10¹³</code>, phức <code>[Ag(CN)₂]⁻</code> là <code>β″₂ = 1.0 × 10²¹</code>. Thuốc thử dùng để <b>rửa ảnh</b> (hòa tan tốt lớp <code>AgBr</code> chưa bị ánh sáng chiếu trên phim ảnh mà không độc hại chết người như xianua) là:',
          options: [
            { key: 'A', html: 'Dung dịch <code>NH₃ 0.10 M</code> loãng' },
            { key: 'B', html: 'Dung dịch natri thiosunfat <code>Na₂S₂O₃</code>' },
            { key: 'C', html: 'Dung dịch <code>HNO₃</code> loãng' },
            { key: 'D', html: 'Dung dịch <code>NaCl</code> bão hòa' }
          ],
          correctOption: 'B',
          explanationHtml: 'Với <code>AgBr</code>: trong <code>NH₃</code> có <code>K = K<sub>sp</sub>·β₂ = 8.0 × 10⁻⁶ ≪ 1</code> (hầu như không tan trong <code>NH₃</code> loãng); còn với <b><code>Na₂S₂O₃</code></b> có hằng số cân bằng hòa tan <code>K = K<sub>sp</sub>·β′₂ = (5.0×10⁻¹³)(2.9×10¹³) = 14.5 &gt; 1</code> nên hòa tan hoàn toàn <code>AgBr</code> tạo phức bền <code>[Ag(S₂O₃)₂]³⁻</code> rất an toàn!'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'lab',
          topicId: 406,
          subExam: 2,
          sourceTag: 'IChO Spectroscopy',
          promptHtml: 'Một dẫn xuất polihalogen của metan cho cụm vạch ion phân tử trên phổ khối EI-MS gồm 4 vạch cách nhau 2 đơn vị khối lượng <code>M : (M + 2) : (M + 4) : (M + 6)</code> có tỉ lệ cường độ tương đối xấp xỉ <code>27 : 27 : 9 : 1</code>. Hợp chất đó là:',
          options: [
            { key: 'A', html: '<code>CHBr₃</code> (bromoform)' },
            { key: 'B', html: '<code>CHCl₃</code> (cloroform)' },
            { key: 'C', html: '<code>CCl₄</code> (cacbon tetraclorua)' },
            { key: 'D', html: '<code>CHBr₂Cl</code> (đibromoclometan)' }
          ],
          correctOption: 'B',
          explanationHtml: 'Nhận diện hằng đẳng thức lập phương từ đa thức sinh đồng vị của Clo (<code>³⁵Cl : ³⁷Cl = 3 : 1</code>): <code>(3 + 1x)³ = 27 + 27x + 9x² + 1x³</code> ⇒ Phân tử chứa đúng <b>3 nguyên tử Clo</b> và 0 nguyên tử Brom, chính là <b><code>CHCl₃</code></b>! (Trong khi <code>CHBr₃</code> có tỉ lệ <code>(1+x)³ = 1 : 3 : 3 : 1</code>).'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'org',
          topicId: 405,
          subExam: 1,
          sourceTag: 'IChO Biochemistry',
          promptHtml: 'Một pentapeptit mạch hở <code>P</code> tạo bởi 5 gốc α-amino axit khác nhau gồm <code>Ala, Gly, Phe, Lys, Met</code>. Biết: (i) Thoái phân Edman cho <code>Ala</code>; (ii) Cắt bằng tác nhân <code>CNBr</code> (chỉ cắt đặc hiệu liên kết peptit ở phía đầu C của <code>Met</code>) không làm đứt mạch <code>P</code> mà chỉ chuyển hóa gốc <code>Met</code> thành homoserin lacton ở nguyên một chuỗi 5 gốc; (iii) Cắt bằng Trypsin thu được một đipeptit và một tripeptit; (iv) Cắt bằng Chymotrypsin thu được một tripeptit chứa <code>Ala</code> và một đipeptit chứa <code>Met</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Amino axit nằm ở đầu N (vị trí số 1) là <code>Ala</code> và amino axit nằm ở đầu C cuối cùng (vị trí số 5) là <code>Met</code>.', isTrue: true },
            { html: 'Gốc <code>Phe</code> bắt buộc nằm ở vị trí số 3 tính từ đầu N.', isTrue: true },
            { html: 'Gốc <code>Lys</code> nằm ở vị trí số 4 tính từ đầu N.', isTrue: false },
            { html: 'Trình tự duy nhất của pentapeptit <code>P</code> từ đầu N đến đầu C là <code>Ala–Lys–Phe–Gly–Met</code>.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng:</b> Edman cho <code>#1 = Ala</code>; <code>CNBr</code> không cắt ra mảnh thứ hai chứng tỏ phía sau <code>Met</code> không còn liên kết peptit ⇒ <code>#5 = Met</code>!<br/><b>b) Đúng:</b> Chymotrypsin cắt sau <code>Phe</code> cho mảnh tripeptit đầu chứa <code>Ala</code> (<code>[1]–[2]–[3]</code>) và mảnh đipeptit cuối (<code>[4]–[5]</code>) ⇒ <code>#3 = Phe</code>.<br/><b>c) Sai &amp; d) Đúng:</b> Trypsin cắt sau <code>Lys</code> cho mảnh 2 + mảnh 3 (tức cắt sau ô <code>#2</code> hoặc ô <code>#3</code>, mà ô <code>#3</code> đã là <code>Phe</code>!) ⇒ Bắt buộc <code>#2 = Lys</code>, còn lại <code>#4 = Gly</code> ⇒ Trình tự duy nhất là <b><code>Ala–Lys–Phe–Gly–Met</code></b>!'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'phys',
          topicId: 403,
          subExam: 3,
          sourceTag: 'IChO Enzyme Kinetics',
          promptHtml: 'Xét một phản ứng sinh hóa xúc tác bởi enzyme tuân theo phương trình động học Michaelis–Menten <code>v₀ = V<sub>max</sub> · [S] ÷ (K<sub>M</sub> + [S])</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Ở vùng nồng độ cơ chất rất thấp (<code>[S] ≪ K<sub>M</sub></code>), tốc độ ban đầu <code>v₀ ≈ (V<sub>max</sub> / K<sub>M</sub>) · [S]</code> tuân theo động học bậc nhất đối với cơ chất <code>S</code>.', isTrue: true },
            { html: 'Ở vùng nồng độ cơ chất rất cao gây bão hòa tâm hoạt động (<code>[S] ≫ K<sub>M</sub></code>), phản ứng chuyển sang động học <b>bậc không</b> đối với <code>S</code> (<code>v₀ ≈ V<sub>max</sub></code> không tăng thêm dù tiếp tục thêm <code>S</code>).', isTrue: true },
            { html: 'Hằng số Michaelis <code>K<sub>M</sub></code> có giá trị bằng đúng nồng độ cơ chất <code>[S]</code> tại đó tốc độ phản ứng đạt <code>50% V<sub>max</sub></code>, và phụ thuộc tuyến tính vào tổng nồng độ enzyme <code>[E]₀</code>.', isTrue: false },
            { html: 'Khi thêm một chất <b>ức chế cạnh tranh</b> (<i>competitive inhibitor</i> tranh chỗ gắn vào tâm hoạt động tự do <code>E</code>), giá trị <code>V<sub>max</sub></code> giữ nguyên không đổi nhưng giá trị biểu kiến <code>K<sub>M,app</sub></code> tăng lên.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng, b) Đúng, d) Đúng.</b><br/><b>c) Sai ở vế sau:</b> <code>K<sub>M</sub> = (k₋₁ + k₂) ÷ k₁</code> đúng là nồng độ <code>[S]</code> cho <code>v₀ = ½ V<sub>max</sub></code>, nhưng nó là hằng số bản chất của cặp enzyme – cơ chất, <b>hoàn toàn không phụ thuộc</b> vào nồng độ enzyme <code>[E]₀</code> (chỉ có <code>V<sub>max</sub> = k₂[E]₀</code> mới tỉ lệ thuận với <code>[E]₀</code>!).'
        }
      ]
    }
  ];

  /* ========================================================================
     PHẦN 2: 8 BỘ SINH BÀI TẬP BIẾN SỐ ĐỘNG (PARAMETRIC DRILL GENERATORS)
     Phủ 8 chuyên đề trọng tâm xuyên suốt 4 Cấp độ: 101, 103, 203, 204, 302, 303, 402, 403
     ======================================================================== */
  window.PARAMETRIC_DRILL_GENERATORS = {
    // 101: Nguyên tử khối trung bình từ phổ đồng vị
    101: function (rng) {
      const elements = [
        { sym: 'Cu', name: 'Đồng', a1: 63, a2: 65, p1Min: 65, p1Max: 75 },
        { sym: 'Cl', name: 'Clo', a1: 35, a2: 37, p1Min: 70, p1Max: 80 },
        { sym: 'Br', name: 'Brom', a1: 79, a2: 81, p1Min: 46, p1Max: 55 },
        { sym: 'Ag', name: 'Bạc', a1: 107, a2: 109, p1Min: 48, p1Max: 56 }
      ];
      const el = rng.pick(elements);
      const p1 = rng.int(el.p1Min, el.p1Max);
      const p2 = 100 - p1;
      const avg = (el.a1 * p1 + el.a2 * p2) / 100;
      const ansStr = avg.toFixed(2);
      return {
        title: `Tính Nguyên Tử Khối Trung Bình Mẫu ${el.name} (${el.sym})`,
        statementHtml: `Phân tích phổ khối một mẫu khoáng vật chứa nguyên tố <b>${el.name} (<code>${el.sym}</code>)</b> thu được hai đồng vị bền là <code><sup>${el.a1}</sup>${el.sym}</code> (chiếm <code>${p1}%</code> số nguyên tử) và <code><sup>${el.a2}</sup>${el.sym}</code> (chiếm <code>${p2}%</code> số nguyên tử). Tính nguyên tử khối trung bình <code>A̅</code> của mẫu ${el.name} trên (lấy chính xác đến 2 chữ số thập phân).`,
        unit: '',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: avg, relTol: 0.002, absTol: 0.015 },
        answerDisplay: ansStr,
        hintHtml: `Áp dụng công thức trung bình cộng gia quyền theo phần trăm số nguyên tử: <code>A̅ = (${el.a1} × ${p1} + ${el.a2} × ${p2}) ÷ 100</code>.`,
        solutionHtml: `<p>Thay số vào công thức nguyên tử khối trung bình:</p><div class="math-block"><code>A̅(${el.sym})</code> = ${frac(`${el.a1} × ${p1} + ${el.a2} × ${p2}`, '100')} = ${frac(String(el.a1 * p1 + el.a2 * p2), '100')} = <b>${ansStr}</b></div>`
      };
    },

    // 103: Quy tắc đường chéo pha trộn dung dịch
    103: function (rng) {
      const c1 = rng.pick([8, 10, 12, 15]);
      const gap1 = rng.pick([5, 6, 8, 10]);
      const cTarget = c1 + gap1;
      const ratioIdx = rng.pick([1, 2]);
      const gap2 = gap1 * ratioIdx;
      const c2 = cTarget + gap2;
      const m1 = rng.pick([120, 150, 180, 200, 240, 300]);
      const m2 = (m1 * gap1) / gap2;
      const ansStr = Number.isInteger(m2) ? String(m2) : m2.toFixed(1);
      return {
        title: 'Pha Trộn Dung Dịch Theo Quy Tắc Đường Chéo',
        statementHtml: `Cần trộn thêm bao nhiêu gam dung dịch <code>NaCl ${c2}%</code> vào <code>${m1} g</code> dung dịch <code>NaCl ${c1}%</code> để thu được dung dịch mới có nồng độ đúng bằng <code>${cTarget}%</code>?`,
        unit: 'g',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: m2, relTol: 0.004, absTol: 0.1 },
        answerDisplay: ansStr,
        hintHtml: `Dùng sơ đồ đường chéo: <code>m₁ ÷ m₂ = (${c2} − ${cTarget}) ÷ (${cTarget} − ${c1}) = ${gap2} ÷ ${gap1}</code>.`,
        solutionHtml: `<p>Theo bảo toàn khối lượng chất tan (quy tắc đường chéo quanh nồng độ đích <code>${cTarget}%</code>):</p><div class="math-block">${frac('m₁', 'm₂')} = ${frac(`${c2} − ${cTarget}`, `${cTarget} − ${c1}`)} = ${frac(String(gap2), String(gap1))} ⇒ <code>m₂</code> = ${m1} × ${frac(String(gap1), String(gap2))} = <b>${ansStr} g</b></div>`
      };
    },

    // 203: Đồ thị sục CO2 vào hỗn hợp NaOH + Ca(OH)2
    203: function (rng) {
      const nNa = +(rng.int(1, 3) * 0.10).toFixed(2);
      const nCa = +(rng.int(2, 4) * 0.10).toFixed(2);
      const nOH = +(nNa + 2 * nCa).toFixed(2);
      // Chọn nCO2 nằm trong miền (nNa + nCa, nOH) để kết tủa đang tan một phần
      const nPpt = +(rng.int(1, Math.round(nCa * 10) - 1) * 0.10).toFixed(2);
      const nCO2 = +(nOH - nPpt).toFixed(2);
      const mPpt = +(nPpt * 100).toFixed(1);
      const ansStr = Number.isInteger(mPpt) ? String(mPpt) : mPpt.toFixed(1);
      return {
        title: 'Định Lượng Kết Tủa Sục CO₂ Vào Hỗn Hợp NaOH + Ca(OH)₂',
        statementHtml: `Sục từ từ đến hết <code>${nCO2.toFixed(2)} mol</code> khí <code>CO₂</code> vào dung dịch chứa đồng thời <code>${nNa.toFixed(2)} mol NaOH</code> và <code>${nCa.toFixed(2)} mol Ca(OH)₂</code>. Cho <code>Ca = 40, C = 12, O = 16</code>. Tính khối lượng kết tủa <code>CaCO₃</code> thu được sau khi phản ứng kết thúc.`,
        unit: 'g',
        acceptedAnswers: [ansStr, mPpt.toFixed(1)],
        tolerance: { value: mPpt, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Tính tổng <code>n(OH⁻) = ${nNa.toFixed(2)} + 2×${nCa.toFixed(2)} = ${nOH.toFixed(2)} mol</code>. Kiểm tra tỉ số <code>1 &lt; n(OH⁻)/n(CO₂) &lt; 2 ⇒ n(CO₃²⁻) = n(OH⁻) − n(CO₂)</code> rồi so với <code>n(Ca²⁺)</code>.`,
        solutionHtml: `<p>Tổng <code>n(OH⁻) = ${nOH.toFixed(2)} mol</code>. Vì <code>1 &lt; ${nOH.toFixed(2)} ÷ ${nCO2.toFixed(2)} &lt; 2</code> nên phản ứng tạo hai muối với:</p><div class="math-block"><code>n(CO₃²⁻) = n(OH⁻) − n(CO₂)</code> = ${nOH.toFixed(2)} − ${nCO2.toFixed(2)} = ${nPpt.toFixed(2)} mol &lt; <code>n(Ca²⁺)</code> (${nCa.toFixed(2)} mol)</div><p>Vậy <code>n(CaCO₃↓) = ${nPpt.toFixed(2)} mol ⇒ m = ${nPpt.toFixed(2)} × 100 = <b>${ansStr} g</b></code>.</p>`
      };
    },

    // 204: Đồ thị nhỏ OH- vào H+ và Al3+
    204: function (rng) {
      const nH = +(rng.int(1, 3) * 0.05).toFixed(2);
      const nAl = +(rng.int(2, 4) * 0.05).toFixed(2);
      const nPpt = +(rng.int(1, Math.round(nAl / 0.05) - 1) * 0.05).toFixed(2);
      const nOH = +(nH + 4 * nAl - nPpt).toFixed(2);
      const mPpt = +(nPpt * 78).toFixed(2);
      const ansStr = mPpt.toFixed(2).replace(/\.00$/, '');
      return {
        title: 'Đồ Thị Kết Tủa Lưỡng Tính Al(OH)₃ Trong Dung Dịch H⁺ + Al³⁺',
        statementHtml: `Nhỏ từ từ dung dịch chứa đúng <code>${nOH.toFixed(2)} mol NaOH</code> vào cốc dung dịch chứa <code>${nH.toFixed(2)} mol HCl</code> và <code>${nAl.toFixed(2)} mol AlCl₃</code>, khuấy đều đến phản ứng hoàn toàn. Cho <code>Al = 27, O = 16, H = 1</code>. Tính khối lượng kết tủa <code>Al(OH)₃</code> thu được.`,
        unit: 'g',
        acceptedAnswers: [ansStr, mPpt.toFixed(2), ansStr.replace('.', ',')],
        tolerance: { value: mPpt, relTol: 0.005, absTol: 0.04 },
        answerDisplay: ansStr,
        hintHtml: `Khấu trừ <code>${nH.toFixed(2)} mol OH⁻</code> trung hòa <code>HCl</code> trước. Với lượng <code>OH⁻</code> còn lại nằm trong khoảng <code>(3n<sub>Al</sub>, 4n<sub>Al</sub>)</code>, dùng công thức nhánh giảm: <code>n↓ = 4·n(Al³⁺) − n(OH⁻ còn)</code>.`,
        solutionHtml: `<p>Sau khi trung hòa <code>${nH.toFixed(2)} mol H⁺</code>, lượng <code>OH⁻</code> tác dụng với <code>Al³⁺</code> còn <code>${(nOH - nH).toFixed(2)} mol</code> (lớn hơn <code>3 × ${nAl.toFixed(2)} = ${(3 * nAl).toFixed(2)} mol</code> nên kết tủa đã tan một phần):</p><div class="math-block"><code>n(Al(OH)₃↓)</code> = 4 × ${nAl.toFixed(2)} − ${(nOH - nH).toFixed(2)} = ${nPpt.toFixed(2)} mol ⇒ <code>m</code> = ${nPpt.toFixed(2)} × 78 = <b>${ansStr} g</b></div>`
      };
    },

    // 302: Bảo toàn electron quy đổi Fe + O + HNO3
    302: function (rng) {
      const nFe = +(rng.int(2, 6) * 0.10).toFixed(2);
      const mFe = +(nFe * 56).toFixed(2);
      const nNO = +(rng.int(1, Math.round(nFe * 10) - 1) * 0.05).toFixed(2);
      const vNO = +(nNO * 24.79).toFixed(3);
      const nO = +((3 * nFe - 3 * nNO) / 2).toFixed(3);
      const mX = +(mFe + nO * 16).toFixed(2);
      const ansStr = mX.toFixed(2).replace(/0$/, '');
      return {
        title: 'Quy Đổi Nguyên Tử Hỗn Hợp Sắt & Oxit Sắt Với HNO₃ Dư',
        statementHtml: `Đốt nóng <code>${mFe} g</code> bột sắt (<code>Fe = 56</code>) trong không khí thu được <code>m gam</code> hỗn hợp rắn <code>X</code> gồm <code>Fe, FeO, Fe₃O₄, Fe₂O₃</code>. Hòa tan hết <code>X</code> bằng dung dịch <code>HNO₃</code> loãng dư thu được muối <code>Fe(NO₃)₃</code> và <code>${vNO} L</code> khí <code>NO</code> duy nhất ở đkc (<code>24.79 L/mol</code>). Cho <code>O = 16</code>. Tính khối lượng <code>m</code> của hỗn hợp <code>X</code>.`,
        unit: 'g',
        acceptedAnswers: [ansStr, mX.toFixed(2), ansStr.replace('.', ',')],
        tolerance: { value: mX, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Quy đổi <code>X</code> thành <code>${nFe.toFixed(2)} mol Fe</code> và <code>x mol O</code>. Áp dụng bảo toàn electron toàn trình: <code>3·n(Fe) = 2·x + 3·n(NO)</code> với <code>n(NO) = ${nNO.toFixed(2)} mol</code>.`,
        solutionHtml: `<p>Ta có <code>n(Fe) = ${mFe} ÷ 56 = ${nFe.toFixed(2)} mol</code> và <code>n(NO) = ${vNO} ÷ 24.79 = ${nNO.toFixed(2)} mol</code>. Bảo toàn electron:</p><div class="math-block">3 × ${nFe.toFixed(2)} = 2 · <code>n(O)</code> + 3 × ${nNO.toFixed(2)} ⇒ <code>n(O)</code> = ${nO} mol</div><p>Khối lượng hỗn hợp <code>X</code>: <code>m = ${mFe} + ${nO} × 16 = <b>${ansStr} g</b></code>.</p>`
      };
    },

    // 303: Dung dịch đệm Henderson-Hasselbalch
    303: function (rng) {
      const buffers = [
        { ha: 'CH₃COOH', naa: 'CH₃COONa', pka: 4.76 },
        { ha: 'HCOOH', naa: 'HCOONa', pka: 3.75 },
        { ha: 'NaH₂PO₄', naa: 'Na₂HPO₄', pka: 7.20 }
      ];
      const bf = rng.pick(buffers);
      const nAcid = +(rng.int(3, 6) * 0.05).toFixed(2);
      const nBase = +(rng.int(3, 6) * 0.05).toFixed(2);
      const nAdd = +(rng.int(1, 2) * 0.025).toFixed(3);
      const newAcid = nAcid - nAdd;
      const newBase = nBase + nAdd;
      const ph = bf.pka + Math.log10(newBase / newAcid);
      const ansStr = ph.toFixed(2);
      return {
        title: `Tính pH Hệ Đệm ${bf.ha} / ${bf.naa} Sau Khi Thêm NaOH`,
        statementHtml: `Một dung dịch đệm thể tích <code>1.00 L</code> ở <code>25 °C</code> chứa <code>${nAcid.toFixed(2)} mol ${bf.ha}</code> (<code>pKₐ = ${bf.pka.toFixed(2)}</code>) và <code>${nBase.toFixed(2)} mol ${bf.naa}</code>. Hòa tan thêm <code>${nAdd.toFixed(3)} mol NaOH</code> rắn vào bình (thể tích không đổi). Tính <code>pH</code> của dung dịch thu được (làm tròn đến 2 chữ số thập phân).`,
        unit: '',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: ph, relTol: 0.004, absTol: 0.02 },
        answerDisplay: ansStr,
        hintHtml: `Giải phản ứng trung hòa trước: <code>n(Axit mới) = ${nAcid.toFixed(2)} − ${nAdd.toFixed(3)} = ${newAcid.toFixed(3)} mol</code>; <code>n(Bazơ mới) = ${nBase.toFixed(2)} + ${nAdd.toFixed(3)} = ${newBase.toFixed(3)} mol</code>, rồi thay vào phương trình Henderson–Hasselbalch.`,
        solutionHtml: `<p>Sau phản ứng một chiều với <code>${nAdd.toFixed(3)} mol OH⁻</code>, nồng độ mới là <code>[Axit] = ${newAcid.toFixed(3)} M</code> và <code>[Bazơ] = ${newBase.toFixed(3)} M</code>:</p><div class="math-block"><code>pH</code> = ${bf.pka.toFixed(2)} + log₁₀${frac(newBase.toFixed(3), newAcid.toFixed(3))} = <b>${ansStr}</b></div>`
      };
    },

    // 402: Điện phân hỗn hợp CuSO4 + NaCl theo thời gian t
    402: function (rng) {
      const nCu = +(rng.int(2, 4) * 0.05).toFixed(2); // 0.10..0.20
      const nNaCl = +(rng.int(2, 5) * 0.06).toFixed(2); // 0.12..0.30
      const ne = +(rng.int(5, 8) * 0.10).toFixed(2); // 0.50..0.80 (> 2*nCu and > nNaCl)
      const I = 5.0;
      const tSec = Math.round((ne * 96500) / I);
      const mCu = nCu * 64;
      const mH2 = ((ne - 2 * nCu) / 2) * 2;
      const mCl2 = (nNaCl / 2) * 71;
      const mO2 = ((ne - nNaCl) / 4) * 32;
      const dm = +(mCu + mH2 + mCl2 + mO2).toFixed(2);
      const ansStr = dm.toFixed(2).replace(/\.00$/, '');
      return {
        title: 'Độ Giảm Khối Lượng Dung Dịch Điện Phân Hỗn Hợp CuSO₄ + NaCl',
        statementHtml: `Điện phân (điện cực trơ, màng ngăn xốp, hiệu suất <code>100%</code>) dung dịch chứa <code>${nCu.toFixed(2)} mol CuSO₄</code> và <code>${nNaCl.toFixed(2)} mol NaCl</code> bằng dòng điện <code>I = 5.00 A</code> trong thời gian <code>t = ${tSec} giây</code> (<code>F = 96500 C/mol</code>; <code>Cu = 64, Cl = 35.5, O = 16, H = 1</code>). Tính độ giảm khối lượng <code>Δm</code> của dung dịch.`,
        unit: 'g',
        acceptedAnswers: [ansStr, dm.toFixed(2), ansStr.replace('.', ',')],
        tolerance: { value: dm, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Tính tổng số mol electron <code>n<sub>e</sub> = (5.00 × ${tSec}) ÷ 96500 = ${ne.toFixed(2)} mol</code>. Phân bổ riêng tại Catot (ra <code>Cu</code> + <code>H₂</code>) và Anot (ra <code>Cl₂</code> + <code>O₂</code> với <code>4e / 1 O₂</code>).`,
        solutionHtml: `<p>Tổng electron trao đổi: <code>n<sub>e</sub> = ${ne.toFixed(2)} mol</code>.</p><ul><li><b>Catot (−):</b> <code>${nCu.toFixed(2)} mol Cu</code> (<code>${mCu.toFixed(2)} g</code>, tốn <code>${(2 * nCu).toFixed(2)} mol e</code>) + <code>${((ne - 2 * nCu) / 2).toFixed(3)} mol H₂</code> (<code>${mH2.toFixed(2)} g</code>).</li><li><b>Anot (+):</b> <code>${(nNaCl / 2).toFixed(2)} mol Cl₂</code> (<code>${mCl2.toFixed(2)} g</code>, tốn <code>${nNaCl.toFixed(2)} mol e</code>) + <code>${((ne - nNaCl) / 4).toFixed(3)} mol O₂</code> (<code>${mO2.toFixed(2)} g</code>).</li></ul><div class="math-block"><code>Δm</code> = ${mCu.toFixed(2)} + ${mH2.toFixed(2)} + ${mCl2.toFixed(2)} + ${mO2.toFixed(2)} = <b>${ansStr} g</b></div>`
      };
    },

    // 403: Động học Arrhenius xác định Ea
    403: function (rng) {
      const T1 = rng.pick([290, 300, 310]);
      const T2 = T1 + rng.pick([15, 20, 25]);
      const ratio = rng.pick([2.5, 3.0, 3.5, 4.0, 4.5]);
      const k1 = rng.pick([0.080, 0.100, 0.120, 0.150]);
      const k2 = +(k1 * ratio).toFixed(4);
      const ea = (8.314 * Math.log(k2 / k1) * T1 * T2) / ((T2 - T1) * 1000);
      const ansStr = ea.toFixed(1);
      return {
        title: 'Xác Định Năng Lượng Hoạt Hóa Theo Phương Trình Arrhenius',
        statementHtml: `Một phản ứng hóa học có hằng số tốc độ ở <code>T₁ = ${T1} K</code> là <code>k₁ = ${k1.toFixed(3)} s⁻¹</code> và khi tăng nhiệt độ lên <code>T₂ = ${T2} K</code> thì hằng số tốc độ đạt <code>k₂ = ${k2} s⁻¹</code>. Cho <code>R = 8.314 J/(mol·K)</code>. Tính năng lượng hoạt hóa <code>E<sub>a</sub></code> của phản ứng (theo <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân).`,
        unit: 'kJ/mol',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: ea, relTol: 0.006, absTol: 0.25 },
        answerDisplay: ansStr,
        hintHtml: `Áp dụng công thức <code>E<sub>a</sub> = [R · T₁ · T₂ ÷ (T₂ − T₁)] · ln(k₂ ÷ k₁)</code> rồi chia cho <code>1000</code> để đổi từ <code>J/mol</code> sang <code>kJ/mol</code>.`,
        solutionHtml: `<p>Tỉ số tốc độ <code>k₂ ÷ k₁ = ${(k2 / k1).toFixed(2)}</code>. Thay vào phương trình Arrhenius:</p><div class="math-block"><code>E<sub>a</sub></code> = ${frac(`8.314 × ${T1} × ${T2}`, `${T2} − ${T1}`)} × ln(${(k2 / k1).toFixed(2)}) × 10⁻³ = <b>${ansStr} kJ/mol</b></div>`
      };
    }
  };
})();
