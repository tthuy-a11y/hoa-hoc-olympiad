/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — 12 BỘ ĐỀ THI TUYỂN CHỌN ĐA CẤP ĐỘ (96 CÂU HỎI)
   & HỆ THỐNG SINH PHIẾU LUYỆN BIẾN SỐ ĐỘNG (32 PARAMETRIC DRILL GENERATORS)
   ========================================================================== */

(function () {
  const frac = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const rxn = (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⟶</span></span>`;
  const eqRxn = (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⇌</span></span>`;

  /* ========================================================================
     PHẦN 1: 12 BỘ ĐỀ THI HÓA HỌC TUẦN TỰ THEO CẤP ĐỘ (3 ĐỀ / CẤP ĐỘ × 4 CẤP ĐỘ)
     Mỗi bộ đề gồm 8 câu theo cấu trúc đề thi Olympiad 3 phần tăng dần độ khó:
       • Phần I  (Câu 1 – Câu 3): Trắc nghiệm 4 phương án (mcq — 3 × 1.0 = 3.0 điểm)
       • Phần II (Câu 4 – Câu 5): Đúng / Sai 4 mệnh đề a–b–c–d (tf4 — 2 × 2.0 = 4.0 điểm)
       • Phần III(Câu 6 – Câu 8): Tính toán định lượng trả lời ngắn (short — 3 × 1.0 = 3.0 điểm)
     Tổng điểm chuẩn mỗi đề: 10.0 điểm
     ======================================================================== */
  window.EXAM_SETS_DATA = [
    /* ----------------------------------------------------------------------
       ĐỀ SỐ 1 (CẤP 1 — LỚP 6–7): KHTN NÂNG CAO & VANDA SCIENCE JUNIOR
       ---------------------------------------------------------------------- */
    {
      id: "chem_exam_01",
      level: 1,
      sourceBadge: "KHTN & Vanda Science Jr",
      title: "Đề Thi Số 1 (Cấp 1): Khám Phá Hóa Học Thực Nghiệm KHTN & Vanda Junior",
      subtitle: "Nhiệt hòa tan & ngưng tụ ẩm, tỉ lệ đốt cháy hiđrocacbon, hệ số lưu sắc ký Rf, cấu trúc đồng vị bền, kỹ thuật tách chất, bảo toàn khối lượng và pha trộn dung dịch.",
      description: "Đánh giá tư duy nền tảng Lớp 6–7 về hạt cơ bản trong nguyên tử, định luật bảo toàn khối lượng, pha trộn dung dịch và các phương pháp tách chất trong phòng thí nghiệm.",
      durationMinutes: 45,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "phys",
          topicId: 104,
          subExam: 1,
          sourceTag: "Vanda Science",
          promptHtml: `Khi hòa tan viên sủi hoặc túi chườm lạnh chứa muối amoni nitrat (<code>NH₄NO₃</code>) vào cốc nước ở <code>25 °C</code>, nhiệt kế cắm trong cốc chỉ nhiệt độ giảm nhanh xuống <code>14 °C</code> và thành ngoài cốc đọng sương mờ. Phát biểu nào sau đây mô tả <b>đúng</b> bản chất quá trình trên?`,
          options: [
            { key: "A", html: `Quá trình tỏa nhiệt ra môi trường xung quanh nên nước trong cốc nóng lên rồi bay hơi.` },
            { key: "B", html: `Quá trình thu nhiệt từ chính phần nước trong cốc và không khí quanh thành cốc làm hơi nước ngoài không khí ngưng tụ.` },
            { key: "C", html: `Muối <code>NH₄NO₃</code> phản ứng hóa học với thủy tinh tạo ra nước bám bên ngoài thành cốc.` },
            { key: "D", html: `Tổng năng lượng của hệ dung dịch sau khi hòa tan thấp hơn tổng năng lượng trước khi hòa tan.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Quá trình hòa tan muối ion <code>NH₄NO₃</code> vào nước gồm hai giai đoạn năng lượng ngược dấu: (i) phá vỡ mạng lưới tinh thể ion <code>NH₄⁺</code> và <code>NO₃⁻</code> (thu năng lượng <code>ΔH<sub>mạng</sub> &gt; 0</code>) và (ii) hiđrat hóa các ion tự do bởi các phân tử nước phân cực (tỏa năng lượng <code>ΔH<sub>hiđrat</sub> &lt; 0</code>). Với <code>NH₄NO₃</code>, năng lượng phá vỡ mạng tinh thể lớn hơn năng lượng hiđrat hóa (<code>|ΔH<sub>mạng</sub>| &gt; |ΔH<sub>hiđrat</sub>|</code>), nên tổng biến thiên enthalpy hòa tan dương (<code>ΔH<sub>hòa tan</sub> ≈ +25.7 kJ/mol &gt; 0</code> — <b>quá trình thu nhiệt</b>):</p><div class="math-block"><code>NH₄NO₃(r) + H₂O(l)</code> ${rxn("thu nhiệt, ΔH &gt; 0")} <code>NH₄⁺(aq) + NO₃⁻(aq)</code> &nbsp;⇒&nbsp; <code>t<sub>dd</sub></code> hạ từ <code>25 °C</code> xuống <code>14 °C</code></div><p>Khi hệ thu nhiệt trực tiếp từ chính khối nước trong cốc và thành thủy tinh, mặt ngoài thành cốc hạ xuống tới <code>14 °C</code> (thấp hơn nhiệt độ điểm sương của không khí ẩm trong phòng), làm hơi nước trong không khí tiếp xúc với mặt ngoài cốc bị lạnh đột ngột và ngưng tụ thành lớp sương nước li ti.</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Nếu là quá trình tỏa nhiệt ra môi trường (như hòa tan <code>NaOH</code> rắn hoặc <code>H₂SO₄</code> đặc) thì chính khối dung dịch trong cốc nhận nhiệt đầu tiên nên nhiệt kế phải chỉ nhiệt độ <b>tăng lên cao hơn <code>25 °C</code></b> chứ không thể giảm xuống <code>14 °C</code>.</li><li><b>Phương án B (ĐÚNG):</b> Giải thích chính xác cả hai hiện tượng thực nghiệm: dung dịch lạnh đi do quá trình hòa tan thu nhiệt từ nước và không khí quanh cốc, kéo nhiệt độ thành ngoài xuống dưới điểm sương gây ngưng tụ hơi nước từ không khí.</li><li><b>Phương án C (SAI):</b> Thành cốc thủy tinh (cấu tạo từ mạng silicat – <code>SiO₂</code>) hoàn toàn trơ với dung dịch <code>NH₄NO₃</code> ở nhiệt độ phòng và không thấm nước; lớp sương ngoài thành cốc là hiện tượng vật lí (ngưng tụ ẩm khí quyển), không phải sản phẩm phản ứng hóa học.</li><li><b>Phương án D (SAI):</b> Do quá trình thu nhiệt (<code>ΔH &gt; 0</code>), hệ chất tan + dung môi đã hấp thụ nhiệt năng xung quanh để chuyển hóa thành thế năng hóa học của các ion phân tán, nên enthalpy (năng lượng hóa học) của hệ sau hòa tan <b>cao hơn</b> trước khi hòa tan ở cùng nhiệt độ chuẩn.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "org",
          topicId: 105,
          subExam: 1,
          sourceTag: "IJSO Junior",
          promptHtml: `Đốt cháy hoàn toàn một hiđrocacbon khí <code>X</code> (chỉ gồm hai nguyên tố <code>C</code> và <code>H</code>) trong khí oxy dư thu được tỉ lệ số mol sản phẩm cháy là <code>n(CO₂) : n(H₂O) = 1 : 2</code>. Công thức phân tử của khí <code>X</code> là:`,
          options: [
            { key: "A", html: `<code>CH₄</code> (khí metan)` },
            { key: "B", html: `<code>C₂H₄</code> (khí etilen)` },
            { key: "C", html: `<code>C₂H₆</code> (khí etan)` },
            { key: "D", html: `<code>C₃H₈</code> (khí propan)` }
          ],
          correctOption: "A",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Gọi công thức phân tử của hiđrocacbon khí <code>X</code> là <code>C<sub>x</sub>H<sub>y</sub></code> (với <code>x, y</code> nguyên dương và thỏa mãn bất đẳng thức hóa trị bão hòa tối đa của cacbon: <code>y ≤ 2x + 2</code>). Khi đốt cháy hoàn toàn <code>X</code> trong khí <code>O₂</code> dư theo phương trình tổng quát <code>C<sub>x</sub>H<sub>y</sub> + (x + y/4)O₂</code> ${rxn("t°")} <code>x CO₂ + (y/2) H₂O</code>, toàn bộ nguyên tố cacbon chuyển vào <code>CO₂</code> (<code>M = 12.0 + 2 × 16.0 = 44.0 g/mol</code>) và toàn bộ hiđro chuyển vào <code>H₂O</code> (<code>M = 2 × 1.0 + 16.0 = 18.0 g/mol</code>). Áp dụng Định luật Bảo toàn Nguyên tố cho <code>C</code> và <code>H</code>:</p><div class="math-block"><code>n(C) = n(CO₂)</code> &nbsp;;&nbsp; <code>n(H) = 2 · n(H₂O)</code> &nbsp;⇒&nbsp; ${frac("x", "y")} = ${frac("n(C)", "n(H)")} = ${frac("n(CO₂)", "2 · n(H₂O)")} = ${frac("1", "2 × 2")} = ${frac("1", "4")}</div><p>Suy ra <code>y = 4x</code>, công thức thực nghiệm là <code>(CH₄)<sub>x</sub></code>. Đối chiếu điều kiện bão hòa <code>4x ≤ 2x + 2 ⇔ 2x ≤ 2 ⇒ x = 1</code> và <code>y = 4</code>. Vậy công thức phân tử duy nhất của <code>X</code> là <code>CH₄</code> (khí metan, <code>M = 12.0 + 4 × 1.0 = 16.0 g/mol</code>).</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Phương trình đốt cháy hoàn toàn <code>CH₄(k) + 2O₂(k)</code> ${rxn("t°")} <code>CO₂(k) + 2H₂O(h)</code> cho tỉ lệ số mol sản phẩm cháy <code>n(CO₂) : n(H₂O) = 1 : 2</code> khớp tuyệt đối với dữ kiện thực nghiệm.</li><li><b>Phương án B (SAI):</b> Khí etilen <code>C₂H₄</code> (dãy anken <code>C<sub>n</sub>H<sub>2n</sub></code>, <code>M = 28.0 g/mol</code>) cháy theo phương trình <code>C₂H₄ + 3O₂</code> ${rxn("t°")} <code>2CO₂ + 2H₂O</code> cho tỉ lệ <code>n(CO₂) : n(H₂O) = 2 : 2 = 1 : 1</code>; đây là phương án bẫy học sinh quên nhân hệ số <code>2</code> nguyên tử <code>H</code> trong mỗi phân tử <code>H₂O</code>.</li><li><b>Phương án C (SAI):</b> Khí etan <code>C₂H₆</code> (<code>M = 30.0 g/mol</code>) cháy theo <code>2C₂H₆ + 7O₂</code> ${rxn("t°")} <code>4CO₂ + 6H₂O</code> cho tỉ lệ <code>n(CO₂) : n(H₂O) = 4 : 6 = 1 : 1.5 ≠ 1 : 2</code>.</li><li><b>Phương án D (SAI):</b> Khí propan <code>C₃H₈</code> (<code>M = 44.0 g/mol</code>) cháy theo <code>C₃H₈ + 5O₂</code> ${rxn("t°")} <code>3CO₂ + 4H₂O</code> cho tỉ lệ <code>n(CO₂) : n(H₂O) = 3 : 4 ≈ 1 : 1.33 ≠ 1 : 2</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "lab",
          topicId: 106,
          subExam: 2,
          sourceTag: "ANCQ Junior",
          promptHtml: `Trong thí nghiệm sắc ký giấy tách sắc tố lá cây, từ vạch xuất phát ban đầu, dung môi dâng lên được quãng đường <code>d<sub>dung môi</sub> = 6.0 cm</code>, trong khi vệt sắc tố diệp lục di chuyển được đoạn <code>d<sub>vệt</sub> = 4.2 cm</code>. Hệ số lưu <code>R<sub>f</sub></code> của sắc tố diệp lục trong hệ dung môi này bằng:`,
          options: [
            { key: "A", html: `<code>1.43</code>` },
            { key: "B", html: `<code>1.80</code>` },
            { key: "C", html: `<code>0.70</code>` },
            { key: "D", html: `<code>0.30</code>` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Trong kỹ thuật sắc ký phẳng (sắc ký giấy hoặc sắc ký bản mỏng <code>TLC</code>), quá trình tách dựa trên cân bằng phân bố liên tục của sắc tố giữa <b>pha tĩnh</b> (lớp phân tử nước phân cực liên kết hiđro trên sợi xenlulozơ của giấy lọc) và <b>pha động</b> (hệ dung môi hữu cơ mao dẫn đi lên trong bình đậy nắp bão hòa hơi dung môi). Hệ số lưu <code>R<sub>f</sub></code> (<i>Retention factor</i>) được định nghĩa bằng tỉ số không thứ nguyên giữa quãng đường dịch chuyển của tâm vệt sắc tố <code>d<sub>vệt</sub></code> trên quãng đường dịch chuyển của tiền tuyến dung môi <code>d<sub>dung môi</sub></code> (cả hai đều bắt buộc đo từ vạch chì xuất phát):</p><div class="math-block"><code>R<sub>f</sub></code> = ${frac("d<sub>vệt</sub>", "d<sub>dung môi</sub>")} = ${frac("4.2 cm", "6.0 cm")} = <b>0.70</b> &nbsp; (luôn thỏa mãn giới hạn vật lí <code>0 ≤ R<sub>f</sub> ≤ 1</code>)</div><p>Giá trị <code>R<sub>f</sub> = 0.70</code> khá cao chứng tỏ sắc tố diệp lục ít phân cực, tan tốt trong pha động hữu cơ nên di chuyển nhanh theo dòng dung môi.</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>1.43</code> sinh ra do chia ngược mẫu số cho tử số (<code>6.0 cm ÷ 4.2 cm ≈ 1.43</code>). Về mặt cơ chế mao dẫn, chất tan chỉ được cuốn đi khi tiền tuyến dung môi đi tới, nên vệt chất không bao giờ vượt trước vạch dung môi (không bao giờ tồn tại <code>R<sub>f</sub> &gt; 1</code>).</li><li><b>Phương án B (SAI):</b> Giá trị <code>1.80</code> là hiệu số độ dài <code>6.0 − 4.2 = 1.80 cm</code> (khoảng cách từ tâm vệt diệp lục lên tới vạch tiền tuyến dung môi), mang thứ nguyên độ dài <code>cm</code> chứ không phải đại lượng tỉ đối không thứ nguyên <code>R<sub>f</sub></code>.</li><li><b>Phương án C (ĐÚNG):</b> Tính đúng tỉ số chuẩn <code>4.2 cm ÷ 6.0 cm = 0.70</code>, triệt tiêu hoàn toàn đơn vị <code>cm</code> và thỏa mãn nghiêm ngặt điều kiện <code>0 ≤ R<sub>f</sub> ≤ 1</code>.</li><li><b>Phương án D (SAI):</b> Giá trị <code>0.30</code> là phần bù <code>1 − R<sub>f</sub> = (6.0 − 4.2) ÷ 6.0 = 0.30</code>, mắc lỗi thực hành đặt thước đo ngược từ vạch đỉnh dung môi đo lùi xuống thay vì đo từ vạch chì xuất phát đo lên.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "atom",
          topicId: 101,
          subExam: 2,
          sourceTag: "Chuẩn GDPT 2018",
          promptHtml: `Trong tự nhiên, nguyên tố Clo có hai đồng vị bền là <code>³⁵Cl</code> (chiếm <code>75.0%</code> số nguyên tử, hạt nhân có <code>17</code> proton) và <code>³⁷Cl</code> (chiếm <code>25.0%</code> số nguyên tử). Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Hạt nhân đồng vị <code>³⁵Cl</code> có <code>18</code> nơtron, còn hạt nhân đồng vị <code>³⁷Cl</code> có <code>20</code> nơtron.`, isTrue: true },
            { html: `Nguyên tử trung hòa <code>³⁷Cl</code> có nhiều hơn nguyên tử trung hòa <code>³⁵Cl</code> đúng <code>2</code> electron ở lớp vỏ.`, isTrue: false },
            { html: `Nguyên tử khối trung bình của nguyên tố Clo trong tự nhiên bằng <code>35.5</code>.`, isTrue: true },
            { html: `Hai đồng vị <code>³⁵Cl</code> và <code>³⁷Cl</code> có tính chất hóa học hoàn toàn khác nhau do khối lượng hạt nhân khác nhau.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích cấu trúc hạt nhân &amp; Quy luật đồng vị nền tảng):</b> Hai đồng vị bền của cùng một nguyên tố Clo (<code><sup>35</sup>Cl</code> chiếm <code>x₁ = 75.0%</code> và <code><sup>37</sup>Cl</code> chiếm <code>x₂ = 25.0%</code>, kiểm tra tổng <code>x₁ + x₂ = 100.0%</code>) có <b>cùng điện tích hạt nhân</b> <code>Z = p = 17</code>. Đối với nguyên tử trung hòa điện, số electron ở lớp vỏ luôn bằng đúng số proton (<code>e = p = 17</code>, cấu hình <code>1s² 2s² 2p⁶ 3s² 3p⁵</code> có <code>7</code> electron hóa trị ở lớp ngoài cùng <code>n = 3</code>), còn số nơtron tính bởi <code>n = A − Z</code> và nguyên tử khối trung bình tính theo trung bình cộng gia quyền:</p><div class="math-block"><code>n = A − Z</code> &nbsp;;&nbsp; <code>A̅(Cl)</code> = ${frac("A₁ · x₁ + A₂ · x₂", "100")} = ${frac("35 × 75.0 + 37 × 25.0", "100")} = <code>35.5</code> &nbsp;⇒&nbsp; <code>M(Cl₂) = 2 × 35.5 = 71.0 g/mol</code></div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Với số proton chung <code>Z = 17</code>, hạt nhân đồng vị <code><sup>35</sup>Cl</code> có số nơtron là <code>n₁ = 35 − 17 = 18</code> nơtron; còn hạt nhân đồng vị <code><sup>37</sup>Cl</code> có số nơtron là <code>n₂ = 37 − 17 = 20</code> nơtron.</li><li><b>b) [SAI]:</b> Vì cả hai nguyên tử <code><sup>35</sup>Cl</code> và <code><sup>37</sup>Cl</code> đều trung hòa về điện và có cùng số hiệu nguyên tử <code>Z = 17</code>, nên lớp vỏ của cả hai nguyên tử đều có <b>đúng <code>17</code> electron</b> bằng hệt nhau (độ chênh lệch số electron bằng <code>17 − 17 = 0</code>; phần hạt cơ bản mà <code><sup>37</sup>Cl</code> nhiều hơn <code><sup>35</sup>Cl</code> đúng <code>2</code> hạt là <b><code>2</code> hạt nơtron</b> không mang điện nằm trong hạt nhân: <code>20 − 18 = 2</code>).</li><li><b>c) [ĐÚNG]:</b> Thay số vào biểu thức trung bình cộng gia quyền theo phần trăm số nguyên tử: <code>A̅(Cl) = (35 × 75.0 + 37 × 25.0) ÷ 100 = (2625.0 + 925.0) ÷ 100 = 3550.0 ÷ 100 = 35.5</code>.</li><li><b>d) [SAI]:</b> Tính chất hóa học đặc trưng của một nguyên tố do số electron hóa trị và cấu hình lớp vỏ electron quyết định chứ không do số nơtron trong hạt nhân quyết định. Vì <code><sup>35</sup>Cl</code> và <code><sup>37</sup>Cl</code> có cấu hình vỏ electron <code>[Ne] 3s² 3p⁵</code> giống hệt nhau, chúng có <b>tính chất hóa học hoàn toàn giống nhau</b> (đều phản ứng cùng hóa trị I trong <code>2Na + Cl₂</code> ${rxn("t°")} <code>2NaCl</code> hay <code>H₂ + Cl₂</code> ${rxn("ánh sáng")} <code>2HCl</code>; chỉ khác nhau rất nhẹ về tính chất vật lí phụ thuộc khối lượng như tốc độ khuếch tán khí hoặc vạch phổ khối lượng).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "lab",
          topicId: 106,
          subExam: 1,
          sourceTag: "Thực Nghiệm Tách Chất",
          promptHtml: `Một học sinh cần tách riêng từng chất ra khỏi các hỗn hợp thông dụng trong phòng thí nghiệm. Xét tính Đúng/Sai của các phương án thực hành sau:`,
          statements: [
            { html: `Dùng <b>phễu chiết</b> để tách lớp tinh dầu sả không tan nổi phía trên lớp nước cất.`, isTrue: true },
            { html: `Dùng <b>giấy lọc</b> thông thường để tách riêng muối ăn <code>NaCl</code> đã hòa tan hoàn toàn ra khỏi nước biển trong suốt.`, isTrue: false },
            { html: `Dùng phương pháp <b>chưng cất phân đoạn</b> dựa vào chênh lệch nhiệt độ sôi để tách cồn etylic (sôi ở <code>78.3 °C</code>) ra khỏi hỗn hợp cồn – nước.`, isTrue: true },
            { html: `Khi vẽ vạch xuất phát trên giấy sắc ký, phải dùng <b>bút chì than</b> thay vì bút mực nước để tránh mực bút bị dung môi cuốn trôi gây nhiễu.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Nguyên tắc lựa chọn phương pháp tách và tinh chế chất trong phòng thí nghiệm dựa trên sự khác biệt bản chất vật lí của các pha trong hỗn hợp: (1) <b>Chiết lỏng – lỏng</b> dùng cho hai chất lỏng không tan vào nhau và tách lớp theo khối lượng riêng; (2) <b>Lọc</b> chỉ tách được chất rắn không tan có kích thước hạt lớn hơn kích thước lỗ vật liệu lọc; (3) <b>Cô cạn / kết tinh</b> dùng thu chất tan rắn không bay hơi ra khỏi dung dịch thật; (4) <b>Chưng cất phân đoạn</b> dùng cho hỗn hợp lỏng tan lẫn có nhiệt độ sôi chênh lệch đáng kể; (5) <b>Sắc ký giấy</b> đòi hỏi vạch mốc trơ không tan trong dung môi.</p><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Tinh dầu sả là hỗn hợp các hợp chất hữu cơ ít phân cực (citral, geraniol) hầu như không tan trong nước và có khối lượng riêng nhỏ hơn nước (<code>ρ ≈ 0.89 g/cm³ &lt; 1.00 g/cm³</code>), tự phân thành lớp dầu nổi phía trên lớp nước cất nên dùng <b>phễu chiết</b> mở khóa xả lớp nước bên dưới ra trước sẽ tách riêng được hai pha.</li><li><b>b) [SAI]:</b> Nước biển đã lọc trong là một <b>dung dịch thật</b>, trong đó muối <code>NaCl</code> phân li hoàn toàn thành các ion hiđrat hóa <code>Na⁺(aq)</code> và <code>Cl⁻(aq)</code> có bán kính cỡ <code>0.2–0.4 nm</code>, nhỏ hơn hàng vạn lần kích thước lỗ giấy lọc thông thường (<code>10–25 μm</code>), nên toàn bộ muối đi xuyên qua giấy lọc cùng với nước. Muốn tách thu muối ăn <code>NaCl</code> rắn phải dùng phương pháp <b>cô cạn (bay hơi nước) và kết tinh</b>!</li><li><b>c) [ĐÚNG]:</b> Cồn etylic (<code>C₂H₅OH</code>, sôi ở <code>78.3 °C</code>) và nước (<code>H₂O</code>, sôi ở <code>100.0 °C</code>) tan vô hạn vào nhau (không thể lọc hay dùng phễu chiết), nhưng có độ chênh nhiệt độ sôi lớn (<code>Δt<sub>s</sub> = 21.7 °C</code>) nên dùng <b>chưng cất phân đoạn</b> sẽ thu được phần hơi giàu cồn bay lên và ngưng tụ trước.</li><li><b>d) [ĐÚNG]:</b> Ruột bút chì làm bằng than chì (graphit <code>C</code>) hoàn toàn không tan trong nước cũng như mọi dung môi hữu cơ nên giữ vạch xuất phát cố định làm mốc đo <code>R<sub>f</sub></code>; ngược lại mực bút nước hay bút bi là hỗn hợp nhiều phẩm màu hòa tan sẽ bị pha động kéo trôi lên trên tạo các dải màu giả làm hỏng sắc ký đồ.</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "inorg",
          topicId: 102,
          subExam: 1,
          sourceTag: "Vanda Junior",
          unit: "g",
          acceptedAnswers: ["11","11.0","11,0"],
          tolerance: {"value":11,"relTol":0.005,"absTol":0.05},
          placeholder: "Nhập khối lượng khí CO₂...",
          promptHtml: `Trong thí nghiệm kiểm chứng Định luật Bảo toàn Khối lượng, học sinh nung phân hủy hoàn toàn <code>25.0 g</code> canxi cacbonat (<code>CaCO₃</code>) tinh khiết ở nhiệt độ cao thu được <code>14.0 g</code> chất rắn canxi oxit (<code>CaO</code>) và một lượng khí cacbon đioxit (<code>CO₂</code>) duy nhất thoát ra. Tính khối lượng khí <code>CO₂</code> đã sinh ra (theo đơn vị <code>g</code>).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Chất tham gia duy nhất là canxi cacbonat tinh khiết có khối lượng <code>m(CaCO₃) = 25.0 g</code> (phân hủy hoàn toàn, hiệu suất <code>100%</code>). Sản phẩm tạo thành chỉ gồm hai chất: chất rắn canxi oxit <code>m(CaO) = 14.0 g</code> và khí cacbon đioxit thoát ra có khối lượng <code>m(CO₂)</code> (đơn vị chuẩn trong phòng thí nghiệm: <code>g</code>; với <code>Ca = 40.0, C = 12.0, O = 16.0</code> nên khối lượng mol từng chất là <code>M(CaCO₃) = 40.0 + 12.0 + 3 × 16.0 = 100.0 g/mol</code>, <code>M(CaO) = 40.0 + 16.0 = 56.0 g/mol</code> và <code>M(CO₂) = 12.0 + 2 × 16.0 = 44.0 g/mol</code>).</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Thiết lập phương trình nhiệt phân đá vôi và áp dụng Định luật Bảo toàn Khối lượng (Lomonosov – Lavoisier) cho hệ phản ứng phân hủy hoàn toàn:</p><div class="math-block"><code>CaCO₃(r)</code> ${rxn("t°")} <code>CaO(r) + CO₂(k)↑</code> &nbsp;⇒&nbsp; <code>m(CaCO₃) = m(CaO) + m(CO₂)</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Chuyển vế rút khối lượng khí <code>CO₂</code> sinh ra theo hiệu khối lượng chất rắn trước và sau khi nung:</p><div class="math-block"><code>m(CO₂) = m(CaCO₃) − m(CaO) = 25.0 g − 14.0 g</code> = <b>11.0 g</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm chứng độc lập theo phương pháp số mol hợp thức: ta có <code>n(CaCO₃) = 25.0 ÷ 100.0 = 0.250 mol</code>. Theo tỉ lệ phương trình <code>1 : 1 : 1</code>, số mol vôi sống sinh ra là <code>n(CaO) = 0.250 mol ⇒ m(CaO) = 0.250 × 56.0 = 14.0 g</code> (khớp chính xác 100% với số đo đề cho!), đồng thời <code>n(CO₂) = 0.250 mol ⇒ m(CO₂) = 0.250 × 44.0 = 11.0 g</code>. <i>Bẫy thường gặp:</i> (1) Cộng nhầm <code>25.0 + 14.0 = 39.0 g</code> do xác định sai vế chất tham gia và sản phẩm; (2) Áp dụng máy móc công thức trừ khối lượng khi đá vôi chưa phân hủy hoàn toàn mà không kiểm tra tỉ lệ mol <code>CaO : CaCO₃</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "analyt",
          topicId: 103,
          subExam: 1,
          sourceTag: "HSG KHTN 7",
          unit: "%",
          acceptedAnswers: ["20","20.0","20,0"],
          tolerance: {"value":20,"relTol":0.005,"absTol":0.05},
          placeholder: "Nhập nồng độ C% sau trộn...",
          promptHtml: `Trộn lẫn <code>150 g</code> dung dịch muối ăn <code>NaCl 10.0%</code> với <code>250 g</code> dung dịch <code>NaCl 26.0%</code> và khuấy đều đến đồng nhất. Tính nồng độ phần trăm <code>C%</code> của dung dịch <code>NaCl</code> thu được sau khi pha trộn.`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Dung dịch thứ nhất có khối lượng <code>m₁ = 150 g</code>, nồng độ phần trăm <code>C₁% = 10.0%</code>. Dung dịch thứ hai có khối lượng <code>m₂ = 250 g</code>, nồng độ phần trăm <code>C₂% = 26.0%</code>. Cả hai dung dịch chứa cùng một chất tan duy nhất là <code>NaCl</code>, quá trình pha trộn ở nhiệt độ thường không xảy ra phản ứng hóa học và không có muối kết tinh tách ra. Cần tính nồng độ phần trăm <code>C%</code> của dung dịch sau trộn.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Áp dụng bảo toàn khối lượng chất tan <code>NaCl</code> và bảo toàn tổng khối lượng dung dịch trước – sau khi khuấy đồng nhất:</p><div class="math-block"><code>m<sub>ct</sub> = m<sub>ct(1)</sub> + m<sub>ct(2)</sub></code> = ${frac("m₁ · C₁%", "100%")} + ${frac("m₂ · C₂%", "100%")} &nbsp;;&nbsp; <code>m<sub>dd</sub> = m₁ + m₂</code> &nbsp;⇒&nbsp; <code>C%</code> = ${frac("m<sub>ct</sub>", "m<sub>dd</sub>")} × 100%</div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Tính riêng lượng muối <code>NaCl</code> nguyên chất trong từng dung dịch rồi thay vào công thức nồng độ phần trăm:</p><div class="math-block"><code>m<sub>ct(1)</sub></code> = 150 × ${frac("10.0", "100")} = <code>15.0 g</code> &nbsp;;&nbsp; <code>m<sub>ct(2)</sub></code> = 250 × ${frac("26.0", "100")} = <code>65.0 g</code> &nbsp;⇒&nbsp; <code>m<sub>ct</sub> = 15.0 + 65.0 = 80.0 g</code><br/><code>m<sub>dd</sub> = 150 + 250 = 400 g</code> &nbsp;⇒&nbsp; <code>C%</code> = ${frac("80.0", "400")} × 100% = <code>0.200 × 100%</code> = <b>20.0%</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm chứng chéo bằng quy tắc đường chéo: tỉ số khối lượng hai dung dịch đem trộn là <code>m₁ ÷ m₂ = 150 ÷ 250 = 3 ÷ 5</code>, bằng đúng tỉ số nghịch của độ chênh nồng độ <code>(26.0 − 20.0) ÷ (20.0 − 10.0) = 6.0 ÷ 10.0 = 3 ÷ 5</code>, đồng thời <code>C% = 20.0%</code> nằm hợp lí trong khoảng <code>(10.0%, 26.0%)</code> và nghiêng gần về phía dung dịch có khối lượng lớn hơn (<code>250 g</code>). <i>Bẫy thường gặp:</i> Lấy trung bình cộng giản đơn <code>(10.0% + 26.0%) ÷ 2 = 18.0%</code> (chỉ đúng khi <code>m₁ = m₂</code>!) hoặc chia nhầm <code>m<sub>ct</sub></code> cho khối lượng nước thay vì tổng khối lượng dung dịch <code>400 g</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "atom",
          topicId: 101,
          subExam: 1,
          sourceTag: "KHTN Nâng Cao",
          unit: "",
          acceptedAnswers: ["27"],
          placeholder: "Nhập số khối A...",
          promptHtml: `Nguyên tử của nguyên tố kim loại nhẹ <code>X</code> (dùng chế tạo vỏ máy bay) có tổng số hạt cơ bản (proton, nơtron và electron) bằng <code>40</code>. Trong hạt nhân và lớp vỏ của <code>X</code>, tổng số hạt mang điện nhiều hơn số hạt không mang điện là <code>12</code> hạt. Tính số khối <code>A = p + n</code> của nguyên tử <code>X</code>.`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Gọi số proton, nơtron và electron trong một nguyên tử kim loại nhẹ <code>X</code> lần lượt là <code>p</code>, <code>n</code> và <code>e</code> (đều là các số nguyên dương, tính theo đơn vị hạt cơ bản). Theo dữ kiện đề bài: tổng số hạt cơ bản là <code>p + n + e = 40</code>; hiệu giữa tổng số hạt mang điện (gồm proton mang điện <code>+1</code> trong hạt nhân và electron mang điện <code>−1</code> ở lớp vỏ) với số hạt không mang điện (nơtron) là <code>(p + e) − n = 12</code>. Đại lượng cần tìm là số khối <code>A = p + n</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Áp dụng điều kiện trung hòa điện của nguyên tử ở trạng thái cơ bản (<code>e = p</code>), ta quy hệ ba ẩn về hệ hai phương trình bậc nhất hai ẩn theo <code>p</code> và <code>n</code>:</p><div class="math-block"><code>p = e</code> &nbsp;⇒&nbsp; Hệ phương trình: &nbsp; <code>(1) 2p + n = 40</code> &nbsp; và &nbsp; <code>(2) 2p − n = 12</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Cộng vế theo vế hai phương trình <code>(1)</code> và <code>(2)</code> để khử ẩn <code>n</code>, sau đó thế ngược tìm <code>n</code> và tính số khối <code>A</code>:</p><div class="math-block"><code>(2p + n) + (2p − n) = 40 + 12</code> &nbsp;⇔&nbsp; <code>4p = 52</code> &nbsp;⇒&nbsp; <code>p</code> = ${frac("52", "4")} = <code>13</code> (Nhôm, <code>Al</code>, <code>e = 13</code>)<br/><code>n = 40 − 2p = 40 − 2 × 13 = 40 − 26 = 14</code> &nbsp;⇒&nbsp; <code>A = p + n = 13 + 14</code> = <b>27</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Thử lại vào đề gốc: tổng hạt <code>p + n + e = 13 + 14 + 13 = 40</code> (khớp); chênh lệch hạt mang điện và không mang điện <code>(13 + 13) − 14 = 26 − 14 = 12</code> (khớp); đồng vị <code><sup>27</sup>Al</code> bền (tỉ lệ <code>1 ≤ n ÷ p = 14 ÷ 13 ≈ 1.08 ≤ 1.5</code>) chính là hợp kim nhẹ chế tạo vỏ máy bay. <i>Bẫy thường gặp:</i> (1) Chỉ tính hạt mang điện là <code>p</code> mà quên <code>e</code> (lập nhầm <code>p − n = 12</code> ra nghiệm lẻ vô lí); (2) Dừng lại ở số hiệu nguyên tử <code>Z = 13</code> mà quên cộng <code>n = 14</code> để ra số khối <code>A = 27</code>.</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 2 (CẤP 1 — LỚP 6–7): ANCQ JUNIOR (HOÀNG GIA ÚC) & IJSO JR
       ---------------------------------------------------------------------- */
    {
      id: "chem_exam_02",
      level: 1,
      sourceBadge: "ANCQ Jr & IJSO Jr",
      title: "Đề Thi Số 2 (Cấp 1): Tuyển Tập Hóa Học Hoàng Gia Úc ANCQ Junior & IJSO Jr",
      subtitle: "Trao đổi nhiệt ngược dòng sinh hàn Liebig, các yếu tố tốc độ phản ứng, kết tinh độ tan KNO₃, cân điện tử hệ mở – hệ kín, xúc tác MnO₂, đồng vị Bo và tỉ khối khí.",
      description: "Rèn kỹ năng đọc dữ liệu đồng vị, tỉ khối chất khí, đồ thị độ tan kết tinh muối theo nhiệt độ và thực nghiệm tốc độ phản ứng theo phong cách Hoàng gia Úc (RACI).",
      durationMinutes: 45,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "lab",
          topicId: 106,
          subExam: 4,
          sourceTag: "IJSO Junior",
          promptHtml: `Khi chưng cất nước tự nhiên bằng bộ sinh hàn Liebig để thu nước cất tinh khiết trong phòng thí nghiệm, dòng nước lạnh làm mát phải được bơm vào vỏ áo ống sinh hàn theo chiều nào để hiệu suất ngưng tụ hơi nước đạt cao nhất?`,
          options: [
            { key: "A", html: `Đi vào từ đầu thấp phía dưới và chảy ra ở đầu cao phía trên (ngược chiều dòng hơi nóng).` },
            { key: "B", html: `Đi vào từ đầu cao phía trên và chảy ra ở đầu thấp phía dưới (cùng chiều dòng hơi nóng).` },
            { key: "C", html: `Đóng kín cả hai đầu ống sinh hàn không cho nước lưu thông.` },
            { key: "D", html: `Chiều nào cũng cho hiệu suất trao đổi nhiệt và mức điền đầy ống giống hệt nhau.` }
          ],
          correctOption: "A",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Ống sinh hàn thẳng Liebig gồm ống thủy tinh trong dẫn hơi nước nóng (<code>100 °C</code>) đi nghiêng từ trên xuống dưới và lớp vỏ áo bao quanh dẫn nước máy làm mát. Trong kỹ thuật thực nghiệm Hóa học, dòng chất tải lạnh trong thiết bị ngưng tụ luôn phải tuân thủ hai nguyên lí vật lí: (1) <b>Điền đầy thủy tĩnh</b> — bơm từ đầu thấp đi ngược trọng lực lên đầu cao giúp nước lạnh luôn choán đầy <code>100%</code> thể tích vỏ áo, đẩy hết bọt khí ra ngoài; (2) <b>Trao đổi nhiệt ngược dòng</b> (<i>counter-current heat exchange</i>) — hơi nóng đi từ trên xuống gặp dòng nước làm mát đi từ dưới lên giúp duy trì gradien nhiệt độ đều đặn dọc suốt chiều dài ống và làm lạnh sâu nhất giọt lỏng ngay trước cửa thoát.</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Nước lạnh đi vào ở đầu thấp phía dưới và thoát ra ở đầu cao phía trên đảm bảo vỏ áo sinh hàn luôn ngập kín nước không có túi khí rỗng, đạt hiệu suất ngưng tụ ngược dòng cao nhất và tránh sốc nhiệt thủy tinh.</li><li><b>Phương án B (SAI):</b> Nếu bơm từ đầu cao xuống đầu thấp (cùng chiều trọng lực và xuôi dòng hơi), nước lạnh sẽ trôi tuột nhanh thành một dòng chảy mỏng ở rãnh đáy vỏ áo, để lại khoảng không khí rỗng lớn ở nửa trên ống làm mất phần lớn diện tích truyền nhiệt và dễ gây nứt vỡ ống thủy tinh.</li><li><b>Phương án C (SAI):</b> Đóng kín không cho nước lưu thông khiến lượng nước tĩnh ít ỏi trong vỏ áo nhanh chóng nóng sôi lên bởi ẩn nhiệt hóa hơi lớn của hơi nước (<code>2260 J/g</code>), làm mất hoàn toàn tác dụng ngưng tụ và gây nguy cơ bật bung nút/vỡ ống do tăng áp.</li><li><b>Phương án D (SAI):</b> Hai chiều cấp nước khác nhau hoàn toàn cả về cơ học chất lưu (mức điền đầy ống nghiêng) lẫn hiệu suất nhiệt động học của thiết bị trao đổi nhiệt.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "phys",
          topicId: 104,
          subExam: 3,
          sourceTag: "ANCQ Junior",
          promptHtml: `Cho cùng <code>2.0 g</code> đá vôi <code>CaCO₃</code> tác dụng với lượng dư dung dịch axit <code>HCl</code> trong 4 cốc thí nghiệm dưới đây. Cốc nào có <b>tốc độ sủi bọt khí <code>CO₂</code> ban đầu nhanh nhất</b>?`,
          options: [
            { key: "A", html: `Đá vôi dạng viên lớn + dung dịch <code>HCl 0.5 M</code> ở <code>20 °C</code>` },
            { key: "B", html: `Đá vôi nghiền mịn thành bột + dung dịch <code>HCl 0.5 M</code> ở <code>20 °C</code>` },
            { key: "C", html: `Đá vôi dạng viên lớn + dung dịch <code>HCl 2.0 M</code> ở <code>45 °C</code>` },
            { key: "D", html: `Đá vôi nghiền mịn thành bột + dung dịch <code>HCl 2.0 M</code> ở <code>45 °C</code>` }
          ],
          correctOption: "D",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Phản ứng giữa đá vôi và dung dịch axit clohiđric là phản ứng dị thể rắn – lỏng xảy ra ngay trên bề mặt hạt chất rắn: <code>CaCO₃(r) + 2H⁺(dd) ⟶ Ca²⁺(dd) + CO₂(k)↑ + H₂O(l)</code>. Theo thuyết va chạm hoạt động, tốc độ thoát bọt khí <code>CO₂</code> ban đầu tỉ lệ thuận đồng thời với: (1) <b>diện tích bề mặt tiếp xúc</b> của cùng <code>2.0 g CaCO₃</code> (dạng bột mịn có tổng diện tích bề mặt lớn gấp hàng trăm lần dạng viên lớn), (2) <b>nồng độ ion <code>H⁺</code></b> (làm tăng mật độ va chạm trên một đơn vị diện tích trong một giây), và (3) <b>nhiệt độ <code>T</code></b> (theo quy tắc Van’t Hoff – Arrhenius, vừa tăng vận tốc chuyển động nhiệt vừa tăng mạnh phân số hạt vượt ngưỡng năng lượng hoạt hóa <code>E<sub>a</sub></code>).</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Hội tụ cả 3 điều kiện bất lợi nhất (đá vôi dạng viên lớn diện tích bề mặt nhỏ + nồng độ axit loãng <code>0.5 M</code> + nhiệt độ thấp <code>20 °C</code>), nên cho tốc độ sủi bọt khí <b>chậm nhất</b> trong 4 cốc.</li><li><b>Phương án B (SAI):</b> Dù đã nghiền mịn đá vôi thành bột để tăng diện tích bề mặt so với A, nhưng nồng độ <code>HCl</code> vẫn thấp (<code>0.5 M &lt; 2.0 M</code>) và nhiệt độ vẫn thấp (<code>20 °C &lt; 45 °C</code>), nên tốc độ chậm hơn hẳn cốc D.</li><li><b>Phương án C (SAI):</b> Dù có nồng độ axit cao (<code>2.0 M</code>) và nhiệt độ cao (<code>45 °C</code>), nhưng đá vôi để nguyên dạng viên lớn làm thu hẹp diện tích tiếp xúc pha rắn – lỏng nên tốc độ ban đầu vẫn thua xa dạng bột mịn ở cốc D.</li><li><b>Phương án D (ĐÚNG):</b> Kết hợp cực đại cả 3 yếu tố tăng tốc độ phản ứng (bột mịn diện tích bề mặt lớn nhất + nồng độ <code>HCl 2.0 M</code> cao nhất + nhiệt độ <code>45 °C</code> cao nhất), cho tần suất va chạm hiệu quả lớn nhất và tốc độ sủi bọt <code>CO₂</code> ban đầu nhanh nhất.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "analyt",
          topicId: 103,
          subExam: 3,
          sourceTag: "ANCQ (RACI)",
          promptHtml: `Biết độ tan của muối kali nitrat (<code>KNO₃</code>) trong nước ở <code>60 °C</code> là <code>S₆₀ = 110 g / 100 g H₂O</code> và ở <code>20 °C</code> là <code>S₂₀ = 31.6 g / 100 g H₂O</code>. Làm lạnh <code>420 g</code> dung dịch <code>KNO₃</code> <b>bão hòa</b> từ <code>60 °C</code> xuống <code>20 °C</code> (không làm bay hơi nước) thì khối lượng tinh thể <code>KNO₃</code> khan tách ra khỏi dung dịch là:`,
          options: [
            { key: "A", html: `<code>78.4 g</code>` },
            { key: "B", html: `<code>156.8 g</code>` },
            { key: "C", html: `<code>220.0 g</code>` },
            { key: "D", html: `<code>63.2 g</code>` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Chìa khóa giải bài toán kết tinh muối khan theo độ tan <code>S</code> (số gam chất tan tối đa hòa tan trong <code>100 g H₂O</code>) là <b>bất biến khối lượng dung môi nước</b> khi hạ nhiệt độ không bay hơi: muối <code>KNO₃</code> kết tinh dạng khan không kéo nước ra khỏi dung dịch. Ở <code>60 °C</code> (<code>S₆₀ = 110 g / 100 g H₂O</code>), cứ <code>100 g H₂O</code> hòa tan đúng <code>110 g KNO₃</code> tạo thành <code>100 + 110 = 210 g</code> dung dịch bão hòa. Từ đó ta tính thành phần của <code>420 g</code> dung dịch bão hòa ở <code>60 °C</code> và lượng muối tối đa còn tan được ở <code>20 °C</code> (<code>S₂₀ = 31.6 g / 100 g H₂O</code>):</p><div class="math-block"><code>m(H₂O)</code> = 420 × ${frac("100", "210")} = <code>200.0 g</code> &nbsp;;&nbsp; <code>m(KNO₃)<sub>60°C</sub></code> = 420 × ${frac("110", "210")} = <code>220.0 g</code><br/><code>m(KNO₃ còn tan)<sub>20°C</sub></code> = ${frac("200.0", "100")} × 31.6 = <code>63.2 g</code> &nbsp;⇒&nbsp; <code>m(KNO₃↓) = 220.0 − 63.2</code> = <b>156.8 g</b></div><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>78.4 g</code> (<code>= 110 − 31.6</code>) là lượng tinh thể tách ra tính trên <code>100 g H₂O</code> (tương ứng với <code>210 g</code> dung dịch bão hòa ở <code>60 °C</code>), quên nhân hệ số tỉ lệ <code>2</code> cho khối lượng mẫu thực tế là <code>420 g</code> dung dịch.</li><li><b>Phương án B (ĐÚNG):</b> Tính đúng lượng nước bất biến <code>200.0 g</code> và lấy hiệu số muối ban đầu trừ lượng muối giữ lại trong nước cái ở <code>20 °C</code>: <code>220.0 − 63.2 = 156.8 g</code>.</li><li><b>Phương án C (SAI):</b> Giá trị <code>220.0 g</code> là tổng khối lượng <code>KNO₃</code> hòa tan ban đầu ở <code>60 °C</code>; chọn đáp án này là ngộ nhận ở <code>20 °C</code> toàn bộ muối kết tinh hết sạch khỏi nước (<code>S₂₀ = 0</code>).</li><li><b>Phương án D (SAI):</b> Giá trị <code>63.2 g</code> là khối lượng <code>KNO₃</code> vẫn còn hòa tan trong dung dịch bão hòa ở <code>20 °C</code> sau khi lọc bỏ tinh thể, không phải khối lượng tinh thể tách ra.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "inorg",
          topicId: 102,
          subExam: 2,
          sourceTag: "Thực Nghiệm Bảo Toàn",
          promptHtml: `Đặt một cốc mở nắp chứa dung dịch <code>HCl</code> và một viên đá phấn <code>CaCO₃</code> nằm bên cạnh cốc lên đĩa cân điện tử hiện số <code>150.00 g</code>. Sau đó thả viên phấn vào trong cốc axit (không làm bắn giọt lỏng ra ngoài). Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Trong quá trình sủi bọt khí trên cốc mở nắp, số chỉ trên màn hình cân điện tử giảm dần xuống thấp hơn <code>150.00 g</code>.`, isTrue: true },
            { html: `Số chỉ của cân giảm đi chứng tỏ phản ứng giữa <code>CaCO₃</code> và <code>HCl</code> đã vi phạm Định luật Bảo toàn Khối lượng.`, isTrue: false },
            { html: `Độ giảm số chỉ của cân khi phản ứng kết thúc (bỏ qua hơi nước bay theo) đúng bằng khối lượng khí <code>CO₂</code> đã thoát ra không khí.`, isTrue: true },
            { html: `Nếu thực hiện cùng thí nghiệm đó trong một bình thủy tinh dày cứng đậy nắp kín tuyệt đối, số chỉ cân giữ nguyên <code>150.00 g</code>.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Khi thả viên đá phấn vào dung dịch axit xảy ra phản ứng trao đổi sinh khí: <code>CaCO₃(r) + 2HCl(dd) ⟶ CaCl₂(dd) + H₂O(l) + CO₂(k)↑</code> (kiểm chứng bảo toàn khối lượng mol hợp thức với <code>Ca = 40.0, C = 12.0, O = 16.0, H = 1.0, Cl = 35.5</code>: vế trái <code>M(CaCO₃) + 2M(HCl) = (40.0 + 12.0 + 3 × 16.0) + 2 × (1.0 + 35.5) = 100.0 + 73.0 = 173.0 g</code> bằng khít vế phải <code>M(CaCl₂) + M(H₂O) + M(CO₂) = (40.0 + 2 × 35.5) + (2 × 1.0 + 16.0) + (12.0 + 2 × 16.0) = 111.0 + 18.0 + 44.0 = 173.0 g</code>). Theo Định luật Bảo toàn Khối lượng xét cho toàn bộ hệ phản ứng: tổng khối lượng trước phản ứng (<code>150.00 g</code>) luôn bằng tổng khối lượng cốc + dung dịch sau phản ứng cộng với khối lượng khí <code>CO₂</code> sinh ra:</p><div class="math-block"><code>m<sub>trước</sub> = 150.00 g = m<sub>(cốc + dd sau)</sub> + m(CO₂ sinh ra)</code></div><p>Tuy nhiên, số đọc hiển thị trên màn hình cân điện tử chỉ đo trọng lượng của những vật chất <b>còn nằm lại trên đĩa cân</b> (và chịu ảnh hưởng bởi ranh giới hệ mở hay hệ kín thể tích cứng).</p><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Với cốc mở nắp (hệ mở), khí <code>CO₂</code> sinh ra thoát khỏi mặt thoáng dung dịch và khuếch tán ra không khí ngoài phòng, nên khối lượng phần vật chất còn lại trên đĩa cân giảm dần xuống dưới <code>150.00 g</code>.</li><li><b>b) [SAI]:</b> Số chỉ của cân giảm đi hoàn toàn <b>không vi phạm</b> Định luật Bảo toàn Khối lượng, mà chỉ vì hệ đo là hệ mở để thất thoát sản phẩm khí <code>CO₂</code> ra khỏi bàn cân; nếu cộng khối lượng phần còn lại trên cân với khối lượng <code>CO₂</code> đã bay đi thì tổng khối lượng vẫn đúng bằng <code>150.00 g</code>.</li><li><b>c) [ĐÚNG]:</b> Từ phương trình bảo toàn khối lượng <code>150.00 = m<sub>cân sau</sub> + m(CO₂↑)</code> (khi bỏ qua lượng hơi ẩm rất nhỏ bay theo bọt khí), độ giảm số chỉ cân <code>Δm = 150.00 − m<sub>cân sau</sub></code> đúng bằng khối lượng khí <code>CO₂</code> thoát ra.</li><li><b>d) [ĐÚNG]:</b> Bình thủy tinh dày cứng đậy nắp kín tuyệt đối vừa giữ trọn vẹn toàn bộ khí <code>CO₂</code> không thoát ra ngoài (hệ kín bảo toàn khối lượng), vừa có thể tích ngoài của bình không đổi (nên lực đẩy Ác-si-mét của không khí tác dụng lên bình không đổi, khác với buộc quả bóng bay phồng to!), do đó số chỉ cân giữ nguyên đúng <code>150.00 g</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "phys",
          topicId: 104,
          subExam: 2,
          sourceTag: "Năng Lượng & Xúc Tác",
          promptHtml: `Nhỏ vài giọt dung dịch chứa bột đen mangan đioxit (<code>MnO₂</code>) vào ống nghiệm đựng dung dịch oxi già (<code>H₂O₂ 3%</code>) thấy bọt khí oxy <code>O₂</code> sủi lên mãnh liệt và thành ống nghiệm ấm lên. Xét tính Đúng/Sai của các phát biểu sau:`,
          statements: [
            { html: `Phản ứng phân hủy <code>2H₂O₂ ⟶ 2H₂O + O₂↑</code> là một phản ứng tỏa nhiệt.`, isTrue: true },
            { html: `Chất rắn <code>MnO₂</code> đóng vai trò chất xúc tác nên khối lượng của nó bị tiêu hao hết để biến thành khí <code>O₂</code>.`, isTrue: false },
            { html: `Nếu lọc lấy toàn bộ bột đen <code>MnO₂</code> sau khi <code>H₂O₂</code> phân hủy hết, rửa sạch và sấy khô thì thu lại đúng khối lượng <code>MnO₂</code> ban đầu.`, isTrue: true },
            { html: `Việc thêm <code>MnO₂</code> làm tăng gấp nhiều lần tổng thể tích khí <code>O₂</code> tối đa thu được từ cùng một lượng <code>H₂O₂</code> khi phản ứng kết thúc.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Phản ứng phân hủy hiđro peroxit (<code>M(H₂O₂) = 2 × 1.0 + 2 × 16.0 = 34.0 g/mol</code>) thành nước (<code>M(H₂O) = 2 × 1.0 + 16.0 = 18.0 g/mol</code>) và khí oxy (<code>M(O₂) = 2 × 16.0 = 32.0 g/mol</code>) khi có mặt xúc tác bột đen mangan đioxit (<code>M(MnO₂) = 55.0 + 2 × 16.0 = 87.0 g/mol</code>) diễn ra theo phương trình:</p><div class="math-block"><code>2H₂O₂(dd)</code> ${rxn("MnO₂")} <code>2H₂O(l) + O₂(k)↑</code> &nbsp;&nbsp; (<code>ΔH° = −196 kJ/mol &lt; 0</code>)</div><p>Ở nhiệt độ phòng không có xúc tác, <code>H₂O₂</code> tự phân hủy cực chậm vì năng lượng hoạt hóa cao (<code>E<sub>a</sub> ≈ 75 kJ/mol</code>). Khi thêm chất xúc tác dị thể <code>MnO₂</code>, phản ứng đi qua đường cơ chế trung gian có năng lượng hoạt hóa thấp hơn hẳn (<code>E<sub>a,xt</sub> ≈ 36 kJ/mol</code>), làm tốc độ tăng vọt hàng nghìn lần nhưng chất xúc tác được hoàn nguyên đầy đủ sau mỗi chu trình và không làm thay đổi tỉ lượng cân bằng.</p><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Thực nghiệm quan sát thấy thành ống nghiệm ấm nóng lên rõ rệt chứng tỏ phản ứng giải phóng nhiệt năng ra môi trường xung quanh (<code>ΔH &lt; 0</code>, phản ứng tỏa nhiệt).</li><li><b>b) [SAI]:</b> <code>MnO₂</code> đóng vai trò là <b>chất xúc tác</b> chứ không phải chất phản ứng bị tiêu hao; toàn bộ khí <code>O₂</code> thoát ra đều do nguyên tố oxy trong <code>H₂O₂</code> tự oxi hóa – khử (<code>2O<sup>−1</sup> ⟶ 2O<sup>−2</sup> + O₂<sup>0</sup>↑</code>) sinh ra, còn khối lượng <code>MnO₂</code> được bảo toàn nguyên vẹn <code>100%</code>.</li><li><b>c) [ĐÚNG]:</b> Vì chất xúc tác không bị biến đổi về lượng và bản chất hóa học sau khi phản ứng kết thúc, việc lọc thu hồi bột đen <code>MnO₂</code>, rửa sạch và sấy khô đến khối lượng không đổi sẽ thu lại đúng khối lượng <code>MnO₂</code> đã cho vào ban đầu.</li><li><b>d) [SAI]:</b> Chất xúc tác <code>MnO₂</code> chỉ làm tăng <b>tốc độ</b> phản ứng (rút ngắn thời gian để phản ứng đi tới kết thúc), hoàn toàn <b>không làm tăng</b> tổng thể tích hay số mol khí <code>O₂</code> tối đa thu được! Tổng số mol khí <code>O₂</code> cực đại chỉ phụ thuộc duy nhất vào lượng <code>H₂O₂</code> ban đầu theo đúng tỉ lệ hợp thức <code>n(O₂)<sub>max</sub> = 0.5 · n(H₂O₂)</code>.</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "atom",
          topicId: 101,
          subExam: 3,
          sourceTag: "ANCQ Junior",
          unit: "",
          acceptedAnswers: ["10.81","10,81"],
          tolerance: {"value":10.81,"relTol":0.003,"absTol":0.02},
          placeholder: "Nhập nguyên tử khối trung bình (VD: 10.81)...",
          promptHtml: `Nguyên tố Bo (<code>B</code>, dùng trong thủy tinh chịu nhiệt Pyrex phòng thí nghiệm) trong tự nhiên gồm hai đồng vị bền là <code>¹⁰B</code> (chiếm <code>19.0%</code> tổng số nguyên tử) và <code>¹¹B</code> (chiếm <code>81.0%</code> tổng số nguyên tử). Coi số khối xấp xỉ nguyên tử khối của từng đồng vị, hãy tính nguyên tử khối trung bình của Bo (lấy 2 chữ số thập phân).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Nguyên tố Bo (<code>B</code>, <code>Z = 5</code>) trong tự nhiên có hai đồng vị bền: đồng vị thứ nhất <code><sup>10</sup>B</code> có số khối <code>A₁ = 10</code>, hàm lượng phần trăm số nguyên tử <code>x₁ = 19.0%</code>; đồng vị thứ hai <code><sup>11</sup>B</code> có số khối <code>A₂ = 11</code>, hàm lượng phần trăm số nguyên tử <code>x₂ = 81.0%</code> (kiểm tra tổng phần trăm: <code>x₁ + x₂ = 19.0% + 81.0% = 100.0%</code>). Cần xác định nguyên tử khối trung bình <code>A̅(B)</code> đến 2 chữ số thập phân.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Khi coi nguyên tử khối của từng đồng vị xấp xỉ bằng số khối của nó, nguyên tử khối trung bình của nguyên tố nhiều đồng vị được xác định bằng công thức trung bình cộng gia quyền theo thành phần phần trăm số nguyên tử:</p><div class="math-block"><code>A̅(B)</code> = ${frac("A₁ · x₁ + A₂ · x₂", "x₁ + x₂")} = ${frac("A₁ · x₁ + A₂ · x₂", "100")}</div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Thay các giá trị <code>A₁ = 10</code>, <code>x₁ = 19.0</code> và <code>A₂ = 11</code>, <code>x₂ = 81.0</code> vào biểu thức và thực hiện phép nhân, cộng tuần tự:</p><div class="math-block"><code>A̅(B)</code> = ${frac("10 × 19.0 + 11 × 81.0", "100")} = ${frac("190.0 + 891.0", "100")} = ${frac("1081.0", "100")} = <b>10.81</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm tra nhanh bằng phương pháp phần bù tuyến tính: <code>A̅ = 10 + (11 − 10) × 0.81 = 10 + 0.81 = 10.81</code>, thỏa mãn bất đẳng thức <code>10 &lt; 10.81 &lt; 11</code> và lệch sát về phía <code>11</code> do đồng vị <code><sup>11</sup>B</code> chiếm tới <code>81.0%</code>; giá trị này cũng trùng khớp với nguyên tử khối chuẩn IUPAC của Bo (<code>10.81</code>). <i>Bẫy thường gặp:</i> (1) Tính trung bình cộng không trọng số <code>(10 + 11) ÷ 2 = 10.50</code>; (2) Gán nhầm phần trăm giữa hai đồng vị dẫn tới <code>(10 × 81.0 + 11 × 19.0) ÷ 100 = 10.19</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "inorg",
          topicId: 102,
          subExam: 3,
          sourceTag: "IJSO Junior",
          unit: "",
          acceptedAnswers: ["19.6","19,6"],
          tolerance: {"value":19.6,"relTol":0.005,"absTol":0.05},
          placeholder: "Nhập tỉ khối d(X/H₂)...",
          promptHtml: `Một bình chứa hỗn hợp khí <code>X</code> gồm <code>0.20 mol</code> khí oxy (<code>O₂</code>, <code>M = 32.0 g/mol</code>) và <code>0.30 mol</code> khí cacbon đioxit (<code>CO₂</code>, <code>M = 44.0 g/mol</code>). Tính tỉ khối của hỗn hợp khí <code>X</code> so với khí hiđro (<code>H₂</code>, <code>M = 2.00 g/mol</code>).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Hỗn hợp khí <code>X</code> gồm hai khí không phản ứng hóa học với nhau: khí oxy có số mol <code>n(O₂) = 0.20 mol</code>, khối lượng mol <code>M(O₂) = 2 × 16.0 = 32.0 g/mol</code>; khí cacbon đioxit có số mol <code>n(CO₂) = 0.30 mol</code>, khối lượng mol <code>M(CO₂) = 12.0 + 2 × 16.0 = 44.0 g/mol</code>. Khí chuẩn so sánh là hiđro có <code>M(H₂) = 2 × 1.00 = 2.00 g/mol</code>. Cần tính tỉ khối <code>d<sub>X/H₂</sub></code> (đại lượng không thứ nguyên).</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Theo định luật khí lí tưởng Avogadro, khối lượng mol trung bình <code>M̅<sub>X</sub></code> của hỗn hợp khí bằng tổng khối lượng chia cho tổng số mol khí, và tỉ khối của khí <code>X</code> đối với khí <code>H₂</code> bằng tỉ số khối lượng mol của chúng:</p><div class="math-block"><code>M̅<sub>X</sub></code> = ${frac("m<sub>X</sub>", "n<sub>X</sub>")} = ${frac("n(O₂) · M(O₂) + n(CO₂) · M(CO₂)", "n(O₂) + n(CO₂)")} &nbsp;;&nbsp; <code>d<sub>X/H₂</sub></code> = ${frac("M̅<sub>X</sub>", "M(H₂)")}</div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Tính tổng khối lượng, tổng số mol để tìm <code>M̅<sub>X</sub></code>, sau đó chia cho <code>M(H₂) = 2.00 g/mol</code>:</p><div class="math-block"><code>m<sub>X</sub> = 0.20 × 32.0 + 0.30 × 44.0 = 6.40 + 13.20 = 19.60 g</code> &nbsp;;&nbsp; <code>n<sub>X</sub> = 0.20 + 0.30 = 0.50 mol</code><br/><code>M̅<sub>X</sub></code> = ${frac("19.60 g", "0.50 mol")} = <code>39.2 g/mol</code> &nbsp;⇒&nbsp; <code>d<sub>X/H₂</sub></code> = ${frac("39.2", "2.00")} = <b>19.6</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm tra giới hạn kẹp: vì <code>32.0 &lt; M̅<sub>X</sub> = 39.2 &lt; 44.0</code> nên tỉ khối với <code>H₂</code> phải nằm trong khoảng <code>16.0 &lt; d<sub>X/H₂</sub> &lt; 22.0</code>, và lệch gần về phía <code>22.0</code> do số mol <code>CO₂</code> lớn hơn <code>O₂</code> (<code>0.30 &gt; 0.20</code>). <i>Bẫy thường gặp:</i> (1) Quên chia cho <code>M(H₂) = 2.00</code> nên điền nhầm giá trị <code>M̅<sub>X</sub> = 39.2</code>; (2) Đọc lướt nhầm "tỉ khối so với hiđro" thành "tỉ khối so với không khí" rồi đem chia cho <code>29</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "org",
          topicId: 105,
          subExam: 2,
          sourceTag: "HSG KHTN 7",
          unit: "g",
          acceptedAnswers: ["5.4","5.40","5,4","5,40"],
          tolerance: {"value":5.4,"relTol":0.005,"absTol":0.04},
          placeholder: "Nhập khối lượng nước H₂O...",
          promptHtml: `Đốt cháy hoàn toàn <code>3.00 g</code> một hiđrocacbon khí <code>Y</code> (chỉ chứa hai nguyên tố <code>C</code> và <code>H</code>) trong oxy dư, dẫn toàn bộ sản phẩm cháy qua bình hấp thụ thấy thu được đúng <code>8.80 g</code> khí <code>CO₂</code> và <code>m gam</code> nước <code>H₂O</code>. Cho <code>C = 12.0, H = 1.0, O = 16.0</code>. Tính khối lượng nước <code>m</code> thu được (theo đơn vị <code>g</code>).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Khối lượng mẫu hiđrocacbon khí <code>Y</code> đem đốt là <code>m<sub>Y</sub> = 3.00 g</code> (vì <code>Y</code> là hiđrocacbon nên phân tử <b>chỉ gồm hai nguyên tố <code>C</code> và <code>H</code></b>, hoàn toàn không chứa nguyên tố <code>O</code>). Khối lượng khí <code>CO₂</code> thu được là <code>m(CO₂) = 8.80 g</code>, với <code>M(CO₂) = 12.0 + 2 × 16.0 = 44.0 g/mol</code> và <code>M(H₂O) = 2 × 1.0 + 16.0 = 18.0 g/mol</code>. Quy đổi ngay số mol <code>CO₂</code>: <code>n(CO₂) = 8.80 ÷ 44.0 = 0.200 mol</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Áp dụng Định luật Bảo toàn Nguyên tố cho Cacbon, Định luật Bảo toàn Khối lượng các nguyên tố cấu thành hợp chất <code>Y</code>, và Bảo toàn Nguyên tố Hiđro khi chuyển thành nước:</p><div class="math-block"><code>n(C trong Y) = n(CO₂)</code> &nbsp;;&nbsp; <code>m<sub>Y</sub> = m<sub>C</sub> + m<sub>H</sub></code> &nbsp;;&nbsp; <code>n(H₂O)</code> = ${frac("1", "2")} · <code>n(H trong Y)</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Tính khối lượng Cacbon từ số mol <code>CO₂</code>, trừ khỏi <code>m<sub>Y</sub></code> để tìm khối lượng Hiđro rồi quy ra khối lượng nước <code>m(H₂O)</code>:</p><div class="math-block"><code>m<sub>C</sub> = 0.200 × 12.0 = 2.40 g</code> &nbsp;⇒&nbsp; <code>m<sub>H</sub> = m<sub>Y</sub> − m<sub>C</sub> = 3.00 − 2.40 = 0.60 g</code><br/><code>n(H)</code> = ${frac("0.60 g", "1.0 g/mol")} = <code>0.600 mol</code> &nbsp;⇒&nbsp; <code>n(H₂O)</code> = ${frac("0.600", "2")} = <code>0.300 mol</code> &nbsp;⇒&nbsp; <code>m(H₂O) = 0.300 × 18.0</code> = <b>5.40 g</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm chứng bằng công thức phân tử và bảo toàn khối lượng toàn phản ứng: tỉ lệ <code>n(C) : n(H) = 0.200 : 0.600 = 1 : 3 ⇒ Y</code> là khí etan <code>C₂H₆</code> (<code>M = 2 × 12.0 + 6 × 1.0 = 30.0 g/mol</code>; <code>0.100 mol × 30.0 = 3.00 g</code>, phương trình cháy <code>2C₂H₆ + 7O₂</code> ${rxn("t°")} <code>4CO₂ + 6H₂O</code>). Với <code>M(O₂) = 2 × 16.0 = 32.0 g/mol</code>, lượng oxy phản ứng là <code>n(O₂) = ½[2·n(CO₂) + n(H₂O)] = ½(0.400 + 0.300) = 0.350 mol ⇒ m(O₂) = 0.350 × 32.0 = 11.20 g</code>; kiểm tra <code>m<sub>Y</sub> + m(O₂) = 3.00 + 11.20 = 14.20 g = 8.80 + 5.40 = m(CO₂) + m(H₂O)</code> (khớp 100%!). <i>Bẫy thường gặp:</i> Quên chia đôi số mol nguyên tử <code>H</code> khi tính <code>n(H₂O)</code> dẫn tới kết quả sai gấp đôi (<code>0.600 × 18.0 = 10.8 g</code>).</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 3 (CẤP 1 QUỐC TẾ — LỚP 6–7): CEF MỸ • RSC ANH • CHEMIE – DIE STIMMT! ĐỨC
       ---------------------------------------------------------------------- */
    {
      id: "chem_exam_03",
      level: 1,
      sourceBadge: "CEF Mỹ • RSC Top of the Bench • Chemie – die stimmt! Đức",
      title: "Đề Thi Số 3 (Cấp 1 Quốc Tế): Đấu Trường Hóa Học Trẻ Mỹ (CEF), Anh (RSC) & Đức (Chemie – die stimmt!)",
      subtitle: "Chỉ thị pH tự nhiên & trung hòa kháng axit, thu khí đẩy nước & túi khí an toàn NaN₃, đồng vị – bảo toàn khối lượng, kết tinh độ tan, sắc ký và hóa học xanh.",
      description: "Tuyển tập câu hỏi thực tiễn từ You Be The Chemist Challenge (CEF Mỹ), RSC Top of the Bench (Anh) và Chemie – die stimmt! (Đức): chỉ thị bắp cải tím anthocyanin & viên kháng axit dạ dày, ống đo khí Eudiometer & túi khí ô tô NaN₃, độ kinh tế nguyên tử Hóa học xanh, kết tinh độ tan và sắc ký giấy.",
      durationMinutes: 50,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "analyt",
          topicId: 107,
          subExam: 2,
          sourceTag: "CEF Mỹ & RSC Top of the Bench",
          promptHtml: `Dịch chiết bắp cải tím chứa sắc tố tự nhiên <b>anthocyanin</b> đổi màu nhạy theo thang <code>pH</code>: <b>đỏ tươi</b> ở <code>pH ≤ 3</code>, <b>tím hồng</b> ở <code>pH ≈ 5–6</code>, <b>tím trung tính</b> ở <code>pH = 7</code>, <b>xanh lam</b> ở <code>pH ≈ 8–9</code>, và <b>vàng lục</b> ở <code>pH ≥ 12</code>. Nhỏ vài giọt dịch chiết bắp cải tím vào ba ống nghiệm chứa: <code>(1)</code> nước cốt chanh (<code>pH = 2.4</code>), <code>(2)</code> dung dịch muối nở baking soda <code>NaHCO₃</code> (<code>pH = 8.4</code>), và <code>(3)</code> nước cất tinh khiết trung tính (<code>pH = 7.0</code>). Nhận xét nào sau đây về màu sắc và tỉ lệ nồng độ ion <code>H⁺</code> là <b>đúng</b>?`,
          options: [
            { key: "A", html: `Ống <code>(1)</code> hóa xanh lam, ống <code>(2)</code> hóa đỏ tươi, ống <code>(3)</code> màu tím; nồng độ <code>[H⁺]</code> trong ống <code>(1)</code> gấp <code>6</code> lần ống <code>(2)</code>.` },
            { key: "B", html: `Ống <code>(1)</code> hóa đỏ tươi, ống <code>(2)</code> hóa xanh lam, ống <code>(3)</code> màu tím; nồng độ <code>[H⁺]</code> trong ống <code>(1)</code> cao gấp <code>10⁶</code> (<code>1 000 000</code>) lần so với ống <code>(2)</code>.` },
            { key: "C", html: `Ống <code>(1)</code> hóa đỏ tươi, ống <code>(2)</code> hóa vàng lục, ống <code>(3)</code> màu xanh lam; nồng độ <code>[H⁺]</code> trong ống <code>(1)</code> cao gấp <code>60</code> lần ống <code>(2)</code>.` },
            { key: "D", html: `Ống <code>(1)</code> hóa tím hồng, ống <code>(2)</code> hóa đỏ tươi, ống <code>(3)</code> không màu; nồng độ <code>[H⁺]</code> trong ống <code>(2)</code> cao gấp <code>10⁶</code> lần ống <code>(1)</code>.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Thang đo <code>pH</code> của Sørensen là thang <b>logarit thập phân âm</b> của nồng độ ion hiđro <code>[H⁺]</code> (tính theo <code>mol/L</code>): <code>pH = −log₁₀[H⁺] ⇔ [H⁺] = 10<sup>−pH</sup></code>. Do đó, cứ giảm <code>1.0</code> đơn vị <code>pH</code> thì độ axit <code>[H⁺]</code> tăng gấp <code>10</code> lần. Đối chiếu ba mẫu dung dịch:</p><div class="math-block">• Ống <code>(1)</code> (chanh, <code>pH₁ = 2.4 ≤ 3</code>, axit mạnh): anthocyanin hóa <b>đỏ tươi</b>, <code>[H⁺]₁ = 10<sup>−2.4</sup> M</code>.<br/>• Ống <code>(2)</code> (<code>NaHCO₃</code>, <code>pH₂ = 8.4 ∈ [8, 9]</code>, kiềm yếu): anthocyanin hóa <b>xanh lam</b>, <code>[H⁺]₂ = 10<sup>−8.4</sup> M</code>.<br/>• Ống <code>(3)</code> (nước cất, <code>pH₃ = 7.0</code>, trung tính): anthocyanin giữ màu <b>tím trung tính</b>.<br/>Tỉ số nồng độ <code>H⁺</code>: &nbsp; ${frac("[H⁺]₁", "[H⁺]₂")} = ${frac("10<sup>−2.4</sup>", "10<sup>−8.4</sup>")} = <code>10<sup>8.4 − 2.4</sup> = 10⁶ = 1 000 000</code> lần!</div><p><b>Bước 2 (Giải thích chi tiết vì sao chọn đáp án đúng và vì sao 3 phương án nhiễu còn lại SAI):</b></p><ul><li><b>Phương án A (SAI):</b> Đảo ngược hoàn toàn màu chỉ thị giữa môi trường axit (<code>pH = 2.4</code> phải đỏ tươi, không phải xanh lam) và kiềm yếu (<code>pH = 8.4</code>), đồng thời mắc sai lầm lấy hiệu số tuyến tính <code>8.4 − 2.4 = 6</code> thay cho hàm mũ cơ số <code>10</code>.</li><li><b>Phương án B (ĐÚNG):</b> Xác định chuẩn xác dải màu anthocyanin ở cả ba vùng <code>pH</code> (đỏ tươi – xanh lam – tím) và tính đúng quy luật logarit <code>10<sup>6.0</sup> = 1 000 000</code> lần.</li><li><b>Phương án C (SAI):</b> Màu vàng lục của anthocyanin chỉ xuất hiện trong môi trường kiềm rất mạnh (<code>pH ≥ 12</code> như dung dịch <code>NaOH</code>, không phải <code>NaHCO₃ pH = 8.4</code>), nước cất không có màu xanh lam, và tỉ số <code>6 × 10 = 60</code> lần là phép nhân tuyến tính sai bản chất logarit.</li><li><b>Phương án D (SAI):</b> Nhầm chiều biến thiên của thang <code>pH</code>: giá trị <code>pH</code> càng lớn thì nồng độ <code>[H⁺]</code> càng <b>nhỏ</b> (ống <code>(2)</code> có <code>[H⁺]</code> nhỏ hơn ống <code>(1)</code> tới <code>10⁶</code> lần chứ không phải cao hơn), và anthocyanin ở <code>pH = 7.0</code> có màu tím chứ không phải không màu như phenolphtalein.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "lab",
          topicId: 106,
          subExam: 2,
          sourceTag: "RSC Top of the Bench — Pháp Y Sắc Ký",
          promptHtml: `Trong bài thực nghiệm pháp y trẻ <i>RSC Top of the Bench</i>, học sinh phân tích vết mực xanh thực phẩm <code>M</code> trên tờ giấy sắc ký cao <code>10.0 cm</code>. Vạch xuất phát bằng bút chì được kẻ cách mép dưới tờ giấy <code>1.5 cm</code>. Khi dung môi dâng lên tới vạch tiền tuyến cách mép dưới tờ giấy <code>9.5 cm</code> thì lấy bản sắc ký ra sấy khô, thấy vết mực <code>M</code> tách thành hai đốm màu: đốm vàng <code>Y</code> có tâm cách mép dưới tờ giấy <code>4.7 cm</code> và đốm lam <code>B</code> có tâm cách mép dưới tờ giấy <code>7.9 cm</code>. Cặp hệ số lưu <code>(R<sub>f</sub>(Y) ; R<sub>f</sub>(B))</code> đúng là:`,
          options: [
            { key: "A", html: `<code>R<sub>f</sub>(Y) = 0.40</code> và <code>R<sub>f</sub>(B) = 0.80</code>` },
            { key: "B", html: `<code>R<sub>f</sub>(Y) = 0.49</code> và <code>R<sub>f</sub>(B) = 0.83</code>` },
            { key: "C", html: `<code>R<sub>f</sub>(Y) = 0.32</code> và <code>R<sub>f</sub>(B) = 0.64</code>` },
            { key: "D", html: `<code>R<sub>f</sub>(Y) = 0.60</code> và <code>R<sub>f</sub>(B) = 0.20</code>` }
          ],
          correctOption: "A",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Theo chuẩn thực hành sắc ký phẳng IUPAC, mọi quãng đường dịch chuyển để tính hệ số lưu <code>R<sub>f</sub></code> <b>bắt buộc phải đo từ vạch chì xuất phát</b> (nơi chấm mẫu ban đầu, cách mép dưới <code>y₀ = 1.5 cm</code>), tuyệt đối không đo từ mép dưới cùng của tờ giấy! Ta trừ tọa độ gốc <code>y₀ = 1.5 cm</code> cho cả tiền tuyến dung môi lẫn hai tâm đốm màu:</p><div class="math-block"><code>d<sub>dung môi</sub> = 9.5 − 1.5 = 8.0 cm</code> &nbsp;;&nbsp; <code>d(Y) = 4.7 − 1.5 = 3.2 cm</code> &nbsp;;&nbsp; <code>d(B) = 7.9 − 1.5 = 6.4 cm</code><br/><code>R<sub>f</sub>(Y)</code> = ${frac("3.2 cm", "8.0 cm")} = <b>0.40</b> &nbsp;;&nbsp; <code>R<sub>f</sub>(B)</code> = ${frac("6.4 cm", "8.0 cm")} = <b>0.80</b></div><p><b>Bước 2 (Giải thích chi tiết vì sao chọn đáp án đúng và vì sao 3 phương án nhiễu còn lại SAI):</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Quy chiếu chuẩn xác mọi khoảng cách về vạch chì xuất phát (<code>y₀ = 1.5 cm</code>), cho <code>R<sub>f</sub>(Y) = 0.40</code> và <code>R<sub>f</sub>(B) = 0.80</code> (đốm lam <code>B</code> có ái lực mạnh hơn với pha động nên chạy nhanh gấp đôi đốm vàng <code>Y</code>).</li><li><b>Phương án B (SAI):</b> Mắc bẫy kinh điển lấy tọa độ đo trực tiếp từ mép dưới tờ giấy mà quên trừ <code>1.5 cm</code>: <code>4.7 ÷ 9.5 ≈ 0.49</code> và <code>7.9 ÷ 9.5 ≈ 0.83</code>.</li><li><b>Phương án C (SAI):</b> Đã trừ đúng vạch xuất phát ở tử số (<code>3.2 cm</code> và <code>6.4 cm</code>) nhưng lại đem chia nhầm cho tổng chiều cao cả tờ giấy sắc ký (<code>10.0 cm</code>) thay vì quãng đường thực tế của tiền tuyến dung môi (<code>8.0 cm</code>).</li><li><b>Phương án D (SAI):</b> Tính nhầm phần bù từ đỉnh dung môi đo ngược xuống (<code>(9.5 − 4.7) ÷ 8.0 = 0.60</code> và <code>(9.5 − 7.9) ÷ 8.0 = 0.20</code>), làm đảo ngược thứ tự tốc độ di chuyển của hai cấu tử màu.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "analyt",
          topicId: 103,
          subExam: 3,
          sourceTag: "Chemie – die stimmt! (Đức)",
          promptHtml: `Biết độ tan của muối amoni clorua (<code>NH₄Cl</code>, kết tinh ở dạng tinh thể khan không ngậm nước) trong nước ở <code>80 °C</code> là <code>S₈₀ = 65.0 g / 100 g H₂O</code> và ở <code>20 °C</code> là <code>S₂₀ = 37.0 g / 100 g H₂O</code>. Khi làm nguội <code>495 g</code> dung dịch <code>NH₄Cl</code> <b>bão hòa</b> từ <code>80 °C</code> xuống <code>20 °C</code> trong bình kín (không bay hơi nước), khối lượng tinh thể <code>NH₄Cl</code> khan kết tinh tách ra dưới đáy bình là:`,
          options: [
            { key: "A", html: `<code>28.0 g</code>` },
            { key: "B", html: `<code>111.0 g</code>` },
            { key: "C", html: `<code>138.6 g</code>` },
            { key: "D", html: `<code>84.0 g</code>` }
          ],
          correctOption: "D",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Vì muối <code>NH₄Cl</code> kết tinh ở dạng tinh thể khan trong bình đậy kín nên <b>khối lượng dung môi nước <code>m(H₂O)</code> giữ nguyên bất biến</b> suốt quá trình hạ nhiệt độ từ <code>80 °C</code> xuống <code>20 °C</code>. Ở <code>80 °C</code> (<code>S₈₀ = 65.0 g / 100 g H₂O</code>), cứ <code>100.0 g H₂O</code> hòa tan tối đa <code>65.0 g NH₄Cl</code> tạo thành <code>100.0 + 65.0 = 165.0 g</code> dung dịch bão hòa. Từ đó ta giải thành phần của <code>495 g</code> dung dịch bão hòa ở <code>80 °C</code> và lượng muối tối đa còn giữ lại trong nước cái ở <code>20 °C</code>:</p><div class="math-block"><code>m(H₂O)</code> = 495 × ${frac("100.0", "165.0")} = <code>300.0 g</code> &nbsp;;&nbsp; <code>m(NH₄Cl)<sub>80°C</sub></code> = 495 × ${frac("65.0", "165.0")} = <code>195.0 g</code><br/><code>m(NH₄Cl còn tan)<sub>20°C</sub></code> = ${frac("300.0", "100.0")} × 37.0 = <code>111.0 g</code> &nbsp;⇒&nbsp; <code>m(NH₄Cl↓) = 195.0 − 111.0</code> = <b>84.0 g</b></div><p><b>Bước 2 (Giải thích chi tiết vì sao chọn đáp án đúng và vì sao 3 phương án nhiễu còn lại SAI):</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>28.0 g</code> (<code>= 65.0 − 37.0</code>) chỉ là lượng muối kết tinh tính trên <code>100.0 g H₂O</code> (ứng với <code>165.0 g</code> dung dịch bão hòa đầu), quên nhân hệ số tỉ lệ <code>495 ÷ 165 = 3.00</code> cho lượng mẫu thực tế có chứa <code>300.0 g H₂O</code>.</li><li><b>Phương án B (SAI):</b> Giá trị <code>111.0 g</code> là khối lượng <code>NH₄Cl</code> <b>vẫn còn nằm lại trong dung dịch bão hòa</b> ở <code>20 °C</code>, chưa thực hiện phép trừ khỏi <code>195.0 g</code> muối ban đầu để tìm lượng tinh thể tách ra.</li><li><b>Phương án C (SAI):</b> Giá trị <code>138.6 g</code> sinh ra do bẫy đồng nhất sai khối lượng dung dịch <code>495 g</code> với khối lượng nước nguyên chất rồi tính <code>(495 ÷ 100) × (65.0 − 37.0) = 138.6 g</code> (quên rằng trong <code>495 g</code> dung dịch đã có sẵn <code>195 g</code> chất tan!).</li><li><b>Phương án D (ĐÚNG):</b> Bảo toàn chuẩn xác <code>300.0 g</code> nước không đổi và tính lượng muối vượt quá giới hạn bão hòa ở <code>20 °C</code>: <code>(65.0 − 37.0) × (300.0 ÷ 100.0) = 28.0 × 3.00 = 84.0 g</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "atom",
          topicId: 101,
          subExam: 2,
          sourceTag: "RSC Top of the Bench & Chemie – die stimmt!",
          promptHtml: `Magie (<code>Mg</code>, số hiệu nguyên tử <code>Z = 12</code>) là kim loại nhẹ chiến lược trong chế tạo hợp kim hàng không tiết kiệm nhiên liệu. Trong tự nhiên, <code>Mg</code> gồm ba đồng vị bền: <code>²⁴Mg</code> (chiếm <code>79.0%</code> số nguyên tử), <code>²⁵Mg</code> (chiếm <code>10.0%</code> số nguyên tử) và <code>²⁶Mg</code> (chiếm <code>11.0%</code> số nguyên tử). Đặc biệt, dải băng <code>Mg</code> đang cháy sáng chói vẫn tiếp tục cháy mãnh liệt khi đưa vào bình khí <code>CO₂</code> theo phương trình <code>2Mg(r) + CO₂(k)</code> ${rxn("t°")} <code>2MgO(r) + C(r)</code>. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Hạt nhân của ba đồng vị <code>²⁴Mg, ²⁵Mg, ²⁶Mg</code> đều có cùng <code>12</code> proton, còn số nơtron lần lượt là <code>12, 13</code> và <code>14</code> nơtron.`, isTrue: true },
            { html: `Coi nguyên tử khối của từng đồng vị xấp xỉ bằng số khối, nguyên tử khối trung bình của <code>Mg</code> tự nhiên tính từ thành phần trên bằng <code>24.32</code>.`, isTrue: true },
            { html: `Khi nguyên tử <code>²⁴Mg</code> nhường <code>2</code> electron hóa trị để tạo thành cation <code>²⁴Mg²⁺</code>, hạt nhân của ion này có <code>14</code> proton và lớp vỏ có <code>12</code> electron.`, isTrue: false },
            { html: `Tuyệt đối không dùng bình chữa cháy khí <code>CO₂</code> để dập đám cháy kim loại <code>Mg</code>; nếu đốt cháy hoàn toàn <code>4.864 g Mg</code> tự nhiên (<code>A̅ = 24.32</code>) trong khí <code>CO₂</code> dư (<code>C = 12.0, O = 16.0</code>) thì tổng khối lượng hỗn hợp rắn thu được (<code>MgO + C</code>) bằng <code>9.264 g</code>.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Hệ số &amp; Quy luật nền tảng của thí nghiệm / hệ thống):</b> Mọi đồng vị của cùng nguyên tố Magie đều có số proton bất biến <code>Z = p = 12</code>; số nơtron từng đồng vị là <code>n<sub>i</sub> = A<sub>i</sub> − 12</code>. Nguyên tử khối trung bình của <code>Mg</code> tự nhiên và định luật bảo toàn khối lượng cho phản ứng cháy trong <code>CO₂</code> được thiết lập như sau:</p><div class="math-block"><code>A̅(Mg)</code> = ${frac("24 × 79.0 + 25 × 10.0 + 26 × 11.0", "100")} = ${frac("1896 + 250 + 286", "100")} = <code>24.32</code><br/><code>2Mg(r) + CO₂(k)</code> ${rxn("t°")} <code>2MgO(r) + C(r)</code> &nbsp;⇒&nbsp; <code>m<sub>rắn sau</sub> = m(MgO) + m(C) = m(Mg) + m(CO₂ pư)</code></div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Với <code>Z = 12</code>, cả ba đồng vị đều có <code>12</code> proton; số nơtron lần lượt là <code>24 − 12 = 12</code> (ở <code>²⁴Mg</code>), <code>25 − 12 = 13</code> (ở <code>²⁵Mg</code>) và <code>26 − 12 = 14</code> (ở <code>²⁶Mg</code>).</li><li><b>b) [ĐÚNG]:</b> Tổng phần trăm ba đồng vị là <code>79.0% + 10.0% + 11.0% = 100.0%</code>; trung bình cộng gia quyền cho <code>A̅(Mg) = 2432 ÷ 100 = 24.32</code>.</li><li><b>c) [SAI]:</b> Phản ứng hóa học tạo ion chỉ làm thay đổi số electron ở lớp vỏ ngoài cùng, hoàn toàn không chạm tới hạt nhân! Khi nguyên tử <code>²⁴Mg</code> (<code>12p, 12n, 12e</code>, cấu hình <code>1s² 2s² 2p⁶ 3s²</code>) nhường <code>2</code> electron theo bán phản ứng <code>²⁴Mg ⟶ ²⁴Mg²⁺ + 2e⁻</code>, hạt nhân vẫn giữ nguyên <b>đúng <code>12</code> proton</b> (và <code>12</code> nơtron), còn lớp vỏ giảm xuống còn <b><code>12 − 2 = 10</code> electron</b> (cấu hình bền <code>1s² 2s² 2p⁶</code> đẳng electron với khí hiếm <code>Ne</code>).</li><li><b>d) [ĐÚNG]:</b> Vì <code>Mg</code> có ái lực với oxy rất mạnh, khử được cả <code>CO₂</code> sinh nhiệt lớn và muội than đen <code>C</code> nên xịt <code>CO₂</code> vào đám cháy <code>Mg</code> chỉ làm lửa bùng dữ dội hơn! Định lượng: <code>n(Mg) = 4.864 ÷ 24.32 = 0.200 mol ⇒ n(CO₂ pư) = 0.200 ÷ 2 = 0.100 mol ⇒ m(CO₂ pư) = 0.100 × 44.0 = 4.400 g</code>. Theo Bảo toàn Khối lượng, <code>m<sub>rắn</sub> = 4.864 + 4.400 = 9.264 g</code> (kiểm chứng từng chất: <code>0.200 × 40.32 g MgO + 0.100 × 12.0 g C = 8.064 + 1.200 = 9.264 g</code>).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "phys",
          topicId: 108,
          subExam: 2,
          sourceTag: "CEF Mỹ — Hóa Học Túi Khí An Toàn Ô Tô",
          promptHtml: `Mô-đun túi khí an toàn ô tô chứa hỗn hợp bột rắn gồm natri azit <code>NaN₃</code> (<code>M = 65.0 g/mol</code>), kali nitrat <code>KNO₃</code> và silic đioxit <code>SiO₂</code>. Khi cảm biến va chạm kích hoạt tia lửa điện, trong vòng <code>0.03 giây</code> xảy ra chuỗi ba phản ứng hoàn toàn:<br/><code>(1) 2NaN₃(r)</code> ${rxn("t°")} <code>2Na(r) + 3N₂(k)</code> &nbsp;;&nbsp; <code>(2) 10Na(r) + 2KNO₃(r)</code> ${rxn("t°")} <code>K₂O(r) + 5Na₂O(r) + N₂(k)</code><br/><code>(3) K₂O(r) + Na₂O(r) + SiO₂(r)</code> ${rxn("t°")} <code>Thủy tinh silicat kiềm bền, trơ</code>.<br/>Xét một mô-đun nạp đúng <code>65.0 g NaN₃</code> cùng lượng vừa đủ <code>KNO₃</code> và <code>SiO₂</code>. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Phản ứng <code>(1)</code> giải phóng <code>1.50 mol</code> khí <code>N₂</code>, còn phản ứng <code>(2)</code> tiêu hủy toàn bộ <code>1.00 mol Na</code> sinh thêm <code>0.10 mol</code> khí <code>N₂</code>, nâng tổng lượng khí <code>N₂</code> bơm túi lên <code>1.60 mol</code>.`, isTrue: true },
            { html: `Ở điều kiện <code>25 °C, 1.00 atm</code> (thể tích mol khí <code>V<sub>m</sub> = 24.5 L/mol</code>), tổng thể tích khí <code>N₂</code> sinh ra từ <code>65.0 g NaN₃</code> bằng <code>39.2 L</code>.`, isTrue: true },
            { html: `Hai chất <code>KNO₃</code> và <code>SiO₂</code> đóng vai trò là <b>chất xúc tác</b> làm tăng tốc độ phân hủy <code>NaN₃</code> nên khối lượng của chúng giữ nguyên không đổi sau khi túi khí bung.`, isTrue: false },
            { html: `Nếu giữ nguyên <code>1.60 mol N₂</code> trong khoang túi kín có thể tích cố định <code>35.0 L</code>, khi khí nóng vừa sinh ra ở <code>127 °C</code> (<code>400 K</code>) nguội dần về <code>27 °C</code> (<code>300 K</code>) thì áp suất khí trong túi giữ nguyên không đổi.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Hệ số &amp; Quy luật nền tảng của thí nghiệm / hệ thống):</b> Số mol chất sinh khí chính là <code>n(NaN₃) = 65.0 g ÷ 65.0 g/mol = 1.00 mol</code>. Ghép nối tiếp phương trình <code>(1)</code> và <code>(2)</code> bằng cách khử trung gian kim loại <code>Na</code> (nhân <code>(1)</code> với <code>5</code> rồi cộng với <code>(2)</code>: <code>10NaN₃ + 2KNO₃ ⟶ K₂O + 5Na₂O + 16N₂↑</code>), cứ <code>10 mol NaN₃</code> tạo ra tổng cộng <code>15 + 1 = 16 mol N₂</code> (tỉ lệ hợp thức toàn trình <code>n(N₂) = 1.6 · n(NaN₃)</code>):</p><div class="math-block"><code>n₁(N₂)</code> = ${frac("3", "2")} × <code>1.00 = 1.50 mol</code> &nbsp;;&nbsp; <code>n(Na) = 1.00 mol</code> &nbsp;⇒&nbsp; <code>n₂(N₂)</code> = ${frac("1", "10")} × <code>1.00 = 0.10 mol</code><br/><code>n(N₂)<sub>tổng</sub> = 1.50 + 0.10 = 1.60 mol</code> &nbsp;⇒&nbsp; <code>V(N₂)<sub>25°C, 1 atm</sub> = 1.60 × 24.5 = 39.2 L</code></div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Từ <code>1.00 mol NaN₃</code>, phản ứng <code>(1)</code> sinh <code>1.50 mol N₂</code> và <code>1.00 mol Na</code>; toàn bộ <code>1.00 mol Na</code> này bị <code>0.20 mol KNO₃</code> oxi hóa hết ở phản ứng <code>(2)</code> sinh thêm <code>1.00 ÷ 10 = 0.10 mol N₂</code>, cho tổng lượng khí nitơ đúng bằng <code>1.60 mol</code>.</li><li><b>b) [ĐÚNG]:</b> Nhân tổng số mol khí với thể tích mol ở <code>25 °C, 1.00 atm</code>: <code>V = 1.60 mol × 24.5 L/mol = 39.2 L</code>.</li><li><b>c) [SAI]:</b> <code>KNO₃</code> và <code>SiO₂</code> <b>không phải là chất xúc tác</b> mà là <b>các chất tham gia phản ứng tiêu hủy sản phẩm độc hại</b> (khối lượng của chúng bị tiêu thụ hết theo tỉ lệ hợp thức!): kim loại <code>Na</code> sinh ra ở <code>(1)</code> cực kỳ hoạt động, dễ bốc cháy gây bỏng nặng khi gặp hơi ẩm nên cần <code>KNO₃</code> oxi hóa ngay thành <code>K₂O, Na₂O</code>; sau đó các oxit bazơ ăn mòn mạnh này lại được <code>SiO₂</code> trung hòa axit–bazơ nhiệt độ cao ở <code>(3)</code> thành hạt thủy tinh silicat hoàn toàn trơ và an toàn cho hành khách.</li><li><b>d) [SAI]:</b> Trong bình thể tích cố định <code>V = 35.0 L</code> với lượng khí <code>n = 1.60 mol</code> không đổi, theo Định luật đẳng tích Gay-Lussac (<code>P ÷ T = n · R ÷ V = const</code>), áp suất tỉ lệ thuận với nhiệt độ tuyệt đối <code>T</code>. Khi <code>T</code> hạ từ <code>400 K</code> về <code>300 K</code>, áp suất trong túi <b>giảm đi còn <code>300 ÷ 400 = 75%</code></b> (cụ thể giảm từ <code>1.50 atm</code> xuống <code>1.12 atm</code>), không thể giữ nguyên không đổi!</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "inorg",
          topicId: 102,
          subExam: 1,
          sourceTag: "RSC Top of the Bench — Hóa Học Xanh",
          unit: "%",
          acceptedAnswers: ["64","64.0","64,0"],
          tolerance: {"value":64,"relTol":0.005,"absTol":0.1},
          placeholder: "Nhập độ kinh tế nguyên tử AE (%)...",
          promptHtml: `Tại vòng chung kết <i>RSC Top of the Bench</i> (Anh Quốc), công nghệ <b>Hóa học xanh</b> thu hồi khí nhà kính <code>CO₂</code> bằng cách hiđro hóa xúc tác thành nhiên liệu sạch metanol theo phản ứng: <code>CO₂(k) + 3H₂(k)</code> ${rxn("Cu/ZnO, t°, p")} <code>CH₃OH(l) + H₂O(l)</code>. Cho <code>C = 12.0, H = 1.0, O = 16.0</code>. Nếu <b>sản phẩm đích duy nhất</b> cần thu là metanol <code>CH₃OH</code> (còn nước là sản phẩm phụ), hãy tính <b>Độ kinh tế nguyên tử</b> (<i>Atom Economy</i>, theo đơn vị <code>%</code>) được định nghĩa bằng tỉ số giữa khối lượng mol sản phẩm đích trên tổng khối lượng mol của tất cả các chất tham gia theo đúng hệ số phương trình.`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Xét phương trình hóa học đã cân bằng với hệ số nguyên tối giản: <code>1 mol CO₂</code> tác dụng vừa đủ với <code>3 mol H₂</code> tạo thành <code>1 mol</code> sản phẩm đích metanol <code>CH₃OH</code> và <code>1 mol</code> sản phẩm phụ <code>H₂O</code>. Tính khối lượng mol của từng chất từ nguyên tử khối chuẩn: <code>M(CO₂) = 12.0 + 2 × 16.0 = 44.0 g/mol</code>; <code>M(H₂) = 2 × 1.0 = 2.0 g/mol</code>; <code>M(CH₃OH) = 12.0 + 4 × 1.0 + 16.0 = 32.0 g/mol</code>; <code>M(H₂O) = 2 × 1.0 + 16.0 = 18.0 g/mol</code>.</p><p><b>Bước 2 (Thiết lập định luật / phương trình gốc):</b> Theo Định luật Bảo toàn Khối lượng và tiêu chuẩn Hóa học xanh của Barry Trost, tổng khối lượng mol các chất tham gia bằng tổng khối lượng mol toàn bộ sản phẩm, và Độ kinh tế nguyên tử (<code>AE%</code>) đo phần trăm khối lượng nguyên tử đầu vào được giữ lại trong sản phẩm mong muốn:</p><div class="math-block"><code>∑M<sub>tham gia</sub> = 1 · M(CO₂) + 3 · M(H₂) = M(CH₃OH) + M(H₂O)</code><br/><code>AE%</code> = ${frac("M(CH₃OH)", "1 · M(CO₂) + 3 · M(H₂)")} × 100%</div><p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Thay các giá trị khối lượng mol đã tính ở Bước 1 vào công thức:</p><div class="math-block"><code>∑M<sub>tham gia</sub> = 44.0 + 3 × 2.0 = 44.0 + 6.0 = 50.0 g/mol</code><br/><code>AE%</code> = ${frac("32.0 g/mol", "50.0 g/mol")} × 100% = <code>0.640 × 100%</code> = <b>64.0%</b></div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy sai lầm):</b> Kiểm tra phần bù sản phẩm phụ: tỉ lệ khối lượng nguyên tử chuyển vào nước thải <code>H₂O</code> là <code>(18.0 ÷ 50.0) × 100% = 36.0%</code>; tổng <code>64.0% + 36.0% = 100.0%</code> tuân thủ tuyệt đối Định luật Bảo toàn Khối lượng (<code>32.0 + 18.0 = 50.0 g/mol</code>). <i>Bẫy thường gặp:</i> (1) Quên nhân hệ số hợp thức <code>3</code> cho phân tử <code>H₂</code> ở mẫu số (chia nhầm <code>32.0 ÷ (44.0 + 2.0) = 69.6%</code>); (2) Lấy <code>M(CH₃OH) ÷ M(CO₂) = 32 ÷ 44 = 72.7%</code> mà bỏ sót khối lượng chất phản ứng thứ hai là <code>3H₂</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "analyt",
          topicId: 107,
          subExam: 1,
          sourceTag: "CEF You Be The Chemist (Mỹ)",
          unit: "mmol",
          acceptedAnswers: ["24","24.0","24,0"],
          tolerance: {"value":24,"relTol":0.005,"absTol":0.05},
          placeholder: "Nhập tổng số mmol HCl được trung hòa...",
          promptHtml: `Một viên thuốc nhai kháng axit dạ dày (<i>Extra-Strength Antacid</i>) chứa đồng thời <code>312 mg Al(OH)₃</code> (<code>M = 78.0 g/mol</code>) và <code>504 mg MgCO₃</code> (<code>M = 84.0 g/mol</code>), phần khối lượng còn lại là hương liệu và tá dược trơ không tác dụng với axit. Khi vào dạ dày, cả hai hoạt chất phản ứng hoàn toàn với axit <code>HCl</code> trong dịch vị tạo muối clorua tan, khí <code>CO₂</code> và nước. Tính tổng số milimol (<code>mmol</code>) <code>HCl</code> tối đa được trung hòa bởi <code>1</code> viên thuốc trên.`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Xét trong <code>1</code> viên thuốc kháng axit, ta quy đổi trực tiếp khối lượng từng hoạt chất (đơn vị <code>mg</code>) sang số milimol (<code>1 mmol = 10<sup>−3</sup> mol</code>, ứng với <code>1 mmol</code> có khối lượng bằng <code>M</code> tính theo <code>mg</code>): hoạt chất nhôm hiđroxit có <code>m(Al(OH)₃) = 312 mg</code>, <code>M(Al(OH)₃) = 27.0 + 3 × (16.0 + 1.0) = 78.0 g/mol = 78.0 mg/mmol ⇒ n(Al(OH)₃) = 312 ÷ 78.0 = 4.00 mmol</code>; hoạt chất magie cacbonat có <code>m(MgCO₃) = 504 mg</code>, <code>M(MgCO₃) = 24.0 + 12.0 + 3 × 16.0 = 84.0 g/mol = 84.0 mg/mmol ⇒ n(MgCO₃) = 504 ÷ 84.0 = 6.00 mmol</code>. Tá dược trơ không tiêu thụ <code>HCl</code>.</p><p><b>Bước 2 (Thiết lập định luật / phương trình gốc):</b> Thiết lập hai phương trình hóa học trung hòa hoàn toàn với axit mạnh <code>HCl</code> trong dịch vị dạ dày (lưu ý hóa trị III của <code>Al</code> cần <code>3 HCl</code>, còn gốc cacbonat hóa trị II của <code>MgCO₃</code> cần <code>2 HCl</code>):</p><div class="math-block"><code>(1) Al(OH)₃(r) + 3HCl(aq)</code> ${rxn("")} <code>AlCl₃(aq) + 3H₂O(l)</code><br/><code>(2) MgCO₃(r) + 2HCl(aq)</code> ${rxn("")} <code>MgCl₂(aq) + CO₂(k)↑ + H₂O(l)</code><br/>⇒&nbsp; <code>n(HCl)<sub>tổng</sub> = 3 · n(Al(OH)₃) + 2 · n(MgCO₃)</code></div><p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Thay số milimol của từng bazơ / muối cacbonat vào biểu thức cộng khả năng trung hòa axit (<i>Acid Neutralizing Capacity — ANC</i>):</p><div class="math-block"><code>n₁(HCl) = 3 × 4.00 mmol = 12.0 mmol</code> &nbsp;;&nbsp; <code>n₂(HCl) = 2 × 6.00 mmol = 12.0 mmol</code><br/><code>n(HCl)<sub>tổng</sub> = 12.0 + 12.0</code> = <b>24.0 mmol</b></div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy sai lầm):</b> Kiểm chứng nhanh bằng Định luật Bảo toàn Điện tích cho dung dịch muối clorua sau phản ứng: tổng điện tích dương của cation kim loại là <code>3 · n(Al³⁺) + 2 · n(Mg²⁺) = 3 × 4.00 + 2 × 6.00 = 24.0 mmol</code> bằng đúng số milimol anion <code>Cl⁻</code> (tức <code>24.0 mmol HCl</code> đã trung hòa!). <i>Bẫy thường gặp:</i> (1) Quên hệ số hợp thức <code>3</code> của <code>Al(OH)₃</code> và hệ số <code>2</code> của <code>MgCO₃</code> nên cộng nhầm <code>4.00 + 6.00 = 10.0 mmol</code>; (2) Đổi nhầm đơn vị từ <code>mol</code> sang <code>mmol</code> dẫn tới đáp số lệch <code>1000</code> lần (<code>0.024</code>).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "phys",
          topicId: 108,
          subExam: 1,
          sourceTag: "Chemie – die stimmt! (Đức)",
          unit: "mmol",
          acceptedAnswers: ["20","20.0","20,0"],
          tolerance: {"value":20,"relTol":0.006,"absTol":0.1},
          placeholder: "Nhập số mmol khí H₂ khô...",
          promptHtml: `Trong bài thi thực hành <i>Chemie – die stimmt!</i> (Đức), học sinh hòa tan hết một mẩu kẽm tinh khiết vào dung dịch <code>HCl</code> loãng dư và dẫn toàn bộ khí <code>H₂</code> thoát ra vào ống đo khí Eudiometer úp ngược trên chậu nước ở <code>22 °C</code> (<code>T = 295 K</code>). Khi san bằng mực nước trong ống ngang với mực nước ngoài chậu, thể tích khí ẩm đọc được là <code>V = 483.8 mL</code> dưới áp suất khí quyển <code>P<sub>tổng</sub> = 779.8 mmHg</code>. Biết áp suất hơi nước bão hòa ở <code>22 °C</code> là <code>P(H₂O) = 19.8 mmHg</code>, <code>1.000 atm = 760.0 mmHg</code> và <code>R = 0.0820 L·atm/(mol·K)</code>. Tính số milimol (<code>mmol</code>) khí <code>H₂</code> khô đã thu được.`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Nhiệt độ tuyệt đối của hệ khí là <code>T = 22 + 273 = 295 K</code>; thể tích hỗn hợp khí ẩm trong ống Eudiometer quy về lít là <code>V = 483.8 mL = 0.4838 L</code>. Vì mực nước trong ống đã được san bằng với mặt thoáng ngoài chậu (không còn chênh lệch cột áp thủy tĩnh), tổng áp suất khí ẩm trong ống bằng đúng áp suất khí quyển <code>P<sub>tổng</sub> = 779.8 mmHg</code>, trong đó hơi nước bão hòa đóng góp <code>P(H₂O) = 19.8 mmHg</code>.</p><p><b>Bước 2 (Thiết lập định luật / phương trình gốc):</b> Khí thu bằng phương pháp đẩy nước luôn bão hòa hơi nước. Áp dụng Định luật Áp suất riêng phần Dalton để tách áp suất riêng của khí <code>H₂</code> khô, sau đó áp dụng phương trình trạng thái khí lí tưởng Clapeyron – Mendeleev:</p><div class="math-block"><code>P(H₂ khô) = P<sub>tổng</sub> − P(H₂O)</code> &nbsp;;&nbsp; <code>n(H₂)</code> = ${frac("P(H₂ khô) · V", "R · T")}</div><p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Tính áp suất riêng phần của <code>H₂</code> khô, đổi từ <code>mmHg</code> sang <code>atm</code> rồi thay vào công thức tìm số mol và quy ra <code>mmol</code>:</p><div class="math-block"><code>P(H₂ khô) = 779.8 − 19.8 = 760.0 mmHg</code> = ${frac("760.0", "760.0")} = <code>1.000 atm</code><br/><code>n(H₂)</code> = ${frac("1.000 atm × 0.4838 L", "0.0820 L·atm/(mol·K) × 295 K")} = ${frac("0.4838", "24.19")} = <code>0.02000 mol</code> = <b>20.0 mmol</b></div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy sai lầm):</b> Thử lại thể tích mol của khí khô ở <code>22 °C, 1.000 atm</code>: <code>V<sub>m</sub> = R · T ÷ P = 24.19 L/mol</code>; với <code>20.0 mmol = 0.0200 mol H₂</code> thì thể tích chiếm chỗ đúng bằng <code>0.0200 × 24.19 = 0.4838 L = 483.8 mL</code> (khớp tuyệt đối; theo phản ứng <code>Zn(r) + 2HCl(aq) ⟶ ZnCl₂(aq) + H₂(k)↑</code> với <code>M(Zn) = 65.4 g/mol</code>, lượng khí này tương ứng hòa tan <code>20.0 mmol × 65.4 mg/mmol = 1308 mg = 1.308 g</code> kẽm tinh khiết). <i>Bẫy thường gặp:</i> (1) Quên trừ áp suất hơi nước bão hòa <code>19.8 mmHg</code> (thay thẳng <code>779.8 mmHg</code> ra kết quả sai <code>20.52 mmol</code>); (2) Thay nhiệt độ <code>t = 22 °C</code> thay vì <code>T = 295 K</code> vào mẫu số <code>R · T</code>.</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 4 (CẤP 2 — LỚP 8–9): TUYỂN SINH VÀO LỚP 10 CHUYÊN HÓA
       ---------------------------------------------------------------------- */
    {
      id: "chem_exam_04",
      level: 2,
      sourceBadge: "Vào 10 Chuyên Hóa",
      title: "Đề Thi Số 4 (Cấp 2): Tuyển Sinh Vào Lớp 10 Chuyên Hóa (KHTN – ĐHSP – PTNK – Ams)",
      subtitle: "Cấu hình electron bán bão hòa Cr, ma trận nhận biết không thuốc thử, đồ thị lưỡng tính Al(OH)₃, xà phòng hóa chất béo – este, đảo thứ tự nhỏ cacbonat và nhiệt nhôm.",
      description: "Tích hợp trọn vẹn 5 trụ cột vàng của đề thi vào 10 Chuyên Hóa Việt Nam: Cấu hình electron bất thường, Nhiệt nhôm bảo toàn, Đồ thị sục CO₂ vào kiềm hỗn hợp, Este xà phòng hóa và Ma trận nhận biết.",
      durationMinutes: 60,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "atom",
          topicId: 201,
          subExam: 2,
          sourceTag: "Chuyên PTNK",
          promptHtml: `Nguyên tố Crom (<code>Cr</code>) có số hiệu nguyên tử <code>Z = 24</code>. Do hiệu ứng bền bán bão hòa phân lớp <code>3d</code>, cấu hình electron ở trạng thái cơ bản đúng của nguyên tử <code>Cr</code> và vị trí của nó trong Bảng tuần hoàn là:`,
          options: [
            { key: "A", html: `<code>[Ar] 3d⁴ 4s²</code> — Chu kỳ 4, nhóm VIB` },
            { key: "B", html: `<code>[Ar] 3d⁵ 4s¹</code> — Chu kỳ 4, nhóm VIB` },
            { key: "C", html: `<code>[Ar] 3d⁵ 4s¹</code> — Chu kỳ 4, nhóm IB` },
            { key: "D", html: `<code>[Ar] 4s¹ 3d⁵</code> — Chu kỳ 4, nhóm VIA` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Nguyên tử Crom có <code>Z = 24</code> electron. Nếu điền tuần tự máy móc theo mức năng lượng Madelung sau lõi khí hiếm Argon (<code>[Ar] = 1s² 2s² 2p⁶ 3s² 3p⁶</code>, <code>18e</code>), 6 electron còn lại sẽ có dạng <code>4s² 3d⁴</code>. Tuy nhiên, do năng lượng hai phân lớp <code>3d</code> và <code>4s</code> rất gần nhau, một electron từ <code>4s²</code> tự động chuyển sang <code>3d⁴</code> để đạt đồng thời <b>hai phân lớp bán bão hòa</b> <code>3d⁵</code> và <code>4s¹</code> có năng lượng trao đổi lượng tử cực bền (giảm lực đẩy ghép đôi trong obitan <code>4s</code>). Khi biểu diễn cấu hình electron, bắt buộc sắp xếp theo <b>thứ tự lớp tăng dần</b> từ trong ra ngoài:</p><div class="math-block"><code>Cr (Z = 24): [Ar] 3d⁵ 4s¹</code> &nbsp;⇒&nbsp; 4 lớp e (<b>Chu kỳ 4</b>), họ <code>d</code> (nhóm B), tổng e hóa trị <code>5 + 1 = 6</code> (<b>Nhóm VIB</b>)</div><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Cấu hình <code>[Ar] 3d⁴ 4s²</code> là cấu hình chưa xét hiệu ứng nhảy electron bán bão hòa bền của phân lớp <code>3d⁵</code> (tương tự ngoại lệ bão hòa <code>3d¹⁰ 4s¹</code> của Đồng tại <code>Z = 29</code>), không phải trạng thái cơ bản thực của nguyên tử <code>Cr</code>.</li><li><b>Phương án B (ĐÚNG):</b> Viết đúng cấu hình cơ bản <code>[Ar] 3d⁵ 4s¹</code> (lớp <code>n = 3</code> đứng trước lớp <code>n = 4</code>) và xác định đúng vị trí Chu kỳ 4, nhóm phụ <b>VIB</b>.</li><li><b>Phương án C (SAI):</b> Tuy viết đúng cấu hình <code>[Ar] 3d⁵ 4s¹</code> nhưng xác định sai nhóm thành <b>IB</b> vì mắc lỗi chỉ đếm <code>1</code> electron lớp ngoài cùng <code>4s¹</code> mà quên cộng <code>5</code> electron hóa trị thuộc phân lớp <code>3d⁵</code> sát ngoài chưa bão hòa (nhóm IB là của <code>Cu: [Ar] 3d¹⁰ 4s¹</code>!).</li><li><b>Phương án D (SAI):</b> Mắc đồng thời hai lỗi cơ bản: viết ngược thứ tự lớp <code>4s¹</code> trước <code>3d⁵</code> (đây là thứ tự mức năng lượng điền electron, không phải cấu hình electron!) và xếp nhầm nguyên tố chuyển tiếp họ <code>d</code> vào phân nhóm chính <b>VIA</b> (nhóm của <code>O, S, Se</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "lab",
          topicId: 206,
          subExam: 1,
          sourceTag: "Chuyên Lam Sơn",
          promptHtml: `Có 4 lọ mất nhãn đựng 4 dung dịch không màu riêng biệt: <code>Na₂CO₃</code>, <code>HCl</code>, <code>BaCl₂</code> và <code>NaCl</code>. Nếu <b>không dùng thêm bất kỳ thuốc thử nào bên ngoài</b> (chỉ lấy mẫu thử từng đôi một nhỏ vào nhau và lập bảng ma trận hiện tượng), ta có thể nhận biết chính xác được tối đa bao nhiêu dung dịch?`,
          options: [
            { key: "A", html: `Không nhận biết được dung dịch nào` },
            { key: "B", html: `Chỉ nhận biết được 2 dung dịch (<code>HCl</code> và <code>BaCl₂</code>)` },
            { key: "C", html: `Nhận biết được hoàn toàn cả 4 dung dịch` },
            { key: "D", html: `Chỉ nhận biết được <code>Na₂CO₃</code> và <code>NaCl</code>` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Trích mẫu thử từ 4 lọ và nhỏ đôi một vào nhau (mỗi mẫu thử tác dụng lần lượt với 3 mẫu còn lại) để lập <b>bảng ma trận hiện tượng 4 × 4</b>. Toàn bộ hệ chỉ có đúng hai phản ứng trao đổi ion sinh hiện tượng quan sát được bằng mắt thường:</p><div class="math-block"><code>(1) Na₂CO₃ + 2HCl ⟶ 2NaCl + CO₂↑ + H₂O</code> (sủi bọt khí không màu <code>↑</code>)<br/><code>(2) Na₂CO₃ + BaCl₂ ⟶ BaCO₃↓ + 2NaCl</code> (kết tủa trắng <code>↓</code>)</div><p>Tổng hợp chữ ký hiện tượng của từng mẫu khi thử với 3 mẫu kia: mẫu <code>Na₂CO₃</code> cho <b><code>1 khí ↑ + 1 kết tủa ↓ + 1 không hiện tượng</code></b>; mẫu <code>HCl</code> chỉ cho <b><code>1 khí ↑ + 2 không hiện tượng</code></b>; mẫu <code>BaCl₂</code> chỉ cho <b><code>1 kết tủa ↓ + 2 không hiện tượng</code></b>; và mẫu <code>NaCl</code> cho <b><code>3 lần không hiện tượng</code></b>. Vì cả 4 chữ ký hiện tượng đều <b>đôi một phân biệt hoàn toàn</b> nên nhận biết chính xác được cả 4 dung dịch!</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Bỏ qua khả năng dùng chính các dung dịch trong bộ làm thuốc thử chéo thông qua phản ứng tạo khí <code>CO₂↑</code> và kết tủa <code>BaCO₃↓</code>.</li><li><b>Phương án B (SAI):</b> Suy luận thiếu bước — tưởng rằng chỉ phân biệt được cặp khí/tủa mà quên rằng lọ vừa sinh khí vừa sinh tủa đã khóa cứng là <code>Na₂CO₃</code>, còn lọ trơ với tất cả 3 lọ kia khóa cứng là <code>NaCl</code>.</li><li><b>Phương án C (ĐÚNG):</b> Bốn tổ hợp thống kê hiện tượng <code>(1↑, 1↓)</code>, <code>(1↑)</code>, <code>(1↓)</code> và <code>(0)</code> khác nhau từng đôi một, cho phép dán nhãn chính xác tuyệt đối cả 4 lọ không cần bất kỳ thuốc thử ngoài nào.</li><li><b>Phương án D (SAI):</b> Sau khi đã nhận ra <code>Na₂CO₃</code> và <code>NaCl</code> từ bảng tổng kết, chính kết quả phản ứng của <code>Na₂CO₃</code> với hai lọ còn lại đã tách bạch ngay <code>HCl</code> (lọ sủi bọt khí <code>CO₂</code>) khỏi <code>BaCl₂</code> (lọ tạo kết tủa trắng <code>BaCO₃</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "analyt",
          topicId: 204,
          subExam: 1,
          sourceTag: "HSG Hóa 9 Cấp Tỉnh",
          promptHtml: `Nhỏ từ từ dung dịch <code>NaOH 1.00 M</code> vào cốc chứa <code>0.12 mol AlCl₃</code>. Thể tích dung dịch <code>NaOH</code> lớn nhất cần dùng để sau phản ứng thu được đúng <code>7.02 g</code> kết tủa keo trắng <code>Al(OH)₃</code> (<code>M = 78.0 g/mol</code>) là:`,
          options: [
            { key: "A", html: `<code>270 mL</code>` },
            { key: "B", html: `<code>360 mL</code>` },
            { key: "C", html: `<code>390 mL</code>` },
            { key: "D", html: `<code>450 mL</code>` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Với <code>M(Al(OH)₃) = 27.0 + 3 × (16.0 + 1.0) = 78.0 g/mol</code>, số mol kết tủa keo trắng mục tiêu là <code>n(Al(OH)₃↓) = 7.02 ÷ 78.0 = 0.090 mol</code>. Vì <code>0 &lt; 0.090 mol &lt; n(Al³⁺) = 0.120 mol</code>, trên đồ thị hình tam giác biểu diễn số mol kết tủa lưỡng tính <code>Al(OH)₃</code> theo số mol <code>OH⁻</code> thêm vào luôn tồn tại <b>hai nghiệm</b>: (i) Nhánh đi lên (<code>Al³⁺</code> còn dư, kết tủa chưa đạt đỉnh): <code>Al³⁺ + 3OH⁻ ⟶ Al(OH)₃↓</code> cho <code>n(OH⁻)<sub>min</sub> = 3 · n↓</code>; và (ii) Nhánh đi xuống (kết tủa đạt cực đại <code>0.120 mol</code> rồi bị kiềm hòa tan một phần theo <code>Al(OH)₃ + OH⁻ ⟶ [Al(OH)₄]⁻</code>) cho lượng kiềm <b>lớn nhất</b>:</p><div class="math-block"><code>n(OH⁻)<sub>max</sub> = 4 · n(Al³⁺) − n↓ = 4 × 0.120 − 0.090 = 0.480 − 0.090 = 0.390 mol</code><br/><code>V(NaOH)<sub>max</sub></code> = ${frac("0.390 mol", "1.00 M")} = <code>0.390 L</code> = <b>390 mL</b></div><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>270 mL</code> ứng với <code>n(OH⁻)<sub>min</sub> = 3 × 0.090 = 0.270 mol</code> là thể tích kiềm <b>nhỏ nhất</b> ở nhánh kết tủa đang tăng (chưa hòa tan), trong khi đề bài hỏi thể tích <b>lớn nhất</b>.</li><li><b>Phương án B (SAI):</b> Giá trị <code>360 mL</code> ứng với <code>n(OH⁻) = 3 × 0.120 = 0.360 mol</code> là điểm đỉnh tạo kết tủa <b>cực đại</b> (<code>0.120 mol = 9.36 g Al(OH)₃</code>), lớn hơn khối lượng <code>7.02 g</code> đề yêu cầu.</li><li><b>Phương án C (ĐÚNG):</b> Tại <code>390 mL</code> (<code>0.390 mol OH⁻</code>), <code>0.360 mol OH⁻</code> đầu tạo <code>0.120 mol Al(OH)₃</code> cực đại, sau đó <code>0.030 mol OH⁻</code> tiếp theo hòa tan bớt <code>0.030 mol</code> tủa thành <code>[Al(OH)₄]⁻</code>, còn lại đúng <code>0.120 − 0.030 = 0.090 mol</code> (<code>7.02 g</code>).</li><li><b>Phương án D (SAI):</b> Giá trị <code>450 mL</code> do nhớ nhầm công thức thành <code>3 · n(Al³⁺) + n↓ = 0.360 + 0.090 = 0.450 mol</code>; thực tế nếu nhỏ <code>450 mL</code> thì lượng tủa còn lại chỉ là <code>0.480 − 0.450 = 0.030 mol</code> (<code>2.34 g</code>).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "org",
          topicId: 205,
          subExam: 3,
          sourceTag: "Chất Béo & Xà Phòng Hóa",
          promptHtml: `Thủy phân hoàn toàn <code>0.10 mol</code> một chất béo trung tính (triglyxerit <code>X</code>, không chứa nhóm axit béo tự do) trong dung dịch <code>NaOH</code> vừa đủ thu được glixerol <code>C₃H₅(OH)₃</code> (<code>M = 92.0</code>) và <code>91.2 g</code> hỗn hợp muối natri của các axit béo (xà phòng). Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Số mol <code>NaOH</code> đã phản ứng vừa đủ với <code>0.10 mol</code> triglyxerit <code>X</code> là <code>0.30 mol</code>.`, isTrue: true },
            { html: `Khối lượng glixerol thu được sau phản ứng là <code>9.20 g</code>.`, isTrue: true },
            { html: `Theo Định luật Bảo toàn Khối lượng, khối lượng của <code>0.10 mol</code> chất béo <code>X</code> ban đầu bằng <code>88.4 g</code>.`, isTrue: true },
            { html: `Nếu đem hiđro hóa hoàn toàn chất béo lỏng bằng khí <code>H₂</code> (xúc tác <code>Ni, t°</code>) thì thu được chất béo rắn có nhiệt độ nóng chảy thấp hơn ban đầu.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Chất béo trung tính <code>X</code> (triglyxerit) là trieste của glixerol <code>C₃H₅(OH)₃</code> (<code>M = 3 × 12.0 + 8 × 1.0 + 3 × 16.0 = 92.0 g/mol</code>) với các axit béo mạch dài, hoàn toàn không chứa axit béo tự do nên thủy phân một chiều trong dung dịch <code>NaOH</code> (<code>M = 23.0 + 16.0 + 1.0 = 40.0 g/mol</code>) đun nóng theo đúng tỉ lệ hợp thức <code>1 : 3 : 3 : 1</code>:</p><div class="math-block"><code>(R̅COO)₃C₃H₅ + 3NaOH</code> ${rxn("t°")} <code>3R̅COONa + C₃H₅(OH)₃</code><br/>Định luật Bảo toàn Khối lượng: &nbsp; <code>m(X) + m(NaOH) = m(muối xà phòng) + m(glixerol)</code></div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Mỗi phân tử triglyxerit chứa đúng <code>3</code> nhóm chức este <code>–COO–</code>, nên để xà phòng hóa vừa đủ <code>0.10 mol</code> chất béo trung tính <code>X</code> cần chính xác <code>n(NaOH) = 3 × 0.10 = 0.30 mol</code> (ứng với khối lượng kiềm <code>m(NaOH) = 0.30 × 40.0 = 12.0 g</code>).</li><li><b>b) [ĐÚNG]:</b> Theo tỉ lệ hợp thức <code>1 : 1</code> giữa triglyxerit và glixerol trên phương trình, số mol glixerol sinh ra là <code>n(C₃H₅(OH)₃) = 0.10 mol</code>, suy ra khối lượng glixerol thu được là <code>m(glixerol) = 0.10 × 92.0 = 9.20 g</code>.</li><li><b>c) [ĐÚNG]:</b> Áp dụng Định luật Bảo toàn Khối lượng cho toàn phản ứng: <code>m(X) = m(muối) + m(glixerol) − m(NaOH) = 91.2 + 9.20 − 12.0 = 88.4 g</code>. Kiểm chứng cấu trúc phân tử: <code>M<sub>X</sub> = 88.4 ÷ 0.10 = 884.0 g/mol</code> chính là triolein <code>(C₁₇H₃₃COO)₃C₃H₅</code> (<code>M = 57 × 12.0 + 104 × 1.0 + 6 × 16.0 = 884.0 g/mol</code>), tạo <code>0.30 mol</code> muối natri oleat <code>C₁₇H₃₃COONa</code> (<code>M = 18 × 12.0 + 33 × 1.0 + 2 × 16.0 + 23.0 = 304.0 g/mol ⇒ 0.30 × 304.0 = 91.2 g</code> khớp tuyệt đối!).</li><li><b>d) [SAI]:</b> Chất béo lỏng chứa các gốc axit béo không no có nối đôi <code>C=C</code> cấu hình <i>cis</i> bị bẻ gập làm các phân tử khó xếp khít vào nhau (triolein nóng chảy ở <code>−5 °C</code>). Khi hiđro hóa hoàn toàn theo phương trình <code>(C₁₇H₃₃COO)₃C₃H₅(l) + 3H₂(k)</code> ${rxn("Ni, t°")} <code>(C₁₇H₃₅COO)₃C₃H₅(r)</code>, các nối đôi chuyển thành gốc stearat no mạch thẳng xếp khít chặt chẽ trong mạng tinh thể làm lực tương tác Van der Waals tăng vọt, tạo chất béo rắn tristearin (<code>M = 890.0 g/mol</code>, nóng chảy ở <code>72 °C</code>) có nhiệt độ nóng chảy <b>cao hơn hẳn</b> chứ không phải thấp hơn ban đầu!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "analyt",
          topicId: 203,
          subExam: 3,
          sourceTag: "Đồ Thị Nhỏ Từ Từ",
          promptHtml: `Thực hiện hai thí nghiệm ngược thứ tự nhau với cùng hai dung dịch: Cốc A chứa <code>0.15 mol Na₂CO₃</code> và <code>0.10 mol NaHCO₃</code>; Cốc B chứa <code>0.30 mol HCl</code>. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `<b>Thí nghiệm 1 (Nhỏ rất chậm từng giọt B vào A và khuấy đều):</b> Ngay từ giọt <code>HCl</code> đầu tiên chạm mặt dung dịch A đã thấy bọt khí <code>CO₂</code> thoát ra.`, isTrue: false },
            { html: `Ở Thí nghiệm 1 (nhỏ từ từ B vào A), tổng số mol khí <code>CO₂</code> thoát ra khi nhỏ hết <code>0.30 mol HCl</code> là <code>0.15 mol</code>.`, isTrue: true },
            { html: `<b>Thí nghiệm 2 (Nhỏ rất chậm từng giọt A vào B và khuấy đều):</b> Khí <code>CO₂</code> thoát ra ngay từ những giọt đầu tiên theo đúng tỉ lệ mol <code>CO₃²⁻ : HCO₃⁻ = 3 : 2</code> có trong A.`, isTrue: true },
            { html: `Ở Thí nghiệm 2 (nhỏ từ từ A vào B), tổng số mol khí <code>CO₂</code> thoát ra lớn hơn ở Thí nghiệm 1 và bằng <code>0.1875 mol</code>.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Bài toán kinh điển về <b>đảo thứ tự nhỏ từ từ</b> giữa Cốc A (<code>0.15 mol CO₃²⁻</code> và <code>0.10 mol HCO₃⁻</code>) và Cốc B (<code>0.30 mol H⁺</code>) được quyết định bởi <b>chất nào dư cục bộ</b> tại vùng tiếp xúc giọt lỏng:</p><div class="math-block"><b>TN1 (B chậm vào A — kiềm cacbonat dư):</b> GĐ1: <code>H⁺ + CO₃²⁻ ⟶ HCO₃⁻</code> (chưa có khí!) &nbsp;;&nbsp; GĐ2: <code>H⁺ + HCO₃⁻ ⟶ CO₂↑ + H₂O</code><br/><b>TN2 (A chậm vào B — axit <code>H⁺</code> dư):</b> Mọi giọt A phản ứng đồng thời theo tỉ lệ gốc <code>3 : 2</code>: <code>CO₃²⁻ + 2H⁺ ⟶ CO₂↑ + H₂O</code> và <code>HCO₃⁻ + H⁺ ⟶ CO₂↑ + H₂O</code></div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [SAI]:</b> Ở Thí nghiệm 1 (nhỏ chậm <code>HCl</code> vào A), do <code>CO₃²⁻</code> trong cốc A rất dư và có tính bazơ mạnh hơn hẳn <code>HCO₃⁻</code>, những giọt <code>H⁺</code> đầu tiên bị bắt giữ hoàn toàn để chuyển <code>CO₃²⁻</code> thành <code>HCO₃⁻</code> mà <b>chưa hề có bọt khí <code>CO₂</code> thoát ra</b>! Phải sau khi nhỏ hết đúng <code>0.15 mol HCl</code> (tức một nửa thể tích cốc B) để chuyển hết <code>0.15 mol CO₃²⁻</code> thành <code>HCO₃⁻</code> thì giọt <code>HCl</code> tiếp theo mới bắt đầu sinh bọt khí <code>CO₂</code>.</li><li><b>b) [ĐÚNG]:</b> Ở Thí nghiệm 1, giai đoạn 1 tiêu tốn <code>0.15 mol H⁺</code> và nâng tổng lượng <code>HCO₃⁻</code> trong cốc lên <code>0.15 + 0.10 = 0.25 mol</code>. Lượng axit còn lại sang giai đoạn 2 là <code>0.30 − 0.15 = 0.15 mol H⁺ &lt; 0.25 mol HCO₃⁻</code>, nên <code>H⁺</code> phản ứng hết tạo đúng <code>n(CO₂)₁ = 0.15 mol</code>.</li><li><b>c) [ĐÚNG]:</b> Ở Thí nghiệm 2 (nhỏ chậm A vào <code>0.30 mol HCl</code>), ngay từ giọt A đầu tiên rơi vào biển <code>H⁺</code> dư, cả hai ion <code>CO₃²⁻</code> và <code>HCO₃⁻</code> trong giọt đó đều bị proton hóa triệt để thành khí <code>CO₂↑</code> ngay lập tức theo đúng tỉ lệ nồng độ vốn có trong A là <code>0.15 : 0.10 = 3 : 2</code>.</li><li><b>d) [ĐÚNG]:</b> Ở Thí nghiệm 2, gọi <code>k</code> (<code>0 &lt; k ≤ 1</code>) là phần dung dịch A đã phản ứng khi tiêu thụ vừa hết <code>0.30 mol H⁺</code>: lượng phản ứng là <code>0.15k mol CO₃²⁻</code> (cần <code>2 × 0.15k mol H⁺</code>) và <code>0.10k mol HCO₃⁻</code> (cần <code>1 × 0.10k mol H⁺</code>). Ta có <code>0.30k + 0.10k = 0.40k = 0.30 ⇒ k = 0.75</code>. Tổng số mol khí thoát ra là <code>n(CO₂)₂ = (0.15 + 0.10) × 0.75 = 0.25 × 0.75 = 0.1875 mol &gt; 0.15 mol</code>!</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "org",
          topicId: 205,
          subExam: 1,
          sourceTag: "Chuyên Hà Nội – Ams",
          unit: "g",
          acceptedAnswers: ["18.4","18.40","18,4","18,40"],
          tolerance: {"value":18.4,"relTol":0.004,"absTol":0.05},
          placeholder: "Nhập khối lượng rắn khan m...",
          promptHtml: `Đun nóng hoàn toàn <code>17.60 g</code> este etyl axetat (<code>CH₃COOC₂H₅</code>, <code>M = 88.0 g/mol</code>) với dung dịch chứa <code>0.250 mol NaOH</code> cho đến khi phản ứng xà phòng hóa kết thúc. Cô cạn dung dịch sau phản ứng (ancol và nước bay hơi hết) thu được <code>m gam</code> chất rắn khan. Cho <code>Na = 23.0, C = 12.0, H = 1.0, O = 16.0</code>. Tính giá trị của <code>m</code> (theo đơn vị <code>g</code>).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Với <code>C = 12.0, H = 1.0, O = 16.0, Na = 23.0</code>, khối lượng mol các chất tham gia và sản phẩm lần lượt là: <code>M(CH₃COOC₂H₅) = 4 × 12.0 + 8 × 1.0 + 2 × 16.0 = 88.0 g/mol</code>; <code>M(NaOH) = 23.0 + 16.0 + 1.0 = 40.0 g/mol</code>; <code>M(CH₃COONa) = 2 × 12.0 + 3 × 1.0 + 2 × 16.0 + 23.0 = 82.0 g/mol</code>; và <code>M(C₂H₅OH) = 2 × 12.0 + 6 × 1.0 + 16.0 = 46.0 g/mol</code>. Suy ra số mol este ban đầu là <code>n(CH₃COOC₂H₅) = 17.60 ÷ 88.0 = 0.200 mol</code> và số mol kiềm đem đun là <code>n(NaOH) = 0.250 mol</code>. Khi cô cạn dung dịch sau phản ứng, dung môi nước và ancol etylic dễ bay hơi (<code>t<sub>s</sub> = 78.3 °C</code>) thoát đi hết, để lại chất rắn khan.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Phản ứng xà phòng hóa este trong môi trường kiềm đun nóng là phản ứng một chiều hoàn toàn theo tỉ lệ mol <code>1 : 1</code>:</p><div class="math-block"><code>CH₃COOC₂H₅ + NaOH</code> ${rxn("t°")} <code>CH₃COONa + C₂H₅OH↑</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> So sánh số mol ban đầu: vì <code>n(este) = 0.200 mol &lt; n(NaOH) = 0.250 mol</code> nên este phản ứng hết hoàn toàn, còn <code>NaOH</code> dư! Chất rắn khan thu được gồm hai chất không bay hơi là muối <code>CH₃COONa</code> và phần <code>NaOH</code> còn dư:</p><div class="math-block"><code>n(CH₃COONa) = 0.200 mol</code> &nbsp;;&nbsp; <code>n(NaOH dư) = 0.250 − 0.200 = 0.050 mol</code><br/><code>m<sub>rắn khan</sub> = 0.200 × 82.0 + 0.050 × 40.0 = 16.40 + 2.00</code> = <b>18.4 g</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm chứng độc lập bằng Định luật Bảo toàn Khối lượng: <code>m(este) + m(NaOH ban đầu) = m<sub>rắn khan</sub> + m(C₂H₅OH bay hơi)</code>; thay số kiểm tra vế trái <code>17.60 + 0.250 × 40.0 = 17.60 + 10.00 = 27.60 g</code> và vế phải <code>18.40 + 0.200 × 46.0 = 18.40 + 9.20 = 27.60 g</code> (khớp tuyệt đối!). <i>Bẫy thường gặp:</i> (1) Đọc chữ "khối lượng chất rắn khan" thành "khối lượng muối" nên quên cộng <code>2.00 g NaOH dư</code> (ra đáp số sai <code>16.4 g</code>); (2) Không xét chất hết – chất dư mà lấy <code>0.250 mol NaOH</code> nhân trực tiếp với <code>82.0</code> (ra <code>20.5 g</code>).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "inorg",
          topicId: 202,
          subExam: 1,
          sourceTag: "Chuyên KHTN",
          unit: "mol",
          acceptedAnswers: ["0.15","0,15"],
          tolerance: {"value":0.15,"relTol":0.005,"absTol":0.003},
          placeholder: "Nhập số mol H₂ thoát ra (VD: 0.15)...",
          promptHtml: `Trộn đều <code>8.10 g</code> bột nhôm <code>Al</code> (<code>Al = 27.0</code>) với <code>17.40 g</code> bột sắt từ oxit <code>Fe₃O₄</code> (<code>Fe = 56.0, O = 16.0</code>) rồi nung nóng trong bình kín không có không khí cho tới khi phản ứng nhiệt nhôm xảy ra hoàn toàn (hiệu suất <code>100%</code>). Để nguội và cho toàn bộ hỗn hợp rắn thu được vào lượng dư dung dịch <code>NaOH</code> loãng. Tính số mol khí <code>H₂</code> thoát ra (theo đơn vị <code>mol</code>).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Quy đổi khối lượng hai chất rắn ban đầu ra số mol chuẩn: số mol bột nhôm là <code>n(Al) = 8.10 ÷ 27.0 = 0.300 mol</code>; khối lượng mol sắt từ oxit là <code>M(Fe₃O₄) = 3 × 56.0 + 4 × 16.0 = 232.0 g/mol</code> nên <code>n(Fe₃O₄) = 17.40 ÷ 232.0 = 0.075 mol</code> (chứa tổng số mol nguyên tử oxy trong oxit là <code>n(O) = 4 × 0.075 = 0.300 mol</code>). Phản ứng nhiệt nhôm diễn ra trong bình kín không có không khí với hiệu suất <code>H = 100%</code>, sau đó hòa tan hỗn hợp rắn vào dung dịch <code>NaOH</code> loãng dư.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Thiết lập phương trình nhiệt nhôm và các phản ứng với dung dịch <code>NaOH</code> dư (lưu ý sắt <code>Fe</code> không tác dụng với kiềm, <code>Al₂O₃</code> lưỡng tính tan trong kiềm không sinh khí, chỉ có <code>Al</code> kim loại còn dư mới khử nước trong kiềm giải phóng khí <code>H₂</code>):</p><div class="math-block"><code>(1) 8Al + 3Fe₃O₄</code> ${rxn("t°, H = 100%")} <code>4Al₂O₃ + 9Fe</code><br/><code>(2) Al₂O₃ + 2NaOH + 3H₂O ⟶ 2Na[Al(OH)₄]</code> &nbsp;;&nbsp; <code>(3) 2Al<sub>dư</sub> + 2NaOH + 6H₂O ⟶ 2Na[Al(OH)₄] + 3H₂↑</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Xác định chất hết – chất dư ở phản ứng <code>(1)</code> bằng tỉ số mol trên hệ số: <code>0.300 ÷ 8 = 0.0375 &gt; 0.075 ÷ 3 = 0.0250</code> ⇒ <code>Fe₃O₄</code> hết, <code>Al</code> còn dư. Tính lượng <code>Al</code> dư và số mol <code>H₂</code> ở phản ứng <code>(3)</code>:</p><div class="math-block"><code>n(Al pư ở 1)</code> = ${frac("8", "3")} × 0.075 = <code>0.200 mol</code> &nbsp;⇒&nbsp; <code>n(Al dư) = 0.300 − 0.200 = 0.100 mol</code><br/><code>n(H₂)</code> = ${frac("3", "2")} · <code>n(Al dư) = 1.5 × 0.100</code> = <b>0.15 mol</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm chứng siêu tốc bằng Định luật Bảo toàn Electron toàn trình (toàn bộ <code>0.300 mol Al</code> ban đầu cuối cùng đều lên <code>Al<sup>+3</sup></code> nhường <code>3e</code>; electron đó dùng để khử <code>Fe₃O₄</code> về <code>3Fe<sup>0</sup></code> nhận <code>8e</code> và khử <code>2H<sup>+</sup></code> thành <code>H₂</code> nhận <code>2e</code>): <code>3 · n(Al) = 8 · n(Fe₃O₄) + 2 · n(H₂) ⇔ 3 × 0.300 = 8 × 0.075 + 2 × 0.15 ⇔ 0.900 = 0.600 + 0.300</code> (khớp 100%!). <i>Bẫy thường gặp:</i> Cho nhầm <code>Fe</code> cũng tan trong <code>NaOH</code> sinh <code>H₂</code>, hoặc quên hệ số <code>3/2</code> (tính nhầm <code>n(H₂) = n(Al dư) = 0.10 mol</code>).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "analyt",
          topicId: 203,
          subExam: 1,
          sourceTag: "Chuyên ĐHSP",
          unit: "g",
          acceptedAnswers: ["29.55","29,55"],
          tolerance: {"value":29.55,"relTol":0.004,"absTol":0.08},
          placeholder: "Nhập khối lượng kết tủa BaCO₃...",
          promptHtml: `Sục từ từ đến hết <code>0.350 mol</code> khí <code>CO₂</code> vào cốc dung dịch chứa đồng thời <code>0.100 mol NaOH</code> và <code>0.200 mol Ba(OH)₂</code>. Sau khi các phản ứng kết thúc hoàn toàn, lọc lấy kết tủa rửa sạch và sấy khô. Cho <code>Ba = 137.0, C = 12.0, O = 16.0</code>. Tính khối lượng kết tủa <code>BaCO₃</code> thu được (theo đơn vị <code>g</code>).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Quy đổi hỗn hợp dung dịch kiềm về số mol các ion thành phần: tổng số mol ion hiđroxit là <code>n(OH⁻) = n(NaOH) + 2 · n(Ba(OH)₂) = 0.100 + 2 × 0.200 = 0.500 mol</code>; số mol cation bari là <code>n(Ba²⁺) = 0.200 mol</code>; số mol natri <code>n(Na⁺) = 0.100 mol</code>. Lượng khí sục vào là <code>n(CO₂) = 0.350 mol</code>. Khối lượng mol kết tủa <code>M(BaCO₃) = 137.0 + 12.0 + 3 × 16.0 = 197.0 g/mol</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Xét tỉ số đặc trưng <code>T = n(OH⁻) ÷ n(CO₂) = 0.500 ÷ 0.350 ≈ 1.429</code>. Vì <code>1 &lt; T &lt; 2</code>, phản ứng tạo đồng thời hai anion muối là <code>CO₃²⁻</code> (<code>x mol</code>) và <code>HCO₃⁻</code> (<code>y mol</code>), sau đó <code>Ba²⁺</code> kết hợp với <code>CO₃²⁻</code> tạo kết tủa:</p><div class="math-block">Bảo toàn C: <code>x + y = n(CO₂)</code> &nbsp;;&nbsp; Bảo toàn <code>OH⁻</code>: <code>2x + y = n(OH⁻)</code> &nbsp;⇒&nbsp; <code>x = n(CO₃²⁻) = n(OH⁻) − n(CO₂)</code><br/>Phản ứng kết tủa: <code>Ba²⁺ + CO₃²⁻ ⟶ BaCO₃↓</code> &nbsp;⇒&nbsp; <code>n(BaCO₃↓) = min[n(Ba²⁺), n(CO₃²⁻)]</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Thay số mol tính lượng ion <code>CO₃²⁻</code> sinh ra, đối chiếu với lượng <code>Ba²⁺</code> sẵn có để xác định chất giới hạn tạo tủa:</p><div class="math-block"><code>n(CO₃²⁻) = 0.500 − 0.350 = 0.150 mol</code> &lt; <code>n(Ba²⁺) = 0.200 mol</code> &nbsp;⇒&nbsp; <code>n(BaCO₃↓) = 0.150 mol</code><br/><code>m(BaCO₃) = 0.150 mol × 197.0 g/mol</code> = <b>29.55 g</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm chứng bảo toàn điện tích trong dung dịch nước lọc sau khi tách tủa (gồm <code>0.100 mol Na⁺</code>, <code>0.200 − 0.150 = 0.050 mol Ba²⁺</code> dư, và <code>y = 0.350 − 0.150 = 0.200 mol HCO₃⁻</code>): tổng điện tích dương <code>0.100 + 2 × 0.050 = 0.200 mol</code> bằng đúng tổng điện tích âm <code>0.200 mol</code>! <i>Bẫy thường gặp:</i> (1) Quên cộng <code>0.100 mol OH⁻</code> từ <code>NaOH</code> (tính nhầm <code>n(OH⁻) = 0.400 mol ⇒ 9.85 g</code>); (2) Không so sánh <code>n(CO₃²⁻)</code> với <code>n(Ba²⁺)</code> mà mặc định <code>Ba²⁺</code> kết tủa hết (<code>0.200 × 197 = 39.40 g</code>).</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 5 (CẤP 2 — LỚP 8–9): OLYMPIAD KHOA HỌC TRẺ QUỐC TẾ IJSO & SJChO SINGAPORE
       ---------------------------------------------------------------------- */
    {
      id: "chem_exam_05",
      level: 2,
      sourceBadge: "IJSO & SJChO Singapore",
      title: "Đề Thi Số 5 (Cấp 2): Olympiad Khoa Học Trẻ Quốc Tế IJSO & SJChO Singapore",
      subtitle: "Bán kính dãy đẳng electron 10e, đồng phân este C₄H₈O₂, bảo toàn điện tích dung dịch, nhiệt luyện chọn lọc oxit kim loại, hiđroxit lưỡng tính và giải mã muối ngậm nước.",
      description: "Tập trung vào bài toán kết tủa lưỡng tính kèm bảo toàn điện tích, khử oxit kim loại bằng khí CO/H₂, giải mã công thức tinh thể muối ngậm nước và xu hướng tuần hoàn.",
      durationMinutes: 60,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "atom",
          topicId: 201,
          subExam: 3,
          sourceTag: "IJSO Theory",
          promptHtml: `Bốn ion và nguyên tử sau đây đều có cùng tổng số <code>10</code> electron (dãy đẳng electron <code>1s² 2s² 2p⁶</code>): <code>O²⁻ (Z = 8)</code>, <code>F⁻ (Z = 9)</code>, <code>Na⁺ (Z = 11)</code> và <code>Mg²⁺ (Z = 12)</code>. Thứ tự sắp xếp theo <b>bán kính hạt giảm dần</b> đúng là:`,
          options: [
            { key: "A", html: `<code>Mg²⁺ &gt; Na⁺ &gt; F⁻ &gt; O²⁻</code>` },
            { key: "B", html: `<code>O²⁻ &gt; F⁻ &gt; Na⁺ &gt; Mg²⁺</code>` },
            { key: "C", html: `<code>Na⁺ &gt; Mg²⁺ &gt; O²⁻ &gt; F⁻</code>` },
            { key: "D", html: `Cả 4 hạt có bán kính bằng hệt nhau vì có cùng 10 electron.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Bốn vi hạt <code>O²⁻ (Z = 8)</code>, <code>F⁻ (Z = 9)</code>, <code>Na⁺ (Z = 11)</code> và <code>Mg²⁺ (Z = 12)</code> tạo thành một <b>dãy đẳng electron</b> (cùng có tổng cộng <code>10</code> electron, phân bố trên đúng 2 lớp theo cấu hình khí hiếm Neon <code>1s² 2s² 2p⁶</code>, nên hằng số chắn <code>σ</code> của các electron lớp trong gần như giống hệt nhau). Khi đó, bán kính ion <code>r</code> được quyết định trực tiếp bởi điện tích hạt nhân hiệu dụng <code>Z<sub>eff</sub> = Z − σ</code> hút lớp vỏ electron vào tâm theo định luật Coulomb:</p><div class="math-block">Cùng cấu hình <code>1s² 2s² 2p⁶</code>: &nbsp; <code>Z</code> tăng dần (<code>8 &lt; 9 &lt; 11 &lt; 12</code>) &nbsp;⇒&nbsp; Lực hút hạt nhân tăng &nbsp;⇒&nbsp; Bán kính <code>r</code> <b>giảm dần</b>!</div><p>Giá trị thực nghiệm tinh thể học xác nhận: <code>r(O²⁻) = 140 pm &gt; r(F⁻) = 133 pm &gt; r(Na⁺) = 102 pm &gt; r(Mg²⁺) = 72 pm</code>.</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Dãy <code>Mg²⁺ &gt; Na⁺ &gt; F⁻ &gt; O²⁻</code> bị sắp xếp <b>ngược chiều hoàn toàn</b> (đây là chiều tăng dần của điện tích hạt nhân <code>Z</code> và là chiều bán kính tăng dần khi đọc từ phải sang trái).</li><li><b>Phương án B (ĐÚNG):</b> Sắp xếp chính xác theo chiều <code>Z</code> tăng từ <code>8, 9, 11, 12</code> làm mây electron co rút dần, nên bán kính giảm dần: <code>O²⁻ &gt; F⁻ &gt; Na⁺ &gt; Mg²⁺</code>.</li><li><b>Phương án C (SAI):</b> Ngộ nhận rằng <code>Na</code> và <code>Mg</code> nằm ở Chu kỳ 3 nên ion của chúng phải lớn hơn ion của <code>O, F</code> ở Chu kỳ 2; thực tế khi nhường electron hóa trị <code>3s</code>, cả <code>Na⁺</code> và <code>Mg²⁺</code> đã mất hẳn lớp thứ 3, chỉ còn 2 lớp electron nhưng hạt nhân có tới <code>11–12</code> proton nên nhỏ hơn hẳn các anion <code>O²⁻, F⁻</code>.</li><li><b>Phương án D (SAI):</b> Cùng số lượng <code>10</code> electron không làm bán kính bằng nhau vì độ lớn điện tích dương <code>+Z</code> ở tâm hút đám mây <code>10</code> electron đó mạnh yếu chênh nhau từ <code>+8</code> lên tới <code>+12</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "org",
          topicId: 205,
          subExam: 2,
          sourceTag: "SJChO Organic",
          promptHtml: `Ứng với công thức phân tử <code>C₄H₈O₂</code>, có tất cả bao nhiêu đồng phân cấu tạo là <b>este mạch hở</b> (tác dụng được với dung dịch <code>NaOH</code> đun nóng tạo muối và ancol)?`,
          options: [
            { key: "A", html: `<code>2</code> đồng phân` },
            { key: "B", html: `<code>3</code> đồng phân` },
            { key: "C", html: `<code>4</code> đồng phân` },
            { key: "D", html: `<code>6</code> đồng phân` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Hợp chất <code>C₄H₈O₂</code> có độ bất bão hòa <code>DBE = 4 + 1 − 8 ÷ 2 = 1</code>, vừa đúng bằng <code>1</code> liên kết đôi <code>C=O</code> trong nhóm chức este <code>R–COO–R′</code>, chứng tỏ hai gốc hiđrocacbon <code>R</code> (có thể là <code>–H</code> hoặc ankyl no) và <code>R′</code> (bắt buộc là gốc ankyl no có ít nhất 1 cacbon, <code>R′ ≠ –H</code>!) đều là gốc no mạch hở. Liệt kê có hệ thống theo chiều tăng dần số cacbon của phần axit <code>R–COO–</code>:</p><div class="math-block">1) Este fomat (<code>H–COO–C₃H₇</code>, gốc <code>–C₃H₇</code> có <b>2</b> đồng phân): <code>HCOOCH₂CH₂CH₃</code> và <code>HCOOCH(CH₃)₂</code><br/>2) Este axetat (<code>CH₃–COO–C₂H₅</code>, <b>1</b> đồng phân): <code>CH₃COOCH₂CH₃</code><br/>3) Este propionat (<code>C₂H₅–COO–CH₃</code>, <b>1</b> đồng phân): <code>CH₃CH₂COOCH₃</code> &nbsp;⇒&nbsp; Tổng = <code>2 + 1 + 1</code> = <b>4 đồng phân</b></div><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Đếm ra <code>2</code> đồng phân là lỗi bỏ sót toàn bộ họ este của axit fomic <code>HCOOC₃H₇</code> (do ngộ nhận gốc <code>R</code> trong <code>RCOOR′</code> bắt buộc phải chứa nguyên tử cacbon).</li><li><b>Phương án B (SAI):</b> Đếm ra <code>3</code> đồng phân là lỗi quên sự phân nhánh của gốc propyl <code>–C₃H₇</code> (chỉ tính <i>n</i>-propyl fomat <code>HCOOCH₂CH₂CH₃</code> mà bỏ quên <i>isopropyl fomat</i> <code>HCOOCH(CH₃)₂</code>).</li><li><b>Phương án C (ĐÚNG):</b> Có chính xác <code>4</code> đồng phân cấu tạo este mạch hở, cả 4 chất khi đun nóng với dung dịch <code>NaOH</code> đều thực hiện phản ứng xà phòng hóa tạo muối cacboxylat và ancol tương ứng.</li><li><b>Phương án D (SAI):</b> Đếm ra <code>6</code> đồng phân là mắc bẫy cộng gộp thêm <b>2 đồng phân axit cacboxylic</b> <code>CH₃CH₂CH₂COOH</code> (axit butiric) và <code>(CH₃)₂CHCOOH</code> (axit isobutiric) — hai chất này tác dụng với <code>NaOH</code> tạo muối và <b>nước</b> chứ không tạo ancol, không phải là este!</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "analyt",
          topicId: 204,
          subExam: 4,
          sourceTag: "Bảo Toàn Điện Tích",
          promptHtml: `Một dung dịch <code>X</code> trong suốt chỉ chứa 4 loại ion gồm: <code>0.15 mol Mg²⁺</code>, <code>0.10 mol Na⁺</code>, <code>0.20 mol Cl⁻</code> và <code>a mol</code> ion sunfat <code>SO₄²⁻</code>. Theo Định luật Bảo toàn Điện tích, giá trị của <code>a</code> là:`,
          options: [
            { key: "A", html: `<code>0.05 mol</code>` },
            { key: "B", html: `<code>0.10 mol</code>` },
            { key: "C", html: `<code>0.20 mol</code>` },
            { key: "D", html: `<code>0.15 mol</code>` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Mọi dung dịch chất điện li bền vững về mặt vĩ mô đều <b>trung hòa tuyệt đối về điện</b>. Theo <b>Định luật Bảo toàn Điện tích</b> trong dung dịch điện li, tổng số mol điện tích dương của tất cả các cation luôn bằng tổng số mol điện tích âm của tất cả các anion hiện diện trong cùng thể tích dung dịch (trong đó số mol mỗi ion <code>n<sub>i</sub></code> bắt buộc phải nhân với độ lớn điện tích <code>|z<sub>i</sub>|</code> của ion đó):</p><div class="math-block"><code>∑ |z₊| · n(cation) = ∑ |z₋| · n(anion)</code> &nbsp;⇔&nbsp; <code>2 · n(Mg²⁺) + 1 · n(Na⁺) = 1 · n(Cl⁻) + 2 · n(SO₄²⁻)</code><br/><code>2 × 0.15 + 1 × 0.10 = 1 × 0.20 + 2a</code> &nbsp;⇔&nbsp; <code>0.30 + 0.10 = 0.20 + 2a</code> &nbsp;⇒&nbsp; <code>a</code> = ${frac("0.40 − 0.20", "2")} = <b>0.10 mol</b></div><p>Kiểm chứng thực nghiệm khả năng tồn tại đồng thời và khối lượng muối khan: bốn ion <code>Mg²⁺, Na⁺, Cl⁻, SO₄²⁻</code> không tạo kết tủa hay bay hơi nên cùng tồn tại bền trong dung dịch trong suốt (tương đương pha từ <code>0.10 mol MgCl₂ + 0.05 mol MgSO₄ + 0.05 mol Na₂SO₄</code>; nếu cô cạn dung dịch sẽ thu được <code>m<sub>muối</sub> = 0.15 × 24.0 + 0.10 × 23.0 + 0.20 × 35.5 + 0.10 × (32.0 + 4 × 16.0) = 3.60 + 2.30 + 7.10 + 9.60 = 22.60 g</code> rắn khan).</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>0.05 mol</code> là kết quả của lỗi quên nhân hệ số điện tích hóa trị hai (<code>|z| = 2</code>) cho cả <code>Mg²⁺</code> lẫn <code>SO₄²⁻</code>, lập nhầm phương trình tổng số mol hạt <code>0.15 + 0.10 = 0.20 + a ⇒ a = 0.05 mol</code> (khi đó tổng điện tích âm mới đạt <code>0.30 mol &lt; 0.40 mol</code> dương).</li><li><b>Phương án B (ĐÚNG):</b> Với <code>a = 0.10 mol SO₄²⁻</code>, tổng số mol điện tích âm là <code>1 × 0.20 + 2 × 0.10 = 0.40 mol (−)</code> cân bằng khít <code>100%</code> với tổng số mol điện tích dương <code>2 × 0.15 + 1 × 0.10 = 0.40 mol (+)</code>.</li><li><b>Phương án C (SAI):</b> Giá trị <code>0.20 mol</code> sinh ra do đã nhân đúng hệ số <code>2</code> cho <code>Mg²⁺</code> ở vế dương (<code>0.40 mol</code>) nhưng lại <b>quên chia 2</b> cho điện tích <code>2−</code> của ion sunfat <code>SO₄²⁻</code> ở vế âm (viết nhầm <code>0.40 = 0.20 + a ⇒ a = 0.20 mol</code>).</li><li><b>Phương án D (SAI):</b> Giá trị <code>0.15 mol</code> làm dư thừa điện tích âm (cho tổng điện tích âm <code>0.20 + 2 × 0.15 = 0.50 mol ≠ 0.40 mol</code>), vi phạm điều kiện trung hòa điện của dung dịch.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "inorg",
          topicId: 202,
          subExam: 3,
          sourceTag: "Khử Oxit Kim Loại",
          promptHtml: `Dẫn luồng khí <code>H₂</code> dư đi qua ống sứ nung nóng ở <code>700 °C</code> chứa hỗn hợp bốn oxit rắn: <code>CuO</code>, <code>Fe₂O₃</code>, <code>Al₂O₃</code> và <code>MgO</code> cho đến khi các phản ứng xảy ra hoàn toàn. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Cả bốn oxit trong ống sứ đều bị khí <code>H₂</code> khử hoàn toàn thành bốn kim loại tự do <code>Cu, Fe, Al, Mg</code>.`, isTrue: false },
            { html: `Chất rắn còn lại trong ống sứ sau phản ứng gồm hai kim loại (<code>Cu, Fe</code>) và hai oxit không bị khử (<code>Al₂O₃, MgO</code>).`, isTrue: true },
            { html: `Nếu hòa tan chất rắn sau khi nung vào dung dịch <code>HCl</code> dư thì còn lại một phần chất rắn màu đỏ không tan là kim loại đồng <code>Cu</code>.`, isTrue: true },
            { html: `Số mol nước <code>H₂O</code> sinh ra từ ống sứ đúng bằng tổng số mol nguyên tử oxy nằm trong hai oxit <code>CuO</code> và <code>Fe₂O₃</code> ban đầu.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Trong phương pháp nhiệt luyện, các chất khử khí như <code>H₂</code> hay <code>CO</code> ở nhiệt độ cao (<code>700 °C</code>) có tính chọn lọc nhiệt động học rất chặt chẽ: chúng <b>chỉ khử được các oxit của kim loại đứng sau Nhôm (Al)</b> trong dãy hoạt động hóa học (như <code>ZnO, Fe₂O₃, Fe₃O₄, PbO, CuO</code>), và <b>tuyệt đối không khử được</b> các oxit rất bền của kim loại mạnh từ <code>Al</code> trở về trước (<code>K₂O, Na₂O, BaO, CaO, MgO, Al₂O₃</code>):</p><div class="math-block"><code>CuO + H₂</code> ${rxn("700 °C")} <code>Cu + H₂O↑</code> &nbsp;;&nbsp; <code>Fe₂O₃ + 3H₂</code> ${rxn("700 °C")} <code>2Fe + 3H₂O↑</code><br/><code>Al₂O₃ + H₂</code> ${rxn("700 °C")} <i>không phản ứng</i> &nbsp;;&nbsp; <code>MgO + H₂</code> ${rxn("700 °C")} <i>không phản ứng</i></div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [SAI]:</b> Hai oxit <code>Al₂O₃</code> và <code>MgO</code> có ái lực với oxy quá lớn (<code>ΔG°<sub>f</sub></code> cực âm) nên hoàn toàn <b>không bị khí <code>H₂</code> khử</b> ở <code>700 °C</code>; trong ống sứ chỉ có <code>CuO</code> và <code>Fe₂O₃</code> bị khử thành kim loại <code>Cu</code> và <code>Fe</code> (muốn điều chế <code>Al</code> và <code>Mg</code> trong công nghiệp bắt buộc phải điện phân nóng chảy <code>2Al₂O₃</code> ${rxn("đpnc, criolit")} <code>4Al + 3O₂↑</code> và <code>MgCl₂</code> ${rxn("đpnc")} <code>Mg + Cl₂↑</code>!).</li><li><b>b) [ĐÚNG]:</b> Vì <code>H₂</code> dùng dư và phản ứng xảy ra hoàn toàn, toàn bộ <code>CuO, Fe₂O₃</code> chuyển hết thành <code>Cu, Fe</code>, trong khi <code>Al₂O₃, MgO</code> còn nguyên vẹn, nên hỗn hợp rắn sau nung gồm đúng 4 chất rắn: <code>Cu, Fe, Al₂O₃, MgO</code>.</li><li><b>c) [ĐÚNG]:</b> Khi cho hỗn hợp rắn <code>{Cu, Fe, Al₂O₃, MgO}</code> vào dung dịch <code>HCl</code> dư: <code>Fe + 2HCl ⟶ FeCl₂ + H₂↑</code>, <code>Al₂O₃ + 6HCl ⟶ 2AlCl₃ + 3H₂O</code> và <code>MgO + 2HCl ⟶ MgCl₂ + H₂O</code>. Lưu ý trong dung dịch hoàn toàn <b>không còn ion <code>Fe³⁺</code></b> (vì <code>Fe₂O₃</code> đã bị khử sạch thành <code>Fe⁰</code> từ trước!), mà <code>Cu</code> đứng sau <code>H</code> không tác dụng với <code>HCl</code> nên toàn bộ kim loại đồng <code>Cu</code> màu đỏ còn lại không tan!</li><li><b>d) [ĐÚNG]:</b> Theo bảo toàn nguyên tố oxy cho các phản ứng xảy ra, chỉ những nguyên tử oxy nằm trong <code>CuO</code> và <code>Fe₂O₃</code> bị tách ra kết hợp với <code>H₂</code> theo tỉ lệ <code>1 O : 1 H₂O</code>, nên <code>n(H₂O) = n(O trong CuO) + n(O trong Fe₂O₃)</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "analyt",
          topicId: 204,
          subExam: 3,
          sourceTag: "Tính Lưỡng Tính",
          promptHtml: `Cho hai ống nghiệm đựng riêng biệt cùng thể tích dung dịch muối nhôm clorua <code>AlCl₃ 0.20 M</code>. Nhỏ từ từ đến dư dung dịch <code>NH₃</code> vào ống (1), và nhỏ từ từ đến dư dung dịch <code>NaOH</code> vào ống (2). Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Ở giai đoạn đầu tiên, cả hai ống nghiệm đều xuất hiện kết tủa keo trắng <code>Al(OH)₃</code>.`, isTrue: true },
            { html: `Khi nhỏ đến dư thuốc thử, kết tủa keo trắng ở cả hai ống nghiệm đều tan hết tạo dung dịch trong suốt.`, isTrue: false },
            { html: `Kết tủa <code>Al(OH)₃</code> ở ống (1) không tan trong dung dịch <code>NH₃</code> dư vì <code>NH₃</code> là bazơ yếu và <code>Al³⁺</code> không tạo phức ammin bền trong nước.`, isTrue: true },
            { html: `Nếu sục tiếp khí <code>CO₂</code> dư vào dung dịch trong suốt thu được ở ống (2) thì kết tủa keo trắng <code>Al(OH)₃</code> sẽ tái xuất hiện trở lại và không tan trong <code>CO₂</code> dư.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> So sánh bản chất axit – bazơ giữa hai thuốc thử kiềm nhỏ vào hai ống nghiệm chứa <code>AlCl₃ 0.20 M</code>: ở ống (1), dung dịch <code>NH₃</code> là một <b>bazơ yếu</b> (<code>NH₃ + H₂O ⇌ NH₄⁺ + OH⁻</code>, <code>pK<sub>b</sub> = 4.75</code>) và ion <code>Al³⁺</code> là axit cứng không tạo phức ammin bền trong nước; ngược lại ở ống (2), <code>NaOH</code> là <b>bazơ mạnh</b> phân li hoàn toàn cung cấp nồng độ <code>OH⁻</code> cao có khả năng hòa tan hiđroxit lưỡng tính <code>Al(OH)₃</code>:</p><div class="math-block">Ống (1): <code>Al³⁺ + 3NH₃ + 3H₂O ⟶ Al(OH)₃↓ + 3NH₄⁺</code> (dừng lại ở kết tủa, không tan trong <code>NH₃</code> dư!)<br/>Ống (2): <code>Al³⁺ + 3OH⁻ ⟶ Al(OH)₃↓</code>, sau đó <code>Al(OH)₃ + OH⁻<sub>dư</sub> ⟶ [Al(OH)₄]⁻</code> (tan trong suốt)</div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Ở giai đoạn đầu khi lượng thuốc thử chưa dư, cả dung dịch <code>NH₃</code> và dung dịch <code>NaOH</code> đều cung cấp ion <code>OH⁻</code> kết hợp với <code>Al³⁺</code> tạo kết tủa keo trắng <code>Al(OH)₃</code> ở cả hai ống nghiệm.</li><li><b>b) [SAI]:</b> Khi nhỏ thuốc thử đến dư, chỉ có kết tủa ở <b>ống (2)</b> tan hết trong <code>NaOH</code> dư tạo dung dịch natri aluminat <code>Na[Al(OH)₄]</code> trong suốt; còn kết tủa keo trắng <code>Al(OH)₃</code> ở <b>ống (1) hoàn toàn không tan</b> trong dung dịch <code>NH₃</code> dư (học sinh rất hay nhầm <code>Al(OH)₃</code> với <code>Zn(OH)₂</code>, <code>Cu(OH)₂</code> hoặc <code>AgCl</code> vốn tan được trong <code>NH₃</code> nhờ tạo phức ammin!).</li><li><b>c) [ĐÚNG]:</b> Giải thích đúng bản chất hóa học: nồng độ <code>OH⁻</code> của hệ đệm <code>NH₃ / NH₄⁺</code> quá nhỏ không đủ chuyển <code>Al(OH)₃</code> thành <code>[Al(OH)₄]⁻</code>, đồng thời <code>Al³⁺</code> có ái lực rất mạnh với phối tử oxy (<code>H₂O, OH⁻</code>) nên không tạo phức ammin <code>[Al(NH₃)<sub>n</sub>]³⁺</code> trong dung dịch nước.</li><li><b>d) [ĐÚNG]:</b> Dung dịch trong suốt ở ống (2) chứa <code>NaOH</code> dư và <code>Na[Al(OH)₄]</code>. Khi sục <code>CO₂</code> dư vào, <code>CO₂</code> trung hòa hết <code>NaOH</code> dư thành <code>NaHCO₃</code> rồi đẩy axit yếu hơn ra khỏi muối theo phản ứng <code>[Al(OH)₄]⁻ + CO₂ ⟶ Al(OH)₃↓ + HCO₃⁻</code>; vì axit cacbonic rất yếu nên <code>Al(OH)₃</code> không bị hòa tan trở lại dù sục <code>CO₂</code> đến dư!</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "lab",
          topicId: 206,
          subExam: 3,
          sourceTag: "IJSO Experimental",
          unit: "",
          acceptedAnswers: ["5"],
          placeholder: "Nhập chỉ số phân tử nước x...",
          promptHtml: `Nung nóng từ từ <code>25.00 g</code> tinh thể đồng(II) sunfat ngậm nước màu xanh lam có công thức <code>CuSO₄·xH₂O</code> ở <code>250 °C</code> đến khi mất nước hoàn toàn (khối lượng không đổi), thu được đúng <code>16.00 g</code> bột muối khan màu trắng <code>CuSO₄</code>. Cho <code>Cu = 64.0, S = 32.0, O = 16.0, H = 1.0</code>. Xác định giá trị nguyên dương của <code>x</code>.`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Khối lượng tinh thể muối ngậm nước <code>CuSO₄·xH₂O</code> ban đầu là <code>m<sub>tinh thể</sub> = 25.00 g</code>. Sau khi nung ở <code>250 °C</code> đến khối lượng không đổi (mất hết nước kết tinh nhưng <code>CuSO₄</code> chưa bị nhiệt phân hủy vì <code>CuSO₄</code> chỉ phân hủy trên <code>650 °C</code>), thu được muối khan <code>m(CuSO₄) = 16.00 g</code>. Khối lượng mol: <code>M(CuSO₄) = 64.0 + 32.0 + 4 × 16.0 = 160.0 g/mol</code> và <code>M(H₂O) = 2 × 1.0 + 16.0 = 18.0 g/mol</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Thiết lập phương trình tách nước kết tinh và áp dụng Định luật Bảo toàn Khối lượng kết hợp tỉ lệ hợp thức phân tử:</p><div class="math-block"><code>CuSO₄·xH₂O(r)</code> ${rxn("250 °C")} <code>CuSO₄(r) + x H₂O(k)↑</code><br/><code>m(H₂O) = m<sub>tinh thể</sub> − m(CuSO₄)</code> &nbsp;;&nbsp; <code>x</code> = ${frac("n(H₂O)", "n(CuSO₄)")}</div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Tính riêng số mol muối khan <code>CuSO₄</code> và số mol hơi nước <code>H₂O</code> bay hơi rồi lập tỉ số tìm <code>x</code>:</p><div class="math-block"><code>n(CuSO₄)</code> = ${frac("16.00 g", "160.0 g/mol")} = <code>0.100 mol</code> &nbsp;;&nbsp; <code>m(H₂O) = 25.00 − 16.00 = 9.00 g</code><br/><code>n(H₂O)</code> = ${frac("9.00 g", "18.0 g/mol")} = <code>0.500 mol</code> &nbsp;⇒&nbsp; <code>x</code> = ${frac("0.500", "0.100")} = <b>5</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm tra lại bằng khối lượng mol toàn tinh thể: vì <code>n(tinh thể) = n(CuSO₄) = 0.100 mol</code> nên <code>M(CuSO₄·xH₂O) = 25.00 ÷ 0.100 = 250.0 g/mol</code>; mặt khác <code>160.0 + 18.0 × 5 = 160.0 + 90.0 = 250.0 g/mol</code> (khớp tuyệt đối với công thức phèn xanh <code>CuSO₄·5H₂O</code>; lưu ý thực nghiệm chỉ nung ở <code>250 °C</code> để tách hoàn toàn nước kết tinh vì nếu nung vượt quá <code>650 °C</code> muối khan sẽ tiếp tục phân hủy theo <code>CuSO₄(r)</code> ${rxn("&gt; 650 °C")} <code>CuO(r) + SO₃(k)↑</code> gây sai số dương cho <code>x</code>). <i>Bẫy thường gặp:</i> Chia nhầm <code>25.00 ÷ 160.0</code> để tìm số mol muối khan hoặc lập nhầm tỉ lệ khối lượng <code>9.00 ÷ 16.00</code> thay vì tỉ lệ số mol.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "inorg",
          topicId: 202,
          subExam: 2,
          sourceTag: "SJChO Singapore",
          unit: "g",
          acceptedAnswers: ["17.6","17.60","17,6","17,60"],
          tolerance: {"value":17.6,"relTol":0.004,"absTol":0.05},
          placeholder: "Nhập khối lượng kim loại thu được...",
          promptHtml: `Thổi luồng khí <code>CO</code> dư đi qua ống sứ nung nóng đựng <code>24.0 g</code> hỗn hợp rắn gồm <code>CuO</code>, <code>Fe₂O₃</code> và <code>Fe₃O₄</code> cho tới khi các oxit bị khử hoàn toàn thành kim loại. Dẫn toàn bộ hỗn hợp khí thoát ra khỏi ống sứ vào bình đựng dung dịch nước vôi trong <code>Ca(OH)₂</code> lấy dư, thấy tạo thành đúng <code>40.0 g</code> kết tủa trắng <code>CaCO₃</code> (<code>M = 100.0 g/mol</code>). Cho <code>O = 16.0</code>. Tính tổng khối lượng hỗn hợp kim loại thu được trong ống sứ (theo đơn vị <code>g</code>).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Hỗn hợp ba oxit kim loại ban đầu (<code>CuO, Fe₂O₃, Fe₃O₄</code> — đều đứng sau Nhôm nên đều bị <code>CO</code> khử hoàn toàn về kim loại tự do <code>Cu, Fe</code> ở nhiệt độ cao) có tổng khối lượng <code>m<sub>oxit</sub> = 24.0 g</code>. Hỗn hợp khí ra khỏi ống sứ gồm <code>CO₂</code> sinh ra và <code>CO</code> dư; khi sục qua dung dịch <code>Ca(OH)₂</code> lấy dư thu được kết tủa <code>m(CaCO₃) = 40.0 g</code>. Với <code>M(CaCO₃) = 40.0 + 12.0 + 3 × 16.0 = 100.0 g/mol</code>, <code>M(CO) = 12.0 + 16.0 = 28.0 g/mol</code> và <code>M(CO₂) = 12.0 + 2 × 16.0 = 44.0 g/mol</code>, ta quy đổi ngay số mol kết tủa: <code>n(CaCO₃) = 40.0 ÷ 100.0 = 0.400 mol</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Bản chất chung của mọi phản ứng khử oxit kim loại bằng khí <code>CO</code> là mỗi phân tử <code>CO</code> lấy đi đúng <code>1</code> nguyên tử oxy từ mạng oxit để biến thành <code>1</code> phân tử <code>CO₂</code>, sau đó <code>Ca(OH)₂</code> dư hấp thụ trọn vẹn <code>CO₂</code> thành <code>CaCO₃↓</code> (<code>CO</code> dư không phản ứng với nước vôi trong):</p><div class="math-block"><code>CO + O<sub>(trong oxit)</sub></code> ${rxn("t°")} <code>CO₂</code> &nbsp;;&nbsp; <code>CO₂ + Ca(OH)₂<sub>dư</sub> ⟶ CaCO₃↓ + H₂O</code><br/>⇒&nbsp; <code>n(O bị tách khỏi oxit) = n(CO₂) = n(CaCO₃↓)</code> &nbsp; và &nbsp; <code>m<sub>kim loại</sub> = m<sub>oxit</sub> − m<sub>O</sub></code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Tính khối lượng oxy đã bị khử ra khỏi hỗn hợp oxit rồi trừ khỏi <code>24.0 g</code> ban đầu:</p><div class="math-block"><code>n(O<sub>oxit</sub>) = n(CaCO₃) = 0.400 mol</code> &nbsp;⇒&nbsp; <code>m<sub>O</sub> = 0.400 × 16.0 = 6.40 g</code><br/><code>m<sub>kim loại</sub> = 24.0 g − 6.40 g</code> = <b>17.6 g</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm chứng chéo bằng Định luật Bảo toàn Khối lượng cho quá trình trong ống sứ (<code>n(CO pư) = n(CO₂) = 0.400 mol</code>): <code>m<sub>oxit</sub> + m(CO pư) = 24.0 + 0.400 × 28.0 = 24.0 + 11.20 = 35.20 g</code>; vế sản phẩm <code>m<sub>kim loại</sub> + m(CO₂) = 17.60 + 0.400 × 44.0 = 17.60 + 17.60 = 35.20 g</code> (khớp 100%!). <i>Bẫy thường gặp:</i> (1) Mất thời gian lập hệ 3 ẩn cho 3 oxit trong khi bài toán chỉ phụ thuộc tổng <code>n(O)</code>; (2) Quên để ý đề bài đã cho <code>Ca(OH)₂</code> <b>dư</b> (nếu nước vôi không dư thì có thể tạo thêm <code>Ca(HCO₃)₂</code>).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "analyt",
          topicId: 204,
          subExam: 2,
          sourceTag: "IJSO Quốc Tế",
          unit: "g",
          acceptedAnswers: ["4.68","4,68"],
          tolerance: {"value":4.68,"relTol":0.005,"absTol":0.04},
          placeholder: "Nhập khối lượng kết tủa Al(OH)₃...",
          promptHtml: `Nhỏ từ từ đến hết <code>380 mL</code> dung dịch <code>KOH 1.00 M</code> vào cốc chứa hỗn hợp gồm <code>0.040 mol HCl</code> và <code>0.100 mol AlCl₃</code>, khuấy đều cho các phản ứng xảy ra hoàn toàn. Cho <code>Al = 27.0, O = 16.0, H = 1.0</code>. Tính khối lượng kết tủa <code>Al(OH)₃</code> thu được sau phản ứng (theo đơn vị <code>g</code>).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Đổi thể tích dung dịch kiềm sang đơn vị chuẩn SI (<code>L</code>): <code>V(KOH) = 380 mL = 0.380 L ⇒ n(OH⁻) = 0.380 × 1.00 = 0.380 mol</code>. Hỗn hợp dung dịch ban đầu chứa <code>n(H⁺) = n(HCl) = 0.040 mol</code> và <code>n(Al³⁺) = n(AlCl₃) = 0.100 mol</code>. Khối lượng mol kết tủa nhôm hiđroxit: <code>M(Al(OH)₃) = 27.0 + 3 × (16.0 + 1.0) = 78.0 g/mol</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Khi nhỏ kiềm vào hỗn hợp chứa đồng thời axit mạnh <code>H⁺</code> và cation lưỡng tính <code>Al³⁺</code>, phản ứng trung hòa axit – bazơ luôn xảy ra ưu tiên trước tiên, sau đó phần <code>OH⁻</code> còn lại mới kết tủa <code>Al³⁺</code> và hòa tan một phần kết tủa <code>Al(OH)₃</code>:</p><div class="math-block"><code>(1) H⁺ + OH⁻ ⟶ H₂O</code> &nbsp;⇒&nbsp; <code>n(OH⁻ còn) = n(OH⁻) − n(H⁺)</code><br/>Khi <code>3·n(Al³⁺) &lt; n(OH⁻ còn) &lt; 4·n(Al³⁺)</code>: &nbsp; <code>n(Al(OH)₃↓) = 4 · n(Al³⁺) − n(OH⁻ còn)</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Khấu trừ lượng <code>OH⁻</code> trung hòa <code>HCl</code>, kiểm tra miền giá trị của lượng <code>OH⁻</code> còn lại và tính khối lượng kết tủa:</p><div class="math-block"><code>n(OH⁻ còn) = 0.380 − 0.040 = 0.340 mol</code> &nbsp; (thỏa mãn <code>0.300 &lt; 0.340 &lt; 0.400</code>)<br/><code>n(Al(OH)₃↓) = 4 × 0.100 − 0.340 = 0.400 − 0.340 = 0.060 mol</code> &nbsp;⇒&nbsp; <code>m = 0.060 × 78.0</code> = <b>4.68 g</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm chứng độc lập bằng Bảo toàn Điện tích cho dung dịch sau phản ứng: dung dịch chứa <code>0.380 mol K⁺</code>, tổng <code>n(Cl⁻) = 0.040 + 3 × 0.100 = 0.340 mol</code>, và phần nhôm tan dạng aluminat <code>n([Al(OH)₄]⁻) = 0.100 − 0.060 = 0.040 mol</code>; kiểm tra <code>0.380 = 0.340 + 0.040</code> (khớp tuyệt đối 100%!). <i>Bẫy thường gặp:</i> Quên trừ <code>0.040 mol OH⁻</code> dùng để trung hòa <code>HCl</code> trước mà thay trực tiếp <code>0.380</code> vào công thức <code>4·n(Al³⁺) − n(OH⁻)</code> (dẫn đến đáp số sai <code>0.020 × 78.0 = 1.56 g</code>).</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 6 (CẤP 2 QUỐC TẾ — LỚP 8–9): EOES CHÂU ÂU • CAMBRIDGE CHEMISTRY RACE • OBQJr
       ---------------------------------------------------------------------- */
    {
      id: "chem_exam_06",
      level: 2,
      sourceBadge: "EOES Châu Âu • Cambridge Chemistry Race • OBQJr Brazil",
      title: "Đề Thi Số 6 (Cấp 2 Quốc Tế): Thực Nghiệm Trẻ Châu Âu (EOES), Đua Hóa Học Cambridge & OBQJr",
      subtitle: "Quang phổ hấp thụ Beer–Lambert & pha loãng đường chuẩn, giản đồ nhiệt trọng lượng TGA đa nấc, đồ thị chuẩn độ cacbonat – lưỡng tính, ma trận nhận biết và biện luận este.",
      description: "Thử thách thực nghiệm đa phân môn từ European Olympiad of Experimental Science (EOES), Cambridge Chemistry Race và Olimpiada Brasileira de Química Júnior (OBQJr): định luật quang phổ UV-Vis Beer–Lambert, phân tích nhiệt trọng lượng TGA đa nấc, đồ thị nhỏ từ từ cacbonat & lưỡng tính, ma trận nhận biết không thuốc thử và bảo toàn xà phòng hóa este.",
      durationMinutes: 65,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "lab",
          topicId: 207,
          subExam: 2,
          sourceTag: "EOES Châu Âu — Bẫy Phi Tuyến Độ Truyền Qua",
          promptHtml: `Trên máy quang phổ hấp thụ UV-Vis, một dung dịch phức màu xanh lam đậm <code>[Cu(NH₃)₄]²⁺</code> nồng độ <code>c₀</code> đựng trong cuvette dày <code>l₁ = 1.00 cm</code> cho <b>độ truyền qua</b> ánh sáng đơn sắc là <code>T₁ = I ÷ I₀ = 25.0%</code>. Nếu pha loãng dung dịch này bằng dung môi nền cho nồng độ giảm đi một nửa (<code>c₂ = 0.50 c₀</code>) nhưng lại rót vào cuvette dày gấp ba lần (<code>l₂ = 3.00 cm</code>) và đo ở cùng bước sóng, độ truyền qua <code>T₂</code> thu được bằng bao nhiêu? (Biết <code>A = −log₁₀(T) = ε · l · c</code>).`,
          options: [
            { key: "A", html: `<code>16.7%</code>` },
            { key: "B", html: `<code>37.5%</code>` },
            { key: "C", html: `<code>12.5%</code>` },
            { key: "D", html: `<code>6.25%</code>` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Đại lượng tỉ lệ tuyến tính với tích bề dày cuvette và nồng độ <code>(l · c)</code> là <b>độ hấp thụ quang <code>A = −log₁₀(T)</code></b> chứ tuyệt đối không phải độ truyền qua <code>T</code>! Ở lần đo đầu tiên, <code>T₁ = 25.0% = 0.250 = (0.500)²</code> ứng với độ hấp thụ <code>A₁ = ε · l₁ · c₀</code>. Ở lần đo thứ hai với <code>l₂ = 3.00 l₁</code> và <code>c₂ = 0.50 c₀</code>, ta lập tỉ số độ hấp thụ và biến đổi lũy thừa về <code>T₂</code> mà không cần bấm máy tính xấp xỉ:</p><div class="math-block"><code>A₂ = ε · (3.00 l₁) · (0.50 c₀) = 1.50 · (ε · l₁ · c₀) = 1.50 A₁</code><br/>⇒&nbsp; <code>−log₁₀(T₂) = 1.50 · [−log₁₀(T₁)] = −log₁₀(T₁<sup>1.50</sup>)</code> &nbsp;⇒&nbsp; <code>T₂ = (0.250)<sup>3/2</sup> = (√0.250)³ = (0.500)³ = 0.125</code> = <b>12.5%</b></div><p><b>Bước 2 (Giải thích chi tiết vì sao chọn đáp án đúng và vì sao 3 phương án nhiễu còn lại SAI):</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>16.7%</code> (<code>= 25.0% ÷ 1.50</code>) mắc bẫy ngộ nhận độ truyền qua <code>T</code> tỉ lệ nghịch bậc nhất với <code>l · c</code> thay vì giảm theo hàm mũ cơ số <code>10</code>.</li><li><b>Phương án B (SAI):</b> Giá trị <code>37.5%</code> (<code>= 25.0% × 1.50</code>) mắc sai lầm kép: vừa giả định tuyến tính, vừa nghịch lý vật lí (tích số phân tử hấp thụ trên đường đi tia sáng <code>l · c</code> tăng gấp <code>1.5</code> lần mà ánh sáng lọt qua lại nhiều hơn!).</li><li><b>Phương án C (ĐÚNG):</b> Hiểu sâu sắc bản chất suy giảm hàm mũ của chùm photon qua từng lớp môi trường: mỗi mức tương đương <code>0.5 · (l₁ · c₀)</code> cho <code>√0.250 = 50%</code> ánh sáng đi qua, vậy đi qua <code>3</code> lớp như thế (<code>1.5 · l₁ · c₀</code>) sẽ còn lại <code>(0.50)³ = 0.125 = 12.5%</code>.</li><li><b>Phương án D (SAI):</b> Giá trị <code>6.25%</code> (<code>= 0.250²</code>) ứng với <code>A₂ = 2.0 A₁</code>, sinh ra do quên nhân hệ số pha loãng <code>0.50</code> hoặc tính nhầm <code>3.00 × 0.50 = 2.0</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "analyt",
          topicId: 203,
          subExam: 2,
          sourceTag: "OBQJr Brazil & Cambridge Race",
          promptHtml: `Nhỏ rất từ từ từng giọt dung dịch <code>HCl 1.00 M</code> vào cốc chứa <code>200 mL</code> dung dịch hỗn hợp gồm <code>Na₂CO₃ 0.75 M</code> và <code>NaHCO₃ 0.50 M</code> (vừa nhỏ vừa khuấy đều liên tục, bỏ qua độ tan nhỏ của khí <code>CO₂</code> trong nước). Sau khi nhỏ hết tổng thể tích <code>V = 330 mL</code> dung dịch <code>HCl 1.00 M</code>, số mol khí <code>CO₂</code> thoát ra khỏi cốc bằng:`,
          options: [
            { key: "A", html: `<code>0.180 mol</code>` },
            { key: "B", html: `<code>0.165 mol</code>` },
            { key: "C", html: `<code>0.250 mol</code>` },
            { key: "D", html: `<code>0.230 mol</code>` }
          ],
          correctOption: "A",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Quy đổi các chất sang số mol ion ban đầu: <code>n(CO₃²⁻) = 0.200 × 0.75 = 0.150 mol</code>; <code>n(HCO₃⁻) = 0.200 × 0.50 = 0.100 mol</code>; và tổng số mol <code>H⁺</code> nhỏ vào là <code>n(H⁺) = 0.330 × 1.00 = 0.330 mol</code>. Khi <b>nhỏ từ từ từng giọt <code>H⁺</code> vào hỗn hợp <code>CO₃²⁻ + HCO₃⁻</code></b>, bazơ mạnh hơn là <code>CO₃²⁻</code> luôn bắt proton trước theo hai giai đoạn nối tiếp rạch ròi:</p><div class="math-block">• <b>Giai đoạn 1 (chưa sinh khí):</b> <code>CO₃²⁻ + H⁺</code> ${rxn("")} <code>HCO₃⁻</code> &nbsp; (tiêu thụ <code>0.150 mol H⁺</code>, tạo thêm <code>0.150 mol HCO₃⁻</code>)<br/>⇒&nbsp; Tổng <code>n(HCO₃⁻)<sub>sau GĐ1</sub> = 0.100 + 0.150 = 0.250 mol</code> &nbsp;;&nbsp; <code>n(H⁺)<sub>còn</sub> = 0.330 − 0.150 = 0.180 mol</code>.<br/>• <b>Giai đoạn 2 (thoát khí):</b> <code>HCO₃⁻ + H⁺</code> ${rxn("")} <code>CO₂↑ + H₂O</code> &nbsp;⇒&nbsp; Vì <code>0.180 &lt; 0.250</code> nên <code>n(CO₂↑)</code> = <b>0.180 mol</b></div><p><b>Bước 2 (Giải thích chi tiết vì sao chọn đáp án đúng và vì sao 3 phương án nhiễu còn lại SAI):</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Khấu trừ chính xác <code>0.150 mol H⁺</code> chuyển hóa hết <code>CO₃²⁻</code> về <code>HCO₃⁻</code> ở Giai đoạn 1, phần <code>0.180 mol H⁺</code> còn lại nhỏ hơn tổng <code>0.250 mol HCO₃⁻</code> nên chuyển toàn bộ thành <code>0.180 mol CO₂↑</code>.</li><li><b>Phương án B (SAI):</b> Giá trị <code>0.165 mol</code> (<code>= 0.330 ÷ 2</code>) mắc lỗi viết phương trình gộp <code>CO₃²⁻ + 2H⁺ ⟶ CO₂↑ + H₂O</code> ngay từ đầu (chỉ xảy ra khi làm thí nghiệm ngược lại là nhỏ muối vào axit dư, và còn bỏ quên luôn <code>NaHCO₃</code>!).</li><li><b>Phương án C (SAI):</b> Giá trị <code>0.250 mol</code> là tổng số mol nguyên tố Cacbon trong cốc (<code>0.150 + 0.100</code>); muốn thu đủ <code>0.250 mol CO₂</code> phải dùng tối thiểu <code>0.150 + 0.250 = 0.400 mol HCl</code> (<code>400 mL</code>), trong khi đề chỉ dùng <code>330 mL</code>.</li><li><b>Phương án D (SAI):</b> Giá trị <code>0.230 mol</code> (<code>= 0.330 − 0.100</code>) sinh ra do trừ nhầm số mol <code>NaHCO₃</code> (<code>0.100 mol</code>) thay vì số mol <code>Na₂CO₃</code> (<code>0.150 mol</code>) ở Giai đoạn 1.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "analyt",
          topicId: 204,
          subExam: 1,
          sourceTag: "EOES & Chuyên Hóa — Đồ Thị Lưỡng Tính",
          promptHtml: `Nhỏ từ từ dung dịch <code>KOH 2.00 M</code> vào cốc chứa <code>100 mL</code> dung dịch hỗn hợp gồm <code>H₂SO₄ 0.25 M</code> và <code>Al₂(SO₄)₃ 0.50 M</code>. Trên đồ thị biểu diễn khối lượng kết tủa <code>Al(OH)₃</code> (<code>M = 78.0 g/mol</code>) theo thể tích <code>V</code> của dung dịch <code>KOH 2.00 M</code>, tồn tại hai giá trị thể tích <code>V₁</code> và <code>V₂</code> (<code>V₁ &lt; V₂</code>) mà tại đó đều thu được đúng <code>6.24 g</code> kết tủa. Cặp giá trị <code>(V₁ ; V₂)</code> là:`,
          options: [
            { key: "A", html: `<code>V₁ = 120 mL</code> và <code>V₂ = 160 mL</code>` },
            { key: "B", html: `<code>V₁ = 145 mL</code> và <code>V₂ = 185 mL</code>` },
            { key: "C", html: `<code>V₁ = 132.5 mL</code> và <code>V₂ = 172.5 mL</code>` },
            { key: "D", html: `<code>V₁ = 290 mL</code> và <code>V₂ = 370 mL</code>` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Tính chính xác số mol các ion trong <code>0.100 L</code> dung dịch đầu (chú ý chỉ số nguyên tử trong <code>H₂SO₄</code> và <code>Al₂(SO₄)₃</code>!): <code>n(H⁺) = 2 × (0.100 × 0.25) = 0.050 mol</code>; <code>n(Al³⁺) = 2 × (0.100 × 0.50) = 0.100 mol</code>. Với <code>M(Al(OH)₃) = 27.0 + 3 × (16.0 + 1.0) = 78.0 g/mol</code>, lượng kết tủa mục tiêu là <code>n↓ = 6.24 ÷ 78.0 = 0.080 mol</code> (<code>&lt; 0.100 mol</code> cực đại). Vì <code>H⁺</code> luôn trung hòa <code>OH⁻</code> trước tiên (<code>H⁺ + OH⁻ ⟶ H₂O</code>), ta có hai nghiệm đối xứng trên nhánh tăng (<code>Al³⁺</code> còn dư) và nhánh giảm (kết tủa đã đạt đỉnh rồi tan một phần thành <code>[Al(OH)₄]⁻</code>):</p><div class="math-block">• <b>Nhánh tăng (<code>V₁</code>):</b> <code>n₁(OH⁻) = n(H⁺) + 3 · n↓ = 0.050 + 3 × 0.080 = 0.290 mol</code> &nbsp;⇒&nbsp; <code>V₁</code> = ${frac("0.290", "2.00")} = <b>0.145 L = 145 mL</b><br/>• <b>Nhánh giảm (<code>V₂</code>):</b> <code>n₂(OH⁻) = n(H⁺) + 4 · n(Al³⁺) − n↓ = 0.050 + 4 × 0.100 − 0.080 = 0.370 mol</code> &nbsp;⇒&nbsp; <code>V₂</code> = ${frac("0.370", "2.00")} = <b>0.185 L = 185 mL</b></div><p><b>Bước 2 (Giải thích chi tiết vì sao chọn đáp án đúng và vì sao 3 phương án nhiễu còn lại SAI):</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>120 mL</code> và <code>160 mL</code> (ứng với <code>0.240</code> và <code>0.320 mol OH⁻</code>) mắc bẫy bỏ quên giai đoạn đầu <code>0.050 mol OH⁻</code> phải trung hòa axit tự do <code>H₂SO₄</code> trước khi kết tủa xuất hiện.</li><li><b>Phương án B (ĐÚNG):</b> Tính đầy đủ hệ số phân li ion (<code>0.050 mol H⁺</code>, <code>0.100 mol Al³⁺</code>) và chia đúng nồng độ <code>C(KOH) = 2.00 M</code> cho hai nhánh đồ thị hình tam giác lệch gốc.</li><li><b>Phương án C (SAI):</b> Mắc lỗi quên nhân hệ số <code>2</code> của axit hai nấc <code>H₂SO₄</code> (lấy nhầm <code>n(H⁺) = 0.025 mol</code> thay vì <code>0.050 mol</code>, làm cả hai thể tích hụt mất <code>12.5 mL</code>).</li><li><b>Phương án D (SAI):</b> Đã tìm đúng số mol <code>n₁(OH⁻) = 0.290 mol</code> và <code>n₂(OH⁻) = 0.370 mol</code> nhưng quên chia cho nồng độ <code>2.00 M</code> của dung dịch <code>KOH</code> (ngầm lấy <code>1.00 M</code>).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "lab",
          topicId: 206,
          subExam: 1,
          sourceTag: "EOES Châu Âu — Ma Trận Nhận Biết Không Thuốc Thử",
          promptHtml: `Trong đề thi thực hành nhận biết <i>EOES Châu Âu</i>, có <code>5</code> lọ thủy tinh mất nhãn chứa <code>5</code> dung dịch không màu riêng biệt: <code>Na₂CO₃</code>, <code>HCl</code>, <code>BaCl₂</code>, <code>NaHSO₄</code> và <code>MgCl₂</code> (nồng độ khoảng <code>0.5 M</code>). Không dùng bất kỳ thuốc thử hay chất chỉ thị nào bên ngoài, học sinh lấy mẫu nhỏ từng cặp dung dịch vào nhau và lập ma trận hiện tượng (<code>↑</code> là sủi bọt khí không màu; <code>↓</code> là xuất hiện kết tủa trắng). Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Lọ tạo được đồng thời <b><code>2</code> lần sủi bọt khí <code>↑</code></b> và <b><code>2</code> lần kết tủa trắng <code>↓</code></b> khi trộn lần lượt với <code>4</code> lọ còn lại chính là dung dịch <code>Na₂CO₃</code>.`, isTrue: true },
            { html: `Hai dung dịch có môi trường axit là <code>HCl</code> và <code>NaHSO₄</code> cho tổ hợp hiện tượng hoàn toàn giống hệt nhau trong ma trận nên không thể phân biệt được nếu không dùng giấy quỳ tím.`, isTrue: false },
            { html: `Trong toàn bộ <code>5</code> lọ, lọ cho đúng <b><code>2</code> kết tủa trắng <code>↓</code> (và <code>0</code> khí)</b> là <code>BaCl₂</code>, còn lọ chỉ cho duy nhất <b><code>1</code> kết tủa trắng <code>↓</code> (và <code>0</code> khí)</b> là <code>MgCl₂</code>.`, isTrue: true },
            { html: `Sau khi đã nhận diện được hai lọ <code>HCl</code> và <code>Na₂CO₃</code>, nếu nhỏ thật chậm từng giọt <code>HCl</code> vào ống nghiệm chứa <code>Na₂CO₃</code> dư (vừa nhỏ vừa lắc đều) thì những giọt đầu tiên chưa thấy sủi bọt khí ngay.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Hệ số &amp; Quy luật nền tảng của thí nghiệm / hệ thống):</b> Lập ma trận phản ứng ion thu gọn đầy đủ cho <code>5</code> dung dịch (lưu ý ion hiđrosunfat <code>HSO₄⁻</code> trong dung dịch <code>0.5 M</code> vừa phân li mạnh ra <code>H⁺</code> như một axit vừa cung cấp <code>SO₄²⁻</code> kết tủa bền với <code>Ba²⁺</code>):</p><div class="math-block">• <code>Na₂CO₃</code>: + <code>HCl (CO₂↑)</code> ; + <code>NaHSO₄ (CO₂↑)</code> ; + <code>BaCl₂ (BaCO₃↓)</code> ; + <code>MgCl₂ (MgCO₃↓)</code> ⇒ <b>(2↑, 2↓)</b><br/>• <code>HCl</code>: chỉ + <code>Na₂CO₃ (CO₂↑)</code> ⇒ <b>(1↑, 0↓)</b> &nbsp;|&nbsp; <code>NaHSO₄</code>: + <code>Na₂CO₃ (CO₂↑)</code> ; + <code>BaCl₂ (BaSO₄↓)</code> ⇒ <b>(1↑, 1↓)</b><br/>• <code>BaCl₂</code>: + <code>Na₂CO₃ (BaCO₃↓)</code> ; + <code>NaHSO₄ (BaSO₄↓)</code> ⇒ <b>(0↑, 2↓)</b> &nbsp;|&nbsp; <code>MgCl₂</code>: chỉ + <code>Na₂CO₃ (MgCO₃↓)</code> ⇒ <b>(0↑, 1↓)</b></div><p>Cả <code>5</code> lọ sở hữu <code>5</code> "vân tay hiện tượng" đôi một khác nhau hoàn toàn nên nhận biết được <code>100%</code> chỉ sau một lượt trộn chéo!</p><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Ion <code>CO₃²⁻</code> giải phóng khí <code>CO₂↑</code> với cả hai tác nhân nhường proton (<code>HCl</code> và <code>NaHSO₄</code> theo <code>CO₃²⁻ + 2HSO₄⁻ ⟶ CO₂↑ + H₂O + 2SO₄²⁻</code>), đồng thời tạo kết tủa trắng cacbonat với cả <code>Ba²⁺</code> và <code>Mg²⁺</code>, cho đúng chữ ký duy nhất <code>(2↑, 2↓)</code>.</li><li><b>b) [SAI]:</b> Hai dung dịch axit này <b>phân biệt được dễ dàng ngay trên ma trận</b> mà không cần quỳ tím! Dung dịch <code>HCl</code> chỉ cho <code>(1↑, 0↓)</code> vì muối clorua của <code>Ba²⁺</code> và <code>Mg²⁺</code> đều tan tốt; ngược lại <code>NaHSO₄</code> chứa gốc sunfat tạo kết tủa trắng <code>BaSO₄↓</code> không tan trong axit với lọ <code>BaCl₂</code> (<code>Ba²⁺ + HSO₄⁻ ⟶ BaSO₄↓ + H⁺</code>), nên <code>NaHSO₄</code> có chữ ký <code>(1↑, 1↓)</code> khác hẳn <code>HCl</code>!</li><li><b>c) [ĐÚNG]:</b> Đối chiếu bảng tổng kết: <code>BaCl₂</code> tạo kết tủa trắng với cả <code>Na₂CO₃</code> và <code>NaHSO₄</code> nên cho <code>(0↑, 2↓)</code>; còn <code>MgCl₂</code> không kết tủa với <code>SO₄²⁻</code> (vì <code>MgSO₄</code> rất dễ tan) mà chỉ kết tủa với <code>Na₂CO₃</code> nên cho <code>(0↑, 1↓)</code>.</li><li><b>d) [ĐÚNG]:</b> Khi nhỏ từng giọt <code>HCl</code> vào vùng dư <code>CO₃²⁻</code>, phản ứng xảy ra ở nấc trung gian <code>CO₃²⁻ + H⁺ ⟶ HCO₃⁻</code> (chưa bão hòa <code>H₂CO₃</code>) nên ban đầu chưa có bọt khí; ngược lại nếu nhỏ từng giọt <code>Na₂CO₃</code> vào vùng dư <code>HCl</code> thì <code>CO₃²⁻ + 2H⁺ ⟶ CO₂↑ + H₂O</code> sủi bọt ngay lập tức (đây cũng là phép kiểm chứng chéo thứ hai giữa <code>HCl</code> và <code>Na₂CO₃</code>).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "inorg",
          topicId: 208,
          subExam: 4,
          sourceTag: "Cambridge Chemistry Race & OBQJr — TGA Hỗn Hợp Muối",
          promptHtml: `Phân tích nhiệt trọng lượng (<code>TGA</code>) <code>26.80 g</code> hỗn hợp bột trắng <code>X</code> gồm natri hiđrocacbonat <code>NaHCO₃</code> (<code>M = 84.0 g/mol</code>) và canxi cacbonat <code>CaCO₃</code> (<code>M = 100.0 g/mol</code>) trong dòng khí nitơ trơ qua hai thềm nhiệt độ:<br/>• <b>Thềm 1 (<code>25 °C → 250 °C</code>):</b> Chỉ có <code>NaHCO₃</code> nhiệt phân hoàn toàn theo <code>2NaHCO₃(r)</code> ${rxn("t°")} <code>Na₂CO₃(r) + CO₂(k)↑ + H₂O(h)↑</code>, khối lượng mẫu rắn giảm dừng ở <code>20.60 g</code>.<br/>• <b>Thềm 2 (<code>250 °C → 850 °C</code>):</b> Khối lượng mẫu tiếp tục giảm đến giá trị ổn định khi phản ứng nhiệt phân ở vùng này hoàn tất.<br/>Cho <code>Na = 23.0, Ca = 40.0, C = 12.0, O = 16.0, H = 1.0</code>. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Độ giảm khối lượng ở Thềm 1 là <code>6.20 g</code> (gồm <code>CO₂</code> và hơi <code>H₂O</code> bay ra), từ đó tính được số mol <code>NaHCO₃</code> trong mẫu <code>X</code> ban đầu bằng <code>0.200 mol</code>.`, isTrue: true },
            { html: `Phần trăm khối lượng của <code>CaCO₃</code> trong hỗn hợp <code>X</code> ban đầu xấp xỉ <code>37.31%</code>.`, isTrue: true },
            { html: `Tại cuối Thềm 2 (<code>850 °C</code>), cả <code>CaCO₃</code> lẫn <code>Na₂CO₃</code> đều nhiệt phân hết thành hai oxit <code>CaO + Na₂O</code>, để lại tổng khối lượng chất rắn bằng <code>11.80 g</code>.`, isTrue: false },
            { html: `Nếu đem toàn bộ bã rắn thu được sau khi nung ở <code>850 °C</code> hòa tan vào lượng nước cất dư và khuấy kỹ đến khi các phản ứng xảy ra hoàn toàn, lọc tách kết tủa đem sấy khô nhẹ thì thu lại được đúng <code>10.00 g CaCO₃</code>.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Hệ số &amp; Quy luật nền tảng của thí nghiệm / hệ thống):</b> Khác biệt cốt lõi về độ bền nhiệt của muối cacbonat: <code>NaHCO₃</code> kém bền nhiệt phân hủy ngay ở <code>150–250 °C</code> (với <code>M(NaHCO₃) = 23.0 + 1.0 + 12.0 + 3 × 16.0 = 84.0 g/mol</code>, <code>M(Na₂CO₃) = 2 × 23.0 + 12.0 + 3 × 16.0 = 106.0 g/mol</code>, <code>M(CO₂) = 12.0 + 2 × 16.0 = 44.0 g/mol</code> và <code>M(H₂O) = 2 × 1.0 + 16.0 = 18.0 g/mol</code>, cứ <code>2 mol NaHCO₃</code> mất <code>1 mol CO₂ + 1 mol H₂O = 44.0 + 18.0 = 62.0 g</code>, tức mất <code>31.0 g</code> khí/hơi trên mỗi <code>1 mol NaHCO₃</code>); <code>CaCO₃</code> (<code>M = 40.0 + 12.0 + 3 × 16.0 = 100.0 g/mol</code>) phân hủy ở <code>700–850 °C</code> theo <code>CaCO₃(r)</code> ${rxn("850 °C")} <code>CaO(r) + CO₂(k)↑</code> (<code>M(CaO) = 40.0 + 16.0 = 56.0 g/mol</code>); riêng muối cacbonat kim loại kiềm <b><code>Na₂CO₃</code> cực bền nhiệt, tuyệt đối không phân hủy thành <code>Na₂O + CO₂</code> ở <code>850 °C</code></b>:</p><div class="math-block"><code>Δm₁ = 26.80 − 20.60 = 6.20 g</code> &nbsp;⇒&nbsp; <code>n(NaHCO₃)</code> = ${frac("6.20 g", "31.0 g/mol")} = <code>0.200 mol</code> &nbsp;(tạo <code>0.100 mol Na₂CO₃</code>)<br/><code>m(NaHCO₃) = 0.200 × 84.0 = 16.80 g</code> &nbsp;⇒&nbsp; <code>m(CaCO₃) = 26.80 − 16.80 = 10.00 g</code> (<code>0.100 mol</code>)</div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Độ hụt khối ở Thềm 1 là <code>26.80 − 20.60 = 6.20 g</code>. Theo tỉ lệ <code>2NaHCO₃ ⟶ Na₂CO₃ + CO₂↑ + H₂O↑</code>, đặt <code>n(NaHCO₃) = a</code> thì <code>(a ÷ 2) × (44.0 + 18.0) = 31.0a = 6.20 ⇒ a = 0.200 mol</code>.</li><li><b>b) [ĐÚNG]:</b> Khối lượng <code>CaCO₃</code> là <code>10.00 g</code> trên tổng mẫu <code>26.80 g</code>, chiếm tỉ lệ phần trăm <code>(10.00 ÷ 26.80) × 100% = 37.313% ≈ 37.31%</code>.</li><li><b>c) [SAI]:</b> Ở <code>850 °C</code>, <b><code>Na₂CO₃</code> hoàn toàn không bị nhiệt phân</b>! Chỉ có <code>0.100 mol CaCO₃</code> phân hủy thành <code>0.100 mol CaO</code> (<code>5.60 g</code>) và giải phóng <code>0.100 × 44.0 = 4.40 g CO₂↑</code>. Do đó bã rắn thực tế tại <code>850 °C</code> gồm <code>0.100 mol CaO</code> (<code>5.60 g</code>) và <code>0.100 mol Na₂CO₃</code> nguyên vẹn (<code>10.60 g</code>), có tổng khối lượng là <b><code>20.60 − 4.40 = 16.20 g</code></b> chứ không phải <code>11.80 g</code>!</li><li><b>d) [ĐÚNG]:</b> Hòa tan bã rắn ở <code>850 °C</code> (<code>0.100 mol CaO + 0.100 mol Na₂CO₃</code>) vào nước dư: vôi sống tôi ngay thành kiềm <code>CaO + H₂O ⟶ Ca(OH)₂</code> (<code>0.100 mol</code>), sau đó trao đổi ion vừa khít <code>1 : 1</code> theo phản ứng xút hóa <code>Ca(OH)₂ + Na₂CO₃ ⟶ CaCO₃↓ + 2NaOH</code>, tái tạo đúng <code>0.100 mol CaCO₃ = 10.00 g</code> kết tủa trắng!</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "org",
          topicId: 205,
          subExam: 2,
          sourceTag: "OBQJr Brazil & Tuyển Sinh Chuyên Hóa",
          unit: "g",
          acceptedAnswers: ["9.2","9.20","9,2","9,20"],
          tolerance: {"value":9.2,"relTol":0.005,"absTol":0.05},
          placeholder: "Nhập khối lượng ancol R′OH (g)...",
          promptHtml: `Đun nóng hoàn toàn <code>17.60 g</code> một este đơn chức mạch hở <code>E</code> (hương liệu trái cây có công thức phân tử <code>C₄H₈O₂</code>, <code>M = 88.0 g/mol</code>) với <code>250.0 mL</code> dung dịch <code>NaOH 1.00 M</code>. Sau khi phản ứng xà phòng hóa kết thúc hoàn toàn, cô cạn dung dịch thu được <code>18.40 g</code> chất rắn khan và phần hơi chỉ chứa nước cùng một ancol đơn chức <code>R′OH</code>. Cho <code>C = 12.0, H = 1.0, O = 16.0, Na = 23.0</code>. Tính khối lượng ancol <code>R′OH</code> nguyên chất đã sinh ra (theo đơn vị <code>g</code>).`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Với <code>M(C₄H₈O₂) = 4 × 12.0 + 8 × 1.0 + 2 × 16.0 = 88.0 g/mol</code> và <code>M(NaOH) = 23.0 + 16.0 + 1.0 = 40.0 g/mol</code>, số mol este đơn chức mạch hở <code>E</code> đem phản ứng là <code>n(E) = 17.60 ÷ 88.0 = 0.200 mol</code>; số mol kiềm ban đầu là <code>n(NaOH)<sub>bđ</sub> = 0.2500 L × 1.00 M = 0.250 mol</code>, ứng với khối lượng chất tan <code>m(NaOH)<sub>bđ</sub> = 0.250 × 40.0 = 10.00 g</code>. Vì <code>n(NaOH)<sub>bđ</sub> = 0.250 mol &gt; n(E) = 0.200 mol</code> (tỉ lệ phản ứng este đơn chức ancol là <code>1 : 1</code>), este <code>E</code> phản ứng hết hoàn toàn và trong <code>18.40 g</code> chất rắn khan sau cô cạn chứa đồng thời <code>0.200 mol</code> muối <code>RCOONa</code> cùng <code>0.050 mol NaOH</code> còn dư.</p><p><b>Bước 2 (Thiết lập định luật / phương trình gốc):</b> Xét phương trình xà phòng hóa tổng quát (lưu ý phản ứng giữa este thường với <code>NaOH</code> <b>không sinh thêm nước</b>, phần nước bay hơi khi cô cạn chính là nước dung môi có sẵn của dung dịch <code>NaOH</code>!), áp dụng Định luật Bảo toàn Khối lượng cho các chất tan trước và sau cô cạn:</p><div class="math-block"><code>RCOOR′ + NaOH<sub>(pư)</sub></code> ${rxn("t°")} <code>RCOONa + R′OH↑</code> &nbsp; (cộng <code>NaOH<sub>(dư)</sub></code> giữ nguyên trong rắn khan)<br/>⇒&nbsp; <code>m(E) + m(NaOH)<sub>bđ</sub> = m<sub>rắn khan</sub> + m(R′OH)</code></div><p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Chuyển vế rút trực tiếp khối lượng ancol <code>R′OH</code> theo các đại lượng đã biết:</p><div class="math-block"><code>m(R′OH) = m(E) + m(NaOH)<sub>bđ</sub> − m<sub>rắn khan</sub> = 17.60 + 10.00 − 18.40 = 27.60 − 18.40</code> = <b>9.20 g</b></div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy sai lầm):</b> Kiểm chứng bằng cách xác định đích danh cấu tạo phân tử: vì <code>n(R′OH) = n(E) = 0.200 mol</code> nên <code>M(R′OH) = 9.20 ÷ 0.200 = 46.0 g/mol = 2 × 12.0 + 6 × 1.0 + 16.0 ⇒ C₂H₅OH</code> (ancol etylic). Khi đó este <code>C₄H₈O₂</code> chính là <b>etyl axetat</b> <code>CH₃COOC₂H₅</code>, và chất rắn khan gồm <code>0.200 mol CH₃COONa</code> (<code>M = 2 × 12.0 + 3 × 1.0 + 2 × 16.0 + 23.0 = 82.0 g/mol ⇒ 0.200 × 82.0 = 16.40 g</code>) cộng <code>0.050 mol NaOH dư</code> (<code>0.050 × 40.0 = 2.00 g</code>), tổng bằng đúng <code>16.40 + 2.00 = 18.40 g</code> (khớp 100%!). <i>Bẫy thường gặp:</i> (1) Quên phần <code>NaOH dư</code> nằm trong <code>18.40 g</code> rắn khan nên lấy <code>18.40 ÷ 0.200 = 92 g/mol</code> tìm sai gốc muối; (2) Tưởng nhầm phản ứng xà phòng hóa este sinh thêm <code>0.200 mol H₂O</code> như phản ứng trung hòa axit nên trừ thêm <code>3.60 g</code> nước.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "lab",
          topicId: 207,
          subExam: 3,
          sourceTag: "EOES Châu Âu — Thực Nghiệm UV-Vis",
          unit: "mg",
          acceptedAnswers: ["28","28.0","28,0"],
          tolerance: {"value":28,"relTol":0.005,"absTol":0.15},
          placeholder: "Nhập hàm lượng Fe trong 1 viên (mg)...",
          promptHtml: `Trong bài thi thực nghiệm <i>EOES Châu Âu</i>, để xác định hàm lượng sắt nguyên tố (<code>M<sub>Fe</sub> = 56.0 g/mol</code>) trong một viên bổ máu bằng phương pháp trắc quang tạo phức đỏ cam <code>[Fe(phen)₃]²⁺</code> (ở <code>λ = 510 nm</code>, hệ số hấp thụ mol <code>ε = 1.10 × 10⁴ L·mol⁻¹·cm⁻¹</code>, cuvette dày <code>l = 1.00 cm</code>): học sinh hòa tan hoàn toàn <code>1</code> viên thuốc, khử toàn bộ sắt về <code>Fe²⁺</code>, thêm dư <i>1,10-phenanthroline</i> và định mức thành <code>500.0 mL</code> (<b>Bình 1</b>). Hút chính xác <code>10.0 mL</code> dung dịch từ Bình 1 pha loãng bằng nước cất vào bình định mức <code>250.0 mL</code> đến vạch (<b>Bình 2</b>). Đo độ hấp thụ quang của dung dịch Bình 2 thu được <code>A = 0.440</code>. Tính khối lượng sắt có trong <code>1</code> viên thuốc (theo đơn vị <code>mg</code>).`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Thông số quang học tại <code>510 nm</code>: độ hấp thụ <code>A = 0.440</code> (không thứ nguyên), bề dày quang trình <code>l = 1.00 cm</code>, hệ số hấp thụ mol <code>ε = 1.10 × 10⁴ L·mol⁻¹·cm⁻¹</code>. Hệ quy trình thể tích chuẩn: dung dịch gốc <b>Bình 1</b> có <code>V₁ = 500.0 mL = 0.5000 L</code>; hút <code>V<sub>hút</sub> = 10.0 mL</code> pha thành <b>Bình 2</b> có <code>V₂ = 250.0 mL</code>, nên hệ số pha loãng là <code>DF = V₂ ÷ V<sub>hút</sub> = 250.0 ÷ 10.0 = 25.0</code> lần.</p><p><b>Bước 2 (Thiết lập định luật / phương trình gốc):</b> Theo phản ứng tạo phức định lượng tỉ lệ <code>1 : 1</code> theo sắt <code>Fe²⁺(aq) + 3 phen(aq) ⟶ [Fe(phen)₃]²⁺(aq)</code> (với <code>M<sub>Fe</sub> = 56.0 g/mol = 56.0 mg/mmol</code>), ta áp dụng Định luật Beer – Lambert tính nồng độ mol phức <code>c₂</code> trong Bình 2, sau đó nhân hệ số pha loãng <code>DF</code> để suy ngược về nồng độ <code>c₁</code> và tổng khối lượng sắt trong toàn bộ Bình 1:</p><div class="math-block"><code>A = ε · l · c₂</code> &nbsp;⇒&nbsp; <code>c₂</code> = ${frac("A", "ε · l")} &nbsp;;&nbsp; <code>c₁ = c₂ ·</code> ${frac("V₂", "V<sub>hút</sub>")} &nbsp;;&nbsp; <code>m(Fe) = c₁ · V₁ · M<sub>Fe</sub></code></div><p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Thay số tuần tự từ cuvette đo quang ngược về viên thuốc ban đầu:</p><div class="math-block"><code>c₂</code> = ${frac("0.440", "1.10 × 10⁴ × 1.00")} = <code>4.00 × 10<sup>−5</sup> mol/L</code> &nbsp;⇒&nbsp; <code>c₁ = 4.00 × 10<sup>−5</sup> × 25.0 = 1.00 × 10<sup>−3</sup> mol/L</code><br/><code>n(Fe) = 1.00 × 10<sup>−3</sup> mol/L × 0.5000 L = 5.00 × 10<sup>−4</sup> mol = 0.500 mmol</code><br/><code>m(Fe) = 0.500 mmol × 56.0 mg/mmol</code> = <b>28.0 mg</b></div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy sai lầm):</b> Kiểm tra ngược từ <code>28.0 mg Fe</code> (chuẩn liều viên sắt y tế hàng ngày!): hòa tan vào <code>0.500 L</code> cho <code>c₁ = 1.00 mM</code>; pha loãng <code>25</code> lần xuống <code>40.0 μM</code> để đưa độ hấp thụ vào đúng vùng tuyến tính tối ưu của đầu dò quang phổ <code>A = 11000 × 1.00 × 4.00 × 10<sup>−5</sup> = 0.440 ∈ [0.2, 0.8]</code> (khớp 100%!). <i>Bẫy thường gặp:</i> (1) Quên nhân hệ số pha loãng <code>25.0</code> (tính ra <code>1.12 mg</code>); (2) Nhân nhầm <code>V₂ = 0.250 L</code> thay vì <code>V₁ = 0.500 L</code> ở bước cuối (tính ra <code>14.0 mg</code>).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "inorg",
          topicId: 208,
          subExam: 1,
          sourceTag: "Cambridge Chemistry Race",
          unit: "g/mol",
          acceptedAnswers: ["64","64.0","64,0"],
          tolerance: {"value":64,"relTol":0.005,"absTol":0.2},
          placeholder: "Nhập khối lượng mol của kim loại M...",
          promptHtml: `Tại giải đua <i>Cambridge Chemistry Race</i>, nung từ từ <code>24.20 g</code> tinh thể muối nitrat ngậm nước <code>M(NO₃)₂·xH₂O</code> (với <code>M</code> là kim loại hóa trị II không đổi và <code>x</code> nguyên dương) trên cân nhiệt trọng lượng (<code>TGA</code>) ghi nhận <code>2</code> nấc giảm khối lượng hoàn toàn: ở Nấc 1 (<code>180 °C</code>), toàn bộ nước kết tinh bay hơi để lại muối khan <code>M(NO₃)₂</code>; ở Nấc 2 (<code>650 °C</code>), muối khan nhiệt phân theo <code>2M(NO₃)₂(r)</code> ${rxn("t°")} <code>2MO(r) + 4NO₂(k)↑ + O₂(k)↑</code> để lại đúng <code>8.00 g</code> oxit rắn màu đen <code>MO</code> nguyên chất. Biết độ giảm khối lượng ở Nấc 1 bằng đúng <b>một nửa</b> (<code>1/2</code>) độ giảm khối lượng ở Nấc 2. Cho <code>N = 14.0, O = 16.0, H = 1.0</code>. Tính khối lượng mol nguyên tử của kim loại <code>M</code> (theo <code>g/mol</code>).`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Khối lượng mẫu tinh thể ban đầu là <code>m₀ = 24.20 g</code>; khối lượng bã rắn cuối cùng (<code>MO</code>) ở <code>650 °C</code> là <code>m<sub>cuối</sub> = 8.00 g</code>. Gọi <code>Δm₁ (g)</code> là khối lượng hơi nước kết tinh tách ra ở Nấc 1 và <code>Δm₂ (g)</code> là tổng khối lượng hỗn hợp khí <code>(NO₂ + O₂)</code> thoát ra ở Nấc 2. Theo dữ kiện đường cong <code>TGA</code>: tổng độ hụt khối hai nấc là <code>Δm₁ + Δm₂ = 24.20 − 8.00 = 16.20 g</code> và <code>Δm₁ = 0.50 · Δm₂</code>.</p><p><b>Bước 2 (Thiết lập định luật / phương trình gốc):</b> Giải hệ phương trình bảo toàn khối lượng theo <code>Δm₁, Δm₂</code> và nhận xét rằng cứ <code>1 mol M(NO₃)₂</code> chuyển thành <code>1 mol MO</code> thì phần khí thoát ra ở Nấc 2 tương đương <code>2 mol NO₂ + 0.5 mol O₂</code> (tức <code>"N₂O₅"</code> bay hơi có khối lượng mol cố định với <code>M(NO₂) = 14.0 + 2 × 16.0 = 46.0 g/mol</code> và <code>M(O₂) = 2 × 16.0 = 32.0 g/mol</code> nên <code>2 × 46.0 + 0.5 × 32.0 = 108.0 g/mol</code>, độc lập với <code>M</code>!):</p><div class="math-block"><code>Δm₁ + Δm₂ = 16.20 g</code> &nbsp;và&nbsp; <code>Δm₁ = 0.50 · Δm₂</code> &nbsp;⇒&nbsp; <code>n(MO) = n(M(NO₃)₂)</code> = ${frac("Δm₂", "108.0 g/mol")}</div><p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Tìm <code>Δm₂</code>, suy ra số mol hợp thức của muối rồi tính khối lượng mol phân tử <code>M(MO)</code> và nguyên tử khối của <code>M</code>:</p><div class="math-block"><code>1.50 · Δm₂ = 16.20 g</code> &nbsp;⇒&nbsp; <code>Δm₂</code> = ${frac("16.20", "1.50")} = <code>10.80 g</code> &nbsp; (và <code>Δm₁ = 5.40 g H₂O</code>)<br/><code>n(MO)</code> = ${frac("10.80 g", "108.0 g/mol")} = <code>0.100 mol</code> &nbsp;⇒&nbsp; <code>M(MO)</code> = ${frac("8.00 g", "0.100 mol")} = <code>80.0 g/mol</code><br/><code>M = M(MO) − 16.0 = 80.0 − 16.0</code> = <b>64.0 g/mol</b> &nbsp; (Đồng, <code>Cu</code>)</div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy sai lầm):</b> Kiểm tra chỉ số nước kết tinh <code>x</code> từ Nấc 1: với <code>M(H₂O) = 2 × 1.0 + 16.0 = 18.0 g/mol</code> và <code>M(NO₃⁻) = 14.0 + 3 × 16.0 = 62.0 g/mol</code>, ta có <code>n(H₂O) = 5.40 ÷ 18.0 = 0.300 mol ⇒ x = 0.300 ÷ 0.100 = 3</code> (số nguyên dương chuẩn xác!). Tinh thể ban đầu là <code>Cu(NO₃)₂·3H₂O</code> (<code>M = 64.0 + 124.0 + 54.0 = 242.0 g/mol</code>; <code>0.100 mol = 24.20 g</code>, nhiệt phân tạo oxit đen <code>CuO</code> nặng <code>8.00 g</code> — khớp 100% thực tế hóa học!). <i>Bẫy thường gặp:</i> Quên cộng <code>0.5 mol O₂</code> thoát ra ở Nấc 2 (chỉ tính <code>2NO₂ = 92.0 g/mol</code> thay vì <code>108.0 g/mol</code>) hoặc dừng lại ở <code>M(CuO) = 80.0 g/mol</code> quên trừ <code>16.0</code> của oxy.</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 7 (CẤP 3 — LỚP 10–11 CHUYÊN): OLYMPIC TRUYỀN THỐNG 30/4 & DUYÊN HẢI BẮC BỘ
       ---------------------------------------------------------------------- */
    {
      id: "chem_exam_07",
      level: 3,
      sourceBadge: "Olympic 30/4 & Duyên Hải",
      title: "Đề Thi Số 7 (Cấp 3): Olympic Truyền Thống 30/4 & Duyên Hải Đồng Bằng Bắc Bộ",
      subtitle: "Độ đặc khít mạng tinh thể lập phương, chuyển vị carbocation Wagner–Meerwein, chuẩn độ hai chỉ thị Warder, kỹ thuật chuẩn độ KMnO₄, cân bằng Kc pha khí và quy đổi nguyên tử Fe–O.",
      description: "Đề thi thực chiến trường Chuyên THPT Lớp 10–11: Quy đổi bảo toàn electron nâng cao, chuẩn độ KMnO₄, cân bằng hóa học Kc/Kp, chuẩn độ hai chỉ thị Warder và chuyển vị carbocation.",
      durationMinutes: 75,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "atom",
          topicId: 301,
          subExam: 4,
          sourceTag: "Duyên Hải Bắc Bộ",
          promptHtml: `So sánh bốn kiểu mạng tinh thể lập phương của đơn chất hình cầu đồng nhất: (1) Lập phương tâm diện (<b>FCC</b>), (2) Lập phương tâm khối (<b>BCC</b>), (3) Lập phương đơn giản (<b>SC</b>) và (4) Lập phương kiểu kim cương (<b>Diamond</b>). Trật tự sắp xếp theo <b>độ đặc khít không gian giảm dần</b> là:`,
          options: [
            { key: "A", html: `<code>FCC (74.0%) &gt; BCC (68.0%) &gt; SC (52.4%) &gt; Kim cương (34.0%)</code>` },
            { key: "B", html: `<code>Kim cương (74.0%) &gt; FCC (68.0%) &gt; BCC (52.4%) &gt; SC (34.0%)</code>` },
            { key: "C", html: `<code>BCC (74.0%) &gt; FCC (68.0%) &gt; Kim cương (52.4%) &gt; SC (34.0%)</code>` },
            { key: "D", html: `<code>FCC (74.0%) &gt; Kim cương (68.0%) &gt; BCC (52.4%) &gt; SC (34.0%)</code>` }
          ],
          correctOption: "A",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Độ đặc khít không gian (<i>Atomic Packing Factor</i> — <code>APF</code>) của mạng tinh thể gồm các quả cầu cứng bán kính <code>r</code> tiếp xúc nhau là tỉ số giữa tổng thể tích các quả cầu nằm trong một ô mạng cơ sở chia cho thể tích ô mạng <code>a³</code>: <code>APF = [Z · (4/3)πr³] ÷ a³</code>. Thiết lập quan hệ hình học giữa cạnh <code>a</code> và bán kính <code>r</code> cho cả 4 kiểu mạng lập phương:</p><div class="math-block">• <b>FCC</b> (<code>Z = 4, CN = 12</code>, tiếp xúc theo đường chéo mặt <code>a√2 = 4r</code>): <code>APF</code> = ${frac("π√2", "6")} ≈ <b>74.05%</b><br/>• <b>BCC</b> (<code>Z = 2, CN = 8</code>, tiếp xúc theo đường chéo khối <code>a√3 = 4r</code>): <code>APF</code> = ${frac("π√3", "8")} ≈ <b>68.02%</b><br/>• <b>SC</b> (<code>Z = 1, CN = 6</code>, tiếp xúc dọc cạnh <code>a = 2r</code>): <code>APF</code> = ${frac("π", "6")} ≈ <b>52.36%</b><br/>• <b>Kim cương</b> (<code>Z = 8, CN = 4</code>, tiếp xúc ở 1/4 đường chéo khối <code>a√3 = 8r</code>): <code>APF</code> = ${frac("π√3", "16")} ≈ <b>34.01%</b></div><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Sắp xếp chính xác theo trật tự độ đặc khít và số phối trí giảm dần: <code>FCC (74.0%) &gt; BCC (68.0%) &gt; SC (52.4%) &gt; Kim cương (34.0%)</code>.</li><li><b>Phương án B (SAI):</b> Ngộ nhận kinh điển rằng kim cương cứng nhất tự nhiên nên phải xếp đặc khít nhất (<code>74.0%</code>); thực tế độ cứng của kim cương đến từ năng lượng liên kết cộng hóa trị <code>C–C</code> lai hóa <code>sp³</code> định hướng cứng nhắc trong không gian, nhưng vì số phối trí chỉ bằng <code>4</code> nên mạng kim cương có tới <code>66%</code> thể tích là khoảng trống rỗng!</li><li><b>Phương án C (SAI):</b> Đảo ngược vị trí và gán sai giá trị phần trăm đặc khít giữa mạng lập phương tâm khối (<code>BCC</code>, thực tế <code>68.0%</code>) với mạng lập phương tâm diện (<code>FCC</code>, thực tế <code>74.0%</code>).</li><li><b>Phương án D (SAI):</b> Gán sai độ đặc khít của mạng kim cương lên <code>68.0%</code> cao hơn cả <code>BCC</code> và <code>SC</code>, trái với hệ quả hình học <code>APF(Kim cương) = ½ APF(BCC) = 34.0%</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "org",
          topicId: 305,
          subExam: 4,
          sourceTag: "Cơ Chế Hữu Cơ Chuyên",
          promptHtml: `Khi cho anken <i>3,3-đimetylbut-1-en</i> (<code>(CH₃)₃C–CH=CH₂</code>) cộng hợp với dung dịch <code>HBr</code> đậm đặc (không có mặt peroxit, đi theo cơ chế <b>A<sub>E</sub></b> qua carbocation), sản phẩm chính thu được chiếm ưu thế vượt trội là:`,
          options: [
            { key: "A", html: `<i>1-bromo-3,3-đimetylbutan</i>` },
            { key: "B", html: `<i>2-bromo-3,3-đimetylbutan</i>` },
            { key: "C", html: `<i>2-bromo-2,3-đimetylbutan</i>` },
            { key: "D", html: `<i>1-bromo-2,3-đimetylbutan</i>` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Phản ứng cộng hợp <code>HBr</code> đậm đặc (không có mặt peroxit) vào anken phân cực <i>3,3-đimetylbut-1-en</i> <code>(CH₃)₃C–CH=CH₂</code> diễn ra theo cơ chế cộng electrophin <b>A<sub>E</sub></b> qua trung gian carbocation kèm theo <b>chuyển vị Wagner–Meerwein (<code>1,2-metyl</code>)</b>:</p><div class="math-block">1) Proton hóa theo Markovnikov vào <code>C1</code>: <code>(CH₃)₃C–CH=CH₂ + H⁺ ⟶ (CH₃)₃C–C⁺H–CH₃</code> (carbocation bậc 2)<br/>2) Chuyển vị <code>1,2-CH₃⁻</code> nội phân tử cực nhanh: <code>(CH₃)₃C–C⁺H–CH₃ ⟶ (CH₃)₂C⁺–CH(CH₃)₂</code> (carbocation <b>bậc 3</b> cực bền!)<br/>3) Kết hợp nucleophin <code>Br⁻</code> vào tâm dương điện bậc 3: <code>(CH₃)₂C⁺–CH(CH₃)₂ + Br⁻ ⟶ (CH₃)₂C(Br)–CH(CH₃)₂</code></div><p>Động lực nhiệt động học của bước chuyển vị là carbocation bậc 3 mới tạo thành được bền hóa bởi hiệu ứng siêu liên hợp của <b>7 liên kết <code>α-C–H</code></b> (so với chỉ 3 liên kết <code>α-C–H</code> ở carbocation bậc 2 trước chuyển vị) và giải tỏa sức căng không gian của nhóm <i>tert</i>-butyl. Danh pháp IUPAC của sản phẩm chính là <b><i>2-bromo-2,3-đimetylbutan</i></b>.</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> <i>1-bromo-3,3-đimetylbutan</i> <code>(CH₃)₃C–CH₂–CH₂Br</code> là sản phẩm cộng trái quy tắc Markovnikov; chất này chỉ là sản phẩm chính khi có mặt chất khơi mào <b>peroxit <code>ROOR</code></b> (hiệu ứng Kharasch đi theo cơ chế gốc tự do <code>A<sub>R</sub></code> không có chuyển vị khung cacbon).</li><li><b>Phương án B (SAI):</b> <i>2-bromo-3,3-đimetylbutan</i> <code>(CH₃)₃C–CH(Br)–CH₃</code> là sản phẩm cộng Markovnikov trực tiếp chưa chuyển vị; trên thực tế tốc độ chuyển vị <code>1,2-metyl</code> nội phân tử nhanh hơn nhiều so với tốc độ bắt <code>Br⁻</code> nên chất này chỉ là sản phẩm phụ chiếm tỉ lệ nhỏ.</li><li><b>Phương án C (ĐÚNG):</b> <i>2-bromo-2,3-đimetylbutan</i> là sản phẩm chính chiếm ưu thế vượt trội hình thành từ carbocation bậc ba bền vững sau chuyển vị <code>1,2-metyl</code>.</li><li><b>Phương án D (SAI):</b> <i>1-bromo-2,3-đimetylbutan</i> không thể hình thành vì vừa đặt nguyên tử <code>Br</code> ở cacbon bậc 1 đầu mạch kém bền vừa đòi hỏi sự dịch chuyển nhóm metyl phi cơ chế.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "analyt",
          topicId: 303,
          subExam: 4,
          sourceTag: "Chuẩn Độ Warder",
          promptHtml: `Chuẩn độ <code>20.0 mL</code> một dung dịch mẫu chỉ chứa <code>Na₂CO₃</code> và <code>NaHCO₃</code> (không có <code>NaOH</code>) bằng dung dịch chuẩn <code>HCl 0.100 M</code> theo phương pháp 2 chỉ thị: giai đoạn 1 với <b>phenolphtalein</b> (tới <code>pH ≈ 8.3</code>) tiêu tốn <code>V₁ = 15.0 mL HCl</code>; giai đoạn 2 thêm tiếp <b>metyl da cam</b> rồi chuẩn độ tiếp tới <code>pH ≈ 3.8</code> phải nhỏ <b>thêm</b> <code>V₂ = 25.0 mL HCl</code> nữa. Số mol <code>NaHCO₃</code> có sẵn ban đầu trong <code>20.0 mL</code> mẫu là:`,
          options: [
            { key: "A", html: `<code>1.50 mmol</code>` },
            { key: "B", html: `<code>2.50 mmol</code>` },
            { key: "C", html: `<code>1.00 mmol</code>` },
            { key: "D", html: `<code>4.00 mmol</code>` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Gọi <code>x</code> và <code>y</code> (đơn vị <code>mmol</code>) lần lượt là số mol <code>Na₂CO₃</code> và số mol <code>NaHCO₃</code> có sẵn ban đầu trong <code>20.0 mL</code> mẫu dung dịch. Trong phép chuẩn độ hai chỉ thị <b>Warder</b> bằng <code>HCl 0.100 M</code>:</p><div class="math-block">• <b>Giai đoạn 1</b> (chỉ thị phenolphtalein mất màu hồng tại <code>pH ≈ 8.3</code>): Chỉ xảy ra nấc 1 chuyển toàn bộ <code>CO₃²⁻</code> thành <code>HCO₃⁻</code>:<br/><code>CO₃²⁻ + H⁺ ⟶ HCO₃⁻</code> &nbsp;⇒&nbsp; <code>x = n₁(HCl) = V₁ · C = 15.0 mL × 0.100 M = 1.50 mmol</code>.<br/>• <b>Giai đoạn 2</b> (thêm metyl da cam, chuẩn độ <b>tiếp</b> tới <code>pH ≈ 3.8</code> tốn <b>thêm</b> <code>V₂ = 25.0 mL</code>): Toàn bộ <code>HCO₃⁻</code> trong bình (gồm <code>x mmol</code> vừa sinh ra ở GĐ1 cộng với <code>y mmol</code> có sẵn từ đầu!) bị proton hóa thành <code>H₂CO₃ (CO₂ + H₂O)</code>:<br/><code>HCO₃⁻ + H⁺ ⟶ CO₂ + H₂O</code> &nbsp;⇒&nbsp; <code>x + y = n₂(HCl) = V₂ · C = 25.0 × 0.100 = 2.50 mmol ⇒ y = 2.50 − 1.50</code> = <b>1.00 mmol</b></div><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>1.50 mmol</code> (<code>= V₁ · C</code>) là số mol của muối cacbonat trung hòa <b><code>Na₂CO₃</code></b> ban đầu, không phải số mol <code>NaHCO₃</code>.</li><li><b>Phương án B (SAI):</b> Giá trị <code>2.50 mmol</code> (<code>= V₂ · C</code>) là <b>tổng</b> số mol <code>HCO₃⁻</code> có mặt ở thời điểm bắt đầu giai đoạn 2; học sinh chọn đáp án này là quên trừ đi <code>1.50 mmol HCO₃⁻</code> vừa mới được tạo ra từ <code>Na₂CO₃</code> ở giai đoạn 1!</li><li><b>Phương án C (ĐÚNG):</b> Tính đúng hiệu số <code>n(NaHCO₃ ban đầu) = (V₂ − V₁) · C = (25.0 − 15.0) × 0.100 = 1.00 mmol</code>.</li><li><b>Phương án D (SAI):</b> Giá trị <code>4.00 mmol</code> (<code>= (V₁ + V₂) · C = 2x + y</code>) là tổng số mol axit <code>HCl</code> tiêu tốn cho cả hai giai đoạn cộng lại.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "lab",
          topicId: 306,
          subExam: 3,
          sourceTag: "Kỹ Thuật Chuẩn Độ",
          promptHtml: `Trong thực hành phân tích chuẩn độ thể tích bằng dung dịch <code>KMnO₄</code> trong môi trường axit, kỹ thuật viên cần tuân thủ nghiêm ngặt các quy tắc phòng thí nghiệm. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Phải dùng axit <code>H₂SO₄</code> loãng để tạo môi trường axit, tuyệt đối không thay bằng axit <code>HCl</code> vì <code>MnO₄⁻</code> oxi hóa được <code>Cl⁻</code> thành khí <code>Cl₂</code> gây sai số dương.`, isTrue: true },
            { html: `Khi đọc thể tích dung dịch <code>KMnO₄</code> màu tím sẫm trên buret, do không nhìn thấy đáy mặt khum lõm nên quy ước đọc theo <b>mép trên</b> của vạch chất lỏng ngang tầm mắt.`, isTrue: true },
            { html: `Dung dịch <code>KMnO₄</code> là chất gốc chuẩn sơ cấp tuyệt đối bền ngoài ánh sáng nên chỉ cần cân rắn hòa tan vào bình định mức là dùng ngay không cần chuẩn hóa lại bằng <code>H₂C₂O₄</code>.`, isTrue: false },
            { html: `Khi chuẩn độ <code>H₂C₂O₄</code> bằng <code>KMnO₄</code>, vài giọt đầu mất màu chậm nhưng các giọt sau mất màu rất nhanh là nhờ ion <code>Mn²⁺</code> sinh ra đóng vai trò chất <b>tự xúc tác</b>.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Phép chuẩn độ pemanganat dựa trên thế khử chuẩn rất cao của cặp <code>E°(MnO₄⁻, 8H⁺ / Mn²⁺) = +1.51 V</code> trong môi trường axit mạnh. Để đạt độ chụm và độ đúng chuẩn phân tích định lượng (sai số dưới <code>0.2%</code>), kỹ thuật viên bắt buộc kiểm soát các phản ứng phụ oxi hóa môi trường (<code>E°(Cl₂ / 2Cl⁻) = +1.36 V &lt; +1.51 V</code>), sự tự phân hủy quang hóa của <code>KMnO₄</code>, quy tắc đọc buret chất lỏng sẫm màu và cơ chế động học tự xúc tác.</p><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Vì <code>E°(MnO₄⁻/Mn²⁺) = +1.51 V &gt; E°(Cl₂/2Cl⁻) = +1.36 V</code> (và tốc độ oxi hóa <code>Cl⁻</code> còn bị cảm ứng tăng nhanh khi có mặt <code>Fe²⁺</code>), nếu dùng <code>HCl</code> tạo môi trường axit thì một phần <code>KMnO₄</code> sẽ bị tiêu hao để oxi hóa <code>Cl⁻</code> thành khí <code>Cl₂↑</code> gây sai số dương nghiêm trọng; trong khi <code>H₂SO₄</code> loãng có lưu huỳnh ở mức <code>+6</code> cực bền không bị oxi hóa.</li><li><b>b) [ĐÚNG]:</b> Dung dịch <code>KMnO₄</code> có màu tím sẫm hấp thụ ánh sáng rất mạnh khiến mắt người không thể nhìn xuyên qua để xác định đáy mặt khum lõm như với dung dịch không màu; quy ước thực hành chuẩn quốc tế là đọc thống nhất theo <b>vạch mép trên</b> của mặt chất lỏng đặt ngang tầm mắt cho cả vạch đầu và vạch cuối.</li><li><b>c) [SAI]:</b> <code>KMnO₄</code> <b>tuyệt đối không phải là chất chuẩn gốc sơ cấp</b> (<i>primary standard</i>)! Tinh thể <code>KMnO₄</code> thương mại luôn lẫn vết <code>MnO₂</code>, và khi hòa tan vào nước cất nó tiếp tục oxi hóa các vết bụi/tạp hữu cơ cũng như tự phân hủy chậm dưới ánh sáng (<code>4MnO₄⁻ + 2H₂O ⟶ 4MnO₂↓ + 3O₂↑ + 4OH⁻</code>). Quy trình bắt buộc là pha dung dịch gần nồng độ mong muốn, đun nhẹ rồi để lắng, lọc bỏ vết <code>MnO₂</code> qua <b>phễu lọc xốp thủy tinh</b> (không lọc qua giấy lọc xenlulozơ!), bảo quản trong chai nâu tối màu và <b>chuẩn hóa lại nồng độ chính xác</b> bằng chất gốc sơ cấp <code>H₂C₂O₄·2H₂O</code> hoặc <code>Na₂C₂O₄</code>!</li><li><b>d) [ĐÚNG]:</b> Phản ứng <code>2MnO₄⁻ + 5H₂C₂O₄ + 6H⁺ ⟶ 2Mn²⁺ + 10CO₂↑ + 8H₂O</code> ban đầu có năng lượng hoạt hóa cao nên giọt đầu mất màu chậm dù đã đun nóng tới <code>60–70 °C</code>; khi những ion <code>Mn²⁺</code> đầu tiên sinh ra, chúng tạo trung gian phức <code>Mn(III)–oxalat</code> đóng vai trò <b>chất tự xúc tác</b> (<i>autocatalyst</i>) làm các giọt <code>KMnO₄</code> tiếp theo mất màu gần như tức thì.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "inorg",
          topicId: 302,
          subExam: 4,
          sourceTag: "Olympic 30/4 Vô Cơ",
          promptHtml: `Hòa tan hoàn toàn hỗn hợp gồm <code>0.10 mol Cu</code> và <code>0.10 mol Fe₃O₄</code> vào dung dịch chứa <code>0.90 mol HCl</code> loãng thu được dung dịch <code>X</code>. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Kim loại đồng <code>Cu</code> tan hết hoàn toàn và trong dung dịch <code>X</code> không còn ion <code>Fe³⁺</code>.`, isTrue: true },
            { html: `Dung dịch <code>X</code> còn dư đúng <code>0.10 mol HCl</code> chưa phản ứng.`, isTrue: true },
            { html: `Nếu sục khí <code>Cl₂</code> dư vào dung dịch <code>X</code> thì chỉ có ion <code>Cu²⁺</code> bị oxi hóa tiếp.`, isTrue: false },
            { html: `Khi nhỏ dung dịch <code>AgNO₃</code> dư vào dung dịch <code>X</code> (biết sản phẩm khử duy nhất của <code>NO₃⁻</code> là khí <code>NO</code>), số mol bạc kim loại <code>Ag</code> kết tủa thu được bằng <code>0.225 mol</code>.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Thiết lập sổ cái bảo toàn mol ion và electron khi hòa tan hỗn hợp <code>0.10 mol Cu</code> và <code>0.10 mol Fe₃O₄</code> vào <code>0.90 mol HCl</code> loãng:</p><div class="math-block"><code>(1) Fe₃O₄ + 8H⁺ ⟶ 2Fe³⁺ + Fe²⁺ + 4H₂O</code> &nbsp; (<code>0.10 mol Fe₃O₄</code> tiêu tốn <code>0.80 mol H⁺</code> ⇒ tạo <code>0.20 mol Fe³⁺ + 0.10 mol Fe²⁺</code>)<br/><code>(2) Cu + 2Fe³⁺ ⟶ Cu²⁺ + 2Fe²⁺</code> &nbsp; (<code>0.10 mol Cu</code> khử vừa khít hết <code>0.20 mol Fe³⁺</code> ⇒ tạo <code>0.10 mol Cu²⁺ + 0.20 mol Fe²⁺</code>)<br/>⇒ Thành phần chính xác của dung dịch <code>X</code>: <code>0.10 mol Cu²⁺</code> ; <code>0.30 mol Fe²⁺</code> ; <code>0.10 mol H⁺ dư</code> ; và <code>0.90 mol Cl⁻</code></div><p>(Kiểm tra bảo toàn điện tích trong <code>X</code>: <code>2 × 0.10 + 2 × 0.30 + 1 × 0.10 = 0.90 mol (+) = 0.90 mol Cl⁻</code>).</p><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Lượng <code>Fe³⁺</code> sinh ra từ <code>0.10 mol Fe₃O₄</code> là <code>0.20 mol</code>, phản ứng vừa đủ theo đúng tỉ lệ <code>2 : 1</code> với <code>0.10 mol Cu</code>, nên toàn bộ kim loại <code>Cu</code> tan hết và trong dung dịch <code>X</code> hoàn toàn không còn ion <code>Fe³⁺</code>.</li><li><b>b) [ĐÚNG]:</b> Phản ứng hòa tan oxit <code>(1)</code> chỉ dùng hết <code>8 × 0.10 = 0.80 mol HCl</code>, còn phản ứng <code>(2)</code> không tiêu tốn <code>H⁺</code>, nên dung dịch <code>X</code> còn dư đúng <code>0.90 − 0.80 = 0.10 mol HCl</code>.</li><li><b>c) [SAI]:</b> Trong dung dịch nước, cation <code>Cu²⁺</code> đã ở trạng thái số oxi hóa bền cao nhất của đồng nên không bị khí <code>Cl₂</code> oxi hóa; ion thực sự bị khí <code>Cl₂</code> oxi hóa trong dung dịch <code>X</code> là <b><code>0.30 mol Fe²⁺</code> bị oxi hóa lên <code>Fe³⁺</code></b> theo phương trình <code>2Fe²⁺ + Cl₂ ⟶ 2Fe³⁺ + 2Cl⁻</code>!</li><li><b>d) [ĐÚNG]:</b> Khi cho <code>AgNO₃</code> dư vào <code>X</code>, bên cạnh kết tủa muối <code>0.90 mol AgCl</code>, toàn bộ <code>0.30 mol Fe²⁺</code> bị oxi hóa hết lên <code>Fe³⁺</code> (nhường tổng <code>0.300 mol e</code>) cho hai quá trình nhận electron: trước hết <code>0.10 mol H⁺ dư</code> kết hợp với <code>NO₃⁻</code> dư tạo khí <code>NO</code> theo <code>4H⁺ + NO₃⁻ + 3e ⟶ NO↑ + 2H₂O</code> với <code>n(NO) = 0.10 ÷ 4 = 0.025 mol</code> (ăn mất <code>3 × 0.025 = 0.075 mol e</code>); phần electron còn lại mới khử <code>Ag⁺</code> thành kim loại bạc <code>Ag↓</code> (<code>Ag⁺ + 1e ⟶ Ag↓</code>) nên <code>n(Ag) = 0.300 − 0.075 = 0.225 mol</code>!</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "lab",
          topicId: 306,
          subExam: 2,
          sourceTag: "Duyên Hải Bắc Bộ",
          unit: "%",
          acceptedAnswers: ["90","90.0","90,0"],
          tolerance: {"value":90,"relTol":0.005,"absTol":0.2},
          placeholder: "Nhập % khối lượng FeSO₄...",
          promptHtml: `Hòa tan hoàn toàn <code>1.520 g</code> một mẫu muối <code>FeSO₄</code> kỹ thuật (<code>M = 152.0 g/mol</code>, chỉ lẫn tạp chất trơ) vào dung dịch <code>H₂SO₄</code> loãng dư, sau đó đem chuẩn độ trực tiếp toàn bộ dung dịch thu được bằng dung dịch chuẩn <code>KMnO₄ 0.0400 M</code> thì tiêu tốn vừa hết <code>45.00 mL</code>. Tính phần trăm khối lượng <code>FeSO₄</code> nguyên chất trong mẫu kỹ thuật trên (theo đơn vị <code>%</code>).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Khối lượng mẫu muối kỹ thuật là <code>m<sub>mẫu</sub> = 1.520 g</code> (gồm <code>FeSO₄</code> nguyên chất có <code>M(FeSO₄) = 56.0 + 32.0 + 4 × 16.0 = 152.0 g/mol</code> và tạp chất trơ không khử được <code>KMnO₄</code>). Đổi thể tích dung dịch chuẩn <code>KMnO₄</code> tiêu tốn tại điểm tương đương sang đơn vị <code>L</code>: <code>V(KMnO₄) = 45.00 mL = 0.04500 L</code> với nồng độ <code>C = 0.0400 M</code>, suy ra số mol chất oxi hóa: <code>n(KMnO₄) = 0.04500 × 0.0400 = 1.800 × 10<sup>−3</sup> mol</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Trong môi trường axit <code>H₂SO₄</code> loãng dư, ion <code>MnO₄⁻</code> (màu tím, <code>Mn<sup>+7</sup></code>) nhận <code>5</code> electron bị khử sâu về ion <code>Mn²⁺</code> hầu như không màu, đồng thời oxi hóa định lượng <code>Fe²⁺</code> lên <code>Fe³⁺</code> (nhường <code>1</code> electron):</p><div class="math-block"><code>10FeSO₄ + 2KMnO₄ + 8H₂SO₄ ⟶ 5Fe₂(SO₄)₃ + 2MnSO₄ + K₂SO₄ + 8H₂O</code> (thu gọn ion: <code>5Fe²⁺ + MnO₄⁻ + 8H⁺ ⟶ 5Fe³⁺ + Mn²⁺ + 4H₂O</code>) &nbsp;⇒&nbsp; <code>n(FeSO₄) = n(Fe²⁺) = 5 · n(KMnO₄)</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Tính số mol và khối lượng <code>FeSO₄</code> nguyên chất trong mẫu, từ đó suy ra phần trăm khối lượng độ tinh khiết:</p><div class="math-block"><code>n(FeSO₄) = 5 × (1.800 × 10<sup>−3</sup> mol) = 9.000 × 10<sup>−3</sup> mol</code><br/><code>m(FeSO₄) = 9.000 × 10<sup>−3</sup> × 152.0 = 1.368 g</code> &nbsp;⇒&nbsp; <code>%m(FeSO₄)</code> = ${frac("1.368 g", "1.520 g")} × 100% = <b>90.0%</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm chứng ngược theo số mol đương lượng electron: nếu mẫu tinh khiết <code>100%</code> (<code>1.520 ÷ 152.0 = 0.01000 mol FeSO₄</code>) thì phải tiêu tốn <code>0.01000 ÷ 5 = 2.000 × 10<sup>−3</sup> mol KMnO₄</code> ứng với <code>50.00 mL</code> dung dịch <code>0.0400 M</code>; thực tế tiêu tốn <code>45.00 mL</code> nên độ tinh khiết đúng bằng <code>(45.00 ÷ 50.00) × 100% = 90.0%</code> (khớp tuyệt đối!). <i>Bẫy thường gặp:</i> Chia 5 thay vì nhân 5 khi đổi từ <code>n(KMnO₄)</code> sang <code>n(Fe²⁺)</code>, hoặc nhớ nhầm <code>MnO₄⁻</code> nhận <code>3e</code> về <code>MnO₂</code> (chỉ xảy ra trong môi trường trung tính/kiềm yếu).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "phys",
          topicId: 304,
          subExam: 4,
          sourceTag: "Olympic 30/4",
          unit: "M",
          acceptedAnswers: ["0.8","0.80","0.800","0,8","0,80","0,800"],
          tolerance: {"value":0.8,"relTol":0.005,"absTol":0.005},
          placeholder: "Nhập nồng độ cân bằng [HI]...",
          promptHtml: `Ở <code>700 K</code>, cân bằng thuận nghịch pha khí <code>H₂(k) + I₂(k)</code> ${eqRxn("")} <code>2HI(k)</code> có hằng số cân bằng nồng độ <code>K<sub>c</sub> = 64.0</code>. Bơm <code>1.00 mol H₂</code> và <code>1.00 mol I₂</code> vào một bình thép kín dung tích không đổi <code>2.00 L</code> và giữ ở <code>700 K</code> cho đến khi hệ đạt trạng thái cân bằng. Tính nồng độ mol của <code>HI</code> tại trạng thái cân bằng (theo đơn vị <code>M</code>).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Bình phản ứng thể tích cứng không đổi <code>V = 2.00 L</code> ở <code>T = 700 K</code>. Quy đổi ngay số mol ban đầu của các khí nạp vào bình sang nồng độ mol/lít (<code>M</code>): <code>[H₂]₀ = 1.00 mol ÷ 2.00 L = 0.500 M</code>; <code>[I₂]₀ = 1.00 mol ÷ 2.00 L = 0.500 M</code>; và <code>[HI]₀ = 0 M</code>. Hằng số cân bằng nồng độ ở <code>700 K</code> là <code>K<sub>c</sub> = 64.0</code> (không thứ nguyên vì tổng hệ số khí hai vế bằng nhau <code>Δn = 2 − (1 + 1) = 0</code>).</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Lập bảng biến thiên nồng độ (ICE) với <code>x (M)</code> là nồng độ <code>H₂</code> đã phản ứng khi đạt cân bằng (điều kiện vật lí: <code>0 &lt; x &lt; 0.500 M</code>) và viết biểu thức định luật tác dụng khối lượng:</p><div class="math-block"><code>H₂(k) + I₂(k)</code> ${eqRxn("700 K")} <code>2HI(k)</code> &nbsp;⇒&nbsp; Cân bằng: <code>[H₂] = [I₂] = 0.500 − x</code> ; <code>[HI] = 2x</code><br/><code>K<sub>c</sub></code> = ${frac("[HI]²", "[H₂] · [I₂]")} = ${frac("(2x)²", "(0.500 − x)²")} = <code>64.0</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Do cả <code>2x &gt; 0</code> và <code>0.500 − x &gt; 0</code>, khai căn bậc hai dương hai vế để đưa về phương trình bậc nhất, giải tìm <code>x</code> rồi nhân đôi để ra <code>[HI]</code>:</p><div class="math-block">${frac("2x", "0.500 − x")} = <code>√64.0 = 8.0</code> &nbsp;⇔&nbsp; <code>2x = 4.00 − 8.0x</code> &nbsp;⇔&nbsp; <code>10.0x = 4.00</code> &nbsp;⇒&nbsp; <code>x = 0.400 M</code><br/>Nồng độ cân bằng của hiđro iotua: &nbsp; <code>[HI] = 2x = 2 × 0.400 M</code> = <b>0.800 M</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Thế ngược các nồng độ cân bằng (<code>[H₂] = [I₂] = 0.500 − 0.400 = 0.100 M</code> và <code>[HI] = 0.800 M</code>) vào thương số phản ứng: <code>Q<sub>c</sub> = (0.800)² ÷ (0.100 × 0.100) = 0.640 ÷ 0.0100 = 64.0 = K<sub>c</sub></code>, đồng thời bảo toàn nguyên tố hiđro <code>2[H₂] + [HI] = 0.200 + 0.800 = 1.000 M = 2[H₂]₀</code> (khớp 100%!). <i>Bẫy thường gặp:</i> (1) Quên chia số mol <code>1.00 mol</code> cho thể tích bình <code>2.00 L</code> (ra đáp số sai gấp đôi <code>1.60 M</code>); (2) Quên hệ số <code>2</code> của <code>2HI</code> nên điền nhầm giá trị <code>x = 0.400 M</code> làm đáp án cuối cùng.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "inorg",
          topicId: 302,
          subExam: 1,
          sourceTag: "Olympic 30/4",
          unit: "L",
          acceptedAnswers: ["2.479","2,479","2.48","2,48"],
          tolerance: {"value":2.479,"relTol":0.005,"absTol":0.015},
          placeholder: "Nhập thể tích khí NO đkc (VD: 2.479)...",
          promptHtml: `Đốt nóng <code>11.20 g</code> bột sắt (<code>Fe = 56.0</code>) trong oxy một thời gian thu được <code>13.60 g</code> hỗn hợp rắn <code>X</code> gồm <code>Fe</code> và các oxit sắt. Hòa tan hoàn toàn <code>X</code> trong dung dịch <code>HNO₃</code> loãng dư thu được dung dịch <code>Fe(NO₃)₃</code> và <code>V L</code> khí <code>NO</code> duy nhất (sản phẩm khử duy nhất ở đkc <code>25 °C, 1 bar</code>, <code>24.79 L/mol</code>). Cho <code>O = 16.0</code>. Tính giá trị của <code>V</code> (theo đơn vị <code>L</code>, lấy đến 3 chữ số thập phân).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Thực hiện phương pháp <b>quy đổi nguyên tử</b> hỗn hợp rắn <code>X</code> (gồm <code>Fe</code> dư và các oxit <code>FeO, Fe₃O₄, Fe₂O₃</code>) về hai nguyên tố thành phần ban đầu là <code>Fe</code> và <code>O</code>: số mol sắt là <code>n(Fe) = 11.20 ÷ 56.0 = 0.200 mol</code>; khối lượng oxy đã kết hợp vào sắt để tạo <code>13.60 g X</code> là <code>m(O) = 13.60 − 11.20 = 2.40 g ⇒ n(O) = 2.40 ÷ 16.0 = 0.150 mol</code>. Ở điều kiện chuẩn mới (<code>25 °C, 1 bar</code>), thể tích mol chất khí là <code>V<sub>m</sub> = 24.79 L/mol</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Xét toàn bộ quá trình từ trạng thái đơn chất ban đầu (<code>Fe<sup>0</sup></code> và <code>O<sup>0</sup></code>) đến trạng thái cuối cùng sau khi tan hết trong <code>HNO₃</code> loãng dư (toàn bộ sắt lên mức oxi hóa cao nhất <code>Fe<sup>+3</sup></code> trong <code>Fe(NO₃)₃</code>; oxy về <code>O<sup>−2</sup></code>; và <code>N<sup>+5</sup></code> nhận <code>3e</code> về sản phẩm khử duy nhất <code>N<sup>+2</sup>O</code>). Áp dụng Định luật Bảo toàn Electron toàn trình:</p><div class="math-block">Nhường e: <code>Fe<sup>0</sup> ⟶ Fe<sup>+3</sup> + 3e</code> &nbsp;;&nbsp; Nhận e: <code>O<sup>0</sup> + 2e ⟶ O<sup>−2</sup></code> &nbsp;và&nbsp; <code>N<sup>+5</sup> + 3e ⟶ N<sup>+2</sup>(NO)</code><br/>⇒&nbsp; Phương trình bảo toàn electron: &nbsp; <code>3 · n(Fe) = 2 · n(O) + 3 · n(NO)</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Thay <code>n(Fe) = 0.200 mol</code> và <code>n(O) = 0.150 mol</code> vào hệ thức bảo toàn electron để giải tìm <code>n(NO)</code> và thể tích khí <code>V</code> ở đkc:</p><div class="math-block"><code>3 × 0.200 = 2 × 0.150 + 3 · n(NO)</code> &nbsp;⇔&nbsp; <code>0.600 = 0.300 + 3 · n(NO)</code> &nbsp;⇒&nbsp; <code>n(NO)</code> = ${frac("0.300", "3")} = <code>0.100 mol</code><br/><code>V(NO) = 0.100 mol × 24.79 L/mol</code> = <b>2.479 L</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Thử lại bằng một tổ hợp cụ thể tương đương với <code>{0.200 mol Fe; 0.150 mol O}</code> là hỗn hợp gồm <code>0.050 mol Fe₂O₃</code> và <code>0.100 mol Fe</code> dư (kiểm tra khối lượng: với <code>M(Fe₂O₃) = 2 × 56.0 + 3 × 16.0 = 160.0 g/mol</code> nên <code>0.050 × 160.0 + 0.100 × 56.0 = 8.00 + 5.60 = 13.60 g</code> khớp!): khi gặp <code>HNO₃</code> dư, <code>Fe₂O₃</code> không sinh khí, chỉ có <code>0.100 mol Fe</code> tạo đúng <code>0.100 mol NO = 2.479 L</code>! <i>Bẫy thường gặp:</i> (1) Quên dùng hằng số đkc chuẩn GDPT 2018 <code>24.79 L/mol</code> mà nhân nhầm <code>22.4 L/mol</code> (ra <code>2.24 L</code>); (2) Nhân nhầm <code>4 · n(O)</code> do nhầm nguyên tử <code>O</code> (nhận <code>2e</code>) với phân tử <code>O₂</code> (nhận <code>4e</code>).</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 8 (CẤP 3 QUỐC TẾ — LỚP 10–11): USNCO MỸ & UKChO ANH QUỐC ROUND 1
       ---------------------------------------------------------------------- */
    {
      id: "chem_exam_08",
      level: 3,
      sourceBadge: "USNCO & UKChO",
      title: "Đề Thi Số 8 (Cấp 3 Quốc Tế): U.S. National Chemistry Olympiad (USNCO) & UKChO Round 1",
      subtitle: "Hình học phân tử VSEPR AX₄E₂, quy tắc lập thể CIP của L-cystein, sai số chuẩn độ oxy hòa tan Winkler, cơ chế SN1/SN2, đường cong chuẩn độ axit yếu, hệ đệm pH, nhiệt động Gibbs và nhiễu xạ tia X.",
      description: "Cấu trúc chuẩn quốc tế Anh – Mỹ cho học sinh Lớp 10–11 Chuyên: Tinh thể học tia X, hình học VSEPR, hệ đệm sinh hóa, nhiệt động học Gibbs, hóa lập thể R/S và chuẩn độ Winkler.",
      durationMinutes: 75,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "atom",
          topicId: 301,
          subExam: 2,
          sourceTag: "USNCO VSEPR",
          promptHtml: `Theo mô hình lực đẩy cặp electron vỏ hóa trị <b>VSEPR</b>, cặp phân tử / ion nào dưới đây có <b>cùng dạng hình học phân tử</b> là hình <b>vuông phẳng</b> (<i>square planar</i>, công thức <code>AX₄E₂</code>)?`,
          options: [
            { key: "A", html: `<code>CH₄</code> và <code>NH₄⁺</code>` },
            { key: "B", html: `<code>SF₄</code> và <code>XeF₄</code>` },
            { key: "C", html: `<code>XeF₄</code> và <code>ICl₄⁻</code>` },
            { key: "D", html: `<code>BF₃</code> và <code>ClF₃</code>` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Theo thuyết lực đẩy cặp electron vỏ hóa trị <b>VSEPR</b>, một phân tử hoặc ion có dạng hình học phân tử <b>vuông phẳng</b> (<i>square planar</i>) khi và chỉ khi nó thuộc kiểu <b><code>AX₄E₂</code></b>: nguyên tử trung tâm có tổng số cặp electron hướng không gian (<i>steric number</i>) bằng <code>4 + 2 = 6</code> (hình học các cặp electron là bát diện), trong đó <code>2</code> cặp electron không liên kết <code>E</code> chiếm hai đỉnh trục đối diện nhau góc <code>180°</code> để triệt tiêu lực đẩy lớn nhất <code>E–E</code>, ép <code>4</code> liên kết đơn <code>A–X</code> nằm đồng phẳng tại 4 đỉnh hình vuông góc <code>90°</code>:</p><div class="math-block"><code>XeF₄</code>: <code>E</code> = ${frac("8 − 4 × 1", "2")} = <code>2</code> ⇒ <code>AX₄E₂</code> (vuông phẳng) &nbsp;;&nbsp; <code>ICl₄⁻</code>: <code>E</code> = ${frac("7 + 1(−) − 4 × 1", "2")} = <code>2</code> ⇒ <code>AX₄E₂</code> (vuông phẳng)</div><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Cả <code>CH₄</code> (<code>C</code> có 4e hóa trị) và <code>NH₄⁺</code> (<code>N⁺</code> có <code>5 − 1 = 4e</code> hóa trị) đều có công thức <code>AX₄E₀</code> (lai hóa <code>sp³</code>, không có cặp electron tự do) nên có dạng hình học là <b>tứ diện đều</b> (góc liên kết <code>109.5°</code>), không phải vuông phẳng.</li><li><b>Phương án B (SAI):</b> Tuy <code>XeF₄</code> là vuông phẳng (<code>AX₄E₂</code>), nhưng trong <code>SF₄</code> nguyên tử lưu huỳnh chỉ có <code>6</code> electron hóa trị, dùng <code>4e</code> tạo 4 liên kết đơn còn <code>2e = 1</code> cặp tự do ⇒ <code>AX₄E₁</code> (cặp tự do chiếm vị trí xích đạo của lưỡng tháp tam giác) nên <code>SF₄</code> có dạng <b>cái bập bênh</b> (<i>see-saw</i>)!</li><li><b>Phương án C (ĐÚNG):</b> Cả <code>Xe</code> trong <code>XeF₄</code> và <code>I⁻</code> trung tâm trong <code>ICl₄⁻</code> đều có <code>8</code> electron hóa trị, tạo <code>4</code> liên kết đơn và còn <code>2</code> cặp electron không liên kết đối xứng dọc trục (<code>AX₄E₂</code>), nên cả hai đều có hình <b>vuông phẳng</b>.</li><li><b>Phương án D (SAI):</b> <code>BF₃</code> thuộc kiểu <code>AX₃E₀</code> có hình <b>tam giác phẳng</b> (góc <code>120°</code>), trong khi <code>ClF₃</code> có <code>E = (7 − 3) ÷ 2 = 2</code> thuộc kiểu <code>AX₃E₂</code> nên có hình <b>chữ T</b> (<i>T-shaped</i>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "org",
          topicId: 305,
          subExam: 2,
          sourceTag: "UKChO Stereochemistry",
          promptHtml: `Xét amino axit tự nhiên L-cystein có công thức <code>HS–CH₂–C*H(NH₂)–COOH</code> (khác với hầu hết các L-amino axit khác vốn có cấu hình <code>S</code>!). Khi xếp hạng ưu tiên 4 nhóm thế gắn vào cacbon bất đối <code>C*</code> theo quy tắc <b>Cahn–Ingold–Prelog (CIP)</b> từ cao nhất (#1) đến thấp nhất (#4), thứ tự đúng là:`,
          options: [
            { key: "A", html: `<code>–NH₂ (1) &gt; –COOH (2) &gt; –CH₂SH (3) &gt; –H (4)</code>` },
            { key: "B", html: `<code>–NH₂ (1) &gt; –CH₂SH (2) &gt; –COOH (3) &gt; –H (4)</code>` },
            { key: "C", html: `<code>–COOH (1) &gt; –NH₂ (2) &gt; –CH₂SH (3) &gt; –H (4)</code>` },
            { key: "D", html: `<code>–CH₂SH (1) &gt; –NH₂ (2) &gt; –COOH (3) &gt; –H (4)</code>` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Áp dụng chặt chẽ quy tắc <b>Cahn–Ingold–Prelog (CIP)</b> từng lớp cầu nguyên tử tính từ cacbon bất đối <code>C*</code> của phân tử L-cystein <code>HS–CH₂–C*H(NH₂)–COOH</code>:</p><div class="math-block">• <b>Lớp 1</b> (nguyên tử gắn trực tiếp vào <code>C*</code>): <code>N (Z = 7)</code> &gt; <code>C (Z = 6)</code> = <code>C (Z = 6)</code> &gt; <code>H (Z = 1)</code> ⇒ <code>–NH₂</code> đứng <b>#1</b>, <code>–H</code> đứng <b>#4</b>.<br/>• <b>Lớp 2</b> (phân định hai nguyên tử <code>C</code> đồng hạng): <code>C</code> của <code>–CH₂SH</code> nối với bộ <code>(S, H, H) = (16, 1, 1)</code>; còn <code>C</code> của <code>–COOH</code> nối với bộ <code>(O, O, O) = (8, 8, 8)</code> (liên kết đôi <code>C=O</code> tính thành hai nguyên tử <code>O</code>).</div><p>Quy tắc vàng của CIP khi so hai bộ ba nguyên tử đã xếp giảm dần theo <code>Z</code> là <b>so sánh ngay tại điểm khác biệt đầu tiên có <code>Z</code> lớn nhất</b> (tuyệt đối không cộng tổng <code>Z</code>!): vì <code>S (Z = 16) &gt; O (Z = 8)</code> nên nhánh <code>–CH₂SH</code> thắng ngay từ nguyên tử đầu tiên, chiếm vị trí <b>#2</b>, đẩy <code>–COOH</code> xuống vị trí <b>#3</b>! Chính sự đảo thứ tự #2 và #3 này khiến L-cystein có cấu hình tuyệt đối <b><code>(2R)</code></b> thay vì <code>(2S)</code> như các L-amino axit thông thường khác.</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Xếp <code>–COOH (#2) &gt; –CH₂SH (#3)</code> là lỗi kinh điển nhất khi học hóa lập thể: học sinh cộng nhầm tổng số hiệu nguyên tử của ba nguyên tử ở lớp 2 (<code>8 + 8 + 8 = 24 &gt; 16 + 1 + 1 = 18</code>) thay vì so sánh từng vị trí cao nhất <code>16 &gt; 8</code> theo quy tắc CIP.</li><li><b>Phương án B (ĐÚNG):</b> Xếp chuẩn xác <code>–NH₂ (1) &gt; –CH₂SH (2) &gt; –COOH (3) &gt; –H (4)</code> theo đúng nguyên tắc từng lớp và điểm khác biệt đầu tiên của CIP.</li><li><b>Phương án C (SAI):</b> Xếp <code>–COOH</code> lên vị trí số 1 cao hơn <code>–NH₂</code> do ngộ nhận quy tắc CIP xếp theo tổng khối lượng mol của cả nhóm thế (<code>45 &gt; 16</code>), trong khi CIP chỉ xét số hiệu nguyên tử <code>Z</code> ở lớp 1 (<code>N = 7 &gt; C = 6</code>).</li><li><b>Phương án D (SAI):</b> Xếp <code>–CH₂SH</code> lên vị trí số 1 do nhìn thấy nguyên tử lưu huỳnh nặng <code>Z = 16</code> ở lớp thứ 2 mà vi phạm quy tắc tiên quyết là chỉ xét lớp 2 khi lớp 1 hòa nhau (ở lớp 1, <code>C = 6</code> đã thua <code>N = 7</code> của <code>–NH₂</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "lab",
          topicId: 306,
          subExam: 1,
          sourceTag: "USNCO Lab Part III",
          promptHtml: `Trong phép chuẩn độ Winkler xác định oxy hòa tan (<code>DO</code>) của mẫu nước sông, nếu kỹ thuật viên sơ ý để lọt một <b>bọt khí không khí</b> vào trong cổ bình mẫu <code>100 mL</code> lúc vừa thêm thuốc thử kiềm <code>MnSO₄ + NaOH/KI</code> và lắc mạnh thì kết quả hàm lượng <code>DO</code> tính được sẽ bị ảnh hưởng như thế nào?`,
          options: [
            { key: "A", html: `Cao hơn giá trị thực (sai số dương) vì oxy từ bọt khí tiếp tục oxi hóa thêm <code>Mn(OH)₂</code> dư.` },
            { key: "B", html: `Thấp hơn giá trị thực (sai số âm) vì khí nitơ trong bọt khí khử mất kết tủa <code>MnO(OH)₂</code>.` },
            { key: "C", html: `Không ảnh hưởng gì vì <code>MnSO₄</code> chỉ phản ứng với oxy đã hòa tan sẵn từ trước.` },
            { key: "D", html: `Làm dung dịch không thể đổi màu khi nhỏ hồ tinh bột.` }
          ],
          correctOption: "A",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Phương pháp chuẩn độ iốt Winkler xác định oxy hòa tan (<code>DO</code>) dựa trên chuỗi 3 phản ứng định lượng nối tiếp chuyển toàn bộ <code>O₂</code> trong nước thành lượng tương đương <code>I₂</code> rồi chuẩn độ bằng <code>Na₂S₂O₃</code>:</p><div class="math-block"><code>(1) 2Mn²⁺ + O₂ + 4OH⁻ ⟶ 2MnO(OH)₂↓</code> (cố định oxy trong kiềm)<br/><code>(2) MnO(OH)₂ + 2I⁻ + 4H⁺ ⟶ Mn²⁺ + I₂ + 3H₂O</code> &nbsp;;&nbsp; <code>(3) I₂ + 2S₂O₃²⁻ ⟶ 2I⁻ + S₄O₆²⁻</code></div><p>Ở giai đoạn <code>(1)</code>, các thuốc thử <code>MnSO₄</code> và kiềm <code>NaOH/KI</code> luôn được thêm <b>dư nhiều lần</b> so với lượng <code>O₂</code> hòa tan trong nước sông (vốn chỉ khoảng <code>7–9 mg/L</code>) để bắt kiệt <code>100%</code> oxy. Trong khi đó, không khí chứa tới <code>21%</code> thể tích <code>O₂</code> (~<code>280 mg O₂/L</code> không khí, đậm đặc gấp hơn 30 lần trong nước!). Do đó khi bình còn lọt bọt không khí lúc đậy nút và lắc mạnh trong môi trường kiềm, <code>O₂</code> từ bọt khí liên tục hòa tan vào dung dịch và oxi hóa thêm lượng <code>Mn(OH)₂</code> trắng đang dư thành kết tủa nâu <code>MnO(OH)₂↓</code>, kéo theo lượng <code>I₂</code> sinh ra ở bước <code>(2)</code> và thể tích <code>Na₂S₂O₃</code> tiêu tốn ở bước <code>(3)</code> cao hơn thực tế!</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Oxy từ bọt không khí lọt vào tiếp tục phản ứng với <code>Mn(OH)₂</code> dư tạo thêm <code>MnO(OH)₂↓</code>, dẫn tới giải phóng thừa <code>I₂</code> và gây <b>sai số hệ thống dương</b> (kết quả <code>DO</code> đo được cao giả tạo).</li><li><b>Phương án B (SAI):</b> Khí nitơ <code>N₂</code> trong không khí có liên kết ba <code>N≡N</code> cực bền (<code>945 kJ/mol</code>), hoàn toàn trơ về mặt hóa học trong dung dịch nước ở nhiệt độ phòng nên không thể khử <code>MnO(OH)₂</code>.</li><li><b>Phương án C (SAI):</b> Kết tủa <code>Mn(OH)₂</code> phản ứng tức thời với bất kỳ phân tử <code>O₂</code> nào khuếch tán từ bọt khí sang pha nước khi lắc, không hề phân biệt oxy sẵn có từ sông hay oxy mới xâm nhập.</li><li><b>Phương án D (SAI):</b> Sự có mặt thêm <code>I₂</code> không hề cản trở phản ứng tạo hợp chất hấp phụ màu xanh tím giữa <code>I₃⁻</code> và amilozơ trong hồ tinh bột.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "org",
          topicId: 305,
          subExam: 2,
          sourceTag: "UKChO Reaction Mechanisms",
          promptHtml: `So sánh hai cơ chế thế nucleophin đơn phân tử (<b>S<sub>N</sub>1</b>) và lưỡng phân tử (<b>S<sub>N</sub>2</b>) của dẫn xuất halogen ankyl <code>R–Br</code>. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Phản ứng <b>S<sub>N</sub>2</b> là quá trình đồng thời một bước (<i>concerted</i>) có phương trình tốc độ bậc hai <code>v = k[R–Br][Nu⁻]</code> và gây nghịch đảo hoàn toàn cấu hình Walden tại cacbon trung tâm.`, isTrue: true },
            { html: `Dẫn xuất bậc ba <code>(CH₃)₃C–Br</code> phản ứng theo cơ chế <b>S<sub>N</sub>2</b> nhanh hơn nhiều so với <code>CH₃–Br</code> nhờ hiệu ứng đẩy electron của ba nhóm metyl.`, isTrue: false },
            { html: `Dung môi phân cực không cho proton (<i>polar aprotic</i> như <code>DMSO</code>, axeton, <code>DMF</code>) làm tăng mạnh tốc độ phản ứng <b>S<sub>N</sub>2</b> của anion <code>CN⁻, I⁻, N₃⁻</code> vì không tạo vỏ liên kết hiđro bọc kín anion nucleophin.`, isTrue: true },
            { html: `Phản ứng <b>S<sub>N</sub>1</b> đi qua trung gian carbocation phẳng lai hóa <code>sp²</code> nên khi xuất phát từ một đối quang tinh khiết thường dẫn tới sự racemic hóa.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Đối chiếu bản chất lập thể – động học giữa hai cơ chế thế nucleophin giới hạn của ankyl bromua <code>R–Br</code>:</p><div class="math-block">• <b>S<sub>N</sub>2 (lưỡng phân tử, 1 bước đồng thời):</b> <code>Nu⁻ + R–Br ⟶ [Nu···R···Br]<sup>‡</sup> ⟶ Nu–R + Br⁻</code> &nbsp; (<code>v = k[R–Br][Nu⁻]</code>, tấn công từ phía sau vào <code>σ*<sub>C–Br</sub></code> ⇒ tốc độ giảm theo cản trở không gian: <code>CH₃Br &gt; bậc 1 &gt; bậc 2 ≫ bậc 3 ≈ 0</code>).<br/>• <b>S<sub>N</sub>1 (đơn phân tử, 2 bước qua carbocation):</b> <code>R–Br</code> ${rxn("chậm")} <code>R⁺(sp² phẳng) + Br⁻</code> ${rxn("+ Nu⁻, nhanh")} <code>R–Nu</code> &nbsp; (<code>v = k[R–Br]</code>, tốc độ tăng theo độ bền carbocation: <code>bậc 3 &gt; bậc 2 ≫ bậc 1</code>).</div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Trong cơ chế <b>S<sub>N</sub>2</b>, sự hình thành liên kết mới <code>Nu–C</code> ở mặt đối diện (<i>backside attack</i> góc <code>180°</code>) và sự đứt liên kết cũ <code>C–Br</code> xảy ra đồng thời trong một bước duy nhất (bậc động học tổng bằng 2), làm ba nhóm thế còn lại bật ngược như chiếc ô gặp gió gây <b>nghịch đảo hoàn toàn cấu hình Walden</b>.</li><li><b>b) [SAI]:</b> Trong dẫn xuất bậc ba <i>tert</i>-butyl bromua <code>(CH₃)₃C–Br</code>, ba nhóm metyl <code>–CH₃</code> cồng kềnh che chắn kín hoàn toàn mặt sau của nguyên tử cacbon trung tâm (<b>hiệu ứng cản trở không gian cực đại</b>), ngăn không cho tác nhân <code>Nu⁻</code> tiếp cận obitan phản liên kết <code>σ*<sub>C–Br</sub></code>. Do đó <code>(CH₃)₃C–Br</code> <b>hầu như không thể phản ứng theo cơ chế S<sub>N</sub>2</b> (chậm hơn <code>CH₃–Br</code> hàng triệu lần) mà chỉ phản ứng theo cơ chế <b>S<sub>N</sub>1</b> (hoặc tách <code>E1/E2</code>)!</li><li><b>c) [ĐÚNG]:</b> Các dung môi phân cực không cho proton (<i>polar aprotic</i> như <code>DMSO</code>, <code>DMF</code>, axeton) dùng đầu âm lưỡng cực solvát hóa mạnh cation kim loại <code>Na⁺, K⁺</code> nhưng không có nguyên tử <code>H</code> linh động để tạo lớp vỏ liên kết hiđro kìm hãm anion, giải phóng các anion <code>CN⁻, I⁻, N₃⁻</code> ở trạng thái "trần" có năng lượng tự do cao làm tăng tốc độ <b>S<sub>N</sub>2</b> lên hàng nghìn lần so với trong nước/ancol.</li><li><b>d) [ĐÚNG]:</b> Bước quyết định tốc độ của <b>S<sub>N</sub>1</b> tạo ra trung gian carbocation có cacbon trung tâm lai hóa <code>sp²</code> cấu trúc tam giác phẳng với obitan <code>p</code> trống đối xứng hai thùy; tác nhân nucleophin tấn công được từ cả hai phía mặt phẳng với xác suất xấp xỉ nhau tạo hỗn hợp hai đối quang <code>(R) + (S)</code> (sự racemic hóa).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "analyt",
          topicId: 303,
          subExam: 2,
          sourceTag: "USNCO Titration Analysis",
          promptHtml: `Tiến hành chuẩn độ <code>25.0 mL</code> dung dịch axit yếu <code>CH₃COOH 0.100 M</code> (<code>pKₐ = 4.76</code>) bằng dung dịch chuẩn <code>NaOH 0.100 M</code> ở <code>25 °C</code>. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Khi nhỏ được đúng <code>12.5 mL</code> dung dịch <code>NaOH</code> (điểm nửa tương đương), giá trị <code>pH</code> của dung dịch trong bình đúng bằng <code>4.76</code> và hệ đạt đệm năng cực đại.`, isTrue: true },
            { html: `Tại điểm tương đương (<code>V<sub>NaOH</sub> = 25.0 mL</code>), dung dịch thu được trung tính tuyệt đối có <code>pH = 7.00</code>.`, isTrue: false },
            { html: `Chất chỉ thị thích hợp để xác định chính xác điểm tương đương của phép chuẩn độ này là <b>phenolphtalein</b> (vùng đổi màu <code>pH 8.0–9.8</code>) chứ không phải metyl da cam (<code>pH 3.1–4.4</code>).`, isTrue: true },
            { html: `Nếu pha loãng mẫu ban đầu bằng cách thêm <code>25.0 mL</code> nước cất vào bình nón trước khi chuẩn độ thì thể tích <code>NaOH 0.100 M</code> cần dùng để đạt điểm tương đương sẽ tăng gấp đôi lên <code>50.0 mL</code>.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Chuẩn độ <code>V₀ = 25.0 mL</code> axit yếu <code>CH₃COOH</code> nồng độ <code>C₀ = 0.100 M</code> (số mol axit ban đầu <code>n₀ = 25.0 × 0.100 = 2.50 mmol</code>, <code>pKₐ = 4.76</code>) bằng bazơ mạnh <code>NaOH 0.100 M</code> ở <code>25 °C</code> đi qua hai cột mốc đặc trưng trên đường cong chuẩn độ:</p><div class="math-block">• <b>Điểm nửa tương đương</b> (<code>V<sub>NaOH</sub> = 12.5 mL</code>): <code>n(CH₃COO⁻) = n(CH₃COOH) = 1.25 mmol ⇒ pH = pKₐ = 4.76</code>.<br/>• <b>Điểm tương đương</b> (<code>V<sub>NaOH</sub> = 25.0 mL</code>, <code>V<sub>tổng</sub> = 50.0 mL</code>): Dung dịch muối <code>CH₃COONa 0.0500 M</code> thủy phân kiềm:<br/><code>CH₃COO⁻ + H₂O</code> ${eqRxn("")} <code>CH₃COOH + OH⁻</code> &nbsp; (<code>K<sub>b</sub> = 10<sup>−14</sup> ÷ 10<sup>−4.76</sup> = 10<sup>−9.24</sup></code>) &nbsp;⇒&nbsp; <code>[OH⁻] = √(0.0500 × 10<sup>−9.24</sup>) = 5.36 × 10<sup>−6</sup> M ⇒ pH<sub>tđ</sub> ≈ 8.73</code></div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Khi thêm <code>12.5 mL NaOH 0.100 M</code> (<code>1.25 mmol OH⁻</code>), đúng một nửa lượng <code>CH₃COOH</code> chuyển thành <code>CH₃COO⁻</code>. Theo phương trình Henderson–Hasselbalch: <code>pH = 4.76 + log₁₀(1.25 ÷ 1.25) = 4.76</code>, đồng thời tại tỉ lệ <code>1 : 1</code> này đệm năng <code>β</code> của dung dịch đạt cực đại.</li><li><b>b) [SAI]:</b> Tại điểm tương đương (<code>V<sub>NaOH</sub> = 25.0 mL</code>), toàn bộ axit yếu đã chuyển thành muối <code>CH₃COONa</code> (<code>0.0500 M</code>); bazơ liên hợp <code>CH₃COO⁻</code> nhận proton của nước làm dư ion <code>OH⁻</code> nên dung dịch có <b>môi trường kiềm yếu với <code>pH ≈ 8.73 &gt; 7.00</code></b> (chỉ chuẩn độ axit mạnh bằng bazơ mạnh mới có <code>pH<sub>tđ</sub> = 7.00</code>!).</li><li><b>c) [ĐÚNG]:</b> Bước nhảy pH quanh điểm tương đương (<code>±0.1%</code>) của phép chuẩn độ này nằm ở vùng kiềm <code>pH ≈ 7.73 – 9.73</code>, bao trùm hoàn toàn khoảng chuyển màu từ không màu sang hồng của <b>phenolphtalein</b> (<code>8.0–9.8</code>). Nếu dùng nhầm metyl da cam (<code>3.1–4.4</code>), chỉ thị sẽ đổi màu sớm ngay từ vùng đệm trước điểm nửa tương đương gây sai số âm cực lớn!</li><li><b>d) [SAI]:</b> Thể tích <code>NaOH</code> tại điểm tương đương được quyết định duy nhất bởi điều kiện hợp thức <b>số mol</b> <code>n(NaOH) = n₀(CH₃COOH) = 2.50 mmol</code>. Việc pha thêm <code>25.0 mL</code> nước cất tinh khiết không hề làm thay đổi tổng số mol <code>CH₃COOH</code> trong bình nón, nên thể tích <code>NaOH 0.100 M</code> cần dùng để đạt điểm tương đương <b>vẫn giữ nguyên đúng bằng <code>25.0 mL</code></b> (không phải <code>50.0 mL</code>!).</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "analyt",
          topicId: 303,
          subExam: 1,
          sourceTag: "USNCO Local",
          unit: "",
          acceptedAnswers: ["9.43","9,43"],
          tolerance: {"value":9.43,"relTol":0.004,"absTol":0.02},
          placeholder: "Nhập pH của hệ đệm amoni (VD: 9.43)...",
          promptHtml: `Một dung dịch đệm amoni ở <code>25 °C</code> thể tích <code>1.00 L</code> chứa đồng thời <code>0.150 mol</code> bazơ yếu <code>NH₃</code> và <code>0.100 mol</code> muối amoni clorua <code>NH₄Cl</code>. Biết axit liên hợp <code>NH₄⁺</code> có <code>pKₐ = 9.25</code> ở <code>25 °C</code>. Tính giá trị <code>pH</code> của dung dịch đệm này (làm tròn đến 2 chữ số thập phân).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Trong bình dung dịch đệm thể tích <code>V = 1.00 L</code> ở <code>25 °C</code>, nồng độ mol ban đầu của bazơ yếu amoniac là <code>C<sub>b</sub> = [NH₃]₀ = 0.150 ÷ 1.00 = 0.150 M</code>; muối <code>NH₄Cl</code> điện li hoàn toàn cung cấp axit liên hợp với nồng độ <code>C<sub>a</sub> = [NH₄⁺]₀ = 0.100 ÷ 1.00 = 0.100 M</code>. Đề cho hằng số axit của <code>NH₄⁺</code> là <code>pKₐ = 9.25</code> (tức <code>Kₐ = 10<sup>−9.25</sup> = 5.62 × 10<sup>−10</sup></code>).</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Xét cân bằng phân li axit Brønsted của cặp liên hợp <code>NH₄⁺ / NH₃</code> và lấy logarit thập phân hai vế để thiết lập phương trình <b>Henderson–Hasselbalch</b> (áp dụng chính xác tuyệt đối vì cả <code>C<sub>a</sub>, C<sub>b</sub> ≥ 0.10 M ≫ [H⁺], [OH⁻]</code>):</p><div class="math-block"><code>NH₄⁺(aq)</code> ${eqRxn("")} <code>NH₃(aq) + H⁺(aq)</code> &nbsp;⇒&nbsp; <code>pH = pKₐ + log₁₀</code>${frac("[NH₃]", "[NH₄⁺]")}</div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Thay nồng độ dạng bazơ liên hợp <code>[NH₃] = 0.150 M</code> lên tử số và nồng độ dạng axit liên hợp <code>[NH₄⁺] = 0.100 M</code> xuống mẫu số:</p><div class="math-block"><code>pH = 9.25 + log₁₀</code>${frac("0.150", "0.100")} = <code>9.25 + log₁₀(1.50) = 9.25 + 0.1761 = 9.4261</code> ≈ <b>9.43</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm chứng độc lập theo cân bằng bazơ với <code>pK<sub>b</sub>(NH₃) = 14.00 − 9.25 = 4.75</code>: ta có <code>pOH = pK<sub>b</sub> + log₁₀([NH₄⁺] ÷ [NH₃]) = 4.75 + log₁₀(0.100 ÷ 0.150) = 4.75 − 0.1761 = 4.5739 ⇒ pH = 14.00 − 4.5739 = 9.426 ≈ 9.43</code>; đồng thời vì <code>[NH₃] &gt; [NH₄⁺]</code> nên <code>pH &gt; pKₐ = 9.25</code> là hoàn toàn hợp lí. <i>Bẫy thường gặp:</i> (1) Đảo ngược phân số thành <code>log₁₀([NH₄⁺] ÷ [NH₃])</code> ra kết quả sai <code>9.07</code>; (2) Nhìn thấy <code>NH₃</code> liền lấy <code>9.25</code> làm <code>pK<sub>b</sub></code> rồi trừ khỏi <code>14</code> một lần nữa (ra <code>pH = 4.93</code> vô lí cho dung dịch kiềm!).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "phys",
          topicId: 304,
          subExam: 1,
          sourceTag: "UKChO Round 1",
          unit: "kJ/mol",
          acceptedAnswers: ["-24.7","-24,7"],
          tolerance: {"value":-24.7,"relTol":0.006,"absTol":0.15},
          placeholder: "Nhập ΔG°₂₉₈ kèm dấu âm (VD: -24.7)...",
          promptHtml: `Xét phản ứng tổng hợp nhiên liệu xanh metanol ở pha khí: <code>CO(k) + 2H₂(k)</code> ${eqRxn("")} <code>CH₃OH(k)</code>. Tại <code>T = 298 K</code> và áp suất chuẩn <code>1 bar</code>, phản ứng có biến thiên enthalpy chuẩn <code>ΔH° = −90.7 kJ/mol</code> và biến thiên entropy chuẩn <code>ΔS° = −221.5 J/(mol·K)</code>. Tính biến thiên năng lượng tự do Gibbs chuẩn <code>ΔG°₂₉₈</code> của phản ứng ở <code>298 K</code> (theo đơn vị <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Phản ứng pha khí ở nhiệt độ chuẩn <code>T = 298 K</code> và áp suất chuẩn <code>P° = 1 bar</code> có biến thiên enthalpy chuẩn <code>ΔH° = −90.7 kJ/mol</code>. Để đồng nhất đơn vị năng lượng sang <code>kJ</code> trước khi cộng đại số, bắt buộc quy đổi biến thiên entropy chuẩn từ <code>J/(mol·K)</code> sang <code>kJ/(mol·K)</code>: <code>ΔS° = −221.5 J/(mol·K) = −221.5 × 10<sup>−3</sup> kJ/(mol·K) = −0.2215 kJ/(mol·K)</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Thiết lập phương trình đẳng nhiệt nhiệt động học <b>Gibbs–Helmholtz</b> ở trạng thái chuẩn (chú ý dấu âm vật lí của <code>ΔS° &lt; 0</code> là hoàn toàn tự nhiên vì <code>3 mol</code> chất khí kết hợp tạo <code>1 mol</code> khí metanol làm giảm số mol khí <code>Δn = 1 − 3 = −2 &lt; 0</code>):</p><div class="math-block"><code>CO(k) + 2H₂(k)</code> ${eqRxn("")} <code>CH₃OH(k)</code> &nbsp;⇒&nbsp; <code>ΔG°<sub>298</sub> = ΔH° − T · ΔS°</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Thay các đại lượng đã đồng nhất đơn vị <code>kJ/mol</code> vào biểu thức, chú ý cẩn thận quy tắc nhân hai dấu âm <code>−T · ΔS° &gt; 0</code>:</p><div class="math-block"><code>−T · ΔS° = −298 K × [−0.2215 kJ/(mol·K)] = +66.007 kJ/mol</code><br/><code>ΔG°<sub>298</sub> = −90.7 + 66.007 = −24.693 kJ/mol</code> ≈ <b>−24.7 kJ/mol</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Phân tích giới hạn nhiệt động: tại <code>298 K</code>, số hạng tỏa nhiệt <code>|ΔH°| = 90.7 kJ/mol</code> thắng số hạng bất lợi entropy <code>|T·ΔS°| = 66.0 kJ/mol</code> nên <code>ΔG°<sub>298</sub> &lt; 0</code> (phản ứng tự diễn biến về chiều thuận ở <code>298 K</code> với <code>K<sub>p</sub> = e<sup>−ΔG°/(RT)</sup> ≈ 2.1 × 10⁴</code>). Khi vượt qua nhiệt độ đảo chiều <code>T<sub>inv</sub> = ΔH° ÷ ΔS° ≈ 410 K</code> thì <code>ΔG° &gt; 0</code>, giải thích vì sao tổng hợp metanol công nghiệp ở <code>520–570 K</code> bắt buộc phải nén áp suất cao <code>50–100 bar</code>! <i>Bẫy thường gặp:</i> Quên đổi <code>ΔS°</code> từ <code>J</code> sang <code>kJ</code> (tính ra <code>+65916</code> sai gấp ngàn lần) hoặc bỏ sót dấu âm của <code>−24.7</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "atom",
          topicId: 301,
          subExam: 1,
          sourceTag: "USNCO National",
          unit: "g/cm³",
          acceptedAnswers: ["10.51","10,51","10.5","10,5"],
          tolerance: {"value":10.51,"relTol":0.008,"absTol":0.04},
          placeholder: "Nhập khối lượng riêng của Bạc (VD: 10.51)...",
          promptHtml: `Bạc kim loại (<code>Ag</code>, khối lượng mol nguyên tử <code>M = 107.9 g/mol</code>) kết tinh theo mạng <b>lập phương tâm diện (FCC)</b> với hằng số mạng đo bằng nhiễu xạ tia X là <code>a = 408.6 pm</code> (<code>1 pm = 10⁻¹⁰ cm</code>). Cho hằng số Avogadro <code>Nₐ = 6.022 × 10²³ mol⁻¹</code>. Tính khối lượng riêng <code>ρ</code> của tinh thể bạc (theo đơn vị <code>g/cm³</code>, làm tròn đến 2 chữ số thập phân).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Kim loại bạc (<code>Ag</code>) có khối lượng mol <code>M = 107.9 g/mol</code>, hằng số Avogadro <code>N<sub>A</sub> = 6.022 × 10<sup>23</sup> mol<sup>−1</sup></code>. Quy đổi hằng số mạng <code>a</code> từ picomet (<code>pm</code>) sang đơn vị chuẩn tính khối lượng riêng tinh thể (<code>cm</code>): vì <code>1 pm = 10<sup>−12</sup> m = 10<sup>−10</sup> cm</code> nên <code>a = 408.6 pm = 408.6 × 10<sup>−10</sup> cm = 4.086 × 10<sup>−8</sup> cm</code>. Trong một ô mạng cơ sở lập phương tâm diện (<b>FCC</b>), số nguyên tử hiệu dụng thuộc riêng một ô mạng (<code>Z</code>) gồm 8 nguyên tử ở 8 đỉnh (mỗi đỉnh chung cho 8 ô) và 6 nguyên tử ở tâm 6 mặt (mỗi mặt chung cho 2 ô):</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Thiết lập công thức đếm số nguyên tử <code>Z</code> trong một ô cơ sở FCC và phương trình khối lượng riêng tinh thể học <code>ρ</code>:</p><div class="math-block"><code>Z</code> = 8 × ${frac("1", "8")} + 6 × ${frac("1", "2")} = <code>1 + 3 = 4</code> nguyên tử/ô &nbsp;;&nbsp; <code>ρ</code> = ${frac("m<sub>ô</sub>", "V<sub>ô</sub>")} = ${frac("Z · M", "N<sub>A</sub> · a³")}</div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Tính thể tích ô mạng cơ sở <code>V<sub>ô</sub> = a³</code> rồi thay toàn bộ số liệu vào biểu thức khối lượng riêng:</p><div class="math-block"><code>a³ = (4.086 × 10<sup>−8</sup> cm)³ = 68.2174 × 10<sup>−24</sup> cm³ = 6.82174 × 10<sup>−23</sup> cm³</code><br/><code>ρ</code> = ${frac("4 × 107.9 g/mol", "(6.022 × 10²³ mol⁻¹) × (6.82174 × 10⁻²³ cm³)")} = ${frac("431.6", "41.0805")} = <code>10.5062 g/cm³</code> ≈ <b>10.51 g/cm³</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Đối chiếu thực nghiệm: bán kính nguyên tử bạc từ đường chéo mặt FCC là <code>r = (a√2) ÷ 4 = 144.5 pm</code> và khối lượng riêng chuẩn của bạc nguyên chất ở <code>20 °C</code> trong sổ tay vật lí là <code>10.50 g/cm³</code> (khớp chính xác!). <i>Bẫy thường gặp:</i> (1) Đếm nhầm số nguyên tử trong ô FCC thành <code>Z = 14</code> (quên chia hệ số dùng chung ở đỉnh và mặt) hoặc nhầm với mạng BCC (<code>Z = 2 ⇒ 5.25 g/cm³</code>); (2) Đổi sai bậc lũy thừa <code>1 pm = 10<sup>−9</sup> cm</code> làm kết quả lệch <code>1000</code> lần.</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 9 (CẤP 3 QUỐC TẾ — LỚP 10–11): CChO TRUNG QUỐC • KAGAKU GP NHẬT • INChO ẤN ĐỘ • WATERLOO
       ---------------------------------------------------------------------- */
    {
      id: "chem_exam_09",
      level: 3,
      sourceBadge: "CChO Trung Quốc • Kagaku GP Nhật • INChO Ấn Độ • Waterloo Chem 13",
      title: "Đề Thi Số 9 (Cấp 3 Quốc Tế): Tuyển Tập Cường Quốc Châu Á (CChO, Kagaku GP, INChO) & Waterloo Canada",
      subtitle: "Tính chất tập hợp dung dịch (ΔTf, Π) & đime hóa, giản đồ Orbital Phân Tử MO & chu trình Born–Haber, mạng tinh thể, cân bằng đệm pH, nhiệt động Gibbs Kp/Kc và hóa lập thể.",
      description: "Đề thi tuyển chọn phong cách Chinese Chemistry Olympiad (CChO), Kagaku Grand Prix (Nhật Bản), Indian National Chemistry Olympiad (INChO) và Waterloo Chem 13 News (Canada): nghiệm lạnh – áp suất thẩm thấu & đime hóa, thuyết MO & chu trình nhiệt Born–Haber, tinh thể học FCC, cân bằng chuẩn độ pH, nhiệt động Gibbs Kp và lập thể SN2.",
      durationMinutes: 75,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "org",
          topicId: 305,
          subExam: 3,
          sourceTag: "INChO Ấn Độ & CChO — Hóa Lập Thể Cơ Chế SN2",
          promptHtml: `Cho đồng phân quang học tinh khiết <code>(2R)-2-bromobutan</code> phản ứng thế nucleophin lưỡng phân tử (<code>S<sub>N</sub>2</code>) hoàn toàn với natri xianua <code>NaCN</code> trong dung môi không proton phân cực <code>DMSO</code> khô. Biết cơ chế <code>S<sub>N</sub>2</code> tấn công từ hướng đối diện liên kết <code>C–Br</code> gây <b>nghịch đảo cấu hình không gian Walden 100%</b>, sản phẩm hữu cơ chính thu được là:`,
          options: [
            { key: "A", html: `<code>(2S)-2-metylbutanitril</code> quang hoạt tinh khiết` },
            { key: "B", html: `<code>(2R)-2-metylbutanitril</code> quang hoạt tinh khiết` },
            { key: "C", html: `Hỗn hợp raxemic không quay cực gồm <code>50% (2R)</code> và <code>50% (2S)-2-metylbutanitril</code>` },
            { key: "D", html: `<code>Pentanenitril</code> mạch thẳng không có tâm bất đối` }
          ],
          correctOption: "A",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Để kết luận ký hiệu <code>(R/S)</code> sau phản ứng <code>S<sub>N</sub>2</code>, tuyệt đối không được đoán mò "nghịch đảo không gian luôn đổi <code>R → S</code>" mà phải <b>kiểm tra đồng thời cả sự đảo không gian Walden lẫn thứ tự độ ưu tiên Cahn–Ingold–Prelog (CIP)</b> của nhóm vào so với nhóm đi, cũng như cách đánh số mạch chính IUPAC mới chứa nhóm chức cao nhất <code>–CN</code> (<code>C1</code> là cacbon của nhóm <code>–C≡N</code>!):</p><div class="math-block">• Chất đầu <code>CH₃–C*H(Br)–CH₂CH₃</code>: <code>(1) –Br (Z=35) &gt; (2) –CH₂CH₃ [C(C,H,H)] &gt; (3) –CH₃ [C(H,H,H)] &gt; (4) –H</code> (cấu hình <code>2R</code>).<br/>• Tác nhân <code>CN⁻</code> thay chỗ ở phía đối diện <code>–Br</code> tạo <code>N≡C¹–C²*H(CH₃)–C³H₂–C⁴H₃</code> (tên IUPAC: <b>2-metylbutanitril</b>):<br/>Nhóm <code>–C≡N</code> có cacbon gắn ba liên kết tới Nitơ <code>[C(N,N,N), Z<sub>N</sub> = 7]</code> thắng <code>–CH₂CH₃ [C(C,H,H), Z<sub>C</sub> = 6]</code>!<br/>⇒&nbsp; Thứ tự CIP giữ nguyên: <code>(1) –CN &gt; (2) –C₂H₅ &gt; (3) –CH₃ &gt; (4) –H</code> + Nghịch đảo không gian Walden 100% ⇒ <b><code>(2S)-2-metylbutanitril</code></b>!</div><p><b>Bước 2 (Giải thích chi tiết vì sao chọn đáp án đúng và vì sao 3 phương án nhiễu còn lại SAI):</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Xác định đúng mạch chính <code>4</code> cacbon tính từ cacbon nitril (<code>2-metylbutanitril</code>), chứng minh đúng nhóm <code>–CN</code> giữ nguyên hạng ưu tiên số <code>1</code> như <code>–Br</code> nên sự nghịch đảo hình học Walden chuyển trọn vẹn cấu hình <code>(2R)</code> thành <code>(2S)</code> tinh khiết quang học.</li><li><b>Phương án B (SAI):</b> Mắc bẫy CIP khi thấy nguyên tử gắn trực tiếp của <code>–CN</code>, <code>–CH₂CH₃</code>, <code>–CH₃</code> đều là <code>C</code> rồi tưởng nhầm <code>–CH₂CH₃</code> ưu tiên hơn <code>–CN</code> (quên quy tắc nhân bội liên kết ba <code>–C≡N</code> thành ba nguyên tử ảo <code>(N, N, N)</code> có <code>Z = 7 &gt; 6</code>).</li><li><b>Phương án C (SAI):</b> Sự raxemic hóa chỉ xảy ra trong cơ chế đơn phân tử <code>S<sub>N</sub>1</code> đi qua trung gian cacbocation phẳng <code>sp²</code>; còn với dẫn xuất bậc hai gặp nucleophin mạnh <code>CN⁻</code> trong dung môi aprotic <code>DMSO</code>, phản ứng đi theo cơ chế đồng bộ <code>S<sub>N</sub>2</code> bảo toàn độ tinh khiết đối quang.</li><li><b>Phương án D (SAI):</b> <code>CN⁻</code> chỉ tấn công vào nguyên tử cacbon <code>C2</code> mang nhóm xuất <code>–Br</code> (<code>δ+</code>), không thể tự dịch chuyển ra đầu mạch <code>C1</code> để tạo mạch thẳng <code>pentanenitril</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "atom",
          topicId: 301,
          subExam: 4,
          sourceTag: "CChO Trung Quốc & Kagaku GP — Tinh Thể Học",
          promptHtml: `Kim loại bạc tinh khiết (<code>Ag</code>, khối lượng mol <code>M = 107.9 g/mol</code>) kết tinh theo mạng <b>lập phương tâm diện</b> (<code>FCC</code>, độ đặc khít cực đại <code>74%</code>) với hằng số mạng (chiều dài cạnh ô mạng cơ sở) đo bằng nhiễu xạ tia X là <code>a = 409 pm</code> (<code>4.09 × 10⁻⁸ cm</code>). Cho hằng số Avogadro <code>N<sub>A</sub> = 6.022 × 10²³ mol⁻¹</code>. Số nguyên tử <code>Ag</code> hiệu dụng thuộc về <code>1</code> ô mạng cơ sở (<code>Z</code>) và khối lượng riêng lí thuyết <code>ρ</code> của bạc lần lượt là:`,
          options: [
            { key: "A", html: `<code>Z = 2</code> và <code>ρ = 5.24 g/cm³</code>` },
            { key: "B", html: `<code>Z = 1</code> và <code>ρ = 2.62 g/cm³</code>` },
            { key: "C", html: `<code>Z = 4</code> và <code>ρ = 10.5 g/cm³</code>` },
            { key: "D", html: `<code>Z = 14</code> và <code>ρ = 36.7 g/cm³</code>` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Trong một ô mạng cơ sở <b>lập phương tâm diện (<code>FCC</code>)</b>, các quả cầu nguyên tử <code>Ag</code> phân bố tại <code>8</code> đỉnh hình lập phương (mỗi đỉnh dùng chung cho <code>8</code> ô mạng kề nhau nên đóng góp <code>1/8</code> nguyên tử) và tại tâm của <code>6</code> mặt hình vuông (mỗi tâm mặt dùng chung cho <code>2</code> ô mạng kề nhau nên đóng góp <code>1/2</code> nguyên tử). Thể tích ô mạng là <code>V<sub>ô</sub> = a³</code> với <code>a = 409 pm = 4.09 × 10<sup>−8</sup> cm</code>:</p><div class="math-block"><code>Z = 8 ×</code> ${frac("1", "8")} + <code>6 ×</code> ${frac("1", "2")} = <code>1 + 3</code> = <b>4 nguyên tử/ô mạng</b><br/><code>ρ</code> = ${frac("Z · M", "N<sub>A</sub> · a³")} = ${frac("4 × 107.9 g/mol", "(6.022 × 10²³ mol⁻¹) × (4.09 × 10⁻⁸ cm)³")} = ${frac("431.6", "6.022 × 68.418 × 10⁻¹")} ≈ <b>10.48 g/cm³ ≈ 10.5 g/cm³</b></div><p><b>Bước 2 (Giải thích chi tiết vì sao chọn đáp án đúng và vì sao 3 phương án nhiễu còn lại SAI):</b></p><ul><li><b>Phương án A (SAI):</b> Giá trị <code>Z = 2</code> (gồm <code>8 × 1/8 + 1</code> tâm khối) là số nguyên tử hiệu dụng của mạng <b>lập phương tâm khối (<code>BCC</code>)</b> như kim loại kiềm <code>Na, K</code> hoặc <code>Fe-α</code>, làm khối lượng riêng bị hụt một nửa còn <code>5.24 g/cm³</code>.</li><li><b>Phương án B (SAI):</b> Giá trị <code>Z = 1</code> là mạng lập phương đơn giản (<code>SC</code>, chỉ có <code>8</code> đỉnh, hiếm gặp như <code>Po-α</code>), cho khối lượng riêng <code>2.62 g/cm³</code> sai lệch hoàn toàn với kim loại nặng như bạc.</li><li><b>Phương án C (ĐÚNG):</b> Đếm chuẩn xác hệ số chia sẻ hình học không gian của ô mạng <code>FCC</code> (<code>Z = 4</code>) và đổi đúng đơn vị <code>1 pm = 10<sup>−10</sup> cm</code> (<code>409 pm = 4.09 × 10<sup>−8</sup> cm</code>) khớp với khối lượng riêng thực tế của bạc (<code>10.5 g/cm³</code>).</li><li><b>Phương án D (SAI):</b> Mắc bẫy cộng thô toàn bộ số nút <code>8 + 6 = 14</code> nguyên tử mà quên nhân hệ số chia sẻ <code>1/8</code> ở đỉnh và <code>1/2</code> ở mặt cho các ô mạng lân cận.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "analyt",
          topicId: 303,
          subExam: 2,
          sourceTag: "Waterloo Chem 13 News (Canada)",
          promptHtml: `Tiến hành chuẩn độ <code>25.00 mL</code> dung dịch axit yếu đơn chức <code>HA</code> nồng độ <code>0.100 M</code> (<code>pK<sub>a</sub> = 4.76</code>) bằng dung dịch chuẩn <code>NaOH 0.100 M</code> ở <code>25 °C</code> (<code>K<sub>w</sub> = 1.0 × 10⁻¹⁴</code>). Xét hai mốc đặc biệt trên đường cong chuẩn độ: điểm <b>(I)</b> khi đã nhỏ <code>V₁ = 12.50 mL NaOH</code> (điểm nửa tương đương) và điểm <b>(II)</b> khi đã nhỏ <code>V₂ = 25.00 mL NaOH</code> (điểm tương đương). Cặp giá trị <code>(pH<sub>I</sub> ; pH<sub>II</sub>)</code> là:`,
          options: [
            { key: "A", html: `<code>pH<sub>I</sub> = 4.76</code> và <code>pH<sub>II</sub> = 7.00</code>` },
            { key: "B", html: `<code>pH<sub>I</sub> = 4.76</code> và <code>pH<sub>II</sub> = 8.88</code>` },
            { key: "C", html: `<code>pH<sub>I</sub> = 2.88</code> và <code>pH<sub>II</sub> = 8.73</code>` },
            { key: "D", html: `<code>pH<sub>I</sub> = 4.76</code> và <code>pH<sub>II</sub> = 8.73</code>` }
          ],
          correctOption: "D",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Tổng lượng axit ban đầu là <code>n₀(HA) = 25.00 × 0.100 = 2.50 mmol</code>. Ta phân tích bản chất dung dịch tại từng mốc thể tích:</p><div class="math-block">• <b>Điểm (I) (<code>V₁ = 12.50 mL</code>, <code>1.25 mmol NaOH</code>):</b> Trung hòa đúng một nửa <code>HA</code> tạo hệ đệm tối ưu <code>n(A⁻) = n(HA) = 1.25 mmol</code> ⇒ <code>pH<sub>I</sub> = pK<sub>a</sub> + log₁₀(1)</code> = <b>4.76</b>.<br/>• <b>Điểm (II) (<code>V₂ = 25.00 mL</code>, <code>2.50 mmol NaOH</code>):</b> Chuyển hóa vừa hết thành muối bazơ liên hợp <code>NaA</code> trong tổng thể tích <code>V<sub>tổng</sub> = 25.00 + 25.00 = 50.00 mL</code> ⇒ <code>C(A⁻) = 2.50 ÷ 50.00 = 0.0500 M</code>!<br/>Thủy phân <code>A⁻ + H₂O ⇌ HA + OH⁻</code> (<code>pK<sub>b</sub> = 14.00 − 4.76 = 9.24</code>):<br/><code>[OH⁻] ≈ √(0.0500 × 10<sup>−9.24</sup>) = 5.36 × 10<sup>−6</sup> M ⇒ pOH = 5.27 ⇒ pH<sub>II</sub> = 14.00 − 5.27</code> = <b>8.73</b></div><p><b>Bước 2 (Giải thích chi tiết vì sao chọn đáp án đúng và vì sao 3 phương án nhiễu còn lại SAI):</b></p><ul><li><b>Phương án A (SAI):</b> Ngộ nhận mọi điểm tương đương axit – bazơ đều có môi trường trung tính <code>pH = 7.00</code> (chỉ đúng cho axit mạnh + bazơ mạnh; ở đây muối <code>NaA</code> của axit yếu thủy phân cho môi trường kiềm <code>pH &gt; 7</code>, vì vậy phải chọn chỉ thị phenolphtalein!).</li><li><b>Phương án B (SAI):</b> Giá trị <code>pH<sub>II</sub> = 8.88</code> là bẫy kinh điển nhất trong các đề thi <i>Waterloo &amp; USNCO</i>: học sinh <b>quên tính sự pha loãng gấp đôi thể tích</b> tại điểm tương đương, lấy nhầm <code>C(A⁻) = 0.100 M</code> thay vì <code>0.0500 M</code> (<code>14 − ½(9.24 + 1.00) = 8.88</code>).</li><li><b>Phương án C (SAI):</b> Giá trị <code>2.88</code> (<code>= ½(4.76 − log₁₀ 0.100)</code>) là <code>pH</code> ban đầu của dung dịch <code>HA 0.100 M</code> tại <code>V = 0 mL</code> trước khi nhỏ kiềm, không phải tại điểm nửa tương đương.</li><li><b>Phương án D (ĐÚNG):</b> Áp dụng chính xác phương trình Henderson–Hasselbalch tại điểm nửa tương đương (<code>pH<sub>I</sub> = pK<sub>a</sub> = 4.76</code>) và khấu trừ đúng hệ số pha loãng thể tích tại điểm tương đương (<code>C = 0.0500 M ⇒ pH<sub>II</sub> = 8.73</code>).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "atom",
          topicId: 308,
          subExam: 1,
          sourceTag: "CChO Trung Quốc & INChO — Giản Đồ Orbital Phân Tử MO",
          promptHtml: `Theo thuyết Orbital Phân Tử (<code>MO</code>), phân tử oxy <code>O₂</code> ở trạng thái cơ bản (<code>12</code> electron hóa trị) có cấu hình <code>(σ₂s)²(σ*₂s)²(σ₂p<sub>z</sub>)²(π₂p<sub>x</sub>, π₂p<sub>y</sub>)⁴(π*₂p<sub>x</sub>, π*₂p<sub>y</sub>)²</code>. Xét dãy bốn tiểu phân hai nguyên tử: cation đioxyl <code>O₂⁺</code> (trong muối Bartlett <code>[O₂]⁺[PtF₆]⁻</code>), phân tử <code>O₂</code>, ion superoxit <code>O₂⁻</code> (trong <code>KO₂</code>) và ion peoxit <code>O₂²⁻</code> (trong <code>Na₂O₂</code>). Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Bậc liên kết (<i>Bond Order</i>) giảm dần từng nấc <code>0.5</code> theo đúng thứ tự: <code>O₂⁺ (2.5) &gt; O₂ (2.0) &gt; O₂⁻ (1.5) &gt; O₂²⁻ (1.0)</code>.`, isTrue: true },
            { html: `Độ dài liên kết cân bằng <code>d(O–O)</code> cũng giảm dần theo thứ tự <code>O₂⁺ &gt; O₂ &gt; O₂⁻ &gt; O₂²⁻</code> (tức ion peoxit <code>O₂²⁻</code> có liên kết <code>O–O</code> ngắn nhất).`, isTrue: false },
            { html: `Cả ba tiểu phân <code>O₂⁺</code>, <code>O₂</code> và <code>O₂⁻</code> đều có tính <b>thuận từ</b> (<i>paramagnetic</i>), riêng ion peoxit <code>O₂²⁻</code> có tính <b>nghịch từ</b> (<i>diamagnetic</i>).`, isTrue: true },
            { html: `Năng lượng ion hóa thứ nhất của phân tử <code>O₂</code> (<code>O₂ ⟶ O₂⁺ + e⁻</code>, <code>1175 kJ/mol</code>) nhỏ hơn năng lượng ion hóa thứ nhất của nguyên tử <code>O</code> tự do (<code>O ⟶ O⁺ + e⁻</code>, <code>1314 kJ/mol</code>) vì electron bị bứt khỏi <code>O₂</code> nằm trên orbital <b>phản liên kết <code>π*₂p</code></b> có năng lượng cao hơn orbital nguyên tử <code>2p</code>.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Hệ số &amp; Quy luật nền tảng của thí nghiệm / hệ thống):</b> Trong cả bốn tiểu phân <code>O₂⁺, O₂, O₂⁻, O₂²⁻</code>, tổng số electron hóa trị nằm trên các orbital <b>liên kết</b> (<code>σ₂s, σ₂p<sub>z</sub>, π₂p<sub>x</sub>, π₂p<sub>y</sub></code>) đều cố định bằng <code>N<sub>b</sub> = 2 + 2 + 4 = 8</code>; sự khác biệt chỉ nằm ở số electron điền vào cặp orbital suy biến <b>phản liên kết</b> <code>(π*₂p<sub>x</sub>, π*₂p<sub>y</sub>)</code> (kèm <code>2</code> electron ở <code>σ*₂s</code>):</p><div class="math-block"><code>BO</code> = ${frac("N<sub>b</sub> − N<sub>a</sub>", "2")} &nbsp;⇒&nbsp; • <code>O₂⁺ (π*¹): BO = (8 − 3) ÷ 2 = 2.5</code> (<code>1e</code> độc thân)<br/>• <code>O₂ (π*²): BO = (8 − 4) ÷ 2 = 2.0</code> (<code>2e</code> độc thân) &nbsp;|&nbsp; • <code>O₂⁻ (π*³): BO = (8 − 5) ÷ 2 = 1.5</code> (<code>1e</code> độc thân)<br/>• <code>O₂²⁻ (π*⁴): BO = (8 − 6) ÷ 2 = 1.0</code> (<code>0e</code> độc thân, bão hòa <code>(π*₂p<sub>x</sub>)²(π*₂p<sub>y</sub>)²</code>)</div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Mỗi khi cộng thêm <code>1</code> electron vào phân mức phản liên kết <code>π*₂p</code>, số electron phản liên kết <code>N<sub>a</sub></code> tăng thêm <code>1</code> làm bậc liên kết giảm đi đúng <code>0.5</code> đơn vị từ <code>2.5</code> xuống <code>2.0 → 1.5 → 1.0</code>.</li><li><b>b) [SAI]:</b> Giữa các tiểu phân của cùng cặp nguyên tố, <b>bậc liên kết càng cao thì mật độ electron hút giữa hai hạt nhân càng lớn nên độ dài liên kết càng ngắn</b> (quan hệ nghịch biến!). Do đó thứ tự độ dài liên kết thực tế phải tăng dần ngược lại: <b><code>d(O₂⁺) = 112 pm &lt; d(O₂) = 121 pm &lt; d(O₂⁻) = 128 pm &lt; d(O₂²⁻) = 149 pm</code></b> (ion peoxit <code>O₂²⁻</code> có liên kết đơn dài nhất và yếu nhất!).</li><li><b>c) [ĐÚNG]:</b> Theo quy tắc Hund trên cặp orbital suy biến <code>(π*₂p<sub>x</sub>, π*₂p<sub>y</sub>)</code>: <code>O₂⁺</code> có <code>1</code> electron độc thân, <code>O₂</code> có <code>2</code> electron độc thân song song, <code>O₂⁻</code> có <code>1</code> electron độc thân nên cả ba đều bị hút vào từ trường ngoài (<b>thuận từ</b>); chỉ khi nhận đủ <code>4</code> electron ở <code>O₂²⁻</code> thì mọi spin mới ghép đôi triệt tiêu hoàn toàn tạo tính <b>nghịch từ</b>.</li><li><b>d) [ĐÚNG]:</b> Trên giản đồ năng lượng <code>MO</code>, orbital phản liên kết <code>π*₂p</code> bị đẩy lên mức năng lượng cao hơn mức cơ sở của các orbital nguyên tử <code>2p(O)</code> cô lập; vì vậy việc tách <code>1</code> electron phản liên kết khỏi <code>π*₂p</code> của <code>O₂</code> tốn ít năng lượng hơn (<code>1175 &lt; 1314 kJ/mol</code>) và đồng thời làm bền thêm liên kết (<code>BO</code> tăng từ <code>2.0</code> lên <code>2.5</code> — cơ sở giúp Neil Bartlett tổng hợp <code>[O₂]⁺[PtF₆]⁻</code> và <code>XePtF₆</code>!).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "phys",
          topicId: 307,
          subExam: 2,
          sourceTag: "Kagaku GP Nhật & Waterloo — Áp Suất Thẩm Thấu Y Sinh & RO",
          promptHtml: `Ở nhiệt độ sinh lý cơ thể người <code>37 °C</code> (<code>T = 310 K</code>, lấy <code>R = 0.0820 L·atm·mol⁻¹·K⁻¹</code>), huyết tương máu người có áp suất thẩm thấu chuẩn <code>Π<sub>máu</sub> ≈ 7.63 atm</code> (ứng với tổng nồng độ hạt thẩm thấu <i>osmolarity</i> <code>C<sub>osm</sub> = i · c ≈ 0.300 osmol/L</code>). Xét các hệ dung dịch nước đối diện qua màng bán thấm lý tưởng (chỉ cho phân tử nước đi qua) ở <code>310 K</code>. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Dung dịch tiêm truyền glucozơ <code>C₆H₁₂O₆</code> (<code>M = 180.0 g/mol</code>, chất không điện ly <code>i = 1</code>) có nồng độ <code>54.0 g/L</code> tạo ra áp suất thẩm thấu <code>Π ≈ 7.63 atm</code> nên <b>đẳng trương</b> (<i>isotonic</i>) với huyết tương máu ở <code>310 K</code>.`, isTrue: true },
            { html: `Dung dịch muối ăn <code>NaCl</code> (<code>M = 58.5 g/mol</code>, coi điện ly hoàn toàn <code>i = 2.0</code>) có cùng nồng độ mol <code>c = 0.300 mol/L</code> như dung dịch glucozơ trên cũng là dung dịch đẳng trương an toàn để truyền tĩnh mạch.`, isTrue: false },
            { html: `Để xác định khối lượng mol phân tử rất lớn của một biopolymer / protein (cỡ <code>50 000 g/mol</code>) trong dung dịch loãng, phép đo <b>áp suất thẩm thấu <code>Π</code></b> cho độ nhạy cao hơn vượt trội so với phép đo <b>độ hạ điểm đông đặc <code>ΔT<sub>f</sub></code></b> của nước (<code>K<sub>f</sub> = 1.86 °C·kg/mol</code>).`, isTrue: true },
            { html: `Trong nhà máy khử mặn nước biển bằng <b>thẩm thấu ngược</b> (<i>Reverse Osmosis — RO</i>), nếu nước biển có áp suất thẩm thấu <code>Π<sub>biển</sub> = 27.0 atm</code> thì cần nén lên khoang nước biển một áp suất cơ học <code>P<sub>ngoài</sub> &gt; 27.0 atm</code> để ép các phân tử nước ngọt thấm ngược qua màng.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Hệ số &amp; Quy luật nền tảng của thí nghiệm / hệ thống):</b> Áp suất thẩm thấu của dung dịch loãng tuân theo phương trình Van 't Hoff mở rộng với hệ số hạt <code>i</code> (phụ thuộc tổng số tiểu phân thực sự hiện diện trong một đơn vị thể tích, không phân biệt bản chất ion hay phân tử trung hòa):</p><div class="math-block"><code>Π = i · c · R · T = C<sub>osm</sub> · R · T</code><br/>Tại <code>T = 310 K</code>, với <code>C<sub>osm</sub> = 0.300 osmol/L</code>: &nbsp; <code>Π = 0.300 × 0.0820 × 310 = 7.626 atm ≈ 7.63 atm</code></div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Với <code>M(C₆H₁₂O₆) = 6 × 12.0 + 12 × 1.0 + 6 × 16.0 = 180.0 g/mol</code>, dung dịch glucozơ <code>54.0 g/L</code> (khoảng <code>5.4% kl/tt</code>) có nồng độ mol <code>c = 54.0 ÷ 180.0 = 0.300 mol/L</code>; vì glucozơ không điện ly (<code>i = 1</code>) nên <code>Π = 1 × 0.300 × 0.0820 × 310 = 7.626 atm ≈ 7.63 atm</code> khớp với huyết tương máu (dung dịch đẳng trương).</li><li><b>b) [SAI]:</b> Muối <code>NaCl</code> (<code>M = 23.0 + 35.5 = 58.5 g/mol</code>) phân li hoàn toàn theo <code>NaCl(aq) ⟶ Na⁺(aq) + Cl⁻(aq)</code> (<code>i ≈ 2.0</code>), nên dung dịch <code>NaCl 0.300 M</code> có tổng nồng độ hạt <code>i · c = 2.0 × 0.300 = 0.600 osmol/L</code> và <code>Π ≈ 15.25 atm</code> — <b>cao gấp đôi áp suất thẩm thấu của máu</b>! Đây là dung dịch <b>ưu trương mạnh</b> (<i>hypertonic</i>) sẽ rút nước làm co rúm hồng cầu nguy hiểm; nước muối sinh lý đẳng trương chuẩn chỉ có <code>c ≈ 0.150 M</code> (<code>0.150 × 58.5 ≈ 8.8–9.0 g/L</code>, tức <code>NaCl 0.9%</code>)!</li><li><b>c) [ĐÚNG]:</b> Minh họa định lượng với dung dịch protein <code>5.0 g/L</code> có <code>M = 50 000 g/mol ⇒ c = 1.0 × 10<sup>−4</sup> M</code>: độ hạ điểm đông đặc chỉ là <code>ΔT<sub>f</sub> ≈ 1.86 × 10<sup>−4</sup> °C = 0.00019 °C</code> (quá nhỏ, chìm trong nhiễu nhiệt kế!), trong khi áp suất thẩm thấu ở <code>310 K</code> đạt <code>Π = 2.54 × 10<sup>−3</sup> atm ≈ 26.2 mmH₂O</code> (cột nước cao <code>2.62 cm</code> đọc chính xác dễ dàng bằng thước đo!).</li><li><b>d) [ĐÚNG]:</b> Thẩm thấu tự nhiên luôn kéo nước ngọt sang phía nước biển có thế hóa học của nước thấp hơn cho tới khi chênh lệch áp suất bằng <code>Π<sub>biển</sub> = 27.0 atm</code>; khi tác dụng áp suất thủy lực <code>P<sub>ngoài</sub> &gt; 27.0 atm</code> lên khoang nước biển, gradien thế hóa đảo chiều ép nước tinh khiết đi ngược qua màng bán thấm RO.</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "atom",
          topicId: 308,
          subExam: 3,
          sourceTag: "CChO Trung Quốc & INChO Ấn Độ",
          unit: "kJ/mol",
          acceptedAnswers: ["2644"],
          tolerance: {"value":2644,"relTol":0.003,"absTol":3},
          placeholder: "Nhập năng lượng mạng lưới UL (kJ/mol)...",
          promptHtml: `Khoáng vật fluorit <code>CaF₂(r)</code> có mạng lưới tinh thể ion bền vững. Hãy tính năng lượng phân ly mạng lưới tinh thể <code>U<sub>L</sub></code> (theo định nghĩa quá trình thu nhiệt <code>CaF₂(r)</code> ${rxn("")} <code>Ca²⁺(k) + 2F⁻(k)</code>, đơn vị <code>kJ/mol</code>) ở <code>298 K</code> từ dữ liệu chu trình Born–Haber sau: nhiệt tạo thành chuẩn <code>Δ<sub>f</sub>H°(CaF₂, r) = −1228 kJ/mol</code>; nhiệt thăng hoa <code>Δ<sub>sub</sub>H°(Ca) = +178 kJ/mol</code>; năng lượng ion hóa thứ nhất và thứ hai của canxi <code>I₁(Ca) = +590 kJ/mol</code>, <code>I₂(Ca) = +1145 kJ/mol</code>; năng lượng phân ly liên kết của phân tử <code>F₂(k)</code> là <code>D(F–F) = +159 kJ/mol</code>; và enthalpy gắn electron của nguyên tử flo <code>Δ<sub>eg</sub>H°(F ⟶ F⁻) = −328 kJ/mol</code>.`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Tất cả các biến thiên enthalpy chuẩn ở <code>298 K</code> đã đồng nhất theo đơn vị <code>kJ/mol</code>. Phương trình tạo thành chuẩn của <code>1 mol CaF₂(r)</code> từ các đơn chất bền là: <code>Ca(r) + F₂(k) ⟶ CaF₂(r)</code> có <code>Δ<sub>f</sub>H° = −1228 kJ/mol</code>. Cần đặc biệt chú ý hệ số hợp thức của nguyên tố Flo: <code>1 mol</code> phân tử <code>F₂(k)</code> phân ly tạo ra đúng <b><code>2 mol</code> nguyên tử <code>F(k)</code></b> (nên chỉ nhân hệ số <code>1</code> vào <code>D(F–F)</code>, nhưng phải nhân hệ số <b><code>2</code></b> vào <code>Δ<sub>eg</sub>H°(F)</code>!).</p><p><b>Bước 2 (Thiết lập định luật / phương trình gốc):</b> Thiết lập chu trình nhiệt động khép kín Born–Haber dựa trên Định luật Hess chuyển từ <code>Ca(r) + F₂(k)</code> thành hệ ion khí tự do <code>Ca²⁺(k) + 2F⁻(k)</code> theo hai nhánh độc lập:</p><div class="math-block">Nhánh 1 (qua tinh thể): &nbsp; <code>ΔH = Δ<sub>f</sub>H°(CaF₂, r) + U<sub>L</sub></code><br/>Nhánh 2 (nguyên tử &amp; ion hóa): &nbsp; <code>ΔH = Δ<sub>sub</sub>H°(Ca) + I₁ + I₂ + 1 · D(F–F) + 2 · Δ<sub>eg</sub>H°(F)</code><br/>⇒&nbsp; <code>U<sub>L</sub> = Δ<sub>sub</sub>H°(Ca) + I₁ + I₂ + D(F–F) + 2 · Δ<sub>eg</sub>H°(F) − Δ<sub>f</sub>H°(CaF₂, r)</code></div><p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Thay từng giá trị kèm dấu đại số chuẩn xác vào biểu thức của <code>U<sub>L</sub></code>:</p><div class="math-block"><code>ΔH<sub>ion khí</sub> = (+178) + (+590) + (+1145) + (+159) + 2 × (−328) = 2072 − 656 = +1416 kJ/mol</code><br/><code>U<sub>L</sub> = (+1416) − (−1228) = 1416 + 1228</code> = <b>2644 kJ/mol</b></div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy sai lầm):</b> Kiểm tra tổng chu trình khép kín: đi từ đơn chất tạo ion khí (<code>+1416 kJ/mol</code>) rồi ngưng tụ các ion khí thành mạng tinh thể <code>CaF₂(r)</code> (<code>Δ<sub>lat</sub>H° = −U<sub>L</sub> = −2644 kJ/mol</code>) cho tổng <code>+1416 − 2644 = −1228 kJ/mol = Δ<sub>f</sub>H°(CaF₂, r)</code> (khớp 100%!). <i>Bẫy thường gặp:</i> (1) Nhân đôi nhầm <code>2 × D(F–F)</code> hoặc chia đôi nhầm <code>0.5 × D(F–F)</code> như trong bài toán <code>NaCl</code>; (2) Quên nhân hệ số <code>2</code> cho enthalpy gắn electron của hai nguyên tử <code>F</code>; (3) Quên đổi dấu trừ của <code>Δ<sub>f</sub>H° = −1228 kJ/mol</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "phys",
          topicId: 304,
          subExam: 3,
          sourceTag: "Waterloo Chem 13 News & INChO",
          unit: "",
          acceptedAnswers: ["5.84","5,84"],
          tolerance: {"value":5.836,"relTol":0.008,"absTol":0.04},
          placeholder: "Nhập hằng số cân bằng Kp (VD: 5.84)...",
          promptHtml: `Phản ứng đime hóa thuận nghịch khí nitơ đioxit màu nâu đỏ thành đinitơ tetroxit không màu: <code>2NO₂(k)</code> ${eqRxn("")} <code>N₂O₄(k)</code> có biến thiên enthalpy chuẩn <code>Δ<sub>r</sub>H° = −57.20 kJ/mol</code> và biến thiên entropy chuẩn <code>Δ<sub>r</sub>S° = −176.0 J/(mol·K)</code>. Coi <code>Δ<sub>r</sub>H°</code> và <code>Δ<sub>r</sub>S°</code> không phụ thuộc nhiệt độ quanh nhiệt độ phòng; lấy <code>R = 8.314 J/(mol·K)</code>. Tính hằng số cân bằng nhiệt động <code>K<sub>p</sub></code> (chuẩn <code>1 bar</code>) của phản ứng ở <code>T = 300.0 K</code> (làm tròn đến <code>2</code> chữ số thập phân).`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Trước hết phải đồng nhất tuyệt đối đơn vị năng lượng giữa enthalpy (đề cho theo <code>kJ/mol</code>) và entropy (đề cho theo <code>J/(mol·K)</code>) về chuẩn SI là <code>J/mol</code>! Ta có: <code>Δ<sub>r</sub>H° = −57.20 kJ/mol = −57 200 J/mol</code>; <code>Δ<sub>r</sub>S° = −176.0 J/(mol·K)</code>; nhiệt độ tuyệt đối <code>T = 300.0 K</code> và hằng số khí lí tưởng <code>R = 8.314 J/(mol·K)</code>.</p><p><b>Bước 2 (Thiết lập định luật / phương trình gốc):</b> Áp dụng phương trình cơ bản của nhiệt động lực học Gibbs tính năng lượng tự do chuẩn <code>Δ<sub>r</sub>G°</code> ở <code>300.0 K</code>, sau đó liên hệ với hằng số cân bằng áp suất chuẩn <code>K<sub>p</sub></code> qua phương trình đẳng nhiệt Van 't Hoff:</p><div class="math-block"><code>Δ<sub>r</sub>G° = Δ<sub>r</sub>H° − T · Δ<sub>r</sub>S°</code> &nbsp;;&nbsp; <code>Δ<sub>r</sub>G° = −R · T · ln K<sub>p</sub></code> &nbsp;⇒&nbsp; <code>K<sub>p</sub> = e<sup>−Δ<sub>r</sub>G° / (R · T)</sup></code></div><p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Tính giá trị <code>Δ<sub>r</sub>G°</code> theo <code>J/mol</code> rồi thay vào số mũ tự nhiên:</p><div class="math-block"><code>Δ<sub>r</sub>G° = −57 200 − 300.0 × (−176.0) = −57 200 + 52 800 = −4400 J/mol</code> (<code>= −4.40 kJ/mol &lt; 0</code>)<br/><code>ln K<sub>p</sub></code> = ${frac("−(−4400 J/mol)", "8.314 J/(mol·K) × 300.0 K")} = ${frac("4400", "2494.2")} = <code>1.76409</code> &nbsp;⇒&nbsp; <code>K<sub>p</sub> = e<sup>1.76409</sup> = 5.836</code> ≈ <b>5.84</b></div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy sai lầm):</b> Phân tích dấu vật lí: phản ứng tỏa nhiệt (<code>Δ<sub>r</sub>H° &lt; 0</code>, thuận lợi) nhưng giảm số mol khí từ <code>2</code> xuống <code>1</code> làm giảm độ hỗn loạn (<code>Δ<sub>r</sub>S° &lt; 0</code>, bất lợi). Ở <code>300 K</code>, số hạng enthalpy vẫn thắng nhẹ số hạng <code>TΔS°</code> cho <code>Δ<sub>r</sub>G° = −4.40 kJ/mol &lt; 0</code> nên bắt buộc <code>K<sub>p</sub> &gt; 1</code> (<code>5.84</code> hợp lí; nhiệt độ đảo chiều <code>K<sub>p</sub> = 1</code> là <code>T = 57200 ÷ 176 = 325 K</code>!). <i>Bẫy thường gặp:</i> Không đổi <code>−57.20 kJ/mol</code> ra <code>−57 200 J/mol</code> mà lấy thẳng <code>−57.20 − 300 × (−176) = +52 742.8</code>, hoặc dùng <code>R = 0.0820</code> thay vì <code>8.314 J/(mol·K)</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "phys",
          topicId: 307,
          subExam: 4,
          sourceTag: "Kagaku Grand Prix (Nhật Bản) & CChO",
          unit: "%",
          acceptedAnswers: ["80","80.0","80,0"],
          tolerance: {"value":80,"relTol":0.005,"absTol":0.2},
          placeholder: "Nhập phần trăm đime hóa β (%)...",
          promptHtml: `Trong dung môi không phân cực benzen tinh khiết (điểm đông đặc <code>T°<sub>f</sub> = 5.500 °C</code>, hằng số nghiệm lạnh <code>K<sub>f</sub> = 5.12 °C·kg/mol</code>), axit benzoic <code>C₆H₅COOH</code> (<code>M = 122.0 g/mol</code>) tự kết hợp đôi một phần qua hai liên kết hiđro tạo đime vòng: <code>2 C₆H₅COOH</code> ${eqRxn("")} <code>(C₆H₅COOH)₂</code>. Hòa tan <code>6.10 g</code> axit benzoic khan vào <code>200.0 g</code> benzen tinh khiết, thực nghiệm đo được dung dịch bắt đầu đông đặc ở <code>T<sub>f</sub> = 4.732 °C</code> (tức độ hạ điểm đông đặc <code>ΔT<sub>f</sub> = 0.768 °C</code>). Tính phần trăm số phân tử axit benzoic ban đầu đã tham gia đime hóa (<code>β</code>, theo đơn vị <code>%</code>).`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Quy đổi khối lượng dung môi benzen sang đơn vị chuẩn SI (<code>kg</code>): <code>m<sub>dm</sub> = 200.0 g = 0.2000 kg</code>. Với <code>M(C₆H₅COOH) = 7 × 12.0 + 6 × 1.0 + 2 × 16.0 = 122.0 g/mol</code>, số mol axit benzoic danh nghĩa đem hòa tan là <code>n₀ = 6.10 g ÷ 122.0 g/mol = 0.0500 mol</code>, suy ra nồng độ molan danh nghĩa (nếu không đime hóa) là <code>b₀ = n₀ ÷ m<sub>dm</sub> = 0.0500 ÷ 0.2000 = 0.250 mol/kg</code>. Độ hạ điểm đông đặc thực nghiệm là <code>ΔT<sub>f</sub> = 5.500 − 4.732 = 0.768 °C</code> với <code>K<sub>f</sub> = 5.12 °C·kg/mol</code>.</p><p><b>Bước 2 (Thiết lập định luật / phương trình gốc):</b> Gọi <code>β</code> (<code>0 ≤ β ≤ 1</code>) là độ đime hóa của axit benzoic. Xét trên <code>1</code> mol phân tử <code>HA</code> ban đầu theo cân bằng <code>2HA ⇌ (HA)₂</code>: tại cân bằng còn <code>(1 − β)</code> mol monome <code>HA</code> và tạo thành <code>(β ÷ 2)</code> mol đime <code>(HA)₂</code>, nên hệ số Van 't Hoff <code>i</code> (tổng số hạt thực tế trên một phân tử ban đầu) nhỏ hơn <code>1</code>:</p><div class="math-block"><code>i = (1 − β) +</code> ${frac("β", "2")} = <code>1 −</code> ${frac("β", "2")} &nbsp;;&nbsp; <code>ΔT<sub>f</sub> = i · K<sub>f</sub> · b₀</code></div><p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Tính nồng độ molan hạt hiệu dụng <code>b<sub>eff</sub> = i · b₀</code> từ định luật Raoult – Beckmann, suy ra hệ số <code>i</code> rồi giải tìm <code>β</code>:</p><div class="math-block"><code>b<sub>eff</sub></code> = ${frac("ΔT<sub>f</sub>", "K<sub>f</sub>")} = ${frac("0.768 °C", "5.12 °C·kg/mol")} = <code>0.150 mol/kg</code> &nbsp;⇒&nbsp; <code>i</code> = ${frac("b<sub>eff</sub>", "b₀")} = ${frac("0.150", "0.250")} = <code>0.600</code><br/><code>1 −</code> ${frac("β", "2")} = <code>0.600</code> &nbsp;⇔&nbsp; ${frac("β", "2")} = <code>0.400</code> &nbsp;⇒&nbsp; <code>β = 0.800</code> = <b>80.0%</b></div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy sai lầm):</b> Thử lại trực tiếp theo số mol hạt trong <code>0.2000 kg</code> benzen: với <code>β = 80.0%</code>, có <code>0.0500 × 0.800 = 0.0400 mol</code> monome ghép đôi tạo thành <code>0.0200 mol</code> đime, cộng với <code>0.0100 mol</code> monome tự do còn lại cho tổng số hạt chất tan <code>n<sub>hạt</sub> = 0.0200 + 0.0100 = 0.0300 mol ⇒ ΔT<sub>f</sub> = 5.12 × (0.0300 ÷ 0.2000) = 0.768 °C</code> (khớp 100%!). <i>Bẫy thường gặp:</i> (1) Lắp nhầm công thức điện ly <code>i = 1 + α</code> thay vì công thức đime hóa <code>i = 1 − β ÷ 2</code>; (2) Quên nhân <code>2</code> khi rút <code>β = 2(1 − i)</code> nên điền nhầm <code>40.0%</code>.</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 10 (CẤP 4 — LỚP 11–12 ĐỘI TUYỂN): KỲ THI CHỌN HỌC SINH GIỎI QUỐC GIA (VChO)
       ---------------------------------------------------------------------- */
    {
      id: "chem_exam_10",
      level: 4,
      sourceBadge: "HSG Quốc Gia VChO",
      title: "Đề Thi Số 10 (Cấp 4): Kỳ Thi Chọn Học Sinh Giỏi Quốc Gia Hóa Học (VChO)",
      subtitle: "Từ tính phức chất Ni(II) theo CFT, phổ hồng ngoại IR đime axit cacboxylic, động học bậc 2, lập thể Haworth & metyl hóa cacbohidrat, điện phân Faraday, độ tan ion chung Ksp, thủy phân peptit và pin Nernst.",
      description: "Mô phỏng tinh hoa 2 ngày thi VChO: Pin điện hóa Nernst điện cực Pt, cân bằng ion chung Ksp, thủy phân peptit mạch nhánh, trường tinh thể phức chất, động học bậc 2 và giải phổ hữu cơ.",
      durationMinutes: 90,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "atom",
          topicId: 401,
          subExam: 2,
          sourceTag: "VChO Cấu Tạo Chất",
          promptHtml: `Xét bốn phức chất của Niken(II) (với <code>Ni</code> có <code>Z = 28</code>, ion <code>Ni²⁺</code> có cấu hình <code>[Ar] 3d⁸</code>): (1) <code>[Ni(H₂O)₆]²⁺</code> (bát diện), (2) <code>[Ni(NH₃)₆]²⁺</code> (bát diện), (3) <code>[NiCl₄]²⁻</code> (tứ diện) và (4) <code>[Ni(CN)₄]²⁻</code> (vuông phẳng, phối tử trường mạnh). Phức chất duy nhất có tính <b>nghịch từ</b> (số electron độc thân <code>n = 0</code>) là:`,
          options: [
            { key: "A", html: `<code>[Ni(H₂O)₆]²⁺</code>` },
            { key: "B", html: `<code>[Ni(NH₃)₆]²⁺</code>` },
            { key: "C", html: `<code>[NiCl₄]²⁻</code>` },
            { key: "D", html: `<code>[Ni(CN)₄]²⁻</code>` }
          ],
          correctOption: "D",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Ion trung tâm <code>Ni²⁺</code> (<code>Z = 28</code>, mất 2e ở <code>4s²</code>) có cấu hình phân lớp <code>3d⁸</code>. Theo <b>Thuyết Trường Tinh Thể (CFT)</b>, từ tính của phức chất <code>3d⁸</code> phụ thuộc quyết định vào đối xứng hình học của trường phối tử tách mức năng lượng 5 obitan <code>3d</code>:</p><div class="math-block">• <b>Trường bát diện (<code>O<sub>h</sub></code>, số phối trí 6):</b> Tách thành 3 obitan thấp <code>t₂g</code> (chứa tối đa <code>6e</code>) và 2 obitan cao <code>e<sub>g</sub></code> (chứa <code>2e</code> còn lại) ⇒ Mọi phức bát diện <code>3d⁸</code> <b>bắt buộc</b> có cấu hình <code>t₂g⁶ e<sub>g</sub>²</code> với <b><code>n = 2</code> e độc thân</b> (thuận từ)!<br/>• <b>Trường tứ diện (<code>T<sub>d</sub></code>, trường yếu):</b> <code>e⁴ t₂⁴</code> ⇒ có <b><code>n = 2</code> e độc thân</b> trên mức <code>t₂</code> (thuận từ).<br/>• <b>Trường vuông phẳng (<code>D<sub>4h</sub></code>, phối tử trường mạnh <code>CN⁻</code>):</b> Obitan <code>d<sub>x²−y²</sub></code> bị đẩy vọt lên rất cao (<code>Δ<sub>sp</sub> &gt; P</code>), ép cả 8 electron ghép thành 4 cặp trong 4 obitan thấp (lai hóa <code>dsp²</code>) ⇒ <b><code>n = 0</code> e độc thân (nghịch từ)!</b></div><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Phức bát diện <code>[Ni(H₂O)₆]²⁺</code> có cấu hình <code>t₂g⁶ e<sub>g</sub>²</code>; theo quy tắc Hund, 2 electron trên hai obitan suy biến <code>d<sub>z²</sub></code> và <code>d<sub>x²−y²</sub></code> của mức <code>e<sub>g</sub></code> đứng độc thân song song (<code>n = 2</code>, thuận từ, <code>μ ≈ 2.83 BM</code>).</li><li><b>Phương án B (SAI):</b> Đây là bẫy CFT rất hay gặp: dù <code>NH₃</code> mạnh hơn <code>H₂O</code> trong dãy phổ hóa học, nhưng trong hình học <b>bát diện</b> <code>[Ni(NH₃)₆]²⁺</code> mức <code>e<sub>g</sub></code> vẫn có 2 obitan ngang năng lượng nhau chứa 2 electron, nên không tồn tại khái niệm "spin thấp" cho bát diện <code>d⁸</code> — phức vẫn có <code>n = 2</code> electron độc thân (thuận từ)!</li><li><b>Phương án C (SAI):</b> Phức tứ diện <code>[NiCl₄]²⁻</code> có năng lượng tách nhỏ (<code>Δ<sub>t</sub> ≈ (4/9)Δ<sub>o</sub></code>) với cấu hình <code>e⁴ t₂⁴</code> (3 obitan <code>t₂</code> chứa 4e gồm 1 cặp và 2 electron độc thân), nên vẫn có tính thuận từ (<code>n = 2</code>).</li><li><b>Phương án D (ĐÚNG):</b> Ion xianua <code>CN⁻</code> là phối tử nhận <code>π</code> trường cực mạnh ép phức 4 phối tử <code>[Ni(CN)₄]²⁻</code> nhận hình học <b>vuông phẳng</b> (<code>dsp²</code>), làm toàn bộ 8 electron <code>3d</code> ghép đôi hoàn toàn (<code>n = 0</code>), là phức duy nhất <b>nghịch từ</b>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "lab",
          topicId: 406,
          subExam: 1,
          sourceTag: "VChO Phổ Học",
          promptHtml: `Ba hợp chất thơm đồng phân cấu tạo có cùng công thức phân tử <code>C₈H₈O₂</code> gồm: (X) <i>axit phenylaxetic</i> (<code>C₆H₅–CH₂–COOH</code>), (Y) <i>metyl benzoat</i> (<code>C₆H₅–COOCH₃</code>) và (Z) <i>4-hiđroxiaxetophenon</i> (<code>HO–C₆H₄–COCH₃</code>). Hợp chất cho dải hấp thụ rất rộng, trải dài từ <code>2500 cm⁻¹</code> đến <code>3300 cm⁻¹</code> chồng lấp lên đỉnh <code>C–H</code> trên phổ hồng ngoại <b>IR</b> là:`,
          options: [
            { key: "A", html: `Chỉ chất (X) <i>axit phenylaxetic</i>` },
            { key: "B", html: `Chỉ chất (Y) <i>metyl benzoat</i>` },
            { key: "C", html: `Chỉ chất (Z) <i>4-hiđroxiaxetophenon</i>` },
            { key: "D", html: `Cả hai chất (Y) và (Z)` }
          ],
          correctOption: "A",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Trên phổ hồng ngoại <b>IR</b>, vị trí và hình dạng dải hấp thụ dao động hóa trị <code>ν(O–H)</code> là chỉ dấu cấu trúc sắc bén nhất để phân biệt các nhóm chức chứa oxy đồng phân của <code>C₈H₈O₂</code> (<code>M = 8 × 12.0 + 8 × 1.0 + 2 × 16.0 = 136.0 g/mol</code>, độ bất bão hòa <code>DBE = 8 + 1 − 8 ÷ 2 = 5</code> gồm <code>1</code> vòng benzen <code>DBE = 4</code> và <code>1</code> liên kết đôi <code>C=O</code>):</p><div class="math-block">• <b>Axit cacboxylic (X) <code>C₆H₅CH₂COOH</code>:</b> Tạo <b>đime vòng 8 cạnh</b> bền vững qua 2 liên kết hiđro <code>C=O···H–O</code> cực mạnh ⇒ làm yếu liên kết <code>O–H</code> và mở rộng anharmonic thành dải hấp thụ <b>cực rộng từ <code>2500</code> đến <code>3300 cm<sup>−1</sup></code></b> đè trùm lên cụm đỉnh <code>ν(C–H)</code> (<code>2850–3080 cm<sup>−1</sup></code>)!<br/>• <b>Este (Y) <code>C₆H₅COOCH₃</code>:</b> Không có liên kết <code>O–H</code> (vùng trên <code>3100 cm<sup>−1</sup></code> hoàn toàn trống).<br/>• <b>Phenol – xeton (Z) <code>HO–C₆H₄–COCH₃</code>:</b> Nhóm <code>O–H</code> phenol hấp thụ ở vùng số sóng <b>cao hơn hẳn: <code>3200–3550 cm<sup>−1</sup></code></b>, tách biệt phía bên trái đỉnh <code>C–H</code> thơm (<code>~3050 cm<sup>−1</sup></code>), không kéo xuống tới <code>2500 cm<sup>−1</sup></code>.</div><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Chỉ riêng axit cacboxylic <i>axit phenylaxetic</i> (X) mới sở hữu dải hấp thụ rộng đặc trưng hình "râu rồng" trải suốt <code>2500–3300 cm<sup>−1</sup></code> chồng lấp lên vùng dao động <code>C–H</code>.</li><li><b>Phương án B (SAI):</b> Phân tử este <i>metyl benzoat</i> (Y) hoàn toàn không chứa nhóm hiđroxyl <code>–OH</code> nào nên không thể có dải hấp thụ <code>O–H</code> (chỉ có <code>ν(C–H)</code> hẹp quanh <code>2950–3070 cm<sup>−1</sup></code> và <code>ν(C=O)</code> sắc nét ở <code>~1720 cm<sup>−1</sup></code>).</li><li><b>Phương án C (SAI):</b> Chất (Z) <i>4-hiđroxiaxetophenon</i> tuy có cả nhóm <code>–OH</code> phenol và nhóm <code>C=O</code> xeton nhưng ở vị trí <i>para</i> không tạo được đime vòng 8 cạnh kiểu axit cacboxylic; dải <code>ν(O–H)</code> phenol của nó nằm ở <code>3200–3550 cm<sup>−1</sup></code> chứ không trải xuống vùng <code>2500–2900 cm<sup>−1</sup></code>.</li><li><b>Phương án D (SAI):</b> Cả hai chất (Y) và (Z) đều không phải axit cacboxylic nên không chất nào cho dải <code>2500–3300 cm<sup>−1</sup></code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "phys",
          topicId: 403,
          subExam: 2,
          sourceTag: "VChO Động Học",
          promptHtml: `Phản ứng phân hủy chất <code>A</code> ở nhiệt độ không đổi chỉ có một chất tham gia. Thí nghiệm đo được: khi nồng độ đầu <code>[A]₀ = 0.40 M</code> thì chu kỳ bán hủy là <code>t₁/₂ = 100 s</code>; khi giảm nồng độ đầu xuống <code>[A]₀ = 0.20 M</code> ở cùng nhiệt độ thì chu kỳ bán hủy tăng lên thành <code>t₁/₂ = 200 s</code>. Bậc động học của phản ứng và giá trị hằng số tốc độ <code>k</code> lần lượt là:`,
          options: [
            { key: "A", html: `Bậc 1 và <code>k = 6.93 × 10⁻³ s⁻¹</code>` },
            { key: "B", html: `Bậc 2 và <code>k = 0.025 L/(mol·s)</code>` },
            { key: "C", html: `Bậc 0 và <code>k = 2.0 × 10⁻³ mol/(L·s)</code>` },
            { key: "D", html: `Bậc 2 và <code>k = 0.040 L/(mol·s)</code>` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Đối chiếu quy luật phụ thuộc của chu kỳ bán hủy <code>t₁/₂</code> vào nồng độ ban đầu <code>[A]₀</code> cho các bậc động học cơ bản của phản ứng một chất <code>A ⟶ Sản phẩm</code> ở nhiệt độ không đổi:</p><div class="math-block">• Bậc 0: <code>t₁/₂</code> = ${frac("[A]₀", "2k")} (tỉ lệ thuận với <code>[A]₀</code>) &nbsp;;&nbsp; • Bậc 1: <code>t₁/₂</code> = ${frac("ln 2", "k")} (không phụ thuộc <code>[A]₀</code>)<br/>• Bậc 2: ${frac("1", "[A]<sub>t</sub>")} − ${frac("1", "[A]₀")} = <code>k · t</code> &nbsp;⇒&nbsp; <code>t₁/₂</code> = ${frac("1", "k · [A]₀")} &nbsp;⇔&nbsp; <code>k · [A]₀ · t₁/₂ = 1</code> (tỉ lệ nghịch với <code>[A]₀</code>!)</div><p>Kiểm tra dữ liệu thực nghiệm: khi <code>[A]₀</code> giảm đi <code>2</code> lần (từ <code>0.40 M</code> xuống <code>0.20 M</code>) thì <code>t₁/₂</code> tăng lên đúng <code>2</code> lần (từ <code>100 s</code> lên <code>200 s</code>), tức tích số <code>[A]₀ · t₁/₂ = 0.40 × 100 = 0.20 × 200 = 40.0 M·s</code> là bất biến! Vậy phản ứng tuân theo động học <b>bậc 2</b> với hằng số tốc độ <code>k = 1 ÷ 40.0 = 0.025 L/(mol·s)</code>.</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Nếu phản ứng là bậc 1 thì <code>t₁/₂</code> phải giữ nguyên bằng <code>100 s</code> ở mọi nồng độ đầu chứ không thể tăng lên <code>200 s</code>; con số <code>6.93 × 10<sup>−3</sup> s<sup>−1</sup></code> là do áp máy móc <code>ln 2 ÷ 100</code> mà phớt lờ thí nghiệm thứ hai.</li><li><b>Phương án B (ĐÚNG):</b> Xác định chuẩn xác phản ứng <b>bậc 2</b> và tính đúng hằng số tốc độ kèm đơn vị thứ nguyên bậc 2: <code>k = 1 ÷ (0.40 M × 100 s) = 0.025 L/(mol·s)</code>.</li><li><b>Phương án C (SAI):</b> Nếu phản ứng là bậc 0 thì <code>t₁/₂ = [A]₀ ÷ (2k)</code> tỉ lệ thuận với <code>[A]₀</code>, nên khi giảm nồng độ đầu một nửa thì <code>t₁/₂</code> phải giảm một nửa xuống <code>50 s</code> (ngược chiều thực nghiệm).</li><li><b>Phương án D (SAI):</b> Nhận diện đúng phản ứng bậc 2 nhưng mắc lỗi tính nhẩm nghịch đảo <code>1 ÷ 40.0</code> thành <code>0.040</code> thay vì giá trị đúng <code>0.025 L/(mol·s)</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "org",
          topicId: 405,
          subExam: 2,
          sourceTag: "VChO Cacbohidrat",
          promptHtml: `Xét cấu trúc vòng Haworth và tính chất hóa học của các cacbohidrat thông dụng: D-glucozơ, mantozơ (<code>α-Glc-(1→4)-Glc</code>) và saccarozơ (<code>α-Glc-(1→2)-β-Fru</code>). Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Trong dung dịch nước, cả D-glucozơ và mantozơ đều có hiện tượng <b>quay hỗ biến</b> (<i>mutarotation</i>) và đều cho kết tủa đỏ gạch <code>Cu₂O</code> khi đun nóng với thuốc thử Fehling / Tollens.`, isTrue: true },
            { html: `Phân tử saccarozơ không có tính khử và không có hiện tượng quay hỗ biến vì cả hai cacbon anome (<code>C1</code> của glucozơ và <code>C2</code> của fructozơ) đều đã bị khóa vào liên kết glicozit.`, isTrue: true },
            { html: `Khi metyl hóa hoàn toàn D-glucopiranozơ bằng <code>CH₃I / Ag₂O</code> dư rồi đun thủy phân sản phẩm trong dung dịch <code>HCl</code> loãng, toàn bộ cả 5 nhóm <code>–OCH₃</code> đều bị cắt trở lại thành D-glucozơ ban đầu.`, isTrue: false },
            { html: `Hai đồng phân <code>α-D-glucopiranozơ</code> và <code>β-D-glucopiranozơ</code> là một cặp đối quang (<i>enantiomers</i>) của nhau.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Phân biệt rạch ròi 3 trạng thái hóa học của nhóm chức oxy trên khung vòng Haworth của cacbohidrat:</p><div class="math-block">1) <b>Nhóm <code>–OH</code> hemiacetal tự do ở <code>C<sub>anome</sub></code></b> (có ở D-glucozơ tại <code>C1</code> và ở gốc glucozơ thứ hai của mantozơ): mở vòng thuận nghịch trong nước <code>α ⇌ dạng anđehit hở ⇌ β</code> ⇒ <b>có quay hỗ biến &amp; có tính khử</b>.<br/>2) <b>Liên kết axetal / ketal glicozit</b> (khóa cả <code>C1(Glc)–O–C2(Fru)</code> ở saccarozơ; hoặc nhóm <code>–OCH₃</code> ở <code>C1</code> sau metyl hóa): bền trong môi trường trung tính/kiềm (không mở vòng), nhưng <b>bị thủy phân trong axit <code>HCl</code> loãng</b>.<br/>3) <b>Liên kết ete thường <code>R–O–CH₃</code></b> (tại các nhóm <code>–OH</code> ancol <code>C2, C3, C4, C6</code> sau metyl hóa): cực bền, <b>không bị thủy phân</b> trong <code>HCl</code> loãng!</div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Trong nước, cả D-glucozơ và mantozơ (<code>α-D-Glc-(1→4)-D-Glc</code>, vẫn còn nguyên một đầu hemiacetal tự do ở gốc glucozơ bên phải) đều thiết lập cân bằng mở vòng qua dạng anđehit trung gian, nên đều biểu hiện hiện tượng <b>quay hỗ biến</b> (<i>mutarotation</i>) và đều khử thuốc thử Fehling khi đun nóng tạo kết tủa đỏ gạch <code>Cu₂O↓</code> (cũng như tráng gương với Tollens).</li><li><b>b) [ĐÚNG]:</b> Saccarozơ được tạo thành do nhóm <code>–OH</code> anome <code>C1</code> của <code>α-D-glucozơ</code> ngưng tụ trực tiếp với nhóm <code>–OH</code> anome <code>C2</code> của <code>β-D-fructozơ</code>; vì không còn bất kỳ tâm hemiacetal/hemiketal tự do nào để mở vòng nên saccarozơ không có tính khử và không quay hỗ biến.</li><li><b>c) [SAI]:</b> Metyl hóa hoàn toàn D-glucopiranozơ bằng <code>CH₃I / Ag₂O</code> dư tạo ra <i>metyl 2,3,4,6-tetra-O-metyl-D-glucopiranozit</i>. Khi đun thủy phân chất này trong <code>HCl</code> loãng, <b>chỉ duy nhất 1 nhóm <code>–OCH₃</code> ở vị trí anome <code>C1</code></b> (bản chất là liên kết axetal) bị cắt thành <code>–OH</code>, còn 4 nhóm <code>–OCH₃</code> ở <code>C2, C3, C4, C6</code> là <b>liên kết ete thường</b> hoàn toàn không bị cắt! Sản phẩm thực tế thu được là <b><i>2,3,4,6-tetra-O-metyl-D-glucozơ</i></b> chứ không phải D-glucozơ ban đầu.</li><li><b>d) [SAI]:</b> Phân tử <code>D-glucopiranozơ</code> có <code>5</code> nguyên tử cacbon bất đối (<code>C1, C2, C3, C4, C5</code>). Hai đồng phân <code>α-D</code> và <code>β-D</code> chỉ đối nghịch cấu hình tại <b>duy nhất tâm <code>C1</code></b> trong khi giữ nguyên cấu hình tại cả 4 tâm <code>C2, C3, C4, C5</code> (cặp đối quang thực sự phải nghịch đảo tất cả 5 tâm thành dẫn xuất họ <code>L-</code>!). Do đó chúng là một cặp <b>đồng phân đia</b> (<i>diastereomers</i>, cụ thể là cặp <b>anome / epime tại <code>C1</code></b>), không phải đối quang!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "phys",
          topicId: 402,
          subExam: 2,
          sourceTag: "VChO Điện Phân",
          promptHtml: `Điện phân dung dịch chứa đồng thời <code>0.10 mol Cu(NO₃)₂</code> và <code>0.10 mol AgNO₃</code> bằng dòng điện một chiều cường độ <code>I = 2.00 A</code> không đổi với hai điện cực bạch kim (<code>Pt</code>) trơ trong thời gian <code>t = 9650 giây</code> (hiệu suất <code>100%</code>, <code>F = 96500 C/mol</code>). Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Tổng số mol electron đã trao đổi qua mỗi điện cực là <code>0.20 mol</code>.`, isTrue: true },
            { html: `Tại catot, ion <code>Ag⁺</code> có tính oxi hóa mạnh hơn <code>Cu²⁺</code> nên <code>0.10 mol Ag⁺</code> bị khử hết trước (nhận <code>0.10 mol e</code>), sau đó đến <code>0.05 mol Cu²⁺</code> bị khử tạo <code>0.05 mol Cu</code>.`, isTrue: true },
            { html: `Tổng khối lượng kim loại bám lên bề mặt catot sau <code>9650 giây</code> là <code>14.0 g</code> (cho <code>Ag = 108, Cu = 64</code>).`, isTrue: true },
            { html: `Tại anot, ion <code>NO₃⁻</code> bị oxi hóa giải phóng khí <code>NO₂</code> màu nâu đỏ nên <code>pH</code> của dung dịch không thay đổi.`, isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Áp dụng Định luật Faraday tính tổng lượng điện tích chuyển thành số mol electron trao đổi tại mỗi điện cực bạch kim (<code>Pt</code>) trơ sau <code>t = 9650 s</code> với <code>I = 2.00 A</code>, và xét thứ tự phóng điện theo thế khử chuẩn (<code>E°(Ag⁺/Ag) = +0.80 V &gt; E°(Cu²⁺/Cu) = +0.34 V &gt; E°(2H₂O/H₂)</code>):</p><div class="math-block"><code>n<sub>e</sub></code> = ${frac("I · t", "F")} = ${frac("2.00 A × 9650 s", "96500 C/mol")} = <code>0.200 mol</code><br/>• <b>Catot (−):</b> (1) <code>Ag⁺ + 1e ⟶ Ag↓</code> (<code>0.10 mol Ag⁺</code> nhận <code>0.10 mol e</code>) ; (2) <code>Cu²⁺ + 2e ⟶ Cu↓</code> (nhận <code>0.10 mol e</code> còn lại ⇒ tạo <code>0.05 mol Cu</code>).<br/>• <b>Anot (+):</b> <code>NO₃⁻</code> không điện phân; nước bị oxi hóa: <code>2H₂O ⟶ O₂↑ + 4H⁺ + 4e</code> (tạo <code>0.05 mol O₂↑</code> và <code>0.20 mol H⁺</code>).</div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Thay số vào công thức Faraday: <code>n<sub>e</sub> = (2.00 × 9650) ÷ 96500 = 19300 ÷ 96500 = 0.200 mol</code> electron đi qua mỗi điện cực.</li><li><b>b) [ĐÚNG]:</b> Tại catot, <code>Ag⁺</code> có tính oxi hóa mạnh hơn hẳn <code>Cu²⁺</code> nên toàn bộ <code>0.10 mol Ag⁺</code> bị khử hết trước (tiêu thụ <code>0.10 mol e</code>). Lượng electron còn lại là <code>0.20 − 0.10 = 0.10 mol e</code> tiếp tục khử <code>Cu²⁺</code> tạo ra <code>0.10 ÷ 2 = 0.05 mol Cu</code> (trong dung dịch vẫn còn dư <code>0.05 mol Cu²⁺</code> nên nước chưa bị khử ở catot).</li><li><b>c) [ĐÚNG]:</b> Theo hai phương trình điện phân nối tiếp <code>4AgNO₃ + 2H₂O</code> ${rxn("đpdd")} <code>4Ag↓ + O₂↑ + 4HNO₃</code> và <code>2Cu(NO₃)₂ + 2H₂O</code> ${rxn("đpdd")} <code>2Cu↓ + O₂↑ + 4HNO₃</code>, tổng khối lượng hai kim loại bám trên catot là <code>m<sub>KL</sub> = m(Ag) + m(Cu) = 0.10 × 108 + 0.05 × 64 = 10.8 + 3.2 = 14.0 g</code> (kèm <code>0.05 mol O₂↑</code> nặng <code>0.05 × 32 = 1.6 g</code> thoát ở anot, làm khối lượng dung dịch giảm tổng cộng <code>14.0 + 1.6 = 15.6 g</code>).</li><li><b>d) [SAI]:</b> Trong ion <code>NO₃⁻</code>, nitơ đã ở mức số oxi hóa cực đại <code>+5</code> nên <b>không thể bị oxi hóa thêm ở anot</b> (và cũng không sinh khí <code>NO₂</code> nâu đỏ!). Thực tế tại anot trơ, phân tử nước bị oxi hóa theo phương trình <code>2H₂O ⟶ O₂↑ + 4H⁺ + 4e</code>, giải phóng <code>0.05 mol</code> khí <code>O₂</code> không màu và sinh ra <b><code>0.20 mol H⁺</code></b> (tạo axit mạnh <code>HNO₃</code>) làm <b><code>pH</code> của dung dịch giảm mạnh</b>!</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "analyt",
          topicId: 404,
          subExam: 1,
          sourceTag: "VChO Phân Tích",
          unit: "μM",
          acceptedAnswers: ["3","3.0","3,0"],
          tolerance: {"value":3,"relTol":0.008,"absTol":0.05},
          placeholder: "Nhập độ tan S theo μM (VD: 3.0)...",
          promptHtml: `Ở <code>25 °C</code>, bạc cromat <code>Ag₂CrO₄</code> có tích số tan <code>K<sub>sp</sub> = 1.08 × 10⁻¹²</code>. Tính độ tan mol cân bằng <code>S</code> của <code>Ag₂CrO₄</code> trong dung dịch kali cromat <code>K₂CrO₄ 0.0300 M</code> (bỏ qua sự proton hóa rất nhỏ của <code>CrO₄²⁻</code> trong môi trường kiềm nhẹ của muối cromat; tính theo đơn vị <code>μM</code> với <code>1 μM = 10⁻⁶ mol/L</code>).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Ở <code>25 °C</code>, tích số tan của kết tủa đỏ gạch bạc cromat là <code>K<sub>sp</sub>(Ag₂CrO₄) = 1.08 × 10<sup>−12</sup></code>. Dung dịch nền chứa muối tan mạnh <code>K₂CrO₄ 0.0300 M</code> điện li hoàn toàn cung cấp nồng độ ion chung ban đầu <code>[CrO₄²⁻]₀ = 0.0300 M</code>. Gọi <code>S</code> (đơn vị <code>M = mol/L</code>) là độ tan mol cân bằng của <code>Ag₂CrO₄</code>, sau khi giải xong quy đổi sang micromol/lít theo hệ số <code>1 M = 10⁶ μM</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Thiết lập cân bằng hòa tan dị thể của muối dạng <code>A₂B</code> trong dung dịch đã có sẵn ion chung <code>CrO₄²⁻</code> và viết biểu thức tích số tan:</p><div class="math-block"><code>Ag₂CrO₄(r)</code> ${eqRxn("")} <code>2Ag⁺(aq) + CrO₄²⁻(aq)</code> &nbsp;⇒&nbsp; Cân bằng: <code>[Ag⁺] = 2S</code> ; <code>[CrO₄²⁻] = 0.0300 + S</code><br/><code>K<sub>sp</sub> = [Ag⁺]² · [CrO₄²⁻] = (2S)² · (0.0300 + S) = 1.08 × 10<sup>−12</sup></code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Do <code>K<sub>sp</sub> = 1.08 × 10<sup>−12</sup></code> rất nhỏ và hiệu ứng ion chung kìm hãm mạnh sự hòa tan, ta áp dụng phép gần đúng chuẩn <code>S ≪ 0.0300 M ⇒ 0.0300 + S ≈ 0.0300 M</code>:</p><div class="math-block"><code>4S² × 0.0300 = 1.08 × 10<sup>−12</sup></code> &nbsp;⇔&nbsp; <code>0.1200 · S² = 1.08 × 10<sup>−12</sup></code> &nbsp;⇒&nbsp; <code>S²</code> = ${frac("1.08 × 10⁻¹²", "0.1200")} = <code>9.00 × 10<sup>−12</sup></code><br/><code>S = √(9.00 × 10<sup>−12</sup>) = 3.00 × 10<sup>−6</sup> M</code> = <b>3.0 μM</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm tra điều kiện gần đúng: sai số tương đối <code>S ÷ 0.0300 = (3.00 × 10<sup>−6</sup>) ÷ 0.0300 = 1.0 × 10<sup>−4</sup> = 0.01% ≪ 5%</code> (phép gần đúng chính xác tuyệt đối!). So với độ tan trong nước nguyên chất <code>S₀ = ∛(K<sub>sp</sub> ÷ 4) = 64.6 μM</code>, ion chung <code>CrO₄²⁻ 0.0300 M</code> đã ép độ tan giảm đi hơn 21 lần. <i>Bẫy thường gặp:</i> Quên hệ số <code>2</code> trong nồng độ bạc <code>[Ag⁺] = 2S</code> (viết nhầm <code>S² × 0.0300 = 1.08 × 10<sup>−12</sup></code> dẫn đến đáp số sai gấp đôi <code>S = 6.0 μM</code>).</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "org",
          topicId: 405,
          subExam: 3,
          sourceTag: "VChO Ngày 2",
          unit: "g",
          acceptedAnswers: ["121.9","121.90","121,9","121,90"],
          tolerance: {"value":121.9,"relTol":0.003,"absTol":0.15},
          placeholder: "Nhập khối lượng muối clorua khan...",
          promptHtml: `Thủy phân hoàn toàn <code>0.200 mol</code> tetrapeptit mạch hở <code>Gly–Ala–Val–Lys</code> (trong đó <code>Lys</code> có <b><code>2</code> nhóm <code>–NH₂</code></b> và <code>1</code> nhóm <code>–COOH</code>; phân tử khối các amino axit: <code>Gly = 75.0, Ala = 89.0, Val = 117.0, Lys = 146.0</code>) bằng lượng vừa đủ dung dịch axit <code>HCl</code> đun nóng. Cô cạn dung dịch sau phản ứng thu được <code>m gam</code> hỗn hợp muối amoni clorua khan. Cho <code>H = 1.0, O = 16.0, Cl = 35.5</code>. Tính giá trị của <code>m</code> (theo đơn vị <code>g</code>).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Số mol tetrapeptit mạch hở <code>X = Gly–Ala–Val–Lys</code> đem thủy phân là <code>n<sub>X</sub> = 0.200 mol</code>. Tính khối lượng mol của tetrapeptit <code>X</code> (được ghép từ <code>4</code> gốc amino axit bằng cách tách đi <code>4 − 1 = 3</code> phân tử <code>H₂O</code> tạo <code>3</code> liên kết peptit): <code>M<sub>X</sub> = 75.0 + 89.0 + 117.0 + 146.0 − 3 × 18.0 = 427.0 − 54.0 = 373.0 g/mol</code>, suy ra khối lượng peptit ban đầu <code>m<sub>X</sub> = 0.200 × 373.0 = 74.60 g</code>. Biết <code>M(H₂O) = 2 × 1.0 + 16.0 = 18.0 g/mol</code> và <code>M(HCl) = 1.0 + 35.5 = 36.5 g/mol</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Khi thủy phân hoàn toàn trong <code>HCl</code> vừa đủ: cứ <code>1</code> phân tử tetrapeptit cần cộng <code>3</code> phân tử <code>H₂O</code> để cắt đứt <code>3</code> liên kết peptit <code>–CO–NH–</code>. Sau khi giải phóng 4 amino axit, đếm tổng số nhóm bazơ <code>–NH₂</code>: <code>Gly</code> có <code>1</code>, <code>Ala</code> có <code>1</code>, <code>Val</code> có <code>1</code>, riêng <b><code>Lys</code> có <code>2</code> nhóm <code>–NH₂</code></b>, tổng cộng có <b><code>5</code> nhóm <code>–NH₂</code></b> cộng trực tiếp với <code>5</code> phân tử <code>HCl</code> tạo muối <code>–NH₃⁺Cl⁻</code> (không tách nước!):</p><div class="math-block"><code>Gly–Ala–Val–Lys + 3H₂O + 5HCl</code> ${rxn("t°")} <code>Gly·HCl + Ala·HCl + Val·HCl + Lys·2HCl</code><br/>Bảo toàn khối lượng: &nbsp; <code>m<sub>muối</sub> = m<sub>X</sub> + m(H₂O pư) + m(HCl pư)</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Tính số mol <code>H₂O</code> và số mol <code>HCl</code> phản ứng tương ứng với <code>0.200 mol</code> peptit rồi cộng bảo toàn khối lượng:</p><div class="math-block"><code>n(H₂O) = 3 × 0.200 = 0.600 mol</code> &nbsp;;&nbsp; <code>n(HCl) = 5 × 0.200 = 1.000 mol</code><br/><code>m<sub>muối</sub> = 74.60 + 0.600 × 18.0 + 1.000 × 36.5 = 74.60 + 10.80 + 36.50</code> = <b>121.9 g</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm chứng độc lập bằng tổng khối lượng 4 muối clorua riêng rẽ (mỗi muối <code>0.200 mol</code>): <code>m = 0.200 × [(75.0 + 36.5) + (89.0 + 36.5) + (117.0 + 36.5) + (146.0 + 2 × 36.5)] = 0.200 × (111.5 + 125.5 + 153.5 + 219.0) = 0.200 × 609.5 = 121.90 g</code> (khớp 100%!). <i>Bẫy thường gặp:</i> (1) Quên nhóm <code>ε-NH₂</code> ở mạch nhánh của <code>Lys</code> nên chỉ nhân <code>4 HCl</code> thay vì <code>5 HCl</code> (ra đáp số sai <code>114.6 g</code>); (2) Trừ nhầm nước như khi thủy phân bằng <code>NaOH</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "phys",
          topicId: 402,
          subExam: 1,
          sourceTag: "VChO Ngày 1",
          unit: "V",
          acceptedAnswers: ["0.549","0,549"],
          tolerance: {"value":0.549,"relTol":0.004,"absTol":0.003},
          placeholder: "Nhập sức điện động E(pin) (VD: 0.549)...",
          promptHtml: `Thiết lập một pin điện hóa ở <code>25 °C</code> (với hệ số Nernst <code>(R·T ÷ F)·ln 10 = 0.0592 V</code>) có sơ đồ: <code>(−) Cu(r) | Cu²⁺ (0.0100 M) || Fe³⁺ (0.200 M), Fe²⁺ (0.0200 M) | Pt (+)</code>. Cho thế khử chuẩn ở <code>25 °C</code>: <code>E°(Cu²⁺/Cu) = +0.340 V</code> và <code>E°(Fe³⁺/Fe²⁺) = +0.771 V</code>. Tính sức điện động <code>E<sub>pin</sub></code> của pin trên (theo đơn vị <code>V</code>, làm tròn đến 3 chữ số thập phân).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Từ sơ đồ pin điện hóa IUPAC ở <code>25 °C</code> (<code>298.15 K</code>, hằng số Nernst <code>0.0592 V</code>): cực âm (anot, bên trái) là bán pin <code>Cu(r) | Cu²⁺</code> với nồng độ <code>[Cu²⁺] = 0.0100 M = 1.00 × 10<sup>−2</sup> M</code> và <code>E°(Cu²⁺/Cu) = +0.340 V</code>; cực dương (catot, bên phải, điện cực trơ <code>Pt</code>) là cặp oxi hóa – khử liên hợp <code>Fe³⁺/Fe²⁺</code> với <code>[Fe³⁺] = 0.200 M</code>, <code>[Fe²⁺] = 0.0200 M</code> và <code>E°(Fe³⁺/Fe²⁺) = +0.771 V</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Thiết lập phản ứng tổng cộng tự diễn biến trong pin với số electron trao đổi <code>n = 2</code>, tính sức điện động chuẩn <code>E°<sub>pin</sub></code> và viết phương trình <b>Nernst</b> toàn pin:</p><div class="math-block"><code>Cu(r) + 2Fe³⁺(aq) ⟶ Cu²⁺(aq) + 2Fe²⁺(aq)</code> &nbsp; (<code>n = 2</code>) &nbsp;;&nbsp; <code>E°<sub>pin</sub> = E°(+) − E°(−) = 0.771 − 0.340 = +0.431 V</code><br/><code>E<sub>pin</sub> = E°<sub>pin</sub></code> − ${frac("0.0592", "n")} · <code>log₁₀ Q</code> &nbsp; với &nbsp; <code>Q</code> = ${frac("[Cu²⁺] · [Fe²⁺]²", "[Fe³⁺]²")}</div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Tính thương số phản ứng <code>Q</code> (lưu ý chất rắn <code>Cu(r)</code> có hoạt độ bằng <code>1</code>, còn <code>[Fe²⁺]</code> và <code>[Fe³⁺]</code> đều mang số mũ hệ số cân bằng là <code>2</code>!) rồi thay vào phương trình Nernst:</p><div class="math-block"><code>Q</code> = 0.0100 × ${frac("(0.0200)²", "(0.200)²")} = <code>1.00 × 10<sup>−2</sup> × (0.100)² = 1.00 × 10<sup>−4</sup></code> &nbsp;⇒&nbsp; <code>log₁₀ Q = −4.000</code><br/><code>E<sub>pin</sub></code> = 0.431 − ${frac("0.0592", "2")} × (−4.000) = <code>0.431 − 0.0296 × (−4.000) = 0.431 + 0.1184 = 0.5494 V</code> ≈ <b>0.549 V</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm chứng độc lập bằng cách tính riêng thế từng điện cực trước rồi trừ nhau: <code>E(+) = 0.771 + (0.0592 ÷ 1) · log₁₀(0.200 ÷ 0.0200) = 0.771 + 0.0592 = +0.8302 V</code>; <code>E(−) = 0.340 + (0.0592 ÷ 2) · log₁₀(0.0100) = 0.340 − 0.0592 = +0.2808 V</code>; hiệu thế <code>E<sub>pin</sub> = 0.8302 − 0.2808 = +0.5494 V ≈ 0.549 V</code> (khớp đến chữ số thập phân thứ 4!). <i>Bẫy thường gặp:</i> (1) Quên bình phương tỉ số <code>([Fe²⁺] ÷ [Fe³⁺])²</code> trong <code>Q</code> khi lấy <code>n = 2</code> (dẫn tới <code>0.520 V</code>); (2) Nhân hệ số <code>2</code> vào <code>E°(Fe³⁺/Fe²⁺)</code> (thế điện cực là đại lượng cường độ, tuyệt đối không nhân hệ số phương trình!).</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 11 (CẤP 4 QUỐC TẾ — LỚP 11–12): CH SÉC • BA LAN • BALTIC–BẮC ÂU (BChO) • IBERO-AMERICA (OIAQ)
       ---------------------------------------------------------------------- */
    {
      id: "chem_exam_11",
      level: 4,
      sourceBadge: "Chemická olympiáda Séc • Olimpiada Chemiczna Ba Lan • BChO • OIAQ",
      title: "Đề Thi Số 11 (Cấp 4 Quốc Tế): Tinh Hoa Lục Địa Âu (CH Séc, Ba Lan, Baltic–Bắc Âu) & Ibero-America (OIAQ)",
      subtitle: "Đóng vòng Diels–Alder [4+2], Robinson & tổng hợp hội tụ, phổ cộng hưởng từ ¹H/¹³C-NMR (qNMR, cây tách vạch J, Keto–Enol), phổ MS/IR, trường tinh thể CFSE, giản đồ Latimer/Nernst và kết tủa phân đoạn Ksp.",
      description: "Đỉnh cao Olympiad Hóa học lục địa Châu Âu (Chemická olympiáda CH Séc, Olimpiada Chemiczna Ba Lan, Baltic Chemistry Olympiad BChO) và Olimpiada Iberoamericana de Química (OIAQ): phản ứng chuicyclic Diels–Alder [4+2] & tổng hợp hội tụ, phổ ¹H/¹³C-NMR định lượng qNMR & Keto–Enol, phân mảnh McLafferty MS/IR, trường tinh thể CFSE, thế Latimer và kết tủa chọn lọc Ksp.",
      durationMinutes: 90,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "atom",
          topicId: 401,
          subExam: 2,
          sourceTag: "BChO Baltic & Chemická olympiáda — Trường Tinh Thể CFSE",
          promptHtml: `Ion sắt(II) <code>Fe²⁺</code> (cấu hình <code>3d⁶</code>) tạo phức bát diện <code>[Fe(H₂O)₆]²⁺</code> với thông số tách trường tinh thể <code>Δ<sub>o</sub>(H₂O) = 10 400 cm⁻¹</code> và tạo phức bát diện <code>[Fe(CN)₆]⁴⁻</code> với <code>Δ<sub>o</sub>(CN⁻) = 32 800 cm⁻¹</code>. Biết năng lượng ghép đôi trung bình của một cặp electron trên phân lớp <code>3d</code> của <code>Fe²⁺</code> là <code>P = 17 600 cm⁻¹</code>. Tổ hợp cấu hình, năng lượng bền hóa trường tinh thể ròng <code>CFSE<sub>ròng</sub></code> (đã cộng chi phí số cặp ghép đôi tăng thêm so với ion tự do <code>3d⁶</code>) và mômen từ chỉ do spin <code>μ<sub>s</sub> = √(n(n + 2))</code> nào sau đây là <b>đúng</b>?`,
          options: [
            { key: "A", html: `<code>[Fe(H₂O)₆]²⁺</code>: spin cao <code>t₂g⁴ e<sub>g</sub>²</code> (<code>μ<sub>s</sub> ≈ 4.90 μ<sub>B</sub></code>, <code>CFSE<sub>ròng</sub> = −0.4 Δ<sub>o</sub></code>) ; <code>[Fe(CN)₆]⁴⁻</code>: spin thấp <code>t₂g⁶ e<sub>g</sub>⁰</code> (<code>μ<sub>s</sub> = 0 μ<sub>B</sub></code>, <code>CFSE<sub>ròng</sub> = −2.4 Δ<sub>o</sub> + 3P</code>).` },
            { key: "B", html: `Cả hai phức đều có cấu hình spin thấp <code>t₂g⁶ e<sub>g</sub>⁰</code> và nghịch từ (<code>μ<sub>s</sub> = 0 μ<sub>B</sub></code>).` },
            { key: "C", html: `<code>[Fe(H₂O)₆]²⁺</code>: spin cao <code>t₂g⁴ e<sub>g</sub>²</code> (<code>μ<sub>s</sub> ≈ 4.90 μ<sub>B</sub></code>, <code>CFSE<sub>ròng</sub> = −0.4 Δ<sub>o</sub></code>) ; <code>[Fe(CN)₆]⁴⁻</code>: spin thấp <code>t₂g⁶ e<sub>g</sub>⁰</code> (<code>μ<sub>s</sub> = 0 μ<sub>B</sub></code>, <code>CFSE<sub>ròng</sub> = −2.4 Δ<sub>o</sub> + 2P</code>).` },
            { key: "D", html: `<code>[Fe(H₂O)₆]²⁺</code>: spin cao <code>t₂g³ e<sub>g</sub>³</code> (<code>μ<sub>s</sub> ≈ 5.92 μ<sub>B</sub></code>) ; <code>[Fe(CN)₆]⁴⁻</code>: spin thấp <code>t₂g⁵ e<sub>g</sub>¹</code> (<code>μ<sub>s</sub> ≈ 2.83 μ<sub>B</sub></code>).` }
          ],
          correctOption: "C",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Ion tự do <code>Fe²⁺ (3d⁶)</code> phân bố trên <code>5</code> orbital suy biến theo quy tắc Hund (<code>↑↓ ↑ ↑ ↑ ↑</code>) vốn dĩ <b>đã có sẵn <code>1</code> cặp electron ghép đôi bắt buộc</b> và <code>4</code> electron độc thân. Khi đặt vào trường bát diện:</p><div class="math-block">• <b><code>[Fe(H₂O)₆]²⁺</code>:</b> <code>Δ<sub>o</sub> = 10 400 cm<sup>−1</sup> &lt; P = 17 600 cm<sup>−1</sup></code> (trường yếu ⇒ <b>spin cao <code>t₂g⁴ e<sub>g</sub>²</code></b>, vẫn chỉ có <code>1</code> cặp ghép đôi nên <code>Δn<sub>cặp</sub> = 0</code>, số e độc thân <code>n = 4</code>):<br/><code>CFSE<sub>ròng</sub> = (−4 × 0.4 + 2 × 0.6) Δ<sub>o</sub> + 0·P = −0.4 Δ<sub>o</sub></code> ; <code>μ<sub>s</sub> = √(4 × 6) = √24 ≈ 4.90 μ<sub>B</sub></code>.<br/>• <b><code>[Fe(CN)₆]⁴⁻</code>:</b> <code>Δ<sub>o</sub> = 32 800 cm<sup>−1</sup> &gt; P = 17 600 cm<sup>−1</sup></code> (trường mạnh ⇒ <b>spin thấp <code>t₂g⁶ e<sub>g</sub>⁰</code></b>, có <code>3</code> cặp ghép đôi tức <b>tăng thêm <code>3 − 1 = 2</code> cặp</b> so với ion tự do, <code>n = 0</code>):<br/><code>CFSE<sub>ròng</sub> = −6 × 0.4 Δ<sub>o</sub> + (3 − 1)P</code> = <b>−2.4 Δ<sub>o</sub> + 2P</b> ; <code>μ<sub>s</sub> = 0 μ<sub>B</sub></code> (nghịch từ).</div><p><b>Bước 2 (Giải thích chi tiết vì sao chọn đáp án đúng và vì sao 3 phương án nhiễu còn lại SAI):</b></p><ul><li><b>Phương án A (SAI):</b> Mắc bẫy nổi tiếng nhất của Thuyết Trường Tinh Thể trong đề thi <i>IChO &amp; BChO</i>: viết nhầm <code>+3P</code> thay vì <code>+2P</code> cho phức <code>3d⁶</code> spin thấp! Một cặp electron đã buộc phải ghép đôi sẵn ngay từ trạng thái ion tự do <code>3d⁶</code> (trước khi tách mức), nên quá trình chuyển từ trường cầu sang <code>t₂g⁶ e<sub>g</sub>⁰</code> chỉ phải trả chi phí ghép thêm đúng <b><code>2</code> cặp mới</b> (<code>+2P</code>, kiểm chứng hiệu năng lượng: <code>(−2.4 Δ<sub>o</sub> + 2P) − (−0.4 Δ<sub>o</sub>) = −2.0 Δ<sub>o</sub> + 2P = 2(P − Δ<sub>o</sub>) &lt; 0</code> khớp điều kiện đổi trạng thái đúng tại <code>Δ<sub>o</sub> = P</code>!).</li><li><b>Phương án B (SAI):</b> Nước là phối tử trường yếu (<code>Δ<sub>o</sub> &lt; P</code>) nên <code>[Fe(H₂O)₆]²⁺</code> thuận từ mạnh với <code>4</code> electron độc thân, không thể ở trạng thái spin thấp.</li><li><b>Phương án C (ĐÚNG):</b> So sánh chuẩn xác <code>Δ<sub>o</sub></code> với <code>P</code>, tính đúng <code>μ<sub>s</sub> = √24 ≈ 4.90 μ<sub>B</sub></code> và khấu trừ chính xác cặp ghép đôi nền của cấu hình <code>3d⁶</code> để ra <code>−2.4 Δ<sub>o</sub> + 2P</code>.</li><li><b>Phương án D (SAI):</b> Phân mức <code>t₂g</code> có <code>3</code> orbital nên spin cao <code>3d⁶</code> phải điền <code>t₂g⁴ e<sub>g</sub>²</code> (<code>n = 4</code>) chứ không bao giờ tồn tại cấu hình cơ bản <code>t₂g³ e<sub>g</sub>³</code> (vi phạm nguyên lý Aufbau, còn <code>5.92 μ<sub>B</sub></code> là của <code>Fe³⁺: 3d⁵</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "lab",
          topicId: 406,
          subExam: 4,
          sourceTag: "Olimpiada Chemiczna Ba Lan — Phân Mảnh McLafferty MS",
          promptHtml: `Một hợp chất cacbonyl mạch hở <code>Q</code> có công thức phân tử <code>C₆H₁₂O</code> (<code>M = 100 g/mol</code>). Trên phổ hồng ngoại <code>IR</code>, <code>Q</code> có đỉnh hấp thụ mạnh ở <code>1716 cm⁻¹</code> và không có vạch đôi <code>C–H</code> anđehit ở vùng <code>2720–2820 cm⁻¹</code>. Trên phổ khối lượng <code>EI-MS</code>, ngoài mảnh acylium cắt <code>α</code> tại <code>m/z = 43</code> và <code>m/z = 85</code>, <code>Q</code> cho đỉnh cơ sở (<i>base peak</i>) là ion gốc khối lượng chẵn cực mạnh tại <b><code>m/z = 58</code></b> (tạo bởi <b>chuyển vị McLafferty</b> tách loại một phân tử anken trung hòa), đồng thời không có đỉnh McLafferty tại <code>m/z = 72</code>. Cấu trúc đúng của <code>Q</code> là:`,
          options: [
            { key: "A", html: `<code>Hexan-2-on</code> (<code>CH₃–CO–CH₂–CH₂–CH₂–CH₃</code>)` },
            { key: "B", html: `<code>Hexan-3-on</code> (<code>CH₃–CH₂–CO–CH₂–CH₂–CH₃</code>)` },
            { key: "C", html: `<code>3,3-Đimetylbutan-2-on</code> (<code>CH₃–CO–C(CH₃)₃</code>)` },
            { key: "D", html: `<code>3-Metylpentan-2-on</code> (<code>CH₃–CO–CH(CH₃)–CH₂–CH₃</code>)` }
          ],
          correctOption: "A",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Phổ <code>IR</code> (<code>1716 cm<sup>−1</sup></code>, vắng vạch Fermi anđehit) xác nhận <code>Q</code> là <b>xeton mạch hở</b> (<code>M(C₆H₁₂O) = 6 × 12 + 12 × 1 + 16 = 100 u</code>). Chuyển vị <b>McLafferty</b> đi qua trạng thái chuyển tiếp vòng <code>6</code> cạnh: oxy cacbonyl <code>C=O⁺•</code> bắt một nguyên tử <b>hiđro ở vị trí <code>γ</code></b> (cacbon cách nhóm <code>C=O</code> ba liên kết: <code>O=C–C<sub>α</sub>–C<sub>β</sub>–C<sub>γ</sub>–H</code>), đồng thời cắt đứt liên kết <code>C<sub>α</sub>–C<sub>β</sub></code> để tách ra anken trung hòa <code>C<sub>β</sub>=C<sub>γ</sub></code> và để lại cation gốc enol khối lượng chẵn:</p><div class="math-block">Mảnh McLafferty <code>m/z = 58</code> &nbsp;⇒&nbsp; Phân tử anken trung hòa bị tách có <code>M<sub>anken</sub> = 100 − 58 = 42 u</code> (<b>propilen <code>CH₂=CH–CH₃</code></b>, <code>M = 3 × 12 + 6 × 1 = 42 u</code>)!<br/>Cắt α cho <code>CH₃–C≡O⁺ (m/z = 43)</code> + Cắt <code>C<sub>α</sub>–C<sub>β</sub></code> không mang nhánh ở <code>C<sub>α</sub></code>:<br/><code>[CH₃–C(=O⁺•)–CH₂–CH₂–CH₂–CH₃]</code> ${rxn("McLafferty")} <code>[CH₃–C(OH)=CH₂]⁺• (m/z = 58) + CH₂=CH–CH₃ (42 u)</code></div><p><b>Bước 2 (Giải thích chi tiết vì sao chọn đáp án đúng và vì sao 3 phương án nhiễu còn lại SAI):</b></p><ul><li><b>Phương án A (ĐÚNG):</b> Trong <i>hexan-2-on</i>, nguyên tử <code>C5</code> đóng vai trò <code>C<sub>γ</sub></code> mang <code>H<sub>γ</sub></code> và không có nhánh trên <code>C<sub>α</sub> (C3)</code>; khi đứt liên kết <code>C3–C4</code> sẽ tách đúng phân tử propilen <code>C₃H₆ (42 u)</code> tạo ion enol axeton <code>[CH₂=C(OH)CH₃]⁺•</code> tại <code>m/z = 58</code> kèm mảnh cắt <code>α</code> <code>CH₃CO⁺</code> tại <code>m/z = 43</code>.</li><li><b>Phương án B (SAI):</b> Trong <i>hexan-3-on</i>, nguyên tử <code>C6</code> là <code>C<sub>γ</sub></code>; chuyển vị McLafferty cắt liên kết <code>C4–C5</code> chỉ tách ra etilen <code>C₂H₄ (28 u)</code> cho đỉnh chẵn tại <b><code>m/z = 100 − 28 = 72</code></b> (và cắt <code>α</code> tạo <code>C₂H₅CO⁺</code> ở <code>m/z = 57</code>, không có đỉnh <code>58</code>).</li><li><b>Phương án C (SAI):</b> Phân tử <i>pinacolon</i> <code>CH₃–CO–C(CH₃)₃</code> chỉ có các cacbon bậc <code>α</code> và <code>β</code>, <b>hoàn toàn không có nguyên tử hiđro vị trí <code>γ</code> nào</b> nên không thể thực hiện chuyển vị McLafferty (vắng bóng đỉnh <code>m/z = 58</code>!).</li><li><b>Phương án D (SAI):</b> Trong <i>3-metylpentan-2-on</i>, nhóm metyl nhánh gắn ngay trên <code>C<sub>α</sub> (C3)</code> nên vẫn nằm lại trong mảnh ion enol sau khi cắt <code>C3–C4</code> (tách etilen <code>C₂H₄, 28 u</code>), cho đỉnh McLafferty tại <b><code>m/z = 72</code></b> chứ không phải <code>m/z = 58</code>!</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "analyt",
          topicId: 404,
          subExam: 1,
          sourceTag: "Chemická olympiáda Séc — Kết Tủa Phân Đoạn Mohr",
          promptHtml: `Ở <code>25 °C</code>, một dung dịch phân tích chứa đồng thời ion clorua <code>Cl⁻</code> nồng độ <code>0.10 M</code> và ion chỉ thị cromat <code>CrO₄²⁻</code> nồng độ <code>0.010 M</code> (hệ chuẩn độ bạc kế Mohr). Nhỏ rất chậm từng giọt dung dịch <code>AgNO₃</code> đặc vào hệ (coi thể tích dung dịch thay đổi không đáng kể). Biết tích số tan <code>K<sub>sp</sub>(AgCl) = 1.8 × 10⁻¹⁰</code> và <code>K<sub>sp</sub>(Ag₂CrO₄) = 1.0 × 10⁻¹²</code>. Thứ tự xuất hiện kết tủa và nồng độ <code>[Cl⁻]</code> còn lại trong dung dịch ngay tại thời điểm kết tủa thứ hai bắt đầu tách ra là:`,
          options: [
            { key: "A", html: `<code>Ag₂CrO₄</code> đỏ gạch kết tủa trước vì <code>K<sub>sp</sub>(Ag₂CrO₄) &lt; K<sub>sp</sub>(AgCl)</code>; nồng độ <code>[Cl⁻]</code> vẫn còn <code>0.10 M</code>.` },
            { key: "B", html: `<code>AgCl</code> trắng kết tủa trước; khi <code>Ag₂CrO₄</code> đỏ gạch vừa bắt đầu xuất hiện thì <code>[Cl⁻] = 1.8 × 10⁻⁵ M</code> (đã kết tủa <code>99.98% Cl⁻</code>).` },
            { key: "C", html: `<code>AgCl</code> trắng kết tủa trước; khi <code>Ag₂CrO₄</code> vừa bắt đầu xuất hiện thì <code>[Cl⁻] = 1.8 M</code>.` },
            { key: "D", html: `Hai kết tủa <code>AgCl</code> và <code>Ag₂CrO₄</code> xuất hiện đồng thời ngay từ đầu với <code>[Cl⁻] = 1.0 × 10⁻⁵ M</code>.` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Hai muối ít tan <code>AgCl</code> (dạng hợp thức <code>1 : 1</code>) và <code>Ag₂CrO₄</code> (dạng hợp thức <b><code>2 : 1</code></b>) có <b>công thức lũy thừa tích số tan khác bậc nhau</b> nên tuyệt đối không được so sánh trực tiếp hai con số <code>K<sub>sp</sub></code>! Phải tính ngưỡng nồng độ <code>[Ag⁺]</code> tối thiểu cần thiết để bắt đầu đạt tích số tan của từng muối:</p><div class="math-block">• Ngưỡng tạo <code>AgCl↓</code>: &nbsp; <code>[Ag⁺]₁</code> = ${frac("K<sub>sp</sub>(AgCl)", "[Cl⁻]₀")} = ${frac("1.8 × 10⁻¹⁰", "0.10")} = <code>1.8 × 10<sup>−9</sup> M</code><br/>• Ngưỡng tạo <code>Ag₂CrO₄↓</code>: &nbsp; <code>[Ag⁺]₂ = √</code>${frac("K<sub>sp</sub>(Ag₂CrO₄)", "[CrO₄²⁻]₀")} = <code>√</code>${frac("1.0 × 10⁻¹²", "0.010")} = <code>√(1.0 × 10<sup>−10</sup>) = 1.0 × 10<sup>−5</sup> M</code><br/>Vì <code>[Ag⁺]₁ ≪ [Ag⁺]₂</code> nên <b><code>AgCl</code> trắng kết tủa trước</b>! Khi chạm <code>[Ag⁺]₂ = 1.0 × 10<sup>−5</sup> M</code>:<br/><code>[Cl⁻]<sub>còn</sub></code> = ${frac("K<sub>sp</sub>(AgCl)", "[Ag⁺]₂")} = ${frac("1.8 × 10⁻¹⁰", "1.0 × 10⁻⁵")} = <b>1.8 × 10<sup>−5</sup> M</b> &nbsp; (chỉ còn sót <code>0.018%</code>!)</div><p><b>Bước 2 (Giải thích chi tiết vì sao chọn đáp án đúng và vì sao 3 phương án nhiễu còn lại SAI):</b></p><ul><li><b>Phương án A (SAI):</b> Mắc bẫy kinh điển nhìn bề ngoài <code>1.0 × 10<sup>−12</sup> &lt; 1.8 × 10<sup>−10</sup></code> rồi phán đoán <code>Ag₂CrO₄</code> ít tan hơn và kết tủa trước, quên rằng trong <code>K<sub>sp</sub>(Ag₂CrO₄) = [Ag⁺]²[CrO₄²⁻]</code> nồng độ <code>[Ag⁺]</code> bị bình phương nên khi khai căn bậc hai <code>[Ag⁺]₂ = 10<sup>−5</sup> M</code> lại lớn hơn <code>[Ag⁺]₁</code> tới hơn <code>5500</code> lần!</li><li><b>Phương án B (ĐÚNG):</b> Giải thích trọn vẹn cơ sở hóa phân tích của phép chuẩn độ Mohr: <code>99.982%</code> lượng <code>Cl⁻</code> đã kết tủa hoàn tất thành <code>AgCl</code> trắng đúng vào khoảnh khắc vết đỏ gạch đầu tiên của <code>Ag₂CrO₄</code> báo điểm dừng chuẩn độ.</li><li><b>Phương án C (SAI):</b> Quên khai căn bậc hai khi tính <code>[Ag⁺]₂</code> (lấy sai <code>[Ag⁺]₂ = 10<sup>−12</sup> ÷ 0.010 = 10<sup>−10</sup> M</code> rồi chia <code>1.8 × 10<sup>−10</sup> ÷ 10<sup>−10</sup> = 1.8 M</code> lớn hơn cả nồng độ đầu!).</li><li><b>Phương án D (SAI):</b> Hai ngưỡng <code>[Ag⁺]</code> cách biệt gần <code>4</code> bậc độ lớn (<code>1.8 × 10<sup>−9</sup> M</code> so với <code>1.0 × 10<sup>−5</sup> M</code>) nên sự kết tủa phân đoạn tách biệt hoàn toàn, không thể đồng kết tủa ngay từ đầu.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "org",
          topicId: 407,
          subExam: 1,
          sourceTag: "Olimpiada Chemiczna Ba Lan — Diels–Alder [4+2] & Robinson",
          promptHtml: `Xét hai phản ứng tạo vòng sáu cạnh nền tảng trong tổng hợp hữu cơ hiện đại:<br/>• <b>Hệ (I):</b> Phản ứng cộng đóng vòng chuicyclic Diels–Alder <code>[4+2]</code> giữa một 1,3-đien liên hợp (như xiclopenta-1,3-đien hoặc furan) với một đienophin mang nhóm hút electron liên hợp (như anhiđrit maleic hoặc maleimit).<br/>• <b>Hệ (II):</b> Chuỗi phản ứng đóng vòng <b>Robinson</b> (<i>Robinson annulation</i>) giữa xiclohexanon và metyl vinyl xeton (<code>CH₃–CO–CH=CH₂</code>) có mặt xúc tác kiềm để kiến tạo hệ hai vòng xeton bất bão hòa liên hợp <i>2-octalon</i> (<code>C₁₀H₁₄O</code>).<br/>Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Phản ứng Diels–Alder <code>[4+2]</code> diễn ra theo cơ chế đồng bộ (<i>concerted</i>) một giai đoạn qua trạng thái chuyển tiếp vòng thơm <code>6</code> electron <code>π</code>; đien liên hợp bắt buộc phải tiếp cận ở cấu dạng phẳng <b><code>s-cis</code></b> (nên xiclopenta-1,3-đien bị khóa cứng ở dạng <code>s-cis</code> phản ứng cực kỳ nhanh).`, isTrue: true },
            { html: `Dưới điều kiện <b>kiểm soát động học</b> ở nhiệt độ thấp, phản ứng giữa xiclopenta-1,3-đien và anhiđrit maleic ưu tiên tạo đồng phân <b><code>endo</code></b> làm sản phẩm chính nhờ tương tác quỹ đạo thứ cấp (<i>secondary orbital interaction</i>) giữa <code>HOMO</code> của đien và các thùy <code>π*</code> cacbonyl trên <code>LUMO</code> của đienophin làm hạ thấp hàng rào <code>ΔG‡(endo)</code>.`, isTrue: true },
            { html: `Trong phản ứng Diels–Alder thuận nghịch giữa <b>furan</b> và <b>maleimit</b>, sản phẩm <code>endo</code> vừa hình thành nhanh nhất vừa bền nhiệt động học nhất nên khi đun nóng kéo dài ở nhiệt độ cao, tỉ lệ đồng phân <code>endo : exo</code> ngày càng tăng lên.`, isTrue: false },
            { html: `Chuỗi đóng vòng Robinson ở Hệ (II) thực chất gồm hai phản ứng cơ bản nối tiếp nhau: bước đầu là phản ứng <b>cộng liên hợp Michael (<code>1,4</code>)</b> tạo chất trung gian <code>1,5-đixeton</code>, tiếp theo là phản ứng <b>ngưng tụ aldol nội phân tử kèm tách một phân tử <code>H₂O</code></b> khép vòng xiclohex-2-enon.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Hệ số &amp; Quy luật nền tảng của thí nghiệm / hệ thống):</b> Phân biệt rạch ròi quy tắc đối xứng quỹ đạo Woodward–Hoffmann và kiểm soát động học / nhiệt động học trong phản ứng đóng vòng:</p><div class="math-block">• <b>Diels–Alder <code>[4+2]</code>:</b> <code>Đien (4e π, s-cis) + Đienophin (2e π)</code> ${rxn("Δ</span><span class=\"arr\">⇌</span></span> <code>Xiclohexen (2 liên kết σ mới + 1 π)</code><br/>Động học (<code>T</code> thấp): <code>ΔG‡(endo) &lt; ΔG‡(exo) ⇒ k<sub>endo</sub> &gt; k<sub>exo</sub></code> ; Nhiệt động (<code>T</code> cao): <code>G°(exo) &lt; G°(endo)</code>!<br/>• <b>Robinson:</b> <code>Xiclohexanon + CH₂=CH–COCH₃</code> <span class=\"chem-arrow\"><span class=\"cond\">1) Michael (1,4)")} <code>1,5-Đixeton</code> ${rxn("2) Aldol − H₂O")} <code>2-Octalon</code></div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Để hai đầu <code>C1</code> và <code>C4</code> của đien phủ đồng thời (<i>suprafacial</i>) lên hai cacbon của đienophin tạo vòng sáu cạnh không sức căng quá lớn, đien bắt buộc phải ở cấu dạng <code>s-cis</code> (nếu đien bị khóa cứng ở cấu dạng <code>s-trans</code> sẽ hoàn toàn không thể tham gia Diels–Alder, ngược lại xiclopenta-1,3-đien khóa cứng sẵn ở <code>s-cis</code> phản ứng ngay ở nhiệt độ phòng).</li><li><b>b) [ĐÚNG]:</b> Theo quy tắc Alder-<i>endo</i>, khi nhóm hút electron <code>C=O</code> của anhiđrit maleic hướng vào phía dưới hệ <code>π</code> của đien (hướng <code>endo</code>), sự xen phủ cùng pha thứ cấp giữa thùy <code>C2, C3</code> trong <code>HOMO(đien)</code> với các cacbon <code>C=O</code> trong <code>LUMO(đienophin)</code> làm bền hóa trạng thái chuyển tiếp, giúp sản phẩm <code>endo</code> hình thành với tốc độ vượt trội dưới kiểm soát động học.</li><li><b>c) [SAI]:</b> Đây là sự đối lập kinh điển giữa <b>kiểm soát động học và kiểm soát nhiệt động học</b>: đồng phân <code>endo</code> tuy có hàng rào hoạt hóa thấp hơn (hình thành <b>nhanh hơn</b>), nhưng lại chịu lực đẩy không gian (<i>steric hindrance</i>) lớn hơn giữa phần thân lớn của maleimit với khung vòng cầu nên <b>kém bền nhiệt động hơn đồng phân <code>exo</code></b>! Vì furan mất một phần tính thơm nên phản ứng Diels–Alder của furan dễ thuận nghịch; khi đun nóng kéo dài, sản phẩm <code>endo</code> mở vòng <i>retro-Diels–Alder</i> rồi tái đóng vòng tích lũy về phía sản phẩm bền hơn là <b><code>exo</code></b> (tỉ lệ <code>exo</code> mới tăng lên chiếm ưu thế, chứ không phải <code>endo</code>!).</li><li><b>d) [ĐÚNG]:</b> Enolat của xiclohexanon tấn công nucleophin <code>1,4</code> (cộng Michael) vào đầu <code>=CH₂</code> của metyl vinyl xeton tạo trung gian <code>2-(3-oxobutyl)xiclohexanon</code> (một <code>1,5-đixeton</code>); sau đó nhóm metyl đầu mạch tạo enolat mới tấn công vào cacbonyl vòng tạo vòng <code>6</code> cạnh aldol rồi tách <code>1 H₂O</code> thành hệ enon liên hợp bền vững.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "lab",
          topicId: 408,
          subExam: 3,
          sourceTag: "OIAQ & Chemická olympiáda — Phổ ¹H-NMR & ¹³C-NMR",
          promptHtml: `Khảo sát phổ cộng hưởng từ hạt nhân <code>¹H-NMR</code> và <code>¹³C-NMR</code> trong dung môi <code>CDCl₃</code> ở <code>298 K</code> trên máy phổ từ trường siêu dẫn có tần số cộng hưởng proton <code>f₀ = 500 MHz</code> cho hai mẫu:<br/>• <b>Mẫu (1):</b> Ancol cinnamylic cấu hình <i>trans</i> <code>(E)-C₆H₅–CH<sub>A</sub>=CH<sub>B</sub>–CH₂–OH</code>.<br/>• <b>Mẫu (2):</b> Etyl axetoaxetat ở trạng thái cân bằng hỗ biến <b>Keto ⇌ Enol</b>: <code>CH₃–CO–CH₂–COOC₂H₅ ⇌ CH₃–C(OH)=CH–COOC₂H₅</code>.<br/>Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Ở Mẫu (1), hằng số ghép spin <code>³J<sub>AB</sub></code> giữa hai proton vinylic vị trí <i>trans</i> (<code>16.0 Hz</code>) lớn hơn hẳn đồng phân <i>cis</i> tương ứng (cỡ <code>11.0 Hz</code>); trên máy <code>500 MHz</code>, khoảng tách <code>16.0 Hz</code> này ứng với độ chênh dịch chuyển hóa học <code>Δδ = 0.032 ppm</code>.`, isTrue: true },
            { html: `Nếu đem Mẫu (1) đo lại trên máy phổ có từ trường yếu hơn một nửa (<code>f′₀ = 250 MHz</code>), hằng số ghép spin <code>³J<sub>AB</sub></code> tính theo đơn vị <code>Hz</code> cũng giảm đi một nửa còn <code>8.0 Hz</code>, trong khi khoảng cách giữa hai vạch tính theo <code>ppm</code> vẫn giữ nguyên <code>0.032 ppm</code>.`, isTrue: false },
            { html: `Ở Mẫu (2), nếu trên phổ <code>¹H-NMR</code> đo được diện tích tích phân của vạch đơn vinylic <code>=CH–</code> dạng <b>Enol</b> (<code>1H</code>, tại <code>δ ≈ 5.00 ppm</code>) bằng <code>I<sub>enol</sub> = 1.60</code> và của vạch đơn metylen <code>–CO–CH₂–CO–</code> dạng <b>Keto</b> (<code>2H</code>, tại <code>δ ≈ 3.45 ppm</code>) bằng <code>I<sub>keto</sub> = 36.80</code>, thì phần trăm số mol dạng <b>Enol</b> tại cân bằng bằng <code>8.0%</code>.`, isTrue: true },
            { html: `Trên phổ <code>¹³C-NMR</code> của dạng <b>Keto</b> Mẫu (2), cacbon nhóm xeton <code>CH₃–C(=O)–</code> cộng hưởng ở trường thấp hơn (<code>δ ≈ 200 ppm</code>) so với cacbon nhóm este <code>–C(=O)OC₂H₅</code> (<code>δ ≈ 167 ppm</code>); và khi lắc Mẫu (2) với vài giọt nước nặng <code>D₂O</code>, vạch proton <code>–OH</code> enol (ở <code>δ ≈ 12.1 ppm</code>) biến mất do trao đổi nhanh thành <code>–OD</code>.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Hệ số &amp; Quy luật nền tảng của thí nghiệm / hệ thống):</b> Hai định luật định lượng sống còn khi giải phổ <code>NMR</code> trên các máy có tần số từ trường <code>f₀</code> khác nhau: (1) Độ dịch chuyển hóa học <code>δ (ppm) = (ν − ν<sub>TMS</sub>) ÷ f₀</code> là bất biến theo máy, còn <b>hằng số ghép spin <code>J (Hz)</code> truyền qua liên kết cộng hóa trị cũng là hằng số nội tại bất biến theo <code>Hz</code></b> (nên quy đổi <code>Δδ (ppm) = J (Hz) ÷ f₀ (MHz)</code> phụ thuộc nghịch biến vào <code>f₀</code>!); (2) Tỉ lệ mol cân bằng Keto–Enol phải chia chuẩn hóa diện tích tích phân cho số proton của từng tín hiệu:</p><div class="math-block"><code>Δδ (ppm)</code> = ${frac("J (Hz)", "f₀ (MHz)")} &nbsp;;&nbsp; <code>%Enol</code> = ${frac("I<sub>enol</sub> / 1", "(I<sub>enol</sub> / 1) + (I<sub>keto</sub> / 2)")} × 100% = ${frac("1.60", "1.60 + 18.40")} × 100% = <code>8.0%</code></div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Theo quan hệ góc nhị diện Karplus cho liên kết đôi, góc nhị diện <code>180°</code> ở đồng phân <i>trans</i> <code>(E)</code> luôn cho <code>³J<sub>trans</sub> ≈ 15–18 Hz</code> lớn hơn hẳn góc <code>0°</code> ở đồng phân <i>cis</i> <code>(Z)</code> (<code>³J<sub>cis</sub> ≈ 10–12 Hz</code>). Trên máy <code>500 MHz</code> (<code>1 ppm = 500 Hz</code>), khoảng tách <code>16.0 Hz</code> ứng với <code>Δδ = 16.0 ÷ 500 = 0.032 ppm</code>.</li><li><b>b) [SAI]:</b> Đảo ngược hoàn toàn bản chất vật lí! Hằng số ghép spin <code>³J<sub>AB</sub></code> bắt nguồn từ tương tác từ nội phân tử qua đám mây electron liên kết nên <b>hoàn toàn không phụ thuộc từ trường ngoài <code>B₀</code></b> — trên máy <code>250 MHz</code> nó <b>vẫn giữ nguyên giá trị <code>16.0 Hz</code></b>! Ngược lại, vì trên máy <code>250 MHz</code> mỗi <code>1 ppm</code> chỉ bằng <code>250 Hz</code> nên khoảng cách biểu diễn trên trục <code>ppm</code> mới tăng gấp đôi lên <b><code>Δδ′ = 16.0 ÷ 250 = 0.064 ppm</code></b>.</li><li><b>c) [ĐÚNG]:</b> Vạch <code>=CH–</code> của dạng Enol đại diện cho <code>1</code> proton (<code>n<sub>enol</sub> ∝ 1.60 ÷ 1 = 1.60</code>), trong khi vạch <code>–CH₂–</code> của dạng Keto đại diện cho <b><code>2</code> proton</b> (<code>n<sub>keto</sub> ∝ 36.80 ÷ 2 = 18.40</code>). Phần trăm mol dạng Enol bằng <code>[1.60 ÷ (1.60 + 18.40)] × 100% = (1.60 ÷ 20.00) × 100% = 8.0%</code> (đúng thực tế etyl axetoaxetat có <code>~8%</code> enol, thấp hơn hẳn <code>~85%</code> của axetylaxeton do cặp e tự do trên oxy nhóm <code>–OC₂H₅</code> liên hợp cạnh tranh vào <code>C=O</code> este).</li><li><b>d) [ĐÚNG]:</b> Trên phổ <code>¹³C-NMR</code>, hiệu ứng liên hợp <code>+M</code> của nguyên tử oxy ancol <code>–O–C₂H₅</code> bơm mật độ electron chắn mạnh cho cacbon este (<code>~167 ppm</code>), trong khi cacbon xeton không được chắn cộng hưởng nên nằm tít ở trường thấp (<code>~200 ppm</code>). Khi thêm <code>D₂O</code>, proton linh động gắn trên dị tố oxy (<code>–OH + D₂O ⇌ –OD + HOD</code>) bị thay bằng đơteri <code>²H</code> (cộng hưởng ở tần số hoàn toàn khác ngoài cửa sổ <code>¹H-NMR</code>) làm vạch <code>12.1 ppm</code> biến mất hoàn toàn.</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "phys",
          topicId: 402,
          subExam: 1,
          sourceTag: "Chemická olympiáda (CH Séc) — Giản Đồ Latimer",
          unit: "V",
          acceptedAnswers: ["2.27","+2.27","2,27","+2,27"],
          tolerance: {"value":2.27,"relTol":0.004,"absTol":0.01},
          placeholder: "Nhập thế khử chuẩn E° (V, VD: 2.27)...",
          promptHtml: `Trên giản đồ thế khử chuẩn Latimer của nguyên tố Mangan trong môi trường axit chuẩn (<code>pH = 0</code>, <code>298 K</code>), biết thế khử chuẩn của quá trình khử <code>3</code> electron từ pemanganat về mangan đioxit là <code>E°(MnO₄⁻ / MnO₂) = +1.70 V</code> và thế khử chuẩn của quá trình khử <code>1</code> electron từ pemanganat về manganat là <code>E°(MnO₄⁻ / MnO₄²⁻) = +0.56 V</code>. Tính thế khử chuẩn <code>E°(MnO₄²⁻ / MnO₂)</code> của cặp bán phản ứng <code>MnO₄²⁻ + 4H⁺ + 2e⁻ ⇌ MnO₂(r) + 2H₂O</code> (theo đơn vị <code>V</code>, lấy chính xác <code>2</code> chữ số thập phân).`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Xác định số oxi hóa của <code>Mn</code> và số electron trao đổi <code>n<sub>i</sub></code> cho từng chặng trên giản đồ Latimer ở <code>pH = 0</code>: chặng tổng cộng từ <code>Mn<sup>+7</sup>O₄⁻</code> xuống <code>Mn<sup>+4</sup>O₂(r)</code> trao đổi <code>n<sub>tổng</sub> = 7 − 4 = 3</code> electron với <code>E°<sub>tổng</sub> = +1.70 V</code>; chặng thứ nhất từ <code>Mn<sup>+7</sup>O₄⁻</code> xuống <code>Mn<sup>+6</sup>O₄²⁻</code> trao đổi <code>n₁ = 7 − 6 = 1</code> electron với <code>E°₁ = +0.56 V</code>; chặng thứ hai cần tìm từ <code>Mn<sup>+6</sup>O₄²⁻</code> xuống <code>Mn<sup>+4</sup>O₂(r)</code> trao đổi <code>n₂ = 6 − 4 = 2</code> electron với thế <code>E°₂</code>.</p><p><b>Bước 2 (Thiết lập định luật / phương trình gốc):</b> Thế điện cực <code>E°</code> là đại lượng cường độ (thế năng trên một đơn vị điện tích) nên <b>không có tính cộng tính trực tiếp</b> khi ghép nối hai bán phản ứng! Đại lượng có tính cộng tính hàm trạng thái là biến thiên năng lượng tự do Gibbs chuẩn <code>ΔG° = −n · F · E°</code>:</p><div class="math-block"><code>ΔG°<sub>tổng</sub> = ΔG°₁ + ΔG°₂</code> &nbsp;⇔&nbsp; <code>−n<sub>tổng</sub> · F · E°<sub>tổng</sub> = −n₁ · F · E°₁ − n₂ · F · E°₂</code><br/>⇒&nbsp; <code>E°₂</code> = ${frac("n<sub>tổng</sub> · E°<sub>tổng</sub> − n₁ · E°₁", "n₂")}</div><p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Khử hằng số Faraday <code>F</code> ở hai vế và thay <code>n<sub>tổng</sub> = 3</code>, <code>E°<sub>tổng</sub> = +1.70 V</code>, <code>n₁ = 1</code>, <code>E°₁ = +0.56 V</code>, <code>n₂ = 2</code> vào biểu thức quy tắc tích volt-đương lượng (<i>Frost / Luther rule</i>):</p><div class="math-block"><code>E°(MnO₄²⁻ / MnO₂)</code> = ${frac("3 × (+1.70 V) − 1 × (+0.56 V)", "2")} = ${frac("5.10 − 0.56", "2")} = ${frac("4.54", "2")} = <b>+2.27 V</b></div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy sai lầm):</b> Kiểm tra ý nghĩa hóa học vô cơ kinh điển: vì thế khử bên phải của <code>MnO₄²⁻</code> (<code>E°₂ = +2.27 V</code>) lớn hơn hẳn thế khử bên trái của nó (<code>E°₁ = +0.56 V</code>), ion manganat <code>MnO₄²⁻</code> màu xanh lục chỉ bền trong kiềm đặc và <b>tự oxi hóa – khử tức thời khi axit hóa</b> theo <code>3MnO₄²⁻ + 4H⁺ ⟶ 2MnO₄⁻ (tím) + MnO₂↓ (nâu đen) + 2H₂O</code> với <code>ΔE° = 2.27 − 0.56 = +1.71 V &gt; 0</code>! <i>Bẫy thường gặp:</i> Trừ trực tiếp hai thế khử <code>1.70 − 0.56 = 1.14 V</code> do quên nhân trọng số electron <code>n<sub>i</sub></code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "org",
          topicId: 407,
          subExam: 4,
          sourceTag: "Baltic Chemistry Olympiad (BChO) & Ba Lan",
          unit: "g",
          acceptedAnswers: ["76.8","76.80","76,8","76,80"],
          tolerance: {"value":76.8,"relTol":0.004,"absTol":0.2},
          placeholder: "Nhập khối lượng sản phẩm đích P (g)...",
          promptHtml: `Trong đề thi tổng hợp hữu cơ <i>Baltic Chemistry Olympiad (BChO)</i>, để điều chế một khung macrolide hai vòng <code>P</code> (<code>M = 250.0 g/mol</code>), nhà hóa học áp dụng chiến lược <b>tổng hợp hội tụ</b> (<i>convergent synthesis</i>): ở nhánh thứ nhất, từ đúng <code>1.00 mol</code> nguyên liệu đầu <code>A₀</code> trải qua <code>4</code> bước chuyển hóa nối tiếp (hiệu suất mỗi bước đều đạt <code>80.0%</code>) thu được mảnh đien trung gian <code>X</code>; ở nhánh thứ hai, điều chế độc lập mảnh đienophin <code>Y</code> (lấy dư nhẹ để không làm chất giới hạn); bước hội tụ cuối cùng ghép <code>X + Y ⟶ P</code> (tỉ lệ hợp thức <code>1 : 1</code>) qua phản ứng đóng vòng Diels–Alder đạt hiệu suất <code>75.0%</code>. Tính khối lượng sản phẩm đích <code>P</code> tinh khiết thu được từ <code>1.00 mol</code> nguyên liệu đầu <code>A₀</code> (theo đơn vị <code>g</code>).`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Nguyên liệu tham chiếu ở đầu nhánh 1 là <code>n(A₀) = 1.00 mol</code>. Nhánh 1 gồm <code>k = 4</code> bước nối tiếp có hiệu suất từng bước <code>η₁ = 80.0% = 0.800</code> (tỉ lệ mol <code>1 : 1</code> qua từng bước tạo mảnh <code>X</code>). Ở bước ghép hội tụ cuối cùng (<code>X + Y ⟶ P</code>, tỉ lệ <code>1 : 1</code>), mảnh <code>Y</code> từ nhánh độc lập được dùng dư nhẹ nên mảnh <code>X</code> là chất giới hạn quyết định lượng sản phẩm <code>P</code> (<code>M = 250.0 g/mol</code>) với hiệu suất bước ghép <code>η<sub>ghép</sub> = 75.0% = 0.750</code>.</p><p><b>Bước 2 (Thiết lập định luật / phương trình gốc):</b> Trong tổng hợp hội tụ, các bước điều chế mảnh <code>Y</code> ở nhánh song song <b>không làm hao hụt chuỗi nhân hiệu suất của nhánh <code>A₀ → X</code></b>! Do đó hiệu suất toàn trình tính theo <code>A₀</code> chỉ phụ thuộc vào độ dài đường đi dài nhất từ <code>A₀</code> tới <code>P</code> (<code>4 + 1 = 5</code> bước thay vì cộng dồn cả hai nhánh):</p><div class="math-block"><code>n(X) = n(A₀) · (η₁)⁴</code> &nbsp;⇒&nbsp; <code>n(P) = n(X) · η<sub>ghép</sub> = n(A₀) · (η₁)⁴ · η<sub>ghép</sub></code> &nbsp;;&nbsp; <code>m(P) = n(P) · M(P)</code></div><p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Tính lũy thừa bậc <code>4</code> của hiệu suất nhánh 1, nhân hiệu suất bước đóng vòng Diels–Alder rồi quy ra khối lượng <code>m(P)</code>:</p><div class="math-block"><code>n(X) = 1.00 × (0.800)⁴ = 1.00 × 0.4096 = 0.4096 mol</code><br/><code>n(P) = 0.4096 mol × 0.750 = 0.3072 mol</code> &nbsp; (hiệu suất hội tụ tổng cộng đạt <code>30.72%</code>)<br/><code>m(P) = 0.3072 mol × 250.0 g/mol</code> = <b>76.8 g</b></div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy sai lầm):</b> Đối chiếu ưu thế vượt trội của tổng hợp hội tụ: nếu đi theo chuỗi <b>tuyến tính</b> <code>4 + 4 + 1 = 9</code> bước nối tiếp (<code>0.800⁸ × 0.750 = 12.58%</code>) thì chỉ thu được <code>31.46 g</code> sản phẩm; thiết kế hội tụ đã tăng khối lượng thu hồi lên gấp <code>0.3072 ÷ 0.12583 ≈ 2.44</code> lần (<code>76.8 g</code>)! <i>Bẫy thường gặp:</i> (1) Nhân gộp cả hiệu suất điều chế nhánh <code>Y</code> vào chuỗi của <code>A₀</code> như sơ đồ tuyến tính; (2) Tính nhầm <code>0.800³ = 0.512</code> thay vì <code>0.800⁴ = 0.4096</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "lab",
          topicId: 408,
          subExam: 1,
          sourceTag: "Olimpiada Iberoamericana (OIAQ) — Định Lượng qNMR",
          unit: "%",
          acceptedAnswers: ["80","80.0","80,0"],
          tolerance: {"value":80,"relTol":0.005,"absTol":0.2},
          placeholder: "Nhập độ tinh khiết % khối lượng...",
          promptHtml: `Tại kỳ thi <i>Olimpiada Iberoamericana de Química (OIAQ)</i>, để kiểm định hàm lượng dược chất paracetamol <code>HO–C₆H₄–NHCOCH₃</code> (<code>M<sub>A</sub> = 151.0 g/mol</code>, nhóm axetyl <code>–COCH₃</code> cho vạch đơn singlet <code>3H</code> tại <code>δ = 2.10 ppm</code>) trong một mẫu nguyên liệu thô lẫn tạp chất vô cơ trơ, người ta cân chính xác <code>75.5 mg</code> mẫu thô hòa tan cùng <code>29.0 mg</code> chất chuẩn nội tinh khiết tuyệt đối là axit maleic <code>cis-HOOC–CH=CH–COOH</code> (<code>M<sub>std</sub> = 116.0 g/mol</code>, hai proton vinylic đối xứng <code>–CH=CH–</code> cho vạch đơn singlet <code>2H</code> tại <code>δ = 6.28 ppm</code>) vào dung môi <code>DMSO-d₆</code>. Trên phổ <code>¹H-NMR</code> định lượng (<code>qNMR</code>), tỉ số diện tích tích phân đo được là <code>I(2.10 ppm) : I(6.28 ppm) = 2.40 : 1.00</code>. Tính độ tinh khiết phần trăm khối lượng (<code>%m</code>) của paracetamol trong mẫu thô.`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Quy đổi chất chuẩn nội axit maleic sang số milimol: <code>m<sub>std</sub> = 29.0 mg</code>, <code>M<sub>std</sub>(C₄H₄O₄) = 4 × 12.0 + 4 × 1.0 + 4 × 16.0 = 116.0 g/mol = 116.0 mg/mmol ⇒ n<sub>std</sub> = 29.0 ÷ 116.0 = 0.250 mmol</code>, số hạt nhân proton tương đương tạo nên vạch <code>6.28 ppm</code> là <code>N<sub>std</sub> = 2</code>. Với chất phân tích paracetamol (<code>C₈H₉NO₂</code>): <code>M<sub>A</sub> = 8 × 12.0 + 9 × 1.0 + 14.0 + 2 × 16.0 = 151.0 g/mol = 151.0 mg/mmol</code>, số hạt nhân proton tạo nên vạch axetyl <code>2.10 ppm</code> là <code>N<sub>A</sub> = 3</code>, tỉ số tích phân <code>I<sub>A</sub> ÷ I<sub>std</sub> = 2.40 ÷ 1.00 = 2.40</code>, và tổng khối lượng mẫu thô đem cân là <code>m<sub>mẫu</sub> = 75.5 mg</code>.</p><p><b>Bước 2 (Thiết lập định luật / phương trình gốc):</b> Nguyên lý vàng của phổ <code>qNMR</code> (khi thời gian chờ hồi phục spin–mạng <code>d₁ ≥ 5 T₁</code>) là diện tích tích phân của mỗi cụm tín hiệu tỉ lệ thuận tuyệt đối với tích của <b>số mol phân tử nhân với số proton tương đương tạo tín hiệu đó</b> (<code>I<sub>i</sub> = k · n<sub>i</sub> · N<sub>i</sub></code>, hệ số máy <code>k</code> tự triệt tiêu khi lập tỉ số!):</p><div class="math-block">${frac("I<sub>A</sub>", "I<sub>std</sub>")} = ${frac("n<sub>A</sub> · N<sub>A</sub>", "n<sub>std</sub> · N<sub>std</sub>")} &nbsp;⇒&nbsp; <code>n<sub>A</sub> = n<sub>std</sub> ·</code> ${frac("I<sub>A</sub>", "I<sub>std</sub>")} · ${frac("N<sub>std</sub>", "N<sub>A</sub>")} &nbsp;;&nbsp; <code>%m<sub>A</sub></code> = ${frac("n<sub>A</sub> · M<sub>A</sub>", "m<sub>mẫu</sub>")} × 100%</div><p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Thay các đại lượng vào phương trình <code>qNMR</code> để tính số milimol, khối lượng paracetamol nguyên chất và phần trăm độ tinh khiết:</p><div class="math-block"><code>n<sub>A</sub> = 0.250 mmol × 2.40 ×</code> ${frac("2", "3")} = <code>0.250 × 1.60 = 0.400 mmol</code><br/><code>m<sub>A</sub> = 0.400 mmol × 151.0 mg/mmol = 60.4 mg</code> &nbsp;⇒&nbsp; <code>%m<sub>A</sub></code> = ${frac("60.4 mg", "75.5 mg")} × 100% = <code>0.800 × 100%</code> = <b>80.0%</b></div><p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy sai lầm):</b> Thử lại tỉ số mol proton phát tín hiệu: vạch <code>2.10 ppm</code> có <code>0.400 × 3 = 1.20 mmol H</code>; vạch <code>6.28 ppm</code> có <code>0.250 × 2 = 0.50 mmol H</code>; tỉ số <code>1.20 ÷ 0.50 = 2.40 : 1.00</code> (khớp tuyệt đối!). <i>Bẫy thường gặp:</i> (1) Đảo ngược phân số quy chuẩn số proton thành <code>N<sub>A</sub> ÷ N<sub>std</sub> = 3 ÷ 2</code> (ra kết quả phi vật lí <code>180% &gt; 100%</code>!); (2) Đếm nhầm tổng toàn bộ proton trong phân tử axit maleic (<code>4H</code>) thay vì chỉ <code>2H</code> vinylic thuộc vạch <code>6.28 ppm</code>.</p>`
        }
      ]
    },

    /* ----------------------------------------------------------------------
       ĐỀ SỐ 12 (CẤP 4 ĐỈNH CAO): OLYMPIAD QUỐC TẾ MENDELEEV (IMChO) & ĐỈNH CAO IChO
       ---------------------------------------------------------------------- */
    {
      id: "chem_exam_12",
      level: 4,
      sourceBadge: "Mendeleev IMChO & IChO",
      title: "Đề Thi Số 12 (Cấp 4 Đỉnh Cao): Olympiad Quốc Tế Mendeleev (IMChO) & Đỉnh Cao IChO",
      subtitle: "Năng lượng bền hóa trường tinh thể |CFSE| cực đại, phổ khối đồng vị polihalogen EI-MS, cân bằng hòa tan phức rửa ảnh AgBr, giải trình tự pentapeptit, động học enzyme Michaelis–Menten, định tuổi phóng xạ ¹⁴C và động học áp suất pha khí.",
      description: "Thử thách chuẩn Olympiad Hóa học Quốc tế: Định tuổi đồng vị C-14, động học áp suất pha khí, phức chất CFSE, tách kim loại thủy luyện, giải trình tự peptit và phổ học đồng vị.",
      durationMinutes: 90,
      questions: [
        /* PHẦN I (Trắc nghiệm) — Câu 1 */
        {
          type: "mcq",
          points: 1.0,
          domain: "atom",
          topicId: 401,
          subExam: 4,
          sourceTag: "Mendeleev Vòng 2",
          promptHtml: `Trong các ion phức bát diện dưới đây (đều xét với phối tử trường mạnh, cấu hình spin thấp nếu có), cấu hình electron <code>3d</code> nào có độ lớn năng lượng bền hóa trường tinh thể <code>|CFSE|</code> tính theo đơn vị <code>Δ<sub>o</sub></code> (chưa trừ năng lượng ghép đôi <code>P</code>) đạt giá trị <b>cực đại bằng <code>2.4 Δ<sub>o</sub></code></b>?`,
          options: [
            { key: "A", html: `<code>[Cr(CN)₆]³⁻</code> (<code>Cr³⁺: 3d³</code>)` },
            { key: "B", html: `<code>[Co(CN)₆]³⁻</code> (<code>Co³⁺: 3d⁶</code> spin thấp)` },
            { key: "C", html: `<code>[Zn(NH₃)₆]²⁺</code> (<code>Zn²⁺: 3d¹⁰</code>)` },
            { key: "D", html: `<code>[Mn(H₂O)₆]²⁺</code> (<code>Mn²⁺: 3d⁵</code> spin cao)` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Trong trường phối tử bát diện đều (<code>O<sub>h</sub></code>), 5 obitan <code>3d</code> tách thành phân mức thấp <code>t₂g</code> (gồm 3 obitan, mỗi electron giảm năng lượng <code>−0.4 Δ<sub>o</sub></code> so với trọng tâm cầu) và phân mức cao <code>e<sub>g</sub></code> (gồm 2 obitan, mỗi electron tăng năng lượng <code>+0.6 Δ<sub>o</sub></code>). Độ lớn năng lượng bền hóa trường tinh thể <code>|CFSE|</code> (chưa trừ năng lượng ghép đôi <code>P</code>) được tính bởi:</p><div class="math-block"><code>|CFSE| = |−0.4 · n(t₂g) + 0.6 · n(e<sub>g</sub>)| · Δ<sub>o</sub></code><br/>Để <code>|CFSE|</code> đạt <b>cực đại toàn cục</b>, phân mức bền hóa <code>t₂g</code> phải chứa tối đa <code>6</code> electron và phân mức phản bền hóa <code>e<sub>g</sub></code> phải trống hoàn toàn (<code>0</code> electron) ⇒ cấu hình <code>t₂g⁶ e<sub>g</sub>⁰</code> (<code>3d⁶</code> spin thấp): <code>|CFSE|<sub>max</sub> = 6 × 0.4 Δ<sub>o</sub></code> = <b>2.4 Δ<sub>o</sub></b>!</div><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Trong <code>[Cr(CN)₆]³⁻</code>, ion <code>Cr³⁺</code> có cấu hình <code>3d³</code> (<code>t₂g³ e<sub>g</sub>⁰</code>) nên chỉ có 3 electron làm bền hóa ở mức <code>t₂g</code>, đạt <code>|CFSE| = 3 × 0.4 Δ<sub>o</sub> = 1.2 Δ<sub>o</sub></code> (bằng đúng một nửa của <code>2.4 Δ<sub>o</sub></code>).</li><li><b>Phương án B (ĐÚNG):</b> Trong <code>[Co(CN)₆]³⁻</code>, ion <code>Co³⁺</code> có cấu hình <code>3d⁶</code> gặp phối tử trường mạnh <code>CN⁻</code> tạo trạng thái spin thấp <code>t₂g⁶ e<sub>g</sub>⁰</code> (nghịch từ, cực kỳ trơ động học), đạt <code>|CFSE| = 6 × 0.4 Δ<sub>o</sub> = 2.4 Δ<sub>o</sub></code> cao nhất trong tất cả các cấu hình <code>3dⁿ</code>.</li><li><b>Phương án C (SAI):</b> Trong <code>[Zn(NH₃)₆]²⁺</code>, ion <code>Zn²⁺</code> có phân lớp <code>3d¹⁰</code> bão hòa hoàn toàn (<code>t₂g⁶ e<sub>g</sub>⁴</code>), phần bền hóa và phản bền hóa triệt tiêu khít nhau: <code>|−6 × 0.4 + 4 × 0.6| Δ<sub>o</sub> = |−2.4 + 2.4| Δ<sub>o</sub> = 0</code>.</li><li><b>Phương án D (SAI):</b> Trong <code>[Mn(H₂O)₆]²⁺</code>, ion <code>Mn²⁺</code> có cấu hình <code>3d⁵</code> spin cao (<code>t₂g³ e<sub>g</sub>²</code>) phân bố đều mỗi obitan 1 electron nên cũng có <code>|CFSE| = |−3 × 0.4 + 2 × 0.6| Δ<sub>o</sub> = 0</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 2 */
        {
          type: "mcq",
          points: 1.0,
          domain: "lab",
          topicId: 406,
          subExam: 2,
          sourceTag: "IChO Spectroscopy",
          promptHtml: `Một dẫn xuất polihalogen của metan cho cụm vạch ion phân tử trên phổ khối EI-MS gồm 4 vạch cách nhau 2 đơn vị khối lượng <code>M : (M + 2) : (M + 4) : (M + 6)</code> có tỉ lệ cường độ tương đối xấp xỉ <code>27 : 27 : 9 : 1</code>. Hợp chất đó là:`,
          options: [
            { key: "A", html: `<code>CHBr₃</code> (bromoform)` },
            { key: "B", html: `<code>CHCl₃</code> (cloroform)` },
            { key: "C", html: `<code>CCl₄</code> (cacbon tetraclorua)` },
            { key: "D", html: `<code>CHBr₂Cl</code> (đibromoclometan)` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Trên phổ khối lượng va chạm electron (<b>EI-MS</b>), các nguyên tố halogen tạo cụm vạch đồng vị cách đều nhau <code>2 u</code> rất đặc trưng: Clo có hai đồng vị tự nhiên <code><sup>35</sup>Cl : <sup>37</sup>Cl ≈ 75% : 25% = 3 : 1</code> (đa thức sinh <code>(3 + t)</code>), còn Brom có hai đồng vị tự nhiên <code><sup>79</sup>Br : <sup>81</sup>Br ≈ 50% : 50% = 1 : 1</code> (đa thức sinh <code>(1 + t)</code>). Với phân tử chứa <code>n</code> nguyên tử <code>Cl</code> và <code>m</code> nguyên tử <code>Br</code>, cường độ tương đối của các đỉnh trong cụm ion phân tử bằng hệ số khai triển của đa thức <code>P(t) = (3 + t)ⁿ · (1 + t)ᵐ</code>:</p><div class="math-block">Cụm có 4 vạch <code>M, M+2, M+4, M+6</code> &nbsp;⇒&nbsp; Tổng số halogen <code>n + m = 3</code>.<br/>Thử với <code>n = 3, m = 0</code> (3 nguyên tử Clo): &nbsp; <code>(3 + t)³ = 3³ + 3·(3²)t + 3·(3)t² + 1·t³ = 27 + 27t + 9t² + 1t³</code>!</div><p>Tỉ lệ hệ số <code>27 : 27 : 9 : 1</code> trùng khớp tuyệt đối với phổ thực nghiệm, chứng tỏ dẫn xuất metan chứa đúng <b>3 nguyên tử Clo và 0 nguyên tử Brom</b>, hóa trị còn lại của cacbon liên kết với <code>H</code> ⇒ Hợp chất là cloroform <b><code>CHCl₃</code></b> (kiểm chứng số khối bốn vạch với <code><sup>12</sup>C = 12, <sup>1</sup>H = 1, <sup>35</sup>Cl = 35, <sup>37</sup>Cl = 37</code>: <code>M = 12 + 1 + 3 × 35 = 118 u</code>, <code>M + 2 = 120 u</code>, <code>M + 4 = 122 u</code> và <code>M + 6 = 124 u</code>).</p><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Bromoform <code>CHBr₃</code> chứa <code>3</code> nguyên tử <code>Br</code> sẽ cho khai triển <code>(1 + t)³ = 1 + 3t + 3t² + 1t³</code>, tức cụm 4 vạch đối xứng có tỉ lệ cường độ <code>1 : 3 : 3 : 1</code> (với hai vạch giữa cao gấp 3 lần vạch đầu <code>M</code>), khác hẳn tỉ lệ <code>27 : 27 : 9 : 1</code>.</li><li><b>Phương án B (ĐÚNG):</b> Cloroform <code>CHCl₃</code> chứa <code>3</code> nguyên tử <code>Cl</code> cho khai triển nhị thức Newton <code>(3 + t)³</code> có tỉ lệ cường độ 4 vạch đúng bằng <code>27 : 27 : 9 : 1</code>.</li><li><b>Phương án C (SAI):</b> Cacbon tetraclorua <code>CCl₄</code> chứa <code>4</code> nguyên tử <code>Cl</code> cho khai triển bậc bốn <code>(3 + t)⁴ = 81 + 108t + 54t² + 12t³ + 1t⁴</code>, gồm <b>5 vạch</b> từ <code>M</code> tới <code>M + 8</code> với tỉ lệ <code>81 : 108 : 54 : 12 : 1</code> (vạch <code>M + 2</code> cao hơn cả vạch <code>M</code>!).</li><li><b>Phương án D (SAI):</b> Đibromoclometan <code>CHBr₂Cl</code> chứa <code>2 Br + 1 Cl</code> cho khai triển tích <code>(1 + t)²(3 + t) = (1 + 2t + t²)(3 + t) = 3 + 7t + 5t² + 1t³</code>, tức 4 vạch có tỉ lệ <code>3 : 7 : 5 : 1</code> không khớp đề bài.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm) — Câu 3 */
        {
          type: "mcq",
          points: 1.0,
          domain: "analyt",
          topicId: 404,
          subExam: 2,
          sourceTag: "IChO Analytical",
          promptHtml: `Cho tích số tan ở <code>25 °C</code> của ba muối bạc halogenua: <code>K<sub>sp</sub>(AgCl) = 1.8 × 10⁻¹⁰</code>, <code>K<sub>sp</sub>(AgBr) = 5.0 × 10⁻¹³</code>, <code>K<sub>sp</sub>(AgI) = 8.5 × 10⁻¹⁷</code>; hằng số bền phức <code>[Ag(NH₃)₂]⁺</code> là <code>β₂ = 1.6 × 10⁷</code>, phức <code>[Ag(S₂O₃)₂]³⁻</code> là <code>β′₂ = 2.9 × 10¹³</code>, phức <code>[Ag(CN)₂]⁻</code> là <code>β″₂ = 1.0 × 10²¹</code>. Thuốc thử dùng để <b>rửa ảnh</b> (hòa tan tốt lớp <code>AgBr</code> chưa bị ánh sáng chiếu trên phim ảnh mà không độc hại chết người như xianua) là:`,
          options: [
            { key: "A", html: `Dung dịch <code>NH₃ 0.10 M</code> loãng` },
            { key: "B", html: `Dung dịch natri thiosunfat <code>Na₂S₂O₃</code>` },
            { key: "C", html: `Dung dịch <code>HNO₃</code> loãng` },
            { key: "D", html: `Dung dịch <code>NaCl</code> bão hòa` }
          ],
          correctOption: "B",
          explanationHtml: `<p><b>Bước 1 (Phân tích bản chất &amp; Thiết lập hệ thức giải chi tiết):</b> Để hòa tan hoàn toàn lớp kết tủa vàng nhạt <code>AgBr(r)</code> (<code>K<sub>sp</sub> = 5.0 × 10<sup>−13</sup></code> rất nhỏ) bằng một phối tử tạo phức <code>L</code> theo cân bằng tổng cộng <code>AgBr(r) + 2L ⇌ [AgL₂] + Br⁻</code>, hằng số cân bằng hòa tan <code>K = K<sub>sp</sub>(AgBr) · β₂</code> phải đủ lớn (<code>K &gt; 1</code> hoặc không quá nhỏ), đồng thời hóa chất phải không độc hại đối với kỹ thuật viên phòng tối:</p><div class="math-block">• Với <code>NH₃</code>: <code>K₁ = K<sub>sp</sub> · β₂ = (5.0 × 10<sup>−13</sup>) × (1.6 × 10⁷) = 8.0 × 10<sup>−6</sup> ≪ 1</code> (không hòa tan nổi <code>AgBr</code> trong <code>NH₃</code> loãng!).<br/>• Với <code>Na₂S₂O₃</code>: <code>K₂ = K<sub>sp</sub> · β′₂ = (5.0 × 10<sup>−13</sup>) × (2.9 × 10¹³)</code> = <b>14.5 &gt; 1</b> (hòa tan triệt để và an toàn!)</div><p><b>Bước 2 (Phân tích chi tiết cả 4 phương án A, B, C, D):</b></p><ul><li><b>Phương án A (SAI):</b> Dung dịch <code>NH₃ 0.10 M</code> loãng chỉ hòa tan được <code>AgCl</code> (nhờ <code>K<sub>sp</sub>(AgCl) = 1.8 × 10<sup>−10</sup></code> lớn hơn <code>AgBr</code> tới 360 lần!); với <code>AgBr</code>, hằng số <code>K₁ = 8.0 × 10<sup>−6</sup></code> quá nhỏ khiến độ tan của <code>AgBr</code> trong <code>NH₃ 0.10 M</code> chỉ đạt cỡ <code>2.8 × 10<sup>−4</sup> M</code>, không thể rửa sạch lớp nhũ tương phim ảnh.</li><li><b>Phương án B (ĐÚNG):</b> Natri thiosunfat <code>Na₂S₂O₃</code> (thuốc định hình ảnh "hypo") tạo phức <code>[Ag(S₂O₃)₂]³⁻</code> cực bền cho <code>K₂ = 14.5 &gt; 1</code>, hòa tan hoàn toàn <code>AgBr</code> theo phản ứng <code>AgBr + 2Na₂S₂O₃ ⟶ Na₃[Ag(S₂O₃)₂] + NaBr</code> và hoàn toàn không độc như muối xianua <code>CN⁻</code>.</li><li><b>Phương án C (SAI):</b> Ion <code>Br⁻</code> là bazơ liên hợp không có tính bazơ của axit mạnh <code>HBr</code>, đồng thời <code>HNO₃</code> loãng không đủ thế oxi hóa để oxi hóa <code>Br⁻</code> trong <code>AgBr</code> bền, nên <code>AgBr</code> hoàn toàn không tan trong <code>HNO₃</code> loãng.</li><li><b>Phương án D (SAI):</b> Vì <code>K<sub>sp</sub>(AgBr) ≪ K<sub>sp</sub>(AgCl)</code> nên <code>Cl⁻</code> không thể đẩy <code>Br⁻</code> ra khỏi kết tủa (cân bằng chuyển đổi muối có <code>K = 2.8 × 10<sup>−3</sup> ≪ 1</code>), do đó dung dịch <code>NaCl</code> không hòa tan được lớp <code>AgBr</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 4 */
        {
          type: "tf4",
          points: 2.0,
          domain: "org",
          topicId: 405,
          subExam: 1,
          sourceTag: "IChO Biochemistry",
          promptHtml: `Một pentapeptit mạch hở <code>P</code> tạo bởi 5 gốc α-amino axit khác nhau gồm <code>Ala, Gly, Phe, Lys, Met</code>. Biết: (i) Thoái phân Edman cho <code>Ala</code>; (ii) Cắt bằng tác nhân <code>CNBr</code> (chỉ cắt đặc hiệu liên kết peptit ở phía đầu C của <code>Met</code>) không làm đứt mạch <code>P</code> mà chỉ chuyển hóa gốc <code>Met</code> thành homoserin lacton ở nguyên một chuỗi 5 gốc; (iii) Cắt bằng Trypsin thu được một đipeptit và một tripeptit; (iv) Cắt bằng Chymotrypsin thu được một tripeptit chứa <code>Ala</code> và một đipeptit chứa <code>Met</code>. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Amino axit nằm ở đầu N (vị trí số 1) là <code>Ala</code> và amino axit nằm ở đầu C cuối cùng (vị trí số 5) là <code>Met</code>.`, isTrue: true },
            { html: `Gốc <code>Phe</code> bắt buộc nằm ở vị trí số 3 tính từ đầu N.`, isTrue: true },
            { html: `Gốc <code>Lys</code> nằm ở vị trí số 4 tính từ đầu N.`, isTrue: false },
            { html: `Trình tự duy nhất của pentapeptit <code>P</code> từ đầu N đến đầu C là <code>Ala–Lys–Phe–Gly–Met</code>.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Ký hiệu trình tự pentapeptit mạch hở <code>P</code> từ đầu N (nhóm <code>–NH₂</code> tự do) tới đầu C (nhóm <code>–COOH</code> tự do) là <code>[1]–[2]–[3]–[4]–[5]</code> tạo bởi 5 gốc khác nhau <code>{Ala, Gly, Phe, Lys, Met}</code>. Áp dụng tính đặc hiệu vị trí cắt của từng tác nhân sinh hóa:</p><div class="math-block">• (i) Thoái phân Edman (<code>PITC</code>) cắt đặc hiệu amino axit <b>đầu N</b> ⇒ <code>[1] = Ala</code>.<br/>• (ii) <code>CNBr</code> cắt liên kết peptit ở <b>phía đầu C của <code>Met</code></b>; vì <code>Met</code> có phản ứng chuyển thành homoserin lacton nhưng chuỗi 5 gốc không bị đứt ra mảnh thứ hai ⇒ phía sau <code>Met</code> không còn liên kết peptit nào ⇒ <code>[5] = Met</code> (đầu C)!<br/>• (iv) Chymotrypsin cắt ở <b>phía đầu C của gốc thơm (<code>Phe</code>)</b> tạo tripeptit chứa <code>Ala([1])</code> là <code>[1]–[2]–[3]</code> + đipeptit <code>[4]–[5]</code> ⇒ <code>[3] = Phe</code>!<br/>• (iii) Trypsin cắt ở <b>phía đầu C của gốc kiềm (<code>Lys</code>)</b> tạo 1 mảnh 2 gốc + 1 mảnh 3 gốc (chỉ có thể cắt sau <code>[2]</code> hoặc sau <code>[3]</code>); vì <code>[3]</code> đã là <code>Phe</code> nên bắt buộc <code>[2] = Lys</code>, còn vị trí duy nhất trống <code>[4] = Gly</code>!</div><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Phản ứng Edman xác nhận đầu N (<code>#1</code>) là <code>Ala</code>; phản ứng <code>CNBr</code> tạo homoserin lacton không tách mạch chứng minh <code>Met</code> không có nhóm thế nào gắn vào đầu cacboxyl của nó, tức <code>Met</code> nằm ở đầu C cuối cùng (<code>#5</code>).</li><li><b>b) [ĐÚNG]:</b> Trong 5 gốc chỉ có duy nhất <code>Phe</code> là amino axit thơm bị Chymotrypsin nhận diện cắt ở phía sau (phía đầu C). Để mảnh chứa đầu N (<code>Ala</code>) là một tripeptit <code>[1]–[2]–[3]</code> và mảnh còn lại là đipeptit <code>[4]–[5]</code> chứa <code>Met(#5)</code>, vết cắt bắt buộc nằm giữa <code>#3</code> và <code>#4</code>, nên <code>Phe</code> phải ở vị trí số <code>3</code>.</li><li><b>c) [SAI]:</b> Gốc <code>Lys</code> thực tế nằm ở <b>vị trí số <code>2</code></b> chứ không phải vị trí số <code>4</code>! Nếu giả sử <code>Lys</code> nằm ở vị trí số <code>4</code> thì enzyme Trypsin (cắt phía sau <code>Lys</code>, giữa <code>#4</code> và <code>#5</code>) sẽ cắt <code>P</code> thành một <b>tetrapeptit</b> <code>[1–2–3–4]</code> và một <b>amino axit tự do</b> <code>Met(#5)</code>, trái với dữ kiện (iii) là thu được một đipeptit <code>Ala–Lys</code> và một tripeptit <code>Phe–Gly–Met</code> (còn amino axit nằm ở vị trí số 4 chính là <b><code>Gly</code></b>).</li><li><b>d) [ĐÚNG]:</b> Ghép cả 5 vị trí đã khóa cứng duy nhất từ (i)–(iv), trình tự hoàn chỉnh từ đầu N đến đầu C của <code>P</code> là <code>Ala–Lys–Phe–Gly–Met</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 ý) — Câu 5 */
        {
          type: "tf4",
          points: 2.0,
          domain: "phys",
          topicId: 403,
          subExam: 3,
          sourceTag: "IChO Enzyme Kinetics",
          promptHtml: `Xét một phản ứng sinh hóa xúc tác bởi enzyme tuân theo phương trình động học Michaelis–Menten <code>v₀ = V<sub>max</sub> · [S] ÷ (K<sub>M</sub> + [S])</code>. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: `Ở vùng nồng độ cơ chất rất thấp (<code>[S] ≪ K<sub>M</sub></code>), tốc độ ban đầu <code>v₀ ≈ (V<sub>max</sub> / K<sub>M</sub>) · [S]</code> tuân theo động học bậc nhất đối với cơ chất <code>S</code>.`, isTrue: true },
            { html: `Ở vùng nồng độ cơ chất rất cao gây bão hòa tâm hoạt động (<code>[S] ≫ K<sub>M</sub></code>), phản ứng chuyển sang động học <b>bậc không</b> đối với <code>S</code> (<code>v₀ ≈ V<sub>max</sub></code> không tăng thêm dù tiếp tục thêm <code>S</code>).`, isTrue: true },
            { html: `Hằng số Michaelis <code>K<sub>M</sub></code> có giá trị bằng đúng nồng độ cơ chất <code>[S]</code> tại đó tốc độ phản ứng đạt <code>50% V<sub>max</sub></code>, và phụ thuộc tuyến tính vào tổng nồng độ enzyme <code>[E]₀</code>.`, isTrue: false },
            { html: `Khi thêm một chất <b>ức chế cạnh tranh</b> (<i>competitive inhibitor</i> tranh chỗ gắn vào tâm hoạt động tự do <code>E</code>), giá trị <code>V<sub>max</sub></code> giữ nguyên không đổi nhưng giá trị biểu kiến <code>K<sub>M,app</sub></code> tăng lên.`, isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Phân tích phản ứng hóa học &amp; Cân bằng nền tảng của thí nghiệm):</b> Xét sơ đồ cơ chế xúc tác enzyme kinh điển Briggs–Haldane ở trạng thái dừng (<code>d[ES]/dt = 0</code>) với tổng nồng độ tâm hoạt động <code>[E]₀ = [E] + [ES]</code>:</p><div class="math-block"><code>E + S</code> ${rxn("k₁ / k₋₁</span><span class=\"arr\">⇌</span></span> <code>ES</code> <span class=\"chem-arrow\"><span class=\"cond\">k₂")} <code>E + P</code> &nbsp;⇒&nbsp; <code>v₀</code> = ${frac("V<sub>max</sub> · [S]", "K<sub>M</sub> + [S]")} &nbsp; với &nbsp; <code>V<sub>max</sub> = k₂ · [E]₀</code> &nbsp; và &nbsp; <code>K<sub>M</sub></code> = ${frac("k₋₁ + k₂", "k₁")}</div><p>Trong đó <code>k₂</code> (còn gọi là <code>k<sub>cat</sub></code>) là số vòng quay xúc tác, <code>V<sub>max</sub></code> là tốc độ cực đại khi toàn bộ enzyme bão hòa thành phức <code>ES</code>, còn hằng số Michaelis <code>K<sub>M</sub></code> là tổ hợp các hằng số tốc độ sơ cấp phản ánh ái lực biểu kiến của enzyme đối với cơ chất.</p><p><b>Bước 2 (Chứng minh chi tiết từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Ở miền nồng độ cơ chất rất nhỏ <code>[S] ≪ K<sub>M</sub></code>, mẫu số xấp xỉ <code>K<sub>M</sub> + [S] ≈ K<sub>M</sub></code> nên phương trình rút gọn thành <code>v₀ ≈ (V<sub>max</sub> ÷ K<sub>M</sub>) · [S] = (k<sub>cat</sub> ÷ K<sub>M</sub>)[E]₀[S]</code>, tốc độ phản ứng phụ thuộc tuyến tính <b>bậc nhất</b> vào nồng độ cơ chất <code>[S]</code>.</li><li><b>b) [ĐÚNG]:</b> Ở miền nồng độ cơ chất rất lớn <code>[S] ≫ K<sub>M</sub></code>, mẫu số xấp xỉ <code>K<sub>M</sub> + [S] ≈ [S]</code> nên <code>[S]</code> ở tử và mẫu triệt tiêu nhau cho <code>v₀ ≈ V<sub>max</sub></code> không đổi (bậc động học đối với <code>S</code> bằng <b>0</b> vì <code>100%</code> tâm hoạt động của enzyme đã bị cơ chất lấp kín).</li><li><b>c) [SAI]:</b> Vế đầu đúng (thay <code>[S] = K<sub>M</sub></code> vào phương trình được <code>v₀ = V<sub>max</sub> · K<sub>M</sub> ÷ (2K<sub>M</sub>) = 0.50 V<sub>max</sub></code>), nhưng <b>vế sau hoàn toàn SAI</b>: theo biểu thức <code>K<sub>M</sub> = (k₋₁ + k₂) ÷ k₁</code>, hằng số <code>K<sub>M</sub></code> là thông số bản chất nội tại của cặp enzyme – cơ chất ở điều kiện <code>(T, pH)</code> xác định và <b>hoàn toàn không phụ thuộc</b> vào tổng nồng độ enzyme <code>[E]₀</code>! Đại lượng phụ thuộc tuyến tính vào <code>[E]₀</code> là <b><code>V<sub>max</sub> = k₂ · [E]₀</code></b> chứ không phải <code>K<sub>M</sub></code>.</li><li><b>d) [ĐÚNG]:</b> Chất ức chế cạnh tranh <code>I</code> gắn thuận nghịch vào enzyme tự do (<code>E + I ⇌ EI</code>, hằng số phân li <code>K<sub>I</sub></code>) đưa hệ số <code>α = 1 + [I] ÷ K<sub>I</sub> &gt; 1</code> vào mẫu số: <code>v₀ = (V<sub>max</sub> · [S]) ÷ (α · K<sub>M</sub> + [S])</code>. Khi tăng <code>[S] → ∞</code>, cơ chất áp đảo đẩy hết chất ức chế ra khỏi tâm hoạt động nên <b><code>V<sub>max</sub></code> giữ nguyên không đổi</b>, trong khi hằng số Michaelis biểu kiến tăng lên thành <code>K<sub>M,app</sub> = α · K<sub>M</sub> &gt; K<sub>M</sub></code>.</li></ul>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 6 */
        {
          type: "short",
          points: 1.0,
          domain: "lab",
          topicId: 406,
          subExam: 3,
          sourceTag: "IChO Preparatory",
          unit: "",
          acceptedAnswers: ["5"],
          placeholder: "Nhập độ bất bão hòa DBE...",
          promptHtml: `Hợp chất hữu cơ <code>Z</code> dùng làm tiền chất tổng hợp dược phẩm có công thức phân tử <code>C₉H₉BrO</code>. Trên phổ khối EI-MS, cụm ion phân tử cho hai vạch cường độ ngang nhau tại <code>m/z = 212</code> và <code>m/z = 214</code>; trên phổ hồng ngoại IR có đỉnh hấp thụ cacbonyl mạnh tại <code>1685 cm⁻¹</code>. Tính độ bất bão hòa <code>DBE</code> của hợp chất <code>C₉H₉BrO</code>.`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Hợp chất hữu cơ <code>Z</code> có công thức phân tử <code>C₉H₉BrO</code>, viết dưới dạng tổng quát <code>C<sub>c</sub>H<sub>h</sub>X<sub>x</sub>O<sub>o</sub>N<sub>n</sub></code> với số nguyên tử cacbon hóa trị bốn <code>c = 9</code>, số nguyên tử hiđro <code>h = 9</code>, số nguyên tử halogen hóa trị một <code>x = 1</code> (<code>Br</code>), số nguyên tử oxy hóa trị hai <code>o = 1</code>, và số nguyên tử nitơ <code>n = 0</code>. Cần tính độ bất bão hòa <code>DBE</code> (<i>Double Bond Equivalent</i> — tổng số liên kết <code>π</code> và số vòng).</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Thiết lập công thức tổng quát tính độ bất bão hòa <code>DBE</code> dựa trên định luật hóa trị nguyên tố (trong đó halogen hóa trị I tương đương hoàn toàn với <code>H</code>, còn oxy hóa trị II chèn vào mạch không làm thay đổi số nguyên tử hóa trị I bão hòa <code>2c + 2</code>):</p><div class="math-block"><code>DBE = c + 1</code> − ${frac("h + x − n", "2")}</div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Thay các chỉ số nguyên tử <code>c = 9, h = 9, x = 1, n = 0</code> của <code>C₉H₉BrO</code> vào công thức và rút gọn từng bước:</p><div class="math-block"><code>DBE = 9 + 1</code> − ${frac("9 + 1 − 0", "2")} = <code>10</code> − ${frac("10", "2")} = <code>10 − 5</code> = <b>5</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Đối chiếu toàn vẹn với dữ liệu phổ EI-MS và IR đề cho: với 2 đồng vị tự nhiên <code><sup>79</sup>Br : <sup>81</sup>Br ≈ 1 : 1</code>, khối lượng phân tử <code>C₉H₉BrO</code> cho đúng cặp vạch đôi <code>1 : 1</code> tại <code>m/z = 9×12 + 9×1 + 79 + 16 = 212</code> và <code>m/z = 214</code>! Giá trị <code>DBE = 5</code> khớp hoàn hảo với cấu trúc gồm <b><code>1</code> vòng benzen</b> (<code>DBE = 4</code>: 1 vòng + 3 liên kết <code>π</code>) cộng với <b><code>1</code> nhóm cacbonyl xeton thơm liên hợp <code>Ar–C=O</code></b> (<code>DBE = 1</code>, hấp thụ IR đặc trưng tại <code>1685 cm<sup>−1</sup></code>, ví dụ <i>α-bromopropiophenon</i> <code>C₆H₅–CO–CH(Br)–CH₃</code>). <i>Bẫy thường gặp:</i> Quên cộng nguyên tử <code>Br</code> vào tổng nguyên tử hóa trị I (tính nhầm <code>10 − 9/2 = 5.5</code> lẻ vô lí) hoặc đem trừ số nguyên tử <code>O</code>.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 7 */
        {
          type: "short",
          points: 1.0,
          domain: "atom",
          topicId: 401,
          subExam: 3,
          sourceTag: "IChO Competition",
          unit: "năm",
          acceptedAnswers: ["7575"],
          tolerance: {"value":7575,"relTol":0.003,"absTol":8},
          placeholder: "Nhập tuổi mẫu cổ vật theo năm (VD: 7575)...",
          promptHtml: `Một mảnh gỗ lấy từ con tàu đắm cổ đại có hoạt độ phóng xạ riêng của đồng vị cacbon <code>¹⁴C</code> (chu kỳ bán rã <code>t₁/₂ = 5730 năm</code>) chỉ còn bằng đúng <code>40.0%</code> so với hoạt độ phóng xạ riêng của mẫu gỗ tươi cùng loài đang sống (giả sử tỉ lệ <code>¹⁴C/¹²C</code> trong khí quyển không đổi). Tính tuổi <code>t</code> của mảnh gỗ cổ đại đó (theo đơn vị <code>năm</code>, làm tròn đến hàng đơn vị).`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Chu kỳ bán rã của đồng vị phóng xạ <code><sup>14</sup>C</code> là <code>t₁/₂ = 5730 năm</code>. Gọi <code>A₀</code> là hoạt độ phóng xạ riêng của mẫu gỗ tươi đang sống và <code>A<sub>t</sub></code> là hoạt độ phóng xạ riêng còn lại của mảnh gỗ tàu đắm cổ đại ở tuổi <code>t</code> (đơn vị: <code>năm</code>). Theo dữ kiện đo: tỉ số hoạt độ còn lại là <code>A<sub>t</sub> ÷ A₀ = 40.0% = 0.400</code>, suy ra tỉ số nghịch đảo <code>A₀ ÷ A<sub>t</sub> = 1 ÷ 0.400 = 2.500</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Mọi quá trình phân rã phóng xạ hạt nhân đều tuân theo tuyệt đối quy luật động học bậc nhất (không bị ảnh hưởng bởi nhiệt độ, áp suất hay liên kết hóa học), với hoạt độ <code>A = λ · N</code> tỉ lệ thuận trực tiếp với số hạt nhân <code><sup>14</sup>C</code> hiện diện:</p><div class="math-block"><code>A<sub>t</sub> = A₀ · e<sup>−λt</sup></code> &nbsp; với &nbsp; <code>λ</code> = ${frac("ln 2", "t₁/₂")} &nbsp;⇒&nbsp; <code>t</code> = ${frac("t₁/₂", "ln 2")} · <code>ln</code>${frac("A₀", "A<sub>t</sub>")}</div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Thay <code>t₁/₂ = 5730 năm</code>, <code>ln 2 ≈ 0.693147</code> và <code>ln(2.500) ≈ 0.916291</code> vào biểu thức để tính tuổi mẫu cổ vật:</p><div class="math-block"><code>t</code> = ${frac("5730 năm", "0.693147")} × <code>ln(2.500) = 8266.643 × 0.916291 = 7574.66 năm</code> ≈ <b>7575 năm</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm tra bằng mốc bán rã vật lí: sau <code>1</code> chu kỳ (<code>5730 năm</code>) hoạt độ còn <code>50.0%</code>; sau <code>2</code> chu kỳ (<code>11460 năm</code>) hoạt độ còn <code>25.0%</code>. Vì <code>25.0% &lt; 40.0% &lt; 50.0%</code> nên tuổi <code>t</code> bắt buộc nằm giữa <code>5730</code> và <code>11460 năm</code>; thử lại <code>(0.5)<sup>7574.66 / 5730</sup> = (0.5)<sup>1.32193</sup> = 0.4000</code> (khớp tuyệt đối!). <i>Bẫy thường gặp:</i> Đọc nhầm "còn bằng <code>40.0%</code>" thành "đã phân rã mất <code>40.0%</code>" (thay nhầm <code>A<sub>t</sub> ÷ A₀ = 0.600</code> ra <code>4223 năm</code>), hoặc bấm nhầm <code>log₁₀(2.5)</code> chia cho <code>ln 2</code> mà không đồng nhất cơ số logarit.</p>`
        },
        /* PHẦN III (Trả lời ngắn) — Câu 8 */
        {
          type: "short",
          points: 1.0,
          domain: "phys",
          topicId: 403,
          subExam: 4,
          sourceTag: "Mendeleev IMChO",
          unit: "phút",
          acceptedAnswers: ["30","30.0","30,0"],
          tolerance: {"value":30,"relTol":0.005,"absTol":0.2},
          placeholder: "Nhập thời gian theo phút (VD: 30)...",
          promptHtml: `Phản ứng nhiệt phân hoàn toàn chất khí <code>A</code> tuân theo động học bậc nhất: <code>A(k)</code> ${rxn("t°")} <code>2B(k) + C(k)</code> được thực hiện trong bình kín thể tích không đổi ở nhiệt độ <code>T</code> cố định. Tại <code>t = 0</code>, bình chỉ chứa khí <code>A</code> nguyên chất ở áp suất <code>P₀ = 200 kPa</code>. Sau <code>15.0 phút</code>, áp suất tổng cộng trong bình tăng lên đạt <code>P₁ = 400 kPa</code>. Tính thời gian <code>t₂</code> (tính từ <code>t = 0</code>, theo đơn vị <code>phút</code>) để áp suất tổng trong bình đạt <code>P₂ = 500 kPa</code>.`,
          explanationHtml: `<p><b>Bước 1: Tóm tắt dữ kiện &amp; Quy đổi số mol / đơn vị SI:</b> Phản ứng nhiệt phân hoàn toàn một chiều bậc nhất diễn ra trong bình kín đẳng tích, đẳng nhiệt (nên áp suất riêng phần của mỗi khí tỉ lệ thuận với số mol khí đó: <code>P<sub>i</sub> ∝ n<sub>i</sub></code>). Tại <code>t = 0</code>, bình chỉ có khí <code>A</code> nguyên chất với <code>P<sub>A</sub>(0) = P₀ = 200 kPa</code> (<code>P<sub>B</sub>(0) = P<sub>C</sub>(0) = 0</code>). Tại <code>t₁ = 15.0 phút</code>, áp suất tổng đạt <code>P₁ = 400 kPa</code>. Cần tìm thời điểm <code>t₂</code> (đơn vị: <code>phút</code>) để áp suất tổng đạt <code>P₂ = 500 kPa</code>.</p><p><b>Bước 2: Phương trình hóa học / Định luật bảo toàn:</b> Gọi <code>x (kPa)</code> là độ giảm áp suất riêng phần của chất phản ứng <code>A</code> tại thời điểm <code>t</code>. Thiết lập bảng áp suất riêng phần theo tỉ lệ hợp thức <code>1 : 2 : 1</code> và áp dụng Định luật Dalton cho áp suất tổng cộng <code>P(t)</code>:</p><div class="math-block"><code>A(k)</code> ${rxn("t°")} <code>2B(k) + C(k)</code> &nbsp;⇒&nbsp; <code>P<sub>A</sub> = P₀ − x</code> ; <code>P<sub>B</sub> = 2x</code> ; <code>P<sub>C</sub> = x</code><br/><code>P(t) = (P₀ − x) + 2x + x = P₀ + 2x</code> &nbsp;⇒&nbsp; <code>x</code> = ${frac("P(t) − P₀", "2")} &nbsp;và&nbsp; <code>P<sub>A</sub>(t) = P₀ − x</code></div><p><b>Bước 3: Biến đổi &amp; Thay số chi tiết:</b> Tính áp suất riêng phần còn lại của khí <code>A</code> tại hai mốc <code>P₁ = 400 kPa</code> và <code>P₂ = 500 kPa</code> rồi giải theo quy luật bậc nhất <code>ln[P₀ ÷ P<sub>A</sub>(t)] = k · t</code>:</p><div class="math-block">• Tại <code>t₁ = 15.0 phút</code> (<code>P₁ = 400 kPa</code>): <code>x₁</code> = ${frac("400 − 200", "2")} = <code>100 kPa ⇒ P<sub>A</sub>(t₁) = 200 − 100 = 100 kPa</code> = ${frac("1", "2")}<code>P₀</code> ⇒ <code>t₁/₂ = 15.0 phút</code>!<br/>• Khi <code>P₂ = 500 kPa</code>: <code>x₂</code> = ${frac("500 − 200", "2")} = <code>150 kPa ⇒ P<sub>A</sub>(t₂) = 200 − 150 = 50 kPa</code> = ${frac("1", "4")}<code>P₀</code> (qua đúng 2 chu kỳ bán hủy) ⇒ <code>t₂ = 2 × 15.0</code> = <b>30.0 phút</b></div><p><b>Bước 4: Kiểm chứng bảo toàn &amp; Bẫy cần tránh:</b> Kiểm tra giới hạn tại <code>t → ∞</code> (khi <code>A</code> phân hủy hết <code>x<sub>max</sub> = 200 kPa</code>): <code>P<sub>∞</sub> = 3P₀ = 600 kPa</code>; tại <code>t₂ = 30.0 phút</code>, <code>P<sub>A</sub> = 50 kPa</code>, <code>P<sub>B</sub> = 300 kPa</code>, <code>P<sub>C</sub> = 150 kPa</code> có tổng đúng bằng <code>50 + 300 + 150 = 500 kPa</code> (khớp 100%!). <i>Bẫy thường gặp:</i> (1) Viết nhầm <code>P(t) = P₀ + x</code> do quên hệ số <code>2B + 1C = 3</code> phân tử khí sinh ra từ <code>1</code> phân tử <code>A</code> (độ tăng ròng là <code>Δn = +2</code> nên phải là <code>+2x</code>); (2) Áp dụng định luật bậc 1 trực tiếp lên áp suất tổng <code>P(t)</code> thay vì áp suất riêng phần <code>P<sub>A</sub>(t)</code>.</p>`
        }
      ]
    }
  ];

  /* ========================================================================
     PHẦN 2: 32 BỘ SINH BÀI TẬP BIẾN SỐ ĐỘNG (PARAMETRIC DRILL GENERATORS)
     Phủ trọn 100% (32/32 chuyên đề) xuyên suốt 4 Cấp độ (8 bộ / Cấp độ):
       • Cấp 1 (101–108): Đồng vị, Bảo toàn khối lượng, Đường chéo, Nhiệt phản ứng, Đốt cháy hữu cơ, Chiết KD, Kháng axit pH, Eudiometer
       • Cấp 2 (201–208): Bảng tuần hoàn, Khử oxit CO, Đồ thị CO₂, Đồ thị Al(OH)₃, Xà phòng hóa este, Muối ngậm nước, Beer–Lambert, Giản đồ TGA
       • Cấp 3 (301–308): Tinh thể FCC/BCC, Quy đổi Fe–O, Đệm pH, Gibbs–Kp, Quay cực Biot %ee, Chuẩn độ KIO₃, Nghiệm lạnh Raoult, Chu trình Born–Haber
       • Cấp 4 (401–408): Trường tinh thể CFSE, Điện phân Faraday, Động học Arrhenius, Tách Ksp theo pH, Thủy phân kiềm peptit, Phổ IR Hooke, Diels–Alder Eyring, Phổ qNMR
     ======================================================================== */
  const ensureRng = (rng) => (rng && typeof rng.pick === 'function' && typeof rng.int === 'function')
    ? rng
    : {
        next: () => Math.random(),
        int: (min, max) => min + Math.floor(Math.random() * (max - min + 1)),
        pick: (arr) => arr[Math.floor(Math.random() * arr.length)]
      };

  window.PARAMETRIC_DRILL_GENERATORS = {
    // 101: Nguyên tử khối trung bình từ phổ đồng vị
    101: function (rng) {
      rng = ensureRng(rng);
      const elements = [
        { sym: 'Cu', name: 'Đồng', z: 29, a1: 63, a2: 65, p1Min: 65, p1Max: 75 },
        { sym: 'Cl', name: 'Clo', z: 17, a1: 35, a2: 37, p1Min: 70, p1Max: 80 },
        { sym: 'Br', name: 'Brom', z: 35, a1: 79, a2: 81, p1Min: 46, p1Max: 55 },
        { sym: 'Ag', name: 'Bạc', z: 47, a1: 107, a2: 109, p1Min: 48, p1Max: 56 }
      ];
      const el = rng.pick(elements);
      const p1 = rng.int(el.p1Min, el.p1Max);
      const p2 = 100 - p1;
      const term1 = el.a1 * p1;
      const term2 = el.a2 * p2;
      const totalNum = term1 + term2;
      const avg = totalNum / 100;
      const ansStr = avg.toFixed(2);
      return {
        title: `Tính Nguyên Tử Khối Trung Bình Mẫu ${el.name} (${el.sym})`,
        statementHtml: `Phân tích phổ khối một mẫu khoáng vật chứa nguyên tố <b>${el.name} (<code>${el.sym}</code>, <code>Z = ${el.z}</code>)</b> thu được hai đồng vị bền là <code><sup>${el.a1}</sup>${el.sym}</code> (chiếm <code>${p1}%</code> số nguyên tử) và <code><sup>${el.a2}</sup>${el.sym}</code> (chiếm <code>${p2}%</code> số nguyên tử). Tính nguyên tử khối trung bình <code>A̅</code> của mẫu ${el.name} trên (lấy chính xác đến 2 chữ số thập phân).`,
        unit: '',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: avg, relTol: 0.002, absTol: 0.015 },
        answerDisplay: ansStr,
        hintHtml: `Áp dụng công thức trung bình cộng gia quyền theo phần trăm số nguyên tử: <code>A̅ = (${el.a1} × ${p1} + ${el.a2} × ${p2}) ÷ 100</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt dữ kiện phổ khối &amp; Kiểm tra bảo toàn thành phần):</b> Mẫu nguyên tố ${el.name} (<code>${el.sym}</code>, <code>Z = ${el.z}</code>) gồm hai đồng vị bền có số khối <code>A₁ = ${el.a1}</code> (<code>${el.a1 - el.z}</code> nơtron, chiếm <code>x₁ = ${p1}%</code> số nguyên tử) và <code>A₂ = ${el.a2}</code> (<code>${el.a2 - el.z}</code> nơtron, chiếm <code>x₂ = ${p2}%</code> số nguyên tử; kiểm tra tổng <code>x₁ + x₂ = ${p1}% + ${p2}% = 100%</code>).</p>` +
          `<p><b>Bước 2 (Thiết lập công thức nguyên tử khối trung bình gia quyền):</b> Coi nguyên tử khối mỗi đồng vị xấp xỉ bằng số khối <code>A = p + n</code>, ta có hệ thức trung bình cộng gia quyền:</p>` +
          `<div class="math-block"><code>A̅(${el.sym})</code> = ${frac('A₁ · x₁ + A₂ · x₂', 'x₁ + x₂')} = ${frac('A₁ · x₁ + A₂ · x₂', '100')}</div>` +
          `<p><b>Bước 3 (Thay số biến thiên &amp; Biến đổi tuần tự):</b> Thay <code>A₁ = ${el.a1}</code>, <code>x₁ = ${p1}</code>, <code>A₂ = ${el.a2}</code>, <code>x₂ = ${p2}</code> vào biểu thức:</p>` +
          `<div class="math-block"><code>A̅(${el.sym})</code> = ${frac(`${el.a1} × ${p1} + ${el.a2} × ${p2}`, '100')} = ${frac(`${term1} + ${term2}`, '100')} = ${frac(String(totalNum), '100')} = <b>${ansStr}</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy):</b> Kiểm tra bằng công thức nội suy tuyến tính: <code>${el.a1} + (${el.a2} − ${el.a1}) × (${p2} ÷ 100) = ${el.a1} + 2 × ${(p2 / 100).toFixed(2)} = ${ansStr}</code>, luôn thỏa mãn bất đẳng thức kẹp <code>${el.a1} &lt; ${ansStr} &lt; ${el.a2}</code> (tránh bẫy lấy trung bình cộng giản đơn không trọng số <code>(${el.a1} + ${el.a2}) ÷ 2 = ${((el.a1 + el.a2) / 2).toFixed(2)}</code> hoặc gán nhầm phần trăm giữa hai đồng vị).</p>`
      };
    },

    // 102: Bảo toàn khối lượng muối clorua khan khi hòa tan hỗn hợp hai kim loại hóa trị II vào HCl
    102: function (rng) {
      rng = ensureRng(rng);
      const pairs = [
        { m1Sym: 'Mg', m1Name: 'magie', mw1: 24.0, m2Sym: 'Fe', m2Name: 'sắt', mw2: 56.0 },
        { m1Sym: 'Mg', m1Name: 'magie', mw1: 24.0, m2Sym: 'Zn', m2Name: 'kẽm', mw2: 65.0 },
        { m1Sym: 'Fe', m1Name: 'sắt', mw1: 56.0, m2Sym: 'Zn', m2Name: 'kẽm', mw2: 65.0 }
      ];
      const pr = rng.pick(pairs);
      const n1 = +(rng.pick([2, 3, 4, 5]) * 0.05).toFixed(2);
      const n2 = +(rng.pick([2, 3, 4, 5]) * 0.05).toFixed(2);
      const nH2 = +(n1 + n2).toFixed(2);
      const mMetal = +(n1 * pr.mw1 + n2 * pr.mw2).toFixed(2);
      const vH2 = +(nH2 * 24.79).toFixed(4);
      const vH2Disp = Number(vH2.toFixed(4)).toString();
      const mCl = +(nH2 * 71.0).toFixed(2);
      const mSalt = +(mMetal + mCl).toFixed(2);
      const ansStr = Number.isInteger(mSalt) ? mSalt.toFixed(1) : mSalt.toFixed(2).replace(/0$/, '');
      const acc = [String(mSalt), ansStr, mSalt.toFixed(2), ansStr.replace('.', ','), mSalt.toFixed(2).replace('.', ',')];
      return {
        title: `Bảo Toàn Khối Lượng Muối Clorua Khan Từ Hỗn Hợp (${pr.m1Sym}, ${pr.m2Sym}) + HCl`,
        statementHtml: `Hòa tan hoàn toàn <code>${mMetal} g</code> hỗn hợp bột gồm hai kim loại <b>${pr.m1Name} (<code>${pr.m1Sym}</code>)</b> và <b>${pr.m2Name} (<code>${pr.m2Sym}</code>)</b> vào dung dịch axit <code>HCl</code> lấy dư. Sau khi phản ứng kết thúc, thu được <code>${vH2Disp} L</code> khí <code>H₂</code> ở đkc (<code>25 °C, 1 bar</code>, thể tích mol khí <code>24.79 L/mol</code>) và dung dịch muối clorua <code>X</code>. Cô cạn cẩn thận dung dịch <code>X</code> trong khí quyển trơ, tính khối lượng hỗn hợp muối clorua khan thu được (cho <code>${pr.m1Sym} = ${pr.mw1}, ${pr.m2Sym} = ${pr.mw2}, H = 1.0, Cl = 35.5</code>).`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set(acc)),
        tolerance: { value: mSalt, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Tính <code>n(H₂) = ${vH2Disp} ÷ 24.79 = ${nH2.toFixed(2)} mol</code>. Bảo toàn nguyên tố Hiđro suy ra <code>n(HCl phản ứng) = 2·n(H₂)</code> và áp dụng công thức muối clorua khan: <code>m<sub>muối</sub> = m<sub>KL</sub> + 71.0 · n(H₂)</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi số mol khí chuẩn đkc):</b> Khối lượng hỗn hợp hai kim loại ban đầu là <code>m<sub>KL</sub> = ${mMetal} g</code>. Số mol khí hiđro thoát ra ở đkc (<code>24.79 L/mol</code>) là <code>n(H₂) = ${vH2Disp} ÷ 24.79 = ${nH2.toFixed(2)} mol</code> (khối lượng khí <code>m(H₂) = ${nH2.toFixed(2)} × 2.0 = ${(nH2 * 2).toFixed(2)} g</code>).</p>` +
          `<p><b>Bước 2 (Bảo toàn nguyên tố Hiđro &amp; Định luật Bảo toàn Khối lượng):</b> Toàn bộ nguyên tử <code>H</code> trong phân tử <code>HCl</code> đã phản ứng chuyển hết thành khí <code>H₂↑</code> (<code>M(HCl) = 1.0 + 35.5 = 36.5 g/mol</code>):</p>` +
          `<div class="math-block"><code>${pr.m1Sym}, ${pr.m2Sym} + 2HCl</code> ${rxn('')} <code>MCl₂ + H₂↑</code> &nbsp;⇒&nbsp; <code>n(HCl) = 2 · n(H₂)</code> ; <code>n(Cl⁻ trong muối) = 2 · n(H₂)</code><br/><code>m<sub>muối khan</sub> = m<sub>KL</sub> + m(HCl) − m(H₂) = m<sub>KL</sub> + (2 × 36.5 − 2.0) · n(H₂) = m<sub>KL</sub> + 71.0 · n(H₂)</code></div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Thế <code>m<sub>KL</sub> = ${mMetal} g</code> và <code>n(H₂) = ${nH2.toFixed(2)} mol</code> vào biểu thức bảo toàn:</p>` +
          `<div class="math-block"><code>m(Cl⁻) = 71.0 × ${nH2.toFixed(2)} = ${mCl.toFixed(2)} g</code> &nbsp;⇒&nbsp; <code>m<sub>muối khan</sub> = ${mMetal} + ${mCl.toFixed(2)}</code> = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng hệ phương trình thành phần &amp; Bẫy cần tránh):</b> Giải hệ <code>n(${pr.m1Sym}) + n(${pr.m2Sym}) = ${nH2.toFixed(2)}</code> và <code>${pr.mw1}·n(${pr.m1Sym}) + ${pr.mw2}·n(${pr.m2Sym}) = ${mMetal}</code> cho nghiệm dương thực tế <code>n(${pr.m1Sym}) = ${n1.toFixed(2)} mol, n(${pr.m2Sym}) = ${n2.toFixed(2)} mol</code>; tổng khối lượng <code>${pr.m1Sym}Cl₂ + ${pr.m2Sym}Cl₂ = ${n1.toFixed(2)}×${pr.mw1 + 71} + ${n2.toFixed(2)}×${pr.mw2 + 71} = ${ansStr} g</code> (khớp 100%; tránh bẫy cộng nhầm <code>35.5 · n(H₂)</code> do quên hệ số <code>2</code> nguyên tử Clo tương ứng với <code>1</code> phân tử <code>H₂</code>!).</p>`
      };
    },

    // 103: Quy tắc đường chéo pha trộn dung dịch
    103: function (rng) {
      rng = ensureRng(rng);
      const c1 = rng.pick([8, 10, 12, 15]);
      const gap1 = rng.pick([5, 6, 8, 10]);
      const cTarget = c1 + gap1;
      const ratioIdx = rng.pick([1, 2]);
      const gap2 = gap1 * ratioIdx;
      const c2 = cTarget + gap2;
      const m1 = rng.pick([120, 150, 180, 200, 240, 300]);
      const m2 = (m1 * gap1) / gap2;
      const ansStr = Number.isInteger(m2) ? String(m2) : m2.toFixed(1);
      const mSolute1 = +(m1 * c1 / 100).toFixed(2);
      const mSolute2 = +(m2 * c2 / 100).toFixed(2);
      const mSoluteTot = +(mSolute1 + mSolute2).toFixed(2);
      const mTotal = +(m1 + m2).toFixed(1);
      return {
        title: 'Pha Trộn Dung Dịch Theo Quy Tắc Đường Chéo',
        statementHtml: `Cần trộn thêm bao nhiêu gam dung dịch <code>NaCl ${c2}%</code> vào <code>${m1} g</code> dung dịch <code>NaCl ${c1}%</code> và khuấy đều đến đồng nhất để thu được dung dịch mới có nồng độ đúng bằng <code>${cTarget}%</code>?`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set([ansStr, m2.toFixed(1), ansStr.replace('.', ','), m2.toFixed(1).replace('.', ',')])),
        tolerance: { value: m2, relTol: 0.004, absTol: 0.1 },
        answerDisplay: ansStr,
        hintHtml: `Dùng sơ đồ đường chéo: <code>m₁ ÷ m₂ = (${c2} − ${cTarget}) ÷ (${cTarget} − ${c1}) = ${gap2} ÷ ${gap1}</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Gọi ẩn khối lượng):</b> Dung dịch 1 đã biết có khối lượng <code>m₁ = ${m1} g</code>, nồng độ <code>C₁% = ${c1}%</code> (chứa <code>m<sub>ct(1)</sub> = ${m1} × ${c1}% = ${mSolute1} g NaCl</code>, <code>M(NaCl) = 23.0 + 35.5 = 58.5 g/mol</code>). Gọi <code>m₂ (g)</code> là khối lượng dung dịch 2 có nồng độ <code>C₂% = ${c2}%</code> cần trộn thêm để đạt nồng độ đích <code>C% = ${cTarget}%</code> (thỏa mãn <code>${c1}% &lt; ${cTarget}% &lt; ${c2}%</code>).</p>` +
          `<p><b>Bước 2 (Thiết lập bảo toàn chất tan &amp; Quy tắc đường chéo):</b> Bảo toàn khối lượng muối <code>NaCl</code> và tổng khối lượng dung dịch trước – sau khi pha trộn dẫn tới tỉ lệ nghịch với độ chênh nồng độ:</p>` +
          `<div class="math-block"><code>m₁ · C₁% + m₂ · C₂% = (m₁ + m₂) · C%</code> &nbsp;⇔&nbsp; ${frac('m₁', 'm₂')} = ${frac('C₂% − C%', 'C% − C₁%')}</div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Thay <code>m₁ = ${m1} g</code>, <code>C₁% = ${c1}%</code>, <code>C₂% = ${c2}%</code> và <code>C% = ${cTarget}%</code> vào hệ thức đường chéo:</p>` +
          `<div class="math-block">${frac(`${m1}`, 'm₂')} = ${frac(`${c2} − ${cTarget}`, `${cTarget} − ${c1}`)} = ${frac(String(gap2), String(gap1))} &nbsp;⇒&nbsp; <code>m₂</code> = ${m1} × ${frac(String(gap1), String(gap2))} = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Thử lại bảo toàn chất tan &amp; Bẫy cần tránh):</b> Tổng khối lượng <code>NaCl</code> sau trộn là <code>m<sub>ct</sub> = ${mSolute1} + (${ansStr} × ${c2}%) = ${mSolute1} + ${mSolute2} = ${mSoluteTot} g</code> trên tổng khối lượng dung dịch <code>m<sub>dd</sub> = ${m1} + ${ansStr} = ${mTotal} g</code>, cho nồng độ <code>(${mSoluteTot} ÷ ${mTotal}) × 100% = ${cTarget}%</code> (khớp 100%; tránh bẫy viết thuận tỉ lệ <code>m₁ ÷ m₂ = (C% − C₁%) ÷ (C₂% − C%)</code> bị đảo ngược tử – mẫu!).</p>`
      };
    },

    // 104: Nhiệt lượng kế cốc xốp xác định nhiệt độ cuối của dung dịch tỏa nhiệt / thu nhiệt
    104: function (rng) {
      rng = ensureRng(rng);
      const reagents = [
        { formula: 'CaO', name: 'vôi sống khan', mw: 56.0, dH: -65.0, eq: `<code>CaO(r) + H₂O(l)</code> ${rxn('')} <code>Ca(OH)₂(dd)</code>`, typeLabel: 'tỏa nhiệt' },
        { formula: 'NaOH', name: 'natri hiđroxit rắn', mw: 40.0, dH: -44.5, eq: `<code>NaOH(r)</code> ${rxn('H₂O')} <code>Na⁺(dd) + OH⁻(dd)</code>`, typeLabel: 'tỏa nhiệt' },
        { formula: 'NH₄NO₃', name: 'muối amoni nitrat khan', mw: 80.0, dH: 25.6, eq: `<code>NH₄NO₃(r)</code> ${rxn('H₂O')} <code>NH₄⁺(dd) + NO₃⁻(dd)</code>`, typeLabel: 'thu nhiệt' },
        { formula: 'KCl', name: 'muối kali clorua khan', mw: 74.5, dH: 17.2, eq: `<code>KCl(r)</code> ${rxn('H₂O')} <code>K⁺(dd) + Cl⁻(dd)</code>`, typeLabel: 'thu nhiệt' }
      ];
      const rg = rng.pick(reagents);
      const nMol = rng.pick([0.10, 0.15, 0.20, 0.25]);
      const mSample = +(nMol * rg.mw).toFixed(2);
      const t0 = rng.pick([20.0, 22.0, 24.0, 25.0]);
      const mSol = rng.pick([200, 250, 300, 400]);
      const cSpec = 4.18;
      const qSolJ = -nMol * rg.dH * 1000;
      const dT = qSolJ / (mSol * cSpec);
      const tFinal = +(t0 + dT).toFixed(1);
      const ansStr = tFinal.toFixed(1);
      return {
        title: `Nhiệt Lượng Kế Cốc Xốp Với Quá Trình Hòa Tan ${rg.formula} (${rg.typeLabel})`,
        statementHtml: `Cho nhanh <code>${mSample} g</code> <b>${rg.name} (<code>${rg.formula}</code>, <code>M = ${rg.mw.toFixed(1)} g/mol</code>)</b> vào nhiệt lượng kế cốc xốp cách nhiệt lý tưởng chứa nước ở nhiệt độ ban đầu <code>t₀ = ${t0.toFixed(1)} °C</code>, khuấy nhẹ cho tới khi tan hết tạo thành <code>${mSol} g</code> dung dịch đồng nhất. Biết biến thiên enthalpy chuẩn của quá trình là <code>ΔH° = ${rg.dH > 0 ? '+' : '−'}${Math.abs(rg.dH).toFixed(1)} kJ/mol</code> và nhiệt dung riêng của dung dịch thu được là <code>c = 4.18 J/(g·°C)</code>. Tính nhiệt độ cuối cùng <code>t<sub>cuối</sub></code> của dung dịch trong cốc (theo <code>°C</code>, làm tròn đến 1 chữ số thập phân).`,
        unit: '°C',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: tFinal, relTol: 0.006, absTol: 0.15 },
        answerDisplay: ansStr,
        hintHtml: `Tính <code>n(${rg.formula}) = ${mSample} ÷ ${rg.mw.toFixed(1)} = ${nMol.toFixed(2)} mol</code>. Đổi <code>ΔH°</code> ra <code>J/mol</code>, chú ý quy ước dấu nhiệt lượng dung dịch nhận: <code>Q<sub>dd</sub> = −n · ΔH° = m<sub>dd</sub> · c · (t<sub>cuối</sub> − t₀)</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt dữ kiện nhiệt lượng kế &amp; Quy đổi đơn vị chuẩn J):</b> Số mol chất rắn đem hòa tan là <code>n(${rg.formula}) = ${mSample} ÷ ${rg.mw.toFixed(1)} = ${nMol.toFixed(2)} mol</code>. Đổi enthalpy mol sang Jun: <code>ΔH° = ${rg.dH > 0 ? '+' : '−'}${Math.abs(rg.dH).toFixed(1)} kJ/mol = ${rg.dH * 1000} J/mol</code>; khối lượng toàn bộ dung dịch nhận/nhường nhiệt là <code>m<sub>dd</sub> = ${mSol} g</code> với <code>c = 4.18 J/(g·°C)</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập phương trình cân bằng nhiệt trong cốc xốp đoạn nhiệt):</b> Xét quá trình ${rg.eq} trong hệ cách nhiệt không thất thoát nhiệt ra ngoài:</p>` +
          `<div class="math-block"><code>Q<sub>dd</sub> = −Q<sub>pư</sub> = −n · ΔH° = m<sub>dd</sub> · c · Δt</code> &nbsp;⇒&nbsp; <code>Δt</code> = ${frac('−n · ΔH°', 'm<sub>dd</sub> · c')} &nbsp;;&nbsp; <code>t<sub>cuối</sub> = t₀ + Δt</code></div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính nhiệt lượng trao đổi <code>Q<sub>dd</sub></code> (theo <code>J</code>), độ biến thiên nhiệt độ <code>Δt</code> và suy ra <code>t<sub>cuối</sub></code>:</p>` +
          `<div class="math-block"><code>Q<sub>dd</sub> = −(${nMol.toFixed(2)} mol) × (${rg.dH * 1000} J/mol) = ${qSolJ > 0 ? '+' : ''}${qSolJ.toFixed(0)} J</code><br/><code>Δt</code> = ${frac(`${qSolJ.toFixed(0)} J`, `${mSol} g × 4.18 J/(g·°C)`)} = ${frac(`${qSolJ.toFixed(0)}`, `${(mSol * cSpec).toFixed(1)}`)} = <code>${dT >= 0 ? '+' : ''}${dT.toFixed(2)} °C</code> &nbsp;⇒&nbsp; <code>t<sub>cuối</sub> = ${t0.toFixed(1)} + (${dT.toFixed(2)})</code> ≈ <b>${ansStr} °C</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng quy ước dấu vật lí &amp; Cảnh báo bẫy):</b> Vì <code>ΔH° ${rg.dH < 0 ? '&lt; 0 (quá trình tỏa nhiệt)' : '&gt; 0 (quá trình thu nhiệt)'}</code> nên nhiệt độ dung dịch bắt buộc <b>${rg.dH < 0 ? `tăng lên (${ansStr} °C &gt; ${t0.toFixed(1)} °C)` : `hạ xuống (${ansStr} °C &lt; ${t0.toFixed(1)} °C)`}</b> (tránh bẫy quên đổi <code>kJ</code> sang <code>J</code> làm sai lệch <code>1000</code> lần hoặc quên dấu trừ trong <code>Q<sub>dd</sub> = −n · ΔH°</code>!).</p>`
      };
    },

    // 105: Phân tích đốt cháy Liebig hợp chất hữu cơ C, H, O qua dây chuyền bình H2SO4 đặc - KOH
    105: function (rng) {
      rng = ensureRng(rng);
      const organics = [
        { name: 'axit axetic', formula: 'C₂H₄O₂', c: 2, h: 4, o: 2 },
        { name: 'ancol etylic', formula: 'C₂H₆O', c: 2, h: 6, o: 1 },
        { name: 'axeton', formula: 'C₃H₆O', c: 3, h: 6, o: 1 },
        { name: 'etyl axetat', formula: 'C₄H₈O₂', c: 4, h: 8, o: 2 },
        { name: 'etylen glicol', formula: 'C₂H₆O₂', c: 2, h: 6, o: 2 },
        { name: 'metyl fomat', formula: 'C₂H₄O₂', c: 2, h: 4, o: 2 },
        { name: 'ancol propylic', formula: 'C₃H₈O', c: 3, h: 8, o: 1 }
      ];
      const org = rng.pick(organics);
      const mw = org.c * 12.0 + org.h * 1.0 + org.o * 16.0;
      const nMol = rng.pick([0.05, 0.06, 0.08, 0.10, 0.12, 0.15]);
      const mSample = +(nMol * mw).toFixed(2);
      const nCO2 = +(nMol * org.c).toFixed(3);
      const nH2O = +(nMol * (org.h / 2)).toFixed(3);
      const mH2O = +(nH2O * 18.0).toFixed(2);
      const mCO2 = +(nCO2 * 44.0).toFixed(2);
      const mC = +(nCO2 * 12.0).toFixed(2);
      const mH = +(nH2O * 2.0).toFixed(2);
      const mO = +(nMol * org.o * 16.0).toFixed(2);
      const ansStr = Number.isInteger(mO) ? mO.toFixed(1) : mO.toFixed(2).replace(/0$/, '');
      const acc = [String(mO), ansStr, mO.toFixed(2), ansStr.replace('.', ','), mO.toFixed(2).replace('.', ',')];
      return {
        title: 'Phân Tích Đốt Cháy Hữu Cơ Liebig & Định Lượng Nguyên Tố Oxy Trong Mẫu',
        statementHtml: `Đốt cháy hoàn toàn <code>${mSample} g</code> một hợp chất hữu cơ tinh khiết <code>Z</code> (chứa các nguyên tố <code>C, H, O</code>) bằng luồng khí <code>O₂</code> khô dư. Dẫn toàn bộ sản phẩm cháy đi chậm lần lượt qua <b>Bình 1</b> đựng <code>H₂SO₄</code> đặc dư và <b>Bình 2</b> đựng dung dịch <code>KOH</code> đặc dư, thấy khối lượng Bình 1 tăng thêm <code>${mH2O} g</code> và khối lượng Bình 2 tăng thêm <code>${mCO2} g</code>. Cho <code>C = 12.0, H = 1.0, O = 16.0</code>. Tính khối lượng nguyên tố oxy <code>m(O)</code> có sẵn bên trong <code>${mSample} g</code> mẫu chất <code>Z</code> ban đầu (theo đơn vị <code>g</code>).`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set(acc)),
        tolerance: { value: mO, relTol: 0.004, absTol: 0.03 },
        answerDisplay: ansStr,
        hintHtml: `Bình 1 giữ lại <code>H₂O</code> (<code>n(H₂O) = ${mH2O} ÷ 18.0 = ${nH2O} mol ⇒ m(H) = 2 · n(H₂O)</code>); Bình 2 giữ lại <code>CO₂</code> (<code>n(CO₂) = ${mCO2} ÷ 44.0 = ${nCO2} mol ⇒ m(C) = 12 · n(CO₂)</code>). Lấy <code>m(Z) − m(C) − m(H)</code> để tìm <code>m(O)</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Nhận diện vai trò dây chuyền bình hấp thụ Liebig &amp; Đổi số mol):</b> Bình 1 đựng <code>H₂SO₄</code> đặc hút chọn lọc toàn bộ hơi nước nên <code>m(H₂O) = ${mH2O} g ⇒ n(H₂O) = ${mH2O} ÷ 18.0 = ${nH2O} mol</code>. Bình 2 đựng <code>KOH</code> đặc hấp thụ toàn bộ khí axit <code>CO₂</code> nên <code>m(CO₂) = ${mCO2} g ⇒ n(CO₂) = ${mCO2} ÷ 44.0 = ${nCO2} mol</code>.</p>` +
          `<p><b>Bước 2 (Bảo toàn nguyên tố C, H &amp; Cân bằng khối lượng thành phần mẫu Z):</b> Vì khí <code>O₂</code> bơm từ ngoài vào đã tham gia tạo thành <code>CO₂</code> và <code>H₂O</code>, ta <b>không được cộng trực tiếp oxy trong sản phẩm cháy</b> mà phải tách riêng <code>m(C)</code>, <code>m(H)</code> rồi trừ khỏi <code>m(Z)</code>:</p>` +
          `<div class="math-block"><code>m(C) = 12.0 · n(CO₂)</code> &nbsp;;&nbsp; <code>m(H) = 2.0 · n(H₂O)</code> &nbsp;⇒&nbsp; <code>m(O trong Z) = m(Z) − [m(C) + m(H)]</code></div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính khối lượng cacbon, khối lượng hiđro và suy ra khối lượng nguyên tố oxy trong mẫu <code>Z</code>:</p>` +
          `<div class="math-block"><code>m(C) = 12.0 × ${nCO2} = ${mC} g</code> &nbsp;;&nbsp; <code>m(H) = 2.0 × ${nH2O} = ${mH} g</code><br/><code>m(O trong Z) = ${mSample} − (${mC} + ${mH}) = ${mSample} − ${(mC + mH).toFixed(2)}</code> = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng công thức thực nghiệm &amp; Cảnh báo bẫy):</b> Đổi <code>n(O) = ${ansStr} ÷ 16.0 = ${(nMol * org.o).toFixed(3)} mol</code>; lập tỉ lệ <code>n(C) : n(H) : n(O) = ${nCO2} : ${(2 * nH2O).toFixed(3)} : ${(nMol * org.o).toFixed(3)} = ${org.c} : ${org.h} : ${org.o}</code> khớp khít với ${org.name} (<code>${org.formula}</code>)! <i>Bẫy cần tránh:</i> Quên nhân <code>2</code> khi tính <code>n(H) = 2 · n(H₂O)</code> hoặc gán ngược Bình 1 hấp thụ <code>CO₂</code>.</p>`
      };
    },

    // 106: Chiết lỏng - lỏng lặp lại nhiều bậc trong phễu chiết theo hệ số phân bố KD
    106: function (rng) {
      rng = ensureRng(rng);
      const systems = [
        { solute: 'iot (I₂)', orgSolv: 'cacbon tetraclorua (CCl₄)', kdList: [8, 12, 16] },
        { solute: 'axit benzoic (C₆H₅COOH)', orgSolv: 'đietyl ete ((C₂H₅)₂O)', kdList: [6, 9, 14] },
        { solute: 'caffein', orgSolv: 'điclometan (CH₂Cl₂)', kdList: [4, 8, 10] }
      ];
      const sys = rng.pick(systems);
      const kd = rng.pick(sys.kdList);
      const vAq = 100;
      const vOrg = rng.pick([25, 50]);
      const nSteps = rng.pick([2, 3]);
      const m0Mg = rng.pick([400, 500, 600, 800, 1000]);
      const q = vAq / (vAq + kd * vOrg);
      const mRem = m0Mg * Math.pow(q, nSteps);
      const singleQ = vAq / (vAq + kd * (nSteps * vOrg));
      const mSingle = m0Mg * singleQ;
      const ansVal = +mRem.toFixed(2);
      const ansStr = Number.isInteger(ansVal) ? ansVal.toFixed(1) : ansVal.toFixed(2).replace(/0$/, '');
      const acc = [String(ansVal), ansStr, mRem.toFixed(1), mRem.toFixed(2), ansStr.replace('.', ','), mRem.toFixed(2).replace('.', ',')];
      return {
        title: `Chiết Lỏng – Lỏng ${nSteps} Bậc Liên Tiếp Trong Phễu Chiết Với ${sys.solute}`,
        statementHtml: `Một mẫu dung dịch nước thể tích <code>V<sub>nước</sub> = ${vAq} mL</code> hòa tan <code>m₀ = ${m0Mg} mg</code> <b>${sys.solute}</b>. Học sinh tiến hành chiết tách chất tan trong phễu chiết ở nhiệt độ không đổi bằng dung môi hữu cơ <b>${sys.orgSolv}</b> (không tan lẫn với nước, hệ số phân bố nồng độ <code>K<sub>D</sub> = C<sub>hc</sub> ÷ C<sub>nước</sub> = ${kd}</code>) theo quy trình <b>chiết lặp <code>n = ${nSteps}</code> lần liên tiếp</b>, mỗi lần đều dùng đúng <code>V<sub>hc</sub> = ${vOrg} mL</code> dung môi hữu cơ mới tinh khiết. Tính khối lượng ${sys.solute} còn sót lại trong pha nước sau <code>${nSteps}</code> lần chiết (theo đơn vị <code>mg</code>, làm tròn đến 2 chữ số thập phân nếu lẻ).`,
        unit: 'mg',
        acceptedAnswers: Array.from(new Set(acc)),
        tolerance: { value: mRem, relTol: 0.008, absTol: 0.15 },
        answerDisplay: ansStr,
        hintHtml: `Tính phân số chất tan còn lại trong nước sau mỗi lần chiết: <code>q = V<sub>nước</sub> ÷ (V<sub>nước</sub> + K<sub>D</sub> · V<sub>hc</sub>) = ${vAq} ÷ (${vAq} + ${kd} × ${vOrg}) = ${q.toFixed(4)}</code>, rồi nhân lũy thừa <code>m<sub>còn</sub> = m₀ · q<sup>${nSteps}</sup></code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt thông số phễu chiết &amp; Định nghĩa hệ số phân bố Nernst):</b> Khối lượng chất tan ban đầu trong <code>V<sub>nước</sub> = ${vAq} mL</code> là <code>m₀ = ${m0Mg} mg</code>; mỗi bậc chiết dùng <code>V<sub>hc</sub> = ${vOrg} mL</code> dung môi mới với hệ số phân bố cân bằng <code>K<sub>D</sub> = C<sub>hc</sub> ÷ C<sub>nước</sub> = ${kd}</code> qua <code>n = ${nSteps}</code> lần chiết độc lập.</p>` +
          `<p><b>Bước 2 (Thiết lập công thức phân số chất tan còn lại sau <code>n</code> bậc chiết):</b> Tại bậc chiết thứ nhất, bảo toàn khối lượng <code>m₀ = m₁(nước) + m₁(hc)</code> kết hợp với <code>(m₁(hc) ÷ V<sub>hc</sub>) ÷ (m₁(nước) ÷ V<sub>nước</sub>) = K<sub>D</sub></code> cho tỉ số còn lại không đổi ở mỗi bậc:</p>` +
          `<div class="math-block"><code>q</code> = ${frac('m<sub>sau</sub>', 'm<sub>trước</sub>')} = ${frac('V<sub>nước</sub>', 'V<sub>nước</sub> + K<sub>D</sub> · V<sub>hc</sub>')} &nbsp;⇒&nbsp; <code>m<sub>còn(${nSteps})</sub> = m₀ · q<sup>${nSteps}</sup></code></div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính hệ số lưu lại <code>q</code> của một bậc chiết rồi nâng lên lũy thừa bậc <code>${nSteps}</code>:</p>` +
          `<div class="math-block"><code>q</code> = ${frac(`${vAq}`, `${vAq} + ${kd} × ${vOrg}`)} = ${frac(`${vAq}`, `${vAq + kd * vOrg}`)} ≈ <code>${q.toFixed(5)}</code><br/><code>m<sub>còn(${nSteps})</sub> = ${m0Mg} mg × (${q.toFixed(5)})<sup>${nSteps}</sup></code> = <b>${ansStr} mg</b></div>` +
          `<p><b>Bước 4 (Đối chiếu ưu thế chia nhỏ dung môi &amp; Cảnh báo bẫy):</b> Nếu đổ gộp cả <code>${nSteps} × ${vOrg} = ${nSteps * vOrg} mL</code> dung môi hữu cơ vào chiết <b>1 lần duy nhất</b>, lượng chất còn sót trong nước sẽ là <code>${m0Mg} × [${vAq} ÷ (${vAq} + ${kd * nSteps * vOrg})] = ${mSingle.toFixed(2)} mg</code> (lớn hơn hẳn mức <code>${ansStr} mg</code> của chiết <code>${nSteps}</code> lần!). <i>Bẫy cần tránh:</i> Gộp thể tích dung môi chiết 1 lần hoặc đặt nhầm <code>K<sub>D</sub> · V<sub>hc</sub></code> lên tử số.</p>`
      };
    },

    // 107: Dung lượng trung hòa proton H+ của viên thuốc kháng axit dạ dày hỗn hợp (Antacid)
    107: function (rng) {
      rng = ensureRng(rng);
      const bases = [
        { formula: 'Mg(OH)₂', name: 'magie hiđroxit', mw: 58.0, z: 2, rxnStr: 'Mg(OH)₂ + 2H⁺ ⟶ Mg²⁺ + 2H₂O' },
        { formula: 'Al(OH)₃', name: 'nhôm hiđroxit', mw: 78.0, z: 3, rxnStr: 'Al(OH)₃ + 3H⁺ ⟶ Al³⁺ + 3H₂O' },
        { formula: 'CaCO₃', name: 'canxi cacbonat', mw: 100.0, z: 2, rxnStr: 'CaCO₃ + 2H⁺ ⟶ Ca²⁺ + CO₂↑ + H₂O' }
      ];
      const b1 = rng.pick(bases);
      const n1 = rng.pick([3.0, 4.0, 5.0, 6.0, 7.5]);
      const n2 = rng.pick([3.0, 4.0, 5.0, 6.0, 8.0]);
      const m1Mg = +(n1 * b1.mw).toFixed(1);
      const m2Mg = +(n2 * 84.0).toFixed(1);
      const nH1 = +(b1.z * n1).toFixed(2);
      const nH2 = +(1 * n2).toFixed(2);
      const nTot = +(nH1 + nH2).toFixed(2);
      const ansStr = Number.isInteger(nTot) ? String(nTot) : nTot.toFixed(1);
      return {
        title: `Dung Lượng Trung Hòa Dịch Vị HCl Của Viên Kháng Axit (${b1.formula} + NaHCO₃)`,
        statementHtml: `Một viên thuốc kháng axit dạ dày (<i>Antacid</i>) điều trị hội chứng trào ngược dịch vị chứa đồng thời hai hoạt chất kiềm: <code>${m1Mg} mg</code> <b>${b1.name} (<code>${b1.formula}</code>, <code>M₁ = ${b1.mw.toFixed(1)} g/mol</code>)</b> và <code>${m2Mg} mg</code> <b>natri hiđrocacbonat (<code>NaHCO₃</code>, <code>M₂ = 84.0 g/mol</code>)</b>, phần còn lại là tá dược tinh bột trơ không phản ứng với axit. Tính tổng số milimol (<code>mmol</code>) axit <code>HCl</code> trong dịch vị dạ dày được trung hòa tối đa bởi đúng <code>1</code> viên thuốc trên.`,
        unit: 'mmol',
        acceptedAnswers: Array.from(new Set([ansStr, nTot.toFixed(1), ansStr.replace('.', ','), nTot.toFixed(1).replace('.', ',')])),
        tolerance: { value: nTot, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Dùng trực tiếp hệ đơn vị đồng nhất <code>mg ÷ (mg/mmol) = mmol</code>: <code>n(${b1.formula}) = ${m1Mg} ÷ ${b1.mw.toFixed(1)} = ${n1} mmol</code> (mỗi phân tử nhận <code>${b1.z} H⁺</code>) và <code>n(NaHCO₃) = ${m2Mg} ÷ 84.0 = ${n2} mmol</code> (mỗi phân tử nhận <code>1 H⁺</code>).`,
        solutionHtml:
          `<p><b>Bước 1 (Quy đổi trực tiếp khối lượng hoạt chất sang milimol):</b> Vì <code>1 g/mol = 1 mg/mmol</code>, số milimol từng bazơ trong một viên thuốc là <code>n₁(${b1.formula}) = ${m1Mg} mg ÷ ${b1.mw.toFixed(1)} mg/mmol = ${n1.toFixed(1)} mmol</code> và <code>n₂(NaHCO₃) = ${m2Mg} mg ÷ 84.0 mg/mmol = ${n2.toFixed(1)} mmol</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập các phương trình ion thu gọn &amp; Bảo toàn điện tích proton):</b> Xác định đúng hệ số đương lượng axit <code>H⁺</code> mà mỗi hoạt chất tiêu thụ hoàn toàn trong dịch vị dạ dày:</p>` +
          `<div class="math-block"><code>${b1.rxnStr}</code> &nbsp; (tỉ lệ <code>1 : ${b1.z}</code>)<br/><code>HCO₃⁻ + H⁺ ⟶ CO₂↑ + H₂O</code> &nbsp; (tỉ lệ <code>1 : 1</code>) &nbsp;⇒&nbsp; <code>n(HCl) = ${b1.z} · n₁ + 1 · n₂</code></div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Cộng gộp dung lượng nhận proton của cả hai hoạt chất kháng axit:</p>` +
          `<div class="math-block"><code>n(HCl) = ${b1.z} × ${n1.toFixed(1)} mmol + 1 × ${n2.toFixed(1)} mmol = ${nH1} + ${nH2}</code> = <b>${ansStr} mmol</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng ý nghĩa sinh lý &amp; Cảnh báo bẫy):</b> Dung lượng <code>${ansStr} mmol HCl</code> tương đương trung hòa hoàn toàn <code>${(nTot / 0.10).toFixed(0)} mL</code> dịch vị dạ dày nồng độ <code>HCl 0.10 M (pH = 1.0)</code>! <i>Bẫy cần tránh:</i> Quên nhân hệ số hóa trị bazơ <code>z₁ = ${b1.z}</code> của <code>${b1.formula}</code> (tính sót chỉ ra <code>${(n1 + n2).toFixed(1)} mmol</code>) hoặc nhân nhầm hệ số <code>2</code> cho <code>NaHCO₃</code> như muối cacbonat <code>Na₂CO₃</code>.</p>`
      };
    },

    // 108: Thu khí đẩy nước bằng ống đo Eudiometer có khấu trừ áp suất hơi nước bão hòa
    108: function (rng) {
      rng = ensureRng(rng);
      const temps = [
        { tC: 20, TK: 293, pH2O: 17.5 },
        { tC: 25, TK: 298, pH2O: 23.8 },
        { tC: 27, TK: 300, pH2O: 26.7 },
        { tC: 30, TK: 303, pH2O: 31.8 }
      ];
      const tp = rng.pick(temps);
      const gas = rng.pick(['O₂', 'H₂', 'N₂']);
      const pChoices = [
        { atm: 0.820, mm: 623.2 },
        { atm: 1.000, mm: 760.0 },
        { atm: 1.025, mm: 779.0 }
      ];
      const pc = rng.pick(pChoices);
      const pTotMm = +(pc.mm + tp.pH2O).toFixed(1);
      const nMmol = rng.pick([15, 20, 25, 30, 35, 40]);
      const vMl = +((nMmol * 0.0820 * tp.TK) / pc.atm).toFixed(2);
      const vL = +(vMl / 1000).toFixed(5);
      const rtProd = +(0.0820 * tp.TK).toFixed(3);
      const nMol = +(nMmol / 1000).toFixed(4);
      const ansStr = String(nMmol);
      const wrongWet = (((pTotMm / 760.0) * (vMl / 1000)) / (0.0820 * tp.TK) * 1000).toFixed(2);
      return {
        title: `Định Lượng Khí ${gas} Thu Đẩy Nước Bằng Ống Đo Eudiometer`,
        statementHtml: `Trong thí nghiệm thu khí <code>${gas}</code> bằng phương pháp đẩy nước vào ống đo khí Eudiometer ở <code>${tp.tC} °C</code> (<code>T = ${tp.TK} K</code>), khi san bằng mực nước trong ống ngang với mặt nước ngoài chậu, thể tích khí ẩm đọc được là <code>V = ${vMl} mL</code> dưới áp suất khí quyển <code>P<sub>tổng</sub> = ${pTotMm.toFixed(1)} mmHg</code>. Biết áp suất hơi nước bão hòa ở <code>${tp.tC} °C</code> là <code>P(H₂O) = ${tp.pH2O.toFixed(1)} mmHg</code>, <code>1.000 atm = 760.0 mmHg</code> và <code>R = 0.0820 L·atm/(mol·K)</code>. Tính số milimol (<code>mmol</code>) khí <code>${gas}</code> khô thu được.`,
        unit: 'mmol',
        acceptedAnswers: [ansStr, nMmol.toFixed(1), nMmol.toFixed(1).replace('.', ',')],
        tolerance: { value: nMmol, relTol: 0.006, absTol: 0.15 },
        answerDisplay: ansStr,
        hintHtml: `Khấu trừ hơi nước theo Định luật Dalton: <code>P(${gas} khô) = ${pTotMm.toFixed(1)} − ${tp.pH2O.toFixed(1)} = ${pc.mm.toFixed(1)} mmHg = ${pc.atm.toFixed(3)} atm</code>, đổi <code>V = ${vL} L</code> rồi tính <code>n = (P · V) ÷ (R · T)</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn):</b> Nhiệt độ tuyệt đối <code>T = ${tp.tC} + 273 = ${tp.TK} K</code>; thể tích khí ẩm đổi ra lít là <code>V = ${vMl} mL = ${vL} L</code>; tổng áp suất cân bằng thủy tĩnh là <code>P<sub>tổng</sub> = ${pTotMm.toFixed(1)} mmHg</code> kèm áp suất hơi nước bão hòa <code>P(H₂O) = ${tp.pH2O.toFixed(1)} mmHg</code>.</p>` +
          `<p><b>Bước 2 (Áp dụng Định luật Dalton &amp; Phương trình khí lí tưởng):</b> Tách riêng áp suất của khí <code>${gas}</code> khô khỏi hỗn hợp khí ẩm bão hòa hơi nước rồi áp dụng phương trình trạng thái Clapeyron – Mendeleev:</p>` +
          `<div class="math-block"><code>P(${gas} khô) = P<sub>tổng</sub> − P(H₂O)</code> &nbsp;;&nbsp; <code>n(${gas})</code> = ${frac(`P(${gas} khô) · V`, 'R · T')}</div>` +
          `<p><b>Bước 3 (Biến đổi từng bước &amp; Thay số tường minh):</b> Đổi áp suất khí khô sang <code>atm</code> (chia cho <code>760.0 mmHg/atm</code>) rồi tính số mol và nhân <code>1000</code> sang <code>mmol</code>:</p>` +
          `<div class="math-block"><code>P(${gas} khô) = ${pTotMm.toFixed(1)} − ${tp.pH2O.toFixed(1)} = ${pc.mm.toFixed(1)} mmHg</code> = ${frac(`${pc.mm.toFixed(1)}`, '760.0')} = <code>${pc.atm.toFixed(3)} atm</code><br/><code>n(${gas})</code> = ${frac(`${pc.atm.toFixed(3)} atm × ${vL} L`, `0.0820 × ${tp.TK}`)} = ${frac(`${(pc.atm * vL).toFixed(5)}`, `${rtProd}`)} = <code>${nMol} mol</code> = <b>${ansStr} mmol</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy):</b> Thử lại <code>V = (${nMol} × ${rtProd}) ÷ ${pc.atm.toFixed(3)} = ${vL} L = ${vMl} mL</code> (khớp tuyệt đối; tránh bẫy quên trừ áp suất hơi nước <code>${tp.pH2O.toFixed(1)} mmHg</code> dẫn tới kết quả phóng đại sai <code>${wrongWet} mmol</code>!).</p>`
      };
    },

    // 201: Biện luận phi kim qua oxit cao nhất và phần trăm Hiđro trong hợp chất khí với hiđro
    201: function (rng) {
      rng = ensureRng(rng);
      const nonMetals = [
        { sym: 'C', name: 'Cacbon', mw: 12.0, oxForm: 'RO₂', nVal: 4, oxR: 1, oxO: 2, hydForm: 'RH₄' },
        { sym: 'Si', name: 'Silic', mw: 28.0, oxForm: 'RO₂', nVal: 4, oxR: 1, oxO: 2, hydForm: 'RH₄' },
        { sym: 'N', name: 'Nitơ', mw: 14.0, oxForm: 'R₂O₅', nVal: 5, oxR: 2, oxO: 5, hydForm: 'RH₃' },
        { sym: 'P', name: 'Photpho', mw: 31.0, oxForm: 'R₂O₅', nVal: 5, oxR: 2, oxO: 5, hydForm: 'RH₃' },
        { sym: 'As', name: 'Asen', mw: 75.0, oxForm: 'R₂O₅', nVal: 5, oxR: 2, oxO: 5, hydForm: 'RH₃' },
        { sym: 'S', name: 'Lưu huỳnh', mw: 32.0, oxForm: 'RO₃', nVal: 6, oxR: 1, oxO: 3, hydForm: 'RH₂' },
        { sym: 'Se', name: 'Selen', mw: 79.0, oxForm: 'RO₃', nVal: 6, oxR: 1, oxO: 3, hydForm: 'RH₂' },
        { sym: 'Cl', name: 'Clo', mw: 35.5, oxForm: 'R₂O₇', nVal: 7, oxR: 2, oxO: 7, hydForm: 'RH' }
      ];
      const el = rng.pick(nonMetals);
      const hVal = 8 - el.nVal;
      const pctH = (hVal * 1.0) / (el.mw + hVal * 1.0) * 100;
      const pctHStr = pctH.toFixed(2);
      const mwOx = el.oxR * el.mw + el.oxO * 16.0;
      const nOx = rng.pick([0.05, 0.10, 0.15, 0.20, 0.25]);
      const mOx = +(nOx * mwOx).toFixed(2);
      const ansStr = Number.isInteger(mOx) ? mOx.toFixed(1) : mOx.toFixed(2).replace(/0$/, '');
      const acc = [String(mOx), ansStr, mOx.toFixed(2), ansStr.replace('.', ','), mOx.toFixed(2).replace('.', ',')];
      const realOx = el.oxForm.replace('R', el.sym);
      const realHyd = el.hydForm.replace('R', el.sym);
      return {
        title: `Biện Luận Hóa Trị Cao Nhất ${el.oxForm} – Hiđrua Khí & Định Lượng Oxit`,
        statementHtml: `Nguyên tố phi kim <code>R</code> (thuộc nhóm A trong Bảng tuần hoàn) tạo được oxit cao nhất có công thức dạng <code>${el.oxForm}</code>. Trong hợp chất khí với hiđro của <code>R</code>, nguyên tố hiđro chiếm <code>${pctHStr}%</code> về khối lượng (cho <code>H = 1.0, O = 16.0</code>; lấy nguyên tử khối chuẩn của <code>R</code> đến <code>0.5</code> đơn vị). Tính khối lượng <code>m</code> (theo đơn vị <code>g</code>) của <code>${nOx.toFixed(2)} mol</code> oxit cao nhất <code>${el.oxForm}</code>.`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set(acc)),
        tolerance: { value: mOx, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Từ oxit cao nhất <code>${el.oxForm}</code> suy ra hóa trị cao nhất với oxy là <code>${el.nVal}</code>, nên hóa trị với hiđro là <code>8 − ${el.nVal} = ${hVal}</code> (công thức <code>${el.hydForm}</code>). Giải <code>M<sub>R</sub></code> từ <code>%H = ${pctHStr}%</code> rồi tính <code>m = ${nOx.toFixed(2)} · M(${el.oxForm})</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Biện luận quy tắc hóa trị 8 của Mendeleev):</b> Vì oxit cao nhất có dạng <code>${el.oxForm}</code> (oxy hóa trị II), nguyên tố phi kim <code>R</code> có hóa trị cao nhất với oxy bằng <code>a = ${el.nVal}</code> (thuộc nhóm <code>${el.nVal === 4 ? 'IVA' : el.nVal === 5 ? 'VA' : el.nVal === 6 ? 'VIA' : 'VIIA'}</code>). Theo quy tắc tổng hóa trị <code>a + b = 8</code>, hóa trị của <code>R</code> trong hợp chất khí với hiđro là <code>b = 8 − ${el.nVal} = ${hVal}</code>, ứng với công thức <code>${el.hydForm}</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập phương trình phần trăm khối lượng Hiđro tìm <code>M<sub>R</sub></code>):</b> Biểu diễn phần trăm khối lượng của <code>${hVal}</code> nguyên tử <code>H</code> trong phân tử <code>${el.hydForm}</code>:</p>` +
          `<div class="math-block"><code>%H</code> = ${frac(`${hVal} × 1.0`, `M<sub>R</sub> + ${hVal} × 1.0`)} × 100% = <code>${pctHStr}%</code> &nbsp;⇒&nbsp; <code>M<sub>R</sub></code> = ${frac(`${hVal} × (100 − ${pctHStr})`, `${pctHStr}`)}</div>` +
          `<p><b>Bước 3 (Giải nguyên tử khối <code>M<sub>R</sub></code> &amp; Tính khối lượng mẫu oxit cao nhất):</b> Thay số tìm nguyên tố thực và nhân số mol <code>${nOx.toFixed(2)} mol</code>:</p>` +
          `<div class="math-block"><code>M<sub>R</sub> ≈ ${el.mw} g/mol</code> (${el.name}, <code>${el.sym}</code>; hiđrua <code>${realHyd}</code>) &nbsp;⇒&nbsp; <code>M(${realOx}) = ${el.oxR} × ${el.mw} + ${el.oxO} × 16.0 = ${mwOx.toFixed(1)} g/mol</code><br/><code>m(${realOx}) = ${nOx.toFixed(2)} mol × ${mwOx.toFixed(1)} g/mol</code> = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng chéo &amp; Cảnh báo bẫy):</b> Kiểm tra lại <code>%H(${realHyd}) = (${hVal} ÷ ${(el.mw + hVal).toFixed(1)}) × 100% = ${pctHStr}%</code> (khớp tuyệt đối; tránh bẫy lấy nhầm hóa trị với hiđro bằng đúng hóa trị với oxy <code>${el.nVal}</code> khi <code>a ≥ 5</code>!).</p>`
      };
    },

    // 202: Khử chọn lọc hỗn hợp oxit kim loại có oxit bền (MgO / Al2O3) bằng khí CO dư
    202: function (rng) {
      rng = ensureRng(rng);
      const inerts = [
        { formula: 'MgO', name: 'magie oxit', mList: [4.0, 6.0, 8.0] },
        { formula: 'Al₂O₃', name: 'nhôm oxit', mList: [5.1, 10.2] }
      ];
      const inOx = rng.pick(inerts);
      const mInert = rng.pick(inOx.mList);
      const nCuO = rng.pick([0.05, 0.10, 0.15, 0.20]);
      const nFe2O3 = rng.pick([0.05, 0.10, 0.15]);
      const mX = +(mInert + 80.0 * nCuO + 160.0 * nFe2O3).toFixed(2);
      const nO = +(nCuO + 3 * nFe2O3).toFixed(2);
      const dmO = +(16.0 * nO).toFixed(2);
      const mSolid = +(mX - dmO).toFixed(2);
      const mPpt = +(100.0 * nO).toFixed(1);
      const ansStr = Number.isInteger(mPpt) ? String(mPpt) : mPpt.toFixed(1);
      return {
        title: `Khử Chọn Lọc Hỗn Hợp (${inOx.formula}, CuO, Fe₂O₃) Bằng Khí CO Dư`,
        statementHtml: `Thổi một luồng khí <code>CO</code> dư đi chậm qua ống sứ nung nóng đựng <code>${mX} g</code> hỗn hợp bột rắn <code>X</code> gồm <code>${inOx.formula}, CuO</code> và <code>Fe₂O₃</code>. Sau khi các phản ứng khử xảy ra hoàn toàn, thu được <code>${mSolid} g</code> hỗn hợp chất rắn <code>Y</code> trong ống sứ. Dẫn toàn bộ hỗn hợp khí thoát ra khỏi ống sứ sục vào bình đựng dung dịch nước vôi trong <code>Ca(OH)₂</code> lấy dư. Cho <code>C = 12, O = 16, Ca = 40, Fe = 56, Cu = 64</code>. Tính khối lượng kết tủa <code>CaCO₃</code> thu được.`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set([ansStr, mPpt.toFixed(1), ansStr.replace('.', ','), mPpt.toFixed(1).replace('.', ',')])),
        tolerance: { value: mPpt, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Oxit bền <code>${inOx.formula}</code> không bị <code>CO</code> khử. Độ giảm khối lượng chất rắn <code>Δm = ${mX} − ${mSolid} = ${dmO} g</code> chính là khối lượng nguyên tử <code>O</code> bị <code>CO</code> lấy đi để biến thành <code>CO₂</code>, từ đó <code>n(CaCO₃) = n(CO₂) = n(O bị khử)</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Phân tích tính chọn lọc nhiệt luyện &amp; Độ giảm khối lượng rắn):</b> Khí <code>CO</code> chỉ khử được oxit của kim loại đứng sau <code>Al</code> (<code>CuO ⟶ Cu</code>, <code>Fe₂O₃ ⟶ 2Fe</code>), còn <b>${inOx.name} (<code>${inOx.formula}</code>) bền nhiệt nằm nguyên trong rắn <code>Y</code></b>. Độ hụt khối lượng chất rắn <code>Δm = m<sub>X</sub> − m<sub>Y</sub> = ${mX} − ${mSolid} = ${dmO} g</code> chính là khối lượng nguyên tử oxy bị tách khỏi các oxit sắt và đồng.</p>` +
          `<p><b>Bước 2 (Bảo toàn nguyên tố Oxy chuyển từ oxit sang <code>CO₂</code> và kết tủa):</b> Mỗi phân tử <code>CO</code> nhận đúng <code>1</code> nguyên tử <code>O</code> của oxit để sinh ra <code>1</code> phân tử <code>CO₂</code>, sau đó hấp thụ hết vào <code>Ca(OH)₂</code> dư (khí <code>CO</code> dư không phản ứng với nước vôi trong):</p>` +
          `<div class="math-block"><code>CO(k) + O(oxit)</code> ${rxn('t°')} <code>CO₂(k)</code> &nbsp;;&nbsp; <code>CO₂ + Ca(OH)₂(dư)</code> ${rxn('')} <code>CaCO₃↓ + H₂O</code><br/>⇒&nbsp; <code>n(CaCO₃↓) = n(CO₂) = n(O bị khử)</code> = ${frac('m<sub>X</sub> − m<sub>Y</sub>', '16.0')}</div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính số mol nguyên tử oxy bị khử và nhân với <code>M(CaCO₃) = 40 + 12 + 48 = 100.0 g/mol</code>:</p>` +
          `<div class="math-block"><code>n(O bị khử)</code> = ${frac(`${mX} − ${mSolid}`, '16.0')} = ${frac(`${dmO}`, '16.0')} = <code>${nO.toFixed(2)} mol</code><br/><code>m(CaCO₃↓) = ${nO.toFixed(2)} mol × 100.0 g/mol</code> = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng thành phần thực tế &amp; Cảnh báo bẫy):</b> Hỗn hợp thực gồm <code>${mInert} g ${inOx.formula}</code> không đổi, <code>${nCuO.toFixed(2)} mol CuO</code> và <code>${nFe2O3.toFixed(2)} mol Fe₂O₃</code> nhường tổng cộng <code>${nCuO.toFixed(2)} + 3 × ${nFe2O3.toFixed(2)} = ${nO.toFixed(2)} mol O</code> (khớp 100%; tránh bẫy chia <code>Δm</code> cho <code>32</code> của phân tử <code>O₂</code> thay vì <code>16</code> của nguyên tử <code>O</code>!).</p>`
      };
    },

    // 203: Đồ thị sục CO2 vào hỗn hợp NaOH + Ca(OH)2
    203: function (rng) {
      rng = ensureRng(rng);
      const nNa = +(rng.int(1, 3) * 0.10).toFixed(2);
      const nCa = +(rng.int(2, 4) * 0.10).toFixed(2);
      const nOH = +(nNa + 2 * nCa).toFixed(2);
      const nPpt = +(rng.int(1, Math.round(nCa * 10) - 1) * 0.10).toFixed(2);
      const nCO2 = +(nOH - nPpt).toFixed(2);
      const mPpt = +(nPpt * 100).toFixed(1);
      const ansStr = Number.isInteger(mPpt) ? String(mPpt) : mPpt.toFixed(1);
      const tRatio = (nOH / nCO2).toFixed(2);
      const nHCO3 = +(nCO2 - nPpt).toFixed(2);
      return {
        title: 'Định Lượng Kết Tủa Sục CO₂ Vào Hỗn Hợp NaOH + Ca(OH)₂',
        statementHtml: `Sục từ từ đến hết <code>${nCO2.toFixed(2)} mol</code> khí <code>CO₂</code> vào dung dịch chứa đồng thời <code>${nNa.toFixed(2)} mol NaOH</code> và <code>${nCa.toFixed(2)} mol Ca(OH)₂</code>. Cho <code>Ca = 40, C = 12, O = 16</code>. Tính khối lượng kết tủa <code>CaCO₃</code> thu được sau khi phản ứng kết thúc.`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set([ansStr, mPpt.toFixed(1), ansStr.replace('.', ','), mPpt.toFixed(1).replace('.', ',')])),
        tolerance: { value: mPpt, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Tính tổng <code>n(OH⁻) = ${nNa.toFixed(2)} + 2×${nCa.toFixed(2)} = ${nOH.toFixed(2)} mol</code>. Kiểm tra tỉ số <code>1 &lt; n(OH⁻)/n(CO₂) &lt; 2 ⇒ n(CO₃²⁻) = n(OH⁻) − n(CO₂)</code> rồi so với <code>n(Ca²⁺)</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Quy đổi sơ đồ phân tử sang số mol ion &amp; Khối lượng mol):</b> Tổng số mol hiđroxit trong dung dịch kiềm hỗn hợp là <code>n(OH⁻) = n(NaOH) + 2 · n(Ca(OH)₂) = ${nNa.toFixed(2)} + 2 × ${nCa.toFixed(2)} = ${nOH.toFixed(2)} mol</code>; số mol cation canxi là <code>n(Ca²⁺) = ${nCa.toFixed(2)} mol</code>; khí sục vào <code>n(CO₂) = ${nCO2.toFixed(2)} mol</code>; khối lượng mol kết tủa <code>M(CaCO₃) = 40 + 12 + 3 × 16 = 100 g/mol</code>.</p>` +
          `<p><b>Bước 2 (Xét tỉ số <code>T</code> &amp; Thiết lập phương trình bảo toàn):</b> Ta có <code>T = n(OH⁻) ÷ n(CO₂) = ${nOH.toFixed(2)} ÷ ${nCO2.toFixed(2)} ≈ ${tRatio}</code> nằm trong miền <code>(1, 2)</code> nên xảy ra đồng thời hai phản ứng <code>CO₂ + 2OH⁻ ⟶ CO₃²⁻ + H₂O</code> và <code>CO₂ + OH⁻ ⟶ HCO₃⁻</code>:</p>` +
          `<div class="math-block"><code>n(CO₃²⁻) = n(OH⁻) − n(CO₂)</code> &nbsp;;&nbsp; <code>Ca²⁺ + CO₃²⁻ ⟶ CaCO₃↓</code> &nbsp;⇒&nbsp; <code>n(CaCO₃↓) = min[n(Ca²⁺), n(CO₃²⁻)]</code></div>` +
          `<p><b>Bước 3 (Thay số &amp; So sánh chất giới hạn kết tủa):</b> Tính số mol <code>CO₃²⁻</code> sinh ra và đối chiếu với <code>n(Ca²⁺) = ${nCa.toFixed(2)} mol</code>:</p>` +
          `<div class="math-block"><code>n(CO₃²⁻) = ${nOH.toFixed(2)} − ${nCO2.toFixed(2)} = ${nPpt.toFixed(2)} mol</code> &lt; <code>${nCa.toFixed(2)} mol Ca²⁺</code><br/>⇒&nbsp; <code>n(CaCO₃↓) = ${nPpt.toFixed(2)} mol</code> &nbsp;⇒&nbsp; <code>m(CaCO₃) = ${nPpt.toFixed(2)} × 100</code> = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng bảo toàn điện tích dung dịch lọc):</b> Nước lọc chứa <code>${nNa.toFixed(2)} mol Na⁺</code>, <code>${(nCa - nPpt).toFixed(2)} mol Ca²⁺</code> dư và <code>n(HCO₃⁻) = ${nCO2.toFixed(2)} − ${nPpt.toFixed(2)} = ${nHCO3.toFixed(2)} mol</code>; tổng điện tích dương <code>${nNa.toFixed(2)} + 2 × ${(nCa - nPpt).toFixed(2)} = ${nHCO3.toFixed(2)} mol</code> bằng khít điện tích âm (tránh bẫy quên cộng <code>OH⁻</code> của <code>NaOH</code>)!</p>`
      };
    },

    // 204: Đồ thị nhỏ OH- vào H+ và Al3+
    204: function (rng) {
      rng = ensureRng(rng);
      const nH = +(rng.int(1, 3) * 0.05).toFixed(2);
      const nAl = +(rng.int(2, 4) * 0.05).toFixed(2);
      const nPpt = +(rng.int(1, Math.round(nAl / 0.05) - 1) * 0.05).toFixed(2);
      const nOH = +(nH + 4 * nAl - nPpt).toFixed(2);
      const nOHRem = +(nOH - nH).toFixed(2);
      const mPpt = +(nPpt * 78).toFixed(2);
      const ansStr = mPpt.toFixed(2).replace(/\.00$/, '');
      const nCl = +(nH + 3 * nAl).toFixed(2);
      const nAlO2 = +(nAl - nPpt).toFixed(2);
      return {
        title: 'Đồ Thị Kết Tủa Lưỡng Tính Al(OH)₃ Trong Dung Dịch H⁺ + Al³⁺',
        statementHtml: `Nhỏ từ từ dung dịch chứa đúng <code>${nOH.toFixed(2)} mol NaOH</code> vào cốc dung dịch chứa <code>${nH.toFixed(2)} mol HCl</code> và <code>${nAl.toFixed(2)} mol AlCl₃</code>, khuấy đều đến phản ứng hoàn toàn. Cho <code>Al = 27, O = 16, H = 1</code>. Tính khối lượng kết tủa <code>Al(OH)₃</code> thu được.`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set([String(mPpt), ansStr, mPpt.toFixed(2), ansStr.replace('.', ','), mPpt.toFixed(2).replace('.', ',')])),
        tolerance: { value: mPpt, relTol: 0.005, absTol: 0.04 },
        answerDisplay: ansStr,
        hintHtml: `Khấu trừ <code>${nH.toFixed(2)} mol OH⁻</code> trung hòa <code>HCl</code> trước. Với lượng <code>OH⁻</code> còn lại nằm trong khoảng <code>(3n<sub>Al</sub>, 4n<sub>Al</sub>)</code>, dùng công thức nhánh giảm: <code>n↓ = 4·n(Al³⁺) − n(OH⁻ còn)</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt số mol các ion tương tác &amp; Khối lượng mol):</b> Dung dịch ban đầu có <code>n(H⁺) = ${nH.toFixed(2)} mol</code>, <code>n(Al³⁺) = ${nAl.toFixed(2)} mol</code> và tổng <code>n(Cl⁻) = ${nCl.toFixed(2)} mol</code>. Lượng kiềm nhỏ vào là <code>n(OH⁻) = n(Na⁺) = ${nOH.toFixed(2)} mol</code>; khối lượng mol kết tủa <code>M(Al(OH)₃) = 27 + 3 × (16 + 1) = 78 g/mol</code>.</p>` +
          `<p><b>Bước 2 (Thứ tự phản ứng ưu tiên &amp; Công thức nhánh hòa tan kết tủa):</b> Axit mạnh <code>H⁺</code> luôn trung hòa <code>OH⁻</code> trước tiên, phần <code>OH⁻</code> còn lại kết tủa cực đại <code>Al³⁺ + 3OH⁻ ⟶ Al(OH)₃↓</code> rồi hòa tan một phần theo <code>Al(OH)₃ + OH⁻ ⟶ [Al(OH)₄]⁻</code>:</p>` +
          `<div class="math-block"><code>H⁺ + OH⁻ ⟶ H₂O</code> &nbsp;⇒&nbsp; <code>n(OH⁻ còn) = n(OH⁻) − n(H⁺)</code><br/>Khi <code>3 · n(Al³⁺) &lt; n(OH⁻ còn) &lt; 4 · n(Al³⁺)</code>: &nbsp; <code>n(Al(OH)₃↓) = 4 · n(Al³⁺) − n(OH⁻ còn)</code></div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính lượng <code>OH⁻</code> còn lại cho <code>Al³⁺</code>, kiểm tra miền nhánh giảm và suy ra khối lượng kết tủa:</p>` +
          `<div class="math-block"><code>n(OH⁻ còn) = ${nOH.toFixed(2)} − ${nH.toFixed(2)} = ${nOHRem.toFixed(2)} mol</code> &nbsp; (nằm giữa <code>${(3 * nAl).toFixed(2)}</code> và <code>${(4 * nAl).toFixed(2)} mol</code>)<br/><code>n(Al(OH)₃↓) = 4 × ${nAl.toFixed(2)} − ${nOHRem.toFixed(2)} = ${nPpt.toFixed(2)} mol</code> &nbsp;⇒&nbsp; <code>m = ${nPpt.toFixed(2)} × 78</code> = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng bảo toàn điện tích dung dịch cuối):</b> Dung dịch sau lọc chứa <code>${nOH.toFixed(2)} mol Na⁺</code> cân bằng khít với <code>${nCl.toFixed(2)} mol Cl⁻</code> cộng <code>${nAlO2.toFixed(2)} mol [Al(OH)₄]⁻</code> (<code>${nCl.toFixed(2)} + ${nAlO2.toFixed(2)} = ${nOH.toFixed(2)} mol</code>, tránh bẫy quên trừ <code>${nH.toFixed(2)} mol HCl</code> trước!).</p>`
      };
    },

    // 205: Bảo toàn khối lượng xà phòng hóa este đơn chức với kiềm NaOH lấy dư
    205: function (rng) {
      rng = ensureRng(rng);
      const esters = [
        { name: 'etyl fomat', formula: 'C₃H₆O₂', struct: 'HCOOC₂H₅', mwE: 74.0, mwSalt: 68.0, alc: 'C₂H₅OH', mwAlc: 46.0 },
        { name: 'metyl axetat', formula: 'C₃H₆O₂', struct: 'CH₃COOCH₃', mwE: 74.0, mwSalt: 82.0, alc: 'CH₃OH', mwAlc: 32.0 },
        { name: 'etyl axetat', formula: 'C₄H₈O₂', struct: 'CH₃COOC₂H₅', mwE: 88.0, mwSalt: 82.0, alc: 'C₂H₅OH', mwAlc: 46.0 },
        { name: 'metyl propionat', formula: 'C₄H₈O₂', struct: 'C₂H₅COOCH₃', mwE: 88.0, mwSalt: 96.0, alc: 'CH₃OH', mwAlc: 32.0 },
        { name: 'propyl fomat', formula: 'C₄H₈O₂', struct: 'HCOOC₃H₇', mwE: 88.0, mwSalt: 68.0, alc: 'C₃H₇OH', mwAlc: 60.0 },
        { name: 'etyl propionat', formula: 'C₅H₁₀O₂', struct: 'C₂H₅COOC₂H₅', mwE: 102.0, mwSalt: 96.0, alc: 'C₂H₅OH', mwAlc: 46.0 },
        { name: 'propyl axetat', formula: 'C₅H₁₀O₂', struct: 'CH₃COOC₃H₇', mwE: 102.0, mwSalt: 82.0, alc: 'C₃H₇OH', mwAlc: 60.0 }
      ];
      const es = rng.pick(esters);
      const nE = rng.pick([0.10, 0.12, 0.15, 0.20, 0.25]);
      const nEx = rng.pick([0.04, 0.05, 0.08, 0.10]);
      const nNaOH = +(nE + nEx).toFixed(2);
      const mE = +(nE * es.mwE).toFixed(2);
      const mNaOH = +(nNaOH * 40.0).toFixed(2);
      const mSolid = +(nE * es.mwSalt + nEx * 40.0).toFixed(2);
      const mAlc = +(nE * es.mwAlc).toFixed(2);
      const ansStr = Number.isInteger(mAlc) ? mAlc.toFixed(1) : mAlc.toFixed(2).replace(/0$/, '');
      const acc = [String(mAlc), ansStr, mAlc.toFixed(2), ansStr.replace('.', ','), mAlc.toFixed(2).replace('.', ',')];
      return {
        title: `Bảo Toàn Khối Lượng Xà Phòng Hóa Este ${es.formula} Với Kiềm NaOH Dư`,
        statementHtml: `Đun nóng hoàn toàn <code>${mE} g</code> một este no, đơn chức, mạch hở <code>E</code> có công thức phân tử <code>${es.formula}</code> (<code>M = ${es.mwE.toFixed(1)} g/mol</code>) với dung dịch chứa <code>${nNaOH.toFixed(2)} mol NaOH</code> (lấy dư). Sau khi phản ứng xà phòng hóa kết thúc, chưng cất thu hồi toàn bộ ancol đơn chức <code>R′OH</code> và cô cạn phần dung dịch còn lại thu được <code>${mSolid} g</code> chất rắn khan. Cho <code>H = 1, C = 12, O = 16, Na = 23</code>. Tính khối lượng ancol <code>R′OH</code> thu được (theo đơn vị <code>g</code>).`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set(acc)),
        tolerance: { value: mAlc, relTol: 0.004, absTol: 0.04 },
        answerDisplay: ansStr,
        hintHtml: `Chú ý <code>${mSolid} g</code> chất rắn khan chứa cả muối <code>RCOONa</code> lẫn <code>NaOH</code> còn dư! Áp dụng Định luật Bảo toàn Khối lượng toàn hệ: <code>m(este) + m(NaOH ban đầu) = m(rắn khan) + m(ancol)</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt số mol &amp; Xác định chất giới hạn):</b> Số mol este đơn chức <code>E</code> là <code>n(E) = ${mE} ÷ ${es.mwE.toFixed(1)} = ${nE.toFixed(2)} mol &lt; n(NaOH) = ${nNaOH.toFixed(2)} mol</code>, nên este phản ứng hết và kiềm dư <code>n(NaOH dư) = ${(nNaOH - nE).toFixed(2)} mol</code>. Tổng khối lượng kiềm ban đầu là <code>m(NaOH) = ${nNaOH.toFixed(2)} × 40.0 = ${mNaOH.toFixed(2)} g</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập Bảo toàn Khối lượng cho phản ứng xà phòng hóa có kiềm dư):</b> Khi cô cạn dung dịch sau chưng cất ancol, toàn bộ lượng <code>NaOH</code> dư không bay hơi nằm gọn trong <code>${mSolid} g</code> chất rắn khan cùng với muối <code>RCOONa</code>:</p>` +
          `<div class="math-block"><code>RCOOR′ + NaOH</code> ${rxn('t°')} <code>RCOONa + R′OH</code> &nbsp; (+ <code>NaOH</code> dư)<br/><code>m(este) + m(NaOH ban đầu) = m(rắn khan) + m(R′OH)</code> &nbsp;⇒&nbsp; <code>m(R′OH) = m(este) + m(NaOH) − m(rắn khan)</code></div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Thế các khối lượng đã biết vào phương trình bảo toàn:</p>` +
          `<div class="math-block"><code>m(R′OH) = ${mE} + ${mNaOH.toFixed(2)} − ${mSolid}</code> = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Định danh cấu tạo este – ancol &amp; Cảnh báo bẫy):</b> Vì <code>n(R′OH) = n(E) = ${nE.toFixed(2)} mol</code>, suy ra <code>M(R′OH) = ${ansStr} ÷ ${nE.toFixed(2)} = ${es.mwAlc.toFixed(1)} g/mol</code> (chính là <code>${es.alc}</code>, còn este là ${es.name} <code>${es.struct}</code>!). <i>Bẫy cần tránh:</i> Chỉ tính <code>m(NaOH phản ứng) = ${(nE * 40).toFixed(2)} g</code> mà quên phần <code>NaOH</code> dư nằm trong bã rắn khan!</p>`
      };
    },

    // 206: Giải mã muối ngậm nước qua nung tách nước hoặc kết tủa lưỡng tính từ phèn chua
    206: function (rng) {
      rng = ensureRng(rng);
      const mode = rng.pick(['hydrate_n', 'alum_ppt']);
      if (mode === 'hydrate_n') {
        const salts = [
          { anh: 'BaCl₂', name: 'bari clorua ngậm nước', mwAnh: 208.0, n: 2 },
          { anh: 'CaSO₄', name: 'thạch cao sống', mwAnh: 136.0, n: 2 },
          { anh: 'CuSO₄', name: 'phèn xanh đồng(II) sunfat', mwAnh: 160.0, n: 5 },
          { anh: 'CoCl₂', name: 'coban(II) clorua ngậm nước', mwAnh: 130.0, n: 6 },
          { anh: 'MgSO₄', name: 'muối Epsom magie sunfat', mwAnh: 120.0, n: 7 },
          { anh: 'ZnSO₄', name: 'kẽm sunfat ngậm nước', mwAnh: 161.0, n: 7 },
          { anh: 'Na₂CO₃', name: 'soda tinh thể natri cacbonat', mwAnh: 106.0, n: 10 }
        ];
        const st = rng.pick(salts);
        const nMol = rng.pick([0.04, 0.05, 0.06, 0.08, 0.10, 0.12, 0.15]);
        const mwHyd = st.mwAnh + 18.0 * st.n;
        const mHyd = +(nMol * mwHyd).toFixed(2);
        const mAnh = +(nMol * st.mwAnh).toFixed(2);
        const mH2O = +(mHyd - mAnh).toFixed(2);
        const nH2O = +(nMol * st.n).toFixed(3);
        const ansStr = String(st.n);
        return {
          title: `Xác Định Chỉ Số Nước Kết Tinh n Của Tinh Thể ${st.anh}·nH₂O`,
          statementHtml: `Cân chính xác <code>${mHyd} g</code> tinh thể <b>${st.name}</b> tinh khiết có công thức <code>${st.anh}·nH₂O</code> cho vào chén sứ rồi sấy ở <code>260 °C</code> đến khối lượng không đổi, thu được <code>${mAnh} g</code> muối khan <code>${st.anh}</code> (<code>M = ${st.mwAnh.toFixed(1)} g/mol</code>; cho <code>H = 1.0, O = 16.0</code>). Xác định giá trị nguyên của chỉ số nước kết tinh <code>n</code>.`,
          unit: '',
          acceptedAnswers: [ansStr],
          tolerance: { value: st.n, relTol: 0.001, absTol: 0.01 },
          answerDisplay: ansStr,
          hintHtml: `Khối lượng nước bay hơi là <code>m(H₂O) = ${mHyd} − ${mAnh} = ${mH2O.toFixed(2)} g</code>. Lập tỉ số mol <code>n = n(H₂O) ÷ n(${st.anh} khan)</code>.`,
          solutionHtml:
            `<p><b>Bước 1 (Tóm tắt dữ kiện sấy nhiệt &amp; Bảo toàn khối lượng):</b> Khi nung tách nước hoàn toàn mà chưa phân hủy gốc muối, toàn bộ độ giảm khối lượng là hơi nước thoát ra: <code>m(H₂O) = m(tinh thể) − m(muối khan) = ${mHyd} − ${mAnh} = ${mH2O.toFixed(2)} g</code>.</p>` +
            `<p><b>Bước 2 (Thiết lập phương trình tách nước &amp; Tỉ lệ hợp thức tinh thể):</b> Theo phương trình nhiệt phân <code>${st.anh}·nH₂O(r)</code> ${rxn('260 °C')} <code>${st.anh}(r) + n H₂O(h)↑</code>:</p>` +
            `<div class="math-block"><code>n(${st.anh})</code> = ${frac('m(muối khan)', `M(${st.anh})`)} &nbsp;;&nbsp; <code>n(H₂O)</code> = ${frac('m(H₂O)', '18.0')} &nbsp;⇒&nbsp; <code>n</code> = ${frac('n(H₂O)', `n(${st.anh})`)}</div>` +
            `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính số mol muối khan và số mol nước kết tinh rồi chia tỉ lệ:</p>` +
            `<div class="math-block"><code>n(${st.anh})</code> = ${frac(`${mAnh}`, `${st.mwAnh.toFixed(1)}`)} = <code>${nMol} mol</code> &nbsp;;&nbsp; <code>n(H₂O)</code> = ${frac(`${mH2O.toFixed(2)}`, '18.0')} = <code>${nH2O} mol</code><br/><code>n</code> = ${frac(`${nH2O}`, `${nMol}`)} = <b>${ansStr}</b> &nbsp; (công thức <code>${st.anh}·${ansStr}H₂O</code>)</div>` +
            `<p><b>Bước 4 (Kiểm chứng khối lượng mol tinh thể &amp; Cảnh báo bẫy):</b> Kiểm tra <code>M(${st.anh}·${ansStr}H₂O) = ${st.mwAnh.toFixed(1)} + ${ansStr} × 18.0 = ${mwHyd.toFixed(1)} g/mol</code> và <code>${nMol} × ${mwHyd.toFixed(1)} = ${mHyd} g</code> (khớp 100%; tránh bẫy chia nhầm <code>m(H₂O)</code> cho tổng khối lượng tinh thể ban đầu thay vì <code>n(${st.anh})</code>!).</p>`
        };
      }
      const nAlum = rng.pick([0.04, 0.05, 0.06, 0.08, 0.10]);
      const fracStep = rng.pick([1.60, 1.70, 1.75, 1.80, 1.90]);
      const nBa = +(nAlum * fracStep).toFixed(3);
      const mAlum = +(nAlum * 474.0).toFixed(2);
      const nAlOH3 = +(4 * nAlum - 2 * nBa).toFixed(3);
      const mBaSO4 = +(nBa * 233.0).toFixed(3);
      const mAlOH3 = +(nAlOH3 * 78.0).toFixed(3);
      const mTot = +(mBaSO4 + mAlOH3).toFixed(2);
      const ansStr = Number.isInteger(mTot) ? mTot.toFixed(1) : mTot.toFixed(2).replace(/0$/, '');
      const acc = [String(mTot), ansStr, mTot.toFixed(2), ansStr.replace('.', ','), mTot.toFixed(2).replace('.', ',')];
      return {
        title: 'Kết Tủa Kép BaSO₄ + Al(OH)₃ Khi Nhỏ Ba(OH)₂ Vào Dung Dịch Phèn Chua',
        statementHtml: `Hòa tan hoàn toàn <code>${mAlum} g</code> tinh thể phèn chua tinh khiết <code>KAl(SO₄)₂·12H₂O</code> (<code>M = 474.0 g/mol</code>) vào nước cất thu được dung dịch <code>X</code>. Nhỏ từ từ đến hết dung dịch chứa <code>${nBa} mol Ba(OH)₂</code> vào dung dịch <code>X</code> và khuấy đều đến khi phản ứng hoàn toàn. Cho <code>H = 1, O = 16, Al = 27, S = 32, K = 39, Ba = 137</code>. Tính tổng khối lượng kết tủa thu được (theo đơn vị <code>g</code>).`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set(acc)),
        tolerance: { value: mTot, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Tính <code>n(phèn) = ${mAlum} ÷ 474.0 = ${nAlum.toFixed(2)} mol</code>. Phải cộng <b>cả hai kết tủa</b>: <code>n(BaSO₄) = min[n(Ba²⁺), 2·n(phèn)]</code> và <code>n(Al(OH)₃) = 4·n(Al³⁺) − n(OH⁻)</code> với <code>n(OH⁻) = 2·n(Ba(OH)₂)</code>!`,
        solutionHtml:
          `<p><b>Bước 1 (Phân li ion toàn phần của phèn chua &amp; Kiềm bari):</b> Ta có <code>n(phèn) = ${mAlum} ÷ 474.0 = ${nAlum.toFixed(2)} mol</code>, phân li ra <code>n(K⁺) = ${nAlum.toFixed(2)} mol</code>, <code>n(Al³⁺) = ${nAlum.toFixed(2)} mol</code> và <code>n(SO₄²⁻) = ${(2 * nAlum).toFixed(2)} mol</code>. Lượng <code>Ba(OH)₂</code> thêm vào cung cấp <code>n(Ba²⁺) = ${nBa} mol</code> và <code>n(OH⁻) = 2 × ${nBa} = ${(2 * nBa).toFixed(3)} mol</code>.</p>` +
          `<p><b>Bước 2 (Tách hai cân bằng kết tủa song song độc lập):</b> Xét riêng cặp kết tủa bền <code>BaSO₄</code> (<code>M = 233.0 g/mol</code>) và cặp kết tủa lưỡng tính <code>Al(OH)₃</code> (<code>M = 78.0 g/mol</code>, vì <code>3·n(Al³⁺) &lt; n(OH⁻) &lt; 4·n(Al³⁺)</code>):</p>` +
          `<div class="math-block"><code>Ba²⁺ + SO₄²⁻ ⟶ BaSO₄↓</code> &nbsp;⇒&nbsp; <code>n(BaSO₄↓) = min[n(Ba²⁺), n(SO₄²⁻)]</code><br/><code>n(Al(OH)₃↓) = 4 · n(Al³⁺) − n(OH⁻)</code> &nbsp;;&nbsp; <code>m<sub>↓tổng</sub> = 233.0 · n(BaSO₄) + 78.0 · n(Al(OH)₃)</code></div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính riêng khối lượng từng kết tủa rồi cộng tổng:</p>` +
          `<div class="math-block"><code>n(BaSO₄↓) = min[${nBa}, ${(2 * nAlum).toFixed(2)}] = ${nBa} mol</code> &nbsp;⇒&nbsp; <code>m(BaSO₄) = ${nBa} × 233.0 = ${mBaSO4} g</code><br/><code>n(Al(OH)₃↓) = 4 × ${nAlum.toFixed(2)} − ${(2 * nBa).toFixed(3)} = ${nAlOH3} mol</code> &nbsp;⇒&nbsp; <code>m(Al(OH)₃) = ${nAlOH3} × 78.0 = ${mAlOH3} g</code><br/><code>m<sub>↓tổng</sub> = ${mBaSO4} + ${mAlOH3}</code> = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng bảo toàn điện tích nước lọc &amp; Cảnh báo bẫy):</b> Nước lọc còn <code>${nAlum.toFixed(2)} mol K⁺</code> cân bằng điện tích với <code>${(2 * nAlum - nBa).toFixed(3)} mol SO₄²⁻</code> dư và <code>${(nAlum - nAlOH3).toFixed(3)} mol [Al(OH)₄]⁻</code>: <code>2×${(2 * nAlum - nBa).toFixed(3)} + ${(nAlum - nAlOH3).toFixed(3)} = ${nAlum.toFixed(2)} mol</code>! <i>Bẫy cần tránh:</i> Quên tính khối lượng kết tủa <code>BaSO₄</code> hoặc quên nhân <code>2</code> cho <code>n(SO₄²⁻)</code> trong phèn chua.</p>`
      };
    },

    // 207: Định luật quang phổ hấp thụ Beer-Lambert kèm hệ số pha loãng định mức
    207: function (rng) {
      rng = ensureRng(rng);
      const specs = [
        { name: 'KMnO₄', lam: 525, eps: 2400, c2List: [100, 125, 150, 200] },
        { name: 'phức [Fe(SCN)]²⁺', lam: 480, eps: 4800, c2List: [50, 75, 100, 125] },
        { name: 'phức [Fe(phen)₃]²⁺', lam: 510, eps: 11000, c2List: [20, 30, 40, 50, 60] }
      ];
      const sp = rng.pick(specs);
      const lCm = rng.pick([1.0, 2.0]);
      const c2uM = rng.pick(sp.c2List);
      const A = +((sp.eps * lCm * c2uM) / 1e6).toFixed(3);
      const vPipet = rng.pick([5.0, 10.0, 20.0, 25.0]);
      const vFlask = rng.pick([100.0, 250.0]);
      const df = +(vFlask / vPipet).toFixed(2);
      const c0mM = +((c2uM * df) / 1000).toFixed(4);
      const ansStr = Number.isInteger(c0mM) ? c0mM.toFixed(1) : String(c0mM);
      const acc = [String(c0mM), c0mM.toFixed(2), ansStr, ansStr.replace('.', ',')];
      return {
        title: `Trắc Quang UV-Vis Beer–Lambert & Pha Loãng Mẫu ${sp.name}`,
        statementHtml: `Để xác định nồng độ mol <code>c₀</code> của dung dịch gốc chứa <b>${sp.name}</b>, học sinh dùng pipet bầu hút chính xác <code>${vPipet.toFixed(1)} mL</code> dung dịch gốc chuyển vào bình định mức <code>${vFlask.toFixed(1)} mL</code> rồi thêm dung môi nền đến vạch và lắc đều. Đem dung dịch sau pha loãng đo trên máy quang phổ UV-Vis ở bước sóng cực đại <code>λ = ${sp.lam} nm</code> trong cuvette dày <code>l = ${lCm.toFixed(2)} cm</code> (biết hệ số hấp thụ mol <code>ε = ${sp.eps} L·mol⁻¹·cm⁻¹</code>) thu được độ hấp thụ quang <code>A = ${A.toFixed(3)}</code>. Tính nồng độ <code>c₀</code> của dung dịch gốc ban đầu (theo đơn vị <code>mM</code>, tức <code>mmol/L</code>).`,
        unit: 'mM',
        acceptedAnswers: Array.from(new Set(acc)),
        tolerance: { value: c0mM, relTol: 0.006, absTol: 0.01 },
        answerDisplay: ansStr,
        hintHtml: `Tính nồng độ sau pha loãng <code>c₂ = A ÷ (ε · l) = ${A.toFixed(3)} ÷ (${sp.eps} × ${lCm.toFixed(2)})</code> (theo <code>mol/L</code>), nhân hệ số pha loãng <code>DF = ${vFlask.toFixed(1)} ÷ ${vPipet.toFixed(1)} = ${df}</code> rồi nhân <code>1000</code> đổi sang <code>mM</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt thông số quang phổ &amp; Hệ số pha loãng thể tích):</b> Độ hấp thụ đo được ở <code>λ = ${sp.lam} nm</code> là <code>A = ${A.toFixed(3)}</code> (nằm trong vùng tuyến tính chuẩn của đầu dò quang phổ) với quang trình cuvette <code>l = ${lCm.toFixed(2)} cm</code> và <code>ε = ${sp.eps} L·mol⁻¹·cm⁻¹</code>. Hệ số pha loãng định mức là <code>DF = V<sub>định mức</sub> ÷ V<sub>hút</sub> = ${vFlask.toFixed(1)} mL ÷ ${vPipet.toFixed(1)} mL = ${df}</code> lần.</p>` +
          `<p><b>Bước 2 (Thiết lập Định luật Beer–Lambert kết hợp bảo toàn số mol pha loãng):</b> Liên hệ nồng độ trong cuvette đo <code>c₂</code> với nồng độ dung dịch gốc ban đầu <code>c₀</code> (vì <code>c₀ · V<sub>hút</sub> = c₂ · V<sub>định mức</sub></code>):</p>` +
          `<div class="math-block"><code>A = ε · l · c₂</code> &nbsp;⇒&nbsp; <code>c₂</code> = ${frac('A', 'ε · l')} &nbsp;;&nbsp; <code>c₀ = c₂ · DF = c₂ ·</code> ${frac('V<sub>định mức</sub>', 'V<sub>hút</sub>')}</div>` +
          `<p><b>Bước 3 (Thay số từng bước &amp; Quy đổi đơn vị sang <code>mM</code>):</b> Tính <code>c₂</code> theo <code>mol/L</code>, đổi sang <code>mM</code> (<code>1 mol/L = 1000 mM</code>) và nhân hệ số pha loãng <code>${df}</code>:</p>` +
          `<div class="math-block"><code>c₂</code> = ${frac(`${A.toFixed(3)}`, `${sp.eps} × ${lCm.toFixed(2)}`)} = <code>${c2uM} × 10<sup>−6</sup> mol/L = ${(c2uM / 1000).toFixed(3)} mM</code><br/><code>c₀ = ${(c2uM / 1000).toFixed(3)} mM × ${df}</code> = <b>${ansStr} mM</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng ngược &amp; Cảnh báo bẫy):</b> Từ <code>c₀ = ${ansStr} mM</code> pha loãng <code>${df}</code> lần thu được <code>c₂ = ${c2uM} μM</code>, cho <code>A = ${sp.eps} × ${lCm.toFixed(2)} × ${c2uM} × 10<sup>−6</sup> = ${A.toFixed(3)}</code> (khớp 100%; tránh bẫy quên nhân hệ số pha loãng <code>${df}</code> hoặc quên chia cho quang trình <code>l = ${lCm.toFixed(2)} cm</code>).</p>`
      };
    },

    // 208: Phân tích nhiệt trọng lượng hai thềm TGA (550 °C - 900 °C) của khoáng vật MgCO3 - CaCO3
    208: function (rng) {
      rng = ensureRng(rng);
      const nMg = rng.pick([0.05, 0.08, 0.10, 0.12, 0.15, 0.20]);
      const nCa = rng.pick([0.05, 0.08, 0.10, 0.12, 0.15, 0.20]);
      const m0 = +(84.0 * nMg + 100.0 * nCa).toFixed(2);
      const dm1 = +(44.0 * nMg).toFixed(2);
      const m1 = +(m0 - dm1).toFixed(2);
      const dm2 = +(44.0 * nCa).toFixed(2);
      const m2 = +(40.0 * nMg + 56.0 * nCa).toFixed(2);
      const ansStr = Number.isInteger(m2) ? m2.toFixed(1) : m2.toFixed(2).replace(/0$/, '');
      const acc = [String(m2), ansStr, m2.toFixed(2), ansStr.replace('.', ','), m2.toFixed(2).replace('.', ',')];
      return {
        title: 'Giản Đồ Nhiệt Trọng Lượng Hai Thềm TGA Của Khoáng Cacbonat (MgCO₃, CaCO₃)',
        statementHtml: `Nung <code>${m0.toFixed(2)} g</code> mẫu khoáng vật cacbonat tự nhiên chỉ gồm <code>MgCO₃</code> (<code>M = 84.0 g/mol</code>) và <code>CaCO₃</code> (<code>M = 100.0 g/mol</code>, không chứa tạp chất trơ) trên vi cân phân tích nhiệt trọng lượng (<code>TGA</code>). Ở thềm đẳng nhiệt thứ nhất <code>550 °C</code> (tại đó toàn bộ <code>MgCO₃</code> đã phân hủy hoàn toàn thành <code>MgO + CO₂↑</code> còn <code>CaCO₃</code> chưa bị phân hủy), vi cân ghi nhận khối lượng mẫu dừng ổn định ở <code>m₁ = ${m1.toFixed(2)} g</code>. Tiếp tục nâng nhiệt độ lò lên thềm thứ hai <code>900 °C</code> cho đến khi khối lượng không đổi (toàn bộ <code>CaCO₃</code> phân hủy hết thành <code>CaO + CO₂↑</code>). Cho <code>C = 12, O = 16, Mg = 24, Ca = 40</code>. Tính khối lượng bã rắn cuối cùng <code>m₂</code> tại <code>900 °C</code> (theo đơn vị <code>g</code>).`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set(acc)),
        tolerance: { value: m2, relTol: 0.004, absTol: 0.04 },
        answerDisplay: ansStr,
        hintHtml: `Từ độ hụt khối lượng ở thềm <code>550 °C</code>: <code>Δm₁ = ${m0.toFixed(2)} − ${m1.toFixed(2)} = ${dm1.toFixed(2)} g CO₂ ⇒ n(MgCO₃) = Δm₁ ÷ 44.0</code>. Tính khối lượng <code>MgCO₃</code>, trừ khỏi <code>${m0.toFixed(2)} g</code> để suy ra <code>n(CaCO₃)</code> và độ hụt <code>Δm₂</code> ở <code>900 °C</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Giải mã thềm TGA thứ nhất ở <code>550 °C</code>):</b> Độ giảm khối lượng ở thềm <code>550 °C</code> chỉ do <code>MgCO₃</code> nhiệt phân thoát khí <code>CO₂</code> (<code>M = 44.0 g/mol</code>): <code>Δm₁ = m₀ − m₁ = ${m0.toFixed(2)} − ${m1.toFixed(2)} = ${dm1.toFixed(2)} g</code>, suy ra <code>n(MgCO₃) = n₁(CO₂) = ${dm1.toFixed(2)} ÷ 44.0 = ${nMg.toFixed(2)} mol</code>.</p>` +
          `<p><b>Bước 2 (Xác định thành phần <code>CaCO₃</code> trong mẫu khoáng ban đầu):</b> Tách khối lượng <code>MgCO₃</code> khỏi tổng khối lượng mẫu ban đầu <code>m₀</code> để tìm số mol <code>CaCO₃</code> phân hủy ở thềm <code>900 °C</code>:</p>` +
          `<div class="math-block"><code>m(MgCO₃) = 84.0 · n(MgCO₃)</code> &nbsp;⇒&nbsp; <code>n(CaCO₃)</code> = ${frac('m₀ − m(MgCO₃)', '100.0')}<br/>Ở <code>900 °C</code>: <code>CaCO₃(r)</code> ${rxn('900 °C')} <code>CaO(r) + CO₂(k)↑</code> &nbsp;⇒&nbsp; <code>m₂ = m₁ − 44.0 · n(CaCO₃)</code></div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính lượng <code>CaCO₃</code>, lượng <code>CO₂</code> thoát thêm ở thềm thứ hai và khối lượng hỗn hợp oxit <code>(MgO + CaO)</code> cuối cùng:</p>` +
          `<div class="math-block"><code>m(MgCO₃) = 84.0 × ${nMg.toFixed(2)} = ${(84 * nMg).toFixed(2)} g</code> &nbsp;⇒&nbsp; <code>m(CaCO₃) = ${m0.toFixed(2)} − ${(84 * nMg).toFixed(2)} = ${(100 * nCa).toFixed(2)} g</code> (<code>${nCa.toFixed(2)} mol</code>)<br/><code>Δm₂ = 44.0 × ${nCa.toFixed(2)} = ${dm2.toFixed(2)} g CO₂</code> &nbsp;⇒&nbsp; <code>m₂ = ${m1.toFixed(2)} − ${dm2.toFixed(2)}</code> = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng trực tiếp từ bã oxit &amp; Cảnh báo bẫy):</b> Cộng trực tiếp bã rắn cuối: <code>m(MgO) + m(CaO) = ${nMg.toFixed(2)} × 40.0 + ${nCa.toFixed(2)} × 56.0 = ${(40 * nMg).toFixed(2)} + ${(56 * nCa).toFixed(2)} = ${ansStr} g</code> (khớp tuyệt đối; tránh bẫy mặc định khoáng vật luôn có tỉ lệ mol <code>1 : 1</code> như dolomit lý tưởng mà không kiểm tra <code>m₀</code>!).</p>`
      };
    },

    // 301: Khối lượng riêng mạng tinh thể lập phương tâm diện (FCC) và tâm khối (BCC)
    301: function (rng) {
      rng = ensureRng(rng);
      const metals = [
        { sym: 'Cu', name: 'Đồng', mw: 63.55, type: 'FCC', typeVi: 'lập phương tâm diện (FCC)', z: 4, rList: [127, 128, 129] },
        { sym: 'Ag', name: 'Bạc', mw: 107.87, type: 'FCC', typeVi: 'lập phương tâm diện (FCC)', z: 4, rList: [143, 144, 145] },
        { sym: 'Au', name: 'Vàng', mw: 196.97, type: 'FCC', typeVi: 'lập phương tâm diện (FCC)', z: 4, rList: [143, 144, 145] },
        { sym: 'Al', name: 'Nhôm', mw: 26.98, type: 'FCC', typeVi: 'lập phương tâm diện (FCC)', z: 4, rList: [142, 143, 144] },
        { sym: 'Ni', name: 'Niken', mw: 58.69, type: 'FCC', typeVi: 'lập phương tâm diện (FCC)', z: 4, rList: [124, 125, 126] },
        { sym: 'Pt', name: 'Platin', mw: 195.08, type: 'FCC', typeVi: 'lập phương tâm diện (FCC)', z: 4, rList: [138, 139, 140] },
        { sym: 'α-Fe', name: 'Sắt α', mw: 55.85, type: 'BCC', typeVi: 'lập phương tâm khối (BCC)', z: 2, rList: [123, 124, 125] },
        { sym: 'Cr', name: 'Crom', mw: 52.00, type: 'BCC', typeVi: 'lập phương tâm khối (BCC)', z: 2, rList: [124, 125, 126] },
        { sym: 'Mo', name: 'Molipđen', mw: 95.95, type: 'BCC', typeVi: 'lập phương tâm khối (BCC)', z: 2, rList: [135, 136, 137] },
        { sym: 'W', name: 'Vonfram', mw: 183.84, type: 'BCC', typeVi: 'lập phương tâm khối (BCC)', z: 2, rList: [136, 137, 138] }
      ];
      const mt = rng.pick(metals);
      const rPm = rng.pick(mt.rList);
      const isFcc = mt.type === 'FCC';
      const aPm = isFcc ? (4 * rPm) / Math.SQRT2 : (4 * rPm) / Math.sqrt(3);
      const aCm = aPm * 1e-10;
      const vCellCm3 = Math.pow(aCm, 3);
      const NA = 6.022e23;
      const rho = (mt.z * mt.mw) / (NA * vCellCm3);
      const ansStr = rho.toFixed(2);
      const diagEq = isFcc ? 'a√2 = 4r' : 'a√3 = 4r';
      const aFormula = isFcc ? frac('4r', '√2') : frac('4r', '√3');
      return {
        title: `Khối Lượng Riêng Tinh Thể Kim Loại ${mt.name} (${mt.sym}) Mạng ${mt.type}`,
        statementHtml: `Phép nhiễu xạ tia X cho thấy kim loại <b>${mt.name} (<code>${mt.sym}</code>, <code>M = ${mt.mw.toFixed(2)} g/mol</code>)</b> kết tinh theo kiểu mạng <b>${mt.typeVi}</b> với bán kính nguyên tử hiệu dụng <code>r = ${rPm} pm</code> (<code>1 pm = 10⁻¹⁰ cm</code>). Cho hằng số Avogadro <code>N<sub>A</sub> = 6.022 × 10²³ mol⁻¹</code>. Tính khối lượng riêng lí thuyết <code>ρ</code> của tinh thể ${mt.name} (theo đơn vị <code>g/cm³</code>, làm tròn đến 2 chữ số thập phân).`,
        unit: 'g/cm³',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: rho, relTol: 0.005, absTol: 0.03 },
        answerDisplay: ansStr,
        hintHtml: `Mạng <code>${mt.type}</code> có số nguyên tử trong 1 ô mạng cơ sở là <code>Z = ${mt.z}</code> và liên hệ hằng số mạng <code>${diagEq} ⇒ a = ${aPm.toFixed(2)} pm = ${(aPm * 1e-10).toExponential(4)} cm</code>. Thay vào <code>ρ = (Z · M) ÷ (N<sub>A</sub> · a³)</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Xác định số quả cầu <code>Z</code> trong một ô mạng &amp; Đổi đơn vị <code>pm → cm</code>):</b> Trong ô mạng ${mt.typeVi}, số nguyên tử thuộc riêng một ô mạng cơ sở là <code>Z = ${isFcc ? '8 × (1/8) + 6 × (1/2) = 4' : '8 × (1/8) + 1 = 2'}</code>. Bán kính nguyên tử <code>r = ${rPm} pm = ${rPm} × 10<sup>−10</sup> cm</code>.</p>` +
          `<p><b>Bước 2 (Liên hệ hình học tiếp xúc cầu &amp; Công thức khối lượng riêng ô mạng):</b> Các quả cầu nguyên tử tiếp xúc khít dọc theo ${isFcc ? 'đường chéo mặt' : 'đường chéo chính của khối lập phương'} (<code>${diagEq}</code>):</p>` +
          `<div class="math-block"><code>a</code> = ${aFormula} &nbsp;;&nbsp; <code>ρ</code> = ${frac('Z · M', 'N<sub>A</sub> · a³')}</div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính cạnh ô mạng <code>a</code>, thể tích ô mạng <code>a³</code> (theo <code>cm³</code>) và khối lượng riêng <code>ρ</code>:</p>` +
          `<div class="math-block"><code>a</code> = ${frac(`4 × ${rPm} pm`, isFcc ? '√2' : '√3')} = <code>${aPm.toFixed(2)} pm = ${(aCm * 1e8).toFixed(4)} × 10<sup>−8</sup> cm</code> &nbsp;⇒&nbsp; <code>a³ = ${(vCellCm3 * 1e24).toFixed(3)} × 10<sup>−24</sup> cm³</code><br/><code>ρ</code> = ${frac(`${mt.z} × ${mt.mw.toFixed(2)}`, `(6.022 × 10²³) × (${(vCellCm3 * 1e24).toFixed(3)} × 10⁻²⁴)`)} ≈ <b>${ansStr} g/cm³</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng độ đặc khít &amp; Cảnh báo bẫy):</b> Hệ số đặc khít mạng <code>${mt.type}</code> luôn cố định bằng <code>${isFcc ? '74.05%' : '68.02%'}</code>. <i>Bẫy thường gặp:</i> Gán nhầm <code>Z</code> giữa <code>FCC (Z = 4)</code> và <code>BCC (Z = 2)</code>, hoặc đổi sai <code>1 pm = 10<sup>−12</sup> m = 10<sup>−10</sup> cm</code>!</p>`
      };
    },

    // 302: Bảo toàn electron quy đổi Fe + O + HNO3
    302: function (rng) {
      rng = ensureRng(rng);
      const nFe = +(rng.int(2, 6) * 0.10).toFixed(2);
      const mFe = +(nFe * 56).toFixed(2);
      const nNO = +(rng.int(1, Math.round(nFe * 10) - 1) * 0.05).toFixed(2);
      const vNO = +(nNO * 24.79).toFixed(3);
      const nO = +((3 * nFe - 3 * nNO) / 2).toFixed(3);
      const mO = +(nO * 16).toFixed(2);
      const mX = +(mFe + mO).toFixed(2);
      const ansStr = Number.isInteger(mX) ? String(mX) : mX.toFixed(2).replace(/0$/, '');
      return {
        title: 'Quy Đổi Nguyên Tử Hỗn Hợp Sắt & Oxit Sắt Với HNO₃ Dư',
        statementHtml: `Đốt nóng <code>${mFe} g</code> bột sắt (<code>Fe = 56</code>) trong không khí thu được <code>m gam</code> hỗn hợp rắn <code>X</code> gồm <code>Fe, FeO, Fe₃O₄, Fe₂O₃</code>. Hòa tan hết <code>X</code> bằng dung dịch <code>HNO₃</code> loãng dư thu được muối <code>Fe(NO₃)₃</code> và <code>${vNO} L</code> khí <code>NO</code> duy nhất ở đkc (<code>24.79 L/mol</code>). Cho <code>O = 16</code>. Tính khối lượng <code>m</code> của hỗn hợp <code>X</code>.`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set([String(mX), ansStr, mX.toFixed(2), ansStr.replace('.', ','), mX.toFixed(2).replace('.', ',')])),
        tolerance: { value: mX, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Quy đổi <code>X</code> thành <code>${nFe.toFixed(2)} mol Fe</code> và <code>x mol O</code>. Áp dụng bảo toàn electron toàn trình: <code>3·n(Fe) = 2·x + 3·n(NO)</code> với <code>n(NO) = ${nNO.toFixed(2)} mol</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi số mol chuẩn đkc):</b> Quy đổi hỗn hợp 4 chất rắn <code>X</code> về hai nguyên tố nguyên tử <code>Fe</code> (<code>M = 56 g/mol</code>) và <code>O</code> (<code>M = 16 g/mol</code>): ta có <code>n(Fe) = ${mFe} ÷ 56 = ${nFe.toFixed(2)} mol</code>; số mol sản phẩm khử duy nhất <code>NO</code> ở đkc (<code>25 °C, 1 bar</code>) là <code>n(NO) = ${vNO} ÷ 24.79 = ${nNO.toFixed(2)} mol</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập Định luật Bảo toàn Electron toàn trình):</b> Từ đầu đến cuối quá trình, <code>Fe⁰ ⟶ Fe<sup>+3</sup> + 3e</code> (do <code>HNO₃</code> dư), còn <code>O⁰ + 2e ⟶ O<sup>−2</sup></code> và <code>N<sup>+5</sup> + 3e ⟶ N<sup>+2</sup>(NO)</code>:</p>` +
          `<div class="math-block"><code>3 · n(Fe) = 2 · n(O) + 3 · n(NO)</code> &nbsp;⇒&nbsp; <code>n(O)</code> = ${frac('3 · n(Fe) − 3 · n(NO)', '2')}</div>` +
          `<p><b>Bước 3 (Thay số tìm lượng Oxy &amp; Khối lượng hỗn hợp <code>X</code>):</b> Thế <code>n(Fe) = ${nFe.toFixed(2)} mol</code> và <code>n(NO) = ${nNO.toFixed(2)} mol</code> vào công thức:</p>` +
          `<div class="math-block"><code>n(O)</code> = ${frac(`3 × ${nFe.toFixed(2)} − 3 × ${nNO.toFixed(2)}`, '2')} = ${frac(`${(3 * nFe - 3 * nNO).toFixed(2)}`, '2')} = <code>${nO} mol</code><br/><code>m<sub>X</sub> = m(Fe) + m(O) = ${mFe} + ${nO} × 16 = ${mFe} + ${mO}</code> = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng bảo toàn electron &amp; Bẫy cần tránh):</b> Tổng electron sắt nhường là <code>3 × ${nFe.toFixed(2)} = ${(3 * nFe).toFixed(2)} mol</code> bằng đúng tổng electron oxy và <code>HNO₃</code> nhận <code>2 × ${nO} + 3 × ${nNO.toFixed(2)} = ${(2 * nO + 3 * nNO).toFixed(2)} mol</code> (tránh bẫy dùng <code>22.4 L/mol</code> cũ hoặc nhân nhầm <code>4 · n(O)</code>).</p>`
      };
    },

    // 303: Dung dịch đệm Henderson-Hasselbalch
    303: function (rng) {
      rng = ensureRng(rng);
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
      const ratioVal = newBase / newAcid;
      const logVal = Math.log10(ratioVal);
      const ph = bf.pka + logVal;
      const ph0 = bf.pka + Math.log10(nBase / nAcid);
      const ansStr = ph.toFixed(2);
      return {
        title: `Tính pH Hệ Đệm ${bf.ha} / ${bf.naa} Sau Khi Thêm NaOH`,
        statementHtml: `Một dung dịch đệm thể tích <code>1.00 L</code> ở <code>25 °C</code> chứa <code>${nAcid.toFixed(2)} mol ${bf.ha}</code> (<code>pKₐ = ${bf.pka.toFixed(2)}</code>) và <code>${nBase.toFixed(2)} mol ${bf.naa}</code>. Hòa tan thêm <code>${nAdd.toFixed(3)} mol NaOH</code> rắn vào bình (thể tích không đổi). Tính <code>pH</code> của dung dịch thu được (làm tròn đến 2 chữ số thập phân).`,
        unit: '',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: ph, relTol: 0.004, absTol: 0.02 },
        answerDisplay: ansStr,
        hintHtml: `Giải phản ứng trung hòa trước: <code>n(Axit mới) = ${nAcid.toFixed(2)} − ${nAdd.toFixed(3)} = ${newAcid.toFixed(3)} mol</code>; <code>n(Bazơ mới) = ${nBase.toFixed(2)} + ${nAdd.toFixed(3)} = ${newBase.toFixed(3)} mol</code>, rồi thay vào phương trình Henderson–Hasselbalch.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt thành phần hệ đệm ban đầu trong <code>V = 1.00 L</code>):</b> Dạng axit liên hợp <code>HA</code> (<code>${bf.ha}</code>) có <code>n₀(HA) = ${nAcid.toFixed(2)} mol</code>; dạng bazơ liên hợp <code>A⁻</code> (từ <code>${bf.naa}</code>) có <code>n₀(A⁻) = ${nBase.toFixed(2)} mol</code>; kiềm mạnh thêm vào <code>n(OH⁻) = ${nAdd.toFixed(3)} mol</code>; hằng số axit <code>pKₐ = ${bf.pka.toFixed(2)}</code>.</p>` +
          `<p><b>Bước 2 (Giải phản ứng trung hòa một chiều &amp; Cân bằng Henderson–Hasselbalch):</b> Kiềm mạnh <code>OH⁻</code> phản ứng hoàn toàn với <code>HA</code> trước, sau đó cặp liên hợp thiết lập cân bằng <code>HA(aq) ⇌ H⁺(aq) + A⁻(aq)</code>:</p>` +
          `<div class="math-block"><code>HA + OH⁻ ⟶ A⁻ + H₂O</code> &nbsp;⇒&nbsp; <code>[HA] = C₀(HA) − C(OH⁻)</code> ; <code>[A⁻] = C₀(A⁻) + C(OH⁻)</code><br/><code>pH = pKₐ + log₁₀</code>${frac('[A⁻]', '[HA]')}</div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính nồng độ cân bằng mới sau trung hòa và thế vào biểu thức logarit thập phân:</p>` +
          `<div class="math-block"><code>[HA] = ${nAcid.toFixed(2)} − ${nAdd.toFixed(3)} = ${newAcid.toFixed(3)} M</code> &nbsp;;&nbsp; <code>[A⁻] = ${nBase.toFixed(2)} + ${nAdd.toFixed(3)} = ${newBase.toFixed(3)} M</code><br/><code>pH = ${bf.pka.toFixed(2)} + log₁₀</code>${frac(newBase.toFixed(3), newAcid.toFixed(3))} = <code>${bf.pka.toFixed(2)} + (${logVal >= 0 ? '+' : ''}${logVal.toFixed(4)})</code> ≈ <b>${ansStr}</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng chiều dịch chuyển hệ đệm):</b> So với <code>pH</code> ban đầu trước khi thêm kiềm (<code>pH₀ = ${ph0.toFixed(2)}</code>), giá trị <code>pH = ${ansStr}</code> chỉ tăng nhẹ <code>+${(ph - ph0).toFixed(2)}</code> đơn vị đúng bản chất chống đổi pH của dung dịch đệm (tránh bẫy đảo ngược tỉ số <code>[HA] ÷ [A⁻]</code> trong <code>log₁₀</code>).</p>`
      };
    },

    // 304: Liên hệ nhiệt động ΔrG° = -RT ln Kp và độ phân li cân bằng α của N2O4 ⇌ 2NO2
    304: function (rng) {
      rng = ensureRng(rng);
      const states = [
        { T: 295, dG: 5.20 },
        { T: 298, dG: 4.73 },
        { T: 303, dG: 3.85 },
        { T: 308, dG: 2.95 },
        { T: 315, dG: 1.72 },
        { T: 323, dG: 0.30 }
      ];
      const st = rng.pick(states);
      const pBar = rng.pick([0.50, 0.80, 1.00, 1.25, 1.60, 2.00]);
      const dGJ = st.dG * 1000;
      const kp = Math.exp(-dGJ / (8.314 * st.T));
      const alpha = Math.sqrt(kp / (4 * pBar + kp));
      const alphaPct = alpha * 100;
      const ansStr = alphaPct.toFixed(1);
      return {
        title: `Nhiệt Động Gibbs ΔG° & Độ Phân Li Cân Bằng α Của N₂O₄ ⇌ 2NO₂ Ở ${st.T} K`,
        statementHtml: `Ở nhiệt độ <code>T = ${st.T} K</code>, cân bằng phân li pha khí <code>N₂O₄(k)</code> ${eqRxn('')} <code>2NO₂(k)</code> có biến thiên năng lượng tự do Gibbs chuẩn (quy chiếu áp suất chuẩn <code>P° = 1.00 bar</code>) là <code>Δ<sub>r</sub>G° = +${st.dG.toFixed(2)} kJ/mol</code>. Nạp khí <code>N₂O₄</code> tinh khiết vào bình có thành di động giữ ở nhiệt độ không đổi <code>${st.T} K</code> và tổng áp suất cân bằng không đổi <code>P = ${pBar.toFixed(2)} bar</code>. Cho <code>R = 8.314 J/(mol·K)</code>. Tính độ phân li cân bằng <code>α</code> của <code>N₂O₄</code> (theo đơn vị <code>%</code>, làm tròn đến 1 chữ số thập phân).`,
        unit: '%',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: alphaPct, relTol: 0.008, absTol: 0.15 },
        answerDisplay: ansStr,
        hintHtml: `Đổi <code>Δ<sub>r</sub>G° = +${dGJ.toFixed(0)} J/mol</code> để tính <code>K<sub>p</sub> = e<sup>−ΔG°/(RT)</sup> = ${kp.toFixed(4)}</code>. Thiết lập phương trình áp suất riêng phần <code>K<sub>p</sub> = [4α² ÷ (1 − α²)] · (P / P°)</code> rồi rút <code>α</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Đổi đơn vị chuẩn SI &amp; Tính hằng số cân bằng nhiệt động <code>K<sub>p</sub></code>):</b> Đổi <code>Δ<sub>r</sub>G° = +${st.dG.toFixed(2)} kJ/mol = +${dGJ.toFixed(0)} J/mol</code> đồng nhất với <code>R = 8.314 J/(mol·K)</code> tại <code>T = ${st.T} K</code>:</p>` +
          `<div class="math-block"><code>Δ<sub>r</sub>G° = −R · T · ln K<sub>p</sub></code> &nbsp;⇒&nbsp; <code>K<sub>p</sub> = exp</code>${frac(`−${dGJ.toFixed(0)}`, `8.314 × ${st.T}`)} = <code>${kp.toFixed(4)}</code></div>` +
          `<p><b>Bước 2 (Thiết lập bảng phân số mol cân bằng theo độ phân li <code>α</code>):</b> Xét <code>1 mol N₂O₄</code> ban đầu, khi cân bằng còn <code>(1 − α) mol N₂O₄</code> và sinh ra <code>2α mol NO₂</code>, tổng số mol khí là <code>n<sub>tổng</sub> = (1 − α) + 2α = 1 + α</code>:</p>` +
          `<div class="math-block"><code>P(NO₂)</code> = ${frac('2α', '1 + α')}<code>P</code> &nbsp;;&nbsp; <code>P(N₂O₄)</code> = ${frac('1 − α', '1 + α')}<code>P</code> &nbsp;⇒&nbsp; <code>K<sub>p</sub></code> = ${frac('4α²', '1 − α²')} · ${frac('P', 'P°')}</div>` +
          `<p><b>Bước 3 (Giải phương trình bậc hai rút <code>α</code> &amp; Thay số):</b> Biến đổi <code>4(P/P°)α² = K<sub>p</sub>(1 − α²) ⇔ [4(P/P°) + K<sub>p</sub>]α² = K<sub>p</sub></code>:</p>` +
          `<div class="math-block"><code>α</code> = √${frac('K<sub>p</sub>', '4(P/P°) + K<sub>p</sub>')} = √${frac(`${kp.toFixed(4)}`, `4 × ${pBar.toFixed(2)} + ${kp.toFixed(4)}`)} = <code>${alpha.toFixed(4)}</code> ≈ <b>${ansStr}%</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng nguyên lý Le Chatelier &amp; Cảnh báo bẫy):</b> Thay ngược <code>α = ${alpha.toFixed(4)}</code> cho <code>[4 × ${(alpha * alpha).toFixed(5)} ÷ ${(1 - alpha * alpha).toFixed(5)}] × ${pBar.toFixed(2)} = ${kp.toFixed(4)} = K<sub>p</sub></code> (khớp 100%; tránh bẫy quên tổng số mol khí tại cân bằng là <code>1 + α</code> chứ không phải <code>1</code>!).` +
          `</p>`
      };
    },

    // 305: Định luật quay cực Biot và độ dư đối quang (%ee) của hỗn hợp đồng phân quang học
    305: function (rng) {
      rng = ensureRng(rng);
      const chirals = [
        { name: 'ibuprofen', major: '(S)-(+)-ibuprofen', alpha0: 54.5 },
        { name: 'naproxen', major: '(S)-(+)-naproxen', alpha0: 66.0 },
        { name: 'limonen', major: '(R)-(+)-limonen', alpha0: 125.0 },
        { name: 'mentol', major: '(1R,2S,5R)-(−)-mentol', alpha0: -50.0 },
        { name: '2-xianobutan', major: '(S)-(+)-2-xianobutan', alpha0: 23.0 },
        { name: 'butan-2-ol', major: '(S)-(+)-butan-2-ol', alpha0: 13.5 }
      ];
      const ch = rng.pick(chirals);
      const lDm = rng.pick([1.00, 2.00]);
      const vMl = rng.pick([25.0, 50.0]);
      const mG = rng.pick([2.00, 2.50, 3.00, 4.00]);
      const ee = rng.pick([40, 48, 55, 60, 65, 72, 80, 85, 90]);
      const cGmL = mG / vMl;
      const alphaObs = ch.alpha0 * lDm * cGmL * (ee / 100);
      const alphaObsDisp = (alphaObs >= 0 ? '+' : '−') + Math.abs(alphaObs).toFixed(3) + '°';
      const alphaSpecObs = alphaObs / (lDm * cGmL);
      const pctMajor = (100 + ee) / 2;
      const ansStr = String(ee);
      return {
        title: `Định Luật Biot & Độ Dư Đối Quang (%ee) Của Mẫu ${ch.name}`,
        statementHtml: `Hòa tan hoàn toàn <code>${mG.toFixed(2)} g</code> một mẫu <b>${ch.name}</b> (hỗn hợp hai đồng phân đối quang <code>R</code> và <code>S</code>, không chứa tạp chất lạ) vào dung môi thích hợp trong bình định mức để thu được <code>${vMl.toFixed(1)} mL</code> dung dịch. Đem dung dịch đo trên phân cực kế ở vạch D natri (<code>20 °C</code>) với ống đo dài <code>l = ${lDm.toFixed(2)} dm</code>, ghi nhận góc quay mặt phẳng ánh sáng phân cực là <code>α = ${alphaObsDisp}</code>. Biết đồng phân tinh khiết quang học <b>${ch.major}</b> có góc quay cực riêng chuẩn <code>[α]<sub>D</sub>° = ${ch.alpha0 > 0 ? '+' : '−'}${Math.abs(ch.alpha0).toFixed(1)}°·mL·g⁻¹·dm⁻¹</code> (theo hệ thức Biot <code>[α] = α ÷ (l · c)</code> với <code>l</code> tính bằng <code>dm</code> và <code>c</code> tính bằng <code>g/mL</code>). Tính độ dư đối quang <code>%ee</code> (<i>enantiomeric excess</i>) của mẫu trên (theo <code>%</code>).`,
        unit: '%',
        acceptedAnswers: [ansStr, ee.toFixed(1), ee.toFixed(1).replace('.', ',')],
        tolerance: { value: ee, relTol: 0.005, absTol: 0.3 },
        answerDisplay: ansStr,
        hintHtml: `Tính nồng độ khối lượng chuẩn Biot <code>c = ${mG.toFixed(2)} ÷ ${vMl.toFixed(1)} = ${cGmL.toFixed(4)} g/mL</code>, suy ra góc quay cực riêng biểu kiến <code>[α]<sub>mẫu</sub> = α ÷ (l · c)</code> rồi lấy <code>%ee = (|[α]<sub>mẫu</sub>| ÷ |[α]<sub>D</sub>°|) × 100%</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt thông số phân cực kế &amp; Quy đổi nồng độ chuẩn Biot):</b> Nồng độ khối lượng của mẫu trong ống phân cực kế là <code>c = m ÷ V = ${mG.toFixed(2)} g ÷ ${vMl.toFixed(1)} mL = ${cGmL.toFixed(4)} g/mL</code>; chiều dài quang trình ống đo <code>l = ${lDm.toFixed(2)} dm</code>; góc quay đo được <code>α = ${alphaObsDisp}</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập Định luật Biot &amp; Công thức độ dư đối quang <code>%ee</code>):</b> Vì hai đối quang <code>R</code> và <code>S</code> triệt tiêu góc quay của nhau từng cặp <code>1 : 1</code> (phần raxemic không quay cực), góc quay quan sát được chỉ do lượng dư của đối quang trội gây ra:</p>` +
          `<div class="math-block"><code>[α]<sub>mẫu</sub></code> = ${frac('α', 'l · c')} &nbsp;;&nbsp; <code>%ee</code> = ${frac('|[α]<sub>mẫu</sub>|', '|[α]<sub>D</sub>°|')} × 100%</div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính góc quay cực riêng của mẫu và chia cho chuẩn tinh khiết quang học <code>100%</code>:</p>` +
          `<div class="math-block"><code>[α]<sub>mẫu</sub></code> = ${frac(`${alphaObs.toFixed(3)}°`, `${lDm.toFixed(2)} dm × ${cGmL.toFixed(4)} g/mL`)} = <code>${alphaSpecObs >= 0 ? '+' : '−'}${Math.abs(alphaSpecObs).toFixed(2)}°</code><br/><code>%ee</code> = ${frac(`${Math.abs(alphaSpecObs).toFixed(2)}`, `${Math.abs(ch.alpha0).toFixed(1)}`)} × 100% = <b>${ansStr}%</b></div>` +
          `<p><b>Bước 4 (Suy ra thành phần hai đối quang &amp; Cảnh báo bẫy):</b> Với <code>%ee = ${ansStr}%</code> cùng dấu với ${ch.major}, hỗn hợp thực chứa <code>${pctMajor.toFixed(1)}%</code> đồng phân trội và <code>${(100 - pctMajor).toFixed(1)}%</code> đối quang nghịch (hiệu số <code>${pctMajor.toFixed(1)}% − ${(100 - pctMajor).toFixed(1)}% = ${ansStr}%</code>). <i>Bẫy cần tránh:</i> Dùng <code>c</code> theo <code>g/L</code> thay vì <code>g/mL</code> hoặc nhầm lẫn giữa <code>%ee (${ansStr}%)</code> với phần trăm đồng phân chính (<code>${pctMajor.toFixed(1)}%</code>)!</p>`
      };
    },

    // 306: Chuẩn độ oxi hóa - khử iot (KIO3 - KI) định lượng Vitamin C với hệ số bình định mức
    306: function (rng) {
      rng = ensureRng(rng);
      const vFlask = rng.pick([100.0, 200.0, 250.0]);
      const vPipet = rng.pick([20.0, 25.0]);
      const df = +(vFlask / vPipet).toFixed(2);
      const cKIO3 = rng.pick([0.0040, 0.0050, 0.0060, 0.0080, 0.0100]);
      const vKIO3 = rng.pick([12.50, 15.00, 16.00, 18.00, 20.00]);
      const nKIO3Mmol = +(cKIO3 * vKIO3).toFixed(5);
      const nI2Mmol = +(3 * nKIO3Mmol).toFixed(5);
      const nVitCTotMmol = +(nI2Mmol * df).toFixed(4);
      const mVitCMg = +(nVitCTotMmol * 176.0).toFixed(2);
      const ansStr = Number.isInteger(mVitCMg) ? mVitCMg.toFixed(1) : mVitCMg.toFixed(2).replace(/0$/, '');
      const acc = [String(mVitCMg), ansStr, mVitCMg.toFixed(1), mVitCMg.toFixed(2), ansStr.replace('.', ','), mVitCMg.toFixed(2).replace('.', ',')];
      return {
        title: 'Định Lượng Vitamin C (Axit Ascorbic) Bằng Hệ Chuẩn Độ KIO₃ – KI Dư',
        statementHtml: `Để kiểm nghiệm hàm lượng Vitamin C (axit L-ascorbic, <code>C₆H₈O₆</code>, <code>M = 176.0 g/mol</code>) trong một viên sủi dược phẩm, học sinh hòa tan hoàn toàn <code>1</code> viên sủi vào nước cất đã đun sôi để nguội trong bình định mức <code>${vFlask.toFixed(1)} mL</code> rồi định mức tới vạch. Dùng pipet bầu hút chính xác <code>${vPipet.toFixed(1)} mL</code> dung dịch này cho vào bình nón chứa sẵn lượng dư <code>KI</code>, axit <code>H₂SO₄</code> loãng và vài giọt hồ tinh bột, rồi chuẩn độ bằng dung dịch chuẩn <code>KIO₃ ${cKIO3.toFixed(4)} M</code> thì tiêu tốn đúng <code>V = ${vKIO3.toFixed(2)} mL</code> tại điểm tương đương xanh tím bền. Biết trong môi trường axit: <code>IO₃⁻ + 5I⁻ + 6H⁺ ⟶ 3I₂ + 3H₂O</code> và <code>C₆H₈O₆ + I₂ ⟶ C₆H₆O₆ + 2H⁺ + 2I⁻</code>. Tính khối lượng Vitamin C có trong viên sủi ban đầu (theo đơn vị <code>mg</code>).`,
        unit: 'mg',
        acceptedAnswers: Array.from(new Set(acc)),
        tolerance: { value: mVitCMg, relTol: 0.004, absTol: 0.5 },
        answerDisplay: ansStr,
        hintHtml: `Mỗi <code>1 mol KIO₃</code> sinh ra <code>3 mol I₂</code>, oxi hóa đúng <code>3 mol C₆H₈O₆</code>! Nhân thêm hệ số chia mẫu <code>DF = ${vFlask.toFixed(1)} ÷ ${vPipet.toFixed(1)} = ${df}</code> và nhân <code>176.0 mg/mmol</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt số milimol chất chuẩn <code>KIO₃</code> &amp; Hệ số lấy mẫu định mức):</b> Lượng <code>KIO₃</code> tiêu tốn trên buret cho một lần chuẩn độ là <code>n(KIO₃) = C · V = ${cKIO3.toFixed(4)} M × ${vKIO3.toFixed(2)} mL = ${nKIO3Mmol} mmol</code>. Hệ số quy đổi từ phần hút pipet về toàn bộ bình định mức là <code>DF = ${vFlask.toFixed(1)} ÷ ${vPipet.toFixed(1)} = ${df}</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập bảo toàn electron nối tiếp qua trung gian <code>I₂</code>):</b> Ghép nối hai phản ứng oxi hóa – khử định lượng hoàn toàn trước khi <code>I₂</code> dư đầu tiên làm xanh hồ tinh bột:</p>` +
          `<div class="math-block"><code>IO₃⁻ + 5I⁻ + 6H⁺ ⟶ 3I₂ + 3H₂O</code> &nbsp;;&nbsp; <code>3C₆H₈O₆ + 3I₂ ⟶ 3C₆H₆O₆ + 6H⁺ + 6I⁻</code><br/>⇒&nbsp; <code>n(C₆H₈O₆ trong pipet) = n(I₂) = 3 · n(KIO₃)</code> &nbsp;;&nbsp; <code>n(C₆H₈O₆ viên sủi) = 3 · n(KIO₃) ·</code> ${frac('V<sub>đm</sub>', 'V<sub>pipet</sub>')}</div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính tổng số milimol Vitamin C trong toàn bộ viên sủi và nhân với <code>M = 176.0 mg/mmol</code>:</p>` +
          `<div class="math-block"><code>n(C₆H₈O₆ pipet) = 3 × ${nKIO3Mmol} = ${nI2Mmol} mmol</code> &nbsp;⇒&nbsp; <code>n(C₆H₈O₆ viên) = ${nI2Mmol} × ${df} = ${nVitCTotMmol} mmol</code><br/><code>m(Vitamin C) = ${nVitCTotMmol} mmol × 176.0 mg/mmol</code> = <b>${ansStr} mg</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng bảo toàn electron trực tiếp &amp; Cảnh báo bẫy):</b> Trong <code>IO₃⁻ ⟶ I⁻</code> (<code>I<sup>+5</sup> + 6e ⟶ I<sup>−1</sup></code>), mỗi <code>IO₃⁻</code> nhận <code>6e</code>, trong khi mỗi phân tử Vitamin C nhường <code>2e</code>, nên tỉ lệ bắt buộc là <code>6 ÷ 2 = 3 : 1</code>! <i>Bẫy cần tránh:</i> Nhầm tỉ lệ <code>1 : 1</code> giữa <code>KIO₃</code> và Vitamin C hoặc quên nhân hệ số bình định mức <code>${df}</code>.</p>`
      };
    },

    // 307: Nghiệm lạnh xác định khối lượng mol phân tử chất hữu cơ không điện ly
    307: function (rng) {
      rng = ensureRng(rng);
      const solvents = [
        { name: 'nước cất tinh khiết', kf: 1.86 },
        { name: 'benzen tinh khiết', kf: 5.12 },
        { name: 'xiclohexan tinh khiết', kf: 20.0 }
      ];
      const sv = rng.pick(solvents);
      const mw = rng.pick([60, 90, 120, 128, 150, 180, 240]);
      const b = rng.pick([0.10, 0.15, 0.20, 0.25]);
      const mSolvG = rng.pick([100, 200, 250, 400]);
      const mSolvKg = +(mSolvG / 1000).toFixed(3);
      const nMol = +(b * mSolvKg).toFixed(4);
      const mSoluteG = +(nMol * mw).toFixed(3);
      const dTf = +(sv.kf * b).toFixed(4);
      const dTfDisp = String(dTf);
      const ansStr = String(mw);
      return {
        title: 'Phương Pháp Nghiệm Lạnh Xác Định Khối Lượng Mol Phân Tử',
        statementHtml: `Hòa tan hoàn toàn <code>${mSoluteG} g</code> một hợp chất hữu cơ tinh khiết <code>X</code> (không bay hơi, không điện ly và không đime hóa nên hệ số Van 't Hoff <code>i = 1</code>) vào <code>${mSolvG} g</code> <b>${sv.name}</b> (hằng số nghiệm lạnh <code>K<sub>f</sub> = ${sv.kf} °C·kg/mol</code>). Thực nghiệm đo được điểm đông đặc của dung dịch hạ thấp một lượng <code>ΔT<sub>f</sub> = ${dTfDisp} °C</code> so với dung môi nguyên chất. Tính khối lượng mol phân tử <code>M</code> của hợp chất <code>X</code> (theo đơn vị <code>g/mol</code>).`,
        unit: 'g/mol',
        acceptedAnswers: [ansStr, mw.toFixed(1), mw.toFixed(1).replace('.', ',')],
        tolerance: { value: mw, relTol: 0.005, absTol: 0.4 },
        answerDisplay: ansStr,
        hintHtml: `Đổi khối lượng dung môi sang kilôgam: <code>m<sub>dm</sub> = ${mSolvKg} kg</code>. Áp dụng công thức Raoult – Beckmann: <code>M = (K<sub>f</sub> · m<sub>X</sub>) ÷ (ΔT<sub>f</sub> · m<sub>dm</sub>)</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi khối lượng dung môi chuẩn SI):</b> Khối lượng chất tan không điện ly <code>m<sub>X</sub> = ${mSoluteG} g</code> (hệ số Van 't Hoff <code>i = 1</code>); khối lượng dung môi ${sv.name} bắt buộc quy đổi từ gam sang đơn vị chuẩn <code>kg</code> trong định nghĩa nồng độ molan: <code>m<sub>dm</sub> = ${mSolvG} g = ${mSolvKg} kg</code>; độ hạ điểm đông đặc <code>ΔT<sub>f</sub> = ${dTfDisp} °C</code> với <code>K<sub>f</sub> = ${sv.kf} °C·kg/mol</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập định luật nghiệm lạnh Raoult – Beckmann):</b> Biểu diễn độ hạ điểm đông đặc theo nồng độ molan <code>b = n<sub>X</sub> ÷ m<sub>dm</sub> = m<sub>X</sub> ÷ (M · m<sub>dm</sub>)</code> rồi rút khối lượng mol <code>M</code>:</p>` +
          `<div class="math-block"><code>ΔT<sub>f</sub> = i · K<sub>f</sub> · b = 1 · K<sub>f</sub> ·</code> ${frac('m<sub>X</sub>', 'M · m<sub>dm</sub>')} &nbsp;⇒&nbsp; <code>M</code> = ${frac('K<sub>f</sub> · m<sub>X</sub>', 'ΔT<sub>f</sub> · m<sub>dm</sub>')}</div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính nồng độ molan <code>b = ΔT<sub>f</sub> ÷ K<sub>f</sub> = ${dTfDisp} ÷ ${sv.kf} = ${b.toFixed(2)} mol/kg</code>, suy ra số mol chất tan và khối lượng mol phân tử <code>M</code>:</p>` +
          `<div class="math-block"><code>n<sub>X</sub> = b · m<sub>dm</sub> = ${b.toFixed(2)} × ${mSolvKg} = ${nMol} mol</code> &nbsp;⇒&nbsp; <code>M</code> = ${frac(`${mSoluteG} g`, `${nMol} mol`)} = <b>${ansStr} g/mol</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng kết quả &amp; Cảnh báo bẫy):</b> Thử lại vào phương trình gốc: <code>ΔT<sub>f</sub> = ${sv.kf} × [${mSoluteG} ÷ (${ansStr} × ${mSolvKg})] = ${sv.kf} × ${b.toFixed(2)} = ${dTfDisp} °C</code> (khớp 100%; tránh bẫy quên đổi <code>${mSolvG} g</code> dung môi sang <code>${mSolvKg} kg</code> khiến kết quả sai lệch đúng <code>1000</code> lần!).</p>`
      };
    },

    // 308: Chu trình nhiệt động học Born-Haber tính năng lượng phân ly mạng lưới tinh thể ion UL
    308: function (rng) {
      rng = ensureRng(rng);
      const crystals = [
        { formula: 'NaCl', kind: 'MX', mSym: 'Na', xSym: 'Cl', sub: 108, ie1: 496, ie2: 0, eb: 242, eg1: -349, eg2: 0, dfH: -411 },
        { formula: 'LiF', kind: 'MX', mSym: 'Li', xSym: 'F', sub: 161, ie1: 520, ie2: 0, eb: 158, eg1: -328, eg2: 0, dfH: -617 },
        { formula: 'KBr', kind: 'MX', mSym: 'K', xSym: 'Br', sub: 89, ie1: 419, ie2: 0, eb: 193, eg1: -325, eg2: 0, dfH: -394 },
        { formula: 'MgCl₂', kind: 'MX2', mSym: 'Mg', xSym: 'Cl', sub: 148, ie1: 738, ie2: 1451, eb: 242, eg1: -349, eg2: 0, dfH: -642 },
        { formula: 'CaF₂', kind: 'MX2', mSym: 'Ca', xSym: 'F', sub: 178, ie1: 590, ie2: 1145, eb: 158, eg1: -328, eg2: 0, dfH: -1220 },
        { formula: 'MgO', kind: 'MO', mSym: 'Mg', xSym: 'O', sub: 148, ie1: 738, ie2: 1451, eb: 498, eg1: -141, eg2: 798, dfH: -602 }
      ];
      const cr = rng.pick(crystals);
      const shiftSub = rng.pick([-2, 0, 2, 4]);
      const shiftDf = rng.pick([-3, -1, 0, 2, 4]);
      const sub = cr.sub + shiftSub;
      const dfH = cr.dfH + shiftDf;
      let gasIonPeak = 0;
      let dataDesc = '';
      let cycleEq = '';
      let calcStep = '';
      if (cr.kind === 'MX') {
        gasIonPeak = sub + cr.ie1 + 0.5 * cr.eb + cr.eg1;
        dataDesc = `nhiệt thăng hoa <code>Δ<sub>sub</sub>H°(${cr.mSym}) = +${sub} kJ/mol</code>; năng lượng ion hóa thứ nhất <code>I₁(${cr.mSym}) = +${cr.ie1} kJ/mol</code>; năng lượng phân ly liên kết <code>E<sub>b</sub>(${cr.xSym}–${cr.xSym}, k) = +${cr.eb} kJ/mol</code>; enthalpy gắn electron <code>Δ<sub>eg</sub>H°(${cr.xSym}) = ${cr.eg1} kJ/mol</code>; và nhiệt tạo thành chuẩn <code>Δ<sub>f</sub>H°(${cr.formula}, r) = ${dfH} kJ/mol</code>`;
        cycleEq = `<code>U<sub>L</sub> = Δ<sub>sub</sub>H° + I₁ + ½E<sub>b</sub>(${cr.xSym}₂) + Δ<sub>eg</sub>H°(${cr.xSym}) − Δ<sub>f</sub>H°(${cr.formula})</code>`;
        calcStep = `<code>U<sub>L</sub> = ${sub} + ${cr.ie1} + ½(${cr.eb}) + (${cr.eg1}) − (${dfH}) = ${gasIonPeak} − (${dfH})</code>`;
      } else if (cr.kind === 'MX2') {
        gasIonPeak = sub + cr.ie1 + cr.ie2 + cr.eb + 2 * cr.eg1;
        dataDesc = `nhiệt thăng hoa <code>Δ<sub>sub</sub>H°(${cr.mSym}) = +${sub} kJ/mol</code>; năng lượng ion hóa <code>I₁(${cr.mSym}) = +${cr.ie1} kJ/mol</code>, <code>I₂(${cr.mSym}) = +${cr.ie2} kJ/mol</code>; năng lượng phân ly liên kết <code>E<sub>b</sub>(${cr.xSym}–${cr.xSym}, k) = +${cr.eb} kJ/mol</code>; enthalpy gắn electron <code>Δ<sub>eg</sub>H°(${cr.xSym}) = ${cr.eg1} kJ/mol</code>; và nhiệt tạo thành chuẩn <code>Δ<sub>f</sub>H°(${cr.formula}, r) = ${dfH} kJ/mol</code>`;
        cycleEq = `<code>U<sub>L</sub> = Δ<sub>sub</sub>H° + I₁ + I₂ + 1·E<sub>b</sub>(${cr.xSym}₂) + 2·Δ<sub>eg</sub>H°(${cr.xSym}) − Δ<sub>f</sub>H°(${cr.formula})</code>`;
        calcStep = `<code>U<sub>L</sub> = ${sub} + ${cr.ie1} + ${cr.ie2} + ${cr.eb} + 2×(${cr.eg1}) − (${dfH}) = ${gasIonPeak} − (${dfH})</code>`;
      } else {
        gasIonPeak = sub + cr.ie1 + cr.ie2 + 0.5 * cr.eb + cr.eg1 + cr.eg2;
        dataDesc = `nhiệt thăng hoa <code>Δ<sub>sub</sub>H°(Mg) = +${sub} kJ/mol</code>; năng lượng ion hóa <code>I₁(Mg) = +${cr.ie1} kJ/mol</code>, <code>I₂(Mg) = +${cr.ie2} kJ/mol</code>; năng lượng phân ly liên kết đôi <code>E<sub>b</sub>(O=O, k) = +${cr.eb} kJ/mol</code>; enthalpy gắn electron nấc 1 <code>Δ<sub>eg1</sub>H°(O) = ${cr.eg1} kJ/mol</code> và nấc 2 <code>Δ<sub>eg2</sub>H°(O⁻) = +${cr.eg2} kJ/mol</code>; nhiệt tạo thành chuẩn <code>Δ<sub>f</sub>H°(MgO, r) = ${dfH} kJ/mol</code>`;
        cycleEq = `<code>U<sub>L</sub> = Δ<sub>sub</sub>H° + I₁ + I₂ + ½E<sub>b</sub>(O₂) + Δ<sub>eg1</sub>H° + Δ<sub>eg2</sub>H° − Δ<sub>f</sub>H°(MgO)</code>`;
        calcStep = `<code>U<sub>L</sub> = ${sub} + ${cr.ie1} + ${cr.ie2} + ½(${cr.eb}) + (${cr.eg1}) + ${cr.eg2} − (${dfH}) = ${gasIonPeak} − (${dfH})</code>`;
      }
      const uL = gasIonPeak - dfH;
      const ansStr = String(uL);
      return {
        title: `Chu Trình Nhiệt Động Born–Haber Tính Năng Lượng Mạng Lưới ${cr.formula}(r)`,
        statementHtml: `Xét chu trình nhiệt động Born–Haber ở <code>298 K</code> cho tinh thể ion <code>${cr.formula}(r)</code> với các dữ kiện thực nghiệm sau: ${dataDesc}. Tính <b>năng lượng phân ly mạng lưới tinh thể</b> <code>U<sub>L</sub></code> (theo quy ước dấu dương cho quá trình tách hoàn toàn <code>1 mol</code> tinh thể rắn thành các ion tự do ở pha khí, đơn vị <code>kJ/mol</code>).`,
        unit: 'kJ/mol',
        acceptedAnswers: [ansStr, '+' + ansStr],
        tolerance: { value: uL, relTol: 0.002, absTol: 1.0 },
        answerDisplay: ansStr,
        hintHtml: `Áp dụng Định luật Hess khép kín vòng từ trạng thái chuẩn đơn chất lên đỉnh các ion khí tự do (<code>+${gasIonPeak} kJ/mol</code>) rồi trừ đi mức năng lượng tinh thể <code>Δ<sub>f</sub>H° = ${dfH} kJ/mol</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Xác định hợp thức chu trình Born–Haber từ đơn chất chuẩn):</b> Phản ứng tạo thành <code>1 mol ${cr.formula}(r)</code> từ các đơn chất bền ở <code>298 K</code> có enthalpy <code>Δ<sub>f</sub>H° = ${dfH} kJ/mol &lt; 0</code>; quá trình ngược tách mạng lưới <code>${cr.formula}(r) ⟶ ion(k)</code> thu năng lượng <code>U<sub>L</sub> &gt; 0</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập phương trình Định luật Hess khép kín chu trình):</b> Tổng enthalpy đi từ đơn chất qua các bước nguyên tử hóa + ion hóa để tạo các ion tự do ở pha khí rồi ngưng tụ xuống tinh thể (<code>−U<sub>L</sub></code>) bằng đúng <code>Δ<sub>f</sub>H°</code>:</p>` +
          `<div class="math-block">${cycleEq}</div>` +
          `<p><b>Bước 3 (Thay số chi tiết kèm dấu từng nấc năng lượng):</b> Tính tổng năng lượng đỉnh trạng thái ion khí (<code>+${gasIonPeak} kJ/mol</code>) rồi trừ đi <code>Δ<sub>f</sub>H°</code>:</p>` +
          `<div class="math-block">${calcStep} = <b>${ansStr} kJ/mol</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng khép kín vòng Hess &amp; Cảnh báo bẫy):</b> Thử lại <code>Δ<sub>f</sub>H° = +${gasIonPeak} − ${ansStr} = ${dfH} kJ/mol</code> (khớp 100%; tránh bẫy hệ số <code>½</code> hay <code>1</code> trước <code>E<sub>b</sub></code>, hệ số <code>2</code> trước <code>Δ<sub>eg</sub>H°</code> ở muối <code>MX₂</code>, hoặc nhầm dấu của <code>Δ<sub>f</sub>H°</code> âm!).</p>`
      };
    },

    // 401: Năng lượng tách trường tinh thể bát diện Δo và |CFSE| từ phổ hấp thụ UV-Vis
    401: function (rng) {
      rng = ensureRng(rng);
      const complexes = [
        { formula: '[Ti(H₂O)₆]³⁺', ion: 'Ti³⁺ (3d¹)', spin: '1 electron d duy nhất', nt2g: 1, neg: 0, cfseFactor: 0.4, lamList: [490, 495, 500, 505, 510] },
        { formula: '[Cr(H₂O)₆]³⁺', ion: 'Cr³⁺ (3d³)', spin: 'bán bão hòa mức t₂g', nt2g: 3, neg: 0, cfseFactor: 1.2, lamList: [570, 575, 580, 585] },
        { formula: '[Fe(H₂O)₆]²⁺', ion: 'Fe²⁺ (3d⁶)', spin: 'spin cao (trường yếu H₂O)', nt2g: 4, neg: 2, cfseFactor: 0.4, lamList: [960, 975, 990, 1000] },
        { formula: '[Cu(H₂O)₆]²⁺', ion: 'Cu²⁺ (3d⁹)', spin: 'lỗ trống mức e_g', nt2g: 6, neg: 3, cfseFactor: 0.6, lamList: [780, 790, 800, 810] },
        { formula: '[Co(CN)₆]³⁻', ion: 'Co³⁺ (3d⁶)', spin: 'spin thấp (trường mạnh CN⁻)', nt2g: 6, neg: 0, cfseFactor: 2.4, lamList: [305, 310, 315, 320] }
      ];
      const cx = rng.pick(complexes);
      const lamNm = rng.pick(cx.lamList);
      const h = 6.626e-34;
      const c = 3.00e8;
      const NA = 6.022e23;
      const deltaOkJ = (NA * h * c) / (lamNm * 1e-9) / 1000;
      const cfseKj = cx.cfseFactor * deltaOkJ;
      const ansStr = cfseKj.toFixed(1);
      return {
        title: `Năng Lượng Bền Hóa Trường Tinh Thể |CFSE| Của Phức Bát Diện ${cx.formula}`,
        statementHtml: `Phức chất bát diện <code>${cx.formula}</code> chứa ion trung tâm <code>${cx.ion}</code> ở trạng thái <b>${cx.spin}</b> cho dải hấp thụ chuyển mức <code>d–d</code> ứng trực tiếp với năng lượng tách trường tinh thể <code>Δ<sub>o</sub></code> tại bước sóng cực đại <code>λ<sub>max</sub> = ${lamNm} nm</code>. Cho <code>h = 6.626 × 10⁻³⁴ J·s</code>, <code>c = 3.00 × 10⁸ m/s</code> và <code>N<sub>A</sub> = 6.022 × 10²³ mol⁻¹</code>. Tính độ lớn năng lượng bền hóa trường tinh thể <code>|CFSE|</code> (chưa trừ năng lượng ghép đôi <code>P</code>) của phức <code>${cx.formula}</code> (theo đơn vị <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân).`,
        unit: 'kJ/mol',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: cfseKj, relTol: 0.006, absTol: 0.3 },
        answerDisplay: ansStr,
        hintHtml: `Đổi <code>λ = ${lamNm} × 10⁻⁹ m</code> để tính <code>Δ<sub>o</sub> = (N<sub>A</sub> · h · c) ÷ λ = ${deltaOkJ.toFixed(2)} kJ/mol</code>. Điền cấu hình <code>t₂g<sup>${cx.nt2g}</sup> e<sub>g</sub><sup>${cx.neg}</sup></code> vào <code>|CFSE| = |−0.4·${cx.nt2g} + 0.6·${cx.neg}| · Δ<sub>o</sub> = ${cx.cfseFactor} · Δ<sub>o</sub></code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Quy đổi bước sóng sang đơn vị SI &amp; Tính năng lượng tách <code>Δ<sub>o</sub></code> theo mol):</b> Đổi <code>λ<sub>max</sub> = ${lamNm} nm = ${lamNm} × 10<sup>−9</sup> m</code>. Năng lượng của <code>1 mol</code> photon hấp thụ kích thích electron từ <code>t₂g</code> lên <code>e<sub>g</sub></code> là:</p>` +
          `<div class="math-block"><code>Δ<sub>o</sub></code> = ${frac('N<sub>A</sub> · h · c', 'λ<sub>max</sub>')} = ${frac('(6.022 × 10²³) × (6.626 × 10⁻³⁴) × (3.00 × 10⁸)', `${lamNm} × 10⁻⁹`)} = <code>${(deltaOkJ * 1000).toFixed(0)} J/mol = ${deltaOkJ.toFixed(2)} kJ/mol</code></div>` +
          `<p><b>Bước 2 (Xác lập cấu hình phân tách bát diện <code>t₂g / e<sub>g</sub></code> &amp; Hệ số <code>|CFSE|</code>):</b> Với <code>${cx.ion}</code> (${cx.spin}), các electron phân bố thành <code>t₂g<sup>${cx.nt2g}</sup> e<sub>g</sub><sup>${cx.neg}</sup></code>:</p>` +
          `<div class="math-block"><code>|CFSE| = |−0.4 · n(t₂g) + 0.6 · n(e<sub>g</sub>)| · Δ<sub>o</sub> = |−0.4 × ${cx.nt2g} + 0.6 × ${cx.neg}| · Δ<sub>o</sub> = ${cx.cfseFactor.toFixed(1)} · Δ<sub>o</sub></code></div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Nhân hệ số <code>${cx.cfseFactor.toFixed(1)}</code> với giá trị <code>Δ<sub>o</sub> = ${deltaOkJ.toFixed(2)} kJ/mol</code>:</p>` +
          `<div class="math-block"><code>|CFSE| = ${cx.cfseFactor.toFixed(1)} × ${deltaOkJ.toFixed(2)} kJ/mol</code> ≈ <b>${ansStr} kJ/mol</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Cảnh báo bẫy):</b> Tích hằng số <code>N<sub>A</sub> · h · c ≈ 1.1963 × 10⁵ kJ·nm/mol</code>, chia cho <code>${lamNm} nm</code> cho ngay <code>Δ<sub>o</sub> ≈ ${deltaOkJ.toFixed(2)} kJ/mol</code> (tránh bẫy dừng lại ở <code>Δ<sub>o</sub></code> mà quên nhân hệ số <code>${cx.cfseFactor.toFixed(1)}</code> hoặc quên nhân hằng số Avogadro <code>N<sub>A</sub></code>!).</p>`
      };
    },

    // 402: Điện phân hỗn hợp CuSO4 + NaCl theo thời gian t
    402: function (rng) {
      rng = ensureRng(rng);
      const nCu = +(rng.int(2, 4) * 0.05).toFixed(2);
      const nNaCl = +(rng.int(2, 5) * 0.06).toFixed(2);
      const ne = +(rng.int(5, 8) * 0.10).toFixed(2);
      const I = 5.0;
      const tSec = Math.round((ne * 96500) / I);
      const nH2 = (ne - 2 * nCu) / 2;
      const nCl2 = nNaCl / 2;
      const nO2 = (ne - nNaCl) / 4;
      const mCu = nCu * 64;
      const mH2 = nH2 * 2;
      const mCl2 = nCl2 * 71;
      const mO2 = nO2 * 32;
      const dm = +(mCu + mH2 + mCl2 + mO2).toFixed(2);
      const ansStr = dm.toFixed(2).replace(/\.00$/, '');
      return {
        title: 'Độ Giảm Khối Lượng Dung Dịch Điện Phân Hỗn Hợp CuSO₄ + NaCl',
        statementHtml: `Điện phân (điện cực trơ, màng ngăn xốp, hiệu suất <code>100%</code>) dung dịch chứa <code>${nCu.toFixed(2)} mol CuSO₄</code> và <code>${nNaCl.toFixed(2)} mol NaCl</code> bằng dòng điện <code>I = 5.00 A</code> trong thời gian <code>t = ${tSec} giây</code> (<code>F = 96500 C/mol</code>; <code>Cu = 64, Cl = 35.5, O = 16, H = 1</code>). Tính độ giảm khối lượng <code>Δm</code> của dung dịch.`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set([String(dm), ansStr, dm.toFixed(2), ansStr.replace('.', ','), dm.toFixed(2).replace('.', ',')])),
        tolerance: { value: dm, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Tính tổng số mol electron <code>n<sub>e</sub> = (5.00 × ${tSec}) ÷ 96500 = ${ne.toFixed(2)} mol</code>. Phân bổ riêng tại Catot (ra <code>Cu</code> + <code>H₂</code>) và Anot (ra <code>Cl₂</code> + <code>O₂</code> với <code>4e / 1 O₂</code>).`,
        solutionHtml:
          `<p><b>Bước 1 (Tính tổng mol electron Faraday &amp; Khối lượng mol các chất tách pha):</b> Với <code>I = 5.00 A</code> và <code>t = ${tSec} s</code>, tổng số mol electron trao đổi ở mỗi cực là <code>n<sub>e</sub> = (5.00 × ${tSec}) ÷ 96500 = ${ne.toFixed(2)} mol</code>. Khối lượng mol các đơn chất thoát khỏi dung dịch: <code>M(Cu) = 64 g/mol</code>, <code>M(H₂) = 2 × 1 = 2 g/mol</code>, <code>M(Cl₂) = 2 × 35.5 = 71 g/mol</code> và <code>M(O₂) = 2 × 16 = 32 g/mol</code>.</p>` +
          `<p><b>Bước 2 (Phân tích thứ tự phóng điện độc lập tại hai điện cực):</b> Vì <code>n<sub>e</sub> = ${ne.toFixed(2)} mol &gt; 2·n(Cu²⁺) = ${(2 * nCu).toFixed(2)} mol</code> và <code>n<sub>e</sub> &gt; n(Cl⁻) = ${nNaCl.toFixed(2)} mol</code>, cả hai điện cực đều đã chuyển sang giai đoạn điện phân nước:</p>` +
          `<div class="math-block">Catot (−): <code>Cu²⁺ + 2e ⟶ Cu↓</code> rồi <code>2H₂O + 2e ⟶ H₂↑ + 2OH⁻</code><br/>Anot (+): <code>2Cl⁻ ⟶ Cl₂↑ + 2e</code> rồi <code>2H₂O ⟶ O₂↑ + 4H⁺ + 4e</code></div>` +
          `<p><b>Bước 3 (Tính lượng từng chất tách khỏi dung dịch &amp; Cộng <code>Δm</code>):</b> Tại Catot tách <code>${nCu.toFixed(2)} mol Cu</code> và <code>n(H₂) = (${ne.toFixed(2)} − ${(2 * nCu).toFixed(2)}) ÷ 2 = ${nH2.toFixed(3)} mol</code>; tại Anot thoát <code>${nCl2.toFixed(2)} mol Cl₂</code> và <code>n(O₂) = (${ne.toFixed(2)} − ${nNaCl.toFixed(2)}) ÷ 4 = ${nO2.toFixed(3)} mol</code>:</p>` +
          `<div class="math-block"><code>Δm = ${nCu.toFixed(2)}×64 + ${nH2.toFixed(3)}×2 + ${nCl2.toFixed(2)}×71 + ${nO2.toFixed(3)}×32 = ${mCu.toFixed(2)} + ${mH2.toFixed(2)} + ${mCl2.toFixed(2)} + ${mO2.toFixed(2)}</code> = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng bảo toàn electron hai cực):</b> Tổng e nhận ở Catot <code>2(${nCu.toFixed(2)}) + 2(${nH2.toFixed(3)}) = ${ne.toFixed(2)} mol</code> bằng khít tổng e nhường ở Anot <code>2(${nCl2.toFixed(2)}) + 4(${nO2.toFixed(3)}) = ${ne.toFixed(2)} mol</code> (tránh bẫy quên chia <code>4</code> khi tính số mol <code>O₂</code> ở Anot!).</p>`
      };
    },

    // 403: Động học Arrhenius xác định Ea
    403: function (rng) {
      rng = ensureRng(rng);
      const T1 = rng.pick([290, 300, 310]);
      const dT = rng.pick([15, 20, 25]);
      const T2 = T1 + dT;
      const ratio = rng.pick([2.5, 3.0, 3.5, 4.0, 4.5]);
      const k1 = rng.pick([0.080, 0.100, 0.120, 0.150]);
      const k2 = +(k1 * ratio).toFixed(4);
      const lnRatio = Math.log(k2 / k1);
      const eaJ = (8.314 * lnRatio * T1 * T2) / (T2 - T1);
      const ea = eaJ / 1000;
      const ansStr = ea.toFixed(1);
      return {
        title: 'Xác Định Năng Lượng Hoạt Hóa Theo Phương Trình Arrhenius',
        statementHtml: `Một phản ứng hóa học bậc nhất có hằng số tốc độ ở <code>T₁ = ${T1} K</code> là <code>k₁ = ${k1.toFixed(3)} s⁻¹</code> và khi tăng nhiệt độ lên <code>T₂ = ${T2} K</code> thì hằng số tốc độ đạt <code>k₂ = ${k2} s⁻¹</code>. Cho <code>R = 8.314 J/(mol·K)</code>. Tính năng lượng hoạt hóa <code>E<sub>a</sub></code> của phản ứng (theo <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân).`,
        unit: 'kJ/mol',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: ea, relTol: 0.006, absTol: 0.25 },
        answerDisplay: ansStr,
        hintHtml: `Áp dụng công thức <code>E<sub>a</sub> = [R · T₁ · T₂ ÷ (T₂ − T₁)] · ln(k₂ ÷ k₁)</code> rồi chia cho <code>1000</code> để đổi từ <code>J/mol</code> sang <code>kJ/mol</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Kiểm tra đơn vị SI chuẩn):</b> Hai mốc nhiệt độ tuyệt đối đã ở thang Kelvin: <code>T₁ = ${T1} K</code>, <code>T₂ = ${T2} K</code> (độ tăng nhiệt độ <code>ΔT = T₂ − T₁ = ${dT} K</code>); tỉ số hằng số tốc độ không thứ nguyên <code>k₂ ÷ k₁ = ${k2} ÷ ${k1.toFixed(3)} = ${(k2 / k1).toFixed(2)}</code>; hằng số khí lí tưởng <code>R = 8.314 J/(mol·K) = 8.314 × 10<sup>−3</sup> kJ/(mol·K)</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập phương trình Arrhenius hai nhiệt độ):</b> Lấy logarit tự nhiên hai vế của phương trình động học <code>k = A · e<sup>−Eₐ/(RT)</sup></code> tại <code>T₁</code> và <code>T₂</code> rồi trừ vế theo vế để khử thừa số trước hàm mũ <code>A</code>:</p>` +
          `<div class="math-block"><code>ln</code>${frac('k₂', 'k₁')} = ${frac('E<sub>a</sub>', 'R')} · ${frac('T₂ − T₁', 'T₁ · T₂')} &nbsp;⇒&nbsp; <code>E<sub>a</sub></code> = ${frac('R · T₁ · T₂', 'T₂ − T₁')} · <code>ln</code>${frac('k₂', 'k₁')}</div>` +
          `<p><b>Bước 3 (Thay số chi tiết &amp; Đổi đơn vị từ <code>J/mol</code> sang <code>kJ/mol</code>):</b> Với <code>ln(${(k2 / k1).toFixed(2)}) = ${lnRatio.toFixed(4)}</code> và tích nhiệt độ <code>T₁ · T₂ = ${T1 * T2} K²</code>:</p>` +
          `<div class="math-block"><code>E<sub>a</sub></code> = ${frac(`8.314 × ${T1} × ${T2}`, `${T2} − ${T1}`)} × ${lnRatio.toFixed(4)} = <code>${eaJ.toFixed(0)} J/mol</code> ≈ <b>${ansStr} kJ/mol</b></div>` +
          `<p><b>Bước 4 (Thử lại vào hàm mũ &amp; Cảnh báo bẫy):</b> Kiểm tra ngược <code>e<sup>(${eaJ.toFixed(0)} × ${dT}) ÷ (8.314 × ${T1 * T2})</sup> = e<sup>${lnRatio.toFixed(4)}</sup> = ${(k2 / k1).toFixed(2)} = k₂ ÷ k₁</code> (khớp 100%; tránh bẫy quên chia <code>1000</code> đổi <code>J/mol</code> sang <code>kJ/mol</code> hoặc bấm nhầm <code>log₁₀</code> thập phân thay vì <code>ln</code> tự nhiên).</p>`
      };
    },

    // 404: Độ rộng cửa sổ pH tách chọn lọc hoàn toàn hiđroxit M(OH)3 ra khỏi dung dịch M'2+
    404: function (rng) {
      rng = ensureRng(rng);
      const pairs = [
        { m3: 'Fe³⁺', h3: 'Fe(OH)₃', ksp3Str: '4.0 × 10⁻³⁸', ksp3: 4.0e-38, m2: 'Mg²⁺', h2: 'Mg(OH)₂', ksp2Str: '1.8 × 10⁻¹¹', ksp2: 1.8e-11 },
        { m3: 'Al³⁺', h3: 'Al(OH)₃', ksp3Str: '1.3 × 10⁻³³', ksp3: 1.3e-33, m2: 'Mg²⁺', h2: 'Mg(OH)₂', ksp2Str: '1.8 × 10⁻¹¹', ksp2: 1.8e-11 },
        { m3: 'Fe³⁺', h3: 'Fe(OH)₃', ksp3Str: '4.0 × 10⁻³⁸', ksp3: 4.0e-38, m2: 'Mn²⁺', h2: 'Mn(OH)₂', ksp2Str: '1.9 × 10⁻¹³', ksp2: 1.9e-13 },
        { m3: 'Cr³⁺', h3: 'Cr(OH)₃', ksp3Str: '6.3 × 10⁻³¹', ksp3: 6.3e-31, m2: 'Ca²⁺', h2: 'Ca(OH)₂', ksp2Str: '5.5 × 10⁻⁶', ksp2: 5.5e-6 }
      ];
      const pr = rng.pick(pairs);
      const c2 = rng.pick([0.020, 0.050, 0.100, 0.200]);
      const remExp = rng.pick([5, 6]);
      const c3Rem = Math.pow(10, -remExp);
      const ohMin = Math.cbrt(pr.ksp3 / c3Rem);
      const phMin = 14.0 + Math.log10(ohMin);
      const ohMax = Math.sqrt(pr.ksp2 / c2);
      const phMax = 14.0 + Math.log10(ohMax);
      const dPh = phMax - phMin;
      const ansStr = dPh.toFixed(2);
      return {
        title: `Cửa Sổ pH Kết Tủa Phân Đoạn Tách Chọn Lọc ${pr.m3} Khỏi ${pr.m2}`,
        statementHtml: `Một dung dịch thủy luyện quặng ở <code>25 °C</code> (<code>K<sub>w</sub> = 1.00 × 10⁻¹⁴</code>) chứa đồng thời cation <code>${pr.m3}</code> và cation <code>${pr.m2} ${c2.toFixed(3)} M</code>. Biết tích số tan <code>K<sub>sp</sub>(${pr.h3}) = ${pr.ksp3Str}</code> và <code>K<sub>sp</sub>(${pr.h2}) = ${pr.ksp2Str}</code> (bỏ qua sự tạo phức hiđroxo tan). Khi điều chỉnh pH để tách chọn lọc: <code>${pr.m3}</code> được coi là kết tủa định lượng hoàn toàn tại <code>pH<sub>min</sub></code> khi nồng độ còn lại <code>[${pr.m3}] ≤ 1.0 × 10<sup>−${remExp}</sup> M</code>, trong khi <code>${pr.m2}</code> chưa bị kết tủa chừng nào <code>pH &lt; pH<sub>max</sub></code> (ngưỡng bắt đầu xuất hiện <code>${pr.h2}↓</code>). Tính độ rộng cửa sổ pH tách chọn lọc <code>ΔpH = pH<sub>max</sub> − pH<sub>min</sub></code> (làm tròn đến 2 chữ số thập phân).`,
        unit: '',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: dPh, relTol: 0.006, absTol: 0.03 },
        answerDisplay: ansStr,
        hintHtml: `Tính <code>[OH⁻]<sub>min</sub> = ∛(K<sub>sp</sub>(${pr.h3}) ÷ 10<sup>−${remExp}</sup>) ⇒ pH<sub>min</sub> = 14 + log₁₀[OH⁻]<sub>min</sub></code>; và <code>[OH⁻]<sub>max</sub> = √(K<sub>sp</sub>(${pr.h2}) ÷ ${c2.toFixed(3)}) ⇒ pH<sub>max</sub> = 14 + log₁₀[OH⁻]<sub>max</sub></code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Thiết lập ngưỡng <code>pH<sub>min</sub></code> kết tủa hoàn toàn <code>${pr.m3}</code>):</b> Tại ngưỡng kết tủa hoàn toàn <code>[${pr.m3}] = 1.0 × 10<sup>−${remExp}</sup> M</code>, điều kiện tích số tan <code>[${pr.m3}][OH⁻]³ = K<sub>sp</sub>(${pr.h3})</code> cho:</p>` +
          `<div class="math-block"><code>[OH⁻]<sub>min</sub></code> = ³√${frac(pr.ksp3Str, `1.0 × 10<sup>−${remExp}</sup>`)} = <code>${ohMin.toExponential(3)} M</code> &nbsp;⇒&nbsp; <code>pH<sub>min</sub> = 14.00 + log₁₀[OH⁻]<sub>min</sub> = ${phMin.toFixed(3)}</code></div>` +
          `<p><b>Bước 2 (Thiết lập ngưỡng trần <code>pH<sub>max</sub></code> trước khi <code>${pr.m2}</code> bắt đầu kết tủa):</b> Với <code>[${pr.m2}] = ${c2.toFixed(3)} M</code> và <code>[${pr.m2}][OH⁻]² = K<sub>sp</sub>(${pr.h2})</code>:</p>` +
          `<div class="math-block"><code>[OH⁻]<sub>max</sub></code> = √${frac(pr.ksp2Str, `${c2.toFixed(3)}`)} = <code>${ohMax.toExponential(3)} M</code> &nbsp;⇒&nbsp; <code>pH<sub>max</sub> = 14.00 + log₁₀[OH⁻]<sub>max</sub> = ${phMax.toFixed(3)}</code></div>` +
          `<p><b>Bước 3 (Tính độ rộng vùng đệm pH tách chọn lọc <code>ΔpH</code>):</b> Lấy hiệu số giữa ngưỡng trần và ngưỡng sàn:</p>` +
          `<div class="math-block"><code>ΔpH = pH<sub>max</sub> − pH<sub>min</sub> = ${phMax.toFixed(3)} − ${phMin.toFixed(3)}</code> ≈ <b>${ansStr}</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng tỉ số <code>[OH⁻]</code> &amp; Cảnh báo bẫy):</b> Kiểm tra trực tiếp <code>ΔpH = log₁₀([OH⁻]<sub>max</sub> ÷ [OH⁻]<sub>min</sub>) = ${ansStr} &gt; 0</code> chứng tỏ tách chọn lọc hoàn toàn khả thi! <i>Bẫy cần tránh:</i> Khai căn bậc hai thay vì <b>căn bậc ba</b> cho hiđroxit hóa trị III <code>${pr.h3}</code>, hoặc dùng nồng độ đầu của <code>${pr.m3}</code> thay vì ngưỡng hoàn toàn <code>10<sup>−${remExp}</sup> M</code>.</p>`
      };
    },

    // 405: Bảo toàn khối lượng thủy phân hoàn toàn peptit chứa gốc Glu trong dung dịch NaOH dư
    405: function (rng) {
      rng = ensureRng(rng);
      const aGly = rng.pick([1, 2, 3]);
      const bAla = rng.pick([1, 2]);
      const dGlu = rng.pick([1, 2]);
      const kTot = aGly + bAla + dGlu;
      const nPep = rng.pick([0.05, 0.08, 0.10, 0.12, 0.15]);
      const nEx = rng.pick([0.00, 0.05, 0.10]);
      const nNaOHNeed = +(nPep * (kTot + dGlu)).toFixed(3);
      const nNaOH = +(nNaOHNeed + nEx).toFixed(3);
      const mwPep = aGly * 75.0 + bAla * 89.0 + dGlu * 147.0 - (kTot - 1) * 18.0;
      const mPep = +(nPep * mwPep).toFixed(2);
      const nH2OOut = +(nPep * (1 + dGlu)).toFixed(3);
      const mSolid = +(mPep + nNaOH * 40.0 - nH2OOut * 18.0).toFixed(2);
      const ansStr = Number.isInteger(mSolid) ? mSolid.toFixed(1) : mSolid.toFixed(2).replace(/0$/, '');
      const acc = [String(mSolid), ansStr, mSolid.toFixed(2), ansStr.replace('.', ','), mSolid.toFixed(2).replace('.', ',')];
      const pepName = kTot === 3 ? 'tripeptit' : kTot === 4 ? 'tetrapeptit' : kTot === 5 ? 'pentapeptit' : kTot === 6 ? 'hexapeptit' : 'heptapeptit';
      return {
        title: `Bảo Toàn Khối Lượng Thủy Phân Kiềm ${pepName.toUpperCase()} Chứa Gốc Axit Glutamic`,
        statementHtml: `Đun nóng hoàn toàn <code>${nPep.toFixed(2)} mol</code> một <b>${pepName} mạch hở <code>P</code></b> được cấu tạo từ <code>${aGly}</code> gốc glyxin (<code>Gly, M = 75.0</code>), <code>${bAla}</code> gốc alanin (<code>Ala, M = 89.0</code>) và <code>${dGlu}</code> gốc axit glutamic (<code>Glu, M = 147.0</code> — chứa <code>2</code> nhóm <code>–COOH</code>) với dung dịch chứa đúng <code>${nNaOH} mol NaOH</code>. Sau khi phản ứng thủy phân kết thúc hoàn toàn, cô cạn dung dịch đến khô kiệt (chỉ có hơi nước bay hơi). Cho <code>H = 1, O = 16, Na = 23</code>. Tính khối lượng chất rắn khan thu được (theo đơn vị <code>g</code>).`,
        unit: 'g',
        acceptedAnswers: Array.from(new Set(acc)),
        tolerance: { value: mSolid, relTol: 0.004, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Mỗi phân tử <code>P</code> có <code>${kTot}</code> gốc (chứa <code>${dGlu}</code> gốc <code>Glu</code> hai chức axit) nên phản ứng với <code>${kTot} + ${dGlu} = ${kTot + dGlu}</code> phân tử <code>NaOH</code> và giải phóng ròng <code>1 + ${dGlu} = ${1 + dGlu}</code> phân tử <code>H₂O</code>! Hoặc cộng trực tiếp khối lượng muối <code>GlyNa (97), AlaNa (111), GluNa₂ (191)</code> và <code>NaOH</code> dư.`,
        solutionHtml:
          `<p><b>Bước 1 (Tính phân tử khối peptit mạch hở <code>P</code> &amp; Kiểm tra lượng <code>NaOH</code>):</b> Peptit <code>P</code> gồm <code>k = ${aGly} + ${bAla} + ${dGlu} = ${kTot}</code> mắt xích (có <code>${kTot - 1}</code> liên kết peptit), nên <code>M(P) = ${aGly}×75.0 + ${bAla}×89.0 + ${dGlu}×147.0 − ${kTot - 1}×18.0 = ${mwPep.toFixed(1)} g/mol ⇒ m(P) = ${nPep.toFixed(2)} × ${mwPep.toFixed(1)} = ${mPep.toFixed(2)} g</code>. Lượng kiềm cần vừa đủ là <code>(${kTot} + ${dGlu}) × ${nPep.toFixed(2)} = ${nNaOHNeed} mol ≤ ${nNaOH} mol</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập phương trình thủy phân kiềm tổng quát &amp; Cân bằng <code>H₂O</code> ròng):</b> Thủy phân cần <code>(k − 1) H₂O</code> nhưng trung hòa <code>(k + d)</code> nhóm <code>–COOH</code> lại sinh ra <code>(k + d) H₂O</code>, nên số phân tử nước ròng thoát ra khi cô cạn là <code>(k + d) − (k − 1) = 1 + d = ${1 + dGlu}</code>:</p>` +
          `<div class="math-block"><code>P + ${kTot + dGlu} NaOH</code> ${rxn('t°')} <code>${aGly} GlyNa + ${bAla} AlaNa + ${dGlu} GluNa₂ + ${1 + dGlu} H₂O</code> &nbsp; (+ <code>NaOH</code> dư)<br/><code>m<sub>rắn khan</sub> = m(P) + m(NaOH ban đầu) − (1 + ${dGlu}) · n(P) · 18.0</code></div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Với <code>n(H₂O bay hơi) = ${1 + dGlu} × ${nPep.toFixed(2)} = ${nH2OOut} mol</code>:</p>` +
          `<div class="math-block"><code>m<sub>rắn khan</sub> = ${mPep.toFixed(2)} + (${nNaOH} × 40.0) − (${nH2OOut} × 18.0) = ${mPep.toFixed(2)} + ${(nNaOH * 40).toFixed(2)} − ${(nH2OOut * 18).toFixed(2)}</code> = <b>${ansStr} g</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng độc lập bằng tổng khối lượng muối natri &amp; Cảnh báo bẫy):</b> Cộng trực tiếp các chất rắn sau cô cạn: <code>${nPep.toFixed(2)} × (${aGly}×97.0 + ${bAla}×111.0 + ${dGlu}×191.0) + ${nEx.toFixed(2)} × 40.0 = ${ansStr} g</code> (khớp tuyệt đối 100%!). <i>Bẫy kinh điển:</i> Tưởng chỉ sinh <code>1 H₂O</code> như amino axit đơn chức mà quên mỗi gốc <code>Glu</code> có thêm <code>1</code> nhóm <code>–COOH</code> tự do tạo thêm <code>1 H₂O</code> nữa!</p>`
      };
    },

    // 406: Định luật Hooke trong phổ hồng ngoại IR và hiệu ứng dịch chuyển đồng vị Deuteri (X-H -> X-D)
    406: function (rng) {
      rng = ensureRng(rng);
      const bonds = [
        { label: 'C(sp³)–H trong CHCl₃ → CDCl₃', xSym: 'C', mX: 12.0, nuList: [3010, 3020, 3030] },
        { label: 'C(sp²)–H thơm trong C₆H₆ → C₆D₆', xSym: 'C', mX: 12.0, nuList: [3050, 3060, 3070] },
        { label: 'C(sp)–H ankin đầu mạch RC≡CH → RC≡CD', xSym: 'C', mX: 12.0, nuList: [3300, 3310, 3320] },
        { label: 'O–H tự do của phenol ArOH → ArOD', xSym: 'O', mX: 16.0, nuList: [3610, 3620, 3630, 3640] },
        { label: 'N–H amit thứ cấp RCONHR′ → RCONDR′', xSym: 'N', mX: 14.0, nuList: [3340, 3360, 3380, 3400] },
        { label: 'S–H đặc trưng của thiol RSH → RSD', xSym: 'S', mX: 32.0, nuList: [2560, 2570, 2580] },
        { label: 'phân tử khí H³⁵Cl → D³⁵Cl', xSym: '³⁵Cl', mX: 35.0, nuList: [2886, 2890] }
      ];
      const bd = rng.pick(bonds);
      const nuH = rng.pick(bd.nuList);
      const muH = (bd.mX * 1.0) / (bd.mX + 1.0);
      const muD = (bd.mX * 2.0) / (bd.mX + 2.0);
      const ratio = Math.sqrt(muH / muD);
      const nuD = Math.round(nuH * ratio);
      const ansStr = String(nuD);
      return {
        title: `Định Luật Hooke Phổ IR & Độ Dịch Chuyển Đồng Vị Deuteri (${bd.xSym}–H → ${bd.xSym}–D)`,
        statementHtml: `Trên phổ hồng ngoại (<code>IR</code>), dao động hóa trị kéo – nén dọc trục liên kết <b>${bd.label}</b> cho đỉnh hấp thụ mạnh tại số sóng <code>ν̃(${bd.xSym}–H) = ${nuH} cm⁻¹</code>. Khi thay thế đồng vị hiđro thường <code>¹H</code> (<code>m<sub>H</sub> = 1.00 u</code>) bằng đồng vị nặng đơteri <code>²D</code> (<code>m<sub>D</sub> = 2.00 u</code>; biết <code>m(${bd.xSym}) = ${bd.mX.toFixed(1)} u</code>) mà hằng số lực liên kết <code>k</code> giữ nguyên không đổi theo xấp xỉ Born–Oppenheimer, hãy tính số sóng hấp thụ <code>ν̃(${bd.xSym}–D)</code> theo mô hình dao động tử điều hòa Hooke (đơn vị <code>cm⁻¹</code>, làm tròn đến hàng đơn vị).`,
        unit: 'cm⁻¹',
        acceptedAnswers: [ansStr],
        tolerance: { value: nuD, relTol: 0.002, absTol: 2.0 },
        answerDisplay: ansStr,
        hintHtml: `Tính khối lượng rút gọn <code>μ<sub>H</sub> = (${bd.mX.toFixed(1)} × 1.00) ÷ (${bd.mX.toFixed(1)} + 1.00) = ${muH.toFixed(4)} u</code> và <code>μ<sub>D</sub> = (${bd.mX.toFixed(1)} × 2.00) ÷ (${bd.mX.toFixed(1)} + 2.00) = ${muD.toFixed(4)} u</code>, rồi nhân <code>ν̃(${bd.xSym}–D) = ${nuH} · √(μ<sub>H</sub> ÷ μ<sub>D</sub>)</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Thiết lập khối lượng rút gọn <code>μ</code> của hai dao động tử đồng vị):</b> Trong dao động hai vật gắn lò xo liên kết cộng hóa trị <code>${bd.xSym}–H</code> và <code>${bd.xSym}–D</code>, khối lượng rút gọn tính theo đơn vị khối lượng nguyên tử <code>u</code> là:</p>` +
          `<div class="math-block"><code>μ(${bd.xSym}–H)</code> = ${frac(`${bd.mX.toFixed(1)} × 1.00`, `${bd.mX.toFixed(1)} + 1.00`)} = <code>${muH.toFixed(4)} u</code> &nbsp;;&nbsp; <code>μ(${bd.xSym}–D)</code> = ${frac(`${bd.mX.toFixed(1)} × 2.00`, `${bd.mX.toFixed(1)} + 2.00`)} = <code>${muD.toFixed(4)} u</code></div>` +
          `<p><b>Bước 2 (Áp dụng Định luật Hooke khử hằng số lực điện tử <code>k</code>):</b> Vì <code>ν̃ = [1 ÷ (2πc)] · √(k ÷ μ)</code> và mặt thế năng điện tử không đổi giữa hai đồng vị (<code>k<sub>H</sub> = k<sub>D</sub></code>), lập tỉ số hai số sóng triệt tiêu toàn bộ hằng số vật lí:</p>` +
          `<div class="math-block">${frac(`ν̃(${bd.xSym}–D)`, `ν̃(${bd.xSym}–H)`)} = √${frac(`μ(${bd.xSym}–H)`, `μ(${bd.xSym}–D)`)} &nbsp;⇒&nbsp; <code>ν̃(${bd.xSym}–D) = ν̃(${bd.xSym}–H) ·</code> √${frac(`${bd.mX.toFixed(1)} + 2.00`, `2.00 × (${bd.mX.toFixed(1)} + 1.00)`)}</div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính hệ số tỉ lệ căn bậc hai và nhân với <code>${nuH} cm⁻¹</code>:</p>` +
          `<div class="math-block"><code>ν̃(${bd.xSym}–D) = ${nuH} cm⁻¹ ×</code> √${frac(muH.toFixed(4), muD.toFixed(4))} = <code>${nuH} × ${ratio.toFixed(5)} = ${(nuH * ratio).toFixed(1)} cm⁻¹</code> ≈ <b>${ansStr} cm⁻¹</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng giới hạn vật lí &amp; Cảnh báo bẫy):</b> Hệ số dịch chuyển thực tế <code>${ratio.toFixed(4)}</code> luôn lớn hơn nhẹ so với xấp xỉ thô <code>1 ÷ √2 ≈ 0.7071</code> (sai lầm coi nguyên tử <code>${bd.xSym}</code> đứng yên tuyệt đối có khối lượng vô hạn, nếu chia thô <code>${nuH} ÷ √2</code> sẽ ra kết quả sai <code>${Math.round(nuH / Math.SQRT2)} cm⁻¹</code>!).</p>`
      };
    },

    // 407: Chọn lọc lập thể động học Endo/Exo theo phương trình Eyring trong đóng vòng Diels-Alder [4+2]
    407: function (rng) {
      rng = ensureRng(rng);
      const pairs = [
        { diene: 'xiclopenta-1,3-đien', dienophile: 'anhiđrit maleic' },
        { diene: 'xiclopenta-1,3-đien', dienophile: 'metyl acrylat' },
        { diene: 'xiclohexa-1,3-đien', dienophile: 'acrolein' },
        { diene: 'xiclopenta-1,3-đien', dienophile: 'N-phenylmaleimit' }
      ];
      const pr = rng.pick(pairs);
      const TK = rng.pick([250, 273, 298, 300, 310, 325, 350]);
      const ddG = rng.pick([2.80, 3.50, 4.20, 4.90, 5.48, 6.20, 7.00]);
      const ddGJ = ddG * 1000;
      const rt = 8.314 * TK;
      const kRatio = Math.exp(ddGJ / rt);
      const pctEndo = (kRatio / (kRatio + 1)) * 100;
      const ansStr = pctEndo.toFixed(1);
      return {
        title: 'Chọn Lọc Động Học Endo / Exo Theo Phương Trình Eyring Trong Đóng Vòng Diels–Alder',
        statementHtml: `Trong phản ứng đóng vòng Diels–Alder <code>[4+2]</code> dưới sự <b>kiểm soát động học</b> không thuận nghịch giữa <b>${pr.diene}</b> và <b>${pr.dienophile}</b> ở nhiệt độ <code>T = ${TK} K</code>, tương tác xen phủ obitan thứ cấp làm trạng thái chuyển tiếp <i>endo</i> bền hơn trạng thái chuyển tiếp <i>exo</i> một khoảng năng lượng tự do hoạt hóa là <code>ΔΔG<sup>‡</sup> = ΔG<sup>‡</sup><sub>exo</sub> − ΔG<sup>‡</sup><sub>endo</sub> = ${ddG.toFixed(2)} kJ/mol</code>. Cho <code>R = 8.314 J/(mol·K)</code> và giả thiết hệ số truyền <code>κ = 1</code> như nhau cho hai hướng. Tính phần trăm mol sản phẩm <b><i>endo</i></b> trong hỗn hợp sản phẩm thu được (theo <code>%</code>, làm tròn đến 1 chữ số thập phân).`,
        unit: '%',
        acceptedAnswers: [ansStr, ansStr.replace('.', ',')],
        tolerance: { value: pctEndo, relTol: 0.005, absTol: 0.15 },
        answerDisplay: ansStr,
        hintHtml: `Đổi <code>ΔΔG<sup>‡</sup> = ${ddGJ.toFixed(0)} J/mol</code>. Theo phương trình trạng thái chuyển tiếp Eyring: <code>r = k<sub>endo</sub> ÷ k<sub>exo</sub> = exp[ΔΔG<sup>‡</sup> ÷ (R · T)] = ${kRatio.toFixed(3)}</code>, từ đó <code>%endo = [r ÷ (r + 1)] × 100%</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt hiệu rào thế hoạt hóa &amp; Đổi đơn vị chuẩn SI):</b> Dưới kiểm soát động học (phản ứng một chiều song song cùng bậc từ chung cặp chất đầu), tỉ lệ mol hai đồng phân lập thể đúng bằng tỉ số hằng số tốc độ <code>n<sub>endo</sub> ÷ n<sub>exo</sub> = k<sub>endo</sub> ÷ k<sub>exo</sub></code>. Ta có <code>ΔΔG<sup>‡</sup> = ${ddG.toFixed(2)} kJ/mol = ${ddGJ.toFixed(0)} J/mol</code> và tích nhiệt năng <code>R · T = 8.314 × ${TK} = ${rt.toFixed(1)} J/mol</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập tỉ số tốc độ từ Phương trình Eyring):</b> Chia hai phương trình Eyring <code>k = (k<sub>B</sub>T / h) · e<sup>−ΔG‡/(RT)</sup></code> của hướng <i>endo</i> và hướng <i>exo</i> để triệt tiêu thừa số tiền mũ <code>k<sub>B</sub>T / h</code>:</p>` +
          `<div class="math-block"><code>r</code> = ${frac('k<sub>endo</sub>', 'k<sub>exo</sub>')} = <code>exp</code>${frac('ΔG<sup>‡</sup><sub>exo</sub> − ΔG<sup>‡</sup><sub>endo</sub>', 'R · T')} = <code>exp</code>${frac('ΔΔG<sup>‡</sup>', 'R · T')} &nbsp;;&nbsp; <code>%endo</code> = ${frac('r', 'r + 1')} × 100%</div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính tỉ số chọn lọc tốc độ <code>r</code> rồi quy ra phần trăm sản phẩm <i>endo</i>:</p>` +
          `<div class="math-block"><code>r = exp</code>${frac(`${ddGJ.toFixed(0)}`, `${rt.toFixed(1)}`)} = <code>exp(${(ddGJ / rt).toFixed(4)}) = ${kRatio.toFixed(3)}</code><br/><code>%endo</code> = ${frac(`${kRatio.toFixed(3)}`, `${kRatio.toFixed(3)} + 1`)} × 100% ≈ <b>${ansStr}%</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng tổng thành phần &amp; Cảnh báo bẫy):</b> Sản phẩm phụ <i>exo</i> chiếm <code>${(100 - pctEndo).toFixed(1)}%</code>, tỉ số <code>${ansStr} ÷ ${(100 - pctEndo).toFixed(1)} ≈ ${kRatio.toFixed(2)} : 1</code>! <i>Bẫy cần tránh:</i> Nhầm tỉ số <code>k<sub>endo</sub> ÷ k<sub>exo</sub> = ${kRatio.toFixed(2)}</code> thành phần trăm hoặc quên đổi <code>kJ/mol</code> sang <code>J/mol</code> (khiến <code>exp ≈ 1.00</code> cho kết quả sai <code>50.0%</code>!).</p>`
      };
    },

    // 408: Định lượng cộng hưởng từ hạt nhân qNMR bằng chất chuẩn nội
    408: function (rng) {
      rng = ensureRng(rng);
      const stds = [
        { name: 'đimetyl sunfon (CH₃)₂SO₂', mw: 94.0, mwCalc: '2×12.0 + 6×1.0 + 32.0 + 2×16.0 = 94.0', nH: 6, delta: '3.00' },
        { name: 'axit maleic HOOC–CH=CH–COOH', mw: 116.0, mwCalc: '4×12.0 + 4×1.0 + 4×16.0 = 116.0', nH: 2, delta: '6.28' },
        { name: '1,3,5-trimetoxibenzen C₆H₃(OCH₃)₃', mw: 168.0, mwCalc: '9×12.0 + 12×1.0 + 3×16.0 = 168.0', nH: 9, delta: '3.77' }
      ];
      const anas = [
        { name: 'metyl pivalat (CH₃)₃CCOOCH₃', mw: 116.0, mwCalc: '6×12.0 + 12×1.0 + 2×16.0 = 116.0', nH: 9, sig: 'nhóm tert-butyl (vạch đơn 9H)', delta: '1.20' },
        { name: 'caffein C₈H₁₀N₄O₂', mw: 194.0, mwCalc: '8×12.0 + 10×1.0 + 4×14.0 + 2×16.0 = 194.0', nH: 1, sig: 'proton vòng H-8 (vạch đơn 1H)', delta: '7.88' },
        { name: 'paracetamol HO–C₆H₄–NHCOCH₃', mw: 151.0, mwCalc: '8×12.0 + 9×1.0 + 14.0 + 2×16.0 = 151.0', nH: 3, sig: 'nhóm axetyl –COCH₃ (vạch đơn 3H)', delta: '2.10' }
      ];
      const std = rng.pick(stds);
      const ana = rng.pick(anas);
      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      const g = gcd(std.nH, ana.nH);
      const sRed = std.nH / g;
      const aRed = ana.nH / g;
      const base = (sRed >= 6 || aRed >= 6) ? 0.025 : 0.05;
      const k1 = rng.pick([2, 3, 4, 5]);
      const k2 = rng.pick([2, 4]);
      const nAnaMmol = +(base * sRed * k1).toFixed(4);
      const nStdMmol = +(base * aRed * k2).toFixed(4);
      const intRatio = +(k1 / k2).toFixed(2);
      const mStdMg = +(nStdMmol * std.mw).toFixed(2);
      const mAnaMg = +(nAnaMmol * ana.mw).toFixed(2);
      const mStdDisp = String(mStdMg);
      const ansStr = Number.isInteger(mAnaMg) ? mAnaMg.toFixed(1) : String(mAnaMg);
      const acc = [String(mAnaMg), mAnaMg.toFixed(1), mAnaMg.toFixed(2), ansStr, ansStr.replace('.', ',')];
      return {
        title: 'Định Lượng Phổ ¹H-NMR (qNMR) Với Chất Chuẩn Nội',
        statementHtml: `Trong phép phân tích định lượng <code>qNMR</code>, hòa tan hoàn toàn hỗn hợp gồm <code>${mStdDisp} mg</code> chất chuẩn nội tinh khiết <b>${std.name}</b> (<code>M<sub>std</sub> = ${std.mw.toFixed(1)} g/mol</code>, cho vạch đơn chuẩn gồm <code>${std.nH}H</code> tại <code>δ = ${std.delta} ppm</code>) cùng với <code>m (mg)</code> chất phân tích tinh khiết <b>${ana.name}</b> (<code>M<sub>A</sub> = ${ana.mw.toFixed(1)} g/mol</code>, xét tín hiệu của ${ana.sig} tại <code>δ = ${ana.delta} ppm</code>) vào dung môi đơteri hóa. Tỉ số diện tích tích phân đo được trên phổ <code>¹H-NMR</code> là <code>I(${ana.delta} ppm) : I(${std.delta} ppm) = ${intRatio.toFixed(2)} : 1.00</code>. Tính khối lượng <code>m</code> của ${ana.name} trong mẫu (theo đơn vị <code>mg</code>).`,
        unit: 'mg',
        acceptedAnswers: Array.from(new Set(acc)),
        tolerance: { value: mAnaMg, relTol: 0.005, absTol: 0.25 },
        answerDisplay: ansStr,
        hintHtml: `Tính <code>n<sub>std</sub> = ${mStdDisp} ÷ ${std.mw.toFixed(1)} = ${nStdMmol} mmol</code>. Áp dụng quy tắc chuẩn hóa số proton: <code>n<sub>A</sub> = n<sub>std</sub> × (${intRatio.toFixed(2)} ÷ 1.00) × (${std.nH} ÷ ${ana.nH})</code> rồi nhân với <code>M<sub>A</sub> = ${ana.mw.toFixed(1)} mg/mmol</code>.`,
        solutionHtml:
          `<p><b>Bước 1 (Tóm tắt dữ kiện phổ qNMR &amp; Quy đổi milimol chuẩn nội):</b> Chất chuẩn nội ${std.name} có <code>M<sub>std</sub> = ${std.mwCalc} mg/mmol</code> nên <code>n<sub>std</sub> = ${mStdDisp} mg ÷ ${std.mw.toFixed(1)} mg/mmol = ${nStdMmol} mmol</code> (số proton tương đương ở vạch <code>${std.delta} ppm</code> là <code>N<sub>std</sub> = ${std.nH}</code>). Chất phân tích ${ana.name} có <code>M<sub>A</sub> = ${ana.mwCalc} mg/mmol</code>, số proton ở vạch <code>${ana.delta} ppm</code> là <code>N<sub>A</sub> = ${ana.nH}</code>, tỉ số tích phân <code>I<sub>A</sub> ÷ I<sub>std</sub> = ${intRatio.toFixed(2)}</code>.</p>` +
          `<p><b>Bước 2 (Thiết lập phương trình định lượng qNMR chuẩn hóa theo số hạt nhân <code>¹H</code>):</b> Diện tích tích phân mỗi tín hiệu tỉ lệ thuận với tích số mol phân tử nhân số proton tương đương phát tín hiệu:</p>` +
          `<div class="math-block">${frac('I<sub>A</sub>', 'I<sub>std</sub>')} = ${frac('n<sub>A</sub> · N<sub>A</sub>', 'n<sub>std</sub> · N<sub>std</sub>')} &nbsp;⇒&nbsp; <code>n<sub>A</sub> = n<sub>std</sub> ·</code> ${frac('I<sub>A</sub>', 'I<sub>std</sub>')} · ${frac('N<sub>std</sub>', 'N<sub>A</sub>')} &nbsp;;&nbsp; <code>m = n<sub>A</sub> · M<sub>A</sub></code></div>` +
          `<p><b>Bước 3 (Thay số chi tiết từng bước):</b> Tính số milimol chất phân tích <code>n<sub>A</sub></code> rồi nhân với <code>M<sub>A</sub> = ${ana.mw.toFixed(1)} mg/mmol</code>:</p>` +
          `<div class="math-block"><code>n<sub>A</sub> = ${nStdMmol} mmol × ${intRatio.toFixed(2)} ×</code> ${frac(`${std.nH}`, `${ana.nH}`)} = <code>${nAnaMmol} mmol</code><br/><code>m = ${nAnaMmol} mmol × ${ana.mw.toFixed(1)} mg/mmol</code> = <b>${ansStr} mg</b></div>` +
          `<p><b>Bước 4 (Kiểm chứng tỉ lệ tổng proton &amp; Cảnh báo bẫy):</b> Kiểm tra tỉ số mol proton <code>(n<sub>A</sub> · N<sub>A</sub>) ÷ (n<sub>std</sub> · N<sub>std</sub>) = (${nAnaMmol} × ${ana.nH}) ÷ (${nStdMmol} × ${std.nH}) = ${(nAnaMmol * ana.nH).toFixed(4)} ÷ ${(nStdMmol * std.nH).toFixed(4)} = ${intRatio.toFixed(2)} : 1.00</code> (khớp tuyệt đối; tránh bẫy nhân ngược tỉ số <code>${ana.nH} ÷ ${std.nH}</code>!).</p>`
      };
    }
  };
})();
